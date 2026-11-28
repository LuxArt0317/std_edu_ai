import {loadOwnAffairsTimetable} from './ownAffairsTimetable.js';
import {loadOwnWeeklyRecords} from './affairsWorkspace.js';
import {readLibrary} from './local-dtm/store.js';

const taipeiDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'});
const dayPattern=/^\d{4}-\d{2}-\d{2}$/;
const sourceLinks={
  classes:['Saved class timetable','/school-affairs/records/subjects'],
  assignments:['Saved assignment tracker','/dtm/assignments'],
  moodle:['Imported Moodle submissions','/dtm'],
  fees:['Pending fees','/school-affairs/services/39-1'],
  leave:['Leave history','/school-affairs/services/leave/history'],
  tasks:['Personal tasks','/school-affairs/records'],
};

export function isWeeklyChecklist(question) {
  return /^(?:what (?:needs my attention|do i need to (?:do|take care of)|should i (?:do|take care of)) this week|(?:show me |give me )?(?:my |the )?weekly (?:checklist|to-do list)|(?:這週|本週)(?:有什麼需要處理|待辦事項))[?？.!！。]*$/iu.test(question.trim());
}

function day(value) {
  if(typeof value!=='string')return null;
  const local=value.match(/^(\d{4})年\s*(\d{1,2})月\s*(\d{1,2})日/u);
  if(local)return `${local[1]}-${local[2].padStart(2,'0')}-${local[3].padStart(2,'0')}`;
  if(dayPattern.test(value))return value;
  if(!/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(value))return null;
  const date=new Date(value);
  return Number.isFinite(date.getTime())?taipeiDay.format(date):null;
}

const escape=value=>String(value).slice(0,180).replace(/[\\`*_{}[\]()<>#!|]/g,'\\$&').replace(/[\r\n]/g,' ');
const activityUrl=value=>typeof value==='string'&&/^\/dtm\/course\/import-\d{1,12}\?source=[A-Za-z0-9%._~-]+$/.test(value)?value:null;

export async function answerWeeklyChecklist(account,question,{now=new Date(),deadline=Date.now()+12000,readRecords=loadOwnWeeklyRecords,readMoodle=readLibrary,readTimetable=loadOwnAffairsTimetable}={}) {
  const zh=/\p{Script=Han}/u.test(question);
  if(!account)return {status:'handoff',answer:zh?'請先[登入校務系統](/school-affairs/login)，我才能整理本週待辦。':'[Sign in to School Affairs](/school-affairs/login) to see your weekly checklist.',citations:[],suggestedQuestions:[]};
  const today=taipeiDay.format(now);
  const monday=new Date(today+'T00:00:00Z');
  monday.setUTCDate(monday.getUTCDate()-(monday.getUTCDay()+6)%7);
  const start=monday.toISOString().slice(0,10);
  monday.setUTCDate(monday.getUTCDate()+6);
  const end=monday.toISOString().slice(0,10);
  const [recordResult,moodleResult,timetableResult]=await Promise.allSettled([
    readRecords(account,{deadline}),readMoodle(account,{view:'assignments'}),readTimetable(account,{deadline}),
  ]);
  const records=recordResult.status==='fulfilled'?recordResult.value:{};
  const moodle=moodleResult.status==='fulfilled'?moodleResult.value:null;
  const items=[];const pending=[];const classes=[];const checked=[];const gaps=[];
  const add=(kind,title,date,url=sourceLinks[kind][1])=>{
    const due=day(date);
    if(due&&due<=end)items.push({kind,title,due,url});
    else if(!due)pending.push({kind,title,url});
  };
  for(const key of ['assignments','fees','leave','tasks']){
    const result=records[key];
    if(!result){gaps.push(sourceLinks[key][0]+' could not be checked');continue;}
    checked.push(key);
    if(result.partial)gaps.push(sourceLinks[key][0]+' returned a partial list');
    for(const row of result.rows){
      if(row.source_mode==='sample'||row.sourceMode==='sample')continue;
      if(key==='assignments'&&row.status==='open')add(key,row.title,row.due_at);
      if(key==='tasks'&&!row.completed_at)add(key,row.title,row.due_at);
      if(key==='fees'&&row.amountDue>row.amountPaid)add(key,row.label,row.dueOn);
      if(key==='leave'){
        const review=row.affairs_service_requests?.status;
        if(row.status==='draft'||['pending','submitted','in_review'].includes(review))
          pending.push({kind:key,title:`Leave ${row.status==='draft'?'draft':'awaiting review'}${day(row.starts_on)?' · '+day(row.starts_on):''}`,url:sourceLinks.leave[1]});
      }
    }
  }
  if(moodle?.enabled&&moodle.assignmentCoverage){
    checked.push('moodle');
    for(const row of moodle.assignments??[])if(['not_submitted','draft'].includes(row.status)){
      const title=`${row.title} (${row.courseTitle}; captured ${day(row.capturedAt)||'date unavailable'})`;
      add('moodle',title,row.dueText,activityUrl(row.url)||sourceLinks.moodle[1]);
    }
    if(moodle.assignmentCoverage.byStatus.unknown)gaps.push(`${moodle.assignmentCoverage.byStatus.unknown} imported Moodle assignments have unknown submission status`);
    if(moodle.assignmentPage?.nextOffset!=null&&
       moodle.assignmentCoverage.byStatus.not_submitted+moodle.assignmentCoverage.byStatus.draft>(moodle.assignments?.length??0))gaps.push('The imported Moodle list is partial');
    gaps.push('Moodle submission statuses are from saved captures');
  }else gaps.push('Imported Moodle submission records could not be checked');
  if(timetableResult.status==='fulfilled'&&timetableResult.value.studentRecordFound){
    checked.push('classes');
    const dayCursor=new Date(today+'T00:00:00Z');
    for(let date=today;date<=end;dayCursor.setUTCDate(dayCursor.getUTCDate()+1),date=dayCursor.toISOString().slice(0,10)){
      const weekday=(dayCursor.getUTCDay()+6)%7+1;
      for(const row of timetableResult.value.courses){
        if(row.sourceMode!=='verified'||row.weekday!==weekday||date<row.termStartsOn||date>row.termEndsOn)continue;
        classes.push({kind:'classes',title:`${row.startsAt}–${row.endsAt} ${row.title}${row.room?' · '+row.room:''}`,due:date,url:sourceLinks.classes[1]});
      }
    }
  }else gaps.push('Saved class timetable could not be confirmed');
  const line=item=>`- ${item.due?`**${item.due}** · `:''}[${escape(item.title)}](${item.url})`;
  const sorted=items.sort((a,b)=>a.due.localeCompare(b.due));
  const overdue=sorted.filter(item=>item.due<today),upcoming=sorted.filter(item=>item.due>=today);
  const section=(label,list)=>list.length?`**${label}**\n\n${list.slice(0,12).map(line).join('\n')}${list.length>12?`\n\n${list.length-12} more items in the linked records.`:''}`:'';
  const answer=[`Here’s your checklist for **${start} to ${end} (Taipei time)**.`,
    section('Past due date in the records checked',overdue),section('Due this week',upcoming),section('Scheduled classes',classes),section('Pending or no due date',pending),
    !items.length&&!pending.length&&!classes.length?'I found no items to list in the records I could check.':'',
    checked.length?`**Checked:** ${checked.map(key=>sourceLinks[key][0]).join(', ')}.`:'',
    gaps.length?`**Coverage:** ${gaps.join('. ')}.`:'',
  ].filter(Boolean).join('\n\n');
  const citations=checked.map(key=>({chunkId:'weekly:'+key,title:sourceLinks[key][0],url:sourceLinks[key][1],sourceName:'My stu.best records'}));
  return {status:checked.length?'answered':'handoff',answer,citations,suggestedQuestions:[],
    grounding:{source:'account',webSearched:false,checkedAt:now.toISOString()},
    activity:[{kind:'weekly-records',label:'Checked your weekly records',detail:`${checked.length} record sources checked`,status:checked.length?'complete':'unavailable'}]};
}
