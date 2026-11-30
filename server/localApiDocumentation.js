import {createReadStream} from 'node:fs';
import {createRequire} from 'node:module';
import {applicationApiOperations} from './applicationApiTools.js';

const require=createRequire(import.meta.url);
const assets={
  'swagger-ui.css':'text/css; charset=utf-8',
  'swagger-ui-bundle.js':'text/javascript; charset=utf-8',
};
const jsonObject={type:'object',additionalProperties:true};
const bearer=[{schoolSession:[]}];
const error={description:'The API rejected the request. See the JSON error message.'};
const response=description=>({description,content:{'application/json':{schema:jsonObject}}});
const param=(name,description='')=>({name,in:'query',description,schema:{type:'string'}});
const body=(schema=jsonObject)=>({required:true,content:{'application/json':{schema}}});
const base=title=>({openapi:'3.1.0',info:{title,version:'1.0.0'},servers:[{url:'/'}],
  components:{securitySchemes:{schoolSession:{type:'http',scheme:'bearer',description:'Bearer token accepted by the selected endpoint. School Affairs and Nexus sessions have separate scopes.'}}},paths:{}});

export function applicationApiSpec() {
  const spec=base('stu.best application APIs');
  spec.info.description='Direct HTTP endpoints used by the site. Local Swagger enables GET requests only. Chatbot tool discovery, reads, proposals, and confirmation are documented separately.';
  const definitions=[
    ['/api/campus-route',['get','post'],'Public campus directory and route calculation',false,'Campus'],
    ['/api/research-assistant',['get','post'],'School Affairs sign-in required for campus chat; public model options and school news',false,'Campus'],
    ['/api/affairs-assistant',['post'],'Signed-in School Affairs chat',true,'School Affairs'],
    ['/api/affairs-data',['get'],'Read owned School Affairs and Moodle records by scope',true,'School Affairs'],
    ['/api/affairs-action',['post'],'Submit a validated student action',true,'School Affairs'],
    ['/api/affairs-manage',['post'],'Manage authorized School Affairs records',true,'School Affairs'],
    ['/api/affairs-conversations',['get','post','delete'],'List, load, save, or delete the caller’s chats',true,'School Affairs'],
    ['/api/research-feedback',['post'],'Submit feedback for a public answer using its issued feedback token',false,'Campus'],
    ['/api/research-session',['get','post'],'Public research session and options',false,'Campus'],
    ['/api/school-assistant',['post'],'Protected Nexus assistant',true,'Nexus'],
    ['/api/crm-assistant',['post'],'Protected CRM assistant',true,'Nexus'],
    ['/api/knowledge-ingest',['post'],'Authorized knowledge ingestion',true,'Nexus'],
    ['/api/grade-scan',['post'],'Analyze a submitted grade image',true,'Nexus'],
  ];
  const catalog=applicationApiOperations();
  for(const [path,methods,summary,protectedEndpoint,tag] of definitions){
    spec.paths[path]={};
    for(const method of methods){
      const metadata=catalog.find(item=>item.path===path&&item.method.toLowerCase()===method);
      const operation={operationId:path.slice(5).replaceAll('-','_')+'_'+method,summary,tags:[tag],
        ...(metadata?.description?{description:metadata.description}:{}),security:protectedEndpoint?bearer:[],
        responses:{200:response('Successful response.'),400:error,401:error,403:error,503:error}};
      if(method==='post')operation.requestBody=body(metadata?.bodySchema||jsonObject);
      if(method==='get'){
        operation.parameters=(metadata?.queryFields??[]).filter(name=>name!=='resource').map(name=>param(name));
        if(path==='/api/research-assistant')operation.parameters.push(param('resource','Use school-news for dated official news and announcements.'),param('options','Use 1 for the model options catalog.'));
        if(path==='/api/affairs-data')operation.parameters.push(param('resource','Use the dedicated conversation or chatbot tools routes for those resources.'));
      }
      if(path==='/api/affairs-conversations'&&method==='delete')operation.parameters=[param('id','Conversation ID')];
      spec.paths[path][method]=operation;
    }
  }
  return spec;
}

export function chatbotToolSpec() {
  const spec=base('stu.best chatbot tools');
  spec.info.description='Read-only documentation for the authenticated assistant tool gateway. A tool is an operation the chatbot may select. The underlying site endpoint remains the authority for permissions. Proposed writes require confirmation.';
  const callable=applicationApiOperations().filter(item=>item.callable);
  const operationIds=callable.map(item=>item.id);
  const envelope=action=>({type:'object',additionalProperties:false,required:['action','operationId'],
    properties:{action:{const:action},operationId:{type:'string',enum:callable.filter(item=>item.readOnly===(action==='read')).map(item=>item.id)},query:jsonObject,body:jsonObject}});
  spec.paths['/api/assistant-api-tools']={
    get:{operationId:'describe_assistant_tools',tags:['Tool discovery'],summary:'List, search, or describe registered operations',
      security:bearer,parameters:[param('q','Search the registered catalog'),param('operationId','Describe one registered operation')],
      responses:{200:response('Operation descriptions and available input schemas.'),401:error,403:error,404:error}},
    post:{operationId:'dispatch_assistant_tool',tags:['Tool dispatch'],summary:'Read, prepare a review, or confirm a reviewed write',
      security:bearer,requestBody:body({oneOf:[envelope('read'),envelope('propose'),{
        type:'object',additionalProperties:false,required:['action','requestId','confirmationToken'],
        properties:{action:{const:'confirm'},requestId:{type:'string',format:'uuid'},confirmationToken:{type:'string'}},
      }]}),responses:{200:response('Read result, proposed action, or execution receipt.'),400:error,401:error,403:error,409:error,503:error}},
  };
  spec.components.schemas=Object.fromEntries(callable.map(item=>[item.id,{
    type:'object',title:item.id,
    description:`${item.method} ${item.path} · ${item.readOnly?'Read':'Requires review'}\n\n${item.description}`,
    properties:{operationId:{const:item.id},query:item.querySchema??jsonObject,body:item.bodySchema??jsonObject},
    'x-fixed-query':item.fixedQuery,
  }]));
  spec['x-assistant-operation-ids']=operationIds;
  return spec;
}

const page=tools=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>stu.best · ${tools?'Chatbot tools':'Application APIs'}</title>
<link rel="stylesheet" href="/api-docs/swagger-ui.css">
<style>body{margin:0;background:#fafafa}nav{padding:1rem max(1rem,calc((100vw - 1420px)/2));background:#143e34;color:white;display:flex;gap:1rem;align-items:center;flex-wrap:wrap;font:15px system-ui}nav a{color:white;text-underline-offset:.25em}nav a[aria-current]{font-weight:700}</style>
</head><body>
<nav aria-label="API documentation"><strong>stu.best API documentation</strong>
<a href="/api-docs/" ${tools?'':'aria-current="page"'}>Application APIs</a>
<a href="/api-docs/tools" ${tools?'aria-current="page"':''}>Chatbot tools</a>
</nav><main id="swagger-ui"></main>
<script src="/api-docs/swagger-ui-bundle.js"></script>
<script>SwaggerUIBundle({url:'${tools?'/api-docs/tools.json':'/api-docs/openapi.json'}',dom_id:'#swagger-ui',validatorUrl:null,persistAuthorization:false,supportedSubmitMethods:${tools?"[]":"['get']"},docExpansion:'list'});</script>
</body></html>`;

export function serveLocalApiDocumentation(request,response,pathname) {
  if(pathname!=='/api-docs'&&!pathname.startsWith('/api-docs/'))return false;
  response.setHeader('Cache-Control','no-store');
  response.setHeader('X-Content-Type-Options','nosniff');
  if(request.method!=='GET'){
    response.writeHead(405,{Allow:'GET'});response.end();return true;
  }
  const filename=pathname.slice('/api-docs/'.length);
  if(Object.hasOwn(assets,filename)){
    response.writeHead(200,{'Content-Type':assets[filename]});
    createReadStream(require.resolve('swagger-ui-dist/'+filename)).pipe(response);
  }else if(filename==='openapi.json'||filename==='tools.json'){
    response.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});
    response.end(JSON.stringify(filename==='tools.json'?chatbotToolSpec():applicationApiSpec()));
  }else if(['/api-docs','/api-docs/','/api-docs/tools'].includes(pathname)){
    response.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
    response.end(page(pathname.endsWith('/tools')));
  }else{response.writeHead(404);response.end();}
  return true;
}
