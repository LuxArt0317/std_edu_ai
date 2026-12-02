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

export function searchCampusGuidance(query) {
  if (typeof query !== 'string' || !query.trim() || query.length > 300) throw Error('Invalid guidance query');
  const normalized = normalize(query);
  const words = new Set(englishWords(normalized).filter(word=>!commonWords.has(word)));
  return entries.map(({id, question, summary, terms = ''}) => {
    const english = new Set(englishWords(normalize(question+' '+summary+' '+terms)));
    const chinese = (question+' '+summary+' '+terms).match(/\p{Script=Han}+/gu) ?? [];
    const score = [...words].filter(word => english.has(word)).length +
      chinese.filter(term => normalized.includes(term)).length;
    return {id, question, summary, score};
  }).filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({id, question, summary}) => ({id, question, summary}));
}

export function readCampusGuidance(id) {
  if (typeof id !== 'string' || id.length > 80) throw Error('Invalid guidance entry ID');
  const entry = entries.find(candidate => candidate.id === id);
  if (!entry) return null;
  const {question, summary, facts = [], links, source} = entry;
  return {id, question, summary, facts, links, source};
}
