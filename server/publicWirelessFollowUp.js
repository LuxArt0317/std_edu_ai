import source from './data/wirelessGuide.json' with {type:'json'};

// Reuse the server's captured guide, not factual claims in client-supplied history.
const wifiTopic = /\b(?:wi[ -]?fi|wireless)\b/i;
const deviceReply = /^(?:(?:i['’]?m|i am|i)\s+(?:using|on)\s+)?windows(?:\s+(?:10|11))?(?:\s+(?:on\s+campus|in\s+(?:the\s+)?dorm))?[.!?]?$/i;
const setupReply = /^(?:(?:nah|no)[,.]?\s+)?(?:just|jsut)?\s*(?:give|show|send)\s+me\s+(?:the\s+)?(?:(?:whole|full|actual)\s+)?(?:tutorial|toturial|instructions?|steps?)(?:\s+instead(?:\s+like the whole instruction of how to connect)?)?[.!?]?$/i;
const locationReply = /^(?:on campus|campus|(?:in (?:the )?)?dorm(?:itory)?)[.!?]?$/i;
const windowsGuide = 'https://help.ecc.stu.edu.tw/computer-net-windows/';

export function publicWirelessFollowUp(question, history = []) {
  const current = question.trim();
  if (!(deviceReply.test(current) || setupReply.test(current) || locationReply.test(current))) return null;
  const prior = history.filter(turn => turn.role === 'user').slice(-6).map(turn => turn.content.trim());
  // A different topic breaks the chain; an unrelated mention of Windows never triggers a lookup.
  let anchor = prior.length - 1;
  while (anchor >= 0 && (setupReply.test(prior[anchor]) || deviceReply.test(prior[anchor]) || locationReply.test(prior[anchor]))) anchor--;
  if (anchor < 0 || !wifiTopic.test(prior[anchor]) || !/\b(?:school|campus|dorm|stu|connect|setup)\b/i.test(prior[anchor])) return null;
  const turns = [...prior.slice(anchor), current];
  const windows = turns.some(turn => /\bwindows\b/i.test(turn));
  if (locationReply.test(current) && !windows) return null;
  const location = [...turns].reverse().find(turn => /\b(?:campus|dorm(?:itory)?)\b/i.test(turn));
  const dorm = location && /\bdorm(?:itory)?\b/i.test(location) && !/\bcampus\b/i.test(location);
  const campus = location && /\bcampus\b/i.test(location) && !/\bdorm(?:itory)?\b/i.test(location);
  const [network, guide] = source.documents;
  const steps = [
    windows ? 'On Windows, open **Settings → Network & internet → Wi‑Fi**, then open the list of available networks.' : 'Open your device’s Wi‑Fi settings and view the list of available networks.',
    ...(!dorm ? ['**On campus:** Select **STU-Dot1x** or **STU-Dot1x-5G**.'] : []),
    ...(!campus ? ['**In the dorm:** [Register for dorm wireless service](https://dorm.stu.edu.tw/) first, then select **STU-Dorm-Mobile** or **STU-Dorm-Mobile-5G**.'] : []),
    'Use the university’s 802.1X setup instructions. Some devices need a certificate.',
  ];
  const notes = windows
    ? `The saved pages verify the network names and the dorm registration step. They don’t spell out the Windows certificate and sign-in fields. Check the [official Windows setup page](${windowsGuide}) for those fields.`
    : `The remaining settings depend on your device. Which are you using: Windows, Mac, Android, or iPhone?`;
  return {
    status:'answered',
    answer:[windows?'Here are the Windows Wi‑Fi steps for Shu‑Te.':'Here are the Shu‑Te Wi‑Fi steps you can start with.',
      steps.map((step,index)=>`${index+1}. ${step}`).join('\n'),notes].join('\n\n'),
    citations:[
      {chunkId:'wireless:networks',title:'Shu-Te wireless network information',sourceName:'University Computing Center',url:network.url},
      {chunkId:'wireless:guide',title:'Shu-Te wireless setup guide',sourceName:'University Computing Center',url:guide.url},
    ],
    suggestedQuestions:[],
    grounding:{source:'public-page-context',webSearched:false,capturedOn:network.capturedOn},
    activity:[{kind:'wireless-context',label:'Reused the campus Wi‑Fi guide',detail:'Carried forward the Wi‑Fi topic and applied the device or location you supplied.',status:'complete'}],
  };
}

export function publicWirelessSetup(question) {
  const text=question.trim().replace(/[?.!]+$/u,'');
  if(!/^how (?:to|do i|can i) connect (?:to )?(?:the )?(?:(?:school|campus|stu|dorm) )?wi[ -]?fi(?: (?:on|using|with) windows(?: 1[01])?)?$/iu.test(text))return null;
  const reply=publicWirelessFollowUp(/\bwindows\b/iu.test(text)?'Windows':'Give me the instructions',[
    {role:'user',content:text},
  ]);
  return reply&&{...reply,activity:[{
    kind:'wireless-context',label:'Checked the campus Wi-Fi guide',
    detail:'Read the captured university setup instructions.',status:'complete',
  }]};
}
