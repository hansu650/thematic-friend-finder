# W1 B — attribution

Status: PUBLIC FACTUAL SUPPLEMENT PREPARED; personal explanation and unspecified historical actions remain UNCONFIRMED.
Member: B Wang Yikai (王艺凯).
Actual preparation and source-review date: 10 December 2026, Asia/Shanghai (UTC+08:00).
Source revision actually read: `696c0456099086e9dfe6c8c502a7a273dac5e5e8`.
Preparation method: Codex inspected the named sources and earlier conversation messages at Wang Yikai's request. The source-based explanation below is not a signed statement of independent human understanding.

## Historical evidence and ownership

| Record | Verifiable fact | Attribution boundary |
| --- | --- | --- |
| [PR #6](https://github.com/hansu650/thematic-friend-finder/pull/6), `w1/b-research` | Submitted by **Tryitaga1n**; the [original research file](https://github.com/hansu650/thematic-friend-finder/blob/a54a17cf3a6069ed27db2da9aaf46ff71dfb9e04/docs/research/week1/B_Interface_and_Navigation_Research.md#L1-L14) says **Member: B (Ziyue Zhou)**. Created 6 November 2026 at 09:49:41 and merged at 10:00:32, Asia/Shanghai. | On 10 December, Wang Yikai identified the referenced name/account as a collaborating team member. This explains the team relationship, but does not establish why the source used the B label, who wrote each passage, or Wang Yikai's personal authorship. Those details remain UNCONFIRMED. The original signature is preserved. |
| [PR #4](https://github.com/hansu650/thematic-friend-finder/pull/4) and [English follow-up #7](https://github.com/hansu650/thematic-friend-finder/pull/7), `w1/d-research` | Both were submitted by **Milkwort-father** on 6 November. The [D-labelled research](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/docs/research/week1/D_%E5%8C%B9%E9%85%8D%E4%B8%8E%E8%81%8A%E5%A4%A9%E8%B0%83%E7%A0%94.md) compares Tinder/Hinge matching and chat, using official help-page evidence. | Earlier conversation messages establish that Wang Yikai supplied the D-labelled task, requested completion/publication, then requested English text. Codex performed the source lookup, writing and upload. This is a distinct assisted contribution; it is not PR #6 and does not transfer another member's authorship. The reason for the historical D/B task-label change is UNCONFIRMED. |
| [PR #16](https://github.com/hansu650/thematic-friend-finder/pull/16), `w2/b-interface` | Submitted by **Milkwort-father**; created 13 November 2026 at 16:38:47 and merged at 16:49:37, Asia/Shanghai. It adds live profile preview and interest-selection feedback. The [dated progress record](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/progress/week2/B_progress.md) explicitly discloses Codex assistance. | The conversation establishes Wang Yikai's task request and decision to submit code/tests while observation remained pending. Codex implemented, debugged, ran automated checks and uploaded. Personally typed code, independently executed tests and unaided technical understanding are not established by the account or PR alone. |

W1 follows the research-branch label. These records are not evidence that the new review occurred in teaching W1. PR timestamps identify submission/merge events, not hours worked or when research began.

## Actual participation supported by the conversation

The complete message history of the two relevant earlier chats was reviewed on 10 December. Only the task-relevant findings are summarised here; private chat transcripts are not attached.

| Actual date, Asia/Shanghai | Supported action by Wang Yikai | Tool/team contribution and limit |
| --- | --- | --- |
| 2 November 2026 | Supplied the project requirement image and asked for comparable products, specifically naming Soul and Momo. | Codex researched and explained examples. This supports direction of the research request, not personal live testing of those apps. |
| 6 November 2026 | Supplied the D-labelled first-week task; requested publication using the connected GitHub account, checked that upload met the task, and requested English GitHub content. | Codex produced the research and publication in #4/#7. This does not establish ownership of the separate B-labelled #6. |
| 13 November 2026 | Supplied the B task pack and requested completion/publication. Explicitly said no participant records were available and to submit code and tests first. | The resulting #16 identifies Wang Yikai as task owner and Codex assistance. Actual consented observation and independent review were not performed by this workflow. |
| 10 December 2026 | Supplied the W1/W5 follow-ups, identified the historical name/account as a team collaborator, and requested reconstruction from prior chats. | Codex reopened the sources, reconstructed this limited action record and prepared this supplement. No historical hours are estimated. |

The supported contribution is task direction, submission requirements and decisions about the honest scope of assisted delivery. It is not represented as unaided research, manual coding or a completed participant study.

## Preview, save and refresh: sourced explanation

This explanation was prepared by Codex after source reading on 10 December. Wang Yikai's own explanation is **UNCONFIRMED / awaiting personal input**.

| Action/state | Browser state | Persistent state and reason |
| --- | --- | --- |
| Edit without saving | Input/change handlers update the preview text and tags and indicate an unsaved draft. | Stored profile remains unchanged. [`profile-preview.js`, lines 19–52](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/src/main/resources/static/js/profile-preview.js#L19-L52) renders locally and does not send the draft. |
| Submit a valid Save | The form is sent to `POST /profile`; a successful request redirects to the profile page. | [`AccountController.saveProfile`, lines 39–46](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountController.java#L39-L46) validates before `accounts.update`. Only the accepted update changes the saved profile. |
| Refresh an ordinary unsaved edit / open a fresh profile GET | The server renders the currently saved member data. | [GET /profile, lines 37–38](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountController.java#L37-L38) constructs the form from the saved account. Unsaved browser edits are lost; after a successful Save the newly saved values appear. |
| Validation fails | The returned page can retain attempted input and field errors. | The error return precedes `accounts.update`. Displayed input is not proof of persistence. A fresh GET shows the previous saved values. Reset restores the initial fields of that particular document, which may be rejected input; it does not fetch the database. |

The Reset handler is at [lines 54–56](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/src/main/resources/static/js/profile-preview.js#L54-L56); the same block reloads a page restored from back/forward cache when `event.persisted` is true. This branch was read, not exercised in a new browser run.

A useful design judgement is to retain the explicit Save boundary: preview provides feedback before persistence, but users still need to recognise that editing alone does not save. The [existing B-01/B-FALLBACK evidence](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/progress/final/logs/B_W3_profile_results.json) supports the technical distinction, not a claim that Wang Yikai or a participant personally understood it. Its execution date remains 4 December.

## Completion and remaining ownership

- Historical PR #6 and #16, the separate #4/#7 contribution, account authorship and actual user directions are distinguished.
- The teammate relationship is user-confirmed on 10 December. The historical B label and detailed division of authorship remain UNCONFIRMED; no old signature is changed.
- The source-based state explanation and its links have been checked. Wang Yikai's own explanation remains UNCONFIRMED; only Wang Yikai can supply it.
- Codex checked the task-pack file hashes, pinned repository paths, cited source lines and PR metadata. No application tests were rerun for this document-only return. Historical results retain their original dates.
- Only this W1 supplement is submitted on `w1/b-attribution-followup`, based directly on main. No private coursework, chat transcript, credentials, database, original task ZIP or media is attached.
- A owns integration; actual independent review remains with the named human reviewer. Retain the source branch after merging.

This is a factual public return with explicit limitations, not certification that all personal-learning or real-world activities are complete.
