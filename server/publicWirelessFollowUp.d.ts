export function publicWirelessFollowUp(question:string,history?:Array<{role:string;content:string}>):{
  status:'answered';answer:string;citations:Array<{chunkId:string;title:string;sourceName:string;url:string}>;
  suggestedQuestions:string[];grounding:{source:'public-page-context';webSearched:false;capturedOn:string};
  activity:Array<{kind:string;label:string;detail:string;status:'complete'}>;
}|null;
