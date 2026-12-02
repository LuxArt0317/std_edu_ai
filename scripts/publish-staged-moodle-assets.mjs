// Plan or publish the private files staged in a single owner's Moodle capture.
import { spawnSync } from 'node:child_process';
import { lstatSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { moodleAssetLimit } from '../server/local-dtm/asset-parts.js';
import { moodlePageAssetUrls } from '../server/local-dtm/store.js';

const args = process.argv.slice(2);
const apply = args[0] === '--apply';
const capture = process.env.LOCAL_DTM_DATABASE;
if (args.length !== Number(apply) || !capture || !isAbsolute(capture) || !lstatSync(capture).isFile()) {
  throw Error('Set LOCAL_DTM_DATABASE to a private capture path. Use --apply only for an authorized transfer.');
}
if (apply && !process.env.MOODLE_CAPTURE_OWNER_EMAIL?.trim()) {
  throw Error('Set MOODLE_CAPTURE_OWNER_EMAIL to the intended account before transferring files.');
}

const db = new DatabaseSync(capture, { readOnly: true });
let planned;
try {
  db.exec('BEGIN');
  const owners = db.prepare('SELECT DISTINCT owner FROM courses LIMIT 2').all();
  if (owners.length !== 1) throw Error('The capture must belong to one Moodle account.');
  const { owner } = owners[0];
  const references = new Map();
  const pages = db.prepare('SELECT course_id,key,payload FROM pages WHERE owner=? ORDER BY key');
  for (const page of pages.iterate(owner)) {
    for (const url of moodlePageAssetUrls(JSON.parse(page.payload))) {
      const key = JSON.stringify([page.course_id, url]);
      if (!references.has(key)) references.set(key, page.key);
    }
  }
  planned = db.prepare(`SELECT owner,course_id,source_url,length(bytes) AS size
    FROM staged_assets ORDER BY course_id,source_url`).all().map(row => {
    const page = references.get(JSON.stringify([row.course_id, row.source_url]));
    if (row.owner !== owner || !page || row.size < 1 || row.size > moodleAssetLimit) {
      throw Error('A staged file has invalid size, ownership or page linkage.');
    }
    return { course: row.course_id, page, source: row.source_url, size: row.size };
  });
} finally {
  db.close();
}

let verified = 0;
if (apply) {
  const publisher = fileURLToPath(new URL('./publish-moodle-asset.mjs', import.meta.url));
  for (const { course, page, source } of planned) {
    const result = spawnSync(process.execPath, [publisher, '--staged', course, page, source], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    });
    if (result.status !== 0) {
      const httpStatus = result.stderr?.match(/^Error: [^\r\n]+ \(HTTP ([45]\d{2})\)[.]?$/mu)?.[1];
      const reason = httpStatus ? ` (HTTP ${httpStatus})` : '';
      throw Error(`File transfer stopped after ${verified} of ${planned.length} verified files${reason}. Rerunning reuses verified bytes.`);
    }
    verified++;
  }
}
console.log(JSON.stringify({
  mode: apply ? 'apply' : 'dry-run',
  files: planned.length,
  bytes: planned.reduce((sum, file) => sum + file.size, 0),
  verified,
}));
