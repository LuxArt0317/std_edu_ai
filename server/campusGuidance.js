import {createHash} from 'node:crypto';
import {embedDiscoveryTexts,discoveryEmbeddingModel} from './discoveryEmbeddings.js';
import guidanceVectors from './campusGuidance.embeddings.json' with {type:'json'};
import {faqGuidance} from './campusGuidanceFaq.js';

const entries = [
  {
    id: 'student-leave', question: 'Where is the leave (請假) section?',
    summary: 'Report an absence from one or more classes or school days.',
    terms: 'file leave miss missing absent absence sick illness classes report filing apply excused tomorrow 請假 缺席 病假 學生請假',
    facts: [
      'Open the Student Leave form and start a new request.',
      'Select the leave type, dates and class periods. Attach required evidence if applicable, review and submit.',
      'The menu path is School Affairs → Student Affairs (學務資訊) → Application/Input Programs → Student Leave (學生請假) → 請假填單.',
    ],
    links: [
      {label: 'Student Leave form', url: '/school-affairs/services/leave'},
      {label: 'Leave History', url: '/school-affairs/services/leave/history'},
      {label: 'Published Student Leave procedure', url: '/school-sites/life.sao.stu.edu.tw/%E8%AB%8B%E5%81%87%E6%B5%81%E7%A8%8B%E8%AA%AA%E6%98%8E/'},
    ],
    source: 'Campus FAQ Q11',
  },
  {
    id: 'student-leave-history', question: 'How many leaves have I already used?',
    summary: 'Find the signed-in page for submitted requests and approval status.',
    terms: 'leave history approved approval pending denied rejected status request count checked 請假紀錄 查詢 核准',
    facts: [
      'Sign in and open Leave History to review saved requests and their status.',
      'Requests, approved days and approved class periods are different counts. The guidance entry does not contain personal records.',
    ],
    links: [{label: 'Leave History', url: '/school-affairs/services/leave/history'}],
    source: 'Campus FAQ Q11 and Q12',
  },
  {
    id: 'leave-of-absence', question: 'What should I do if I need to take a semester off?',
    summary: 'Distinguish a formal break in studies or withdrawal from class absence.',
    terms: 'semester term pause studies stop studying academic break suspend enrolment enrollment withdrawal gap 休學 停學 退學',
    facts: ['Ask your department about formal leave of absence or withdrawal. The class absence form covers missed classes or days.'],
    links: [],
    source: 'Campus FAQ, Grades, leave & records',
  },
  ...faqGuidance,
];

const normalize = value => value.normalize('NFKC').toLowerCase();
const englishWords = value => value.match(/[a-z0-9]+/gu) ?? [];
const commonWords = new Set('a an and are at be can do for from get how i in is it me my of on or that the there to what when where which who will with you'.split(' '));

const indexText = ({question, summary, terms = ''}) => [question, summary, terms].join(' ');
const digest = value => createHash('sha256').update(value).digest('hex');

export function campusGuidanceIndex() {
  return entries.map(entry => ({id: entry.id, text: indexText(entry), digest: digest(indexText(entry))}));
}

const indexedVectors = new Map(campusGuidanceIndex().flatMap(({id,digest}) => {
  const entry = guidanceVectors.entries?.[id];
  return guidanceVectors.model === discoveryEmbeddingModel && entry?.digest === digest ? [[id,entry.vector]] : [];
}));

export async function searchCampusGuidance(query, {deadline = Date.now()+5000, embed = embedDiscoveryTexts} = {}) {
  if (typeof query !== 'string' || !query.trim() || query.length > 300) throw Error('Invalid guidance query');
  const normalized = normalize(query);
  const words = new Set(englishWords(normalized).filter(word=>!commonWords.has(word)));
  const lexical = entries.map(entry => {
    const text = indexText(entry);
    const english = new Set(englishWords(normalize(text)));
    const chinese = text.match(/\p{Script=Han}+/gu) ?? [];
    const score = [...words].filter(word => english.has(word)).length +
      chinese.filter(term => normalized.includes(term)).length;
    return {entry, score};
  }).filter(item => item.score > 0).sort((a,b)=>b.score-a.score).slice(0,8);
  let semantic = [];
  if (indexedVectors.size && deadline > Date.now()) {
    try {
      const [vector] = await embed([query], {deadline:Math.min(deadline,Date.now()+5000)});
      semantic = entries.flatMap(entry => {
        const stored = indexedVectors.get(entry.id);
        return stored?.length === vector?.length
          ? [{entry, score:vector.reduce((sum,value,index)=>sum+value*stored[index],0)}] : [];
      }).filter(item=>item.score>=0.28).sort((a,b)=>b.score-a.score).slice(0,8);
    } catch {
      // Exact matches remain available if the embedding request fails.
    }
  }
  const fused = new Map();
  for (const ranking of [lexical,semantic]) ranking.forEach(({entry},index)=>{
    fused.set(entry,(fused.get(entry)??0)+1/(4+index));
  });
  return [...fused].sort((a,b)=>b[1]-a[1]).slice(0,3)
    .map(([{id,question,summary}])=>({id,question,summary}));
}

const publishedTuitionFacts = {
  q01: [
    'The academic-year 115 daytime undergraduate table shows NT$53,390 per semester for Information/Design, Child Care and Family Services, and Information Management.',
    'The Management/Applied Social Sciences category is NT$46,433 per semester, subject to department exceptions in the table.',
    'These are published tuition and miscellaneous fee rates by program, separate from an individual bill or scholarship adjustment.',
  ],
  q03: [
    'Saved charges and dated payment entries are distinct. An empty saved list does not establish that no payment was made.',
    'Check the applicable term and compare with the receipt. The saved ledger does not establish real-time bank settlement.',
  ],
};

export function readCampusGuidance(id) {
  if (typeof id !== 'string' || id.length > 80) throw Error('Invalid guidance entry ID');
  const entry = entries.find(candidate => candidate.id === id);
  if (!entry) return null;
  const {question, summary, facts = publishedTuitionFacts[id] ?? [], links, source} = entry;
  return {id, question, summary, facts, links, source};
}
