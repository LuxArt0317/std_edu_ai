import { moodleCalendarDate } from '../../../../server/local-dtm/calendarDate.js';

export type CalendarExportEvent = {
  key: string;
  title: string;
  starts: string;
  ends?: string | null;
  description?: string;
  href?: string;
};

const encoder = new TextEncoder();
const lineBreak = '\r\n';

function textValue(value: string) {
  return value.replaceAll('\\', '\\\\').replace(/\r\n|\r|\n/g, '\\n')
    .replace(/\p{Cc}/gu, ' ').replaceAll(',', '\\,').replaceAll(';', '\\;');
}

/** Fold at complete UTF-8 code points, including the continuation space in the limit. */
function fold(line: string) {
  const lines: string[] = [];
  let chunk = '', bytes = 0;
  for (const character of line) {
    const size = encoder.encode(character).length;
    if (bytes + size > 75) {
      lines.push(chunk);
      chunk = ' ';
      bytes = 1;
    }
    chunk += character;
    bytes += size;
  }
  return [...lines, chunk].join(lineBreak);
}

function utcStamp(date: Date) {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, '');
}

function wallTime(value: string) {
  const match = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})(?::([0-5]\d))?$/.exec(value);
  if (!match || !moodleCalendarDate(match[1])) throw Error('Invalid Taipei event date');
  return utcStamp(new Date(match[1] + ':' + (match[2] ?? '00') + '+08:00'));
}

function eventUrl(href: string | undefined, origin: string) {
  if (!href?.startsWith('/dtm/')) return null;
  const url = new URL(href, origin);
  return url.origin === origin && url.pathname.startsWith('/dtm/') ? url.href : null;
}

export async function buildDtmCalendarFile(events: CalendarExportEvent[], owner: string, origin: string, now = new Date()) {
  const seen = new Map(events.map(event => [event.key, event]));
  const entries = [...seen.values()].sort((a, b) => a.starts.localeCompare(b.starts) || a.key.localeCompare(b.key));
  const stamp = utcStamp(now);
  const components = await Promise.all(entries.map(async event => {
    const digest = await crypto.subtle.digest('SHA-256', encoder.encode(JSON.stringify([owner, event.key])));
    const uid = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    const start = wallTime(event.starts);
    const end = event.ends ? wallTime(event.ends) : null;
    if (end && end <= start) throw Error('Invalid calendar event duration');
    const url = eventUrl(event.href, origin);
    return [
      'BEGIN:VEVENT', 'UID:' + uid + '@stu.best', 'DTSTAMP:' + stamp, 'DTSTART:' + start,
      ...(end ? ['DTEND:' + end] : []),
      'SUMMARY:' + textValue(event.title),
      ...(event.description ? ['DESCRIPTION:' + textValue(event.description)] : []),
      ...(url ? ['URL:' + url] : []),
      'END:VEVENT',
    ];
  }));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//stu.best//Moodle calendar//EN', 'CALSCALE:GREGORIAN',
    ...components.flat(), 'END:VCALENDAR'].map(fold).join(lineBreak) + lineBreak;
}
