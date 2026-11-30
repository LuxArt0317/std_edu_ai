-- Owner-scoped copies of files referenced by imported Moodle course pages.
create table public.moodle_library_assets (
  owner uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  source_url text not null check (length(source_url) <= 4000 and source_url like 'https://dtm.stu.edu.tw/pluginfile.php/%'),
  filename text not null check (length(filename) between 1 and 255),
  sha256 text not null check (sha256 ~ '^[a-f0-9]{64}$'),
  byte_size integer not null check (byte_size between 1 and 25000000),
  storage_path text generated always as (owner::text || '/' || sha256) stored,
  primary key (owner, course_id, source_url),
  foreign key (owner, course_id) references public.moodle_library_courses(owner, id) on delete cascade
);
alter table public.moodle_library_assets enable row level security;
revoke all on public.moodle_library_assets from anon, authenticated;
grant select on public.moodle_library_assets to authenticated;
grant select, insert on public.moodle_library_assets to service_role;
create policy moodle_library_asset_owner_read on public.moodle_library_assets for select to authenticated
  using (owner = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('private-moodle-assets', 'private-moodle-assets', false, 25000000, array['application/octet-stream']);
create policy moodle_library_asset_object_owner_read on storage.objects for select to authenticated using (
  bucket_id = 'private-moodle-assets'
  and exists (
    select 1 from public.moodle_library_assets asset
    where asset.owner = (select auth.uid()) and asset.storage_path = storage.objects.name
  )
);
