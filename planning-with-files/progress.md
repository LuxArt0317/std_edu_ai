# Progress

## Issue #108
Unified discovery is implemented locally. See current_state.md and archive/progress_2026-11-26-unified-discovery.md for verification and handoff. Production unchanged.
- Actual HTTP checks passed: unseen commencement paraphrase and laptop-online question both used discovery and independently verified sources. Anonymous forged account returned login only.

## Issue #109
- Traced premature completion to website-only coverage review. Added read-only operation/scope recovery, canonical duplicate detection and unresolved-coverage replanning.
- Live browser confirmed separate blank/unavailable DTM report and existing released assessment storage. Added narrow caller-owned assessment API without DB changes; signed-in answer then returned a stored score.
-36focused tests and18verifier/native regressions pass; types/import/packaging pass. Restarted local server only.

[Issue #110] Inspected signed-in original DTM through Codex browser; captured all47ownedcourses/694activity listings and47literal grade reports, plus20activity detail pages. Imported114pages into private owner-scoped SQLite through authenticated local browser UI; verified Saved47coursesand114pages. Built local-only importer, database-backed capture queue, existing-shell course/grade rendering, and authenticated assistant read scope. Browser transport closed during later batch; unsaved batch lost,661details remain and final rendered parity is blocked. No deployment or production database writes. Planning skill paths remain absent; existing monolithic planning followed.

[Issue #111] Fixed imported/legacy grade reader disconnect and removed capture queue from normal answers. Verified actual47course projection,33focused tests and a liveGPT6.1Sol answer plus independent source audit. Preserved guest boundary, source-specific UUID routes and literal score/percentage distinctions. Restarted local only; browser end-to-end replay remains unverified.

[Issue #112] Added immediate English/Chinese request receipts, persisted acknowledgment independently of final content, moved shared activity above final answer and collapsed it by default. User expansion survives progress and completion. Actual Codex browser confirmed immediate receipt, expandable live steps and final reply ordering; first run was interrupted by build HMR and was repeated. SSR verified draft suppression/order; authenticated persistence2checks, timeline3checks,24focused backend checks and76supplemental regressions pass, plus types/import/packaging. Browser end-to-end also exposed Issue111 whole-envelope17,065byte overflow and local_demo-only formatter; repaired explicit imported-grade validation and compacted complete47course envelope to15,646bytes. No deployment.

[Issue #113] Added220ms measured-height expand/collapse to native activity details using Web Animations. Cancellation supports rapid reversal; reduced-motion/no-animation support toggles immediately; unmount cancels motion. Local Codex browser verified closing retains open semantics while height animates, settles closed, keyboard Enter expands from69.8px to390.4px and restores natural overflow. TypeScript/oxlint/diff checks pass. Local only; no model calls/deployment.

[Issue #114] Replaced static receipt selector with separate model-written commentary requests on10second ticks; bounded persisted updates, no overlap, abort/late/duplicate protection. Added rate/input limits and separate interim checker rejecting factual answers/identity/access claims/retractions. Browser replay verified varied final identity answers and context-aware are-you-sure confirmation; it caught initial interim contradictions, corrected with tighter prompt plus independent commentary check. Live post-check progress note returned200 and described only reported record-read/verifying status.8focused API and7identity/timeline tests,types,321file import lint,14route catalog lint and JS-only packaging pass. Model latency can skip/delay commentary; no main-answer blocking or deployment. User memory question answered: recent context and saved chats exist; dedicated cross-chat long-term conversational memory is not implemented.

2026-11-27 #115: Inspected context clipping (24 messages/64KB), added local browser memory at shared dispatcher, protected historical provenance and owner scopes, documented commands/limits. Verified three focused tests, TypeScript build and import lint. No production deployment or infrastructure mutation.

2026-11-27 #115: Prepared hosted memory storage and wired verified account handler; disabled signed-in browser memory path. Added migration, service-only writes, generation-fenced erase, evaluator exclusion and build memory-test gate. Tested disposable isolated-network PostgreSQL; no hosted database writes. Staging/cross-device acceptance remains pending.

2026-11-27 #116: Replaced commentary heartbeat with meaningful-event policy, queued turns and clarification signal. Verified queue removal/autodispatch in Codex browser. User then requested no steering; removed all steering code and controls, retaining noninterrupting queue. Added clarification queued-item reply choice. Local only.

2026-11-27 #117: User authorized GitHub production release. Loaded shared registry/client targets and verified live Vercel CLI identity. Applied four pending migrations atomically (learning support, leave draft, API reviews, memory); live schema179migrations/213tables/213RLS. Scheduled database memory purge daily18:23UTC. Set production unified discovery/memory/API flags and Sol answer/Terra reviewer/planner models. Live rollback-only memory owner isolation/clear fencing passed and fixture absent after rollback. Full release checks caught stale auth mocks plus native/public dispatch precedence bugs; repaired before publishing. Release still awaiting exact GitHub build/promotion and live browser acceptance.

2026-11-27 #117 GitHub clean-checkout validation found website indexing ran before external school assets were hydrated. Added asset preparation to pretest; local cached assets had masked the ordering issue. Production artifact remains unchanged while the corrected pipeline reruns.

2026-11-27 #117: Verified project Fluid compute enabled and current Vercel duration contract. Raised assistant/evaluation entrypoint caps120s and set server-owned work budget115s so production can use the same bounded90s discovery loop as local without a60s platform cutoff.

2026-11-27 #117: Production-readiness check found normal server citation links are often site-relative. Canonicalized verified relative memory sources to stu.best and added regression coverage, preventing silently empty memory admission for normal account replies.

2026-11-27 #117: Final clean-checkout CI completed API suite with one stale60s config assertion; browser accessibility/all394copied pages passed, then the assistant test used the old sign-in link label. Updated both contracts to120s and the current signed-out link while retaining runtime import isolation and actual navigation assertions. No runtime gate was removed.

2026-11-27 #117: Both GitHub jobs passed on1443b1c9. Vercel's additional function compiler exposed a payment-history union guard that depended on strictNullChecks. Replaced it with a structural discriminator and added the builder-compatible compiler pass to typecheck:api so the mismatch is caught before future deployment. No behavior or permission change.

## Production deployment verified — 2026-11-27 (Issue #117)
GitHub PR #118 merged as 9f939e001df2bc9d75f31d065df5e2fbc335610c. Vercel production deployment dpl_ASgfRFjjmkRUvnuAj74Dbu4WQMxT is READY; stu.best/release.json matches that exact revision. Main Quality run45876039810 and candidate run45875106948 passed. Five public routes returned200; anonymous private assistant/data requests returned401 and guest grades requested sign-in without records. Signed-in Codex browser verified immediate receipt, sequential queued contextual follow-up, private conversation persistence, and two memory snapshots across new chat/reload.
Remaining acceptance limitation: historical recall question returned an unnecessarily broad current account-profile response instead of recalling the earlier confirmation. Memory storage is verified; useful historical recall is NOT fully accepted. Track correction under #115; #117 remains open for this acceptance gap. The local47course Moodle SQLite import is not deployed or migrated. No steering implemented.

2026-11-28 #119: Added focused course/term/grade/activity reads to existing authenticated Moodle API, exact UI links, missing-report flags, pagination and context-aware planner guidance. Twelve contract/security/discovery tests passed; API and frontend types plus catalog/runtime lint passed. Linter caught oversized operation description; shortened within existing1500character limit. Local server restarted, anonymous read401; signed-in UI acceptance pending. No cloud data or deployment changes.

2026-11-28 #119 final local acceptance:53focused API/security/grade/discovery tests pass; API dual compiler modes, frontend types,322file import lint and14route catalog lint pass. Anonymous local grade/activity APIs401. Actual signed-in Codex browser asked “Show the grades for the subject I have open”: identified Operating Systems and literal report cells, gave exact course grade URL, verified once. Follow-up “Where is that report?” returned the same course-specific URL without requesting the subject again; opened destination and matched literal cells. Source-link admission now includes safe named local URLs returned by records, rejects external/credential links. Planning preserves retrieved evidence for final composition/audit; clarification necessity uses existing context. Earlier attempts exposed fallback/evidence-loss and missing link admission; corrected before final acceptance. No production deployment, cloud migration, invented scores, or steering. Local server5173 is running. Uncaptured source pages/materials/threads still require import.

2026-11-28 #120: added pure academic provenance filter for dynamic tools and persisted views; removed sample enrollments/grades/assignments/Moodle courses at snapshot projection and released-assessment projection.15focused tests passed; types checked; local restart pending. No cloud mutation.

2026-11-28 #120 final:31focused checks pass (16policy/tool/library/grade and15overview); app/API types pass,323file import lint passes. Local grade page200, unauthenticated library401. Overview contract now expects sample enrollments excluded while retaining personal DTM course rows. Database seed rows remain preserved; they are no longer student academic evidence or restored subject tables. Local5173 restarted; no push/deploy.

2026-11-28 #121: Added semantic social-conversation routing before signed-in identity/discovery and guest lookup completion. User self-reports and recent conversational recalls are attributed to what the user shared; no record query/verification badge, no permanent-memory claim. Mixed/current school data still routes to actual tools. Shared renderer omits temporary acknowledgment after completed social reply. Five focused conversation/privacy tests, API dual compiler checks, frontend types,324file import lint and14route compile pass. Live chosen-model trial acknowledged a synthetic family/country introduction and recalled it; actual local guest HTTP200 returned conversation grounding, empty activity, no verification, followed by correct attributed recall. A grades request remained lookup mode. Local5173 restarted. No production deploy or personal memory write/migration.

2026-11-28 #122: Added shared semester-grouped Moodle course/grade UI, compact literal totals/ranges/percentages, exact report links, chronological collapsible terms (ungraded terms initially collapsed), full-answer disclosure and safe navigation. Source-only adapter matches named answer subjects to retrieved records; marks are never extracted from model prose. Both dynamic and established verified grade replies supported. Saved browser/server views retain60course rows. Installed remark-gfm (npm audit0vulnerabilities), added conservative collapsed-table repair; actual existing saved user answer now renders a real accessible table.18focused source/discovery/persistence/repair tests, API dual types, frontend types and325file runtime import lint passed. Actual-component browser visual check used21owned stored courses across2terms and showed aligned grade fields. Broad year112 model replay failed/timed out before a structured result; full broad-query generation acceptance is not claimed. Private preview server/tab disposed; local5173 restarted. No deployment.

2026-11-28 #123 release verification: full API2183and unit548passed after updating obsolete sample-row fixtures. Broader evaluation replay caught direct timetable sample leak; reader now filters temporary enrollments after ownership/pagination validation. Frozen transcript gold remains unchanged; replay now explicitly records its retired sample expectations as failures, while asserting no sample codes returned. Context/coaching/repair fixtures use verified-source academic records.65focused cases passed before added direct exclusion assertion. GitHub PR124 pending rerun; production unchanged.

## Production verified — 2026-11-28 [Issue #123]
PR #124 merged as e8444d28c05f1a01c9c870a4f814a514147e57c8. Vercel dpl_6DxGHZvi4GfMUULghRdtgTsVaD2G READY; stu.best/release.json matches exactly. PR Quality46083592668 and main Quality46084143060 succeeded. Local API2184/unit548/evaluation1686pass22external-gatedskip; build and JS-only runtime packaging passed. Five public routes200, anonymous private data/assistant401. Production conversational introduction and contextual follow-up200 with no record activity or verification badge. Signed-in Codex browser rendered School Affairs and chat shell successfully. No migrations or private local Moodle SQLite upload; existing hosted data remains unchanged. Historical recall and full broad-query generation limitations remain open.

- #125: Added validated source redirects for uncopied mirror pages. All eight mirror tests and TypeScript checks passed.

- #126: Added public web search routing for explicit requests and separate feedback service error messages. Pending live release verification.

- #126: Added contextual intent routing ahead of campus discovery. Local verification only.

- #127: Shared Shu-Te reference context across model calls. Focused tests passed and the local server was restarted.

- #128: Prefer verified service destinations and group citations by URL in shared chat display. Local only.

- #129: Added owner-scoped Moodle assignment status projection and chatbot lookup. Local capture verifies 149 assignments, four known statuses, and 145 unknown.

- #130: Audited imported activity coverage and School Affairs status scopes. Added activity filters and coverage plus assistant discovery hints. Hosted release and authenticated chat replay pending.

- #131: Added owner-scoped quiz detail lookup and exam evidence guidance. 26 focused tests and API type checks passed. Personal exam schedules and live quiz details need source records.

- #132: Chat picker shows last-updated timestamps and sorts newest first. Local only.

- #133: Improved the conversation menu and generate topic labels from the first question. Local only.

- #134: Verified exact Moodle material lookup for course 81787 and added source fallback for uncaptured content. Local only.

- #135: Private production snapshot uploaded and readback verified. 47 courses and 114 pages, anonymous access denied. GitHub release verification pending.

- #136: Fixed cross-course material lookup and records follow-ups. Verified both Bouncing Ball turns against the local import. Cloud work paused.

- #139: Fixed narrow Student Leave and assistant layouts. Verified with a signed-in browser fixture at 320, 390, and 768px. Local only.

- #140: Replayed the Windows Wi-Fi follow-ups locally. They reused captured evidence without web search. The official Windows detail page returned 403 in automated verification.

- #141: Added the official school news endpoint and chat routing. Local API replay returned dated direct links using the explicit snapshot fallback because the upstream timed out.

- #143: Local evidence reuse and weekly checklist implemented. Verified local HTTP reuse, signed-out handoff, fixture checklist, and exact-query reuse. No deployment.

- #146: Implemented local compound routing, assignment fallback and activity cleanup. Guest HTTP and signed-in browser fixture replay verified. No deployment.

- #147: Added the signed-in seven-turn conversation replay to local Answer Lab. Verified ordered history and visible reference turns. No deployment.

- #152: Added bounded semantic planning for independent and dependent reads. Live planning and scoped fixture checks passed locally. No deployment.


- #156 Prepared the assistant release candidate and enabled hosted replay seeding.

- Issue #156: PR #157 packages the cloud release and hosted Evaluation Lab replay. The first Vercel Preview built. The full assistant evaluation still has 29 failing assertions after the routing fix, so production remains at 7b1de3b.

- #158: Use Moodle in campus assistant replies, preserving source URLs and internal identifiers.

- #159: Fixed mixed public lookups and transcript comparisons. Replayed the reported prompt with controlled sources. Production was not changed.

- #159 follow-up: Keep public source leads visible alongside successfully retrieved transcript rows when comparison is unavailable.

- #159: Added Moodle fallback for general grade questions. Verified 16 local dispatcher and database checks, including empty and failed transcript reads and guest isolation.

- #159: Grade-history fallback now branches to Moodle and released assessments in parallel. 33 local checks passed.

- #160: Added alternate discovery branches and preserved partial evidence across general, assignment, and public lookups. 50 focused local checks passed.

- #161: Retry follow-ups now resume the preceding mixed request and reuse completed branches within the same account and chat. 35 focused checks passed.

- #161 follow-up: Replayed the longer retry wording and a prior failed retry. Broad grade-history clauses use the fallback graph even if planned as generic account reads.

- #162: Added circular chat-history usage indicator with exact message and UTF-8 byte limits.

- #161: Replayed the reported comparison retry with an empty transcript and usable Moodle totals. Confirmed the comparison receives those totals and the reused public evidence.

- #161 regression review: Before and after the comparison routing change, 1,654 evaluation cases passed, 32 failed with identical test names, and 22 skipped. Added scope regression coverage for unrelated questions.

- #164: Route Moodle material inventory questions to the private imported source with qualified coverage and direct links. Local implementation pending deployment.

- #165: General discovery now checks an alternate authorized read after an empty view, including when planning stops. Verified Moodle materials, quizzes, tuition receipts, and existing grade coverage locally.

- #189: Added the Hosted default and required server-side session checks. Verified four anonymous route variants returned HTTP 401, an invalid token was rejected, and a valid fixture passed bounded conversation context to Hosted Agents. Live provider answered an identity smoke question.

- #189: Signed-in browser sent a short identity question through the default Hosted workflow. A separate guest browser origin had zero composers and the login return link. Confirmed 401 on both chat workflows, public research chat and commentary. Ran eight focused tests and JavaScript-only packaging checks.

- #189: Removed the workflow switch and routed all live chatbot endpoints and Answer Lab to Hosted Agents, including image processing. Updated the accessibility suite to verify both the guest gate and the authenticated chat UI.

- #191: Verified 43 Hosted tool calls in a model fixture and 51 saved messages in PostgreSQL. The migration retains owner and version checks. Production-specific database plan could not run with the locally available environment because it lacks the database connection or service key.

- #191: Read-only production dry run confirmed the client database and selected only migration 20261201090000. Verified the existing conversation check and protected save procedure match the migration prerequisites.

- #193: Live homepage lacked icon declarations while the standard ICO URL served HTML. Added the existing crest links at mirror render time and a 32px ICO fallback. Verified 394 rendered pages, binary signatures and SPA rewrite exclusion.

- #195: A live development-key GPT-6.1 Terra Hosted session returned HTTP 201 and completed a turn. Eight focused tests passed, including provider model selection, response headers, and the Auto label options.

- #138: Preflight rolled back the Drive PDF migration and verified accepted and rejected source types. Applied the exact migration, uploaded the original 2,566,557-byte shared Operating Systems PDF, and verified hash equality, metadata, and public denial. Repeating through Week 6 reused the same registered object. The signed-in Week 1 activity offered the existing private save control.

- #138: Downloaded the authorized AI materials from their source, imported ten activity details, and read back all ten Postgres rows. Seven PDFs (88 pages) and one CSV passed private byte verification and public denial. Eight PDF pages yielded no extractable text and retain their originals. Verified the bilingual document UI through page 33 and the authenticated CSV save link. Guest asset API returned 401.

- #138: Imported 13 Information Ethics details and read back every managed field. Saved seven Drive Slides PowerPoint exports and five original PDFs, with verified byte equality and public denial for each stored file. Traditional Chinese and English OCR recovered all 20 scanned PDF pages. The signed-in browser reached the last slide and question-bank page and generated a private PowerPoint save link. Guest asset API returned 401. PDF/CSV publisher PR 197 matched the 54 baseline validation failures, passed Browser and Vercel Preview, and merged at f7884010.

- #138: Recovered the current internship ODT, verified the one-page import's read-only plan, applied it with exact readback, and confirmed a replay inserted zero rows. Applied only the ODT constraint migration after rollback preflight. Stored and verified the original 18,493-byte file and signed-in Save file control. Statistics links were audited without treating unavailable destinations as imported.

- #138: Imported the management and animation batches using the dry-run-first operator tool. Verified exact Postgres readback for all 13 pages, private hash equality and guest denial for six original PPTX files and three PDFs, a signed-in PowerPoint save link and animation transcript page 57. Slides PR #198 passed Browser and Vercel Preview and matched the prior validation failure set. It merged at b59fdf0a. PR #199 was rebased onto main.

- #193: Reopened after the production homepage and Moodle showed placeholder tab icons. Live PNG and ICO files decoded correctly, but both documents declared the same old icon URL. Added versioned, sized crest declarations and checked that the Vercel fallback cannot intercept them.
- #193: Reopened the recurring Safari favicon report, confirmed live PNG and ICO responses, and added a cacheable explicit two-size ICO to the homepage generator and app shell.
- #138: Implemented the Moodle message history and verified incoming/outgoing visibility, pending cancellation, and ownership boundaries with rolled-back fixtures.

- #138: Added month navigation, Taipei date normalization, and date-scoped reads for the existing Moodle records and student assignment tracker.

- #138: Added database-backed personal Moodle calendar events. Verified form rendering, Taipei date bounds, month overlap and owner-only permissions. Rolled back all test changes.

- #138: Audited 129 unresolved resource listings across 19 courses and added private iCalendar export. Verified the generated files using the existing calendar parser.

- #138: Added signed-in Moodle course catalog navigation. Verified 47 scoped course rows and no crossed rows, semester and instructor search, and Moodle course index routing.
