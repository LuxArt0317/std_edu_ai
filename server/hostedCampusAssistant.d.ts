import type {AffairsAccount} from './affairsWorkspace.js';
import type {VerificationCandidate,VerificationProgress} from './answerVerification.js';

export const hostedDefaultModel: string;
export function hostedAssistantHandler(request:unknown,response:unknown):Promise<unknown>;
export function runHostedCampusAgent(question:string,options?:{
  account?:AffairsAccount|null;
  apiKey?:string;
  fetchSession?:typeof fetch;
  history?:Array<{role:string;content:string}>;
  images?:string[];
  onProgress?:(step:VerificationProgress)=>void;
  publicResearchBrief?:boolean;
  route?:string;
  signal?:AbortSignal;
  timeoutMs?:number;
}):Promise<VerificationCandidate>;

export function localPublicHostedAssistantHandler(request:unknown,response:unknown):Promise<unknown>;
