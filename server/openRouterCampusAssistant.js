import {safeWebSource} from './schoolWebSearch.js';

import {assistantModelSupportsImages,openRouterModels} from '../src/services/assistantPreferences.js';
export {openRouterModels};
export function configuredOpenRouterModels(){
  return (process.env.VERCEL_ENV==='production'||process.env.VERCEL_ENV==='development'&&process.env.VERCEL!=='1')
    &&process.env.OPENROUTER_API_KEY?.trim()
    ?openRouterModels:[];
}

export async function runOpenRouterCampusAgent({agent,input,runAction,report,signal}){
  const {model,reasoning,instructions}=agent;
  const fail=problem=>({problem});
  if(!configuredOpenRouterModels().includes(model))return fail('OpenRouter is unavailable in this environment.');
  const tools=agent.tools.map(tool=>tool.type==='web_search'?{
    type:'openrouter:web_search',
    parameters:{allowed_domains:tool.allowed_domains,search_context_size:tool.context_size},
  }:tool);
  const messages=typeof input==='string'?[{role:'user',content:input}]:[...input];
  if(!assistantModelSupportsImages(model)&&messages.some(item=>
    Array.isArray(item.content)&&item.content.some(part=>part.type==='input_image')))
    return fail('Choose an image-capable model to attach images.');
  const citations=new Map();
  const lookups=new Map();
  let finishing=false;
  // The shared request deadline bounds this loop and leaves time to summarize evidence.
  while(true){
    signal?.throwIfAborted();
    const response=await fetch('https://openrouter.ai/api/v1/responses',{
      method:'POST',redirect:'error',signal,
      headers:{Authorization:'Bearer '+process.env.OPENROUTER_API_KEY.trim(),'Content-Type':'application/json'},
      body:JSON.stringify({model,store:false,input:messages,reasoning,instructions,tools:finishing?[]:tools,parallel_tool_calls:true}),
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
    if(finishing)return fail('The agent repeated its lookups without producing an answer.');
    let foundNewLookup=false;
    const results=await Promise.all(calls.map(async call=>{
      let args;
      try{args=JSON.parse(call.arguments)}catch{args=null;}
      const allowed=runAction&&args&&typeof args==='object'&&!Array.isArray(args)&&tools.some(tool=>tool.name===call.name);
      let result;
      if(allowed){
        const key=JSON.stringify([call.name,Object.entries(args).sort(([a],[b])=>a.localeCompare(b))]);
        if(!lookups.has(key)){
          foundNewLookup=true;
          lookups.set(key,runAction({name:call.name,call_id:call.call_id,arguments:args}));
        }
        result=await lookups.get(key);
      }
      return {type:'function_call_output',call_id:call.call_id,output:result?.output??JSON.stringify({error:result?.error??'Tool unavailable.'})};
    }));
    messages.push(...output,...results);
    finishing=!foundNewLookup;
  }
}
