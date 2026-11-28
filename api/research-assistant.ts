import {schoolNewsHandler} from '../server/schoolNews.js';
import {conversationUpdateHandler} from '../server/conversationUpdates.js';
import handler from "../server/researchAssistantHandler.js";
import {withUserAssistantSettings} from '../server/assistantUserSettings.js';

export {createResearchAssistantHandler,detectEvidenceConflict} from "../server/researchAssistantHandler.js";
export const config = {maxDuration:120};
export default withUserAssistantSettings((request,response)=>request.query?.resource==='school-news'?schoolNewsHandler(request,response):request.query?.resource==='conversation-update'?conversationUpdateHandler(request,response):handler(request,response));
