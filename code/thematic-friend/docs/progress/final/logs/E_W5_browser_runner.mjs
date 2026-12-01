import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { createReadStream, openSync, closeSync } from 'node:fs';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Adapted from the W4 local safety runner. This script never contacts a shared server.
const runtimePackages = process.env.MINGLE_NODE_MODULES || 'C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules';
const require = createRequire(import.meta.url);
const { chromium } = require(path.join(runtimePackages, 'playwright'));
const JSZip = require(path.join(runtimePackages, 'jszip'));
const sourceCommit = '85a03f96e7c13937663762473070c5bcc7b0c6a9';
const directory = path.dirname(fileURLToPath(import.meta.url));
const sourceRoot = path.resolve(process.env.MINGLE_SOURCE_ROOT ||
  (process.argv[2] ? path.join(path.dirname(path.resolve(process.argv[2])), '..') : path.join(directory, '../source/code/thematic-friend')));
const jar = path.resolve(process.argv[2] || path.join(sourceRoot, 'target/thematic-friend-0.0.1-SNAPSHOT.jar'));
await fs.access(jar);
const output = await fs.mkdtemp(path.join(directory, 'browser-run-'));
const local = await fs.mkdtemp(path.join(sourceRoot, '.local/w5-e-evidence/browser-local-'));
const hash = createHash('sha256');
for await (const data of createReadStream(jar)) hash.update(data);
const javaHome = process.env.JAVA_HOME || 'C:/Users/win11/.codex/local-tools/mingle-w4-jdk21/jdk-21.0.13+9';
const java = path.join(javaHome, 'bin/java.exe');
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const reservation = net.createServer();
await new Promise(resolve => reservation.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + reservation.address().port;
await new Promise(resolve => reservation.close(resolve));
const password = randomBytes(18).toString('base64url');
const viewport = { width: 320, height: 800 };
const database = path.join(local, 'fictional-db').replaceAll('\\', '/');
const jdbcUrl = 'jdbc:h2:file:' + database + ';DB_CLOSE_ON_EXIT=FALSE';
const evidence = {
  sourceCommit, operator: 'Codex automated local browser check',
  startedAt: new Date().toISOString(), timezone: 'Asia/Shanghai',
  localDate: new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date()),
  jarSha256: hash.digest('hex').toUpperCase(), node: process.version,
  javaVersion: spawnSync(java, ['-version'], { encoding: 'utf8', windowsHide: true }).stderr.trim(),
  playwrightVersion: require(path.join(runtimePackages, 'playwright/package.json')).version,
  settings: { profile: 'demo', demoConversations: true, bindAddress: '127.0.0.1',
    chineseEnabled: false, configuredStaffMemberId: 1, database: 'new isolated fictional H2 file database',
    credentials: 'random per run, excluded from evidence', mode: 'headless Edge', viewport,
    motion: 'reduced' },
  steps: [], failures: [], assetAudit: []
};
let server;
let browser;
let keyedMessage;
let transcriptBefore;
let connectionId;
const resources = new Map();
const assetObservers = [];

function record(step, actual) { evidence.steps.push({ step, actual }); }
function verify(condition, message) { if (!condition) evidence.failures.push(message); }

async function tabTo(page, locator, name) {
  for (let count = 1; count <= 45; count++) {
    await page.keyboard.press('Tab');
    if (await locator.evaluate(el => el === document.activeElement)) {
      const focus = await locator.evaluate(el => {
        const rect = el.getBoundingClientRect();
        const left = Math.max(0, rect.left);
        const right = Math.min(document.documentElement.clientWidth, rect.right);
        const top = Math.max(0, rect.top);
        const bottom = Math.min(document.documentElement.clientHeight, rect.bottom);
        return { focusVisible: el.matches(':focus-visible'),
          inViewportAndUncovered: right > left && bottom > top && [0.1, 0.5, 0.9].some(y =>
            [0.1, 0.5, 0.9].some(x => el.contains(document.elementFromPoint(
              left + x * (right - left), top + y * (bottom - top))))) };
      });
      record('Keyboard reaches ' + name, { tabCount: count, ...focus });
      verify(focus.focusVisible && focus.inViewportAndUncovered, name + ' lacked visible keyboard focus.');
      return;
    }
  }
  throw new Error('Keyboard could not reach ' + name + '.');
}

async function enterTo(page, pattern) {
  await Promise.all([page.waitForURL(pattern), page.keyboard.press('Enter')]);
}

async function checkLayout(page, name) {
  const geometry = await page.evaluate(() => ({ viewportWidth: document.documentElement.clientWidth,
    pageWidth: document.documentElement.scrollWidth }));
  record(name + ' mobile width', geometry);
  verify(geometry.pageWidth <= geometry.viewportWidth + 1, name + ' has horizontal overflow.');
}

async function login(account) {
  const context = await browser.newContext({ viewport, isMobile: true, hasTouch: true,
    deviceScaleFactor: 1, locale: 'en-US', reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  await page.goto(base + '/login');
  await page.getByLabel('Username').fill(account);
  await page.getByLabel('Password').fill(password);
  await Promise.all([page.waitForURL('**/explore'), page.getByRole('button', { name: 'Sign in and discover' }).click()]);
  record('Real form login', { fictionalAccount: account, resultingPath: new URL(page.url()).pathname });
  return page;
}

async function csrf(page) {
  return await page.locator('input[name="_csrf"]').first().getAttribute('value');
}

async function post(page, route, form) {
  return await page.context().request.post(base + route, { form: { ...form, _csrf: await csrf(page) }, maxRedirects: 0 });
}

async function deniedContact(page, stage, clientMessageId, body) {
  const route = '/api/conversations/' + connectionId;
  const read = await page.context().request.get(base + route + '/messages');
  const history = await page.context().request.get(base + route + '/history?before=' + keyedMessage.id);
  const send = await post(page, route + '/messages', { body, clientMessageId });
  const acknowledgement = await post(page, route + '/read', { throughMessageId: String(keyedMessage.id) });
  const conversation = await page.context().request.get(base + '/conversations/' + connectionId);
  const match = await page.context().request.get(base + '/matches/' + connectionId);
  const statuses = { read: read.status(), history: history.status(), keyedRetry: send.status(),
    acknowledgement: acknowledgement.status(), conversation: conversation.status(), match: match.status() };
  record('E5-03 ' + stage, statuses);
  for (const [operation, status] of Object.entries(statuses)) assert.equal(status, 403, stage + ' ' + operation);
}

async function auditPage(page, label, route) {
  let group = label;
  const listener = response => {
    const url = new URL(response.url());
    if (url.origin !== base || /\/images\/reference-sites\/|\/fonts\/reference\//.test(url.pathname)) {
      const resource = { page: group, path: url.origin === base ? url.pathname : url.origin + url.pathname,
        type: response.request().resourceType(), status: response.status() };
      resources.set(JSON.stringify(resource), resource);
    }
  };
  page.on('response', listener);
  try {
    const response = await page.goto(base + route);
    assert.equal(response.status(), 200, 'Asset audit ' + label);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 700) {
      await page.evaluate(y => scrollTo(0, y), y);
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    const visibleAssets = await page.evaluate(() => ({
      loadedFonts: [...document.fonts].filter(font => font.status === 'loaded').map(font => ({ family: font.family, weight: font.weight })),
      referenceImages: [...document.images].filter(img => img.currentSrc.includes('/reference-sites/'))
        .map(img => ({ path: new URL(img.currentSrc).pathname, loaded: img.complete && img.naturalWidth > 0 })),
      referenceVideos: [...document.querySelectorAll('video source')].filter(source => source.src.includes('/reference-sites/'))
        .map(source => ({ path: new URL(source.src).pathname, readyState: source.parentElement.readyState }))
    }));
    evidence.assetAudit.push({ page: label, route, viewport: { width: 1440, height: 1000 }, ...visibleAssets });
  } finally { page.off('response', listener); }
}

async function waitForStartup() {
  for (let attempt = 0; attempt < 150; attempt++) {
    if (server.exitCode !== null) throw new Error('Isolated application exited. Inspect the local server log.');
    try {
      const response = await fetch(base + '/login', { signal: AbortSignal.timeout(500) });
      if (response.ok && (await response.text()).includes('Sign in to Mingle')) return;
    } catch { /* Continue the bounded startup wait. */ }
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  throw new Error('The isolated application did not become ready.');
}

async function inspectStoppedDatabase() {
  if (!keyedMessage || !transcriptBefore) return;
  const archive = await JSZip.loadAsync(await fs.readFile(jar));
  const h2Entry = Object.values(archive.files).find(entry => /^BOOT-INF\/lib\/h2-[^/]+\.jar$/.test(entry.name));
  assert(h2Entry, 'Bundled H2 driver exists.');
  const driver = path.join(local, 'h2.jar');
  await fs.writeFile(driver, await h2Entry.async('nodebuffer'));
  const query = "SELECT ID, BODY, CLIENT_MESSAGE_ID FROM CHAT_MESSAGES WHERE CONNECTION_ID=" + connectionId + ' ORDER BY ID';
  const result = spawnSync(java, ['-cp', driver, 'org.h2.tools.Shell', '-url', jdbcUrl,
    '-user', 'sa', '-password', '', '-sql', query], { encoding: 'utf8', windowsHide: true });
  assert.equal(result.status, 0, 'Offline H2 query exit.');
  assert(!result.stdout.includes('Error:'), 'Offline H2 query succeeds.');
  const lines = result.stdout.split(/\r?\n/).filter(line => /^\d+\s*\|/.test(line));
  const persisted = lines.map(line => {
    const [id, body, clientMessageId] = line.split('|').map(value => value.trim());
    return { id: Number(id), body, clientMessageId: clientMessageId === 'null' ? null : clientMessageId };
  });
  assert.deepEqual(persisted.map(({ id, body }) => ({ id, body })),
    transcriptBefore.map(({ id, body }) => ({ id, body })),
    'Denied keyed retries preserved persisted message IDs and bodies.');
  for (const before of transcriptBefore.filter(message => message.mine)) {
    const after = persisted.find(message => message.id === before.id);
    assert.equal(after.clientMessageId, before.clientMessageId,
      'The sender retains the same stored retry identity.');
  }
  record('E5-03 offline persisted transcript verification', { serverStopped: true, rowCount: persisted.length,
    keyedMessageRows: persisted.filter(row => row.clientMessageId === keyedMessage.clientMessageId).length,
    messageIdsAndBodiesUnchanged: true, senderRetryIdentitiesUnchanged: true,
    recipientRetryIdentities: 'Deliberately omitted by the member API and excluded from the before/after comparison.' });
}

try {
  const logs = openSync(path.join(local, 'server.log'), 'w');
  try {
    server = spawn(java, ['-jar', jar, '--spring.profiles.active=demo', '--app.demo-conversations=true',
      '--server.address=127.0.0.1', '--server.port=' + new URL(base).port,
      '--app.review.staff-member-id=1', '--app.chinese-enabled=false',
      '--spring.datasource.url=' + jdbcUrl, '--spring.datasource.password='],
    { cwd: sourceRoot, env: { ...process.env, TONGPIN_DEMO_PASSWORD: password }, windowsHide: true,
      stdio: ['ignore', logs, logs] });
    server.on('error', error => evidence.failures.push(error.message));
  } finally { closeSync(logs); }
  await waitForStartup();
  browser = await chromium.launch({ executablePath: edge, headless: true });
  evidence.browserVersion = browser.version();
  const anonymous = await browser.newContext();
  for (const route of ['/staff/reports', '/staff/reports/1']) {
    const response = await anonymous.request.get(base + route, { maxRedirects: 0 });
    record('E5-01 anonymous staff GET', { route, status: response.status(),
      redirectPath: new URL(response.headers().location, base).pathname });
    assert.equal(response.status(), 302);
    assert.equal(new URL(response.headers().location, base).pathname, '/login');
  }

  const reporter = await login('demo_lin');
  const contact = reporter.locator('.contact-row').filter({ hasText: 'Sam Su' });
  for (let attempt = 0; attempt < 25; attempt++) {
    await reporter.goto(base + '/connections');
    if (await contact.count() > 0) break;
    await reporter.waitForTimeout(300);
  }
  const conversation = await contact.getAttribute('href');
  assert.match(conversation, /^\/conversations\/\d+$/);
  connectionId = Number(conversation.split('/').pop());
  await tabTo(reporter, contact, 'fictional contact in Messages');
  await enterTo(reporter, '**' + conversation);
  const more = reporter.locator('.chat-menu > summary');
  await tabTo(reporter, more, 'conversation More');
  await reporter.keyboard.press('Enter');
  await tabTo(reporter, reporter.getByRole('link', { name: 'Report', exact: true }), 'Report');
  await enterTo(reporter, '**/reports/*');
  await checkLayout(reporter, 'Report form');
  await tabTo(reporter, reporter.getByLabel('Reason', { exact: true }), 'Reason');
  await tabTo(reporter, reporter.getByLabel('Details', { exact: true }), 'Details');
  const reportDetails = 'Fictional W5 acceptance report. Sample details for permission checks.';
  await reporter.keyboard.type(reportDetails);
  await tabTo(reporter, reporter.getByRole('button', { name: 'Save report', exact: true }), 'Save report');
  await reporter.screenshot({ path: path.join(output, 'E5_report_keyboard.png'), animations: 'disabled' });
  await enterTo(reporter, '**/safety');
  await checkLayout(reporter, 'Member Safety');
  const receipt = reporter.locator('.report-receipt');
  assert.equal(await receipt.count(), 1);
  assert((await receipt.innerText()).includes(reportDetails));
  const labelBefore = (await receipt.locator('.status-pill').innerText()).trim();
  assert.equal(labelBefore, 'Recorded');

  const target = await login('demo_su');
  const other = await login('demo_xu');
  for (const [name, page] of [['reporter demo_lin', reporter], ['target demo_su', target], ['unrelated demo_xu', other]]) {
    await page.goto(base + '/safety');
    const statuses = {};
    for (const route of ['/staff/reports', '/staff/reports/1']) {
      const response = await page.context().request.get(base + route, { maxRedirects: 0 });
      statuses[route] = response.status();
      assert.equal(response.status(), 403);
    }
    const rejected = await post(page, '/staff/reports/1', { status: 'DISMISSED', note: 'Fictional denied ordinary-account note.' });
    statuses['POST /staff/reports/1 with CSRF'] = rejected.status();
    assert.equal(rejected.status(), 403);
    record('E5-01 ordinary account STAFF boundary', { account: name, statuses });
  }

  const staff = await login('demo_zhou');
  const queue = await staff.goto(base + '/staff/reports');
  assert.equal(queue.status(), 200);
  await checkLayout(staff, 'Staff queue');
  await tabTo(staff, staff.getByRole('link', { name: 'Report #1', exact: true }), 'staff report link');
  await enterTo(staff, '**/staff/reports/1');
  assert(await staff.getByText('PENDING', { exact: true }).isVisible());
  assert(await staff.getByText(reportDetails, { exact: true }).isVisible());
  assert(!((await staff.locator('main').innerText()).includes('Fictional denied ordinary-account note.')));
  await checkLayout(staff, 'Staff detail');
  await tabTo(staff, staff.getByRole('combobox', { name: 'Resolution' }), 'Resolution');
  await tabTo(staff, staff.getByLabel('Internal note'), 'Internal note');
  const staffNote = 'Fictional internal W5 note. Keep within the STAFF detail view.';
  await staff.keyboard.type(staffNote);
  await tabTo(staff, staff.getByRole('button', { name: 'Save resolution' }), 'Save resolution');
  const [resolved] = await Promise.all([staff.waitForResponse(response => new URL(response.url()).pathname === '/staff/reports/1'
    && response.request().method() === 'POST'), staff.keyboard.press('Enter')]);
  assert.equal(resolved.status(), 302);
  await staff.getByText('REVIEWED', { exact: true }).waitFor();
  assert(await staff.getByText(staffNote, { exact: true }).isVisible());
  await staff.screenshot({ path: path.join(output, 'E5_staff_resolved.png'), animations: 'disabled' });
  record('E5-01 configured STAFF review', { account: 'demo_zhou', isolatedMemberId: 1,
    queueStatus: queue.status(), resolutionStatus: resolved.status(), reviewStatus: 'REVIEWED',
    ordinaryDeniedPOSTsLeftPending: true, actualLogin: 'Spring Security username/password form' });

  for (const [name, page, expectedCount] of [['reporter demo_lin', reporter, 1], ['target demo_su', target, 0], ['unrelated demo_xu', other, 0]]) {
    const response = await page.goto(base + '/safety');
    const body = await response.text();
    const count = await page.locator('.report-receipt').count();
    assert.equal(count, expectedCount);
    assert(!body.includes(staffNote));
    assert.equal(body.includes(reportDetails), expectedCount === 1);
    record('E5-02 own receipt isolation', { account: name, route: '/safety', status: response.status(),
      receiptCount: count, ownReportDetailsPresent: expectedCount === 1, internalNotePresent: false });
    if (expectedCount === 1) {
      const labelAfter = (await receipt.locator('.status-pill').innerText()).trim();
      assert.equal(labelAfter, 'Recorded');
      record('E5-02 reporter receipt after review', { labelBefore, labelAfter, reviewStatusDisclosed: false });
      await receipt.scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(output, 'E5_reporter_receipt.png'), animations: 'disabled' });
    }
  }
  await reporter.goto(base + '/safety?lang=zh');
  assert.equal(await reporter.locator('html').getAttribute('lang'), 'en');
  assert.equal(await reporter.locator('.language-switch').count(), 0);
  record('Final English mode', { requestedLanguage: 'zh', documentLanguage: 'en', languageSwitchCount: 0 });

  await reporter.goto(base + conversation);
  const key = randomUUID();
  const body = 'Fictional W5 contact-boundary message.';
  const firstSend = await post(reporter, '/api/conversations/' + connectionId + '/messages', { body, clientMessageId: key });
  assert.equal(firstSend.status(), 200);
  keyedMessage = await firstSend.json();
  const replay = await post(reporter, '/api/conversations/' + connectionId + '/messages', { body, clientMessageId: key });
  assert.equal(replay.status(), 200);
  const replayed = await replay.json();
  assert.equal(replayed.id, keyedMessage.id);
  assert.equal(replayed.body, body);
  assert.equal(keyedMessage.clientMessageId, key);
  const transcriptResponse = await reporter.context().request.get(base + '/api/conversations/' + connectionId + '/messages?after=0');
  transcriptBefore = await transcriptResponse.json();
  assert.equal(transcriptBefore.filter(message => message.clientMessageId === key).length, 1);
  record('E5-03 keyed send before boundary', { firstStatus: firstSend.status(), retryStatus: replay.status(),
    firstServerId: keyedMessage.id, retryServerId: replayed.id, clientMessageId: key, body, singleTranscriptRow: true });

  const audit = await reporter.context().newPage();
  await audit.setViewportSize({ width: 1440, height: 1000 });
  await auditPage(audit, 'Public home', '/');
  await auditPage(audit, 'Privacy', '/privacy');
  await auditPage(audit, 'Participant match', '/matches/' + connectionId);
  await auditPage(audit, 'Events', '/events');
  const eventHref = await audit.locator('a[href^="/events/"]').evaluateAll(links => links.map(link => link.getAttribute('href'))
    .find(href => /^\/events\/\d+$/.test(href)));
  assert(eventHref, 'A fictional event detail exists.');
  await auditPage(audit, 'Event detail', eventHref);
  await audit.close();

  await tabTo(reporter, more, 'More for blocking');
  await reporter.keyboard.press('Enter');
  await tabTo(reporter, reporter.getByRole('button', { name: 'Block person', exact: true }), 'Block person');
  let confirmation = '';
  reporter.once('dialog', async dialog => { confirmation = dialog.message(); await dialog.accept(); });
  await enterTo(reporter, '**/safety');
  assert.match(confirmation, /stop contact/i);
  const blocked = reporter.locator('.blocked-row').filter({ hasText: 'Sam Su' });
  assert(await blocked.isVisible());
  await deniedContact(reporter, 'after block, reporter', key, body);
  await target.goto(base + '/safety');
  await deniedContact(target, 'after block, target', key, body);
  await tabTo(reporter, blocked.getByRole('button', { name: 'Unblock' }), 'Unblock');
  const [unblocked] = await Promise.all([reporter.waitForResponse(response => /\/blocks\/\d+\/remove$/.test(new URL(response.url()).pathname)
    && response.request().method() === 'POST'), reporter.keyboard.press('Enter')]);
  assert.equal(unblocked.status(), 302);
  await reporter.getByRole('status').filter({ hasText: 'Closed connections remain closed' }).waitFor();
  assert.equal(await blocked.count(), 0);
  await deniedContact(reporter, 'after unblock, reporter', key, body);
  await deniedContact(target, 'after unblock, target', key, body);
  record('E5-03 unblock outcome', { postStatus: unblocked.status(), blockRemoved: true, connectionRemainsClosed: true });
  await reporter.getByRole('status').filter({ hasText: 'Closed connections remain closed' }).scrollIntoViewIfNeeded();
  await reporter.screenshot({ path: path.join(output, 'E5_unblock_closed.png'), animations: 'disabled' });
} catch (error) {
  evidence.failures.push(error.message);
} finally {
  await browser?.close();
  if (server?.exitCode === null) {
    const exited = new Promise(resolve => server.once('exit', resolve));
    server.kill();
    await Promise.race([exited, new Promise(resolve => setTimeout(resolve, 3000))]);
  }
  try { await inspectStoppedDatabase(); } catch (error) { evidence.failures.push(error.message); }
  evidence.assetRequests = [...resources.values()];
  evidence.finishedAt = new Date().toISOString();
  evidence.exitCode = evidence.failures.length === 0 ? 0 : 1;
  await fs.writeFile(path.join(output, 'results.json'), JSON.stringify(evidence, null, 2) + '\n');
  console.log(JSON.stringify({ output, exitCode: evidence.exitCode, failures: evidence.failures }, null, 2));
  process.exitCode = evidence.exitCode;
}
