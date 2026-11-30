import assert from 'node:assert/strict';
import {test} from 'node:test';
import affairsAssistant from '../../api/affairs-assistant.ts';
import researchAssistant from '../../api/research-assistant.ts';

const accountOrigin='https://xiftudmvxphxcjtmfmib.supabase.co';
const fixtureToken='local-fixture-token-with-valid-length';
const question='What can you help me with?';
async function invoke(handler:typeof affairsAssistant|typeof researchAssistant,query:Record<string,string>,authorization?:string){
  const result:{status:number;body:unknown;headers:Headers}={status:200,body:null,headers:new Headers()};
  const response={
    status(code:number){result.status=code;return response;},
    setHeader(name:string,value:string){result.headers.set(name,value);},
    json(body:unknown){result.body=body;},
  };
  await handler({method:'POST',query,body:{question,history:[{role:'user',content:'Earlier question'}],route:'/dtm'},headers:authorization?{authorization}:{}},response);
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
    assert.deepEqual(JSON.parse(payload.input),{question,conversation:[{role:'user',content:'Earlier question'}],currentPage:'/dtm'});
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
  const accepted=await invoke(affairsAssistant,{workflow:'hosted'},'Bearer '+fixtureToken);
  assert.equal(accepted.status,200);
  assert.equal((accepted.body as {answer:string}).answer,'I can help you find campus information.');
  assert.equal(calls,1);
});
