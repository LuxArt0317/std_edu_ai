import {useState} from 'react';
import {Link} from 'react-router';
import {Button} from '@/components/ui/button';
import {termLabel,type DtmTranslate} from './locale';
import {useImportedActivityPage} from './useImportedActivityPage';

export function ImportedMaterials({userId,courseId,forums=false,t}:{userId:string;courseId?:string;forums?:boolean;t:DtmTranslate}){
 const [query,setQuery]=useState('');
 const [search,setSearch]=useState('');
 const {data,loading,offset,setOffset,retry}=useImportedActivityPage(userId,forums?'activities':'materials',courseId,search,forums?'forum':undefined);
 const rows=data?.activities??[],pagination=data?.activityPage;
 const courses=new Map(data?.courses.map(course=>[course.id,course]));
 const title=forums?t('課程討論區','Course forums'):courseId?t('課程教材','Course resources'):t('我的教材','My course materials');
 return <article className="dtm-imported-assignment" aria-label={title}>
  <header><h2>{title}</h2></header>
  <form className="flex flex-wrap items-end gap-2" onSubmit={event=>{
   event.preventDefault();
   setOffset(0);
   setSearch(query.trim());
  }}>
   <label className="grid flex-1 gap-1">
    <span>{forums?t('搜尋討論區','Search forums'):t('搜尋教材','Search materials')}</span>
    <input className="rounded border px-2 py-1" type="search" value={query} maxLength={200}
     onChange={event=>setQuery(event.target.value)}/>
   </label>
   <Button type="submit" size="sm">{t('搜尋','Search')}</Button>
  </form>
  {loading?<p role="status">{forums?t('載入討論區中…','Loading forums…'):t('載入教材中…','Loading materials…')}</p>
   :!pagination?<p role="alert">{forums?t('無法載入討論區。','Forums could not be loaded.'):t('無法載入教材。','Materials could not be loaded.')} <Button size="sm" variant="outline" onClick={retry}>{t('重試','Retry')}</Button></p>
   :pagination.total===0?<p role="status">{forums?t('找不到符合的已儲存討論區。','No saved forums match this search.'):t('找不到符合的已儲存教材。','No saved materials match this search.')}</p>
   :<section>
    <p aria-live="polite">{t('顯示','Showing')} {offset+1}–{offset+rows.length} / {pagination.total}</p>
    <div className="dtm-literal-grade-scroll" role="region" tabIndex={0} aria-label={title}>
     <table className="dtm-literal-grade-table">
      <thead><tr><th scope="col">{forums?t('討論區','Forum'):t('教材','Material')}</th>{!courseId&&<th scope="col">{t('課程','Course')}</th>}
       <th scope="col">{t('課程區塊','Section')}</th><th scope="col">{t('儲存狀態','Saved coverage')}</th></tr></thead>
      <tbody>{rows.map(row=>{
       const course=courses.get(row.courseId);
       return <tr key={row.courseId+':'+row.id}>
        <th scope="row">{row.detailAvailable?<Link to={row.url}>{row.title}</Link>
         :row.sourceUrl?<a href={row.sourceUrl} target="_blank" rel="noopener noreferrer">{row.title}</a>:row.title}</th>
        {!courseId&&<td>{course&&<><Link to={'/dtm/course/import-'+row.courseId+'/resources'}>{course.title}</Link><div>{termLabel(course.term,t)}</div></>}</td>}
        <td>{row.section}</td><td>{row.detailAvailable?t('已匯入頁面','Saved page')
         :row.sourceUrl?t('校方 Moodle 連結','University Moodle link'):t('無可用連結','Link unavailable')}</td>
       </tr>;
      })}</tbody>
     </table>
    </div>
    {(offset>0||pagination.nextOffset!==null)&&<nav className="mt-3 flex flex-wrap gap-2" aria-label={forums?t('討論區頁次','Forum pages'):t('教材頁次','Material pages')}>
     {offset>0&&<Button size="sm" variant="outline" onClick={()=>setOffset(Math.max(0,offset-pagination.limit))}>{t('上一頁','Previous')}</Button>}
     {pagination.nextOffset!==null&&<Button size="sm" variant="outline" onClick={()=>setOffset(pagination.nextOffset??offset)}>{t('下一頁','Next')}</Button>}
    </nav>}
   </section>}
 </article>;
}
