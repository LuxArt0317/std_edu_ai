import test from 'node:test';
import assert from 'node:assert/strict';
import {campusReadTasks,dispatchCampusReads} from '../../server/campusRequestDispatcher.js';

const question='can you search abuot elon musk about his latest updates and then check my grades as well, and give me the school news and how to connect wifi using windows';
const account={user:{id:'fixture'},url:'https://example.test',key:'fixture-key',token:'fixture-token'};
const deadline=()=>Date.now()+5000;
const news=async()=>({answer:'**2026-11-27** · [Campus announcement](https://www2.stu.edu.tw/latestnews_single.php?id=234773)',
 citations:[{title:'Campus announcement',url:'https://www2.stu.edu.tw/latestnews_single.php?id=234773'}]});

test('compound reply preserves order and isolates public search from account details',async()=>{
 const calls:string[]=[];
 const reply=await dispatchCampusReads({question,account,deadline:deadline(),history:[{role:'user',content:'My private record ID is 12345'}]},{
  news,
  web:async(q:string,opts:unknown)=>{
   assert.equal(q,'What are the latest public updates about elon musk?');
   assert.doesNotMatch(JSON.stringify(opts),/fixture|12345|grades/);
   calls.push('web');
   return {result:{answer:'Public updates with sources.',citations:[{title:'Public update',url:'https://example.test/news'}]}};
  },
  readGrades:async(owner:unknown,view:string)=>{
   assert.equal(owner,account);
   assert.equal(view,'transcript');
   calls.push('grades');
   return {academicGrades:{records:[{recordKind:'transcript',courseTitle:'Statistics II',gradeText:'A',sourceMode:'verified'},
    {recordKind:'transcript',courseTitle:'Sample course',gradeText:'F',sourceMode:'sample'}]}};
  },
 });
 assert.deepEqual(calls.sort(),['grades','web']);
 assert.deepEqual(reply.answer.match(/^### .+$/gm),['### Public web updates','### Your grades','### School news','### Wi-Fi setup']);
 assert.match(reply.answer,/Statistics II · A/);
 assert.match(reply.answer,/2026-11-27.*latestnews_single/);
 assert.match(reply.answer,/computer-net-windows/);
 assert.doesNotMatch(reply.answer,/Sample course/);
 assert.equal(reply.activity.length,4);
});

test('guest grade scope stays untouched and a timed-out source leaves other sections intact',async()=>{
 const reply=await dispatchCampusReads({question,deadline:Date.now()+80},{
  news,web:()=>new Promise(()=>{}),
  readGrades:async()=>assert.fail('No guest record read'),
 });
 assert.match(reply.answer,/Sign in to School Affairs/);
 assert.match(reply.answer,/2026-11-27/);
 assert.match(reply.answer,/STU-Dot1x/);
 assert.equal(reply.activity.find((step:{kind:string})=>step.kind==='campus-web').status,'unavailable');
 assert.equal(reply.verification,undefined);
});

test('public Wi-Fi uses no private records, and an unavailable tracker falls back to owned Moodle',async()=>{
 const direct=await dispatchCampusReads({question:'how to connect to school wifi',account,deadline:deadline()},
  {readGrades:async()=>assert.fail(),readMoodle:async()=>assert.fail(),readTracker:async()=>assert.fail()});
 assert.match(direct.answer,/STU-Dot1x/);
 let imports=0;
 for(const readTracker of [async()=>({rows:[]}),async()=>{throw Error('offline');}]){
  const reply=await dispatchCampusReads({question:'can you check for my latest assignments',account,deadline:deadline()},{
   readTracker,
   readMoodle:async(owner:unknown,query:unknown)=>{
    assert.equal(owner,account);assert.deepEqual(query,{view:'assignments'});imports++;
    return {enabled:true,assignmentCoverage:{coursesChecked:1,byStatus:{unknown:1}},assignments:[
     {title:'Known lab',status:'not_submitted'},{title:'Uncaptured lab',status:'unknown'},
    ]};
   },
  });
  assert.match(reply.answer,/Known lab · Not submitted at capture/);
  assert.match(reply.answer,/Uncaptured lab · Submission status unknown/);
 }
 assert.equal(imports,2);
 assert.equal(campusReadTasks('check my grades and submit a leave request'),null);
 assert.equal(campusReadTasks('search about my private records latest updates and check my grades'),null);
});

test('grades and priorities are separate reads and an empty transcript keeps the checklist',async()=>{
 const q='can you check my grades and check if there are anything i need to prioritize';
 assert.deepEqual(campusReadTasks(q)?.map(task=>task.kind),['grades','priorities']);
 const reply=await dispatchCampusReads({question:q,account,deadline:deadline()},{
  readGrades:async()=>({academicGrades:{records:[]}}),
  readMoodle:async()=>({enabled:true,courses:[]}),
  checklist:async(owner:unknown)=>{assert.equal(owner,account);return {status:'answered',answer:'Priority checklist fixture.',citations:[]};},
 });
 assert.match(reply.answer,/no grade rows/);
 assert.match(reply.answer,/Priority checklist fixture/);
 assert.equal(reply.activity.length,2);
});

test('unseen tasks start together, and a follow-up waits on its declared inputs',async()=>{
 const calls:string[]=[];
 let release!:()=>void;
 const wait=new Promise<void>(resolve=>{release=resolve;});
 const q='Find my payment deadline and explain the library hours, then help me decide what to do first';
 const run=dispatchCampusReads({question:q,account,deadline:deadline()},{
  plan:async()=>[
   {kind:'account',question:'Find my payment deadline',dependsOn:[]},
   {kind:'public',question:'explain the library hours',dependsOn:[]},
   {kind:'synthesize',question:'help me decide what to do first',dependsOn:[0,1]},
  ],
  readWithAgent:async(input:any,options:any)=>{
   assert.equal(options.readOnly,true);
   calls.push(input.account?'private':'public');
   if(input.account)await wait;else assert.deepEqual(input.history,[]);
   return {status:'answered',answer:input.account?'Your recorded deadline is Friday.':'Public hours are listed.'};
  },
  compose:async(_name:string,_schema:unknown,_prompt:string,input:any)=>{
   calls.push('synthesis');
   assert.equal(input.results.length,2);
   return {answer:'Check the Friday deadline first.'};
  },
 });
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(calls,['private','public']);
 release();
 const reply=await run;
 assert.deepEqual(calls,['private','public','synthesis']);
 assert.match(reply.answer,/Check the Friday deadline first/);
});

test('dependent task is skipped when its input is unavailable',async()=>{
 const reply=await dispatchCampusReads({question:'Find my exam, then make a plan',account,deadline:deadline()},{
  plan:async()=>[{kind:'account',question:'Find my exam',dependsOn:[]},{kind:'synthesize',question:'make a plan',dependsOn:[0]}],
  readWithAgent:async()=>null,compose:async()=>assert.fail('No verified exam evidence'),
 });
 assert.match(reply.answer,/depends on an earlier result/);
});

test('semantic planner rejects invented spans and dependencies into public web',async()=>{
 const {planCampusSequence}=await import('../../server/campusSequencePlan.js');
 const q='Read my transcript and search for campus news';
 const first={kind:'account',question:'Read my transcript',dependsOn:[]};
 const web={kind:'web',question:'search for campus news',dependsOn:[]};
 assert.ok(await planCampusSequence(q,deadline(),async()=>({tasks:[first,web]})));
 assert.equal(await planCampusSequence(q,deadline(),async()=>({tasks:[first,{...web,dependsOn:[0]}]})),null);
 assert.equal(await planCampusSequence(q,deadline(),async()=>({tasks:[first,{...web,question:'search my student ID'}]})),null);
 assert.equal(await planCampusSequence('Read my grades and submit my application',deadline(),async()=>assert.fail()),null);
});

test('the sequence record agent cannot prepare a write proposal',async()=>{
 const {answerWithApplicationApis}=await import('../../server/applicationApiAgent.js');
 const operations=()=>[{id:'write.post',method:'POST',path:'/api/affairs-action',readOnly:false,callable:true}];
 const plans=[{kind:'describe',operationId:'write.post'},{kind:'propose',operationId:'write.post',queryJson:'{}',bodyJson:'{}'},{kind:'delegate'}];
 const answer=await answerWithApplicationApis({account,question:'Read my records',deadline:Date.now()+60000},{
  operations,describe:()=>operations()[0],readOnly:true,decide:async()=>plans.shift(),
  propose:async()=>assert.fail('A read-only task must not prepare an action'),
 });
 assert.equal(answer,null);
});

test('misspelled ordinary assignment request checks imported Moodle when tracker is empty',async()=>{
 const q='can you check my assignmetns';
 assert.equal(campusReadTasks(q)?.[0]?.kind,'assignments');
 const reply=await dispatchCampusReads({question:q,account,deadline:deadline()},{
  readTracker:async()=>({rows:[]}),
  readMoodle:async()=>({enabled:true,assignmentCoverage:{coursesChecked:1,byStatus:{unknown:1}},assignments:[{title:'Imported assignment',status:'unknown'}]}),
 });
 assert.match(reply.answer,/Imported assignment · Submission status unknown/);
 assert.doesNotMatch(reply.answer,/sample DTM/);
 assert.equal(campusReadTasks('can you check my account'),null);
});

test('older assignment follow-up reads earlier imported terms and skips the current tracker',async()=>{
 const reply=await dispatchCampusReads({question:'hwo about older assignments',history:[
  {role:'user',content:'check my assignmetns'},
  {role:'assistant',content:'Here are assignments from imported Moodle.'},
 ],account,deadline:deadline()},{
  readTracker:async()=>assert.fail('Current tracker cannot answer earlier imported terms'),
  readMoodle:async(_owner:unknown,query:unknown)=>{
   assert.deepEqual(query,{view:'assignments',period:'earlier'});
   return {enabled:true,assignmentCoverage:{coursesChecked:1,byStatus:{unknown:1}},
    assignments:[{title:'Older lab',term:'114學年度第2學期',status:'unknown'}]};
  },
 });
 assert.match(reply.answer,/Older lab · 114學年度第2學期 · Submission status unknown/);
 assert.doesNotMatch(reply.answer,/sample/i);
});

test('public-figure and grade history comparison resolves the public name and reads the owned transcript',async()=>{
 const {planCampusSequence}=await import('../../server/campusSequencePlan.js');
 const question='do you know about donald trump, im thinking he might be affecting my grades can you check his latest actions and compare it with my grades overtime';
 const tasks=await planCampusSequence(question,deadline(),async()=>({tasks:[
  {kind:'web',question:'check his latest actions',publicContext:'donald trump',dependsOn:[]},
  {kind:'grades',question:'my grades overtime',publicContext:'',dependsOn:[]},
  {kind:'synthesize',question:'compare it with my grades overtime',publicContext:'',dependsOn:[0,1]},
 ]}));
 assert.ok(tasks);
 const result=await dispatchCampusReads({question,account:{user:{id:'owner'}} as any,deadline:deadline()},{
  plan:async()=>tasks,
  web:async(query:string)=>{
   assert.equal(query,'What are the latest public actions involving donald trump?');
   return {result:null,attempted:true,discoveredSources:[{title:'Public update',url:'https://example.com/update'}]};
  },
  readGrades:async(account:any,view:string)=>{
   assert.equal(account.user.id,'owner');
   assert.equal(view,'transcript');
   return {academicGrades:{records:[{recordKind:'transcript',academicYear:114,semester:2,courseTitle:'Database Design',gradeText:'87'}]}};
  },
  compose:async()=>assert.fail('Cannot compare without public evidence'),
 });
 assert.match(result.answer,/Academic year 114, semester 2 · Database Design · 87/);
 assert.match(result.answer,/Public update.*example\.com\/update/);
 assert.match(result.answer,/couldn’t verify a summary/);
 assert.match(result.answer,/overlap, that alone would not show what affected your grades/);
});

test('grade fallback shows owned Moodle totals after empty or failed transcript reads',async()=>{
 for(const transcriptFails of [false,true]){
  const calls:string[]=[];
  const reply=await dispatchCampusReads({question:'what are my grades?',account,deadline:deadline()},{
   readGrades:async()=>{
    calls.push('transcript');
    if(transcriptFails)throw Error('private internal error');
    return {academicGrades:{records:[]}};
   },
   readAssessments:async()=>{calls.push('assessments');return {complete:true,grades:[{sourceMode:'verified',label:'Midterm',score:81,maximum:100}]};},
   readMoodle:async(owner:unknown,query:unknown)=>{
    assert.equal(owner,account);
    assert.deepEqual(query,{view:'grades'});
    calls.push('Moodle');
    return {enabled:true,courses:[
      {id:'81787',title:'Statistics II',term:'114學年度第2學期',gradeText:'126/130',percentageText:'96.92%'},
      {id:'81788',title:'Unknown total',gradeText:'-'},
    ]};
   },
  });
  assert.equal(calls[0],'transcript');
  assert.deepEqual(calls.slice(1).sort(),['Moodle','assessments']);
  assert.match(reply.answer,/Midterm · 81\/100/);
  assert.match(reply.answer,transcriptFails?/couldn’t load your transcript/:/no grade rows/);
  assert.match(reply.answer,/Statistics II\]\(\/dtm\/course\/import-81787\/grades\).*126\/130/);
  assert.match(reply.answer,/Moodle scores, separate from your academic transcript/);
  assert.doesNotMatch(reply.answer,/Unknown total|private internal error/);
 }
});

test('guest grade questions perform no transcript or Moodle reads',async()=>{
 const fail=async()=>assert.fail('Unexpected guest grade lookup');
 const reply=await dispatchCampusReads({question:'what are my grades?',deadline:deadline()},{readGrades:fail,readMoodle:fail});
 assert.match(reply.answer,/Sign in to School Affairs/);
});

test('grade-history graph keeps successful sources when another branch fails',async()=>{
 const reply=await dispatchCampusReads({question:'show all my grades over time',account,deadline:deadline()},{
  readGrades:async()=>({academicGrades:{records:[{recordKind:'transcript',courseTitle:'Database Design',gradeText:'87'}]}}),
  readMoodle:async()=>{throw Error('Moodle store unavailable');},
  readAssessments:async()=>({complete:true,grades:[{sourceMode:'verified',label:'Final exam',score:91,maximum:100}]}),
 });
 assert.match(reply.answer,/Database Design · 87/);
 assert.match(reply.answer,/couldn’t load your saved Moodle grades/);
 assert.match(reply.answer,/Final exam · 91/);
});

test('assignment discovery retains saved open items while checking independent Moodle entries',async()=>{
 const reply=await dispatchCampusReads({question:'check my assignments',account,deadline:deadline()},{
  readTracker:async()=>({rows:[{status:'open',title:'Tracker assignment'}]}),
  readMoodle:async()=>({enabled:true,assignments:[{title:'Moodle assignment',status:'unknown'}],
   assignmentCoverage:{coursesChecked:1,byStatus:{unknown:1}}}),
 });
 assert.match(reply.answer,/Tracker assignment/);
 assert.match(reply.answer,/Moodle assignment · Submission status unknown/);
});

test('retry resumes the original mixed request and reruns only its incomplete branches',async()=>{
 const original='do you know about donald trump, im thinking he might be affecting my grades can you check his latest actions and compare it with my grades overtime';
 const calls={web:0,grades:0,moodle:0,compose:0};
 const input={account,route:'/campus-assistant',evidenceKey:'fixture-original-retry',deadline:deadline(),allowPlanning:false};
 const deps={
  web:async()=>{calls.web++;return {result:{answer:'Sourced public update.',citations:[{title:'Public update',url:'https://example.test/update'}]}};},
  readGrades:async()=>{calls.grades++;return {academicGrades:{records:[]}};},
  readMoodle:async()=>{calls.moodle++;return {enabled:true,courses:calls.moodle===1?[]:[
   {id:'81787',title:'Database Design',term:'112學年度第2學期',gradeText:'166/200',percentageText:'83%'},
  ]};},
  readAssessments:async()=>({complete:true,grades:[]}),
  compose:async(_name:string,_schema:unknown,_instructions:string,input:{question:string;results:string[]})=>{
   calls.compose++;assert.equal(input.question,original);
   assert.match(input.results.join(' '),/Database Design.*166\/200/);
   return {answer:'The evidence does not establish a causal link.'};
  },
 };
 const first=await dispatchCampusReads({...input,question:original},deps);
 assert.match(first.answer,/couldn’t compare/);
 const history=[{role:'user',content:original},{role:'assistant',content:first.answer}];
 const second=await dispatchCampusReads({...input,history:[
  ...history,{role:'user',content:'can you try searching again'},
  {role:'assistant',content:'What would you like me to search for again?'},
  {role:'user',content:'can you try searching again you know what i mean'},
  {role:'assistant',content:'No academic transcript rows.'},
 ],question:'check again and compoare base on my previous propmts'},deps);
 assert.deepEqual(calls,{web:1,grades:2,moodle:2,compose:1});
 assert.match(second.answer,/Sourced public update/);
 assert.match(second.answer,/Database Design.*166\/200/);
 assert.match(second.answer,/does not establish a causal link/);
 assert.match(second.activity[0].detail,/Reused/);
 const guest=await dispatchCampusReads({...input,account:null,evidenceKey:'different-principal',history,question:'try again'},deps);
 assert.match(guest.answer,/Sign in to School Affairs/);
 assert.doesNotMatch(guest.answer,/Database Design/);
 assert.equal(calls.grades,2);
});

test('comparison routing leaves unrelated, scoped and new-topic requests to their existing handlers',async()=>{
 const history=[{role:'user',content:'do you know about donald trump, im thinking he might be affecting my grades can you check his latest actions and compare it with my grades overtime'}];
 const input={account,history,deadline:deadline(),allowPlanning:false};
 const unexpected=async()=>assert.fail('Comparison routing should not run a lookup');
 for(const question of [
  'Thanks, that helps.',
  'Check my transcript grades.',
  'Check again and compare my grades with last semester.',
  'Search again for academic calendar deadlines.',
  'Tell me about a public figure and compare their policies.',
 ]){
  const reply=await dispatchCampusReads({...input,question},{web:unexpected,readGrades:unexpected,readMoodle:unexpected,compose:unexpected});
  assert.equal(reply,null,question);
 }
});

test('broad Moodle materials questions read the owned import, with direct links and guest isolation',async()=>{
 const question='What DTM materials do I have?';
 const reply=await dispatchCampusReads({question,account,deadline:deadline()},{
  readMoodle:async(owner:unknown,query:unknown)=>{
   assert.equal(owner,account);
   assert.deepEqual(query,{view:'materials'});
   return {enabled:true,courses:[{id:'12',title:'Statistics II'}],
    activityPage:{total:2},activityCoverage:{coursesChecked:1},
    activities:[{courseId:'12',title:'Hypothesis testing',url:'/dtm/course/import-12?source=%2Fmod%2Furl%2Fview.php%3Fid%3D64',detailAvailable:false}]};
  },
  readWithAgent:async()=>assert.fail('Should use the imported material reader directly'),
 });
 assert.match(reply.answer,/2 material listings across 1 checked Moodle courses/);
 assert.match(reply.answer,/Hypothesis testing.*import-12.*Statistics II.*course outline/);
 const guest=await dispatchCampusReads({question,deadline:deadline()},{readMoodle:async()=>assert.fail('Unexpected guest read')});
 assert.match(guest.answer,/Sign in to School Affairs/);
});
