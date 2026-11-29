import type {AffairsAccount} from './affairsWorkspace.js';
import type {VerificationCandidate,VerificationProgress} from './answerVerification.js';
export function answerWithApplicationApis(input:{account:AffairsAccount|null;question:string;history?:Array<{role:string;content:string}>;route?:string;deadline:number;evidenceKey?:string|null;onPartial?:(links:Array<{chunkId:string;title:string;url:string}>)=>void;onProgress?:(step:VerificationProgress)=>void},dependencies?:any):Promise<VerificationCandidate|null>;

export function applicationRecordLinks(data:unknown):string[];

export function addLookupLeads<T>(payload:T,leads:Array<{chunkId:string;title:string;url:string}>):T;
