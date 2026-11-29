export function hasDemoWording(value:unknown):boolean;
export function studentAnswerText(answer:string):string;
export function studentAssistantReply<T>(payload:T):T;
export function moodleDisplayText<T>(text:T):T;
export function studentActivityStep<T extends {label:string;detail?:string}>(step:T):T;
