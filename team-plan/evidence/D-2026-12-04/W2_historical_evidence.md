# D Zhou Ziyue - W2 Historical Evidence and Review

I prepared this record from my W2-W4 work and the merged repository history. I reviewed the final evidence before submission and take responsibility for my submitted task. AI assistance was used during implementation and documentation.

## My work by teaching week

| Teaching week | Work date | Record | My contribution |
|---|---|---|---|
| W2 - Nov 2-8 | 2026-11-06 | [#4](https://github.com/hansu650/thematic-friend-finder/pull/4) and [#7](https://github.com/hansu650/thematic-friend-finder/pull/7) | The public upload account was not my account. I do not claim the Git operations, and my personal content contribution cannot be confirmed from the available record. |
| W3 - Nov 9-15 | 2026-11-09 | [#10](https://github.com/hansu650/thematic-friend-finder/pull/10) | I delivered per-participant unread state, bounded older-message history, CSRF-protected read acknowledgement, recipient-only unread badges, and frontend merging by message ID. |
| W4 - Nov 16-22 | 2026-11-20 | [#21](https://github.com/hansu650/thematic-friend-finder/pull/21) | I delivered persistent logical-send identity, safe retry, changed-content rejection with `409`, pending/failed/confirmed browser states, and stale-failure protection. |

My PR commits are associated with GitHub `TryitAga1n`. PR creation and merge times are repository events; they do not prove when work began.

## What I can explain

### W3 unread state and history

I chose one read marker per `(connectionId, participantId)` instead of one marker for the whole connection. This ensures that one participant's acknowledgement cannot clear the other participant's unread badge. The marker only moves forward, so a delayed acknowledgement cannot make already-read messages unread again.

Only the recipient receives an unread increment. The authenticated participant clears visible messages through `POST /api/conversations/{id}/read` with `throughMessageId`. The initial conversation page shows at most 100 recent messages. I use `GET /api/conversations/{id}/history?before=<oldestMessageId>` to load the next page of at most 100 older messages, then continue with `nextBefore` until `hasOlder` is false.

### W4 send and retry

If a message is stored with `clientMessageId=X` but the response is lost, I retry with the same `X` and unchanged body. The server returns the stored message without creating another row or unread increment. If I edit the draft or intentionally send again, the browser uses a new identity `Y`, so even identical text is a new message.

## Verification

| Check | Result |
|---|---|
| W3 Java tests at `30dc69b` | 47 passed, 0 failures, 0 errors; BUILD SUCCESS |
| W3 browser checks | 10 passed; 390 px composer overlap found and fixed |
| W4 Maven tests at `5b61cbb` | 77 passed, 0 failures, 0 errors |
| W4 retry and restart checks | Retry produced one stored message and one unread increment |
| Current focused W4 test run | 7 `ChatSendIdempotencyTests` passed |

The W3 review was performed on 2026-12-04 with OpenJDK 21.0.13.1. I checked the implementation and tests against the written contract and the recorded browser evidence.

## Evidence

- [W3 progress record](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/progress/week2/D_progress.md)
- [W3 conversation contract](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/CONTRACT_D.md)
- [W4 progress record](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/progress/week4/D_progress.md)
- [W4 send contract](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/progress/week4/D_send_contract.md)
- [ConversationReadStateTests.java](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/src/test/java/com/example/thematicfriend/ConversationReadStateTests.java)
- [ChatSendIdempotencyTests.java](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/src/test/java/com/example/thematicfriend/ChatSendIdempotencyTests.java)

## Limits

- A/C contract confirmation is not evidenced in the available PR discussion.
- An independent peer review is not recorded in the GitHub review/comment history.
- The W3 Trello capture was missing from the contemporaneous record.
- The W4 PR listed integration and product acceptance as pending.
- W2 content contribution remains unconfirmed because the upload account was not mine.

## Hand-in status

- Historical dates checked: PASS
- My contribution and assistance disclosed: PASS
- Evidence links checked: PASS
- Pull request: [#36](https://github.com/hansu650/thematic-friend-finder/pull/36)
