import {Link} from 'react-router';
import {Button} from '@/components/ui/button';
import {termLabel,type DtmTranslate} from './locale';
import {useImportedActivityPage} from './useImportedActivityPage';

export function ImportedQuizzes({userId,courseId,t}:{userId:string;courseId?:string;t:DtmTranslate}){
 const {data,loading,offset,setOffset,retry}=useImportedActivityPage(userId,'quizzes',courseId);
 const quizzes=data?.quizzes??[],coverage=data?.quizCoverage,pagination=data?.quizPage;
 const title=courseId?t('課程測驗','Course quizzes'):t('我的測驗','My quizzes');
 const unknown=t('未記錄','Unrecorded');
 return <article className="dtm-imported-assignment" aria-label={title}>
  <header><h2>{title}</h2>{coverage&&<p>
   {t('已儲存測驗詳情','Saved quiz details')}: {coverage.detailCaptured} / {coverage.total}
  </p>}</header>
  {loading?<p role="status">{t('載入測驗中…','Loading quizzes…')}</p>
   :!coverage||!pagination?<div role="alert">
    {t('目前無法載入測驗。','Quizzes could not be loaded.')} <Button size="sm" variant="outline" onClick={retry}>{t('重試','Retry')}</Button>
   </div>
   :coverage.total===0?<p>{t('此範圍內沒有已儲存的測驗。','There are no saved quizzes in this view.')}</p>
   :<section>
    <p aria-live="polite">{t('顯示','Showing')} {offset+1}–{offset+quizzes.length} / {coverage.total}</p>
    <div className="dtm-literal-grade-scroll" role="region" tabIndex={0} aria-label={title}>
     <table className="dtm-literal-grade-table">
      <thead><tr><th scope="col">{t('測驗','Quiz')}</th>{!courseId&&<th scope="col">{t('課程','Course')}</th>}
       <th scope="col">{t('可用時間','Availability')}</th><th scope="col">{t('作答狀態','Attempt status')}</th>
       <th scope="col">{t('已公布成績','Released score')}</th></tr></thead>
      <tbody>{quizzes.map((row,index)=><tr key={row.sourceUrl??row.courseId+':'+index}>
       <th scope="row">
        {row.url?<Link to={row.url}>{row.title}</Link>
         :row.sourceUrl?<a href={row.sourceUrl} target="_blank" rel="noopener noreferrer">{row.title}</a>:row.outlineUrl?<Link to={row.outlineUrl}>{row.title}</Link>:row.title}
        {row.reviewUrl&&<div className="mt-1"><Link to={row.reviewUrl}>{t('查看已完成作答','Review completed attempt')}</Link></div>}
       </th>
       {!courseId&&<td><Link to={'/dtm/course/import-'+row.courseId+'/quizzes'}>{row.courseTitle}</Link><div>{termLabel(row.term,t)}</div></td>}
       <td>{row.opensText||row.closesText?<dl>
        {row.opensText&&<><dt>{t('開放','Opens')}</dt><dd>{row.opensText}</dd></>}
        {row.closesText&&<><dt>{t('關閉','Closes')}</dt><dd>{row.closesText}</dd></>}
       </dl>:row.availability?t('課程有可用性條件','Course availability conditions apply'):unknown}</td>
       <td>{row.attemptStatusText??unknown}
        {row.attemptsRemainingText&&<div>{t('剩餘次數','Attempts remaining')}: {row.attemptsRemainingText}</div>}
       </td>
       <td>{row.releasedScoreText??(row.reviewScoreText?<>{row.reviewScoreText}<div>{t('已完成作答分數','Completed attempt score')}</div></>:unknown)}</td>
      </tr>)}</tbody>
     </table>
    </div>
    {(offset>0||pagination.nextOffset!==null)&&<nav className="mt-3 flex flex-wrap gap-2" aria-label={t('測驗頁次','Quiz pages')}>
     {offset>0&&<Button size="sm" variant="outline" onClick={()=>setOffset(Math.max(0,offset-pagination.limit))}>{t('上一頁','Previous')}</Button>}
     {pagination.nextOffset!==null&&<Button size="sm" variant="outline" onClick={()=>setOffset(pagination.nextOffset??offset)}>{t('下一頁','Next')}</Button>}
    </nav>}
   </section>}
 </article>;
}
