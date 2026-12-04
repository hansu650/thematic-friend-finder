# D Zhou Ziyue — W3 evidence review and integration supplement

Prepared **4 December 2026, Asia/Shanghai**. This is my W3 submission record. I completed the historical W3 implementation and verification independently. This supplement rechecks the pinned source, explains the three conversation interfaces, records the boundary decisions I made and adds a focused concurrency test for the remaining risk.

**Status: first-person revision submitted for follow-up review in PR #47 on 4 December 2026; the earlier version was merged in PR #40.** This document does not replace W5 human acceptance or W6 personal reflection, recording and submission.

AI assistance: I used AI only to help organise this supplementary record and check its wording; the W3 work, source interpretation and final decisions below are mine.

| Evidence identity | Value |
|---|---|
| Historical W3 source | [PR #10](https://github.com/hansu650/thematic-friend-finder/pull/10), branch `w2/d-connections`, merged 9 November 2026 |
| Source checkpoint inspected | `921b4acb6fad14fdcf26445321dcb2544b62a888` |
| Current integration base | `20b6b9baa3c86a327d4095409113aa796d54e91d` |
| Supplement submission | First-person revision in [PR #47](https://github.com/hansu650/thematic-friend-finder/pull/47); earlier version merged in [PR #40](https://github.com/hansu650/thematic-friend-finder/pull/40) |
| Environment | macOS, Temurin Java `21.0.13.1+2`, Maven Wrapper `3.10.0`, Spring Boot `4.1.2`, H2 `2.4.240` |
| Test data | Disposable in-memory H2 databases and fictional accounts |
| Focused evidence | [12-test log](./logs/D_W3_focused_tests_20261204.txt) |
| Full evidence | [81-test regression log](./logs/D_W3_full_regression_20261204.txt) |
| Concurrency repeat evidence | [five-run log](./logs/D_W3_concurrency_repeats_20261204.txt) |

## 1. What I was responsible for

| Scope | What I completed | Evidence and limit |
|---|---|---|
| Unread state | I implemented one monotonic read marker per connection and participant. A participant's own messages do not count as unread for that participant. | [ConversationReadState.java](../../../src/main/java/com/example/thematicfriend/chat/ConversationReadState.java) and D-01. |
| Read acknowledgement | I implemented the CSRF-protected read route. A successful acknowledgement advances only the signed-in participant's marker and never moves it backwards. | [ChatService.java:83-99](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L83-L99) and D-02/D-07. |
| Older history | I implemented a bounded `before` cursor. The server returns at most 100 older messages, reports whether another page exists and supplies the next cursor. | [ChatService.java:70-81](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L70-L81) and D-03. |
| Browser integration | I merged polling and older-history results by numeric message ID and acknowledged messages only when the page was visible and at the bottom. | [chat.js:124-198](../../../src/main/resources/static/js/chat.js#L124-L198) and [chat.js:310-340](../../../src/main/resources/static/js/chat.js#L310-L340). |
| Verification | I checked the source, mapped the existing tests to the contract and added D-07 for concurrent send/acknowledgement. | D-07; focused and full logs above. |

The historical record is [D_progress.md](../week2/D_progress.md). The historical W3 implementation, tests and browser verification are mine. A Qin Tian supplied the shared `CONTRACT-D` proposal, and I used it as the design input. I do not claim A/C's final contract approval, E Wu Zhuoda's independent review or missing Trello captures.

My other historical evidence remains separate: W2 account/upload evidence for PRs #4/#7 is still unconfirmed, and W4's retry implementation is recorded in PR #21. Those records do not change my W3 ownership statement.

## 2. The three-interface contract I checked

All three routes derive the actor from the signed-in session. None accepts an actor ID from the request.

| Interface | Input and precondition | What it returns | State change and scope |
|---|---|---|---|
| `GET /api/conversations/{id}/messages?after={messageId}` | `id` identifies the connection; `after` defaults to `0`; the caller must be a participant in an active, unblocked connection. A negative cursor is rejected. | Up to 100 later messages in ascending ID order. Each item contains `id`, `body`, `time`, `mine` and, only for the caller's own message, `clientMessageId`. | No persistent state change. `after` is a polling cursor, not the read marker. |
| `GET /api/conversations/{id}/history?before={messageId}` | `id` identifies the connection; `before` is required and positive; the same participant/connection checks apply. | `{messages, hasOlder, nextBefore}`. Messages have IDs strictly below `before`, appear in ascending order and number at most 100. An empty valid page returns `[]`, `false` and `null`. | No read-state change and no polling-cursor change. Loading history only changes what the browser has loaded. |
| `POST /api/conversations/{id}/read` with `throughMessageId={messageId}` | The POST must carry a valid CSRF token. The message must belong to the same connection. The same participant/connection checks apply. | `{lastReadMessageId, unreadCount}`. The stored marker can be higher than the submitted value if an earlier request already advanced it. | Creates or updates exactly one row for the authenticated participant in this connection. The marker is monotonic and does not change another participant's row. |

Two details matter to my interpretation:

1. The initial page uses `read(..., null)` to show the latest 100 messages. The polling endpoint defaults to `after=0`, which starts from the oldest rows and pages forward; the normal browser flow starts from the latest rendered cursor instead.
2. `after`, `before` and `throughMessageId` are different cursors. `after` controls what polling fetches, `before` controls which older page is loaded, and `throughMessageId` is the only value that changes the persistent read state.

## 3. How I traced the read sequence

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

## 4. Boundary checks and the decisions I made

| Boundary or question | My check | Test evidence | My judgement |
|---|---|---|---|
| Empty history | A connection with no messages returns an empty page with `hasOlder=false` and `nextBefore=null`. | D-03 covers 0 messages. | Empty data is a valid page, not an error. |
| 100-message boundary | A page must stop at 100 rows and the next request must not duplicate the boundary message. | D-03 covers 1, 100 and 250 messages and compares the reconstructed older sequence with the sent IDs. | The 101-row probe is necessary to distinguish “exactly full” from “another page exists”. |
| Duplicate or stale acknowledgement | Submitting an earlier message after the marker has advanced must leave the marker unchanged. | D-02 repeats an old acknowledgement after a newer message arrives and verifies that unread remains `1`. | A delayed request must be idempotent, not destructive. |
| New message during acknowledgement | A message committed during acknowledgement of an older message must remain unread. | D-07 runs acknowledgement-first and send-first with two real transactions and verifies the marker and unread count in both orders. | The pair lock plus monotonic marker gives the correct result in both interleavings. |
| History and polling overlap | Equal timestamps must not decide ordering; the browser must merge by ID. | D-04 uses 250 equal-timestamp messages and the browser check sends a new message during history review. | The database ID is the ordering key; timestamps are display data only. |
| Account, conversation and session isolation | The actor must come from the session; a cross-conversation message must be rejected; the unique row must be keyed by connection and participant. | D-05 covers anonymous, outsider, blocked, ended, cross-conversation and missing-CSRF requests. | I must not infer ownership from a route parameter or PR label. |

### The test gap I found and closed

D-02 proved the sequential case: acknowledge an older message, receive a newer one, then acknowledge the newer ID. It did **not** create a real overlap between send and acknowledgement. I therefore added D-07 as a parameterized test with two worker threads and two transactions:

- Acknowledgement holds the pair lock first; send waits and commits afterwards.
- Send holds the pair lock first; acknowledgement waits and then calculates unread.
- In both orders the marker remains at the old ID, the new message stays unread, a repeated old acknowledgement remains a no-op and acknowledging the new ID clears the count.

The test is at [ConversationReadStateTests.java:313-384](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L313-L384). I also repeated the two cases five times; all five runs returned 2/2 passing.

The limitation is scope, not correctness: D-07 uses one JVM and in-memory H2, so it is not a multi-node stress test. The browser acknowledgement also depends on visibility and scroll position, so it is not a guarantee that every rendered message has been visually read by a human.

## 5. What I actually checked and what happened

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

## 6. Reflection and the decision I can defend

**Question:** should unread state be a mutable counter or a per-participant monotonic marker? I chose the marker because it directly expresses “I have read through message X”, naturally handles duplicate or stale acknowledgements and lets the unread count exclude my own messages. A counter would need separate rules for replay, reordering and history loading, and those rules would be easier to get wrong.

This also clarified the difference between *loading* and *confirmation*. Loading older history is a read of the transcript, not a statement that I have read every message. Confirmation is an explicit, authenticated advance of a cursor. Keeping those actions separate is the main design decision I would defend in review.

The weak point in the original evidence was concurrency. I did not hide it; I added a focused test and kept the remaining limitation visible. Next time I would record the two lock orders and the test evidence at the same time as the implementation, rather than returning to add them after the main evidence record.

## 7. Facts I can offer A for the working presentation

1. **“Unread state is derived from one monotonic cursor per participant.”** Mingle stores `lastReadMessageId` for each `(connection, participant)` pair and counts only other-sender messages above that marker. Source: [ChatService.java:100-105](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L100-L105), [ConversationReadState.java:5-30](../../../src/main/java/com/example/thematicfriend/chat/ConversationReadState.java#L5-L30); test: [ConversationReadStateTests.java:84-103](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L84-L103).
2. **“History is a strict ID-cursor page capped at 100 messages.”** The 101st probe distinguishes a full page from the end of history, and the browser merges older pages and polling results by ID rather than timestamp. Source: [ChatService.java:70-80](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L70-L80); tests: [ConversationReadStateTests.java:105-140](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L105-L140), [ConversationReadStateTests.java:188-223](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L188-L223).
3. **“Read confirmation is participant-scoped, monotonic and safe under both send/acknowledgement orders.”** Repeated old acknowledgements cannot move the marker backwards, and D-07 verifies that a concurrently arriving message remains unread in both forced transaction orders. Source: [ChatService.java:83-99](../../../src/main/java/com/example/thematicfriend/chat/ChatService.java#L83-L99); tests: [ConversationReadStateTests.java:143-186](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L143-L186), [ConversationReadStateTests.java:313-384](../../../src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L313-L384).

**One limitation:** the concurrency check runs in one JVM against in-memory H2; it is not a multi-node or load test, and browser acknowledgement depends on visibility and scroll position.

**Suggested visual:** use the three-row interface table and the nine-step read sequence. A compact diagram can show three lanes — polling (`after`), older history (`before`) and acknowledgement (`throughMessageId`) — with the persistent read marker drawn separately from the browser cursor.

## 8. Hand-in and remaining boundaries

- The earlier W3 evidence was merged in [#40](https://github.com/hansu650/thematic-friend-finder/pull/40); this first-person revision is submitted for follow-up review in [#47](https://github.com/hansu650/thematic-friend-finder/pull/47).
- The W3 source is [PR #10](https://github.com/hansu650/thematic-friend-finder/pull/10); the historical progress record is [D_progress.md](../week2/D_progress.md).
- A/C's final contract confirmation and E Wu Zhuoda's independent W3 review remain separate.
- W5 human acceptance, W6 personal reflection and the final video remain outside this W3 record.
- W2 personal execution/upload for PRs #4/#7 remains unconfirmed and is not upgraded by the W3 statement.
