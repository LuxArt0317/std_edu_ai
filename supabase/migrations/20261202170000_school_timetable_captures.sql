create table public.school_timetable_captures (
  owner uuid not null references auth.users(id) on delete cascade,
  academic_year integer not null check (academic_year between 100 and 200),
  semester text not null check (semester in ('一', '二', '暑')),
  phase text not null check (phase in ('初選', '加退選', '棄選', '暑一')),
  captured_at timestamptz not null,
  meetings jsonb not null check (jsonb_typeof(meetings) = 'array'),
  unscheduled jsonb not null check (jsonb_typeof(unscheduled) = 'array'),
  primary key (owner, academic_year, semester, phase)
);

alter table public.school_timetable_captures enable row level security;
revoke all on public.school_timetable_captures from public, anon, authenticated;
grant select on public.school_timetable_captures to authenticated;
grant select, insert, update, delete on public.school_timetable_captures to service_role;
create policy read_own_timetable_captures on public.school_timetable_captures
  for select to authenticated using (owner = (select auth.uid()));
