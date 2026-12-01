create table public.dtm_personal_calendar_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 160),
  description text not null default '' check (char_length(description) <= 2000),
  starts_taipei timestamp without time zone not null
    check (starts_taipei >= timestamp '2000-01-01' and starts_taipei < timestamp '2101-01-01'),
  ends_taipei timestamp without time zone
    check (ends_taipei > starts_taipei and ends_taipei < timestamp '2101-01-01'),
  updated_at timestamptz not null default now()
);
create index dtm_personal_events_owner_start_idx
  on public.dtm_personal_calendar_events (user_id, starts_taipei, id);
create trigger dtm_personal_events_updated_at
  before update on public.dtm_personal_calendar_events
  for each row execute function public.set_updated_at();
alter table public.dtm_personal_calendar_events enable row level security;
revoke all on public.dtm_personal_calendar_events from public, anon, authenticated;
grant select, delete on public.dtm_personal_calendar_events to authenticated;
grant insert (id, user_id, title, description, starts_taipei, ends_taipei) on public.dtm_personal_calendar_events to authenticated;
grant update (title, description, starts_taipei, ends_taipei) on public.dtm_personal_calendar_events to authenticated;
create policy dtm_personal_events_owner on public.dtm_personal_calendar_events for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
notify pgrst, 'reload schema';
