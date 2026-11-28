import type {AffairsAccount} from './affairsWorkspace.js';
import type {VerificationCandidate,VerificationProgress} from './answerVerification.js';
export function answerWithApplicationApis(input:{account:AffairsAccount|null;question:string;history?:Array<{role:string;content:string}>;route?:string;deadline:number;evidenceKey?:string|null;onProgress?:(step:VerificationProgress)=>void},dependencies?:any):Promise<VerificationCandidate|null>;

export function applicationRecordLinks(data:unknown):string[];
