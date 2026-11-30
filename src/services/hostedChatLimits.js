// Leave room in the 4 MiB Agents request for tool definitions and instructions.
export const hostedInputBytes=4_000_000;
export const hostedImageFieldLength=1_048_576;
export const hostedConversationBytes=4_000_000;
const encoder=new TextEncoder();

export function hostedByteLength(value){
  return encoder.encode(typeof value==='string'?value:JSON.stringify(value)).byteLength;
}

/** Preserve the newest complete messages that fit in the provider request. */
export function hostedHistory(rows,budget=hostedInputBytes){
  if(!Array.isArray(rows))return [];
  const selected=[];
  let remaining=budget-2;
  for(let i=rows.length-1;i>=0;i--){
    const row=rows[i];
    if(!row||!['user','assistant'].includes(row.role)||typeof row.content!=='string')continue;
    const message={role:row.role,content:row.content};
    const size=hostedByteLength(message)+(selected.length?1:0);
    if(size>remaining)break;
    remaining-=size;
    selected.push(message);
  }
  return selected.reverse();
}
