import {useEffect,useRef,useState,type FormEvent} from 'react';
import {affairsClient} from '../affairs/authClient';
import type {DtmTranslate} from './locale';

type Reply = {id:string;body:string;created_at:string;mine:boolean};
type ReplyState = {canReply:boolean;hasMore:boolean;replies:Reply[]};
type Props = {userId:string;courseId:string;thread:string};

async function forumRequest(props:Props,signal:AbortSignal,reply?:{id:string;body:string}) {
  const {data,error}=await affairsClient!.auth.getSession();
  if(error||data.session?.user.id!==props.userId)throw new Error('Sign in again to open local replies.');
  const origin=new URL(import.meta.env.VITE_SUPABASE_URL).origin;
  const operation=reply?'post_moodle_thread_reply':'read_moodle_thread_replies';
  const response=await fetch(origin+'/rest/v1/rpc/'+operation,{
    method:'POST',redirect:'error',signal:AbortSignal.any([signal,AbortSignal.timeout(12000)]),
    headers:{Authorization:'Bearer '+data.session.access_token,apikey:import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({p_course:props.courseId,p_thread:props.thread,...(reply?{p_id:reply.id,p_body:reply.body}:{})}),
  });
  if(!response.ok)throw new Error(reply?'Could not post the reply. Try again.':'Could not load stu.best replies.');
  return reply?null:await response.json() as ReplyState|null;
}

export function ImportedMoodleReplies({userId,courseId,thread,t}:Props&{t:DtmTranslate}) {
  const [state,setState]=useState<ReplyState|null>();
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [draft,setDraft]=useState('');
  const request=useRef<{id:string;body:string}|null>(null);
  const operation=useRef<AbortController|null>(null);

  useEffect(()=>{
    const controller=new AbortController();
    forumRequest({userId,courseId,thread},controller.signal).then(result=>{
      if(!controller.signal.aborted)setState(result);
    }).catch(cause=>{
      if(!controller.signal.aborted)setError(cause.message);
    });
    return ()=>{controller.abort();operation.current?.abort();};
  },[userId,courseId,thread]);

  async function post(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const body=draft.trim();
    if(!state?.canReply||busy||!body||new TextEncoder().encode(body).length>8000)return;
    if(request.current?.body!==body)request.current={id:crypto.randomUUID(),body};
    const controller=new AbortController();
    operation.current=controller;
    setBusy(true);setError('');
    try{
      await forumRequest({userId,courseId,thread},controller.signal,request.current);
      if(controller.signal.aborted)return;
      setDraft('');request.current=null;
      const result=await forumRequest({userId,courseId,thread},controller.signal);
      if(!controller.signal.aborted)setState(result);
    }catch(cause){
      if(!controller.signal.aborted)setError(cause instanceof Error?cause.message:'Could not save the reply.');
    }finally{
      if(!controller.signal.aborted)setBusy(false);
    }
  }

  if(!state&&!error)return null;
  return <section aria-label={t('stu.best 回覆','stu.best replies')}>
    <h3>{t('stu.best 回覆','stu.best replies')}</h3>
    {error&&<p role="alert">{error}</p>}
    {state?.hasMore&&<p>{t('顯示最近 100 則回覆。','Showing the latest 100 replies.')}</p>}
    {state?.replies.map(reply=><div key={reply.id} className="dtm-thread-reply">
      <p><strong>{reply.mine?t('你','You'):t('課程成員','Course participant')}</strong>{' · '}
        <time dateTime={reply.created_at}>{new Date(reply.created_at).toLocaleString()}</time></p>
      <p className="dtm-imported-text">{reply.body}</p>
    </div>)}
    {state?.canReply&&<form onSubmit={event=>void post(event)}>
      <p>{t('能在 stu.best 開啟此討論的課程成員可以看到你的回覆。','Your reply is visible to course participants who can open this discussion on stu.best.')}</p>
      <label>{t('回覆','Reply')}<textarea value={draft} onChange={event=>setDraft(event.target.value)} maxLength={8000} rows={4} disabled={busy}/></label>
      <button type="submit" disabled={busy||!draft.trim()||new TextEncoder().encode(draft.trim()).length>8000}>{busy?t('正在發佈…','Posting…'):t('發佈回覆','Post reply')}</button>
    </form>}
  </section>;
}
