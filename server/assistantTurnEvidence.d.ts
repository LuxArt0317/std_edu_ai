export function turnEvidenceKey(conversationId:unknown,principal:unknown):string|null;
export function rememberTurnEvidence(key:string|null,reply:unknown,now?:number):void;
export function reuseTurnEvidence(key:string|null,question:string,now?:number):any;
export function previousVerifiedRead(key:string|null,callKey:string,question:string,now?:number):any;
export function rememberVerifiedReads(key:string|null,candidates:any[],approvedIds:string[],now?:number):void;
