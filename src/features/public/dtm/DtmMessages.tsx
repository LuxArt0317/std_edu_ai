import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { affairsClient } from '../affairs/authClient';
import type { DtmTranslate } from './locale';

const pageSize=25;
const universityInbox='https://dtm.stu.edu.tw/message/index.php';
type Folder='received'|'outgoing';
type Message = {id:string;subject:string;body:string;status:string;created_at:string;sent_at:string|null};

export function DtmMessages({userId,t}:{userId:string;t:DtmTranslate}) {
  const [folder,setFolder]=useState<Folder>('received');
  const [draft,setDraft]=useState('');
  const [search,setSearch]=useState('');
  const [page,setPage]=useState(0);
  const [revision,setRevision]=useState(0);
  const [busy,setBusy]=useState(false);
  const [cancelled,setCancelled]=useState<'idle'|'success'|'error'>('idle');
  const [result,setResult]=useState<{key:string;rows:Message[];total:number;error?:boolean}>();
  const operation=useRef<AbortController|null>(null);
  const key=JSON.stringify([userId,folder,search,page,revision]);

  useEffect(()=>{
    const controller=new AbortController();
    async function read(){
      try {
        if(!affairsClient)throw Error('Messages unavailable');
        let query=affairsClient.from('communication_requests')
          .select('id,subject,body,status,created_at,sent_at',{count:'exact'});
        query=folder==='received'
          ? query.eq('recipient_id',userId).eq('status','sent').eq('channel','portal')
          : query.eq('sender_id',userId);
        if(search)query=query.ilike('subject','%'+search.replace(/[\\%_]/g,'\\$&')+'%');
        const start=page*pageSize;
        const reply=await query.order(folder==='received'?'sent_at':'created_at',{ascending:false,nullsFirst:false})
          .order('id',{ascending:false}).range(start,start+pageSize-1).abortSignal(controller.signal);
        if(controller.signal.aborted)return;
        if(reply.error)throw reply.error;
        setResult({key,rows:reply.data,total:reply.count??reply.data.length});
      } catch {
        if(!controller.signal.aborted)setResult({key,rows:[],total:0,error:true});
      }
    }
    void read();
    return ()=>controller.abort();
  },[key,userId,folder,search,page]);
  useEffect(()=>()=>operation.current?.abort(),[]);

  async function cancel(id:string){
    if(!affairsClient||operation.current)return;
    const controller=new AbortController();
    operation.current=controller;
    setBusy(true);
    setCancelled('idle');
    try {
      const reply=await affairsClient.from('communication_requests').update({status:'cancelled'})
        .eq('sender_id',userId).eq('id',id).in('status',['draft','pending'])
        .select('id').abortSignal(controller.signal);
      if(!controller.signal.aborted)setCancelled(reply.error||reply.data?.length!==1?'error':'success');
    } catch {
      if(!controller.signal.aborted)setCancelled('error');
    } finally {
      operation.current=null;
      if(!controller.signal.aborted){setBusy(false);setRevision(value=>value+1);}
    }
  }

  const active=result?.key===key?result:undefined;
  const dateFormat=new Intl.DateTimeFormat(t('zh-TW','en-GB'),{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Taipei'});
  const statuses:Record<string,string>={
    draft:t('草稿','Draft'),pending:t('待審核','Pending review'),approved:t('已核准','Approved'),
    sent:t('已送出','Sent'),rejected:t('未核准','Rejected'),cancelled:t('已取消','Cancelled'),
  };
  return <>
    <h1>{t('訊息','Messages')}</h1>
    <section className="dtm-card" aria-labelledby="dtm-messages-heading">
      <h2 id="dtm-messages-heading">{t('stu.best 訊息','stu.best messages')}</h2>
      <p><a href={universityInbox} target="_blank" rel="noopener noreferrer">{t('開啟校方 Moodle 訊息','Open university Moodle messages')}</a></p>
      <div className="flex flex-wrap gap-2 py-2" aria-label={t('訊息資料夾','Message folders')}>
        {(['received','outgoing'] as const).map(value=><Button key={value} type="button" size="sm" variant={folder===value?'default':'outline'}
          disabled={busy} aria-pressed={folder===value} onClick={()=>{setFolder(value);setPage(0);setCancelled('idle');}}>
          {value==='received'?t('收件匣','Inbox'):t('送出請求','Outgoing requests')}
        </Button>)}
      </div>
      <form className="flex flex-wrap items-center gap-2 py-2" onSubmit={event=>{event.preventDefault();setSearch(draft.trim());setPage(0);}}>
        <label className="sr-only" htmlFor="dtm-message-search">{t('搜尋主旨','Search subject')}</label>
        <input id="dtm-message-search" type="search" maxLength={100} disabled={busy} value={draft}
          placeholder={t('搜尋主旨','Search subject')} className="rounded border px-3 py-2" onChange={event=>setDraft(event.target.value)}/>
        <Button type="submit" size="sm" disabled={busy}>{t('搜尋','Search')}</Button>
      </form>
      {cancelled==='success'&&<p role="status">{t('已取消請求。','Request cancelled.')}</p>}
      {cancelled==='error'&&<p role="alert">{t('無法取消請求。已重新載入請求狀態。','Could not cancel the request. Its status was reloaded.')}</p>}
      {!active?<p role="status">{t('正在載入訊息…','Loading messages…')}</p>:active.error?
        <p role="alert">{t('無法載入訊息。','Could not load messages.')} <Button type="button" size="sm" onClick={()=>setRevision(value=>value+1)}>{t('重試','Retry')}</Button></p>:
        !active.rows.length?<p>{search?t('找不到符合的訊息。','No messages match that search.'):t('此資料夾沒有訊息。','This folder has no messages.')}</p>:
        <ul className="divide-y">
          {active.rows.map(message=>{
            const date=folder==='received'?(message.sent_at??message.created_at):message.created_at;
            return <li className="space-y-2 py-3" key={message.id}>
              <h3 className="font-semibold break-words">{message.subject}</h3>
              <time dateTime={date}>{Number.isFinite(Date.parse(date))?dateFormat.format(new Date(date)):date}</time>
              <p className="whitespace-pre-wrap break-words">{message.body}</p>
              {folder==='outgoing'&&<div className="flex flex-wrap items-center gap-3">
                <span>{statuses[message.status]??t('狀態未知','Status unknown')}</span>
                {['pending','draft'].includes(message.status)&&<Button type="button" size="sm" variant="outline" disabled={busy}
                  onClick={()=>void cancel(message.id)}>{t('取消請求','Cancel request')}</Button>}
              </div>}
            </li>;
          })}
        </ul>}
      {active&&!active.error&&(page>0||active.total>(page+1)*pageSize)&&<nav className="flex gap-2 py-2" aria-label={t('訊息頁面','Message pages')}>
        <Button type="button" size="sm" variant="outline" disabled={busy||page===0} onClick={()=>setPage(value=>value-1)}>{t('上一頁','Previous')}</Button>
        <Button type="button" size="sm" variant="outline" disabled={busy||active.total<=(page+1)*pageSize} onClick={()=>setPage(value=>value+1)}>{t('下一頁','Next')}</Button>
      </nav>}
    </section>
  </>;
}
