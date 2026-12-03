create table public.campus_chat_settings (
  id boolean primary key default true check (id),
  settings jsonb not null check (jsonb_typeof(settings) = 'object')
);
insert into public.campus_chat_settings(settings) values
  ('{"publicChat":false,"showModel":true,"showThinking":true,"model":"gpt-6.1-terra","thinking":"medium","workflow":"openai"}');
alter table public.campus_chat_settings enable row level security;
revoke all on public.campus_chat_settings from public, anon, authenticated;
grant select on public.campus_chat_settings to anon, authenticated;
grant update (settings) on public.campus_chat_settings to authenticated;
create policy public_read_campus_chat_settings on public.campus_chat_settings for select using (true);
create function public.is_campus_chat_google_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(lower(auth.jwt()->>'email') in (
    'luxart0317@gmail.com', 'winsonbaring10@gmail.com',
    'ralphjinkin@gmail.com', 'nemesioveliganioiii@gmail.com',
    'vingiovanni12345@gmail.com', 'condejericca@gmail.com'
  )
    and auth.jwt()->'amr' @> '[{"method":"oauth"}]'::jsonb
    and exists (
      select 1 from auth.identities
      where user_id = auth.uid() and provider = 'google'
        and lower(identity_data->>'email') = lower(auth.jwt()->>'email')
        and identity_data->>'email_verified' = 'true'
    )
    and not exists (
      select 1 from auth.identities
      where user_id = auth.uid() and provider not in ('google', 'email')
    ), false);
$$;
revoke all on function public.is_campus_chat_google_admin() from public, anon;
grant execute on function public.is_campus_chat_google_admin() to authenticated;
create policy google_admin_update_campus_chat_settings on public.campus_chat_settings
  for update to authenticated using ((select public.is_campus_chat_google_admin()))
  with check ((select public.is_campus_chat_google_admin()));
