import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { useAffairsRecords } from '../affairs/useAffairsRecords';
import { requestImportedMoodle } from './ImportedMoodle';
import { DtmCalendarExport } from './DtmCalendarExport';
import { DtmPersonalEventEditor, personalEventOnDay, useDtmPersonalEvents, type PersonalEvent } from './DtmPersonalEvents';
import { taipeiDateTimeInput, type DtmTranslate } from './locale';

type Kind = 'assignment' | 'opens' | 'closes';
type Event = { key: string; time: string; title: string; course: string; kind: Kind; url: string };
type Read = { rows: Event[]; incomplete: boolean; failed: boolean };
const universityCalendar = 'https://dtm.stu.edu.tw/calendar/view.php?view=month';

async function loadMonth(userId: string, view: 'assignments' | 'quizzes', month: string, signal: AbortSignal): Promise<Read> {
  const rows: Event[] = [];
  let offset: number | null = 0;
  try {
    for (let page = 0; offset !== null && page < 20; page++) {
      const query = new URLSearchParams({scope: 'dtm-library', view, period: month, offset: String(offset)});
      const data = await requestImportedMoodle(userId, '/api/affairs-data?' + query, signal);
      const next = view === 'assignments' ? data.assignmentPage : data.quizPage;
      if (!next || next.offset !== offset || (next.nextOffset !== null && next.nextOffset <= offset)) throw Error('Calendar unavailable');
      if (view === 'assignments') {
        for (const row of data.assignments ?? []) {
          if (row.dueTaipei?.startsWith(month + '-') && row.url) rows.push({
            key: row.url + ':due', title: row.title, course: row.courseTitle, url: row.url, time: row.dueTaipei, kind: 'assignment',
          });
        }
      } else {
        for (const row of data.quizzes ?? []) {
          for (const [kind, date] of [['opens', row.opensTaipei], ['closes', row.closesTaipei]] as const) {
            if (date?.startsWith(month + '-') && row.url) rows.push({
              key: row.url + ':' + kind, title: row.title, course: row.courseTitle, url: row.url, time: date, kind,
            });
          }
        }
      }
      offset = next.nextOffset;
    }
    return {rows, incomplete: offset !== null, failed: false};
  } catch {
    return {rows, incomplete: false, failed: true};
  }
}

export function DtmCalendar({ userId, t }: { userId: string; t: DtmTranslate }) {
  const [today] = useState(() => taipeiDateTimeInput(new Date().toISOString()).slice(0, 10));
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selected, setSelected] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);
  const [personalRevision, setPersonalRevision] = useState(0);
  const [editor, setEditor] = useState<{date: string; event?: PersonalEvent}>();
  const personal = useDtmPersonalEvents(userId, month, personalRevision);
  const [saved, setSaved] = useState<{ key: string; assignments: Read; quizzes: Read }>();
  const tracker = useAffairsRecords(userId);
  const key = JSON.stringify([userId, month, revision]);
  useEffect(() => {
    const lifetime = new AbortController();
    const signal = AbortSignal.any([lifetime.signal, AbortSignal.timeout(30000)]);
    void Promise.all([loadMonth(userId, 'assignments', month, signal), loadMonth(userId, 'quizzes', month, signal)]).then(([assignments, quizzes]) => {
      if (!lifetime.signal.aborted) setSaved({key, assignments, quizzes});
    });
    return () => lifetime.abort();
  }, [key, month, userId]);

  const current = saved?.key === key ? saved : undefined;
  const trackerEvents: Event[] = (tracker.snapshot?.assignments ?? []).flatMap(row => {
    if (row.sourceMode === 'sample' || !row.dtmCourseId || !row.dueAt || !Number.isFinite(Date.parse(row.dueAt))) return [];
    const time = taipeiDateTimeInput(row.dueAt);
    const url = '/dtm/course/' + encodeURIComponent(row.dtmCourseId) + '/assignment/' + encodeURIComponent(row.id);
    return time.startsWith(month + '-') ? [{key: url, title: row.title, time, url, course: row.course, kind: 'assignment' as const}] : [];
  });
  const byDay = new Map<string, Event[]>();
  const unique = new Map<string, Event>();
  for (const row of [...(current?.assignments.rows ?? []), ...(current?.quizzes.rows ?? []), ...trackerEvents]) unique.set(row.key, row);
  const events = [...unique.values()].sort((a, b) => a.time.localeCompare(b.time) || a.title.localeCompare(b.title));
  for (const row of events) {
    const day = row.time.slice(0, 10);
    byDay.set(day, [...(byDay.get(day) ?? []), row]);
  }
  const first = new Date(month + '-01T00:00:00Z');
  const year = first.getUTCFullYear(), index = first.getUTCMonth();
  const days = new Date(Date.UTC(year, index + 1, 0)).getUTCDate();
  const localized = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(t('zh-TW', 'en-GB'), {...options, timeZone: 'UTC'}).format(date);
  const monthLabel = localized(first, {month: 'long', year: 'numeric'});
  const dayLabel = (day: string) => localized(new Date(day + 'T00:00:00Z'), {dateStyle: 'full'});
  const labels = {assignment: t('作業截止', 'Assignment due'), opens: t('測驗開放', 'Quiz opens'), closes: t('測驗關閉', 'Quiz closes')};
  function move(delta: number) {
    const next = new Date(Date.UTC(year, index + delta, 1)).toISOString().slice(0, 7);
    setMonth(next);
    setSelected(null);
    setEditor(undefined);
  }
  const displayed = selected ? byDay.get(selected) ?? [] : events;
  const personalRows = personal?.rows ?? [];
  const personalDisplayed = selected ? personalRows.filter(event => personalEventOnDay(event, selected)) : personalRows;
  const failed = current?.assignments.failed || current?.quizzes.failed || Boolean(tracker.error) || personal?.failed;
  const exportLoading = !current || tracker.loading || !personal;
  const exportPartial = Boolean(failed || current?.assignments.incomplete || current?.quizzes.incomplete || personal?.incomplete);
  return <>
    <h1>{t('行事曆', 'Calendar')}</h1>
    <section className="dtm-card" aria-label={t('Moodle 月曆', 'Moodle month calendar')}>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" disabled={month === '2000-01'} onClick={() => move(-1)}>{t('上個月', 'Previous month')}</Button>
        <h2 className="grow" aria-live="polite">{monthLabel}</h2>
        <Button type="button" size="sm" variant="outline" onClick={() => {setMonth(today.slice(0, 7));setSelected(today);setEditor(undefined);}}>{t('今天', 'Today')}</Button>
        <Button type="button" size="sm" variant="outline" disabled={month === '2100-12'} onClick={() => move(1)}>{t('下個月', 'Next month')}</Button>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1" aria-label={monthLabel}>
        {Array.from({length: 7}, (_, day) => <span key={day} className="py-1 text-center text-xs font-medium">
          {localized(new Date(Date.UTC(2026, 10, 1 + day)), {weekday: 'short'})}
        </span>)}
        {Array.from({length: first.getUTCDay()}, (_, day) => <span key={'space-' + day} aria-hidden="true"/>)}
        {Array.from({length: days}, (_, day) => {
          const date = month + '-' + String(day + 1).padStart(2, '0');
          const count = (byDay.get(date)?.length ?? 0) + personalRows.filter(event => personalEventOnDay(event, date)).length;
          return <button key={date} type="button" onClick={() => setSelected(date === selected ? null : date)}
            aria-label={dayLabel(date) + (count ? ' · ' + t('活動 ', 'Events ') + count : '')} aria-current={date === today ? 'date' : undefined}
            aria-pressed={date === selected} className="flex min-h-11 min-w-0 flex-col items-center justify-center rounded border px-1 text-sm
              hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 aria-pressed:border-slate-700 aria-pressed:bg-slate-100">
            <span className={date === today ? 'font-bold underline' : undefined}>{day + 1}</span>
            {count > 0 && <small aria-hidden="true" className="font-semibold">{count}</small>}
          </button>;
        })}
      </div>
      <p className="mt-3">{t('所有時間均為臺北時間。只列出已有日期的活動。', 'All times are in Taipei. Activities appear when a date is saved.')}</p>
      {(!current || tracker.loading || !personal) && <p role="status">{t('載入行事曆…', 'Loading calendar…')}</p>}
      {failed && <p role="alert">{t('部分行事曆來源無法載入。', 'Some calendar sources could not be loaded.')} <Button
        type="button" size="sm" variant="outline" onClick={() => {setRevision(value => value + 1);setPersonalRevision(value => value + 1);tracker.refresh();}}>{t('重試', 'Retry')}</Button></p>}
      {(current?.assignments.incomplete || current?.quizzes.incomplete || personal?.incomplete) &&
        <p role="status">{t('此月份活動過多，僅顯示部分結果。', 'Only some events are shown for this month.')}</p>}
    </section>
    {!editor && <div className="my-3">
      <Button type="button" size="sm" onClick={() => setEditor({date: selected ?? (today.startsWith(month) ? today : month + '-01')})}>
        {t('新增個人活動', 'New personal event')}
      </Button>
    </div>}
    {editor && <DtmPersonalEventEditor key={editor.event?.id ?? 'new'} userId={userId} date={editor.date} event={editor.event} t={t}
      onClose={() => {setEditor(undefined);setPersonalRevision(value => value + 1);}}
      onSaved={() => {setEditor(undefined);setPersonalRevision(value => value + 1);}} />}
    <section className="dtm-card" aria-label={t('活動清單', 'Calendar events')}>
      <h2>{selected ? dayLabel(selected) : monthLabel}</h2>
      {selected && <Button variant="outline" size="sm" onClick={() => setSelected(null)}>{t('顯示整月', 'Show entire month')}</Button>}
      {displayed.length > 0 && <ul className="divide-y">
        {displayed.map(row => <li key={row.key} className="py-3">
          <Link to={row.url} className="break-words font-semibold">{row.title}</Link>
          <div>{row.course} · {labels[row.kind]}</div>
          <time dateTime={row.time + '+08:00'}>{dayLabel(row.time.slice(0, 10))} · {row.time.slice(11)}</time>
        </li>)}
      </ul>}
      {personalDisplayed.length > 0 && <>
        <h3>{t('個人活動', 'Personal events')}</h3>
        <ul className="divide-y">
          {personalDisplayed.map(event => <li key={event.id} className="py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="break-words">{event.title}</strong>
              <Button type="button" size="sm" variant="outline" disabled={Boolean(editor)}
                aria-label={t('編輯 ', 'Edit ') + event.title}
                onClick={() => setEditor({date: event.starts_taipei.slice(0, 10), event})}>{t('編輯', 'Edit')}</Button>
            </div>
            <div>{[event.starts_taipei, event.ends_taipei].filter((time): time is string => Boolean(time))
              .map(time => dayLabel(time.slice(0, 10)) + ' · ' + time.slice(11, 16)).join(' – ')}</div>
            {event.description && <p className="whitespace-pre-wrap break-words">{event.description}</p>}
          </li>)}
        </ul>
      </>}
      {current && personal && !tracker.loading && displayed.length === 0 && personalDisplayed.length === 0 &&
        <p>{t('此範圍沒有顯示活動。', 'No events to show for this date range.')}</p>}
      <DtmCalendarExport key={selected ?? month} owner={userId} date={selected ?? month}
        rangeLabel={selected ? dayLabel(selected) : monthLabel} loading={exportLoading} partial={exportPartial} t={t}
        course={displayed.map(event => ({
          key: 'course:' + event.key, title: event.title, starts: event.time, href: event.url,
          description: event.course + ' · ' + labels[event.kind],
        }))}
        personal={personalDisplayed.map(event => ({
          key: 'personal:' + event.id, title: event.title, starts: event.starts_taipei, ends: event.ends_taipei,
          description: event.description,
        }))} />
      <p><a href={universityCalendar} target="_blank" rel="noopener noreferrer">{t('開啟校方 Moodle 行事曆', 'Open university Moodle calendar')}</a></p>
    </section>
  </>;
}
