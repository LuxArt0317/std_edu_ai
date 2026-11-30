import {hostedImageFieldLength} from './hostedChatLimits.js';

export async function prepareHostedChatImage(file:File):Promise<string>{
  if(Math.ceil(file.size/3)*4+32<=hostedImageFieldLength){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(String(reader.result));
      reader.onerror=()=>reject(new Error('Image could not be read.'));
      reader.readAsDataURL(file);
    });
  }
  const bitmap=await createImageBitmap(file);
  try {
    const canvas=document.createElement('canvas');
    const context=canvas.getContext('2d');
    if(!context)throw new Error('Image could not be resized.');
    let ratio=Math.min(1,2048/Math.max(bitmap.width,bitmap.height));
    while(ratio>0){
      canvas.width=Math.max(1,Math.round(bitmap.width*ratio));
      canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
      context.drawImage(bitmap,0,0,canvas.width,canvas.height);
      const encoded=canvas.toDataURL('image/webp',0.85);
      if(encoded.startsWith('data:image/')&&encoded.length<=hostedImageFieldLength)return encoded;
      if(canvas.width===1&&canvas.height===1)break;
      ratio*=0.75;
    }
    throw new Error('Image could not fit the OpenAI request.');
  } finally {bitmap.close();}
}
