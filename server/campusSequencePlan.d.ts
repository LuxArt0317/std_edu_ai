export function planCampusSequence(question:string,deadline:number,decide?:any):Promise<Array<{kind:string;question:string;dependsOn:number[]}>|null>;
