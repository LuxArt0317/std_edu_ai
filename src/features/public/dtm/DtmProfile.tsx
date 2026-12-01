import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { Link } from 'react-router';
import { requestImportedMoodle } from './ImportedMoodle';
import { termLabel, type DtmTranslate } from './locale';
import type { ImportedLibrary } from '../../../../server/local-dtm/store.js';

export function DtmProfile({user,displayName,t}:{user:User;displayName:string;t:DtmTranslate}) {
  const userId=user.id;
  const [revision,setRevision]=useState(0);
  const [state,setState]=useState<{userId:string;revision:number;courses:ImportedLibrary['courses']|null}>();
  useEffect(()=>{
    const controller=new AbortController();
    void requestImportedMoodle(userId,'/api/affairs-data?scope=dtm-library&view=courses',controller.signal)
      .then(data=>{
        if(!controller.signal.aborted)setState({userId,revision,courses:data.enabled && Array.isArray(data.courses)?data.courses:null});
      }).catch(()=>{
        if(!controller.signal.aborted)setState({userId,revision,courses:null});
      });
    return ()=>controller.abort();
  },[userId,revision]);
  const saved=state?.userId===userId&&state.revision===revision?state:undefined;
  const dateFormat=new Intl.DateTimeFormat(t('zh-TW','en-GB'),{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Taipei'});
  const signIn=user.last_sign_in_at;
  return <>
    <h1>{t('個人資料','Profile')}</h1>
    <section className="dtm-card" aria-labelledby="dtm-profile-account">
      <h2 id="dtm-profile-account">{t('帳號資料','Account details')}</h2>
      <dl className="grid gap-1">
        <dt className="font-semibold">{t('姓名','Name')}</dt>
        <dd className="break-words">{displayName}</dd>
        {user.email&&<>
          <dt className="mt-2 font-semibold">{t('電子郵件','Email')}</dt>
          <dd className="break-words">{user.email}</dd>
        </>}
        {signIn&&Number.isFinite(Date.parse(signIn))&&<>
          <dt className="mt-2 font-semibold">{t('最近一次 stu.best 登入','Last stu.best sign-in')}</dt>
          <dd><time dateTime={signIn}>{dateFormat.format(new Date(signIn))}</time>{t('（臺灣時間）',' Taipei time')}</dd>
        </>}
      </dl>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        <Link to="/dtm/preferences">{t('偏好','Preferences')}</Link>
        <a href="https://dtm.stu.edu.tw/user/profile.php" target="_blank" rel="noopener noreferrer">
          {t('校方 Moodle 個人資料','University Moodle profile')}
        </a>
      </div>
    </section>
    <section className="dtm-card" aria-labelledby="dtm-profile-courses">
      <h2 id="dtm-profile-courses">{t('已儲存課程','Saved courses')}</h2>
      {!saved?<p role="status">{t('載入課程中…','Loading courses…')}</p>:!saved.courses?
        <p role="alert">{t('無法載入已儲存的課程。','Could not load saved courses.')} <button type="button" className="underline" onClick={()=>setRevision(value=>value+1)}>{t('重試','Retry')}</button></p>:
        !saved.courses.length?<p>{t('此帳號沒有已儲存的 Moodle 課程。','This account has no saved Moodle courses.')}</p>:
        <ul className="divide-y">{saved.courses.map(course=><li key={course.id} className="py-2">
          <Link to={'/dtm/course/import-'+encodeURIComponent(course.id)}>{course.title}</Link>
          {course.term&&<div>{termLabel(course.term,t)}</div>}
        </li>)}</ul>}
    </section>
  </>;
}
