# B W5 — reproduce the technical checks

Run with Java 21, Node and the repository's pinned Playwright 1.62.1. Obtain source commit `85a03f96e7c13937663762473070c5bcc7b0c6a9` in an isolated directory. The original product source is unchanged by this evidence submission.

From `code/thematic-friend`:

```powershell
# Set JAVA_HOME and MINGLE_BROWSER_PATH to your existing Java 21 and Edge/Chromium.
# Offline mode is appropriate only when the dependencies are already cached.
$env:MAVEN_ARGS='--offline'
.\scripts\build.ps1
Get-FileHash .\target\thematic-friend-0.0.1-SNAPSHOT.jar -Algorithm SHA256

$env:MINGLE_APP_ROOT=(Get-Location).Path
$env:MINGLE_TEST_OUTPUT=Join-Path $PWD '.local/B-W5-checks'
$env:MINGLE_PLAYWRIGHT_MODULE=([Uri](Join-Path $PWD 'scripts/profile-browser/node_modules/playwright/index.mjs')).AbsoluteUri

# Use the path to the revised harness in this evidence bundle.
node .\docs\progress\final\logs\B_W5_browser_runner.mjs

# Independent A/D Retry integration suite, final English configuration.
$env:TONGPIN_CHINESE_ENABLED='false'
$env:MINGLE_CHECK_SCRIPT='retry-check.mjs'
node .\scripts\conversation-browser\run-conversation-check.mjs
```

If dependencies are not cached, omit offline mode and follow the existing build/setup instructions; do not interpret a dependency failure as an application-test pass. The evidence files may be overlaid on the candidate export without altering `src/`, `pom.xml` or existing check scripts.

To rerun only the affected initial fixture-dependent group:

```powershell
$env:MINGLE_CHECK_GROUP='B5-01-390-INBOX'
node .\docs\progress\final\logs\B_W5_browser_runner.mjs
Remove-Item Env:MINGLE_CHECK_GROUP
```

The harness reserves its own loopback port, creates a fresh fictional database, generates an ephemeral password and shuts down its own server/browser. Share selected JSON, console summaries and PNGs only. Keep server logs/database files private.

The actual run used the full keyboard group in the initial attempt, then **only** the inbox group on retest. B_W5_browser_initial.json retains the initial failure; B_W5_browser_retest.json records the narrower rerun. The setup wait reloads an initially empty seeded inbox for at most 20 seconds **before** measured actions. It fails if fixtures never appear; it does not invent contacts or suppress a failed UI assertion.

The W3 profile regression runs separately with:
`node scripts/profile-browser/run-profile-check.mjs`.
That unchanged runner enables development languages for its English/Chinese check. Its screenshots must not be presented as final-English release evidence.
