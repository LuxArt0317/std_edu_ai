import { DatabaseSync } from 'node:sqlite';
import { sourceKey, validateImport } from '../server/local-dtm/store.js';

const args=process.argv.slice(2);
const apply=args[0]==='--apply';
const [path=process.env.LOCAL_DTM_DATABASE]=apply?args.slice(1):args;
if(!path||args.length>(apply?2:1))throw Error('Usage: node scripts/seed-moodle-library.mjs [--apply] [sqlite-path]');

const db=new DatabaseSync(path,{readOnly:true});
let owner,seed,uncovered;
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
  db.exec('COMMIT');
}finally{db.close();}

const counts=Object.fromEntries(Object.entries(seed).map(([table,rows])=>[table,rows.length]));
if(apply){
  const ref=process.env.MOODLE_CAPTURE_PROJECT_REF;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
  if(!ref||!(/^[a-z0-9]+$/u.test(ref))||!key||!url||new URL(url).origin!==`https://${ref}.supabase.co`)
    throw Error('Configure the intended Supabase project and server credential.');
  const response=await fetch(new URL('/rest/v1/rpc/seed_moodle_library',url),{
    method:'POST',headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
    body:JSON.stringify({p_owner:owner,p_seed:seed}),signal:AbortSignal.timeout(60000),redirect:'error',
  });
  if(!response.ok)throw Error(`Moodle seed was rejected (HTTP ${response.status}).`);
  const inserted=await response.json();
  if(Object.entries(counts).some(([table,count])=>inserted[table]!==count))throw Error('Database seed counts differ from SQLite.');
}
console.log(JSON.stringify({mode:apply?'applied':'dry-run',...counts,uncovered}));
