import {newConversationId} from '../../src/services/assistantConversationId.js';

/** Return the actual replay, including partial results if an individual turn fails. */
export async function runConversationSequence(sequence,{ask,history=[],signal,onTurn=()=>{}}){
  const conversationId=newConversationId();
  const context=[...history];
  const turns=[];
  let error=null;
  let statusCode=200;
  for(const [index,turn] of sequence.entries()){
    if(signal?.aborted){error='Cancelled by you.';statusCode=0;break;}
    onTurn(index+1,sequence.length);
    try{
      const reply=await ask({question:turn.question,history:[...context],conversationId});
      turns.push({question:turn.question,reply});
      context.push({role:'user',content:turn.question},{role:'assistant',content:reply.answer});
    }catch(reason){
      statusCode=reason?.status||0;
      error=signal?.aborted?'Cancelled by you.':`Turn ${index+1}: ${reason?.message||'The request failed.'}`;
      break;
    }
  }
  const answer=turns.map(({question,reply},index)=>`### Turn ${index+1}\n\nStudent: ${question}\n\nAssistant: ${reply.answer}`).join('\n\n');
  const citations=[...new Map(turns.flatMap(({reply})=>reply.citations??[]).map(item=>[item.url,item])).values()];
  return {statusCode,error,body:{status:error?'handoff':'answered',answer,citations,sequence:turns,activity:[],suggestedQuestions:[]}};
}
