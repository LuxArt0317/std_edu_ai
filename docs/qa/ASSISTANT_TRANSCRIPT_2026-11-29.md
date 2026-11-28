# Signed-in assistant transcript review

Reviewed November 29, 2026. Findings come from a user-provided transcript. The transcript does not establish which revision served the chat, whether each local fix was loaded, or which records were actually present in the backing database.

| Turn | What worked | What needs attention |
| --- | --- | --- |
| How to connect to school Wi-Fi | Found a relevant university setup guide. | Activity reported a signed-in record lookup for a public question. Nine steps produced a link with no usable setup steps. Route the public request directly to the wireless guidance and ask about device or campus vs. dorm only when it matters. |
| Thank-you and conversational questions | Thanks and a public-figure recognition question got natural answers without tool calls. “Do you know me?” recalled the conversation without claiming personal familiarity. | The identity reply only described chat context even though the UI showed a signed-in session. A reply can explain the distinction between what the student shared and what the account can verify. Hide the empty “0 steps” panel on these turns. |
| General Python help | Answered directly without querying student records. | Record this as expected behavior if general help is within product scope. It should remain independent of school and account tools. |
| Latest assignments | Distinguished an empty selected view from proof that no assignments exist. | The 27-step trace reports repeated reads of the same collections. The answer stopped at an empty tracker and sample DTM view. Check the installed, owner-scoped imported Moodle lookup before concluding there is no usable assignment evidence. Say which courses were covered and which submission states are unknown. |
| Current public-figure news + personal grades + campus news + Windows Wi-Fi | Acknowledged all four parts and did not turn an empty transcript into a claim that the student has no grades. | The 23-step trace and final answer did not establish that general web search, the campus news feed, or the Windows guide were successfully used. The response used a sample account notice in place of campus news and did not reuse the known Wi-Fi topic. The verification badge reflects support for the limited answer; it does not show that the four-part request was completed. |

## Highest-priority follow-up

Split independent parts of a mixed turn before choosing tools. In the final turn, route current public-figure news to public web search, grades to an authorized account read, campus news to the dated news feed, and Windows setup to the saved wireless guidance. Pass only the public clause and any necessary public context to web search. Grade the completed and unresolved parts separately so a failed lookup does not suppress the other answers.

Reuse identical reads within a turn and verified, still-relevant evidence from earlier turns. A retry should identify which new read or narrower selector can fill the gap. Activity should identify useful source reads and omit repetitive planning messages. Include direct links beside the relevant answer section, and avoid empty tables or suggestions unrelated to the question.

## Replay acceptance

- Public Wi-Fi uses no private-record read. The response gives supported connection steps and a direct guide or asks for the one detail it needs.
- An assignments replay checks an owned imported course with a known assignment and separately covers a course with missing submission detail. An empty or failed alternate view does not erase either result.
- The compound turn returns four labeled outcomes. Campus news uses the news endpoint with publication dates and article links, with a date on any snapshot fallback. The Windows section uses the prior Wi-Fi topic and names any settings it cannot verify.
- Public search requests contain no grades, account selectors, or private conversation history. The same grade clause asks for sign-in when tested as a guest.
- Evidence reuse and failed reads are distinguishable in activity. Repeated identical reads and steps are counted as regressions unless a refresh was asked for or the inputs changed.

## Local implementation replay

Issue #146 routes the four reported clauses in order and starts independent reads within a shared deadline. The signed-in Chromium fixture displayed all four sections and one transcript result, and hid Activity for the thank-you reply. The actual local guest endpoint returned four outcomes: public web unavailable, grades sign-in required, dated campus snapshot, and saved Windows guidance. The guest read no private records. These runs do not establish live signed-in source access or current public news availability.

Issue #152 extends the dispatcher beyond those exact clause patterns. A bounded semantic plan identifies up to five read tasks and their dependencies. Independent tasks start together. Dependent tasks wait for their required results and report when an input is unavailable. A public branch receives only its original public clause and cannot depend on private results. Writes continue through the existing review flow.
