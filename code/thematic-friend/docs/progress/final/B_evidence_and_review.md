# B Wang Yikai — evidence and review

Prepared on **4 December 2026 (Asia/Shanghai)**. This is a retrospective evidence index and new technical supplement, not a backdated work diary.

**Operator and attribution:** Codex inspected sources, prepared these documents and executed the explicitly identified automated checks at Wang Yikai's request. Wang Yikai's personal participation, independent interpretation, real-user observation and peer reviews remain unconfirmed unless a later named, dated entry supplies evidence. No hours, personal experiences, participant results or human approval are invented.

The user requested separate W2, W3, W5 and W6 deliveries. Each week's ZIP contains its own fragment and supporting files. GitHub changes append the fragments to this one canonical record in order. The earlier [W4 evidence](../week4/) and [merged PR #25](https://github.com/hansu650/thematic-friend-finder/pull/25) remain separate historical sources.


## W2 — historical evidence and attribution

### Historical chronology

| Teaching calendar | Original source label | Verified creation / merge, Asia/Shanghai | Evidence and attribution |
|---|---|---|---|
| Teaching W2, 2–8 November | [PR #6](https://github.com/hansu650/thematic-friend-finder/pull/6), `w1/b-research` | 6 Nov 09:49:41 / 10:00:32 | PR author **Tryitaga1n**. The source document says **“Member: B (Ziyue Zhou)”**, which differs from Wang Yikai. Treat as a historical team source; Wang Yikai's participation is **PENDING**, not established by the B label. |
| Teaching W3, 9–15 November | [PR #16](https://github.com/hansu650/thematic-friend-finder/pull/16), `w2/b-interface` | 13 Nov 16:38:47 / 16:49:37 | PR author **Milkwort-father**. It records live profile preview and the five-interest limit. Account authorship establishes the submitted PR, not who independently wrote, understood or tested every line. Wang Yikai's actual actions remain **PENDING**; Codex assistance is disclosed in this record. |

Both PRs were merged. Creation and merge timestamps do **not** establish the date work began. The exact UTC values, Shanghai conversions and commit IDs are in [B_W2_history_sources.json](logs/B_W2_history_sources.json). The W3 task pack's 08:38/08:49 values are UTC; Shanghai time is UTC+8, as shown above.

### What the historical sources actually contain

[PR #6's original document](https://github.com/hansu650/thematic-friend-finder/blob/a54a17cf3a6069ed27db2da9aaf46ff71dfb9e04/docs/research/week1/B_Interface_and_Navigation_Research.md) compares public Tantan/Soul pages and supplied interface captures: navigation, primary actions, mobile priorities, and empty/error states. It contains four images, two adoption ideas, one rejected pattern, three recommendations, a user story and four proposed acceptance criteria. Its stated method excludes live matching, paid features, account creation and user contact. These dated source claims are not a fresh test of those products.

A useful design rationale in that source is to make the primary action recognizable and explain empty states with a next step. This is compatible with keeping profile editing, saving and navigation explicit. **A causal claim that Wang Yikai used this research to make PR #16 is not verified** and must be supplied by the person involved.

[PR #16's submitted revision](https://github.com/hansu650/thematic-friend-finder/tree/b8e2e394ad3c122be01a18bc32d3097657d93a7d) contains the implemented preview/interest interaction and historical test evidence. This submission does not reimplement or resubmit that merged feature. Historical test totals in PR #16 are inherited evidence; the W3 supplement separately identifies tests actually rerun on 4 December.

### Preview, save and refresh — current technical explanation

- **Preview changes:** typing updates the card in the current browser document. The preview code does not submit the draft or update the database.
- **Save changes:** the form submits to `POST /profile`. Validation and allowed-value checks run before the authenticated account is updated. Success redirects to `GET /profile`.
- **Refresh changes:** refreshing an unsaved edit page reloads saved values; refreshing after a successful save shows the newly saved values. A validation-error page can still show rejected input without making it persistent.

**Reasoned retrospective judgement (Codex, 4 December):** retain an explicit save boundary and visible unsaved feedback. Immediate visual feedback helps people check a draft, while a separate save action gives a clear persistence decision. The limitation is that unsaved edits can be lost on reload; current tests do not establish that real users understand this distinction. This is a sourced technical judgement, **not Wang Yikai's claimed personal recollection**.

The point for Wang Yikai to explain personally next is: why a server validation-error page may display the attempted input while a later fresh GET still displays the old saved profile. Use `AccountController.saveProfile`, its early error return and `accounts.update` boundary as the evidence.

### Personal action and assistance record

| Scope | Verified action / existing evidence | Wang Yikai's own action | Assistance / uncertainty |
|---|---|---|---|
| Early navigation research | PR #6 and original source inspected on 4 December by Codex | PENDING: identify whether/how involved | Different source name and account; do not claim ownership without confirmation |
| Profile implementation | PR #16 and its merged history inspected by Codex | PENDING: identify personally written, checked or explained parts | AI/team assistance must be described by actual involvement; account identity alone is insufficient |
| This supplement | Codex checked chronology, code contracts and source attribution | PENDING: personal review and interpretation | Prepared on 4 December; no retrospective hours claimed |

**Status:** historical source audit prepared; personal attribution and independent explanation **PENDING**. No human review is signed off.
