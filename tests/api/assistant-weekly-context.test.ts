import assert from 'node:assert/strict';
import test from 'node:test';
import {rememberTurnEvidence,reuseTurnEvidence,turnEvidenceKey,rememberVerifiedReads,previousVerifiedRead} from '../../server/assistantTurnEvidence.js';
import {answerWeeklyChecklist,isWeeklyChecklist} from '../../server/assistantWeeklyChecklist.js';

const chat='10000000-0000-4000-8000-000000000001';
const key=turnEvidenceKey(chat,'account:owner');
const other=turnEvidenceKey(chat,'account:other');
const url='/dtm/course/import-81789?source=%2Fmod%2Fassign%2Fview.php%3Fid%3D657860';

test('source follow-ups reuse exact verified links only in the same chat and account',()=>{
 rememberTurnEvidence(key,{status:'answered',verification:{status:'verified'},grounding:{source:'account'},
  citations:[{url,title:'Bouncing Ball'},{url:'/dtm?token=secret',title:'Private token'}]},1000);
 const reply=reuseTurnEvidence(key,'Where did you find that?',2000);
 assert.deepEqual(reply.citations.map((row:{url:string})=>row.url),[url]);
 assert.equal(reply.activity[0].kind,'reuse-evidence');
 assert.equal(reuseTurnEvidence(other,'Where did you find that?',2000),null);
 assert.equal(reuseTurnEvidence(turnEvidenceKey('10000000-0000-4000-8000-000000000002','account:owner'),'Where did you find that?',2000),null);
 assert.equal(reuseTurnEvidence(key,'Has my payment changed now?',2000),null);
 assert.equal(reuseTurnEvidence(key,'Where did you find that?',601000),null);
});

test('tool reuse requires verified selection and exact query key, and refresh bypasses it',()=>{
 const candidate={id:'account-api:0',callKey:'term1',query:{scope:'dtm-library',view:'activities',term:'1'},result:{ok:true,path:'/api/affairs-data',data:{x:1}}};
 rememberVerifiedReads(key,[candidate],[],1000);
 assert.equal(previousVerifiedRead(key,'term1','What about the reading?',2000),null);
 rememberVerifiedReads(key,[candidate],['account-api:0'],1000);
 assert.equal(previousVerifiedRead(key,'term1','What about the reading?',2000),candidate.result);
 assert.equal(previousVerifiedRead(key,'term2','What about the second semester?',2000),null);
 assert.equal(previousVerifiedRead(key,'term1','Check the current materials',2000),null);
 assert.equal(previousVerifiedRead(other,'term1','What about the reading?',2000),null);
 assert.equal(previousVerifiedRead(key,'term1','What about the reading?',301000),null);
});

test('weekly checklist labels Taipei dates, filters completed and sample records, and describes gaps',async()=>{
 const question='What needs my attention this week?';
 assert.equal(isWeeklyChecklist(question),true);
 assert.equal((await answerWeeklyChecklist(null,question)).status,'handoff');
 const result=await answerWeeklyChecklist({user:{id:'owner'},url:'',key:'',token:''},question,{
  now:new Date('2026-11-27T17:00:00Z'),
  readRecords:async()=>({
   assignments:{partial:false,rows:[
    {title:'Open lab',status:'open',due_at:'2026-11-28T17:00:00Z'},
    {title:'Submitted lab',status:'submitted',due_at:'2026-11-28'},
    {title:'Sample lab',status:'open',due_at:'2026-11-28',source_mode:'sample'},
    {title:'Next week lab',status:'open',due_at:'2026-12-01'},
   ]},
   fees:null,
   leave:{partial:false,rows:[{status:'draft',starts_on:'2026-11-28'}]},
   tasks:{partial:true,rows:[{title:'Past task',due_at:'2026-11-27'}]},
  }),
  readTimetable:async()=>({studentRecordFound:true,courses:[{title:'Sunday lab',sourceMode:'verified',weekday:7,
    termStartsOn:'2026-11-01',termEndsOn:'2026-12-05',startsAt:'09:00',endsAt:'10:00',room:'R101'}]}),
  readMoodle:async()=>({enabled:true,assignmentCoverage:{byStatus:{unknown:145,not_submitted:1,draft:0}},assignments:[
   {title:'Moodle lab',courseTitle:'Design',status:'not_submitted',capturedAt:'2026-11-26T06:00:00Z',dueText:'2026年 11月 29日(Sun) 00:00',url},
   {title:'Unknown lab',status:'unknown',dueText:'2026年 11月 29日(Sun) 00:00'},
  ]}),
 });
 assert.match(result.answer,/2026-11-23 to 2026-11-29/);
 assert.match(result.answer,/2026-11-29.*Open lab/);
 assert.match(result.answer,/Past task/);
 assert.match(result.answer,/2026-11-29.*Sunday lab/);
 assert.match(result.answer,/Leave draft/);
 assert.match(result.answer,/145 imported Moodle assignments have unknown/);
 assert.match(result.answer,/Pending fees could not be checked/);
 assert.match(result.answer,/partial list/);
 assert.doesNotMatch(result.answer,/Submitted lab|Sample lab|Next week lab|Unknown lab/);
 assert.ok(result.answer.includes(url));
});

test('planner reuses verified term evidence, then calls the API for a different term',async()=>{
 const {answerWithApplicationApis}=await import('../../server/applicationApiAgent.js');
 const operation={id:'records.get',method:'GET',path:'/api/affairs-data',description:'Owned records',readOnly:true,callable:true};
 const account={user:{id:'owner'},url:'https://example.test',key:'fixture',token:'fixture'};
 const evidenceKey=turnEvidenceKey('10000000-0000-4000-8000-000000000003','account:owner');
 let calls=0;
 const answer=async(question:string,term:string)=>{
  const decisions=[{kind:'describe',operationId:operation.id},
   {kind:'read',operationId:operation.id,queryJson:JSON.stringify({scope:'dtm-library',view:'courses',term}),bodyJson:'{}'},
   {kind:'answer',answer:'Course list',sourceIds:['account-api:0']}];
  return answerWithApplicationApis({account,question,deadline:Date.now()+60000,evidenceKey},{
   operations:()=>[operation],describe:()=>operation,decide:async()=>decisions.shift(),
   invoke:async()=>{calls++;return {ok:true,path:operation.path,data:{courses:[{title:'Course list'}]}};},
   verify:async()=>({ok:true}),
  });
 };
 await answer('Show my subjects for term one','1');
 const reused=await answer('Which subjects were included?','1');
 assert.equal(calls,1);
 assert.ok(reused?.activity?.some(step=>step.kind==='reuse-evidence'));
 await answer('What about the second semester?','2');
 assert.equal(calls,2);
});
