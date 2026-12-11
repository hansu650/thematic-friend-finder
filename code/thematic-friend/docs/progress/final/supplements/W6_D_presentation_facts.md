# W6 D - Public Presentation Facts

Status: MEMBER-REVIEWED PUBLIC PRESENTATION RETURN - READY FOR REVIEW
Member: Zhou Ziyue
Review date and timezone: 2026-12-11 12:08 / Asia/Shanghai
Evidence revision: `696c0456099086e9dfe6c8c502a7a273dac5e5e8`

This return reviews existing W3 and W5 evidence only. It does not claim a new runtime test, an independent peer review or a presentation rehearsal. Personal reflection reports, student identifiers and submission receipts are intentionally excluded from this public repository.

## Presentation points

### 1. Retry preserves one logical message

**Problem checked:** A saved message can remain unconfirmed when the browser loses a successful response. A subsequent Retry could otherwise create a duplicate.

**Why this approach:** The client must resend the same logical message identity rather than treating Retry as a new message. The server can then return the existing message for the same identity.

**Result and evidence:** In controlled W5 checks, the mouse and keyboard paths reused the same `clientMessageId` and received the same server message ID. Both participants saw one message after refresh, and the keyboard case retained the unrelated text draft.

- [Mouse Retry summary](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/progress/final/logs/D_W5_retry_mouse.json)
- [Keyboard Retry summary](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/progress/final/logs/D_W5_retry_keyboard.json)

### 2. Ending contact closes the shared chat boundary

**Problem checked:** A closed relationship must not leave either participant able to read or send through the old conversation.

**Why this approach:** Chat access is checked against both the authenticated participant and the connection state. Closing the connection therefore applies the same boundary to both participants.

**Result and evidence:** After a dedicated test relationship was ended, authenticated reads and sends returned `403` for both participants. Neither Messages page exposed the old conversation entrance.

- [End-contact result](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/progress/final/logs/D_W5_end_contact.json)

### 3. Read state is participant-scoped and monotonic

**Problem checked:** One participant must not clear the other participant's unread state, and an older acknowledgement must not move a read marker backwards.

**Why this approach:** Each participant has a separate monotonic `lastReadMessageId` marker. Updating one participant's marker does not mutate the other participant's row.

**Result and evidence:** Focused tests cover separate participant markers, repeated older acknowledgements and both acknowledgement/send transaction orders.

- [Participant-scoped and repeated acknowledgement tests](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L143-L186)
- [Both acknowledgement/send transaction orders](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L313-L384)
- [Focused test log](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/progress/final/logs/D_W3_focused_tests_20261204.txt)

## English speaking script

> On the tested candidate, Retry keeps the same logical message identity. In mouse and keyboard checks, the repeated client ID and returned server ID stayed unchanged, and each participant saw one message after refresh. Ending a contact closes the chat for both people: authenticated reads and sends returned 403, and the old entrance disappeared. Read state is participant-scoped: each person has a monotonic last-read marker, so a stale acknowledgement cannot move it backwards or clear the other person's unread state. One limitation is scope: the 79-test result belongs to the W5 candidate, while the later 81-test run used a different revision. The concurrency check covered one JVM, in-memory H2 and controlled localhost conditions, not multiple nodes or every network condition.

Word count: 120 words.

## One limitation

The evidence is scoped to the cited revisions and a controlled local environment. The 79-test W5 build and the later 81-test W3 regression are different revisions and must not be presented as one test batch. The concurrency check used one JVM and in-memory H2; it does not establish multi-node, load or all-network behaviour.

## Contribution and public scope

- Reviewed the existing W3 and W5 records and selected the three presentation points above.
- Linked each point to existing repository evidence; no new runtime execution was needed because the evidence inputs did not change.
- E Wu Zhuoda's independent review of D remains `PENDING`; no review is claimed.
- C Tao Jiacheng's response to D remains `PENDING`; no response is claimed.
- Presentation rehearsal remains `NOT RUN`.
- Personal reflection reports, student identifiers, private coursework and submission receipts are not included.

## Submission check

- [x] Three presentation points include the problem checked, rationale, result and evidence.
- [x] One limitation states the revision and environment boundary.
- [x] The 79-test and 81-test runs are separated by revision.
- [x] The speaking script is 80-120 words and makes no multi-node or all-network claim.
- [x] All evidence links were opened successfully on 2026-12-11 / Asia/Shanghai.
- [x] The file contains public presentation material only.

## Integration note by A, 11 December 2026

This return was merged in [#64](https://github.com/hansu650/thematic-friend-finder/pull/64). I corrected the read-state source locators to the participant acknowledgement and two transaction-order cases actually discussed above. The presentation wording, member attribution and historical results are unchanged; no new local runtime execution or E/C personal review is claimed by this citation correction.
