# Local Moodle library

Owner-scoped SQLite storage for user-authorized DTM captures. Tables retain courses, pages, activities, literal grade rows and import batches. No authentication cookies, source session keys or university passwords are saved. Imports upsert transactionally and do not erase uncaptured pages. Source URLs are restricted; source content is rendered as text, not executable HTML.

Set `LOCAL_DTM_DATABASE` to an absolute private file path and `LOCAL_DTM_IMPORT_EMAIL` to the authorized importing Google account in the ignored local environment. Open `/dtm/import` while signed in; paste the capture JSON and import. Only the loopback development server exposes the import route, requires a same-origin POST and validates the Google bearer session. Hosted environments disable the library and cannot import. Back up the private database separately; it is not a Git asset.

`GET /api/affairs-data?scope=dtm-library` lists the caller's courses and coverage. Add `course_id`, `page_key` or `q` to read source pages. This is the same authenticated API available to the assistant. All SQL selections bind the verified caller ID; another user's rows are never returned. Missing captures remain unavailable. No enrollment, final-grade calculation, submission or download is inferred from activity listings.

## Assistant grade reads (Issue #111)

Normal library reads exclude the capture queue; only `view=coverage` returns pending import links. `view=grades` returns the compact course catalog with literal total, range, percentage, rank and local grade URL. The established DTM evidence reader now reads this owner-scoped source before its previous store when imported courses exist; explicit UUID report routes keep their original source. Imported overview evidence fits the16KB evidence budget for the47captured courses. Composition uses a compact record prompt and a35second/6000token budget bounded by the request deadline; the independent source verifier remains enabled.


The supplemental formatter explicitly validates imported grade payloads and local imported-course URLs separately from native local_demo reports. The complete47-course result, including evidence wrapper and URLs, is15,646bytes; the16KB bound applies to the whole result, not just the JSON source content.

## Focused course API (Issue #119)

The existing authenticated `scope=dtm-library` now supports:

- `view=courses&q=Operating%20Systems`: match owned title/code/instructor; optional exact `term`. Multiple matches remain visible for clarification. `courseUrl` opens the subject and `url` its grades. `gradeReportAvailable` distinguishes a missing report from a blank score.
- `view=grades&course_id=92665`: literal grade tables only, with the same grade URL used by the UI.
- `view=activities&course_id=92665`: ordered sections, materials, forums, assignments and quizzes; availability text is retained without inventing completion status. Fifty entries per page; follow `activityPage.nextOffset` using `offset`. Captured details link directly; uncaptured details link to their owning course with `detailAvailable=false`.

The planner uses the active imported-course URL and recent conversation to resolve broad follow-ups. It discovers named courses through this API; it must not infer a current term merely from lexical order. Broad grades may show available terms; singular requests with multiple genuine matches require a focused choice. All selectors retain verified-owner isolation. This is local-only until the private import is migrated to hosted storage; no extra enrollment, score, or material is fabricated.

An authenticated imported-course page seeds only its own bounded captured course content through the same API before dynamic planning. This avoids losing the meaning of “this subject” and does not authorize another account or preselect a grade answer. Guests never run this seed read.

When planning stops with useful evidence, the unified flow reserves composition and independent verification time instead of discarding those reads. A proposed clarification is checked against fresh evidence and recent referents before asking the user to repeat a detail.

The owner-scoped `view=assignments` projection joins course activities to captured submission pages. Missing or unrecognized status stays unknown. Dates and statuses describe the saved capture. The signed-in **My assignments** page and imported course **Assignments** tab use this projection, 25 records at a time, with links to the captured detail view.

For activity questions, `view=activities` accepts `kind` (assign, forum, page, quiz, url, workshop, resource, folder) together with course, term and text filters. It returns literal availability text, detail capture time, source URL, a local link, and coverage across the filtered results. Completion remains unknown in this projection. Assignment submission status is available separately under `view=assignments`.

The local capture contains course outlines and grade reports, four assignment detail pages, and sixteen link detail pages. It does not include quiz attempt, forum participation, or workshop submission detail pages. A listing, an availability note, or an empty local lookup cannot establish the corresponding student status.

`view=quizzes` lists owned imported quizzes with optional course, term, title and offset selectors. Recognized fields from a captured detail table include opening and closing time, attempts allowed and remaining, attempt status and released grade. Uncaptured or unrecognized fields are null. Public exam windows come from the academic calendar; a personal exam slot or seat requires separate course-specific evidence.

An activity with a captured outline link has an exact local activity route even if its detail page was not imported. The route offers the original university link only when it matches an activity in the signed-in owner’s course outline.

Hosted Moodle reads require `MOODLE_LIBRARY_BACKEND=postgres`. The API reads owner-scoped Supabase Postgres rows using the verified School Affairs session, and original files use the private asset bucket. Hosted deployments without the Postgres setting report the library as unavailable. SQLite is reserved for local import and development. Seed and verify the hosted data before promoting a release.

Use `view=assignments&period=earlier` to read owned earlier terms, sorted newest earlier term first. The newest recognized imported academic term is excluded. Uncaptured submissions remain unknown.

### Imported course participants

The signed-in Participants page reads the instructor name from the owned course metadata. The page also shows the current workspace account. A full university roster requires a separate authorized source import.

### Materials search

**My course materials** and each imported course’s **Resources** page use the owner-scoped materials projection. Search is applied to the selected scope and returns 50 results at a time. The list opens saved details locally and identifies uncaptured records with their university link.

### Course forums

The signed-in **Forums** index filters the owned course’s activity records by forum type. It opens each saved board and its imported discussions through the same course URLs. Search covers forum headings and course sections.

## Persistent Postgres migration

Migration `20261130100000_moodle_library.sql` creates owner-scoped course, activity, page and literal grade-row tables. The service-only seed function writes all four collections in one transaction and refuses a second seed for an initialized owner. Signed-in readers can only select rows owned by that account. Anonymous access and ordinary client writes are denied.

Run the read-only preflight with `node --env-file=/path/to/.env.local scripts/seed-moodle-library.mjs` or supply the path to a trusted single-owner SQLite capture. It validates record shape and prints aggregate counts without displaying identifiers or source text. The explicit `--apply` flag sends the validated rows to the configured Supabase project after the migration is in place. Keep the credentials server-side. The seed command verifies inserted counts. Migration `20261130110000_moodle_library_reads.sql` adds the authenticated read RPC. After both migrations and a verified seed, set `MOODLE_LIBRARY_BACKEND=postgres` on the server to route the existing page and assistant readers through Postgres. The RPC uses the caller’s regular JWT and owner policies. Keep the setting disabled until migration and data checks pass. The default production backend continues to use the current private SQLite object during the transition.

An isolated Postgres replay of the trusted local seed matched the SQLite API output for 12 queries covering default overview, coverage, grades, course discovery, course and exact activity details, current and historical assignment lists, quizzes, activities, material pagination and search. Anonymous RPC access was denied and the unrelated subject saw no pages. Production cutover and the outstanding content audit remain pending.

Migration `20261130120000_moodle_library_imports.sql` lets the existing loopback importer add newly captured content after the first seed. With `MOODLE_LIBRARY_BACKEND=postgres`, the same authorized importer writes to Postgres, using the server service credential in the verified account’s Supabase project. A batch updates only its supplied pages and course metadata. Activity rows are replaced only for a course outline supplied in the batch. Identical page replays keep the existing capture timestamp. The public application has no import endpoint. Isolated Postgres tests confirmed incremental readback, missing-detail count changes, retry behavior, permissions and atomic rollback.

## Functional coverage audit

The local source on 30 November 2026 contained 47 course records, 116 captured pages, 694 listed activities and 383 literal table rows. The listing categories were 158 assignments, 90 forums, 40 pages, 7 quizzes, 398 URL activities and 1 workshop. The outline-to-detail join found 659 distinct unresolved source links. This is a lower bound on missing content within the available account, not a count of every university page.

For a complete migration, verify each discovered activity destination, its title and body, linked resources and role-specific status. Track inaccessible, unsupported, and externally hosted content separately. Assignment submission and feedback, quiz attempts, forum participation, workshop submissions, grade views, course browsing, and download authorization require their own end-to-end checks. Published local actions need the corresponding local records, permissions, persistence and audit trail. A page existing in the outline is only discovery evidence.

### Completed quiz reviews

An owned quiz activity can carry a structured completed attempt review. Open **Review completed attempt** on the quiz page to see its saved summary, questions, responses and feedback. Privately imported PNG question images display inline after an authenticated Storage read. The file control still provides a download. Images with only a source link still open in university Moodle. This view reads the existing quiz record under the same owner policy. Starting or submitting a new attempt remains a separate workflow.

### Workshop planner

The captured workshop details render the five source phases, the phase marked current at capture, project instructions, and the observed link to the student submission. When the source stopped at a submission error, the page reports that the summary is unavailable. The course page does not infer submission or peer assessment permissions from the planner.

**My quizzes** and each imported course’s **Quizzes** page use the owner-scoped quiz projection. The list distinguishes a saved detail from an unlinked activity and shows explicit opening and closing times, attempt status and scores when captured. An explicitly saved completed attempt has its own review link and score. Availability conditions are signposted without quoting source identity restrictions.

Migration `20261130180000_moodle_library_quiz_review_summary.sql` exposes only the saved summary alongside the quiz index tables. The owner reads questions, responses and feedback from the dedicated review route. Imported detail controls follow the selected Traditional Chinese or English interface. Saved material text, statuses and scores remain as captured.

### Original files linked from Drive

Migration `20261201100000_moodle_drive_pdfs.sql` adds exact, query-free Google Drive PDF preview URLs to the private asset index. The import utility accepts the downloader's existing file after checking its file type, the matching link in the stored course page and the explicitly configured owner email. The owner uses the existing **Save file** control on the Moodle activity. Every activity that points to the same exact URL within the course uses the same stored file. Migration `20261201110000_moodle_drive_csv.sql` also permits UTF-8 CSV datasets using the same owner checks.

Migration `20261201120000_moodle_slides_files.sql` extends the asset index to verified PowerPoint exports from linked Google Slides. The PDF text extraction remains separately available in the course activity’s slide view.

Migration `20261201130000_moodle_drive_documents.sql` preserves verified
original OpenDocument text files linked from Drive. The activity displays
extracted text and uses the same private download control for the file.

Migration `20261201140000_moodle_drive_presentations.sql` allows private
storage of original Drive PowerPoint files. Activity details retain the
linked file and extracted slide text separately.

Migration `20261201150000_moodle_drive_archives.sql` accepts ZIP files from exact Google Drive preview links. The publisher checks the archive signature and central directory before upload. The existing owner-only file control serves the original archive as an attachment.

Migration `20261201160000_moodle_legacy_powerpoint.sql` also accepts legacy `.ppt` attachments from verified Drive preview links. The publisher uses the compound-file signature and the operating system's file-type identification. Saved originals are offered as downloads through the owner-only file control.

Migration `20261201170000_moodle_large_assets.sql` preserves original private files up to 100 MB. Files up to 25 MB keep their existing storage path. Larger originals are uploaded in ordered 10 MB parts, read back and verified before a database row makes them available. The signed-in browser assembles the parts, verifies the complete SHA-256, and offers the original filename. The private bucket's per-object limit and the owner-only access rule still apply.

Migration `20261201180000_moodle_sql_and_jpeg_assets.sql` accepts SQL teaching attachments and JPEG guides from verified Drive preview links. The publisher checks SQL text encoding and JPEG file type. SQL files are served as original downloads with the existing owner-only access control.

The assignment and quiz readers accept an optional YYYY-MM period. They filter on explicit dates in Taipei wall time and paginate matching activity records separately. Existing requests and the earlier-assignment period retain their original pagination. Dates that the source did not record are omitted from the calendar.

In SQLite development mode, the imported course reads saved file metadata from the owner-scoped staging table. Course activity downloads reuse the verified School Affairs session and return the original stored bytes as an attachment. Hosted Moodle storage continues to use its existing private bucket.

Assignment reads include visible Moodle listings without clickable source pages. These retain the literal availability note and unknown submission status. A course-outline cutoff is not treated as a confirmed assignment deadline.

Migration `20261202120000_moodle_asset_size_limit.sql` raises the file limit to 150 MB using the existing 10 MB private parts. Apply it before publishing files above 100 MB.

Use `view=assets&course_id=…&page_key=…` to list saved files referenced by one owned activity. The assistant tool returns that local activity link alongside each file name and size.

File lookup also accepts `q` for a case-insensitive filename substring within the selected course or activity.

Materials search also matches filenames of saved files linked from an activity. Results open the activity and retain existing pagination. Hosted support requires migration `20261202150000_moodle_material_filename_search.sql`.

Unlinked assignment and quiz listings can return an outlineUrl pointing to their entry in the saved course outline. This link does not indicate an available activity detail or recorded status.

Run `node scripts/publish-staged-moodle-assets.mjs` with `LOCAL_DTM_DATABASE` for a private transfer inventory. The default is offline. After the hosted pages exist, the explicit `--apply` option uses the existing staged publisher to verify the destination account and copy each asset. If a transfer stops, rerun it after diagnosing the failed file. The publisher reuses verified storage objects.

The seed command requires `MOODLE_CAPTURE_OWNER_EMAIL` in apply mode and verifies that the deployment project account for the capture UUID has that email. The offline dry run requires no cloud credentials. Use the incremental importer for an initialized account.

For an initialized account, `node scripts/seed-moodle-library.mjs --merge` uses the service-only merge migration. It preserves existing course metadata and skips identical, equally recent or newer pages. It reports merged and skipped page counts. Use the offline dry run to validate the capture first.

Use `--require-files` with the local coverage audit to return a nonzero status when known file references are unresolved. This check covers the captured inventory only.

The default Hosted OpenAI workflow exposes dedicated read tools for materials, activities, assignments, quizzes, and saved files. These tools fix the Moodle library scope and call the existing authenticated API. Other workflows keep their existing tools.

The Hosted timetable tool reads teacher names from the owner’s saved Moodle course metadata and meeting days, times, rooms, and instructors from verified School Affairs sections. Each source reports its availability separately.

The Hosted tool `get_my_official_timetable` reads owner-scoped School Affairs captures by Taiwan academic year, semester, and selection phase. Each capture retains the selection phase, capture time, exact periods and unscheduled courses. Local reads use the private Moodle SQLite database. Hosted reads require the timetable migration and privately imported records in Postgres.
