/** Resolve an explicit material title, including a short account-scope follow-up. */
export function moodleMaterialTitle(question, history = []) {
 const followUp = /^(?:in|from|check)\s+(?:my|our)\s+(?:records|moodle|dtm|courses?)[.!?]?$/iu.test(question.trim());
 const source = followUp
   ? history.filter(item => item.role === 'user' && typeof item.content === 'string').at(-1)?.content
   : question;
 const match = source?.trim().match(/^(?:(?:can|could)\s*you\s*)?(?:where (?:can|could|do) i (?:find|open|locate)\s+|(?:check|find|open|locate)\s+(?:about\s+)?(?:this\s+)?(?:course\s+)?(?:material|resource|activity|lecture|video)\s*[:：]?\s+)(.{3,160}?)\s*[?？]?$/iu);
 const title = match?.[1].replace(/^["“‘']|["”’']$/gu,'').trim();
 return title && !/https?:|@|\b(?:password|token|student id)\b/iu.test(title) ? title : null;
}
