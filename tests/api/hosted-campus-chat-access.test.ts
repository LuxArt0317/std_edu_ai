import assert from 'node:assert/strict';
import {test} from 'node:test';
import affairsAssistant from '../../api/affairs-assistant.ts';
import researchAssistant from '../../api/research-assistant.ts';

const accountOrigin='https://xiftudmvxphxcjtmfmib.supabase.co';
const fixtureToken='local-fixture-token-with-valid-length';
const image='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aFKsAAAAASUVORK5CYII=';
const question='What can you help me with?';
async function invoke(handler:typeof affairsAssistant|typeof researchAssistant,query:Record<string,string>,authorization?:string, images?:Array<{dataUrl:string}>){
  const result:{status:number;body:unknown;headers:Headers}={status:200,body:null,headers:new Headers()};
  const response={
    status(code:number){result.status=code;return response;},
    setHeader(name:string,value:string){result.headers.set(name,value);},
    json(body:unknown){result.body=body;},
  };
  await handler({method:'POST',query,body:{question,history:[{role:'user',content:'Earlier question'}],route:'/dtm',images},headers:authorization?{authorization}:{}},response);
  return result;
}

test('chat and commentary reject guests before model work',async t=>{
  t.mock.method(globalThis,'fetch',async()=>assert.fail('Guest must not make a provider request'));
  for(const [handler,query] of [[affairsAssistant,{workflow:'hosted'}],[affairsAssistant,{}],[researchAssistant,{}],[researchAssistant,{resource:'conversation-update'}]] as const){
    const result=await invoke(handler,query);
    assert.equal(result.status,401);
    assert.match(result.headers.get('cache-control')??'',/no-store/);
  }
});

test('only a verified School Affairs session can start Hosted Agents with recent context',async t=>{
  const settings={VITE_SUPABASE_URL:accountOrigin,VITE_SUPABASE_PUBLISHABLE_KEY:'fixture-publishable',OPENAI_API_KEY:'fixture-key'};
  const previous=Object.fromEntries(Object.keys(settings).map(key=>[key,process.env[key]]));
  Object.assign(process.env,settings);
  t.after(()=>{for(const [key,value] of Object.entries(previous)){if(value===undefined)delete process.env[key];else process.env[key]=value;}});
  let calls=0;
  t.mock.method(globalThis,'fetch',async (input:RequestInfo|URL,init?:RequestInit)=>{
    if(String(input)===accountOrigin+'/auth/v1/user'){
      return new Headers(init?.headers).get('authorization')==='Bearer '+fixtureToken
        ? Response.json({id:'fixture-student',identities:[{provider:'google'}]})
        : new Response(null,{status:401});
    }
    assert.equal(String(input),'https://api.openai.com/v1/agents/sessions');
    calls++;
    const payload=JSON.parse(String(init?.body));
    assert.equal(payload.agent.model,'gpt-6.1-terra');
    const providerText=typeof payload.input==='string'?payload.input:payload.input[0].content[0].text;
    assert.deepEqual(JSON.parse(providerText),{question,conversation:[{role:'user',content:'Earlier question'}],currentPage:'/dtm'});
    if(calls===3){
      assert.deepEqual(payload.input[0].content[1],{type:'input_image',image_url:image});
      assert.ok(!payload.agent.tools.some((tool:{name:string})=>tool.name==='search_official_campus_sources'));
    }
    assert.ok(payload.agent.tools.some((tool:{name:string})=>tool.name==='get_my_transcript'));
    assert.ok(!String(init?.body).includes(fixtureToken));
    return new Response([
      {type:'agent.session.turn.output_text.delta',delta:'I can help you find campus information.'},
      {type:'agent.session.turn.output_text.done'},
      {type:'agent.session.turn.completed'},
    ].map(event=>'data: '+JSON.stringify(event)+'\n\n').join(''));
  });
  const denied=await invoke(affairsAssistant,{workflow:'hosted'},'Bearer '+fixtureToken+'-invalid');
  assert.equal(denied.status,401);
  assert.equal(calls,0);
  const accepted=await invoke(affairsAssistant,{},'Bearer '+fixtureToken);
  assert.equal(accepted.status,200);
  assert.equal(accepted.headers.get('x-stu-assistant-model'),'gpt-6.1-terra');
  assert.equal((accepted.body as {answer:string}).answer,'I can help you find campus information.');
  assert.equal(calls,1);
  const legacy=await invoke(researchAssistant,{},'Bearer '+fixtureToken);
  assert.equal(legacy.status,200);
  assert.equal(calls,2);
  const imageTurn=await invoke(affairsAssistant,{workflow:'original'},'Bearer '+fixtureToken,[{dataUrl:image}]);
  assert.equal(imageTurn.status,200);
  assert.equal(calls,3);
  const invalid=await invoke(affairsAssistant,{},'Bearer '+fixtureToken,[{dataUrl:'https://example.invalid/image.png'}]);
  assert.equal(invalid.status,400);
  assert.equal(calls,3);
});

test('Hosted history and saved conversations can retain more than 24 messages',async()=>{
  const {hostedHistory}=await import('../../src/services/hostedChatLimits.js');
  const {sanitizeStoredConversation}=await import('../../server/assistantConversationData.js');
  const rows=Array.from({length:50},(_,index)=>({id:String(index),role:index%2?'assistant':'user',content:'chat history '.repeat(200)}));
  assert.equal(hostedHistory(rows).length,50);
  assert.equal(sanitizeStoredConversation(rows).length,50);
  assert.equal(hostedHistory(rows,3_000)[0]?.content,rows.at(-1)?.content);
});

test('Hosted processes more than 40 distinct tool calls in one batch',async()=>{
  const {runHostedCampusAgent}=await import('../../server/hostedCampusAssistant.js');
  const events=(items:unknown[])=>items.map(item=>'data: '+JSON.stringify(item)+'\n\n').join('');
  const calls=Array.from({length:43},(_,i)=>({type:'function_call',turn_id:'turn-fixture',call_id:String(i),name:'describe_campus_api',arguments:{operation_id:'affairs-data.get'}}));
  let submitted=0;
  const fetchSession=async (target:RequestInfo|URL,init?:RequestInit)=>{
    if(String(target).endsWith('/events')){
      const results=JSON.parse(String(init?.body)).events;
      assert.ok(results.every((result:{success:boolean})=>result.success));
      submitted=results.length;
      return Response.json({});
    }
    const agent=JSON.parse(String(init?.body)).agent;
    assert.deepEqual(agent.multi_agent,{enabled:true});
    return new Response(events([
      {type:'agent.session.requires_action',session:{id:'fixture-session',required_actions:calls}},
      {type:'agent.session.turn.output_text.delta',delta:'Done.'},
      {type:'agent.session.turn.completed'},
    ]));
  };
  const result=await runHostedCampusAgent('Check my school records.',{apiKey:'fixture-only',account:{user:{id:'fixture-student'},url:accountOrigin,key:'fixture',token:fixtureToken},fetchSession});
  assert.equal(result.status,'answered');
  assert.equal(submitted,calls.length);
});

test('the campus model catalog advertises the actual Hosted default',async t=>{
  t.mock.method(globalThis,'fetch',async (input:RequestInfo|URL)=>{
    assert.equal(String(input),'https://api.openai.com/v1/models');
    return Response.json({data:[{id:'gpt-6.2-astra'},{id:'gpt-6.1-terra'}]});
  });
  let options:unknown;
  const response={
    setHeader(){},
    status(code:number){assert.equal(code,200);return response;},
    json(body:unknown){options=body;},
  };
  await researchAssistant({method:'GET',headers:{},query:{options:'1'}},response);
  assert.equal((options as {defaultModel:string}).defaultModel,'gpt-6.1-terra');
  assert.deepEqual((options as {models:string[]}).models,['gpt-6.2-astra','gpt-6.1-terra']);
});
