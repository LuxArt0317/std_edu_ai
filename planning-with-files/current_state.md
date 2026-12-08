# Current local work — 3 December 2026

- Issues #224 and #225. Local checkout `std_edu_ai-moodle-hosted-production` serves campus chat at port 5173. OpenRouter and Hosted share partial-answer recovery, and OpenRouter uses the shared deadline and reuses repeated reads.
- Admin controls cover file attachments, image uploads, and the context-usage indicator. The image button is conditional on sign-in, saved settings, and model support.
- Focused tests, API and app type checks, runtime import lint, a mobile Chromium fixture, and live OpenRouter image, tool-call, and university-domain search probes passed. This update has not been deployed.

# Current state — 25 November 2026

## Checkout and release

- Active client checkout: `std_edu_ai-release-20261125`, branch `codex/release-handoff-20261125`, remote `LuxArt0317/std_edu_ai`. Original repository untouched.
- Last verified published release: `61e7b02889124f84b3b5fe4da0e75b99a06633c8`, Git-built deployment `dpl_4JpJ8m2SQnKiKdmqDiVsk2TWHugs`, promoted to stu.best after PR103. Later changes remain local.
- Release acceptance: exact-tree Quality45561021731 backend/browser passed; live public routes/assets checked. This does not establish current private-question acceptance.

## Goal remains open

All53 cases must reach70 with natural, grounded answers. Luna produces test answers; Terra6.1 grades independently. Do not substitute historical best scores or fixture tests for current acceptance. Work one question at a time; preserve failures and avoid regenerating already completed answers for grading outages. Unchanged prepared guides are excluded from regression.

## Completed baseline regression

- Label: `retrieval-regression-20261125`, source checkpoint f89ace7f, API-only public research, serial24cases. Exec76511 is TERMINAL; do not poll/restart it.
- Terminal baseline:15passed,6below70 (Q09=20,Q20=25,Q30=20,Q36=65,Q43=65,Q44=20),3ungraded (Q06,Q52,Q53) because grader transport timed out.
- Q04/Q45 had already passed fresh85/90 and were not repeated. Baseline used the old cached backend and v1 grader; later patches did not contaminate it.
- Private run artifacts and exact source checkpoint: `.evaluation-lab/bank-runs/retrieval-regression-20261125/`.

## Grade-only recovery after server reload

- Q06 existing answer:80, Terra6.1/public-source-context-v2.
- Q36 identical existing answer:90 with corrected native catalog evidence; old65 retained in history.
- Q53 existing answer:75.
- Q52 existing answer passed75 after the confirmed15s-versus30s grading-timeout fix. All baseline answers are now graded:19pass/5below. The grade-only fix preserved the answer and earlier history.
- Recovery receipt: `.evaluation-lab/diagnostics/regression-grade-recovery-20261125.json`. Exec51219 TERMINAL.
- Local store:53cases/315runs at last read; last cloud merge287runs/rev116. New local results have NOT been uploaded/deployed.

## Local fixes and verification

- f8b512d3: focus-only rejected drafts retain validated missing-detail labels as untrusted repair hints, not facts or a pass. Public reviewer interruption can recheck the same draft/evidence once with25seconds remaining, existing limits, no proposed action and no reread/rewrite.
- Public grader v2 prefers the current native contact catalog over its obsolete imported404 capture. Five contact rows are checked against registered hashes, literal source lines and field values. Rubric/weights/reference/70target unchanged; historical grades retained.
-29core/provider/graph checks and13grader-context checks passed. Provider timeout follow-up adds one further passing check. API types/runtime-import lint293/0 passed; JavaScript-only hosted dispatch packaging passed with0provider calls/3fixtures.
- UI lint:0errors/5warnings on unchanged hook/export/unused-variable code. No new rendered-browser claim.
- Earlier local private fixes: Q03 current-caller charge grading; Q12 leave-count units/date/status clarification and current-caller leave grading; Q05 page-backed scholarship navigation/history/status evidence; Q15 real curriculum-plan navigation and current/legacy report guide. Private grading source adapters currently support Q03/Q12 only.
- Q05/Q12/Q15 fixes passed focused contracts but still require real signed-in model evaluation. No universal graduation credits, inferred cohort, award/payment, attendance or approval claims added.

## Next actions

1. Q09 repair is loaded and accepted; local server currently exec40598 serves the latest f24c0a18 source and local audit-effort configuration. Do not restart during an active model/grade process.
2. Stop tuning Q09: latest fresh run scored95, verified2checks,46.5s producer. Continue Q20 next. The first post-feedback HTTP run still failed20 from two checker timeouts. Current-code first-review diagnostic supported15claims but rejected coverage: applicant scope, programme-versus-award obligations, and suspension/withdrawal repayment. Diagnostic intentionally blocked later calls and is not acceptance.
3. Continue Q20,Q30,Q43,Q44 one at a time. Q43 omitted published club social links; confirm the actual source projection before changing it. Q30/Q44 failed review timeouts; Q09 focus-only coverage feedback was previously dropped.
4. Complete real signed-in acceptance for the12private cases. Nine have historical authenticated production answers; Q17/Q27/Q49 have no saved private answer. Do not export browser tokens or impersonate the user. Dedicated Codex computer controls remain unavailable; no desktop/headless browser fallback is authorized.
5. After the next behavior batch, regress prior retrieval cases as required; skip unchanged prepared guidance and do not repeatedly retune scores already at70.

## Boundaries and handoff

No new deployment, provider configuration, database/schema change or account-role expansion occurred in this local follow-up. Real private acceptance remains unproven. Missing Q50 registration leaves were added to existing P0Issue102 without fabricating working forms. Keep the goal active.

## Latest Q09 diagnostic/configuration
The first diagnostic resolved through the private-store symlink into the preserved old checkout. It was stopped and its trace explicitly renamed wrong-checkout-aborted; no scored run affected. Corrected diagnostic imports absolute current-checkout modules and completed the first review in38s. New neutral response-needs notes follow its source-backed gaps without inserting expected-answer values. OptionalOPENAI_VERIFICATION_REASONING_EFFORTkeepsunsetbehaviorunchanged;localignored.env.localnowsetslowfortheTerra6.1sourceauditoronly.AnswerLuna/mediumandgraderTerra6.1/mediumunchanged.12focusedsource/providercheckspassed;APItypes/lintpassedbeforefinalwording-onlyedit.Newcombinedconfigurationawaitsfreshmodelacceptance.

## Latest accepted Q09
Freshlabelq09-scope-audit-effort-20261125onf24c0a18scored95withLuna/mediumanswerandTerra6.1/mediumgrading;Terra6.1sourceauditorusedlocalloweffort.Answerverifiedafteronefocusedcorrection(2checks),46.5sproducer.Runandsource/configcheckpointstoredprivately;notbrowser/private/productionacceptance.Exec10675TERMINAL.StopQ09tuning.Fourretrievalcasesremainbelowtarget:Q20,Q30,Q43,Q44;private12casegatealsoremainsopen.Passinglatestresultsspanrecordedcheckpoints,notuniformlatest-codeacceptance.Newserverexec40598isactive;nopaidmodelrunactiveatthischeckpoint.

## Q20/Q30/Q44 acceptance and next Q43
FreshLuna/mediumanswerswithTerra6.1/mediumgradingpassedQ20=75(25.5s,verified1),Q30=80(41.1s,verified2),Q44=90(21.9s,verificationstoredinrun).Stopretuningthesecases.Latestsavedretrievalresults23/24meet70acrossrecordedcheckpoints;Q43remains.Fulluniformlatest-runtimeregressionstillneeded.ParallelreviewedlocalpatchesretainactualQ43InstagramcontactsandaddboundedQ16mixedcourse-planningintent.9rootfocusedchecksand16agentplanning/coachingchecks/types/lintpass;privateQ16modelacceptanceunproven.AuthquestionpendingforQ12browserrun.Nopaidmodelprocessactive;server40598stillcachespre-club/pre-planningmodules.Reloadonlyafternamedcommit/packagingcheck.

## Signed-in/public routing parity repair
Offlineactualauthenticated-handlerauditof41publicFAQquestionsfound7wrongprivate-snapshotselections(Q20,Q25,Q32,Q34,Q36,Q50,Q51).NewpublicSignedInDispatch.jsreusessharedpublicsourcepredicatesbeforeaccountselection,withqualifiedown/foreign-record/writeexclusionsandregisteredpublicroutesonly.Noauth/historyforwarding.22focuseddispatchchecks,types/importlintandthe41caseauditnowpasswith0privateselections/errors.Thisisroutingfixtureproof,notrealsigned-inbrowser/modelacceptance.Club/Q16patchiscommitted0ff1e623;routingpatchawaitscommit/reload.Q43lastpublicretrievalcaseawaitsitsonefreshmodeltest;privateQ12authquestionpending.

## Current checkpoint superseding earlier runtime notes
Local HEAD044bd644 serves on exec50855. Q43 passed100; Q09/Q20/Q30/Q44 passed95/75/80/90. The19-case post-repair regression exec76837 remains live, with16 cases passed70–100 through Q50 and Q51 started. New Q13 grading adapter uses the existing caller-owned timetable reader; complete/owner/cap/deadline checks and unlinked uncertainty are enforced. Real private acceptance remains pending the user’s Codex sign-in/run. No new deployment or cloud data sync.

## Terminal post-repair regression
Exec76837 completed19/19 at70orhigher, zero below-target/ungraded/errors. Exact results remain in .evaluation-lab/bank-runs/retrieval-regression-post-repair-20261125/summary.json; ledger reconciled preserving history. Together with five recent repaired-case passes, all24 public retrieval questions pass under the updated flow/configuration. Unchanged prepared guides were excluded. Private12-case real-session acceptance remains open. Q13 committed304821b7; types,9focused checks,294-file import lint and JS-only packaging pass. Local server50855 still caches044bd644; reload before Q13 grading. No deployment/cloud sync.

## Q17 next local repair
Audit found unspecified-term subject questions fell through exact course-history selection. Added bounded bilingual missing-term navigation clarification before account reads, linking existing11-1/11-2 pages. Explicit terms, follow-ups, compounds, writes, images and other owners retain their existing paths. This prepared guide was not paid-regressed per user policy; real private evaluation remains pending. No deployment.

Runtime reloaded after terminal regression: local exec68713 now serves0f5b17c7, including Q13 grading and Q17 clarification. Login route returned HTTP200.

## Q18 compound evidence repair
The exact Q18 initially matched grades but not graduation because the other-topic guard rejected its grade clause. Added bounded bilingual first-person compound intent selecting academicGrades and graduationReview as mixed guidance and allowing the independent graduation report predicate. Existing transcript/rank multi-scope clarification remains; no eligibility or future rank derived from grades. Focused intent/boundary checks, existing academic/grade/planning contracts, types and runtime lint pass. Real signed-in model acceptance remains unverified. Server68713 still caches pre-Q18 modules; reload before testing. No deployment/cloud sync.

Runtime superseding prior note: exec48696 now serves91d42cff with Q18 loaded; login route verified200. No paid model job is active.

## Full 53-case acceptance audit
Latest exact-version graded runs:41public cases >=70,1private case >=70 historically,11private below/ungraded/missing. This is not fresh53-case acceptance. The24public retrieval cases have recent Luna/Terra passes;17prepared/public guides retain prior graded passes under the no-regression policy. Q01/Q28/Q33 have later failed/ungraded attempts, recorded separately rather than erased by historical passes. Q01 later failure was the already repaired production TypeScript import issue; no answer existed to grade. The private state still has no new signed-in runs after06:55Z.
Q22 assignment-list selector correctly chooses open rows with deadlines/statuses; saved85pass retained and not retuned. Q27 selects the academic-services graduation report; no invented activity-deficit source added. Private detailed audit saved in ignored diagnostics/goal-completion-audit-20261125.json with latestAttempt/latestGraded separated. Codex tools still expose open_in_codex only, no browser control; real user-session acceptance cannot be executed by this chat.

## Private acceptance blocked audit
The same real-session gate persists across at least three consecutive goal turns. Rechecked local state:338total runs,18private runs, latest private run2026-11-25T06:55:11.786Z; no fresh private acceptance. Login endpoint returns200, so server availability is not the blocker. Available Codex tools expose open_in_codex but no computer/browser controls. Existing pending user request asks for real sign-in and a Q12 run. No token export, impersonation, desktop/headless fallback or fabricated acceptance is authorized. Further targeted behavior tuning requires actual current private failures; speculative edits and additional public paid tests are not justified. Mark goal blocked, not complete, until the user supplies a signed-in lab run or supported browser controls become available. Local server48696 remains available.


## Issue #104 local API tools checkpoint
Automatic API discovery and reviewed invocation are implemented locally in the release checkout. Fourteen catalog routes include aliases; nine are callable, with recursive control endpoints excluded. Sixteen focused tests, TypeScript and JS-only packaging passed. Local HTTP5173 responds200, but Codex browser connection failures prevent signed-in UI/model acceptance. Hosted migration is prepared but NOT applied; production flag remains unchanged.

## Issue #105 local repair
Guest personal intent now gates before public shortcuts, with sign-in-only activity. Public paraphrases can use semantic retrieval wording while composition retains the original question. Private dispatch revalidates its session. Focused tests, live intent checks, types/import/packaging checks pass. Local5173 restarted; no production deployment. Signed-in browser acceptance remains unverified.

## Issue #106
Fixed local API-preflight interruption: established grade intents bypass the generic loop; failed verification falls back instead of becoming a final generic response. Added focused academic-grades API contract and corrected DTM selector guidance. Activity no longer displays raw API paths/status.28focused tests pass with full types/import/catalog/JS-only packaging. Local server restarted; no deployment or production data mutation. Signed-in browser acceptance remains unverified.

## Issue #107
Codex browser confirmed a restored session for the user account, not anonymous private retrieval. Added visible verified email and Sign out. Browser sign-out succeeded, private chats disappeared, and anonymous “what are my grades” returned only the login handoff. Academic grade-only planning/read/evidence now excludes practice and DTM substitution. Concise sample provenance remains; ordinary stored records get no blanket unofficial disclaimer. Local server62707 running; production unchanged.

## Issue #108 unified discovery — local
Implemented shared LangGraph planning/tool/verification flow for guest website search and authenticated API discovery. Public index842chunks/491destinations, all842vectors cached. Public-only hybrid retrieval, full bounded document reads and indexed-link following; no expected answers or private rows indexed. Planner Terra is independent of selected final-answer model. Live calendar discovery and unseen commencement paraphrase passed with source verification; anonymous forged identity returned sign-in only. Existing specialized paths remain fallback. Local flags enabled; restart running on5173. Production unchanged; signed-in live model acceptance remains outstanding.

Final Issue108 endpoint checks: unseen stage/commencement phrasing returned June12,2027 with website search/read/composition/source-check activity; laptop-online phrasing returned source-backed campus Wi-Fi setup without a Wi-Fi keyword. Both independently verified. Forged-account anonymous grades request returned authentication-only handoff. Final planner uses Terra; final answer remains selected model.

## Issue #109
Implemented API-operation/scope completion review and read-only alternate-source recovery. Added owned released-assessments API scope for existing stored quiz items; no seed or DB mutation. Signed-in Codex browser returned the stored assessment value rather than link-only handoff. Transcript was empty; DTM overview total blank and detail report unavailable. Compact generic API composition/audit retains exact-reference checks.36focused tests +18existing verifier/native regressions pass; full types/import/JS-only packaging pass. Local backend restarted; production untouched.

## Issue #110 — local Moodle import in progress
Canonical release checkout remains active. Private local SQLite has47courses,114pages,694activities,366literal table rows;47pages are user-grade reports and20areactivitydetails. Own imported navigation/course/grade overview and shared authenticated dtm-library API implemented.661linkedactivities and external files/embedded media/threads remain uncopied. Codex browser transport disconnected, including recovery attempts, so final rendered UI acceptance is not claimed. Local tests verify persistence/isolation/hosted disablement; types and import/packaging checks pass. No push/deploy or production DB mutation. Source captures stay outside Git. Resume via signed-in /dtm/import database-derived queue when Codex browser reconnects.

Final local verification: SQLite integrity_check=ok and mode600; /dtm HTTP200; anonymous dtm-library HTTP401. Server restarted with updated handlers at127.0.0.1:5173 (exec session53011). Two focused SQLite/security tests, API/full types,319-file runtime lint,14-route API catalog lint and JS-only hosted packaging pass. Final original-versus-local rendered parity remains blocked by browser transport.

## Issue #111 — imported Moodle score reader
Connected the established DTM grade evidence path to owner-scoped imported reports, alongside semantic API discovery guidance. Normal library reads exclude661pendingcapturelinks; explicit view=coverage retains import administration. Overview includes literal total/range/percentage/rank and local URLs. Existing native UUID routes retain their source. Imported composition now uses a compact record prompt with35second/6000token bounds; independent audit remains.33focusedtests,full/APItypes,320file runtime lint,14route catalog lint and JS-only packaging pass. Actual47course source projection is13530bytes. First live Sol composition timed out under old15second cap; after correction, liveGPT6.1Sol composition answered2219characters and independentverificationreturnedok=true. This was source-to-model acceptance, not a full signed-in browser chat replay. Local server restarted; no deployment/cloudchanges.

## Issue #112 — conversational acknowledgments
Immediate receipt is separate persisted message metadata; collapsed one-line activity uses actual tool reports, stays open when expanded, and precedes final content. Shared live/lab renderer updated; working drafts hidden. Actual signed-in browser observed receipt immediately, tool progress while expanded and final reply afterward.24focused checks,76supplemental regressions,3timeline checks,SSR order/draft/persistence checks,full types and runtime packaging pass. No deployment.

Issue111 browser follow-up discovered imported evidence was rejected by the whole-result16KB bound and the native-only formatter. Added a strict imported payload branch and imported local route validation without weakening native validation; compacted all47courses to15,646bytes including the full wrapper. Temporary-SQLite test now passes through the actual supplemental adapter. The post-fix grade answer still needs a fresh full browser run; prior browser result demonstrated the old failure, not this fix. Local backend restarted after code changes.

## Issue #113 — activity disclosure motion
Shared activity panel now expands/collapses with220ms measured-height motion, cancelable on rapid toggles, with reduced-motion/native fallback and keyboard support. Browser verified transitional height/overflow and settled open/closed states using a saved chat, without new model calls. TypeScript and targeted lint pass. Local HMR serves the update; no deployment or server restart required.

## Issue #114 — contextual commentary and identity follow-ups
Removed canned phrase helper. Live chat now starts model commentary alongside the actual answer, repeats requests on10second ticks using the current question/recent6turns/observed statuses, persists up to12bounded updates, and stops on completion/cancellation. An independent commentary check rejects premature answers, identity/access claims and retractions. Failed/late updates are skipped; actual delivery cadence depends on provider latency. Auxiliary model defaults6Luna and may be overridden by OPENAI_CONVERSATION_UPDATE_MODEL. No new API Function or dependency.
Identity requests now run before unrelated discovery; adjacent are-you-sure/really follow-ups resolve recent user intent and recheck the current verified session. Final identity wording is model-written from verified facts and independently checked, retaining a safe direct fallback. Actual browser confirmed contextual final confirmation; early interim contradictions were caught and then corrected. Post-check live progress wording returned200.8API/7unit checks plus types/import/catalog/packaging passed. Final strengthened commentary checker was not re-run in a full long-duration browser interaction. Local only; no long-term cross-chat memory implementation or deployment.

2026-11-27 Issue #115: Local loopback chat now retains verified source-linked historical answer snapshots independently of the rolling conversation. Session short-term + account-keyed browser long-term (80 entries/30days), owner isolation, bounded recall, status/clear commands, evaluation custom-transport bypass. No cloud writes/deployment. This is historical answer memory, not a lossless raw-evidence ledger or cross-device memory. Fresh private claims still require server-authorized sources. Focused memory checks and TypeScript/runtime-import lint passed. Full signed-in model recall acceptance remains unverified. Planning skill files absent in this checkout; existing monolithic planning used.

2026-11-27 #115 production preparation: signed-in browser persistence replaced by authenticated backend Supabase memory, service-role-only save, owner RLS, 30-day expiry/80-entry cap, generation-fenced clear, evaluator/probe bypass. Migration pending/unapplied; flag remains off. Disposable PostgreSQL owner isolation/cap/expiry/stale-save checks passed; six Node memory tests, API typecheck/import lint/compilation passed. Hosted staging acceptance, daily purge configuration and secret/flag enablement remain release gates; no push/deploy/cloud mutation.

2026-11-27 #116: Removed10second commentary interval; immediate acknowledgment remains, later updates only on meaningful events with45second cooldown/max2. Added10-turn removable FIFO with image attachments, scope reset, draft-preserving auto-dispatch and clarification pause/Use as reply. User explicitly cancelled steering; all steering controls/cancel-restart paths removed. Browser observed immediate acknowledgment, remove queue item and automatic sequential reply completion; this browser replay initially included steering before cancellation. Final no-steering source/type checks recorded separately. No deployment. Clarifications yield a graph run rather than persist an open checkpoint.

2026-11-27 #117 deployment in progress: Supabase migration count179, public tables213, all213RLS; memory/action schemas applied, cron assistant-memory-expiry active daily18:23UTC. Vercel production flags configured (memory, discovery, unified frontend, API tools; Sol answer/Terra reviewer and planner). Current production artifact has not yet changed. Rollback-only real DB memory QA passed with no fixture residue. Pre-release fixes prioritize native guides over generic public routing, preserve explicit course/year context on grades pages, refresh compiled-client auth fixtures and verification-retry accounting. No production success claimed until exact manifest and browser/API checks complete.

## Production deployment verified — 2026-11-27 (Issue #117)
GitHub PR #118 merged as 9f939e001df2bc9d75f31d065df5e2fbc335610c. Vercel production deployment dpl_ASgfRFjjmkRUvnuAj74Dbu4WQMxT is READY; stu.best/release.json matches that exact revision. Main Quality run45876039810 and candidate run45875106948 passed. Five public routes returned200; anonymous private assistant/data requests returned401 and guest grades requested sign-in without records. Signed-in Codex browser verified immediate receipt, sequential queued contextual follow-up, private conversation persistence, and two memory snapshots across new chat/reload.
Remaining acceptance limitation: historical recall question returned an unnecessarily broad current account-profile response instead of recalling the earlier confirmation. Memory storage is verified; useful historical recall is NOT fully accepted. Track correction under #115; #117 remains open for this acceptance gap. The local47course Moodle SQLite import is not deployed or migrated. No steering implemented.

## Issue #119 — local contextual Moodle API
Extended existing verified-owner dtm-library read API with course discovery by title/code/instructor, exact term filtering, grade-report capture availability, focused literal grade pages and ordered/paginated activity projections. Course and grade URLs match existing UI routes. Shared planner uses current course URL/recent conversation, discovers IDs, preserves term ambiguity and avoids broad-profile retrieval for location follow-ups. Twelve focused tests, both API compiler modes, app types and runtime/catalog lint passed. Anonymous live API401. Signed-in course-context chat acceptance is in progress; no production deployment. Planning skill absent; existing monolithic plan retained.

2026-11-28 #119 final local acceptance:53focused API/security/grade/discovery tests pass; API dual compiler modes, frontend types,322file import lint and14route catalog lint pass. Anonymous local grade/activity APIs401. Actual signed-in Codex browser asked “Show the grades for the subject I have open”: identified Operating Systems and literal report cells, gave exact course grade URL, verified once. Follow-up “Where is that report?” returned the same course-specific URL without requesting the subject again; opened destination and matched literal cells. Source-link admission now includes safe named local URLs returned by records, rejects external/credential links. Planning preserves retrieved evidence for final composition/audit; clarification necessity uses existing context. Earlier attempts exposed fallback/evidence-loss and missing link admission; corrected before final acceptance. No production deployment, cloud migration, invented scores, or steering. Local server5173 is running. Uncaptured source pages/materials/threads still require import.

2026-11-28 #120 local: excluded temporary sample subjects, practice scores, assignments and sample Moodle courses from snapshot/tool evidence and restored academic tables. Actual imported DTM data retained. No SQL deletion or deployment. Verification pending final checks.

2026-11-28 #120 final:31focused checks pass (16policy/tool/library/grade and15overview); app/API types pass,323file import lint passes. Local grade page200, unauthenticated library401. Overview contract now expects sample enrollments excluded while retaining personal DTM course rows. Database seed rows remain preserved; they are no longer student academic evidence or restored subject tables. Local5173 restarted; no push/deploy.

2026-11-28 #121: Added semantic social-conversation routing before signed-in identity/discovery and guest lookup completion. User self-reports and recent conversational recalls are attributed to what the user shared; no record query/verification badge, no permanent-memory claim. Mixed/current school data still routes to actual tools. Shared renderer omits temporary acknowledgment after completed social reply. Five focused conversation/privacy tests, API dual compiler checks, frontend types,324file import lint and14route compile pass. Live chosen-model trial acknowledged a synthetic family/country introduction and recalled it; actual local guest HTTP200 returned conversation grounding, empty activity, no verification, followed by correct attributed recall. A grades request remained lookup mode. Local5173 restarted. No production deploy or personal memory write/migration.

2026-11-28 #122: Added shared semester-grouped Moodle course/grade UI, compact literal totals/ranges/percentages, exact report links, chronological collapsible terms (ungraded terms initially collapsed), full-answer disclosure and safe navigation. Source-only adapter matches named answer subjects to retrieved records; marks are never extracted from model prose. Both dynamic and established verified grade replies supported. Saved browser/server views retain60course rows. Installed remark-gfm (npm audit0vulnerabilities), added conservative collapsed-table repair; actual existing saved user answer now renders a real accessible table.18focused source/discovery/persistence/repair tests, API dual types, frontend types and325file runtime import lint passed. Actual-component browser visual check used21owned stored courses across2terms and showed aligned grade fields. Broad year112 model replay failed/timed out before a structured result; full broad-query generation acceptance is not claimed. Private preview server/tab disposed; local5173 restarted. No deployment.

## Production verified — 2026-11-28 [Issue #123]
PR #124 merged as e8444d28c05f1a01c9c870a4f814a514147e57c8. Vercel dpl_6DxGHZvi4GfMUULghRdtgTsVaD2G READY; stu.best/release.json matches exactly. PR Quality46083592668 and main Quality46084143060 succeeded. Local API2184/unit548/evaluation1686pass22external-gatedskip; build and JS-only runtime packaging passed. Five public routes200, anonymous private data/assistant401. Production conversational introduction and contextual follow-up200 with no record activity or verification badge. Signed-in Codex browser rendered School Affairs and chat shell successfully. No migrations or private local Moodle SQLite upload; existing hosted data remains unchanged. Historical recall and full broad-query generation limitations remain open.

## Issue #125

University fallback is implemented locally. The original iOS guide did not load in automated checks. The change is pending publication.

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


## Issue #156

Release candidate includes pending assistant updates and hosted replay seeding. Production uses the existing Supabase-backed Moodle snapshot.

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

- #189: Campus chat defaults to Hosted Agents on the feature branch. Chat and commentary require a verified School Affairs session. Local provider smoke and authenticated route fixtures passed. No production rollout in this change.

- #189: Also verified a live Hosted response through the signed-in local browser and a separate signed-out browser origin with a sign-in link and no composer. The four HTTP routes returned 401 anonymously. Runtime packaging, TypeScript and both runtime lints passed.

- #191: Removed fixed Hosted chat quotas. Hosted uses OpenAI subagent defaults and a 280-second app budget within 300-second hosting configurations. The conversation migration passed a local PostgreSQL fixture. Production migration and rollout have not run.

- #193: Browser favicon fix is ready for release verification. The existing PNG crest assets are used by the public mirror and the conventional ICO serves the same crest.

- #195: GPT-6.1 Terra is the release candidate default for Campus Assistant Auto. Explicit model choices retain priority. Production rollout has not been verified.

- #138: Migration 20261201100000 is applied and recorded in production. All six Operating Systems activities link to the same private original PDF through the existing file control. Week 1 generated a signed-in download link. Storage bytes matched the source and guest requests were denied.

- #138: Production now has 476 saved pages and 347 missing details among 694 listed activities. The ten Artificial Intelligence URL activities have saved pages. Seven original PDFs and the original 420-row CSV are in private production storage. One Streamlit activity preserves its source route; the external application content did not load. Migration 20261201110000 is applied.

- #138: Production contains 489 saved pages. Of the existing 694 listed activities, 334 distinct URL destinations still lack details. All 13 Information Ethics URL activities now have saved text and 12 unique private downloads. Seven files are PowerPoint exports; five are original PDFs. Migration 20261201120000 is applied.

- #138: Production now contains 490 saved pages and 333 existing activity destinations without details. The current internship syllabus text and original ODT are live. Migration 20261201130000 is applied. Nine Statistics activities point to six Drive documents that reported missing files. The textbook PDF returned 403; the official OpenStax book page is available.

- #138: Production has 503 saved pages and 320 unresolved details among 694 listed activities. Management Information Systems and Multimedia Animation now have all 13 previously missing listed details, nine original files, and segmented searchable transcripts. Migration 20261201140000 is applied; two of 409 distinct document pages or slides yielded no text and remain accessible in the source files.

- #193: Versioned browser icons are in the release candidate. The old assets remain available. Production verification is pending.
- #193: Both live documents declared valid PNG icons, but Vercel marked the image responses no-store. The follow-up adds an explicit bitmap ICO, a matching root fallback, and cacheable icon responses. Safari tab verification remains pending.
- #138: Moodle message history uses existing owner-scoped communication records. Database rollback verified isolation and cancellation; production rollout is pending.

- #138: Added the private month calendar with saved assignment and quiz dates. The university calendar requires a signed-in browser to inspect remaining event controls.

- #138: Personal Moodle calendar events are implemented and passed owner, cross-account, overlap, and form checks. Deployment is pending.

- #138: Calendar downloads are implemented. TypeScript and parser round-trip checks passed. The 129 remaining Moodle URL details lack destination metadata in the saved listings. The source browser was unavailable.

- #138: The saved Moodle catalog lists the signed-in account’s courses. Focused route, form-state, TypeScript and live DB ownership tests passed. Awaiting release and browser verification.

- #138: User changed the release gate to local work until full completion. Course catalog is in the local Moodle worktree; PR #216 is unmerged. Production remains ab54f3e5. The existing hosted Moodle course/grade tool already covers the catalog data. The university session is expired and awaits sign-in.

- #138: Added a local hosted-agent tool for upcoming Moodle personal events. Fixture verified caller-scoped reads, Taipei boundaries and truncation. University sign-in handoff is pending.

- #138: Recovered checksum-validated local build inputs. All 28 learning-entry checks passed. A simulated hosted session registered the calendar tool, dispatched its call through the caller-scoped reader and received the returned event. University sign-in handoff remains pending.

- #138: Local application/API TypeScript and both runtime linters passed. Compiled hosted API packaging verified authenticated dispatch and guest denial with no provider calls. The Moodle calendar API test passed. Vite produced an in-memory bundle containing the catalog and calendar export using Node 24.18.0. Static asset packaging and signed-in source checks remain pending.

- #138: Restored 397 missing public build inputs from checksum-matching local files. Offline verification passed for all 404 documents. The full local Vite build reached static page generation, which failed with ENOSPC even with clone-assisted copying. Removed the incomplete generated dist directory. Signed-in source handoff is still pending.

- #138: Verified the loopback local frontend and API using fixture configuration with no production proxy. The course catalog and alias, calendar, messages, relevant components and crest responded with HTTP 200. Unauthenticated Moodle records returned HTTP 401. The fixture server was stopped. University sign-in remains pending.

- #138: Local browser fixture verified the catalog’s signed-in semester alias, multilingual code/instructor search, direct course link, single authenticated request, and guest login return. The older course UI suite stopped before geometry and accessibility checks because its fixture did not produce native course sections. The authorized university sign-in handoff remains pending.

- #138: Local signed-in browser fixture downloaded and inspected two Moodle calendar files. The all-events file contained personal and course records, while the personal-only file excluded the course deadline. Taipei timestamps and a multi-day duration serialized correctly. The test used fixture responses, and the university sign-in handoff is still pending.

- #138: Updated the compiled course acceptance fixture for the current main entry, exact material route, and crossed-account 404 response. All six browser checks passed against the locally compiled bundle, including responsive course geometry, direct activity links, account switching, and consistent paging. University sign-in remains pending.

- #138: Verified all six course-resource browser checks against the locally compiled bundle. Updated the fixture to recognize the current entry name and mock the existing public-options and owned-library requests. No application or production changes. University sign-in handoff remains pending.

- #138: Updated the grade-report browser fixture for the current compiled entry and mocked background reads. All eight grade-report checks passed against the locally compiled bundle. The test used no live provider or student data, and the university sign-in handoff remains pending.

- #138: Ran the actual static asset copier and existing build-assets checker against a memory-backed output. Verified 3,962 manifest assets, 393 generated satellite pages, the homepage and application shell, and 56 generated dependencies. The real disk output remains unverified after ENOSPC. University sign-in handoff is still pending.

- #138: Moodle course search bookmarks retain a validated search term across the sign-in return. Application TypeScript and all 28 learning-entry tests passed. The signed-in university source handoff remains pending.

- #138: Local Moodle course aliases open their saved course, and supported activity and quiz-review links retain their selection after sign-in. Focused URL checks and the learning-entry suite passed. The source sign-in handoff remains pending.

- #138: Browser fixture completed a mocked sign-in callback and opened the selected quiz review. A saved university-style course link opened its local outline. Added regression coverage for valid, duplicate, foreign, and mismatched selectors. The university source sign-in handoff remains pending.

- #138: Reconnected to the signed-in university Moodle in Codex. Opened the Operating Systems course (92665) and verified that all six listed URL activities (724430–724435) render a resource heading and embed a destination. Destination availability, import, and the full resource audit remain outstanding. No deployment.

- #138: Saved six Operating Systems URL records to a private local SQLite audit database. All six resolve to the same Google Drive PDF preview, whose title identifies Weeks 1–3. The database read back each destination for its staging owner and returned no pages for another account. PDF contents and course-wide coverage remain unverified.

- #138: The full on-disk local build now passes with recovered disk space. The hosted API packaging check verified authenticated fixture dispatch, guest denial and zero provider calls. The generated site asset checker passed with 56 dependencies. All nine focused Moodle library, calendar and course-view API tests passed. Source inventory and imports remain incomplete.

- #138: The shared Operating Systems Drive PDF opened in the viewer and exposed 30 pages. Navigation from page 1 to page 30 succeeded. PDF bytes are not yet stored locally. The Moodle library assets view currently queries Postgres even in local SQLite mode, so a local asset read path remains needed for end-to-end verification.

- #138: Downloaded the shared Operating Systems resource PDF through Drive and verified the private local copy contains 30 pages and matches the downloaded file byte for byte. App delivery and the remaining course resource audit are pending.

- #138: Registered the downloaded PDF as one owner-scoped binary in private SQLite staging. Verified six resource joins returned identical original bytes and a different owner returned no rows. App downloads still require integration.

- #138: Implemented local owner-scoped file metadata and an authenticated attachment read. Verified the staged PDF digest, guest denial and isolation by owner and course at the store layer. Browser delivery and the wider inventory remain open.

- #138: Verified the local HTTP download with the real saved PDF and fixture accounts. Original bytes and attachment headers passed. Guests receive 401, other accounts receive 404, and malformed selectors now receive 400. Browser download remains unverified.

- #138: Course activity links now resolve exact owned pages beyond the 150-page local overview. Verified the exact lookup with a 151-resource fixture and passed application TypeScript and eight focused tests. Rendered download remains unverified.

- #138: Verified all ten URL activity pages listed in the Artificial Intelligence course and imported their exact destinations into private SQLite. Owner read-back passed for every destination and a second owner returned zero pages. Destination content, course outline import and overlap with the 129-item baseline remain unverified.

- #138: Imported the 46 visible Artificial Intelligence course activities in signed-in outline order. Verified ten captured detail joins, two matching Recommendation Algorithms results with exact local links, and owner isolation. Other activity details and linked files remain pending.

- #138: Imported five Artificial Intelligence assignment status tables. Verified submitted status, parsed deadlines, exact local links and owner isolation. Submitted file names are recorded; original submission files were not imported.

- #138: Imported ten more Artificial Intelligence assignment status views. The combined owner-scoped assignment projection now verifies 13 submitted and two not submitted, each with a parsed deadline and local link. This batch captures status, grade state, deadline and last modification.

- #138: Imported the remaining 17 Artificial Intelligence assignment status tables. All 32 visible assignments now have verified status, deadline and exact local link in staging. The projection returned 24 submitted and eight not submitted. Assignment descriptions and file bodies remain outside this verification.

- #138: Saved three forum listing pages and one text page for the Artificial Intelligence course. All 46 outline activity routes now have a local record. The populated listing retains 20 discussion links with neutral labels. Thread bodies and linked files still need verification.

- #138: Added and ran a read-only SQLite coverage audit. The current staging database has two courses, 46 linked activity records, and one missing course outline (Operating Systems). Source and linked content verification remain separate.

- #138: Imported the Operating Systems outline and both verified empty forum views. The private coverage audit now reports two saved outlines and 54 listed activities with saved pages. Exact material search resolves the Week 3 activity. The wider Moodle inventory and linked contents remain open.

- #138: Imported the Information Ethics outline and verified all 13 Moodle URL destinations at the link level. Stored canonical Google document URLs without share-query metadata. The course has 19 visible activity listings; four assignment and two forum details remain pending.

- #138: Imported four Information Ethics assignment status views and two empty forum views. Owner read-back verifies all 19 listed routes and four deadlines; one submitted and three not submitted. Linked file contents remain open.

- #138: Imported both the internship and practical project course outlines and their four observed empty forum pages. Private staging now has five outlines and 77 listed activity records.

- #138: Imported owner-scoped Moodle grade reports for all five staged courses, including 36 item rows displayed as ungraded. Verified each course report is available, totals remain literal dashes, and another owner sees no reports.

- #138: Saved a private baseline of 47 unique course-report links from the signed-in Moodle grade overview. All five staged courses reconcile to that inventory, leaving 42 courses outside this staging database. This is an account-visible catalog baseline, not an audit of every site page or other local worktree.

- #138: Linked the read-only local coverage CLI to the optional private grade-overview baseline. Verified 47 observed courses, five staged outlines/reports, and 42 missing from both. Also verified operation without a baseline.

- #138: Located an existing private SQLite capture in a separate worktree and audited it read-only. It matches all 47 observed course IDs, with 47 outlines and grade reports, 694 activity listings, and 370 URL listings without a saved detail page. All 29 URL details in current staging match missing legacy activity keys. The two databases use different owner IDs, so records were neither merged nor reassigned. The historical 129-item subset has not been reconciled.

- #138: Extended the coverage audit to classify URL activity pages separately from saved destinations. The existing 47-course capture has 19 saved destinations, nine saved URL pages without a destination link, and 370 missing URL pages. The newer private staging audit verifies 29 saved destinations. The captures remain separate pending owner verification.

- #138: Imported four newest-term outlines with 31 visible activity listings. Ten Website Database Design assignments were displayed without links and remain unavailable for direct detail capture. Private staging now has nine outlines and 108 activity listings.

- #138: Imported eight verified resource destinations for Website Database Design and Internship V. All eight join to the owned outline; the audit now counts 37 stored destinations and nine URL pages still missing in staging. Drive file and folder contents were not imported in this pass.

- #138: Verified nine Internet Marketing URL activity destinations and saved seven distinct Google Slides targets. The nine-course staging audit now has 46 URL listings with saved destinations. Linked presentation contents and broader course coverage remain open.

- #138: Imported all four linked Internet Marketing assignment status views. Verified three submitted and one not submitted, with exact deadlines and local links. All linked activities in nine-course staging have saved pages; ten unlinked assignments and wider inventory remain open.

- #138: Captured visible cutoff notes for ten Website Database Design assignments without source links. The activities projection returns all ten with unknown completion status. The separate assignments projection currently excludes unlinked rows; the HTTP/hosted behavior remains to be addressed.

- #138: Fixed the assignment projection to include unlinked listings with literal availability and unknown status. Verified all ten staged Website Database Design records and focused API tests. Added a Postgres migration for parity; cloud migration and browser verification remain open.

- #138: Verified the PostgREST response projection for unlinked Moodle assignments with a fixture. Availability stays visible, submission stays unknown, and the calendar excludes the row without a confirmed due date. Updated the assistant tool description. A live local Postgres migration run remains pending.

- #138: Executed the Moodle base schema, previous read function and unlinked-assignment migration in temporary Postgres via PGlite. Confirmed two authenticated fixture accounts with the same course ID each see only their own unlinked assignment and anonymous execution is denied. No hosted changes.

- #138: Imported four newest-term grade reports with 14 ungraded item rows. All nine staged courses now have owner-scoped grade reports. The baseline audit shows 38 courses outside this staging database.

- #138: Both private Moodle databases passed the existing seed dry run. Read-only key reconciliation found 30 staged URL pages absent from the 47-course capture and 86 overlapping payloads with differences. The dry run verifies structure and single-owner consistency within each database. It does not establish a common owner across databases or include staged binary files. No merge or upload occurred.

- #138: Extended the audit with local binary file coverage. Verified one 2,566,557-byte original file linked from six Moodle activities. Verified that the older 47-course database has no registered SQLite binaries.

- #138: Verified and downloaded the original four-page Internship V ODT from the linked viewer. Validated the package and verified owner-only SQLite readback. Two original files are now registered across seven URL activities.

- #138: Added local mode to the existing asset publisher so validation and private readback are repeatable. Verified the original Internship V ODT idempotently and rejected a source link with no matching owned activity page.

- #138: Downloaded the original 18-page Website Database Design Week 1 PDF through its verified Moodle resource and registered it with digest readback. Three files are now linked from eight activities in staging.

- #138: Downloaded all five remaining individual Website Database Design PDFs and verified each local digest. Eight files now cover 13 Moodle URL activities. The teaching-material folder and its nested files remain open.

- #138: Imported the verified Website Database Design teaching folder inventory, listing nine PDFs, the Assets folder, and its Code, Db and Images subfolders. Verified owner-only read-back. Three individual root PDFs and nested file contents remain open.

- #138: Verified and saved the three remaining root PDFs from the Website Database Design teaching folder. Their exact destination links are registered on the Moodle folder activity, and all three byte digests passed readback. Nested Assets contents remain open.

- #138: Verified three nested teaching folders and saved their exact links and five file listings. Original nested bytes are still pending.

- #138: Verified and saved the original teaching archive destination. Drive opened a virus-scan warning when asked to download the 56 MB file; the archive bytes remain pending. SQL and JPEG originals remain open.

- #138: Verified the exact Drive destinations and stored original bytes of both SQL teaching files. Validated text format and digest readback as attachments. The SQL was not executed. The two images and the archive remain pending.

- #138: Saved both original teaching JPEGs after verifying their Drive viewer titles and file format. Local digest readback passed. The archive is the remaining nested file.

- #138: Downloaded the SEO Basics PowerPoint through the linked Slides UI, validated the package and verified its stored checksum. One stored presentation serves two Moodle activities.

- #138: Registered four additional Internet Marketing PowerPoint downloads and verified each package and checksum. The browser session reset during the batch; Week 3 and Week 4 downloads remain pending.

- #138: Saved and verified the Week 3 and Week 4 Internet Marketing PowerPoints. All nine course URL activities now reference one of seven stored presentations. The broader Moodle inventory remains open.

- #138: Removed the hosted Moodle SQLite snapshot fallback from the runtime. Production-mode fixture reads use Postgres RPC only; missing Postgres configuration returns an explicit unavailable status. Local SQLite remains supported for development. Production configuration and data still require verification before promotion.

- #138: Added a packaged hosted-agent tool regression that runs the compiled Moodle assignments route in production mode. The fixture confirms the bearer reaches the Postgres RPC, visible unlinked rows retain unknown status, and missing Postgres configuration returns 503 even with a SQLite path set. No providers were contacted.

- #138: The hosted Moodle asset tool now returns filenames, byte sizes and a course link without sending storage locators or remote file URLs to the model. The compiled packaging fixture verified the result through authenticated Postgres metadata dispatch. Browser download behavior is unchanged.

- #138: Verified and imported the historical E-Commerce outline with 47 listed activities, including 16 presentation links and 29 assignments. Activity details and downloads remain to be verified.

- #138: Verified and imported all sixteen E-Commerce presentation activity destinations. They reference fifteen distinct Drive previews. Local material lookup confirms all sixteen detail pages; file contents remain open.

- #138: Verified the October 7 E-Commerce assignment cited by the user and five neighboring reflection pages. Saved literal instructions, dates and submission states, plus visible feedback scores where present. Verified exact local detail read-back and status counts. Submitted attachment bytes remain open.

- #138: Saved eleven additional E-Commerce reflection assignment details. All 17 reflections now have verified submission status, including eleven submitted and six unsubmitted. Two source views had no due date and remain blank. Other assignments and submitted files remain open.

- #138: Verified the last twelve E-Commerce assignment status views and both empty forums. All 47 listed activity routes now have local records. All 29 assignments have verified status, including 23 submitted and six unsubmitted. Preserved the observed zero score. Files remain open.

- #138: Imported the E-Commerce grade report with 29 grade-item rows, literal total and ranking. Verified the course and item scores independently of the assignment status views. Free-text feedback was not copied in this pass.

- #138: Verified four original E-Commerce PDF downloads in private SQLite. The duplicate Week 2 and Week 3 links share one stored file. Five download controls were used, but Chapter 3 did not produce a newly verified file and remains pending.

- #138: Retried and verified the E-Commerce Chapter 3 original plus the Chapter 6 and 7 PDFs. Verified stored checksums and exact activity bindings. Eight of sixteen presentation activities now have local files.

- #138: Verified and registered the original E-Commerce Chapter 8–11 PDFs. Twelve of sixteen presentation activities now have locally stored files.

- #138: Registered and checksum-verified the last four E-Commerce PDFs. All sixteen presentation activities now resolve to fifteen stored original files. Submitted files and broader Moodle coverage remain open.

- #138: Verified and imported the ERP midterm detail cited by the user, including literal submission and grading tables. Saved and digest-verified both original teaching attachments and the submitted image. ERP outline and other activities remain open.

- #138: Imported the full visible ERP course outline with 30 activities. The owned activity search returns the exact midterm page and its existing three saved attachments. Further ERP activity details remain open.

- #138: Verified and saved all thirteen ERP teaching resource destinations. The owned materials projection exposes thirteen exact activity links. Original resource files and remaining assignment details are open.

- #138: Imported the remaining fourteen ERP assignment status views and both empty forums. All 30 listed activity routes have saved pages. The owned assignments projection verifies ten submitted, two unsubmitted and three with no online submission required. Original teaching and submission files remain open beyond the verified midterm.

- #138: Imported the verified ERP grade report with 15 item rows and the literal total. Confirmed the grade report midterm score agrees with the assignment view. Free-text feedback was not copied in this pass.

- #138: Downloaded and verified the ERP syllabus, Financial Principle PDF, and two introductory SAP PDFs. All four are registered against their own activity destinations. Additional ERP originals remain open.

- #138: Verified and saved ERP Chapters 3–6 original PDFs with byte-for-byte readback. Eleven ERP files are now registered, including the three midterm attachments.

- #138: Downloaded and checksum-verified the five remaining ERP teaching PDFs. All thirteen ERP resource activities now have locally stored originals. Remaining ERP submission attachments and the broader Moodle inventory are still open.

- #138: Extended the seed dry run to verify staged file owners, source references and byte digests. Confirmed all 53 current binaries pass, the legacy no-binary database still passes, and a corrupted private temporary fixture fails. No assets were uploaded.

- #138: Downloaded and verified three Information Ethics PowerPoints. They cover four source activity links because two lessons reference the same file. Nine course URL activities are still missing original files.

- #138: Saved and verified all four remaining Information Ethics Slides downloads. Seven distinct decks now cover eight activities. Five additional Drive-linked resources still require file verification.

- #138: Saved the five remaining Information Ethics PDF originals and verified their SHA-256 readback. All thirteen Information Ethics resource activities now resolve to twelve private files. Submitted files and wider coverage remain open.

- #138: Registered and verified readback of two Artificial Intelligence exam PDFs and one CSV dataset in the private local database. Other course resources are still under review.

- #138: Verified five more Artificial Intelligence PDFs covering six Moodle activities. All nine Drive URLs in this course now have registered local files. The linked Streamlit application and other activity types are separate coverage items.

- #138: Coverage audit distinguishes recognized file destinations from ordinary links. The 11-course staging database has 71 of 72 recognized file destinations stored. The remaining course archive opened in Drive but produced no verified local file. The 47-course inventory still has 36 courses absent from this database.

- #138: Re-ran the coverage audit against the separate earlier catalog. All 47 inventory IDs have outlines and grade reports there, with 694 activity listings. Of 398 URL listings, 19 have saved destinations, 9 have saved pages without destinations, and 370 lack saved pages. This catalog has no staged file bytes and remains separate. The remaining archive retry reached Drive's size notice, then the browser download returned an error without leaving a local file.

- #138: Expanded file coverage to saved activities beyond URL resources. Current staging has 74 of 75 recognized course-file destinations, including three additional attachments. Confirmed that all 11 overlapping course IDs have different owner keys across the two databases. No records were reassigned.

- #138: Prepared a local migration and publisher change for exact Drive viewer links previously accepted only by local staging. Five URL-format checks passed. PostgreSQL execution and cloud upload remain unverified.

- #138: Executed the Drive viewer asset migration in an isolated local PostgreSQL fixture using PGlite. A preexisting Drive preview row survived. Plain and sharing viewer URLs passed, while a token query and an executable extension were rejected with SQLSTATE 23514. No hosted database was contacted.

- #138: Added staged-asset input to the cloud publisher with digest, exact activity reference, deployment project and matching account checks. A local staged PDF passed verification up to the cloud credential gate. No uploads were made.

- #138: Verified staged publish end to end with synthetic SQLite and simulated cloud responses. Upload bytes, private digest readback, registered owner, and anonymous denial passed. Explicitly reject mismatching cloud owner rows before any auth or storage request. No hosted service was contacted.

- #138: Added digest verification to local Moodle file reads. Six synthetic SQLite checks verified discovery, downloads, separate owner isolation, guest rejection, corruption rejection, and no local reads on Vercel. UI download was inspected in code and remains unverified in a browser in this pass.

- #138: Quiz review now renders locally staged PNGs through the same authenticated byte reader used by download controls, retaining PNG validation and account-change checks. App TypeScript and diff checks passed. Browser display and hosted behavior remain unverified.

- #138: Asset publisher, seed preflight and coverage audit recognize structured quiz-review image references even when absent from generic links. A local synthetic quiz PNG registered with verified digest readback. Browser rendering remains unverified.

- #138: Saved all nine referenced quiz-review PNGs through authenticated Moodle and registered them in a private working copy of the 47-course catalog. The seed dry run verified nine digests and reported 370 unresolved activity pages. The two account stores remain separate.

- #138: Verified all nine actual quiz image references against owner-scoped asset metadata and checksum-validated file reads in the private 47-course working copy. A distinct account could retrieve neither metadata nor any of the nine binaries. Browser rendering remains open.

- #138: Recovered both original ERP midterm handouts and the submitted image through authenticated Moodle. All three were registered with digest readback in the private 47-course working catalog, which now contains 12 verified assets.

- #138: Downloaded five ERP handouts across three saved assignment pages and verified PDF signatures, workbook members, exact source associations, and digest readback. The private 47-course working catalog now has 17 verified files.

- #138: Registered six more ERP handouts across five assignment pages. Five PNGs and one PDF passed format and digest readback. The 47-course working catalog now holds 23 verified assets. One spreadsheet in the batch remains unresolved.

- #138: Recovered the ERP workbook by selecting the handout link separately from the identically titled submission. Registered it and eight more verified handouts. The 47-course working catalog now contains 32 verified files.

- #138: Recovered twelve additional Moodle assignment handouts from the 47-course catalog, verifying file signatures or Office members and exact activity references. All twelve passed digest readback.

- #138: Downloaded and verified eight E-Commerce handouts across six assignment activities. All three large decks finished before importing. The private 47-course working catalog now has 52 verified files and 119 recognized file destinations without local copies.

- #138: Recovered all six assignment dataset attachments in Artificial Intelligence, including both distinct MovieLens activity links. All six passed file checks and digest readback. The private 47-course working catalog contains 58 verified assets.

- #138: Captured seven embedded Physical Education destinations from authenticated Moodle and verified exact course and activity matches after import. Three inspected pages need separate destination checks. Media bytes were not imported.

- #138: Verified and imported the remaining three Physical Education video links from the ten-page batch. The private catalog has 463 saved pages and 360 unresolved activity pages. Video bytes were not imported.

- #138: Verified and saved the last missing linked Physical Education activity page. All URL activities in that course now have saved pages; linked video bytes remain separate. The private catalog has 464 saved pages and 359 unresolved activity pages.

- #138: Imported ten verified Introduction to Computers resource destinations. All ten exact links survived owner-scoped readback. Media files were not imported.

- #138: Aligned the local publisher and pending cloud asset migration with the exact Drive sharing format observed in ten saved course links. Seven publisher and PostgreSQL URL cases passed, including rejection of extra query parameters.

- #138: Saved the last unresolved linked Introduction to Computers activity and verified its Drive destination after import. The course now has zero unresolved linked pages. Linked file bytes still need verification.

- #138: Verified and imported eight more Moodle activity destinations (four videos and four teaching materials). All eight links passed owned readback. Linked file bytes remain open.

- #138: Verified and saved four legacy PowerPoint originals linked on the Google Docs preview host. Publisher, audit and pending cloud constraint support that exact preview format. Staging dry run verified 62 files.

- #138: Imported eight more legacy teaching material destinations with exact owner-scoped readback. File bytes remain unverified for these eight links.

- #138: Recovered eight remaining verified textbook chapter decks from the saved legacy preview links. Each passed the compound PowerPoint type check and digest readback. The private catalog now holds 70 verified files.

- #138: Imported twelve verified resource destinations across the textbook and matrix courses. Exact links passed owner-scoped readback. Original document bytes remain outstanding.

- #138: Recovered textbook chapters 13–16 from their exact Moodle preview links. All 16 textbook decks are now stored locally and the private catalog passed preflight with 74 verified assets.

- #138: Recovered the remaining recognized course ZIP in the 11-course staging database. Download provenance matched the exact Drive file ID, archive integrity passed without extraction, and the stored bytes passed digest readback.

- #138: Verified six Operating Systems activity destinations directly in signed-in Moodle and imported them to the 47-course catalog. All six reference the same Drive file. Catalog owners differ and records were not merged.

- #138: Downloaded the shared Operating Systems PDF directly and registered it in the larger catalog. Six course activity pages now resolve to the same checksum-verified file under their catalog owner.

- #138: Verified thirteen ERP resource destinations directly in signed-in Moodle and imported them into the 47-course catalog. All passed owner-scoped readback. Original files for these resource links remain outstanding in this catalog.

- #138: Matched all thirteen observed ERP Drive destinations to original local downloads using Drive provenance and known digests. Registered and checksum-verified all thirteen in the 47-course catalog. No owner records were reassigned.

- #138: Verified thirteen Information Ethics destinations from authenticated Moodle and imported them into the larger catalog. Removed optional sharing metadata from Slides URLs while preserving each document ID. All thirteen passed owner-scoped readback. File bytes remain open in this catalog.

- #138: Registered twelve Information Ethics originals against the verified destinations in the 47-course catalog. All original digests matched, and all thirteen resource pages resolve to stored files.

- #138: Verified all ten Artificial Intelligence URL activity destinations and registered nine Drive references covering eight original files. All readbacks matched. The Streamlit application remains a linked application.

- #138: Imported sixteen verified E-Commerce resource pages. All destinations passed owner-scoped readback. One Drive file is shared by two pages.

- #138: Registered fifteen checksum-matched E-Commerce originals against sixteen verified resource pages. All sixteen now resolve to owner-scoped stored files. The 47-course catalog preflight verified 124 file records.

- #138: Verified the last four matrix course resource destinations, preserving document IDs and omitting optional sharing metadata. All linked activity pages in the course are now saved. Original document bytes remain outstanding.

- #138: Added Word-export registration for exact Google Docs resource URLs, tracked them in the file audit, and verified local PostgreSQL URL and extension constraints. Original exports and hosted deployment remain pending.

- #138: Checked all twelve saved matrix resource targets in the browser. Google Docs displayed a deleted-file notice for eleven documents, and the Drive textbook displayed file not found. Links remain recorded for provenance, but there were no source bytes to import. Recovery requires replacement links or original files.

- #138: Verified the course archive item inside the live Moodle-linked teaching folder and registered the checksum-matched local ZIP in the 47-course catalog. The original folder link remains available.

- #138: Matched all nine teaching-folder PDFs to their current Drive item IDs and prior checksums. Registered and verified all nine in the private 47-course catalog.

- #138: Verified both nested SQL teaching scripts and both JPEG assets against current Drive item IDs, then imported checksum-matched originals into the 47-course catalog. All fourteen known files in the teaching folder tree are now stored in that catalog.

- #138: Imported twelve verified Management resource destinations, eight published Slides embeds and four Drive previews. All links matched on owned readback. Original files remain outstanding.

- #138: Downloaded and registered the four Management Drive slide decks. All passed package checks and digest readback. The eight published slide embeds remain linked.

- #138: Imported the final two linked Management activity pages and both original slide decks. The Management course has zero missing linked pages; its eight published embeds remain external.

- #138: Verified eight additional Moodle resource destinations from course 75453 and imported them with owner-scoped readback. Original file bytes still need verification.

- #138: Registered six original Mandarin course PDFs against their verified Moodle links. Two other Drive destinations returned page not found in the browser and remain unresolved.

- #138: Saved the final three linked Mandarin activity pages. They point to two distinct Drive items, both reported as page not found. The course has zero missing linked pages; unavailable originals remain open.

- #138: Verified and imported ten Mandarin teaching destinations across two courses. Four exact Drive matches reused checksum-verified PDFs already authorized under the same catalog owner. Six newly identified originals remain open.

- #138: Checked all six Drive originals for Mandarin course 75455. Each returned Page not found. All six activity links remain saved, and none has verified file bytes.

- #138: Verified eight more Mandarin activity links and registered two exact shared PDFs under the same catalog owner. Six other source files remain unverified.

- #138: Checked six additional Mandarin originals against their recorded Drive IDs. All six returned Page not found. The verified Moodle links remain recorded; file recovery requires replacement links or copies.

- #138: Saved the final two linked Mandarin pages for course 75457. Both Drive originals returned file not found. Verified zero missing linked activity pages for that course.

- #138: Captured eight verified owner-scoped activity destinations across Mandarin courses 75459 and 75461. Exact links passed readback. File bytes remain open.

- #138: Registered two verified Mandarin PDFs for course 75461. Six Drive sources attached to course 75459 returned Page not found and remain unverified.

- #138: Verified and imported ten Moodle destinations for Mandarin course 75461 with owner-scoped readback. The original file bytes still need verification.

- #138: Recovered and verified six additional original Mandarin PDFs for course 75461. Four checked Drive items returned Page not found. The 47-course catalog now has 164 verified file records.

- #138: Verified and saved the final seven linked Moodle activity pages for Mandarin course 75461. Zero linked pages remain missing for the course. The seven linked originals remain unverified.

- #138: Checked the seven final Mandarin Drive originals for course 75461. All returned Page not found. Moodle activity links remain recorded, and these originals require replacement copies or restored access.

- #138: Verified eight course 77082 resource links against signed-in Moodle and imported the activity pages with owner-scoped readback. Original files still need verification.

- #138: Downloaded and verified all eight original Production and Operations Management PDFs from the saved Moodle resource batch. The private catalog preflight now verifies 172 files.

- #138: Saved four remaining Production and Operations Management URL activities and their four original PDFs. Used Drive download provenance to disambiguate files when the viewer title lagged. All originals passed checksum readback.

- #138: Saved six verified Statistics I destinations, including three Google Docs, the textbook PDF, Colab and Python documentation. Owner-scoped readback matched. File originals remain open.

- #138: The exact Statistics I textbook PDF returned HTTP 403 in both browser and direct download. Verified the publisher’s same-edition web reader and added it to the saved activity, preserving the original PDF reference. No PDF bytes were imported.

- #138: Imported six more verified Statistics I destinations, five Drive resources and one Python tutorial. Owner-scoped readback matched. The linked file originals are still open.

- #138: Checked eight Statistics I file targets. Five Drive previews returned Page not found, and three Docs showed deleted-file notices. Moodle references remain saved; original bytes require restored access or replacement copies.

- #138: Saved the final two Statistics I activity destinations and verified zero missing linked activity pages for the course. Both original Drive files returned Page not found.

- #138: Imported eight verified Moodle resource destinations for course 77090. Exact links passed owner-scoped readback. Original files remain open.

- #138: Recovered original Economics PowerPoint decks for chapters 1–8 from their saved Moodle destinations. All eight passed Office package and checksum readback checks.

- #138: Verified no unresolved Economics URL activities remained, then imported six owned destinations across three further courses. The batch includes a Drive folder, three Docs and two file previews. All links passed readback; file bytes remain open.

- #138: Recovered and checksum-verified the original Mandarin B1L11 deck. The other checked Drive preview (course 77613) returned Page not found; its Moodle activity is still saved.

- #138: Recorded fifteen verified PDF and SQL file identities from the Moodle-linked database teaching folder. Three Mandarin Google Docs returned Access denied. File bytes remain open; one SQL file exceeds the current 100 MB asset limit.

- #138: Downloaded and registered five original database teaching-folder files (four PDFs and one SQL file). All passed format checks and digest readback. Ten folder originals remain unresolved.

- #138: Recovered and verified nine more database teaching-folder originals. Fourteen of fifteen observed files now have stored, digest-verified copies. The remaining SQL file is larger than the current asset limit.

- #138: Saved eight verified Moodle destinations across courses 77613 and 77617. Owner-scoped readback matched; original files remain open.

- #138: Retried all eight saved Drive previews for courses 77613 and 77617. Each returned Page not found in the available browser session. The saved Moodle links remain; no originals were recovered from this batch.

- #138: Imported five Moodle URL activity pages for course 77617 after verifying their titles and destinations in the signed-in Moodle view. All five saved pages matched on owner-scoped readback. Original file bytes have not been recovered for these links.

- #138: Imported 12 signed-in Moodle resource pages from course 77634, including 11 Drive links and one grammar reference. Exact owner-scoped readback passed for all 12. Referenced file bytes remain unverified.

- #138: Imported 16 signed-in Moodle resource pages across courses 77634, 81752 and 81779. All destination links passed exact owner-scoped readback. File contents remain unverified for this batch.

- #138: Imported ten signed-in Data Structure Moodle resource pages for course 81786. All ten exact links passed owner-scoped readback. The original Drive files remain to be checked.

- #138: Imported 12 signed-in Moodle URL pages across courses 81786, 81787 and 81788, including both two-sample hypothesis-testing activities. All 12 passed owner-scoped readback. The textbook URL was saved without its analytics parameter. Linked originals still need verification.

- #138: Imported eight signed-in Moodle URL activity pages across courses 81789 and 84145, including three Operations Research exam links. All eight passed owner-scoped readback. Linked file contents remain unverified.

- #138: Imported ten Operations Research URL activity pages and verified all ten by owner-scoped readback. The pages point to four distinct Drive destinations. Linked original files are unverified.

- #138: Imported 12 signed-in Moodle URL activity pages across courses 84145, 84152 and 84153. All passed account-scoped readback. The linked originals are unverified. Local URL activity coverage reached 343/398.

- #138: Imported ten signed-in Moodle URL activity pages across courses 84153 and 84157, including two Big Data Analysis exam links. All ten passed owner-scoped readback. Local URL activity coverage reached 353/398. Linked file contents remain unverified.

- #138: Imported ten Big Data Analysis URL activity pages, covering five distinct Drive destinations. All ten passed owner-scoped readback. Local URL activity coverage reached 363/398. Original file contents remain unverified.

- #138: Imported the last 35 previously uncaptured URL activity pages as verified Moodle links. All 35 passed account-scoped readback. The 398 listed URL activities now all have saved pages. Missing destination links and original files remain separate coverage gaps.

- #138: Rechecked all nine previously incomplete URL pages. Saved their seven distinct Google Slides destinations with ancillary share parameters removed. All nine passed account-scoped readback. All 398 URL activities now have a saved destination; file recovery remains open.

- #138: Exported all seven distinct presentations recovered from the nine Digital Marketing URL activities. Registered seven PowerPoint copies in the private local store and verified digest readback. Repeated activity links share the same stored files.

- #138: Recovered six missing Google Drive file references from already stored copies for the same account. Matched exact file identifiers across viewer URLs, required matching checksums for candidate copies, and verified bytes on readback.

- #138: Checked twelve missing Google Docs originals across courses 74133 and 77085. Google Docs reported all twelve deleted. No export was available. Preserve their recorded activity links while continuing file recovery from other sources.

- #138: Recovered five assignment attachments (PDF, ZIP and three PNGs). Verified exact download source using browser file metadata and verified stored checksums. The sixth file is HTML and was rejected by the import guard. Coverage reached 217 stored file destinations, with 300 missing.

- #138: Recovered the previously rejected 43,117-byte HTML assignment submission. The importer allows HTML only for Moodle assignment submission download URLs and rejects Moodle login pages. Verified checksum readback; the existing private endpoint uses binary attachment headers.

- #138: Recovered 14 Moodle assignment attachment destinations across 12 activities. Verified the exact Moodle source URLs in browser download metadata and the stored bytes by checksum. Local file coverage reached 232 of 517 destinations.

- #138: Recovered 17 more Moodle assignment file destinations. Verified exact source URLs from download metadata and checksum readback for all 17. Local coverage is 249 of 517 file destinations.

- #138: Recovered 15 additional Moodle file destinations. The browser batch timed out, but all 15 completed downloads matched exact Moodle URLs in the download metadata and passed checksum readback. Local file coverage is 264 of 517 destinations.

- #138: Recovered six more assignment attachments after the browser batch timed out. All six matched exact browser download URLs and passed checksum readback. Local coverage is 270 of 517 file destinations. Smaller browser batches will preserve per-page results.

- #138: Recovered seven more Moodle assignment attachments. Exact download source metadata and stored checksum verification passed for all seven. One attempted assignment download remains unresolved. Local file coverage is 277 of 517 destinations.

- #138: Recovered eight additional Moodle assignment attachments. All eight matched browser download metadata and passed checksum readback. Ten download links were opened; two have no matching completed file. Local coverage reached 285 of 517 file destinations.

- #138: Rechecked two pending Moodle ZIP attachments. The completed download for activity 734257 matched its exact source and passed checksum readback. Activity 736328 still has no verified completed download. Coverage reached 286 of 517.

- #138: Imported the completed ZIP for Moodle activity 736328 after matching the exact download URL and verifying its checksum in the local store. Coverage reached 287 of 517 file destinations.

- #138: Recovered the 78 MB e-commerce presentation from assignment 700452. Confirmed the assignment referrer and identical Moodle file path despite the download query variation, validated the PowerPoint package and verified stored checksum.

- #138: Verified the earlier e-commerce PowerPoint is present in staging. Imported one newly completed 88 MB Moodle PDF after matching its assignment referrer and download path and checking its PDF signature. Stored checksum readback passed. Local coverage reached 288 of 517 file destinations.

- #138: Imported the remaining completed 88 MB assignment PDF after matching the exact file path and assignment referrer. The PDF signature and stored checksum passed verification. Local coverage reached 289 of 517 file destinations.

- #138: Expanded the local audit to include files on saved course pages outside the activity join, including discussion and outline pages. The expanded audit reports 289 of 617 referenced destinations covered and 328 missing across 289 pages. A download metadata sweep found no additional completed Moodle files.

- #138: Imported three Moodle discussion attachments and verified exact download provenance and stored checksums. The expanded course-page audit now reports 292 of 617 file destinations covered.

- #138: Recovered a Moodle assignment PDF that completed despite a browser timeout. Verified its source metadata, PDF signature and stored checksum. No unimported Google Slides editor links remain in saved pages; outstanding Slides links are published embeds.

- #138: Checked four assignments and recovered three attachments with matching Moodle download provenance and stored checksums. One assignment remains unresolved. Local coverage reached 296 of 617 file destinations.

- #138: Recovered seven more Moodle assignment files. Each matched browser source metadata and passed checksum readback. The expanded local audit reports 303 of 617 file destinations covered.

- #138: Rechecked the remaining assignment links and imported one completed ZIP with exact source metadata and checksum readback. Coverage reached 304 of 617 file destinations. Other downloads remain unverified.

- #138: Recovered the 63 MB CRM and SCM PowerPoint after the underlying browser download finished. Verified the Moodle source, PowerPoint package and stored checksum.

- #138: Verified the last large PowerPoint was already staged and recovered a missing Moodle submission image. Two submission PDF downloads timed out.

- #138: Recovered one of the two pending submission PDFs after download completion and verified the Moodle source and stored checksum. The other submission PDF remains unresolved.

- #138: Recovered the remaining known assignment PDF. Verified its exact download source, PDF signature and stored checksum. The remaining file gaps are on other saved page types.

- #138: Checked seven Drive references. Six Business Statistics files returned Page not found. The Big Data Analysis first midterm PDF rendered in the embedded viewer, which exposed no download control. All seven remain link-only.

- #138: Recovered the Big Data Analysis midterm PDF using the standard Drive viewer download. Matched the Drive file ID to Moodle and verified the stored checksum.

- #138: Recovered the Big Data Analysis second midterm and final exam PDFs through the standard Drive viewer. Both matched their Moodle-linked Drive file IDs and passed checksum readback.

- #138: Recovered all three Operations Research exam PDFs through Drive. Each matched the Moodle-linked Drive file ID and passed checksum readback.

- #138: Recovered the seven remaining Drive-linked Operations Research files. All matched source IDs and passed checksum readback. Local coverage reached 320 of 617 destinations.

- #138: Recovered the six remaining Big Data Analysis Drive references. Four were downloaded and two were matched to previously verified downloads from the same account. All six passed checksum readback.

- #138: Verified three Data Structures exam PDFs after download and checksum readback. Two lecture links returned Page not found and two ZIP sources were visible and remain to be verified. Local coverage reached 329 of 617.

- #138: Recovered the Data Structures CH00–01 and CH05 archives. Both matched Moodle-linked Drive IDs, passed archive checks and verified by stored checksum. Local coverage is 331 of 617 file destinations.

- #138: Verified four Data Structures originals, including the installation guide, two ZIP archives and the final exam question bank. Two previously checked links are still unavailable. Local coverage reached 335 of 617.

- #138: The standard Drive viewer returned Page not found for 11 Quality Management files and five additional course files. The original bytes were unavailable in the current account session; preserve the verified Moodle links and skip this batch unless source access changes.

- #138: Recovered three Multimedia Animation PDFs and verified their Drive identities and stored checksums. The three checked Multimedia Visual Design Drive links returned Page not found.

- #138: Recovered six User Experience Design lecture PDFs. Verified the Moodle-linked Drive file IDs and stored checksums. Saved the source files as linked by Moodle, including weeks that share one original.

- #138: Recovered six Information Systems chapter presentations. All six matched their Moodle-linked Drive file IDs and passed PowerPoint validation and checksum readback. Local coverage reached 350 of 617.

- #138: Recovered all seven pending Drive PDFs for course 81752 and verified each source ID and stored checksum. Local coverage reached 357 of 617 file destinations.

- #138: Recovered 13 Chinese proficiency PDFs. Twelve came from the current viewer sweep and an earlier download matched the exact Drive ID for activity 620243 despite its current Access denied response. Each passed stored checksum readback. Activity 620242 remains unavailable.

- #138: Reconciled existing browser downloads with remaining Drive links. Recovered four missing file destinations by exact Drive ID and verified each stored checksum.

- #138: Recovered the internship syllabus ODT by exact Drive identity and verified its stored checksum. The remaining five Chinese Writing Drive files returned Page not found in the standard viewer.

- #138: Checked all 13 outstanding standard Drive links for course 74125. Every link returned Page not found. Preserved the Moodle destinations and recorded this batch for skipping until upstream access changes.

- #138: Checked all 11 outstanding Drive links for course 75461. The standard viewer returned Page not found for each link. Preserve the recorded Moodle destinations and skip these sources until access changes.

- #138: Checked all eight outstanding Drive links for course 75457. All returned Page not found. Keep the saved Moodle destinations and skip these originals until source access changes.

- #138: Checked all four outstanding Drive chapter files for course 81789. The standard viewer returned Access denied for all four. The Moodle links remain saved and are excluded from retries until permissions change.

- #138: Checked eight remaining Drive originals for course 73128. Recovered the introductory PDF and verified its Drive identity and stored checksum. The other seven returned Page not found.

- #138: Checked all seven remaining Drive files for Statistics course 77085 in the standard viewer. All returned Page not found. The Moodle destinations remain recorded.

- #138: Recovered all eight remaining Programming lecture PDFs for course 74129. Verified Moodle-linked Drive identities, file format and checksum readback.

- #138: Checked all six outstanding Drive original files for course 75459. The standard viewer returned Page not found on every link. The Moodle destinations remain preserved.

- #138: Ran the complete private SQLite seed dry run. It validated 47 courses, 823 pages, 694 activities, 1,953 grade rows, and 383 file checksums. Every activity with a recorded source route has a saved detail page. This is local seed validation only.

- #138: Passed nine focused Moodle API tests. Separately verified a real imported Programming course materials read and a checksum-validated file download through the application storage functions. An unrelated account could not read the same file.

- #138: Checked all six outstanding Drive originals for course 75455. All returned Page not found in the standard viewer. Retained the saved source destinations.

- #138: Checked all four outstanding Drive originals for course 75453. The standard viewer returned Page not found for each link. Retained their Moodle destinations.

- #138: Added deduplicated source counts to the local file audit. The 234 unresolved destinations comprise 107 Drive files, 99 direct Moodle files, 17 Google Docs and 11 published Slides embeds.

- #138: Traced the 99 outstanding direct file destinations to 97 discussion attachments and two quiz audio files. Recovered Story 1 and verified its Moodle URL, audio container and stored checksum. Story 2 timed out and remains pending.

- #138: Recovered Story 2 quiz audio after retrying from the signed-in quiz page. Exact Moodle download URL, audio container and stored checksum verified. Remaining direct Moodle file gaps are discussion attachments.

- #138: Verified both imported quiz pages expose their recovered audio links and the owner-scoped binary reader serves the corresponding checksum-validated M4A bytes. Browser playback was not tested.

- #138: Added inline playback for imported M4A quiz introductions using existing account-scoped reads and media validation. TypeScript build and nine focused tests passed. Signed-in browser playback remains to be verified.

- #138: Started the Moodle worktree on loopback port 5173 with existing local project settings and the private staging database. The Codex browser reached the DTM sign-in gate. Signed-in playback is unverified in this browser session.

- #138: Checked all six pending Chinese Reading (course 77613) Drive files in the standard viewer. All six were unavailable. The local quiz still requires stu.best sign-in before browser playback can be verified.

- #138: Checked the final two previously unverified Statistics Google Docs links. Google reported both deleted; retained their original Moodle destinations.

- #138: Verified two published Chinese slide decks render in the Google Slides viewer. The inspected viewer menu offered no export or download. A third deck did not return a verifiable slide in this check. The editor originals remain needed for local file recovery.

- #138: Added an on-demand preview and direct link for known published Google Slides embed URLs. The preview is external and does not count as a recovered file. TypeScript and nine focused tests passed. Signed-in browser rendering remains unverified.

- #138: Recovered a discussion notebook and verified its exact download source, notebook format and stored checksum. Other attempted files remain unverified, including an HTML attachment that requires a safe attachment-only import path.

- #138: Extended the private importer to allow HTML only on exact Moodle discussion attachment routes as well as existing submission routes. Imported one verified HTML attachment with checksum readback. Coverage reached 387 of 617.

- #138: Checked five discussion attachment links. A completed download matched an exact saved Moodle discussion attachment but exceeds the current 100 MB import limit at 133,098,936 bytes. Browser timeout results alone do not establish whether a download completed. Larger assets require coordinated storage and database validation.

- #138: Raised the local Moodle asset limit to 150 MB and added an unapplied matching Postgres migration. Recovered the 133 MB discussion attachment and verified its checksum. Validated the 14-part layout, rejection above the new limit, and a full seed dry run of 388 assets.

- #138: Matched another completed Moodle discussion download to its exact saved source URL and staged it privately with checksum readback. The coverage audit reports 389 of 617 file destinations, with 228 remaining. The seed dry run verified all 389 staged files and found zero uncovered known activity routes.

- #138: Reconfirmed authenticated Moodle access and opened discussion 94864. Two missing ZIP attachment links remain visible in the source discussion. Both clicks returned without a completed file appearing in Downloads, so neither was counted or staged. Next, inspect transfer behavior or work through other missing source categories.

- #138: The coverage audit now groups missing Moodle files by upstream component. All 93 outstanding Moodle-hosted destinations are forum attachments. The two ZIP attempts still have no completed files, and a direct text attachment open reported ERR_BLOCKED_BY_CLIENT. The audit still reports 389 stored of 617 total.

- #138: Compared completed Google downloads with missing resources by Drive document ID and found no new matches. Expanded the coverage audit to count direct HTTPS file URLs beyond Moodle and Google viewers. It now identifies 620 course/file destinations with 389 staged and 231 missing, including two references to an OpenStax PDF and one Sharp PDF. The current importer only handles Moodle and supported Google sources.

- #138: Recovered the Sharp publisher PDF from its original URL. Added exact source and PDF validation to the importer and an unapplied matching Postgres constraint migration. Verified local checksum readback and a full seed dry run. Coverage is 390 of 620, with 230 missing. The original OpenStax PDF returned HTTP 403.

- #138: OpenStax publisher metadata identifies a renamed PDF for the same textbook edition. Stored the unchanged publisher PDF privately under both original Moodle course references. Both checksum readbacks and the seed dry run passed. Coverage is 392 of 620. The matching Postgres migration remains unapplied.

- #138: Retested 105 unique standard Drive viewer IDs for unresolved references without account credentials. Google returned 100 HTTP 404s, four HTTP 401s, and one HTTP 200 viewer for WML_FINAL.sql. Its standard download returned a Google scan-warning HTML page, so no SQL bytes were imported. The anonymous results do not establish signed-in availability. Coverage remains 392 of 620.

- #138: Checked all four Drive links that returned HTTP 401 through the signed-in university Google account. Each displayed You need access. No requests were sent. These four originals require restored sharing or a replacement file from an authorized source.

- #138: Verified a recovered textbook appears in the real local asset list for its owner and is hidden from an unrelated principal. Added focused regression coverage for the shared assistant API adapter, which exposes filename, size and course link while withholding storage locators. All 11 API tool tests passed. No hosted live run or production deployment was performed.

- #138: Added an exact activity selector to the existing Moodle asset lookup and exposed its direct local link in the shared assistant API. Verified the textbook page against the private SQLite capture, with empty results for a mismatched course and unrelated principal. The focused adapter and library tests passed. Hosted live verification remains open.

- #138: Verified the hosted agent dispatches the registered exact Moodle file lookup through the real application API handler and Postgres reader with fixture transports. The submitted tool result contains only the matching file and direct activity link. All 17 focused hosted/API adapter tests pass. Live model, hosted storage and deployment remain unverified by this test.

- #138: Added filename filtering to owned Moodle file lookups in both SQLite and Postgres reader paths. Verified exact-case independence, literal wildcard handling and owner isolation against the local capture. No deployment or hosted model run.

- #138: Moodle materials search now finds activities by saved attachment filename across owned courses. Verified both real textbook activity links and unrelated-account isolation in the SQLite capture. The Postgres migration is staged locally and has not been executed. Twenty focused tests passed.

- #138: Executed the materials filename migration and its prerequisite schema in isolated local Postgres (PGlite). The real library reader returned the exact activity link for the asset owner. A second account with the same course and activity did not match the first account's filename, ordinary title search still worked, and the anonymous role could not execute the RPC. Production remains unchanged.

- #138: Local Chromium rendered the materials search with a synthetic signed-in account and API fixture. A filename search submitted q, displayed the matching activity with its exact local href, and displayed the empty state for a miss. This complements the separate real SQLite and isolated Postgres reader checks. No production verification.

- #138: Added saved course outline links for unlinked assignments and quizzes. Verified all nine assignment anchors and four quiz anchors against their exact imported outline entries. Focused API tests and TypeScript passed. No browser replay or production release.

- #138: Published the outline-link meaning in the assistant API description. Removed a regression in the Postgres activity projection that threw on entries without a source URL, and added regression coverage. All 22 focused tests passed.

- #138: Local Chromium clicked an unlinked assignment through to the matching outline anchor. The availability note appeared and the target scrolled into view below 30 preceding fixture activities. Used synthetic sign-in and API responses. Production remains unchanged.

- #138: Replayed 24 Moodle migrations in timestamp order in isolated Postgres, with local fixtures for existing Supabase schemas. The 133098936-byte asset was accepted, 150000001 bytes was rejected, only valid part 13 was visible to the owner, and no objects were visible to a different caller. No live storage or schema changes.

- #138: The asset publisher now verifies and reuses existing storage parts on retry, uploads only missing parts, and refuses mismatched bytes. A simulated Supabase run verified that a first publication uploads once, registers metadata after the bytes are verified, and an identical retry uploads nothing. No cloud calls were made.

- #138: Added an offline staged file transfer inventory and explicit batch publisher backed by the existing owner-verified single-file importer. The dry run found 392 linked files totaling 1347453978 bytes. Apply was not run.

- #138: Ran the staged batch publisher with two file fixtures and simulated storage subprocesses. The second upload failed after one verified file, then retry verified both and produced only two total successful uploads. Batch errors now retain an HTTP status when available without printing private file destinations. No live providers were contacted.

- #138: Hardened the initial seed write to require the configured deployment project and match the capture UUID to the intended account email before submitting data. Verified the real capture dry run and reproduced an account mismatch with a mocked provider. The seed still refuses an initialized owner; incremental import remains the update path.

- #138: Added a service-only historical capture merge and CLI mode for initialized accounts. Isolated Postgres verified missing-page insertion, stale-page protection, newer-page replacement, timestamp preservation and retry behavior. The migration remains unapplied in production.

- #138: Ran the real seed CLI in merge mode against isolated Postgres using the full local capture. The first pass merged 823 pages and the second skipped all 823. Row counts matched SQLite for 47 courses, 823 pages, 694 activities and 1953 grade rows. The CLI also verified 392 local file checksums. No production connection was made.

- #138: Corrected the original-file fallback for both OpenStax textbook references. The local saved download stays primary and the external fallback points to the current publisher PDF when no copy can be downloaded. The publisher URL returned HTTP 200 with PDF content type. TypeScript passed.

- #138: Verified the remaining 93 Moodle-hosted links are forum attachments: 49 ZIP, 17 HTML, 16 text, 7 TAR, 3 7z, and 1 without an extension. Rechecked the exact source metadata for two previously recovered HTML files and confirmed neither matched outstanding same-name references. A signed-in attempt on another HTML attachment opened the discussion but left no completed download. No new assets were staged.

- #138: The separate private audit asset directory contains one PDF whose SHA-256 is already staged. Rechecked the 28 outstanding Google Docs and published Slides URLs: Docs returned 11 HTTP 401 and six HTTP 410 responses, while all 11 slide viewers returned HTTP 200. One Docs URL returning 401 anonymously displayed an explicit deleted-file message in the browser. A viewer response alone does not verify an export. Coverage remains 392 of 620.

- #138: Reconciled the completion checklist with the signed-in 47-course inventory. All 398 observed URL activity destinations are recorded separately from missing file copies. Added and verified an opt-in audit exit status for the 228 unresolved known file destinations. No deployment.

- #138: Compared the older private audit database with the active capture. Their owner IDs differ. None of the six older file URLs absent from current staging is an exact outstanding reference in the active capture. No records or bytes were transferred between owners.

- #138: Full local release build passed runtime imports, API catalog lint, API type checks, Vite build, hosted API packaging and build asset checks. The packaging fixture verified Postgres-only hosted Moodle reads, and no SQLite files were found in dist. The build emitted a chunk-size warning. No production deployment or provider calls.

- #138: Compared the 392 staged files against unresolved Google references using canonical file IDs within the active owner. No staged alias can fill an outstanding reference. Full recovery now requires authorized exports, restored source access or replacement files; production promotion remains gated on completeness.

- #138: Added five explicit, read-only Moodle tools to the default Hosted OpenAI workflow. They reuse the verified application API and restrict inputs to the documented selectors for each view. The local hosted fixture, focused API tests and packaging verification passed. No live model, production transfer or deployment was run.

- #218: Added Hosted-only search/read guidance tools. Seven focused tests and packaging passed. A live local Hosted run with a synthetic account searched guidance, used its existing public research tool, read guidance, and returned the Student Leave and Leave History links. A first run with a 26-second test timeout did not finish. No production deployment.

- #218: Indexed all 53 FAQ questions for Hosted guidance. Search returns IDs, questions and summaries. Reads provide source links, with curated facts retained for the leave pilot. Eight focused tests and API packaging passed. No deployment.

- #218: Added hybrid retrieval with 54 precomputed question metadata embeddings, keyword ranking, rank fusion and a lexical fallback. Nine focused tests and API packaging passed. Live embedding queries returned the expected leave entries. No deployment.

- #219: Added the shared personal payment-history tool and curated published tuition figures. The tool reuses the existing ledger and rejects caller overrides. 21 focused tests and packaging passed. No database updates or deployment.

- #220: Raised the Hosted budget to 300 seconds, preserving a final response window and completed tool evidence. The stalled-stream test passed, and the live Terra medium tuition replay completed in 168.6 seconds. It opened Q01 and Q52, reported both published rates and did not verify the missing IPIAC waiver facts. No deployment.

## 2 December 2026 update [Issue #94]

The Hosted timetable tool is local and passed fixture checks. The STU Moodle dashboard redirected to sign-in, so an actual timetable import has not been verified.

The Hosted timetable tool now combines the account’s two existing database reads. The actual university timetable and account-level row coverage remain unverified pending authenticated access.

- #94: School Affairs exposed 114–116. Saved nine year/semester captures in the owner’s private SQLite database, including 33 periods for 11 Moodle-linked courses. The Postgres migration and Hosted year tool are local. Production import remains pending.

- #94: The private local capture now covers all 36 visible year, term and phase combinations. Production publishing remains pending.

- #169: Hosted answer tone updated locally. All 11 Hosted API tests passed. Live model wording has not been evaluated.

- #169: Hosted prompt now expressly asks for relevant proactive help such as a deadline, direct link, or prerequisite. Local API checks passed.

- #222: Hosted default and page-load settings updated to GPT-6.1 Terra with medium thinking. Production verification follows the GitHub rollout.

- #224 DeepSeek is local-only. Provider authentication needs a valid credential.

- #224: Restored local guest chat and verified the public-only tool boundary and production sign-in requirement.

- #224: Switched the local DeepSeek models to OpenRouter and verified live cited public answers from both models.

- #224: Routed OpenRouter through the shared Hosted workflow. Verified a live signed-in Flash translation of the preceding answer without a new lookup, following a failed initial smoke attempt.

- #225: Added the Google-owner campus chatbot settings page and production migration. Local fixtures verified owner-only writes, settings persistence, and the guest switch. Production migration and rollout pending.

- #225: Added Winson’s Google account to the chat settings administrator allowlist. Shared settings and Google OAuth verification apply to both administrators.

- #225: Extended the chat settings allowlist to six Google accounts. Production remains pending.

- #230: Starter question editing is implemented locally. The existing settings JSON stores both ordered lists. No database migration is required.

- #230: The built-in starter list now shows two general campus questions per language. Saved custom lists remain configurable.
