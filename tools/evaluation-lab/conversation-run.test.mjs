import assert from 'node:assert/strict';
import test from 'node:test';
import {conversationSample} from './conversation-sample.mjs';
import {runConversationSequence} from './conversation-run.mjs';

test('sample replays all turns in order using actual replies and one chat ID',async()=>{
 const queries=[];
 const run=await runConversationSequence(conversationSample.sequence,{
  ask:async args=>{queries.push(args);return {answer:'Actual reply '+queries.length,citations:[]};},
 });
 assert.equal(run.statusCode,200);
 assert.equal(run.body.sequence.length,7);
 assert.equal(new Set(queries.map(q=>q.conversationId)).size,1);
 assert.deepEqual(queries[1].history,[{role:'user',content:conversationSample.sequence[0].question},{role:'assistant',content:'Actual reply 1'}]);
 assert.equal(queries[6].history.length,12);
 assert.doesNotMatch(JSON.stringify(queries),/expectedAnswer|owned records/);
 assert.match(run.body.answer,/### Turn 7/);
});

test('failed turn keeps the completed transcript and stops before dependent turns',async()=>{
 let calls=0;
 const run=await runConversationSequence(conversationSample.sequence,{ask:async()=>{
  if(++calls===2)throw Object.assign(Error('Unavailable'),{status:503});
  return {answer:'First reply'};
 }});
 assert.equal(run.statusCode,503);
 assert.equal(run.body.sequence.length,1);
 assert.equal(calls,2);
 assert.match(run.error,/Turn 2: Unavailable/);
});
