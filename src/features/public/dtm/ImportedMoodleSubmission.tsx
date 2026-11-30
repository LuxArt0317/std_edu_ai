import {useEffect,useRef,useState,type FormEvent} from 'react';
import {dtmEditorFileError} from '../../../services/dtmSubmissionEditor';
import {affairsClient} from '../affairs/authClient';
import type {DtmTranslate} from './locale';

type Pending={id:string;filename:string;size:number;sha256:string};
type Current={id:string;filename:string;size:number;savedAt:string};
type Workspace={canSubmit:boolean;pending:Pending|null;current:Current|null};
type Scope={userId:string;courseId:string;assignment:string};
const bucket='moodle-assignment-files';

async function getSession(userId:string){
  const {data,error}=await affairsClient!.auth.getSession();
  if(error||data.session?.user.id!==userId)throw Error('Sign in again to continue.');
  return data.session;
}
async function uploadRpc(scope:Scope,signal:AbortSignal,action?:Record<string,string|number>){
  const session=await getSession(scope.userId);
  const origin=new URL(import.meta.env.VITE_SUPABASE_URL).origin;
  const response=await fetch(origin+'/rest/v1/rpc/'+(action?'moodle_assignment_upload_action':'read_moodle_assignment_upload'),{
    method:'POST',redirect:'error',signal:AbortSignal.any([signal,AbortSignal.timeout(12000)]),
    headers:{Authorization:'Bearer '+session.access_token,apikey:import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({p_course:scope.courseId,p_assignment:scope.assignment,...action}),
  });
  if(!response.ok)throw Error(action?'The submission could not be saved. Refresh and try again.':'Could not load the submission.');
  return action?null:await response.json() as Workspace|null;
}

export function ImportedMoodleSubmission({userId,courseId,assignment,t}:Scope&{t:DtmTranslate}){
  const [workspace,setWorkspace]=useState<Workspace|null>();
  const [file,setFile]=useState<File>();
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [saveLink,setSaveLink]=useState<string>();
  const attempt=useRef<Pending|undefined>(undefined);
  const operation=useRef<AbortController|null>(null);
  const input=useRef<HTMLInputElement>(null);
  const scope={userId,courseId,assignment};

  useEffect(()=>{
    const controller=new AbortController();
    void uploadRpc({userId,courseId,assignment},controller.signal).then(result=>{
      if(!controller.signal.aborted)setWorkspace(result);
    }).catch(cause=>{if(!controller.signal.aborted)setError(cause.message);});
    return ()=>{controller.abort();operation.current?.abort();};
  },[userId,courseId,assignment]);
  useEffect(()=>{
    if(!saveLink)return;
    const expiry=window.setTimeout(()=>setSaveLink(undefined),35000);
    return ()=>window.clearTimeout(expiry);
  },[saveLink]);

  async function run(operationBody:(signal:AbortSignal)=>Promise<void>){
    if(busy)return;
    const controller=new AbortController();operation.current=controller;
    setBusy(true);setError('');setSaveLink(undefined);
    try{await operationBody(controller.signal);}
    catch(cause){if(!controller.signal.aborted)setError(cause instanceof Error?cause.message:'The operation failed.');}
    finally{if(!controller.signal.aborted)setBusy(false);}
  }

  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const selected=file;
    if(!selected||!workspace?.canSubmit||!selected.size||dtmEditorFileError(selected))return;
    void run(async signal=>{
      const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',await selected.arrayBuffer()));
      const sha256=Array.from(digest,byte=>byte.toString(16).padStart(2,'0')).join('');
      const pending=workspace.pending??attempt.current;
      if(pending&&(pending.filename!==selected.name||pending.size!==selected.size||pending.sha256!==sha256))
        throw Error('Choose the original file to retry, or discard the pending upload first.');
      const reservation=pending??{id:crypto.randomUUID(),filename:selected.name,size:selected.size,sha256};
      attempt.current=reservation;
      await uploadRpc(scope,signal,{p_action:'reserve',p_id:reservation.id,p_filename:reservation.filename,p_size:reservation.size,p_digest:reservation.sha256});
      await getSession(userId);
      if(signal.aborted)return;
      const {error:uploadError}=await affairsClient!.storage.from(bucket).upload(userId+'/'+reservation.id,selected,{upsert:false,contentType:'application/octet-stream'});
      if(signal.aborted)return;
      let updated:Workspace|null;
      if(uploadError&&!/duplicate|already exists/i.test(uploadError.message)){
        updated=await uploadRpc(scope,signal);
        if(updated?.current?.id!==reservation.id)throw Error('File upload failed. You can retry the same file.');
      }else{
        await uploadRpc(scope,signal,{p_action:'save',p_id:reservation.id});
        updated=await uploadRpc(scope,signal);
      }
      if(signal.aborted)return;
      setWorkspace(updated);setFile(undefined);attempt.current=undefined;
      if(input.current)input.current.value='';
    });
  }

  const pending=workspace?.pending??attempt.current;
  if(!workspace?.canSubmit&&!workspace?.current&&!pending&&!error)return null;
  return <section aria-label={t('stu.best 作業繳交','stu.best assignment submission')}>
    <h3>{t('stu.best 繳交紀錄','stu.best submission')}</h3>
    <p>{t('此繳交紀錄儲存在 stu.best。','This submission is stored on stu.best.')}</p>
    {workspace?.current&&<p><strong>{workspace.current.filename}</strong>{' · '}
      <time dateTime={workspace.current.savedAt}>{new Date(workspace.current.savedAt).toLocaleString()}</time>{' '}
      <button type="button" disabled={busy} onClick={()=>void run(async signal=>{
        const current=workspace.current!;
        await getSession(userId);
        const {data,error:downloadError}=await affairsClient!.storage.from(bucket).createSignedUrl(userId+'/'+current.id,45,{download:current.filename});
        if(downloadError||!data?.signedUrl)throw Error('The saved file is unavailable.');
        const url=new URL(data.signedUrl);
        if(url.origin!==new URL(import.meta.env.VITE_SUPABASE_URL).origin||url.pathname!=='/storage/v1/object/sign/'+bucket+'/'+userId+'/'+current.id||!url.searchParams.get('token'))throw Error('Invalid download link.');
        if(!signal.aborted)setSaveLink(url.href);
      })}>{t('準備下載','Prepare download')}</button>
      {saveLink&&<> <a href={saveLink} download={workspace.current.filename} rel="noreferrer">{t('儲存檔案','Save file')}</a></>}
    </p>}
    {error&&<p role="alert">{error}</p>}
    {pending&&<p>{t('待上傳檔案','Pending upload')} · {pending.filename}{' '}
      <button type="button" disabled={busy} onClick={()=>void run(async signal=>{
        await uploadRpc(scope,signal,{p_action:'cancel',p_id:pending.id});
        const updated=await uploadRpc(scope,signal);
        if(signal.aborted)return;
        setWorkspace(updated);attempt.current=undefined;
      })}>{t('取消待上傳檔案','Discard pending upload')}</button></p>}
    {workspace?.canSubmit&&<form onSubmit={submit}>
      <label>{t('繳交檔案','Submission file')} <input ref={input} type="file" disabled={busy} onChange={event=>{
        const chosen=event.target.files?.[0];
        const problem=chosen&&(chosen.size===0?'Choose a file with content.':dtmEditorFileError(chosen));
        setFile(problem?undefined:chosen);setError(problem||'');
      }}/></label>{' '}
      <button type="submit" disabled={!file||busy}>{busy?t('正在儲存…','Saving…'):workspace.current?t('替換已儲存的檔案','Replace saved submission'):t('儲存繳交檔案','Save submission')}</button>
    </form>}
  </section>;
}
