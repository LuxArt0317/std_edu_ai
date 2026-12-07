import assert from 'node:assert/strict';
import {test} from 'node:test';
import researchAssistant from '../../api/research-assistant.ts';
import {runOpenRouterCampusAgent} from '../../server/openRouterCampusAssistant.js';
import {defaultStarterQuestions} from '../../src/services/campusStarterQuestions.js';
import {assistantModelSupportsImages} from '../../src/services/assistantPreferences.js';

const origin='https://xiftudmvxphxcjtmfmib.supabase.co';
const token='student-fixture-token-with-valid-length';
const image='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aFKsAAAAASUVORK5CYII=';
const pro='deepseek/deepseek-v4-pro';
const flash='deepseek/deepseek-v4.1-flash';
const settings={publicChat:false,showModel:true,showThinking:true,model:pro,thinking:'medium',workflow:'openrouter'};

test('saved setting defaults and model capability apply to direct upload requests',async t=>{
  const env={VERCEL_ENV:'production',VITE_SUPABASE_URL:origin,VITE_SUPABASE_PUBLISHABLE_KEY:'fixture',OPENROUTER_API_KEY:'fixture'};
  const before=Object.fromEntries(Object.keys(env).map(key=>[key,process.env[key]]));
  Object.assign(process.env,env);
  t.after(()=>{for(const [key,value] of Object.entries(before)){if(value===undefined)delete process.env[key];else process.env[key]=value;}});
  let saved:Record<string,unknown>|null=settings;
  t.mock.method(globalThis,'fetch',async (target:RequestInfo|URL)=>{
    const url=new URL(String(target));
    assert.equal(url.origin,origin);
    if(url.pathname==='/auth/v1/user')return Response.json({id:'fixture-student',identities:[{provider:'google'}]});
    assert.equal(url.pathname,'/rest/v1/campus_chat_settings');
    return saved?Response.json([{settings:saved}]):new Response(null,{status:503});
  });
  async function request(method:string,body?:Record<string,unknown>){
    const result={status:0,body:null as unknown};
    const response={setHeader(){},status(code:number){result.status=code;return response;},json(value:unknown){result.body=value;}};
    await researchAssistant({method,headers:{authorization:'Bearer '+token},query:method==='GET'?{resource:'chat-settings'}:{},body},response);
    return result;
  }
  assert.deepEqual((await request('GET')).body,{...settings,allowAttachments:true,allowImages:true,showContextUsage:true,starterQuestions:defaultStarterQuestions});
  const upload={question:'Describe this image',images:[{dataUrl:image}]};
  assert.equal(assistantModelSupportsImages(pro),false);
  assert.equal(assistantModelSupportsImages(flash),true);
  assert.equal(assistantModelSupportsImages('future/unknown'),false);
  assert.equal((await request('POST',upload)).status,400);
  saved={...settings,model:flash,allowAttachments:false};
  assert.equal((await request('POST',upload)).status,403);
  saved={...settings,model:flash,allowAttachments:true,allowImages:false,showContextUsage:false};
  assert.equal((await request('POST',upload)).status,403);
  assert.equal((await request('POST',{question:'Read this',files:[{}]})).status,400);
  assert.equal(((await request('GET')).body as typeof saved).showContextUsage,false);
  saved=null;
  assert.equal((await request('POST',upload)).status,403);
});

test('OpenRouter continues beyond twelve distinct rounds and finalizes when lookups repeat',async t=>{
  const env={VERCEL_ENV:'production',OPENROUTER_API_KEY:'fixture'};
  const before=Object.fromEntries(Object.keys(env).map(key=>[key,process.env[key]]));
  Object.assign(process.env,env);
  t.after(()=>{for(const [key,value] of Object.entries(before)){if(value===undefined)delete process.env[key];else process.env[key]=value;}});
  let requests=0,reads=0;
  const tool={type:'function',name:'lookup'};
  t.mock.method(globalThis,'fetch',async (target:RequestInfo|URL,init?:RequestInit)=>{
    assert.equal(String(target),'https://openrouter.ai/api/v1/responses');
    const payload=JSON.parse(String(init?.body));
    assert.equal(payload.parallel_tool_calls,true);
    requests++;
    if(requests===15){
      assert.deepEqual(payload.tools,[]);
      assert.equal(payload.input.at(-1).output,'row 13');
      return Response.json({output:[{type:'message',content:[{type:'output_text',text:'Found 13 results.'}]}]});
    }
    assert.deepEqual(payload.tools,[tool,{type:'openrouter:web_search',parameters:{allowed_domains:['stu.edu.tw'],search_context_size:'medium'}}]);
    const call={type:'function_call',name:'lookup',call_id:'call-'+requests,arguments:JSON.stringify({id:Math.min(requests,13)})};
    return Response.json({output:requests===1?[call,{...call,call_id:'duplicate'}]:[call]});
  });
  const result=await runOpenRouterCampusAgent({
    agent:{model:pro,reasoning:{effort:'medium'},instructions:'Use the tools.',tools:[tool,{type:'web_search',allowed_domains:['stu.edu.tw'],context_size:'medium'}]},
    input:'Find the records',signal:AbortSignal.timeout(1000),
    runAction:async({arguments:{id}})=>{reads++;return {output:'row '+id};},
  });
  assert.equal(result.answer,'Found 13 results.');
  assert.equal(reads,13);
});

test('starter questions preserve order and empty locales, with writes limited to authorized admins',async t=>{
  const env={VERCEL_ENV:'production',VITE_SUPABASE_URL:origin,VITE_SUPABASE_PUBLISHABLE_KEY:'fixture'};
  const before=Object.fromEntries(Object.keys(env).map(key=>[key,process.env[key]]));
  Object.assign(process.env,env);
  t.after(()=>{for(const [key,value] of Object.entries(before)){if(value===undefined)delete process.env[key];else process.env[key]=value;}});
  const adminToken='test.'+Buffer.from(JSON.stringify({amr:[{method:'oauth'}]})).toString('base64url')+'.fixture';
  let saved:Record<string,unknown>=settings;
  let writes=0;
  t.mock.method(globalThis,'fetch',async (target:RequestInfo|URL,init?:RequestInit)=>{
    const url=new URL(String(target));
    assert.equal(url.origin,origin);
    if(url.pathname==='/auth/v1/user'){
      const email=new Headers(init?.headers).get('authorization')==='Bearer '+adminToken?'winsonbaring10@gmail.com':'student@example.invalid';
      return Response.json({id:'fixture',email,identities:[{provider:'google',identity_data:{email,email_verified:true}}]});
    }
    assert.equal(url.pathname,'/rest/v1/campus_chat_settings');
    if(init?.method==='PATCH'){
      writes++;
      assert.equal(new Headers(init.headers).get('authorization'),'Bearer '+adminToken);
      saved=JSON.parse(String(init.body)).settings;
    }
    return Response.json([{settings:saved}]);
  });
  async function request(resource:string,method:string,body?:unknown,bearer?:string){
    const result={status:0,body:null as unknown};
    const response={setHeader(){},status(code:number){result.status=code;return response;},json(value:unknown){result.body=value;}};
    await researchAssistant({method,headers:bearer?{authorization:'Bearer '+bearer}:{},query:{resource},body},response);
    return result;
  }

  const starterQuestions={en:['  How do I file leave?  ','Where are my grades?'],'zh-TW':[]};
  assert.equal((await request('chat-admin','PATCH',{...settings,starterQuestions})).status,401);
  assert.equal((await request('chat-admin','PATCH',{...settings,starterQuestions},token)).status,403);
  for(const en of [[''],['Campus?','CAMPUS?'],['a'.repeat(161)],Array(9).fill('Question?')]){
    assert.equal((await request('chat-admin','PATCH',{...settings,starterQuestions:{en,'zh-TW':[]}},adminToken)).status,400);
  }
  assert.equal(writes,0);
  assert.equal((await request('chat-admin','PATCH',{...settings,starterQuestions},adminToken)).status,200);
  const result=await request('chat-settings','GET');
  assert.deepEqual((result.body as Record<string,unknown>).starterQuestions,{en:['How do I file leave?','Where are my grades?'],'zh-TW':[]});
  assert.equal((await request('chat-admin','PATCH',{...settings,showThinking:false},adminToken)).status,200);
  assert.deepEqual(saved.starterQuestions,(result.body as Record<string,unknown>).starterQuestions);
});
