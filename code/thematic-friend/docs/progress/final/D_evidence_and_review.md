# D Zhou Ziyue — Evidence, Acceptance and Reflection

**Status: my W2–W5 evidence has been checked against the available repository record. My W5 acceptance work is complete for the controlled localhost scope. E Wu Zhuoda's independent review and C Tao Jiacheng's response remain pending. This W5 revision is submitted for review in PR #48 from `w5/d-reliability-evidence`; the earlier PR #42 was closed when its branch was renamed.**

- Record date / timezone: 2026-12-04 / Asia/Shanghai.
- Author: Zhou Ziyue (D), GitHub `TryitAga1n`.
- Current submission: W5 revision in PR [#48](https://github.com/hansu650/thematic-friend-finder/pull/48).
- Candidate: `85a03f96e7c13937663762473070c5bcc7b0c6a9`.

## 1. What I owned

My contribution has been centred on the part of Mingle where a user decides whether another person is safe and useful to contact. I owned the research framing, unread/history behaviour, the reliability of sending a message, and the final W5 chat-retry acceptance scope.

| Period | My responsibility | What I actually checked | My decision and limit |
| --- | --- | --- | --- |
| W2 research, 2026-11-06 | Define the matching/chat problem and the relationship boundary. | I checked the final research against six official sources and the recorded matching → mutual interest → chat → end/block flow. | I can support the research scope, two practices to adopt, one practice not to copy, a server-side permission proposal, one user story and three acceptance criteria. I do not claim the Git upload because PRs #4/#7 were made by `Milkwort-father`, not my account. |
| W3 development, 2026-11-09 | Make unread state, acknowledgement and history behave correctly for each participant. | I checked per-participant read markers, CSRF-protected acknowledgement, 100-message history paging, recipient-only unread badges and ID-based history/poll merging. I later supplemented this with D-07, which exercises acknowledgement-first and send-first transaction order. | The page must not let one participant clear the other's unread state, and a stale acknowledgement must not move a marker backwards. Historical evidence recorded 47 Java tests and 10 browser checks; the 4 December supplement records 12 focused and 81 full-regression tests passing. The 390 px composer overlap was corrected and retested. E's review and the historical Trello capture remain missing. |
| W4 reliability, 2026-11-20 | Prevent one logical message from becoming two when Retry is used. | I checked the persistent `clientMessageId`, replay with the same identity, `409` for changed content, pending/failed/confirmed states and stale-failure protection. | Retry had to reuse the same logical send ID. The recorded run passed 77 Maven tests and browser retry checks, with one persisted row after retry and restart. A/C acceptance and E's review were still open in the original PR. |
| W5 acceptance, 2026-12-04 | Decide whether the integrated candidate really handles uncertain delivery correctly. | I checked the exact candidate hash, the 79-test build, probe event order, client/server message IDs, both participants' message counts and the closed-contact boundary. | I accepted only evidence that connected the candidate identity to an observed result. I treated controlled localhost behaviour as scoped evidence, not as proof for every network condition. |

### W3 interface and boundary evidence

#### Three-interface contract I checked

All three routes derive the actor from the signed-in session. None accepts an actor ID from the request.

| Interface | Input and precondition | What it returns | State change and scope |
|---|---|---|---|
| `GET /api/conversations/{id}/messages?after={messageId}` | `id` identifies the connection; `after` defaults to `0`; the caller must be a participant in an active, unblocked connection. A negative cursor is rejected. | Up to 100 later messages in ascending ID order. Each item contains `id`, `body`, `time`, `mine` and, only for the caller's own message, `clientMessageId`. | No persistent state change. `after` is a polling cursor, not the read marker. |
| `GET /api/conversations/{id}/history?before={messageId}` | `id` identifies the connection; `before` is required and positive; the same participant/connection checks apply. | `{messages, hasOlder, nextBefore}`. Messages have IDs strictly below `before`, appear in ascending order and number at most 100. An empty valid page returns `[]`, `false` and `null`. | No read-state change and no polling-cursor change. Loading history only changes what the browser has loaded. |
| `POST /api/conversations/{id}/read` with `throughMessageId={messageId}` | The POST must carry a valid CSRF token. The message must belong to the same connection. The same participant/connection checks apply. | `{lastReadMessageId, unreadCount}`. The stored marker can be higher than the submitted value if an earlier request already advanced it. | Creates or updates exactly one row for the authenticated participant in this connection. The marker is monotonic and does not change another participant's row. |

Two details matter to my interpretation:

1. The initial page uses `read(..., null)` to show the latest 100 messages. The polling endpoint defaults to `after=0`, which starts from the oldest rows and pages forward; the normal browser flow starts from the latest rendered cursor instead.
2. `after`, `before` and `throughMessageId` are different cursors. `after` controls what polling fetches, `before` controls which older page is loaded, and `throughMessageId` is the only value that changes the persistent read state.

#### How I traced the read sequence

| Step | Component | What happens | Result |
|---|---|---|---|
| 1 | Browser | I open the selected conversation. | The page requests the latest messages. |
| 2 | `ChatController.conversation` | The controller resolves the signed-in account, checks the connection and calls `chat.read(..., null)`. | Up to 100 recent messages are rendered and the highest loaded ID becomes the polling cursor. |
| 3 | `chat.js` | I merge messages by numeric ID and move the polling cursor only over fetched messages. | The visible transcript and polling cursor advance independently of the stored read marker. |
| 4 | `chat.js` | If the page is visible and I am at the bottom, the browser posts the current cursor to the read route. A hidden page or a user scrolled away from the bottom does not acknowledge automatically. | A read request is sent only for a visible boundary. |
| 5 | `ChatController.acknowledgeRead` | The session username, connection ID and `throughMessageId` are passed to the service. | The request enters the business rules; no actor ID comes from the form. |
| 6 | `ChatService.acknowledgeRead` | I check connection membership/state, lock the ordered member pair, re-check the connection and verify that the message belongs to that connection. | Invalid, cross-conversation, ended, blocked or unauthorised requests are rejected. |
| 7 | `ConversationReadState` | The service finds or creates the actor's row and calls `advanceTo(throughMessageId)`. | Only the authenticated participant's marker can increase, and only when the new value is greater. |
| 8 | `ChatService.acknowledgeRead` | The service counts other-sender messages above the stored marker and returns that snapshot. | No separate unread counter is mutated. |
| 9 | `chat.js` | The browser raises its acknowledged floor and updates the selected contact badge from the receipt. | A later message remains unread until a later visible acknowledgement includes its ID. |

I also checked the access boundaries in [ConnectionService.java:39-45](../../../src/main/java/com/example/thematicfriend/connection/ConnectionService.java#L39-L45), the CSRF configuration in [SecurityConfig.java:28-39](../../../src/main/java/com/example/thematicfriend/config/SecurityConfig.java#L28-L39) and the race serialization in [PairGuard.java:14-18](../../../src/main/java/com/example/thematicfriend/connection/PairGuard.java#L14-L18). Send and acknowledgement use the same ordered pair lock before rechecking the connection.

#### Boundary checks and the decisions I made

| Boundary or question | My check | Test evidence | My judgement |
|---|---|---|---|
| Empty history | A connection with no messages returns an empty page with `hasOlder=false` and `nextBefore=null`. | D-03 covers 0 messages. | Empty data is a valid page, not an error. |
| 100-message boundary | A page must stop at 100 rows and the next request must not duplicate the boundary message. | D-03 covers 1, 100 and 250 messages and compares the reconstructed older sequence with the sent IDs. | The 101-row probe is necessary to distinguish “exactly full” from “another page exists”. |
| Duplicate or stale acknowledgement | Submitting an earlier message after the marker has advanced must leave the marker unchanged. | D-02 repeats an old acknowledgement after a newer message arrives and verifies that unread remains `1`. | A delayed request must be idempotent, not destructive. |
| New message during acknowledgement | A message committed during acknowledgement of an older message must remain unread. | D-07 runs acknowledgement-first and send-first with two real transactions and verifies the marker and unread count in both orders. | The pair lock plus monotonic marker gives the correct result in both interleavings. |
| History and polling overlap | Equal timestamps must not decide ordering; the browser must merge by ID. | D-04 uses 250 equal-timestamp messages and the browser check sends a new message during history review. | The database ID is the ordering key; timestamps are display data only. |
| Account, conversation and session isolation | The actor must come from the session; a cross-conversation message must be rejected; the unique row must be keyed by connection and participant. | D-05 covers anonymous, outsider, blocked, ended, cross-conversation and missing-CSRF requests. | I must not infer ownership from a route parameter or PR label. |

##### The test gap I found and closed

D-02 proved the sequential case: acknowledge an older message, receive a newer one, then acknowledge the newer ID. It did **not** create a real overlap between send and acknowledgement. I therefore added D-07 as a parameterized test with two worker threads and two transactions:

- Acknowledgement holds the pair lock first; send waits and commits afterwards.
- Send holds the pair lock first; acknowledgement waits and then calculates unread.
- In both orders the marker remains at the old ID, the new message stays unread, a repeated old acknowledgement remains a no-op and acknowledging the new ID clears the count.

The test is at [ConversationReadStateTests.java:313-384](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L313-L384). I also repeated the two cases five times; all five runs returned 2/2 passing.

The limitation is scope, not correctness: D-07 uses one JVM and in-memory H2, so it is not a multi-node stress test. The browser acknowledgement also depends on visibility and scroll position, so it is not a guarantee that every rendered message has been visually read by a human.

#### What I actually checked and what happened

I checked the controller, service, repository, entity, browser script and tests at the pinned revision rather than relying on method names. I found three points that changed my understanding:

1. The read marker is not an explicit unread counter. The count is derived from message IDs, which makes duplicate acknowledgements safer.
2. Loading older history must not acknowledge those messages. Otherwise a user who scrolls upward could accidentally clear unread state.
3. A sequential unit test was not enough for the send/acknowledgement race. I needed two transactions and a forced lock order to test the actual interaction.

When I prepared the final submission, the branch was behind the latest `main`, and the same personal-record path had changed there. I merged the latest `main`, preserved the existing W2/W4 history, added the W3 sections and reran the full suite. The merged tree passed all tests after that integration.

| Check | Result | Evidence |
|---|---|---|
| Focused conversation/read tests | 12 passed, 0 failures, 0 errors | [focused log](./logs/D_W3_focused_tests_20261204.txt) |
| Full Maven regression | 81 passed, 0 failures, 0 errors, `BUILD SUCCESS` | [full log](./logs/D_W3_full_regression_20261204.txt) |
| D-07 repeated five times | 2/2 cases passed on every run | [repeat log](./logs/D_W3_concurrency_repeats_20261204.txt) |
| Production code changes | None | The supplementary change is the D-07 test and evidence record. |

#### Reflection and the decision I can defend

**Question:** should unread state be a mutable counter or a per-participant monotonic marker? I chose the marker because it directly expresses “I have read through message X”, naturally handles duplicate or stale acknowledgements and lets the unread count exclude my own messages. A counter would need separate rules for replay, reordering and history loading, and those rules would be easier to get wrong.

This also clarified the difference between *loading* and *confirmation*. Loading older history is a read of the transcript, not a statement that I have read every message. Confirmation is an explicit, authenticated advance of a cursor. Keeping those actions separate is the main design decision I would defend in review.

The weak point in the original evidence was concurrency. I did not hide it; I added a focused test and kept the remaining limitation visible. Next time I would record the two lock orders and the test evidence at the same time as the implementation, rather than returning to add them after the main evidence record.

#### Facts I can offer A for the working presentation

1. **“Unread state is derived from one monotonic cursor per participant.”** Mingle stores `lastReadMessageId` for each `(connection, participant)` pair and counts only other-sender messages above that marker. Source: [ChatService.java:100-105](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L100-L105), [ConversationReadState.java:5-30](../../../src/main/java/com/example/thematicfriend/chat/ConversationReadState.java#L5-L30); test: [ConversationReadStateTests.java:84-103](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L84-L103).
2. **“History is a strict ID-cursor page capped at 100 messages.”** The 101st probe distinguishes a full page from the end of history, and the browser merges older pages and polling results by ID rather than timestamp. Source: [ChatService.java:70-80](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L70-L80); tests: [ConversationReadStateTests.java:105-140](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L105-L140), [ConversationReadStateTests.java:188-223](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L188-L223).
3. **“Read confirmation is participant-scoped, monotonic and safe under both send/acknowledgement orders.”** Repeated old acknowledgements cannot move the marker backwards, and D-07 verifies that a concurrently arriving message remains unread in both forced transaction orders. Source: [ChatService.java:83-99](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L83-L99); tests: [ConversationReadStateTests.java:143-186](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L143-L186), [ConversationReadStateTests.java:313-384](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L313-L384).

**One limitation:** the concurrency check runs in one JVM against in-memory H2; it is not a multi-node or load test, and browser acknowledgement depends on visibility and scroll position.

**Suggested visual:** use the three-row interface table and the nine-step read sequence. A compact diagram can show three lanes — polling (`after`), older history (`before`) and acknowledgement (`throughMessageId`) — with the persistent read marker drawn separately from the browser cursor.

## 2. How I set the W5 decision rules

1. **A saved message is not the same as a confirmed receipt.** The server may save a message while the browser loses the response. The correct product state is therefore “delivery unconfirmed”, not “not sent”.
2. **Retry must reuse the logical message identity.** I required the same `clientMessageId` and the same returned server message ID on both POST attempts. Matching text alone was not enough.
3. **A confirmed bubble must not regress.** For the late-failure case, I required the probe order `poll_confirmed_before_failure` → `successful_response_hidden`, followed by a message state that stayed confirmed.
4. **Both sides and both refreshes must agree.** I counted the specific message ID on the sender's and recipient's refreshed pages. I did not accept a single-page screenshot as proof.
5. **Irreversible boundary tests need a dedicated relationship.** I used conversation 2 for ending contact and kept the main chat case on conversation 1.
6. **Instrumentation failure is not product failure.** I separated a false assertion in the test harness from an actual candidate defect and required a corrected rerun before writing PASS.
7. **Evidence must match the candidate.** I checked that the local JAR SHA-256 exactly matched A's published candidate before using the browser results.

## 3. Candidate and execution environment

| Item | My recorded value |
| --- | --- |
| Release commit | `85a03f96e7c13937663762473070c5bcc7b0c6a9` |
| Application tree | `72fd3fcef18b27dffe599b228f5f6e6a471364cc` |
| Local JAR SHA-256 | `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273` |
| A's published JAR SHA-256 | `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273` — exact match |
| Build | `sh ./mvnw -B -ntp package`: 79 passed, 0 failed, 0 errors, 0 skipped |
| Runtime | OpenJDK 21.0.13.1; macOS 26.3.1 arm64; Chrome 158.0.8127.37; Node.js 24.20.0 |
| Data and UI | Fresh disposable H2 database; `demo` profile; English enforced; loopback port `127.0.0.1:18080` |

## 4. My W5 acceptance results

| ID | What I checked | My observed result | My decision | Evidence |
| --- | --- | --- | --- | --- |
| D5-01 | Successful save with the browser response deliberately lost; I then used the visible Retry button with the mouse. | Client ID `56cc716e-dc86-469c-8104-3d1630289ed3` and server ID `11` were identical across both POSTs, both returned `200`, and each participant saw the specific message once after refresh. | **PASS.** The Retry action recovered the same logical message without a duplicate. | [Summary](./logs/D_W5_retry_mouse.json) · [Before](./images/D_W5_retry_mouse_before.png) · [Sender after](./images/D_W5_retry_mouse_after.png) · [Recipient](./images/D_W5_retry_mouse_recipient.png) |
| D5-02 | I kept a text draft, sent a sticker, focused Retry with Tab and activated it with Enter. | Client ID `cfa12f40-caf0-483c-9c88-b2915e7b4136` and server ID `12` matched; the text draft remained after Retry; the sticker count increased from `0` to `1` on both refreshed pages. | **PASS.** Keyboard Retry reuses the same send identity and does not consume the unrelated text draft. | [Summary](./logs/D_W5_retry_keyboard.json) · [Focused Retry](./images/D_W5_retry_keyboard_before.png) · [Draft retained](./images/D_W5_retry_keyboard_draft_retained.png) · [After](./images/D_W5_retry_keyboard_after.png) · [Recipient](./images/D_W5_retry_keyboard_recipient.png) |
| D5-03 | I made polling confirm the saved message before a simulated late failure arrived. | The probe recorded `poll_confirmed_before_failure` before `successful_response_hidden`; client ID `f6184642-3a10-46bd-a550-aa9d615fac37` and server ID `13` matched; no pending bubble remained and the UI showed “Message sent”. | **PASS.** Once the bubble is confirmed through polling, the later failure does not turn it back into a failed message. | [Summary](./logs/D_W5_poll_first.json) · [Confirmed state](./images/D_W5_poll_first.png) · [Recipient](./images/D_W5_poll_first_recipient.png) |
| D5-04 | I ended a dedicated contact relationship and tried both reading and sending afterwards. | Conversation 2 was readable by both participants before the action. Afterwards, reads and authenticated sends returned `403` for both, and neither Messages page exposed the old entrance. | **PASS.** Ending contact closes the shared chat boundary for both sides. | [Summary](./logs/D_W5_end_contact.json) · [Read denied](./images/D_W5_end_contact_read_denied.png) · [D page](./images/D_W5_end_contact_demo_zhou.png) · [C page](./images/D_W5_end_contact_demo_chen.png) |
| D5-05 | I reviewed C's account/session and chat-eligibility explanation against the candidate code and a rerun. | Wrong current password was rejected; the submitting session was signed out; another existing session remained; old-password login failed; new-password login succeeded; restart retained the new password. | **PASS with follow-up.** C's technical claim is correct, but C should explicitly say that a password change does not revoke other sessions or close existing chats. | [C record](https://github.com/hansu650/thematic-friend-finder/blob/0e54ec6/code/thematic-friend/docs/progress/final/C_evidence_and_review.md) · [Rerun](./logs/D_W5_C_review_run.txt) |

## 5. What I understood

My main lesson was that **data correctness and interface honesty are different acceptance questions**. The idempotent backend can prevent duplicate rows, but the user still needs an accurate message state and a real Retry control. A green database test alone would not have proved that the experience was understandable or recoverable.

I also learned that evidence needs a **causal chain**, not just a final screenshot. For D5-01 and D5-02, the useful proof was the repeated client ID, the returned server ID, the visible UI state and the one-message count after refresh. For D5-03, the meaningful fact was the order of events: polling confirmed first, then the simulated failure arrived.

The boundary work changed how I think about destructive tests. Ending a relationship is not reversible in the product, so I treated it as a dedicated scenario instead of using the main demonstration relationship. This reduced collateral damage and left the other chat evidence reusable.

The W3 supplement also clarified why the read-state design matters. Mingle stores a monotonic `lastReadMessageId` per connection and participant, derives unread messages from the other participant's messages above that marker, and cannot let a stale acknowledgement move the marker backwards. D-07 checks both acknowledgement-first and send-first lock orders, but it runs in one JVM against in-memory H2; I do not extend that result to multiple application nodes or load conditions.

Finally, I saw why test tooling itself needs review. My first D5-03 assertion looked for a server ID on an event that intentionally stored only the client ID and mode. That produced a false `0 !== 1` result even though the application had already shown the required poll-first order. I did not record a product defect; I corrected the evidence runner, reran all three chat cases on a fresh database and then accepted the result.

## 6. Problems, retests and next owners

| Event | What I found | What I changed or decided | Retest / next owner |
| --- | --- | --- | --- |
| W2 account mismatch | PRs #4/#7 were uploaded by `Milkwort-father`, not my account. | I limited my claim to the research scope and do not present those Git operations as mine. | No reconstruction is available; the limitation remains explicit. |
| D5-03 false assertion | The runner read a missing `serverMessageId` from the late-failure event and reported a false count mismatch. | I treated this as an instrumentation defect, used the earlier `post_response` record and waited for the DOM row. | All D5-01–D5-03 cases were rerun on a fresh database and passed; the candidate code did not change. |
| Missing build-log attachment | The integration review found that `D_W5_build.log` was present locally but ignored by the repository's `*.log` rule, so it was absent from the PR tree. | I am attaching the original build log with an explicit force-add; I am not replacing it with a new run. | Build-log evidence is attached in the revised PR; identity and 79-test statements remain traceable. |
| C documentation gap | C proved current-session logout and a retained second session but did not state the boundary for other sessions and existing chats. | I requested a short clarification; I did not ask for a product change. | C response pending. |
| Independent review gap | My execution and review cannot substitute for E's independent review. | I kept E's review as PENDING and did not move the PR to Ready. | E Wu Zhuoda must record date, scope, result and reason; then A can integrate. |

## 7. Peer review and hand-in

- I reviewed C's password-change/session rule against `AccountController`, `SecurityConfig`, `ConnectionService`, C's W5 record and the account acceptance rerun.
- My concrete opinion: changing a password signs out only the submitting session; other active sessions and existing chats remain valid because chat eligibility is based on authentication and an active connection, not password age.
- C's response: pending.
- E Wu Zhuoda's review of my work: pending.
- My submission decision: the W5 evidence is ready for review within the stated localhost scope; it is not a claim that messages can never be lost under every network condition.
- Historical hand-in: W2 evidence was submitted in merged PR [#36](https://github.com/hansu650/thematic-friend-finder/pull/36); the W3 supplement and D-07 test were merged through PR [#40](https://github.com/hansu650/thematic-friend-finder/pull/40) and its first-person revision PR [#47](https://github.com/hansu650/thematic-friend-finder/pull/47).
- Current hand-in: W5 is submitted in PR [#48](https://github.com/hansu650/thematic-friend-finder/pull/48), with no application-code changes.

| Hand-in item | Status | Next owner |
| --- | --- | --- |
| Candidate identity and JAR match | PASS | No further action unless the candidate changes |
| D5-01–D5-04 technical acceptance | PASS for the controlled local test | A may cite the result with the stated limits |
| D5-05 review of C | PASS; C response pending | C |
| Evidence links and artefacts | PASS; the original build log is force-added to resolve the ignored-file gap | E to review |
| Independent peer review | PENDING | E Wu Zhuoda |
| Ready / merge decision | NOT REQUESTED | A after E's review |

## 8. Evidence index

- [Mouse Retry summary](./logs/D_W5_retry_mouse.json): saved response lost, mouse Retry, same identity and one message per participant.
- [Keyboard Retry summary](./logs/D_W5_retry_keyboard.json): retained draft, keyboard Retry and one sticker message per participant.
- [Poll-first summary](./logs/D_W5_poll_first.json): poll confirmation before late failure; confirmed state did not regress.
- [End-contact summary](./logs/D_W5_end_contact.json): dedicated relationship closed; both read and send returned `403`.
- [Combined chat result](./logs/D_W5_chat_retry_summary.json): final run on the fresh acceptance database.
- [Retry runner](./logs/D_W5_retry_runner.cjs): reproducible controlled browser check; no password is stored.
- [End-contact runner](./logs/D_W5_end_contact_runner.cjs): reproducible dedicated-relationship check.
- [Build log](./logs/D_W5_build.log): original 79-test run and exact candidate identity; force-added because `*.log` is ignored by the repository.
- [W3 focused tests](./logs/D_W3_focused_tests_20261204.txt): focused read-state and D-07 results.
- [W3 full regression](./logs/D_W3_full_regression_20261204.txt): 81-test regression output.
- [W3 concurrency repeats](./logs/D_W3_concurrency_repeats_20261204.txt): repeated D-07 transaction-order results.
- [Identity and environment](./logs/D_W5_identity_and_environment.txt): commits, JAR SHA-256 and runtime versions.
- [C account-review rerun](./logs/D_W5_C_review_run.txt): same-candidate session evidence.

The screenshots are automated captures from a fictional local database. They contain no credentials, private data or student IDs.

## Integration note

A's 4 December merge preserved my W2/W3 record from PR #40 and flagged that the original W5 build log was missing from the PR tree. I checked the cause: the repository ignores `*.log`, so the file existed locally but had not been tracked. I am attaching that original file explicitly rather than representing a new run as the original evidence.

## Tool note

AI tools assisted with browser automation and drafting; I determined the acceptance scope, reviewed the evidence and approved all final judgements.
