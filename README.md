# Mingle: An Interest-Based Friendship Website

Mingle is a six-person Thematic Project built with **Java 21, Spring Boot, Thymeleaf and H2**. It brings profiles, shared-interest discovery, mutual connections, conversations and local activities into one browser application.

**Start with the [repository guide and evidence map](team-plan/20_repository_guide.md)** for the project lifecycle, member contributions, test records and retained W1-W6 history. This is the public project reference to cite in coursework. The [current public completion map](team-plan/21_github_completion_scope.md) separates GitHub returns from private course submission.

![Mingle Explore page, captured on 13 November 2026](code/thematic-friend/docs/releases/images/2026-11-13-explore.png)

## What the product does

- Create an account, edit a profile, preview unsaved changes and discover people through shared interests.
- Create a connection through mutual likes; exchange persisted messages with participant-specific unread state, older-history paging and retry of the same logical send.
- Browse, save and join activities, with capacity checks and recovery from a full event.
- Change a password, end or block contact, submit a report and restrict report review to configured staff.
- Build locally, restart with the same H2 data, and back up or restore a stopped database using the supplied tools.

## Review the project

| Looking for | Entry point |
|---|---|
| Source code and full setup | [Application README](code/thematic-friend/README.md) and [Java sources](code/thematic-friend/src/main/java/com/example/thematicfriend/) |
| Requirements, design and member evidence | [Repository guide](team-plan/20_repository_guide.md) |
| Architecture and interface decisions | [Design pack](code/thematic-friend/docs/design/README.md) and [current interface review](team-plan/evidence/A-2026-12-03/W3_interface_review_2026-12-04.md) |
| Verification | [Automated tests](code/thematic-friend/src/test/java/com/example/thematicfriend/), [CI](https://github.com/hansu650/thematic-friend-finder/actions/workflows/mingle-java.yml) and [dated verification map](team-plan/20_repository_guide.md#verification-and-version-scope) |
| Reproducible candidate and recovery | [Candidate record](team-plan/evidence/2026-11-28-candidate/README.md), [candidate guide](code/thematic-friend/docs/CANDIDATE_README.md) and [operations handover](code/thematic-friend/docs/OPERATIONS_HANDOVER.md) |
| Dated presentation archive | [Archived working slide deck](team-plan/evidence/A-2026-12-03/Mingle_Group2_30_slides_2026-12-02.pptx), [script](team-plan/evidence/A-2026-12-03/W6_demo_script.md) and [screenshots](team-plan/evidence/A-2026-12-03/screenshots.md) |

## Run locally

Install or select **JDK 21**, open `code/thematic-friend` as a Maven project, and run `ThematicFriendApplication`. Open **http://127.0.0.1:8080/**. The default run starts without demo accounts. Maven Wrapper is included; the website needs no Node.js build.

For the fictional demonstration on Windows, run from `code/thematic-friend`:

```powershell
$env:TONGPIN_CHINESE_ENABLED = 'false'
.\scripts\run-demo.ps1 -SeedConversations
```

The helper requests a local demo password. Sign in as `demo_zhou` and `demo_lin` in separate browser sessions to try mutual connections and chat. It preserves the selected database and existing passwords. After a source update, stop that application instance and use `-Rebuild` to build and test the new source. See the [full run guide](code/thematic-friend/README.md) for other operating systems, configuration and data paths.

Each person's `127.0.0.1` is their own computer; sharing this repository does not create a shared hosted service. Demonstration accounts and fixtures are fictional. Runtime databases, passwords and local caches are excluded from the repository.

## Team and retained history

| Member | Responsibility | Evidence |
|---|---|---|
| A Qin Tian | Scrum Master and Lead Developer; baseline, discovery, shared UI, integration and delivery | [A archive](team-plan/evidence/A-2026-12-03/README.md) |
| B Wang Yikai | Profile preview, accessible interaction and usability checks | [B record](code/thematic-friend/docs/progress/final/B_evidence_and_review.md) |
| C Tao Jiacheng | Product Owner; account/session behaviour and product acceptance | [C record](code/thematic-friend/docs/progress/final/C_evidence_and_review.md) |
| D Zhou Ziyue | Conversation history, unread state, logical-send retry and chat acceptance | [D record](code/thematic-friend/docs/progress/final/D_evidence_and_review.md) |
| E Wu Zhuoda | Report permissions, safety regression and material-source review | [E record](code/thematic-friend/docs/progress/final/E_evidence_and_review.md) |
| F Song Peitong | Backup/restore tooling, recovery verification and operations handover | [F reviewed record](code/thematic-friend/docs/progress/final/F_evidence_and_review.md) |

Qin Tian is the primary technical contributor; Qin Tian and Tao Jiacheng both participated in project selection. The [contribution map](team-plan/15_contribution_and_ownership.md) and each dated record identify scope and remaining confirmations.

**Keep every W1-W6 task branch after its PR is merged.** New work uses `w<week>/<member-letter>-<task>` without a `codex/` prefix or date suffix. Branch labels preserve the original delivery organisation; actual commit, PR and evidence dates establish the chronology. The [weekly map](team-plan/20_repository_guide.md#weekly-history) connects these records without changing their dates.

## Verification and assessment materials

The 11 December integration revision [`d342be17`](https://github.com/hansu650/thematic-friend-finder/commit/d342be17c04450795db9177954a49d547795e511) passed the Java build/tests, Windows backup/restore checks and Windows candidate checks in [CI run 48757055372](https://github.com/hansu650/thematic-friend-finder/actions/runs/48757055372). Later closeout edits update navigation and status documents; they do not change application, test, script or workflow inputs. The repository guide distinguishes this integration from the earlier distributed candidate and its saved browser evidence.

Current limits include a local single-instance deployment and controlled test environments. The [final public hand-in map](team-plan/21_github_completion_scope.md) records the accepted GitHub closeout; historical human-activity and peer-review limits remain in the dated records, without creating new public hand-in requests. See [implementation boundaries](code/thematic-friend/docs/BASELINE.md), [third-party sources](code/thematic-friend/docs/THIRD_PARTY.md) and [material decisions](team-plan/evidence/A-2026-12-03/W5_asset_disposition.md).

This repository supplies source, public technical evidence and sourced presentation facts. Uploading a final PPT or video is not required to close a public W6 task; existing slides and scripts remain dated working archives. The final group video is submitted through MMUTube; each member submits their own reflection through Moodle. Private reflection answers, student IDs and submission receipts remain in the personal submission files.
