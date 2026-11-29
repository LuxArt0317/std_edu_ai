import {verificationModelCall} from './answerVerificationModel.js';
import {questionKind} from './schoolWebSearch.js';

const kinds=['web','news','wifi','grades','priorities','assignments','public','account','synthesize'];
const schema={type:'object',additionalProperties:false,properties:{tasks:{type:'array',maxItems:5,items:{
  type:'object',additionalProperties:false,properties:{kind:{type:'string',enum:kinds},question:{type:'string'},dependsOn:{type:'array',items:{type:'integer'}},publicContext:{type:'string'}},
  required:['kind','question','dependsOn','publicContext'],
}}},required:['tasks']};
const normalize=text=>text.toLowerCase().replace(/\s+/g,' ').trim();
const publicSensitive=/@|\b(?:my|our|student\s*(?:id|number)|grades?|fees?|password|token|private|record id|account|bearer)\b|我的|密碼|學號|成績/u;
const actions=/\b(?:submit|cancel|delete|send|post|pay|withdraw|upload|enrol[l]?|register|book|schedule|change|update)\s+(?:it|them|my|the|an?|this|for me)\b|代我|幫我(?:提交|繳費|取消|申請)/iu;

export async function planCampusSequence(question,deadline,decide=verificationModelCall){
  if(!/\b(?:and|then|after|also|along with|as well as)\b|[;；\n]|[。？].|(?:以及|然後|接著)/iu.test(question)||actions.test(question))return null;
  try{
    const result=await decide('campus_read_sequence',schema,[
      'Decompose clearly separate tasks in this stu.best request, in their original order. Return at least two tasks or an empty list. Leave writes and ambiguous or single requests to the normal handler.',
      'Kinds: web for public external news, news for general Shu-Te announcements, wifi for Shu-Te setup, grades for an unqualified request for my grades or overall grade history, priorities for the weekly checklist, assignments for latest saved work, public for school website knowledge, account for other signed-in reads, synthesize for a read-only comparison or recommendation based on previous task results.',
      'For each task copy the exact span from the current user request. Preserve all selectors. For web tasks with pronouns or omitted subjects, copy the exact public person or organization name into publicContext. Set publicContext to an empty string for other tasks. Separate personal grade history from the comparison task. Mark only actual dependencies using zero-based indices strictly before this task; textual ordering alone does not require a dependency. Never give public or web tasks dependencies. Use synthesize only when it needs earlier results. Never fulfill an action or invent a task.',
    ].join(' '),{question},Math.min(deadline,Date.now()+6500));
    const tasks=result?.tasks;
    if(!Array.isArray(tasks)||tasks.length<2||tasks.length>5)return null;
    if(!tasks.every((task,index)=>{
      if(!kinds.includes(task?.kind)||typeof task.question!=='string'||task.question.length<3||task.question.length>500||
        !normalize(question).includes(normalize(task.question))||!Array.isArray(task.dependsOn)||
        !task.dependsOn.every(dep=>Number.isInteger(dep)&&dep>=0&&dep<index))return false;
      if(task.kind==='synthesize'&&!task.dependsOn.length)return false;
      if(['web','public','news','wifi'].includes(task.kind)&&(task.dependsOn.length||
        questionKind(task.question).personal||publicSensitive.test(normalize(task.question))))return false;
      return true;
    }))return null;
    return tasks.map(task=>{
      const context=typeof task.publicContext==='string'?task.publicContext.trim():'';
      const publicName=task.kind==='web'&&context&&context.length<=100&&
        /^[\p{L}][\p{L} ’'-]+$/u.test(context)&&!publicSensitive.test(normalize(context))&&
        normalize(question).includes(normalize(context));
      return publicName?{...task,question:context+': '+task.question}:task;
    });
  }catch{return null;}
}
