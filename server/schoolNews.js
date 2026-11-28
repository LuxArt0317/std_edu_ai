import {load} from 'cheerio';

export const schoolNewsSource = 'https://www2.stu.edu.tw/latestnews.php?lang=zh_TW';
const snapshotDate = '2026-11-28';
// Verified against the university listing and linked articles on the snapshot date.
const snapshot = [
  ['234779','2026-11-27','焦點新聞','樹德科大於 IIIC 國際發明競賽獲得三金二銀'],
  ['234773','2026-11-27','單位訊息','115-1 學期校外競賽獎勵金第一批申請公告'],
  ['234770','2026-11-26','行政公告','通識教育中心教學優良教師特色教學評定標準'],
  ['234765','2026-11-26','宿舍訊息','新宿舍運動展活動通知'],
  ['234760','2026-11-26','行政公告','12 月 3 日法律諮詢服務預約通知'],
].map(([id,publishedOn,category,title])=>({title,publishedOn,category,url:`https://www2.stu.edu.tw/latestnews_single.php?id=${id}`}));
const categories = ['焦點新聞','行政公告','單位訊息','宿舍訊息','學術研討','疫情資訊','校園新聞'];
const candidate = new RegExp(`^(${categories.join('|')})\\s*(\\d{4})[./-](\\d{1,2})[./-](\\d{1,2})\\s*(.+)$`);
const sortNews = (a,b)=>b.publishedOn.localeCompare(a.publishedOn);

export function parseSchoolNews(html) {
  const $=load(html);
  const entries=new Map();
  for (const anchor of $('a[href]').toArray()) {
    let url;
    try { url=new URL($(anchor).attr('href'),schoolNewsSource); } catch { continue; }
    const id=url.searchParams.get('id');
    if(url.origin!=='https://www2.stu.edu.tw'||url.pathname!=='/latestnews_single.php'||!/^\d{1,12}$/.test(id??''))continue;
    const match=candidate.exec($(anchor).text().replace(/\s+/g,' ').trim());
    if(!match)continue;
    const [,category,year,month,day,title]=match;
    const publishedOn=`${year}-${month.padStart(2,'0')}-${day.padStart(2,'0')}`;
    const date=new Date(publishedOn+'T00:00:00Z');
    if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==publishedOn)continue;
    const item={title:title.slice(0,260).trim(),publishedOn,category,url:`https://www2.stu.edu.tw/latestnews_single.php?id=${id}`};
    if(!entries.has(id)||entries.get(id).title.length<item.title.length)entries.set(id,item);
  }
  return [...entries.values()].sort(sortNews);
}

let cached;
let pending;
export async function readSchoolNews() {
  if(cached && Date.now()<cached.expiresAt)return cached.value;
  if(pending)return pending;
  pending=(async()=>{
    let items=[];
    try {
      const response=await fetch(schoolNewsSource,{signal:AbortSignal.timeout(5000),redirect:'error'});
      if(response.ok)items=parseSchoolNews(await response.text());
    } catch { /* Use the explicitly dated copy if the university is unreachable. */ }
    const live=items.length>0;
    const value={source:schoolNewsSource,mode:live?'live':'snapshot',checkedAt:new Date().toISOString(),
      capturedOn:live?null:snapshotDate,items:(live?items:snapshot).slice(0,60)};
    cached={value,expiresAt:Date.now()+(live?5*60_000:60_000)};
    return value;
  })();
  try{return await pending;}finally{pending=null;}
}

export async function schoolNewsHandler(request,response) {
  if(request.method!=='GET'){response.setHeader('Allow','GET');return response.status(405).json({error:'Method not allowed'});}
  response.setHeader('Cache-Control','no-store');
  return response.status(200).json(await readSchoolNews());
}

export function isLatestSchoolNews(question) {
  const q=question.trim();
  return /^(?:(?:please )?(?:show|give|tell) me |what(?:’s|'s| are| is) |any |is there any )?(?:the )?(?:(?:latest|recent|new|current|today(?:’s|'s)) )?(?:(?:school|campus|university|shu[ -]?te|stu) )?(?:news|announcements?|notices)(?: (?:today|this week|at (?:shu[ -]?te|stu)|i should (?:be (?:aware|wary) of|be (?:aware|wary) about|know about)))?[?.!]*$/iu.test(q)
    || /^(?:請問|請給我|有什麼)?\s*(?:樹德|學校|校園)?\s*(?:最新消息|校園新聞|最新公告|近期公告)[？?。！!]*$/u.test(q);
}

export async function answerLatestSchoolNews(question) {
  if(!isLatestSchoolNews(question))return null;
  const news=await readSchoolNews();
  const zh=/\p{Script=Han}/u.test(question);
  const announcements=/\b(?:announcements?|notices)\b|公告/u.test(question);
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const todayOnly=/\btoday(?:’s|'s)?\b/i.test(question);
  const thisWeek=/\bthis week\b/i.test(question);
  const weekStart = new Date(today+'T00:00:00Z');
  weekStart.setUTCDate(weekStart.getUTCDate()-(weekStart.getUTCDay()+6)%7);
  const minDate=todayOnly?today:thisWeek?weekStart.toISOString().slice(0,10):null;
  const items=news.items.filter(row=>(!announcements||row.category!=='焦點新聞')&&
    (!minDate||(row.publishedOn>=minDate&&row.publishedOn<=today))).slice(0,6);
  const intro=news.mode==='live'
    ? (zh?'樹德科技大學近期發布的消息：':'Here are the latest items I found on Shu-Te University’s news page.')
    : (zh?`目前無法連線至校方新聞頁。以下為 ${news.capturedOn} 查證的公告與新聞。`:`I couldn’t refresh the university’s news page. These are items from the verified ${news.capturedOn} snapshot.`);
  const escape=text=>text.replace(/[\\\\`*_{}[\]()<>#!|]/g,'\\\\$&');
  return {status:'answered',answer:[intro,...(!items.length?[zh?'此範圍內未找到可確認的消息。':'I found no matching dated items in the available listing.']:[]),...items.map(row=>`- **${row.publishedOn}** · [${escape(row.title)}](${row.url})`),
    `[${zh?'校方新聞列表':'University news listing'}](${news.source})`].join('\n\n'),
    citations:items.map(row=>({chunkId:'school-news:'+new URL(row.url).searchParams.get('id'),title:row.title,url:row.url,sourceName:'Shu-Te University',effectiveAt:row.publishedOn})),
    suggestedQuestions:[],grounding:{source:'public-page-context',webSearched:false,capturedOn:news.capturedOn??undefined},
    activity:[{kind:'school-news',label:news.mode==='live'?'Read the university news listing':'Used a dated university news snapshot',
      detail:`${items.length} dated items with direct links`,status:'complete'}]};
}
