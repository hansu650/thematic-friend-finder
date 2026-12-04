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

# W5 — Chat state, send retry and reliability verification

**Status: D5-01–D5-05 checks and review are complete for the stated local scope. Zhou Ziyue (D) approved the prepared D5-05 review for submission on 2026-12-04. Independent review by E Wu Zhuoda remains pending.**

- Author / requester: Zhou Ziyue (D), GitHub `TryitAga1n`.
- Actual operator: Codex performed the build, local startup, browser actions, probe exports and evidence capture on D's instruction. This is recorded as assisted technical execution, not as D's independent personal observation.
- Actual date / timezone: 2026-12-04 / Asia/Shanghai, approximately 09:15–09:23.
- AI / teammate assistance and own checking: Codex built and ran the candidate, operated the browser with Playwright, exported the controlled fault summaries and drafted this record. Zhou Ziyue (D) reviewed and approved the prepared result and D5-05 opinion for submission on 2026-12-04. E has not reviewed this W5 work; D approval is not presented as E's independent review.

## 1. Candidate and execution environment

- Release commit (40 characters): `85a03f96e7c13937663762473070c5bcc7b0c6a9`.
- Application tree: `72fd3fcef18b27dffe599b228f5f6e6a471364cc`.
- Source location / package: independent worktree at the exact release commit; application directory `code/thematic-friend`.
- Build: `sh ./mvnw -B -ntp package`; **79 tests passed, 0 failures, 0 errors, 0 skipped; BUILD SUCCESS**.
- Local JAR SHA-256: `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273`. This exactly matches A's published candidate JAR hash.
- Java / OS / browser / device: OpenJDK 21.0.13.1, macOS 26.3.1 arm64, Node.js 24.20.0 and headless Google Chrome 158.0.8127.37. No physical device or native mobile browser was used.
- Port and data directory: `127.0.0.1:18080`; disposable H2 directory `.local/final-d-acceptance-final` inside the independent candidate worktree.
- Launch settings: `demo` profile, `app.demo-conversations=true`, `TONGPIN_CHINESE_ENABLED=false`, English UI, fictional accounts only. No password, session cookie or token is included in this record.
- Initial state: fresh seeded database; `demo_zhou` and `demo_lin` used conversation 1 for D5-01–D5-03. The separate dedicated `demo_zhou`/`demo_chen` relationship in conversation 2 was used for the irreversible D5-04 check.

## 2. W5 checks

| ID | Scope | Actual outcome | Steps / command / exit code | Evidence link | Limit / follow-up |
| --- | --- | --- | --- | --- | --- |
| D5-01 | Saved successfully, browser response dropped | **PASS** | Installed the localhost probe, waited for READY, sent a unique fictional message, observed native **Retry**, clicked it with the mouse, and exported the summary. Both POSTs returned `200`; client ID `56cc716e-dc86-469c-8104-3d1630289ed3` and server message ID `11` were identical. After restoring and refreshing both pages, each participant saw that message ID exactly once. | [Summary](./logs/D_W5_retry_mouse.json) · [Before retry](./images/D_W5_retry_mouse_before.png) · [After refresh](./images/D_W5_retry_mouse_after.png) · [Recipient](./images/D_W5_retry_mouse_recipient.png) | Controlled localhost fault injection; not a production network guarantee. Browser actions were automated. |
| D5-02 | Keyboard Retry with a retained sticker draft | **PASS** | Refreshed and reinstalled the probe, kept a text draft, sent the “Sweet dreams” sticker, moved focus with Tab to the native Retry button and pressed Enter. Both POSTs reused client ID `cfa12f40-caf0-483c-9c88-b2915e7b4136` and server ID `12`; the text draft was still present after retry. After restoring and refreshing both pages, the specific message ID appeared once on each page and the selected sticker count increased from `0` to `1` for both participants. | [Summary](./logs/D_W5_retry_keyboard.json) · [Retry focused](./images/D_W5_retry_keyboard_before.png) · [Draft retained](./images/D_W5_retry_keyboard_draft_retained.png) · [After refresh](./images/D_W5_retry_keyboard_after.png) · [Recipient](./images/D_W5_retry_keyboard_recipient.png) | Refresh intentionally discards an unsent draft; this check does not claim draft persistence across a refresh. |
| D5-03 | Poll confirms before a late simulated failure | **PASS** | Used `arm("late")`, sent unique text and waited for the probe order `poll_confirmed_before_failure` → `successful_response_hidden`. Client ID `f6184642-3a10-46bd-a550-aa9d615fac37` and server ID `13` matched; the UI showed “Message sent”, no pending bubble remained, and the confirmed bubble did not regress to failed. Each participant saw the message once after refresh. | [Summary](./logs/D_W5_poll_first.json) · [Poll-first state](./images/D_W5_poll_first.png) · [Recipient](./images/D_W5_poll_first_recipient.png) | The required arrival order was observed; other polling timings and background-tab throttling were not covered. |
| D5-04 | Ending a dedicated contact relationship | **PASS** | Before ending, both participants opened conversation 2 with HTTP `200`. `demo_zhou` ended the dedicated relationship. Afterwards, direct reads returned `403` and authenticated API sends with valid CSRF tokens returned `403` for both participants. Neither Messages page exposed an old conversation-2 entrance. | [Summary](./logs/D_W5_end_contact.json) · [Read denied](./images/D_W5_end_contact_read_denied.png) · [D participant](./images/D_W5_end_contact_demo_zhou.png) · [C participant](./images/D_W5_end_contact_demo_chen.png) | The resulting relationship is permanently closed in the disposable database. No staff-participant chat path was tested. |
| D5-05 | Review C's account/session and chat-eligibility explanation | **PASS — review submitted with D approval; C response pending** | Read C's W5 record and account/session notes, inspected `AccountController`, `SecurityConfig` and `ConnectionService`, and reran C's account acceptance script against the same candidate JAR. The run reproduced wrong-current-password rejection, current-session logout, retained second session, failed old-password login, successful new-password login, restart persistence and forced-English behavior. | [C W5 record](https://github.com/hansu650/thematic-friend-finder/blob/0e54ec6/code/thematic-friend/docs/progress/final/C_evidence_and_review.md) · [Rerun log](./logs/D_W5_C_review_run.txt) | Concrete opinion: C should explicitly state that a password change does not revoke other active sessions or close existing chats; the submitting session is logged out, while chat eligibility remains tied to authentication and an active connection. C's response is pending. |

### D5-05 concrete review

C's account/session evidence is consistent with the candidate code and with this rerun. `AccountController.changePassword` logs out the submitting security context only after a successful change; the other existing browser session remains authenticated. Old-password login fails and new-password login succeeds. `ConnectionService.require` checks participant identity, active connection state and blocking state; password age is not part of chat eligibility.

**Requested clarification:** add one sentence to C's record stating that changing a password signs out the submitting session but does not revoke other sessions or close current chats. This is a documentation clarification, not a request to change the current product behavior.

## 3. Issues, decisions and retests

| ID | Observed issue / revision | Owner / decision | Changed revision | Retest operator / date / result | Evidence |
| --- | --- | --- | --- | --- | --- |
| H-01 | The first D5-03 runner version looked for `serverMessageId` on the probe's late-failure event, where the helper intentionally stores only the client ID and mode. The assertion therefore checked `undefined` and produced a false `0 !== 1` count message. The application had already logged the required poll-first order. | Codex / test-harness defect, not an application defect. Use the earlier `post_response` record as the authoritative saved-message ID and wait for the DOM row. | Evidence runner corrected in the same worktree; candidate code unchanged. | Codex, 2026-12-04: all D5-01–D5-03 cases rerun on a fresh database; all three PASS. | [Final summary](./logs/D_W5_chat_retry_summary.json) · [Runner](./logs/D_W5_retry_runner.cjs) |
| C-DOC-01 | C's text proves current-session logout and retained second sessions but does not explicitly say that other sessions and existing chats remain valid. | C / clarification requested; no code fix requested in the checked scope. | Pending C response. | Codex reviewed candidate source and reran C's account acceptance on 2026-12-04; behavior matched. | [C W5 record](https://github.com/hansu650/thematic-friend-finder/blob/0e54ec6/code/thematic-friend/docs/progress/final/C_evidence_and_review.md) · [Rerun log](./logs/D_W5_C_review_run.txt) |
| REVIEW-E | E Wu Zhuoda has not yet performed an independent review of this W5 record. | E / required next step. | None. | Pending. | This record must not be treated as teammate-reviewed until E supplies a date, scope and reason. |

No product defect was found in D5-01–D5-04 within this controlled scope.

## 4. Actual peer review

- I reviewed: C Tao Jiacheng's W5 account/session and chat-eligibility rules.
- Date / revision / exact scope: 2026-12-04, Asia/Shanghai; C's W5 branch commit `0e54ec6`; candidate source `85a03f96e7c13937663762473070c5bcc7b0c6a9`; account password-change sessions and chat-eligibility boundary.
- What I personally read or ran: Codex read C's W5 record, `C_progress.md`, `AccountController`, `SecurityConfig` and `ConnectionService`, then ran `run-account-acceptance.mjs` against the candidate JAR. The script exited `0` and reproduced all stated session outcomes.
- Finding or reasoned agreement: the technical claim is correct. The current and other-session behavior is explicit in code and was reproduced. The missing clarification is that unchanged chat eligibility follows from unchanged authentication/relationship state, not from the password operation.
- Response / outcome / PR comment link: C response pending; no PR comment has been posted.
- Review of my work by E Wu Zhuoda: **pending**. Codex execution is not a substitute for E's independent teammate review.
- D's personal sign-off on this W5 record: **confirmed by Zhou Ziyue on 2026-12-04**. This approval is not presented as E's independent review.

## 5. W5 hand-in status

- Own checks completed or coverage gaps stated: **PASS for D5-01–D5-05 within the controlled localhost scope**; C's response and E's independent review remain pending as stated below.
- Actual peer review: **PARTIAL** — D approved submission; E Wu Zhuoda's independent review is still pending.
- Evidence links checked: **PASS** — all referenced files exist in this submission directory and were checked on 2026-12-04.
- Sent to Qin Tian / actual PR: draft PR [#42](https://github.com/hansu650/thematic-friend-finder/pull/42) opened on 2026-12-04 after D approval; E Wu Zhuoda's independent review is still pending.

## 6. Limits

- The probe controls browser fetch timing only; it does not modify application source or prove behavior under every real network failure.
- D5-01–D5-03 used headless Chrome automation. The mouse and keyboard events were real browser events, but this is not a human usability observation or a physical-device test.
- D5-03 covers the observed front-tab ordering once on this candidate; other timings, long retry loops and background-tab throttling remain uncovered.
- D5-04 verifies both participants' read and authenticated-send denial, not every endpoint or a staff account participating in chat.
- The evidence is not a claim that messages can never be lost under all network conditions.

## Evidence files

- [Mouse Retry summary](./logs/D_W5_retry_mouse.json) — 2026-12-04, candidate `85a03f9`, Codex-operated controlled localhost case; identical client/server identity and one message per participant.
- [Keyboard Retry summary](./logs/D_W5_retry_keyboard.json) — 2026-12-04, candidate `85a03f9`, Codex-operated browser keyboard case; retained draft and one sticker message per participant.
- [Poll-first summary](./logs/D_W5_poll_first.json) — 2026-12-04, candidate `85a03f9`, Codex-operated controlled late-failure case; confirmed state did not regress.
- [End-contact summary](./logs/D_W5_end_contact.json) — 2026-12-04, candidate `85a03f9`, Codex-operated dedicated-relationship boundary case; both read and send returned `403`.
- [Combined chat summary](./logs/D_W5_chat_retry_summary.json) — final rerun on the fresh acceptance database.
- [Retry runner](./logs/D_W5_retry_runner.cjs) — reproducible evidence script; password supplied through an environment variable and not stored.
- [End-contact runner](./logs/D_W5_end_contact_runner.cjs) — reproducible dedicated-relationship check.
- [Build log](./logs/D_W5_build.log) — 79 tests passing and exact candidate JAR identity.
- [Identity and environment](./logs/D_W5_identity_and_environment.txt) — source/tree commits, local JAR SHA-256 and runtime versions.
- [C account-review rerun](./logs/D_W5_C_review_run.txt) — same-candidate rerun of C's session evidence.

The screenshots are automated browser captures from the fictional local database. They contain no credentials, private data or student IDs.
