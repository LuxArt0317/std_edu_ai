import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { buildDtmCalendarFile, type CalendarExportEvent } from './calendarExport';
import type { DtmTranslate } from './locale';

export function DtmCalendarExport({ owner, date, rangeLabel, personal, course, loading, partial, t }: {
  owner: string;
  date: string;
  rangeLabel: string;
  personal: CalendarExportEvent[];
  course: CalendarExportEvent[];
  loading: boolean;
  partial: boolean;
  t: DtmTranslate;
}) {
  const [scope, setScope] = useState('all');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const request = useRef<symbol | null>(null);
  const events = scope === 'course' ? course : scope === 'personal' ? personal : [...course, ...personal];
  useEffect(() => () => { request.current = null; }, []);

  async function download() {
    if (request.current || !events.length) return;
    const token = Symbol();
    request.current = token;
    setBusy(true);
    setError(false);
    try {
      const body = await buildDtmCalendarFile(events, owner, window.location.origin);
      if (request.current !== token) return;
      const url = URL.createObjectURL(new Blob([body], {type: 'text/calendar;charset=utf-8'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'stu-moodle-' + date + '-' + scope + '.ics';
      document.body.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 30000);
      }
    } catch {
      if (request.current === token) setError(true);
    } finally {
      if (request.current === token) {
        request.current = null;
        setBusy(false);
      }
    }
  }

  return <div className="mt-4 space-y-2 border-t pt-3">
    <div className="flex flex-wrap items-end gap-3">
      <label className="grid gap-1">{t('匯出活動範圍', 'Events to export')}
        <select value={scope} disabled={busy} onChange={e => setScope(e.target.value)} className="rounded border px-3 py-2">
          <option value="all">{t('所有活動', 'All events')}</option>
          <option value="course">{t('課程活動', 'Course activities')}</option>
          <option value="personal">{t('個人活動', 'Personal events')}</option>
        </select>
      </label>
      <Button type="button" size="sm" variant="outline" disabled={loading || busy || !events.length} onClick={() => void download()}>
        {busy ? t('正在匯出…', 'Exporting…') : t('匯出行事曆（.ics）', 'Export calendar (.ics)')}
      </Button>
    </div>
    <p>{rangeLabel}{!loading && (' · ' + t('活動 ', 'Events ') + events.length)}</p>
    {partial && <p>{t('匯出檔案只包含已載入的活動。', 'The export contains only the events that were loaded.')}</p>}
    {error && <p role="alert">{t('無法匯出行事曆。請重試。', 'Could not export the calendar. Please try again.')}</p>}
  </div>;
}
