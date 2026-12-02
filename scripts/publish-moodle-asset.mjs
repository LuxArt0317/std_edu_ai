import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstat, readFile, stat } from 'node:fs/promises';
import { basename, isAbsolute } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { moodleAssetLimit, moodleAssetParts } from '../server/local-dtm/asset-parts.js';
import { moodlePageAssetUrls, sourceKey } from '../server/local-dtm/store.js';

const args = process.argv.slice(2);
const localOnly = args[0] === '--local';
const fromStaging = args[0] === '--staged';
const [courseId, page, source, file] = args.slice(Number(localOnly || fromStaging));
const sourceDatabase = process.env.LOCAL_DTM_DATABASE;
const ownerEmail = localOnly ? undefined : process.env.MOODLE_CAPTURE_OWNER_EMAIL?.trim().toLowerCase();
if (!/^\d{1,12}$/u.test(courseId ?? '') || !page || !source || (fromStaging ? file || !sourceDatabase || !ownerEmail : !file || !isAbsolute(file) || (!sourceDatabase && !ownerEmail))) {
  throw Error('Provide course ID, Moodle page URL, referenced file URL, an absolute downloaded file path, and a capture database or expected owner. Use --staged with a capture database and expected owner instead of a file path.');
}
const pageKey = sourceKey(page);
const sourceUrl = new URL(source);
const legacyDrivePreview = /^https:\/\/docs[.]google[.]com\/file\/d\/[A-Za-z0-9_-]{10,200}\/preview$/u.test(source);
const driveViewer = /^https:\/\/drive[.]google[.]com\/file\/d\/[A-Za-z0-9_-]{10,200}\/(?:preview|view(?:\?usp=(?:sharing|drive_link))?)$/u.test(source) &&
  sourceUrl.href === source;
const driveFile = legacyDrivePreview || driveViewer;
const slidesFile = /^https:\/\/docs[.]google[.]com\/presentation\/d\/[A-Za-z0-9_-]{10,200}\/edit$/u.test(source) && sourceUrl.href === source;
const docsFile = /^https:\/\/docs[.]google[.]com\/document\/d\/[A-Za-z0-9_-]{10,200}\/edit(?:\?usp=(?:sharing|drive_link)&ouid=\d{1,30}&rtpof=true&sd=true)?$/u.test(source) &&
  sourceUrl.href === source;
// OpenStax advertises a renamed PDF for this edition. Keep the Moodle URL as the lookup key.
const directPdf = source === 'https://global.sharp/corporate/info/rd/tj3/pdf/12.pdf' ||
  source === 'https://assets.openstax.org/oscms-prodcms/media/documents/Introductory_Business_Statistics_2e_-_WEB.pdf';
const externalFile = driveFile || slidesFile || docsFile || directPdf;
const moodleFile = sourceUrl.origin === 'https://dtm.stu.edu.tw' && sourceUrl.pathname.startsWith('/pluginfile.php/') &&
  !sourceUrl.username && !sourceUrl.password && !sourceUrl.hash && [...sourceUrl.searchParams.keys()].every(key => key === 'forcedownload');
if (!moodleFile && !externalFile) throw Error('Unsupported Moodle file link.');
if (externalFile && !ownerEmail && !localOnly) throw Error('External file imports require the expected cloud account email.');
let owner;
let staged;
if ((localOnly || fromStaging) && (!isAbsolute(sourceDatabase) || !(await lstat(sourceDatabase)).isFile())) {
  throw Error('Local staging requires an absolute regular Moodle database path.');
}
if (sourceDatabase && (!ownerEmail || fromStaging)) {
  const db = new DatabaseSync(sourceDatabase, { readOnly: true });
  try {
    const rows = db.prepare('SELECT owner,payload FROM pages WHERE course_id=? AND key=?').all(courseId, pageKey);
    if (rows.length !== 1 || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu.test(rows[0].owner) ||
        !moodlePageAssetUrls(JSON.parse(rows[0].payload)).includes(sourceUrl.href)) {
      throw Error('The file is absent from a unique owned course page.');
    }
    owner = rows[0].owner;
    if (fromStaging) {
      staged = db.prepare(`SELECT filename,sha256,bytes FROM staged_assets
        WHERE owner=? AND course_id=? AND source_url=? AND length(bytes) BETWEEN 1 AND ?`)
        .get(owner, courseId, sourceUrl.href, moodleAssetLimit);
      if (!staged) throw Error('No eligible staged file matches that owned activity.');
    }
  } finally { db.close(); }
}
const filename = externalFile && !directPdf ? staged?.filename ?? basename(file) : decodeURIComponent(basename(sourceUrl.pathname));
if (!filename || filename.length > 255 || /[\x00-\x1f\x7f/\\]/u.test(filename) ||
    (driveFile && !/\.(?:pdf|csv|odt|pptx|zip|ppt|sql|jpe?g)$/iu.test(filename)) ||
    (slidesFile && !/\.pptx$/iu.test(filename)) || (docsFile && !/\.docx$/iu.test(filename))) {
  throw Error('Invalid Moodle filename.');
}
let bytes;
if (staged) {
  bytes = Buffer.from(staged.bytes);
  if (createHash('sha256').update(bytes).digest('hex') !== staged.sha256) {
    throw Error('The staged bytes do not match their saved checksum.');
  }
} else {
  const info = await stat(file);
  if (!info.isFile() || info.size < 1 || info.size > moodleAssetLimit) throw Error('Moodle file is empty or exceeds the storage limit.');
  bytes = await readFile(file);
  if (bytes.length !== info.size) throw Error('The downloaded file changed.');
}
const htmlDocument = /^\s*(?:<!doctype html|<html\b)/iu.test(bytes.subarray(0, 512).toString('utf8'));
const submittedHtml = moodleFile && pageKey.startsWith('/mod/assign/view.php?') &&
  /^\/pluginfile[.]php\/\d+\/assignsubmission_file\/submission_files\/\d+\//u.test(sourceUrl.pathname) &&
  sourceUrl.search === '?forcedownload=1';
const discussionHtml = moodleFile && pageKey.startsWith('/mod/forum/discuss.php?') &&
  /^\/pluginfile[.]php\/\d+\/mod_forum\/attachment\/\d+\//u.test(sourceUrl.pathname) && !sourceUrl.search;
const attachedHtml = (submittedHtml || discussionHtml) && /[.]html?$/iu.test(filename);
if (htmlDocument && (!attachedHtml || /\/login\/index[.]php|\bid=["']page-login-index["']/iu.test(bytes.toString('utf8')))) {
  throw Error('The download is an unexpected HTML page.');
}
if ((directPdf || (driveFile && /[.]pdf$/iu.test(filename))) && bytes.subarray(0, 5).toString('ascii') !== '%PDF-') {
  throw Error('The downloaded file is not a PDF.');
}
if (driveFile && /[.]sql$/iu.test(filename)) {
  const bom = bytes.length >= 2 ? bytes.readUInt16BE(0) : 0;
  const encoding = bom === 0xfffe ? 'utf-16le' : bom === 0xfeff ? 'utf-16be' : 'utf-8';
  const text = new TextDecoder(encoding, { fatal: true }).decode(bytes);
  if (/[\x00-\x08\x0e-\x1f]/u.test(text) || !/\b(?:select|insert|update|create|alter|delete|drop|use|set|go)\b/iu.test(text)) {
    throw Error('The downloaded course script is not recognizable SQL text.');
  }
}
if (driveFile && /[.]jpe?g$/iu.test(filename) &&
    (!bytes.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex')) ||
     (!staged && execFileSync('file', ['-b', '--mime-type', file], {
       encoding: 'utf8', timeout: 5000, maxBuffer: 1024,
     }).trim() !== 'image/jpeg'))) {
  throw Error('The downloaded course guide is not a JPEG image.');
}
if (driveFile && /[.]csv$/iu.test(filename)) {
  const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  if (text.includes('\0') || !text.split(/\r?\n/u, 1)[0].includes(',')) {
    throw Error('The downloaded Drive file is not a UTF-8 comma-delimited dataset.');
  }
}
if (!staged && driveFile && /[.]zip$/iu.test(filename)) {
  if (!bytes.subarray(0, 4).equals(Buffer.from('504b0304', 'hex'))) {
    throw Error('The downloaded course archive is not a ZIP file.');
  }
  // Read the central directory only. Course files are stored and served as attachments.
  const entries = execFileSync('unzip', ['-Z1', file], {
    encoding: 'utf8', timeout: 5000, maxBuffer: 1024 * 1024,
  }).trimEnd().split('\n');
  if (!entries.length || entries.some(entry => !entry || /(?:^[/]|^[A-Za-z]:|[\x00-\x1f\x7f\\]|(?:^|[/])[.]{2}(?:[/]|$))/u.test(entry))) {
    throw Error('The ZIP archive contains an unsupported entry path.');
  }
}
if (!staged && driveFile && /[.]ppt$/iu.test(filename)) {
  // Confirm the compound file type without opening it in an office application.
  if (!bytes.subarray(0, 8).equals(Buffer.from('d0cf11e0a1b11ae1', 'hex')) ||
      execFileSync('file', ['-b', '--mime-type', file], {
        encoding: 'utf8', timeout: 5000, maxBuffer: 1024,
      }).trim() !== 'application/vnd.ms-powerpoint') {
    throw Error('The downloaded course presentation is not a legacy PowerPoint file.');
  }
}
if (!staged && docsFile) {
  const members = execFileSync('unzip', ['-Z1', file], {
    encoding: 'utf8', timeout: 5000, maxBuffer: 1024 * 1024,
  }).trimEnd().split('\n');
  if (!members.includes('[Content_Types].xml') || !members.includes('word/document.xml') ||
      members.some(member => /(?:vbaProject[.]bin|^word\/activeX\/)/iu.test(member))) {
    throw Error('The downloaded document is not a supported Word package.');
  }
}
if (!staged && externalFile && /[.]pptx$/iu.test(filename)) {
  if (!bytes.subarray(0, 4).equals(Buffer.from('504b0304', 'hex'))) throw Error('The downloaded presentation is not a PowerPoint package.');
  const members = new Set(execFileSync('unzip', ['-Z1', file], {
    encoding: 'utf8', timeout: 5000, maxBuffer: 1024 * 1024,
  }).trimEnd().split('\n'));
  if (!members.has('[Content_Types].xml') || !members.has('ppt/presentation.xml') ||
      [...members].some(member => /vbaproject[.]bin$/iu.test(member))) {
    throw Error('The downloaded presentation is not a supported PowerPoint package.');
  }
}
if (!staged && driveFile && /[.]odt$/iu.test(filename)) {
  const mimetype = execFileSync('unzip', ['-p', file, 'mimetype'], {
    encoding: 'utf8', timeout: 5000, maxBuffer: 1024,
  });
  if (mimetype.trim() !== 'application/vnd.oasis.opendocument.text') {
    throw Error('The Drive file is not an OpenDocument text package.');
  }
}
const digest = data => createHash('sha256').update(data).digest('hex');
const sha256 = digest(bytes);
if (localOnly) {
  const db = new DatabaseSync(sourceDatabase);
  try {
    db.exec('BEGIN IMMEDIATE');
    const page = db.prepare('SELECT payload FROM pages WHERE owner=? AND course_id=? AND key=?').get(owner, courseId, pageKey);
    if (!page || !moodlePageAssetUrls(JSON.parse(page.payload)).includes(sourceUrl.href)) {
      throw Error('The activity no longer references this file.');
    }
    db.prepare(`INSERT INTO staged_assets (owner,course_id,source_url,filename,sha256,bytes)
      VALUES (?,?,?,?,?,?) ON CONFLICT(owner,course_id,source_url) DO NOTHING`)
      .run(owner, courseId, sourceUrl.href, filename, sha256, bytes);
    const record = db.prepare('SELECT sha256,bytes FROM staged_assets WHERE owner=? AND course_id=? AND source_url=?')
      .get(owner, courseId, sourceUrl.href);
    if (record.sha256 !== sha256 || digest(record.bytes) !== sha256) {
      throw Error('The local source already has different bytes.');
    }
    db.exec('COMMIT');
  } finally {
    db.close();
  }
  console.log(JSON.stringify({ mode: 'local', bytes: bytes.length, verifiedReadback: true }));
  process.exit(0);
}
const ref = process.env.MOODLE_CAPTURE_PROJECT_REF;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const configuredUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
if (!ref || !/^[a-z0-9]+$/u.test(ref) || !key || !configuredUrl || new URL(configuredUrl).origin !== `https://${ref}.supabase.co`) {
  throw Error('Configure the intended Supabase project and server credential.');
}
if (fromStaging) {
  const deployment = JSON.parse(await readFile(new URL('../deployment.json', import.meta.url), 'utf8'));
  if (ref !== deployment.supabase.projectRef) throw Error('The staged asset destination must match the deployment project.');
}
const origin = new URL(configuredUrl).origin;
const request = (path, options = {}) => fetch(origin + path, {
  ...options, redirect: 'error', signal: AbortSignal.timeout(30000),
  headers: { apikey: key, Authorization: `Bearer ${key}`, ...options.headers },
});
const pageFilter = new URLSearchParams({ course_id: `eq.${courseId}`, source_key: `eq.${pageKey}`, select: 'owner,payload' });
if (owner) pageFilter.set('owner', `eq.${owner}`);
const cloudPage = await request('/rest/v1/moodle_library_pages?' + pageFilter);
if (!cloudPage.ok) throw Error(`Owned course page lookup failed (HTTP ${cloudPage.status}).`);
const matching = (await cloudPage.json()).filter(row =>
  (!owner || row.owner === owner) &&
  /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu.test(row.owner) &&
  moodlePageAssetUrls(row.payload).includes(sourceUrl.href),
);
if (!matching.length) throw Error('The associated page and file link are missing in the target project.');
if (ownerEmail) {
  const verified = [];
  for (const row of matching) {
    const response = await request('/auth/v1/admin/users/' + row.owner);
    if (!response.ok) throw Error(`The destination account could not be verified (HTTP ${response.status}).`);
    const account = await response.json();
    if (account.id === row.owner && account.email?.toLowerCase() === ownerEmail) verified.push(row.owner);
  }
  if (verified.length !== 1) throw Error('The file source could not be bound to the expected account.');
  [owner] = verified;
}
const record = { owner, course_id: courseId, source_url: sourceUrl.href, filename, sha256, byte_size: bytes.length };
const assetFilter = new URLSearchParams({ owner: `eq.${owner}`, course_id: `eq.${courseId}`, source_url: `eq.${sourceUrl.href}`, select: 'sha256,byte_size' });
const indexPath = '/rest/v1/moodle_library_assets';
const lookup = async () => {
  const response = await request(indexPath + '?' + assetFilter);
  if (!response.ok) throw Error(`Private asset lookup failed (HTTP ${response.status}).`);
  return (await response.json())[0];
};
const existing = await lookup();
if (existing && (existing.sha256 !== sha256 || existing.byte_size !== bytes.length)) throw Error('A different file is already registered for this source.');
const parts = moodleAssetParts(owner + '/' + sha256, bytes.length);
const verifiedFile = createHash('sha256');
for (const { path, offset, size } of parts) {
  const object = '/private-moodle-assets/' + path;
  const readPath = '/storage/v1/object/authenticated' + object;
  let check = await request(readPath);
  if ([400, 404].includes(check.status)) {
    await check.body?.cancel();
    const uploaded = await request('/storage/v1/object' + object, {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream', 'x-upsert': 'false' },
      body: bytes.subarray(offset, offset + size),
    });
    if (!uploaded.ok && ![400, 409].includes(uploaded.status)) throw Error(`Private asset upload failed (HTTP ${uploaded.status}).`);
    await uploaded.body?.cancel();
    check = await request(readPath);
  }
  if (!check.ok) throw Error(`Private Moodle bytes are unavailable (HTTP ${check.status}).`);
  const chunk = Buffer.from(await check.arrayBuffer());
  if (chunk.length !== size) throw Error('Private Moodle file size differs after storage.');
  if (!chunk.equals(bytes.subarray(offset, offset + size))) throw Error('Private Moodle file part differs after storage.');
  verifiedFile.update(chunk);
}
if (verifiedFile.digest('hex') !== sha256) throw Error('Private storage bytes differ from the downloaded file.');
if (!existing) {
  const registered = await request(indexPath, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record) });
  if (!registered.ok && registered.status !== 409) throw Error(`Private metadata insert failed (HTTP ${registered.status}).`);
}
const saved = await lookup();
if (saved?.sha256 !== sha256 || saved.byte_size !== bytes.length) throw Error('Private asset metadata verification failed.');
for (const { path } of parts) {
  const anonymous = await fetch(origin + '/storage/v1/object/public/private-moodle-assets/' + path, {
    redirect: 'error', signal: AbortSignal.timeout(10000),
  });
  if (![400, 403, 404].includes(anonymous.status)) throw Error('Private asset access verification failed.');
}
console.log(JSON.stringify({ filename, bytes: bytes.length, verifiedReadback: true, publicReadDenied: true }));
