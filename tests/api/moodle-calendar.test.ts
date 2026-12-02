import assert from 'node:assert/strict';
import test from 'node:test';
import { readLibrary } from '../../server/local-dtm/store.js';

test('Moodle calendar projects explicit Taipei dates and preserves the unfiltered assignment view', async t => {
  const prior = process.env.MOODLE_LIBRARY_BACKEND;
  const priorEnvironment = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = 'production';
  process.env.MOODLE_LIBRARY_BACKEND = 'postgres';
  t.after(() => {
    if (priorEnvironment === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = priorEnvironment;
    if (prior === undefined) delete process.env.MOODLE_LIBRARY_BACKEND;
    else process.env.MOODLE_LIBRARY_BACKEND = prior;
  });
  const account = {user: {id: 'calendar-test-owner', email: 'calendar@example.test'}, key: 'fixture-key',
    token: 'fixture-owner', url: 'https://calendarfixture.supabase.co'} as Parameters<typeof readLibrary>[0];
  const course = {id: '1', title: 'Statistics', term: '115學年度第1學期', code: 'STAT', instructor: ''};
  const assessment = (kind: string, id: number, rows: string[][]) => ({
    courseId: '1', title: kind + id, availability: '', sourceKey: '/mod/' + kind + '/view.php?id=' + id,
    payload: {tables: [rows]},
  });
  const assignments = [
    assessment('assign', 1, [['截止日期', '2026年 12月 1日(Tue) 00:00']]),
    assessment('assign', 2, [['Due date', 'Monday, 30 November 2026, 10:30 PM']]),
    assessment('assign', 3, [['Due date', '2026年 12月 34日(Mon) 12:00']]),
    assessment('assign', 4, []),
    {courseId: '1', title: 'Visible unlinked assignment', availability: '至2026年12月1日,13:00',
      sourceKey: null, capturedAt: null, payload: null},
  ];
  const quizzes = [
    assessment('quiz', 5, [['Opens', 'Monday, 30 November 2026, 11:59 PM'], ['Closes', '2026年 12月 1日(Tue) 0:05']]),
    assessment('quiz', 6, [['Opens', '2026年 12月 2日(Wed) 08:00'], ['Closes', '2026年 12月 4日(Fri) 22:00']]),
    assessment('quiz', 7, [['Opens', 'After submitting the worksheet']]),
  ];
  t.mock.method(globalThis, 'fetch', async (_request: string, options: RequestInit) => {
    assert.equal(new Headers(options.headers).get('authorization'), 'Bearer fixture-owner');
    const view = JSON.parse(String(options.body)).p_view;
    return Response.json({courses: [course], activities: view === 'assignments' ? assignments : quizzes, grades: []});
  });
  const december = await readLibrary(account, {view: 'assignments', period: '2026-12'});
  assert.deepEqual(december.assignments?.map(row => row.dueTaipei), ['2026-12-01T00:00']);
  assert.equal(december.assignmentPage?.limit, 100);
  const all = await readLibrary(account, {view: 'assignments'});
  assert.equal(all.assignmentPage?.limit, 25);
  assert.deepEqual(all.assignments?.map(row => row.dueTaipei), ['2026-12-01T00:00', '2026-11-30T22:30', null, null, null]);
  const unlinked = all.assignments?.find(row => row.title === 'Visible unlinked assignment');
  assert.ok(unlinked);
  assert.equal(unlinked.status, 'unknown');
  assert.equal(unlinked.availability, '至2026年12月1日,13:00');
  assert.equal(unlinked.url, null);
  assert.equal(unlinked.sourceUrl, null);
  const quiz = await readLibrary(account, {view: 'quizzes', period: '2026-12'});
  assert.deepEqual(quiz.quizzes?.map(row => [row.opensTaipei, row.closesTaipei]), [
    ['2026-11-30T23:59', '2026-12-01T00:05'], ['2026-12-02T08:00', '2026-12-04T22:00'],
  ]);
  await assert.rejects(readLibrary(account, {view: 'quizzes', period: '2026-13'}), {status: 400});
  await assert.rejects(readLibrary(null as never, {view: 'quizzes', period: '2026-12'}), {status: 401});
});
