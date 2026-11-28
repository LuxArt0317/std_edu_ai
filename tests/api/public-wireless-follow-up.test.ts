import assert from 'node:assert/strict';
import test from 'node:test';
import { publicWirelessFollowUp } from '../../server/publicWirelessFollowUp.js';

const user = (content: string) => ({role:'user',content});
const conversation = [
  user('what are my grades'),
  user('how to connect to school wifi'),
  user('nah just give me the toturial'),
  user('nah jsut give me the instructions instead like the whole instruction of how to connect'),
  {role:'assistant',content:'Are you using iPhone, Android, Windows, or Mac, and are you connecting on campus or in the dorm?'},
];

test('Windows Wi-Fi follow-up reuses known guide and covers both locations', () => {
  const result = publicWirelessFollowUp('im using windows',conversation);
  assert.ok(result);
  assert.match(result.answer,/Settings → Network & internet → Wi‑Fi/);
  assert.match(result.answer,/STU-Dot1x/);
  assert.match(result.answer,/STU-Dorm-Mobile/);
  assert.match(result.answer,/computer-net-windows/);
  assert.equal(result.grounding.webSearched,false);
  assert.equal(result.activity.length,1);
});

test('a location reply retains Windows and a topic change drops Wi-Fi context', () => {
  const history = [...conversation,user('im using windows')];
  const result = publicWirelessFollowUp('on campus',history);
  assert.match(result?.answer ?? '',/Windows/);
  assert.doesNotMatch(result?.answer ?? '',/STU-Dorm-Mobile/);
  assert.equal(publicWirelessFollowUp('im using windows',[...history,user('How do I install Python?')]),null);
  assert.equal(publicWirelessFollowUp('what is my wifi password',history),null);
});
