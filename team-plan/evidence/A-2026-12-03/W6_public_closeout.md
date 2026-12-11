# A's public documentation closeout

Recorded 11 December 2026, Asia/Shanghai, by Qin Tian (A).

I completed the remaining source-based explanations and integration work at the team's request. The new analysis on this page is my work. Existing account/product, profile, messaging, safety and operations contributions retain their original member attribution. This page does not sign another person's independent review or record an unperformed activity.

## Accepted returns and version

I reviewed and merged [B W1 #62](https://github.com/hansu650/thematic-friend-finder/pull/62), [B W5 #63](https://github.com/hansu650/thematic-friend-finder/pull/63), [D W6 #64](https://github.com/hansu650/thematic-friend-finder/pull/64) and [F W5 #65](https://github.com/hansu650/thematic-friend-finder/pull/65), retaining all four source branches. B's records were accepted as completed factual/source-based documentation with their unconfirmed personal statements and unperformed observations preserved.

- Reviewed merged revision: [f9da5f9](https://github.com/hansu650/thematic-friend-finder/commit/f9da5f9db908ace0ead74c4278d3f25ee512096d).
- The four PRs add four Markdown records and one build log. Production source, tests, scripts, pom.xml and workflows are unchanged from the pre-merge revision `696c0456099086e9dfe6c8c502a7a273dac5e5e8`.
- The merged revision's [CI run 48741719262](https://github.com/hansu650/thematic-friend-finder/actions/runs/48741719262) passed `verify`, `candidate-windows` and `backup-windows`.
- My work here is source/document review. The CI run and F's new build are separately dated executions; I did not rerun the local application for this writing task.

## Account design explanation for C's W3 subject

This source-based supplement completes the missing technical explanation. It is prepared by A, not a newly received C-authored W3 review.

| Question | Source-supported explanation | My integration judgement |
|---|---|---|
| What changes a saved profile? | [AccountController lines 37–46](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountController.java#L37-L46) builds a fresh form from saved account data and returns invalid submissions before calling `accounts.update`. Browser preview is distinct from an accepted Save. | Keep the explicit Save boundary. Explain rejected input separately from persisted data; a visible form value alone does not establish that it was saved. |
| What does a password change revoke? | [AccountController lines 53–66](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountController.java#L53-L66) validates the replacement/current password and then logs out the submitting session. [ChangePasswordTests lines 32–64](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/test/java/com/example/thematicfriend/ChangePasswordTests.java#L32-L64) separately cover replacement, old/new login, a retained second session and rejection of a wrong current password. | Retain the existing course-prototype contract. A password change is not an all-session revocation operation. If account-compromise recovery becomes a requirement, session revocation needs a separate design and validation. |
| What happens to existing chats? | [ConnectionService lines 39–45](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/main/java/com/example/thematicfriend/connection/ConnectionService.java#L39-L45) checks participant membership, active connection and blocking. Password change does not end the connection. [ChatService lines 37–59](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/main/java/com/example/thematicfriend/chat/ChatService.java#L37-L59) applies those checks to sends and reads. | State explicitly that other valid sessions and active chats are not revoked by changing the password. This addresses the technical clarification requested in D's account review. |

[C's existing candidate record](../../../code/thematic-friend/docs/progress/final/C_evidence_and_review.md) and [D's account-review rerun](../../../code/thematic-friend/docs/progress/final/logs/D_W5_C_review_run.txt) provide the historical execution context. I have supplied the technical response; C's personal agreement or response is still a separate, unconfirmed statement. No account contract or runtime setting was changed.

## Product judgement and evidence for C's W5 subject

I retain the existing narrow-inbox correction and the current product scope, consistent with [my 10 December decision](./W5_integration_decision.md).

1. **Narrow inbox:** B's original record identified clipping inside the grid item, which a document-width check could miss. C's saved candidate check records a 348 px inner pane inside a 350 px workspace at a simulated 390 px viewport. The focused `min-width:0` correction addresses that constraint while retaining the existing keyboard route. A layout rewrite is not needed for this documented scope. [B's defect and retest](../../../code/thematic-friend/docs/progress/week4/B_defect_and_retest.md); [C's measurement summary](../../../code/thematic-friend/docs/progress/final/logs/C_W5_B_runner_summary.json).
2. **Separate interest from commitment:** Save lets someone keep an activity without occupying a place; Attend changes participation. [EventFlowTests lines 37–67](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/test/java/com/example/thematicfriend/EventFlowTests.java#L37-L67) cover repeated attendance, full capacity, cancellation and separate personal saves. C's existing browser log records the stale-page `409`, recovery links and subsequent seat reuse. The capacity observation uses sequential requests.
3. **Prioritise the remaining observation:** The saved tests establish behaviours under their documented environments. The next useful product evidence is whether an actual operator distinguishes preview from Save and Save from Attend, and can complete the narrow-screen task. Record the device, task, help and result; do not replace this with another copy of unchanged automated results.

These are my product and technical-review conclusions. They do not claim C independently reviewed B, that a real-phone session happened, or that final asset permissions were established. The [existing asset register](./W5_asset_disposition.md) remains the place for actual per-item evidence and decisions.

## Three sourced facts for C's W6 module presentation

These facts are ready for the shared presentation. I prepared the wording from existing C-owned account/product evidence and integrated team code; no new C speaking session or rehearsal is claimed.

| Fact | Evidence | Limit to retain |
|---|---|---|
| A wrong current password leaves the credential unchanged. A successful change replaces it and signs out the submitting session; another existing session stays active. | [ChangePasswordTests lines 32–64](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/test/java/com/example/thematicfriend/ChangePasswordTests.java#L32-L64) and [C's saved validation output](../../../code/thematic-friend/docs/progress/final/logs/C_W5_validation.txt). | This is the current scoped session contract, not logout from every device. |
| A single Like does not create a new conversation; reciprocal Likes open the connection. | [ConnectionService lines 32–37](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/main/java/com/example/thematicfriend/connection/ConnectionService.java#L32-L37) and C's saved product-flow output. | The check used fictional accounts and an eligible new relationship. Existing ended/blocked relationships have their own rejection rules. |
| Saving an event is personal and does not consume a seat. Attendance, cancellation and full-capacity recovery are separate behaviours. | [EventFlowTests lines 37–67](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/test/java/com/example/thematicfriend/EventFlowTests.java#L37-L67) and C's saved validation output. | Sequential local capacity checks do not establish load behaviour or participant understanding. |

**Presentation wording:** “Our account flow checks the current password before changing it. The successful change signs out that session, while other existing sessions remain active. For contact, one Like is not enough: both people must choose to connect before a new conversation opens. For events, Save keeps an activity for later, while Attend takes a place. The saved checks also cover full-event recovery and taking a seat after cancellation. These results use fictional accounts in controlled environments; they do not establish how first-time participants understand the controls.”

## My technical review of D's messaging evidence

I checked the original [mouse Retry](../../../code/thematic-friend/docs/progress/final/logs/D_W5_retry_mouse.json), [keyboard Retry](../../../code/thematic-friend/docs/progress/final/logs/D_W5_retry_keyboard.json) and [end-contact](../../../code/thematic-friend/docs/progress/final/logs/D_W5_end_contact.json) result files against the relevant source and tests.

- The Retry records contain matching client/server message identities and one message per participant after refresh; the keyboard record also retains an unrelated draft. In [ChatService lines 37–55](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/main/java/com/example/thematicfriend/chat/ChatService.java#L37-L55), the current connection permission is checked before returning an existing message. I retain that ordering because an old send identity must not bypass a subsequently closed contact.
- The end-contact record reports `403` for authenticated reads and sends by both participants and no old conversation entry. This supports the tested boundary; it is not a statement about every network failure.
- [Participant acknowledgement tests, lines 143–186](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L143-L186) check participant isolation and repeated old acknowledgements. [Concurrency tests, lines 313–384](https://github.com/hansu650/thematic-friend-finder/blob/f9da5f9db908ace0ead74c4278d3f25ee512096d/code/thematic-friend/src/test/java/com/example/thematicfriend/ConversationReadStateTests.java#L313-L384) hold the production pair lock to exercise both transaction orders and leave the new message unread. I corrected the narrower source locator in D's W6 supplement to point to these actual cases.

I accept D's documented local technical results and W6 facts. My review is an integration review by A. E's named independent opinion and C's personal response remain separate; I have not supplied them under their names. One-JVM/in-memory-H2 checks, the 79-test candidate and the later 81-test revision retain their respective limits.

## F's new build evidence

The merged [11 December supplement](../../../code/thematic-friend/docs/progress/final/supplements/W5_F_build_handover.md) now links [continuous build output](../../../code/thematic-friend/docs/progress/final/supplements/logs/W5_F_20261211_build.txt). I checked its source revision, pre-build cleanup record, compilation output, twelve test-class counts totalling 81, zero failures/errors/skips, `BUILD SUCCESS`, exit code 0, repository-relative JAR path and SHA-256 output. This resolves the submitted provenance chain for the **new 11 December build**.

The old 4 December raw output is recorded as not recoverable. The old extract is unchanged; the new run does not reconstruct it. F's build is not a second-person startup/backup/restore handover, which remains unperformed.

## Remaining actions requiring actual people or activity

| Owner | What cannot be supplied from repository reading alone | Minimal useful return |
|---|---|---|
| B | Unrecorded historical authorship details and B's own independent review opinion. | Confirm only remembered/supported facts; unknown attribution may remain unknown. If claiming the named review, read the selected evidence and add the real date, conclusion and reason. |
| C | C's personal response to D and independent opinion on B. | A short dated response after actually reading the linked evidence. The technical explanation and presentation facts above need not be rewritten. |
| E | E's actual observation scope and independent opinion on D. | Identify the real version/path reviewed, what was observed and the reason for the conclusion. If the earlier detail cannot be recalled, record a new dated review. |
| B/C with a recorder | Physical-device or participant task completion. | Actual device/browser, task, help and result. Group-internal observation and an external participant session are different scopes. |
| F plus another operator | Second-person startup and, if performed, cold backup/restore. | Operator, actual environment/version, first blocker/help, completed steps and result on isolated fictional data. If only startup is done, record startup only. |

Public technical writing and integration can close with these limits recorded. Final asset decisions, rehearsal, media and individual coursework remain in their existing course workflow. No new photograph, final PPT or video upload is required just to accept these repository records.
