import {readSupplementalLookups} from '../../server/accountSupplementalLookup.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {readDtmGradeReportEvidence} from '../../server/accountDtmGradeReportEvidence.js';
import {importLibrary,readLibrary,sourceKey,validateImport} from '../../server/local-dtm/store.js';
const owner={user:{id:'10000000-0000-4000-8000-000000000001',email:'owner@example.test'},url:'https://xiftudmvxphxcjtmfmib.supabase.co',key:'fixture-key',token:'fixture-token'} as never;
const stranger={user:{id:'stranger',email:'stranger@example.test'}} as never;
const course={id:'12',title:'Real course',term:'115學年度第1學期',code:'C12',instructor:'Teacher'};
const page={url:'https://dtm.stu.edu.tw/course/view.php?id=12',courseId:'12',title:'Real course',text:'Course contents',activities:[{id:'module-123',title:'Essay',kind:'assign',section:'作業區',description:'Write an essay',availability:'',url:'https://dtm.stu.edu.tw/mod/assign/view.php?id=123'}],tables:[],links:[]};
test('local Moodle import persists and isolates callers, upserts, and disables on Vercel',async()=>{
 const old={path:process.env.LOCAL_DTM_DATABASE,email:process.env.LOCAL_DTM_IMPORT_EMAIL,vercel:process.env.VERCEL,env:process.env.VERCEL_ENV};const directory=mkdtempSync(join(tmpdir(),'moodle-library-'));
 process.env.LOCAL_DTM_DATABASE=join(directory,'db.sqlite');process.env.LOCAL_DTM_IMPORT_EMAIL='owner@example.test';delete process.env.VERCEL;process.env.VERCEL_ENV='development';
 try{await importLibrary(owner,{courses:[course],pages:[page]});const first=await readLibrary(owner);assert.equal(first.courses.length,1);const viaAssistant=await readDtmGradeReportEvidence(owner,{question:'Show all my Moodle grades'});assert.equal(viaAssistant.readState,'ok');assert.equal(viaAssistant.evidence.provenance,'imported');const throughPipeline=await readSupplementalLookups({tools:['dtmGradeReport'],question:'Show all my Moodle grades',route:'/',history:[],snapshot:{} as never,deadline:Date.now()+10000,readers:{dtmGradeReport:async()=>viaAssistant}});assert.equal(throughPipeline[0].readState,'ok');assert.equal(JSON.parse(viaAssistant.evidence.content).courses.length,1);assert.equal(first.counts.activities,1);assert.equal(first.pending,undefined);assert.equal((await readLibrary(owner,{view:'coverage'})).pending?.length,1);assert.equal(statSync(process.env.LOCAL_DTM_DATABASE).mode&0o777,0o600);
 const detail=await readLibrary(owner,{course_id:'12'});assert.equal(detail.pages[0].text,'Course contents');assert.equal((await readLibrary(stranger,{course_id:'12'})).pages.length,0);assert.equal((await readLibrary(stranger)).courses.length,0);
 await assert.rejects(importLibrary(stranger,{courses:[course],pages:[page]}),/cannot import/);await assert.rejects(readLibrary({} as never),/Sign in/);
 await importLibrary(owner,{courses:[course],pages:[{...page,text:'Updated contents'}]});assert.equal((await readLibrary(owner,{q:'Updated'})).pages[0].text,'Updated contents');assert.equal((await readLibrary(owner)).counts.pages,1);
 await assert.rejects(importLibrary(owner,{courses:[course],pages:[{...page,url:'https://evil.test/course/view.php?id=12'}]}));assert.equal((await readLibrary(owner)).counts.pages,1);
 const quizList=await readLibrary(owner,{view:'activities',kind:'quiz'});
 assert.equal(quizList.activityPage?.total,0);
 const activityList=await readLibrary(owner,{view:'activities',kind:'assign'});
 assert.equal(activityList.activityPage?.total,1);
 assert.equal(activityList.activities?.[0].completionStatus,'unknown');
 assert.equal(activityList.activities?.[0].availabilityState,'unknown');
 await assert.rejects(readLibrary(owner,{view:'courses',kind:'quiz'}),/supported Moodle activity type/);
 const before=(await readLibrary(owner,{view:'assignments'})).assignments?.[0];
 assert.equal(before?.status,'unknown');
 assert.equal(before?.url,null);
 await importLibrary(owner,{courses:[course],pages:[{...page,url:page.activities[0].url,activities:[],
   tables:[[['繳交狀態','沒有繳交作業'],['規定繳交時間','2026年 12月 1日(Tue) 00:00']]]}]});
 const assignmentResult=await readLibrary(owner,{view:'assignments'});
 assert.equal(assignmentResult.assignmentCoverage?.byStatus.not_submitted,1);
 assert.equal(assignmentResult.assignments?.[0].url,'/dtm/course/import-12?source=%2Fmod%2Fassign%2Fview.php%3Fid%3D123');
 assert.equal((await readLibrary(stranger,{view:'assignments'})).assignmentCoverage?.total,0);
 const quizUrl='https://dtm.stu.edu.tw/mod/quiz/view.php?id=124';
 await importLibrary(owner,{courses:[course],pages:[{...page,activities:[...page.activities,
   {...page.activities[0],id:'module-124',title:'Midterm quiz',kind:'quiz',url:quizUrl}]}]});
 const uncapturedQuiz=(await readLibrary(owner,{view:'quizzes'})).quizzes?.[0];
 assert.equal(uncapturedQuiz?.detailAvailable,false);
 assert.equal(uncapturedQuiz?.attemptStatusText,null);
 const quizReview={url:'https://dtm.stu.edu.tw/mod/quiz/review.php?attempt=5678',summary:[['State','Finished'],['Score','8 / 10']],
   questions:[{number:'1',status:'Finished',prompt:'Explain a primary key.',response:'Identifies a row.',feedback:'Correct.',
     images:[{url:'https://dtm.stu.edu.tw/pluginfile.php/123/question/questiontext/5678/1/example.png',alt:'Schema'}]}]};
 const quizPage={...page,url:quizUrl,activities:[],quizReview,
   tables:[[['Attempt status','Finished'],['Attempts remaining','0'],['Final grade','8 / 10']]]};
 await importLibrary(owner,{courses:[course],pages:[quizPage]});
 const quiz=(await readLibrary(owner,{view:'quizzes',course_id:'12'})).quizzes?.[0];
 assert.equal(quiz?.attemptStatusText,'Finished');
 assert.equal(quiz?.attemptsRemainingText,'0');
 assert.equal(quiz?.releasedScoreText,'8 / 10');
 assert.match(quiz?.url??'',/quiz/);
 assert.equal(quiz?.reviewUrl,quiz?.url+'&review=1');
 assert.equal(quiz?.reviewScoreText,'8 / 10');
 assert.equal((await readLibrary(stranger,{view:'quizzes'})).quizCoverage?.total,0);
 const discussionUrl='https://dtm.stu.edu.tw/mod/forum/discuss.php?d=125';
 const forumPosts=[{subject:'Class discussion',byline:'Posted Tuesday',body:'Check the examples from class.'}];
 await importLibrary(owner,{courses:[course],pages:[{...page,url:discussionUrl,activities:[],forumPosts}]});
 const discussionKey=sourceKey(discussionUrl);
 assert.deepEqual((await readLibrary(owner,{course_id:'12',page_key:discussionKey})).pages[0].forumPosts,forumPosts);
 assert.equal((await readLibrary(owner,{course_id:'13',page_key:discussionKey})).pages.length,0);
 assert.equal((await readLibrary(stranger,{page_key:discussionKey})).pages.length,0);
 const quizKey=sourceKey(quizUrl);
 assert.deepEqual((await readLibrary(owner,{course_id:'12',page_key:quizKey})).pages[0].quizReview,quizReview);
 assert.equal((await readLibrary(stranger,{course_id:'12',page_key:quizKey})).pages.length,0);
 const unsafeReview={...quizReview,url:quizReview.url+'&sesskey=secret'};
 assert.throws(()=>validateImport({courses:[course],pages:[{...quizPage,quizReview:unsafeReview}]}),/Invalid quiz review/);
 const unsafeImage={...quizReview.questions[0].images[0],url:'https://thirdparty.test/pluginfile.php/question.png'};
 const wrongOrigin={...quizReview,questions:[{...quizReview.questions[0],images:[unsafeImage]}]};
 assert.throws(()=>validateImport({courses:[course],pages:[{...quizPage,quizReview:wrongOrigin}]}),/Invalid quiz review/);
 const resources=Array.from({length:151},(_,index)=>({
   ...page,url:'https://dtm.stu.edu.tw/mod/url/view.php?id='+String(80000+index),
   title:'Resource '+String(index),activities:[],
 }));
 await importLibrary(owner,{courses:[course],pages:resources});
 const lastResource=resources.at(-1)!;
 assert.ok(!(await readLibrary(owner,{course_id:course.id})).pages.some(row=>row.url===lastResource.url));
 const exact=(await readLibrary(owner,{course_id:course.id,page_key:sourceKey(lastResource.url)})).pages;
 assert.deepEqual(exact.map(row=>row.title),[lastResource.title]);
 process.env.VERCEL='1';
 process.env.VERCEL_ENV='production';
 await assert.rejects(readLibrary(owner),{status:503,message:'Hosted Moodle storage is not configured.'});
 await assert.rejects(readLibrary(owner,{view:'assets',course_id:'12'}),{status:503});
 await assert.rejects(importLibrary(owner,{courses:[course],pages:[page]}),/disabled/);
 }finally{for(const [key,value]of Object.entries({LOCAL_DTM_DATABASE:old.path,LOCAL_DTM_IMPORT_EMAIL:old.email,VERCEL:old.vercel,VERCEL_ENV:old.env})){if(value===undefined)delete process.env[key];else process.env[key]=value;}rmSync(directory,{recursive:true});}
});
test('source allowlist rejects credentials, control pages and bad activities',()=>{
 for(const url of ['https://dtm.stu.edu.tw/login/logout.php?sesskey=secret','https://dtm.stu.edu.tw/course/view.php?id=1&token=secret','https://evil.test/course/view.php?id=1','https://u:p@dtm.stu.edu.tw/course/view.php?id=1'])assert.throws(()=>sourceKey(url));
 assert.throws(()=>sourceKey('/mod/forum/discuss.php?d=125&d=126'));
 assert.throws(()=>sourceKey('/mod/forum/discuss.php?d=125#p1'));
 assert.throws(()=>validateImport({courses:[course],pages:[{...page,forumPosts:[]}]}));
 assert.throws(()=>validateImport({courses:[course],pages:[{...page,links:[{title:'Unsafe',url:'javascript:alert(1)'}]}]}));
 assert.throws(()=>validateImport({courses:[course],pages:[{...page,courseId:'99'}]}));
});

test('course discovery, term selection and structured activity/grade reads share exact owned UI links',async()=>{
 const previous={LOCAL_DTM_DATABASE:process.env.LOCAL_DTM_DATABASE,LOCAL_DTM_IMPORT_EMAIL:process.env.LOCAL_DTM_IMPORT_EMAIL,VERCEL:process.env.VERCEL,VERCEL_ENV:process.env.VERCEL_ENV};
 const directory=mkdtempSync(join(tmpdir(),'moodle-course-api-'));process.env.LOCAL_DTM_DATABASE=join(directory,'db.sqlite');process.env.LOCAL_DTM_IMPORT_EMAIL='owner@example.test';delete process.env.VERCEL;process.env.VERCEL_ENV='development';
 try{
 const other={...course,id:'13',term:'114學年度第2學期'};
 const report={...page,url:'https://dtm.stu.edu.tw/grade/report/user/index.php?id=12',text:'Grade report',activities:[],tables:[[['項目','權重','成績','範圍','百分比'],['課程總分','','85','0–100','85%']]]};
 const activities=Array.from({length:52},(_,i)=>({...page.activities[0],id:'module-'+(123+i),kind:i===51?'url':'assign',url:'https://dtm.stu.edu.tw/mod/'+(i===51?'url':'assign')+'/view.php?id='+(123+i)}));
 await importLibrary(owner,{courses:[course,other],pages:[{...page,activities},report]});
 const matches=await readLibrary(owner,{view:'courses',q:'C12',term:course.term});assert.equal(matches.courses.length,1);assert.equal(matches.pages.length,0);assert.equal(matches.courses[0].courseUrl,'/dtm/course/import-12');assert.equal(matches.courses[0].url,'/dtm/course/import-12/grades');assert.equal(matches.courses[0].gradeReportAvailable,true);assert.equal(matches.courses[0].gradeText,'85');
 const detail=await readLibrary(owner,{view:'grades',course_id:'12'});assert.equal(detail.pages.length,1);assert.equal(detail.pages[0].localUrl,matches.courses[0].url);assert.deepEqual(detail.pages[0].tables,report.tables);
 const list=await readLibrary(owner,{view:'activities',course_id:'12'});assert.equal(list.activities?.length,50);assert.equal(list.activityPage?.nextOffset,50);assert.equal(list.activities?.[0].detailAvailable,false);assert.match(list.activities?.[0].url??'',/\?source=/);assert.equal((await readLibrary(owner,{view:'activities',course_id:'12',offset:'50'})).activities?.length,2);
 const materials=await readLibrary(owner,{view:'materials',course_id:'12'});
 assert.equal(materials.activityPage?.total,1);
 assert.ok(materials.activities?.every(row=>row.kind==='url'));
 assert.equal((await readLibrary(stranger,{view:'materials',course_id:'12'})).activityPage?.total,0);
 assert.equal((await readLibrary(owner,{view:'courses',term:other.term})).courses[0].gradeReportAvailable,false);
 assert.equal((await readLibrary(stranger,{view:'activities',course_id:'12'})).activities?.length,0);assert.equal((await readLibrary(owner,{course_id:'12',term:other.term})).pages.length,0);
 for(const query of [{course_id:'bad'},{term:['bad']},{offset:'-1'},{offset:'1e2'}])await assert.rejects(readLibrary(owner,query),/Invalid|Choose/);
 }finally{for(const [key,value]of Object.entries(previous)){if(value===undefined)delete process.env[key];else process.env[key]=value;}rmSync(directory,{recursive:true});}
});

test('Postgres activity listing accepts entries without individual source pages', async t => {
 const previous = process.env.MOODLE_LIBRARY_BACKEND;
 process.env.MOODLE_LIBRARY_BACKEND = 'postgres';
 t.after(() => {
  if (previous === undefined) delete process.env.MOODLE_LIBRARY_BACKEND;
  else process.env.MOODLE_LIBRARY_BACKEND = previous;
 });
 t.mock.method(globalThis, 'fetch', async () => Response.json({
  courses: [course], grades: [], pages: [], counts: {pages: 0, activities: 1, gradeRows: 0},
  activities: [{
   id: 'module-123', courseId: '12', title: 'Essay', section: 'Assignments', kind: 'assign',
   description: '', availability: '', sourceKey: null, capturedKey: null,
  }],
 }));
 const result = await readLibrary(owner, {view: 'activities', course_id: '12'});
 assert.equal(result.activities?.[0].url, '/dtm/course/import-12');
 assert.equal(result.activities?.[0].detailAvailable, false);
 assert.equal(result.activities?.[0].completionStatus, 'unknown');
});
