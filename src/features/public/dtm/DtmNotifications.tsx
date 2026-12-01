import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { affairsClient, safeSchoolReturnPath } from '../affairs/authClient';
import type { DtmTranslate } from './locale';

const universityInbox = 'https://dtm.stu.edu.tw/message/output/popup/notifications.php';
type NotificationItem = {
  id: string;
  title: string;
  body: string;
  action_url: string | null;
  created_at: string;
  read_at: string | null;
};

export function DtmNotificationBell({userId,t}:{userId:string;t:DtmTranslate}) {
  const {key}=useLocation();
  return <Popover key={key}>
    <PopoverTrigger asChild>
      <button type="button" className="dtm-top-icon" aria-label={t('通知','Notifications')}>
        <Bell size={19} aria-hidden="true"/>
      </button>
    </PopoverTrigger>
    <PopoverContent align="end" className="w-[min(24rem,calc(100vw-1.5rem))]">
      <DtmNotifications key={userId} userId={userId} t={t} compact/>
    </PopoverContent>
  </Popover>;
}

export function DtmNotifications({userId,t,compact=false}:{userId:string;t:DtmTranslate;compact?:boolean}) {
  const pageSize = compact ? 5 : 25;
  const [page,setPage] = useState(0);
  const [revision,setRevision] = useState(0);
  const [busy,setBusy] = useState(false);
  const [failedUpdate,setFailedUpdate] = useState(false);
  const [state,setState] = useState<{page:number;revision:number;items:NotificationItem[];total:number;failed?:boolean}>();
  const mutation = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        if (!affairsClient) throw Error('Notifications unavailable');
        const start = page * pageSize;
        const result = await affairsClient.from('notifications')
          .select('id,title,body,action_url,created_at,read_at',{count:'exact'}).eq('recipient_id',userId)
          .order('created_at',{ascending:false}).order('id',{ascending:false})
          .range(start,start+pageSize-1).abortSignal(controller.signal);
        if (controller.signal.aborted) return;
        if (result.error) throw result.error;
        setState({page,revision,items:result.data,total:result.count??result.data.length});
      } catch {
        if (!controller.signal.aborted) setState({page,revision,items:[],total:0,failed:true});
      }
    }
    void load();
    return () => controller.abort();
  },[userId,page,pageSize,revision]);

  useEffect(() => () => mutation.current?.abort(),[]);

  const view = state?.page===page && state.revision===revision ? state : undefined;
  const items = view?.items??[];
  const latest = page===0 ? items[0]?.created_at : undefined;

  async function markRead(selector:{id:string}|{through:string}) {
    if (mutation.current || !affairsClient) return;
    const controller = new AbortController();
    mutation.current = controller;
    setBusy(true);
    setFailedUpdate(false);
    try {
      const request = affairsClient.from('notifications').update({read_at:new Date().toISOString()})
        .eq('recipient_id',userId).is('read_at',null);
      const result = await ('id' in selector ? request.eq('id',selector.id) : request.lte('created_at',selector.through))
        .abortSignal(controller.signal);
      if (result.error) throw result.error;
      if (!controller.signal.aborted) setRevision(value=>value+1);
    } catch {
      if (!controller.signal.aborted) setFailedUpdate(true);
    } finally {
      mutation.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  const heading=t('通知','Notifications');
  return <section aria-label={heading} className={compact?'':'dtm-card'}>
    {compact&&<h2 className="font-semibold">{heading}</h2>}
    <div className="flex flex-wrap gap-x-4 gap-y-2 py-2">
      {compact&&<Link to="/dtm/notifications">{t('查看所有通知','View all notifications')}</Link>}
      <Link to="/dtm/preferences">{t('偏好','Preferences')}</Link>
      <a href={universityInbox} target="_blank" rel="noopener noreferrer">{t('校方 Moodle 通知','University Moodle notifications')}</a>
    </div>
    {!view?<p role="status">{t('正在載入通知…','Loading notifications…')}</p>:view.failed?
      <p role="alert">{t('無法載入通知。','Could not load notifications.')} <Button type="button" size="sm" onClick={()=>setRevision(value=>value+1)}>{t('重試','Retry')}</Button></p>:
      items.length===0?<p>{t('沒有 stu.best 通知。','You have no stu.best notifications.')}</p>:
      <>
        {latest&&<Button type="button" variant="outline" size="sm" disabled={busy} onClick={()=>void markRead({through:latest})}>
          {t('全部標示為已讀','Mark all as read')}
        </Button>}
        <ul className={compact?'max-h-72 divide-y overflow-auto':'divide-y'}>
          {items.map(item=>{
            const action = safeSchoolReturnPath(item.action_url,'');
            return <li key={item.id} className="space-y-1 py-3">
              <h3 className="break-words font-semibold">{item.title}</h3>
              <time dateTime={item.created_at}>{new Intl.DateTimeFormat(t('zh-TW','en-GB'),{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Taipei'}).format(new Date(item.created_at))}</time>
              <p className="whitespace-pre-wrap break-words">{item.body}</p>
              <div className="flex flex-wrap items-center gap-3">
                {action&&<Link to={action}>{t('開啟詳情','Open details')}</Link>}
                {item.read_at?<span>{t('已讀','Read')}</span>:<Button type="button" size="sm" variant="outline" disabled={busy} onClick={()=>void markRead({id:item.id})}>{t('標示為已讀','Mark as read')}</Button>}
              </div>
            </li>;
          })}
        </ul>
      </>}
    {!compact&&view&&!view.failed&&(page>0||view.total>(page+1)*pageSize)&&<nav aria-label={t('通知頁面','Notification pages')} className="flex flex-wrap gap-2 py-2">
      <Button type="button" size="sm" variant="outline" disabled={busy||page===0} onClick={()=>setPage(value=>value-1)}>{t('上一頁','Previous')}</Button>
      <Button type="button" size="sm" variant="outline" disabled={busy||view.total<=(page+1)*pageSize} onClick={()=>setPage(value=>value+1)}>{t('下一頁','Next')}</Button>
    </nav>}
    {failedUpdate&&<p role="alert">{t('無法更新已讀狀態。','Could not update the read status.')}</p>}
  </section>;
}
