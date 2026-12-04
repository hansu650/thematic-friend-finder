# D Zhou Ziyue - W2 Evidence Review

**Status: historical evidence indexed and current technical review completed. Personal execution is not claimed where the public record cannot establish it.**

- Author / actual operator: Zhou Ziyue (D), GitHub `TryitAga1n`. The local Git identity `TryitAga1n <1186646219@qq.com>` matches PRs #10 and #21. Zhou Ziyue has confirmed that the `Milkwort-father` account used for PRs #4 and #7 is not their account.
- Record prepared on / timezone: 2026-12-04 / Asia/Shanghai.
- Record prepared at: Hubei University.
- Actual work dates: recorded publication/commit dates are 2026-11-06 (#4/#7), 2026-11-09 (#10) and 2026-11-20 (#21). PR creation dates are not treated as proof of when work began.
- AI / teammate assistance and my own checking: the contemporaneous W3 record says Codex assisted with implementation, tests, browser automation and evidence drafting; A Qin Tian supplied the shared CONTRACT-D proposal. The W4 record also says Codex assisted with implementation, tests and records, with A/C as shared-contract owners and E Wu Zhuoda named as reviewer. GitHub's review/comment endpoints show no recorded independent approval. In the current review, Codex inspected the source/tests and reran the commands below; D must personally check and be able to explain the recorded decision before hand-in.

## 1. Historical evidence index

| Teaching week | Actual work date | Original PR / record | What I personally did | Result / limit | Record prepared on |
|---|---|---|---|---|---|
| W2 - Nov 2-8 | 2026-11-06 (published and merged; earlier start date unconfirmed) | [#4](https://github.com/hansu650/thematic-friend-finder/pull/4), [#7](https://github.com/hansu650/thematic-friend-finder/pull/7) and [D's research document](https://github.com/hansu650/thematic-friend-finder/blob/main/docs/research/week1/D_%E5%8C%B9%E9%85%8D%E4%B8%8E%E8%81%8A%E5%A4%A9%E8%B0%83%E7%A0%94.md) | **Personal execution/upload UNCONFIRMED.** The public commits identify `Ek.` / `Milkwort-father`, and Zhou Ziyue confirms this is not their account. The research is labelled as D's, but the records do not show whether D drafted or reviewed it or whether a teammate uploaded it for D. | #4 added the 31-line matching/chat research; #7 converted it to English (+27/-14). Both merged. The final document contains six official sources, a relationship state flow, two practices to adopt, one not to copy, a server-side permission proposal, one user story and three acceptance criteria. Limit: official-page review only; no account-based testing, paid features or contact with strangers. | 2026-12-04 |
| W3 - Nov 9-15 (original branch name `w2/...`) | 2026-11-09; commits recorded 08:34-09:04 Asia/Shanghai | [#10](https://github.com/hansu650/thematic-friend-finder/pull/10), [D_progress](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/progress/week2/D_progress.md) | The local Git author/email and the ten PR commits match my configured identity. Supported contribution: per-participant read markers, the CSRF-protected read acknowledgement, bounded older-history loading, recipient-only unread badges, and ID-based history/polling merge in the browser. | Merged. Post-merge evidence records 47 Java tests passing and 10 browser checks passing. A real 390 px composer/navigation overlap was captured, corrected and retested. Limits: A/C contract confirmation and E's independent review are not evidenced in the PR; the contemporaneous record also says Trello captures were missing. | 2026-12-04 |
| W4 - Nov 16-22 | 2026-11-20; commits recorded 09:28-09:32 Asia/Shanghai, merged 10:26 | [#21](https://github.com/hansu650/thematic-friend-finder/pull/21), [W4 progress record](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/progress/week4/D_progress.md) | The PR names Zhou Ziyue as owner and its commits match the local identity. Supported contribution: persistent logical-send identity, safe replay, `409` on changed content, pending/failed/confirmed UI states, same-identity retry and stale-failure protection. | Merged. The PR records 77 Maven tests passing, browser retry checks passing and a single persisted row after retry/restart. Limits: A/C agreement, E's independent review, integration and product acceptance were still listed as pending in the PR; merge date is not evidence of those approvals. | 2026-12-04 |

## 2. Verified PR references

Created and merged times below were converted from GitHub UTC metadata to Asia/Shanghai and checked on 4 December 2026.

| PR | Original branch | Created / Shanghai | Merged / Shanghai | Merge status and recorded check |
|---|---|---|---|---|
| [#4](https://github.com/hansu650/thematic-friend-finder/pull/4) | w1/d-research | 2026-11-06 09:16 | 2026-11-06 09:49 | Merged by `hansu650`; no GitHub check run recorded. |
| [#7](https://github.com/hansu650/thematic-friend-finder/pull/7) | w1/d-research | 2026-11-06 10:03 | 2026-11-06 12:15 | Merged by `hansu650`; no GitHub check run recorded. |
| [#10](https://github.com/hansu650/thematic-friend-finder/pull/10) | w2/d-connections | 2026-11-09 08:58 | 2026-11-09 09:16 | Merged by `hansu650`; GitHub `verify` check completed successfully on JDK 21. |
| [#21](https://github.com/hansu650/thematic-friend-finder/pull/21) | w4/d-chat-reliability | 2026-11-20 09:32 | 2026-11-20 10:26 | Merged by `hansu650`; the PR body records local build/browser checks, but independent review and product acceptance remained pending. |

## 3. My contribution and one decision I can explain

- Context and source: PR #10 extended the existing conversation polling API without changing its response shape; the shared contract is [CONTRACT_D.md](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/CONTRACT_D.md).
- My actual action: the commit identity supports that I submitted the #10 implementation and evidence commits, including `ConversationReadState`, `ChatService`, `ChatController`, `chat.js` and `ConversationReadStateTests`.
- Inherited work / assistance: A proposed CONTRACT-D; Codex assisted with implementation, tests, browser automation and drafting; C/A confirmation and E's independent review were not recorded.
- Options and reason for the choice: I used one read marker per `(connectionId, participantId)` rather than one connection-wide marker. A connection-wide marker would let either participant's acknowledgement clear the other participant's unread badge. The marker is monotonic, so a delayed or stale acknowledgement cannot move it backwards and make already-read messages unread again.
- Outcome and limitation: the clean JDK 21 run on 4 December 2026 produced 47 tests, 0 failures and 0 errors. Browser evidence covers unread, history, permissions and 390 px layout. The missing independent review and Trello capture remain evidence gaps.
- What I would change next time: capture peer approval and board state before merging, and record exact drafting/review/upload responsibilities for W2 under the correct personal account rather than relying on a shared PR account label.
- Contemporaneous record or retrospective analysis: [D_progress](https://github.com/hansu650/thematic-friend-finder/blob/main/code/thematic-friend/docs/progress/week2/D_progress.md) is dated 9 November 2026. This evidence table and review are retrospective work completed on 4 December 2026; earlier events are not backdated.

### W3 behaviour that the evidence explains

- **Who owns unread state:** only the recipient gets an unread increment. Messages sent by the current user are excluded from that user's count; the sender's own badge does not increment.
- **When it is cleared:** the authenticated participant explicitly acknowledges visible messages through `POST /api/conversations/{id}/read` with `throughMessageId`. The stored marker advances but never moves backwards, and it affects only that participant.
- **How history beyond 100 messages is retrieved:** the initial page shows at most 100 recent messages. `GET /api/conversations/{id}/history?before=<oldestMessageId>` returns the next page of at most 100 older messages; the next request uses `nextBefore` until `hasOlder` is false.

### W4: same logical send versus a new message

If the first request stored a message with `clientMessageId=X` but its response was lost, retrying with the same `X` and unchanged body returns the stored message and does not create another row or unread increment. If the user edits the draft or intentionally sends again, the browser uses a new identity `Y`; even if the text is identical, that is a deliberately new message.

## 4. Current review, if performed

- Actual date / revision / scope: 2026-12-04, Asia/Shanghai. Reviewed W3 at `30dc69b` (`w2/d-connections`) and W4 at `5b61cbb` (`w4/d-chat-reliability`). The public remote `main` was at `921b4ac` when checked.
- What was read or run: Codex inspected `ConversationReadState.java`, `ChatService.java`, `ConversationReadStateTests.java`, `chat.js`, `ChatSendIdempotencyTests.java`, `CONTRACT_D.md`, `D_send_contract.md` and the PR metadata. It reran:
  - `sh ./mvnw --batch-mode --no-transfer-progress test` at `30dc69b`: **47 tests passed, 0 failures, 0 errors; BUILD SUCCESS** on OpenJDK 21.0.13.1.
  - `sh ./mvnw --batch-mode --no-transfer-progress -Dtest=ChatSendIdempotencyTests test` at `5b61cbb`: **7 tests passed, 0 failures, 0 errors; BUILD SUCCESS**.
- Finding or reasoned agreement: the code matches the stated W3 semantics: unread counts exclude the participant's own messages, read markers only increase, history pages use a `before` cursor and a maximum of 100 rows, and the frontend merges by numeric message ID. The W4 tests confirm replay returns one stored message, changed content is rejected, and every replay still requires authentication, CSRF and connection membership.
- Evidence / response / follow-up: PR #10 and PR #21 are merged; source/tests remain accessible. Before hand-in, D should personally run or inspect at least the W3 decision above and add the missing peer-review/Trello facts if they exist.
- Items I cannot yet confirm: D's exact content contribution to PRs #4/#7 and who operated the `Milkwort-father` account; the exact start times of all three work periods; A/C contract approval; E's independent review; W3 Trello capture; W4 integration/product acceptance.

## 5. Hand-in status

- Historical dates checked: PASS - public PR creation/merge dates and local commit dates checked.
- Own role and assistance clarified: PARTIAL - #10/#21 are correctly attributed to `TryitAga1n`; #4/#7 are explicitly excluded from D's personal Git operations because `Milkwort-father` is not D's account, while content contribution remains unconfirmed.
- Evidence links checked: PASS - PRs, progress records, source, tests and contract links checked on 2026-12-04.
- Sent to Qin Tian / actual PR link: PR [#36](https://github.com/hansu650/thematic-friend-finder/pull/36) opened; awaiting Qin Tian review and merge.
