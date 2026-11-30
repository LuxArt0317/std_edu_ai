export const hostedInputBytes:number;
export const hostedImageFieldLength:number;
export const hostedConversationBytes:number;
export function hostedByteLength(value:unknown):number;
export function hostedHistory(rows:unknown,budget?:number):Array<{role:'user'|'assistant';content:string}>;
