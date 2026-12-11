# A's W5 integration decision

Recorded 10 December 2026, Asia/Shanghai, by Qin Tian (A). I accept the existing integrated implementation and its documented technical evidence for the current local course prototype, within the boundaries below. My technical review and integration decisions are complete. The team's final human acceptance and independent review remain separate.

## Version and basis

- Reviewed main: [56e9d47](https://github.com/hansu650/thematic-friend-finder/commit/56e9d479aad6ecad0dc811fb221a750af43720c9); its [CI run 48275365341](https://github.com/hansu650/thematic-friend-finder/actions/runs/48275365341) passed.
- I checked that production source, test source, scripts, pom.xml and workflows are unchanged from the reviewed application baseline [d8609a3](https://github.com/hansu650/thematic-friend-finder/commit/d8609a3596eadb17a41a92fb0c47039d846a7a01). Later commits organise evidence and documentation.
- The distributed candidate is still [85a03f96](../2026-11-28-candidate/README.md). Its 79-test build and the later 81-test revision are different records. I do not substitute a later commit for the original candidate or combine their totals.
- This decision uses existing results and a source comparison. It does not record a new application run or another person's review.

## Decisions I have made

| Topic | My decision and reason | Evidence and remaining boundary |
|---|---|---|
| Narrow-screen inbox | Keep B's existing min-width:0 correction. The recorded inner-pane clipping and subsequent keyboard checks support this focused fix; a layout rewrite is unnecessary for this scope. | [B's record](../../../code/thematic-friend/docs/progress/final/B_evidence_and_review.md) and [C's product analysis](../../../code/thematic-friend/docs/progress/final/C_evidence_and_review.md). These are simulated viewport results; real-phone/participant checks remain separate. |
| B5-04 fixture readiness | Accept the bounded fixture-readiness wait/reload used by B's test setup and retain the first failure. I defer a new application readiness endpoint or startup-code change: the evidence explains this controlled fixture setup, but does not establish a general user-facing defect. | B's initial and retest logs remain in the linked record. Before a later demo, allow the fictional data setup to finish and confirm the intended records are visible. C may add a separate product judgement. |
| Account/session contract | Accept the current scoped behaviour: a successful password change ends the submitting session; other existing sessions remain active. Keep that limitation explicit in the explanation. | [C's account record](../../../code/thematic-friend/docs/progress/final/C_evidence_and_review.md) and [D's review](../../../code/thematic-friend/docs/progress/final/D_evidence_and_review.md). This is my integration decision; it does not count as C's response to D. |
| Messaging and Retry | Retain D's logical-send identity, server-side permission checks and per-participant monotonic read markers, together with A's delivery-unconfirmed/Retry feedback. | [D's combined evidence](../../../code/thematic-friend/docs/progress/final/D_evidence_and_review.md). Controlled local results and one-JVM concurrency checks do not establish multi-node or arbitrary-network behaviour. |
| Report receipt and staff access | Keep the member receipt as Recorded, keep internal notes with staff, and retain the default staff-member-id=0 configuration. An optional staff demonstration must use an explicitly chosen fictional member in its own prepared data. | [E's evidence](../../../code/thematic-friend/docs/progress/final/E_evidence_and_review.md) and [F's configuration review](../../../code/thematic-friend/docs/progress/final/F_evidence_and_review.md). No live role or runtime database is changed by this decision. |
| F's build and recovery return | Accept the submitted documentation and reported recovery results with their stated limits. My document/source consistency review is complete. Do not use the repeated JAR hash as proof of an independently reproduced identical binary. | [A's F review](./W5_acceptance_and_F_review.md). Original continuous build output, actual hashed artifact path and a real second-person handover remain follow-ups. |
| Existing visual assets | Keep the existing appearance and candidate inputs for this documentation iteration, consistent with the existing project choice. I defer asset replacement and removal of unused duplicates to a separately verified candidate change. | [The 76-file disposition record](./W5_asset_disposition.md) remains the source of unresolved per-file decisions. This is a change-scope decision, not new permission or a KEEP_WITH_BASIS finding. C's response and final material clearance remain open. |

## Completed scope and remaining inputs

My source/evidence review, B5-04 response, implementation choices and public GitHub handover are complete. A5-04 is received with the documented F provenance limit. A5-05 now has my technical decision; final team acceptance/freeze is still open.

B's independent review of A, C's own product/review responses, actual device/participant observations, F's missing provenance and second-person handover, and unresolved final asset decisions require their corresponding evidence. I have not signed those activities for someone else.

No new photo, PPT or video is needed to submit this public decision. Final course media and private reflection stay in the separate course workflow. See [the current public return scope](../../21_github_completion_scope.md).

## 11 December follow-up

The decisions above retain their 10 December scope. I have now merged B #62/#63, D #64 and F #65. F's [new-date build record](../../../code/thematic-friend/docs/progress/final/supplements/W5_F_build_handover.md) supplies continuous output, the actual JAR path and hash for the 11 December 81-test build. I accept this new provenance chain; it does not reconstruct the unavailable 4 December raw output or complete a second-person handover.

My [public technical closeout](./W6_public_closeout.md) supplies the outstanding source-based account/session explanation, current product judgement and presentation facts, and records my review of D's technical evidence. These additions are attributed to A. B/C/E personal or independent statements and unperformed human activities remain labelled rather than inferred from integration.
