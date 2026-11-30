-- Store original PDFs referenced by an owned Moodle activity's Drive preview.
-- Keep existing attachment URLs and all file ownership policies in place.
alter table public.moodle_library_assets
  drop constraint moodle_library_assets_source_url_check,
  add constraint moodle_library_assets_source_url_check check (
    length(source_url) <= 4000
    and (
      source_url like 'https://dtm.stu.edu.tw/pluginfile.php/%'
      or (
        source_url ~ '^https://drive[.]google[.]com/file/d/[A-Za-z0-9_-]{10,200}/preview$'
        and filename ~* '[.]pdf$'
      )
    )
  );
