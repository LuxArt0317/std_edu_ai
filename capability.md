# Campus assistant capability roadmap

The next step for the stu.best assistant is to help students decide what to do and finish a task. Grades, course materials, and announcements give it information to work with. This roadmap proposes how to turn that information into useful next steps. It does not describe features as shipped.

## Build first

| Priority | Capability | What a student could ask | How we know it works |
| --- | --- | --- | --- |
| 1 | Continue a conversation without restarting the work | “Where did you find that?” “What about the second semester?” | The first follow-up returns the previous exact link with no duplicate read. The second carries over the course and reads only the new term. |
| 2 | Show what needs attention | “What should I take care of this week?” | A dated checklist groups verified deadlines, scheduled events, and pending items. Items with missing status are shown separately, with links to their sources. |
| 3 | Find the right form and explain the process | “I missed class yesterday. What do I need to do?” | The assistant explains the steps, links to the exact leave form, and asks only for details that affect the instructions. |
| 4 | Prepare and complete a reviewed action | “Draft a leave request for the class I missed.” | The assistant shows the date, class, and other proposed fields for review. A user can edit, confirm, or cancel. A successful write returns a receipt and a link to its history. |
| 5 | Help students revise with course materials | “Make me a five-question practice quiz from this week’s notes.” | Questions cite the covered material. If the library only captured a title or link, the assistant offers the link or asks for the document before using its contents. |

## How to implement it

**Carry evidence across turns.** Store a small record for each useful lookup in the conversation. Keep the source ID, exact link, scope, term or course, retrieved time, and coverage alongside the facts used in the answer. Reuse evidence when it still answers the question. Refresh when the student asks for the current state, the relevant scope changes, or an action could affect the result. Tie private evidence to the verified account and conversation. Conversation summaries and user statements can resolve references; they cannot establish that a payment, grade, or approval exists.

**Build a student checklist on top of existing reads.** Start with Moodle assignments and School Affairs leave and payment records. Add schedules and announcements only where they contribute a verified date or next step. Keep course or term selection explicit. Display source dates, due dates in Taipei time, and direct links. Coverage should answer “which courses or systems did you check?” Keep unknown, submitted, and overdue separate. A due date alone never proves an assignment is outstanding.

**Guide users through a workflow.** Keep a short, editable checklist for multi-step tasks such as leave, graduation clearance, or financial aid. Each step can link to the right page or show a retrieved status. Ask one focused question when a missing answer would change the next step. Preserve the state when the student changes pages or returns to the conversation.

**Use narrowly scoped tools for actions.** Reuse the existing read APIs and review flow. Start with stu.best actions for which the server already has a write path, such as creating a local draft. Show the exact destination and proposed fields before confirmation. Check ownership and current state at execution time, protect against duplicate submissions, and display the result the destination actually returned. If there is only an external form link, open the form and explain the next step.

## Add once the first workflows are reliable

- **Opt-in reminders.** Let a student choose which real deadlines to follow, edit delivery settings, and cancel reminders. Keep sensitive details out of notification previews. Deduplicate reminders and account for changed deadlines.
- **Calendar and task export.** Offer a preview of the items, dates, time zone, and destination. Start with a downloadable calendar file or a local checklist.
- **Explain changes since a previous check.** Show what changed in a payment status, assignment deadline, or announcement between two verified snapshots. Distinguish a changed record from a record that was temporarily unavailable.
- **Study help across sources.** Summarize the actual lecture material, explain a concept, or suggest a study plan matched to upcoming work. Keep practice scores separate from released course grades.

## What to measure

Use the Evaluation Lab for multi-turn scenarios as well as individual questions. Include a signed-out user, two signed-in accounts with different records, ambiguous course names, a stale snapshot, a failed read, and a canceled or repeated confirmation. Grade the facts, direct links, next action, and whether the assistant asked a relevant question.

Track unnecessary repeat calls and time to a useful answer. A short conversation with one targeted lookup is a better outcome than a long activity list that ends in a generic fallback. Test displayed activity against what actually happened, and keep demo records out of real account results.

The best first release is **evidence reuse plus a read-only student checklist**. It addresses repeat lookups, gives students something actionable, and provides the foundation for reviewed actions and reminders.

## Local implementation

- Source follow-ups reuse the last grounded answer’s safe links for up to ten minutes. The planner can reuse an identical verified imported Moodle course or activity read for up to five minutes. A new term or course still requires a different read, and explicit refresh requests bypass reuse. Cache entries are scoped to the conversation and verified account or guest session. They expire or reset when this server process restarts.
- “What needs my attention this week?” reads signed-in records and builds a Taipei-time checklist with past-due dates, this week’s deadlines, upcoming saved classes, and pending items without deadlines. It shows the sources checked and flags unavailable, partial, or saved-only sources. It does not change student records.
