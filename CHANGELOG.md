# Changelog
## Unreleased

- Let campus chatbot administrators configure and reorder English and Traditional Chinese starter questions, with two built-in prompts per language (#230).

- Align OpenRouter lookup continuation with the Hosted chat deadline and preserve available results across providers. Add model-aware image uploads and admin controls for attachments and context usage (#224, #225).

- Add Google-administrator controls for guest chat, model selection, thinking, and the default provider workflow (#225).

- Route local OpenRouter models through the shared Hosted chatbot workflow (#224).

- Restore local guest chat with public web search and no account tools (#224).

- Add local OpenRouter DeepSeek model choices and native web search for campus chat (#224).

- Reset the campus chatbot to GPT-6.1 Terra with medium thinking on every page load (#222).

- Make Hosted chatbot answers and timeout summaries lead with findings and proactively offer a relevant next step (#169).

- Add selection-phase filtering to the Hosted timetable tool (#94).

- Add an owner-scoped School Affairs timetable capture store and Hosted academic-year and semester lookup (#94).

- Connect saved Moodle instructors and verified School Affairs classrooms to the Hosted timetable tool (#94).

- Add a signed-in Hosted assistant tool for verified School Affairs timetable records (#94).

- Reserve time for the Hosted assistant to answer using completed lookups when research times out (#220).

- Expose saved payment history through the shared API tool catalog and add published tuition context to guidance (#219).

- Combine keyword and semantic retrieval for Hosted campus guidance (#218).

- Index all 53 campus FAQ questions in the Hosted guidance tool (#218).

- Add opt-in campus guidance search and entry reads to the Hosted OpenAI tool catalog (#218).

- Add dedicated signed-in Moodle material, activity, assignment, quiz, and file tools to the default Hosted OpenAI workflow (#138).

- Preserve Moodle originals up to 150 MB using existing private storage parts (#138).

- Preserve imported Moodle HTML discussion attachments as private binary downloads (#138).

- Preview published Google Slides from imported Moodle materials on request (#138).

- Play privately stored Moodle quiz introduction recordings inline (#138).

- Report missing Moodle file destinations by source (#138).

- Count file references across all saved Moodle course pages in the local audit (#138).

- Preserve Moodle HTML assignment submissions as private downloads (#138).

- Recognize and validate Word exports linked from Moodle Google Docs activities (#138).

- Accept legacy Google Docs file previews as private Moodle asset sources (#138).

- Include images referenced only in Moodle quiz reviews in file registration and coverage checks (#138).

- Render saved quiz-review images from the private local Moodle library (#138).

- Check saved Moodle file integrity before serving local downloads (#138).

- Publish verified Moodle files directly from private staging to the matching cloud account (#138).

- Allow exact Drive viewer links from owned Moodle activities in the cloud asset importer (#138).

- Include linked assignment and other activity attachments in the Moodle file coverage audit (#138).

- Report missing Moodle file destinations separately from ordinary activity links (#138).

- Support owned Moodle Drive resource links with the standard sharing parameter in local imports (#138).

- Restore saved Moodle course and activity deep links across sign-in (#138).

- Preserve saved Moodle course search terms through sign-in (#138).

- Add a hosted-agent read for upcoming personal Moodle calendar events (#138).

- Add searchable signed-in Moodle course categories and semester filters (#138).

- Export private Moodle calendar events for a selected day or month as an iCalendar file (#138).

- Add private personal events to the Moodle calendar (#138).

- Add a signed-in Moodle calendar for saved assignments and quiz schedules (#138).

- Add a signed-in Moodle inbox and outgoing request history from stu.best communications (#138).

- Add a cacheable multi-size browser-tab crest to the campus homepage and app shell (#193).

- Add the signed-in Moodle profile with account details and saved courses (#138).

- Close the Moodle notification preview after opening another page (#138).

- Add a Moodle notification panel and full inbox for the signed-in student’s stu.best notifications (#138).

- Add an account-backed preferred language for the signed-in Moodle workspace (#138).

- Use stored Moodle activity names as headings and render imported slides in numbered sections (#138).

- Preserve SQL teaching files and original JPEG guides as private Moodle downloads (#138).

- Download larger private Moodle course files with their original bytes (#138).

- Preserve original legacy PowerPoint files in the private Moodle library (#138).

- Store ZIP course materials as private Moodle downloads (#138).

- Give browser tabs fresh crest URLs with 16px and 32px icons on the homepage and Moodle (#193).

- Preserve original PowerPoint files linked from Drive in the private Moodle library (#138).

- Preserve linked OpenDocument course files and verify incremental private activity imports (#138).

- Store original Drive PDFs and CSV datasets, plus PowerPoint exports from linked Google Slides activities in the private Moodle library (#138).

- Set Campus Assistant’s Hosted default to GPT-6.1 Terra and show it in the Auto model label (#195).

- Restore the browser and touch icons on mirrored campus pages and serve a real favicon at the standard browser URL (#193).

- Remove fixed Hosted chat tool, rate, prompt, attachment-count, queue, and history-count limits and give turns the available hosting window (#191).

- Use Hosted OpenAI Agents as the only campus chat workflow and require School Affairs sign-in for chat and conversation updates (#189).

- List imported Moodle quizzes by course and link saved attempts to their reviews (#138).

- List saved Moodle assignments and submission statuses across imported courses or within one course (#138).

- Show the Moodle workshop phase planner, project instructions and saved submission link (#138).

- Open completed Moodle quiz reviews from owned course activity pages (#138).

- Display privately saved PNGs next to their completed Moodle quiz questions (#138).

- Include saved quiz review summaries in the production quiz index and localize imported detail controls (#138).

- Recheck source coverage when general account discovery stops on an empty view (#165).

- Open a Participants page for imported Moodle courses and show the saved instructor (#138).

- Answer broad Moodle materials questions from the owned imported course outlines (#164).

- Search saved Moodle materials across imported courses and distinguish saved pages from upstream links (#138).

- Browse and search saved forums within an imported Moodle course (#138).

- Keep public comparisons on the same grade lookup as standalone questions, including retry follow-ups (#161).

- Show a circular conversation context meter in the Campus Assistant composer (#162).

- Resolve repeated retry wording against the original chat request, including “you know what I mean” (#161).

- Resume mixed chatbot lookups on retry and reuse completed branches within the same conversation (#161).

- Continue incomplete assistant lookups through alternate read-only paths and retain useful source links (#160).

- Use a LangGraph fallback to gather Moodle totals and released assessments in parallel when grade history needs additional sources (#159).

- Fall back to owned Moodle course scores when the general grade lookup cannot find transcript grades (#159).

- Keep retrieved public source links visible when a mixed lookup cannot verify a summary (#159).

- Resolve public references and preserve transcript results in mixed grade comparisons (#159).

- Call the learning platform Moodle in campus assistant answers and activity (#158).

- Include the signed-in conversation replay in the hosted Evaluation Lab (#156).
- Find named imported Moodle materials across owned courses, including follow-up questions (#136).

- Exclude marked demo records and wording throughout student chat (#155).


- Read earlier imported terms for assignment follow-ups and omit irrelevant demo data from answers (#154).


- Route ordinary and transposed assignment queries to the imported Moodle fallback (#153).


- Plan parallel and dependent assistant reads for new combinations of questions (#152).


- Simplify the campus assistant header and move account controls into a compact menu (#151).


- Keep campus chatbot links inline and remove below-answer suggestions (#150).


- Route grades and weekly priorities to separate scoped reads (#149).


- Use native web citations for general public search answers (#148).


- Add a seven-turn local Evaluation Lab replay from the signed-in QA transcript (#147).

- Route mixed campus questions to independent sources and simplify chatbot activity (#146).

- Save signed-in assistant transcript QA findings and replay criteria (#145).

- Add separate local Swagger views for application APIs and the chatbot tool gateway (#144).

- Reuse grounded chat evidence and show a signed-in weekly student checklist (#143).

- Document the campus assistant capability roadmap and evaluation requirements (#142).

- Answer general campus news questions from the official dated listing, with a labeled snapshot fallback (#141).


- Reuse the captured campus wireless guide across device and location follow-ups (#140).


- Improve the Student Leave form and campus assistant layout on narrow screens (#139).

- Add the owner-scoped Postgres Moodle library, incremental importer, and improved imported assignment views (#138).

- Serve imported Moodle snapshots from private cloud storage for signed-in production owners (#135).


- Find named imported Moodle materials and open their exact activity links (#134).


- Show chat titles prominently with a left timestamp column and generate concise topic titles (#133).


- Sort the chat history picker by most recent update and display localized timestamps (#132).


- Expose captured Moodle quiz details and distinguish public exam periods from individual exam slots (#131).


- Expose Moodle activity coverage and filters, and guide the assistant to dedicated School Affairs status reads (#130).


- Read captured Moodle assignment submission statuses with exact links and explicit unknown coverage (#129).


- Group citations that share a URL and distinguish verified service destinations from directory sources (#128).


- Use Shu-Te as the default campus reference in assistant routing, progress and grounded answers (#127).


- Route contextual public web requests before campus lookup, including follow-ups that refer to a prior topic (#126).


- Route explicit general web searches to OpenAI and report feedback service errors separately (#126).


- Open the university source for uncopied school mirror pages and known university sign-in destinations (#125).

- Publish chatbot conversation, academic sample exclusion and structured course UI through GitHub PR #124; verify exact production revision, private endpoint denial and conversational recall (#123).

- Add source-derived semester-grouped course/grade cards with report links in shared chat/lab renderer; persist selected course views and support safe GFM tables (#122).

- Route personal introductions and conversational recall before record verification; preserve user-stated attribution and remove redundant completed lookup acknowledgments (#121).

- Exclude temporary academic sample subjects, practice grades and Moodle course rows from student chatbot evidence and restored record tables; retain actual imported data (#120).

- Extend authenticated Moodle course discovery, term filters, literal grade details and paginated activities with exact UI links; retain retrieved evidence, check clarification necessity and seed bounded active-course context for dynamic assistant lookup (#119).

- Production release hardening: preserve native service/campus routing before public guidance, isolate build flags, and update authentication/recovery regression contracts.

- Replace timed chat updates with event-driven commentary; add removable queued messages and clarification replies. No steering, per user request.

- Prepare durable server-owned assistant memory with owner RLS, verified-only writes, bounded retention, generation-fenced deletion, evaluator isolation and build checks. Pending migration/configuration; not deployed.

- Local-only account-scoped browser memory preserves verified source-linked answer snapshots beyond the conversation window; `/memory status` and `/memory clear` controls. Historical recall is not fresh evidence.

- Replace canned chat receipts with contextual model commentary on10second ticks, persist interim updates, and resolve identity confirmations against recent turns and the current verified session (Issue #114).

- Animate chatbot activity expansion and collapse with keyboard support, reversible toggles and reduced-motion handling (Issue #113).

- Fix whole-envelope imported-grade size accounting and add strict imported source/URL validation in the actual supplemental formatter (Issue #111).

- Show immediate conversational acknowledgments, keep real activity collapsed in one expandable line, preserve user expansion, and retain acknowledgment before the final answer in live chat and shared rendering (Issue #112).

- Connect chatbot grade evidence to the same imported Moodle database as the local UI, separate capture queues from score reads, and budget full-course answer generation without weakening verification (Issue #111).

- Add an owner-scoped local SQLite Moodle content library, transactional browser import, actual course/grade navigation and a shared assistant read API (Issue #110). Preserve source-disabled activities and literal grades; remaining capture coverage is tracked. No deployment or production database changes.

- Preserve both grade and graduation-report evidence for bounded combined graduation/ranking questions; keep term clarification and non-prediction limits.

- Clarify unspecified year/semester subject questions with existing course-history and timetable links before account lookup; preserve contextual and scoped record handling.

- Reconstruct Q13 grading evidence from the verified caller’s bounded timetable reader; preserve unlinked/partial-read uncertainty and store only value-free provenance summaries.

- Keep seven additional public-guidance families on the public research path after sign-in; protect personal compounds, qualified record requests and writes, and forward no history or credentials.

- Retain bounded source-published club Instagram contacts through compaction and link verification, keeping club names distinct and meeting locations unconfirmed.
- Recognize bounded bilingual course-planning advice as mixed guidance with selected course-selection/graduation records, without inferring terms, thresholds or enrollment actions.

- Clarify scholarship source coverage for applicant scope, programme/award obligations and source-present repayment consequences. Add optional independent source-audit reasoning effort without changing answer/grading settings or unset production defaults.

- Let evaluation grading use its already configured30-second deadline instead of the shared15-second planner timeout; retain the selected grader, token budget and request deadline.

- Preserve validated missing-detail labels as untrusted repair hints after focus-only rejection, without approving the rejected draft. Allow one budgeted recheck of an interrupted public review using the same draft and evidence.
- Version public grading as v2 to reconstruct the current native contact catalog from source-pinned literal fields instead of its obsolete imported error page; retain earlier grades and unchanged scoring criteria.

- Include the existing curriculum-plan directory and selected report capabilities in personal graduation evidence, preserving current/legacy report separation and missing-cohort limits.

- Give scholarship answers page-backed navigation, period/history fields and review/payment distinctions as model evidence, while retaining caller-owned records and confirmation boundaries.

- Explain leave-count units, unfiltered tracking states and date scope; ask for the intended usage measure instead of equating request counts with approved days. Add caller-scoped current leave evidence to evaluation grading.

- Route signed-in public tuition-discount and enrollment-date questions to public research before account-record selection; retain mixed personal requests on the account path.

- Add current-caller charge evidence to Q03 evaluation without exposing private values in saved grading summaries; preserve reference-only history and historical-drift limits.
- Preserve source-qualified admission clauses and published workshop schedules/registration labels during answer composition.


- Merge local and shared evaluation histories by stable IDs with conflict checks, verified recovery backups and hosted storage limits; retain cloud-only runs and judge history.


- Run public browser gates alongside backend validation, retaining every gate while exposing UI regressions earlier.


- Align public browser checks with the assistant’s current language and valid feedback capabilities while retaining accessibility assertions.


- Guard production backend imports with an AST linter and isolated JavaScript-only packaging check; compile the account assistant before tests/build.
- Preserve shared Answer Lab administration, saved history and the common chatbot transport during release integration.
- Restore fresh-checkout source documents with validated supplemental files instead of rebuilding the large archive.
- Keep private payment history, personal club attendance and authenticated catalog queries out of public-information routing.


- Version evidence-aware public grading with server-verified registered snapshots, bounded hosted retrieval and preserved earlier score history.
- Include the actual language graduation clauses and scoped Registrar teaching-feedback contacts without universalizing their scope.

- Include exact verified funding-source aliases in destination validation without permitting arbitrary URLs.
- Preserve faculty-training resource coverage and retain local lab filter parameters through redirects.

- Preserve source-based admission language and timeline distinctions through drafting and review.
- Add a Run shown option for filtered evaluation subsets and an account-filter deep link; neither starts a run automatically.

- Carry source-derived scholarship process coverage through drafting and review, including complete exception alternatives.
- Add verified curriculum-plan navigation and an offline latest-versus-best quality summary scoped to current case versions.

- Repair malformed links once against the same public sources before unrelated retrieval; independently audit every corrected draft.
- Forward initial drafting notes and source-derived workflow coverage through mixed public answer review.
- Retrieve the signed scholarship application form and highlight actual Student Affairs inquiry navigation for lost property.

- Derive scholarship net amounts and subtotal checks from literal prospectus operands, preserving conditional and mixed-year scope.
- Add a bounded server-only local request-budget setting while preserving parent deadlines and the production default.
- Bind housing contract duration to its actual new-student source heading.

- Retrieve financial-obligation notes alongside scholarship calculations and distinguish native records from hypothetical deductions.
- Explain relevant source-backed alternatives when a requested goal is not generally permitted, without promising eligibility or results.

- Keep degree-rule applicability attached to each clause and expose related procedure evidence without treating a broad section title as universal eligibility.

- Add literal suspension/credit-transfer procedures, cohort-scoped admission milestones, precise housing student categories and specific communication channels.

- Preserve lookup scope when describing missing features instead of asserting unsupported site-wide absence.

- Replace the broken imported phone-directory route with a partial, source-backed native contact page; preserve unknown extensions.
- Keep public guidance mode consistent through correction, add verified faculty/communication/academic contact evidence, and label API-only evaluations explicitly.

- Recover staff parking policy from verified source sections and correct relevant saved-source drafts once before unnecessary new searches, without skipping independent verification.

- Add verified public funding, learning-resource, safety/contact and academic-rule evidence plus the native DTM file-submission guide; retain supplied source links and sanitized search questions.
- Preserve the explicitly configured independent source auditor when a user selects an answer model.

- Isolate focused browser evaluations from Vite development reloads so local edits do not destroy in-flight model requests.

- Preserve directory buttons in office/contact evidence, avoid assumed destinations, verify drafts citing any supplied source, and accept equivalent encoded local links without widening destination access.

- Reject backend runtime TypeScript imports before builds, with file locations, production failure reasons and corrective actions.

- Add local /model and /thinking controls with request-scoped validation and saved answer metadata; include GPT-6 Luna in the available catalog and use Terra for independent local grading.

- Retrieve map, directory and verified office-contact evidence together for campus directions.

- Default evaluation results to the selected model, all scores/statuses and highest score first.

- Route student-ID replacement questions to the actual card information source without confusing activation and replacement fees.

- Answer public dorm rates and application/checkout procedures from checked source pages without substituting private bed-record login links.
- Provide source-backed dorm Wi-Fi registration/setup guidance while preserving missing-service and credential boundaries.

- Retrieve checksum-verified calendar event rows with dated scope and preserve literal source tables when conversational rewriting cannot verify in time.
- Scope public-only evidence reviews to relevant contracts and support same-source focus repair without approving unresponsive drafts.

- Support independently reviewed club recommendations and retrieve cohort-specific admission-language evidence without treating suggestions as personal records or universal eligibility rules.

- Preserve heading-only directory cards, retrieve club directory evidence and compact repeated link/navigation content.
- Give verified public HTML sources the public composer path and drafting allowance while retaining independent review and account contracts.

- Route public transcript application questions to the saved procedure notice instead of demanding private-record sign-in.

- Ground school-background questions in the registered About page and distinguish course offerings, descriptions, curricula and personal selections in conversational guidance.

- Provide source-backed calendar editions/downloads and School Map navigation; restore the original missing campus-map PNG and verify actual rendering.
- Keep entry-year/version comparisons focused on supported versions instead of reciting unrelated policy details.

- Show actual AI-evaluator percentages throughout Answer Lab, with model/score/status filters, within-topic sorting, honest current-reference aggregates and mobile list controls.
- Include scholarship exceptions in broad public policy retrieval and fix the saved-document composition wrapper that cut requests off at12 seconds.

- Compose and independently verify conversational wording for checked public financial/Moodle guidance; route IPIAC policy explanations to public sources while preserving private-award boundaries.
- Answer Lab reuses the website chatbot client and authenticated routing, with isolated model selection and saved session/endpoint metadata.

- Ground published tuition and payment guidance in checksum-pinned sources and share it across public/signed-in chat; keep personal fee lookups separate.

- Refresh all 53 Q&A references from the supplied spreadsheet in docs/question-answer/README.md; sync case versions without clearing saved runs or user-managed flags.

- Add bounded parallel Answer Lab runs (default 3, selectable 1–4), separate case activity and safe result/review merging with cancellation and rate-limit handling.

- Enable Answer Lab AI review after each answer by default; keep the opt-out toggle.

- Improve local chatbot task routing, source-grounded composition, Moodle/grade navigation and mixed-language labels; import the dated IPIAC source draft without training on expected answers.

- Local Answer Lab reuses live chatbot message UI, attachments, sources and activity; saved expected answers stay separate from model output.

- Package Answer Lab for `/evaluation-lab` with protected hosted operations, existing administrator authorization, private database state/images and conflict-safe saves. Hosted and local histories remain separate; no extra Vercel Function. [#101]

- Replace Answer Lab’s old Q&A bank with the 53 survey FAQ entries and full expected answers. Back up the prior local state before one-time replacement, preserve later edits, and expose explicit question/answer edit, delete and restore controls. No evaluation runs or deployment. [#101, #102]

- Add 53 survey-derived school FAQ answers with existing stu.best navigation, dated fee/calendar guidance, IPIAC calculation/source caveats, and P0 missing-source tracking. Documentation only; no chatbot import or deployment. [#102]

- Add local Answer Lab with editable expected answers, 45 starter questions, model/effort selection, input screenshots, shared chat Activity, saved run snapshots and evaluator history. Archive/restore preserves past results. Runtime acceptance of the latest additions is deferred to manual testing at the user’s request. [#101]

- Handle language-only instructions as conversation preferences instead of searches; apply English/Chinese preference to generated replies, starters, suggestions and feedback controls. [#100]

- Route signed-in screenshot-content requests to validated image processing before private-record classification, including “give me the contents of this screenshot.” [#100]

- Pass attached images through description, verification and correction; acknowledge received images when processing fails. Expand model context to the 24 retained messages within a shared input budget, and support configurable reasoning effort for local flagship-model review. [#100]

- Answer conversational identity questions from the verified sign-in and explain wait-related follow-ups using the preceding reply. Stop account composition immediately on exhausted model credits and describe the real limitation. [#100]

- Use conversational, reason-specific replies when an answer cannot be confirmed, and keep failed-check counts in Activity rather than beside the response. [#100]

- Reject unusable encrypted environment placeholders before starting the local agent server, preventing a Supabase URL rendering crash. [#100]

- Add a loopback-only local frontend/API runner for manual testing of the updated agent, without proxying API calls to production. [#100]

- Combine high-level evidence plans with reactive observations and feedback-driven account replanning. Refresh third-pass account evidence and retain plan/observation activity in saved chats. Keep confirmation, ownership and deadline checks in force. [#100]

- Verify combined venue and fee answers in the protected browser evaluation. Bind both independent reads, the displayed fee breakdown and the restored conversation. [#100]

- Cover foreign student profile and announcement preference questions in the protected browser evaluator. Require a private conversation save and restore with zero answer lookups. [#100]

- Recheck the same signed-in venue records after two temporary service failures and link directly to the records if the lookup remains unavailable. [#100]

- Add protected signed-in Chromium evaluation for owned venue requests, empty accounts and other-student refusals. [#100]

- Prepare a private Student Leave draft from explicit dates, category and class periods. Show the fields before confirmation and return a retry-safe link to the saved draft. [#100]

- Answer natural variants of campus Wi-Fi setup, semester leave and class-absence form questions with their specific sign-in steps and links. [#100]

- Exercise Membership privacy denial in the protected browser evaluator and dependency failure, retry and recovery in the local signed-in browser. [#100]

- Add a protected browser check for saved club roles, the current-semester follow-up and an account with no memberships. [#100]

- Answer campus Wi-Fi access, semester leave and withdrawal, and the class-absence form from the matching school guidance. Keep earlier private chat context out of these lookups. [#100]

- Verify saved club membership roles and club status together with current semester subjects when requested. Retry the missing source and retain any verified section. [#100]

- When the indexed notice remains unreadable, try a different school publication if the targeted lookup came back empty and time remains. [#100]

- Name the missing details and keep the indexed school notice link when its public read fails. Require an observed sign-in redirect before reporting a sign-in requirement. [#100]

- Create the two reserved browser-test profiles in the same transaction as the signed-in native fixtures. [#100]

- Verify the saved record overview, current subjects and year, and standalone balances directly against their selected record fields and counts. Refresh the authorized read when those fields cannot be validated. [#100]

- Add protected Chromium replay for Announcement Email preferences, Gmail limits and an empty profile, with exact two-account readback and cleanup. [#100]

- Add protected Student Profile browser acceptance for confirmation status, the requested recorded year, and a verified empty account. Verify distinct sources, safe conversation restoration, crossed-account denial, and fixture cleanup. [#100]

- Mount the five original Club Attendance questions in the guarded Chromium evaluator, including isolated tuition records, crossed-owner checks and verified fixture cleanup. [#100]

- Verify five Club Attendance browser answers against a signed read receipt, the saved private transcript and both account owners’ before-and-after records. [#100]

- Answer saved club attendance and tuition balance together from their separate signed-in records. Retry only a source that failed and keep the verified section if the other remains unavailable. [#100]

- Answer standalone English and Traditional Chinese founding-year questions from the saved university About page. [#100]

- Continue public answer verification with an unread school page after a temporary rewrite or review failure, when time remains to check the answer. Keep each completed check and the interruption in chat Activity. [#100]

- Continue through queued public sources when the first group is unavailable or repeats evidence already checked, within the original read deadline. [#100]

- Answer the signed-in Student Profile confirmation and recorded year together when requested. Distinguish an empty record, an unavailable source and an attempt to read somebody else’s profile. [#100]

- Verify saved Leave periods, exact counts, and fee or next-class companions. Keep saved dates available when only their linked review cannot be read. [#100]

- Report the saved announcement email activation status and distinguish a missing setting, Gmail delivery and another student's preference. Add the isolated 2-1 browser evaluation packet. [#100]

- Add a protected Chromium replay for the original certificate status and bank receipt questions. Verify the visible answer, private conversation restore, and account isolation. [#100]

- Add a protected Preview evaluator for the three original Tutor Evaluation and tuition questions with exact caller readback and cleanup. [#100]

- Verify tutor questionnaire status and a named tuition balance from their separate saved records. Keep verified details during a single-source outage and skip the questionnaire when asked. [#100]

- Verify named-course term absence hours directly against the caller's saved attendance statistics. [#100]

- Answer natural monthly payment questions with the exact dated ledger, including compact month and year wording and verified empty periods. [#100]

- Verify signed-in course-selection history, saved timetable slots and exact review remarks. Resolve the 11-1 and 11-2 page links and unsupported changes without loading private records. [#100]

- Leave time to read a known school page when an earlier public review may time out. Verify any recovered detail against the new page and persist the observed checks. [#100]

- Answer saved graduation credit totals, a named requirement’s course matches and the recorded status from the selected owner’s report. Keep the official eligibility decision separate. [#100]

- Verify standalone Academic Attendance replies from the selected term and view. Distinguish a missing current-term setting, an empty result and an unavailable read. [#100]

- Answer work permit renewal and campus service hour questions with the matching School Affairs links and the records that can be verified. State when an official update or submission cannot be made. [#100]

- Read only the selected Academic Services or Legacy graduation review status when the student asks for it. [#100]

- Keep the campus assistant available while the Teaching Assistant report and grant receipt notices are open. Explain each displayed notice and where Confirm returns. [#100]

- Recover verified appointment details and a named fee balance after the automatic reviewer rejects the first answer or is unavailable. Keep either verified result when the other read fails. [#100]

- Add a protected Preview check for both Counseling and tuition question orders and explicit appointment exclusion. Verify the two record sources separately for both fixture accounts. [#100]

- Verify saved remote-learning Moodle enrollments and unfinished DTM assignments as separate owned sources without calling the model. [#100]

- Keep verified course and year results when tailored interview wording is temporarily unavailable. Offer a clearly separated interview practice guide. [#100]

- Read only the saved courses and explicitly requested year for a combined course-list and interview-writing question. Verify the answer against those same records. [#100]

- Check the saved note, tracking status, and assistant access on seven School Affairs service pages. Verify the mobile Group Insurance sign-in return. [#100]

- Add protected evaluation for 13 original teaching feedback questions, including exact empty-record checks, navigation, privacy and unsupported writes, using the existing isolated sample fixture. [#100]

- Show the saved currency beside a named fee balance in Counseling questions and preserve the fee-only scope when appointments are excluded. [#100]

- Reread a school page once after a temporary connection or server failure when an unanswered detail could still be verified. Keep checked facts when the reread cannot resolve the detail. [#100]

- Follow an unread school source when a draft leaves the same details unanswered. Keep the best checked reply until new evidence verifies more. [#100]

- Verify Student Leave dates and Moodle grades as separate records within one answer. Preserve the verified portion when one source is incomplete. [#100]

- Answer facility repair status and notes directly from saved records. Verify the next-class portion separately and keep the supported details if one read fails. [#100]

- Verify the selected certificate award separately from the aggregate menu and check both owned and crossed status requests. [#100]

- Answer certificate award status and saved amounts from the selected record. Explicitly mark bank receipt as unverified when asked. [#100]

- Evaluate both question orders that combine Student Leave and Moodle grades with independently checked ownership and source evidence. [#100]

- Verify capped teaching feedback and mixed course questions against separate saved records. Ask for clarification before reading ambiguous requests, and confirm explicit exclusions without reading records. [#100]

- Exercise Moodle assignment empty lists, sample fallback, foreign-course requests, and the display limit with both caller readbacks in protected evaluation. [#100]

- Continue looking for missing details when a later review reaches its output limit. Keep the already verified facts until a different source supports a fuller answer. [#100]

- Answer the university’s founding and mission and school motto from the checksum-verified About page. Include the source and its capture date. [#100]

- Continue a public answer check with a distinct school source when an earlier reviewer reaches its response limit. [#100]

- Evaluate Moodle assignment sample records and sign-in, ownership, file, grade, and bulk-submission boundaries with paired account readbacks. Include a request ID on accepted public assistant requests. [#100]

- Answer teaching survey status, dates, course completion, and phase comparisons from saved survey records. Verify the same course and section before comparing its completion across phases. [#100]

- Verify standalone Moodle questions about the student's saved courses, course role, meeting notes, next meeting, and attendance directly against their owned records. Add a protected evaluation of the five original questions with two callers. [#100]

- Reconcile disposable Auth users after uncertain deletion responses and space out transient cleanup retries. [#100]

- Verify student club records, scoped officer views, and separate student and manager review behavior in Chromium. [#100]

- Verify the student’s owned repair list and detail, the assistant’s exact repair context, and student access denials on management routes. [#100]

- Verify complete standalone Academic Services answers directly from their selected saved records. Match the answer, table and link without calling a model, and check unsupported grade views against their capability limits. [#100]

- Read standalone Academic Services grades without initializing School Affairs or Moodle records. Add a protected evaluation of the 11 frozen grade questions with both caller scopes and exact cleanup. [#100]

- Read only the selected private Academic Services view for explicit standalone grade questions without provisioning unrelated accounts or records. [#100]

- Explain which public notice details could not be checked when the relevant source requires school sign-in. Keep its direct link in the reply. [#100]

- Verify course and syllabus details, curriculum PDF loading, and substitution results in the signed-in browser checks. [#100]

- Keep transcript grades, warning remarks, credits and rankings in the requested academic term, including compact semester references. Check the saved English requirement display independently of semester filters. [#100]

- Verify synthetic Moodle records in the signed-in browser checks and confirm that copied assignment and grade pages send the exact page context to the assistant. [#100]

- Verify combined health-record and tuition replies against independently fetched owned records on protected Preview. Include the second-page case and explicit health exclusion. [#100]

- Keep the verified health metadata or named tuition balance when the other record service temporarily fails. Show which lookup is unavailable and link to both record pages. [#100]

- Verify a selected health-record page and a separately named tuition charge against their own saved records. Respect explicit requests to leave health records unread. [#100]

- Preserve the assignment or grade-report destination when a copied DTM link leads to sign-in. Connect the assistant there to the matching local records. Expand signed-in launcher checks to service subviews. [#100]

- Add a protected Moodle material evaluation with caller-owned detail and list readbacks, crossed denials, and exact fixture cleanup. [#100]

- Route exact unpaid-tuition questions to the caller’s fee records. Verify an unlinked account directly and report that a balance is unknown. [#100]

- Check an explicit account display-name question against the signed-in caller’s saved profile. Distinguish a missing name from a read failure. [#100]

- Derive the protected DTM browser’s exact asset allowlist from the pinned Preview shell and its selected runtime dependencies. [#100]

- Verify fee-remission history directly against the selected saved period and distinguish empty, blank, missing and zero amounts. Check a separately named tuition charge against its own record and preserve both answers. [#100]

- Stop remote evidence checks when the reviewer reports exhausted quota. When the records can be checked locally, reread them and verify the answer directly. [#100]

- Verify explicitly requested regular weekday reading-area hours directly from the library’s published table. Preserve the capture date when using a saved copy and keep mixed holiday questions in the broader review. [#100]

- Check a named tuition instalment against its selected saved charge and keep that scope if verification needs a fresh read. Recognize common tuition-and-fees balance wording. [#100]

- Answer public library questions alongside a registrar contact or Wi-Fi setup request. Keep the verified directory details when library research cannot verify the second part. [#100]

- Verify standalone tutor evaluation questions directly against the saved submission status, requested fields and questionnaire link. Preserve saved-record attribution and an exact answer when no submission exists. [#100]

- Try a different school publication when a deeper, unsuccessful check has already reviewed distinct sources. Read unvisited leads first and verify again only when the alternate search adds usable evidence. [#100]

- Check the university library’s opening-hours page before broader search. Use its dated public capture when needed and distinguish regular hours from listed holiday closures. [#100]

- Let students review and confirm withdrawal of one owned learning-support request in chat. The withdrawal uses the native versioned receipt and preserves the exact command on retry. [#100]

- Let signed-in students review and confirm a local learning-support submission in chat. The assistant verifies the quoted topic and details, and retries with the same native request ID after an uncertain receipt. [#100]
- Extend protected learning support evaluation to verify submission drafts, one confirmed row and receipt, safe replay, and exact cleanup with two disposable callers. [#100]
- Keep combined graduation-clearance status and window questions within the caller’s clearance records. Exercise both routes and deny chat approval and manager access in two-caller evaluation. [#100]
- Add a protected graduation-clearance status and notes evaluation using disposable callers and two reviewed existing terms. [#100]
- Verify exact graduation-clearance status and note answers from saved rows without a model call. Retry a transient read and refuse chat writes and manager access before querying records. [#100]
- Keep graduation-clearance window and submission-inference questions in their native scope. Add isolated PostgreSQL replay for the three positive window questions. [#100]

- Add a signed zero-read check for 14 Student Leave navigation and access questions while preserving the separate 18-case owned-record evaluation. [#100]

- Verify saved aid-claim fields directly against the selected claim page, preserve conduct field questions that follow the report name, and return the dormitory notice link without reading records for a delete or change request. Catalog acceptance now checks the native sources for 34-2, 37-1 and 38-1. [#100]

- Keep the subject of signed-in public campus contact follow-ups across turns, including English and Traditional Chinese. Account history and page selectors stay out of public research. [#100]

- Use already-read school pages when time is too short for a new search, and try a different publication when a newly found page repeats existing evidence. Carry only checked school domains and page types into deeper public searches, and save the actual checks and outcomes in chat. [#100]

- Read the school page behind a verified knowledge excerpt when discovery finds it again and the answer still has gaps. Repeated page contents leave the original answer in place. [#100]

- Verify complete standalone teaching-feedback records and clearly scoped empty results directly against the saved fields. Retain their existing links and the student's comment choice. [#100]

- Follow public sources when a verified managed answer still has unanswered details. Keep the checked text and citations whenever the additional lookup cannot verify more. [#100]

- Verify the exact count of saved conduct entries at 38-1 using the signed-in account without retrieving conduct record details. [#100]

- Register equipment history, new form and owned edit-page questions in the default evaluator. Keep separate paired-owner proof for protected results, and treat requests for pickup and return dates as reads. [#100]

- Preserve the selected club equipment request when signing in from its edit page. Continue to handle invalid or extra selectors as ordinary sign-in redirects. [#100]

- Verify combined Internship and next-class answers directly when the complete timetable has a unique upcoming meeting with a saved room. [#100]

- Add protected evaluation for owned venue requests, pending counts, and cross-account boundaries using disposable records that do not reserve public rooms. [#100]

- Add an isolated teaching-feedback Preview evaluation using existing sample sections, paired owner reads, signed evidence observations and exact cleanup. [#100]

- Verify complete Internship and tuition-balance answers directly against both saved sources so corrections retain each contract status and exact balance. [#100]

- Continue public verification when initial school pages cannot be read or the managed reviewer runs out of output. Recheck a transient read, look for a different official publication, and preserve the search outcome in the conversation. [#100]

- Add a separate protected Internship and published sample timetable packet, with exact owned-enrollment receipts and independently dated meeting facts. [#100]

- Use the saved bed-assignment reader for short housing questions on 34-1 and directly verify complete empty results. [#100]

- Add protected checks for both orders of Internship and tuition balance questions, with separately signed reads for tuition and saved Internship records. [#100]

- Verify complete standalone internship answers directly against the selected saved records. Keep each tracking or review status with its own record in English and Traditional Chinese. [#100]

- Replay saved housing bed, costs and dormitory notice questions against a published term in scratch PostgreSQL, with paired owner isolation and unchanged-record checks. [#100]

- Try a distinct public school publication when the indexed notice requires sign-in and targeted discovery comes up empty. Keep the discovered source separate from the unpublished notice content. [#100]

- Verify complete Moodle grade overviews and all-item feedback directly against saved course and report rows. Preserve exact values beside their course or item. [#100]

- Check the university library’s own FAQ and reservation pages for visitor access, discussion rooms and off-campus databases. Keep unread pages as clickable links and answer in the requested language. [#100]

- Let public verification follow a fresh source after an improved partial answer or an actionable rejected draft. Preserve the best verified answer when evidence, time or review capacity runs out. Save the observed checks in chat. [#100]

- Add independent protected Preview evaluation for saved internship contracts, self-assessments, company applications and the personal directory. [#100]

- Let signed-in students review and confirm cancellation of a saved facilities repair report that is still submitted. Refresh the report after the verified receipt. [#100]

- Answer directly when the saved Moodle grade report or course total is absent, or when a complete course lookup finds no match. Verify each result against its own account read and link. [#100]

- Route exact Moodle grade-report questions to the signed-in report and test the record contents and crossed-account denials on protected Preview. [#100]

- Localize the capture date on Traditional Chinese page summaries and distinguish a known school notice link from its unread contents. [#100]

- Recognize Traditional Chinese requests for a student’s own saved tracking notes. Add signed-in evaluation for injury reporting, Student Health equipment, rental registration and insurance. [#100]

- Add a protected Preview evaluator for counseling cancellation with paired student readbacks, confirmation and replay checks, and exact synthetic cleanup. [#100]

- Let signed-in students confirm cancellation of one saved counseling or psychological assessment appointment from the campus assistant. Verify the native cancellation receipt before displaying the result. [#100]

- Follow another public school source when a verified reply still leaves part of the question unanswered, and keep the verified facts when the extra search cannot fill the gap. [#100]

- Summarize the services listed on the exact archived page, with its title, link and capture date. [#100]

- Preserve relevant official notice links when public research reaches a school sign-in gate, with a clear access label and separate verification evidence. [#100]

- Answer whether the selected Moodle submission was late using the saved submission time and the deadline recorded with that upload. [#100]

- Keep looking after a failed public source read when an unread lead or retry can still fit the deadline. Recheck questions about archived pages against the same capture. [#100]

- Review and confirm an exact saved club equipment cancellation in the School Affairs assistant. The chat verifies the revision and receipt before showing the updated record. [#100]

- The School Affairs assistant verifies the signed-in student’s club equipment status, pickup and return dates, and item names against saved borrowing requests. Add protected Preview checks for record ownership, eligibility, guest boundaries and cleanup. [#100]

- Let authorized School Affairs managers record and reverse dated payments from the selected student's charge. Preserve the same request when a receipt goes missing, including after reopening the page. [#100]

- Follow new public evidence after a rejected draft. An incomplete office page can lead to a more specific notice, and a further independent source can support a fourth check within the request budget. Preserve the stop reason and activity after reload. [#100]

- Add a protected Preview evaluator for eleven tutor questionnaire reads with two-caller RLS proof and exact no-submission and cleanup checks. [#100]
- Serve caller-scoped dated tuition payment history and verify administrator receipts for local payments and reversals. [#100]

- Answer straightforward student payroll questions from the exact saved period, net amount and tax fields. Preserve separate salary and claim links, omit unrelated payroll values when bank settlement is requested, and show the account boundary in Activity. [#100]

- Add a protected Preview evaluator for confirmed task creation and completion. Check two-account isolation, exact replay, audit receipts and cleanup against independent database reads. [#100]
- Mount 16 health-examination metadata evaluations on protected Preview with two disposable callers, exact scoped page readbacks and synthetic cleanup. [#100]

- Keep public search leads beyond the initial draft's citations. After stalled verification the assistant can find and read a more specific source, then verify the revised answer and save the observed steps in chat. [#100]
- Bind sixteen Digital Academy catalog evaluations to two disposable callers, frozen published course projections and exact protected Preview assistant requests. [#100]
- Add a protected Preview evaluator for nine Moodle assignment-list questions with two-account readbacks, exact Taipei date and tracker-state checks, and verified fixture cleanup. [#100]

- Let model-reviewed signed-in answers take a third verification pass using the same refreshed records, including single-source and fixed-scope questions. [#100]

- Ask drafts to identify the missing field and omit unsupported quantities and dates. Verify the same boundary independently. [#100]
- Verify private notes alongside the next saved class or named tuition balance. Cover both question orders and honor requests to skip notes. [#100]
- Route private tracking note links to their local service pages and give an explicit handoff when a chat request combines editing a note with submitting it. [#100]
- Keep injury reports, Student Health equipment, rental reporting and group-insurance questions on their School Affairs pages. Treat school outcomes separately from private notes. [#100]
- Route direct tuition payment requests to the pending-fees page with a clear capability limit and no account record lookup. [#100]
- Add a signed-in payment history page for dated tuition payments and reversals, with date filters and a separate notice for undated amounts. [#100]

- Verify direct saved-note answers from the exact scoped records and keep each note title, text and tracking status together. [#100]
- Add a protected Preview evaluator for 18 caller-owned Student Leave questions, with signed native read, completed provider review and response proofs. [#100]
- Verify simple saved Student Leave answers by checking the exact native fields, table and link. The 18-case Preview suite distinguishes deterministic checks from model reviews. [#100]

- Deploy the compatible UUIDv7 chat protocol and verify exact saved answers on the protected Preview. [#100]
- Apply the authenticated Digital Academy metadata reader and verify Student Leave fixture data on the protected Preview. [#100]
- Stop queued Moodle and supplemental account reads when the shared verification deadline expires. [#100]

- Verify public founding, mission and motto questions from the approved About STU capture. Try a focused official source read after a rejected draft. [#100]
- Let rejected public web answers search for a more specific official source and verify the resulting page content independently. [#100]
- Try public school pages when managed excerpts fail verification and the request has time for an independent check. Keep both source paths visible in Activity. [#100]
- Recover from unusable search drafts using independently read school pages. Let a useful public follow-up spend a remaining verification check and explain why a lookup stopped in saved Activity. [#100]
- Show the active lookup in the chat timeline and distinguish intermediate draft checks from the final verification stop, including in restored chats. [#100]
- Give eligible account and public answers a deeper verification check when the previous review identifies a resolvable gap and time remains. Preserve the observed check in chat history. [#100]
- Recover signed-in overviews and fee balances from refreshed, caller-scoped fields. Explain each rejected draft in the activity log. [#100]
- Lead routine personal answers with saved records, label sample entries where they appear, and retain precise limitations for explicit official-record requests. [#100]
- Send Student Leave navigation questions to the application form and verify the embedded assistant's guest and signed-in behavior. [#100]

- Recover the verified course list and year level from refreshed School Affairs fields when the answer reviewer rejects a draft. Label saved fee amounts and sample charges in revised answers. [#100]
- Keep interview practice useful without reading student records unless the request calls for them. [#100]
- Preserve the selected club attendance page at Google sign-in and explain where campus entry links lead. Verify assistant access across protected routes in Chromium. [#100]

- Preserve the exact saved chat during the evaluator’s cleanup comparison by parsing the serialized transcript once in PostgreSQL. [#100]

- Explain the shared Google sign-in for Digital Teaching Materials and Digital Academy and restore valid selected learning destinations. [#100]
- Register the 80 private service-note questions with exact fixture support for 61 cases. [#100]
- Run signed-in evaluations on a pinned Vercel Preview using an authorized Development identity. Verify club attendance fixtures and require the application’s exact cross-account Moodle denial. [#100]
- Answer which Google account is signed in from the caller's verified session. [#100]
- Verify Digital Academy category and notice details and the signed-in student's saved club attendance from the selected page. [#100]
- Verify saved venue requests and tuition independently when a question asks for both. [#100]
- End teaching feedback reads when their shared deadline expires. [#100]
- Add versioned conversation saves and deletes with bounded deletion markers. Preserve drafts in tabs open during an upgrade and verify the four-turn replay with the current chat ID format. [#100]
- Keep the selected course or syllabus through School Affairs sign-in and verify the requested catalog fields against its exact published sample. [#100]
- Check the returned conversation and its activity before reporting an account save. Deleting a signed-in chat also requests account deletion when its save response was lost. [#100]
- Verify saved venue request counts, dates, periods and status through caller-scoped reads. [#100]
- Verify Digital Academy search and category course results from the exact open page. Preserve its filter and page through Google sign-in and retry a failed catalog read once. [#100]
- Verify requested stu.best task, nickname, tracker, service-request and announcement changes before showing the confirmation button. Check the action receipt before showing success. [#100]
- Answer saved Moodle assignment-list questions from the caller’s exact list and selected course. [#100]
- Preserve exact Student Leave record IDs and bind offline requests to independent ownership and reader observations. [#100]

- Answer Moodle assignment-list questions from the signed-in course or My assignments view. Verify saved deadlines and tracker status without reading submitted files or grade reports. [#100]

- Answer route-specific School Affairs menu questions from local directory entries. Direct students to their own browser for Custom menu links. [#100]
- Add a two-account Student Leave fixture with transaction recovery and verified cleanup. Keep live fixture admission explicit. [#100]

- Answer Moodle material questions from the signed-in course list or exact resource. Keep the saved description and link availability separate from file contents. Retry a failed read once and keep independently verified fee answers. [#100]
- Verify a student's saved internship contracts, self-assessments, company applications and local directory from their respective School Affairs views. Keep saved tuition and the next class tied to independent sources. [#100]
- Add 30 internship evaluation cases and report missing live fixture bindings before any model request. [#100]

- Verify saved leave history, archived dates, periods, exact forms and local review status in the signed-in assistant. Check explicitly requested balances, the next class and native Moodle grades through their respective sources. [#100]

- Serve the legacy Moodle sign-in URL in local preview and improve contrast for the signed-in Moodle header. [#100]

- Verify the saved Moodle assignment title, instructions, deadline and tracker fields from its exact course and assignment. Check native grade questions independently in the same reply, and withhold these results when verification fails. [#100]
- Register 32 native Moodle assignment and grade questions in the systemwide evaluation. Report missing live fixture coverage explicitly. [#100]

- Verify saved housing application receipts, submission times and academic terms separately from dormitory bed assignments. Keep related Moodle grades, tuition and the next class tied to their own sources. [#100]
- Read native Moodle grades directly for focused grade questions. Preserve listed, blank, zero and unavailable grade values, and refresh the same source if the first verification fails. [#100]
- Add independent housing receipt, native Moodle and teaching feedback evaluation cases. The report tracks unmounted teaching fixtures as unresolved. [#100]

- Explain School Affairs keyword search and the General Affairs application and lookup menus from the local catalog. Keep account and public follow-up history within valid Unicode boundaries. [#100]
- Show all requested sign-in destinations when guests ask about a dormitory bed, tuition and the next class. Recognize common first-person Chinese requests for a bed number. [#100]

- Respect explicit exclusions and account boundaries in combined dormitory, timetable and tuition questions. Keep all eight record card columns after reopening saved chats and preserve complete Unicode characters in follow-up history. [#100]
- Add the reported four-turn conversation to offline CI checks and prepare a protected Preview runner that verifies saved turns, fixture cleanup and independent review evidence. [#100]

- Verify the signed-in student’s saved dormitory bed, term and requested amounts. A combined next-class or fee balance question checks the corresponding records separately. [#100]

- Answer account overview questions from saved student and course metadata and exact record counts. Keep private request text, grades and other unrelated data outside the lookup. [#100]

- Verify saved teaching evaluation completion and immediate teaching feedback through the account assistant. Keep selected course, tuition and timetable facts tied to their own records, and check each requested part before showing the answer. [#100]

- Answer current-semester subjects and recorded year using only the two caller-owned School Affairs sources. Keep available facts when one source fails. [#100]

- Verify the requested page of a student's saved salary or aid claims in the assistant. Keep each amount with its saved period or reason and preserve page links, independent fee and timetable questions, and caller ownership. [#100]

- Keep requests about the student’s own conduct history on the verified account path. Preserve literal conduct fields, respect excluded and foreign requests, and keep dormitory, tuition and timetable evidence separate. [#100]

- Link public tutor questionnaire navigation directly to the questionnaire page. Personal status and note lookups preserve the sign-in return destination. [#100]
- Verify the signed-in user's private tracking notes for learning support, injury, equipment borrowing, international work and rental, campus service, and group insurance. Honor excluded services and keep any requested balance or next class tied to its own records. [#100]

- Use the School Affairs timetable for personal weekday questions and offer a three-step campus directory guide for the public first-week question. [#100]
- Preserve the named course and academic term in verified assistant answers and record tables. Career wording help avoids unrelated account reads. [#100]
- Verify saved student conduct and loan records using the signed-in account. Preserve literal fields and show the relevant School Affairs links. [#100]
- Add synthetic reproduction cases, independent helpfulness review and browser dispatch coverage tracking to the assistant evaluation. [#100]
- Verify saved aid claim and salary details, including net pay and tax, through the account assistant. Keep confirmed actions and private chat history bound to the initiating account. [#100]
- Answer Moodle grade questions from the signed-in student's native report. Preserve saved feedback, weights and course totals, and verify the exact report link. [#100]
- Use published Shu-Te resources to support first-week study advice. Check school facts separately from planning suggestions. [#100]
- Verify saved remote-learning Moodle enrollments and unfinished DTM assignments together when a student asks for both. Keep the two systems' coursework separate. [#100]
- Require the live evaluation to match the deployed revision before fixture setup and throughout the test run. [#100]
- Verify saved facility repair status and handling notes alongside the next class when both are requested. Preserve the report link and the limit on what a saved status can establish. [#100]
- Read only the signed-in account’s fee records for straightforward balance questions, including when a second verification check is needed. [#100]
- Verify saved tuition-remission history in chat and show it alongside the fee balance when requested. Preserve literal academic periods, blank amounts and zero. Give signed-out students a link to sign in. [#100]
- Answer signed-in counseling appointment questions from saved School Affairs metadata. Distinguish preferred dates from scheduled times and check tuition through its separate records when asked. [#100]
- Preserve the exact counseling status, dates, scheduled times and count limits after a rejected evidence review. [#100]
- Preserve private, separate Health and Counseling replay reports and verify cleanup before starting the second packet. [#100]
- Preserve the selected health examination page when a student signs in from a page link. [#100]
- Verify saved graduation clearance decisions and requested office notes in chat. Answer combined next-class questions from the student’s saved enrollment timetable. [#100]
- Verify saved tutor evaluation submissions in chat. Show only requested ratings and comments, and check any requested tuition balance through the separate fee ledger. [#100]
- Answer signed-in health examination questions with the saved examination codes and report availability from the selected page. Preserve tuition as a separate source in combined questions. [#100]
- Recover exact health examination page results after a rejected review and ask for one page when a student names multiple pages. [#100]
- Verify saved dormitory notices and remote-learning activity links in signed-in chat. Preserve separate housing, tuition and enrollment answers when requested together. [#100]
- Keep the exact saved dormitory notice result and its limits after a rejected review. Reread the selected records, check the rebuilt reply, and label bed numbers when housing is requested too. [#100]

- Add student club and activity search, private participation history, and new-club applications with administrator review and assistant links. [#98]

- Save private club proposal and closeout PDFs with scoped download, replacement and removal. [#98]
- Add local club officer applications, completion, club profiles, membership and participation records. [#98]
- Add the student club activity calendar, equipment requests and staff review to School Affairs. [#98]
- School Affairs now includes a student health examination inquiry with private PDF downloads and an assistant shortcut.
- Add separate private student aid payment and salary inquiry pages with safe assistant links. [#98]
- Open verified Moodle activities on protected local pages and let the assistant link to the requested videos, slides or feedback form. [#98]
- Store verified remote-learning course sections and activity links with per-course authorization. Link the campus assistant to the matching saved activity. [#98]
- Import 3,291 observed remote-learning course listings across 43 categories and add server-side pagination and search. [#98]
- Add the separate remote-learning Moodle portal, database-backed course catalog, saved workshop enrollment and assistant links. [#98]
- Add a dedicated counseling entry and private appointment workflow with versioned consent, coordinator permissions, and assistant navigation. [#98]
- Add the source-shaped certificate award application, searchable catalog, protected proof uploads, administrator review and assistant status. [#98]
- Add saved announcement email preferences with Taipei next-day activation, assistant status, and a consent-scoped mail queue. [#98]
- Add student information confirmation with private Supabase records, masked identity, editable mobile number, administrator maintenance and chatbot status. [#98]
- Add summer selection eligibility, dated fee notices, administrator decisions and a filtered summer history link. [#98]

- Add facilities repair area selection, a searchable equipment catalog, confirmed reports, private history, administrator review and assistant status. [#98]

- Add venue schedule search, persisted room availability, private local requests and administrator review. [#98]

- Add the permanent course catalog with verified university course records, filtered search, printable descriptions and campus assistant links. [#98]

- Add a graduation clearance application, account-owned status page, per-office review and assistant lookup. [#98]

- Add course-based teaching evaluation and immediate feedback, with persistent submissions, private completion, administrator release and assistant status. [#98]

- Add private early graduation eligibility, application, cancellation, administrator review, assistant history, and an accessible header. [#98]

- Add private credit transfer drafts, printable course equivalencies, confirmed submission, per-course local review and assistant history. [#98]

- Add School Affairs course withdrawal and restoration, with an administrator-managed local window, private records and campus assistant lookup. [#98]


- Add the add/drop eligibility page and late-add notices, with account-scoped decisions, administrator maintenance and campus assistant answers. [#98]

- Open the initial course-selection schedule and fee notice as separate pages. Store the published dates and fee rules in Supabase for the page and campus assistant. [#98]

- Add course substitution search with verified cohort, track and department filters, expandable alternative groups and exact assistant links. Published at `52ec598`. [#98]

- Preserve the timeout status for supplemental assistant reads and reject results that arrive after the deadline. [#98]

- Add private interdisciplinary program registration history, confirmation and withdrawal. The campus assistant reads the same account records. Published at `76c117c`. [#98]

- Add the database-backed interdisciplinary credit program directory with 35 published entries, 30 local PDF previews and grounded campus assistant lookups. Published at `c09b698`. [#98]

- Add curriculum-map navigation for 42 departments and live year and track course lookups. Keep career and competency links available through the university’s sign-in. Published at `a549676`. [#98]

- Add historical curriculum tables for all 12 program types and their archives, with local previews of university plan PDFs and assistant navigation. Published at `fbf9680`. [#98]

- Replace the generic parking permit route with a dedicated entry and instructions, preserve private notes, and link both views from the campus assistant. Published at `097a814` after compiled and deployed checks. [#98]

- Add the observed Service Leadership index and four local entry pages. Link assistant evidence to saved subjects and exact Moodle material pages. Published at `636c751` with revision-pinned browser checks and five live directory answers. [#98]

- Open the teaching-assistant index and its observed student destinations from both catalog entries. Add the ten-question tutor evaluation with private, retry-safe submission and assistant links. [#98]

- Open Student Affairs grant service 23-1 as a standalone page with four destinations, the operation manual, private conference drafts and reflection reports. Prior personal notes remain at `/school-affairs/services/23-1/notes`. [#98]

- Open the tuition-reduction service as a standalone page with the captured closed-period instructions and private history. Add audited administrator maintenance and keep previous personal notes at `/school-affairs/services/21-3/notes`. [#98]

- Open Moodle materials as native course resource pages with exact account/course reads, explicit stored destinations and working parent navigation when the general snapshot is unavailable. Preserve existing material management and provenance; see [resource QA](docs/qa/DTM_COURSE_RESOURCE.md). [#98]

- Persist Moodle activity section placement/order independently of activity type, retaining unplaced records and exact assignment links. Add guarded administrator maintenance and strict account-scoped reads. Release evidence: [course content QA](docs/qa/DTM_COURSE_CONTENT.md). [#98]

- Type-check Vercel API entrypoints before building; narrow grade-report pagination parameters explicitly for the deployed compiler mode.

- Add separate persisted Moodle grade reports and a two-column course overview. Preserve literal cells, explicit totals and null/blank/zero; add selected-student administrator maintenance with caller-bound access, versions and durable retries. Existing personal score entries and their links remain available. Verification and publication are tracked in [grade-report QA](docs/qa/DTM_GRADE_REPORTS.md). [#98]

- Replace the generic credit-load7-1 tracker with the observed instructions and closed-period acknowledgment; add the selection-system index, local student review redirects and corrected Index navigation. The open-period application and staff review forms remain unobserved. No database or school writes. Isolated943API/source,451units,build/assets and independent41-element source geometry checks pass; compiled7-1 and94/94menu navigation also pass; published53c9304 passed revision-pinned production layout/navigation/guest checks; Quality43410656358 also succeeded. [#98]

- Remove the floating green disclosure/account-status panel from copied public pages while preserving the shared chatbot and normal sign-in routes. [#98]

- Remove the custom My School Affairs personal overview and menu entry, redirect old links to the native index, and preserve existing maintenance at a verified administrator-only route. Bind its writes to the initiating account and restore the copied homepage menu destination. No saved data or database schema is removed. Independent review, API/unit/build and scoped browser checks pass; b14a672 is published with successful Quality and deployed shell/chat/removal checks. [#98]

- Replace the Education Fund tracker with the captured closed-period instructions and local navigation. Restore old numeric Leave/history/Internship URLs and the observed selection-confirmation redirect, bind pending form writes to the initiating account, and align copied-page assistant panels with the full-height native drawer. No new database schema or university submission. Offline source geometry, account-isolation, route and presentation checks pass; d72bb5b is published with successful Quality and deployed shell/chat checks. [#98]

- Add owner-only DTM dashboard visibility, placement and order for the three observed blocks, with source-shaped configuration, versioned reset and durable retry handling. Migration230000 passed rollback preflight and is applied; actual-JWT local API/browser persistence, concurrent saves and exact cleanup passed. Published d820740; deployed actual-JWT persistence and cleanup also passed; Quality rerun passed unchanged. [#98]

- Match the authenticated DTM dashboard columns, sidebar, header and footer to measured source layouts while preserving local course access and guarding course creation during account changes. Add native Dormitory Conduct unknown/empty notices, private account metadata and audited administrator maintenance; only220000 is applied. Published400abb0; local and deployed actual-JWT acceptance each passed7groups with exact cleanup and protected-owner preservation. DTM customization and a dedicated Dorm assistant reader remain unimplemented. [#98]

- Correct certificate identity versus class-number selection, explicit tuition-settlement routing and attendance detail citations. Harden independent literal-value, unavailable-read and payment-boundary grading, protected-owner cleanup checks and browser coverage bookkeeping. Passed isolated release checks; targeted real-model acceptance remains a separate gate. [#100]

- Add source-shaped Student Loan index, progress/history notices and local document status, backed by one private literal account snapshot and versioned administrator maintenance. Migration210000 is applied; actual-JWT local and deployed acceptance passed seven groups with exact cleanup and protected-owner preservation. Published0731bda; source-unobserved applications and issued documents remain unavailable. [#98]

- Let the account assistant query separate published catalog, enrollment-certificate status, Moodle submission metadata and tuition records through caller-scoped tools. Preserve personal enrollment distinctions, bounded evidence/retries and private diagnostic redaction; expand offline evaluation coverage. Deployed real-model acceptance remains required. [#100]

- Add the source-shaped student conduct report, private literal records and administrator maintenance; preserve drafts when the editor is collapsed. Local layout/security tests, rollback preflight and actual-JWT local acceptance pass;200000 is applied. Publishedfcac3c4; deployed six-group actual-JWT/browser acceptance passed with exact cleanup and protected-owner preservation. [#98]

- Improve academic answer verification with fair bounded field guidance and exact course lineage. Preserve long saved answers and observable tool activity, isolate per-chat save failures, and make unsaved state visible. Harden test-fixture recovery and bounded response diagnostics. Migration190000 and runtime772ec95 are deployed; actual-JWT persistence and browser acceptance passed with exact cleanup; native model acceptance remains pending. [#100]

- Implement the next native tuition batch: separate summer/extended/evening instructions and settlement queries, caller-scoped reads, selected-student administrator maintenance, and four versioned save/delete operations. Preserve null versus blank statements and recover exact metadata-create retries after a lost response. All printing stays disabled; no issued PDFs, Storage capabilities or assistant-tool registration are added. Applied180000 and verified actual-JWT local and deployed API/browser acceptance with exact cleanup. [#98]

- Fix production assistant startup by moving the shared handler to a deployable JavaScript module; verify compiled imports and live API method boundaries. [#100]

- Add the native syllabus search with complete result pagination, current/historical filters, local course outlines and separately versioned administrator metadata. Published with real-account API/browser acceptance and exact test cleanup. [#98]
- Include TypeScript-only unit test files in the standard unit command.

- Improve account evidence selection, bounded JSON references, verified page context and correction tool selection; validate rendered Markdown link destinations and omit private service contact fields from model evidence. Add an offline, explicit assistant evaluation suite. [#100]

- Mount source-shaped Moodle assignment detail/editor with private versioned file submissions, administrator review and bounded discarded-file cleanup. Keep tracker status independent from real uploads. [#98]
- Add dedicated enrollment-certificate assessment views and administrator maintenance; metadata cannot activate or issue documents. [#98]
- Generate a public build revision manifest from verified Vercel Git metadata for deployment acceptance.

- Correct native transcript/ranking/attendance citation destinations and increase detailed evidence-review capacity without relaxing claim validation. Keep output-limit and timeout diagnostics free of record contents. [#98]

### Native academic records (Issue #98, production verification in progress)

- Add source-shaped transcript, warning, ranking, independent modern/legacy graduation, and attendance statistics/detail pages.
- Add separate account-owned native records and audited administrator editors with literal values, explicit current-term metadata, version conflicts and durable retry receipts.
- Connect strict native assistant tools and local record links, keeping DTM/enrollment data distinct and preserving unknown history coverage.


- Distinguish unavailable evidence and unsupported correction references from model-provider outages while withholding all unverified answers/actions. [#99]

- Retrieve Moodle courses and their separately stored assignments together; provide calculated Taipei timetable evidence for today/next-class verification. Retain exact cleanup ledgers for interrupted live QA. [#99]

- Resolve structured evidence by exact JSON fields, verify public abstentions, and wait for the active conversation before enabling the chat composer. [#99]

- Accept formatting-only JSON evidence excerpts without accepting altered records; retain real-image provenance during corrected answers. [#99]

- Fix deployed conversation-handler resolution and verify unavailable public sources against exact dated, checksum-verified captures; label snapshot answers and citations explicitly. [#99]

- Keep private conversation storage within the client Vercel function limit by sharing the account-data runtime; preserve the public chat API URL and enforce the hosting budget during handoff checks. [#99]

### Verified account assistant and private conversations (Issue #99)

- Add a bounded LangGraph evidence-review/correction loop for account, public knowledge, web and image answers; withhold unsupported drafts.
- Keep the chatbot visible on signed-in school pages, retain separate private conversations and expandable record/verification views.
- Add confirmed, replay-safe task/request/announcement, nickname and personal DTM tracker actions with database ownership and stale-write checks.


### Course-selection history and weekly timetable (Issue #98)

- Recreate the observed academic-year, semester and selection-phase queries, seven-column history and fourteen-period weekly grid.
- Store private phase records, multiple meetings and unscheduled subjects with versioned audited admin maintenance.
- Keep phase-specific assistant answers separate from dated enrollment calculations and retain account isolation.

### Pending fees and credit-load history (Issue #98)

- Replace the shared fee view and generic credit-history tracker with source-measured native tables.
- Store separate occurrence dates, category/contact/payment metadata, and account-owned credit history with audited admin management.
- Load all charge pages for complete balances and keep contextual fee/credit questions on private local records.

### Native aid, housing and course catalog (Issue #98)

- Replace four generic service destinations with measured student-aid, housing application/history and course-search layouts, backed by private records and administrator management.
- Preserve consent and application receipts, enforce periods and account isolation, reject full identity numbers, and keep personal form details out of generative-model input.
- Link account answers to their native record pages and distinguish the course catalog from personal enrollment.
- Restore the assistant launcher on standalone signed-in services that have no portal account menu.

### Protected course pages and scholarship applications (Issues #93 and #98)

- Match the signed-in Moodle course outline, activity details, sidebar and eight-column grade report to measured source layouts. Keep course editing in the course menu and make the grade report horizontally scrollable on phones.
- Replace the international scholarship tracking page with application periods, apply/cancel actions, review history, awards and service hours, backed by account-scoped records and audited admin review. Guard concurrent updates and retries with versions, locks and persistent operation receipts.
- Answer personal scholarship questions from the same saved records while preserving explicit questions about assignments, leave and other services.
- Open the academic-calendar catalog entry and older saved links directly on the copied calendar with six local PDFs.

### Signed-in School Affairs and Moodle layout (Issues #93 and #98)

- Restore the source portal header, icons and notice panels and match the Moodle desktop column geometry. Keep the student record tools, assistant and knowledge settings in the existing account menus.
- Open the Student Affairs leave form directly from the catalog and use the source application, history and period layouts. Store the leave category, date range, class periods, contact number and mental health leave time in the signed-in account. Rebuild the internship index and Student Zone navigation.
- Populate leave period choices from the signed-in account's timetable. Show the time-of-day controls when the selected leave category needs them.
- Show account-scoped enrollment, timetable, grades, attendance, completed credits, student details and charges on their respective catalog pages. Link private assistant answers to the corresponding record view.

### Student Affairs and DTM workspaces (Issue #98)

- Open all 94 captured catalog entries through local routes. Give leave and internship dedicated forms, private history, optional stu.best admin review, and links to official university services.
- Add private DTM courses by term, materials, meetings, attendance, assignments and grades. Import selected deadlines from a Moodle calendar file and deduplicate repeated imports.
- Rebuild the DTM views around the university layout and add English and Traditional Chinese navigation.
- Answer signed-in questions from saved records and link directly to the relevant meeting, assignment or grade. Provide verified Wi-Fi, registrar, leave and internship links.

### Temporary client database activity (Issue #97)

- Schedule an external read-only query to the exact client Supabase project three times daily for one month, using a repository-managed publishable-key secret.
- Stop all database queries at the fixed December 9, 2026 UTC cutoff and disable the GitHub workflow on its next scheduled run; support an earlier manual stop.
- Verify the expiry, target, successful response and failure paths without a database migration or application authorization change.

### Client quality audit and repairs (Issue #96)

- Close the owner account menu before switching between knowledge management and the full workspace so modal focus does not hide navigation.
- Keep Knowledge document titles and status badges readable within phone-width screens, and expose student signup from Nexus sign-in.
- Prevent a slow conversation-history response from erasing a newly sent Assistant message; wait for the selected thread before sending and keep other threads' messages out of view.
- Route personal questions about a single class to verified account records instead of public web search; cover the reported class-announcement phrasing in the source tests.
- Update browser regressions for embedded public chat and current routes, assert owner-menu dismissal and mobile document separation, and run copied school-page checks in CI against the production build.
- Accept the explicit missing-configuration sign-in state when the stale-bundle recovery test runs in credential-free CI, while still requiring successful app boot and a single refresh.
- Record cross-system QA results and the external school, mail, account-holder and human acceptance gates separately.

### Persistent assistant activity (Issue #95)

- Keep streamed account, knowledge, web and image checks with the answer they produced, including failed or interrupted turns; show an expandable timeline and source links in the chat.
- Retain a bounded, identity-scoped conversation across navigation and refresh in the current tab. Clear private history on sign-out and New chat; exclude image bytes, tokens, feedback capabilities and unconfirmed action payloads from storage.

### Account-scoped school records and assistant answers (Issue #94)

- Add RLS-protected sample assignments, past/current/future subjects, a Friday timetable entry and a sample tuition ledger for verified School Affairs Google accounts. Backfill existing sample accounts without changing official systems.
- Add audited Lux admin management for sample enrollments, charges and assignments. Show assignments and balances in School Affairs and DTM.
- Keep signed-in school follow-ups on the private account path and answer timetable, subject history, assignments and tuition from the caller's database records in Taipei time.
- Add account-bound answer, manager UI and two-user database isolation checks.

### School Affairs assistant and DTM homepage fidelity (Issue #93)

- Keep signed-in account and assistant-capability questions on the private, token-verified School Affairs path; answer reported profile and capability prompts from account-scoped records instead of sending them to public search.
- State clearly that official Moodle assignments, submissions, grades and notifications are not connected to stu.best.
- Rebuild the DTM overview with the official page's three-column structure, dated public announcement/category references, navigation, quick links and contacts while preserving account-scoped sample courses.
- Add an AI behavior acceptance matrix and DTM content, search, responsive and accessibility checks.
- Narrow validated image input to an array before iteration so Vercel's server-side TypeScript compilation succeeds.

### School Affairs sign-in from public assistant (Issue #83)

- Open School Affairs sign-in outside the embedded campus assistant so Google OAuth starts in the full page.
- Recover login pages already opened in the assistant frame; bound the Google start step and show a retryable error if it stalls.

### Live assistant activity (Issue #92)

- Stream actual directory, managed-knowledge, school-web, image and verified-account lookup stages into the chat while it works. Keep the final sourced answer and action confirmation after validation; retain JSON compatibility and private-model-reasoning boundaries.

### DTM preview and shared Google account (Issue #91)

- Recreate local DTM login, dashboard and course-material pages with the existing School Affairs Google session, replacing the source's large red SSO entry with Google sign-in.
- Store per-account sample DTM courses/materials and sample notices in three RLS-protected client tables; expose them to the private assistant only after verified Google sign-in.
- Show signed-in Google status on the copied landing page and route old DTM links to the local preview. Keep official university and Nexus records separate.

### Private School Affairs workspace (Issue #90)

- Add 14 client Supabase School Affairs tables with Google-only account initialization, account-scoped row-level security, sample courses/grades/notices, a protected Lux site admin, and audited task/request/notice actions.
- Show signed-in account records and site administration in School Affairs. The personal assistant reads only the account's stu.best records, clearly labels sample data, and proposes changes for explicit confirmation.
- Keep official university systems and Nexus account data outside the School Affairs assistant; add focused authentication, browser and live database isolation checks.

### Responsive university homepage (Issue #84)

- Make the captured hero slide fill the viewport at desktop and phone widths instead of exposing a neighboring slide, and center the sticky university header.
- Check the homepage hero, navigation and page width at six viewport sizes.

### Public chatbot on copied pages (Issue #84)

- Restore the floating campus assistant on all 395 standalone public pages, with a same-origin panel that keeps the page in view.
- Reuse the existing anonymous/School Affairs assistant, image upload, source citations and chat API without loading Nexus data.
- Keep copied source scripts and forms disabled, and verify answers, Escape/close, responsive layout and direct navigation.

### Direct public school pages (Issue #84)

- Serve 395 copied public school pages as standalone same-origin HTML, removing the iframe loading gate from homepage and entrance navigation.
- Keep the Nexus and School Affairs app routes on their separate application shell, and expose campus assistant and directory routes from the copied pages.
- Validate the manifest and rewrite map, and check every copied route, ten entrances, responsive layout, statistics and no-JavaScript rendering. Update public accessibility flows to use the dedicated assistant and directory routes.

### Public loading recovery (Issue #84)

- Exclude missing JavaScript, CSS and copied school assets from the SPA rewrite so they return 404 instead of the app's HTML loading shell.
- Keep page HTML uncached and automatically refresh once when an older entry refers to a removed JavaScript bundle.
- Use a neutral campus-site loading message on public pages and verify recovery in a browser.

### Public school-page navigation (Issue #84)

- Show a copied page as soon as its body content is usable, without waiting for every image, font or stylesheet to finish; keep its local links active during slow loads.
- Detect a missing static capture rewritten to the application shell and show a retry/home error instead of a misleading loading screen.
- Add a browser regression for delayed stylesheets, student-page navigation and missing captured pages.

### University landing-page alignment (Issue #84)

- Restore the source-sized entrance labels after inert captured animations, and reflow the ten audience links for narrower screens so titles stay inside their cards.

### School Affairs login photos (Issue #89)

- Restore all 16 source-verified ePortal campus photos, a varying first photo, timed rotation, previous/next controls and an accessible pause control. Reduced-motion visitors start paused.

### Official university browser icon (Issue #88)

- Replace the inherited Vercel favicon with the source-verified STU crest and provide a matching touch bookmark icon.

### School Affairs assistant isolation (Issue #87)

- Give School Affairs Google sessions an independent, read-only chat route that verifies the stu.best identity and never reads Nexus course, student, term or schedule data.
- Answer captured School Affairs service/menu questions from all 94 catalog links with official destinations and dated snapshot limits; retain governed public knowledge and verified web search for broader school facts.
- Add validated image attachments and a visible source/activity panel. Images are processed only for the submitted answer, and private model reasoning is not displayed.
- Release the isolated assistant at stu.best after correcting Vercel's cross-function import and protected deployment-URL routing; verify directory, cited public contact, private subject boundary and image answers live.

### Helpful STU Assistant (Issue #86)

- Search managed knowledge first, then live official STU pages and broader school-related sources when current or missing public details need verification. Show only source URLs returned by the web tool and label external sources separately.
- Give supported partial answers, specific follow-up guidance and a clear campus-only scope; preserve private account boundaries and read-only/confirmation-gated actions.
- Prevent prior private conversation turns from entering retrieval or web-search requests; handle knowledge outages and provider failures without invented answers.
- Require a real web-search tool call, preserve sourced partial answers when an exact detail is unavailable, cite corroborated links from answer text, remove tracking parameters and deduplicate citations. Production English/Chinese official-source acceptance passed on `stu.best`; Issue #86 closed.

### School Affairs Google sign-in (Issue #83, real callback acceptance pending)

- Replace the expiring demo gate with an isolated Google PKCE client, validated restore/callback, cancellation/error handling and session-local logout.
- Show the actual Google email and linked student record or an honest empty state; remove disabled school-password fields and sample fee data.
- Scope preferences and Assistant conversations to the School Affairs account; use its own JWT for read-only authorized answers while keeping public chat anonymous and Nexus permissions separate.
- Add sign-in privacy information, provider/setup documentation, meaningful account/session browser checks and a manifest-only public build that excludes unreleased archive captures.
- Configure the approved Google Web OAuth client and basic identity scopes; enable the Supabase provider, add exact callbacks and publish the External audience to Production. Real callback acceptance still needs the account-holder's Google verification.
- Publish the Google entry at `/school-affairs/login`; the actual Google callback remains pending account-holder passkey/phone/Authenticator verification, so Issue #83 stays open.


### Readable achievement totals (Issue #85)

- Render the source-provided final totals without source animation scripts: 4,601+, 128,475+, 33,056+ and 54+.
- Give all four statistic cards a dark green surface with readable white labels, numbers and icons; adapt the grid across desktop/tablet/phone widths.
- Add focused computed-contrast, source-value, hover, image-loading and overflow checks for six viewport sizes.

### Local school-page copies (Issue #84)

- Serve source-preserving homepage, audience entrances and linked public pages locally, with title/body search and an auditable URL/asset inventory.
- Attach trusted navigation as soon as source DOM is parsed and keep controls hidden until ready, so slow images/fonts cannot trap a link inside the frame.
- Keep source scripts and submissions inert; isolate source CSS and implement local menus, tabs, carousel navigation and Escape behavior.
- Correct captured header widths, mobile legacy layouts, invisible menu labels, transient loading overlays and document-query collisions.
- Bundle checksum-pinned public documents in bounded compressed parts for offline cloud builds; preserve existing student/Nexus identity and knowledge-publication boundaries.
- Copy 395 distinct public pages, including all ten entrances and added freshman/international/alumni service details; skip further old-archive crawling as requested.
- Retain explicit gaps for deeper services, private systems, unavailable media and inherited source contrast limitations. See [mirror coverage and QA](docs/qa/SCHOOL_MIRROR.md).

### School Affairs identity and management separation (Issue #83)

- Rebuild the logged-out School Affairs entry using observed public branding/background/campus photos; make demo access explicit and logout return to the entry.
- Stop public chat from using Nexus account identity; clear demo access/conversation on exit and preserve unrelated management sessions.
- Default Lux to a knowledge-manager presentation and route, with an explicit full-owner workspace option; preserve protected authorization.
- Restrict internal Nexus guides to staff knowledge and publish a corrected public School Affairs/account-boundary guide.
- Keep real School Affairs authentication/student data pending the user's integration choice; disabled preview controls never collect official credentials.


### Connected school Assistant (Issue #82)

- Add shared, readable shadcn public chat across school pages, signed-in QA routing, follow-ups, safe Markdown, citations and account-change transcript clearing.
- Load authoritative signed-in context with the caller JWT and RLS, including actual subject relationships, announcements, schedules, grades, learning and service records. Ignore posted account facts and reject inactive/mismatched roles.
- Connect published internal/public retrieval with freshness/audience filters, meaningful rank fusion, bilingual aliases, document diversity and keyword degradation without privileged fallback.
- Populate 22 dated client-reviewed school/site references and retain explicit snapshot/index-source limits. Add knowledge answer testing, role/class authoring and refresh-to-draft controls.
- Keep the public preview banner below portaled dialogs and preserve header spacing and verify that Assistant headers/close controls remain unobstructed across all public pages.
- Verify real data isolation and confirmed teacher actions; correct a test that selected an arbitrary assessment rather than its own quiz fixture.


### Custom production domain (Issue #81)

- Connect `stu.best` to the existing client Vercel project and permanently redirect `www.stu.best` to the apex, preserving Spaceship DNS authority and existing CNAMEs.
- Align Supabase Auth Site URL/callbacks and both protected account-function CORS allowlists with the new apex; retain existing hosted/local origins and authorization.
- Record the canonical domain and browser management routes, strengthen live origin checks, and publish the previously verified public/School Affairs UI source.


### School Affairs portal UI (Issue #80)

- Reproduce the observed signed-in student portal at `/school-affairs`: blue header, account menu, sidebar/shortcuts, index widgets, 25 menu views and all-program search from 57 source rows/94 program links.
- Add browser-local custom menus, saved display settings/font controls, announcement reading/bookmarks, widget collapse, keyboard focus restoration and responsive mobile navigation using shadcn primitives, including a shared Popover.
- Link the School Affairs entry from the copied directory/homepage. Preserve clearly marked external program paths without opaque session queries; use demo identity/fees and local public branding assets. Keep school auth and all existing app permissions separate.
- Correct mixed-control settings semantics, accessible names, popup layering, source-color contrast and route titles; add catalog fingerprints, storage-failure and full local UI checks.

### Public university UI preview (Issue #79)

- Refresh the STU homepage from current public references and serve its 28 captured image assets locally, with checksum provenance, an optimized hero image and native font fallbacks.
- Rebuild `/在校學生/` with all seven sections/72 original entries, preserving external destinations and source non-link labels. Student Gmail opens the local `/student-sso` UI.
- Match the publicly visible mySTU SSO layout as an explicitly labeled preview with disabled credentials and no authentication request. Preserve all existing app auth routes and permissions.
- Add opt-in carousel playback and fix public tab keyboard controls, primitive visibility overrides, off-screen assistant focus and responsive layouts. Keep source snapshots, state/asset checks and UI QA in the established documentation structure.


### In-app guides and Assistant repair (Issues #78, #75)

- Add private, role-recommended video help at `/app/help`, with six narrated chapters, a complete walkthrough, captions, transcripts and downloads. Verify immutable media checksums; keep editable assets and credentials outside the app.
- Fix Assistant message contrast, responsive controls and hidden-upload overflow. Render safe Markdown and preserve the first message while a new conversation directory refreshes; cancel stale history loads.
- Move eleven research acceptance suites onto disposable client identities with strict target guards and serialized cleanup, preserving original historical evidence. Document unmet institutional, pilot, source-refresh and student-mail dependencies without inventing completion.
- Record the actual installed PDF parser version in acquisition provenance instead of an outdated hardcoded value.
- Require active profiles for guide-link access and allow the exact client acquisition fixture through the protected reversible cleanup routine.


### Narrated role video guides (Issue #77)

- Add six English-narrated chapters and a 12m43s combined walkthrough using actual demo-role navigation, Remotion graphics and 251 aligned captions. Teacher/student workflows receive the most detail; all fourteen roles are covered.
- Deliver MP4/SRT/VTT files, a responsive viewing gallery, and ready-to-watch/editable-asset archives. Keep ElevenLabs credentials private and tooling isolated from the application.
- Verify full decode/playback, every narration clip against the master, zero black frames and desktop/mobile delivery accessibility; remove disposable records/accounts. Human uninterrupted playback acceptance remains a documented client review step.

### Collapsible school sidebar (Issue #76)

- Published 10fa59c to Vercel; quality CI, twelve production sidebar states and complete client backend checks pass.

- Add a visible desktop expand/collapse control and 64px icon rail using the existing shadcn sidebar.
- Preserve accessible link/account labels, show collapsed navigation tooltips, and restore the preference from the existing seven-day cookie.
- Retain the full-label mobile drawer, keyboard shortcut and role-filtered navigation.

### Alerts and remaining nested UI (Issue #75)

- Published runtime ae1ed52; quality CI, all 48 production nested states, live Plan/OpenAI and client backend checks pass. All 43 browser scenarios are verified across runs; final affected regressions pass 9/9.

- Replace the blocked custom AI panel with a shadcn sheet; separate Plan context from the student drawer, support nested Escape/focus restoration and cancel obsolete requests.
- Replace remaining green hero/research headers with readable semantic surfaces; correct preview title, progress, risk-badge and grade-upload contrast in light/dark themes.
- Restore compact responsive Alert rows, wrap populated task actions, and contain the keyboard-scrollable service table.
- Make grade upload keyboard-operable, align quiz radio rows, simplify notification copy/layout and hide empty contact links.
- Correct Alerts heading hierarchy and include the visible account name/role in the account menu accessible name.

### Readability and student registration (Issue #75)

- UI/auth release fa01a84 is deployed Ready; production browser, asset graph and backend checks pass. Public email delivery remains restricted by the selected built-in Supabase sender.

- Separate auth into its own feature with canonical `/signin` and public student `/signup`; preserve `/login` and `/crm` redirects.
- Add email confirmation/resend states and trusted student-only signup metadata; preserve administrator provisioning and RLS.
- Align new-password forms with the provider policy and exact callback allowlist.
- Fix semantic surfaces in nested/portal panels, academic selector wrapping, class metrics/actions, roster labels and mobile task signals; migrate quiz preview to a shadcn sheet.
- Verify 170 API/source checks, 13 units, 38 browser scenarios across full/focused runs and 100 unique visual/theme/viewport states. Client SMTP configuration remains pending.


### Client release and routes (Issue #74)

- Published and verified on stdeduai.vercel.app; Vercel Ready for code 64ebf12. Independent quality CI and live owner/browser/API/database checks pass.

- Pin Vercel framework, install/build commands and `dist` output in versioned configuration to prevent dashboard output mismatches.

- Separate sign-in (`/login`) from the protected dashboard (`/app`); add section URLs, safe return links, refresh/history support and compatible old `/crm` links.
- Retain the existing Supabase recovery redirect and all server permissions.
- Add React Router 8 with route unit and real browser authentication/navigation checks.

### Transactional UI overhaul (Issue #74)

- Apply the requested taste-led redesign with compact shadcn controls, one green accent, a grouped sidebar and record-focused pages.
- Remove oversized heroes, repeated context/role banners and promotional copy; simplify page and action labels.
- Move appearance, owner role preview and sign-out to the account menu; provide System, Light and Dark modes.
- Replace case/department card grids with tables, consolidate academic Add/Export actions and put change requests in their own tab.
- Improve assistant labels, keyboard scrolling, input names and focus restoration. Preserve role permissions, approval controls and institutional data.
- Verify 170 API/source checks, eight units, all 29 E2E scenarios across full/focused runs, 30 light/dark page states and ten public accessibility states. Sign-in Lighthouse: performance 98, accessibility 100, LCP 0.7s, CLS 0.
- Release includes the reviewed transactional UI and unified school workspace.

### Unified School OS (Issue #74)

- Merge Learner Support modules into the School OS navigation and remove the duplicate workspace shell.
- Separate actual accounts from role templates with search, filters, pagination and a collapsed advanced policy catalog.
- Resolve the protected-owner banner from the owner profile and expose record-save errors within their editor.
- Restore own-student support intake while keeping staff owner assignment and triage checks enforced.
- Translate normal case/task priority to the database medium enum and verify the saved row, fixing rejected default-priority writes.
- Verify lazy feature bundles recursively and remove network-idle dependence from public accessibility navigation.


### Design system and workflow overhaul — Issue #74 (review checkpoint)

- Use official shadcn/ui primitives and Tailwind v4 brand tokens across workspaces, dialogs, navigation, form controls and tables.
- Consolidate runtime modules under src/features and documentation under docs; extract lazy portal views and the rich editor.
- Add assigned-teacher curriculum proposals, independent academic review, audit evidence, bounded pagination and participant notifications (three client migrations applied).
- Replace shared browser CRM recovery/demo data with identity-scoped memory caching, explicit retry and verified writes; derive operational metrics/signals from records and activate case filters.
- Add component units, disposable client E2E fixtures, expanded accessibility checks and a credential-free GitHub quality workflow.
- The original checkpoint failures are resolved by the unified School OS follow-up: 170 API/source checks, eight units, ten public accessibility states and all 26 E2E scenarios verified across the full run and focused regressions. Changes remain local for review.


### Client handoff — Issue #73

- Organize product/design/research documentation and root planning records; provide client setup, infrastructure, and handoff guides.
- Remove inherited tracked environment configuration and keep migration exports/credentials outside the deliverable.
- Accept Marketplace Supabase aliases safely in Vite and server endpoints.
- Add certificate-verified, serialized migration deployment with client owner bootstrap and history tracking.
- Make historical demo-identity synchronization optional on fresh client databases and correct a malformed SQL comment.
- Align patched rich-text/PDF dependencies and add client verification commands.
- Verify 96 applied migrations, 100 RLS tables, live owner/browser workflows, two deployed Edge Functions, client asset targets, and authenticated OpenAI QA.
- Configure exact production Auth redirects and make diagnostics default to the client deployment.


## Historical unreleased

- Added Issue #127's deterministic official STU source-discovery manifest: 20 candidates, exactly two across each of ten research domains, 20/20 canonical official HTTPS hosts, zero duplicate identities, and zero automatic publication.
- Added protected candidate RLS, idempotent import, direct-transition guards, reviewer decisions, atomic acceptance into inactive governed sources, exact reports, and reversible owner cleanup. Production evidence proves zero anonymous/student reads or mutations, one inactive accepted source, zero generated documents, and zero fixture residue.
- Added the owner/admin/librarian source-inventory workspace with domain/state filters, provenance inspection, official links, responsible-department selection, evidence-backed accept/reject/unreachable/duplicate decisions, and a direct path to the resulting inactive governed source.

- Added Issues #125/#126 research hardening: eight versioned SLO families, content-free immutable operational events, owned alert/recovery workflows, protected service reporting, automatic ingestion/evaluation observers, strict telemetry redaction, and an owner/admin/librarian/support operations workspace.
- Added pre-embedding prompt/document-injection quarantine, complete protected research-table RLS evidence, automated WCAG 2.2 public-state checks, 320 px reflow and focus/control gates, bounded production load measurement, recovery cleanup, and zero-high/critical dependency enforcement.
- Corrected public-site contrast, tab semantics, and carousel target sizes after axe identified one critical ARIA violation, 49 serious contrast nodes, and three undersized targets in the prior release.
- Corrected the unavailable-study fallback so it cannot inherit the dark pre-React boot background and render dark text with insufficient contrast.
- Expanded the WCAG release gate from five shallow states to ten complete public workflows: grounded assistant citations and correction feedback, verified campus route results, research consent, active tasks/questionnaires, withdrawal, and 320 px reflow. The stronger audit exposed and corrected five previously unobserved serious contrast nodes and now enforces zero serious/critical, target-size, unnamed-control, focus-containment, obscured-focus, status-message, and overflow failures. Assistant results and study state changes are announced, and the withdrawal dialog now traps keyboard focus, closes with Escape, and restores focus to its launcher.
- Split public campus-directory reads from graph routing so directory requests no longer fetch aliases, nodes, or edges, and added one-minute in-instance promise coalescing for verified directory/graph snapshots. This preserves the existing freshness contract while removing repeated eight-query fan-out discovered by the production p95 gate.
- Revoked the two remaining anonymous analysis-RPC grants (`research_sus_score` and `research_anonymized_export`), expanded the live role matrix to six protected and two intentionally public RPCs, and strengthened the recovery drill to inject one owned failure across every one of the eight SLO families.

- Added Issue #124's production RAG evaluation control plane: checksummed dataset versions, two-reviewer author-independent case approval, immutable frozen evidence, deterministic retrieval/citation/answer/abstention/leakage/latency/cost scoring, protected segmented reports, regression exports, and a guarded synthetic lifecycle that cannot satisfy the real 150-case research gate.
- Released Issue #124 as Vercel deployment `dpl_G5osn3MaBEk4ckY7yGkNsZWhRfTN`; both application shells, eight recursive assets, deployed reviewer-workspace markers, and the post-deploy zero-residue four-role evaluation lifecycle pass on `www.stu.best`.
- Added Issue #123's atomic privacy-safe public RAG trace, retrieval, and citation persistence; deterministic same-policy authoritative conflict handoff; opaque expiring session-bound one-use feedback; compact public feedback controls; and protected content-free reviewer metrics.
- Extended guarded verification cleanup to remove connected synthetic AI evidence before cited fixture chunks. The production workflow proved one connected answer trace, cross-session denial, replay denial, reviewer-only reporting, one trace purged, and zero residual AI traces.
- Released the public AI evidence flow as production deployment `dpl_Aka1cszfGnpGZNZiBUA1XUy4Hcfk`; both application shells, eight recursively referenced assets, the deployed answer capability, and matching-session feedback submission pass on `www.stu.best`.

- Began Issue #104 implementation with child Issues #105–#116, a machine-verifiable Codex completion controller, and an evidence ledger that distinguishes implemented gates from external research dependencies.
- Deployed the connected research foundation to production Supabase: governed/versioned knowledge and chunks, AI retrieval/citation/evaluation traces, accessible campus graph entities, pseudonymous protocol/consent/task/questionnaire records, and administrative workload metrics.
- Enabled RLS on all 31 new tables, added 56 foreign keys and 56 policies, explicitly revoked anonymous access to chunks/evaluation/participant data, refreshed generated TypeScript types, and documented the architecture in `docs/RESEARCH_SYSTEM_SCHEMA.md`.
- Added static schema/privacy contracts and a reversible production workflow proving public metadata, protected chunks, accessible routes, connected study records, and complete cleanup. Closed schema dependency Issue #117; research outcome work remains open in #105–#115.
- Added the draft 0.1.0 research protocol, prespecified analysis/reporting rules, a machine-readable 15-claim evidence matrix, explicit external ethics/governance dependencies, and a mandatory traceability verifier. Expected benefits remain hypotheses until approved measured evidence exists.
- Added a protected knowledge-ingestion API with deterministic HTML/text normalization, canonical URLs, SHA-256 deduplication, content-addressed chunks, real server-only OpenAI embeddings, versioned review-only documents, and structured ingestion failures.
- Deployed reviewer-only atomic publication and rollback RPCs plus a narrowly owner-only reversible-fixture cleanup. Live production evidence proves 1,536-dimensional embeddings, supersession/rollback without mixed active chunks, expired-public leakage = 0, and zero residual fixture records.
- Replaced the public assistant mock with a rate-limited bilingual OpenAI research endpoint backed by pre-filtered exact/keyword/vector retrieval. Answers fail closed on weak evidence or fabricated citation IDs and render exact official source cards; live production evidence proves grounded citation, expiry rejection, rollback restoration, and zero fixture residue.
- Corrected Vercel serverless packaging for the research assistant and ingestion APIs by moving their shared deterministic knowledge primitives to a directly deployable Node ESM runtime module with a strict declaration contract. Production deployment `dpl_7j48QsBUEADk5rz8Ds6jbx2P8cKg` is Ready; the public endpoint returns a grounded abstention with HTTP 200 and the protected ingestion endpoint reaches its expected HTTP 401 authentication boundary.
- Added Issue #118's verified campus directory and deterministic bilingual route engine with exact alias resolution, one-way/closure/hours enforcement, wheelchair-safe routing, reviewed reverse directions, ordered text instructions, official provenance, and an explicit pending-walkthrough boundary. Deployment `dpl_E7ALmJhW4p2aogXvX474AyFg4ZAn` is Ready and passed the reversible production route, cleanup, route-shell, and recursive-asset checks.
- Added Issue #119's `/study/:code` consented research runner with frozen protocol discovery, Secure/HttpOnly pseudonymous sessions, serialized AB/BA counterbalancing, timed baseline/enhanced tasks, per-condition SEQ/SUS, completion gates, withdrawal/deletion, standard SUS scoring, and identity-free analysis export. Production deployment `dpl_E4XP4nFeiTxYhUX1LfuLgRTMgi2j` passed the complete public HTTP API lifecycle with AB=1/BA=1, two objective attempts, SUS=100, zero gold/token/identity leakage, completion enforcement, withdrawal write denial, immediate deletion, zero residual fixtures, and healthy `/` plus `/crm` shells. These are synthetic platform measures, not human outcome evidence.
- Replaced unsupported CRM Analytics outcome cards with Issue #120's governed administrative-workload workspace. Comparable baseline/pilot windows now require aggregate provenance, checksum, equal duration, no overlap, explicit confirmed-resolution evidence, reconciled source totals, independent verification, append-only observations, protected RLS, small-cell suppression, descriptive-only reports, and a narrow reversible synthetic validator. Production deployment `dpl_96cHUYk72GzQoVHaLk4jcCyekqCG` rejects overlap, incomparable duration, creator self-review, anonymous/student reads, and premature claims while leaving zero fixtures; both routes and all recursive assets pass.
- Added Issue #121's governed ingestion operations layer: bounded transient retries, permanent-failure isolation, dead-letter state, database-enforced attempt order/ceiling, stale-worker quarantine, content-free request hashes, tokens, configured-cost status, latency, backlog, and failure summaries. Owner, administrator, and librarian roles receive a protected pipeline-health workspace. Deployment `dpl_7zALqpPrJXGpkot1NCqx2av4uf6x` is Ready; its actual authenticated ingestion endpoint reached terminal review, recorded one of three attempts, 32 tokens, duration/cost state, deduplicated an identical replay with zero duplicate documents/chunks, and removed all fixtures. Synthetic failure coverage proves 5 runs, 8 attempts, 2 retries, 1 dead letter, no illegal retry, no unauthorized read, and no raw-content telemetry.
- Added Issue #122's governed corpus acquisition and review workspace. Owner/admin/librarian operators can register and edit source ownership/authority/audience/crawl metadata; fetch approved HTTPS content; upload bounded PDF, HTML, Markdown, or text; preserve source publication/update dates; inspect exact heading/page chunks and lineage; edit draft governance; publish, request changes, reject, quarantine, or restore versions with append-only reasons. Connection-time DNS/redirect/host validation, MIME signatures, pinned deterministic parsers, draft isolation, least-privilege mutation policies, and covering relationship indexes fail closed before public retrieval. Deployment `dpl_3YSP6bB5NHVyFMAKN71pJRMxcU5b` passed the complete URL/PDF/review lifecycle with five HTML chunks, one exact PDF page locator, zero hidden/draft leakage, zero duplicates, atomic supersession/rollback, quarantine, student/support denial, four audited runs, and zero residue.

- Added the `neededv3.md` relationship-first contract and replaced duplicate/free-text relationship inputs with authoritative, parent-scoped selectors across curricula, profiles, students, classes, CRM, admissions, campaigns, attendance, schedules, governance, and Nexus.
- Curriculum rows now retain exact catalog `courseId` values, show immutable subject identity, select earlier prerequisite course IDs, recover legacy rows through explicit linking, and return newly created catalog subjects to the unfinished curriculum.
- Added structured campaign audiences with generated recipient review, admissions program foreign keys, database relationship triggers, generated TypeScript contracts, static regression verification, and reversible owner-role production verification.
- Released as `7d0aa83`; Vercel deployment `dpl_Buos2NzKBoCbcbjShy7udHRMwp22` is Ready, both custom-domain routes return HTTP 200, and every referenced production asset was fetched successfully.

- Polished the admissions pipeline primary action with a high-contrast green treatment while retaining the released stage-colored actions, validated drag-and-drop, and destination completeness dialog.
- Released as `0ffd637`; Vercel deployment `dpl_C4kER9tLbbnFkqnhtunZQKCc7vqG` is Ready, `/crm` returns HTTP 200, and the production lazy assets contain every add/advance/edit/handoff/archive, drag-target, and completeness-dialog marker.

- Made long Nexus lesson-enrichment goals resilient to stale material IDs by refreshing authoritative LMS context and replanning the same run instead of terminating it; the API now preserves the full 32-action safety ceiling.
- Constrained AI-authored lesson pages to sanitized Tiptap-compatible semantic HTML, with a Markdown-to-HTML compatibility boundary, human instructional framing, retained reputable-media authorization, and exact inline image/video nodes.
- Added persisted Nexus conversation rename and deletion with current-thread recovery, queued-message cascade, private attachment cleanup, compact image/file tiles, accessible open/remove controls, and private attachment previews.
- Released through PR #102 as `a88a9d6`; Vercel production deployment `dpl_5MuducvgXyBxhbezH3mKoQrZgaTc` is Ready on both custom domains, recursive assets contain every conversation/stale-target marker, and the deployed API produced exact-target semantic HTML with authorized inline media under a 32-step run.

- Added validated admissions pipeline drag-and-drop with destination-stage completeness prompts, accountable-owner assignment, calibrated probabilities, keyboard/touch Advance parity, persistence rollback, visible drop states, and a clearer blue/purple/red action hierarchy.
- Released through PRs #99 and #100 as `39a4348` and `7bbd0ad`; Vercel production is Ready on both custom domains and serves the drag, contact-validation, accountable-owner, rollback, and semantic-action contracts.

- Consolidated staff Teaching and Learning navigation into one Courses workspace with teacher authoring, an exact published Student view, student learning, and scoped staff review over the same Supabase LMS records.
- Made module/material publication dependencies explicit, added direct publish/unpublish actions, defaulted new content to immediate publication, and preserved deliberate draft controls with clear hidden-state feedback.
- Corrected the production LMS read policy so draft materials cannot be exposed by a published parent module; learner reads now require independently published material/module records, publication timestamps, unlock eligibility, and section access.
- Released through PR #97 as `dad07d4`; Vercel production is Ready on both custom domains and route/assets plus every unified-Courses, Student-view, publication-control, and hidden-draft marker pass.

- Added direct clipboard screenshot paste to Tiptap lesson pages for macOS and Windows, including multiple clipboard images, insertion at the active cursor, existing protected media validation, progress/error feedback, and untouched ordinary text/HTML paste.
- Released through PR #95 as `1ef71bd`; Vercel production is Ready on both custom domains and recursive route/assets plus every clipboard-filter, cursor-insertion, normal-paste, and shortcut-hint marker pass.

- Replaced the privileged-role legacy topic reader with the same live Supabase-backed LMS module, material, and multi-page lesson graph used by students, with role-appropriate read-only review states.
- Removed misleading standalone HTTPS and file fields from lesson creation; teachers now insert named private file links, images, and videos directly into the lesson page where learners consume them.
- Made Add Page compact, constrained the lesson canvas to the available width, and kept the editing toolbar above the document while the course studio scrolls.
- Released through PR #93 as `f9b7df2`; Vercel production is Ready on both custom domains and recursive route/assets plus every live-library, inline-file, compact-page, and removed-legacy-action marker pass.

- Added direct program-linked curriculum creation, effective-year versioning, visible year/semester subject placement, catalog-subject import, prerequisites, blocks, approval/retirement, duplication, and audited draft deletion.
- Replaced raw newline role-capability editing with a searchable, accessible multi-select capability catalog.
- Added private Nexus image/PDF/text attachments, database-backed prompt queuing, and explicit non-mutating Ask versus confirmation-gated Agentic modes.
- Applied RLS-protected production migrations and passed reversible live verification for curriculum placement/deletion, private attachments, queue transitions, and Ask-mode action suppression.
- Released through PR #91 as `07fecf2`; Vercel production is Ready, both custom-domain routes return HTTP 200, all release markers are present, and the deployed API analyzed a real attachment in non-mutating Ask mode.

- Replaced constrained lesson-material dialogs with a wide course studio and added multi-image insertion plus uploaded/embedded inline video on every Tiptap lesson page.
- Added an immersive student reading mode with page navigation and responsive image/video rendering inside the lesson flow.
- Added teacher-controlled post-attempt review plus disclosed fullscreen, focus, extended-display, camera, multiple-camera, and clipboard checks with append-only RLS evidence and a teacher integrity log.
- Added a configurable high-resolution student schedule PNG with STU identity, rooms, deadlines, weekend selection, and color themes.
- Released through PR #89 as `0640658`; Vercel production is Ready and the custom domain serves every immersive-lesson, assessment-integrity, and schedule-export marker.

- Added governed rich-text knowledge contributions sourced from staff expertise or linked personal, class, and whole-campus events, with institution/role/class/staff audiences and contributor/reviewer provenance.
- Added RLS-enforced contributor submission and owner/administrator/librarian verification, production indexes, and verified-knowledge grounding for Nexus.
- Added a consistent Nexus profile avatar and reply identity, corrected quiz answers to the database's one-based choice contract, and forced genuine parameter changes after rejected proposals.
- Released through PR #87 as `f887c10`; Vercel production is Ready and the custom-domain recursive asset graph serves all governed-knowledge and Nexus-correction markers.

- Added a role-aware unified school calendar with month, week, and agenda views, filters, event details, and existing conflict-safe schedule CRUD.
- Composed personal, class, assessment, attendance, learning-release, standalone-grade, institutional, enrollment, and academic-term dates without duplicating their authoritative records.
- Documented and verified the calendar schema, Supabase RLS audience rules, and production data coverage.

- Redesigned Nexus as a compact, non-blocking Messenger-style popup with no page overlay or blur.
- Moved live goal progress into a collapsed assistant reply and preserved focused clarification questions.
- Added proposal comments and same-goal retries, plus pre-review parameter validation and complete quiz/exam question payloads.

- constrained the compact Nexus goal card and activity row to intrinsic content height so the thinking state cannot stretch into a large empty panel
- released through PR #81 as `1849406`; Vercel production is Ready and serves the 150px card and 42px activity-row constraints

- made Nexus goals compact by default with optional plan/action details, accurate remaining-work counts, and a separate clarification card
- expanded the agent's grounded platform context and required it to infer safe defaults and inspect existing records before asking the user
- added explicit plan, remaining-work, and resumable clarification decision fields; successful actions now continue through the same run until the complete goal is proven
- raised the bounded complex-goal allowance to 32 actions and thirty minutes while preserving repetition, role, confirmation, RLS, and student assessed-work safeguards
- added live-model evidence for department → program multi-action continuation and ambiguous-program clarification → resumed program creation
- released through PR #79 as `064faa8`; Vercel production is Ready and the custom-domain CRM serves compact details, remaining-work, clarification-card, and same-run continuation markers

- added `neededv2.md`, a schema-wide role/action/lifecycle contract that treats visible UI, real services, authorization, audit behavior, automated coverage, and production evidence as one completion requirement
- added a discoverable structured curriculum editor for draft metadata, subject creation/edit/removal/reordering, units/categories/placement, prerequisite links, block templates/capacities, approval, retirement, and immutable version duplication
- deployed an atomic curriculum lifecycle RPC with RLS role checks, adopted-version immutability, normalized mapping rebuilds, and narrowly constrained controlled-action evidence
- added authorized governance-audit CSV export and live create/edit/approve/immutability/retire/cleanup verification
- released through PR #77 as `c0d8cae`; Vercel production is Ready and the custom-domain CRM serves the curriculum editor, versioning, subject/block management, reason, and audit-export controls

- documented the complete production schema and the authoritative Department → Program → Curriculum → Subject → Class → Enrollment → Student relationship chain
- added an authoritative `students.program_id` foreign key with compatibility backfill and synchronization, then deployed it to production Supabase
- rebuilt Academic Office around program pathways with curriculum origin, relationship health, linked subjects/classes/staff/students, recovery actions, and class-aware navigation into teaching, learning, assessments, grades, and schedule
- upgraded student provisioning/editing to store the program relationship by ID while retaining the legacy program label for compatibility
- released through PR #75 as `7234ac0`; the Vercel production deployment is Ready and `stu.best/crm` serves the connected-program and contextual-workspace markers

- restored Nexus to the last-used valid conversation and its newest message, with near-bottom following that preserves intentional upward reading
- added visible thinking, executing, refreshing, confirmation, completion, and stopped states; the closed floating control now exposes background activity without unmounting the run
- replaced the misleading `step of 8` presentation with completed-action count and an explicit eight-action safety limit, plus named action outcomes
- released through PR #73 as `710d6df`; deployment `dpl_4x6t7wRiLWaqpgwBoWAoSu8hmRZt` is Ready and production serves the conversation-continuity markers

- expanded Nexus into a governed cross-platform tool catalog for academic setup, dependent curriculum goals, LMS authoring and maintenance, schedules, communications, support cases, attendance corrections, and institutional initiatives
- added exact-ID platform context, double role authorization, repository/RLS execution, returned record observations, and refreshed-data continuation between confirmed goal steps
- retained hard safety boundaries for credentials, owner replacement, direct role changes, final grade publication, binary uploads, and student assessed work
- released through PR #71 as `bedc88b`; Vercel deployment `dpl_FH7gZMMjm6UQ1W34KEkPBGG3hP8Y` is Ready and the production CRM serves the department and service-tool markers

- fixed curriculum confirmation when the model omits or returns a stale department ID by retaining valid selections, automatically choosing the sole active department, or requiring an explicit active-department choice in the review card
- released through PR #69 as `ae5b874`; Vercel deployment `dpl_EVhJjgZUKGFQYAdu4yEJkCUCLpvi` is Ready and both custom domains serve the department-resolution controls

- added Enter-to-send to the Nexus composer while preserving Shift+Enter multiline input, IME composition, existing loading protection, and form validation
- released through PR #67 as `aaf598a`; Vercel deployment `dpl_5QuWofnyhqoPNNsdWrTvqZGiAAdQ` is Ready and both custom domains serve the Enter-to-send composer

- fixed protected-owner Nexus confirmations by authorizing client actions with the trusted signed-in role instead of the optional interface-preview role
- stopped repeated same-user `SIGNED_IN` and `TOKEN_REFRESHED` events from remounting the authenticated portal or showing a blocking loader after command-tab/browser visibility changes, while preserving sign-out, recovery, user-update, and account-change handling
- added stable-session and owner-role regression contracts plus live protected-owner curriculum generation coverage
- released through PR #65 as `72639bc`; Vercel production deployment `dpl_3tzKLuQzpoqeWk9bTDDWShtdUNFU` is Ready and both custom domains serve the stable-session authentication policy

- fixed Nexus goal startup on WebKit/Safari and made chat-history persistence non-blocking so a recoverable storage failure cannot mark an operational goal impossible
- added a confirmation-gated `create_curriculum` action that generates and atomically saves a complete multi-year program, subject sequence, prerequisite graph, and yearly block templates through the signed-in user's Supabase authorization
- added the Academic Office Curriculum Library plus strict generation, idempotency, rollback, RLS, role-boundary, live OpenAI, and live database acceptance coverage
- released through PR #63 as `b624417`; Vercel production deployment `dpl_5C9Q6qABcbw6QuEybffVLRh632ns` is Ready and both custom domains serve the curriculum action, preview, and library markers

- removed the completed repository-scoped Stitch session/stop hooks and their obsolete hook documentation
- upgraded Nexus AI from one-shot proposals to a bounded eight-step goal loop with real action observations, automatic safe navigation, mutation-by-mutation confirmation, cancellation, cycle detection, a five-minute limit, and explicit complete/impossible outcomes
- added a visible goal/progress card, returned record IDs for dependent LMS steps, structured agent decisions, privacy-minimized observation context, and contract/live coverage while preserving Supabase RLS and the absolute student assessed-work boundary
- released the goal-driven agent through reviewed PR #61 as `efc8f37`; Vercel deployment `dpl_Eq1RARBXEkQi4KTpU9xQjMi4tyUb` is Ready and both custom domains pass recursive route, asset, stylesheet, onboarding-shutdown, and agent-marker diagnostics

- generated and HTML-audited fresh Google Stitch designs for all 23 authenticated CRM surfaces, including separate student/teacher Learning, Assessment, and Grade variants plus every Learner Support page
- applied a shared Stitch-derived authenticated workspace language with live role/page context, tonal page framing, consistent focus states, skip links, current-page semantics, responsive stacking, and reduced visual noise while leaving `/` unchanged
- added real Supabase password-reset and recovery completion with show/hide password, converted Learner Support header shortcuts into working navigation, and replaced its toast-only Export with a dated section-scoped JSON download
- replaced the completed Phase 56 hook with a strict Phase 58 guard that counts every page row and requires prompt, screen, HTML-control, implementation, test, review, deployment, and production evidence
- released the 23-surface Stitch phase through reviewed PR #59 as `99acb34`; Vercel deployment `dpl_GGMBaMex7QxWRzmmEFn7SYPhuECr` is Ready and both custom-domain routes plus the six released Phase 58 markers pass recursive diagnostics

- established the official Google Stitch MCP project and reusable prompt/evidence workflow for authenticated `/crm` UI/UX while explicitly protecting the public `/` landing design
- validated generated Stitch HTML controls against real teacher, student, account, admissions, campaign, and case workflows; retained required production actions that Stitch omitted or rendered ambiguously
- made LMS lessons explicitly openable with teacher preview/edit/delete actions, default student lesson selection and next-lesson navigation, plus clearer People & Roles account-management disclosure and 44px accessible action targets
- replaced the completed Issue #48 stop hook with an Issue #56 completion guard that requires Stitch evidence, control contracts, implementation proof, review, deployment, and production diagnostics
- released the Stitch workflow phase through reviewed PR #57 as `8c7c130`; Vercel deployment `dpl_8qKDB5r5j2NQYaC7miqeC51X9CFP` is Ready and both custom-domain routes plus released workflow markers pass recursive diagnostics

- completed the full 401-action `needed.md` role catalog across all 14 production roles with visible operations, repository services, RLS/trusted workflows, controlled audit evidence, and live account-boundary verification
- added mandatory first-login password replacement, complete Auth/profile identity editing, scoped department staff maintenance, accepted-applicant Registrar handoff, sensitive-case access evidence, and approved bulk campaign delivery
- added governed institutional policy/initiative proposal, approval, assignment, escalation, rejection, and completion; Registrar CSV exports; and archive-only CRM retention
- added teacher-controlled assessment availability, duration, attempts, score release, and explanation release with direct-column denial, masked held-result responses, governed result history, and live privacy verification
- released the complete catalog through reviewed PR #55 as production commit `c454e4c`; Vercel deployment `dpl_G2kMBddcg4F2sRxRaUxpoAdo16c2` is Ready and both custom-domain routes pass recursive diagnostics

- Added a release-blocking `needed.md` catalog verifier that maps every action to implementation evidence and names unresolved governed workflows precisely.

- added controlled student withdrawal and record merging, program archival guards, reasoned enrollment transitions, and teacher return/void submission actions with immutable before/after evidence
- fixed department status values to match the production active/inactive contract and removed direct program deactivation from the ordinary editor

- added a live notification center with unread counts, read/unread controls, governed student-to-teacher/advisor/support messaging, staff approval or rejection, portal delivery, and immutable communication audit evidence

- added trusted repository Codex SessionStart and Stop hooks that load Issue #48 continuity context and block a completed handoff while the authoritative Phase 48 catalog still has unchecked requirements

- added institutional email invitation and resend controls, owner-managed role capability catalogs, and visible department, program, class, and advisee responsibility assignments
- added governed final-grade publication and post-publication correction, academic-term closure, and student attendance-correction requests with authorized teacher decisions and immutable before/after audit evidence
- added RLS-protected responsibility, attendance-correction, and controlled-action records with complete foreign-key indexes and production Edge Function version 5

- added owner-only live Auth directory activity, explicit audited session revocation, temporary-password rotation, and bulk non-owner account provisioning with one-time credential handoff
- added student self-service support requests linked to the authenticated student's own SIS record, with status tracking and staff-only triage controls

- published the exhaustive 14-account role/action catalog and entity lifecycle definition of done
- added protected-owner general account provisioning for every non-owner role in People & Roles using the existing server-only Auth boundary
- replaced immediate role dropdown mutation with an impact preview, mandatory reason, explicit confirmation, session-refresh notice, and immutable audit workflow
- added Auth-enforced activation, suspension, archival, and restoration with reasoned confirmation, protected-owner denial, immutable lifecycle history, and a visible governance activity feed
- added a reversible production acceptance test proving suspension blocks a real account login and activation restores it without leaving test state behind

- expanded Ask Nexus AI into a role-aware action agent for workspace navigation, LMS authoring, assessments, announcements, attendance, schedule events, and learner-owned progress
- added authenticated server and client action allowlists, stale-target checks, explicit confirmation, ordinary repository/RLS execution, and privacy-minimized action outcomes
- enforced a layered student boundary that prevents Nexus from answering, completing, modifying, grading, or submitting any assignment, quiz, exam, or project
- added API and live OpenAI role tests proving faculty action proposals and student assessed-work denial
- released through PR #47 to production deployment `dpl_HEEw9bLnaf5QwP828Xsh3P776KQp` and verified both custom-domain routes plus the emitted action-agent bundle

- added the authoritative platform PRD with a role, entity-lifecycle, rich-content, AI-safety, security, UX, and production acceptance contract
- completed visible pre-filled editing for academic departments, programs, terms, subjects, sections, schedules, students, and teacher/staff profiles
- completed teacher assessment authoring and editing for quizzes, exams, assignments, and projects, including protected correct answers, rich instructions, question replacement before attempts, safe attempt locking, and detail access
- completed multi-page material editing, page add/edit/remove/reorder, module dialogs, attendance-session editing, and rich-image announcement editing
- added complete CRM record editors for student-success records, cases, prospects, campaigns, tasks, signals, append-only interactions, and knowledge, with production RLS CRUD verification and cleanup
- added editable grade score/letter/feedback/publication workflows plus managed rich images for assessments, announcements, cases, campaigns, signals, interactions, and institutional knowledge

- added RLS-protected multi-page learning materials, public instructional-image media with manager-only uploads, and polished page-by-page student reading
- upgraded the shared Tiptap editor with managed image uploads and reused it for institutional knowledge publishing
- added create, edit, and delete workflows for verified knowledge plus update/delete operations for LMS modules, materials, and lesson pages
- replaced hardcoded CRM greeting, date, alert counts, and knowledge-health percentage with authenticated and live database values

- removed Learner Support tab loading by keeping both workspaces mounted, warming CRM data after sign-in, deduplicating its fetch, and restoring it synchronously from memory
- isolated the CRM snapshot by clearing it with the authenticated platform snapshot on sign-out

- fixed production account-creation requests being blocked after CORS preflight by allowing Supabase's `x-client-info` header in both provisioning Edge Functions
- added actionable Edge Function error extraction so CRUD failures show the server's real validation or authorization message

- added a Tiptap-powered rich lesson editor and a polished, responsive student reading experience for structured learning materials
- upgraded Nexus AI to prepare role-authorized modules, materials, assignments, announcements, and attendance sessions with explicit human confirmation before every write
- added an authenticated in-memory platform snapshot with background refresh and sign-out isolation to remove repeated blocking portal loads
- renamed Student CRM to Learner Support so its advising, intervention, attendance-risk, and Student 360 purpose is clear

- added a complete integrated LMS course studio with ordered modules, lessons, links, videos, activities, private file materials, assessments, assignment submissions, grading feedback, attendance, announcements, and learner progress
- added the enrolled-student learning path with completion tracking, private material access, assignment submission, feedback, grades, and attendance visibility
- deployed six RLS-protected LMS tables, a private 50 MB constrained Storage bucket, enrollment/score integrity triggers, explicit Data API grants, and optimized policy/index coverage

- transformed Academic Office from a read-only catalog into working student, department, program, term, subject, class-section, roster, and schedule management
- added owner/admin/registrar student account provisioning with a confirmed Supabase Auth identity, linked profile/SIS records, validation, and compensating cleanup
- added transactional capacity-aware enrollment and database-enforced room, faculty, and shared-student schedule collision prevention
- added production integration coverage that reversibly verifies enrollment, conflict rejection, cleanup, and student provisioning denial

- added a comprehensive 31-page Word manual covering the public website, STU Nexus school OS, CRM modules, all 14 canonical roles, end-user procedures, AI and security boundaries, technical architecture, deployment, troubleshooting, and governance
- added a deterministic document builder, accessible Word heading/navigation structure, fixed-width reference tables, and render-based visual quality verification

- added a fail-closed production credential exporter that verifies all 14 Auth roles, protected-owner claims, and RLS-visible profiles before atomically writing the local root Markdown sheet
- explicitly ignored `PRODUCTION_ROLE_CREDENTIALS.local.md`, enforced owner-only file mode `0600`, and kept passwords out of logs, Git, CI, and issue tracking

- temporarily disabled role onboarding for every account by disconnecting its runtime component, progress loading/writes, action signals, Readiness control, and guided overlays
- preserved the onboarding implementation, migrations, and RLS-protected historical data for a deliberate future re-enable
- changed build and live production diagnostics to reject released CRM JavaScript containing onboarding UI markers while the feature is disabled

- fixed the production CRM sign-in screen losing its route stylesheet by replacing a conditional lazy-import callback with distinct statically analyzable route boundaries
- corrected the authentication card's border-box sizing so its padding cannot push the form outside narrow mobile viewports
- added a mandatory post-build asset-graph verifier that rejects CRM bundles missing the semantic authentication stylesheet
- strengthened the live production diagnostic to detect HTTP-200 deployments that render an unstyled portal and report the missing CSS contract directly

- restored Vercel's standard Vite framework detection by removing repository-level framework, install, build, and output overrides
- upgraded the supported Vercel and local runtime from Node.js 22 to the major-only Node.js 24 line
- removed the redundant `vercel-build` script while preserving the `/crm` SPA rewrite required for direct navigation

- added premium first-login onboarding for all 14 school roles with responsive spotlight masks, directional instructions, real navigation-action detection, role-specific scenario checks, pause/resume, review, and restart
- added a persistent Readiness Center with an evidence-only 0–100 score; reading instructions alone does not count as understanding and readiness never changes authorization
- deployed RLS-protected, versioned `onboarding_progress` and append-only `onboarding_events` tables with explicit Data API grants and covering ownership indexes
- added all-role onboarding contracts plus live 14-account RLS acceptance coverage for self progress, owner aggregate visibility, forged-role denial, and event-history deletion denial

- replaced the empty pre-JavaScript root with a branded boot and stalled-load recovery shell so blocked or delayed bundles never produce a blank green screen
- added a global React error boundary for render and lazy-chunk failures with latest-version reload and local-session reset actions
- bounded Supabase session, identity, sign-in, sign-out, and multi-query portal startup so network or cached-session failures resolve to actionable UI
- added regression coverage for the static boot contract, lazy-route recovery, startup timeouts, and session-reset path

- provisioned one confirmed production Auth identity for each of the 14 canonical school roles, with unique credentials stored only in the macOS keychain
- added an owner-only Supabase Edge Function for validated non-owner account creation and credential rotation through the server-side Auth Admin API
- added an atomic role-directory synchronization migration plus credential-safe live verification of every Auth claim and profile role
- documented the complete role sign-in directory without exposing passwords

- revalidated the protected owner login and refreshed its secure local clipboard handoff without exposing plaintext credential material

- expanded `/crm` into a unified role-aware school operating platform for owner, leadership, administrators, department heads, faculty, advisors, admissions, finance, support, librarians, and students
- promoted `winsonbaring10@gmail.com` to an immutable single-owner tier with safe role preview, audited role assignment, and synchronized Auth/profile authorization
- added production departments, programs, terms, courses, sections, rosters, topics, announcements, notifications, schedules, assessments, protected answer keys, attempts, grades, grade-scan jobs, and persistent chat data
- added a working seeded quiz with transactionally enforced enrollment, attempt limits, protected-answer scoring, feedback, and review controls
- added role-filtered learning, teaching, assessment, gradebook, schedule, academic-catalog, and people-governance interfaces
- added authenticated OpenAI multi-turn school chat and vision grade-sheet extraction with structured output, confidence flags, rate limits, privacy-minimized context, and mandatory human review
- provisioned isolated faculty and student validation identities, linked them to safe SIS seed records, and verified their real production RLS boundaries
- added API contracts and live owner, CRM, role, quiz, grade-privacy, chatbot, and grade-vision integration tests
- resolved all Supabase unindexed-foreign-key advisor findings and documented the intentional trusted workflow functions
- split the public homepage and authenticated school platform into route-specific production bundles
- enforced grade-item score ceilings and atomic, enrollment-validated approval for human-reviewed AI grade scans
- locked profile authorization columns against direct authenticated writes and aligned the UI role with fresh trusted Auth metadata
- published the shared authentication helper as a directly traceable Node ESM module with a strict TypeScript declaration, preventing Vercel runtime import failures

- added a plain-language STU Nexus portal guide covering its audience, workspaces, AI role, example workflows, security boundaries, and current seed-data status
- verified the production owner credential against Supabase Auth and added a secure local clipboard handoff without exposing plaintext secrets
- activated the production `stu_edu_ai` Supabase project with three reviewed migrations, 11 RLS-protected CRM tables, explicit Data API grants, operational indexes, knowledge search/vector support, and safe seed records
- added production Supabase Auth login, session restoration, staff-role enforcement, and secure logout for `/crm`
- replaced continuity-only CRM reads with live Student 360, cases, tasks, admissions, campaigns, knowledge, signals, interactions, and profile queries
- added optimistic task, admission-stage, and case-status mutations with remote persistence, rollback, and continuity caching
- provisioned the initial owner administrator using a generated credential stored only in the macOS login keychain and locked the bootstrap RPC afterward
- added generated TypeScript database contracts and privacy-minimized AI audit logging

- added STU Nexus at `/crm`, a premium responsive CRM spanning command center, Student 360, Success Radar, admissions, cases, campaigns, knowledge, and analytics
- added persistent stateful demo workflows for tasks, applicants, cases, student search, profiles, and AI-assisted interventions
- added a server-only OpenAI Responses API endpoint with validation, rate limiting, structured output, de-identification, timeout handling, safety identifiers, and client continuity fallback
- added a production Supabase migration with normalized CRM data, role-based RLS, operational indexes, full-text/vector knowledge search, privacy-minimized AI audit logs, and demo seeds
- added API contract tests plus `/crm` production-build and route verification
- kept API contract tests outside Vercel's reserved `/api` directory so production publishes only the intended CRM assistant function

- scaffolded the repository with the latest Vite React TypeScript app
- replaced the starter page with an AI-enhanced Shu-Te University landing page
- added a mocked campus AI assistant service and knowledge base
- documented project understanding, setup, and planning state
- hardened the Supabase browser client so missing Vercel env vars no longer break the app at startup
- added fallback messaging for missing Supabase configuration or unavailable `todos` data
- added an explicit Vercel deployment configuration with a Node.js 22 runtime pin, lockfile-based installs, Vite output settings, and SPA rewrites
- repaired the npm 11 lockfile metadata required for deterministic Vercel `npm ci` installs
- rebuilt the homepage as a section-complete, responsive reconstruction of the current `stu.edu.tw` experience
- added official navigation, carousel, audience, performance, story, admissions, news, hot-link, public-information, contact, social, and footer destinations
- moved the research-driven AI assistant into a floating drawer so it does not disrupt the cloned homepage layout

## Unreleased — Issue #104

- Preserve Moodle originals up to 150 MB using existing private storage parts (#138).

- Preserve imported Moodle HTML discussion attachments as private binary downloads (#138).

- Preview published Google Slides from imported Moodle materials on request (#138).

- Play privately stored Moodle quiz introduction recordings inline (#138).

- Report missing Moodle file destinations by source (#138).

- Count file references across all saved Moodle course pages in the local audit (#138).
- Automatic authenticated API tools and reviewed actions; local only, hosted migration unapplied.

## Local privacy repair — Issue #105
- Gate personal guest questions before public shortcuts, add semantic public paraphrase routing, and revalidate sign-in before private assistant dispatch. No deployment.

## Local grades recovery — Issue #106
- Keep established grades workflows ahead of generic API exploration; add precise grade selectors, bounded fallback and readable activity/source labels.

## Local account identity and grades — Issue #107
- Show verified identity and direct sign-out in chat; isolate academic grade planning, reads and evidence from practice quizzes. Use concise sample labels rather than blanket unofficial-record disclaimers.

## Unreleased — unified discovery

- Preserve Moodle originals up to 150 MB using existing private storage parts (#138).

- Preserve imported Moodle HTML discussion attachments as private binary downloads (#138).

- Preview published Google Slides from imported Moodle materials on request (#138).

- Play privately stored Moodle quiz introduction recordings inline (#138).

- Report missing Moodle file destinations by source (#138).

- Count file references across all saved Moodle course pages in the local audit (#138).

- Local unified website/API discovery with hybrid retrieval, LangGraph adaptive tools, source-following and independent verification (Issue108); no deployment.

## Local alternate grade-source recovery — Issue #109
- Check alternative authorized API scopes before ending on an empty view; expose existing released assessment rows through a narrow owned reader. Keep grade families distinct and retain exact-reference verification.


## Production deployment verified — 2026-11-27 (Issue #117)
GitHub PR #118 merged as 9f939e001df2bc9d75f31d065df5e2fbc335610c. Vercel production deployment dpl_ASgfRFjjmkRUvnuAj74Dbu4WQMxT is READY; stu.best/release.json matches that exact revision. Main Quality run45876039810 and candidate run45875106948 passed. Five public routes returned200; anonymous private assistant/data requests returned401 and guest grades requested sign-in without records. Signed-in Codex browser verified immediate receipt, sequential queued contextual follow-up, private conversation persistence, and two memory snapshots across new chat/reload.
Remaining acceptance limitation: historical recall question returned an unnecessarily broad current account-profile response instead of recalling the earlier confirmation. Memory storage is verified; useful historical recall is NOT fully accepted. Track correction under #115; #117 remains open for this acceptance gap. The local47course Moodle SQLite import is not deployed or migrated. No steering implemented.

- Verified the 30-page Operating Systems PDF in private local storage (refs #138).

- Registered the shared Operating Systems PDF in private local database staging (refs #138).

- Added SQLite Moodle course file downloads for local development (refs #138).

- Return HTTP 400 for malformed local Moodle file selectors (refs #138).

- Resolve imported Moodle activity links outside the course overview batch (refs #138).

- Verified ten Artificial Intelligence Moodle resource destinations in private local staging (refs #138).

- Added the verified Artificial Intelligence activity outline to private local staging (refs #138).

- Verified five Artificial Intelligence assignment status records in private local staging (refs #138).

- Verified ten further Moodle assignment status views in private local staging (refs #138).

- Verified the status of all 32 visible Artificial Intelligence assignments in private local staging (refs #138).

- Verified local records for all 46 listed Artificial Intelligence activity routes (refs #138).

- Added a read-only Moodle coverage audit for local staging databases (refs #138).

- Verified the Operating Systems course outline and forum views in private local staging (refs #138).

- Verified Information Ethics course outline and 13 resource destinations in private local staging (refs #138).

- Verified all 19 listed Information Ethics activity routes in private local staging (refs #138).

- Verified the internship and practical project Moodle outlines and forum views (refs #138).

- Verified private grade reports for five staged Moodle courses (refs #138).

- Verified the signed-in Moodle grade overview inventory against local staging (refs #138).

- Compare staged Moodle courses, outlines and grades against an optional private inventory (refs #138).

- Reconciled the existing private Moodle capture with the 47-course inventory (refs #138).

- Audit Moodle URL destinations separately from saved activity pages (refs #138).

- Verified four newest-term course outlines and 31 activity listings in local Moodle staging (refs #138).

- Verified eight newer-term Moodle resource destinations in private local staging (refs #138).

- Verified nine Internet Marketing Moodle resource destinations (refs #138).

- Verified four Internet Marketing assignment statuses in private local staging (refs #138).

- Verified visible cutoff notes for ten unlinked Moodle assignments (refs #138).

- Include visible unlinked Moodle assignments in assignment reads (refs #138).

- Document unlinked Moodle assignment results in the assistant API catalog (refs #138).

- Verified local Postgres owner isolation for unlinked Moodle assignments (refs #138).

- Verified four newest-term Moodle grade reports in private local staging (refs #138).

- Verified local Moodle seed compatibility and quantified overlapping capture records (refs #138).

- Report local Moodle binary coverage separately from destination links (refs #138).

- Verified the original Internship V syllabus in private local file storage (refs #138).

- Register verified Moodle downloads directly in local SQLite without cloud requests (refs #138).

- Verified the original Website Database Design Week 1 PDF in private local staging (refs #138).

- Verified five additional Website Database Design PDFs in private SQLite (refs #138).

- Verified the Moodle-linked Website Database Design teaching folder inventory (refs #138).

- Verified three original Moodle teaching-folder PDFs in private SQLite (refs #138).

- Verified the nested Website Database Design teaching asset inventory locally (refs #138).

- Verified the Moodle-linked original teaching archive destination (refs #138).

- Verified two original Moodle SQL teaching attachments in private SQLite (refs #138).

- Verified two original Moodle teaching images in private SQLite (refs #138).

- Verified the SEO Basics Moodle PowerPoint file in private SQLite (refs #138).

- Verified four additional Moodle Internet Marketing PowerPoint files (refs #138).

- Verified original PowerPoint coverage for all nine Internet Marketing resource activities (refs #138).

- Require hosted Postgres for the Moodle library in deployed environments (refs #138).

- Verify the packaged hosted Moodle tool uses Postgres and rejects missing configuration (refs #138).

- Limit hosted Moodle attachment tool results to student-facing metadata (refs #138).

- Verified the historical E-Commerce Moodle outline in private local staging (refs #138).

- Verified sixteen historical E-Commerce presentation destinations locally (refs #138).

- Verified six E-Commerce reflection assignment details in private local staging (refs #138).

- Verified eleven further E-Commerce Moodle reflection records in private staging (refs #138).

- Verified local records for all 47 listed E-Commerce Moodle activities (refs #138).

- Verified the E-Commerce Moodle grade report in private local staging (refs #138).

- Verified four E-Commerce Moodle presentation PDFs in private local storage (refs #138).

- Verified three more E-Commerce Moodle PDF originals (refs #138).

- Verified four later E-Commerce Moodle PDF originals in private local storage (refs #138).

- Verified original PDF coverage for all sixteen E-Commerce presentation activities (refs #138).

- Verified the ERP midterm detail and all three original files in private local staging (refs #138).

- Verified ERP outline navigation and local midterm discovery (refs #138).

- Verified thirteen historical ERP Moodle teaching resource destinations locally (refs #138).

- Verified local activity records for all 30 listed ERP Moodle activities (refs #138).

- Verified the ERP Moodle grade report in private local staging (refs #138).

- Verified four ERP teaching PDFs in private local storage (refs #138).

- Verified four more ERP Moodle teaching PDFs in private storage (refs #138).

- Verified original file coverage for all thirteen ERP Moodle teaching resources (refs #138).

- Verify staged Moodle original file integrity during the production seed preflight (refs #138).

- Verified three Information Ethics Moodle lecture presentations in private SQLite (refs #138).

- Verified remaining Information Ethics Moodle slide decks in private SQLite (refs #138).

- Verified file coverage for all thirteen Information Ethics Moodle resource activities (refs #138).
