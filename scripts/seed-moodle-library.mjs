import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { moodleAssetLimit } from '../server/local-dtm/asset-parts.js';
import { DatabaseSync } from 'node:sqlite';
import { moodlePageAssetUrls, sourceKey, validateImport } from '../server/local-dtm/store.js';

const args=process.argv.slice(2);
const merge=args[0]==='--merge';
const apply=args[0]==='--apply'||merge;
const [path=process.env.LOCAL_DTM_DATABASE]=apply?args.slice(1):args;
if(!path||args.length>(apply?2:1))throw Error('Usage: node scripts/seed-moodle-library.mjs [--apply|--merge] [sqlite-path]');

const db=new DatabaseSync(path,{readOnly:true});
let owner,seed,uncovered;
let verifiedLocalAssets=0;
try{
  db.exec('BEGIN');
  if(db.prepare('PRAGMA quick_check').get().quick_check!=='ok')throw Error('Source SQLite integrity check failed.');
  const owners=db.prepare(`
    SELECT owner FROM courses UNION SELECT owner FROM pages UNION SELECT owner FROM activities
    UNION SELECT owner FROM grade_rows UNION SELECT owner FROM imports
  `).all();
  if(owners.length!==1||!(/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu.test(owners[0].owner)))
    throw Error('The seed must belong to exactly one account.');
  owner=owners[0].owner;
  const read=(sql)=>db.prepare(sql).all(owner);
  seed={
    courses:read('SELECT id,title,term,code,instructor FROM courses WHERE owner=?'),
    pages:read('SELECT key source_key,course_id,title,text body_text,payload,captured_at FROM pages WHERE owner=?')
      .map(row=>({...row,payload:JSON.parse(row.payload)})),
    activities:read('SELECT course_id,id,section,position,title,kind,description,availability,source_key FROM activities WHERE owner=?'),
    grade_rows:read('SELECT page_key source_key,table_index,row_index,cells FROM grade_rows WHERE owner=?')
      .map(row=>({...row,cells:JSON.parse(row.cells)})),
  };
  validateImport({courses:seed.courses,pages:seed.pages.map(row=>row.payload)});
  for(const page of seed.pages){
    if(sourceKey(page.payload.url)!==page.source_key||page.payload.title!==page.title||page.payload.text!==page.body_text||
       (page.payload.courseId||null)!==page.course_id||!Number.isFinite(Date.parse(page.captured_at)))
      throw Error('Source page columns differ from the saved payload.');
  }
  const detailKeys=new Set(seed.pages.map(row=>JSON.stringify([row.course_id,row.source_key])));
  uncovered=new Set(seed.activities.filter(row=>row.source_key&&!detailKeys.has(JSON.stringify([row.course_id,row.source_key])))
    .map(row=>row.source_key)).size;
  const hasAssets=db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='staged_assets'").get();
  if(hasAssets){
    const invalid=db.prepare('SELECT 1 FROM staged_assets WHERE owner<>? OR length(bytes)<1 OR length(bytes)>? LIMIT 1').get(owner,moodleAssetLimit);
    if(invalid)throw Error('A staged Moodle file has an invalid owner or size.');
    const references=new Set(seed.pages.flatMap(page=>moodlePageAssetUrls(page.payload).map(url=>JSON.stringify([page.course_id,url]))));
    for(const {course_id,source_url,sha256,bytes} of db.prepare('SELECT course_id,source_url,sha256,bytes FROM staged_assets WHERE owner=?').iterate(owner)){
      if(!references.has(JSON.stringify([course_id,source_url])))throw Error('A staged Moodle file lacks an owned page reference.');
      if(createHash('sha256').update(bytes).digest('hex')!==sha256)throw Error('A staged Moodle file does not match its saved checksum.');
      verifiedLocalAssets++;
    }
  }
  db.exec('COMMIT');
}finally{db.close();}

const counts=Object.fromEntries(Object.entries(seed).map(([table,rows])=>[table,rows.length]));
let mergeReceipt;
if(apply){
  const ref=process.env.MOODLE_CAPTURE_PROJECT_REF;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
  const email=process.env.MOODLE_CAPTURE_OWNER_EMAIL?.trim().toLowerCase();
  const deployment=JSON.parse(await readFile(new URL('../deployment.json',import.meta.url),'utf8'));
  if(!ref||ref!==deployment.supabase?.projectRef||!(/^[a-z0-9]+$/u.test(ref))||
     !key||!email||!url||new URL(url).origin!==`https://${ref}.supabase.co`)
    throw Error('Configure the deployment project, intended account and server credential.');
  const ownerResponse=await fetch(new URL('/auth/v1/admin/users/'+owner,url),{
    headers:{apikey:key,Authorization:`Bearer ${key}`},signal:AbortSignal.timeout(10000),redirect:'error',
  });
  if(!ownerResponse.ok)throw Error(`Moodle seed owner check failed (HTTP ${ownerResponse.status}).`);
  const account=await ownerResponse.json();
  if(account.id!==owner||account.email?.toLowerCase()!==email)
    throw Error('The capture belongs to a different account than the intended seed owner.');
  const outlines=new Map();
  if(merge)for(const {course_id,source_key,...activity} of seed.activities){
    const list=outlines.get(course_id)??[];
    list.push({...activity,sourceKey:source_key});
    outlines.set(course_id,list);
  }
  const body=merge?{
    p_owner:owner,p_courses:seed.courses,p_pages:seed.pages.map(({source_key,payload,captured_at,course_id})=>({
      source_key,payload,captured_at,
      outline:source_key==='/course/view.php?id='+course_id
        ? (outlines.get(course_id)??[]).sort((a,b)=>a.position-b.position) : [],
    })),
  }:{p_owner:owner,p_seed:seed};
  const rpc=merge?'merge_moodle_capture':'seed_moodle_library';
  const response=await fetch(new URL('/rest/v1/rpc/'+rpc,url),{
    method:'POST',headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
    body:JSON.stringify(body),signal:AbortSignal.timeout(60000),redirect:'error',
  });
  if(!response.ok)throw Error(`Moodle seed was rejected (HTTP ${response.status}).`);
  const inserted=await response.json();
  if(merge){
    if(!Number.isInteger(inserted.pages)||!Number.isInteger(inserted.skippedPages)||
       inserted.pages<0||inserted.skippedPages<0||inserted.pages+inserted.skippedPages!==counts.pages)
      throw Error('Database merge counts differ from SQLite.');
    mergeReceipt={mergedPages:inserted.pages,skippedPages:inserted.skippedPages};
  }else if(Object.entries(counts).some(([table,count])=>inserted[table]!==count))throw Error('Database seed counts differ from SQLite.');
}
console.log(JSON.stringify({mode:merge?'merged':apply?'applied':'dry-run',...counts,uncovered,verifiedLocalAssets,...mergeReceipt}));
