const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** Convert explicit dates from saved Moodle activity settings to Taipei wall time. */
export function moodleCalendarDate(value) {
  if (typeof value !== 'string') return null;
  const text = value.trim().replace(/\s+/gu, ' ');
  const chinese = /^(\d{4})年\s*(\d{1,2})月\s*(\d{1,2})日(?:\s*[(（][a-z\p{Script=Han}]+[)）])?\s*(\d{1,2}):(\d{2})$/iu.exec(text);
  const english = /^(?:(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),?\s+)?(\d{1,2})\s+([a-z]{3,9})\s+(\d{4}),?\s+(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/iu.exec(text);
  const iso = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::\d{2})?$/u.exec(text);
  if (!chinese && !english && !iso) return null;
  const [, year, month, day, rawHour, minute] = chinese ?? iso ?? [
    '', english[3], months.findIndex(name => name === english[2].toLowerCase() || name.slice(0, 3) === english[2].toLowerCase()) + 1,
    english[1], english[4], english[5],
  ];
  let hour = Number(rawHour);
  if (english?.[6]) {
    if (hour < 1 || hour > 12) return null;
    hour = hour % 12 + (english[6].toLowerCase() === 'pm' ? 12 : 0);
  }
  const y = Number(year), m = Number(month), d = Number(day);
  if (y < 2000 || y > 2100 || m < 1 || m > 12 || d < 1 ||
      d > new Date(Date.UTC(y, m, 0)).getUTCDate() || hour > 23 || Number(minute) > 59) return null;
  return [year, String(m).padStart(2, '0'), String(d).padStart(2, '0')].join('-') + 'T' + String(hour).padStart(2, '0') + ':' + minute;
}
