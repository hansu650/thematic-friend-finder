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

## W3 — design and integration supplement

**New work date:** 4 December 2026, Asia/Shanghai. **Actual operator:** Codex. The task was issued on 4 December; this new review is not evidence of work performed in teaching W3. Historical W3 implementation is PR #16 above.

**Reading revision:** `921b4acb6fad14fdcf26445321dcb2544b62a888`.  
**Runtime tested:** A's candidate source `85a03f96e7c13937663762473070c5bcc7b0c6a9`, independently exported with 529 Git blobs verified. The candidate-to-reading-revision diff under the application adds only E's evidence documents, logs and captures; application `src/` and existing executable checks are identical. The source manifest and W5 build record establish this relationship.

### State and persistence contract

| State | Browser / rendered state | Persistent state | Transition and source |
|---|---|---|---|
| Initial GET | Fields and preview are rendered from `ProfileForm(member)`; JavaScript captures an initial form-state string | Current authenticated member's saved values | [AccountController.profile](https://github.com/hansu650/thematic-friend-finder/blob/921b4acb6fad14fdcf26445321dcb2544b62a888/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountController.java) and [profile.html](https://github.com/hansu650/thematic-friend-finder/blob/921b4acb6fad14fdcf26445321dcb2544b62a888/code/thematic-friend/src/main/resources/templates/profile.html) |
| Unsaved editing | Input/change events update text, selected tags, count and `data-dirty`; status is debounced by 300 ms | Unchanged; preview code sends no request | [profile-preview.js: render/state/change](https://github.com/hansu650/thematic-friend-finder/blob/921b4acb6fad14fdcf26445321dcb2544b62a888/code/thematic-friend/src/main/resources/static/js/profile-preview.js). Reset restores that document's initial inputs, not a new server fetch |
| Validation failure | POST returns the profile view with attempted values and field errors; those values may appear in the preview | Unchanged: the error return occurs before `accounts.update` | `@Valid ProfileForm`, allowed interest/goal checks and `BindingResult.hasErrors()`. On this page, resetting is not proof of returning to persisted data; use a fresh GET |
| Save success and refresh | Valid POST redirects to GET; fields/card are rendered from updated account data | Updated through transactional `AccountService.update` | [AccountService.update](https://github.com/hansu650/thematic-friend-finder/blob/921b4acb6fad14fdcf26445321dcb2544b62a888/code/thematic-friend/src/main/java/com/example/thematicfriend/account/AccountService.java). A later GET/reload reads saved values |

For back/forward cache restoration, `pageshow` reloads only when `event.persisted` is true. The rationale is to avoid presenting a restored stale draft as the saved profile. It trades away restoration of an unsaved draft and adds a request. This branch was **read in source only** in this run; actual BFCache restoration and assistive-technology behavior were not exercised.

### Five interests and responsibility boundaries

The template supplies `data-max="5"`. On a sixth checked interest, the change handler immediately unchecks **that new choice**, preserves the existing five, rerenders the count and names the rejected interest in feedback. Mouse and Space input are covered by the existing B-02 check.

This is interaction guidance, not an authoritative security boundary. [ProfileForm](https://github.com/hansu650/thematic-friend-finder/blob/921b4acb6fad14fdcf26445321dcb2544b62a888/code/thematic-friend/src/main/java/com/example/thematicfriend/account/ProfileForm.java) has `@Size(max=5)`; `AccountController.saveProfile` invokes bean validation and rejects interests/goals outside the allowed sets before saving. The service also checks allowed values and removes duplicate interests, but **does not independently repeat the five-item size annotation**. Callers must not assume that the service alone enforces every form constraint. The JavaScript-disabled browser case actually submits six interests and verifies rejection without persisted-data loss.

### One reasoned decision and its limits

**Decision:** retain `textContent` for user-supplied preview strings and create tag nodes followed by `replaceChildren`, rather than interpolating draft input into HTML.

**Evidence and reason:** the inspected script assigns nickname, bio and labels as text. This gives the intended literal-text preview and avoids treating an HTML-like draft as executable markup. B-03 actually typed markup-like values and checked that no injected image/script node or dialog appeared.

**Limits:** this narrow browser test is not a complete XSS/security audit. It does not prove every rendering path is safe. The existing 300 ms status debounce reduces per-keystroke updates in the code, but these checks verify eventual status text and ARIA attributes, **not a measured 300 ms timing guarantee or what a screen reader speaks**. No new product change is justified by this review. Wang Yikai's independent explanation/agreement remains **PENDING**.

### Test map and actual execution

Command: `node scripts/profile-browser/run-profile-check.mjs`, from the verified candidate export. Operator: Codex, 4 December. **Exit 0, 7/7 groups passed**. Edge/Chromium 158.0.4370.45; Playwright 1.62.1; Node 24.21.0; Java 21.0.12.1+1; fresh loopback-only H2 data and fictional accounts.

| Existing check | Actual covered behavior | Important boundary |
|---|---|---|
| B-01 | All preview fields update; no draft POST; unsaved reload restores data; explicit save persists | Automated evidence, not a comprehension study |
| B-02 | Mouse/Space fifth/sixth choice, preserved selection, feedback and count | Does not test a human screen reader |
| B-03 | Inert HTML-like input and 30/300-character values at 390px | One defined input set, not a complete security audit |
| B-04 | Profile field Tab order, outline, native select/checkbox/reset and status | This script initially focuses a field programmatically; it is not a whole-session keyboard-only test |
| B-05 | Profile and related navigation at 1440/390px, active destination and overflow | Desktop viewport simulation |
| B-06 | Development English/Chinese labels and emulated reduced motion | `TONGPIN_CHINESE_ENABLED=true` intentionally; this is not final-language acceptance |
| B-FALLBACK | No-JavaScript valid save and server rejection of six interests with unchanged saved data | Directly covers the client/server boundary |
| Java `PrototypeFlowTests.profileValidationAndOwnership` | Valid profile update, authenticated ownership, invalid nickname/goal/interest | Included in the 79-test W5 build; does not by itself claim the six-interest browser scenario |

See [B_W3_profile_results.json](logs/B_W3_profile_results.json) and [B_W3_profile_console.log](logs/B_W3_profile_console.log). The profile runner is unchanged. W5 separately checks final English mode and full keyboard routes. **Not rerun/covered:** actual BFCache restoration, measured announcement timing, real phone/IME, real screen reader, participant observation.

### Three presentation facts for A

1. **“Editing the profile updates a local preview; the saved profile changes only after a valid explicit save.”** Evidence: B-01 and the state table.
2. **“The interface preserves the first five selected interests and explains why a sixth is not added; the server also rejects an oversized submitted list.”** Evidence: B-02, B-FALLBACK and `ProfileForm`.
3. **“The preview inserts user text as text nodes, and the tested HTML-like draft remained inert.”** Evidence: B-03 and `profile-preview.js`.

**One limitation to say aloud:** “These are automated browser checks. Real users' understanding, physical phone keyboards and screen-reader output still need testing.”

**Suggested visual:** the four-row state table above, showing browser state separately from persistence. It can be reused as a table; if redrawn as a new figure, the task pack requests Comic Sans MS for ordinary figure text. No slide deck is presented as final or modified here.

**Status:** technical supplement and new automated evidence prepared. Personal review/interpretation and C/A review remain **PENDING**; W5 and W6 are separate submissions.

## W5 — candidate UI and keyboard verification

**Actual date/operator:** 4 December 2026, Asia/Shanghai; Codex automated technical checks. Wang Yikai confirmed that no new participant, physical-phone or C/A human-review records are available. Those requirements remain **PENDING / NOT COVERED**.

### Candidate and environment

- A's [candidate record](https://github.com/hansu650/thematic-friend-finder/blob/921b4acb6fad14fdcf26445321dcb2544b62a888/team-plan/evidence/2026-11-28-candidate/README.md) identifies source **`85a03f96e7c13937663762473070c5bcc7b0c6a9`** and application tree **`72fd3fcef18b27dffe599b228f5f6e6a471364cc`**. This is an acceptance candidate, not a claim of final freeze.
- The application was independently exported to an isolated task directory; **529 files matched their Git blob SHA**. [B_W5_source_integrity.json](logs/B_W5_source_integrity.json) records each file. Product sources were not edited.
- Local rebuilt JAR SHA-256: **`fbfac88545abf1b56b44f9249d8ef2e45d0e0cb50b3ccd19dbbc355ddc365273`**. It is byte-identical to the JAR hash in A's published candidate record; it was rebuilt locally, not downloaded from A's private bundle.
- Windows; Temurin Java 21.0.12.1+1; Node 24.21.0; Playwright 1.62.1; Edge/Chromium 158.0.4370.45. **390×844 is a desktop-emulated viewport**, not a physical phone.
- Fresh fictional H2 data; `demo` profile; loopback address; dynamically reserved ports; randomly generated ephemeral passwords. W5 ran with `TONGPIN_CHINESE_ENABLED=false`. The independent W3 language regression deliberately enables development languages.
- Servers and browsers created by the checks were closed. Passwords, private server logs, H2 data and private reflections are excluded from public packages.

Build: existing `scripts/build.ps1` with `MAVEN_ARGS=--offline`, reusing local dependencies. **Exit 0; 79 tests, 0 failures, 0 errors, 0 skipped; BUILD SUCCESS at 09:08:25 +08:00.** The first online attempt was deliberately interrupted during slow execution (its log ends after progress into the test suite); it is not counted as a passing completed build. The original and successful attempt summaries are preserved in [B_W5_build_summary.log](logs/B_W5_build_summary.log). Raw logs remain local.

### Cases and evidence

| Case | Actual execution and result | Status / limitation |
|---|---|---|
| B5-01: narrow inbox | At 390px, list/search/contact rows/unread badges stay inside the 348px pane and 350px workspace. Search filters seeded contacts; Unread shows the two fictional unread counts (1 and 4). Tab/Shift+Tab returns from Unread to All, and from Send to the message input, with visible unobscured focus. Fictional message sends successfully. | **PASS after fixture-readiness correction**, 09:11:48–09:12:12 +08:00. Desktop emulation only |
| B5-01: complete keyboard route | Keyboard login, profile edit/reset/save, Meet control, event save and conversation send; 30/300-character drafts; final English guard. | **PASS in initial run**. No product input changed; this unaffected group was not needlessly repeated |
| B5-02: neutral participant tasks | Two task cards and an anonymous observation form are ready below. **0 participants; 0 sessions conducted**. | **PENDING**, no success rates or invented quotes |
| B5-03: physical phone | No real device/OS/browser/IME session supplied or run. | **NOT COVERED**: virtual keyboard, IME composition, touch targets with a real finger, keyboard-induced scrolling/occlusion |
| B5-04: finding and retest | Initial fresh-start page had no contact rows. The test expected fixtures too early. The revised harness explicitly waits for seeded contacts before measured actions, preserving the original failure. Retest required one reload / 1,375ms and found two contacts, then passed. | Test setup changed only. A startup-seeding race is the source-supported interpretation, not a proven general user defect. C's decision / A's product response remain **PENDING** |
| B5-05: review A integration | Codex read PR #26's native Retry/button, feedback and send-state diff, and the retained inbox minimum width. The existing retry suite passed **11/11** on this candidate. | **Technical review prepared**. Wang Yikai's independent human review and C's review of B remain **PENDING** |

Initial result: [B_W5_browser_initial.json](logs/B_W5_browser_initial.json), **exit 1**, one failed fixture-dependent inbox group and one passed keyboard group. Retest: [B_W5_browser_retest.json](logs/B_W5_browser_retest.json), **exit 0**, only the affected inbox group. Both [initial harness](logs/B_W5_browser_runner_initial.mjs) and [revised harness](logs/B_W5_browser_runner.mjs) are retained. This is not an “all green first run” claim.

The readiness inference is supported by separate transactional [DemoData and DemoConversations startup runners](https://github.com/hansu650/thematic-friend-finder/blob/85a03f96e7c13937663762473070c5bcc7b0c6a9/code/thematic-friend/src/main/java/com/example/thematicfriend/bootstrap/DemoConversations.java), the empty initial response, the successful later route in the same run and the bounded setup reload on retest. If C/A want a stricter demo-ready signal, they should decide and track that separately. No product code fix has been merged or silently attributed to A.

### Technical review of A's shared UI change

Scope: [PR #26](https://github.com/hansu650/thematic-friend-finder/pull/26), especially [chat.js](https://github.com/hansu650/thematic-friend-finder/blob/85a03f96e7c13937663762473070c5bcc7b0c6a9/code/thematic-friend/src/main/resources/static/js/chat.js) and [reference-ui.css](https://github.com/hansu650/thematic-friend-finder/blob/85a03f96e7c13937663762473070c5bcc7b0c6a9/code/thematic-friend/src/main/resources/static/css/reference-ui.css).

**Opinion (Codex, 4 December):** the native `button type=button` labelled Retry is preferable to a text-only retry instruction because it exposes an actual keyboard-operable action and a focus style. “Delivery unconfirmed” also distinguishes a lost acknowledgement from a definitive rejection. Retry uses the pending message's original body and client identity; the server-side idempotency work belongs to D. A integrated the retry UI/feedback behavior. B's earlier `min-width:0` fix from PR #25 is **retained**, not newly authored in PR #26.

**Actual supporting run:** `MINGLE_CHECK_SCRIPT=retry-check.mjs`; `node scripts/conversation-browser/run-conversation-check.mjs`; final English; 11 checks passed, exit 0. The controlled lost-response scenario confirmed exactly one logical message after keyboard retry. The suite also covered changed drafts, late failure after poll confirmation, sticker/draft separation, explicit rejection and access loss. [B_W5_retry_results.json](logs/B_W5_retry_results.json) contains the real assertions. Network failure/rejection conditions were deliberately injected; they are not reports of a live outage.

**Limits:** this does not establish that a participant understands “unconfirmed,” that a screen reader announces it correctly, or that the small Retry target is comfortable on a physical phone. Human opinion, date and name must be added by the actual reviewer. No peer approval is implied by the automated pass.

### Neutral task cards and observation form

Facilitator setup: use only the agreed candidate, isolated fictional accounts and an available fictional event/contact. Explain voluntary participation and the ability to stop; ask whether anonymous task notes may be kept. Do not record identifying information, real chats, passwords or a participant's face. Do not coach the path before the attempt; record any help actually given.

**Card 1 — later plan:** “Find an activity that interests you and keep it somewhere you can find it later. Tell me whether you are now taking part in that activity, and what makes you think so.”

**Card 2 — conversation:** “Find someone you can chat with and send this fictional sentence: ‘Hello, this is a practice message.’”

After the unaided attempt, ask what the person expected and what indicated the outcome. Neither card gives button names or a route. An observer may compare the explanation with the application's separate saved/attendance states only after the participant has responded.

| Anonymous ID | Consent for anonymous notes | Actual date/device/browser | Task | Outcome / evidence | Hints given | Participant interpretation | Follow-up |
|---|---|---|---|---|---|---|---|
| No participant recruited | PENDING | PENDING | 1 and 2 | NOT RUN | Not applicable | No quote/interpretation recorded | B to arrange when available |

### Handoff and selected captures

- C (Tao Jiacheng): human review of this evidence and product judgement **PENDING**.
- A (Qin Tian): integration/freeze decision and any accepted product change **PENDING**.
- B (Wang Yikai): personal technical interpretation, real observation and real-phone evidence **PENDING**.
- Technical artifact: [B_W5_reproduce.md](B_W5_reproduce.md) gives the commands and scope. **No claim of final usability acceptance.**

![390px unread filter, fictional fixtures and keyboard focus](images/B_W5_unread_390.png)

![Reverse Tab from Send returns to the visible message input](images/B_W5_reverse_focus_390.png)

These are native automated captures from the retest, inspected on 4 December. Their viewport is simulated; they do not depict participant sessions.

## W6 — presentation facts, personal reflection preparation and status

Prepared 4 December 2026, Asia/Shanghai, by Codex. Wang Yikai supplied **no personal motivation, personal-action account, collaboration incident, learning account or video URL** and asked that missing material stay pending. This section is a source-backed handoff and preparation record, **not an authored personal reflection**.

### Five official sections — evidence candidates and missing personal input

| Official section | Verified material available to consult | Required personal fact / evaluation | Status |
|---|---|---|---|
| Your Project | Existing profile/interest workflow, PR #16, W3 state table; defined MVP behavior | Actual selection preferences, feelings about allocation, why this project, enjoyment, one real critical incident and personal evaluation of MVP limits | PENDING |
| Your Team | PR roles distinguish B's prior CSS fix, D's send identity and A's integration | A specific interaction: who did what, Wang Yikai's decision/response, result and a different perspective; only then apply an appropriate Tuckman stage | PENDING; no team phase invented |
| Project Management | Dated PR history and separate weekly evidence packages | How Wang Yikai actually used Trello/GitHub/communication, a milestone that helped or failed, and a concrete next-time change | PENDING; account/PR activity alone is not a full personal contribution log |
| Ethical / Legal / Sustainability | Fictional test data, text-node preview rendering, narrow disclosure of evidence; existing E/A asset records may be consulted | Sources personally read and a specific design/use decision; privacy, permissions, accessibility limits and measured or qualified environmental/social implications | PENDING; no legal compliance or measured carbon saving claimed |
| Professional Development | W3 contracts; W5 distinguishes outer overflow from inner clipping and automated coverage from human evidence | Actual starting ability, personal contribution/problem-solving action, what was learned, proof of learning, remaining gap and dated PDP action | PENDING |

The private folder contains an unchanged copy of the official Word template and a separate five-part preparation guide. No completed private report, student ID or Moodle receipt is stored here.

### Proposed PDP — to be selected and owned by Wang Yikai

These are **suggested future actions**, not past learning achievements or commitments already made.

| Proposed development goal | Actual starting point / learning evidence | Next action and measurable completion | Proposed date |
|---|---|---|---|
| Explain UI state and persistence independently | PENDING: Wang Yikai explains the current distinction before preparation | Demonstrate unsaved edit → refresh, invalid submission → fresh GET, and successful save → refresh; explain all three in own words and keep a dated personal note with code references | 11 Dec 2026, subject to personal confirmation |
| Design a realistic cross-device check | PENDING: no physical-phone session available | Test the two neutral W5 tasks on one actual named phone/browser with IME open; record Send visibility, scroll behavior, any assistance and actual outcomes | 11 Dec 2026, subject to availability |
| Separate review evidence from test evidence | PENDING: personal review baseline unknown | Read one scoped A UI diff and write a reasoned personal opinion; ask C to record an actual independent review when available, then address one real comment or record no comment received | 18 Dec 2026, proposed only |

These are PDP suggestions, **not school deadlines**. If the original PDP is unavailable, label any reconstructed starting point with the actual preparation date and supporting memory/evidence.

### Video contribution for A — five verifiable facts

| English fact | What to show / exact evidence | Attribution and limit |
|---|---|---|
| “The profile card changes locally as you edit, while a valid explicit save changes stored data.” | Candidate `85a03f9`, profile page; W3 state table and B-01 | Feature history: PR #16; current verification: Codex. Personal authorship still needs confirmation |
| “Selecting a sixth interest preserves the first five, and an oversized submitted list is also rejected by the server.” | Fifth/sixth choice, B-02, B-FALLBACK, ProfileForm | Client guidance and server validation are different responsibilities |
| “At a simulated width of 390 pixels, the tested inbox search, unread filter, message input and reverse keyboard path stayed usable after fixtures were ready.” | W5 retest JSON and the two W5 captures | Codex automation, not a participant or physical-phone result; initial setup failure is retained |
| “A lost message acknowledgement can be retried without creating another logical message in the tested scenario.” | PR #26 native Retry and B_W5_retry_results.json | A integrated Retry UI; D supplied send identity/idempotency; Codex reran the checks |
| “The tested candidate was rebuilt with 79 passing Java tests and the same JAR hash as A's recorded candidate.” | B_W5_build_summary.log and candidate record | Technical verification does not establish final group acceptance or human comprehension |

**Required limitation:** “We still need consented participant observation, physical-phone/IME checks and independent human review. Automated tests cannot establish those outcomes.”

**Optional 60–90 second speaking outline (for A to adapt, not a required individual speech):**

- 0–20s: show an unsaved profile edit; explain that preview and persistence are separate.
- 20–35s: show the fifth/sixth interest boundary; explain the server's independent validation.
- 35–55s: show the 390px inbox and reverse Tab focus capture; identify the simulated viewport and initial fixture correction.
- 55–75s: show native Retry and explain one logical send after a deliberately lost acknowledgement; credit A/D appropriately.
- 75–90s: state the real-user, physical-device and human-review limitations. Avoid claiming that team members or participants performed Codex's checks.

Facts are **prepared for A in this uploaded material**. A's receipt, selection, integration, rehearsal and actual recording are **not confirmed**. No slide deck or video has been declared final.

### Private assessment and submission status

The supplied official assessment allocates **25% to the group demonstration and 75% to the individual reflective account**, using the official five-part template; the group video is at most 15 minutes. The private guide identifies these supplied sources. The pack also contains inconsistent/legacy dates, so the current Moodle deadline and timezone must be verified in the actual course. **4 December is a team target, not a verified school deadline.**

| Required item | Actual status |
|---|---|
| Five-part personal reflection in the official template | PENDING: personal facts/analysis unavailable |
| Confirmed personal name, MMU ID and `Surname_Initials_MMUStudentID.docx` or `.pdf` filename | PENDING; kept private |
| Public evidence / video facts offered for A's integration | PREPARED in this W6 material; A's review/receipt PENDING |
| A's final video, shared MMUTube URL and playback with course access | PENDING |
| Own course's official deadline and timezone | PENDING |
| Own Moodle upload, download/open check and retained receipt | NOT SUBMITTED / PENDING |

Private assessment work must be completed by the actual student from their experiences. This package does not submit to Moodle, impersonate a student reflection, invent a video link or sign off human review.

## 10 December response from A: B5-04 integration decision

I, Qin Tian (A), accept the bounded fixture-readiness wait/reload used in B's recorded retest and retain its initial failure as evidence. I defer a new application readiness endpoint or startup-code change because the available evidence establishes this controlled fixture setup, not a general product defect. The existing narrow-inbox min-width:0 fix is retained. My response is complete in [A's integration decision](../../../../../team-plan/evidence/A-2026-12-03/W5_integration_decision.md).

This response changes no application input and records no new runtime test. C's own judgement, B's independent review and actual phone/participant observations retain their stated status.
