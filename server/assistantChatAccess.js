import {verifyAffairsToken} from './affairsWorkspace.js';

/** Authenticate before model selection, streaming, or provider calls. */
export function withVerifiedChatAccount(handler, verifyToken=verifyAffairsToken) {
  return async function(request, response) {
    response.setHeader('Cache-Control','no-store');
    if(request.method!=='POST'){
      response.setHeader('Allow','POST');
      return response.status(405).json({error:'Method not allowed'});
    }
    const authorization=request.headers?.authorization;
    const token=typeof authorization==='string'&&/^Bearer (\S+)$/i.exec(authorization)?.[1];
    if(!token)return response.status(401).json({error:'Sign in to School Affairs to use the campus assistant.'});
    let account;
    try{
      account=await verifyToken(token);
    }catch(error){
      const expired=error?.status===401;
      return response.status(expired?401:503).json({
        error:expired?'Sign in to School Affairs again.':'School Affairs sign-in could not be verified.',
      });
    }
    return handler(request,response,account);
  };
}
