import test from 'node:test';
import assert from 'node:assert/strict';
import {enqueueAssistantTurn,meaningfulAssistantUpdate} from '../../src/services/assistantTurnControl.ts';
test('queue remains FIFO beyond the former cap without mutating pending items',()=>{
 const first={id:'a',text:'first',images:[]},second={id:'b',text:'second',images:[]};const initial=[first];
 const next=enqueueAssistantTurn(initial,second);assert.deepEqual(next.map(x=>x.id),['a','b']);assert.deepEqual(initial,[first]);
 const queued=Array.from({length:25},(_,index)=>({...first,id:String(index)}));
 assert.deepEqual(enqueueAssistantTurn(queued,second).map(turn=>turn.id),[...queued.map(turn=>turn.id),'b']);
 assert.equal(queued.length,25);
});
test('updates follow relevant events, not routine calls or elapsed time',()=>{
 const step={kind:'api-read',label:'read',detail:'done',status:'complete' as const};assert.equal(meaningfulAssistantUpdate(step),false);
 assert.equal(meaningfulAssistantUpdate({...step,kind:'clarification-request'}),true);
 assert.equal(meaningfulAssistantUpdate({...step,kind:'api-answer-check',status:'unavailable'}),true);
 assert.equal(meaningfulAssistantUpdate({...step,kind:'api-answer-check'}),false);
});
