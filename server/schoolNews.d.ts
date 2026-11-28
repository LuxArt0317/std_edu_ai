export function schoolNewsHandler(request:any,response:any):Promise<unknown>;
export function answerLatestSchoolNews(question:string):Promise<any>;
export function isLatestSchoolNews(question:string):boolean;
export function parseSchoolNews(html:string):Array<{title:string;publishedOn:string;category:string;url:string}>;
