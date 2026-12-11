# Mingle repository guide and evidence map

Updated **11 December 2026, Asia/Shanghai**. Prepared by Qin Tian (A) to make the public project easy to inspect and cite. This index brings together the existing source, merged work, tests and dated evidence. See the [current public hand-in map](./21_github_completion_scope.md) for the accepted closeout and the historical limits retained in individual records. Each linked record retains its own execution date, version and scope.

Repository: [hansu650/thematic-friend-finder](https://github.com/hansu650/thematic-friend-finder). Start with the [project README](../README.md), then use the sections below for a specific claim. For a fixed version in a reflection, use the commit permalink attached to that evidence or GitHub's file permalink.

## Public deliverables

| Deliverable | Available evidence |
|---|---|
| Working application source | [Spring Boot project](../code/thematic-friend/), [Java](../code/thematic-friend/src/main/java/com/example/thematicfriend/), [templates and static assets](../code/thematic-friend/src/main/resources/) |
| Build, setup and demonstration | [Application README](../code/thematic-friend/README.md), [local demo](../code/thematic-friend/docs/LOCAL_DEMO.md), [versioned candidate guide](../code/thematic-friend/docs/CANDIDATE_README.md) |
| Requirements and scope | [Product backlog](./04_product_backlog.md), [implementation boundaries](../code/thematic-friend/docs/BASELINE.md), [acceptance framework](./14_final_acceptance_and_assessment.md) |
| Design and contracts | [Editable design pack](../code/thematic-friend/docs/design/README.md), [shared contracts](../code/thematic-friend/docs/CONTRACTS.md), [4 December interface review](./evidence/A-2026-12-03/W3_interface_review_2026-12-04.md) |
| Tests and reproducible evidence | [Java tests](../code/thematic-friend/src/test/java/com/example/thematicfriend/), [Windows tool tests](../code/thematic-friend/scripts/tests/), [CI workflow](../.github/workflows/mingle-java.yml), [candidate record](./evidence/2026-11-28-candidate/README.md) |
| Operations handover | [Operations guide](../code/thematic-friend/docs/OPERATIONS_HANDOVER.md), [F recovery record](../code/thematic-friend/docs/progress/week4/F_recovery_record.md), [A's review of F's saved evidence](./evidence/A-2026-12-03/W5_acceptance_and_F_review.md) |
| Public contribution history | [Team roster](./00_team_roster.md), [contribution map](./15_contribution_and_ownership.md), [merged PRs](https://github.com/hansu650/thematic-friend-finder/pulls?q=is%3Apr+is%3Amerged) and the member records below |
| Dated presentation archive | [Archived working slide deck](./evidence/A-2026-12-03/Mingle_Group2_30_slides_2026-12-02.pptx), [script](./evidence/A-2026-12-03/W6_demo_script.md), [screenshots](./evidence/A-2026-12-03/screenshots.md) |

The design pack records the 14 November system. Its chat diagram predates the later retry implementation. Use the current source, [D's send contract](../code/thematic-friend/docs/progress/week4/D_send_contract.md) and the 4 December interface review for logical-send deduplication and retry behaviour.

## Member contributions and technical coverage

| Member | Implemented work and reviewable evidence | Current record |
|---|---|---|
| A Qin Tian | Baseline, discovery, shared interface and activity flow; integration, design, candidate packaging and regression fixes. Main references: #8/#9, #12/#15, #17-#19, #22, #26-#30, #32/#39/#41. | [A W1-W6 archive](./evidence/A-2026-12-03/README.md), [dated PR chronology](./evidence/A-2026-12-03/PR_chronology.md) |
| B Wang Yikai | Profile preview and interest selection (#16), responsive inbox/keyboard improvement (#25), and W2/W3/W5/W6 evidence (#43-#46). | [B evidence](../code/thematic-friend/docs/progress/final/B_evidence_and_review.md), [candidate reproduction](../code/thematic-friend/docs/progress/final/B_W5_reproduce.md) |
| C Tao Jiacheng | Product Owner and account/session contribution (#11); product acceptance (#24), historical evidence (#37) and candidate checks (#38). | [C W2 record](../code/thematic-friend/docs/progress/week2/C_W2_evidence_review.md), [C candidate record](../code/thematic-friend/docs/progress/final/C_evidence_and_review.md) |
| D Zhou Ziyue | Unread/history (#10), idempotent send/retry (#21), W2 history (#36), interface/concurrency evidence (#40/#47), and W5 chat acceptance (#48). | [Combined D record](../code/thematic-friend/docs/progress/final/D_evidence_and_review.md), [preserved W2 revision](./evidence/D-2026-12-04/W2_historical_evidence.md) |
| E Wu Zhuoda | Restricted report review (#14), safety regression (#20), W2/W5 permission/material evidence (#31), later research/design follow-ups (#52/#54/#55), and public W6 facts (#53). | [E evidence](../code/thematic-friend/docs/progress/final/E_evidence_and_review.md), [E handover](../code/thematic-friend/docs/progress/final/E_W5_handoff.md) |
| F Song Peitong | Backup/restore tools (#13), saved build/recovery/operations evidence (#23), and reviewed W2/W3/W5/W6 returns (#56–#59). | [Reviewed W2/W3/W5/W6 return](../code/thematic-friend/docs/progress/final/F_evidence_and_review.md), [original W4 recovery](../code/thematic-friend/docs/progress/week4/F_recovery_record.md) |

All six members' public returns are now integrated within the accepted closeout scope. C supplied [W3 account design and the technical response to D](../code/thematic-friend/docs/progress/final/supplements/W3_C_account_design_review.md) in [#68](https://github.com/hansu650/thematic-friend-finder/pull/68) and [W6 presentation facts](../code/thematic-friend/docs/progress/final/supplements/W6_C_presentation_facts.md) in [#67](https://github.com/hansu650/thematic-friend-finder/pull/67). D supplied [W6 facts](../code/thematic-friend/docs/progress/final/supplements/W6_D_presentation_facts.md) in [#64](https://github.com/hansu650/thematic-friend-finder/pull/64). F's [11 December build-provenance supplement](../code/thematic-friend/docs/progress/final/supplements/W5_F_build_handover.md), merged in [#65](https://github.com/hansu650/thematic-friend-finder/pull/65), links the new continuous build output and actual JAR hash. The unavailable 4 December raw output and the historical handover limits remain separate; no additional public return is requested for this closeout.

Historical research labels, upload accounts and personal participation are distinguished in the member records. A branch or PR label alone does not establish who personally drafted, ran or reviewed an item.

## Weekly history

The `w1/` to `w6/` prefixes are retained task identifiers. Some early `w2/` development PRs occurred during teaching week 3. The [six-week plan](./16_six_week_evidence_plan.md) explains the calendar; the following map follows the retained repository labels and records the later evidence supplements explicitly.

| Task family | Public record |
|---|---|
| W1 - research | [Original team research](../docs/research/week1/README.md); all six `w1/<member>-research` branches are retained. |
| W2 - initial implementation and historical evidence | A baseline/discovery, B profile, C accounts, D conversation, E safety and F runtime branches; later B/C/D/E/F historical records are linked in the member table. |
| W3 - integration and design supplements | A verification/design and interface review; B design review; D conversation contracts/concurrency; E report/receipt design and F backup/restore contracts. C's account-design supplement and technical response to D are integrated in #68. |
| W4 - product and reliability improvements | A confirmation/stickers, B usability, C acceptance, D retry, E safety regression and F recovery/operations evidence. |
| W5 - integrated candidate and scoped acceptance | [Candidate identity and actual checks](./evidence/2026-11-28-candidate/README.md); A integration and B/C/D/E candidate records. F's new 11 December continuous build provenance is integrated in #65. The original 4 December output remains NOT RECOVERABLE; historical recovery/handover records retain their stated scope. |
| W6 - evidence and presentation preparation | A's public archive and B/C/D/E/F sourced presentation facts, including C #67 and D #64. The final PPT need not be uploaded; recording and private reflections follow the course submission process. |

**Branch retention:** keep every W1-W6 task branch after merging. New branches use `w<week>/<member-letter>-<task>` without `codex/` or a date suffix. Task completion is recorded through actual changes and evidence; empty branches are not needed for private coursework.

### Historical references reconciled on 4 December

- F's merged [#23](https://github.com/hansu650/thematic-friend-finder/pull/23) head is retained at [`w4/f-release-reproduction`](https://github.com/hansu650/thematic-friend-finder/tree/w4/f-release-reproduction), commit `18abbf1b836b97d5960de773666962505dc572c9`.
- E's merged [#31](https://github.com/hansu650/thematic-friend-finder/pull/31) head is retained at [`w5/e-evidence`](https://github.com/hansu650/thematic-friend-finder/tree/w5/e-evidence), commit `1fd22d5f77b76e80ab9ec98d302e6e3469a70df3`.
- D's W2 revision at `5578433043f23fdf21b9bdf3802a8f3b6c07cded` is [archived byte-for-byte](./evidence/D-2026-12-04/W2_historical_evidence.md). Its [original file](https://github.com/hansu650/thematic-friend-finder/blob/5578433043f23fdf21b9bdf3802a8f3b6c07cded/code/thematic-friend/docs/progress/final/D_evidence_and_review.md) remains a dated historical record. The current combined D file from #48 is preserved, including its W3 contract tables and W5 evidence.
- C's old combined archive at `w2/c-evidence-archive` is retained as history. The accepted records are the split merged [#37](https://github.com/hansu650/thematic-friend-finder/pull/37) and [#38](https://github.com/hansu650/thematic-friend-finder/pull/38); closed #33/#49 do not require another copy of the same work.

## Verification and version scope

| Evidence | Version and supported scope |
|---|---|
| Latest tested integration | [`d342be17c04450795db9177954a49d547795e511`](https://github.com/hansu650/thematic-friend-finder/commit/d342be17c04450795db9177954a49d547795e511), after C #68/#67. [CI run 48757055372](https://github.com/hansu650/thematic-friend-finder/actions/runs/48757055372) passed `verify`, `backup-windows` and `candidate-windows`. Later navigation/status edits leave application, test, script and workflow inputs unchanged. |
| 4 December integration baseline | [`d8609a3596eadb17a41a92fb0c47039d846a7a01`](https://github.com/hansu650/thematic-friend-finder/commit/d8609a3596eadb17a41a92fb0c47039d846a7a01), after D's #48, retains its own [passing CI](https://github.com/hansu650/thematic-friend-finder/actions/runs/47254760040) and dated evidence. |
| Distributed candidate | Source `85a03f96e7c13937663762473070c5bcc7b0c6a9`; distributed JAR SHA-256 `fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273`. [Manifest, checks and limits](./evidence/2026-11-28-candidate/README.md). The binary ZIP was distributed locally; build instructions are public. |
| Integration and recovery | [28 November regression/fix record](../code/thematic-friend/docs/releases/2026-11-28-a-recovery.md), plus the candidate's recorded startup, English and persistence checks. |
| Member acceptance | B's candidate/UI checks, C's product/account checks, D's retry/boundary checks and E's permission checks are linked above. C rebuilt the candidate from the same source and records its own different JAR hash. |
| Historical F recovery | [20 November recovery record](../code/thematic-friend/docs/progress/week4/F_recovery_record.md) identifies its own earlier source and environment. It is retained with that scope. |
| Repository closeout | Preserves the application tree, current combined D evidence, tests, runtime data and existing PPT. Changes are navigation, public evidence organisation and retained branch/history references. |

The distributed candidate and current main are separate evidence identities. Later main includes supplementary tests and evidence; test counts from different revisions are not added together. A documentation-only update does not create a new application test result.

## Coursework follow-through and product limits

The public source and technical evidence can be referenced now. C's technical response to D and C/D's presentation facts are received, and F's new-date build provenance is documented. The [final public hand-in map](./21_github_completion_scope.md) supersedes older missing-return reminders; there are no further public hand-in requests within the accepted scope.

Dated evidence still distinguishes technical review from a named person's independent opinion, and controlled tests from actual device or participant activity. Classroom observations and the later startup walkthrough belong to their separate dated course records; they do not establish that a cold backup/restore was performed. Final asset decisions, narration, the group video and private reflections follow the coursework workflow below.

The prototype runs as one local application with H2. Changing a password signs out the submitting session while other existing sessions remain active; current chat eligibility still depends on authentication and an active connection. Browser retry/concurrency evidence has a controlled scope, rather than establishing behaviour for every network condition or a multi-node deployment.

[Third-party source notes](../code/thematic-friend/docs/THIRD_PARTY.md) and the [itemised asset decisions](./evidence/A-2026-12-03/W5_asset_disposition.md) retain the status of presentation and demonstration materials.

The repository's slides are a dated working archive. Final slides can remain local and are not a GitHub completion gate. Finish the presentation, rehearse and record the group video for MMUTube, then include its accessible URL in each member's individual reflection for Moodle. Private reflection answers, student IDs and submission receipts stay with the personal submissions; this public repository does not need copies of every graded assignment.
