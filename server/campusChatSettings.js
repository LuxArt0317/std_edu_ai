import {readFile,writeFile,mkdir,rename,unlink} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {resolve,dirname} from 'node:path';
import {schoolAffairsDatabaseConfiguration,verifyAffairsToken} from './affairsWorkspace.js';
import {availableAssistantModels,validateAssistantModel} from './assistantAvailableModels.js';
import {openRouterModels} from './openRouterCampusAssistant.js';
import {defaultAssistantPreferences} from '../src/services/assistantPreferences.js';
import {defaultStarterQuestions,normalizeStarterQuestions} from '../src/services/campusStarterQuestions.js';

const administrators=new Set([
  'luxart0317@gmail.com',
  'winsonbaring10@gmail.com',
  'ralphjinkin@gmail.com',
  'nemesioveliganioiii@gmail.com',
  'vingiovanni12345@gmail.com',
  'condejericca@gmail.com',
]);
const local=()=>process.env.VERCEL_ENV==='development'&&process.env.VERCEL!=='1';
const file=()=>resolve('.evaluation-lab/campus-chat-settings.json');
const attachmentDefaults={allowAttachments:true,allowImages:true,showContextUsage:true};
const defaults=()=>({publicChat:local(),showModel:true,showThinking:true,...attachmentDefaults,model:defaultAssistantPreferences.model,thinking:defaultAssistantPreferences.thinking,workflow:'openai',starterQuestions:defaultStarterQuestions});
const workflowFor=model=>openRouterModels.includes(model)?'openrouter':'openai';
function parse(value){
  if(!value||typeof value!=='object'||Array.isArray(value)
    ||Object.keys(value).some(key=>!Object.hasOwn(defaults(),key))
    ||Object.keys(attachmentDefaults).some(key=>Object.hasOwn(value,key)&&typeof value[key]!=='boolean')
    ||typeof value.publicChat!=='boolean'||typeof value.showModel!=='boolean'||typeof value.showThinking!=='boolean'
    ||typeof value.model!=='string'||!['low','medium','high'].includes(value.thinking)
    ||!['openai','openrouter'].includes(value.workflow)||workflowFor(value.model)!==value.workflow)return null;
  const starterQuestions=Object.hasOwn(value,'starterQuestions')
    ?normalizeStarterQuestions(value.starterQuestions):defaultStarterQuestions;
  return starterQuestions?{...attachmentDefaults,...value,starterQuestions}:null;
}
async function database(settings,account){
  const {url,key}=schoolAffairsDatabaseConfiguration();
  const destination=url+'/rest/v1/campus_chat_settings?id=eq.true&select=settings';
  const response=await fetch(destination,{method:settings?'PATCH':'GET',redirect:'error',
    headers:{apikey:key,...(account?{Authorization:'Bearer '+account.token}:{}),...(settings?{'Content-Type':'application/json',Prefer:'return=representation'}:{})},
    body:settings?JSON.stringify({settings}):undefined,signal:AbortSignal.timeout(4000)});
  if(!response.ok)throw Error('Chat settings storage is unavailable.');
  const rows=await response.json();
  if(settings&&rows.length!==1)throw Error('Chat settings change was denied.');
  return parse(rows[0]?.settings);
}
export async function readCampusChatSettings(){
  const unavailable={...defaults(),publicChat:false,allowAttachments:false,allowImages:false};
  try{
    if(local())return parse(JSON.parse(await readFile(file(),'utf8')))??unavailable;
    return process.env.VERCEL_ENV?await database()??unavailable:defaults();
  }catch(error){
    return local()&&error?.code==='ENOENT'?defaults():unavailable;
  }
}
async function writeSettings(value,account){
  if(!local()){await database(value,account);return;}
  const path=file();
  await mkdir(dirname(path),{recursive:true,mode:0o700});
  const temporary=path+'.'+randomUUID();
  try{await writeFile(temporary,JSON.stringify(value),{mode:0o600,flag:'wx'});await rename(temporary,path);}
  finally{await unlink(temporary).catch(()=>{});}
}
export async function campusChatSettingsHandler(request,response){
  response.setHeader('Cache-Control','no-store');
  const admin=request.query?.resource==='chat-admin';
  if(!admin)return request.method==='GET'?response.status(200).json(await readCampusChatSettings()):response.status(405).json({error:'Method not allowed.'});
  if(!['GET','PATCH'].includes(request.method))return response.status(405).json({error:'Method not allowed.'});
  let account;
  try{account=await verifyAffairsToken(/^Bearer (\S+)$/i.exec(request.headers?.authorization??'')?.[1]);}
  catch{return response.status(401).json({error:'Sign in to School Affairs with Google.'});}
  let oauth=false;
  try{oauth=JSON.parse(Buffer.from(account.token.split('.')[1],'base64url').toString()).amr?.some(entry=>entry.method==='oauth')===true;}catch{/* The credential has no usable OAuth claim. */}
  const email=account.user.email?.toLowerCase();
  const isAdmin=oauth&&administrators.has(email)&&account.user.identities.some(identity=>
    identity.provider==='google'&&identity.identity_data?.email?.toLowerCase()===email&&identity.identity_data?.email_verified===true)
    &&account.user.identities.every(identity=>['google','email'].includes(identity.provider));
  if(!isAdmin)return response.status(403).json({error:'Only an authorized Google administrator can manage chat settings.'});
  if(request.method==='GET'){
    const settings=await readCampusChatSettings();
    const catalog=await availableAssistantModels().catch(()=>({models:[]}));
    return response.status(200).json({settings,models:[...new Set([settings.model,...catalog.models])]});
  }
  if(request.body&&Object.hasOwn(request.body,'starterQuestions')&&!normalizeStarterQuestions(request.body.starterQuestions))
    return response.status(400).json({error:'Use up to eight unique, nonblank starter questions per language, each on one line and at most 160 characters.'});
  const settings=parse(request.body);
  if(!settings)return response.status(400).json({error:'Choose a valid model, workflow, thinking level and visibility settings.'});
  const current=await readCampusChatSettings();
  if(!Object.hasOwn(request.body,'starterQuestions'))settings.starterQuestions=current.starterQuestions;
  if(settings.model!==current.model){
    try{await validateAssistantModel(settings.model);}
    catch{return response.status(400).json({error:'The selected model is unavailable.'});}
  }
  try{await writeSettings(settings,account);}
  catch{return response.status(503).json({error:'Chat settings could not be saved.'});}
  return response.status(200).json({settings});
}
