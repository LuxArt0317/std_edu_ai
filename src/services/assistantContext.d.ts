export const ASSISTANT_CONTEXT_MESSAGES:24;
export const ASSISTANT_CONTEXT_BYTES:64000;
export function assistantContext(history:unknown):Array<{role:string;content:string}>;
export function assistantContextUsage(history:unknown):{messages:number;bytes:number;percent:number};
