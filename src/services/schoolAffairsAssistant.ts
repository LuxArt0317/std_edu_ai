import {assistantFetch,type AssistantTransport} from './assistantTransport';
import {hostedByteLength,hostedHistory,hostedInputBytes} from './hostedChatLimits.js';
import type {AssistantResponse,AssistantProgress} from './researchAssistant';
import {readAssistantReply} from './assistantStreamReader.js';
import {affairsClient} from '@/features/public/affairs/authClient';

/** Uses only School Affairs credentials; never imports the Nexus client. */
export async function askSchoolAffairsAssistant(expectedUserId: string, question: string, history: Array<{role:string;content:string}>, signal?: AbortSignal, images: Array<{name:string;dataUrl:string}> = [], route = '', onProgress?: (step:AssistantProgress)=>void, transport?:AssistantTransport): Promise<AssistantResponse> {
  signal?.throwIfAborted();
  if (!affairsClient) throw new Error('School Affairs sign-in is not configured.');
  const {data,error} = await affairsClient.auth.getSession();
  signal?.throwIfAborted();
  if (error || !data.session) throw new Error('Your School Affairs session expired. Please sign in again.');
  if (data.session.user.id !== expectedUserId) throw new Error('Your account changed. Reopen the assistant and try again.');
  // Revalidate before any private progress or lookup; cached sessions are not proof.
  const verified=await affairsClient.auth.getUser(data.session.access_token);
  signal?.throwIfAborted();
  if(verified.error||verified.data.user?.id!==expectedUserId)throw new Error('Please sign in to School Affairs again before checking personal records.');
  const {access_token:accessToken}=data.session;
  return askVerifiedAccount(accessToken,question,history,signal,images,route,onProgress,transport);
}

async function askVerifiedAccount(accessToken:string, question:string, history:Array<{role:string;content:string}>, signal:AbortSignal|undefined, images:Array<{name:string;dataUrl:string}>, route:string, onProgress:((step:AssistantProgress)=>void)|undefined, transport?:AssistantTransport) {
  const payload={question:question.trim(),images,route,stream:Boolean(onProgress)};
  const remaining=hostedInputBytes-hostedByteLength(payload)-16_000;
  if(remaining<0)throw new Error('This question and its attachments exceed the Hosted Agents request size. Send them in separate messages.');
  const response = await assistantFetch('/api/affairs-assistant', {
    method:'POST', signal, headers:{'Content-Type':'application/json',Authorization:`Bearer ${accessToken}`},
    body:JSON.stringify({...payload,history:hostedHistory(history,remaining)}),
  },transport);
  const result = await readAssistantReply(response,onProgress) as (Partial<AssistantResponse> & {error?:string})|null;
  if (!response.ok || typeof result?.answer !== 'string') throw Object.assign(new Error(typeof result?.error === 'string' ? result.error : 'Your account answer could not be loaded. Please try again or sign in again.'),{status:response.status});
  return {answer:result.answer,status:result.status||'answered',citations:result.citations||[],suggestedQuestions:result.suggestedQuestions||[],grounding:result.grounding,verification:result.verification,views:result.views,activity:result.activity,feedback:result.feedback,proposedAction:result.proposedAction};
}
