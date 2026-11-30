import type {AffairsAccount} from './affairsWorkspace.js';

type ChatRequest={method?:string;headers:Record<string,string|string[]|undefined>};
type ChatResponse={setHeader(name:string,value:string):void;status(code:number):ChatResponse;json(body:unknown):void};

export function withVerifiedChatAccount<Request extends ChatRequest,Response extends ChatResponse,Result>(
  handler:(request:Request,response:Response,account:AffairsAccount)=>Result,
  verifyToken?:(token:string)=>Promise<AffairsAccount>,
):(request:Request,response:Response)=>Promise<Awaited<Result>|void>;
