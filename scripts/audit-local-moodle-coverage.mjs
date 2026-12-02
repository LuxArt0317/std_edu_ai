/** Read only. Report observed coverage in an existing, private Moodle database. */
import { lstatSync, readFileSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { moodlePageAssetUrls, sourceKey } from '../server/local-dtm/store.js';

const args = process.argv.slice(2);
const listMissing = args.includes('--list-missing');
const requireFiles = args.includes('--require-files');
const path = process.env.LOCAL_DTM_DATABASE;
if (!path || !isAbsolute(path) || !lstatSync(path).isFile() || args.length !== Number(listMissing) + Number(requireFiles)) {
  throw Error('Set LOCAL_DTM_DATABASE to an absolute regular SQLite path. Optional arguments: --list-missing, --require-files.');
}

const inventoryPath = process.env.LOCAL_DTM_INVENTORY;
let inventory;
if (inventoryPath) {
  if (!isAbsolute(inventoryPath)) throw Error('LOCAL_DTM_INVENTORY must be an absolute path.');
  const info = lstatSync(inventoryPath);
  if (!info.isFile() || info.size > 100_000) throw Error('Invalid Moodle inventory file.');
  const data = JSON.parse(readFileSync(inventoryPath, 'utf8'));
  if (!Array.isArray(data?.courseIds) || !data.courseIds.length ||
      data.courseIds.some(id => typeof id !== 'string' || !/^\d{1,12}$/u.test(id)) ||
      new Set(data.courseIds).size !== data.courseIds.length) {
    throw Error('Moodle inventory must contain distinct numeric course IDs.');
  }
  inventory = data.courseIds;
}

const db = new DatabaseSync(path, { readOnly: true });
try {
  const accountRows = db.prepare('SELECT DISTINCT owner FROM courses LIMIT 2').all();
  if (accountRows.length !== 1) throw Error('Use a Moodle database with exactly one course owner.');
  const { owner } = accountRows[0];
  const courses = db.prepare(`
    SELECT c.id,
      EXISTS(SELECT 1 FROM pages p WHERE p.owner=c.owner AND p.course_id=c.id
        AND p.key='/course/view.php?id='||c.id) AS has_outline,
      EXISTS(SELECT 1 FROM pages p WHERE p.owner=c.owner AND p.course_id=c.id
        AND p.key LIKE '/grade/report/user/index.php?%') AS has_grade_report
    FROM courses c WHERE c.owner=? ORDER BY c.id
  `).all(owner);
  const byCourse = new Map(courses.map(course => [course.id, course]));
  const unstaged = inventory?.filter(id => !byCourse.has(id));
  const missingInventoryOutlines = inventory?.filter(id => !byCourse.get(id)?.has_outline);
  const missingInventoryGradeReports = inventory?.filter(id => !byCourse.get(id)?.has_grade_report);
  const activities = db.prepare(`
    SELECT a.course_id, a.kind, a.source_key, p.key AS saved_key,
      p.payload AS saved_payload
    FROM activities a LEFT JOIN pages p
      ON p.owner=a.owner AND p.course_id=a.course_id AND p.key=a.source_key
    WHERE a.owner=? ORDER BY a.course_id,a.position
  `).all(owner);
  const byKind = Object.create(null);
  const missing = [];
  const urlDestinations = { savedWithDestination: 0, savedWithoutDestination: 0, noSavedPage: 0 };
  const missingDestinations = [];
  const hasAssetTable = db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='staged_assets'").get();
  const assetRows = hasAssetTable ? db.prepare(
    'SELECT course_id,source_url,sha256,length(bytes) AS size FROM staged_assets WHERE owner=? AND length(bytes)>0',
  ).all(owner) : [];
  const assetKeys = new Set(assetRows.map(row => JSON.stringify([row.course_id, row.source_url])));
  const uniqueDestinations = new Set();
  let activitiesWithStoredFile = 0;
  const fileDestinations = new Set();
  const missingFileDestinations = new Set();
  const missingFileActivities = [];
  const moodleOrigin = 'https://dtm.stu.edu.tw';
  function fileSource(destination) {
    const url = new URL(destination);
    if (url.origin === moodleOrigin && url.pathname.startsWith('/pluginfile.php/')) return 'moodle';
    if (url.origin === 'https://drive.google.com' && url.pathname.startsWith('/file/d/')) return 'drive';
    if (url.origin === 'https://docs.google.com') {
      const match = url.pathname.match(/^\/(file|presentation|document)\/d\//u);
      if (match) return url.pathname.startsWith('/presentation/d/e/') ? 'publishedPresentation' : match[1];
    }
    if (url.protocol === 'https:' && !url.username && !url.password &&
        !/sesskey|token|password|authkey/iu.test(url.search) &&
        /[.](?:pdf|odt|docx?|pptx?|xlsx?|csv|zip|7z|ipynb)$/iu.test(url.pathname)) return 'externalFile';
    return null;
  }
  const missingFilesBySource = {};
  const missingMoodleFilesByComponent = {};
  const missingFilePages = [];
  for (const page of db.prepare(
    'SELECT course_id,key,payload FROM pages WHERE owner=? AND course_id IS NOT NULL ORDER BY course_id,key',
  ).iterate(owner)) {
    let hasMissingFile = false;
    for (const destination of moodlePageAssetUrls(JSON.parse(page.payload))) {
      const source = fileSource(destination);
      if (!source) continue;
      const key = JSON.stringify([page.course_id, destination]);
      fileDestinations.add(key);
      if (!assetKeys.has(key)) {
        if (!missingFileDestinations.has(key)) {
          missingFilesBySource[source] = (missingFilesBySource[source] ?? 0) + 1;
          if (source === 'moodle') {
            const component = new URL(destination).pathname.match(/^\/pluginfile[.]php\/\d+\/([a-z][a-z0-9_]*)\//u)?.[1] ?? 'unknown';
            missingMoodleFilesByComponent[component] = (missingMoodleFilesByComponent[component] ?? 0) + 1;
          }
          missingFileDestinations.add(key);
        }
        hasMissingFile = true;
      }
    }
    if (listMissing && hasMissingFile) {
      missingFilePages.push({ courseId: page.course_id, sourceKey: page.key });
    }
  }
  for (const activity of activities) {
    const counts = byKind[activity.kind] ??= { listed: 0, savedPage: 0, noSavedPage: 0, noSourceLink: 0 };
    counts.listed++;
    if (activity.saved_payload || activity.kind === 'url') {
      const links = activity.saved_payload ? moodlePageAssetUrls(JSON.parse(activity.saved_payload)) : [];
      const sourceUrl = activity.source_key ? new URL(activity.source_key, moodleOrigin).href : null;
      const destinations = links.flatMap(link => {
        try {
          const url = new URL(link);
          return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password &&
            url.href !== sourceUrl && !/sesskey|token|password|authkey/iu.test(url.search) ? [url.href] : [];
        } catch { return []; }
      });
      if (activity.kind === 'url') {
        for (const destination of destinations) uniqueDestinations.add(destination);
      }
      const files = destinations.filter(fileSource);
      if (listMissing && activity.source_key && files.some(file =>
        missingFileDestinations.has(JSON.stringify([activity.course_id, file])))) {
        missingFileActivities.push({
          courseId: activity.course_id,
          kind: activity.kind,
          sourceKey: sourceKey(activity.source_key),
        });
      }
      if (activity.kind === 'url') {
        if (destinations.some(destination => assetKeys.has(JSON.stringify([activity.course_id, destination])))) {
          activitiesWithStoredFile++;
        }
        if (destinations.length) urlDestinations.savedWithDestination++;
        else {
          if (activity.saved_key) urlDestinations.savedWithoutDestination++;
          else urlDestinations.noSavedPage++;
          if (listMissing && activity.source_key) missingDestinations.push({
            courseId: activity.course_id,
            sourceKey: sourceKey(activity.source_key),
          });
        }
      }
    }
    if (activity.saved_key) counts.savedPage++;
    else if (activity.source_key) {
      counts.noSavedPage++;
      if (listMissing) missing.push({
        courseId: activity.course_id,
        kind: activity.kind,
        sourceKey: sourceKey(activity.source_key),
      });
    } else counts.noSourceLink++;
  }
  const withoutOutline = courses.filter(course => !course.has_outline);
  console.log(JSON.stringify({
    courses: courses.length,
    courseOutlines: courses.length - withoutOutline.length,
    coursesWithoutOutline: withoutOutline.length,
    gradeReports: courses.filter(course => course.has_grade_report).length,
    activities: activities.length,
    ...(inventory ? {
      inventory: {
        observedCourses: inventory.length,
        unstagedCourses: unstaged.length,
        coursesWithoutOutline: missingInventoryOutlines.length,
        coursesWithoutGradeReport: missingInventoryGradeReports.length,
        ...(listMissing ? { unstaged, missingInventoryOutlines, missingInventoryGradeReports } : {}),
      },
    } : {}),
    byKind,
    urlDestinations,
    localFiles: {
      storedFiles: assetRows.length,
      storedBytes: assetRows.reduce((sum, row) => sum + row.size, 0),
      distinctDestinationUrls: uniqueDestinations.size,
      urlActivitiesWithStoredFile: activitiesWithStoredFile,
      storedReferencedFileDestinations: fileDestinations.size - missingFileDestinations.size,
      referencedFileDestinations: fileDestinations.size,
      missingFileDestinations: missingFileDestinations.size,
      missingFilesBySource,
      missingMoodleFilesByComponent,
    },
    ...(listMissing ? { missing, missingDestinations, missingFileActivities, missingFilePages, missingOutlines: withoutOutline.map(course => course.id) } : {}),
  }, null, 2));
  if (requireFiles && missingFileDestinations.size) process.exitCode = 1;
} finally {
  db.close();
}
