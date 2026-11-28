import type {AffairsAccount} from './affairsWorkspace.js';
export function isWeeklyChecklist(question:string):boolean;
export function answerWeeklyChecklist(account:AffairsAccount|null,question:string,options?:{now?:Date;deadline?:number;readRecords?:any;readMoodle?:any;readTimetable?:any}):Promise<any>;
