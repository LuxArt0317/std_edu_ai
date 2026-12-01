import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { affairsClient } from '../affairs/authClient';
import { moodleCalendarDate } from '../../../../server/local-dtm/calendarDate.js';
import type { DtmTranslate } from './locale';

const table = 'dtm_personal_calendar_events';
const eventFields = 'id,title,description,starts_taipei,ends_taipei,updated_at';
export type PersonalEvent = {
  id: string;
  title: string;
  description: string;
  starts_taipei: string;
  ends_taipei: string | null;
  updated_at: string;
};

export function useDtmPersonalEvents(userId: string, month: string, revision: number) {
  const [saved, setSaved] = useState<{key: string; rows: PersonalEvent[]; incomplete: boolean; failed: boolean}>();
  const key = JSON.stringify([userId, month, revision]);
  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      const client = affairsClient;
      if (!client) throw Error('Calendar unavailable');
      const first = new Date(month + '-01T00:00:00Z');
      const next = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 1)).toISOString().slice(0, 10);
      const rows: PersonalEvent[] = [];
      const size = 100;
      for (let offset = 0; offset < 2000; offset += size) {
        const {data, error} = await client.from(table).select(eventFields).eq('user_id', userId)
          .lt('starts_taipei', next).or('starts_taipei.gte.' + month + '-01,ends_taipei.gt.' + month + '-01')
          .order('starts_taipei').order('id').range(offset, offset + size - 1).abortSignal(controller.signal);
        if (error) throw error;
        rows.push(...data);
        if (data.length < size) return {key, rows, incomplete: false, failed: false};
      }
      return {key, rows, incomplete: true, failed: false};
    }
    void read().then(result => {
      if (!controller.signal.aborted) setSaved(result);
    }).catch(() => {
      if (!controller.signal.aborted) setSaved({key, rows: [], incomplete: false, failed: true});
    });
    return () => controller.abort();
  }, [key, month, userId]);
  return saved?.key === key ? saved : undefined;
}

/** An exclusive end at midnight belongs to the preceding day. */
export function personalEventOnDay(event: PersonalEvent, day: string) {
  if (event.starts_taipei.slice(0, 10) === day) return true;
  return Boolean(event.ends_taipei && event.starts_taipei.slice(0, 10) < day && event.ends_taipei > day + 'T00:00:00');
}

export function DtmPersonalEventEditor({ userId, event, date, t, onClose, onSaved }: {
  userId: string;
  event?: PersonalEvent;
  date: string;
  t: DtmTranslate;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [id] = useState(() => event?.id ?? crypto.randomUUID());
  const [title, setTitle] = useState(event?.title ?? '');
  const [description, setDescription] = useState(event?.description ?? '');
  const [starts, setStarts] = useState(event?.starts_taipei.slice(0, 16) ?? date + 'T09:00');
  const [ends, setEnds] = useState(event?.ends_taipei?.slice(0, 16) ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const operation = useRef<AbortController | null>(null);
  const minimum = '2000-01-01T00:00';
  const maximum = '2100-12-31T23:59';
  useEffect(() => () => operation.current?.abort(), []);

  async function save(form: FormEvent) {
    form.preventDefault();
    if (operation.current || !affairsClient) return;
    const start = moodleCalendarDate(starts), end = ends ? moodleCalendarDate(ends) : null;
    if (!title.trim() || !start || (ends && (!end || end <= start))) {
      setError(t('請輸入標題與有效時間。結束時間必須晚於開始時間。', 'Enter a title and valid times. The end must be after the start.'));
      return;
    }
    const values = {title: title.trim(), description: description.trim(), starts_taipei: start, ends_taipei: end};
    const controller = new AbortController();
    operation.current = controller;
    setBusy(true);
    setError('');
    try {
      const query = affairsClient.from(table);
      const result = event
        ? await query.update(values).eq('id', id).eq('user_id', userId).eq('updated_at', event.updated_at)
          .select('id').abortSignal(controller.signal)
        : await query.insert({...values, id, user_id: userId}).select('id').abortSignal(controller.signal);
      if (controller.signal.aborted) return;
      if (!event && result.error?.code === '23505') {
        const prior = await affairsClient.from(table).select(eventFields).eq('id', id).eq('user_id', userId)
          .abortSignal(controller.signal).maybeSingle();
        if (controller.signal.aborted) return;
        if (!prior.error && prior.data?.title === values.title && prior.data.description === values.description &&
            prior.data.starts_taipei.slice(0, 16) === start && (prior.data.ends_taipei?.slice(0, 16) ?? null) === end) {
          onSaved();
          return;
        }
      }
      if (result.error) throw result.error;
      if (!result.data?.length) {
        setError(t('此活動已在其他分頁變更。請關閉表單並重新載入。', 'This event changed in another tab. Close the form and reload.'));
        return;
      }
      onSaved();
    } catch {
      if (!controller.signal.aborted) setError(t('無法儲存活動。請重試。', 'Could not save the event. Please try again.'));
    } finally {
      operation.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }
  async function remove() {
    if (operation.current || !event || !affairsClient) return;
    const controller = new AbortController();
    operation.current = controller;
    setBusy(true);
    setError('');
    try {
      const result = await affairsClient.from(table).delete().eq('id', id).eq('user_id', userId).eq('updated_at', event.updated_at)
        .select('id').abortSignal(controller.signal);
      if (controller.signal.aborted) return;
      if (result.error) throw result.error;
      if (!result.data?.length) {
        setError(t('此活動已在其他分頁變更。請關閉表單並重新載入。', 'This event changed in another tab. Close the form and reload.'));
        return;
      }
      onSaved();
    } catch {
      if (!controller.signal.aborted) setError(t('無法刪除活動。請重試。', 'Could not delete the event. Please try again.'));
    } finally {
      operation.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  return <section className="dtm-card" aria-labelledby="dtm-event-editor-title">
    <h2 id="dtm-event-editor-title">{event ? t('編輯個人活動', 'Edit personal event') : t('新增個人活動', 'New personal event')}</h2>
    <form onSubmit={save} className="grid gap-3">
      <label className="grid gap-1">{t('標題', 'Title')}
        <input className="rounded border px-3 py-2" required maxLength={160} disabled={busy} value={title}
          onChange={e => setTitle(e.target.value)} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid min-w-0 gap-1">{t('開始（臺北時間）', 'Starts (Taipei time)')}
          <input className="min-w-0 rounded border px-3 py-2" required type="datetime-local" min={minimum} max={maximum}
            disabled={busy} value={starts} onChange={e => setStarts(e.target.value)} />
        </label>
        <label className="grid min-w-0 gap-1">{t('結束（選填）', 'Ends (optional)')}
          <input className="min-w-0 rounded border px-3 py-2" type="datetime-local" min={minimum} max={maximum}
            disabled={busy} value={ends} onChange={e => setEnds(e.target.value)} />
        </label>
      </div>
      <label className="grid gap-1">{t('描述（選填）', 'Description (optional)')}
        <textarea className="rounded border px-3 py-2" rows={3} maxLength={2000} disabled={busy} value={description}
          onChange={e => setDescription(e.target.value)} />
      </label>
      {error && <p role="alert">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={busy || confirmDelete}>{t('儲存', 'Save')}</Button>
        <Button type="button" size="sm" variant="outline" disabled={busy} onClick={onClose}>{t('關閉', 'Close')}</Button>
        {event && !confirmDelete && <Button type="button" size="sm" variant="outline" disabled={busy}
          onClick={() => setConfirmDelete(true)}>{t('刪除', 'Delete')}</Button>}
      </div>
      {confirmDelete && <div role="group" aria-label={t('確認刪除活動', 'Confirm event deletion')} className="flex flex-wrap items-center gap-2">
        <span>{t('刪除這個個人活動？', 'Delete this personal event?')}</span>
        <Button type="button" size="sm" variant="destructive" disabled={busy} onClick={() => void remove()}>{t('刪除活動', 'Delete event')}</Button>
        <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => setConfirmDelete(false)}>{t('取消', 'Cancel')}</Button>
      </div>}
    </form>
  </section>;
}
