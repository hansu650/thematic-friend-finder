# F Song Peitong — historical implementation and evidence index

This revision contains Part 1 only. Later design, runtime and presentation supplements are reviewed in their own weekly changes.

- **Member / role:** F · Song Peitong, runtime, stopped-database recovery and operations handover.
- **Original record date:** 4 December 2026, Asia/Shanghai. Historical work keeps its actual November dates.
- **Original supplied revision:** [w2/f-evidence at 9d283c9](https://github.com/hansu650/thematic-friend-finder/blob/9d283c99644de665d75b70bd27180e37f933ed0d/code/thematic-friend/docs/progress/final/F_evidence_and_review.md).
- **Integration review:** Qin Tian (A), 9 December 2026. I corrected source links, UTC-to-Shanghai labels and technical wording, and checked the submitted evidence against the pinned source. This is a document/source review; it is not a new application run or a witness statement for F's earlier execution.
- **Source identities:** W3 reading baseline `921b4acb6fad14fdcf26445321dcb2544b62a888`; distributed candidate `85a03f96e7c13937663762473070c5bcc7b0c6a9`; reported 4 December checkout `d8609a3596eadb17a41a92fb0c47039d846a7a01`. Within `src/scripts/pom.xml`, the latter differs from the candidate only by 95 added test lines; production source, scripts and pom.xml are unchanged.
- **Evidence boundary:** The supplied 4 December record attributes local execution to Gemini Bridge. Its test-class counts total 81 and its fixture extract reports six passes and one skip. The extract does not establish which clean-build output produced the repeated candidate JAR hash; original continuous build output and the actual hashed artifact path remain required. A real second-person handover and private course submission also remain pending.

---

## Part 1 — W2 & W3 Historical Evidence Index

Note on teaching-week alignment: several branches named `w2/*` were created and merged during 9–15 November 2026, which belongs to **teaching W3** in the project calendar. Original branch names and actual dates are preserved without backdating.

### 1.1 Historical evidence index

| Teaching week | Actual work / PR date (Shanghai) | Original PR / record | Scope & recorded contribution | Assistance / inherited work | Result / limit & unconfirmed items | Record prepared on |
|---|---|---|---|---|---|---|
| W2 · Nov 2–8 | 2026-11-06 (PR created & merged) | [#5](https://github.com/hansu650/thematic-friend-finder/pull/5) (`w1/f-research`); [F_运行与交接调研.md](../../../../../docs/research/week1/F_运行与交接调研.md) | Lightweight runtime & handover research: Java 21 LTS, Maven Wrapper (`mvnw`), Thymeleaf, file-mode H2 persistence, IDEA vs `java -jar` comparison, `.gitignore` rules for `*.mv.db`, restart verification steps, and handover acceptance criteria citing Spring official docs (`[S1]`, `[S2]`). | Research doc notes pending self-check by F and review by A; exact personal hours spent were not contemporaneously logged. | Merged 2026-11-06. Confirmed Java 21 + `mvnw` + `java -jar` + file-mode H2 direction. Exact start date before 2026-11-06 is `UNCONFIRMED`. | 2026-12-04 |
| W3 · Nov 9–15 (branch named `w2/f-runtime`) | 2026-11-13 11:25 created / 12:44 merged (UTC+08:00) | [#13](https://github.com/hansu650/thematic-friend-finder/pull/13) (`w2/f-runtime`, commit `7c7a102`); [week2/F_progress.md](../week2/F_progress.md) | Added stopped-database `scripts/backup.ps1`, integrity-checked `scripts/restore.ps1`, 6-case fixture runner `scripts/tests/BackupRestore.Tests.ps1`, Java 21 checks in `scripts/build.ps1` and `scripts/run-demo.ps1`, and backup/restore handover docs in `README.md`. Ran full suite on Windows PowerShell 5.1 / Java 21.0.4 (47 Maven tests + 6 fixture cases, exit 0). | AI assisted in drafting/reviewing scripts and docs; F ran commands locally, caught two harness bugs (size-vs-checksum failure ordering and project-root resolution), and re-ran to pass. | Merged 2026-11-13. Did **not** yet include Windows PowerShell 5.1 UTF-8 manifest compatibility for non-ASCII source paths (added later by A in `#17`, commit `9059097`). Exact hours spent remain `UNCONFIRMED`. | 2026-12-04 |
| W4 · Nov 16–22 | 2026-11-20 | PR `#23`; [week4/F_progress.md](../week4/F_progress.md), [F_recovery_record.md](../week4/F_recovery_record.md), [OPERATIONS_HANDOVER.md](../../OPERATIONS_HANDOVER.md) | Clean-cache build (77 Java tests), automated real H2 recovery with Chinese paths, 4 refusal probes, handover runbook, and initial review of E's `#20`. | Executed by Codex on Windows 11 (`05532a19`); explicitly recorded as automated engineering verification, not F's independent human reproduction. | Retained as a dated W4 result. The later submitted W5 record has a different source identity and its own evidence limits. | 2026-12-04 |

### 1.2 Verified PR references

| PR | Original branch | Commit / note | Created (Shanghai) | Merged (Shanghai) |
|---|---|---|---|---|
| [#5](https://github.com/hansu650/thematic-friend-finder/pull/5) | `w1/f-research` | Runtime & handover research | 2026-11-06 | 2026-11-06 |
| [#13](https://github.com/hansu650/thematic-friend-finder/pull/13) | `w2/f-runtime` | `7c7a102` — original backup/restore scripts & 6 fixture tests | 2026-11-13 11:25 | 2026-11-13 12:44 |
| `#17` (A's fix) | `main` | `9059097` — A's UTF-8 manifest read/write fix & `F-07` Windows PowerShell 5.1 non-ASCII test | 2026-11-14 | 2026-11-14 |

### 1.3 One decision I can explain (W2/W3)

- **Context and source**: Designing `scripts/restore.ps1` (PR `#13`, commit `7c7a102`) for a file-based H2 database where operators may accidentally point `-Destination` at an active or previously populated data directory.
- **Options and reason for the choice**: Considered (a) overwriting `-Destination` in place, (b) prompting interactively to delete existing files, or (c) unconditionally refusing any existing `-Destination` before touching disk and assembling into a sibling `.restore-<guid>` staging directory before atomic `Move-Item`. Chose **(c)** because overwriting or deleting in place risks permanently destroying a live or unbacked-up H2 database on a single typo or mid-restore failure.
- **Outcome and limitation**: The existing-directory refusal is covered by historical fixture `F-04`; the later submitted W5 extract also reports unchanged database hashes for `F5-04`. These scoped checks do not guarantee recovery under every failure. Limitation: operators must explicitly supply a fresh directory and switch `APP_DATA_DIR` rather than restoring in place.
- **Record type**: Contemporaneous implementation in PR `#13` (`2026-11-13`), supplemented by retrospective code trace on `2026-12-04`.
