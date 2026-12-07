export const starterQuestionLimit = 8;
export const starterQuestionMaxLength = 160;

export const defaultStarterQuestions = {
  en: [
    'What is the registrar’s contact number?',
    'Where can I find course information?',
    'What are the latest announcements?',
    'What are my current subjects?',
    'What Moodle materials do I have?',
  ],
  'zh-TW': [
    '註冊課務組的聯絡電話？',
    '如何查詢課程？',
    '有哪些最新公告？',
    '我這學期有哪些課程？',
    '我有哪些 Moodle 教材？',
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
