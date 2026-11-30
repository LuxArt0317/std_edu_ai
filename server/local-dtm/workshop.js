const phases = [
  /^(?:設定階段|setup phase)$/iu,
  /^(?:繳交階段|submission phase)$/iu,
  /^(?:互評階段|assessment phase)$/iu,
  /^(?:計分階段|grading evaluation phase)$/iu,
  /^(?:關閉|closed)$/iu,
];
const planner = /^(?:工作坊時間表分成5個階段|the workshop planner has 5 phases)$/iu;
const currentPhase = /^(?:當前階段|current phase)$/iu;
const decoration = /^(?:跳到目前任務|skip to current task|任務訊息|task information)$/iu;
const instructions = /^(?:作業的指引|instructions for submission)$/iu;
const submission = /^(?:您的作業|your submission)$/iu;
const sourceError = /^(?:偵測到原始碼錯誤|coding error detected|debug info:|error code:|stack trace:)/iu;

/** Decode the visible Moodle planner labels. Keep source facts in their original language. */
export function readWorkshopPlanner(text) {
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  const plannerStart = lines.findIndex(label => planner.test(label));
  if (plannerStart < 0) return null;

  const instructionsStart = lines.findIndex((label, index) => index > plannerStart && instructions.test(label));
  const submissionStart = lines.findIndex((label, index) => index > plannerStart && submission.test(label));
  const errorStart = lines.findIndex((label, index) => index > plannerStart && sourceError.test(label));
  const finish = (after, ...stop) => Math.min(...stop.filter(index => index > after), lines.length);
  const phasesEnd = finish(plannerStart, instructionsStart, submissionStart, errorStart);
  const agenda = [];
  for (const label of lines.slice(plannerStart + 1, phasesEnd)) {
    if (phases[agenda.length]?.test(label)) {
      agenda.push({label, current: false, details: []});
      continue;
    }
    const phase = agenda.at(-1);
    if (!phase || decoration.test(label)) continue;
    if (currentPhase.test(label)) phase.current = true;
    else phase.details.push(label);
  }
  if (agenda.length !== phases.length || agenda.filter(phase => phase.current).length > 1) return null;

  return {
    phases: agenda,
    instructions: instructionsStart < 0 ? [] : lines.slice(instructionsStart + 1, finish(instructionsStart, submissionStart, errorStart)),
    submission: submissionStart < 0 ? [] : lines.slice(submissionStart + 1, finish(submissionStart, instructionsStart, errorStart)),
    submissionUnavailable: errorStart >= 0,
  };
}
