-- Separate stu.best submissions backed by owned imported assignment pages.
alter table public.moodle_library_pages add column submission_allowed boolean;
create table public.moodle_library_assignment_uploads (
  owner uuid not null references auth.users(id) on delete cascade,
  id uuid not null,
  assignment_key text not null check (assignment_key ~ '^/mod/assign/view[.]php[?]id=[0-9]{1,12}$'),
  filename text not null check (octet_length(filename) between 1 and 255 and btrim(filename) <> ''),
  byte_size integer not null check (byte_size between 1 and 10485760),
  sha256 text not null check (sha256 ~ '^[a-f0-9]{64}$'),
  state text not null default 'pending' check (state in ('pending','current','retired','cancelled')),
  saved_at timestamptz,
  primary key (owner,id),
  foreign key (owner,assignment_key) references public.moodle_library_pages(owner,source_key) on delete cascade
);
create unique index moodle_assignment_one_pending on public.moodle_library_assignment_uploads(owner,assignment_key) where state='pending';
create unique index moodle_assignment_one_current on public.moodle_library_assignment_uploads(owner,assignment_key) where state='current';
alter table public.moodle_library_assignment_uploads enable row level security;
revoke all on public.moodle_library_assignment_uploads from public,anon,authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('moodle-assignment-files','moodle-assignment-files',false,10485760,array['application/octet-stream']);
create function private.moodle_assignment_file_allowed(p_name text,p_write boolean)
returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.moodle_library_assignment_uploads u
    join public.moodle_library_pages p on p.owner=u.owner and p.source_key=u.assignment_key
    where u.owner=auth.uid() and p_name=u.owner::text||'/'||u.id::text
      and case when p_write then p.submission_allowed is true and u.state='pending'
        else u.state='current' end);
$$;
revoke all on function private.moodle_assignment_file_allowed(text,boolean) from public,anon,authenticated;
grant execute on function private.moodle_assignment_file_allowed(text,boolean) to authenticated;
create policy imported_moodle_assignment_file_read on storage.objects for select to authenticated
  using (bucket_id='moodle-assignment-files' and private.moodle_assignment_file_allowed(name,false));
create policy imported_moodle_assignment_file_write on storage.objects for insert to authenticated
  with check (bucket_id='moodle-assignment-files' and private.moodle_assignment_file_allowed(name,true));

create function public.read_moodle_assignment_upload(p_course text,p_assignment text)
returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('canSubmit',coalesce(p.submission_allowed,false),
    'current',(select jsonb_build_object('id',u.id,'filename',u.filename,'size',u.byte_size,'savedAt',u.saved_at)
      from public.moodle_library_assignment_uploads u where u.owner=p.owner and u.assignment_key=p.source_key and u.state='current'),
    'pending',(select jsonb_build_object('id',u.id,'filename',u.filename,'size',u.byte_size,'sha256',u.sha256)
      from public.moodle_library_assignment_uploads u where u.owner=p.owner and u.assignment_key=p.source_key and u.state='pending'))
  from public.moodle_library_pages p where p.owner=auth.uid() and p.course_id=p_course and p.source_key=p_assignment
    and p_assignment ~ '^/mod/assign/view[.]php[?]id=[0-9]{1,12}$';
$$;

create function public.moodle_assignment_upload_action(p_course text,p_assignment text,p_id uuid,p_action text,p_filename text default null,p_size integer default null,p_digest text default null)
returns void language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); upload public.moodle_library_assignment_uploads;
begin
  if actor is null or p_id is null or p_assignment !~ '^/mod/assign/view[.]php[?]id=[0-9]{1,12}$' then
    raise exception 'Assignment unavailable' using errcode='42501';
  end if;
  perform 1 from public.moodle_library_pages where owner=actor and source_key=p_assignment and course_id=p_course
    and (submission_allowed is true or p_action='cancel') for update;
  if not found then raise exception 'Assignment unavailable for submissions' using errcode='42501'; end if;
  select * into upload from public.moodle_library_assignment_uploads where owner=actor and id=p_id;
  if upload.id is not null and upload.assignment_key<>p_assignment then
    raise exception 'Upload belongs to another assignment' using errcode='23505';
  end if;
  if p_action='reserve' then
    if p_filename is null or p_filename ~ '[[:cntrl:]/\\]' or btrim(p_filename) in ('','.','..')
        or octet_length(p_filename)>255 or p_size is null or p_size not between 1 and 10485760 or p_digest is null or p_digest !~ '^[a-f0-9]{64}$' then
      raise exception 'Invalid upload metadata' using errcode='22023';
    end if;
    if upload.id is null then
      insert into public.moodle_library_assignment_uploads(owner,id,assignment_key,filename,byte_size,sha256)
        values(actor,p_id,p_assignment,p_filename,p_size,p_digest);
    elsif upload.filename<>p_filename or upload.byte_size<>p_size or upload.sha256<>p_digest or upload.state not in ('pending','current') then
      raise exception 'Upload request changed' using errcode='23505';
    end if;
  elsif p_action='save' then
    if upload.state='current' then return; end if;
    if upload.state is distinct from 'pending' or not exists(select 1 from storage.objects o
      where o.bucket_id='moodle-assignment-files' and o.name=actor::text||'/'||p_id::text
        and o.metadata->>'size'=upload.byte_size::text) then
      raise exception 'Uploaded file is missing or incomplete' using errcode='22023';
    end if;
    update public.moodle_library_assignment_uploads set state='retired'
      where owner=actor and assignment_key=p_assignment and state='current';
    update public.moodle_library_assignment_uploads set state='current',saved_at=statement_timestamp()
      where owner=actor and id=p_id;
  elsif p_action='cancel' then
    update public.moodle_library_assignment_uploads set state='cancelled'
      where owner=actor and id=p_id and state='pending';
  else
    raise exception 'Unsupported upload action' using errcode='22023';
  end if;
end;
$$;
revoke all on function public.read_moodle_assignment_upload(text,text) from public,anon,authenticated;
revoke all on function public.moodle_assignment_upload_action(text,text,uuid,text,text,integer,text) from public,anon,authenticated;
grant execute on function public.read_moodle_assignment_upload(text,text) to authenticated;
grant execute on function public.moodle_assignment_upload_action(text,text,uuid,text,text,integer,text) to authenticated;
