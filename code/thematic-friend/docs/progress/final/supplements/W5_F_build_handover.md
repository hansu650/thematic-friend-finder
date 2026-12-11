# W5 F — build handover

Status: SUBMITTED — PARTIAL (new-date clean build provenance completed on 2026-12-11; 2026-12-04 raw build log NOT RECOVERABLE; second-person handover NOT RUN).
Member: F 宋沛桐 (Song Peitong)
Actual preparation/review/execution date and timezone: 2026-12-11, Asia/Shanghai (UTC+08:00)
Source revision actually used: `696c0456099086e9dfe6c8c502a7a273dac5e5e8` (branched from `origin/main` onto `w5/f-build-handover`)

## Existing references

- [F record](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/progress/final/F_evidence_and_review.md)
- [OP record](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/OPERATIONS_HANDOVER.md)
- [CA record](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/code/thematic-friend/docs/CANDIDATE_README.md)
- [ID record](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/team-plan/evidence/2026-11-28-candidate/README.md)
- [AR record](https://github.com/hansu650/thematic-friend-finder/blob/696c0456099086e9dfe6c8c502a7a273dac5e5e8/team-plan/evidence/A-2026-12-03/W5_acceptance_and_F_review.md)
- Historical 100-line W5 extract (preserved byte-for-byte, unchanged): [F_W5_build_and_recovery.txt](../logs/F_W5_build_and_recovery.txt)
- New-date continuous clean build log (2026-12-11): [W5_F_20261211_build.log](./logs/W5_F_20261211_build.log)

---

## 1. Recovery check of 2026-12-04 historical build artifacts

- **Status:** `NOT RECOVERABLE`
- **Checked locations on local Windows machine (2026-12-11):**
  - `code/thematic-friend/target/` contained only an earlier W3 build from `2026-11-13` (`w2/f-runtime`, 59,985,957 bytes).
  - `code/thematic-friend/.local/` had no retained `final-f-20261204-115837` exercise folder.
  - `output/` contained only `f-runtime-preserve` (`2026-11-13`) and `F_Song_Peitong_W4` (`2026-11-20`).
- **Handling:** Because the original continuous Maven output and exact hashed JAR path from the `2026-12-04` run (`d8609a3596eadb17a41a92fb0c47039d846a7a01`) are no longer present on disk, they are recorded as `NOT RECOVERABLE`. The previously merged 100-line extract (`code/thematic-friend/docs/progress/final/logs/F_W5_build_and_recovery.txt`) is kept byte-for-byte unchanged and is not rewritten into raw output.

---

## 2. New-date clean build & artifact provenance (2026-12-11)

Per `OPERATIONS_HANDOVER.md`, a fresh clean build was executed on `2026-12-11` (Asia/Shanghai) from the latest `main` revision after removing the pre-existing `code/thematic-friend/target/` directory.

| Field | Actual recorded value (2026-12-11 run) |
|---|---|
| Execution date & time | `2026-12-11 13:39:28` – `13:40:22 +08:00` (`Asia/Shanghai`) |
| Operator & execution method | Local Windows 11 execution on F's workspace (owner-initiated with agent-assisted terminal capture; not a second-person handover) |
| Branch & source commit (`HEAD`) | `w5/f-build-handover` at `696c0456099086e9dfe6c8c502a7a273dac5e5e8` |
| OS / Shell | `Microsoft Windows NT 10.0.26200.0`, Windows PowerShell `5.1.26100.9818` |
| Java / `javac` / `JAVA_TOOL_OPTIONS` | Oracle JDK `21.0.4` LTS (`java version "21.0.4" 2024-07-16 LTS`, `javac 21.0.4`), `JAVA_TOOL_OPTIONS` `<unset>` |
| Pre-build clean step | Removed pre-existing `code/thematic-friend/target/` before invoking `.\scripts\build.ps1` |
| Build command | `.\scripts\build.ps1` (run from `code/thematic-friend`, invokes `.\mvnw.cmd --batch-mode --no-transfer-progress package`) |
| Build result & exit code | `BUILD SUCCESS`, exit code `0`, total time `50.760 s` |
| Compilation & test summary | Compiled 48 main source files + 12 test source files (`release 21`); **81/81** Maven tests passed (`Failures: 0, Errors: 0, Skipped: 0`) |
| Actual artifact path (repo-relative) | `code/thematic-friend/target/thematic-friend-0.0.1-SNAPSHOT.jar` (`.\target\thematic-friend-0.0.1-SNAPSHOT.jar` from `code/thematic-friend`) |
| Artifact size & timestamp | `74,116,679` bytes; `1980-02-01 08:00:00 +08:00` (Spring Boot reproducible-build entry timestamp) |
| Hash command | `Get-FileHash -LiteralPath '.\target\thematic-friend-0.0.1-SNAPSHOT.jar' -Algorithm SHA256` |
| Actual JAR SHA-256 | `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273` (`FBFAC88545ABF1B56B44F9249D8EF2E45D0E0CB50B3CCD19DBBC355DDC365273`) |
| Continuous raw log | [W5_F_20261211_build.log](./logs/W5_F_20261211_build.log) (618 lines; OS username redacted as `<REDACTED_OS_USER>`, all Maven/test/packaging/hash output preserved verbatim) |

### Version separation: 79-test candidate vs 81-test revisions

- **2026-11-28 published candidate (`85a03f96e7c13937663762473070c5bcc7b0c6a9`)**: ran **79** Java tests (`team-plan/evidence/2026-11-28-candidate/README.md`); published candidate JAR SHA-256 is `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273`.
- **2026-12-04 historical extract (`d8609a3596eadb17a41a92fb0c47039d846a7a01`)**: reported **81** Java tests; raw continuous build log is `NOT RECOVERABLE` and remains separate from this new run.
- **2026-12-11 clean build (`696c0456099086e9dfe6c8c502a7a273dac5e5e8`)**: `git diff --stat 85a03f96..HEAD -- code/thematic-friend/src code/thematic-friend/scripts code/thematic-friend/pom.xml` shows only `ConversationReadStateTests.java` (`+95` lines, test-only), and `git diff --stat d8609a35..HEAD -- code/thematic-friend/src code/thematic-friend/scripts code/thematic-friend/pom.xml` is empty. Production sources (`src/main`), scripts, and `pom.xml` are identical to the candidate, and test classes are not packaged into the Spring Boot JAR. This clean build establishes an unbroken chain from source revision `696c0456`, continuous Maven output (81/81 tests, exit `0`), actual path `code/thematic-friend/target/thematic-friend-0.0.1-SNAPSHOT.jar`, and `Get-FileHash` SHA-256 `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273`.

---

## 3. Second-person operations handover

- **Status:** `NOT RUN`
- **Reason:** As of `2026-12-11`, no second team member (A/B/C/D/E) has independently executed `OPERATIONS_HANDOVER.md` on a separate isolated fictional database and fresh restore directory. Neither F's own clean build nor A's `2026-12-09` document/source review substitutes for a real second-person handover, so this item is explicitly left `NOT RUN` rather than marked `PASS`.
- **Handover scope ready for next operator:** Follow [OPERATIONS_HANDOVER.md](../../../OPERATIONS_HANDOVER.md) using a new isolated fictional data directory (not the shared/existing classroom database) and an unused loopback port, stop the specific foreground Java process before running `scripts/backup.ps1`, restore to a fresh non-existent directory with `scripts/restore.ps1`, launch with `--spring.profiles.active=default`, and record the second operator's name, date, source revision, JAR SHA-256, outcome, prompts needed, and any remaining friction.

---

## Completion check

- Actual activity and historical evidence are distinguished: YES — `2026-12-04` raw build provenance is marked `NOT RECOVERABLE` with its merged 100-line extract (`../logs/F_W5_build_and_recovery.txt`) untouched; the `2026-12-11` clean build on `696c0456` (81 tests) is recorded separately from both the `2026-11-28` candidate run (79 tests) and the `2026-12-04` extract.
- Remaining limitations and next owner: Second-person live operations handover remains `NOT RUN` (next owner: F to coordinate with one teammate A/B/C/D/E to run `OPERATIONS_HANDOVER.md` on an isolated fictional database and record independent results); backup/restore remains a single-instance Windows PowerShell cold-backup workflow.
- Supporting source/PR/log links checked: YES — all five pinned GitHub reference URLs (`696c0456`), the unchanged historical extract (`../logs/F_W5_build_and_recovery.txt`), the runbook (`../../../OPERATIONS_HANDOVER.md`), and the new continuous build log (`./logs/W5_F_20261211_build.log`) were checked.
- No private coursework, credentials or runtime database attached: YES — only this supplement Markdown and the sanitized continuous build log (`started by <REDACTED_OS_USER>`) are committed; no H2 `*.mv.db` files, passwords, ZIP packages, or private coursework files are included.
