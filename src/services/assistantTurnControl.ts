import type {AssistantProgress} from './researchAssistant';
export type QueuedAssistantTurn={id:string;text:string;images:Array<{name:string;dataUrl:string}>};
/** Commentary follows meaningful changes, never a heartbeat or ordinary tool calls. */
export function meaningfulAssistantUpdate(step:AssistantProgress){
 return step.kind==='source-coverage'||step.kind==='clarification-request'||step.status==='unavailable'&&['api-answer-check','answer-compose'].includes(step.kind);
}
export function enqueueAssistantTurn(queue:QueuedAssistantTurn[],turn:QueuedAssistantTurn){
 return [...queue,turn];
}
