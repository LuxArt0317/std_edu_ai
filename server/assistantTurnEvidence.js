import {createHash} from 'node:crypto';

const entries = new Map();
const lifetime = 10 * 60_000;
const maxEntries = 300;
const idPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const sourceRequest = /^(?:(?:can|could) you (?:show|give) me (?:the )?(?:source|link)(?: for that)?|where did you (?:find|get|see) (?:that|this|it)|(?:what(?:'s| is) )?(?:the )?(?:source|link) for (?:that|this|it)|show (?:me )?(?:the )?(?:sources?|links?))[?!.]*$/i;

export function turnEvidenceKey(conversationId, principal) {
  if(typeof conversationId!=='string'||!idPattern.test(conversationId)||typeof principal!=='string'||!principal)return null;
  return createHash('sha256').update(JSON.stringify([principal,conversationId])).digest('hex');
}

function safeCitation(citation) {
  if(typeof citation?.url!=='string'||citation.url.length>2000||citation.url.startsWith('//'))return null;
  try{
    const url=new URL(citation.url,'https://stu.best');
    if(url.protocol!=='https:'||url.username||url.password||url.port||
       [...url.searchParams.keys()].some(k=>/token|password|session|signature|credential|secret|auth|key/i.test(k)))return null;
    if(url.hostname!=='stu.best'&&!url.hostname.endsWith('.stu.edu.tw'))return null;
    return {url:citation.url,title:String(citation.title||'Source').slice(0,180),
      chunkId:String(citation.chunkId||citation.url).slice(0,200),sourceName:String(citation.sourceName||'Source').slice(0,120)};
  }catch{return null;}
}

export function rememberTurnEvidence(key, reply, now=Date.now()) {
  if(!key)return;
  entries.delete(key);
  if(reply?.status!=='answered'||reply.proposedAction||!Array.isArray(reply.citations))return;
  const grounded=reply.verification?.status==='verified'||['public-page-context','directory'].includes(reply.grounding?.source)||
    reply.citations.some(citation=>/^(?:imported-moodle-activity:|weekly:|campus-task:)/.test(citation?.chunkId));
  if(!grounded)return;
  const citations=reply.citations.map(safeCitation).filter(Boolean);
  if(!citations.length)return;
  entries.set(key,{citations:[...new Map(citations.map(citation=>[citation.url,citation])).values()].slice(0,6),observedAt:now,source:reply.grounding?.source});
  for(const [id,entry] of entries)if(now-entry.observedAt>=lifetime)entries.delete(id);
  while(entries.size>maxEntries)entries.delete(entries.keys().next().value);
}

export function reuseTurnEvidence(key, question, now=Date.now()) {
  const entry=key&&entries.get(key);
  if(!entry||now-entry.observedAt>=lifetime||!sourceRequest.test(question.trim()))return null;
  const escape=value=>value.replace(/[\\`*_{}[\]()<>#!|]/g,'\\$&');
  return {status:'answered',answer:'I used these sources for the previous answer:\n\n'+entry.citations.map(c=>`- [${escape(c.title)}](${c.url.replace(/\(/g,'%28').replace(/\)/g,'%29')})`).join('\n'),
    citations:entry.citations,suggestedQuestions:[],
    activity:[{kind:'reuse-evidence',label:'Reused the previous answer’s sources',detail:'No new lookup was needed.',status:'complete'}],
    grounding:{source:entry.source||'public-page-context',webSearched:false,checkedAt:new Date(entry.observedAt).toISOString()}};
}

const reads = new Map();
const readLifetime = 5 * 60_000;
function isReusableRead(path,query) {
  return path==='/api/affairs-data'&&query?.scope==='dtm-library'&&['activities','courses'].includes(query.view);
}
export function previousVerifiedRead(key, callKey, question, now=Date.now()) {
  if(!key||/\b(?:now|latest|current|refresh|recheck|today|new|updated|changed|still)\b|最新|現在|更新/u.test(question.toLowerCase()))return null;
  const entry=reads.get(key);
  return entry&&now-entry.observedAt<readLifetime?entry.results.get(callKey)??null:null;
}

export function rememberVerifiedReads(key, candidates, approvedIds, now=Date.now()) {
  if(!key)return;
  const results=new Map();
  for(const candidate of candidates){
    if(!approvedIds.includes(candidate.id)||!candidate.result?.ok||candidate.result.truncated||
      !isReusableRead(candidate.result.path,candidate.query))continue;
    results.set(candidate.callKey,candidate.result);
    if(results.size>=4)break;
  }
  for(const [id,entry] of reads)if(now-entry.observedAt>=readLifetime)reads.delete(id);
  if(!results.size)return;
  reads.set(key,{results,observedAt:now});
  while(reads.size>maxEntries)reads.delete(reads.keys().next().value);
}


const campusRuns=new Map();
export function rememberCampusRun(key,question,route,tasks,results,now=Date.now()){
 if(!key)return;
 for(const [id,entry] of campusRuns)if(now-entry.at>=lifetime)campusRuns.delete(id);
 campusRuns.delete(key);
 campusRuns.set(key,{question,route,tasks,results,at:now});
 while(campusRuns.size>maxEntries)campusRuns.delete(campusRuns.keys().next().value);
}
export function previousCampusRun(key,question,route,now=Date.now()){
 const run=key&&campusRuns.get(key);
 return run&&run.question===question&&run.route===route&&now-run.at<lifetime?run:null;
}
