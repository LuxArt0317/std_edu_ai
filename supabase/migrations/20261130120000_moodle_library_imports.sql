-- Incremental captures only replace the specific pages supplied in the batch.
create function public.import_moodle_library(p_owner uuid, p_courses jsonb, p_pages jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  capture jsonb;
  page_key text;
  course_key text;
  page_data jsonb;
  imported_at timestamptz;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_owner::text));
  imported_at := pg_catalog.clock_timestamp();

  insert into public.moodle_library_courses (owner, id, title, term, code, instructor)
  select p_owner, id, title, term, code, instructor
  from pg_catalog.jsonb_to_recordset(p_courses)
    as r(id text, title text, term text, code text, instructor text)
  on conflict (owner, id) do update set
    title = excluded.title, term = excluded.term, code = excluded.code, instructor = excluded.instructor;

  for capture in select value from pg_catalog.jsonb_array_elements(p_pages)
  loop
    page_key := capture->>'source_key';
    page_data := capture->'payload';
    course_key := nullif(page_data->>'courseId', '');
    insert into public.moodle_library_pages (owner, source_key, course_id, title, body_text, payload, captured_at)
    values (p_owner, page_key, course_key, page_data->>'title', page_data->>'text', page_data, imported_at)
    on conflict (owner, source_key) do update set course_id = excluded.course_id,
      title = excluded.title, body_text = excluded.body_text, payload = excluded.payload,
      captured_at = excluded.captured_at
    where public.moodle_library_pages.payload is distinct from excluded.payload;

    if not found then
      continue;
    end if;

    delete from public.moodle_library_grade_rows where owner = p_owner and source_key = page_key;
    insert into public.moodle_library_grade_rows (owner, source_key, table_index, row_index, cells)
    select p_owner, page_key, t.ordinality - 1, r.ordinality - 1, r.cells
    from pg_catalog.jsonb_array_elements(page_data->'tables') with ordinality as t(rows, ordinality)
    cross join lateral pg_catalog.jsonb_array_elements(t.rows) with ordinality as r(cells, ordinality);

    if course_key is not null and page_key = '/course/view.php?id=' || course_key then
      delete from public.moodle_library_activities where owner = p_owner and course_id = course_key;
      insert into public.moodle_library_activities
        (owner, course_id, id, section, position, title, kind, description, availability, source_key)
      select p_owner, course_key, a.value->>'id', a.value->>'section', a.ordinality - 1,
        a.value->>'title', a.value->>'kind', a.value->>'description', a.value->>'availability',
        a.value->>'sourceKey'
      from pg_catalog.jsonb_array_elements(capture->'outline') with ordinality as a(value, ordinality);
    end if;
  end loop;

  return pg_catalog.jsonb_build_object('courses', pg_catalog.jsonb_array_length(p_courses),
    'pages', pg_catalog.jsonb_array_length(p_pages), 'importedAt', imported_at);
end
$$;

revoke all on function public.import_moodle_library(uuid, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.import_moodle_library(uuid, jsonb, jsonb) to service_role;
