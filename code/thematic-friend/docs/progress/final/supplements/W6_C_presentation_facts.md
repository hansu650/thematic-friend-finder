# W6 C · Public presentation facts

- **Member:** Tao Jiacheng (C)
- **Prepared:** 11 December 2026 (UTC+08:00), by Codex at Tao Jiacheng's request
- **Source reviewed:** main at `34e705c0dc20152106d255ab96dde5cd305b2623`
- **Historical browser evidence:** W5 candidate `85a03f96e7c13937663762473070c5bcc7b0c6a9`, run on 4 December 2026 using a local rebuild

This handoff draws on [C's W4 acceptance matrix](../../week4/C_acceptance_matrix.md), [C's W5 candidate record](../C_evidence_and_review.md), and [A's W6 integration summary](../../../../../../team-plan/evidence/A-2026-12-03/W6_public_closeout.md). The evidence below supports a walkthrough of the product from discovery to contact or activity participation, followed by the account session boundary.

## Three demonstration facts

| Show | What the evidence supports | Sources |
| --- | --- | --- |
| **Discover → Like → Messages** | Mingle starts with shared-interest discovery. For the tested new pair, one Like left both accounts without a conversation. Reciprocal Likes opened a conversation, and the recipient could read the saved greeting. | [ConnectionService](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/java/com/example/thematicfriend/connection/ConnectionService.java#L21-L37) · [W5 product run](../logs/C_W5_validation.txt) |
| **Events → Save → Attend** | A saved activity stayed in Saved after reload, outside Going, and occupied no seat. At capacity, an attendance request from a stale page returned HTTP 409 and offered a route back to the event or to the list. After a cancellation, the third account could take the freed seat. | [EventFlowTests](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/test/java/com/example/thematicfriend/EventFlowTests.java#L37-L67) · [W5 product run](../logs/C_W5_validation.txt) |
| **Account → Change password** | The wrong current password left the credential unchanged. A successful change signed out the submitting session and left the other existing session active. A fresh login probe rejected the old password and accepted the replacement. | [ChangePasswordTests](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/test/java/com/example/thematicfriend/ChangePasswordTests.java#L32-L64) · [W5 two-session result](../C_evidence_and_review.md#w5-验收结果) |

## Product trade-off and evidence limit

Keep Save and Attend separate. An undecided visitor can keep an activity visible without taking a scarce place. The separate actions add a choice at the event page, so the demo should show each action and its visible outcome in Saved or Going. This recommendation develops the product judgement in [C's W5 record](../C_evidence_and_review.md) and [A's closeout](../../../../../../team-plan/evidence/A-2026-12-03/W6_public_closeout.md#product-judgement-and-evidence-for-cs-w5-subject).

The W5 browser evidence came from scripted fictional accounts and sequential capacity requests on a local candidate. Concurrent capacity pressure and unaided first-time comprehension of Save and Attend remain **NOT COVERED**. For a future participant check, C and the observer can record which action the participant chooses for each goal, whether they need help, and the outcome. The password result covers the documented two-session scenario.

## English speaking script

> Mingle starts with shared interests. For a new pair, a single Like leaves that pair without a conversation. When both people choose to connect, a conversation opens and the recipient can read the saved greeting. For events, Save keeps an activity for later without using a seat. Attend takes a place, and cancelling can free it for someone else. We kept those actions separate so people can browse without committing. In Account, a successful password change signs out the session that submitted it. The other existing session stays active. The capacity checks used fictional accounts and sequential requests, so concurrent demand and first-time understanding still need separate checks.

## Handoff status

- Three facts and a speaking script are prepared for A's shared presentation.
- New application execution and rehearsal were **NOT RUN** for this documentation return. The linked W4 and W5 evidence retains its original dates and scope.
- C's personal response to D and named independent review of B remain **PENDING**. See the [team hand-in map](../../../../../../team-plan/21_github_completion_scope.md).
