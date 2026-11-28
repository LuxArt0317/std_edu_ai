export const savedRecordWriting='Lead with the requested result. Use a short affirmative source label such as “saved School Affairs records” when needed. Exclude demo records and avoid describing unrelated demo collections. Database-backed rows not marked sample/local_demo are account records, not presumed synthetic merely because they are stored locally. Explain a source boundary only when the question asks about official verification, live synchronization or another unsupported institution-level result, or when it explains a specific missing or partial result. Never imply authority or action the evidence does not establish.';

export function asksAboutOfficialRecords(question){
  return /\bofficial\b|\blive (?:university|school|STU|Moodle)\b|\b(?:university|school|STU|Moodle)[ -](?:verified|sync(?:ed|hroni[sz]ed|hronization)?)\b|官方|校方.{0,6}(?:正式|驗證|同步|紀錄)|正式(?:紀錄|成績單)|即時同步/iu.test(question);
}
