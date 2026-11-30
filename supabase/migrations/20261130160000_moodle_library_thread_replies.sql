-- Local discussion participation for accounts with a verified imported thread.
alter table public.moodle_library_pages add column reply_allowed boolean;

create table public.moodle_library_thread_replies (
  author uuid not null references auth.users(id) on delete cascade,
  id uuid not null,
  course_id text not null,
  thread_key text not null check (thread_key ~ '^/mod/forum/discuss[.]php[?]d=[0-9]{1,12}$'),
  body text not null check (length(btrim(body)) > 0 and octet_length(body) <= 8000),
  created_at timestamptz not null default statement_timestamp(),
  primary key (author, id),
  foreign key (author, thread_key) references public.moodle_library_pages(owner, source_key) on delete cascade
);
create index moodle_library_thread_replies_read_idx
  on public.moodle_library_thread_replies(course_id, thread_key, created_at desc, id desc);
alter table public.moodle_library_thread_replies enable row level security;
revoke all on public.moodle_library_thread_replies from public, anon, authenticated;

create function public.read_moodle_thread_replies(p_course text, p_thread text)
returns jsonb language sql stable security definer set search_path = '' as $$
  with thread as (
    select p.reply_allowed from public.moodle_library_pages p
    where p.owner = auth.uid() and p.course_id = p_course and p.source_key = p_thread
      and p_thread ~ '^/mod/forum/discuss[.]php[?]d=[0-9]{1,12}$'
  ), recent as (
    select r.id, r.body, r.created_at, r.author = auth.uid() as mine
    from public.moodle_library_thread_replies r
    where exists(select 1 from thread) and r.course_id = p_course and r.thread_key = p_thread
    order by r.created_at desc, r.id desc limit 101
  )
  select jsonb_build_object('canReply', coalesce(thread.reply_allowed, false),
    'hasMore', (select count(*) > 100 from recent),
    'replies', coalesce((select jsonb_agg(p order by p.created_at, p.id) from
      (select * from recent order by created_at desc, id desc limit 100) p), '[]'::jsonb))
  from thread;
$$;

create function public.post_moodle_thread_reply(p_course text, p_thread text, p_id uuid, p_body text)
returns void language plpgsql security definer set search_path = '' as $$
declare member uuid := auth.uid();
begin
  if member is null or p_id is null or p_body is null or
     length(btrim(p_body)) = 0 or octet_length(p_body) > 8000 or
     not exists(select 1 from public.moodle_library_pages p
       where p.owner = member and p.course_id = p_course and p.source_key = p_thread
         and p.reply_allowed is true and p_thread ~ '^/mod/forum/discuss[.]php[?]d=[0-9]{1,12}$') then
    raise exception 'Discussion is unavailable for replies' using errcode = '42501';
  end if;
  insert into public.moodle_library_thread_replies(author, id, course_id, thread_key, body)
    values (member, p_id, p_course, p_thread, btrim(p_body)) on conflict (author, id) do nothing;
  if not found and not exists(select 1 from public.moodle_library_thread_replies r
       where r.author = member and r.id = p_id and r.course_id = p_course
         and r.thread_key = p_thread and r.body = btrim(p_body)) then
    raise exception 'The reply request does not match the saved reply' using errcode = '23505';
  end if;
end;
$$;
revoke all on function public.read_moodle_thread_replies(text,text) from public, anon, authenticated;
revoke all on function public.post_moodle_thread_reply(text,text,uuid,text) from public, anon, authenticated;
grant execute on function public.read_moodle_thread_replies(text,text) to authenticated;
grant execute on function public.post_moodle_thread_reply(text,text,uuid,text) to authenticated;
