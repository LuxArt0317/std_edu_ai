import {useEffect,useState} from 'react';
import type {ImportedLibrary} from '../../../../server/local-dtm/store.js';
import {requestImportedMoodle} from './ImportedMoodle';

export function useImportedActivityPage(userId:string,view:'assignments'|'quizzes'|'materials'|'activities',courseId?:string,search?:string,kind?:'forum'){
 const [offset,setOffset]=useState(0);
 const [revision,setRevision]=useState(0);
 const [result,setResult]=useState<{userId:string;path:string;revision:number;data?:ImportedLibrary}>();
 const params=new URLSearchParams({scope:'dtm-library',view,offset:String(offset)});
 if(courseId)params.set('course_id',courseId);
 if(search)params.set('q',search);
 if(kind)params.set('kind',kind);
 const path='/api/affairs-data?'+params;
 useEffect(()=>{
  const controller=new AbortController();
  void requestImportedMoodle(userId,path,controller.signal).then(data=>{
   if(!controller.signal.aborted)setResult({userId,path,revision,data});
  }).catch(()=>{
   if(!controller.signal.aborted)setResult({userId,path,revision});
  });
  return ()=>controller.abort();
 },[userId,path,revision]);
 const current=result?.userId===userId&&result.path===path&&result.revision===revision?result:undefined;
 return {data:current?.data,loading:!current,offset,setOffset,retry:()=>setRevision(value=>value+1)};
}
