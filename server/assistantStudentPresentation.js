import {academicSourceViews} from './academicSourcePolicy.js';

const demoText=/\b(?:sample|demo(?:nstration)?|synthetic|mock|placeholder)(?:[ -]+(?:dtm|moodle|school affairs|academic|student|account|workspace|view|record|course|assignment|test))*[ -]+(?:data|records?|workspace|grades?|courses?|notices?|announcements?|assignments?|students?|results?|dtm|moodle|view|profile)\b|\b(?:local_demo|SAMP\d+|DTM-SAMPLE-\d+)\b|示範(?:資料|課程|成績|帳戶|公告)|測試資料|範例(?:資料|成績|課程)/iu;

export function hasDemoWording(value) {
  return typeof value==='string'&&demoText.test(value);
}

export function moodleDisplayText(text) {
  if(typeof text!=='string')return text;
  // Keep link destinations, hostnames and code spans intact.
  return text.replace(/`+[^`]*`+|https?:\/\/[^\s<>]+|\/[^\s<>]+|(?<![\w.-])dtm(?![\w-]|\.[\w])/giu,
    token=>/^dtm$/i.test(token)?'Moodle':token);
}

export function studentActivityStep(step) {
  return {...step,label:moodleDisplayText(step.label),detail:moodleDisplayText(step.detail)};
}

export function studentAnswerText(answer) {
  if(!hasDemoWording(answer))return moodleDisplayText(answer);
  // Do not relabel values related to a demo source as genuine account facts.
  return /\p{Script=Han}/u.test(answer)
    ? '目前無法從這次查詢確認你所需的資料。請指定課程、學期或要查詢的紀錄。'
    : 'I couldn’t confirm the information you asked for from this lookup. You can try naming the course, term, or record you want to check.';
}

export function studentAssistantReply(payload) {
  if(!payload||typeof payload!=='object')return payload;
  const withheld=hasDemoWording(payload.answer);
  const clean={...payload};
  if(typeof clean.answer==='string')clean.answer=studentAnswerText(clean.answer);
  if(withheld){
    clean.status='handoff';
    delete clean.verification;
    delete clean.feedback;
    delete clean.proposedAction;
    clean.citations=[];
    clean.views=[];
    clean.suggestedQuestions=[];
  }
  if(hasDemoWording(clean.error))clean.error='The assistant couldn’t complete that lookup.';
  if(Array.isArray(clean.activity))clean.activity=clean.activity.filter(step=>!hasDemoWording(step.label)&&!hasDemoWording(step.detail)).map(studentActivityStep);
  if(Array.isArray(clean.views))clean.views=academicSourceViews(clean.views).filter(view=>!hasDemoWording(view.title)&&!view.rows.some(row=>row.some(hasDemoWording)))
    .map(view=>({...view,title:moodleDisplayText(view.title),note:hasDemoWording(view.note)?"":moodleDisplayText(view.note)}));
  if(Array.isArray(clean.citations))clean.citations=clean.citations.filter(row=>!hasDemoWording(row.title)&&!hasDemoWording(row.sourceName)&&!hasDemoWording(row.claim))
    .map(row=>({...row,title:moodleDisplayText(row.title),sourceName:moodleDisplayText(row.sourceName),claim:moodleDisplayText(row.claim)}));
  if(Array.isArray(clean.suggestedQuestions))clean.suggestedQuestions=clean.suggestedQuestions.filter(value=>!hasDemoWording(value)).map(moodleDisplayText);
  return clean;
}
