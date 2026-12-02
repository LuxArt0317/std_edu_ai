-- Merge a historical owner-scoped capture without replacing equally recent or newer pages.
create function public.merge_moodle_capture(p_owner uuid, p_courses jsonb, p_pages jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  eligible jsonb;
  new_courses jsonb;
  receipt jsonb;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_owner::text));

  select coalesce(pg_catalog.jsonb_agg(c.value), '[]'::jsonb) into new_courses
  from pg_catalog.jsonb_array_elements(p_courses) c
  where not exists (
    select 1 from public.moodle_library_courses saved
    where saved.owner = p_owner and saved.id = c.value->>'id'
  );

  select coalesce(pg_catalog.jsonb_agg(p.value), '[]'::jsonb) into eligible
  from pg_catalog.jsonb_array_elements(p_pages) p
  where not exists (
    select 1 from public.moodle_library_pages saved
    where saved.owner = p_owner and saved.source_key = p.value->>'source_key'
      and (saved.captured_at >= (p.value->>'captured_at')::timestamptz
           or saved.payload = p.value->'payload')
  );

  receipt := public.import_moodle_library(p_owner, new_courses, eligible);
  update public.moodle_library_pages saved
    set captured_at = (p.value->>'captured_at')::timestamptz
    from pg_catalog.jsonb_array_elements(eligible) p
    where saved.owner = p_owner and saved.source_key = p.value->>'source_key';

  return receipt || pg_catalog.jsonb_build_object(
    'skippedPages', pg_catalog.jsonb_array_length(p_pages) - pg_catalog.jsonb_array_length(eligible)
  );
end
$$;

revoke all on function public.merge_moodle_capture(uuid, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.merge_moodle_capture(uuid, jsonb, jsonb) to service_role;
