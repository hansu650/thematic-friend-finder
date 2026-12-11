# W3 C · Account design review and response to D

- **Member:** Tao Jiacheng (C)
- **Prepared:** 11 December 2026 (UTC+08:00), by Codex at Tao Jiacheng's request
- **Source reviewed:** main at `34e705c0dc20152106d255ab96dde5cd305b2623`
- **Scope:** Dated source review for W3-03, with a technical response to D's later W5 follow-up. Historical results keep their original dates.

## Response to D's account review

The documentation should explicitly say that a successful password change **signs out only the session that submitted the change**. Other existing authenticated sessions remain active. New logins require the replacement password. An incorrect current password leaves the stored hash unchanged.

A password change also leaves existing chat relationships in place. An authenticated participant in an active, unblocked connection can continue to read and send from another valid session, or after signing back in. The submitting session must sign back in first. Chat eligibility depends on connection membership, active status and blocking, and is checked on send and read.

- [D's requested clarification and review conclusion](../D_evidence_and_review.md#7-peer-review-and-hand-in) · [D's historical account rerun](../logs/D_W5_C_review_run.txt)
- [Password update and current-session logout](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountController.java#L53-L66) · [Password and two-session tests](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/test/java/com/example/thematicfriend/ChangePasswordTests.java#L32-L64)
- [Connection permission check](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/java/com/example/thematicfriend/connection/ConnectionService.java#L39-L45) · [Chat send and read checks](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/java/com/example/thematicfriend/chat/ChatService.java#L37-L59)

Keep the current prototype contract and make the distinction clear in handover: changing a credential and ending a contact are separate actions. All-session revocation for account-compromise recovery would require a separate design and verification. The browser rerun supports credential replacement, restart persistence and the two-session result. Chat continuity after a password change is a source-derived conclusion. The saved rerun does not include a combined change-password-then-chat test.

## Profile and persistence boundaries

| Area | Reviewed behaviour |
| --- | --- |
| Account identity and credentials | `Member` maps to the `members` table. It stores a generated ID, a unique username and a password hash. The password update verifies the current credential before encoding its replacement. |
| Editable profile | A fresh GET loads the signed-in member's saved nickname, bio, interests, goal and discoverability. An invalid POST returns before the update. A valid POST writes the signed-in member's profile using the authenticated principal. Interests and goals come from allowlists, and duplicate interests are removed before storage. |
| Storage and migration scope | The local application uses file-backed H2 with Hibernate set to `ddl-auto=update`. The historical restart check shows persistence on the same candidate database. An upgrade from an earlier account schema or a versioned production migration was outside that check. This return is documentation only. |

- [Member fields and encoding](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/java/com/example/thematicfriend/account/Member.java#L7-L50) · [Account service transactions](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountService.java#L26-L43)
- [Profile GET and validation before Save](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountController.java#L37-L46) · [Local database configuration](https://github.com/hansu650/thematic-friend-finder/blob/34e705c0dc20152106d255ab96dde5cd305b2623/code/thematic-friend/src/main/resources/application.properties#L4-L9) · [C's W5 validation output](../logs/C_W5_validation.txt)

A's [integration explanation](../../../../../../team-plan/evidence/A-2026-12-03/W6_public_closeout.md#account-design-explanation-for-cs-w3-subject) retains its original attribution. This response records the technical position for C's module. Tao Jiacheng's personal confirmation of this wording and separate independent opinion on B remain pending. The review used repository source and saved evidence.
