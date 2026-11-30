import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import { sourceKey, validateImport } from '../server/local-dtm/store.js';

const [filename, mode] = process.argv.slice(2);
if (!filename || (mode !== undefined && mode !== '--apply') || process.argv.length > 4) {
  throw Error('Supply a private activity payload JSON file and optionally --apply.');
}
const project = process.env.MOODLE_CAPTURE_PROJECT_REF;
const ownerEmail = process.env.MOODLE_CAPTURE_OWNER_EMAIL?.trim().toLowerCase();
const serverKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const { supabase } = JSON.parse(await readFile(new URL('../deployment.json', import.meta.url), 'utf8'));
if (!project || project !== supabase.projectRef || !ownerEmail || !serverKey || !url ||
    new URL(url).origin !== `https://${project}.supabase.co`) {
  throw Error('Configure the expected owner and the deployment project with its server credential.');
}
const info = await stat(filename);
if (!info.isFile() || info.size > 12_000_000) throw Error('Provide a bounded JSON activity payload file.');
const { pages } = JSON.parse(await readFile(filename, 'utf8'));
const courseId = pages?.[0]?.courseId;
if (!/^\d{1,12}$/u.test(courseId ?? '') || !Array.isArray(pages) || !pages.length ||
    !pages.every(page => page.courseId === courseId && /^\/mod\/url\/view\.php\?id=\d{1,12}$/u.test(sourceKey(page.url)))) {
  throw Error('Use saved URL activity details from one course.');
}

const origin = new URL(url).origin;
async function request(path, body) {
  const response = await fetch(origin + path, {
    method: body ? 'POST' : 'GET',
    redirect: 'error',
    signal: AbortSignal.timeout(60000),
    headers: { apikey: serverKey, authorization: 'Bearer ' + serverKey, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw Error(`Moodle request failed at ${path.split('?')[0]} (HTTP ${response.status}).`);
  return response.json();
}
const read = (table, query) => request('/rest/v1/moodle_library_' + table + '?' + new URLSearchParams(query));
const matches = [];
for (const row of await read('courses', { id: 'eq.' + courseId, select: 'owner,id,title,term,code,instructor' })) {
  assert.match(row.owner, /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu);
  const account = await request('/auth/v1/admin/users/' + row.owner);
  if (account.id === row.owner && account.email?.toLowerCase() === ownerEmail) matches.push(row);
}
if (matches.length !== 1) throw Error('The requested course could not be bound to the expected account.');
const [{ owner, ...course }] = matches;
validateImport({ courses: [course], pages });

const filters = { owner: 'eq.' + owner, course_id: 'eq.' + courseId };
const activities = await read('activities', { ...filters, select: 'source_key,title' });
const rows = pages.map(payload => {
  const key = sourceKey(payload.url);
  if (!activities.some(row => row.source_key === key && row.title.replace(/\s+/gu, ' ').trim() === payload.title.replace(/\s+/gu, ' ').trim())) {
    throw Error('The saved page does not match an activity in the verified course.');
  }
  return { source_key: key, payload, outline: [] };
});
const pageFilter = { ...filters, select: 'source_key,payload' };
const existing = new Map((await read('pages', pageFilter)).map(row => [row.source_key, row.payload]));
const pending = rows.filter(row => {
  const previous = existing.get(row.source_key);
  if (previous && !isDeepStrictEqual(previous, row.payload)) throw Error('A saved activity differs from this import.');
  return !previous;
});
const apply = mode === '--apply';
if (apply && pending.length) {
  const receipt = await request('/rest/v1/rpc/import_moodle_library', { p_owner: owner, p_courses: [course], p_pages: pending });
  assert.equal(receipt.pages, pending.length, 'Database import count mismatch.');
}
if (apply) {
  const saved = new Map((await read('pages', pageFilter)).map(row => [row.source_key, row.payload]));
  for (const row of rows) {
    if (!isDeepStrictEqual(saved.get(row.source_key), row.payload)) throw Error('Saved activity payload differs after import.');
  }
}
console.log(JSON.stringify({ mode: apply ? 'apply' : 'dry-run', pages: rows.length, pending: pending.length, exactReadback: apply }));
