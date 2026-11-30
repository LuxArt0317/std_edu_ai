# HTTP API

`publicSignedInDispatch.js` reuses the public source predicates for graduation/attendance policy, learning resources, repair how-to, office directions/contacts, faculty training and staff parking before selecting account records. Personal/foreign-record compounds and writes retain the account path. Only a registered public route and current question are forwarded; history and credentials stay private. The41-case offline public-bank routing audit has zero private selections/errors, distinct from real signed-in browser/model acceptance.

Signed-in public funding-discovery and admission-date questions delegate to the same in-process public research handler before account-record selection. Only the current question and validated public page route are forwarded; credentials and account history are excluded. Mixed personal questions remain on the account path.

`affairs-data.ts?scope=graduation-clearance` reads private applications, available periods and office decisions. The `manage` view takes a term and optional candidate. Dedicated student and administrator actions are versioned and retry-safe.

`affairs-data.ts?scope=teaching-feedback` reads survey completion, immediate feedback, or authorized management by `view`. Dedicated student and administrator actions save evaluations, feedback, survey settings, releases, and reviews.

`affairs-data.ts?scope=early-graduation` reads the caller’s application window, eligibility and history or returns a grounded assistant answer. `early-graduation-admin` takes a term and optional student. The student and administrator write endpoints dispatch separate versioned operations.

`affairs-data.ts?scope=credit-transfer` returns the caller’s applications or an assistant answer. The admin scope selects a student. Dedicated action and manager operations handle draft saves, submissions and per-course review.

`affairs-data.ts?scope=course-withdrawal` reads the signed-in student’s term and withdrawal-phase records. The admin scope takes a term only. Dedicated actions in `affairs-action.ts` and `affairs-manage.ts` apply versioned changes and window edits through Supabase.

## Account conversations and verified replies

New conversation IDs use the versioned save, read and delete RPCs. During rollout, a first-save request for an old UUIDv4 draft uses the shared locking wrapper so an open tab can save and a delayed retry respects a protected deletion. Retiring that admission requires the separate legacy cutover. Exact sign-in questions read only the caller's verified Google session.

Student leave history, archive, periods and exact-form questions select the caller's leave reader before any broad account load. Requested fee balances, the next class and native Moodle grades use their own scoped sources. Guest requests receive local sign-in return links.

Focused Moodle assignment questions use the signed-in caller's exact course and assignment route, including the edit page. A combined assignment and native grade question dispatches separate scoped readers. The retry reuses the same scope and cannot perform a write.

`affairs-data.ts?resource=conversations` (public alias `/api/affairs-conversations`) supports owner-only list/read/save/delete with the School Affairs Google session. Saves enforce a 190KB request limit, bounded text/history and database version checks. `affairs-assistant.ts` selects account evidence and runs the bounded LangGraph verification loop; `research-assistant.ts` verifies generated knowledge/web/image answers. `affairs-action.ts` accepts an optional reviewed-action `requestId` and uses durable receipts for replay protection. None of these endpoints borrow Nexus credentials or execute a write during answer verification.

The conversation DELETE handler requires migration `20261115230000`. The owner-only RPC records the deleted ID and returns the same receipt for absent and existing IDs. The save RPC checks that ID under the same account lock.

The assistant uses the selected published-offering ID from the course or syllabus route to answer field questions. It retries only the published detail RPC and retains a separate enrollment boundary.


Vercel serverless endpoints live here. `research-assistant.ts` answers public school questions from governed knowledge, the captured service directory, images, and verified web sources. `affairs-assistant.ts` verifies a separate School Affairs Google session and never loads Nexus records; `school-assistant.ts` remains the protected Nexus operating assistant.

`affairs-data.ts` returns personal DTM and service records for the same verified Google identity. `affairs-action.ts` validates edits, imports and site review requests before passing them to owner-scoped database functions. Anonymous callers receive HTTP 401 for the private account endpoints.

`affairs-manage.ts` accepts audited, admin-only sample enrollment, charge and assignment updates. Database authorization checks the verified Lux Google identity and each linked student's record. The private assistant routes school-record follow-ups to account data and does not send that data to the public research endpoint.

Native academic grades, modern/legacy graduation reports and attendance share these endpoints. Eight manager operations use versioned database RPCs; the graduation report alone has a 140KB HTTP envelope for its strictly validated nested content. Private assistant evidence preserves requested record types and terms, literal values and local links without treating Moodle scores as academic transcripts. See [native acceptance](../docs/qa/ACADEMIC_RESULTS.md).

Assistant POST requests may set `stream: true` to receive server-sent `progress` events followed by one `result` or `error` event. Older JSON clients keep the same response contract. Private progress starts only after the Google bearer token is verified; public lookups never receive that token.

The public research entrypoint is a thin wrapper around `server/researchAssistantHandler.js`, shared by the School Affairs assistant. Runtime cross-function imports must target deployable JavaScript helpers. `npm run test:live-shell` verifies both compiled endpoints start before exercising page assets; method-denied checks do not call a provider.

Syllabus requests use the explicit `syllabus-search`, `syllabus-options` and `syllabus-detail` scopes. Metadata writes use the strict `syllabus-metadata` manager kind; unknown prefixed scopes and additional fields fail closed. Both routes share a17-second request deadline for these operations.

## Tuition statements and document metadata

The next tuition batch uses the existing endpoints, without adding a serverless function:

- `GET /api/affairs-data?scope=tuition-documents` returns the verified caller's complete settlement periods and literal statements. It accepts no account filter and excludes administrative document metadata.
- `GET /api/affairs-data?scope=tuition-documents-admin&user_id=<selected-account-uuid>` requires live administrator authorization and one selected account. Missing, repeated or additional query fields are rejected; unknown `tuition-` scopes fail closed.
- `POST /api/affairs-manage` accepts the exact `{kind,payload}` envelope for `save_tuition_settlement`, `delete_tuition_settlement`, `save_tuition_document_metadata` and `delete_tuition_document_metadata`. Payloads require the selected `user_id`, immutable record `id`, stable `request_id` and `expected_version`; the helper validates each kind's exact fields and 26,000-byte JSONB limit.

Reads and writes retain the caller JWT and share a 17-second API deadline. Conflicts return HTTP 409; authorization and provider failures retain safe status/error responses. Both read scopes return `documents: []`: metadata cannot issue a PDF, enable Print or supply a Storage/download capability. These new tables are not registered with assistant tools.

Offline integration checks and the rollback-only migration preflight passed. Migration `20261112180000_tuition_documents.sql` is applied and actual-JWT local acceptance passed; production release acceptance is pending. See [tuition acceptance](../docs/qa/TUITION_DOCUMENTS.md) for the precise verification boundary.

Conduct38-1 uses `GET /api/affairs-data?scope=student-conduct` for the caller, or exact `scope=student-conduct-admin&user_id=<uuid>` for a live administrator. `/api/affairs-manage` supports strict save_student_conduct/delete_student_conduct envelopes. Extra/repeated query fields, cross-account personal reads and unrelated resource dispatch are rejected. [Conduct QA](../docs/qa/STUDENT_CONDUCT.md).

Grade reports use strict `affairs-data` scopes `dtm-grade-report`, `dtm-grade-report-overview`, `dtm-grade-report-admin` and `dtm-grade-report-courses-admin`. Personal scopes never accept another account selector. `affairs-manage` dispatches only exact save/delete report envelopes to caller-bound RPCs. See [grade-report QA](../docs/qa/DTM_GRADE_REPORTS.md).

`npm run typecheck:api` checks all Function TypeScript entrypoints in standalone NodeNext mode and is required by `npm run build`; frontend-only TypeScript checks do not cover these files.

`affairs-data` exposes strict `dtm-course-content`, administrator inventory/course-picker and exact-assignment scopes. `affairs-manage` dispatches versioned content save/delete operations. These scopes cannot fall through to conversation handling; see [course content QA](../docs/qa/DTM_COURSE_CONTENT.md).

Moodle resource reads use strict `dtm-course-resource` scope with one course and material ID. No caller-supplied account selector or conversation fallback is accepted. See [resource QA](../docs/qa/DTM_COURSE_RESOURCE.md).

`GET /api/affairs-data?scope=fee-remission` returns the signed-in account’s history. `fee-remission-admin` takes one `user_id` and requires the verified administrator. `POST /api/affairs-manage` accepts `save_fee_remission` and `delete_fee_remission` with a request ID and expected version.

`GET /api/affairs-data?scope=exchange-grant` reads only the signed-in account’s grant drafts. `POST /api/affairs-action` accepts the exact grant draft, report and deletion envelopes. Both endpoints use the caller JWT and reject account selectors.

`GET /api/affairs-data?scope=tutor-evaluation` reads the signed-in account’s evaluation and verified profile fields. `POST /api/affairs-action` accepts `submit_tutor_evaluation` with a request ID, ten ratings and an optional comment. Both routes require the caller’s Google identity.

`POST /api/affairs-assistant` uses the caller’s private tutor evaluation read for submission status and time, explicitly requested numbered ratings and the saved comment. A combined fee question reads the caller’s charge ledger separately.

`GET /api/affairs-data?scope=curriculum-plan&code=115101` returns an inline public curriculum PDF for an allowlisted plan code. This scope takes no user ID and sends no account token. The preview is bounded to 4.4 MB. The UI provides the direct university download for preview failures.

`GET /api/affairs-data?scope=curriculum-map&program=1&year=115&track=L創新應用` reads the public curriculum map. It accepts only captured selectors and returns plain-text summary and semester tables.

`GET /api/affairs-data?scope=interdisciplinary-programs` reads the public Supabase catalog without an account selector. This scope accepts no additional query parameters.

`GET /api/affairs-data?scope=program-registrations` reads the verified caller’s registrations. Optional `answer=en|zh` renders only that caller’s records for the campus assistant. `change_program_registration` submits a reviewed local registration or withdrawal.

`GET /api/affairs-data?scope=course-substitution-departments&term=...` provides public department suggestions. `scope=course-substitution&year=110&track=1&department=01` reads the exact selection. Account selectors, extra parameters and mutation methods are rejected.

`GET /api/affairs-data?scope=first-selection-notice` reads the latest dated initial-selection notice and its three Taipei windows. The scope is read-only, accepts no additional selectors, and returns 503 for a missing or incomplete notice.

`GET /api/affairs-data?scope=course-adjustment&phase=add_drop` reads the caller's current-term decision. Use phase `late_add` for late add or `answer=en|zh` for its deterministic assistant reply. The separate `course-adjustment-admin` scope requires a student ID and term. `POST /api/affairs-manage` accepts `set_course_adjustment_eligibility` with versioned and replay-safe fields. `GET /api/affairs-data?scope=late-add-notice` reads public notice content.

The facility-repairs read scope supports the signed-in area and equipment catalogs, private lists, details and assistant statuses. The action and management endpoints handle confirmed reports, cancellation and review.

The course-adjustment scope accepts summer decisions with an optional academic year. The public summer-selection-notice scope requires one academic year.

Student profile scope `student-profile` has caller-owned and selected-account administrator reads. The action and manager handlers accept versioned confirmation and baseline writes.

Announcement email settings use the protected `announcement-email` scope and `save_announcement_email` action. The scheduled worker uses the separate bearer-protected `announcement-email-delivery` resource.

Certificate awards use the caller-scoped `certificate-awards` scope and dedicated `certificate_award_` action or manager requests.

### Private service notes in the account assistant

`POST /api/affairs-assistant` accepts the signed-in caller’s question. A request for the selected service notes uses their existing Google session. Pure notes, note plus fee balance, and note plus next class use scoped reads. Other supported account clauses can use the existing workspace or their dedicated readers. The API returns an own-account boundary for foreign requests and a link to the service page when the requested official workflow is unavailable.

### Student conduct questions

A request for a student's own conduct records uses its dedicated source at 38-1. A direct question about tuition or the next class can use its independent source in the same response. Public form navigation returns 38-1, while private lookup guidance preserves the 38-1 return path through sign-in.

### Salary and aid claim questions

The verified School Affairs assistant forwards the exact 37-1 claims or salary page to the existing caller-scoped RPC. Guests receive navigation or a sign-in return link. An invalid page or another student's records are handled before any read.

### Current subjects and year level

A signed-in question asking for both uses the owned School Affairs timetable and a separate year-level lookup. A rejected draft triggers one refresh of both sources. The revised response uses the exact refreshed fields, including any failed or unlinked source state. Interview practice without a requested record dependency uses general coaching and preserves private account records in the app.

### Teaching feedback questions

The signed-in assistant can verify caller-owned questionnaire completion and immediate teaching feedback from services 7-5 and 7-6. Explicitly selected immediate comments can be shown. Anonymous survey responses are unavailable. A rejected draft triggers a fresh read of the selected records. Navigation and unsupported operations use the service links.

### Saved account overview

The assistant uses a read-only overview for a general request about saved account records. It checks the caller’s name, program, year, current School Affairs subjects and saved DTM labels. It counts assignment tracker items, charges, tasks and service requests without reading their contents. No account provisioning runs on this path.

### Saved dormitory bed assignments

The assistant reads service 34-1 for its authenticated caller. A bed-only question reads the assignment and its linked period. Monetary fields require an explicit request. A separate request for the next class, a balance, or the dormitory conduct notice uses that source. Public navigation returns the local route and guest record requests preserve the sign-in return path.

Explicitly excluded and foreign-account companion requests stay outside the account read. An independently requested own balance or timetable remains eligible.

The signed-in account handler answers School Affairs keyword-field help after verifying the session. It uses the public search controls and skips private record queries for that help request.

### Housing receipt and native Moodle questions

The account assistant reads the signed-in user's housing receipt number, submission time and linked term from service 26-1. Bed assignments at 34-1 use a separate reader. A question about both housing receipts and the Moodle grade overview uses those two readers. Focused native Moodle grade questions skip the general account snapshot and planner. A failed first check reloads the selected records before one correction.

### Verified internship record questions

`affairs-assistant.ts` reads only the verified caller's selected internship subtype. It derives the local contract, self-assessment, company application or enterprise directory from the question and current route. The same filters apply when verification retries. Explicit fee balance or next-class requests use their own read scopes. Guests receive a local sign-in return for the selected destination.

`affairs-assistant.ts` routes written questions on the two Moodle assignment-list views to the scoped tracker reader before the broad snapshot branch. Exact assignment detail, submission and grade paths retain their existing readers.

`affairs-data?resource=evaluation-lab&op=...` multiplexes the private hosted Answer Lab without adding a deployment Function. Every lab operation checks the School Affairs Google identity and existing trusted administrator permission before data/model access.

The authenticated affairs assistant can answer public service-navigation and record-access-boundary questions after verifying the session, before querying private records. These public guides do not grant additional permissions and never confirm a record mutation.

General published tuition-rate and payment-method/deadline questions use the same source projections in the authenticated and public assistants. This occurs after identity verification but before private record reads. Personal balance, payment-status and invoice requests retain the account-scoped pipeline.

Public transcript/certificate procedure questions share the public research handler; personal document downloads, grades and application-status requests retain their account boundary.

Public club-directory and recruitment questions share the public research route; this does not establish personal membership or execute a join action.

General admission-language questions share public prospectus research, while personal certificate results and eligibility decisions remain account-scoped.

Public institution-wide calendar dates share public research. Static calendar sources cannot establish the caller’s class schedule, graduation eligibility, degree issuance, cancellations or emergency closures.

General dorm prices/application/checkout questions use public policy research before personal housing lookups. Bed assignments, personal amounts, application status and receipts retain their authenticated paths. Network/repair questions are excluded from the general housing-policy shortcut.

Public student-card replacement instructions share public research; personal application status and actual card issuance remain separate.

Backend runtime source imports are checked by `npm run lint:runtime-imports`. Hosted evaluation loads generated JavaScript rather than importing another API TypeScript source at runtime.

Public and account assistant handlers use the same server-only assistantRequestBudget helper and preserve parent deadlines. The default remains55seconds within the unchanged60-second hosting configuration. Longer local budgets do not authorize or configure a longer hosted function.

The signed-in assistant can clarify missing course-selection term scope using existing history/timetable destinations without reading account records.

Application APIs are inventoried automatically for the signed-in chatbot. Declare static `assistantApi` metadata for accurate schemas and read classification; authorization remains in each handler. See [tool registry and review setup](../server/README.md#automatic-application-api-tools-issue-104).

`GET /api/affairs-data?scope=academic-grades&view=transcript` exposes the caller-bound native grade reader. Only scope/view are accepted; the default is transcript. DTM report detail requires course_id; the overview lists accessible courses. Existing authorization remains required (Issue #106).

With ASSISTANT_DISCOVERY_ENABLED, guest research and authenticated affairs handlers use the same discovery graph before legacy question-specific answer paths. Guest identity is always null; authenticated calls preserve original endpoint permissions. See [server discovery](../server/README.md#unified-websitedatabase-discovery-issue-108).

Issue109 adds GET affairs-data?scope=released-assessments with no extra filters. The caller-owned released assessment reader supplies literal item scores and labels, separately from academic transcript and DTM report scopes. It is automatically discoverable from the API contract.

Issue #119: contextual Moodle course/term/grade/activity API reads, exact record-link evidence admission, evidence-preserving final composition and clarification review. See `server/local-dtm/README.md` for API parameters and local-only capture limits. Focused regression coverage includes owner isolation, page context, pagination and safe destination links.

Issue #121: semantic social-conversation routing acknowledges user self-reports and recalls recent user-shared context without school tools or verification badges. Current records, account authorization and actions still require their existing lookup paths. No cross-chat memory promise or personal-fact write is made. Completed social replies omit the temporary lookup acknowledgment.

`GET /api/research-assistant?resource=school-news` returns the public Shu-Te announcement listing as dated items with direct article URLs. The response includes `mode` (`live` or `snapshot`), `checkedAt`, and the fallback `capturedOn` date. General campus news requests use this feed in guest and signed-in chat. Department-specific or private course announcements retain their existing lookup paths.

## Local Swagger

The loopback development server serves [Application APIs](http://127.0.0.1:5173/api-docs/) and [Chatbot tools](http://127.0.0.1:5173/api-docs/tools) as separate Swagger views. The specs are downloadable from `/api-docs/openapi.json` and `/api-docs/tools.json`. Assets are served locally.

The application view documents direct HTTP endpoints and allows trying GET requests with the appropriate existing bearer token. Swagger does not persist the token. The chatbot view describes the authenticated tool gateway, its review and confirmation envelope, and operation schemas from the generated tool catalog. Its request buttons are disabled. In-process assistant capabilities such as indexed website search and evidence verification do not have separate public endpoints.

### Campus chat access

The website uses Hosted OpenAI Agents through `POST /api/affairs-assistant`. The campus chat and conversation-update endpoints require a verified School Affairs Google bearer session before model work. Public school news and the model options catalog remain available.

Hosted chat runs within a 300-second Vercel function window and uses a 280-second application deadline so it can report failures before the platform disconnects. OpenAI request size and per-image field limits still apply. The old general assistant budget setting applies to the legacy research code, not Hosted chat.
