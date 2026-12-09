# F Song Peitong — historical evidence and backup/restore design review

This revision contains Parts 1 and 2. References to the later submitted runtime extract use its original commit permalink; the W5 log is not a new result of this design review.

- **Member / role:** F · Song Peitong, runtime, stopped-database recovery and operations handover.
- **Original record date:** 4 December 2026, Asia/Shanghai. Historical work keeps its actual November dates.
- **Original supplied revision:** [w3/f-design-review at 1b8ab01](https://github.com/hansu650/thematic-friend-finder/blob/1b8ab01b60b7f2e9ea79bff5f6cab7d724c4e99a/code/thematic-friend/docs/progress/final/F_evidence_and_review.md).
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

---

## Part 2 — W3 Design & Integration Supplement (Issued 2026-12-04)

- **Code reading baseline**: `921b4acb6fad14fdcf26445321dcb2544b62a888` (verified identical for `backup.ps1`, `restore.ps1`, and `BackupRestore.Tests.ps1` at local `HEAD` `d8609a3596eadb17a41a92fb0c47039d846a7a01`).
- **Distinguishing F `#13` vs A `#17`**:
  - **F `#13` (`7c7a102`, 2026-11-13)**: Authored the core `backup.ps1` (lock-file check, timestamped backup dir, staging dir, `manifest.json` + `manifest.sha256`), `restore.ps1` (pre-write manifest/path/size/hash/unexpected-file validation, refusal of existing/nested destinations, atomic sibling staging + `Move-Item`), and tests `F-01`–`F-06`.
  - **A `#17` (`9059097`, 2026-11-14)**: Fixed Windows PowerShell 5.1 UTF-8 handling (explicit `-Encoding UTF8` when reading `manifest.json`/`manifest.sha256` and BOM-less `[Text.UTF8Encoding]::new($false)` when writing) and added `F-07` (`Windows PowerShell restores a UTF-8 manifest with a non-ASCII source path`, using fixture dir `'data-' + [char]0x8BFE + [char]0x7A0B`).

### 2.1 Backup–restore data flow, check order & prerequisites

**Operating prerequisites**:
1. **Cold backup only**: The Spring Boot / H2 process using `-DataDirectory` must be stopped first. Even if no `*.lock.db` file is present, operators must confirm process exit (e.g., Hikari `Shutdown completed`), because H2 file mode does not guarantee consistent point-in-time snapshots while open.
2. **Shell & paths**: Windows PowerShell 5.1 or PowerShell 7+. `-BackupRoot` must not equal or lie inside `-DataDirectory`; `-Destination` must not exist and must not equal or lie inside `-BackupDirectory`.
3. **Recovery launch contract**: Restored databases must be started with `--spring.profiles.active=default` and `APP_DATA_DIR=<restored>`, **not** `run-demo.ps1` (which activates the `demo` profile).

| Step / Phase | Script & exact lines | Input / interface | Validation or action (pre-write vs write) | Failure return / what it protects |
|---|---|---|---|---|
| 1. Source path & type check | `backup.ps1:22–25` | `-DataDirectory` (default `.local\data`) | **Pre-write**: `Get-FullPath -MustExist` and `-PathType Container`. | Throws if empty, missing, or a regular file; prevents backing up non-existent or wrong targets. |
| 2. Nested backup-root guard | `backup.ps1:27–32` | `-BackupRoot` (default `.local\backups`) | **Pre-write**: Rejects `$backupRootFull` equal to or prefixed by `$source\`. | Throws `"Backup destination must not be inside the source data directory"`; prevents recursive self-copy loops and polluting H2 data dir. |
| 3. Running-DB lock guard & non-empty check | `backup.ps1:34–42` | Recursive scan of `-DataDirectory` | **Pre-write**: Rejects any `*.lock.db` file; rejects 0 files. | Throws `"The database appears to be running..."` or `"No database files found"`; blocks obvious hot backups and empty snapshots. |
| 4. Staging copy, per-file SHA-256 & manifest | `backup.ps1:44–87` | All files under `$source` | **Write (atomic staging)**: Copies files into `.backup-<guid>`, computes lowercase SHA-256 and byte length per relative path, writes UTF-8 `manifest.json` (`format: mingle-h2-backup-v1`) and `manifest.sha256`, then `Move-Item` to `backup-yyyyMMdd-HHmmssfff`. `catch` cleans up `.backup-<guid>`. | Prevents half-written backup folders from appearing as valid timestamped backups on I/O failure. |
| 5. Restore path & overwrite guard | `restore.ps1:32–42` | `-BackupDirectory`, `-Destination` | **Pre-write**: Requires existing backup dir; rejects `$destinationFull` inside/equal to `$backup`; rejects any existing `$destinationFull` (`Test-Path`). | Throws `"Restore destination already exists; refusing to overwrite"`; protects live/previous databases from accidental overwrite. |
| 6. Manifest presence & integrity | `restore.ps1:44–59` | `manifest.json`, `manifest.sha256` | **Pre-write**: Requires both files; verifies 64-hex SHA-256 of `manifest.json` against `manifest.sha256`; parses JSON (`-Encoding UTF8`); checks `format -eq 'mingle-h2-backup-v1'` and `entries.Count > 0`. | Rejects incomplete, tampered, malformed, or unsupported-format backups before touching destination. |
| 7. Per-entry safety, size & checksum verification | `restore.ps1:61–79` | Each entry in `manifest.files` | **Pre-write**: `Assert-SafeRelativePath` rejects rooted paths, `:`, empty segments, `.`, `..`; `HashSet` rejects duplicate paths; validates `bytes >= 0` and 64-hex `sha256`; verifies resolved file stays inside `$backupPrefix`, exists, matches exact byte size, and matches SHA-256. | Blocks zip-slip/path traversal (`../escape.mv.db`), missing files, truncated/tampered payloads before any disk write. |
| 8. Unexpected-file check | `restore.ps1:81–85` | All non-manifest files in `$backup` | **Pre-write**: Scans all files recursively and rejects any file not listed in `$seen`. | Rejects injected/extra files in a backup directory so restored output strictly matches the checksum-verified manifest. |
| 9. Atomic staged restore | `restore.ps1:87–107` | Verified `$entries` | **Write (atomic staging)**: Copies into sibling `.restore-<guid>`, then `Move-Item` to `$destinationFull`. `catch` removes `.restore-<guid>`. | Ensures `$destinationFull` either appears completely intact or does not exist at all. |

### 2.2 Test coverage mapping (`BackupRestore.Tests.ps1`) & gap analysis

F's supplied 4 December extract reports six PowerShell fixture passes and one skip (`.\scripts\tests\BackupRestore.Tests.ps1 -SkipBuild`, exit code `0`). Its separate Maven summary reports 81 passing tests. The table transcribes those submitted results; A did not rerun them on 9 December.

| Test ID | Covered behaviour in `BackupRestore.Tests.ps1` | 2026-12-04 result | Mapped script checks / remaining gap |
|---|---|---|---|
| `F-01` | Clean PowerShell process invokes `backup.ps1` (+ optional `build.ps1 -SkipTests`) | PASS (1.86 s) | Covers clean-shell startup & script syntax. |
| `F-02` | Timestamped backup contains `manifest.json`, `manifest.sha256`, matching hash, unchanged source | PASS (0.08 s) | Covers `backup.ps1:44–87` and non-mutation of source. |
| `F-03` | `restore.ps1` reproduces fixture bytes (`demo_zhou`, `demo_lin`, connection, message) | PASS (0.21 s) | Covers happy-path restore on text fixtures (real binary H2 recovery is verified separately in W5 `F5-02`/`F5-03`). |
| `F-04` | Missing backup, `.lock.db` running-DB guard, tampered payload (size mismatch), occupied destination (`keep.txt` preserved), unsafe `../escape.mv.db` manifest path | PASS (0.17 s) | Covers core refusal paths. **Not directly tested in fixture suite**: same-size 1-byte bit-flip (checksum mismatch after size passes), unexpected extra payload file (`restore.ps1:84`), nested backup-root inside source (`backup.ps1:29`), and destination inside backup (`restore.ps1:36`). |
| `F-05` | `mvnw.cmd --batch-mode --no-transfer-progress test` | SKIP (with `-SkipBuild`; 81 tests passed in `F5-01`) | Full Maven integration suite passed 81/81 in `.\scripts\build.ps1`. |
| `F-06` | `README.md` contains `scripts\backup.ps1`, `scripts\restore.ps1`, `mvnw.cmd` | PASS (0.00 s) | Confirms key handover commands remain documented. |
| `F-07` | Windows PowerShell 5.1 restores UTF-8 manifest with non-ASCII (`课程`) source path | PASS (1.75 s) | Confirms A `#17` UTF-8 compatibility regression remains green. |

**Documentation check & reasoned judgement (no code patch required)**:
- Both `README.md` and `docs/OPERATIONS_HANDOVER.md` accurately match the current `backup.ps1` and `restore.ps1` behaviour (cold-backup requirement, `APP_DATA_DIR`, `default` profile on restore, pre-start hash check, and existing-directory refusal).
- **Operational observation from 2026-12-04 live run**: When launching with `--spring.profiles.active=demo --app.demo-conversations=true`, `DemoConversations` (`@Order(20)`) BCrypt-hashes 22 demo accounts after `DemoData` (`@Order(10)`). Automated scripts polling `/login` for HTTP 200 may log in as `demo_zhou` before `DemoConversations` finishes committing its 3 seeded conversations; waiting briefly or polling `/connections` avoids a race during scripted checks. No application bug or candidate-impacting code change is warranted, so no code PR is opened.

### 2.3 Three verifiable English facts for A's working presentation

1. **Pre-write integrity & atomic staging**: `scripts/restore.ps1` verifies `manifest.sha256`, JSON format (`mingle-h2-backup-v1`), safe relative paths (blocking `..` traversal), exact file sizes, per-file SHA-256 digests, and unexpected payload files *before* writing to disk, then stages into a sibling `.restore-<guid>` folder before `Move-Item` (source: `code/thematic-friend/scripts/restore.ps1:32–107` at `921b4acb`).
2. **Non-destructive overwrite protection**: Re-running `restore.ps1` against an existing restored H2 directory was rejected (`Restore destination already exists; refusing to overwrite`) and left `tongpin.mv.db` byte-for-byte unchanged (`SHA-256: 5a810bf7a071ee3f51f05648f01f20329e9920e11aced0c185d2c3cd6035a14b` before and after; source: [the original submitted W5 extract](https://github.com/hansu650/thematic-friend-finder/blob/8be255e47b377eb520cdb1378898e3d4b0445d07/code/thematic-friend/docs/progress/final/logs/F_W5_build_and_recovery.txt), 2026-12-04).
3. **Submitted build and recovery evidence**: The 4 December extract reports 81 passing Maven tests and a seed-disabled restore preserving profile, chat and event markers. The repeated candidate JAR hash is a reported value, not a verified byte-identical rebuild: the clean-build output path and original continuous output are still missing.
- **One limitation**: Backup/restore is strictly a **cold-backup** workflow for a single local file-mode H2 instance; it does not support hot/live snapshots while H2 is running, and `BackupRestore.Tests.ps1` uses text fixtures rather than a live H2 process (real H2 outcomes are reported separately in the W5 extract).
- **Suggested table/diagram**: Include Section **2.1 Backup–restore data flow & pre-write check order** (9-stage table) from this document.
- **Cross-references**: W5 and W6 are later weekly supplements, not included in this W3 change. Runtime observations here refer to the original submitted extract linked above.
