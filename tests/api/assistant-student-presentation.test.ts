import assert from 'node:assert/strict';
import test from 'node:test';
import {academicSourceRecords} from '../../server/academicSourcePolicy.js';
import {hasDemoWording,studentAssistantReply} from '../../server/assistantStudentPresentation.js';
import {createAssistantStream} from '../../server/assistantStream.js';

test('withholds a demo-backed answer instead of presenting its values as real',()=>{
 const reply=studentAssistantReply({
  status:'answered',answer:'Your sample DTM data lists a score of 8/10.',verification:{status:'verified'},
  citations:[{title:'Sample data'}],views:[],suggestedQuestions:['Show demo records'],
  activity:[{label:'Read sample data',detail:''},{label:'Checked availability',detail:''}],
 });
 assert.equal(reply.status,'handoff');
 assert.equal(reply.verification,undefined);
 assert.equal(reply.citations.length,0);
 assert.equal(reply.activity.length,1);
 assert.doesNotMatch(reply.answer,/sample|demo|8\/10/i);
});

test('excludes marked records across student domains while retaining real saved evidence',()=>{
 const data=academicSourceRecords({announcements:[{title:'Demo',sourceMode:'sample'},{title:'Deadline',sourceMode:'verified'}],
  charges:[{source_mode:'local_demo',amountDue:200}],
  tasks:[{source_mode:'demo',title:'Fake task'},{title:'Real task'}],
  dtm:{courses:[{code:'DTM-SAMPLE-101'},{code:'IMU101'}]}});
 assert.deepEqual(data.announcements.map((row:{title:string})=>row.title),['Deadline']);
 assert.equal(data.charges.length,0);
 assert.deepEqual(data.tasks.map((row:{title:string})=>row.title),['Real task']);
 assert.deepEqual(data.dtm.courses.map((row:{code:string})=>row.code),['IMU101']);
});

test('ordinary saved-result limitations and inline links are kept',()=>{
 const answer='No earlier assignments were found in the saved courses. [Open Moodle](/dtm).';
 assert.equal(studentAssistantReply({answer}).answer,answer);
 assert.equal(hasDemoWording('This is a sample question about admissions.'),false);
 assert.equal(hasDemoWording('這是示範資料。'),true);
});

test('JSON assistant responses apply the same student safeguard',()=>{
 let sent:unknown;
 const target={status(){return this;},json(value:unknown){sent=value;}};
 createAssistantStream(false,target as any).send(200,{status:'answered',answer:'This is sample data.'});
 assert.match(JSON.stringify(sent),/handoff/);
 assert.doesNotMatch(JSON.stringify(sent),/sample data/);
});

test('uses Moodle in replies and source labels while keeping links and identifiers',()=>{
 const reply=studentAssistantReply({
  answer:'Open [DTM grades](/dtm/grades) in DTM. See https://dtm.stu.edu.tw/ and `dtm`.',
  citations:[{title:'Dtm Library',sourceName:'DTM',url:'/dtm'}],
  activity:[{label:'Checked DTM',detail:'Read DTM grades'}],
 });
 assert.equal(reply.answer,'Open [Moodle grades](/dtm/grades) in Moodle. See https://dtm.stu.edu.tw/ and `dtm`.');
 assert.equal(reply.citations[0].title,'Moodle Library');
 assert.equal(reply.citations[0].url,'/dtm');
 assert.equal(reply.activity[0].detail,'Read Moodle grades');
});
