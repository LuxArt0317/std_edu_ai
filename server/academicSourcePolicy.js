/** Temporary academic seed rows are not student evidence. Keep real/imported rows. */
const collections=new Set(['courses','subjects','enrollments','grades','assessments','assignments','materials','meetings','attendance','dtmCourses','announcements','notices','charges','tasks','requests','serviceRecords','housingAssignments','records','termSummaries','rankings','metadata','applications','payments','balances']);
const temporary=row=>row&&typeof row==='object'&&(['sample','local_demo','demo'].includes(row.sourceMode)||['sample','local_demo','demo'].includes(row.source_mode)||/^(?:SAMP\d|DTM-SAMPLE-\d)/i.test(row.code||row.courseCode||row.course_code||''));
export function academicSourceRecords(value,key='',depth=0){
 if(depth>16||!value||typeof value!=='object')return value;
 if(Array.isArray(value))return value.filter(row=>!collections.has(key)||!temporary(row)).map(row=>academicSourceRecords(row,key,depth+1));
 return Object.fromEntries(Object.entries(value).map(([name,item])=>[name,academicSourceRecords(item,name,depth+1)]));
}
/** Also protect restored conversations which contain pre-policy record tables. */
export function academicSourceViews(views=[]){
 return views.flatMap(view=>{
  const index=view.columns.findIndex(c=>/^(?:data|source mode|provenance)$/i.test(c));
  const rows=view.rows.filter(row=>!(index>=0&&['sample','local_demo','demo'].includes(String(row[index]).toLowerCase()))&&
    !row.some(cell=>/^(?:SAMP\d|DTM-SAMPLE-\d)/i.test(String(cell))));
  if(!rows.length&&view.rows.length)return [];
  if(!rows.length&&view.total>0)return [];
  return [{...view,rows,total:Math.max(rows.length,view.total-(view.rows.length-rows.length))}];
 });
}
