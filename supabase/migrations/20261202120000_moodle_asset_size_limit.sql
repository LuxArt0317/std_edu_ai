-- Larger originals still use the existing private 10 MB objects.
alter table public.moodle_library_assets
  drop constraint moodle_library_assets_byte_size_check,
  add constraint moodle_library_assets_byte_size_check check (byte_size between 1 and 150000000);
