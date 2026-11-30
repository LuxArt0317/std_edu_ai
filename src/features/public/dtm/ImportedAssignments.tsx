import {useEffect,useState} from 'react';
import {Link} from 'react-router';
import {Button} from '@/components/ui/button';
import type {ImportedLibrary} from '../../../../server/local-dtm/store.js';
import {requestImportedMoodle} from './ImportedMoodle';
import {termLabel,type DtmTranslate} from './locale';

export function ImportedAssignments({userId,courseId,t}:{userId:string;courseId?:string;t:DtmTranslate}){
 const [offset,setOffset]=useState(0);
 const [retry,setRetry]=useState(0);
 const [result,setResult]=useState<{userId:string;path:string;retry:number;data?:ImportedLibrary}>();
 const params=new URLSearchParams({scope:'dtm-library',view:'assignments',offset:String(offset)});
 if(courseId)params.set('course_id',courseId);
 const path='/api/affairs-data?'+params;
 useEffect(()=>{
  const controller=new AbortController();
  void requestImportedMoodle(userId,path,controller.signal).then(data=>{
   if(!controller.signal.aborted)setResult({userId,path,retry,data});
  }).catch(()=>{
   if(!controller.signal.aborted)setResult({userId,path,retry});
  });
  return ()=>controller.abort();
 },[userId,path,retry]);
 const current=result?.userId===userId&&result.path===path&&result.retry===retry?result:undefined;
 const rows=current?.data?.assignments??[],coverage=current?.data?.assignmentCoverage,pagination=current?.data?.assignmentPage;
 const title=courseId?t('課程作業','Course assignments'):t('我的作業','My assignments');
 const statuses={submitted:t('已繳交','Submitted'),not_submitted:t('未繳交','Not submitted'),
  draft:t('草稿','Draft'),not_required:t('不需繳交','No submission required'),unknown:t('未知','Unknown')};
 return <article className="dtm-imported-assignment" aria-label={title}>
  <header><h2>{title}</h2>{coverage&&<p>
   {t('狀態與截止日期依儲存時的 Moodle 紀錄。','Statuses and due dates come from the saved Moodle records.')}
   {' '}{t('未知的狀態需要向課程確認。','Check the course for assignments with unknown status.')}
  </p>}</header>
  {!current?<p role="status">{t('載入作業中…','Loading assignments…')}</p>
   :!coverage||!pagination?<div role="alert">
    {t('目前無法載入作業。','Assignments could not be loaded.')} <Button size="sm" variant="outline" onClick={()=>setRetry(value=>value+1)}>{t('重試','Retry')}</Button>
   </div>
   :coverage.total===0?<p>{t('此範圍內沒有已儲存的作業連結。','There are no saved assignment links in this view.')}</p>
   :<section>
    <p aria-live="polite">{t('顯示','Showing')} {offset+1}–{offset+rows.length} / {coverage.total}</p>
    <div className="dtm-literal-grade-scroll" role="region" tabIndex={0} aria-label={title}>
     <table className="dtm-literal-grade-table">
      <thead><tr><th scope="col">{t('作業','Assignment')}</th>{!courseId&&<th scope="col">{t('課程','Course')}</th>}
       <th scope="col">{t('繳交狀態','Submission status')}</th><th scope="col">{t('截止日期','Due date')}</th></tr></thead>
      <tbody>{rows.map(row=><tr key={row.courseId+':'+row.sourceUrl}>
       <th scope="row">{row.url?<Link to={row.url}>{row.title}</Link>:<a href={row.sourceUrl} target="_blank" rel="noopener noreferrer">{row.title}</a>}</th>
       {!courseId&&<td><Link to={'/dtm/course/import-'+row.courseId+'/assignments'}>{row.courseTitle}</Link><div>{termLabel(row.term,t)}</div></td>}
       <td>{statuses[row.status]}</td><td>{row.dueText??t('未記錄','Unrecorded')}</td>
      </tr>)}</tbody>
     </table>
    </div>
    {(offset>0||pagination.nextOffset!==null)&&<nav className="mt-3 flex flex-wrap gap-2" aria-label={t('作業頁次','Assignment pages')}>
     {offset>0&&<Button size="sm" variant="outline" onClick={()=>setOffset(Math.max(0,offset-pagination.limit))}>{t('上一頁','Previous')}</Button>}
     {pagination.nextOffset!==null&&<Button size="sm" variant="outline" onClick={()=>setOffset(pagination.nextOffset??offset)}>{t('下一頁','Next')}</Button>}
    </nav>}
   </section>}
 </article>;
}
