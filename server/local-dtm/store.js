import {createHash} from 'node:crypto';
import {AffairsWorkspaceError} from '../affairsWorkspace.js';
import {moodleCalendarDate} from './calendarDate.js';
/** Owner-scoped Moodle reads with a local SQLite importer and Postgres cutover. */
import {mkdirSync,chmodSync,existsSync,lstatSync} from 'node:fs';
import {dirname,isAbsolute} from 'node:path';
const localRuntime = () => process.env.VERCEL!=='1' && !['production','preview'].includes(process.env.VERCEL_ENV);
const localLibrary = () => Boolean(process.env.LOCAL_DTM_DATABASE) && localRuntime();
const postgresLibrary = () => process.env.MOODLE_LIBRARY_BACKEND === 'postgres';

export async function readLocalAsset(account,query){
 const {id}=principal(account);
 if(!localLibrary()||postgresLibrary())return null;
 if(typeof query.course_id!=='string'||!/^\d{1,12}$/u.test(query.course_id)||
  typeof query.asset_id!=='string'||!/^[a-f0-9]{64}$/u.test(query.asset_id)||
  Object.keys(query).some(key=>!['scope','course_id','asset_id'].includes(key)))
  throw new AffairsWorkspaceError('Invalid Moodle file selector.',400);
 const db=await open();
 if(!db)return null;
 try{
  const bytes=db.prepare('SELECT bytes FROM staged_assets WHERE owner=? AND course_id=? AND sha256=? LIMIT 1')
   .get(id,query.course_id,query.asset_id)?.bytes;
  if(!bytes)return null;
  if(createHash('sha256').update(bytes).digest('hex')!==query.asset_id)
   throw new AffairsWorkspaceError('The saved Moodle file failed its integrity check.',503);
  return bytes;
 }finally{db.close();}
}
const sourceOrigin='https://dtm.stu.edu.tw';
export function moodlePageAssetUrls(page){
 return [
  ...(page.links??[]).map(link=>link.url),
  ...(page.quizReview?.questions??[]).flatMap(question=>question.images.map(image=>image.url)),
 ];
}
export function sourceKey(value){
 const u=new URL(value,sourceOrigin);
 if(u.pathname==='/mod/forum/discuss.php'){
  if(u.origin!==sourceOrigin||u.username||u.password||u.hash||!/^\?d=\d{1,12}$/u.test(u.search))throw Error('Unsupported Moodle discussion address.');
  return u.pathname+u.search;
 }
 if(u.origin!==sourceOrigin||u.username||u.password||u.hash||[...u.searchParams.keys()].some(k=>!['id','categoryid','page','browse'].includes(k)))throw Error('Unsupported Moodle source address.');
 if(!/^\/$|^\/my\/$|^\/course\/(?:view|index)\.php$|^\/mod\/(?:assign|url|page|resource|folder|quiz|forum|workshop)\/view\.php$|^\/grade\/report\/(?:user|overview)\/index\.php$/.test(u.pathname))throw Error('Unsupported Moodle page.');
 u.searchParams.sort();return u.pathname+u.search;
}
export function libraryEnabled(){return localLibrary()||postgresLibrary();}
function principal(account){if(!account?.user?.id||!account?.user?.email)throw Object.assign(Error('Sign in to School Affairs.'),{status:401});return account.user;}
async function open(create=false){
 if(!localLibrary())return null;const path=process.env.LOCAL_DTM_DATABASE;
 if(!isAbsolute(path))throw Error('LOCAL_DTM_DATABASE must be absolute.');
 if(!existsSync(path)&&!create)return null;
 if(existsSync(path)&&lstatSync(path).isSymbolicLink())throw Error('Database symlinks are not permitted.');
 mkdirSync(dirname(path),{recursive:true,mode:0o700});
 const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(path);chmodSync(path,0o600);
 db.exec(`PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS staged_assets(owner TEXT NOT NULL,course_id TEXT NOT NULL,source_url TEXT NOT NULL,filename TEXT NOT NULL,sha256 TEXT NOT NULL,bytes BLOB NOT NULL,PRIMARY KEY(owner,course_id,source_url));
 CREATE TABLE IF NOT EXISTS imports(id INTEGER PRIMARY KEY,owner TEXT NOT NULL,source TEXT NOT NULL,captured_at TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS courses(owner TEXT NOT NULL,id TEXT NOT NULL,title TEXT NOT NULL,term TEXT NOT NULL,code TEXT NOT NULL,instructor TEXT NOT NULL,PRIMARY KEY(owner,id));
 CREATE TABLE IF NOT EXISTS pages(owner TEXT NOT NULL,key TEXT NOT NULL,course_id TEXT,title TEXT NOT NULL,text TEXT NOT NULL,payload TEXT NOT NULL,captured_at TEXT NOT NULL,PRIMARY KEY(owner,key));
 CREATE TABLE IF NOT EXISTS activities(owner TEXT NOT NULL,id TEXT NOT NULL,course_id TEXT NOT NULL,section TEXT NOT NULL,position INTEGER NOT NULL,title TEXT NOT NULL,kind TEXT NOT NULL,description TEXT NOT NULL,availability TEXT NOT NULL,source_key TEXT,PRIMARY KEY(owner,course_id,id),FOREIGN KEY(owner,course_id) REFERENCES courses(owner,id));
 CREATE TABLE IF NOT EXISTS school_timetable_captures(owner TEXT NOT NULL,academic_year INTEGER NOT NULL,semester TEXT NOT NULL,phase TEXT NOT NULL,captured_at TEXT NOT NULL,meetings TEXT NOT NULL,unscheduled TEXT NOT NULL,PRIMARY KEY(owner,academic_year,semester,phase));
 CREATE TABLE IF NOT EXISTS grade_rows(owner TEXT NOT NULL,page_key TEXT NOT NULL,table_index INTEGER NOT NULL,row_index INTEGER NOT NULL,cells TEXT NOT NULL,PRIMARY KEY(owner,page_key,table_index,row_index),FOREIGN KEY(owner,page_key) REFERENCES pages(owner,key));`);return db;
}
/** Read captured official timetable grids for the authenticated owner. */
export async function readSchoolTimetableCaptures(account, {academic_year, semester, phase} = {}){
 const {id}=principal(account);
 if(academic_year!==undefined&&!/^(?:1[0-9]{2}|200)$/.test(academic_year)||
    semester!==undefined&&!['一','二','暑'].includes(semester)||
    phase!==undefined&&!['初選','加退選','棄選','暑一'].includes(phase))throw new AffairsWorkspaceError('Invalid timetable year, semester or selection phase.',400);
 if(postgresLibrary()){
  const params=new URLSearchParams({owner:'eq.'+id,select:'academic_year,semester,phase,captured_at,meetings,unscheduled',order:'academic_year.desc,semester.asc,phase.asc',limit:'100'});
  if(academic_year)params.set('academic_year','eq.'+academic_year);
  if(semester)params.set('semester','eq.'+semester);
  if(phase)params.set('phase','eq.'+phase);
  const remaining=Math.min(12000,(account.requestDeadline??Infinity)-Date.now());
  if(remaining<=0)throw new AffairsWorkspaceError('Timetable lookup deadline reached.',503);
  const response=await fetch(postgresProject(account)+'/rest/v1/school_timetable_captures?'+params,{
   redirect:'error',signal:AbortSignal.timeout(remaining),headers:{apikey:account.key,Authorization:'Bearer '+account.token},
  });
  if(!response.ok)throw new AffairsWorkspaceError('Saved timetable is unavailable.',503);
  return response.json();
 }
 const db=await open();
 if(!db)throw new AffairsWorkspaceError('Saved timetable is unavailable.',503);
 try{
  return db.prepare(`SELECT academic_year,semester,phase,captured_at,meetings,unscheduled
   FROM school_timetable_captures WHERE owner=? AND (? IS NULL OR academic_year=?)
   AND (? IS NULL OR semester=?) AND (? IS NULL OR phase=?) ORDER BY academic_year DESC,semester,phase LIMIT 100`)
   .all(id,academic_year??null,academic_year??null,semester??null,semester??null,phase??null,phase??null)
   .map(row=>({...row,meetings:JSON.parse(row.meetings),unscheduled:JSON.parse(row.unscheduled)}));
 }finally{db.close();}
}

const str=(v,max=200000)=>typeof v==='string'&&v.length<=max&&!v.includes('\0');
function validInlineImages(images) {
 if(!Array.isArray(images)||images.length>8)return false;
 let total=0;
 for(const image of images){
  if(!image||!str(image.alt,1000)||!str(image.src,1_100_000)||!/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/u.test(image.src))return false;
  total+=image.src.length;
  if(total>1_100_000)return false;
  const png=Buffer.from(image.src.slice('data:image/png;base64,'.length),'base64');
  if(png.length<24||!png.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))||png.toString('ascii',12,16)!=='IHDR')return false;
  const width=png.readUInt32BE(16),height=png.readUInt32BE(20);
  if(!width||!height||width*height>16_000_000)return false;
 }
 return true;
}
function validQuizReview(review){
 if(!review||!str(review.url,4000)||!Array.isArray(review.summary)||review.summary.length>30||
    !Array.isArray(review.questions)||review.questions.length<1||review.questions.length>250)return false;
 const url=new URL(review.url);
 if(url.origin!==sourceOrigin||url.username||url.password||url.hash||url.pathname!=='/mod/quiz/review.php'||
    !/^\?attempt=\d{1,12}$/u.test(url.search))return false;
 if(review.summary.some(row=>!Array.isArray(row)||row.length!==2||row.some(value=>!str(value,20000))))return false;
 return review.questions.every((question,index)=>question&&question.number===String(index+1)&&
  [question.status,question.prompt,question.response,question.feedback].every(value=>str(value,50000))&&
  Array.isArray(question.images)&&question.images.length<=20&&question.images.every(image=>{
   if(!image||!str(image.url,4000)||!str(image.alt,2000))return false;
   const source=new URL(image.url);
   return source.origin===sourceOrigin&&source.pathname.startsWith('/pluginfile.php/')&&
    !source.username&&!source.password&&!source.hash&&!source.search;
  }));
}
export function validateImport(input){
 if(!input||!Array.isArray(input.courses)||!Array.isArray(input.pages)||input.courses.length>500||input.pages.length>5000||JSON.stringify(input).length>12_000_000)throw Error('Invalid or oversized Moodle import.');
 const ids=new Set();for(const c of input.courses){if(!/^\d{1,12}$/.test(c.id)||ids.has(c.id)||!['title','term','code','instructor'].every(k=>str(c[k],1000)))throw Error('Invalid course metadata.');ids.add(c.id);}
 const keys=new Set();for(const p of input.pages){const key=sourceKey(p.url);if(keys.has(key)||!str(p.title,2000)||!str(p.text)||!Array.isArray(p.tables)||!Array.isArray(p.links)||!Array.isArray(p.activities)||p.courseId&&!ids.has(p.courseId))throw Error('Invalid source page.');keys.add(key);
 if(p.quizReview!==undefined&&(!key.startsWith('/mod/quiz/view.php?')||!validQuizReview(p.quizReview)))throw Error('Invalid quiz review.');
 if(p.inlineImages!==undefined&&(!key.startsWith('/mod/page/view.php?')||!validInlineImages(p.inlineImages)))throw Error('Invalid inline Moodle images.');
 if(p.forumPosts!==undefined&&(!key.startsWith('/mod/forum/discuss.php?')||!Array.isArray(p.forumPosts)||p.forumPosts.length>500||
    p.forumPosts.some(post=>!post||!str(post.subject,2000)||!str(post.byline,2000)||!str(post.body,50000)||!post.body.trim())))throw Error('Invalid forum posts.');
 if(p.links.length>2000||p.activities.length>1000||p.tables.length>50)throw Error('Page exceeds import limits.');
 for(const l of p.links){if(!str(l.title,4000)||!str(l.url,10000))throw Error('Invalid source link.');const u=new URL(l.url);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||/sesskey|token|password|authkey/i.test(u.search))throw Error('Credential-bearing links are not imported.');}
 for(const a of p.activities){if(!/^module-\d{1,12}$/.test(a.id)||!['title','section','kind','description','availability'].every(k=>str(a[k],10000))||a.url!==null&&sourceKey(a.url).length>1000)throw Error('Invalid source activity.');}
 for(const t of p.tables){if(!Array.isArray(t)||t.length>2000||t.some(r=>!Array.isArray(r)||r.length>40||r.some(c=>!str(c,20000))))throw Error('Invalid literal grade table.');}
 }return input;
}
export async function importLibrary(account,input){
 const user=principal(account);if(!localRuntime()||!(localLibrary()||postgresLibrary()))throw Object.assign(Error('Local Moodle import is disabled.'),{status:404});
 if(!process.env.LOCAL_DTM_IMPORT_EMAIL||user.email.toLowerCase()!==process.env.LOCAL_DTM_IMPORT_EMAIL.toLowerCase())throw Object.assign(Error('This account cannot import Moodle content.'),{status:403});
 validateImport(input);
 if(postgresLibrary())return importPostgresLibrary(account,input);
 const db=await open(true),stamp=new Date().toISOString();
 try{db.exec('BEGIN IMMEDIATE');
 for(const c of input.courses)db.prepare('INSERT INTO courses VALUES(?,?,?,?,?,?) ON CONFLICT(owner,id) DO UPDATE SET title=excluded.title,term=excluded.term,code=excluded.code,instructor=excluded.instructor').run(user.id,c.id,c.title,c.term,c.code,c.instructor);
 for(const p of input.pages){const key=sourceKey(p.url);db.prepare('INSERT INTO pages VALUES(?,?,?,?,?,?,?) ON CONFLICT(owner,key) DO UPDATE SET course_id=excluded.course_id,title=excluded.title,text=excluded.text,payload=excluded.payload,captured_at=excluded.captured_at').run(user.id,key,p.courseId||null,p.title,p.text,JSON.stringify(p),stamp);
 db.prepare('DELETE FROM grade_rows WHERE owner=? AND page_key=?').run(user.id,key);p.tables.forEach((t,ti)=>t.forEach((r,ri)=>db.prepare('INSERT INTO grade_rows VALUES(?,?,?,?,?)').run(user.id,key,ti,ri,JSON.stringify(r))));
 if(p.courseId&&key.startsWith('/course/view.php')){db.prepare('DELETE FROM activities WHERE owner=? AND course_id=?').run(user.id,p.courseId);p.activities.forEach((a,i)=>db.prepare('INSERT INTO activities VALUES(?,?,?,?,?,?,?,?,?,?)').run(user.id,a.id,p.courseId,a.section,i,a.title,a.kind,a.description,a.availability,a.url?sourceKey(a.url):null));}
 }db.prepare('INSERT INTO imports(owner,source,captured_at,created_at) VALUES(?,?,?,?)').run(user.id,sourceOrigin,stamp,stamp);db.exec('COMMIT');return {courses:input.courses.length,pages:input.pages.length,importedAt:stamp};
 }catch(e){db.exec('ROLLBACK');throw e;}finally{db.close();}
}
function assignmentStatus(payload) {
 const rows = payload ? (typeof payload==='string'?JSON.parse(payload):payload).tables.flat() : [];
 const find = labels => rows.find(row => labels.includes(row[0]?.trim().toLowerCase()))?.[1]?.trim() || null;
 const statusText = find(['submission status', '繳交狀態', '提交狀態']);
 const dueText = find(['due date', '規定繳交時間', '截止日期']);
 let status = 'unknown';
 if (/^(?:this assignment does not require you to submit anything online\.?|這個作業不需要您在網上繳交任何東西[。.]?)$/iu.test(statusText || '')) status = 'not_required';
 if (/^(?:submitted for grading|submitted|已繳交(?:，等待評分中)?|已提交)$/iu.test(statusText || '')) status = 'submitted';
 if (/^(?:no submissions? (?:have been made yet|made)|not submitted|沒有繳交作業|未繳交|未提交)$/iu.test(statusText || '')) status = 'not_submitted';
 if (/^(?:draft(?: \(not submitted\))?|草稿(?:（未繳交）)?)$/iu.test(statusText || '')) status = 'draft';
 return {status,statusText,dueText,dueTaipei:moodleCalendarDate(dueText)};
}

function assignmentView(db, owner, courses, offset, query, period, records) {
 const newestTerm=period==='earlier'?courses.map(course=>course.term).filter(term=>/^\d{3}學年度第[1-3]學期$/.test(term)).sort().at(-1):null;
 if(period==='earlier')courses=courses.filter(course=>newestTerm&&/^\d{3}學年度第[1-3]學期$/.test(course.term)&&course.term<newestTerm);
 const selected = new Map(courses.map(course => [course.id, course]));
 const rows = (records??db.prepare(`
   SELECT a.course_id courseId, a.id, a.title, a.availability, a.source_key sourceKey, p.payload, p.captured_at capturedAt
   FROM activities a LEFT JOIN pages p
     ON p.owner=a.owner AND p.course_id=a.course_id AND p.key=a.source_key
   WHERE a.owner=? AND (a.kind='assign' OR a.source_key LIKE '/mod/assign/view.php?%')
   ORDER BY a.course_id, a.position
 `).all(owner)).filter(row => selected.has(row.courseId) &&
   (!query || row.title.toLocaleLowerCase().includes(query.toLocaleLowerCase())));
 let assignments = rows.map(({payload,sourceKey,courseId,id,title,capturedAt,availability}) => ({
   courseId, courseTitle:selected.get(courseId).title, term:selected.get(courseId).term,
   title, capturedAt, availability:availability||null, ...assignmentStatus(payload),
   url:sourceKey&&(payload||period==='earlier') ? '/dtm/course/import-'+courseId+'?source='+encodeURIComponent(sourceKey) : null,
   sourceUrl:sourceKey?sourceOrigin+sourceKey:null,
   outlineUrl:!sourceKey&&/^module-\d{1,12}$/u.test(id)?'/dtm/course/import-'+courseId+'#'+id:null,
 }));
 if (period && period!=='earlier') assignments=assignments.filter(row=>row.dueTaipei?.startsWith(period+'-'));
 const byStatus = {submitted:0,not_submitted:0,draft:0,not_required:0,unknown:0};
 for (const assignment of assignments) byStatus[assignment.status]++;
 const statusOrder = {not_submitted:0,draft:0,submitted:1,not_required:1,unknown:2};
 assignments.sort((a,b) => period==='earlier'?(b.term.localeCompare(a.term)||a.title.localeCompare(b.title)):statusOrder[a.status]-statusOrder[b.status]);
 const limit = period && period!=='earlier'?100:25;
 return {enabled:true, courses:[], pages:[], counts:{pages:0,activities:assignments.length,gradeRows:0},
   assignmentCoverage:{coursesChecked:courses.length,total:assignments.length,byStatus,...(period==='earlier'?{beforeTerm:newestTerm}:{}),scope:'Imported course snapshots; missing submission pages are unknown.'},
   assignments:assignments.slice(offset,offset+limit),
   assignmentPage:{offset,limit,nextOffset:offset+limit<assignments.length?offset+limit:null}};
}

function quizView(db, owner, courses, offset, query, records, period) {
 const selected = new Map(courses.map(course => [course.id, course]));
 const rows = (records??db.prepare(`
   SELECT a.course_id courseId, a.id, a.title, a.availability, a.source_key sourceKey, p.payload, p.captured_at capturedAt
   FROM activities a LEFT JOIN pages p
     ON p.owner=a.owner AND p.course_id=a.course_id AND p.key=a.source_key
   WHERE a.owner=? AND (a.kind='quiz' OR a.source_key LIKE '/mod/quiz/view.php?%')
   ORDER BY a.course_id, a.position
 `).all(owner)).filter(row => selected.has(row.courseId) &&
   (!query || row.title.toLocaleLowerCase().includes(query.toLocaleLowerCase())));
 let quizzes = rows.map(({payload,sourceKey,courseId,id,title,capturedAt,availability}) => {
   const page = typeof payload==='string'?JSON.parse(payload):payload;
   const tables = page?.tables ?? [];
   const setting = labels => tables.flat().find(row => row.length === 2 &&
     labels.includes(row[0]?.trim().toLowerCase()))?.[1]?.trim() || null;
   const reviewSetting = labels => page?.quizReview?.summary.find(row =>
     labels.includes(row[0]?.trim().toLowerCase()))?.[1]?.trim() || null;
   const url = page ? '/dtm/course/import-'+courseId+'?source='+encodeURIComponent(sourceKey) : null;
   const opensText=setting(['opens','open time','開始時間','開放時間']);
   const closesText=setting(['closes','close time','結束時間','關閉時間']);
   // Preserve explicit labels. Never infer an attempt from a listing or grade.
   return {
     courseId, courseTitle:selected.get(courseId).title, term:selected.get(courseId).term,
     title, availability, capturedAt, detailAvailable:Boolean(page),
     opensText, closesText, opensTaipei:moodleCalendarDate(opensText), closesTaipei:moodleCalendarDate(closesText),
     attemptsAllowedText:setting(['attempts allowed','允許作答次數','允許作答的次數']),
     attemptsRemainingText:setting(['attempts remaining','剩餘作答次數']),
     attemptStatusText:setting(['attempt status','作答狀態','嘗試狀態']) ??
       reviewSetting(['state','status','attempt status','作答狀態']),
     releasedScoreText:setting(['final grade','highest grade','最高成績','最終成績']),
     reviewScoreText:reviewSetting(['score','marks','grade','分數','成績']),
     url,
     reviewUrl:url&&page?.quizReview ? url+'&review=1' : null,
     sourceUrl:sourceKey ? sourceOrigin+sourceKey : null,
     outlineUrl:!sourceKey&&/^module-\d{1,12}$/u.test(id)?'/dtm/course/import-'+courseId+'#'+id:null,
   };
 });
 if(period)quizzes=quizzes.filter(row=>[row.opensTaipei,row.closesTaipei].some(value=>value?.startsWith(period+'-')));
 const limit = period?100:25;
 return {enabled:true,courses:[],pages:[],counts:{pages:0,activities:quizzes.length,gradeRows:0},
   quizCoverage:{coursesChecked:courses.length,total:quizzes.length,detailCaptured:quizzes.filter(quiz=>quiz.detailAvailable).length},
   quizzes:quizzes.slice(offset,offset+limit),
   quizPage:{offset,limit,nextOffset:offset+limit<quizzes.length?offset+limit:null}};
}

export async function readLibrary(account,query={}){
 const user=principal(account);if(Object.keys(query).some(k=>!['scope','course_id','page_key','q','view','term','offset','kind','period'].includes(k)))throw Object.assign(Error('Invalid Moodle library query.'),{status:400});
 if(query.view!==undefined&&!['coverage','grades','courses','activities','materials','assignments','quizzes','assets','page-media'].includes(query.view))throw Object.assign(Error('Invalid Moodle library view.'),{status:400});
 for(const key of ['course_id','page_key','q','term'])if(query[key]!==undefined&&(typeof query[key]!=='string'||!query[key].trim()||query[key].length>(key==='page_key'?1000:200)))throw Object.assign(Error('Invalid Moodle selector.'),{status:400});
 if(query.course_id!==undefined&&!/^\d{1,12}$/.test(query.course_id))throw Object.assign(Error('Choose an imported course.'),{status:400});
 if(query.period!==undefined){
  const earlier=query.view==='assignments'&&query.period==='earlier'&&query.term===undefined&&query.course_id===undefined;
  const month=['assignments','quizzes'].includes(query.view)&&typeof query.period==='string'&&/^(?:20\d\d|2100)-(?:0[1-9]|1[0-2])$/u.test(query.period);
  if(!earlier&&!month)throw Object.assign(Error('Choose a supported Moodle activity period.'),{status:400});
 }
 if(query.kind!==undefined&&(query.view!=='activities'||!['assign','forum','page','quiz','url','workshop','resource','folder'].includes(query.kind)))throw Object.assign(Error('Choose a supported Moodle activity type.'),{status:400});
 const offset=query.offset===undefined?0:Number(query.offset);if(!Number.isSafeInteger(offset)||offset<0||offset>100000||query.offset!==undefined&&!/^\d+$/.test(String(query.offset)))throw Object.assign(Error('Invalid activity offset.'),{status:400});
 if(query.view==='page-media'&&(!query.course_id||!/^\/mod\/page\/view\.php\?id=\d{1,12}$/u.test(query.page_key??'')||
   Object.keys(query).some(key=>!['scope','view','course_id','page_key'].includes(key))))
  throw Object.assign(Error('Choose one imported page for image lookup.'),{status:400});
 if(!localRuntime()&&!postgresLibrary()){
  throw new AffairsWorkspaceError('Hosted Moodle storage is not configured.',503);
 }
 if(query.view==='assets'){
  if(!query.course_id||Object.keys(query).some(key=>!['scope','view','course_id','page_key','q'].includes(key)))
   throw Object.assign(Error('Choose an imported course for file lookup.'),{status:400});
  const filenameQuery=query.q?.trim().normalize('NFKC').toLowerCase();
  const filenameMatches=asset=>!filenameQuery||asset.filename.normalize('NFKC').toLowerCase().includes(filenameQuery);
  if(query.page_key!==undefined){
   const pageKey=sourceKey(query.page_key);
   const pageResult=await readLibrary(account,{scope:'dtm-library',course_id:query.course_id,page_key:pageKey});
   const page=pageResult.pages?.[0];
   const result={enabled:pageResult.enabled,courses:[],pages:[],counts:{pages:0,activities:0,gradeRows:0},assets:[]};
   if(!page)return result;
   const refs=new Set(moodlePageAssetUrls(page));
   const {assets}=await readLibrary(account,{scope:'dtm-library',view:'assets',course_id:query.course_id});
   return {...result,assets:assets.filter(asset=>refs.has(asset.source_url)&&filenameMatches(asset)),activityUrl:page.localUrl};
  }
  if(localLibrary()&&!postgresLibrary()){
   const db=await open();
   try{
    const assets=db?.prepare("SELECT source_url,filename,'' storage_path,length(bytes) byte_size,sha256 local_asset_id FROM staged_assets WHERE owner=? AND course_id=?")
     .all(user.id,query.course_id)??[];
    return {enabled:true,courses:[],pages:[],counts:{pages:0,activities:0,gradeRows:0},assets:assets.filter(filenameMatches)};
   }finally{db?.close();}
  }
  const params=new URLSearchParams({course_id:'eq.'+query.course_id,select:'source_url,filename,storage_path,byte_size'});
  const response=await fetch(postgresProject(account)+'/rest/v1/moodle_library_assets?'+params,{
   redirect:'error',signal:AbortSignal.timeout(8000),headers:{apikey:account.key,Authorization:'Bearer '+account.token},
  });
  if(!response.ok)throw Object.assign(Error('Private Moodle files are unavailable.'),{status:503});
  return {enabled:true,courses:[],pages:[],counts:{pages:0,activities:0,gradeRows:0},assets:(await response.json()).filter(filenameMatches)};
 }
 if(postgresLibrary())return readPostgresLibrary(account,query,offset);
 const db=await open();if(!db)return {enabled:libraryEnabled(),courses:[],pages:[],counts:{pages:0,activities:0,gradeRows:0}};
 try{let courses=db.prepare('SELECT id,title,term,code,instructor FROM courses WHERE owner=? ORDER BY term DESC,id').all(user.id);
 if(query.course_id)courses=courses.filter(c=>c.id===query.course_id);
 if(query.term)courses=courses.filter(c=>c.term===query.term);
 if(query.view==='courses'&&query.q){const words=query.q.toLocaleLowerCase().trim().split(/\s+/);courses=courses.filter(c=>words.every(w=>[c.title,c.code,c.instructor,c.term].some(v=>v.toLocaleLowerCase().includes(w))));}
 if(query.view==='assignments')return assignmentView(db,user.id,courses,offset,query.q,query.period);
 if(query.view==='quizzes')return quizView(db,user.id,courses,offset,query.q,undefined,query.period);
 const selectedIds=new Set(courses.map(c=>c.id));
 for(const course of courses){const rows=db.prepare('SELECT g.cells FROM grade_rows g JOIN pages p ON p.owner=g.owner AND p.key=g.page_key WHERE g.owner=? AND p.course_id=? AND p.key LIKE ? ORDER BY g.row_index').all(user.id,course.id,'/grade/report/user/%');const total=rows.map(r=>JSON.parse(r.cells)).find(r=>r[0]==='課程總分');course.gradeText=total?.[2]??null;course.rangeText=total?.[3]??null;course.percentageText=total?.[4]??null;course.rankText=total?.[5]??null;course.url='/dtm/course/import-'+course.id+'/grades';course.courseUrl='/dtm/course/import-'+course.id;course.gradeReportAvailable=Boolean(db.prepare('SELECT 1 FROM pages WHERE owner=? AND course_id=? AND key LIKE ? LIMIT 1').get(user.id,course.id,'/grade/report/user/%'));}
 const pending=query.view==='coverage'?db.prepare('SELECT a.course_id courseId,a.source_key sourceKey,a.title FROM activities a LEFT JOIN pages p ON p.owner=a.owner AND p.key=a.source_key WHERE a.owner=? AND a.source_key IS NOT NULL AND p.key IS NULL ORDER BY a.course_id,a.position').all(user.id):undefined;
 const counts={pages:db.prepare('SELECT COUNT(*) n FROM pages WHERE owner=?').get(user.id).n,activities:db.prepare('SELECT COUNT(*) n FROM activities WHERE owner=?').get(user.id).n,gradeRows:db.prepare('SELECT COUNT(*) n FROM grade_rows WHERE owner=?').get(user.id).n};
 let rows=[];if(['courses','activities','materials'].includes(query.view)){/* Structured projections do not load unrelated full source pages. */}
 else if(query.page_key){const key=sourceKey(query.page_key);rows=query.course_id?db.prepare('SELECT payload,captured_at FROM pages WHERE owner=? AND course_id=? AND key=?').all(user.id,query.course_id,key):db.prepare('SELECT payload,captured_at FROM pages WHERE owner=? AND key=?').all(user.id,key);}
 else if(query.course_id){if(!/^\d{1,12}$/.test(query.course_id))throw Object.assign(Error('Choose an imported course.'),{status:400});rows=db.prepare('SELECT payload,captured_at FROM pages WHERE owner=? AND course_id=? ORDER BY key LIMIT 150').all(user.id,query.course_id);}
 else if(query.q){if(!str(query.q,200))throw Object.assign(Error('Use a short Moodle search.'),{status:400});const terms=query.q.trim().split(/\s+/).filter(Boolean).slice(0,8);if(terms.length)rows=db.prepare('SELECT payload,captured_at FROM pages WHERE owner=? AND ('+terms.map(()=>'(title LIKE ? OR text LIKE ?)').join(' OR ')+') ORDER BY key LIMIT 25').all(user.id,...terms.flatMap(t=>['%'+t.replace(/[\\%_]/g,'')+'%','%'+t.replace(/[\\%_]/g,'')+'%']));}
 rows=rows.filter(r=>{const p=JSON.parse(r.payload);return ((!query.course_id&&!query.term)||selectedIds.has(p.courseId))&&(query.view!=='grades'||p.url.includes('/grade/report/user/'));});
 const activities=['activities','materials'].includes(query.view)?db.prepare(`SELECT a.id,a.course_id courseId,a.section,a.position,a.title,a.kind,a.description,a.availability,a.source_key sourceKey,p.key capturedKey,p.captured_at capturedAt,
 CASE WHEN ? THEN (SELECT json_group_array(f.filename) FROM staged_assets f
  JOIN json_each(p.payload, '$.links') link ON json_extract(link.value, '$.url')=f.source_url
  WHERE f.owner=a.owner AND f.course_id=a.course_id) END savedFilenames
 FROM activities a LEFT JOIN pages p ON p.owner=a.owner AND p.course_id=a.course_id AND p.key=a.source_key WHERE a.owner=? ORDER BY a.course_id,a.position`).all(query.view==='materials'&&query.q?1:0,user.id).filter(a=>selectedIds.has(a.courseId)&&(!query.kind||a.kind===query.kind)&&(query.view!=='materials'||['resource','folder','url','page','book','file','label','lesson','imscp'].includes(a.kind))).filter(a=>!query.q||[a.title,a.section,a.description,...JSON.parse(a.savedFilenames??'[]')].some(v=>v.toLocaleLowerCase().includes(query.q.toLocaleLowerCase()))).map(({sourceKey,capturedKey,savedFilenames,...a})=>({...a,detailAvailable:Boolean(capturedKey),availabilityState:a.availability.trim()?'captured_text':'unknown',completionStatus:'unknown',sourceUrl:sourceKey?sourceOrigin+sourceKey:null,url:sourceKey?'/dtm/course/import-'+a.courseId+'?source='+encodeURIComponent(sourceKey):'/dtm/course/import-'+a.courseId})):undefined;
 return {enabled:true,courses,counts,pending,...(activities?{activities:activities.slice(offset,offset+50),activityCoverage:{coursesChecked:courses.length,detailCaptured:activities.filter(activity=>activity.detailAvailable).length,completionKnown:0},activityPage:{total:activities.length,offset,limit:50,nextOffset:offset+50<activities.length?offset+50:null}}:{}),pages:rows.map(r=>{const p=JSON.parse(r.payload);if(query.view!=='page-media')delete p.inlineImages;return {...p,localUrl:p.courseId?'/dtm/course/import-'+p.courseId+(/^\/grade\/report\/user\//.test(sourceKey(p.url))?'/grades':'?source='+encodeURIComponent(sourceKey(p.url))):'/dtm',capturedAt:r.captured_at};})};
 }finally{db.close();}
}


function postgresProject(account) {
 const project=new URL(account.url);
 if(project.protocol!=='https:'||!/^([a-z0-9]+)\.supabase\.co$/u.test(project.hostname)||project.port||!account.key||!account.token)
  throw Error('Verified School Affairs access is required.');
 return project.origin;
}

async function importPostgresLibrary(account,input) {
 const origin=postgresProject(account);
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!key)throw Error('The server Moodle import credential is unavailable.');
 if(!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu.test(account.user.id))
  throw Error('Invalid Moodle account.');
 const pages=input.pages.map(payload=>{
  const source_key=sourceKey(payload.url);
  if(source_key.startsWith('/course/view.php?')&&source_key!=='/course/view.php?id='+payload.courseId)
   throw Error('The course outline does not match its course.');
  const outline=source_key.startsWith('/course/view.php?')?payload.activities.map(activity=>({
   id:activity.id,section:activity.section,title:activity.title,kind:activity.kind,
   description:activity.description,availability:activity.availability,
   sourceKey:activity.url?sourceKey(activity.url):null,
  })):[];
  return {source_key,payload,outline};
 });
 const response=await fetch(origin+'/rest/v1/rpc/import_moodle_library',{
  method:'POST',redirect:'error',signal:AbortSignal.timeout(60000),
  headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
  body:JSON.stringify({p_owner:account.user.id,p_courses:input.courses,p_pages:pages}),
 });
 if(!response.ok)throw Error('The Moodle database rejected the import.');
 const result=await response.json();
 if(result.pages!==pages.length||result.courses!==input.courses.length||!Number.isFinite(Date.parse(result.importedAt)))
  throw Error('The Moodle database did not confirm the import.');
 return result;
}

async function readPostgresLibrary(account,query,offset) {
 const origin=postgresProject(account);
 const page=query.page_key?sourceKey(query.page_key):null;
 const terms=query.q?.trim().split(/\s+/u).slice(0,8).map(value=>value.replace(/[\\%_]/gu,'')).filter(Boolean)??[];
 const remaining=Math.min(12000,(account.requestDeadline??Infinity)-Date.now());
 if(remaining<=0)throw Error('Moodle database lookup deadline reached.');
 const response=await fetch(origin+'/rest/v1/rpc/read_moodle_library',{
  method:'POST',redirect:'error',signal:AbortSignal.timeout(remaining),
  headers:{apikey:account.key,Authorization:'Bearer '+account.token,'Content-Type':'application/json'},
  body:JSON.stringify({p_view:query.view??'content-v2',p_course:query.course_id??null,p_page:page,p_terms:terms}),
 });
 if(!response.ok)throw Error('The Moodle database did not respond.');
 const data=await response.json();
 for(const activity of data.activities){
  if(activity.capturedAt)activity.capturedAt=new Date(activity.capturedAt).toISOString();
 }
 const courses=data.courses.filter(course=>(!query.term||course.term===query.term)&&
   (query.view!=='courses'||!query.q||query.q.toLocaleLowerCase().trim().split(/\s+/u)
     .every(word=>[course.title,course.code,course.instructor,course.term].some(field=>field.toLocaleLowerCase().includes(word)))));
 if(query.view==='assignments')return assignmentView(null,null,courses,offset,query.q,query.period,data.activities);
 if(query.view==='quizzes')return quizView(null,null,courses,offset,query.q,data.activities,query.period);
 const selected=new Set(courses.map(course=>course.id));
 const gradeRows=new Map();
 for(const grade of data.grades){
  if(!gradeRows.has(grade.course_id)||gradeRows.get(grade.course_id)===null)gradeRows.set(grade.course_id,grade.cells);
 }
 for(const course of courses){
  const cells=gradeRows.get(course.id);
  Object.assign(course,{gradeText:cells?.[2]??null,rangeText:cells?.[3]??null,
    percentageText:cells?.[4]??null,rankText:cells?.[5]??null,gradeReportAvailable:gradeRows.has(course.id),
    url:'/dtm/course/import-'+course.id+'/grades',courseUrl:'/dtm/course/import-'+course.id});
 }
 const pending=query.view==='coverage'?data.activities.map(({courseId,sourceKey,title})=>({courseId,sourceKey,title})):undefined;
 const activities=['activities','materials'].includes(query.view)?data.activities.filter(a=>selected.has(a.courseId)&&
   (!query.kind||a.kind===query.kind)&&(query.view!=='materials'||['resource','folder','url','page','book','file','label','lesson','imscp'].includes(a.kind))&&
   (!query.q||[a.title,a.section,a.description,...(a.savedFilenames??[])].some(text=>text.toLocaleLowerCase().includes(query.q.toLocaleLowerCase()))))
  .map(({sourceKey,capturedKey,payload,savedFilenames,...a})=>({...a,detailAvailable:Boolean(capturedKey),
    availabilityState:a.availability.trim()?'captured_text':'unknown',completionStatus:'unknown',
    sourceUrl:sourceKey?sourceOrigin+sourceKey:null,
    url:'/dtm/course/import-'+a.courseId+(sourceKey?'?source='+encodeURIComponent(sourceKey):'')})):undefined;
 const pages=data.pages.filter(({payload:p})=>((!query.course_id&&!query.term)||selected.has(p.courseId))&&
   (query.view!=='grades'||p.url.includes('/grade/report/user/'))).map(({payload:{inlineImages,...p},captured_at})=>({...p,
    ...(query.view==='page-media'&&inlineImages?{inlineImages}:{}),
    localUrl:p.courseId?'/dtm/course/import-'+p.courseId+(/^\/grade\/report\/user\//u.test(sourceKey(p.url))?'/grades':'?source='+encodeURIComponent(sourceKey(p.url))):'/dtm',
    capturedAt:new Date(captured_at).toISOString()}));
 return {enabled:true,courses,counts:data.counts,pending,pages,...(activities?{
  activities:activities.slice(offset,offset+50),
  activityCoverage:{coursesChecked:courses.length,detailCaptured:activities.filter(a=>a.detailAvailable).length,completionKnown:0},
  activityPage:{total:activities.length,offset,limit:50,nextOffset:offset+50<activities.length?offset+50:null},
 }:{})};
}
