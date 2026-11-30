-- Persistent owner-scoped storage for imported Moodle source data.
create table public.moodle_library_courses (
  owner uuid not null references auth.users(id) on delete cascade,
  id text not null check (id ~ '^[0-9]{1,12}$'),
  title text not null,
  term text not null,
  code text not null,
  instructor text not null,
  primary key (owner, id)
);

create table public.moodle_library_pages (
  owner uuid not null references auth.users(id) on delete cascade,
  source_key text not null check (source_key like '/%'),
  course_id text,
  title text not null,
  body_text text not null,
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  captured_at timestamptz not null,
  primary key (owner, source_key),
  foreign key (owner, course_id) references public.moodle_library_courses(owner, id) on delete cascade
);
create index moodle_library_pages_course_idx on public.moodle_library_pages(owner, course_id, source_key);

create table public.moodle_library_activities (
  owner uuid not null,
  course_id text not null,
  id text not null check (id ~ '^module-[0-9]{1,12}$'),
  section text not null,
  position integer not null check (position >= 0),
  title text not null,
  kind text not null,
  description text not null,
  availability text not null,
  source_key text,
  primary key (owner, course_id, id),
  foreign key (owner, course_id) references public.moodle_library_courses(owner, id) on delete cascade
);
create index moodle_library_activities_source_idx on public.moodle_library_activities(owner, course_id, source_key);

create table public.moodle_library_grade_rows (
  owner uuid not null,
  source_key text not null,
  table_index integer not null check (table_index >= 0),
  row_index integer not null check (row_index >= 0),
  cells jsonb not null check (jsonb_typeof(cells) = 'array'),
  primary key (owner, source_key, table_index, row_index),
  foreign key (owner, source_key) references public.moodle_library_pages(owner, source_key) on delete cascade
);

do $$
declare relation text;
begin
  foreach relation in array array[
    'moodle_library_courses', 'moodle_library_pages',
    'moodle_library_activities', 'moodle_library_grade_rows'
  ] loop
    execute format('alter table public.%I enable row level security', relation);
    execute format('revoke all on public.%I from public, anon, authenticated', relation);
    execute format('grant select on public.%I to authenticated', relation);
    execute format('grant select, insert, update, delete on public.%I to service_role', relation);
    execute format('create policy moodle_library_read_owned on public.%I for select to authenticated using ((select auth.uid()) = owner)', relation);
  end loop;
end
$$;

-- Transactional first import. A different later capture requires an explicit
-- reconciliation path so an old seed cannot replace newer live edits.
create function public.seed_moodle_library(p_owner uuid, p_seed jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  inserted jsonb;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_owner::text));
  if exists (select 1 from public.moodle_library_courses where owner = p_owner)
      or exists (select 1 from public.moodle_library_pages where owner = p_owner) then
    raise exception 'Moodle library already initialized for this owner';
  end if;

  insert into public.moodle_library_courses (owner, id, title, term, code, instructor)
  select p_owner, id, title, term, code, instructor
  from pg_catalog.jsonb_to_recordset(p_seed->'courses')
    as r(id text, title text, term text, code text, instructor text);

  insert into public.moodle_library_pages (owner, source_key, course_id, title, body_text, payload, captured_at)
  select p_owner, source_key, course_id, title, body_text, payload, captured_at
  from pg_catalog.jsonb_to_recordset(p_seed->'pages')
    as r(source_key text, course_id text, title text, body_text text, payload jsonb, captured_at timestamptz);

  insert into public.moodle_library_activities (owner, course_id, id, section, position, title, kind, description, availability, source_key)
  select p_owner, course_id, id, section, position, title, kind, description, availability, source_key
  from pg_catalog.jsonb_to_recordset(p_seed->'activities')
    as r(course_id text, id text, section text, position integer, title text, kind text, description text, availability text, source_key text);

  insert into public.moodle_library_grade_rows (owner, source_key, table_index, row_index, cells)
  select p_owner, source_key, table_index, row_index, cells
  from pg_catalog.jsonb_to_recordset(p_seed->'grade_rows')
    as r(source_key text, table_index integer, row_index integer, cells jsonb);

  select pg_catalog.jsonb_build_object(
    'courses', (select count(*) from public.moodle_library_courses where owner = p_owner),
    'pages', (select count(*) from public.moodle_library_pages where owner = p_owner),
    'activities', (select count(*) from public.moodle_library_activities where owner = p_owner),
    'grade_rows', (select count(*) from public.moodle_library_grade_rows where owner = p_owner)
  ) into inserted;
  return inserted;
end
$$;

revoke all on function public.seed_moodle_library(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.seed_moodle_library(uuid, jsonb) to service_role;
