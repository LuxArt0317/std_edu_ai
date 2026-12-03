import {assistantModelSupportsImages,defaultAssistantPreferences} from '../../services/assistantPreferences.js';
import type {CampusChatSettings} from './CampusChatAdmin';
import {Popover,PopoverContent,PopoverTrigger} from '@/components/ui/popover';
import {prepareHostedChatImage} from '../../services/hostedChatImage';
import {hostedByteLength,hostedHistory,hostedImageFieldLength,hostedInputBytes} from '../../services/hostedChatLimits.js';
import {DropdownMenu,DropdownMenuTrigger,DropdownMenuContent,DropdownMenuItem} from "@/components/ui/dropdown-menu";
import {enqueueAssistantTurn,meaningfulAssistantUpdate,type QueuedAssistantTurn} from '../../services/assistantTurnControl';
import {signOutAffairs} from './affairs/authClient';
import { AssistantChatMessage } from "./AssistantChatMessage";
import {useAssistantCommands} from './AssistantCommands';
import {assistantLanguage} from '../../services/assistantLanguage.js';
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, RotateCcw, Paperclip, X, Trash2, ChevronDown, Check, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  type AssistantProgress,
} from "../../services/researchAssistant";
import { useAffairsAuth } from "./affairs/authContext";
import {requestAssistantConversationUpdate} from '../../services/assistantConversationUpdate';
import {askWebsiteAssistant} from "../../services/websiteAssistant";
import { clubUuid } from "../../../server/clubServicesContract.js";
import { writeClubEquipment } from "../../services/clubServices";
import { changeCounseling } from "../../services/counseling";
import { writeRepair } from '../../services/facilityRepair';
import { changeLearningSupport } from '../../services/learningSupport';
import { repairId } from './affairs/facilityRepair.js';
import { learningSupportPath, leavePath } from './affairs/studentServices.js';
import { studentLeaveDraftAction, validStudentLeaveDraft } from '../../../server/studentLeaveDraft.js';
import { performSchoolAffairsAction, confirmApplicationApiToolAction } from "../../services/schoolAffairsWorkspace";
import { finishAssistantActivity, mergeAssistantActivity, mergeFinalAssistantActivity, type AssistantMessage } from "../../services/assistantConversation";
import {useAssistantSessions} from './useAssistantSessions';
import {assistantPageRoute} from '../../services/assistantPageRoute.js';

type Message = AssistantMessage;


const questions = [
  "註冊課務組的聯絡電話？",
  "如何查詢課程？",
  "有哪些最新公告？",
  "What are my current subjects?",
  "What DTM materials do I have?",
];
export const campusAssistantOpenEvent = "stu-campus-assistant:open";

const conversationDateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function PublicAssistant({ initialOpen = false, embedded = false, showLauncher = true, settings }: {
  settings?:CampusChatSettings;
  initialOpen?: boolean;
  embedded?: boolean;
  showLauncher?: boolean;
}) {
  const {user,loading} = useAffairsAuth();
  const scope = loading ? null : user ? `account:${user.id}` : settings?.publicChat ? 'guest' : null;
  const sessions=useAssistantSessions(scope);
  const [open, setOpen] = useState(initialOpen),
    [query, setQuery] = useState(""),
    [images, setImages] = useState<Array<{name:string;dataUrl:string}>>([]),
    [busy, setBusy] = useState(false),
    [actionBusy, setActionBusy] = useState<string | null>(null),
    [error, setError] = useState("");
  const [queued,setQueued]=useState<QueuedAssistantTurn[]>([]);
  const [clarification,setClarification]=useState('');
  const [awaitingReply,setAwaitingReply]=useState(false);
  const queueRef=useRef<QueuedAssistantTurn[]>([]);
  const runningRef=useRef(false);
  const {messages,setMessages}=sessions;
  const commands=useAssistantCommands(query,setQuery,settings);
  const selectedModel=settings?.showModel!==false&&commands.preferences.model!=='auto'
    ?commands.preferences.model:settings?.model??defaultAssistantPreferences.model;
  const canAttachImages=Boolean(user&&settings?.allowAttachments&&settings.allowImages
    &&assistantModelSupportsImages(selectedModel));
  const attachmentRevision=useRef(0);
  useEffect(()=>{
    attachmentRevision.current++;
    if(!canAttachImages)setImages([]);
  },[canAttachImages,scope,sessions.active?.id]);
  const latestUser=messages.filter(message=>message.role==='user').at(-1)?.content||'';
  const english=assistantLanguage(latestUser,messages)==='en';
  const viewport = useRef<HTMLDivElement>(null),
    fileInput = useRef<HTMLInputElement>(null),
    pending = useRef<AbortController | null>(null),
    pendingAction = useRef<AbortController | null>(null),
    openedFromMenu = useRef(false),
    noticeLauncher = useRef<HTMLButtonElement | null>(null),
    sequence = useRef(0);
  useEffect(() => () => {pending.current?.abort();pendingAction.current?.abort();}, []);
  useEffect(() => {
    const openFromAccount = (event:Event) => {
      const trigger=event instanceof CustomEvent && event.detail instanceof HTMLButtonElement ? event.detail : null;
      noticeLauncher.current=trigger;
      openedFromMenu.current=!trigger;
      setOpen(true);
    };
    window.addEventListener(campusAssistantOpenEvent, openFromAccount);
    return () => window.removeEventListener(campusAssistantOpenEvent, openFromAccount);
  }, []);
  useEffect(() => {
    sequence.current++;
    pending.current?.abort();
    pendingAction.current?.abort();
    pendingAction.current=null;
    setImages([]);
    setQuery("");
    setError("");
    setBusy(false);
    setActionBusy(null);
    queueRef.current=[];setQueued([]);runningRef.current=false;setClarification('');setAwaitingReply(false);
  }, [scope,sessions.active?.id]);
  useEffect(() => {
    if (!embedded) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") window.parent.postMessage({ type: "stu-campus-assistant:close" }, window.location.origin);
    };
    window.addEventListener("keydown", onEscape, true);
    return () => window.removeEventListener("keydown", onEscape, true);
  }, [embedded]);
  useEffect(() => {
    viewport.current?.scrollTo({
      top: viewport.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, busy]);
  useEffect(()=>{
    if(busy||awaitingReply||runningRef.current||!queued.length||!scope||sessions.loadingChat||!sessions.active)return;
    const [next,...rest]=queueRef.current;if(!next)return;
    queueRef.current=rest;setQueued(rest);
    void send(next.text,{attached:next.images});
  },[busy,awaitingReply,queued,scope,sessions.loadingChat,sessions.active?.id]);
  function submit(){
    if(images.length&&!canAttachImages){setImages([]);setError('Image uploads are unavailable for this chat.');return;}
    const text=query.trim()||(images.length?'Please explain the attached image.':'');
    if(!text)return;
    if(runningRef.current){
      try{queueRef.current=enqueueAssistantTurn(queueRef.current,{id:crypto.randomUUID(),text,images:[...images]});setQueued(queueRef.current);setQuery('');setImages([]);}catch(reason){setError(reason instanceof Error?reason.message:'Unable to queue message.');}return;
    }
    void send(text);
  }
  async function send(text = query,options:{attached?:Array<{name:string;dataUrl:string}>}={}) {
    if(commands.consumeCommand(text))return;
    const attached = options.attached||images;
    if(attached.length&&!canAttachImages){setError('A message with images could not be sent. Choose an image-capable model with uploads enabled.');return;}
    const question = text.trim() || (attached.length ? "Please explain the attached image." : "");
    if (!question || runningRef.current || !scope || !sessions.active || sessions.loadingChat) return;
    runningRef.current=true;setClarification('');setAwaitingReply(false);
    const request = ++sequence.current,
      controller = new AbortController();
    const turnId = window.crypto.randomUUID(), answerId = `a-${turnId}`;
    pending.current = controller;
    setMessages((old) => [
      ...old,
      { id: `u-${turnId}`, role: "user", content: question, images:attached },
      { id: answerId, role: "assistant", content: "", updates:[{id:'initial',text:assistantLanguage(question,messages)==='en'?'I’m on it.':'我來確認一下。'}], phase:'working', activity:[] },
    ]);
    if(options.attached===undefined){setQuery("");setImages([]);}
    setError("");
    setBusy(true);
    let commentaryBusy=false,commentaryAttempt=0,lastCommentaryAt=Date.now(),progressUpdates=0;
    const commentaryController=new AbortController();
    const commentary:Array<{id:string;text:string}>=[];
    let currentActivity:AssistantProgress[]=[];
    const updateCommentary=async()=>{
      if(!user||commentaryBusy||controller.signal.aborted||commentaryController.signal.aborted)return;
      commentaryBusy=true;
      try{
        const value=await requestAssistantConversationUpdate(user.id,{
          question,phase:commentaryAttempt++?'progress':'acknowledgment',
          history:messages.slice(-6).map(m=>({role:m.role,content:m.content})),
          activity:currentActivity,prior:commentary.map(m=>m.text),
        },AbortSignal.any([commentaryController.signal,AbortSignal.timeout(9000)]));
        if(typeof value?.text!=='string'||!value.text.trim()||request!==sequence.current||controller.signal.aborted||commentaryController.signal.aborted||commentary.some(u=>u.text===value.text))return;
        const update={id:commentaryAttempt===1?'initial':window.crypto.randomUUID(),text:value.text.slice(0,360)};commentary.push(update);
        setMessages(old=>old.map(item=>item.id===answerId&&item.phase==='working'?{...item,updates:[...(item.updates||[]).filter(u=>u.id!==update.id),update].slice(-12)}:item));
      }catch{/* Failed commentary must never interrupt the actual answer. */}finally{commentaryBusy=false;}
    };
    void updateCommentary();

    try {
      const route=assistantPageRoute(embedded);
      const onProgress=(step:AssistantProgress)=>{
        if (request !== sequence.current || controller.signal.aborted) return;
        currentActivity=mergeAssistantActivity(currentActivity,[step]);
        if(step.kind==='clarification-request')setClarification(step.detail);
        if(meaningfulAssistantUpdate(step)&&step.kind!=='clarification-request'&&Date.now()-lastCommentaryAt>45000&&progressUpdates<2&&!commentaryBusy){
          lastCommentaryAt=Date.now();progressUpdates++;void updateCommentary();
        }
        setMessages(old=>old.map(item=>item.id===answerId?{...item,activity:mergeAssistantActivity(item.activity,[step])}:item));
      };
      const result = await askWebsiteAssistant({userId:user?.id,conversationId:sessions.active?.id,question,history:messages.filter(m=>m.phase!=='working'),signal:controller.signal,images:attached,route,onProgress,preferences:commands.preferences});
      if (request === sequence.current && !controller.signal.aborted){
        setAwaitingReply(result.status==='clarification');
        setMessages(old=>old.map(item=>item.id===answerId?{...item,phase:'complete',content:result.answer,result,activity:finishAssistantActivity(mergeFinalAssistantActivity(item.activity,result.activity))}:item));
      }
    } catch (reason) {
      if (request === sequence.current && !controller.signal.aborted)
        setMessages(old=>old.map(item=>item.id===answerId?{...item,phase:'error',content:reason instanceof Error?reason.message:'Please try again.',activity:finishAssistantActivity(item.activity||[],true)}:item));
    } finally {
      commentaryController.abort();
      if (request === sequence.current){pending.current=null;runningRef.current=false;setBusy(false);setClarification('');}
    }
  }
  async function addImages(files: FileList | null) {
    if (!canAttachImages||!files?.length) return;
    const revision=attachmentRevision.current;
    setError("");
    const next = [...images];
    for (const file of Array.from(files)) {
      if (!["image/png","image/jpeg","image/webp"].includes(file.type) || file.size < 32) {
        setError("Use PNG, JPEG or WebP images."); continue;
      }
      try {
        const dataUrl = await prepareHostedChatImage(file);
        if(revision!==attachmentRevision.current)return;
        if(dataUrl.length>hostedImageFieldLength){
          setError("This image exceeds the OpenAI image field size. Use a smaller copy.");
          continue;
        }
        if(hostedByteLength([...next,{dataUrl}])>hostedInputBytes){
          setError("These attachments exceed the request size. Send them in separate messages.");
          break;
        }
        next.push({name:file.name.slice(0,120),dataUrl});
      } catch { setError("That image could not be read. Please try another file."); }
    }
    if(revision!==attachmentRevision.current)return;
    setImages(next);
    if (fileInput.current) fileInput.current.value = "";
  }
  async function applyAction(message:Message) {
    const action=message.result?.proposedAction;
    if (!action || pendingAction.current || !user) return;
    if (!action.requestId) {
      setError('This action needs a new review. Ask again before applying it.');
      return;
    }
    const controller=new AbortController();
    pendingAction.current=controller;
    setActionBusy(message.id);
    setError("");
    try {
      const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(20000)]);
      const {kind,payload,requestId}=action;
      const expectedRecordId=kind===studentLeaveDraftAction?requestId:kind==='complete_task'?payload.task_id
        :['set_assignment_status','cancel_club_equipment','counseling_cancel','cancel_facility_repair','withdraw_learning_support'].includes(kind)?payload.id
        :kind==='update_display_name'?user.id:undefined;
      let result;
      if(kind==='invoke_application_api'){
        if(!clubUuid.test(requestId)||typeof payload.confirmationToken!=='string')throw new Error('Ask for a new action review.');
        result=await confirmApplicationApiToolAction(requestId,payload.confirmationToken,{expectedUserId:user.id,signal});
      }else if(kind==='cancel_club_equipment'||kind==='counseling_cancel'){
        const expected_version=Number(payload.expected_version);
        if(!clubUuid.test(requestId)||!clubUuid.test(payload.id)||!/^\d{1,6}$/u.test(payload.expected_version)||expected_version<1)
          throw new Error('This action needs a new review. Ask again before applying it.');
        const fields={request_id:requestId,id:payload.id,expected_version};
        const receipt=kind==='counseling_cancel'?await changeCounseling(user.id,'cancel',fields,signal)
          :await writeClubEquipment(user.id,{kind,payload:fields},signal);
        result={id:receipt.id,kind,summary:kind==='counseling_cancel'?'Cancelled your appointment':'Cancelled your club equipment request'};
      }else if(kind==='submit_learning_support'){
        const {topic,details}=payload;
        if(!clubUuid.test(requestId)||action.url!==learningSupportPath||Object.keys(payload).length!==2
          ||typeof topic!=='string'||typeof details!=='string')
          throw new Error('This action needs a new review. Ask again before applying it.');
        const receipt=await changeLearningSupport(user.id,{kind,payload:{request_id:requestId,topic,details}},signal);
        result={id:receipt.id,kind,summary:'Submitted your learning support request'};
      }else if(kind==='withdraw_learning_support'){
        if(!clubUuid.test(requestId)||!clubUuid.test(payload.id)||!/^[12]$/u.test(payload.expected_version))
          throw new Error('This action needs a new review. Ask again before applying it.');
        const fields={request_id:requestId,id:payload.id,expected_version:Number(payload.expected_version)};
        const receipt=await changeLearningSupport(user.id,{kind,payload:fields},signal);
        result={id:receipt.id,kind,summary:'Withdrew your learning support request'};
      }else if(kind==='cancel_facility_repair'){
        if(!repairId(requestId)||!repairId(payload.id)||!/^[1-9]\d{0,3}$/u.test(payload.version))
          throw new Error('This action needs a new review. Ask again before applying it.');
        const receipt=await writeRepair(user.id,{kind,payload:{request_id:requestId,id:payload.id,version:Number(payload.version)}},signal);
        result={id:receipt.id,kind,summary:'Cancelled your repair report'};
      }else{
        if(kind===studentLeaveDraftAction&&(!clubUuid.test(requestId)||action.url!==leavePath+'/edit/'+requestId||!validStudentLeaveDraft(payload)))
          throw new Error('This action needs a new review. Ask again before applying it.');
        result=await performSchoolAffairsAction({kind,payload,requestId},{expectedUserId:user.id,signal});
      }
      if (pendingAction.current!==controller || controller.signal.aborted) return;
      if (result.kind!==kind || expectedRecordId!==undefined&&result.id!==expectedRecordId || typeof result.id!=='string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/iu.test(result.id)
        || typeof result.summary!=='string' || !result.summary.trim() || result.summary.length>500)
        throw new Error('The action receipt could not be verified. Retry the same confirmation.');
      const summary=result.summary.replace(/[\r\n]+/gu,' ').replace(/[\\`*_\[\]<>]/gu,'\\$&');
      setMessages(old=>old.map(item=>item.id===message.id?{
        ...item,
        content:`${item.content}\n\n✓ ${summary}. [View updated records](${action.url||'/school-affairs/records'}).`,
        result:item.result?{...item.result,proposedAction:undefined}:undefined,
        activity:mergeAssistantActivity(item.activity,[{kind:'action',label:kind==='invoke_application_api'?'Application API responded':'Updated your stu.best record',detail:result.summary,status:'complete'}]),
      }:item));
      window.dispatchEvent(new Event('school-affairs:updated'));
    } catch(reason) {
      if (pendingAction.current!==controller || controller.signal.aborted) return;
      setError(reason instanceof Error?reason.message:'The action could not be completed. Please try again.');
    } finally {
      if(pendingAction.current===controller){pendingAction.current=null;setActionBusy(null);}
    }
  }
  if (!scope) return null;
  const contextMessages=hostedHistory(messages.filter(message=>message.phase!=='working'));
  const contextBytes=hostedByteLength(contextMessages);
  const contextUsage={messages:contextMessages.length,bytes:contextBytes,percent:Math.round(100*contextBytes/hostedInputBytes)};
  const contextLabel=english?'Conversation context':'對話上下文';
  return (
    <Sheet open={open} onOpenChange={(next) => {
      if (embedded && !next) window.parent.postMessage({ type: "stu-campus-assistant:close" }, window.location.origin);
      else setOpen(next);
    }}>
      {showLauncher && <SheetTrigger asChild>
        <Button
          type="button"
          className="fixed right-4 bottom-4 z-40 gap-2 shadow-md"
          aria-label={english?"Open campus assistant":"開啟 AI 校園助理"}
        >
          <MessageCircle aria-hidden="true" size={20} />
          <span>{english?"Campus assistant":"校園助理"}</span>
        </Button>
      </SheetTrigger>}
      <SheetContent
        className="w-full gap-0 p-0 sm:max-w-lg public-assistant-surface"
        aria-describedby="public-assistant-description"
        showCloseButton={!embedded}
        onCloseAutoFocus={(event) => {
          const notice=noticeLauncher.current;
          noticeLauncher.current=null;
          if (notice?.isConnected) {
            event.preventDefault();
            notice.focus();
            return;
          }
          const fromMenu=openedFromMenu.current;
          openedFromMenu.current=false;
          if (showLauncher && !fromMenu) return;
          const trigger = document.querySelector<HTMLButtonElement>("[data-campus-assistant-menu]");
          if (!trigger) return;
          event.preventDefault();
          trigger.focus();
        }}
      >
        <header className="border-b public-assistant-header">
          <SheetTitle>{english?"Campus assistant":"校園助理"}</SheetTitle>
          <SheetDescription id="public-assistant-description" className="sr-only">
            Ask about campus services and your School Affairs records. Actions need your review.
          </SheetDescription>
        </header>
        <div className="space-y-1.5 border-b px-5 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button id="assistant-conversation-picker" data-conversation-id={sessions.active?.id} variant="outline" aria-label="Conversations" className="h-10 min-w-0 flex-1 justify-between"
                  disabled={busy||!!actionBusy||sessions.loadingChat||sessions.syncing}>
                  <span className="truncate">{sessions.active?.title||'Conversations'}</span>
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-80 max-w-[calc(100vw-1.5rem)]">
                {sessions.conversations.map(chat=>{
                  const updated=new Date(chat.updatedAt);
                  const date=Number.isFinite(updated.getTime())?conversationDateFormatter.format(updated):null;
                  const selected=chat.id===sessions.active?.id;
                  const unsaved=sessions.unsavedConversationIds.includes(chat.id);
                  return <DropdownMenuItem key={chat.id} data-conversation-id={chat.id} onSelect={()=>void sessions.chooseChat(chat.id)}
                    className="grid grid-cols-[5.75rem_minmax(0,1fr)_1rem] items-start gap-2 px-2 py-2.5">
                    <time dateTime={date?chat.updatedAt:undefined} className="text-xs text-muted-foreground">{date}</time>
                    <span className="min-w-0 break-words font-medium">{chat.title}
                      {unsaved&&<span className="block text-xs text-muted-foreground">Save needs attention</span>}
                    </span>
                    {selected&&<Check aria-label="Current conversation" className="size-4" />}
                  </DropdownMenuItem>;
                })}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm" variant="ghost"
              className="shrink-0 gap-1.5 px-2"
              aria-label="New chat"
              disabled={busy || !!actionBusy || sessions.loadingChat || !scope || (!messages.length && !images.length)}
              onClick={()=>{
                sequence.current++;
                pending.current?.abort();
                sessions.newChat();
                setImages([]);
                setError("");
              }}>
              <RotateCcw size={14} aria-hidden="true" /><span className="hidden sm:inline">New chat</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Chat account and settings" className="shrink-0">
                  <UserRound className="size-4" aria-hidden="true"/>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="max-w-[calc(100vw-1.5rem)]">
                <div className="px-2 py-1.5 text-xs text-muted-foreground [overflow-wrap:anywhere]">
                  {user?.email || "Guest · public information only"}
                </div>
                {user?<DropdownMenuItem onSelect={()=>void (async()=>{
                  sequence.current++;pending.current?.abort();pendingAction.current?.abort();queueRef.current=[];setQueued([]);runningRef.current=false;setAwaitingReply(false);setBusy(false);setActionBusy(null);
                  try{await signOutAffairs();}catch(reason){setError(reason instanceof Error?reason.message:'Sign out failed.');}
                })()}>Sign out</DropdownMenuItem>:<DropdownMenuItem asChild><a href="/school-affairs/login?next=%2Fcampus-assistant" target={embedded?'_top':undefined}>Sign in</a></DropdownMenuItem>}
                <DropdownMenuItem variant="destructive"
                  disabled={busy||!!actionBusy||sessions.syncing||sessions.loadingChat||!messages.length}
                  onSelect={()=>void sessions.deleteChat()}>
                  <Trash2 className="size-4" aria-hidden="true"/> Delete this conversation
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p className={sessions.loadingChat||(!sessions.syncError&&/pending|only in memory|not cached|earlier copy/.test(sessions.persistenceStatus))?'text-xs text-muted-foreground':'sr-only'} role="status">
            {sessions.loadingChat?'Loading conversation…':sessions.persistenceStatus}
          </p>
          {sessions.syncError?<div className="text-xs text-destructive" role="alert"><p>{sessions.syncError}</p><button className="mr-3 underline" onClick={sessions.retrySync}>Retry save</button>{sessions.active?.version?<button className="underline" disabled={busy||!!actionBusy} onClick={()=>void sessions.chooseChat(sessions.active!.id,true)}>Reload saved chat (discards unsaved edits)</button>:null}</div>:null}
        </div>
        <div
          ref={viewport}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5"
          role="log"
          aria-live="polite"
          aria-label="Assistant conversation"
        >
          {!messages.length ? (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Ask in English or Chinese. Answers include sources when
                available.
              </p>
              {(english?["What is the registrar’s contact number?","Where can I find course information?","What are the latest announcements?","What are my current subjects?","What DTM materials do I have?"]:questions).map((question) => (
                <Button
                  variant="outline"
                  className="h-auto w-full justify-start whitespace-normal text-left"
                  key={question}
                  disabled={!scope}
                  onClick={() => void send(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
          ) : null}
          {messages.map((message) => (
            <AssistantChatMessage key={message.id} message={message} embedded={embedded} english={english} actionBusy={actionBusy} canApply={!!user} onApplyAction={message=>void applyAction(message)} />
          ))}
        </div>
        <form
          className="space-y-3 border-t p-4"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          {awaitingReply&&<p role="status" className="text-sm">Waiting for your reply. Queued messages are paused.</p>}
          {queued.length>0&&<div className="space-y-1 text-sm" aria-label="Queued messages"><p className="font-medium">Queued · {queued.length} (sent in order after this answer)</p>{queued.map(turn=><div key={turn.id} className="flex items-center gap-2 rounded border px-2 py-1"><span className="min-w-0 flex-1 truncate">{turn.text}{turn.images.length?` · ${turn.images.length} attachments`:''}</span>{awaitingReply&&!busy&&<Button type="button" size="sm" variant="outline" onClick={()=>{queueRef.current=queueRef.current.filter(t=>t.id!==turn.id);setQueued(queueRef.current);void send(turn.text,{attached:turn.images});}}>Use as reply</Button>}<Button type="button" variant="ghost" size="icon" aria-label={`Remove queued message: ${turn.text.slice(0,50)}`} onClick={()=>{queueRef.current=queueRef.current.filter(t=>t.id!==turn.id);setQueued(queueRef.current);}}><X size={14}/></Button></div>)}</div>}
          {clarification&&busy&&<p role="status" className="rounded border p-2 text-sm">{clarification} Wait for this request to pause, then reply below.</p>}
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          {canAttachImages && images.length ? <ul className="flex flex-wrap gap-2" aria-label="Attached images">{images.map((image,index)=><li key={`${image.name}-${index}`} className="flex items-center gap-2 rounded-md border bg-muted px-2 py-1 text-xs"><img src={image.dataUrl} alt="" className="h-9 w-9 rounded object-cover"/><span className="max-w-28 truncate">{image.name}</span><Button type="button" size="icon" variant="ghost" className="h-7 w-7" aria-label={`Remove ${image.name}`} onClick={()=>setImages(old=>old.filter((_,i)=>i!==index))}><X size={14}/></Button></li>)}</ul>:null}
          <label htmlFor="public-assistant-question" className="sr-only">
            Your question
          </label>
          <Textarea
            id="public-assistant-question"
            aria-controls={commands.activeCommandId?'assistant-command-list':undefined}
            aria-activedescendant={commands.activeCommandId}
            aria-autocomplete="list"
            value={query}
            className="min-w-0 text-base sm:text-sm"
            rows={2}
            disabled={!sessions.active || sessions.loadingChat}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask a school question…"
            onKeyDown={(event) => {
              if(commands.onKeyDown(event))return;
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                submit();
              }
            }}
          />
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">{commands.controls}</div>
            {settings?.showContextUsage!==false&&<Popover>
              <PopoverTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="size-8 shrink-0"
                  aria-label={`${contextLabel} · ${contextUsage.percent}%`}>
                  <span aria-hidden="true" className="grid size-5 place-items-center rounded-full"
                    style={{background:`conic-gradient(var(--primary) ${contextUsage.percent}%, var(--border) 0)`}}>
                    <span className="size-3.5 rounded-full bg-background" />
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent aria-label={contextLabel} align="end" side="top" className="w-64 space-y-2 text-sm">
                <p className="font-medium">{contextLabel} · {contextUsage.percent}%</p>
                <p className="text-muted-foreground">
                  {english
                    ? `${contextUsage.messages} messages · ${(contextUsage.bytes/1000).toFixed(1)} of ${hostedInputBytes/1000} kB`
                    : `${contextUsage.messages} 則訊息 · ${(contextUsage.bytes/1000).toFixed(1)} / ${hostedInputBytes/1000} kB`}
                </p>
                <p className="text-xs text-muted-foreground">{english
                  ? 'Shows the recent chat history size. Instructions and attachments also use space in each request.'
                  : '顯示最近對話紀錄的大小。模型指令與附件亦占用請求空間。'}</p>
              </PopoverContent>
            </Popover>}
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">{canAttachImages&&<><input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={event=>void addImages(event.target.files)}/><Button type="button" variant="outline" size="icon" aria-label="Attach images" onClick={()=>fileInput.current?.click()}><Paperclip size={16}/></Button></>}<span className="hidden text-xs text-muted-foreground sm:inline">{busy?'Enter to queue · Sent after this answer':'Enter to send · Shift+Enter for a new line'}</span></div>
            <Button type="submit" disabled={!scope || !sessions.active || sessions.loadingChat || (!query.trim() && !images.length)}>
              <Send size={16} /> {busy?'Queue message':awaitingReply?'Reply':'Send'}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
