# F Song Peitong — public presentation facts and preparation

This revision includes public presentation facts and factual reflection prompts. Final PPT files, private reflections, MMUTube access and Moodle receipts are separate course deliverables, not required uploads for this public record.

- **Member / role:** F · Song Peitong, runtime, stopped-database recovery and operations handover.
- **Original record date:** 4 December 2026, Asia/Shanghai. Historical work keeps its actual November dates.
- **Original supplied revision:** [w6/f-presentation at d42194a](https://github.com/hansu650/thematic-friend-finder/blob/d42194a1c7055aefba69684eb3a26718e7c8b842/code/thematic-friend/docs/progress/final/F_evidence_and_review.md).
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
2. **Non-destructive overwrite protection**: Re-running `restore.ps1` against an existing restored H2 directory was rejected (`Restore destination already exists; refusing to overwrite`) and left `tongpin.mv.db` byte-for-byte unchanged (`SHA-256: 5a810bf7a071ee3f51f05648f01f20329e9920e11aced0c185d2c3cd6035a14b` before and after; source: `./logs/F_W5_build_and_recovery.txt`, 2026-12-04).
3. **Submitted build and recovery evidence**: The 4 December extract reports 81 passing Maven tests and a seed-disabled restore preserving profile, chat and event markers. The repeated candidate JAR hash is a reported value, not a verified byte-identical rebuild: the clean-build output path and original continuous output are still missing.
- **One limitation**: Backup/restore is strictly a **cold-backup** workflow for a single local file-mode H2 instance; it does not support hot/live snapshots while H2 is running, and `BackupRestore.Tests.ps1` uses text fixtures rather than a live H2 process (real H2 verification is performed separately in W5).
- **Suggested table/diagram**: Include Section **2.1 Backup–restore data flow & pre-write check order** (9-stage table) from this document.
- **Cross-references**: W5 acceptance results in Part 3 below; W6 reflection & speaking outline in Part 4 below.

---

## Part 3 — W5 Submitted Build, Cold Backup/Restore & Scoped Review

### 3.1 Candidate and execution environment

| Field | Recorded value |
|---|---|
| A's release candidate commit | `85a03f96e7c13937663762473070c5bcc7b0c6a9` (application tree `72fd3fcef18b27dffe599b228f5f6e6a471364cc`) |
| Local checkout revision built & tested | `d8609a3596eadb17a41a92fb0c47039d846a7a01` (diff vs `85a03f96` in `code/thematic-friend/{src,scripts,pom.xml}`: test-only `+95` lines in `ConversationReadStateTests.java`) |
| JAR SHA-256 reported in the extract | `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273` (the same hash string as A's published candidate; clean-build artifact provenance remains unverified) |
| OS / Shell / Java | Windows 11 (`Microsoft Windows NT 10.0.26200.0`), Windows PowerShell `5.1.26100.9818`, Oracle JDK `21.0.4` LTS (`javac 21.0.4`) |
| Ports & isolated data dirs | Source instance: `127.0.0.1:18080` (`demo` profile + `--app.demo-conversations=true` + `--app.chinese-enabled=false`); Restored instance: `127.0.0.1:18081` (`default` profile + `--app.chinese-enabled=false`, `TONGPIN_DEMO_PASSWORD` unset). Exercise root: `.local/final-f-20261204-115837` (outside Git). |
| Date / time / operator | `2026-12-04` 11:31–12:00 (`Asia/Shanghai`); executed locally on the user's Windows 11 machine via Gemini Bridge with owner approval. |

### 3.2 W5 checks (`F5-01` – `F5-05`)

The outcomes below retain F's supplied 4 December observations. I checked their source identity and internal consistency during integration. I did not independently witness the run or reproduce the exact JAR; the original log is unchanged.

| ID | Scope | Reported outcome | Steps / command / exit code | Evidence link | Limit / follow-up |
|---|---|---|---|---|---|
| `F5-01` | Build & startup, with artifact-source follow-up | **PARTIAL — build pass reported** | `.\scripts\build.ps1` exited `0` (Total time `02:05 min`, **81/81** Maven tests passed, 0 failures/errors/skips). Reported JAR SHA-256 `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273`; original artifact path and continuous build output still needed. Started on `127.0.0.1:18080`, `/login` returned HTTP 200. | [F_W5_build_and_recovery.txt](./logs/F_W5_build_and_recovery.txt) | Executed via automated PowerShell harness on owner's Windows 11 machine; manual interactive browser pass by Song Peitong can still be added if desired. |
| `F5-02` | Persistence & stopped-DB backup | **REPORTED PASS** | Signed in as `demo_zhou` and `demo_lin` in two isolated `HttpClient` cookie sessions, saved profile nickname `Zhou F-W5-1204`, sent unique message `F-W5-recovery-marker-20261204` in `/conversations/1`, saved & joined `/events/1`, confirmed English-only on `/profile?lang=zh`. Stopped JVM (`0` `.lock.db` files), ran `.\scripts\backup.ps1` (exit `0`), created `backup-20261204-115909122` (`manifest.json` SHA-256 `0967b546acada311d731890857309bd0f25c5fd1ee6712ba16e6b30d0455536c`, source `tongpin.mv.db` SHA-256 `8b5382f826f4ef1c10610fdbe862ea05dff28a02a7bc575e70afc77fdc4a2720`). | [F_W5_build_and_recovery.txt](./logs/F_W5_build_and_recovery.txt) | Uses fictional demo accounts; temporary password stayed in process memory only and is omitted from logs. |
| `F5-03` | Seed-disabled restore to new directory | **REPORTED PASS** | Ran `.\scripts\restore.ps1` to new non-existent `.local/final-f-20261204-115837/restored` (exit `0`). Pre-start `tongpin.mv.db` SHA-256 matched source (`8b5382f826f4ef1c10610fdbe862ea05dff28a02a7bc575e70afc77fdc4a2720`). Cleared `TONGPIN_DEMO_PASSWORD`, launched same JAR on `127.0.0.1:18081` with `--spring.profiles.active=default --app.chinese-enabled=false`. Verified all markers intact for both `demo_zhou` and `demo_lin`. | [F_W5_build_and_recovery.txt](./logs/F_W5_build_and_recovery.txt) | Automated HTTP verification of all markers; H2 file hash verified prior to JVM start as required. |
| `F5-04` | Overwrite rejection | **REPORTED PASS** | Stopped restored JVM on port `18081`, recorded `tongpin.mv.db` SHA-256 (`5a810bf7a071ee3f51f05648f01f20329e9920e11aced0c185d2c3cd6035a14b`). Re-ran `.\scripts\restore.ps1` targeting the existing `restored` directory: rejected (`Restore destination already exists; refusing to overwrite`), post-attempt SHA-256 unchanged (`Unchanged=True`). | [F_W5_build_and_recovery.txt](./logs/F_W5_build_and_recovery.txt) | Also confirms H2 legitimately mutates `tongpin.mv.db` once started (`8b5382f8...` → `5a810bf7...`), validating why pre-start hash checks are required. |
| `F5-05` | Handover & peer review of E | **PARTIAL** | Completed scoped technical peer review of E's permission configuration & asset runtime docs (Section 3.4 below). **Live second-person teammate walkthrough of F's handover runbook remains `PENDING`**. | Section 3.4 below | Needs one teammate (e.g., A/B/C/D/E) to execute one step of `OPERATIONS_HANDOVER.md` on their own machine and record result/friction. |

### 3.3 Recovery markers对照

| Marker | Before stop / backup (`18080`, `demo`) | After seed-disabled restore (`18081`, `default`) | Evidence / difference |
|---|---|---|---|
| Profile nickname (`demo_zhou`) | `Zhou F-W5-1204` (`hasNickname=True`) | `Zhou F-W5-1204` (`hasNickname=True`) | Identical; preserved without seeding |
| Unique message & count (`/conversations/1`) | `F-W5-recovery-marker-20261204` (`uniqueMarkerCount=1`, `zhouMsgs=7`, `linMsgs=7`) | `F-W5-recovery-marker-20261204` (`uniqueMarkerCount=1`, `zhouMsgs=7`, `linMsgs=7`) | Identical for both `demo_zhou` and `demo_lin` |
| Saved event & attendance (`/events/1`) | `savedEvent=True`, `goingEvent=True` | `savedEvent=True`, `goingEvent=True` | Identical in `/events?view=saved` and `/events?view=going` |
| English-only enforcement (`/profile?lang=zh`) | `langEn=True`, `hasZhLink=False` | `langEn=True`, `hasZhLink=False` | Identical; Chinese switch hidden |

### 3.4 Actual peer review of E (Permission configuration & asset runtime documentation)

- **Reviewed scope**: E's permission configuration and asset runtime documentation in [E_evidence_and_review.md](./E_evidence_and_review.md), [E_W5_handoff.md](./E_W5_handoff.md), `code/thematic-friend/src/main/java/com/example/thematicfriend/config/SecurityConfig.java`, `code/thematic-friend/docs/THIRD_PARTY.md`, and A's linked [W5_asset_disposition.md](../../../../../team-plan/evidence/A-2026-12-03/W5_asset_disposition.md).
- **Date / revision**: `2026-12-04`, revision `d8609a3596eadb17a41a92fb0c47039d846a7a01` (same production source, scripts and pom.xml as `85a03f96`; test source includes the additional concurrency cases).
- **What was personally read / verified**:
  1. Verified `SecurityConfig.java:19–39`: `app.review.staff-member-id` defaults to `0`, granting `ROLE_STAFF` to nobody unless explicitly configured for an existing member ID; `/staff/reports` and `/staff/reports/**` require `hasRole("STAFF")`; `ReportPermissionRegressionTests` (4 tests) passed in the 81-test Maven run on 2026-12-04.
  2. Verified E's `E5-01`–`E5-03` evidence records accurately separate fictional test fixture configuration (`staff-member-id=1` only in E's disposable fixture) from final team demo configuration, and confirm that ordinary members see only `Recorded` without internal staff notes.
  3. Verified E's 76-file asset inventory (20 reference-site assets/active fonts, 46 Unsplash stock portraits/activity photos, 10 duplicate fonts under `fonts/reference/`) against `THIRD_PARTY.md` and `W5_asset_disposition.md`: E clearly separated verified licences (`ComicNeue-OFL.txt`, `Tailwind-LICENSE.txt`, `Preline-LICENSE.txt`, original SVGs) from unresolved brand assets/fonts and kept all `PENDING` decisions explicit rather than claiming clearance.
- **Reasoned findings & operational handover implications**:
  - **Agreement**: E's permission model is fail-closed by default (`staff-member-id:0`), which is safe for local handover and restored databases—if an operator restores an H2 database without passing `--app.review.staff-member-id=<id>`, staff routes safely remain inaccessible rather than accidentally over-privileged.
  - **Actionable operational note for A/E**: (1) If the final classroom demo requires demonstrating `/staff/reports`, the handover/launch command must explicitly document the chosen fictional `app.review.staff-member-id` value; (2) because `fonts/reference/` contains 10 byte-identical duplicate font files not requested at runtime, A/C's final asset disposition (`KEEP_WITH_BASIS / REPLACE / OMIT`) should also remove unused duplicates if pruned, and any asset replacement will require a focused candidate rebuild and checksum update.
- **Review of F's work by A (Qin Tian)**: completed on 9 December for document/source consistency, links, source versions and the supplied log's internal counts. Exact rebuilt-JAR provenance and the live second-person handover remain open; this review is not a new execution certificate.

---

## Part 4 — W6 Personal Reflection Notes, PDP & Video Contribution (Public Summary)

Formal five-part reflection (`Reflection_Template.docx`), MMU Student ID, and Moodle submission receipt remain strictly **private** and are not committed to this repository.

### 4.1 Reflection notes outline (factual prompts grounded in F's evidence)

| Official section | Concrete event / evidence | Evaluation / different perspective | What I would change next time |
|---|---|---|---|
| **1. Your Project** | Contributed runtime handover research (`#5`), stopped-database H2 backup/restore scripts & fixture suite (`#13`), and the submitted Windows 11 / Java 21 build and recovery exercise (`F5-01`–`F5-04`, with the stated provenance gap). | The prototype implemented the core friendship, event and local persistence flows. The submitted extract reports 81 passing tests; provenance for the repeated candidate JAR hash still needs the original build output. Limitation: local single-instance cold backup only; live multi-user hosting and hot backups are out of scope. | Agree on a single canonical demo-seeding readiness signal and candidate commit freeze earlier so verification scripts do not race `@Order(20)` seeding. |
| **2. Your Team** | Worked as Developer for runtime/recovery; collaborated with A (who integrated `#13` and added Windows PowerShell 5.1 UTF-8 fix `#17`) and reviewed E's permission/asset handover docs. | **Norming → Performing** around W3–W5: A's `#17` fix showed constructive cross-checking where an automated test gap on non-ASCII Windows paths was turned into a permanent regression (`F-07`) rather than blame. | Schedule the second-person human handover walkthrough (`F5-05`) during W4/early W5 instead of leaving it to the final week. |
| **3. Project Management** | GitHub PRs (`#5`, `#13`, `#23`, final evidence PR), dated release candidates (`85a03f96`), and Trello tracking (`ZwaQh6f0`). | Version-pinned candidate commits and SHA-256 manifests prevented "works on my machine" ambiguity. Weakness: branch naming (`w2/f-runtime`) drifted from teaching weeks (`W3`), requiring retrospective reconciliation. | Enforce teaching-week-aligned branch prefixes and log actual work dates and hours contemporaneously in each PR. |
| **4. Ethical / Legal / Sustainability** | Kept credentials, runtime H2 files (`*.mv.db`), and private reflections out of Git; verified fictional-only test data (`demo_zhou`/`demo_lin`); reviewed E's `THIRD_PARTY.md` and 76-file asset audit. | Data minimisation and fail-closed `staff-member-id=0` reduce privacy risk in demos. However, bundled reference-site media/fonts remain `PENDING` licence disposition by A/C, and local H2 keeps this prototype on one machine and limits remote accessibility; no comparative energy saving was measured. | Complete third-party asset licence checks *before* integrating visual reference files into `static/`, rather than auditing them at W5. |
| **5. Professional Development** | Learned defensive PowerShell scripting (pre-write validation, atomic sibling staging, UTF-8 encoding pitfalls on Windows PS 5.1) and Spring Boot / H2 profile isolation (`demo` vs `default`). | Moving from "automated fixture test passes" (`#13`) to "reproducible real-H2 seed-disabled recovery on a clean checkout" (`F5-03`/`F5-04`) showed why fixture tests alone are insufficient for operational confidence. | Build a clean-room checklist early and validate handover instructions with an independent teammate on a second machine. |

### 4.2 Personal Development Plan (PDP — retrospective baseline dated 2026-12-04)

| Actual starting ability / basis | Action taken | Evidence of learning | Remaining gap | Next action / target date / measurable check |
|---|---|---|---|---|
| Familiar with basic IDE run, limited experience with reproducible CLI packaging and Windows PowerShell 5.1 encoding edge cases (baseline documented 2026-12-04). | Authored `backup.ps1` / `restore.ps1` (`#13`), traced A's UTF-8 fix (`#17`), and supplied the recorded build, real H2 cold recovery and overwrite-refusal exercise on Windows 11 / JDK 21.0.4 (`2026-12-04`). | The submitted extract reports 81/81 Maven tests, six fixture passes and one skip, plus matching pre-start/post-restore H2 hashes. The JAR hash is retained as a reported value pending stronger artifact provenance. | Live second-person handover walkthrough (`F5-05`) and cross-OS (macOS/Linux) bash equivalent of backup/restore scripts not yet executed. | Complete a timed (<10 min) handover walkthrough with one teammate on a clean directory before final freeze (original target: 2026-12-06, still unconfirmed as of 2026-12-09); measurable check: teammate builds JAR, restores backup to a fresh folder, and logs exit code `0` with zero unscripted fixes. |

### 4.3 Video contribution for A (60–90s operational handover segment)

- **Facts to explain (4)**:
  1. **Java 21 single-JAR packaging**: The build script compiles and tests the Spring Boot application. The supplied 4 December extract reports 81 passing tests; the public talk should not claim a verified byte-identical candidate rebuild while its artifact provenance is still incomplete.
  2. **Isolated local H2 storage**: Runtime data lives outside Git under `APP_DATA_DIR`; demo mode (`run-demo.ps1`) seeds fictional accounts only when opted in, while restored instances launch with `--spring.profiles.active=default` so existing data is verified without re-seeding.
  3. **Integrity-verified cold backup & atomic restore**: `backup.ps1` blocks running databases (`*.lock.db`) and writes per-file SHA-256 checksums into `manifest.json` + `manifest.sha256`; `restore.ps1` validates every checksum and path *before* writing and refuses to overwrite any existing directory.
  4. **Clear next-team handover**: `OPERATIONS_HANDOVER.md` documents exact build, backup, restore, rollback, and fail-closed `app.review.staff-member-id` configuration.
- **Evidence / pages to show**: `scripts/backup.ps1` & `scripts/restore.ps1` (at `921b4acb`), `docs/progress/final/logs/F_W5_build_and_recovery.txt` (reported 81 tests, six fixture passes / one skip, pre/post H2 hashes and overwrite refusal; exact JAR provenance pending).
- **Ownership**: F authored the original backup/restore scripts & fixture suite (`#13`) and supplied the W5 build/H2 recovery extract; A authored the base app, candidate packaging, and the `#17` Windows PowerShell UTF-8 fix (`F-07`); E authored staff permission checks and asset provenance audit.
- **One limitation**: Backup and restore require stopping the local H2 application first (cold backup only) and target Windows PowerShell; live hot backup and production multi-user deployment are outside this prototype's scope.
- **Optional 60–75s speaking outline**: *"For operations and handover, Mingle builds into a single Spring Boot JAR on Java 21 using Maven Wrapper—the submitted Windows build record reports 81 passing tests. We are retaining the original build-artifact provenance as a follow-up rather than claiming a verified byte-identical rebuild. Because Mingle uses a local file-backed H2 database kept outside Git, we added cold backup and restore scripts. Before copying, `backup.ps1` checks for H2 lock files and writes per-file SHA-256 checksums into a checksum-verified manifest. Before writing anything back, `restore.ps1` verifies the manifest hash, blocks path traversal, checks every file's size and SHA-256, and refuses to overwrite an existing directory—protecting live data from accidental loss. The submitted recovery extract records edited profile, message and event markers before backup and after a seed-disabled restart, and reports that a second restore to the occupied directory was rejected without changing its hash. The main limitation is that this is a cold-backup workflow for a single local H2 instance rather than a live production cluster."*

---

## Part 5 — Hand-in & Completion Status

| Checklist item | Status |
|---|---|
| W2/W3 historical dates & PR links (`#5`, `#13`, `#17`) checked without backdating | **COMPLETE** (unrecorded personal hours explicitly marked `UNCONFIRMED`) |
| W3 design check (data flow, failure protection, F `#13` vs A `#17`, test mapping, 3 PPT facts) | **COMPLETE** |
| W5 build (`F5-01`), cold backup (`F5-02`), seed-disabled restore (`F5-03`), overwrite refusal (`F5-04`) | **PARTIAL** — submitted results retained; original build-artifact provenance remains open (see `./logs/F_W5_build_and_recovery.txt`) |
| W5 peer review of E's permission config & asset runtime docs | **COMPLETE** (Section 3.4) |
| W5 live second-person teammate handover walkthrough (`F5-05`) | **PENDING** |
| Review of F's work by A (Qin Tian) | **COMPLETE WITH LIMITS**, 9 December: document/source/log review; artifact provenance and second-person activity remain open |
| W6 public reflection notes, PDP outline & video facts for A | **COMPLETE** |
| W6 private `Reflection_Template.docx` (with own name, MMU ID, shared MMUTube URL) & Moodle upload | **PENDING** (kept strictly private outside GitHub) |
