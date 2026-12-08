export type StarterQuestionLocale = 'en' | 'zh-TW';
export type StarterQuestions = Record<StarterQuestionLocale, string[]>;
export const starterQuestionLimit: number;
export const starterQuestionMaxLength: number;
export const defaultStarterQuestions: StarterQuestions;
export function normalizeStarterQuestions(value: unknown): StarterQuestions | null;
