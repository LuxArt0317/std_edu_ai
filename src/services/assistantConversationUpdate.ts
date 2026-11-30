import {affairsClient} from '../features/public/affairs/authClient';

export async function requestAssistantConversationUpdate(userId:string, body:unknown, signal:AbortSignal){
  const session=await affairsClient?.auth.getSession();
  signal.throwIfAborted();
  if(!session||session.error||session.data.session?.user.id!==userId)return null;
  const response=await fetch('/api/research-assistant?resource=conversation-update',{
    method:'POST',
    headers:{'Content-Type':'application/json',Authorization:`Bearer ${session.data.session.access_token}`},
    signal,
    body:JSON.stringify(body),
  });
  return response.status===200?response.json():null;
}
