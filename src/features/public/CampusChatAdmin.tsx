import {useEffect,useState,type FormEvent} from 'react';
import {Button} from '@/components/ui/button';
import {affairsClient} from './affairs/authClient';
import {useAffairsAuth} from './affairs/authContext';
import type {AssistantPreferences} from '../../services/assistantPreferences.js';

export type CampusChatSettings = AssistantPreferences & {
  publicChat:boolean;
  showModel:boolean;
  showThinking:boolean;
  allowAttachments:boolean;
  allowImages:boolean;
  showContextUsage:boolean;
  workflow:'openai'|'openrouter';
};

async function adminRequest(method:'GET'|'PATCH',signal?:AbortSignal,settings?:CampusChatSettings){
  const {data}=await affairsClient?.auth.getSession()??{};
  if(!data?.session)throw Error('Sign in to School Affairs with Google.');
  const r=await fetch('/api/research-assistant?resource=chat-admin',{
    method,signal,headers:{Authorization:'Bearer '+data.session.access_token,'Content-Type':'application/json'},
    body:settings?JSON.stringify(settings):undefined,
  });
  const result=await r.json();
  if(!r.ok)throw Error(result.error||'Chat settings are unavailable.');
  return result as {settings:CampusChatSettings;models?:string[]};
}

export default function CampusChatAdmin(){
  const {user,loading}=useAffairsAuth();
  const [settings,setSettings]=useState<CampusChatSettings>();
  const [models,setModels]=useState<string[]>([]);
  const [notice,setNotice]=useState('');
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    if(!user)return;
    const controller=new AbortController();
    setSettings(undefined);setNotice('');
    void adminRequest('GET',controller.signal).then(value=>{
      if(controller.signal.aborted)return;
      setSettings(value.settings);setModels(value.models??[]);
    }).catch(error=>{if(!controller.signal.aborted)setNotice(error.message);});
    return ()=>controller.abort();
  },[user?.id]);
  const workflowFor=(model:string)=>model.includes('/')?'openrouter':'openai';
  async function save(event:FormEvent){
    event.preventDefault();
    if(!settings||busy)return;
    setBusy(true);setNotice('');
    try{setSettings((await adminRequest('PATCH',undefined,settings)).settings);setNotice('Settings saved. Reload an open chatbot to see the new controls.');}
    catch(error){setNotice(error instanceof Error?error.message:'Chat settings could not be saved.');}
    finally{setBusy(false);}
  }
  return <main className="mx-auto max-w-2xl space-y-5 px-5 py-10">
    <h1 className="text-2xl font-semibold">Campus chatbot settings</h1>
    {loading?<p>Checking sign-in…</p>:!user?<a className="underline" href="/school-affairs/login?next=%2Fcampus-assistant%2Fadmin">Sign in with Google</a>:null}
    {user&&settings&&<form className="space-y-5 rounded-lg border bg-card p-5" onSubmit={save}>
      <fieldset disabled={busy} className="space-y-4">
        <legend className="font-semibold">Access and controls</legend>
        <label className="flex gap-2"><input type="checkbox" checked={settings.publicChat} onChange={e=>setSettings({...settings,publicChat:e.target.checked})}/> Allow public chat</label>
        <p className="text-sm text-muted-foreground">Guests can use public information. Student records require sign-in.</p>
        <label className="flex gap-2"><input type="checkbox" checked={settings.showModel} onChange={e=>setSettings({...settings,showModel:e.target.checked})}/> Show model selection</label>
        <label className="flex gap-2"><input type="checkbox" checked={settings.showThinking} onChange={e=>setSettings({...settings,showThinking:e.target.checked})}/> Show thinking selection</label>
      </fieldset>
      <fieldset disabled={busy} className="space-y-3">
        <legend className="font-semibold">Chat features</legend>
        <label className="flex gap-2"><input type="checkbox" checked={settings.allowAttachments} onChange={e=>setSettings({...settings,allowAttachments:e.target.checked})}/> Allow file attachments</label>
        <label className="flex gap-2"><input type="checkbox" disabled={!settings.allowAttachments} checked={settings.allowImages} onChange={e=>setSettings({...settings,allowImages:e.target.checked})}/> Allow image uploads</label>
        <p className="text-sm text-muted-foreground">Chat accepts images only. Uploads require sign-in and an image-capable model.</p>
        <label className="flex gap-2"><input type="checkbox" checked={settings.showContextUsage} onChange={e=>setSettings({...settings,showContextUsage:e.target.checked})}/> Show context usage</label>
      </fieldset>
      <fieldset disabled={busy} className="grid gap-3">
        <legend className="font-semibold">Defaults</legend>
        <label className="grid gap-1">Workflow
          <select className="rounded border bg-background p-2" value={settings.workflow} onChange={e=>{
            const workflow=e.target.value==='openrouter'?'openrouter':'openai';
            const model=models.find(item=>workflowFor(item)===workflow);
            if(model)setSettings({...settings,workflow,model});
          }}>
            <option value="openai">OpenAI Hosted</option>
            <option value="openrouter" disabled={!models.some(model=>workflowFor(model)==='openrouter')}>OpenRouter</option>
          </select>
        </label>
        <label className="grid gap-1">Model
          <select className="rounded border bg-background p-2" value={settings.model} onChange={e=>setSettings({...settings,model:e.target.value})}>
            {models.filter(model=>workflowFor(model)===settings.workflow).map(model=><option key={model}>{model}</option>)}
          </select>
        </label>
        <label className="grid gap-1">Thinking
          <select className="rounded border bg-background p-2" value={settings.thinking} onChange={e=>setSettings({...settings,thinking:e.target.value as CampusChatSettings['thinking']})}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
          </select>
        </label>
      </fieldset>
      <Button type="submit" disabled={busy}>{busy?'Saving…':'Save settings'}</Button>
    </form>}
    {user&&notice&&<p role="status">{notice}</p>}
  </main>;
}
