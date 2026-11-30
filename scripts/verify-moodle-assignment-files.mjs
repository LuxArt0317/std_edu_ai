import assert from 'node:assert/strict';
import {createHash, randomBytes, randomUUID} from 'node:crypto';
import {createClient} from '@supabase/supabase-js';

const ref=process.env.MOODLE_CAPTURE_PROJECT_REF;
const origin=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
const service=process.env.SUPABASE_SERVICE_ROLE_KEY;
const publishable=process.env.SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (process.argv[2]!=='--disposable' || !/^[a-z0-9]+$/u.test(ref??'') || !origin ||
    new URL(origin).origin!==`https://${ref}.supabase.co` || !service || !publishable) {
  throw new Error('Choose an explicit Supabase project with MOODLE_CAPTURE_PROJECT_REF and pass --disposable.');
}
const options={auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}};
const admin=createClient(origin,service,options);
const browser=createClient(origin,publishable,options);
const guest=createClient(origin,publishable,options);
const bucket='moodle-assignment-files';
const courseId='999991731001';
const assignment='/mod/assign/view.php?id=999991731001';
const fixtureAddress=`moodle-e2e-${randomUUID()}@example.invalid`;
const paths=[];
let owner;
const ensure=(result,operation)=>{
  if(result.error)throw new Error(`${operation} failed: ${result.error.code||result.error.statusCode||result.error.name||'unknown'}`);
  return result.data;
};
try {
  const password=randomBytes(30).toString('base64url');
  owner=ensure(await admin.auth.admin.createUser({email:fixtureAddress,password,email_confirm:true}),'Create disposable account').user.id;
  ensure(await admin.from('moodle_library_courses').insert({owner,id:courseId,title:'Disposable file verification',term:'Verification',code:'FIXTURE',instructor:''}),'Seed disposable course');
  ensure(await admin.from('moodle_library_pages').insert({owner,course_id:courseId,source_key:assignment,
    title:'Disposable assignment',body_text:'Temporary isolated file verification',
    payload:{title:'Disposable assignment',url:'https://dtm.stu.edu.tw'+assignment,courseId,text:'Temporary isolated file verification',tables:[],links:[],activities:[]},
    captured_at:new Date().toISOString(),submission_allowed:true}),'Seed disposable assignment');
  ensure(await browser.auth.signInWithPassword({email:fixtureAddress,password}),'Sign in disposable account');
  const scope={p_course:courseId,p_assignment:assignment};
  const read=async()=>ensure(await browser.rpc('read_moodle_assignment_upload',scope),'Read workspace');
  const operate=(id,action,extra={})=>browser.rpc('moodle_assignment_upload_action',{...scope,p_id:id,p_action:action,...extra});
  assert.deepEqual(await read(),{canSubmit:true,pending:null,current:null});
  assert.ok((await guest.rpc('read_moodle_assignment_upload',scope)).error,'Guest must not read workspace');
  const store=async (label,bytes)=>{
    const id=randomUUID();
    const path=owner+'/'+id;
    const metadata={p_filename:label,p_size:bytes.length,p_digest:createHash('sha256').update(bytes).digest('hex')};
    ensure(await operate(id,'reserve',metadata),'Reserve');
    ensure(await operate(id,'reserve',metadata),'Replay reservation');
    assert.equal((await read()).pending.id,id);
    assert.ok((await operate(id,'save')).error,'An absent object must not commit');
    paths.push(path);
    ensure(await browser.storage.from(bucket).upload(path,bytes,{contentType:'application/octet-stream',upsert:false}),'Upload actual bytes');
    assert.ok((await browser.storage.from(bucket).createSignedUrl(path,45)).error,'A pending file must not be downloadable');
    ensure(await operate(id,'save'),'Commit actual file');
    ensure(await operate(id,'save'),'Replay commit');
    assert.equal((await read()).current.id,id);
    const {signedUrl}=ensure(await browser.storage.from(bucket).createSignedUrl(path,45,{download:label}),'Sign current file');
    const response=await fetch(signedUrl,{signal:AbortSignal.timeout(15000),redirect:'error'});
    assert.equal(response.status,200);
    assert.match(response.headers.get('content-disposition')||'',/^attachment\b/iu);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()),bytes);
    return path;
  };
  const original=await store('verification-original.txt',Buffer.from('First private byte check\n'));
  const replacement=await store('verification-replacement.txt',Buffer.from('Second private byte check\n'));
  assert.ok((await browser.storage.from(bucket).createSignedUrl(original,45)).error,'Retired file must not be newly signed');
  const publicFile=await fetch(`${new URL(origin).origin}/storage/v1/object/public/${bucket}/${replacement}`,{signal:AbortSignal.timeout(15000),redirect:'error'});
  assert.ok([400,401,403,404].includes(publicFile.status),'Public storage must reject the file');
  console.log(JSON.stringify({upload:true,replacement:true,downloadBytesMatch:true,guestIsolation:true}));
} finally {
  if(paths.length)ensure(await admin.storage.from(bucket).remove(paths),'Remove disposable files');
  if(owner){
    ensure(await admin.auth.admin.deleteUser(owner),'Remove disposable account');
    const verification=await admin.from('moodle_library_pages').select('source_key',{head:true,count:'exact'}).eq('owner',owner);
    ensure(verification,'Verify fixture deletion');
    assert.equal(verification.count,0);
    console.log(JSON.stringify({disposableFixtureRemoved:true}));
  }
}
