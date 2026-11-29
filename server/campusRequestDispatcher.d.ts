import type {AffairsAccount} from './affairsWorkspace.js';
export function campusReadTasks(question:string):Array<{kind:string;question?:string}>|null;
export function dispatchCampusReads(input:{question:string;history?:Array<{role:string;content:string}>;account?:AffairsAccount|null;route?:string;deadline:number;evidenceKey?:string|null;allowPlanning?:boolean;onProgress?:(step:{kind:string;label:string;detail:string;status:'running'|'complete'|'unavailable'})=>void},dependencies?:any):Promise<any>;
