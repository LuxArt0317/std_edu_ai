-- A file above the bucket object limit is saved as consecutive 10 MB objects.
alter table public.moodle_library_assets
  drop constraint moodle_library_assets_byte_size_check,
  add constraint moodle_library_assets_byte_size_check check (byte_size between 1 and 100000000);

alter policy moodle_library_asset_object_owner_read on storage.objects using (
  bucket_id = 'private-moodle-assets'
  and exists (
    select 1 from public.moodle_library_assets asset
    where asset.owner = (select auth.uid())
      and (
        (asset.byte_size <= 25000000 and asset.storage_path = storage.objects.name)
        or (
          asset.byte_size > 25000000
          and asset.storage_path = regexp_replace(storage.objects.name, '/part-[0-9]+$', '')
          and exists (
            select 1 from generate_series(0, (asset.byte_size - 1) / 10000000) as part(index)
            where asset.storage_path || '/part-' || part.index = storage.objects.name
          )
        )
      )
  )
);
