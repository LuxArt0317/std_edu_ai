import {useEffect,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router';
import {ImportedMoodleReplies} from './ImportedMoodleReplies';
import {ImportedMoodleSubmission} from './ImportedMoodleSubmission';
import {affairsClient} from '../affairs/authClient';
import type {ImportedAsset,ImportedLibrary,ImportedPage} from '../../../../server/local-dtm/store.js';
import {assembleMoodleAsset,moodleSingleObjectLimit} from '../../../../server/local-dtm/asset-parts.js';
import {readWorkshopPlanner} from '../../../../server/local-dtm/workshop.js';
import type {DtmTranslate} from './locale';

async function request(userId:string,path:string,signal?:AbortSignal,body?:string):Promise<ImportedLibrary>{
 const {data,error}=await affairsClient!.auth.getSession();if(error||data.session?.user.id!==userId)throw Error('Sign in again.');
 const boundedSignal=signal?AbortSignal.any([signal,AbortSignal.timeout(30000)]):AbortSignal.timeout(30000);
 const response=await fetch(path,{signal:boundedSignal,method:body?'POST':'GET',headers:{Authorization:'Bearer '+data.session.access_token,...(body?{'Content-Type':'application/json'}:{})},body});
 const value=await response.json();if(!response.ok)throw Error(value.error||'Could not load Moodle content.');return value;
}
export {request as requestImportedMoodle};

export function useImportedMoodle(userId:string,coverage=false,revision=0){
 const [state,setState]=useState<{userId:string;data:ImportedLibrary}>();
 useEffect(()=>{const controller=new AbortController();void request(userId,'/api/affairs-data?scope=dtm-library'+(coverage?'&view=coverage':''),controller.signal).then(data=>{if(!controller.signal.aborted)setState({userId,data});}).catch(()=>{});return()=>controller.abort();},[userId,coverage,revision]);
 return state?.userId===userId?state.data:undefined;
}
export function DtmImport({userId}:{userId:string}){
 const [revision,setRevision]=useState(0);
 const [activityType,setActivityType]=useState('');
 const [courseFilter,setCourseFilter]=useState('');
 const library=useImportedMoodle(userId,true,revision);
 const [value,setValue]=useState(''),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
 const pending=library?.pending??[];
 const kinds=[...new Set(pending.flatMap(item=>{const kind=/^\/mod\/([^/]+)\//u.exec(item.sourceKey)?.[1];return kind?[kind]:[];}))].sort();
 const matches=pending.filter(item=>(!activityType||item.sourceKey.startsWith('/mod/'+activityType+'/'))&&
   (!courseFilter||item.courseId===courseFilter));
 return <main className="dtm"><h1>Moodle content import</h1><p>Imports captured pages into the private Moodle library for this signed-in account.</p>
 <label>Captured Moodle JSON<textarea aria-label="Captured Moodle JSON" value={value} onChange={e=>setValue(e.target.value)} rows={12}/></label>
 <button disabled={busy||!value} onClick={async()=>{setBusy(true);setStatus('Importing…');try{JSON.parse(value);const result=await request(userId,'/__dtm_library/import',undefined,value) as unknown as {courses:number;pages:number};setStatus(`Saved ${result.courses} courses and ${result.pages} pages.`);setValue('');setRevision(current=>current+1);}catch(e){setStatus(e instanceof Error?e.message:'Import failed.');}finally{setBusy(false);}}}>Import captured content</button><p role="status">{status}</p><Link to="/dtm">Open Moodle</Link>
 <details><summary>Captured course metadata</summary><ul>{library?.courses.map(c=><li key={c.id} data-course={JSON.stringify(c)}>{c.title} · {c.term}</li>)}</ul></details>
 <details><summary>Remaining activity pages · {library ? pending.length : 'Loading…'}</summary>
  <label> Activity type <select value={activityType} onChange={event=>setActivityType(event.target.value)}>
   <option value="">All activity types</option>
   {kinds.map(kind=><option key={kind} value={kind}>{kind}</option>)}
  </select></label>
  <label> Course <select value={courseFilter} onChange={event=>setCourseFilter(event.target.value)}>
   <option value="">All courses</option>
   {library?.courses.map(course=><option key={course.id} value={course.id}>{course.title}</option>)}
  </select></label>
  <p aria-live="polite">{matches.length} matching pages</p>
  <ul>{matches.map(p=><li key={p.courseId+':'+p.sourceKey}><a data-course-id={p.courseId} href={'https://dtm.stu.edu.tw'+p.sourceKey}>{p.title}</a></li>)}</ul>
 </details></main>;
}
const key=(url:string)=>{const u=new URL(url,'https://dtm.stu.edu.tw');u.searchParams.sort();return u.pathname+u.search;};
// The publisher moved this PDF without changing its textbook edition.
function originalMaterialUrl(url:string){
 const base='https://assets.openstax.org/oscms-prodcms/media/documents/';
 return url===base+'Introductory_Business_Statistics_2e_-_WEB.pdf'
  ? base+'introductory-business-statistics-2e_-_WEB.pdf' : url;
}
function SavedMoodleFile({asset,title,url,courseId,t}:{asset:ImportedAsset;title:string;url:string;courseId:string;t:DtmTranslate}){
 const [failed,setFailed]=useState(false);
 const [busy,setBusy]=useState(false);
 const [ready,setReady]=useState<string>();
 const inFlight=useRef<AbortController>(undefined);
 useEffect(()=>()=>inFlight.current?.abort(),[]);
 useEffect(()=>{
  if(!ready)return;
  const expiry=window.setTimeout(()=>setReady(undefined),35000);
  return ()=>{
   window.clearTimeout(expiry);
   if(ready.startsWith('blob:'))URL.revokeObjectURL(ready);
  };
 },[ready]);
 async function download(){
  if(inFlight.current)return;
  const controller=new AbortController();
  inFlight.current=controller;
  setBusy(true);setFailed(false);setReady(undefined);
  try{
   const client=affairsClient;
   if(!client)throw Error();
   const {data:{session}}=await client.auth.getSession();
   if(!session||controller.signal.aborted)throw Error();
   if(asset.local_asset_id){
    const file=await readStagedAsset(courseId,asset.local_asset_id,session.access_token,
     AbortSignal.any([controller.signal,AbortSignal.timeout(30000)]));
    const {data:{session:active}}=await client.auth.getSession();
    if(active?.user.id!==session.user.id||controller.signal.aborted)throw Error();
    setReady(URL.createObjectURL(file));
    return;
   }
   if(!asset.storage_path.startsWith(session.user.id+'/')||controller.signal.aborted)throw Error();
   const storage=client.storage.from('private-moodle-assets');
   if(asset.byte_size!==undefined&&asset.byte_size>moodleSingleObjectLimit){
    const file=await assembleMoodleAsset(asset.storage_path,asset.byte_size,async path=>{
     const {data,error}=await storage.download(path,{},{
      signal:AbortSignal.any([controller.signal,AbortSignal.timeout(30000)]),
     });
     if(error||!data)throw Error();
     return data;
    });
    const {data:{session:active}}=await client.auth.getSession();
    if(active?.user.id!==session.user.id||controller.signal.aborted)throw Error();
    setReady(URL.createObjectURL(file));
   }else{
    const {data,error}=await storage.createSignedUrl(asset.storage_path,45,{download:asset.filename});
    if(error||!data?.signedUrl)throw Error();
    const {data:{session:active}}=await client.auth.getSession();
    if(active?.user.id!==session.user.id||controller.signal.aborted)throw Error();
    const destination=new URL(data.signedUrl);
    if(destination.origin!==new URL(import.meta.env.VITE_SUPABASE_URL).origin||
     destination.pathname!=='/storage/v1/object/sign/private-moodle-assets/'+asset.storage_path||
     !destination.searchParams.get('token'))throw Error();
    setReady(destination.href);
   }
  }catch{if(!controller.signal.aborted)setFailed(true);}
  finally{
   inFlight.current=undefined;
   if(!controller.signal.aborted)setBusy(false);
  }
 }
 return <><button type="button" className="dtm-saved-file" disabled={busy} onClick={()=>void download()}>{busy?t('正在準備下載…','Preparing download…'):title}</button>
  {ready&&<span role="status"> <a href={ready} rel="noreferrer" download={asset.filename}>{t('儲存檔案','Save file')}</a></span>}
  {failed&&<span role="status"> {t('已儲存的下載檔案無法使用。','The saved download is unavailable.')} <a href={originalMaterialUrl(url)} target="_blank" rel="noopener noreferrer">{t('開啟原始檔案','Open original file')}</a></span>}</>;
}
const pngSignature=[137,80,78,71,13,10,26,10];

async function readStagedAsset(courseId:string,assetId:string,token:string,signal:AbortSignal){
 const params=new URLSearchParams({scope:'dtm-local-file',course_id:courseId,asset_id:assetId});
 const response=await fetch('/api/affairs-data?'+params,{signal,headers:{Authorization:'Bearer '+token}});
 if(!response.ok)throw Error('Saved Moodle file is unavailable.');
 return response.blob();
}

function PrivateQuizMedia({asset,title,userId,courseId,kind}:{asset:ImportedAsset;title:string;userId:string;courseId:string;kind:"image"|"audio"}){
 const path=asset.storage_path;
 const stagedId=asset.local_asset_id;
 const mediaKey=courseId+':'+kind+':'+(stagedId??path);
 const [media,setMedia]=useState<{userId:string;path:string;url:string}>();
 useEffect(()=>{
  const controller=new AbortController();
  let objectUrl:string|undefined;
  async function load(){
   const client=affairsClient;
   if(!client||(!stagedId&&!path.startsWith(userId+'/')))return;
   const {data:{session}}=await client.auth.getSession();
   if(session?.user.id!==userId||controller.signal.aborted)return;
   const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(15000)]);
   const data=stagedId
    ? await readStagedAsset(courseId,stagedId,session.access_token,signal)
    : (await client.storage.from('private-moodle-assets').download(path,{},{signal})).data;
   if(!data||data.size<8||data.size>25000000||controller.signal.aborted)return;
   // Imported attachments are stored as bytes. Validate the type before rendering.
   const header=new Uint8Array(await data.slice(0,pngSignature.length).arrayBuffer());
   const valid=kind==='image'
    ? pngSignature.every((value,index)=>header[index]===value)
    : String.fromCharCode(...header.subarray(4,8))==='ftyp';
   if(!valid||controller.signal.aborted)return;
   const {data:{session:active}}=await client.auth.getSession();
   if(active?.user.id!==userId||controller.signal.aborted)return;
   objectUrl=URL.createObjectURL(new Blob([data],{type:kind==='image'?'image/png':'audio/mp4'}));
   setMedia({userId,path:mediaKey,url:objectUrl});
  }
  void load().catch(()=>{/* The file control remains available. */});
  return ()=>{controller.abort();if(objectUrl)URL.revokeObjectURL(objectUrl);};
 },[courseId,mediaKey,kind,path,stagedId,userId]);
 if(media?.path!==mediaKey||media.userId!==userId)return null;
 if(kind==='audio')return <audio controls preload="metadata" aria-label={title} src={media.url}/>;
 return <figure className="dtm-imported-image"><img src={media.url} alt={title} decoding="async"/></figure>;
}

function PublishedSlideLink({url,title,t}:{url:string;title:string;t:DtmTranslate}){
 const [open,setOpen]=useState(false);
 return <>
  <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>{' '}
  <button type="button" aria-expanded={open} onClick={()=>setOpen(!open)}>
   {open?t('關閉投影片預覽','Close slide preview'):t('預覽投影片','Preview slides')}
  </button>
  {open&&<iframe src={url} title={title} referrerPolicy="no-referrer"
   sandbox="allow-scripts allow-same-origin" allowFullScreen className="mt-2 aspect-video w-full"/>}
 </>;
}

function ImportedLink({url,title,courseId,local=false,asset,t}:{url:string;title:string;courseId:string;local?:boolean;asset?:ImportedAsset;t:DtmTranslate}){
 if(asset)return <SavedMoodleFile courseId={courseId} asset={asset} title={title} url={url} t={t}/>;
 const u=new URL(url);
 if(u.origin==='https://docs.google.com'&&!u.username&&!u.password&&
  /^\/presentation\/d\/e\/2PACX-[A-Za-z0-9_-]+\/embed$/u.test(u.pathname)){
  const published=new URL(u.pathname,u.origin);
  published.searchParams.set('start','false');
  return <PublishedSlideLink key={published.href} url={published.href} title={title} t={t}/>;
 }
 if(local&&u.origin==='https://dtm.stu.edu.tw'&&!u.pathname.startsWith('/pluginfile.php/')&&!/sesskey|token|logout/.test(url)){
  return <Link to={'/dtm/course/import-'+courseId+'?source='+encodeURIComponent(key(url))}>{title}</Link>;
 }
 return <a href={originalMaterialUrl(url)} target="_blank" rel="noopener noreferrer">{title}</a>;
}
function ImportedAssignment({page,courseId,userId,introduction,assets,t}:{page:ImportedPage;courseId:string;userId:string;introduction:string;assets:Map<string,ImportedAsset>;t:DtmTranslate}){
 const attachments=page.links.filter(link=>new URL(link.url).pathname.includes('/mod_assign/introattachment/'));
 const submissions=page.links.filter(link=>new URL(link.url).pathname.includes('/assignsubmission_file/submission_files/'));
 const otherLinks=page.links.filter(link=>!attachments.includes(link)&&!submissions.includes(link));
 const submissionNames=new Set(submissions.map(link=>link.title.trim()));
 return <article className="dtm-imported-assignment" aria-label={t('已匯入的 Moodle 作業','Imported Moodle assignment')}>
  <header><h2>{page.title||page.text.split('\n')[0]}</h2>
   {page.capturedAt&&<p>{t('Moodle 儲存紀錄','Saved Moodle view')} · <time dateTime={page.capturedAt}>{page.capturedAt.slice(0,10)}</time></p>}
  </header>
  {(introduction||!page.tables.length)&&<div className="dtm-imported-text">{introduction||page.text}</div>}
  {attachments.length>0&&<section><h3>{t('作業附件','Assignment attachments')}</h3><ul>{attachments.map(link=><li key={link.url}><ImportedLink t={t} {...link} courseId={courseId} asset={assets.get(link.url)}/></li>)}</ul></section>}
  {page.tables.map((table,index)=>{
   const title=table.some(row=>/^(?:繳交狀態|submission status)$/iu.test(row[0]?.trim()??''))?t('繳交狀態','Submission status'):
    table.some(row=>/^(?:成績|grade)$/iu.test(row[0]?.trim()??''))?t('回饋','Feedback'):t('作業詳情','Assignment details');
   return <section key={index}><div className="dtm-literal-grade-scroll"><table className="dtm-literal-grade-table">
    <caption>{title}</caption><tbody>{table.map(([label,...values],rowIndex)=>{
     // Moodle nests its file tree inside the status table. The import also captures those nested rows.
     const content=values.map(value=>value.trim()).filter(Boolean);
     const fileRow=content.length>0&&content.every(value=>submissionNames.has(value));
     if(fileRow&&!label?.trim())return null;
     return <tr key={rowIndex}><th scope="row">{label}</th><td>{
      fileRow?<a href="#dtm-imported-submitted-files">{t('查看繳交的檔案','View submitted files')}</a>:values.join(' ')
     }</td></tr>;
    })}</tbody>
   </table></div></section>;
  })}
  {submissions.length>0&&<section id="dtm-imported-submitted-files"><h3>{t('繳交檔案','Submitted files')}</h3><ul>{submissions.map(link=><li key={link.url}><ImportedLink t={t} {...link} courseId={courseId} asset={assets.get(link.url)}/></li>)}</ul></section>}
  {otherLinks.length>0&&<section><h3>{t('相關連結','Related links')}</h3><ul>{otherLinks.map((link,index)=><li key={index}><ImportedLink t={t} url={link.url} title={link.title||link.url} courseId={courseId} asset={assets.get(link.url)}/></li>)}</ul></section>}
  <ImportedMoodleSubmission key={userId+courseId+page.url} userId={userId} courseId={courseId} assignment={key(page.url)} t={t}/>
  <p><a href={page.url} target="_blank" rel="noreferrer">{t('前往校方 Moodle 查看繳交狀態','Open in university Moodle for university submission status')}</a></p>
 </article>;
}
export function DtmImportedCourse({userId,courseId,view,t}:{userId:string;courseId:string;view?:string;t:DtmTranslate}){
 const {search,hash}=useLocation(),source=new URLSearchParams(search).get('source');
 const [state,setState]=useState<{userId:string;courseId:string;data:ImportedLibrary}>(),[error,setError]=useState('');
 useEffect(()=>{const controller=new AbortController();void request(userId,'/api/affairs-data?scope=dtm-library&course_id='+encodeURIComponent(courseId),controller.signal).then(data=>{if(!controller.signal.aborted){setState({userId,courseId,data});setError('');}}).catch(e=>{if(!controller.signal.aborted)setError(e.message);});return()=>controller.abort();},[userId,courseId]);
 const [fileState,setFileState]=useState<{userId:string;courseId:string;assets:ImportedAsset[]}>();
 useEffect(()=>{
  const controller=new AbortController();
  void request(userId,'/api/affairs-data?scope=dtm-library&view=assets&course_id='+encodeURIComponent(courseId),controller.signal)
   .then(data=>{if(!controller.signal.aborted)setFileState({userId,courseId,assets:data.assets??[]});}).catch(()=>{});
  return ()=>controller.abort();
 },[userId,courseId]);
 const [imageState,setImageState]=useState<{userId:string;courseId:string;source:string;images:ImportedPage['inlineImages']}>();
 useEffect(()=>{
  if(!source||!/^\/mod\/page\/view\.php\?id=\d{1,12}$/u.test(source))return;
  const controller=new AbortController();
  const params=new URLSearchParams({scope:'dtm-library',view:'page-media',course_id:courseId,page_key:source});
  void request(userId,'/api/affairs-data?'+params,controller.signal).then(data=>{
   if(!controller.signal.aborted)setImageState({userId,courseId,source,images:data.pages[0]?.inlineImages});
  }).catch(()=>{});
  return ()=>controller.abort();
 },[userId,courseId,source]);
 const wanted=source|| (view==='grades'?'/grade/report/user/index.php?id='+courseId:'/course/view.php?id='+courseId);
 const data=state?.userId===userId&&state.courseId===courseId?state.data:undefined;
 const listedPage=data?.pages.find(page=>key(page.url)===wanted);
 useEffect(()=>{
  if(listedPage&&!source&&/^#module-\d{1,12}$/u.test(hash)){
   document.getElementById(hash.slice(1))?.scrollIntoView({block:'start'});
  }
 },[listedPage,source,hash]);
 const needsExactRead=Boolean(data&&!listedPage&&source);
 const [exact,setExact]=useState<{userId:string;courseId:string;source:string;page?:ImportedPage;failed?:boolean}>();
 useEffect(()=>{
  if(!needsExactRead||!source)return;
  const controller=new AbortController();
  const params=new URLSearchParams({scope:'dtm-library',course_id:courseId,page_key:source});
  void request(userId,'/api/affairs-data?'+params,controller.signal).then(result=>{
   if(!controller.signal.aborted)setExact({userId,courseId,source,page:result.pages.find(page=>key(page.url)===source)});
  }).catch(()=>{
   if(!controller.signal.aborted)setExact({userId,courseId,source,failed:true});
  });
  return ()=>controller.abort();
 },[needsExactRead,userId,courseId,source]);
 const exactResult=exact?.userId===userId&&exact.courseId===courseId&&exact.source===source?exact:undefined;
 const images=imageState?.userId===userId&&imageState.courseId===courseId&&imageState.source===source?imageState.images:undefined;
 const assets=new Map(fileState?.userId===userId&&fileState.courseId===courseId?fileState.assets.map(asset=>[asset.source_url,asset]):[]);
 if(error)return <p role="alert">{error}</p>;if(!data)return <p role="status">{t('載入課程內容中…','Loading course content…')}</p>;
 if(needsExactRead&&!exactResult)return <p role="status">{t('載入課程活動中…','Loading course activity…')}</p>;
 const page=listedPage??exactResult?.page;
 if(!page){
  const outline=data.pages.find(p=>key(p.url)==='/course/view.php?id='+courseId);
  const activity=source?outline?.activities.find(a=>a.url&&key(a.url)===source):undefined;
  return <div className="space-y-3">
   {activity&&<h2>{activity.title}</h2>}
   <p role="status">{exactResult?.failed?t('無法載入課程活動。','This activity could not be loaded.'):t('此課程活動尚未匯入。','This activity’s content has not been imported.')}</p>
   {activity?.url&&<p><a href={activity.url} target="_blank" rel="noreferrer">{t('在校方 Moodle 開啟','Open in university Moodle')}</a></p>}
   <p><Link to={'/dtm/course/import-'+courseId}>{t('返回課程','Back to course')}</Link></p>
  </div>;
 }
 const reviewRoute='/dtm/course/import-'+courseId+'?source='+encodeURIComponent(wanted);
 if(page.quizReview&&new URLSearchParams(search).get('review')==='1'){
  const review=page.quizReview;
  return <article className="dtm-imported-assignment" aria-label={t('Moodle 測驗作答回顧','Moodle quiz attempt review')}>
   <header><h2>{page.title}</h2><p><Link to={reviewRoute}>{t('返回測驗','Back to quiz')}</Link></p></header>
   <section><h3>{t('作答摘要','Attempt summary')}</h3><dl>{review.summary.map(([label,value],index)=><div key={index}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
   {review.questions.map(question=><section key={question.number}>
    <h3>{t('題目','Question')} {question.number}</h3>
    {question.status&&<p className="dtm-imported-text">{question.status}</p>}
    {question.prompt&&<div className="dtm-imported-text">{question.prompt}</div>}
    {!!question.images.length&&<ul>{question.images.map((image,index)=>{
     const asset=assets.get(image.url);
     const title=image.alt||t('題目圖片','Question image')+' '+String(index+1);
     return <li key={image.url}>
      {asset&&/\.png$/i.test(asset.filename)&&<PrivateQuizMedia kind="image" asset={asset} title={title} userId={userId} courseId={courseId}/>}
      <ImportedLink t={t} url={image.url} title={title} courseId={courseId} asset={asset}/>
     </li>;
    })}</ul>}
    {question.response&&<><h4>{t('你的答案','Your response')}</h4><div className="dtm-imported-text">{question.response}</div></>}
    {question.feedback&&<><h4>{t('回饋','Feedback')}</h4><div className="dtm-imported-text">{question.feedback}</div></>}
   </section>)}
   <p><a href={review.url} target="_blank" rel="noopener noreferrer">{t('在 Moodle 查看原始作答','Open original Moodle review')}</a></p>
  </article>;
 }
 const workshop=wanted.startsWith('/mod/workshop/view.php?')?readWorkshopPlanner(page.text):null;
 if(workshop){
  const links=page.links.filter(link=>key(link.url)!==wanted);
  return <article className="dtm-imported-assignment" aria-label={t('Moodle 工作坊','Moodle workshop')}>
   <header><h2>{page.title}</h2>
    {page.capturedAt&&<p>{t('Moodle 儲存紀錄','Saved Moodle view')} · <time dateTime={page.capturedAt}>{page.capturedAt.slice(0,10)}</time></p>}
   </header>
   <section aria-labelledby="dtm-workshop-phases">
    <h3 id="dtm-workshop-phases">{t('工作坊階段','Workshop phases')}</h3>
    <ol>{workshop.phases.map(phase=><li key={phase.label} aria-current={phase.current?'step':undefined}>
     <strong>{phase.label}</strong>{phase.current&&<span>{t(' · 儲存時的階段',' · Current at capture')}</span>}
     {phase.details.length>0&&<ul>{phase.details.map((detail,index)=><li key={index}>{detail}</li>)}</ul>}
    </li>)}</ol>
   </section>
   {workshop.instructions.length>0&&<section>
    <h3>{t('專題說明','Project instructions')}</h3>
    <div className="dtm-imported-text">{workshop.instructions.join('\n\n')}</div>
   </section>}
   <section>
    <h3>{t('你的繳交紀錄','Your submission')}</h3>
    {workshop.submission.length>0&&<div className="dtm-imported-text">{workshop.submission.join('\n\n')}</div>}
    {workshop.submissionUnavailable&&<p>{t('儲存時，校方頁面無法載入繳交摘要。','The university page could not load the submission summary when saved.')}</p>}
    {links.length>0&&<ul>{links.map(link=><li key={link.url}><ImportedLink t={t} {...link} courseId={courseId} asset={assets.get(link.url)}/></li>)}</ul>}
    <p><a href={page.url} target="_blank" rel="noopener noreferrer">{t('前往校方 Moodle 工作坊','Open university workshop')}</a></p>
   </section>
  </article>;
 }
 const reviewImages=new Set(page.quizReview?.questions.flatMap(question=>question.images.map(image=>image.url)));
 const overviewLinks=page.links.filter(link=>!reviewImages.has(link.url));
 const coursePage=key(page.url).startsWith('/course/view.php');
 if(page.forumPosts?.length){
  return <article className="dtm-imported-assignment" aria-label={t('Moodle 討論','Moodle discussion')}>
   <header><h2>{page.title}</h2></header>
   {page.forumPosts.map((post,index)=><section key={index}>
    {post.subject&&<h3>{post.subject}</h3>}
    {post.byline&&<p>{post.byline}</p>}
    <div className="dtm-imported-text">{post.body}</div>
   </section>)}
   {page.links.length>0&&<ul>{page.links.map(link=><li key={link.url}><ImportedLink t={t} {...link} courseId={courseId} asset={assets.get(link.url)}/></li>)}</ul>}
   <ImportedMoodleReplies key={userId+courseId+wanted} userId={userId} courseId={courseId} thread={wanted} t={t}/>
   <p><a href={page.url} target="_blank" rel="noreferrer">{t('在校方 Moodle 開啟','Open in university Moodle')}</a></p>
  </article>;
 }
 const [documentHeader,...documentRows]=page.tables[0]??[];
 const [unit,contentLabel]=documentHeader??[];
 const isDocument=page.tables.length===1&&documentRows.length>0&&
  ((unit==='Page'&&contentLabel==='Document text')||
   (unit==='Slide'&&(contentLabel==='Lesson text'||contentLabel==='Text')))&&
  documentRows.every((row,index)=>row.length===2&&row[0]===String(index+1));
 if(isDocument){
  return <article className="dtm-imported-assignment" aria-label={t('Moodle 文件文字','Moodle document text')}>
   <header><h2>{page.title}</h2><p>{t('已儲存文字','Saved text')} · {documentRows.length} {unit==='Slide'?t('張投影片','slides'):t('頁','pages')}</p></header>
   {page.links.length>0&&<ul>{page.links.map(link=><li key={link.url}><ImportedLink t={t} {...link} courseId={courseId} asset={assets.get(link.url)}/></li>)}</ul>}
   {documentRows.map(([number,body])=><section key={number}>
    <h3>{unit==='Slide'?t('投影片','Slide'):t('頁','Page')} {number}</h3>
    <div className="dtm-imported-text">{body}</div>
   </section>)}
  </article>;
 }
 const assignmentPage=wanted.startsWith('/mod/assign/view.php?');
 const firstLine=page.text.split('\n')[0];
 const heading=wanted.startsWith('/mod/url/view.php?')?page.title.trim()||firstLine:firstLine||page.title;
 const introduction=page.tables.length?page.text.slice(0,page.text.indexOf(page.tables[0]?.[0]?.[0]||'\0')).trim().split('\n').slice(1).join('\n').trim():'';
 if(assignmentPage)return <ImportedAssignment page={page} courseId={courseId} userId={userId} introduction={introduction} assets={assets} t={t}/>;
 return <div className="dtm-imported-content">
 {page.quizReview&&<p><Link to={reviewRoute+'&review=1'}>{t('查看已完成作答','Review completed attempt')}</Link></p>}
 {coursePage?<><h2>{t('本週大綱','Weekly outline')}</h2>{[...new Set([...page.activities.map(a=>a.section),'作業區','測驗區','教材區'])].filter(Boolean).map(section=><section className="dtm-course-section" key={section}><h3>{section}</h3><ul className="dtm-course-activities">{page.activities.filter(a=>a.section===section).map(a=><li className={'dtm-course-activity'+(!a.url?' dtm-source-unavailable':'')} key={a.id} id={a.id}><div className="dtm-activity-link"><img src={'/dtm-theme/'+(a.kind==='assign'?'assign':'url')+'.svg'} width="24" height="24" alt=""/>{a.url?<ImportedLink t={t} url={a.url} title={a.title} courseId={courseId} local/>:<span>{a.title}</span>}</div>{a.description&&<p className="dtm-activity-description">{a.description}</p>}{a.availability&&<p>{a.availability}</p>}</li>)}</ul></section>)}</>:
 <><h2>{heading}</h2>{page.tables.length?<>{introduction&&<div className="dtm-imported-text">{introduction}</div>}{page.tables.map((table,i)=><div className="dtm-literal-grade-scroll" key={i}><table className="dtm-literal-grade-table"><tbody>{table.map((row,ri)=><tr key={ri}>{row.map((cell,ci)=>ri===0&&table[0].length>2?<th key={ci}>{cell}</th>:<td key={ci} colSpan={row.length===2&&table[0].length===8&&ci===1?7:undefined}>{cell}</td>)}</tr>)}</tbody></table></div>)}</>:<div className="dtm-imported-text">{page.text}</div>}
 {images?.map((image,index)=><figure className="dtm-imported-image" key={index}>
  <img src={image.src} alt={image.alt}/>
 </figure>)}
 {overviewLinks.length>0&&<ul>{overviewLinks.map((l,i)=>{
  const asset=assets.get(l.url);
  const quizAudio=asset&&wanted.startsWith('/mod/quiz/view.php?')&&
   /^https:\/\/dtm[.]stu[.]edu[.]tw\/pluginfile[.]php\/\d+\/mod_quiz\/intro\/[^/?#]+[.]m4a$/iu.test(l.url)&&
   /[.]m4a$/iu.test(asset.filename);
  return <li key={i}>{quizAudio&&<PrivateQuizMedia kind="audio" asset={asset} title={l.title||asset.filename} userId={userId} courseId={courseId}/>}<ImportedLink t={t} url={l.url} title={l.title||l.url} courseId={courseId} asset={assets.get(l.url)} local={data.pages.some(candidate=>key(candidate.url)===key(l.url)&&new URL(l.url).origin===new URL(candidate.url).origin)}/></li>;})}</ul>}</>}
 </div>;
}

export function DtmImportedGrades({library}:{library:ImportedLibrary}){
 return <><h2>綜覽報告</h2><table className="dtm-literal-grade-table"><thead><tr><th>課程名稱</th><th>成績</th></tr></thead><tbody>{library.courses.map(c=><tr key={c.id}><td><Link to={'/dtm/course/import-'+c.id+'/grades'}>{c.title}</Link></td><td>{c.gradeText??'–'}</td></tr>)}</tbody></table></>;
}
