import type {embedDiscoveryTexts} from './discoveryEmbeddings.js';

type GuidanceCandidate = {id:string;question:string;summary:string};
export function campusGuidanceIndex():Array<{id:string;text:string;digest:string}>;
export function searchCampusGuidance(query:string,options?:{deadline?:number;embed?:typeof embedDiscoveryTexts}):Promise<GuidanceCandidate[]>;
export function readCampusGuidance(id:string):(GuidanceCandidate & {
  facts:string[];
  links:Array<{title:string;url:string}>;
  source:string;
})|null;
