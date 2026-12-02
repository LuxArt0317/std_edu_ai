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
    assert.equal(payload.agent.reasoning.effort,'medium');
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
  assert.equal(accepted.headers.get('x-stu-assistant-thinking'),'medium');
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

test('Hosted Moodle file tool submits only exact activity metadata from the Postgres reader', async t => {
  const settings = {
    VITE_SUPABASE_URL: accountOrigin, VITE_SUPABASE_PUBLISHABLE_KEY: 'fixture-publishable',
    MOODLE_LIBRARY_BACKEND: 'postgres',
  };
  const previous = Object.fromEntries(Object.keys(settings).map(key => [key, process.env[key]]));
  Object.assign(process.env, settings);
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  const course = {id: '12', title: 'Statistics', term: '115-1', code: 'S12', instructor: 'Teacher'};
  const pageKey = '/mod/url/view.php?id=99';
  const file = 'https://dtm.stu.edu.tw/pluginfile.php/123/mod_resource/content/1/Textbook.pdf';
  const asset = {filename: 'Textbook.pdf', byte_size: 24, source_url: file, storage_path: 'private/book'};
  t.mock.method(globalThis, 'fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(String(input));
    assert.equal(url.origin, accountOrigin);
    assert.equal(new Headers(init?.headers).get('authorization'), 'Bearer ' + fixtureToken);
    if (url.pathname === '/auth/v1/user') {
      return Response.json({id: '10000000-0000-4000-8000-000000000001', email: 'student@example.test', identities: [{provider: 'google'}]});
    }
    if (url.pathname === '/rest/v1/rpc/read_moodle_library') {
      assert.equal(JSON.parse(String(init?.body)).p_page, pageKey);
      return Response.json({courses: [course], activities: [], grades: [], pages: [{
        payload: {url: 'https://dtm.stu.edu.tw' + pageKey, courseId: '12', links: [{url: file}]},
        captured_at: '2026-12-02T00:00:00Z',
      }]});
    }
    assert.equal(url.pathname, '/rest/v1/moodle_library_assets');
    assert.equal(url.searchParams.get('course_id'), 'eq.12');
    return Response.json([asset, {...asset, filename: 'Unrelated.pdf', source_url: file + '?forcedownload=1'}]);
  });
  const {runHostedCampusAgent} = await import('../../server/hostedCampusAssistant.js');
  let submitted = false;
  const result = await runHostedCampusAgent('Where is the Statistics textbook in Moodle?', {
    apiKey: 'fixture-only',
    account: {user: {id: '10000000-0000-4000-8000-000000000001'}, url: accountOrigin, key: 'fixture', token: fixtureToken},
    fetchSession: async (input: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      if (String(input).endsWith('/events')) {
        const reply = body.events[0];
        assert.equal(reply.success, true);
        assert.deepEqual(JSON.parse(reply.output).data, {assets: [{
          filename: 'Textbook.pdf', byte_size: 24, courseUrl: '/dtm/course/import-12',
          activityUrl: '/dtm/course/import-12?source=' + encodeURIComponent(pageKey),
        }]});
        submitted = true;
        return Response.json({});
      }
      const name = 'find_my_moodle_files';
      for (const toolName of [name, 'find_my_moodle_materials', 'list_my_moodle_activities', 'get_my_moodle_assignments', 'get_my_moodle_quizzes']) {
        assert.ok(body.agent.tools.some((tool: {name: string}) => tool.name === toolName));
      }
      assert.ok(body.agent.tools.some((tool: {name: string}) => tool.name === name));
      return new Response([
        {type: 'agent.session.requires_action', session: {id: 'fixture-session', required_actions: [{
          type: 'function_call', turn_id: 'turn-fixture', call_id: 'moodle-file', name,
          arguments: {course_id: '12', page_key: pageKey},
        }]}},
        {type: 'agent.session.turn.output_text.delta', delta: 'Open the Statistics textbook activity.'},
        {type: 'agent.session.turn.completed'},
      ].map(event => 'data: ' + JSON.stringify(event) + '\n\n').join(''));
    },
  });
  assert.equal(submitted, true);
  assert.equal(result.status, 'answered');
});

test('Hosted guidance search returns candidates before a chosen entry supplies facts', async () => {
  const {runHostedCampusAgent} = await import('../../server/hostedCampusAssistant.js');
  const calls = [
    {name: 'search_campus_guidance', arguments: {query: 'I will miss two classes tomorrow'}},
    {name: 'read_campus_guidance', arguments: {id: 'student-leave'}},
  ];
  let outputs: unknown[] = [];
  const result = await runHostedCampusAgent('Where do I report an absence?', {
    apiKey: 'fixture-only',
    account: {user: {id: 'fixture-student'}, url: accountOrigin, key: 'fixture', token: fixtureToken},
    fetchSession: async (target: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      if (String(target).endsWith('/events')) {
        assert.ok(body.events.every((event: {success: boolean}) => event.success));
        outputs = body.events.map((event: {output: string}) => JSON.parse(event.output).data);
        return Response.json({});
      }
      assert.ok(calls.every(call => body.agent.tools.some((tool: {name: string}) => call.name === tool.name)));
      return new Response([
        {type: 'agent.session.requires_action', session: {id: 'fixture-guidance', required_actions: calls.map((call, index) => ({
          ...call, type: 'function_call', call_id: String(index), turn_id: 'fixture-turn',
        }))}},
        {type: 'agent.session.turn.output_text.delta', delta: 'Use Student Leave.'},
        {type: 'agent.session.turn.completed'},
      ].map(event => 'data: ' + JSON.stringify(event) + '\n\n').join(''));
    },
  });
  assert.equal(result.status, 'answered');
  const candidates = outputs[0] as Record<string, unknown>[];
  assert.deepEqual(candidates.slice(0, 1), [{
    id: 'student-leave', question: 'Where is the leave (請假) section?',
    summary: 'Report an absence from one or more classes or school days.',
  }]);
  assert.ok(candidates.every(candidate => Object.keys(candidate).sort().join(',') === 'id,question,summary'));
  assert.match(JSON.stringify(outputs[1]), /\/school-affairs\/services\/leave/u);
});


test('Hosted guidance indexes every canonical FAQ question without answer prose', async () => {
  const {readFile} = await import('node:fs/promises');
  const {readCampusGuidance} = await import('../../server/campusGuidance.js');
  const faq = await readFile(new URL('../../docs/question-answer/README.md', import.meta.url), 'utf8');
  const questions = [...faq.matchAll(/^### (Q\d{2})[.] (.+)$/gmu)];
  assert.equal(questions.length, 53);
  for (const [, number, question] of questions) {
    const id = number === 'Q11' ? 'student-leave' : number === 'Q12' ? 'student-leave-history' : number.toLowerCase();
    const entry = readCampusGuidance(id);
    assert.equal(entry?.question, question);
    if (!['Q01', 'Q03', 'Q11', 'Q12'].includes(number)) assert.deepEqual(entry?.facts, []);
  }
});

test('Guidance hybrid search finds a meaning match without shared keywords and falls back on outage', async () => {
  const {searchCampusGuidance} = await import('../../server/campusGuidance.js');
  const {default: index} = await import('../../server/campusGuidance.embeddings.json', {with: {type: 'json'}});
  const results = await searchCampusGuidance('temporarily step away', {
    embed: async () => [index.entries['leave-of-absence'].vector],
  });
  assert.equal(results[0]?.id, 'leave-of-absence');
  assert.deepEqual(Object.keys(results[0]).sort(), ['id', 'question', 'summary']);
  const fallback = await searchCampusGuidance('file leave', {
    embed: async () => { throw Error('provider unavailable'); },
  });
  assert.equal(fallback[0]?.id, 'student-leave');
});

test('Hosted cutoff composes a partial response from completed reads when the Hosted stream stalls', async t => {
  const {runHostedCampusAgent} = await import('../../server/hostedCampusAssistant.js');
  const events = (items: unknown[]) => items.map(event => 'data: ' + JSON.stringify(event) + '\n\n').join('');
  let composed = false;
  const keepAlive = setTimeout(()=>{},1000);
  t.after(()=>clearTimeout(keepAlive));
  const result = await runHostedCampusAgent('How do I file leave?', {
    apiKey: 'fixture-only',
    account: {user:{id:'fixture-student'},url:accountOrigin,key:'fixture',token:fixtureToken},
    timeoutMs: 600,
    fetchSession: async (url: RequestInfo | URL, init?: RequestInit) => {
      if(String(url).endsWith('/events'))return Response.json({});
      const body = JSON.parse(String(init?.body));
      if (body.agent.tools.length === 0) {
        const input = JSON.parse(body.input);
        assert.equal(input.evidence[0].tool, 'read_campus_guidance');
        assert.match(JSON.stringify(input.evidence), /Student Leave form/u);
        composed = true;
        return new Response(events([
          {type:'agent.session.turn.output_text.delta',delta:'Open the Student Leave form.'},
          {type:'agent.session.turn.completed'},
        ]));
      }
      const signal = init?.signal as AbortSignal;
      return new Response(new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(events([
            {type:'agent.session.requires_action',session:{id:'fixture-session',required_actions:[
              {type:'function_call',call_id:'read',turn_id:'turn',name:'read_campus_guidance',arguments:{id:'student-leave'}},
            ]}},
          ])));
          signal.addEventListener('abort', () => controller.error(signal.reason), {once:true});
        },
      }));
    },
  });
  assert.equal(composed,true);
  assert.equal(result.status,'answered');
  assert.equal(result.answer,'Open the Student Leave form.');
  assert.ok(result.activity?.some(step=>step.label==='Returned a partial answer'));
});

test('Hosted timetable keeps Moodle instructors when School Affairs is empty or unavailable',async t=>{
  const previous=process.env.MOODLE_LIBRARY_BACKEND;
  process.env.MOODLE_LIBRARY_BACKEND='postgres';
  t.after(()=>{
    if(previous===undefined)delete process.env.MOODLE_LIBRARY_BACKEND;
    else process.env.MOODLE_LIBRARY_BACKEND=previous;
  });
  const id='10000000-0000-4000-8000-000000000001';
  const course={id:'12',code:'STAT',title:'Statistics',term:'Term 1',instructor:'Professor Lin'};
  let scheduleStatus='found';
  t.mock.method(globalThis,'fetch',async (target:RequestInfo|URL,init?:RequestInit)=>{
    const url=new URL(String(target));
    assert.equal(new Headers(init?.headers).get('authorization'),'Bearer '+fixtureToken);
    if(url.pathname==='/rest/v1/rpc/read_moodle_library'){
      assert.equal(JSON.parse(String(init?.body)).p_view,'courses');
      return Response.json({courses:[course],activities:[],grades:[],pages:[]});
    }
    assert.equal(url.pathname,'/rest/v1/affairs_enrollments');
    assert.equal(url.searchParams.get('student.user_id'),'eq.'+id);
    assert.equal(url.searchParams.get('section.source_mode'),'eq.verified');
    assert.match(url.searchParams.get('select')??'',/room,instructor/);
    if(scheduleStatus==='unavailable')return new Response(null,{status:503});
    return Response.json(scheduleStatus==='empty'?[]:[{
      status:'enrolled',student:{user_id:id},section:{
        weekday:1,starts_at:'09:00:00',ends_at:'10:00:00',room:'A201',instructor:'Professor Lin',
        course:{code:course.code,title:course.title},term:{label:course.term,starts_on:'2026-09-01',ends_on:'2027-01-01'},
      },
    }]);
  });
  const {runHostedCampusAgent}=await import('../../server/hostedCampusAssistant.js');
  for(scheduleStatus of ['found','empty','unavailable']){
    let submitted='';
    const name='get_my_class_schedule';
    await runHostedCampusAgent('Who teaches my classes and what rooms are they in?',{
      apiKey:'fixture-only',
      account:{user:{id,email:'student@example.test'},url:accountOrigin,key:'fixture',token:fixtureToken},
      fetchSession:async(target:RequestInfo|URL,init?:RequestInit)=>{
        const body=JSON.parse(String(init?.body));
        if(String(target).endsWith('/events')){
          submitted=body.events[0].output;
          return Response.json({});
        }
        assert.ok(body.agent.tools.some((tool:{name:string})=>tool.name===name));
        return new Response([
          {type:'agent.session.requires_action',session:{id:'fixture-session',required_actions:[
            {type:'function_call',turn_id:'turn-fixture',call_id:'schedule',name,arguments:{}},
          ]}},
          {type:'agent.session.turn.output_text.delta',delta:'Here is what I found.'},
          {type:'agent.session.turn.completed'},
        ].map(event=>'data: '+JSON.stringify(event)+'\n\n').join(''));
      },
    });
    assert.ok(submitted);
    const {data}=JSON.parse(submitted);
    assert.equal(data.schoolAffairs.status,scheduleStatus);
    assert.equal(data.moodle.courses[0].instructor,'Professor Lin');
    assert.equal(data.moodle.courses[0].room,undefined);
    if(scheduleStatus==='found'){
      assert.equal(data.schoolAffairs.meetings[0].room,'A201');
      assert.equal(data.schoolAffairs.meetings[0].instructor,'Professor Lin');
    }
  }
});
