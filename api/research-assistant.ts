import {campusChatSettingsHandler} from '../server/campusChatSettings.js';
import {localPublicHostedAssistantHandler,hostedDefaultModel} from '../server/hostedCampusAssistant.js';
import {withVerifiedChatAccount} from '../server/assistantChatAccess.js';
import {schoolNewsHandler} from '../server/schoolNews.js';
import {conversationUpdateHandler} from '../server/conversationUpdates.js';
import handler from "../server/researchAssistantHandler.js";
import {withUserAssistantSettings} from '../server/assistantUserSettings.js';

export {createResearchAssistantHandler,detectEvidenceConflict} from "../server/researchAssistantHandler.js";
export const config = {maxDuration:300};
type Request=Parameters<typeof handler>[0] & {query?:Record<string,unknown>};
type Response=Parameters<typeof handler>[1];
const authenticatedUpdate=withVerifiedChatAccount<Request,Response,unknown>(conversationUpdateHandler);
const modelOptions=withUserAssistantSettings(handler,{defaultModel:hostedDefaultModel});

export default function researchAssistant(request:Request,response:Response){
  if(request.query?.resource==='chat-settings'||request.query?.resource==='chat-admin')return campusChatSettingsHandler(request,response);
  if(request.query?.resource==='school-news')return schoolNewsHandler(request,response);
  if(request.method==='GET'&&request.query?.options==='1'&&!request.query.resource)return modelOptions(request,response);
  if(request.query?.resource==='conversation-update')return authenticatedUpdate(request,response);
  return localPublicHostedAssistantHandler(request,response);
}
