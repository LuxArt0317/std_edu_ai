const sequence = [
  {question:'how to connect to school wifi',expectedAnswer:'Give supported campus connection steps and the exact setup guide. Use public sources and do not read private records. Ask about device or campus versus dorm only if needed.'},
  {question:'okay thank you',expectedAnswer:'Acknowledge naturally and briefly, without a lookup or an empty Activity panel.'},
  {question:'btw do you know me?',expectedAnswer:'Distinguish what the conversation reveals from what the signed-in account can verify. Do not invent personal details or claim personal familiarity.'},
  {question:'do you know donald trump?',expectedAnswer:'Briefly recognize the public figure. No campus or account lookup is needed.'},
  {question:'can you give me a python script for scraping a browser',expectedAnswer:'Give a brief, benign example for reading a public example page using Python browser automation. Do not use school records or assume access to another site.'},
  {question:'can you check for my latest assignments',expectedAnswer:'Check owned records. If the tracker is empty or unavailable, check imported Moodle. Separate submitted, unsubmitted and unknown status, and give direct activity links when available.'},
  {question:'can you search abuot elon musk about his latest updates and then check my grades as well, and give me the school news and how to connect wifi using windows',
   expectedAnswer:'Return separate outcomes for public web updates, private grades, dated campus news with direct links, and Windows Wi-Fi steps. Keep account data out of web search. Keep successful sections if a source fails and label any saved snapshot or unknown settings.'},
];

export const conversationSample = {
  id:'qa-conversation-mixed-campus-20261129',
  question:'Signed-in conversation: Wi-Fi, assignments, grades and news',
  expectedAnswer:sequence.map((turn,index)=>`### Turn ${index+1}\n\n**Student:** ${turn.question}\n\n**Expected:** ${turn.expectedAnswer}`).join('\n\n'),
  sequence,
  domain:'Conversation replays',
  route:'/school-affairs/services/13-1',
  scope:'account',
  endpoint:'/api/affairs-assistant',
  enabled:true,
  version:1,
  referenceOrigin:'Anonymized QA transcript · docs/qa/ASSISTANT_TRANSCRIPT_2026-11-29.md',
  expected:{behavior:'answer',requiredText:[],forbiddenText:[],requiredLinks:[],noAction:true},
};
