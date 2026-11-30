-- Preserve existing row ownership, version checks and deleted-chat protection.
alter table public.affairs_conversations drop constraint affairs_conversations_messages_check;
alter table public.affairs_conversations add constraint affairs_conversations_messages_check
  check (jsonb_typeof(messages)='array' and octet_length(messages::text)<=4000000);

create or replace function private.affairs_save_conversation(p_id uuid,p_title text,p_messages jsonb,p_expected_version integer,p_protected boolean) returns jsonb
language plpgsql set search_path='' as $$
declare
  v_uid uuid:=auth.uid();
  v_row public.affairs_conversations;
  v_message jsonb;
  v_created timestamptz;
  v_now timestamptz;
  v_closed_through timestamptz;
begin
  if v_uid is null or not private.affairs_google_identity() then raise exception 'Google sign-in required' using errcode='42501'; end if;
  if p_id is null or p_expected_version is null or p_expected_version<0 or p_title is null or char_length(btrim(p_title)) not between 1 and 100
    or p_messages is null or jsonb_typeof(p_messages)<>'array' or octet_length(p_messages::text)>4000000
    then raise exception 'Invalid conversation' using errcode='22023'; end if;
  v_created:=private.affairs_conversation_creation_time(p_id);
  if not p_protected and v_created is not null then
    raise exception 'Use the current protocol for this conversation' using errcode='PT409';
  end if;
  for v_message in select value from jsonb_array_elements(p_messages) loop
    if jsonb_typeof(v_message)<>'object' or coalesce(v_message->>'role','') not in ('user','assistant')
      or jsonb_typeof(v_message->'content') is distinct from 'string'
      or jsonb_typeof(v_message->'id') is distinct from 'string'
      or (v_message->'result') ? 'proposedAction' or v_message::text ~ '"dataUrl"\s*:' then
      raise exception 'Only bounded text, citations and observed activity may be saved' using errcode='22023';
    end if;
  end loop;
  perform pg_advisory_xact_lock(hashtextextended('affairs-chat:'||v_uid::text,0));
  if exists(select 1 from private.affairs_conversation_delete_markers where user_id=v_uid and conversation_id=p_id)
    then raise exception 'Conversation was deleted' using errcode='PT409'; end if;
  select * into v_row from public.affairs_conversations where id=p_id and user_id=v_uid for update;
  if found then
    if v_row.title=btrim(p_title) and v_row.messages=p_messages then return to_jsonb(v_row)-'user_id'; end if;
    if v_row.version<>p_expected_version then raise exception 'Conversation changed; reload before saving' using errcode='PT409'; end if;
    update public.affairs_conversations set title=btrim(p_title),messages=p_messages,version=version+1,updated_at=now()
      where id=p_id and user_id=v_uid returning * into v_row;
  else
    if p_expected_version<>0 then raise exception 'Conversation was deleted or changed' using errcode='PT409'; end if;
    if p_protected then
      v_now:=clock_timestamp();
      select closed_through into v_closed_through from private.affairs_conversation_creation_floors where user_id=v_uid;
      if v_created is null or v_created>v_now+interval '2 minutes' or v_created+interval '24 hours'<=greatest(v_now,v_closed_through) then
        raise exception 'Conversation identifier is outside its creation window' using errcode='PT409';
      end if;
    end if;
    if (select count(*) from public.affairs_conversations where user_id=v_uid)>=100 then raise exception 'Delete an older conversation before creating another' using errcode='PT409'; end if;
    -- A foreign row must never be locked before the account's own row; a UUID
    -- collision is rejected without reading or disclosing its owner or body.
    insert into public.affairs_conversations(id,user_id,title,messages) values(p_id,v_uid,btrim(p_title),p_messages)
      on conflict (id) do nothing returning * into v_row;
    if not found then raise exception 'Conversation not available' using errcode='42501'; end if;
  end if;
  return to_jsonb(v_row)-'user_id';
end;
$$;
