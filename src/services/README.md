# Browser service clients

## Assistant conversations

Leave history, archive, periods and exact form routes dispatch through the authenticated verification endpoint with the current route and eligible follow-up history.

Selected School Affairs catalog and syllabus field questions use the signed-in verification endpoint, with the selected offering ID retained through sign-in.

The School Affairs assistant dispatcher passes the exact Moodle assignment route to the authenticated endpoint, including when chat opens on the edit page. The API binds all record reads to the verified caller.

`assistantSessions.ts` handles account-bound conversation API calls and a bounded tab cache. `assistantConversation.ts` preserves observed activity, verification results and record views while dropping executable proposals and raw images on restore. Guest chats stay in the tab; signed-in chats sync to owner-only database rows. Account/scope changes discard the prior account's local view. The UI exposes save/conflict failures rather than pretending a chat was synced.

Conversation serialization normalizes absent grounding and citation fields consistently with the server so the client can compare the returned transcript with the submitted one.

Account follow-ups preserve complete Unicode characters within the existing history limit. The browser and server share the eight-column persistence limit for assistant record cards.
Public campus follow-ups use the same Unicode-safe truncation.

Browser clients call the public, School Affairs and protected Nexus endpoints. `schoolAffairsAssistant.ts` uses only the isolated School Affairs session. Provider secrets stay on the server.

`researchAssistant.ts` reads bounded SSE progress/result events, accepts the JSON fallback, and passes observed activity to the public chat. `schoolAffairsAssistant.ts` uses the same reader after verifying the isolated Google session.

`assistantConversation.ts` merges streamed and final activity, keeps complete Hosted chat history within the save payload budget and uses session storage as a smaller browser cache, and strips images, tokens and transient action capabilities before writing. It discards transcripts when the verified identity changes and marks an interrupted in-flight response clearly on restore.

`schoolAffairsWorkspace.ts` reads account-scoped School Affairs and DTM data and sends student record edits to the audited RPCs. Its manager call uses the verified Google session and is separately authorized by the database.

`performSchoolAffairsAction` and `manageSchoolAffairsRecord` also accept optional `{expectedUserId, signal}`. The separate administrative page supplies both, preventing a pending form from acquiring a different account's token. Payloads, existing callers and server permissions are unchanged. Cancellation cannot undo a write already accepted by the server.

The assistant's Student Leave review also uses `performSchoolAffairsAction` with the expected signed-in user and original request ID. It displays a link to the existing draft editor once the receipt confirms that ID.

`savePersonalSchoolRecord(action, {expectedUserId, signal})` optionally binds a mutation to its initiating caller. It captures the expected ID before session lookup, requires the returned session's user ID to match, and checks cancellation before sending the POST and after reading the response. The DTM account-menu course creator supplies both the caller ID and a signal aborted when its editor unmounts, preventing an old draft from being sent with a newly switched account's token. Existing callers without the options retain their API shape; server authorization and payloads are unchanged.

`scholarship.ts` defines local scholarship periods and application records, Taipei date/window helpers, and unambiguous applicant labels. The existing School Affairs action/manager clients submit versioned requests with stable retry IDs to the dedicated scholarship RPC.

`studentAid.ts` defines masked, account-owned aid records and safe amount/date display. `housing.ts` defines published housing windows, consented applications, receipts and bed history. Their writes use the existing School Affairs action/manager clients with database authorization and stable retry identities. Catalog offers and syllabus data remain independent of personal enrollment.

`pendingFees.ts` preserves nullable metadata and computes positive balances in cents; occurrence dates never inherit payment deadlines. `creditLoadHistory.ts` defines administrator-authored local history, display labels and timestamps without inventing school eligibility rules.

`courseSelection.ts` defines the observed course-selection phases, fourteen timetable periods, owner-scoped record types and native display helpers. Manager writes carry typed meeting arrays, explicit timetable membership, expected versions and retry IDs through the existing authorized manager API.

`academicGrades.ts`, `graduationReview.ts` and `academicAttendance.ts` validate and scope native result bundles and manager edits. The shared workspace client exposes separate grade, graduation and attendance collections; explicitly requested report kind/current term is never inferred from another collection or the latest historical row.

`dtmSubmissions.ts` coordinates private upload reservations, durable Save/Cancel receipts and revision-specific downloads; detail/editor adapters preserve saved versus pending state. `dtmSubmissionMaintenance.ts` exposes bounded manager cleanup without caller-provided paths. Certificate transports validate dedicated own/admin response shapes, abort on identity changes, preserve retry IDs and never accept document capabilities.

`assistantActivityBudget.js` applies shared byte/message/observable-activity limits and whole-codepoint clipping within existing UTF16 field limits. Conversation serialization/cache retain complete bounded turns and expose save failures instead of silently losing activity.

`studentConduct.ts` defines literal own-account records. `studentConductClient.ts` validates complete bounded reads and sends caller-JWT personal/admin requests with deadlines, cancellation and exact receipt validation. See [conduct QA](../../docs/qa/STUDENT_CONDUCT.md).

`studentLoan.ts` defines literal loan state and local routes; `studentLoanClient.ts` provides strict caller-scoped transport, selected-admin reads and validated durable receipts. See [Student Loan QA](../../docs/qa/STUDENT_LOAN.md).

`dormitoryConduct.ts` and `dormitoryConductClient.ts` define strict personal/admin projections, bounded caller-JWT transport and durable write receipt checks. See [Dormitory Conduct QA](../../docs/qa/DORMITORY_CONDUCT.md).

`dtmDashboardLayout.ts` provides the owner-bound dashboard preference client. It reads only `affairs-data?scope=dtm-dashboard-layout` and sends `save_dtm_dashboard_layout` or `reset_dtm_dashboard_layout` through the existing action endpoint, without an account selector. Shared backend validators enforce exactly the three built-in blocks, visibility/region/weight bounds, version rules and canonical version-zero defaults. The client freezes write payloads before session lookup, checks the exact caller before dispatch and after reading the response, limits each request including session reads to30 seconds and the response to4096 bytes, and verifies returned versions and saved blocks. Cancellation aborts pending work; a saved layout never supplies HTML, file or assistant capabilities. Dashboard state retains exact request IDs for uncertain retries and requires explicit reload after a409 conflict. Backend migration/live acceptance is separate from the offline client tests.

`dtmGradeReport.ts` reads and manages literal reports through the verified School Affairs caller. It rechecks identity before and after requests, bounds transport, validates exact owner/course responses and preserves retry command IDs. It does not calculate displayed grades or merge personal score trackers.

`dtmCourseResource.ts` loads one owned course/material through the dedicated `dtm-course-resource` scope. It checks the caller before and after transport, enforces a 30-second total deadline and 196608-byte UTF-8 response limit, and validates the exact response scope. Stored `targetUrl` is separate from Moodle `sourceUrl` provenance; neither this client nor its renderer fetches the destination. Missing materials and failed reads remain distinct. The shared material type exposes an optional nullable `targetUrl` for compatible older snapshots. See [URL-resource QA](../../docs/qa/DTM_COURSE_RESOURCE.md).

`dtmCourseContent.ts` provides caller-guarded course layout reads, exact assignment lookup and administrator mutations. Its bounded full-page assembler rejects inconsistent revisions and incomplete results. It does not query generic assistant snapshots.

`feeRemission.ts` reads history and dispatches administrator changes with the initiating account’s session. The shared contract validates literal cells, the returned owner, and the write receipt.

`exchangeGrant.ts` reads and updates account-owned grant drafts. It checks the initiating Google session before sending a request and before returning the result.

`tutorEvaluation.ts` loads and submits the account’s evaluation, checks the initiating session before and after the request, and verifies the response owner and request ID.

`programRegistration.ts` binds registration requests to the initiating School Affairs session. `interdisciplinaryPrograms.ts` provides the public catalog reader used by the registration and directory pages.

The facility repair client verifies the active School Affairs session around private reads and writes, and validates the mutation receipt before navigating.

The course adjustment client reads caller-owned summer decisions. Summer notice reads use a separate public scope.

The student profile client uses the School Affairs session and rechecks the caller before presenting a response.

The announcement email client reloads the caller-owned preference and preserves the same request ID when a confirmation receipt is lost.

The certificate award client uses the School Affairs session for application and Storage requests, checks account binding and uses only the private proof bucket.

Accommodation bed questions from service 34-1 use the common account verification endpoint. The signed-out assistant can show the service route and sign-in return link.

Housing receipt and bed questions go through the School Affairs verification endpoint. Its returned record cards include the same metadata shape as other assistant cards, so the conversation serializer retains the count, timestamp and source note.

For the four School Affairs internship views, `schoolAffairsAssistant.ts` sends matching questions to the account verification endpoint before the legacy snapshot branch. The endpoint selects and verifies the actual record fields.

Written requests about the Moodle assignment-list view go through the signed-in account endpoint. Explicit assignment-detail paths retain their separate evidence selector.

`assistantContext.js` shares the browser/server/model history policy: up to all 24 currently retained messages, 8,000 characters per message, and a total 64,000-byte UTF-8 input budget, with newest messages prioritized. This expands the previous six-message/1,000–2,000-character context; it does not expand durable storage or make the model context unlimited. Existing owner/session isolation and untrusted-history rules remain in force.

`assistantLanguage.js` resolves explicit English/Traditional-Chinese preferences from user messages and distinguishes a language-only instruction from a substantive question. It shares that preference between prompt generation and chat controls. It does not grant authorization or establish account facts.

`assistantLanguage.js` keeps an English surrounding request in English when it contains an isolated parenthesized Chinese interface label. Explicit current or prior user language preferences continue to take precedence.

`websiteAssistant.ts` is the shared website/Answer Lab entry point. It selects the existing public or authenticated client from the actual session user. `assistantTransport.ts` permits request-scoped evaluation configuration without changing routing or global fetch.

`assistantPreferences.js` parses /model and /thinking commands separately from ordinary path questions. `websiteAssistant.ts` applies selected settings through the existing transport and checks server acknowledgement before attaching settings to a saved answer. Commands never enter message history. Each page load starts with GPT-6.1 Terra and medium thinking. Slash-command overrides apply until the page is refreshed.

School Affairs assistant calls now revalidate the existing session before private lookups or progress. Cached identity does not establish authorization; the server also verifies every authenticated request (Issue #105).

VITE_ASSISTANT_UNIFIED_DISCOVERY routes verified account chat directly to the unified server flow, bypassing frontend question shortcuts. Fresh session validation remains required. Pair it with the server discovery flag and restart/refresh; see server/README.md (Issue108).

Interim conversational updates are generated from the current question, recent turns and observed activity. Optional legacy acknowledgments and bounded update entries survive browser/server sanitization; only final content is used as the factual conversation answer.

### Conversation memory (Issue #115)

Signed-in memory is owned by the backend (`server/assistantMemory.js`), loaded after token verification, and enabled with `ASSISTANT_MEMORY_ENABLED=true`. The browser never submits verified-memory writes. The shared dispatcher retains loopback guest session memory only; it no longer persists signed-in account snapshots in localStorage. Older v1 browser entries are not imported or trusted. `/memory status` and `/memory clear` are authenticated server operations. Evaluation transports mark requests with their existing evaluation-model header and cannot read/write account memory. See `server/README.md` for storage, bounds and release prerequisites.

### Chat turn control (#116)

`assistantTurnControl.ts` bounds the FIFO queue to ten pending turns and identifies meaningful commentary events. PublicAssistant shows an immediate acknowledgment and may replace it with generated wording. There is no ten-second heartbeat. Later commentary is considered only on source-coverage changes or supported correction events, with a 45-second anti-noise cooldown and two-update cap; elapsed time alone never triggers a message. Actual tool activity remains visible in the expandable timeline.

During a request, Enter/Queue message enqueues text and attachments without interrupting the answer. Pending items can be removed. Auto-dispatch preserves an unsent composer draft and uses the latest completed conversation context. Clarification results pause the queue; type a reply or select Use as reply on a pending item. Account/conversation changes and sign-out clear pending items; queues are tab-memory only and do not survive reload. Steering was explicitly removed at the user's request. Clarification yields the current graph run and resumes through a new authenticated request with conversation context, not a durable suspended LangGraph checkpoint. Writes still require normal review.

`assistantDeploymentFlags.js` isolates Vite's build-time discovery flag from the shared dispatch body and returns a safe disabled default outside Vite. It does not bypass getUser validation. Private conversational history excludes unfinished assistant drafts. Confirmed action receipts link to View updated records.

Issue #122: shared chat renderer supports source-derived `moodle-courses` views grouped by literal term. Answer subject names are matched to retrieved API rows; displayed marks/links are copied from records, not parsed from prose. The established grade-reader path uses the same adapter after a verified reply. Up to60selected course rows persist in browser and account conversations; other views retain12-row bounds. Full text remains expandable. `remark-gfm` and conservative collapsed-table repair handle Markdown table answers without raw HTML.
