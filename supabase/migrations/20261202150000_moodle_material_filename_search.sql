-- Match saved material activities by their owner-scoped attachment filenames.
create or replace function public.read_moodle_library(p_view text, p_course text, p_page text, p_terms text[])
returns jsonb language sql stable security invoker set search_path = '' as $$
with caller as (select auth.uid() as owner),
courses as (
  select c.id, c.title, c.term, c.code, c.instructor
  from public.moodle_library_courses c join caller u on c.owner = u.owner
  where p_course is null or c.id = p_course
),
pages as (
  select case when p_view = 'page-media' and p_page is not null then p.payload else p.payload - 'inlineImages' end as payload,
    p.captured_at from public.moodle_library_pages p
  join caller u on p.owner = u.owner
  where (p_course is null or p.course_id = p_course)
    and (p_view = 'content-v2' or p.source_key not like '/mod/forum/discuss.php?%')
    and p_view not in ('courses', 'activities', 'materials', 'assignments', 'quizzes')
    and case when p_page is not null then p.source_key = p_page
      when p_course is not null then true
      else exists (select 1 from unnest(p_terms) term
        where strpos(lower(p.title), lower(term)) > 0 or strpos(lower(p.body_text), lower(term)) > 0)
    end
  order by p.source_key limit case when p_course is not null then 150 else 25 end
),
activities as (
  select a.id, a.course_id as "courseId", a.title, a.section, a.position, a.kind, a.description,
    a.availability, a.source_key as "sourceKey", p.source_key as "capturedKey", p.captured_at as "capturedAt",
    case when p.source_key is not null and p_view in ('assignments', 'quizzes') then
      jsonb_build_object('tables', p.payload->'tables') ||
      case when p_view = 'quizzes' and jsonb_typeof(p.payload #> '{quizReview,summary}') = 'array'
        then jsonb_build_object('quizReview', jsonb_build_object('summary', p.payload #> '{quizReview,summary}'))
        else '{}'::jsonb end
    end as payload,
    case when p_view = 'materials' and cardinality(p_terms) > 0 then array(
      select f.filename from jsonb_array_elements(coalesce(p.payload->'links', '[]'::jsonb)) as link(value)
      join public.moodle_library_assets f on f.owner = u.owner and f.course_id = a.course_id
        and f.source_url = link.value->>'url'
    ) end as "savedFilenames"
  from public.moodle_library_activities a join caller u on a.owner = u.owner
  join courses c on c.id = a.course_id
  left join public.moodle_library_pages p on p.owner = u.owner and p.course_id = a.course_id and p.source_key = a.source_key
  where case p_view when 'assignments' then a.kind = 'assign' or a.source_key like '/mod/assign/view.php?%'
    when 'quizzes' then a.kind = 'quiz' or a.source_key like '/mod/quiz/view.php?%'
    when 'coverage' then a.source_key is not null and p.source_key is null
    else p_view in ('activities', 'materials') end
),
grades as (
  select p.course_id, (select g.cells from public.moodle_library_grade_rows g
    where g.owner = p.owner and g.source_key = p.source_key and g.cells->>0 = '課程總分'
    order by g.table_index, g.row_index limit 1) as cells
  from public.moodle_library_pages p join caller u on p.owner = u.owner
  join courses c on c.id = p.course_id
  where p.source_key like '/grade/report/user/%'
  order by p.course_id, p.source_key
)
select jsonb_build_object(
  'courses', coalesce((select jsonb_agg(c order by c.term desc, c.id) from courses c), '[]'),
  'pages', coalesce((select jsonb_agg(p) from pages p), '[]'),
  'activities', coalesce((select jsonb_agg(a order by a."courseId", a.position) from activities a), '[]'),
  'grades', coalesce((select jsonb_agg(g) from grades g), '[]'),
  'counts', (select jsonb_build_object(
    'pages', (select count(*) from public.moodle_library_pages where owner = u.owner),
    'activities', (select count(*) from public.moodle_library_activities where owner = u.owner),
    'gradeRows', (select count(*) from public.moodle_library_grade_rows where owner = u.owner)
  ) from caller u)
);
$$;

revoke all on function public.read_moodle_library(text, text, text, text[]) from public, anon, authenticated;
grant execute on function public.read_moodle_library(text, text, text, text[]) to authenticated;
