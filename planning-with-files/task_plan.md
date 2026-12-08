## Campus chatbot provider parity and visibility [Issues #224 and #225]
- [x] Compare provider capabilities and align tool continuation, public search settings, and partial answers.
- [x] Add attachment and context usage settings with model-aware UI and upload policy enforcement.
- [x] Run local regression checks and verify live Flash image input with a synthetic image.

## Publish chatbot and course UI [Issue #123]
- [x] Verify client targets and reconcile local commits onto current production main.
- [x] Pass release/clean-checkout checks and publish via GitHub PR #124.
- [x] Verify exact live revision, privacy boundary and conversational reply.

## Structured course results [Issue #122]
- [x] Add literal-source course presentation with semester groups, grades and exact links.
- [x] Reuse live/lab rendering; repair malformed Markdown tables.
- [x] Verify source integrity, persistence and actual-component local UI. Broad-query model timeout recorded separately; no deployment.

## Natural personal conversation [Issue #121]
- [x] Add semantic conversational routing before record/identity workflows.
- [x] Verify self-report acknowledgment and follow-up recall, preserve actual record routing; local only.

## Remove temporary academic seeds [Issue #120]
- [x] Exclude sample subjects and grades from backend snapshot/tool evidence and restored tables.
- [x] Verify actual DTM data retained, types and local routes; commit locally.

## Contextual Moodle records [Issue #119]
- [x] Extend owner-scoped course discovery, term filters, grade detail and activities with exact links.
- [x] Teach shared discovery to use course/page/conversation context and clarify material ambiguity.
- [x] Verify isolation, selectors and data-to-link parity; restart local; no deployment.

## Production release [Issue #117]

- [x] Verify client registry, authorized account and exact pending migrations.
- [x] Apply migrations, enable release configuration, schedule memory expiry and verify owner RLS with rollback-only fixtures.
- [x] Repair pre-release runtime/fixture regressions.
- [ ] Publish via GitHub pipeline and verify exact production artifact.
- [ ] Verify live anonymous/signed-in chat, memory and queue behavior.

## Event-driven commentary and queued turns [Issue #116]

- [x] Remove ten-second update polling; retain immediate acknowledgment.
- [x] Add bounded removable FIFO queue and clarification pause/reply controls.
- [x] Remove steering entirely per latest user instruction.
- [x] Check local browser queue dispatch and types/unit checks. No deployment.

## Production memory preparation [Issue #115]

- [x] Replace signed-in browser storage with server-owned Supabase persistence.
- [x] Add owner RLS, service-only writes, expiry/caps and clear fencing.
- [x] Check disposable PostgreSQL and runtime build boundaries.
- [ ] Apply migration/configure cleanup and run hosted staging acceptance before enabling release.

## Local conversation memory [Issue #115]

- [x] Inspect rolling context and request-local evidence.
- [x] Add bounded source-linked short-term and browser-persistent memory.
- [x] Verify owner isolation, admission rules and compilation; keep local.
- [ ] Follow up with server-owned durable evidence ledger and signed-in model recall acceptance.

## Contextual conversational updates [Issue #114]

- [x] Replace canned acknowledgment with asynchronous model-generated commentary and10second updates using actual activity.
- [x] Persist bounded updates separately from final answer and cancel when work ends.
- [x] Resolve adjacent identity confirmations from recent user turns and write varied grounded replies.
- [x] Verify context, persistence, provider safety and local behavior; commit without deployment.

## Activity expansion motion [Issue #113]

- [x] Animate native disclosure expansion/collapse with rapid-toggle cancellation and reduced-motion support.
- [x] Verify type checks and the local interaction; document and commit locally.

## Immediate conversational feedback [Issue #112]

- [x] Acknowledge immediately without claiming a lookup or exposing an unverified draft.
- [x] Persist acknowledgment independently of final answer; reuse shared live/lab renderer.
- [x] Collapse activity by default and preserve user expansion while progress arrives.
- [x] Verify rendering/persistence and restart locally; no deployment.

## Imported Moodle chatbot grade integration [Issue #111]

- [x] Reproduce the disconnected legacy grade reader and oversized capture-queue response.
- [x] Connect established grade evidence and semantic API discovery to the imported source.
- [x] Verify all-course scores, privacy, source restrictions and local runtime; no deployment.

## Complete owned Moodle content import [Issue #110]

- [x] Inspect the signed-in original DTM and enumerate owned courses.
- [ ] Finish capture: 47 courses, 47 grade reports and 20 activity pages saved; 661 linked details remain after browser transport disconnected.
- [x] Store independently in an owner-scoped local database and connect Moodle and assistant readers.
- [ ] Verify persistence, privacy and rendered pages; commit locally without deployment.

## Authorized operation coverage [Issue #109]

- [x] Extend completion review beyond public leads to read-only operations and scopes.
- [x] Recover from an empty view without substituting practice results or bypassing authorization.
- [x] Verify alternate-source recovery and explicit-source restrictions locally.

## Unified discovery agent [Issue #108]

- [x] Build searchable public-page/document index without evaluation references.
- [x] Add semantic/lexical discovery and registered page reads.
- [x] Run public and authenticated API tools through a shared adaptive LangGraph.
- [x] Verify unseen paraphrases, source fidelity and account boundaries.
- [x] Enable locally and document limitations; no deployment.

## Visible identity and grade source isolation [Issue #107]

- [x] Show verified identity and direct sign-out in chat.
- [x] Isolate academic grade reads/evidence from practice courses.
- [x] Verify auth boundaries, source isolation and concise provenance locally.

## Grades tool recovery [Issue #106]

- [x] Add precise focused academic-grades API contract and DTM selector guidance.
- [x] Bound generic exploration and verify corrected400 recovery.
- [x] Restart and verify local availability; do not deploy.

## Signed-out privacy and paraphrases [Issue #105]

- [x] Gate guest personal intent before all source shortcuts.
- [x] Add semantic paraphrase routing and fresh session validation.
- [x] Verify anonymous personal/public variants and document local-only status.

## Automatic application API tools [Issue #104]

- [x] Generate a complete API catalog and JavaScript-only handler loaders from API source files.
- [x] Add bounded authenticated discovery, schema inspection and invocation of actual handlers.
- [x] Add an adaptive model/tool loop and reviewed action execution to the school chatbot.
- [x] Enforce credential isolation, endpoint authorization, mutation approval, replay and timeout boundaries.
- [x] Verify automatic discovery of a new API, actual dispatch, denied calls, UI action-review contracts and hosted packaging. Signed-in browser acceptance remains unverified.
- [x] Document how future APIs become tools; keep all changes local.

# Task Plan

## Public guidance parity after sign-in [Issue #100]

- [x] Audit all41public questions through the authenticated handler with private reads/network/models forbidden; identify7wrong private selections.
- [x] Reuse shared source predicates and strict public-route forwarding; retain personal/foreign/write boundaries.
- [x] Verify22dispatch contracts, API types/import lint and41case audit with0private selections/errors.
- [ ] Include real signed-in UI/model acceptance when browser access permits; fixtures do not prove it.

## Club contact projection and course-planning intent [Issue #100]

- [x] Audit Q43 actual captured contacts and identify URL removal during compaction.
- [x] Preserve bounded named contacts and exact allowed URLs; keep location/membership scope explicit.
- [x] Recognize Q16-family mixed course-planning advice with two owned record tools and safe exclusions.
- [x] Verify focused source/intent/privacy checks, API types and runtime import lint.
- [ ] Reload and evaluate Q43 once; Q16 still requires a verified signed-in run.

## Coverage-feedback and checker-interruption repair [Issue #100]

- [x] Retain validated focus-gap labels as untrusted repair hints while preserving rejection/reference checks.
- [x] Add one safe public review-only retry within existing time/check bounds; no reread or rewrite on checker interruption.
- [x] Verify graph/provider contracts and existing core verification behavior (29focusedchecks).
- [ ] Load changes after the baseline regression terminates, then diagnose/rerun the failed cases one at a time.

## Native public grading context [Issue #101]

- [x] Verify Q36 grader used an obsolete imported error page instead of the current native catalog.
- [x] Add source-pin/literal-field reconstruction and v2 history labels; keep rubric/weights/target unchanged.
- [x] Verify13source/contextchecks, APItypes and runtime-importlint; UI syntax lint has0errors/5pre-existingwarnings.
- [ ] Grade the existing Q36answer once after server restart; preserve v1 and avoid regenerating its answer.

## Graduation requirements evidence [Issue #100]

- [x] Audit existing curriculum-plan and report destinations; distinguish directory availability from unread PDFs.
- [x] Include source-derived curriculum/report capability guidance in selected private graduation evidence and allow its real directory link.
- [x] Check report-kind isolation, privacy and no cohort/eligibility inference in the native evidence suite.
- [ ] Evaluate Q15 in a verified signed-in session; do not assign a fixture score.

## Scholarship status navigation [Issue #100]

- [x] Inspect the real local scholarship menu, period/history UI and saved response gaps.
- [x] Add page-backed guidance to selected scholarship evidence and the initial answer; retain review/payment distinctions.
- [x] Verify scholarship caller isolation, navigation and model-source consistency in six focused checks.
- [ ] Evaluate Q05 with a verified signed-in caller; fixture checks are not a passing private score.

## Signed-in public lookup parity [Issue #100]

- [x] Trace saved production Q04/Q45 failures to authenticated account dispatch.
- [x] Delegate clearly public funding/enrollment requests before private intent selection; retain mixed personal requests and strip credentials/history.
- [x] Verify 30 focused routing/source/boundary checks, API types and runtime-import lint.
- [x] Finish Q04 and Q45 Luna/Terra evaluations:85 and90.
- [ ] Complete subsequent retrieval-case regression and authenticated live acceptance; fixtures/public API runs are not signed-in browser proof.

## Club activities and equipment borrowing [Issue #98]

- [x] Inspect the university club index, calendar, request list, form and officer-menu destinations.
- [x] Implement distinct local routes backed by published activity and account-owned borrowing records.
- [x] Verify local and deployed data boundaries, request lifecycle and navigation.
- [x] Inspect the five officer destinations plus the available activity application form.
- [x] Implement officer applications, closeout, club profiles and the membership and attendance lists.
- [x] Verify officer and manager permissions, database writes and all five routes on the deployed release.
- [x] Implement private officer proposal and closeout attachments with application and file version checks.
- [x] Verify deployed attachment reads, writes, access isolation and removal.
- [x] Map all six student menu links, including five previously missing local destinations.
- [x] Verify student club lookup, personal records, foundation approval and assistant grounding in production.
- [ ] Implement profile/roster maintenance, attendance editing and remaining equipment management and reports.

## Student aid payment inquiries [Issue #98]

- [x] Verify the claims and salary layouts in the university session.
- [x] Verify caller-scoped claims and salary data, masked bank values and the assistant count.
- [x] Publish and verify both inquiry routes on the client deployment.
- [ ] Verify learning-report and remittance screens if their source services become available.

## Remote-learning Moodle [Issue #98]

- [x] Inspect the source login, signed-in directory, workshop catalog and unsubmitted self-enrollment form.
- [x] Implement separate local routing, a persisted catalog and caller-owned enrollment.
- [x] Verify the hosted release, private data access and assistant links.
- [x] Capture the full visible category listing and implement bounded database search and pagination.
- [x] Verify the expanded catalog on the deployed revision.
- [x] Verify two source course outlines and their 17 activity destinations.
- [x] Verify and publish the account-scoped outlines and assistant links.
- [x] Match the verified outline header, breadcrumbs, icons and spacing.
- [x] Publish and verify local protected activity pages and type-specific assistant links.
- [ ] Verify and implement remaining resource content and private academic records.

## Counseling appointments [Issue #98]

- [x] Observe the source landing and consent views.
- [x] Model the account-scoped workflow and verify persistence and restricted access.
- [x] Verify the pinned production UI and published assistant navigation.
- [ ] Verify the university appointment controls beyond the observed consent page.

## Certificate award applications [Issue #98]

- [x] Observe the authenticated 52-1 form and certificate catalog search.
- [x] Implement the student form, catalog lookup, private proof documents and protected review.
- [x] Verify the browser, authenticated API, storage isolation and assistant status.
- [ ] Verify official review and payout handling with an authorized integration.

## Announcement email preference [Issue #98]

- [x] Observe the protected source setting and activation rule.
- [x] Implement private persistence, observed controls and assistant preference lookup.
- [x] Implement the consent-scoped queue and opt-in delivery worker.
- [x] Verify saved preferences on the pinned production release.
- [ ] Connect an approved delivery service and verify actual announcements reach opted-in accounts.

## Student information confirmation [Issue #98]

- [x] Observe the protected 8-1 form and record its field structure and geometry.
- [x] Implement protected baseline maintenance, personal confirmation and assistant status.
- [x] Verify exact-client rollback, input validation, authorization and replay.
- [x] Apply the migration and verify the browser and actual-session API on the pinned release.
- [ ] Compare the university confirmation result when authorized evidence is available.

## Summer course selection [Issue #98]

- [x] Observe the signed-in identity-check screen and verify the dated notice.
- [x] Add account-scoped summer decisions and the public notice with exact-year lookup.
- [x] Connect the source-shaped page, administration, history link and campus assistant.
- [x] Apply the summer migration after rollback verification.
- [x] Verify the pinned release with browser, authenticated HTTP and guest assistant checks.
- [ ] Compare the eligible university registration, availability and payment workflow.


## Facilities repair [Issue #98]

- [x] Confirm the reporting and status fields from the public noticeboard and check the protected source gate.
- [x] Implement confirmed reports, private history, administrator review and assistant status.
- [x] Apply the exact-client migration after rollback verification.
- [x] Verify the production browser, actual-JWT HTTP, guest assistant and pinned release.
- [x] Observe the authenticated area picker, two form variants, equipment picker and empty progress view.
- [x] Connect the observed area and equipment catalogs to the form and persist the structured report fields.
- [ ] Compare populated university history and dispatch screens.


## Venue booking [Issue #98]

- [x] Inspect the public weekly schedule and confirm the application sign-in gate.
- [x] Add verified room availability, private local applications and administrator review.
- [x] Verify authorization, overlap and request retries in an exact-client rollback.
- [x] Verify source-shaped browser workflows, public and private assistant routing, and the deployed release.
- [ ] Compare the authenticated university application and use-status views.

## Permanent course catalog [Issue #98]

- [x] Observe the public search, every course kind and division, and the description dialog.
- [x] Capture and import the public course list into the exact client database with read-only visitor policies.
- [x] Add the dedicated catalog, database-backed detail lookup and assistant links.
- [x] Verify the browser, persisted detail lookup and pinned production release.
- [ ] Inspect the authenticated teacher timetable and catalog maintenance screens.

## Graduation clearance [Issue #98]

- [x] Verify the official flowchart and sign-in gates for the application and status pages.
- [x] Implement acknowledged applications, period and candidate management, and shared per-office results.
- [x] Verify database authorization, browser workflows and deployment.
- [ ] Compare the authenticated source layouts and office screens.

## Teaching evaluation and immediate feedback [Issue #98]

- [x] Recheck school access and confirm the three distinct workflows from the university handbook.
- [x] Connect course ownership, survey windows and confidential feedback to persistent student and administrator pages.
- [x] Verify isolated enrollment access, result release, and deployed browser and API behavior.
- [x] Check graduation-clearance source access and verify the public process diagram for the next two routes.
- [ ] Compare the authenticated source forms when the school session is restored.

## Early graduation [Issue #98]

- [x] Inspect the source page and published workflow.
- [x] Implement the term window, account eligibility, submission, cancellation, administrator review and shared assistant lookup.
- [x] Exercise successful writes and denied scopes in an exact-target rollback.
- [x] Verify the compiled browser, deployed API and pinned release.
- [ ] Compare the university’s open-period and populated-history screens when observable.

## Native Moodle URL resource pages [Issue #98]

- [x] Inspect the authenticated material link and capture native resource layout and navigation.
- [x] Store explicit destination metadata separately from Moodle provenance; preserve ownership and existing material operations.
- [x] Replace material summary dialogs with exact account/course-bound routes and source-shaped resource pages, retaining existing management.
- [x] Independently review URL safety, exact records outside snapshot coverage, account changes and desktop/mobile rendering; verify database and deployed behavior before acceptance. Runtime7476b4e is Ready and Quality43435922591 attempt2 succeeded unchanged.

The previous goal turn made progress: c686501 was deployed and accepted. Fresh source inspection confirms a full URL-resource page with course/section/resource breadcrumbs and an explicit external destination. The School Affairs source login was restored by the user and verified; Moodle source access works. No target is inferred from title or summary. The independent Issue100 assistant work remains user-paused.

## DTM course activity placement [Issue #98]

- [x] Preserve the source course's section placement and explicit activity order, including assignments inside the examination section, without inventing a quiz workflow.
- [x] Add account/course-scoped persistent references and guarded administrator maintenance, retaining existing assignment/submission/material routes and unplaced records.
- [x] Independently verify strict ownership, concurrent saves, stale/deleted references, source-shaped rendering, account switches and desktop/mobile navigation.
- [x] Run exact-client rollback preflight and additive deployment plan, then isolated release gates and pinned production acceptance; c686501 is Ready and Quality43428235159 succeeded.

The source screenshot confirms three sections and an assignment activity in the examination section. The previous renderer put every assignment in the first section and always left examinations empty; explicit persisted placement now corrects this. Root owns API integration/source evidence/release; backend, UI and independent QA are delegated. Issue100 assistant work stays paused. No new live database operation is started.

## Literal Moodle grade report [Issue #98]

- [x] Preserve source-displayed grades, weights, ranges, feedback and explicit totals in an additive owner/course-scoped report; leave personal numeric trackers intact.
- [x] Complete administrator maintenance, strict API scopes and native grade-page integration, including existing grade links and report-only courses.
- [x] Independently review security/round trips, source layout and account changes; run rollback-only migration preflight before an exact client deployment plan.
- [x] Verify database/rendered behavior and publish corrected0d085e1; pinned API/UI/public-shell checks pass. Final Quality43419257202 passed; assistant semantic work stays reserved by user-paused Issue100.

The additive migration is applied at134/151 after rollback preflight. Isolated API/source965 and initial units483 pass; compiled table geometry/mobile checks pass. Local and deployed actual-JWT acceptance plus contextual overview/browser checks pass at7a52c2b. The explicit-pagination correction/API build gate is published as0d085e1 and passed final pinned API/UI acceptance. The floating-panel removal is already verified in production.

## Credit-load entry and selection-system navigation [Issue #98]

- [x] Reinspect signed-in source7-1, its acknowledged closed-window notice and system-index destination without submitting anything.
- [x] Verify all three source staff-review links return this student account to the system index.
- [x] Replace the generic7-1 tracker with the measured instructions/closed-period flow and add the observed selection-system index.
- [x] Verify native route/auth/navigation, source geometry and mobile containment; update honest workflow coverage.
- [x] Run isolated release gates, publish and verify production53c9304, Ready HJ937VNZjMjvXUVSTqhXvP2AV5y9 and Quality43410656358 success.

The unobserved open-period application and staff review forms remain separate gaps. In parallel, audit literal Moodle grade-report persistence for the next native backend batch. Preserve the user-paused Issue100 files and all failed evidence.

## Remove the added personal summary and floating panel [Issue #98]

- [x] Remove the floating green disclosure/account-status panel from copied public pages; retain the chatbot and normal sign-in routes.
- [x] Remove the non-source My School Affairs summary and student menu entry; preserve saved records and old-link compatibility.
- [x] Retain existing account/record maintenance in a separately guarded admin route, with caller-bound writes.
- [x] Repair copied-home navigation and update the 94-entry menu inventory without counting generic trackers as complete workflows.
- [x] Update affected synthetic admin/login acceptance, independently review, publish and verify the follow-up (b14a672; exact manifest, successful Quality and scoped production checks).


## Protected navigation and Education Fund [Issue #98]

- [x] Read the updated goal; audit menu destinations and preserve the separate user-paused Issue100 changes.
- [x] Reopen authenticated Education Fund and record its actual closed-period instructions and layout without school mutations.
- [x] Replace its generic tracker with the observed standalone page and local navigation; verify desktop/mobile rendering.
- [x] Repair reproduced account-switch write races in Leave, Scholarship and service records, using existing caller guards.
- [x] Verify the shared side panel, close/composer behavior, safe-area spacing and long formatted text without changing paused assistant runtime.
- [x] Review, run release gates, publish tested changes and verify the deployed destinations.

Keep stored-data provenance truthful. Do not replace missing school records with invented personal facts or assume unobserved application forms.

## DTM dashboard preferences [Issue #98]

- [x] Revalidate source Customize mode and built-in block configuration without saving school changes.
- [x] Persist owner-only Important, Navigation and Contacts visibility, region and weight with versioned reset/retry handling;230000 applied after rollback preflight.
- [x] Match the observed configuration screen, preserve account-switch isolation, and verify local rendering and database behavior.
- [x] Independently review, run scoped/full release gates, publish and verify deployed behavior.

HTML block creation, Administration block behavior and unobserved Move interaction remain separate source-inspection gaps. Issue100 remains user-paused; no AI candidate or model tests are included.

## Active native academic records and Moodle submissions [Issue #98]

- [x] Inspect source transcript/ranking/warning, modern/legacy graduation, attendance and assignment detail/editor layouts without school mutations.
- [x] Implement eight native academic tables/readers, twelve routes and eight admin operations; pass isolated geometry, API and rollback-only SQL checks.
- [x] Connect explicit own-account academic assistant tools, compact views, private routing and verification regressions.
- [x] Apply only reviewed110000/130000/140000 after exact client migration plans (124 migrations / 140 public RLS tables).
- [x] Verify native two-account persistence/browser isolation and publish the native runtime.
- [ ] Resolve remaining production native model/reference failures with Issue #100 and rerun all three suites.
- [x] Apply independent Moodle upload/review backend150000; mount source-faithful detail/editor and pass real Storage plus browser checks.
- [x] Publish and verify Moodle student/admin submissions against deployed HTTP; positive admin browser interaction remains a separate gap.
- [x] Register observed assets, update docs, pass release gates, commit/publish and verify production.
- [x] Inspect certificate17-1, apply160000 after preflight, mount dedicated personal/admin views and pass post-apply rollback checks.
- [x] Complete certificate actual-JWT local API/browser acceptance with exact cleanup and protected-owner preservation.
- [x] Verify authenticated preview, publish and pass deployed Moodle/certificate acceptance with exact cleanup. Unattended preview remains SSO-protected.
- [ ] Continue remaining source families; recount current native coverage before quoting a total. Closed school application windows do not establish unseen forms.


## Next protected service: syllabus search12-3 [Issue #98]

- [x] Inspect source layout, complete sorting behavior, historical ALL including current, and ANY-theme matching.
- [x] Build unmounted source-shaped search UI and pass8DOM/9browser checks.
- [x] Independently review170000 and pass rollback-only SQL preflight with exact cleanup; no schema applied yet.
- [x] Wire bounded complete-result collection, local syllabus/back navigation and separate metadata maintenance; pass focused UI/client/mock API checks.
- [x] Apply only170000 after the reviewed exact migration plan; run actual-JWT persistence/permissions/browser acceptance, then release and verify production.

## Next protected service: tuition queries [Issue #98]

- [x] Inspect authenticated summer/evening payment instructions, extended-study Index redirect and empty settlement query without printing or paying.
- [x] Implement separate RLS-owned settlements and document metadata, strict versioned administrator operations and source-shaped student views.
- [x] Pass independent review, rollback-only preflight and exact staged gates (545 API/source,231 units, TypeScript/build/lint/handoff/audit).
- [x] Apply only180000 after its exact migration plan; baseline128 migrations/146 RLS tables,190000 remains unapplied.
- [x] Complete actual-JWT local/deployed HTTP and browser acceptance with exact cleanup, then publish and verify the production revision.
- [x] Add separately scoped tuition statement evidence to the assistant in567276e; actual-model acceptance is pending and payment ledger totals do not prove statement/PDF content.

## Current assistant repair release [Issue #100]

- [x] Independently review native evidence selection, saved-conversation handling, fixture recovery and diagnostics; pass isolated594 API/source,252 units,289 offline evaluation checks plus9 conversation-HTTP contracts.
- [x] Pass TypeScript/build/lint/handoff/audit and repeat190000 rollback preflight at128/146; plan/apply only190000. Current client129 migrations/146 RLS tables;200000 deferred.
- [x] Publish772ec95; verify exact manifest, Vercel Ready and successful GitHub Quality.
- [x] Complete actual-JWT saved-conversation/browser acceptance727423ae after the reviewed auth-settlement harness correction; exact cleanup passed.
- [x] Return the serialized model lease; grades/graduation passed on772ec95.
- [x] Publish reviewed correction e494fd4, verify Vercel Ready, Quality and deployed shell; hand sole live lease to Issue100.
- [ ] Resume Issue #100. Preserve the earlier targeted evidence and its failures: attendance passed five groups, certificate 6/7, tuition 9/12, catalog 3/5. The unfinished Batch B was not published.
- [ ] Review the frozen candidate on the current deployed base, including term precedence, course follow-ups and the evaluator's remote-learning route coverage.
- [ ] Run the reported reproduction with cleaned synthetic accounts under one DB/model lease. Record exact revision, raw results and cleanup before publication acceptance.

## Phase Next: systemwide assistant evaluation [Issue #100]

- [x] Verify the full Quality rerun and replay the nine mounted Moodle assignment and 18 club-attendance cases on exact `c089be2` with verified cleanup.
- [x] Reproduce and fix a third-check review truncation that skipped an unread source. Verify the fourth review and its exact citation through the public handler.
- [x] Expand independently graded teaching-feedback replay to 26 original questions on isolated PostgreSQL and add two selected certificate routes and the 27-1 review role split to browser coverage.
- [ ] Verify the new 15-case Moodle assignment report and teaching sample compatibility on the exact protected candidate.

- [x] Verify exact protected `a8d8fb9` CI and replay 16 clearance and 11 Academic Services questions. Recover the clearance fixture separately and preserve the original cleanup result.
- [x] Check all three positive clearance-window cases through isolated SQL and actual handlers, plus 13 previously unavailable Student Clubs browser observations with separate manager and student outcomes.
- [x] Check five unchanged teaching-survey prompts against actual isolated PostgreSQL and the API. Keep the remaining teaching questions and hosted evidence visible.
- [x] Replay five original Moodle course and meeting questions in protected Preview with paired owned and crossed reads, exact request scope and verified cleanup.
- [x] Replay the original four-turn conversation on that same protected revision. Verify persisted context, cleanup and both independent helpfulness reviews.
- [ ] Mount hosted positive clearance windows and Learning Support in an independently verified runtime. The connected Preview and Production currently share one Supabase database.

- [x] Integrate housing receipt scope, direct native Moodle grades and the teaching question bank on the protected menu-context revision.
- [x] Check compound receipt and Moodle reads through the API with a controlled reviewer, preserve card metadata, and keep deferred teaching cases in the denominator.
- [x] Add scoped Moodle assignment details, preserve independent native grade clauses, and register their 32 acceptance cases.
- [x] Connect student leave reads and independent tuition, next-class and Moodle grade companions to the verified account endpoint.
- [x] Verify saved Moodle materials and exact resource metadata, including independent fee answers and signed-in browser dispatch.
- [x] Connect both Moodle assignment lists to caller-scoped saved deadlines and tracker metadata. Independently grade all 25 native cases.
- [ ] Bind the live Moodle assignment-list fixtures and rebind the four legacy tracker cases with hosted request observations.
- [ ] Bind the native Moodle material cases to disposable caller-owned data and run them against the pinned protected release.
- [x] Integrate four native internship views, all remaining School Affairs menu routes, and the controlled two-owner leave fixture lifecycle.
- [ ] Run the native internship and leave lifecycle against hosted disposable accounts with independent request observations.
- [x] Bind proposals to the current message, verify exact account context and require a matching confirmation receipt.
- [x] Verify both Moodle assignment-list scopes and bind Student Leave observations to exact record IDs.
- [ ] Execute the action and assignment-list cases with an authorized pinned runner, including actual confirmed readback and cleanup.
- [x] Route exact Digital Academy catalog searches and categories through the verified account reader and register the 25 catalog cases.
- [x] Complete scoped Digital Academy category-index and notice reads.
- [ ] Bind live Digital Academy catalog and metadata observations.
- [x] Compare the saved chat and activity to the submitted transcript. Send an account-scoped delete for an already committed but unacknowledged save.
- [x] Prevent an in-flight first save from recreating a deleted conversation and verify both transaction orderings in scratch PostgreSQL.
- [x] Verify an already open legacy browser tab through the upgraded API and a simulated database cutover.
- [x] Apply the reviewed conversation migration after exact client preflight and verify its committed SQL and permissions.
- [x] Run the UUIDv7 conversation replay on the protected compiler-corrected Preview and check the legacy conversation protocol during coexistence.
- [ ] Verify authenticated UUIDv7 delete and late-save denial through the protected HTTP handler.
- [x] Replace the venue history shortcut with a caller-scoped reader and LangGraph verification.
- [x] Check venue history and tuition independently when a question uses both sources.
- [ ] Bind venue history live fixtures and complete remaining venue compound questions.
- [x] Connect the four internship views and independent tuition and timetable lookup to the verified account endpoint. Register the 30-case native bank.
- [ ] Bind the internship cases to disposable accounts and trusted request observations. Rebind four earlier internship cases against their original requirements.
- [x] Connect the eight Student Leave fixture families to a real PostgreSQL data preflight and verify crossed-caller isolation.
- [x] Run the Student Leave data preflight on the exact protected Preview and verify all 128 own and crossed reads plus cleanup.
- [ ] Execute student leave and native Moodle cases with exact caller-bound fixtures and trusted request observations on the protected Preview.
- [ ] Mount caller-bound teaching and multi-course DTM fixtures with trusted request observations, and cover remaining route, browser and actual model behavior.
- [x] Verify the current caller's Google sign-in with seven separately graded account-status cases.
- [x] Bind club attendance to independently checked disposable accounts in the main suite and verify the immutable Preview transport with controlled requests.
- [x] Cover the exact DTM and Digital Academy login and legacy entry flows with route-aware assistant links and continuation checks.
- [x] Register the seven service-note services in the main suite and verify the eligible two-account fixture locally.
- [ ] Complete hosted evaluation for the eligible service-note cases and bind the 19 deferred scenarios.
- [ ] Run the club fixture and exact four-turn transcript using the authorized Vercel runner on the pinned candidate.

- [ ] Verifier thread owns isolated tests/evaluation and docs/qa/ASSISTANT_SYSTEM_EVALUATION.md to derive question coverage from all current routes/services/records.
- [x] Hand assistant runtime and serialized DB/model lease to Issue #100 after native release and certificate rollback cleanup.
- [ ] Track supported, unsupported and unverified capabilities separately; new file submissions are not personal tracker changes.

## Account assistant, verification graph and conversations [Issue #99]

- [x] Coordinate shared ownership in `agent/A2A.md`; preserve the other agent's native-service work.
- [x] Integrate the LangGraph evidence-check/correction loop into private, public knowledge, web and image answers. Fail closed and retain observable activity.
- [x] Verify account permissions, source contents, dates/amounts, correction limits and unavailable-provider behavior with adversarial and live-model checks.
- [x] Expand authorized read/action tools across School Affairs and Moodle, using existing business validations and confirmation for writes; keep Nexus and official-school identities separate.
- [x] Make the assistant available throughout signed-in stu.best pages, add useful record views and separate account-owned conversations.
- [x] Verify backend/UI/isolation, run release gates, publish through the client project and inspect production before closing the issue.

The latest user goal includes multiple conversations and permitted student-record edits/actions. An MCP deployment is an optional transport, not a requirement for these capabilities. Current implementation first completes verification before expanding write capabilities. No guarantee of perfect answers or access to records absent from the authorized database.

## Native aid, housing and course catalog destinations [Issue #98]

- [x] Revalidate signed-in source services and record actual application availability and query layouts.
- [x] Implement source-backed native destinations with persistent records and scoped assistant queries.
- [x] Verify permissions, lifecycle behavior and desktop/mobile parity; publish the tested batch.

The preceding turn made verified progress; this continuation has live source access. Parking sign-in currently does not open after the original button click. Housing shows its closed-season timetable and a published application walkthrough. Student aid shows records without a current application action. Do not infer unseen form controls or use historical deadlines as current defaults.

## Next native family: pending fees [Issue #98]

- [x] Inspect source39-1: eight columns, read-only rows, pending status; settled-row behavior unobserved.
- [x] Give39-1 its own measured layout and add nullable occurrence date, category, contact unit/extension and payment unit to account-owned charges. Never substitute due date for occurrence date.
- [x] Add stable pagination instead of silent100-record truncation; extend admin metadata and private assistant answers.
- [x] Verify privacy, totals, phone layout and source geometry, then publish.

Keep tuition queries48-1/48-2/48-3, settlement49-1 and transfers50-1 separate; their source workflows are different.

## Credit-load history [Issue #98]

- [x] Inspect original11-3 history, source menu links and empty six-column layout. Keep7-1 application rules separate.
- [x] Implement private history, strict versioned admin writes and persistent replay receipts; ground account answers in those records.
- [x] Complete source typography/geometry, two-account browser/API checks, release and production verification.

## Native selection history and weekly timetable [Issue #98]

- [x] Inspect original11-1 and11-2 filters, seven-column records and14-period weekly grid.
- [x] Implement separate account-owned phase snapshots and multiple meeting slots; preserve observed remarks without inferring enrollment or eligibility.
- [x] Recreate source filters/layout and admin maintenance; ground private subject/timetable queries in explicit records.
- [x] Verify privacy, persistence, source geometry and release.

## Native academic results [Issue #98]

- [x] Open source13-1 and inspect its menu, transcript, warning grades, ranking and unavailable/empty query states.
- [ ] Capture remaining source geometry and reconstruct independent academic-result views without substituting DTM assessment scores.
- [ ] Add account-owned semester results, summaries and administrative maintenance with scoped assistant access.
- [ ] Verify source parity, private records and complete link behavior, then release.

The source current-term grade query is outside its published opening period. Transfer and cycle-grade queries show no-record notices. Do not invent unseen source fields, infer graduation eligibility, or seed actual university student records into demonstration accounts.

## Protected course and scholarship destinations [Issues #93 and #98]

- [x] Revalidate the official sessions and inspect actual Moodle course/grade and international-scholarship screens.
- [x] Match the signed-in Moodle course outline and grade report using account-owned records.
- [x] Replace scholarship tracking with a persistent application period, apply/cancel, review and history workflow.
- [x] Route the academic-calendar entry directly to the existing copied calendar and local PDFs.
- [x] Verify browser behavior, database permissions and assistant answers; publish and record the remaining protected-service gaps.

The preceding goal turn made verified progress through deployed layout fixes and live database isolation checks. The current official Moodle and scholarship pages are accessible, so broader session expiry is not a blocker for these destinations.

## Student Affairs and DTM records [Issue #98]

- [x] Observe the official signed-in service menu, leave form, Moodle term tree, course and grades views. Verify the client project and migration baseline.
- [x] Give the catalog local service routes and implement account-scoped leave, internship and service records, plus explicit site review.
- [x] Implement personal DTM courses, sessions, attendance, materials, assignments and grades, including selected calendar deadline imports.
- [x] Add bilingual navigation and source-backed assistant links and personal record answers.
- [x] Verify database isolation, persistent UI flows, assistant behavior, build and client release. Document the institutional integration boundary.

Official SIS and Moodle sync, institutional submissions, and deeper university service workflows remain open in #98.

## Temporary client Supabase activity check [Issue #97]

- [x] Match the exact LuxArt0317 client project and verify an anonymous read against a public, RLS-protected table.
- [x] Add an external scheduled read with a fixed one-month cutoff and automatic workflow retirement.
- [x] Test successful, expired, manual-stop and failed-query paths without production writes.
- [x] Set the repository secret, publish to client main, verify normal and stop/re-enable runs, and record the operational limits and final state.

## Full client QA and verified repairs [Issue #96]

- [x] Establish a baseline for CI, API/unit/browser flows, live public routes and protected client checks; record reproducible failures.
- [x] Critique public, School Affairs/DTM and Nexus workflows, accessibility, authorization, data correctness, security and operations; rank concrete defects and map external gates to existing issues.
- [x] Fix the verified defects within the client repository and add focused regression checks for the affected behavior.
- [x] Run the full release gates, publish any verified fixes, test the deployed client routes, and record remaining limits honestly.

## Keep assistant work visible with each answer [Issue #95]

- [x] Trace the streamed progress, final answer activity, and conversation lifetime.
- [x] Attach every observed lookup stage to its assistant turn, including failures and JSON fallbacks.
- [x] Add a compact, expandable activity timeline and preserve conversation state across navigation/refresh in the current tab without storing image bytes or action capabilities.
- [x] Verify public and synthetic signed-in desktop/phone flows, stream interruption, account isolation, build and client release gates; publish and check stu.best. Real Lux Google callback acceptance remains tracked separately in Issues #83 and #94.

## Account-scoped school records and grounded assistant [Issue #94]

- [x] Reproduce the signed-in follow-up routing failure and identify missing personal records.
- [x] Add sample-provenance tuition, historical/upcoming courses, timetable and assignments to the client database with RLS.
- [x] Add administrator record management and show the records in School Affairs/DTM.
- [x] Answer current, today, next, past, future, assignment and fee questions from the caller's records, including follow-ups.
- [x] Run database, API, UI, security and release checks; publish and verify the live client site.


## Signed-in School Affairs answers and DTM fidelity [Issue #93]

- [x] Compare the official signed-in DTM page with the current stu.best preview and reproduce the assistant's contradictory account answers.
- [x] Route signed-in account and capability questions to verified private records; add deterministic answers for the reported failures.
- [x] Rebuild the DTM overview with its three-column navigation, system announcements, course categories, quick links and contact blocks; keep official reference labels separate from sample account data.
- [x] Run the AI behavior matrix, local UI/accessibility and full release checks; publish only the verified result.
- [x] Verify stu.best after deployment, update docs and handoff, and record the official Moodle integration gap.

## School Affairs Google sign-in from public assistant [Issue #83]

- [x] Reproduce the reported embedded login and identify why OAuth leaves the button busy.
- [x] Open School Affairs sign-in in the top-level page and recover older assistant frames.
- [x] Bound Google start time; preserve the PKCE callback and account separation.
- [x] Run focused and release checks, publish, verify the live route, and update the handoff.

## Live assistant research progress [Issue #92]

- [x] Inspect the public and signed-in assistant paths, identify actual lookup stages, and verify current OpenAI tool guidance.
- [x] Stream truthful server activity for knowledge, web, image and account lookups without exposing private model reasoning.
- [x] Show live progress in the chat UI, with final sources and confirmation-gated actions preserved.
- [x] Verify public/private API and browser behavior, run release gates, publish and verify stu.best.

## DTM copy, shared sign-in and account context [Issue #91]

- [x] Verify the client checkout, current School Affairs session boundary, DTM source screenshots and missing local routes.
- [x] Add account-scoped DTM sample schema and read API without using Nexus or official school credentials.
- [x] Build local DTM login/home/course views with shared Google sign-in and public landing account status.
- [x] Let the assistant answer from School Affairs and DTM only for a verified signed-in account.
- [x] Run database plan/deploy, privacy/API/UI checks, release gates, publish and verify production.

## Private School Affairs workspace and assistant [Issue #90]

- [x] Confirm the independent Google sign-in, current personal-data gap, client Supabase target, and data-source limits.
- [x] Add a dedicated School Affairs schema with sample provenance, owner/admin authorization, RLS and an audited action path.
- [x] Show account-specific records and an admin workspace in School Affairs, with clear sample labels.
- [x] Ground private assistant answers in the signed-in person's records and offer reviewable actions.
- [x] Run database plan/deploy, security/API/UI checks, release gates, live verification and handoff updates.

## Homepage hero and header responsiveness [Issue #84]

- [x] Reproduce the reported wide-screen offset against the live page and captured HTML.
- [x] Replace frozen Swiper slide/offset and sticky-header width with viewport-relative layout.
- [x] Verify 3020/2048/1440/768/390/320px hero width, centered navigation, and no horizontal overflow locally.
- [x] Run release gates, publish to stu.best, verify the live layout, and update the issue/handoff.

## Restore chatbot on direct public pages [Issue #84]

- [x] Confirm the direct-page release removed the React assistant mount and identify the shared assistant route.
- [x] Add a visible, accessible chat control to every captured page without restoring the page-loading iframe.
- [x] Verify open, answer, close, Escape, desktop/mobile layout, and direct-page navigation locally.
- [x] Run release checks, publish, verify the live pages and app, and update the issue and handoff.

## Direct public school pages [Issue #84]

- [x] Reproduce the local and public loading paths, and identify the iframe boundary and existing captured pages.
- [x] Serve copied public pages directly at their stu.best routes, preserving application/auth routes and the existing source assets.
- [x] Remove unnecessary public-page loading gates and verify homepage-to-destination navigation, refreshes, missing pages, and app sign-in.
- [x] Run release checks, publish the client site, verify the public routes, and record the handoff.

## Public loading recovery after deployment [Issue #84]

- [x] Compare the user's fallback screenshot with live public routes and missing asset responses.
- [x] Exclude missing static assets from the SPA rewrite, keep HTML fresh, and recover one stale entry automatically.
- [x] Add browser and source regression checks for stale bundles, no-JavaScript fallback, and missing asset status.
- [x] Complete the release gates, publish to the client Vercel project, and verify public route, asset, and header behavior.

## Public-page navigation loading regression [Issue #84]

- [x] Reproduce the hidden mirrored page while a production stylesheet keeps the iframe in `loading` state.
- [x] Bind visible copied content and links before nonessential assets finish; detect the SPA shell when a capture is unavailable.
- [x] Complete local mirror, API, unit, build, lint, handoff, dependency and client checks.
- [x] Publish to the client Vercel project and verify live cross-page navigation and the deployed build.

## Landing-page alignment regression [Issue #84]

- [x] Reproduce the crowded entrance labels on stu.best and compare with the user's official STU screenshots.
- [x] Remove the captured animation scale and restore ten/five/two/one-column entrance spacing without changing source documents or links.
- [x] Verify all entrance labels and page width across desktop/tablet/phone widths, then run existing mirror/statistics and release gates.
- [x] Publish the verified client release and confirm the live layout; update the issue and handoff.

## School Affairs login photo rotation [Issue #89]

- [x] Capture and verify all 16 public photos used by the official ePortal login.
- [x] Match the changing initial image, automatic rotation and previous/next controls with accessible behavior.
- [x] Run focused UI and release checks, publish to stu.best, and verify the live rotation.

## Official STU browser icon [Issue #88]

- [x] Compare the live official and client favicon metadata; identify the source-verified university crest.
- [x] Replace the inherited Vercel icon with the official crest for browser tabs and touch bookmarks.
- [x] Run release gates, publish to the client Vercel project, and verify the live favicon bytes and page metadata.

## School Affairs assistant source isolation and capabilities [Issue #87]

- [x] Route School Affairs Google sessions to a dedicated read-only assistant; exclude all Nexus account/course/term context.
- [x] Answer service and menu questions from the complete captured portal catalog, with dated source links; retain managed public knowledge and verified web fallback for other STU questions.
- [x] Support submitted screenshots/images and show actual lookup activity and sources without exposing private model reasoning.
- [x] Verify auth isolation, account-specific record limits, portal/vision answers, responsive UI and release gates; document and publish the verified change.


## Transactional UI overhaul [Issue #74]

- [x] Audit current pages with the taste skill; preserve green brand, permissions and workflows.
- [x] Replace promotional copy and repeated context banners with compact transactional screens.
- [x] Rebuild navigation, dashboard, forms and record lists with consistent shadcn controls.
- [x] Verify desktop/mobile, light/dark, accessibility and real role/CRUD workflows.
- [x] Update handoff evidence and commit the UI overhaul locally.

## Previous verified work [Issue #74]

- [x] Inventory existing components, brand colors, source structure, and role navigation.
- [x] Consolidate documentation and feature boundaries; preserve imports and contract references.
- [x] Install official shadcn/ui and Tailwind; migrate every feature surface and shared interaction.
- [x] Merge Learner Support into the School OS shell; audit real accounts and simplify directory/role presentation.
- [x] Audit CRUD and complete role workflows; fix verified gaps with preserved authorization.
- [x] Run unit/component/API/E2E/accessibility checks with real client-backed flows and cleanup.
- [x] Review responsive visuals, document verified evidence, and commit the merged workspace locally.
- [x] Publish the client release and verify the deployed merged UI.

Historical phase checklists: [planning history](../docs/archive/PLANNING_HISTORY.md).

## Client release and routing [Issue #74]

- [x] Separate `/login` and `/app`, add section URLs, preserve legacy recovery links and role guards.
- [x] Verify route behavior, build, backend integration and regression checks.
- [x] Push client main, verify the exact production deployment, and update handoff records.

## Readability, layout and public student registration [Issue #75]

- [x] Audit reported and related nested states; fix shared contrast, portal styling and overflow causes.
- [x] Add canonical /signin and /signup with secure student-only registration and compatible legacy links.
- [x] Verify backend registration/role boundaries, responsive light/dark visuals, unit/API/E2E and public regressions.
- [x] Update handoff/planning evidence, commit and publish the corrected client UI.

- [ ] Connect and verify a production sender for public student email delivery; Supabase default delivery remains restricted (user chose to keep Supabase).

## Alerts Plan and remaining nested UI [Issue #75]

- [x] Separate assistant context from the student drawer; use a proper sheet with Escape, focus, scrolling and request state handling.
- [x] Remove remaining dark green panel backgrounds and unreadable hero/upload/header text; improve quiz and notification spacing.
- [x] Verify real and mocked AI flows, nested sheets, keyboard interactions, contrast and overflow across themes/viewports; commit and publish.

## Collapsible school sidebar [Issue #76]

- [x] Enable shadcn icon collapse, desktop control, discoverable labels and persisted preference; preserve mobile drawer.
- [x] Verify pointer/keyboard, reload/navigation, account menu, both themes and mobile behavior.
- [x] Update documentation/issue and commit the verified change locally.

## Publish sidebar enhancement [Issue #76]

- [x] Push the verified sidebar commit through the client Git integration and confirm the exact Vercel deployment.
- [x] Verify live collapse/persistence/navigation/mobile behavior, backend checks and quality CI; update release records.

## Narrated pitch and role tutorials [Issue #77]

- [x] Find/validate the local ElevenLabs key and save it privately in an ignored owner-readable project env file.
- [x] Map six chaptered videos to every role/process; prioritize teacher and student depth and verify claims against actual app behavior.
- [x] Capture actual live role navigation/actions using isolated synthetic records, generate narration/captions and build explanatory Remotion graphics.
- [x] Render individual chapters and a combined master; inspect audio, captions, transitions, privacy, technical output and role coverage; remove temporary accounts/records.
- [x] Update handoff, scripts, setup/QA records, issue status and commit reproducible source without credentials or generated media.

## Complete actionable open issues and publish video help [Issue #78, #75, #61, #63, #65, #67, #69, #71]

- [x] Audit every current issue against code, client data and existing tests; map migrated issue references and record acceptance gaps.
- [x] Add authenticated /app/help with role-recommended guides, accessible playback/captions, stable client storage and downloads.
- [x] Fix Assistant message contrast, Card/legacy structure, responsive sizing/mode controls, and related output states.
- [x] Exercise research/API/RLS/study/ingestion/operations flows, correct implementable defects and rerun meaningful tests.
- [x] Publish verified changes through the client Git/Vercel integration and check production; update/close only satisfied issues.

User scope clarification: skip institutional approvals, physical campus walkthroughs, human participant/manual assistive-technology evidence and unavailable student-mail credentials. Keep those acceptance dependencies explicitly pending; preserve email confirmation and existing permissions.

Remaining acceptance: #75 production mail; #63 approved corpus/owners and scheduled source-refresh worker; #65 independent gold/metrics; #67 official physical/manual checks; #69 consented pilot; #71 manual operational acceptance; parent #61 remains open.

## STU public website and student systems UI [Issue #79]

- [x] Capture current homepage/student directory, observed SSO entry UI and assets; inventory source links.
- [x] Rebuild source-faithful public pages and local navigation, preserving official destinations.
- [x] Add labeled mySTU SSO UI preview without credential capture or backend/provider changes.
- [x] Verify screenshots, routes, keyboard/responsive/accessibility and regression gates; update docs/status and commit for local review.

Scope: UI only. Authenticated source screens remain unavailable until authorized access is provided. Preserve existing STU Nexus auth/app and database permissions; do not invent exact copies of unseen screens.

User clarification for #79: the second target is the mySTU SSO reached from student Gmail (sso2.stu.edu.tw), not TronClass/Moodle or an authenticated School Affairs screen. Execution choice: prepare the preview locally for review; real school integration stays disconnected within the requested UI-only scope.

## School Affairs portal UI [Issue #80]

- [x] Audit the signed-in portal shell, seven menu groups, program catalog, utilities and accessible read-only screens; sanitize all personal/session data.
- [x] Rebuild local portal routing, index, menu tables/search, preferences and observed views; connect School Affairs entries without changing app authentication.
- [x] Verify source coverage, local/demo behavior, responsive/keyboard/accessibility states, privacy and regressions; update centralized docs and commit for local review.

Scope: continue the UI-only reconstruction. Current signed-in source role is the available reference; use demo identity/records. No real school submissions, credential capture, account settings changes, push or deployment.

## Connect stu.best to client Vercel [Issue #81]

- [x] Verify Spaceship/Vercel ownership context, current DNS/HTTPS state and exact project requirements; preserve a non-secret record backup.
- [x] Attach the apex domain and consistent www routing, update only required DNS records and verify certificates/HTTPS.
- [x] Align authentication URLs and app domain references as needed, verify the live release and key routes, update provider/project handoff and private registry, then commit.

User authorized use of the existing stu.best domain for this Vercel website. Keep the apex hostname, existing Spaceship nameservers and unrelated records. The original registrar tab has an unsaved custom-nameserver draft; leave it untouched and use a separate management tab.

#81 verified release: runtime ae66d9c, Vercel 3cV4TGGQMokAyqeogtXCKVfwJkA7 Ready, quality 41482095220 successful. Canonical URL, HTTPS/redirect, public/portal navigation, asset graph/checksums, protected client backend and new/legacy/untrusted origin checks pass. #79/#80 source is published; both issues CLOSED. Seven prior acceptance issues stay open.

Final source verification: d9ba36b / Vercel 43s3ZCUGEcHh53fY52iBGv5DYXCX Ready; quality 41482854168 successful; #81 CLOSED.

## Connected school Assistant [Issue #82; related #63, #65, #71]

- [x] Audit public/internal retrieval, current corpus, role context, actions, source governance and end-to-end coverage.
- [x] Load trusted signed-in context server-side with existing RLS, shared eligible retrieval/citations, and robust public/signed-in chat behavior.
- [x] Populate and verify a broad dated official school/site corpus, with /app/knowledge management, source refresh and honest data-access boundaries.
- [x] Verify account isolation, public/private/stale/injection cases, meaningful questions and confirmed actions; run unit/API/E2E/release gates.
- [x] Document supported coverage and unavailable official/private data; update issue/state, commit and verify production.

User requests a complete connected Assistant. Preserve existing account permissions, confirmation-gated mutations and school-login isolation; do not fabricate records, official approvals or perfect coverage.

## School Affairs identity and knowledge management [Issue #83]

- [x] Rebuild public logged-out School Affairs entry from observed official login UI/assets; correct logout and reload behavior.
- [x] Separate public chatbot identity from Nexus and retain public RAG while real School Affairs authentication is clarified.
- [x] Default Lux's protected-owner sign-in to a knowledge-manager workspace, preserving owner authority and full-workspace escape.
- [x] Verify source likeness, session isolation, manager routes, responsive/a11y/API/unit/build checks and publish verified changes.

User chose real Google/Gmail authentication for independent stu.best accounts on November 3. No official school credentials are collected and no demo identity is trusted as authentication.

## Complete public destination copies and source fidelity [Issue #84]

- [x] Inventory the ten audience entrances and observed linked destinations; read source browser captures/assets rather than treat empty202 responses as copied pages.
- [x] Build deterministic local source-page/asset imports and internal school-link routing; preserve explicit protected/third-party boundaries.
- [x] Copy first-hop public HTML and additional freshman/international/alumni service details; record exact file/private coverage.
- [ ] Resolve remaining deeper service links and unavailable source resources; old news archives are excluded by the user's clarification.
- [x] Match homepage/source layouts, icons and responsive behavior; implement local menus/search/carousel interactions without source backend submissions.
- [x] Verify the local checkpoint with responsive visual/a11y and app regression gates; retain unresolved coverage honestly. Production publication is separate and has not happened.

Initial observed graph:299 school URLs across43 hosts plus83 third-party URLs from eleven captured root pages (home plus ten entrances). Browser rendering works where plain requests return empty202; no CAPTCHA/security warning or authentication bypass. #83 real student-auth integration choice remains separately pending.

User clarified scope: include entrance and service/detail pages; skip old news archives. Preserve existing dated snapshots, but do not spend further capture work on historical news, author listings or archive pagination. First-hop public HTML is copied; additional freshman, international-service and alumni-profile details are being added. Keep deeper service/resource gaps explicit until verified.

## Publish local school-page checkpoint [Issue #84]

User explicitly authorized publication.
- [x] Verify exact client identity/target, release gates and current production; preserve existing auth and domain settings.
- [x] Push the verified source to client main; follow its existing Vercel deployment and resolve build issues.
- [x] Verify the exact production assets, representative local page/file navigation and backend; update issue, handoff and private infrastructure records.

The remaining service/source-resource gaps and excluded old archives are unchanged by publication.

## Readable achievement statistics [Issue #85]

- [x] Inspect the reported homepage cards and inventory related source counters.
- [x] Restore source final totals and readable card/label/icon contrast; verify responsive widths and counter values.
- [x] Run release checks, publish to the existing client target and verify live figures/contrast; update handoff and infrastructure records.

Scope: only four source counters exist across the395 captured pages. Preserve source totals and public/school identity boundaries.

## Real Google School Affairs sign-in [Issue #83]

- [x] Verify client/provider state and isolate work from the unpublished archive draft (codex/full-school-archive, 9f15a95).
- [x] Replace demo entry with isolated Google PKCE sign-in, callback, validated session and local logout.
- [x] Show actual account identity and truthful linked/unlinked records; preserve Nexus roles and identity boundary.
- [x] Configure client Google OAuth and exact callback URLs; approved Google policies accepted, basic scopes saved, provider enabled and External audience published to Production.
- [x] Verify synthetic security/session/error/responsive flows, release gates and production Google entry/provider configuration.
- [ ] Verify an actual Google callback, account identity/linked-record behavior and logout isolation after the account holder completes Google's passkey/phone/Authenticator challenge.

## Helpful STU chatbot and live web search [Issue #86]

- [x] Audit hard abstention/provider/source failures and current official web-search API guidance.
- [x] Add managed-knowledge-first, privacy-safe official/broader STU web fallback, useful partial answers and clear scope/source UI.
- [x] Verify local API/security/failure/English-Chinese/follow-up/browser scenarios and release gates; deployed model/tool acceptance remains a release check.
- [x] Commit and publish the approved Google and chatbot changes, verify live official-source answers and protected boundaries; retain the unpublished archive draft separately. Issue #86 CLOSED; #83 remains open for real Google callback acceptance.

## Signed-in School Affairs and Moodle layout [Issue #93]

- [x] Capture the authenticated university and deployed stu.best layouts and measure the header, sidebar, notices and course columns.
- [x] Align authenticated pages to those references. Keep account records and assistant access in the account menu.
- [x] Compare the local build at reference sizes and on mobile. Verify all 94 catalog destinations and native leave, internship, grades and fees flows.
- [x] Publish the initial updated build and verify the private record workflows with a disposable two-account live test.

## Protected service destinations [Issue #98]

- [x] Verify actual catalog click-through, expose the leave form at its own URL, and separate application, history, and internship views.
- [x] Connect native enrollment, timetable, grade, attendance, credit, student and fee queries to account-scoped database records and assistant links.
- [x] Match the observed leave form controls and period picker and check phone/desktop accessibility.
- [ ] Inspect the remaining private university forms and views after the source sign-in challenge is completed. Check their layout and workflow individually.

## Next protected services: conduct38-1 and loan21-1 [Issue #98]

- [x] Inspect authenticated source views read-only; preserve private source evidence outside Git.
- [x] Mount conduct UI/admin/API locally; pass rollback preflight, focused tests and measured desktop/mobile QA.
- [x] Finish independent conduct live-harness review, plan/apply only200000 under the root lease, and pass actual-JWT local6ee6d6a6 with exact cleanup.
- [x] Publish Conductfcac3c4 and pass deployed b8c64115 six-group acceptance with exact cleanup/owner preservation.
- [x] Complete source-shaped loan UI, scoped database/administrator workflow and seven-group local/deployed acceptance at0731bda; exact cleanup/owner preservation verified. Unseen application forms and document issuance remain unavailable.
- [ ] Review/publish the next assistant corrections and rerun targeted real-model acceptance before expanding native readers.
- [x] Complete observed Dorm34-2 actual-JWT acceptance and publication:400abb0/ReadyEPE1/Quality43388722996; local7a3ab8b7 and productiond145f4ce7groups pass with exact cleanup. Only220000 applied at132/149. Populated source/assistant/admin-browser remain outside this batch.

## Next authenticated source coverage [Issue #98]

- [ ] Resume21-2 education-fund source after the new main-portal CAPTCHA handoff; capture only authorized read-only views.
- [ ] Inspect internship detail forms, separate PracticeUnit55-1, remission21-3 and subsidy24-1 before defining native workflows.
- [ ] Keep separate DTM and catalog4-2 Moodle/CU scopes explicit; do not count generic note records as native service completion.
- [ ] Complete the reviewed dashboard row/footer/account-switch repair, then rendered and release acceptance.

## Phase Next: Native fee-remission21-3 [Issue #98]

- [x] Inspect restored authenticated source and save its actual closed-period instructions and empty history layout.
- [x] Replace the generic tracker with the native page and retain notes at `/school-affairs/services/21-3/notes`.
- [x] Implement account-owned literal history with read-only student access and audited administrator maintenance. Migration `20261114030000` was applied after rollback verification.
- [x] Verify source layout, account boundaries, administrator editing, real persistence and deployed behavior. The deployed page reproduces the observed closed period.

## Next authenticated service, exchange and conference grants [Issue #98]

- [x] Open the grant system from the authenticated Student Affairs menu and capture the index and its destinations.
- [x] Observe the conference and exchange instructions, the report page, and the receipt link returning to the index after a notice.
- [ ] Verify what the application buttons lead to and implement the resulting local routes, forms and account records from observed fields.
- [ ] Verify report maintenance and the receipt flow with their actual available controls.

- [x] Implement the captured grant index, instruction pages, local manual, documented conference draft form and account-owned reports.
- [x] Verify browser navigation and record handling at desktop and phone widths. Verify the draft migration in a rollback transaction.
- [x] Verify live API cleanup and release acceptance for the implemented scope.
- [ ] Compare the current consent-gated application forms, roster fields and receipt issuance when observable.

## Teaching assistant and tutor evaluation [Issue #98]

- [x] Observe both TA destinations and the tutor evaluation form through the authenticated source.
- [x] Implement the observed TA routes, full tutor form, caller-scoped storage and local assistant navigation.
- [x] Pass rollback verification, targeted browser checks and all 94 catalog destination checks.
- [x] Verify exact production release and disposable-account cleanup.
- [ ] Compare populated TA reports and self-evaluations when a source account can open them.

## Service Leadership and assistant links [Issue #98]

- [x] Confirm the 42-1 index layout and source destination paths. Recheck protected detail access.
- [x] Mount the observed index, four distinct entry pages and account-owned notes.
- [x] Correct assistant destinations for existing subjects and Moodle materials.
- [x] Verify exact production release, local links and public shell.
- [ ] Capture and implement protected leadership and internship workflows when available.

## Parking permits [Issue #98]

- [x] Verify the public parking entry, instructions viewer and university authentication boundary.
- [x] Replace the generic entry with dedicated permit and instructions routes. Preserve existing private notes.
- [x] Verify the menu, assistant links, responsive layout and guest sign-in on the deployed revision.
- [ ] Verify the source instructions acknowledgment continuation, then compare the authenticated application form and records when the university session is available.

## Historical curriculum plans [Issue #98]

- [x] Capture the public program tabs and historical views. Verify the source table geometry and a sample plan PDF.
- [x] Implement the curriculum matrix and each observed program/archive route on stu.best.
- [x] Verify plan navigation, sample document access, assistant links, and desktop and mobile layout.

## Curriculum maps and related searches [Issue #98]

- [x] Confirm the public map entry, all 42 program overview URLs, and all 42 course-content destinations. Identify the separate career and competency sign-in gates.
- [x] Capture the source map layouts and course selectors for local navigation.
- [x] Implement the public map flow and verify real year/track results.
- [x] Verify the exact production revision and assistant links.
- [ ] Evaluate and implement the protected career and competency detail pages when the school session is available.

## Interdisciplinary credit programs [Issue #98]

- [x] Capture the official 35-row directory and verify the 30 linked PDFs.
- [x] Implement the database-backed local table, document routes and assistant lookups.
- [x] Verify migration isolation, routes, assets, assistant evidence and production deployment.
- [ ] Verify authenticated internship details when the university provides access.

## Interdisciplinary registration [Issue #98]

- [x] Inspect the authenticated university registration table.
- [x] Connect local registrations and withdrawals to the existing program catalog and private database.
- [x] Verify actual account read/write isolation, assistant evidence and exact production deployment.
- [ ] Compare the official populated registration, selection and progress screens when available.

## Course substitution [Issue #98]

- [x] Verify the source search uses the department code selected by autocomplete.
- [x] Capture populated, no-replacement and empty cases in the browser and independent HTTP client.
- [x] Build the full read-only selector and preserve old courses, alternative groups and provenance.
- [x] Verify result completeness, mobile layout, assistant lookup and deployed behavior at 52ec598.

## First course selection [Issue #98]

- [x] Verify the signed-in schedule, fee notice and final entry behavior on the source.
- [x] Implement the dated schedule and fee navigation, with Supabase-backed assistant answers and existing history kept in its account scope.
- [x] Verify the exact client migration, rendered notice geometry and assistant lookup before release.
- [ ] Capture the exact availability message and open-period selection requirements when observable.
- [ ] Implement and verify the open-period enrollment workflow with caller-owned records.
- [x] Verify the dated notice release on production at 3e4b51e.

## Course add/drop and late add [Issue #98]

- [x] Verify the signed-in source entry and read-only eligibility notices.
- [x] Implement the observed local pages, late-add notices and private eligibility decisions.
- [x] Verify and apply the exact client migration.
- [x] Verify the release at stu.best, including scoped HTTP reads and rendered manager retry and stale-edit recovery.
- [ ] Capture the eligible student forms and their transaction behavior when available.
- [ ] Implement and verify the eligible student's transaction workflow.

For each remaining stateful School Affairs and DTM service, implement account-scoped records and real persistence for the observed transactions. Use labeled sample records where needed. An unverified or missing record must stay unknown in the assistant and UI.

## Course withdrawal and restore [Issue #98]

- [x] Check the authenticated course menu destination and verify the withdrawal and restore sequence in the official handbook.
- [x] Mount the withdrawal workspace and persist confirmed changes against the caller's explicit withdrawal-phase course records.
- [x] Give administrators control of the local term window. Verify role boundaries, deadlines, stale writes, retry receipts and history.
- [x] Verify navigation, assistant lookup and production behavior at `91d97d3`.
- [ ] Inspect the current university withdrawal layout and active window.
- [ ] Inspect summer selection with a source account that can pass the student-record check. The observed entry displayed a missing college-code message.

## Credit transfer [Issue #98]

- [x] Recheck the source entry and verify application fields and review outcomes in the published documents.
- [x] Implement private drafts, print, confirmed submission, per-course review and assistant history.
- [x] Verify exact-client rollback, account boundaries and idempotency.
- [x] Verify the migration and deployed runtime at `420b8f2`.
- [ ] Inspect the current university open form and populated history.

## Health examination inquiry [Issue #98]

- [x] Verify the university inquiry layout and report access boundaries.
- [x] Implement persistent account-owned examination metadata and private attachment access.
- [x] Verify PDF downloads and account isolation through the live API and browser.

### School Affairs accommodation beds [Issue #100]

- [x] Reproduce the broad reader and missed companion selections.
- [x] Mount the caller-owned assignment source and linked-period projection in the verification graph and graph-backed client dispatch.
- [ ] Evaluate the full housing question bank on an authorized protected Preview.
- [ ] Complete the broader signed-in acceptance gate before promoting to production.

### Reported conversation [Issue #100]

- [x] Run an answer-only diagnostic against the exact protected combined candidate and grade all four real authenticated replies independently.
- [x] Verify the embedded assistant's host context and guest/authenticated behavior in a controlled browser.
- [x] Reproduce the public near-match in the actual handler with controlled provider and page inputs. Verify novel official-page retrieval, a deeper check, privacy, and budget exhaustion.
- [x] Exercise a novel official-source follow-up with real providers on the protected adaptive Preview.
- [x] Verify through the actual handler that two rejected drafts can recover using a newly read primary source on check three, even with no new reviewer feedback.
- [x] Verify all 18 exact signed-in Student Leave replies and fixture cleanup on the pinned `59585be` Preview.
- [x] Verify the new public search paths with the provider on immutable protected Preview `16787a5`.
- [x] Verify the nine Moodle assignment-list and 16 Digital Academy catalog readbacks on protected `aa31201` with fixture cleanup.
- [x] Verify overview and balance recovery from refreshed saved fields with deliberately rejected first reviews.
- [x] Replay the repaired account replies through the exact protected Preview and verify fixture cleanup.
- [x] Independently grade all four reported replies on the protected source recovery Preview.
- [ ] Observe the managed-knowledge-to-web switch with real providers on the exact protected Preview.
- [x] Observe a deeper third review with a real provider before comparing review model settings.
- [x] Compare the existing verification model with a stronger available model on three frozen evidence pairs. Record factual quality, observed calls, latency and remaining budget. Keep the current default.
- [x] Recheck whether requiring precise missing details without echoing unsupported values improves the paired result. Both models still failed the missing-quota rubric; the protected live question correctly identified the missing quota and date.
- [ ] Confirm routine positive responses use concise saved-record wording and preserve exact limits when a user asks about official data.
- [x] Exercise all 79 mounted private-note questions through the real handler using controlled caller-scoped reads and independent grading.
- [x] Verify the 75 mounted note-only and access cases on protected `9e43792`.
- [x] Verify the four timetable and charge companions on protected `3f706aa`. The direct tuition-payment handoff also passed.
- [x] Run the 18 Student Leave cases on protected `9e43792` with signed reader and provider receipts. Eight answers passed and ten exposed formatting or verification failures.
- [x] Verify all 18 Student Leave cases on the exact-field recovery Preview with signed reader and deterministic verification receipts.
- [x] Confirm both task actions on protected Preview, including no write from a proposal, exact replays, crossed-owner denial and cleanup.
- [x] Verify all three student-conduct queries on `aa31201` with caller scope and fixture cleanup.
- [x] Replay the identified payroll and dormitory precision regressions through the real local handlers with independent facts and scoped reads.
- [x] Replay the five original payroll failures and all nine executable dormitory cases on a matching protected build.
- [x] Verify the direct empty payroll answer in the eight-case protected payroll packet.
- [x] Verify the three positive bed, cost and dormitory/housing prompts against an actual published 115/1 period in disposable PostgreSQL. Verify two-owner isolation and unchanged domain rows.
- [x] Reproduce both empty housing grading failures on `bb29a3e`, including public fallback for a short question on 34-1. Verify the repaired actual handler with only the owned empty read and zero provider calls.
- [ ] Recheck both empty housing prompts through protected Preview. A configured published 115/1 period is still required for positive hosted claims.
- [x] Pass all 16 protected Health Exam cases with two independent caller views and exact cleanup.
- [x] Pass all nine protected Counseling cases after correcting the unchanged-state proof wiring. Preserve both reports and verified cleanup.
- [x] Verify 30-1, 30-2, 31-2 and 35-1 in both controlled guest and authenticated HTTP handlers, including exact navigation and no private read for an unsupported outcome.
- [x] Verify nine signed-out service boundaries and navigation paths on integrated protected Preview `6c76997`.
- [x] Verify the four service boundary families through twenty authenticated requests on protected `2427eee` with exact cleanup.
- [x] Add dated tuition payment history, the manager's receipt and reversal screen, and signed-in monthly assistant answers. Preserve aggregate-only legacy payment amounts.
- [x] Verify the native PostgreSQL lock and replay behavior, manager and student browser routes, and the exact client migration source and RLS catalog.
- [x] Pass the protected paired student scope, monthly assistant and fixture cleanup replay.
- [ ] Verify the hosted finance manager path using an approved synthetic manager identity.
- [x] Verify scoped club equipment reads and exact confirmed cancellation locally through the assistant, including zero pre-confirmation writes and a stable retry ID.
- [x] Pass all nine protected equipment read checks on `6f9fb5e` with paired owner readbacks and exact fixture cleanup.
- [x] Pass the nine confirmed equipment cancellation checks on protected `ae5135f`, including stale/crossed denial, replay and exact fixture cleanup.
- [x] Verify exact Moodle submission timing locally, including prior deadline, date boundaries and ambiguous revision questions.
- [x] Pass all six signed-in Moodle submission timing checks on protected `ae5135f`, with native record readbacks and exact fixture cleanup.

- [x] Save and independently read back each of the four exact prompts in the offline endpoint replay.
- [x] Journal request and conversation commitments and reconcile disposable account cleanup.
- [x] Verify generated protected chat IDs from transcript preparation to stored readback and cleanup.
- [x] Verify protected UUIDv7 deletion, cross-account isolation, late saves and idempotent replays in 13 pinned HTTP operations.
- [x] Prevent unrelated companion reads on the reproduced housing scope failures and preserve Unicode follow-up history.
- [x] Stage the compatible conversation schema on the exact client and verify legacy coexistence and the new save/read protocol.
- [x] Verify and apply the Digital Academy metadata migration on the exact client.
- [x] Verify the six signed-in Digital Academy category and notice cases with trusted hosted readbacks on `9e43792`.
- [x] Execute the four exact prompts on the previous protected baseline, read back every saved reply and verify the scoped fixture cleanup.
- [x] Repair the current-course and year response, preserve fee source labels, and recover useful record-free interview guidance in the combined local candidate.
- [x] Execute the exact protected candidate with real model responses and automatic fixture cleanup.
- [x] Grade all four exact protected `da77afd` replies. Both separate reviewers and automated rubrics passed.
- [ ] Complete remaining full-suite protected acceptance before release.

- [x] Add semantic coverage for School Affairs keyword search and General Affairs input and query menu context.
- [ ] Validate the remaining menu detail and authorized record routes.

### Public verification follow-through [Issue #100]

- [x] Reproduce a temporary rewrite or second review failure with a queued primary source. Preserve the search and verification time, record the distinct interruption, and release only independently checked evidence.
- [x] Verify the exact protected runtime with public factual, private-sign-in, and gated-notice checks. Keep the controlled proof of a recovered third check separate.
- [x] Reproduce the missed standalone founding-year question and verify the repaired English and Traditional Chinese variants against the pinned About capture in protected Preview.
- [ ] Complete the signed-in browser gate before using this protected candidate for production.
- [x] Recheck all four original signed transcript turns on exact Preview, including both independent guidance rubrics and durable versions.
- [x] Verify complete exact account reports on the first authorized record read. Exercise recovery and withholding for a truly unavailable read.
- [ ] Run the eight mounted native browser cases on the integrated exact Preview. Keep the other original browser cases in the gate.
- [x] Match the reported two-check activity to the exact public deployment.
- [x] Follow a new source after evidence gaps and allow an additional review only after an independent read.
- [x] Cover incomplete pages, repeated content, transient read failures, expired time and stored activity with endpoint and evaluator tests.
- [x] Cover discovery-only leads that fail their first read, an alternate publication after two managed checks, and verifier output truncation. Preserve the real check count and saved lookup outcome.
- [x] Replay the four public questions on exact protected `eeab158`. Observe three completed reviews and a separate final source search for the storage announcement. Verify both archive languages and retain evidence limitations for inaccessible notices.
- [x] Verify protected Preview `57540ae` with four live streamed answers, including successful recovery on the third check.

- [x] Recover when the first batch of fresh public sources is unreadable after two managed checks. Cover a transient reread, a previously unread lead, and a timed stop.
- [x] Allow a deeper check for the same archived page, with a regression proving identical capture contents and no web search.
- [x] Replay five public queries on protected `6f9fb5e`, including the captured student page and a fresh evidence read after a rejected storage draft.
- [ ] Complete broader protected acceptance before promotion. The public manifest still serves `076c79a`.

- [x] Require the archived-page answer to summarize requested content from the same capture and independently grade it locally.
- [x] Verify the substantive archived student-page summary, title, link and date on protected `ae5135f`.
- [x] Verify substantive English and Traditional Chinese archive content, exact link/date and no web retrieval on `eddb586`.
- [x] Localize the Chinese capture-date caption and distinguish a known notice link from unread content in controlled endpoint tests.
- [x] Confirm the Chinese caption and known-notice wording on three pinned requests to protected `f5b37da`. The OneDrive verdict used three actual checks.
- [x] Verify that a scoped public answer can follow new evidence after approval of a partial draft, while keeping the prior verified reply if the extra lookup cannot improve it.
- [x] Preserve the original DTM notice link outside answer evidence and verify the login redirect handling locally.
- [x] Verify the exact DTM notice access handoff on protected `ae5135f`.
- [x] Observe a verified-partial follow-up search and safe retention of checked details using live providers on `eddb586`.
- [ ] Observe a live verified-partial follow-up that finds a new fact. Controlled endpoint coverage passes.
- [x] Add protected runners for equipment confirmation and exact Moodle submission timing with paired record readbacks and journaled cleanup.

### Compound Internship, teaching feedback, and venue records [Issue #100]

- [x] Preserve complete Internship and tuition facts in both question orders. Exercise both through the actual handler and unchanged independent grader.
- [x] Pass both corrected Internship and tuition orders on protected `b6eab93` with signed native source checks, zero model calls and verified cleanup.
- [x] Correct the class-first Internship and timetable answer. Preserve complete next meeting facts in both question orders and retain scoped review for an incomplete or ambiguous timetable.
- [x] Pass both published timetable orders on protected `b6eab93` with the independent Taipei clock, caller-bound rows, zero model calls and verified cleanup.
- [x] Bind separate teaching feedback and venue packets to scoped disposable records. Test the signed observations and both caller boundaries.
- [x] Replay all 11 isolated teaching feedback cases and seven venue cases on exact protected `b6eab93` with signed reads and verified cleanup. Venue passes all seven. Teaching passed nine and exposed the missing-comment and empty-history answers.
- [x] Fix missing-comment and empty-history Teaching Feedback in the typed standalone path. All 11 controlled questions use the original factual rubric.
- [ ] Replay the exact corrected Teaching Feedback packet on protected Preview and bind the 40 original cases to the appropriate school data.
- [x] Preserve the safe equipment edit selector through Google login. Verify 396 local browser route checks and both valid and malformed return selectors. Add three independent equipment route-context cases and two conduct count questions to the default inventory.
- [ ] Replay the protected equipment route-context, conduct count and verified-partial public changes.

### Native grade and appointment actions [Issue #100]

- [x] Mount ten signed-in Moodle grade-report cases with exact own/crossed readbacks, separate gradebook and tracker facts, and disposal.
- [x] Mount a separate six-case Moodle overview packet with paired readbacks for multi-course, empty-account and all-feedback questions. Keep the read outage in the controlled suite.
- [x] Complete the first native Moodle grade report replay on protected `f5b37da`. Ten authenticated requests and cleanup completed. Seven passed, with three answer text criteria to correct.
- [x] Preserve verified native course totals, missing reports and complete no-course lookups in bilingual deterministic answers. Keep the original grader.
- [x] Run the six Moodle overview cases on protected `2427eee`. The grade index, selected course and empty-account cases passed. Three aggregate or feedback cases need their exact facts preserved. Verified cleanup of both accounts and all report rows.
- [x] Confirm the three corrected Moodle availability cases on exact protected `0c0ac77`. Four previously passing model-written fact answers fluctuated. All ten requests retained exact readbacks and cleanup.
- [x] Verify named item feedback/weight, a scoped follow-up, a saved course total, and the final report item directly against typed records. Preserve feedback-only scope. Confirm both local SQL-backed packets with the original factual rubrics.
- [x] Pass 10/10 exact protected grade-report requests on `0b88ca1`, with paired caller readbacks and verified cleanup.
- [x] Preserve course totals and all-item feedback directly from typed Moodle responses for complete exact lookups.
- [x] Pass 6/6 exact protected Moodle overview requests on `0b88ca1`, with paired caller readbacks and verified cleanup.
- [x] Mount 24 of 30 existing Student Internship cases with signed native observations and paired own/crossed reads. Verify the disposable fixture and cleanup on scratch PostgreSQL.
- [x] Complete 24 pinned Internship cases on `0b88ca1`. Twenty passed, four need exact answer corrections, all retained paired readbacks, and fixture cleanup was verified.
- [x] Grade a signed third review as a review of the existing second scoped read and require actual third-check activity. Retain all four substantive failures.
- [x] Verify exact standalone Internship answers from typed records and pass all 24 mounted cases on the controlled actual handler with signed observations.
- [x] Pass all 24 mounted Internship questions on protected `bb29a3e`, with signed exact-read or no-read proofs and verified cleanup.
- [x] Mount the two independent tuition companions with separately signed reads and controlled actual handlers.
- [ ] Pass the combined 26-case protected replay. Retain the frozen timetable and transport-outage requirements.
- [x] Verify all eight signed-in payroll cases on protected `f5b37da` with exact fixture cleanup.
- [x] Implement and locally verify confirmed facilities report cancellation with a native receipt check and same-page refresh.
- [x] Verify the 13-case repair cancellation packet in scratch PostgreSQL with real handlers, exact native event and replay, and verified isolated cleanup.
- [ ] Pass the exact protected facilities repair action replay.
- [x] Implement and locally verify explicit confirmation of one eligible caller-owned 29-1 appointment through the versioned workflow.
- [x] Mount nine hosted Counseling cancellation cases and exercise the real handlers, native PostgreSQL with RLS, exact receipts and fixture cleanup locally.
- [x] Verify nine protected Counseling cancellation cases on `2427eee`, with exact owner readback, unchanged protected owner and fixture/identity cleanup.
- [x] Mount twenty authenticated service boundary cases at 30-1, 30-2, 31-2 and 35-1. Correct the Traditional Chinese possessive routing found by the evaluation.
- [x] Verify all twenty protected service boundary cases on `2427eee`, with exact pinning and verified cleanup.
- [x] Continue a verified partial reply when exact missing-detail coverage improves and another distinct source is available. Recover actionable rejected drafts within the same cap and keep the best verified reply on terminal failure.
- [x] Exercise four observed checks, a third-draft rejection followed by verified recovery, a duplicate source, a lost detail, reviewer outage, time, and persisted activity through the actual public endpoint with controlled providers.
- [x] Replay four pinned public questions on exact protected `0c0ac77`. Verify the OneDrive reply recovered on check three, pursued another lead and kept its verified partial. Confirm both archive languages.
- [x] Correct the library source selection and response language in controlled real-handler tests, including independently readable primary contents and human-verification fallback.
- [x] Follow another eligible publisher after a known notice sign-in gate and an empty targeted search. Verify exact recovery, exhausted search, deadline, and non-gated controls.
- [x] Reproduce the hard two-check stop on the production code revision. Verify a third check using already-read evidence in the remaining time and a fourth after discovering a different publication. Preserve actual review counts, saved activity and the final stop reason.
- [x] Verify the revised Teaching Feedback, equipment routes and Conduct counts on the same protected revision with exact scoped read and cleanup proofs.
- [x] Grade dormitory notices, aid claims and student conduct catalog destinations against their native records. Test the exact saved fields, empty result and unsupported change or settlement boundary with controlled handler and independent grading.
- [x] Pass the 12 corrected catalog questions on exact protected `f74c3bf`. Verify all four cases and disposal for each of 34-2, 37-1 and 38-1.
- [x] Continue to a different publication when a deeper draft still fails after checking distinct sources and the latest search found no links. Verify both recovery and exhaustion, and read unused leads before retrying a read.
- [x] Read the published Library opening hours and the separately linked public weekend and holiday tabs. Exercise English, Traditional Chinese and signed-in conversation follow-ups against the dated capture.
- [x] Replay all 99 eligible private service-note and guest questions on an exact protected deployment, with 98 unchanged paired readbacks, matched mixed timetable and tuition results, and verified cleanup. Keep the injected read outage in the local suite.
- [x] Mount signed proof of zero private reads for the 14 frozen Student Leave navigation and access questions in controlled handlers.
- [x] Pass all 14 Student Leave boundary/navigation questions on an exact protected deployment with signed zero-read evidence and verified fixture cleanup.
- [x] Confirm paired unchanged readbacks for the nine private 34-2, 37-1 and 38-1 catalog cases. Run link-only navigation separately.
- [x] Support safe same-topic public contact follow-ups from a signed-in chat and a separately confirmed 27-1 withdrawal in local tests.
- [x] Exercise 17 parts of the 27-1 owner and withdrawal lifecycle through actual handlers. Compare paired page responses with independent SQL evidence. Verify exact one-row mutation, same-receipt replay and unchanged unrelated records on scratch PostgreSQL.
- [ ] Verify the 27-1 workflow and withdrawal on a hosted test deployment with its exact additive migration and real owned confirmation receipts.
- [x] Complete 11 release-pinned 28-1 Tutor Evaluation requests and verify fixture disposal. Preserve the initial readback and selected-ratings attribution failures.
- [x] Verify complete standalone Tutor Evaluation ratings directly against the selected saved fields and the original answer rubric. Pass all 33 targeted controlled checks.
- [x] Reproduce JSONB ordering with real scratch PostgreSQL. Hash the validated Tutor Evaluation projection consistently and reject switched owner proofs.
- [x] Pass the hosted Library's English and Traditional Chinese weekday questions on `f8ebca2`. Preserve its holiday failure and fix the exact hyphenated question locally.
- [x] Pass the English and Traditional Chinese weekday questions and the December 25 library closure question on protected `85b4bdc` with independently read schedule text and exact source.
- [x] Bind the 27-1 hosted confirmation transport to one exact native withdrawal, and test a lost receipt, a deliberate identical replay and rejection of alternate callers or payloads.
- [x] Complete the 11-case protected `85b4bdc` Tutor run. All paired native readbacks, selected ratings, pinning and cleanup passed. Preserve the saved-comment attribution and empty-submission failures.
- [x] Verify all 11 Tutor answers directly against the typed owned questionnaire in the controlled real handler while keeping the original independent scope and meaning tests.
- [x] Pass all 11 hosted Tutor cases on exact `1f082b9` with paired own records, one direct verification per reply and verified disposal.
- [x] Replay the original four-turn conversation on exact `1f082b9`, preserve each saved revision, independently grade overview and interview usefulness, and verify all 13 pins plus disposal.
- [x] Reproduce the 21-3 setup transaction failure using real PostgreSQL and the exact schema. Pass all three fixture families, 24 native reads and crossed-owner checks after binding serialized JSON as text.
- [x] Verify a named tuition instalment through the same scoped read and fresh retry. Test common balance phrasing, literal quoted labels, no matching charge and separation from other charges.
- [x] Keep both public clauses on a library question with registrar contact or Wi-Fi setup. Verify partial retention and signed-in isolation on the unrelated fee page.
- [x] Verify the 36-1 owned, hidden, missing and foreign document paths through the same simulated Storage registry and enforce metadata-only assistant access.
- [x] Mount the exact 27-1 action operator and prove its lease, revision, receipts and cleanup on disposable PostgreSQL. Confirm with a read-only plan that hosting still needs the exact additive migration.
- [x] Observe the protected `5430bd5` baseline for public companion and fee-remission verification. Record both quota failures and verified cleanup.
- [x] Check exact regular weekday library hours and literal fee-remission fields locally without calling the model. Preserve the original per-case acceptance rules and test both orders of a separate named balance request.
- [x] Pass both public companion questions on exact protected `54319c0` with independently checked facts, citation order and the explicit native schedule Activity step in the streamed and returned reply.
- [x] Pass all 20 isolated fee-remission questions on protected paired-charge `4d7cc15`, with exact paired readbacks, both access boundaries, 62 deployment checks and verified disposal.
- [x] Wire the exact-origin relay, bounded asset derivation and independently checked owned profile into the protected browser operator. Pass local incremental Activity and refresh tests on desktop and mobile.
- [x] Preserve the attempted `44283cd` browser run, including its first saved conversation, second save refusal, provider quota evidence and verified disposal. Reproduce the exact unpaid-tuition scope failure locally and check the corrected answer against an unlinked and a linked account.
- [x] Pass the same two browser turns on exact `53a7599`. Verify both durable conversations, expanded saved Activity, exact own HTTP and SQL readbacks, crossed-account isolation and disposal.
- [ ] Finish broader service and browser acceptance before production promotion.
- [x] Replay four public questions on exact protected `0b88ca1`. Confirm primary library links, English fallback, further search when sources are unreadable, the OneDrive partial retained after three checks, and both archived-page languages. The gated-publisher recovery branch also passed its controlled live-handler conditions.

- [x] Replay the 16 frozen health metadata cases on exact protected `53a7599` and verify both account readbacks and disposal.
- [x] Pass the independent PDF availability case and 11 mounted Moodle material cases on exact protected `6e819f5`. Verify private inquiry PDF bytes separately, exact own and crossed account boundaries, and disposal.
- [x] Verify local healthy health and named-charge answers in either order, a health exclusion, and honest partial answers for both injected reader outages.
- [x] Replay 265 signed-in routes in local Chromium, including admin denial and canonical Moodle links. Track missing native fixture coverage separately.
- [x] Verify the confirmed Learning Support submit flow in isolated PostgreSQL and simulated app hosting, including lost-response and receipt retries.
- [ ] Stage the pending Learning Support schema in an isolated hosted environment, test mounted real-data cases, and continue the wider semantic gates before promotion.
- [x] Correct the three offline fixture harness bindings introduced by the materials replay. Verify all 30 affected tests, then check the Ready manifest of exact test-only `b0068ad` and re-run its 43 adaptive verification checks.
- [x] Verify 10-1 and 16-1 clearance reads and denials in isolated PostgreSQL and the actual handler. Preserve existing grading predicates and verify no action receipts.
- [ ] Review hosted term and period bindings, then mount the remaining Graduation Clearance cases on the protected release.
- [x] Run the three frozen health and tuition combinations against exact protected `a69d553`, including page two and health exclusion. Verify per-caller native comparison and disposal.
- [x] Rerun the absent DTM and academic browser fixtures in focused local Chromium and record the 17 observed record checks separately from the prior full matrix.
- [x] Scope Academic Services 13-1 exact semester and course selection, verify all 11 frozen handler cases, and exercise six against isolated PostgreSQL.
- [x] Bind a 16-case clearance status packet without creating shared terms or periods. Verify isolated PostgreSQL and an unmodified pre-existing term state.
- [x] Execute the status and notes packet on exact protected `639f81b`. Preserve the answer failures, matched data and cleanup proof.
- [x] Verify the narrowed exact clearance recovery against the unchanged 16-case grader and actual isolated PostgreSQL without provider calls.
- [x] Replay the typed clearance recovery on exact protected `b9aa9b3`. Pass the unchanged 16 mounted cases and paired cleanup.
- [ ] Run the positive window cases after a suitable isolated fixture is available.
- [x] Mount and replay all 11 selected Academic Services 13-1 cases on exact protected `b9aa9b3`. Verify the native Activity event, scoped readbacks and disposal.
- [ ] Finish exact follow-up Quality and broader release acceptance before production promotion.

### Adaptive lookup follow-through [Issue #100]

- [x] Verify 15 mounted Moodle assignment questions and 11 teaching-feedback sample questions on exact protected `fe576ac`. Retain paired caller readback, distinct original teaching cases and verified cleanup evidence.
- [x] Pass all 561 compiled Chromium comparisons across 265 routes on one clean revision using synthetic login and record data.
- [x] Preserve the 0/2 hosted public About failure and verify the two audited fact answers locally against the checksum-pinned source.
- [x] Recheck both frozen About questions on exact protected `1e17255` and independently verify the deployment manifest. Both passed with one verification and one bound citation. The newer CI superseded the original run.
- [x] Reproduce and repair the third-check stop when the model reviewer truncates after a verified partial. Require a fresh official page for the fourth check and keep prior verified content under the time limit.
- [x] Stage the retained-partial change as protected `c123fd5`. Pass 94 focused controlled tests on the exact revision, then verify the Ready release and both unchanged public About smoke cases.
- [ ] Verify the complete Quality run, continue the remaining 11 original teaching cases and mount the remaining hosted service acceptance cases.

### Facility repair and scoped follow-up [Issue #100]

- [x] Pass all 13 protected repair cancellation cases with two account readbacks and verified cleanup.
- [x] Preserve the separate six-case hosted read failure and prove cleanup after stopping quota-exhausted requests.
- [x] Verify local facility repair answers without the model reviewer and pass the unchanged 15-case hosted packet on `fc357c6`, plus both local one-source failures.
- [x] Add independent fixture variants for the five non-clock Moodle gaps and pass 119 focused checks on exact `8d74216`.
- [x] Preserve the four independently cleaned-up Moodle packets on protected `8d74216`, including the accurate extra practice assignment and resulting 19/20 frozen grades.
- [x] Replay the same sample-only question with isolated School Affairs setup on protected `fc357c6`. Verify one match, no extra practice row and exact cleanup.
- [x] Bind the exact 52-1 selected, aggregate and crossed status packet. Pass seven native scoped cases in isolated PostgreSQL and eight separate synthetic browser checks.
- [x] Replay the seven certificate cases on protected `fc357c6`. Verify both caller scopes, the selected and aggregate responses, all 32 release checks and exact disposal.
- [x] Implement the two-source Student Leave and Moodle grade evaluation binding, with actual handler, ownership and migrated PostgreSQL acceptance in isolation.
- [x] Verify both companion orders on protected `d89152a` with independently checked native records and exact disposal.
- [x] Run all 40 original teaching prompts against isolated PostgreSQL and the actual handlers. Correct the no-read rubric and keep all cases in the denominator.
- [ ] Bind independent hosted teaching evidence and finish the signed-in release evaluation.


### Public unread-source continuation and scoped record checks [Issue #100]

- [x] Reproduce the stale two-check release and show the next unread evidence source can resolve a stalled draft.
- [x] Verify the fourth-check regression and the reloaded browser activity. Pin three public smoke requests to protected `fe340f3`.
- [x] Retry one classified temporary acquisition failure. Verify the third-check recovery and bounded-stop cases. Pin three public smoke requests to protected `85133e4`.
- [x] Run the eight local certificate cases and the local Moodle timing and confirmed tracker packets against migrated PostgreSQL.
- [x] Run the certificate receipt, portable assignment timing and confirmed tracker packets on protected `ebc5092` with exact fixture disposal.
- [ ] Evaluate the overdue original on November 16 from 18:00:00.001 Taipei time and start strictly before November 17 at 09:08:55. Run the three fixed calendar originals on November 17, starting before 23:58:55. Use the exact approved protected build and one fixture lease per family. Keep portable results separate.
- [ ] Complete broader signed-in service replay and production release acceptance.


### Cumulative signed-in and targeted course routing [Issue #100]

- [x] Replay all four original saved-chat turns in sequence. Validate the two independent reviews and persistence of versions 1–4.
- [x] Verify all 265 browser inventory routes and the specific Group Insurance saved-note and sign-in return.
- [x] Keep the original course/coaching DB301 case and its setup result. Bind a separate published-sample case and scope current-course plus coaching retrieval.
- [x] Mount 13 original Teaching Feedback questions without shared catalog changes. Exercise all original local cases and both independent empty histories.
- [x] Pass the 13 original Teaching Feedback questions on protected `7868e8e`. Preserve the published coaching quota failure from that revision.
- [x] Verify local course-and-coaching recovery on provider composition outage, and preserve the normal generated-draft review gate.
- [x] Pass and independently review the published course/coaching rerun on exact `1fc093f` after the provider outage.
- [x] Verify the three original Counseling and tuition compounds against migrated local PostgreSQL and actual handlers.
- [x] Mount and verify a combined protected Counseling and tuition lease with exact joint journal cleanup.

### Answer recovery across signed-in sources [Issue #100]

- [x] Verify the four unchanged Digital Academy remote-enrollment and unfinished DTM questions with scoped reads in the actual handler. Exercise a transient single-source failure, a persistent failure and crossed ownership.
- [x] Verify both Counseling and named tuition orders plus appointment exclusion when the reviewer rejects, hits quota or has no key. Preserve checked facts when one read fails.
- [x] Scope modern and Legacy graduation status to the selected report field and caller. Verify empty and crossed-owner reads.
- [x] Open the assistant on both School Affairs acknowledgment notices and keep focus, persisted history and the exact route on desktop and mobile.
- [x] Replay the three Counseling, four remote-learning, four notice and three graduation status cases on one protected revision with exact cleanup. Preserve the three additional graduation failures.
- [x] Add record-backed recovery for the unchanged graduation requirements, course lineage and eligibility-boundary prompts. Verify with a quota-unavailable provider in the controlled handler and pass the same three on protected `e3dff23` with the official eligibility boundary.

### Slow public review recovery [Issue #100]

- [x] Reserve time when an actual unread official page can resolve a public question. Exercise a slow reviewer, a genuinely different page, a duplicate page and no alternative lead through the real handler.
- [x] Pass the integrated API and evaluator tests on the exact candidate. Verify both public smoke cases and all six graduation cases on protected `e3dff23` with exact disposal.
- [x] Verify selected-term attendance, roll-call time, a missing current-term setting and an unsupported subterm hour total against the unchanged six questions in the actual handler.
- [x] Exercise ten new 31-1 and 32-1 questions in the actual handler against migrated PostgreSQL. Verify paired own and crossed snapshots. Cover navigation, tracked notes, unverifiable official outcomes and unsupported submissions without changing the original 100 cases.
- [x] Run the exact protected Attendance and international-service packets. Preserve the independent 19/20 result and both cleanup proofs.
- [x] Repair the specific named-course term absence hours failure, the original compact November payment question, and the 12 frozen Course Selection questions in controlled and migrated tests.
- [x] Replay all ten Attendance cases, all 12 Course Selection cases and six funded or verified-empty signed monthly answers on protected `5e6af59` with 33 exact pins and three verified cleanups.
- [ ] Verify the migration-dependent rental action and Learning Support in isolated hosting.
- [x] Mount and pass the two original 52-1 signed browser cases on exact `186f495`. Verify displayed text and Activity, the browser save, fresh-context restore, independent own/crossed readbacks and cleanup.
- [x] Verify the consolidated live evaluator counts both protected certificate results and retains the full release blocker for the other 28 browser cases.
- [ ] Complete signed browser dispatch observations before production acceptance. Use request-scoped server observation for zero-private-read assertions once a graph request is sent.

### Tutor Evaluation and tuition [Issue #100]

- [x] Verify both frozen compound wording orders and explicit questionnaire exclusion through the actual graph and migrated two-account PostgreSQL.
- [x] Bind the three frozen cases to a protected fixture with two independent unchanged scoped records and exact disposal.
- [x] Pass all three original Tutor and named tuition questions on exact protected `41a7dbe` with three matching release pins and verified two-owner disposal.

### Native browser fixture correction [Issue #100]

- [x] Verify all four original signed transcript turns independently on protected `87d5847`, with one check on each of the three record answers.
- [x] Prove exact cleanup of the Announcement Email staging failure and preserve the original failed report.
- [ ] Exercise no-profile cleanup and common profile staging in the evaluator, then run the six Announcement Email and Student Profile browser cases on an exact protected Preview.

### Later queued public sources [Issue #100]

- [x] Reproduce the two-check stop after a transient second review with the first three eligible queued leads unreadable or mirrored.
- [x] Continue through the bounded queue and independently verify the new notice on check three. Persist the time-limit reason if another page remains unread when the source window closes, and preserve any verified partial answer.
- [x] Check exact `f2f73e0`. Quality passed. Two public smoke cases passed and the unread storage notice retained its link with a generic answer.
- [x] Replay all three public smoke cases on protected `5e1e662`. Check exact link, named quota and date gaps, signed-out privacy, and founding year.
- [x] Verify and archive the interrupted Student Profile fixture cleanup. Reclaim local storage from the inactive sparse-ready checkout while preserving report hashes.
- [x] Replay both Certificate, all three Announcement Email, and both nonempty Student Profile cases on exact `5e1e662` with independent saves, restores, crossed reads and disposal.
- [x] Correct the empty Student Profile evaluator selector for the inline exit link and check it in the rendered app locally.
- [x] Replay the corrected empty Student Profile case on exact protected `2616472`, with verified disposal.
- [x] Mount the five frozen Club Attendance browser cases in the proof-aware aggregate evaluator, with controlled actual LangGraph and Chromium coverage.
- [x] Run the protected Club Attendance evaluator on exact `0c8815c`. Four cases passed and all five cleanups passed. Keep the outage case unverified until its independent transport-failure evidence is available.
- [x] Implement separate Club Student membership and current-semester evidence. Preserve the original questions, distinguish club status and the student's saved role, and refuse other-owner queries before a read. Verify the real handler and controlled Chromium save and restore.
- [ ] Finish the five original Club Membership browser cases with the distinct hosted privacy, empty and upstream-failure conditions.
- [ ] Verify the follow-up `7461124` on protected Preview, including its different-publication continuation after an unread indexed notice.

### Reported Wi-Fi and leave failures [Issue #100]

- [x] Reproduce the three exact prompts on protected `2616472` in sequence, including the class-absence question diverted to private leave history.
- [x] Route all three to evidence-backed public guidance in guest and signed endpoints, including signed-in Moodle and an existing private transcript. Confirm that these turns read no records or provider.
- [x] Replay the exact sequence on protected `473f17a` through streaming and Chromium, including saved Activity after reload.
- [ ] Continue hosted signed-in service checks, including Club Membership, and the broader release evaluation independently.

### Protected Club Membership [Issue #100]

- [x] Mount the original record, multipart, and empty Club Student cases. Cross-check owner-scoped membership and enrolled terms with independent SQL, grade the graph response before committing a browser save, and verify fresh restore and cleanup.
- [x] Verify all three selected cases against exact protected `ea56353`, including fresh restore, crossed-account readback and all disposals.
- [x] Add the original foreign Membership question to the protected runner and validate the exact refusal with both accounts nonempty.
- [x] Exercise the original outage question in signed-in Chromium with two actual handler reads rejected by the controlled upstream. Check the saved Activity and successful recovery when the reader becomes available.
- [x] Replay and separately grade all four original user questions on exact protected `ea56353`, with versioned conversations and 13 pins.
- [x] Run the foreign question on exact protected `42be958`, with three other signed cases, verified restore and complete cleanup.
- [ ] Independently verify the hosted upstream outage and finish the wider release evaluation.
- [x] Replay all 20 named emergency injury, health equipment, international-student rental tracking, and insurance cases on exact protected `42be958`. Verify both owners, every release pin, unchanged notes and disposal.

### Student guidance wording coverage [Issue #100]

- [x] Reproduce the link-only Wi-Fi setup reply and missing named-network classification.
- [x] Run the three original and three natural variants through guest, School Affairs and Moodle handler entry points with existing private chat history. Check that mixed questions and private leave actions still use their normal paths.
- [x] Verify all six prompts, streamed results and Activity restores in Chromium on exact `72e2e89`. [Issue evidence](https://github.com/LuxArt0317/std_edu_ai/issues/100#issuecomment-6904154028)

### Confirmed Student Leave draft [Issue #100]

- [x] Review the existing Leave form and reviewed-action receipts. Use a draft-only write with exact caller and operation binding.
- [x] Propose a draft from explicit dates, leave category and periods. Show the fields before confirmation and ask for missing details.
- [x] Verify the proposal, concurrent identical confirmations, changed retry, peer denial and ordinary Leave form in the actual endpoints and migrated PostgreSQL. Verify the review, receipt retry and exact editor link at phone and desktop widths in Chromium.
- [ ] Verify the isolated deployment before release. Keep the fixed Moodle question tied to its real Taipei time window.

### Venue request browser evaluation [Issue #100]

- [x] Replay the existing protected browser profiles serially on exact `72e2e89`. Verify disposal for all 17 attempts and record the 16 passing cases. The Club Attendance outage remains unverified.
- [x] Bind the original venue record, empty and other-student browser questions to separately observed account rows, streamed verification receipts and private conversation restores. Exercise the protected handler, browser request shape and receipt rejection locally.
- [x] Give standalone venue questions a third scoped read after two temporary service errors and retain an exact record link on exhaustion. Grade successful recovery, persistent failure and a foreign-row response independently.
- [x] Replay the three reported Wi-Fi and leave questions and three natural variants on the exact Preview that includes the venue retry. Verify all six replies and their Activity after a fresh reload.
- [x] Run all three original venue browser questions on exact protected `1db8d43`. Verify saved Activity, fresh restore, account isolation and complete cleanup.
- [x] Mount the original venue and fee companion in the protected browser evaluator with separately observed charges, signed replay evidence and altered-source rejection.
- [ ] Replay the original fee companion on matching protected Preview and verify exact disposal.
- [ ] Mount the hosted reader outage with separately verified evidence that the upstream read failed.

### Other-student Profile and Announcement Email questions [Issue #100]

- [x] Mount both exact frozen questions and grade the compiled refusal from the actual saved browser result, with zero answer egress and an independently populated peer account.
- [x] Verify both original refusals, exact restores and all fixture removals on exact protected `d7f160b`.

### Focused stu.best production release [Issue #100]

- [x] Build from current production source, keep the database schema at the current revision, and port verified Wi-Fi and leave guidance, privacy refusals and standalone venue recovery.
- [x] Preserve the existing student profile classifier and pass all 1,048 API/source checks on corrected candidate `5440ba5`.
- [x] Verify the corrected exact Preview, publish production build `5440ba5`, fast-forward main, and replay the reported questions on stu.best.

## Hybrid Plan-and-Execute and ReAct [Issue #100]

- [x] Audit existing LangGraph, planner constraints and public recovery against the requested hybrid behavior.
- [x] Add explicit plan, observation and feedback-driven scoped replanning without relaxing ownership or action confirmation.
- [x] Focused recovery, provider failure, deadline, action isolation and persisted-activity checks passed. Broader rerun stopped at user request; hosted acceptance remains pending.
- [x] Record validation and commit the isolated change.

## Conversational uncertainty replies [Issue #100]

- [x] Replace generic verification fallback with distinct no-source, timeout, temporary-failure and uncertain-answer wording in English and Chinese.
- [x] Keep verification evidence rules and stored attempt counts; simplify the unconfirmed badge.
- [x] Restart the local API for manual review. Automated suite remains stopped at user request.

## Conversation-aware local routing [Issue #100]

- [x] Diagnose repeated generic replies; local provider reported credit_balance_exhausted.
- [x] Route identity questions to authenticated identity and wait-related clarifications to the preceding known failure message.
- [x] Stop model composition on hard quota failure and explain credit restoration rather than promising waiting will help.
- [x] Restart the local server; verify both helper paths with zero network calls. Full model acceptance remains unavailable while credits are exhausted.

## Local model, context and attachment handling [Issue #100]

- [x] Inspect effective prior default (`gpt-5.6-terra`, low reasoning) and current official model guidance.
- [x] Configure local GPT-6.2 Astra/medium reasoning; model metadata returned 200. Inference remains unaccepted due to exhausted credits.
- [x] Expand shared request/model context to all 24 retained messages within 64 KB, preserving stored-chat limits.
- [x] Pass images through verification/correction and route explicit screenshot descriptions directly to image processing.
- [x] Add attachment-aware failure wording and restart local runner; API TypeScript and JS syntax checks passed.
- [ ] Unlimited durable archival memory is not implemented; existing database stores 24 messages. It requires a separate paginated storage/retrieval change.

## Visual evaluation workspace [Issue #101]

- [x] Inspect existing regression question bank and independent grader.
- [x] Build a standalone question sidebar, reference/actual comparison, evaluator panel and persisted run history.
- [x] Add run-one/run-enabled, cancellation, custom references and export.
- [x] Inspect initial rendered UI and deterministic persistence; no model batch invoked.
- [x] Add request-scoped model selection, reference archive/restore, image inputs and retained evaluator attempts.
- [ ] Manual acceptance of latest additions: user requested no further testing.

## Survey FAQ and missing source equivalents [Issue #102 — P0]

- [x] Read all consolidated survey questions and supplied URLs.
- [x] Read captured source pages and supplied IPIAC PDF; separate dated guidance from account facts.
- [x] Map supplied references to checked-in stu.best pages/assets and native service routes.
- [x] Compose 53 English FAQ entries with local answer links, arithmetic and applicability.
- [x] File P0 missing exact sources and conflicting IPIAC year/fee tables in #102.
- [x] Document and commit Markdown deliverable; no runtime tests, chatbot import or deployment.
- [ ] Resolve missing source/process coverage in #102 as a separate implementation task.

## Replace Answer Lab Q&A with survey FAQ [Issue #101, source #102]

- [x] Replace legacy seed questions with FAQ Markdown importer and full expected-answer prose.
- [x] One-time local migration backs up the old store, replaces old questions and clears their visible runs.
- [x] Preserve subsequent question edits and new runs across restarts.
- [x] Expose question/answer CRUD with clear edit, delete and restore controls.
- [x] No evaluation, model call or automated test; local startup applies the import.

## Publish Answer Lab [Issue #101]

- [x] Confirm user publication authorization and renewed correct Vercel project access.
- [x] Include independent HTML entry and stable deployment rewrite.
- [x] Add Google/admin-protected API adapter, owner-scoped SQL storage and selected-model run dispatch.
- [x] Apply only the independent evaluation migration; schema/RLS/history observed.
- [ ] Publish exact source revision.
- [ ] Record deployment status; leave model evaluations paused for manual acceptance.

## Shared chatbot presentation — local only [Issue #101]
- [x] Extract live chatbot message UI and reuse it for lab question, answer and activity.
- [x] Isolate chat styles from dashboard styles; disable lab mutations.
- [x] Keep saved expected answer separate from generated output and progress.
- [ ] Manual visual acceptance by user; no model or evaluation runs authorized.
- No push or deployment: user explicitly requested local only.

## Neutral chatbot strategy review — local only [Issues #100, #101, #102]
- [x] Audit the 53 saved questions/references and existing runs; keep references out of answering-agent inputs.
- [x] Run three fresh-agent trials with neutral raw evidence packets.
- [x] Fix public/help versus record routing, local links and mixed-label language.
- [x] Add the missing public IPIAC draft and query-selected source excerpts.
- [x] Check existing destinations before creating new pages: all 50 referenced routes/files already exist; exact payment-source content remains inaccessible (403).
- [x] Run focused routing/source checks and recheck local API paths.
- [ ] Full signed-in/provider evaluation of all 53 remains unaccepted; source/record gaps must not be hidden by prompt tuning.
- No push or deployment authorized.

## Default evaluation [Issue #101] — local only
- [x] Enable AI review after each answer by default; retain user toggle.
- [x] Confirm batch execution remains sequential, including awaited review.
- [x] Check frontend module compilation without launching model/evaluator runs.

## Parallel Answer Lab runs [Issue #101] — local only
- [x] Add bounded 1–4 worker queue, default 3; preserve shared request pacing.
- [x] Separate case activity and await the matching evaluation before reusing each worker.
- [x] Drain in-flight work, stop queued cases on 429, and cancel with the batch AbortController.
- [x] Prevent concurrent review state resets and protect result merges after sign-out.
- [x] Six pure scheduler checks and JSX compilation passed; no paid model/evaluator batch run.

## Spreadsheet reference refresh [Issue #101/#102] — local only
- [x] Read the requested sheet (53 data rows, six columns) and audit source notes/local mappings.
- [x] Create canonical docs/question-answer/README.md with all 53 exact question wordings and revised source-grounded answers.
- [x] Sync the lab by document hash/per-case fingerprints, preserving history and custom flags.
- [x] Verify all 31 prior runs unchanged and all 53 case versions updated; four source-sync tests and 74 local-link checks passed.
- [ ] Resume active answer-quality goal sequentially, one question at a time; after each group of about three rerun previously completed questions.

## [Issue #101] Shared chat client
- [x] Both browser UIs use websiteAssistant and existing authenticated/public clients.
- [x] Request-scoped model transport; save session/endpoint metadata.
- [x] Compile and isolated transport verification.
- [ ] Signed-in manual acceptance and remaining quality-goal question runs.

## [Issue #100 / #101] Conversational source-backed answers
- [x] Separate public scholarship rules from private award outcomes.
- [x] Prioritize source scholarship sections and compose public guidance using current turn/history.
- [x] Verify new wording and preserve checked facts if composition is unavailable.
- [x] Demonstrate changed wording with a real repeated question, then regress changed-agent answers (seven at >=70; unchanged templates skipped).
- [ ] Continue the remaining questions one at a time; next Q07 tuition deductions.
- [ ] Verify account cases through an actual authorized session.

## [Issue #101] Visible model-quality overview
- [x] Show AI evaluator percentages consistently in list, answer and run history.
- [x] Add model/range/status filters and score sorting.
- [x] Exclude outdated references and later failed/unreviewed attempts from passing aggregates.
- [x] Verify desktop/mobile filtering without a question batch.
- [ ] Resume source-agent quality work at Q06 current65, then remaining cumulative source cases.

## [Issue #100/#101] Public resource answers
- [x] Recover Q06 comparison focus and complete source-agent recheck.
- [x] Q29 calendar editions/downloads85; Q35 actual restored map95.
- [ ] Q47 About/background next.
- [ ] [Issue #102] Restore a valid phone-extension directory before treating Q36 as a complete source.

### [Issue #100] Current question checkpoint
- [x] Q47 registered About source context:85.
- [x] Q46 course navigation and independently verified conversational response:90.
- [ ] Continue remaining cases toward70 each, prioritizing working pages; retain failed trials and honest private-session gates.

- [x] [Issue #100] Q40 public transcript procedure80; personal reads remain protected.
- [ ] [Issue #100] Q41 club directory35: route source and preserve actual heading-only club names; then cumulative agent recheck.

- [x] [Issue #100] Q41 directory70 with actual headings/contact extraction.
- [x] [Issue #100] Seven-case retrieval recheck corrected after transcript regression; all>=70.
- [ ] [Issue #100] Continue remaining36 cases; prioritize readable pages, one at a time.

- [x] [Issue #100] Q42 recommendations85; Q43 music contact80.
- [x] [Issue #100] Q44 language admissions85; Q45 timing80.
- [ ] [Issue #100] Remaining32 cases and authenticated coverage; next cumulative after another changed-agent case.

- [x] [Issue #100] Calendar ceremony85, event examples80, source-row date/exam fallback90.
- [x] [Issue #100] Corrected cumulative source recheck and source-preserving focus-repair guard.
- [ ] [Issue #100] Remaining29 cases, including private cases without verified browser session. Continue readable public services first.

- [x] [Issue #100] Dorm fees/applications70; checkout80; repair75; dorm Wi-Fi90.
- [ ] [Issue #100] Remaining25 cases; prioritize existing public sources and retain private-session requirements.

## [Issues #100/#101] Earlier publication phase — superseded by local-only instruction

Do not resume deployment or cloud overwrite. Production was rolled back; staged candidate remains unpromoted. The latest user instruction is local work only.
- [ ] Prepare isolated release preserving current production shared-admin access.
- [ ] Validate build, publish through GitHub/Vercel and verify exact live revision.
- [ ] Back up cloud lab privately, replace with local53-question/151-run snapshot and verify stored equality.
- [ ] Resume quality goal afterward;29/53 reached target before publication.

## Phase Next: [Issue #100] Local chatbot model and thinking slash commands
- [x] Add /model and /thinking controls with keyboard selection.
- [x] Apply validated request-scoped settings to public and account chat.
- [x] Preserve selected settings in saved responses and verify locally.
- [x] Use GPT-6 Luna answers / GPT-6.1 Terra grading locally; do not change production.

## [Issue #100] Local Luna/Terra continuation
- [x] Preserve failed Q34 rechecks; investigate actual retrieval/verification failures.
- [x] Restore directory labels and equivalent local URL validation without exposing private records.
- [x] Confirm Q34 at85 on Luna/Terra, then move to Q36.
- [ ] Complete remaining questions and cumulative agent regressions; skip unchanged prepared answers.

## [Issue #100] Parallel source coverage (local only)
- [x] Campus lost-property guidanceQ37 reached75; stop tuning.
- [x] Native DTM submissionQ23 reached75; unchanged prepared guidance excluded from repeated regression.
- [x] Library discoveryQ25 reached70; stop tuning.
- [x] SafetyQ48=75 and fee-discountQ04=70.
- [x] Academic attendance/graduationQ20=75, verified1 after source-derived workflow coverage and real curriculum-plan navigation; stop tuning.
- [x] Funding-programQ08=70; Q04=70; stop tuning both.
- [x] Office-contactQ36=70 using native partial contact directory. Complete original extension book remains source gap #102.
- [ ] Cumulative previous retrieval-agent recheck after this shared-source batch; no expected-answer leakage.

- [x] StaffparkingQ51 improved40→85 from actual staffsections; stop tuning.
- [x] Q50=70 and Q53=80 from actual source-backed modules; stop tuning.
- [ ] Dedicated Codex browser/Computer Use connection needed for UI/private verification. Desktop/headless alternatives remain stopped per user.
- [x] Current cumulative regression Q19=90 and Q31=80 (API-only).
- [ ] Repair current regression failures Q45=45 and Q30=15; historical best scores are not current passes.

## [Issue #100] Current-version quality continuation
- [x] Q09=75 after complete scholarship source coverage; stop tuning.
- [x] Q30=70 and Q37=80 current regression repairs accepted.
- [x] Q25/Q34/Q38/Q40/Q41 current API-only regressions passed.
- [ ] Finish remaining retrieval-agent regressions and authenticated current-version private cases; preserve browser/session gate.

## Authorized publication [Issues #100/#101]
- [x] User explicitly requested deploying all current changes through the existing GitHub pipeline.
- [x] Runtime-import lint291files/0errors; isolated JS-only packaging passes without provider calls.
- [x] Reconcile remote release commits with local work in isolated integration; retain shared-admin actor/workspace access and current agent logic.
- [x] Run required gates, publish by authenticated owner GitHub merge, verify exact production revision and public lab/API boundaries. Signed-in execution remains manual.
- [ ] Resume unfinished quality/authenticated evaluations after publication; do not mark53-case goalcomplete.

## Authorized production release —25 November2026 [Issue #100, Issue #101]

- [x] Integrate latest GitHub main without overwriting shared lab/admin fixes.
- [x] Verify runtime import lint and JavaScript-only hosted packaging.
- [x] Run API/unit/build/handoff/dependency gates; repair integration regression failures.
- [x] Pass the complete assistant evaluation suite on the final release tree.
- [x] Publish through owner-authenticated GitHub PR/main pipeline and verify exact deployed revision.
- [x] Verify public lab entry, assets and unauthorized API boundary; record remaining signed-in acceptance.

All53question quality goal remains open; this release does not claim full private-account or production rendered-browser acceptance.

## Leave usage interpretation [Issue #100]

- [x] Distinguish counted request records from approved days/class periods and show date/status scope.
- [x] Add exact caller-scoped Q12 source reconstruction for grading; retain historical comparison limits.
- [x] Verify English/Chinese presentation, existing leave boundaries and caller isolation.
- [ ] Run Q12 through a real verified signed-in session and Terra grading; do not substitute fixture scores.

## Timetable grading [Issue #101]
- [x] Add caller-scoped Q13 timetable reconstruction and isolation checks.
- [ ] Complete real signed-in Q13 model acceptance.

## Q17 missing-term guidance [Issue #100]
- [x] Use existing course-history selectors to ask for unspecified academic year/semester before account reads.
- [ ] Verify with the real signed-in model evaluation; no fixture grade substitutes.

## Q18 compound academic outcome [Issue #100]
- [x] Confirm and repair graduation evidence exclusion caused by a grade/rank compound.
- [x] Preserve independent source families, term ambiguity and no inferred eligibility/rank.
- [ ] Run real signed-in Luna answer/Terra evaluation; authentication gate remains.

## [Issue #125] University fallback for uncopied pages

- [x] Keep captured pages and documents, and redirect eligible missing mirror routes.
- [x] Run mirror tests and TypeScript checks.
- [ ] Verify redirect after publication.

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


## Issue #156 — Release campus assistant updates through GitHub

- Verify packaging and focused assistant checks.
- Verify the exact Vercel production revision and guest access boundaries.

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

- #164: Route Moodle material inventory questions to the private imported source with qualified coverage and direct links. Local implementation pending deployment.

- #165: General discovery now checks an alternate authorized read after an empty view, including when planning stops. Verified Moodle materials, quizzes, tuition receipts, and existing grade coverage locally.

## [Issue #189] Authenticate campus chat and default to Hosted Agents

- [x] Require verified School Affairs sessions for chat and commentary.
- [x] Use Hosted Agents for chat and attachments. Keep account memory controls on the authenticated account service.
- [x] Verify guest denial, signed-in routing, TypeScript and live provider availability.
- [ ] Verify the deployed browser flow before a production rollout.

## [Issue #191] Remove fixed Hosted chat application limits

- [x] Lift the tool-call, tool timeout, question rate, prompt length, attachment-count, queue and history-count caps.
- [x] Keep API payload and hosting safeguards and verify long saved conversations with local PostgreSQL.
- [ ] Apply the conversation migration on the deployment database and verify the production rollout.

## [Issue #193] Restore production browser favicon

- [x] Diagnose the live homepage and standard browser icon URL.
- [x] Restore mirror icon declarations and verify the ICO fallback locally.
- [ ] Verify the Vercel release on stu.best.

## [Issue #195] Make GPT-6.1 Terra the Hosted chat default

- [x] Verify the provider can complete a Hosted turn with Terra.
- [x] Set the runtime and Auto display defaults together and run focused checks.
- [ ] Verify the signed-in Auto flow on stu.best.

## [Issue #138] Store original PDF files for database-backed course materials

- [x] Add verified Drive PDF links to the private asset index and check the migration with a rolled-back transaction.
- [x] Publish the shared Operating Systems PDF and verify signed-in delivery and guest denial.
- [ ] Continue the source inventory and remaining activity and workflow migration.

- [x] Import all ten listed Artificial Intelligence URL activities and verify their stored destinations.
- [x] Add CSV support beside the existing Drive PDF handling; verify signed-in download and public denial.
- [ ] Resolve the next missing course links and confirm the external interactive tool content if it becomes available.

## [Issue #138] Preserve linked Information Ethics presentations and readings

- [x] Verify all 13 course URL activities against the university source.
- [x] Import the activity records, 12 distinct files and searchable text, including the scanned PDF.
- [x] Apply the narrowly scoped PowerPoint asset migration and verify signed-in downloads, bytes and guest denial.
- [ ] Verify the PowerPoint publisher Git release and continue the remaining source inventory.

## [Issue #138] Import the current internship syllabus and verify Statistics gaps

- [x] Confirm the original internship syllabus and publish its searchable text and ODT.
- [x] Verify all ten Statistics course destinations and record the unfulfilled source gaps.
- [ ] Obtain usable source copies for the nine Statistics activity links and the textbook.
- [ ] Verify the publisher release and continue other courses while the Statistics sources are unavailable.

## [Issue #138] Import the management and animation material batches

- [x] Verify six Management Information Systems and seven Multimedia Animation activity links.
- [x] Import searchable text and nine original files with private byte and access checks.
- [x] Apply the original Drive presentation migration and verify signed-in UI.
- [ ] Complete review of the publisher change and move on to the other listed activity destinations.

## [Issue #193] Restore the tab crest after the reported placeholder

- [x] Check the production homepage, Moodle markup and shipped icon responses.
- [x] Declare fresh icon URLs with browser-tab sizes on both document entry points.
- [ ] Verify the new release assets and try the affected tab surfaces.

## [Issue #138] Import the complete Web Programming resource folder

- [x] Map each listed file to its source Drive item.
- [ ] Verify the bundle and publish each eligible original privately.
- [ ] Verify the signed-in file controls and guest denial on stu.best.

## [Issue #138] Preserve larger private Moodle originals

- [x] Add a bounded multipart storage scheme that preserves existing downloads.
- [ ] Verify owner-only part access and exact assembly with the 57 MB textbook.
- [ ] Verify the complete signed-in download in production.

## [Issue #138] Restore Database originals and the setup guide

- [x] Verify the fifteen Database folder entries and the exact original setup guide link.
- [ ] Preserve the ten PDFs, five SQL files and one JPEG in private storage.
- [ ] Verify live signed-in file controls, exact readback and guest denial.

## [Issue #193] Restore the campus tab crest in Safari

- [x] Check the production icon declarations and responses.
- [x] Add a bitmap-backed 16px and 32px ICO and cache the versioned icons.
- [ ] Verify the new production release and Safari tab rendering.

## [Issue #138] Moodle messages

- [x] Verify owner-scoped communication reads and draft/pending cancellation.
- [x] Add the inbox, outgoing requests, and sign-in return path.
- [ ] Verify the signed-in production inbox and outgoing view.

## [Issue #138] Moodle calendar

- [x] Add the month calendar and date-scoped reads for saved Moodle activities.
- [ ] Verify the production release and signed-in rendering.
- [ ] Compare university-only event controls and access once the official workspace is visible.

## [Issue #138] Moodle personal calendar events

- [x] Verify owner-only event CRUD, date limits and overlap in a rollback transaction.
- [x] Add personal event controls and include them in the month and daily views.
- [ ] Verify the migration and its frontend in production.

## [Issue #138] Moodle calendar export

- [x] Verify the saved course and personal calendar records support export.
- [x] Add day and month downloads and verify iCalendar parsing, dates, text, and UID stability.
- [ ] Verify release and authenticated browser download.

## [Issue #138] Browse saved Moodle courses

- [x] Verify the owner-only course projection and cross-account read.
- [x] Add the catalog, semester filters, search, and login-return routing.
- [ ] Verify live deployment and authenticated browser navigation.

## [Issue #138] Local Moodle completion and hosted tool coverage

- [x] Account for all 398 observed URL activity destinations. The 47 courses in the signed-in inventory have saved outlines and grade reports.
- [ ] Recover or obtain authorized replacements for 228 unresolved file destinations. Current breakdown is 107 Drive files, 17 Docs, 11 published Slides and 93 Moodle forum attachments.
- [ ] Verify detail workflow access for activities with no source link, including 9 assignments and 4 quizzes. Their saved outline entries are available locally.
- [ ] Verify every known Moodle workflow against its source and exercise the student-facing implementation locally.
- [ ] Register and verify an owner-scoped hosted-agent tool for every new API or database capability. Preserve agent routing and orchestration unless a tool requires a change.
- [ ] Verify the integrated local result before publishing any remaining changes.

## [Issue #218] Hosted campus guidance pilot

- [x] Register a two-stage guidance search and read for the default Hosted workflow.
- [x] Verify candidate-only responses, the chosen entry read, and API packaging.
- [x] Index all 53 FAQ questions with summaries and source links.

- [x] Combine keyword and semantic ranking over the guidance question metadata.

## [Issue #219] Shared tuition payment history

- [x] Register the personal payment ledger as a shared read-only tool.
- [x] Attach published tuition figures to the guidance entry and verify owner-scoped dispatch.

## [Issue #220] Hosted deadline partial replies

- [x] Set the total Hosted budget and reserve a final answer window.
- [x] Preserve completed read evidence and verify cutoff recovery.
- [x] Confirm live Terra medium tuition behavior.

## Hosted class timetable [Issue #94]

- [x] Add the verified, account-scoped schedule reader and Hosted tool.
- [ ] Verify a signed-in STU timetable source and import actual meeting records.
- [x] Connect stored Moodle instructors and verified School Affairs rooms and instructors in the Hosted timetable tool.

- [x] Check all visible School Affairs timetable years and add the year-filtered Hosted reader.
- [ ] Apply the timetable migration and publish private captures to the production project.

- [x] Copy all available timetable phases into private local storage and add the phase selector.

- [x] #169: Make Hosted answers and partial summaries more direct while keeping recommendations grounded.

- [x] #169: Add a helpful, proactive voice to the Hosted prompt.

- [x] #222: Reset the chat UI and Hosted API defaults to Terra medium; verify and deploy the change.

- [x] #224 Local DeepSeek chat adapter and web search.

- #224: Restored local guest chat and verified the public-only tool boundary and production sign-in requirement.

- #224: Switched the local DeepSeek models to OpenRouter and verified live cited public answers from both models.

- #224: Routed OpenRouter through the shared Hosted workflow. Verified a live signed-in Flash translation of the preceding answer without a new lookup, following a failed initial smoke attempt.

- #225: Added the Google-owner campus chatbot settings page and production migration. Local fixtures verified owner-only writes, settings persistence, and the guest switch. Production migration and rollout pending.

- #225: Added Winson’s Google account to the chat settings administrator allowlist. Shared settings and Google OAuth verification apply to both administrators.

- #225: Extended the chat settings allowlist to six Google accounts. Production remains pending.

- [x] #230: Add bilingual starter question editing, validation, and chat rendering.
