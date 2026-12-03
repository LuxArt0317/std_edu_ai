import {safeWebSource} from './schoolWebSearch.js';

export const openRouterModels=['deepseek/deepseek-v4-pro','deepseek/deepseek-v4.1-flash'];
export function configuredOpenRouterModels(){
  return (process.env.VERCEL_ENV==='production'||process.env.VERCEL_ENV==='development'&&process.env.VERCEL!=='1')
    &&process.env.OPENROUTER_API_KEY?.trim()
    ?openRouterModels:[];
}

export async function runOpenRouterCampusAgent({agent,input,runAction,report,signal}){
  const {model,reasoning,instructions}=agent;
  const fail=problem=>({problem});
  if(!configuredOpenRouterModels().includes(model))return fail('OpenRouter is unavailable in this environment.');
  const tools=agent.tools.map(tool=>tool.type==='web_search'?{type:'openrouter:web_search'}:tool);
  const messages=typeof input==='string'?[{role:'user',content:input}]:[...input];
  if(model==='deepseek/deepseek-v4-pro'&&messages.some(item=>
    Array.isArray(item.content)&&item.content.some(part=>part.type==='input_image')))
    return fail('Choose a model that supports images, such as DeepSeek V4.1 Flash.');
  const citations=new Map();
  for(let round=0;round<12;round++){
    const response=await fetch('https://openrouter.ai/api/v1/responses',{
      method:'POST',redirect:'error',signal,
      headers:{Authorization:'Bearer '+process.env.OPENROUTER_API_KEY.trim(),'Content-Type':'application/json'},
      body:JSON.stringify({model,store:false,input:messages,reasoning,instructions,tools}),
    });
    if(!response.ok){
      await response.body?.cancel();
      return fail(response.status===401?'OpenRouter rejected the configured API key.':response.status===402
        ?'The OpenRouter account needs available balance.':`OpenRouter returned HTTP ${response.status}.`);
    }
    const result=await response.json();
    const output=Array.isArray(result.output)?result.output:[];
    const calls=output.filter(item=>item.type==='function_call');
    const text=[];
    for(const item of output){
      if(item.type!=='message')continue;
      for(const part of item.content??[]){
        if(part.type==='output_text'&&part.text)text.push(part.text);
        for(const annotation of part.annotations??[]){
          const url=annotation.type==='url_citation'&&safeWebSource(annotation.url);
          if(url)citations.set(url,{url,title:annotation.title||new URL(url).hostname});
        }
      }
    }
    if(!calls.length){
      if(tools.some(tool=>tool.type==='openrouter:web_search')&&citations.size)
        report?.('openrouter-search','Checked the web','OpenRouter returned cited public sources.','complete');
      return {answer:text.join('\n\n'),citations:[...citations.values()].slice(0,12)};
    }
    messages.push(...output,...await Promise.all(calls.map(async call=>{
      let args;
      try{args=JSON.parse(call.arguments)}catch{args=null;}
      const allowed=runAction&&args&&typeof args==='object'&&!Array.isArray(args)&&tools.some(tool=>tool.name===call.name);
      const result=allowed?await runAction({name:call.name,call_id:call.call_id,arguments:args}):null;
      return {type:'function_call_output',call_id:call.call_id,output:result?.output??JSON.stringify({error:result?.error??'Tool unavailable.'})};
    })));
  }
  return fail('OpenRouter reached the lookup limit.');
}
