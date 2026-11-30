import {withVerifiedChatAccount} from '../server/assistantChatAccess.js';
import {schoolNewsHandler} from '../server/schoolNews.js';
import {conversationUpdateHandler} from '../server/conversationUpdates.js';
import handler from "../server/researchAssistantHandler.js";
import {withUserAssistantSettings} from '../server/assistantUserSettings.js';

export {createResearchAssistantHandler,detectEvidenceConflict} from "../server/researchAssistantHandler.js";
export const config = {maxDuration:120};
type Request=Parameters<typeof handler>[0] & {query?:Record<string,unknown>};
type Response=Parameters<typeof handler>[1];
const authenticatedChat=withVerifiedChatAccount<Request,Response,unknown>(withUserAssistantSettings((request:Request,response:Response)=>
  request.query?.resource==='conversation-update'?conversationUpdateHandler(request,response):handler(request,response)));
const modelOptions=withUserAssistantSettings(handler);

export default function researchAssistant(request:Request,response:Response){
  if(request.query?.resource==='school-news')return schoolNewsHandler(request,response);
  if(request.method==='GET'&&request.query?.options==='1'&&!request.query.resource)return modelOptions(request,response);
  return authenticatedChat(request,response);
}
