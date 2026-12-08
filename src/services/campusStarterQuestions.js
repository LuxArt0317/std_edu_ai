export const starterQuestionLimit = 8;
export const starterQuestionMaxLength = 160;

export const defaultStarterQuestions = {
  en: [
    'What can you help me with?',
    'What’s happening on campus?',
  ],
  'zh-TW': [
    '你可以幫我做什麼？',
    '校園最近有哪些消息？',
  ],
};

export function normalizeStarterQuestions(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)
    || Object.keys(value).some(locale => !Object.hasOwn(defaultStarterQuestions, locale))) return null;

  const normalized = {};
  for (const locale of Object.keys(defaultStarterQuestions)) {
    const list = value[locale];
    if (!Array.isArray(list) || list.length > starterQuestionLimit) return null;

    const questions = [];
    const seen = new Set();
    for (const input of list) {
      if (typeof input !== 'string' || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(input)) return null;
      const question = input.trim();
      const key = question.normalize('NFKC').toLocaleLowerCase();
      if (!question || question.length > starterQuestionMaxLength || seen.has(key)) return null;
      seen.add(key);
      questions.push(question);
    }
    normalized[locale] = questions;
  }
  return normalized;
}
