#!/usr/bin/env node
'use strict';

// Controlled W5 browser check for D5-01 through D5-03.
// It uses only a disposable localhost database and fictional accounts.
// The password is supplied through D_W5_TEST_PASSWORD and is never written.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const playwrightPath = process.env.D_W5_PLAYWRIGHT_MODULE;
const probePath = process.env.D_W5_PROBE_PATH;
const password = process.env.D_W5_TEST_PASSWORD;
const base = process.env.D_W5_BASE_URL || 'http://127.0.0.1:18080';
const output = path.resolve(process.env.D_W5_OUTPUT_DIR || '.');
const chromePath = process.env.D_W5_BROWSER_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

if (!playwrightPath || !probePath || !password) {
  throw new Error('Set D_W5_PLAYWRIGHT_MODULE, D_W5_PROBE_PATH and D_W5_TEST_PASSWORD.');
}
const { chromium } = require(playwrightPath);
const probeSource = fs.readFileSync(probePath, 'utf8');
fs.mkdirSync(path.join(output, 'images'), { recursive: true });
fs.mkdirSync(path.join(output, 'logs'), { recursive: true });

const stamp = new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
const run = {
  localTestOnly: true,
  startedAt: new Date().toISOString(),
  baseUrl: base,
  browser: null,
  environment: { platform: process.platform, arch: process.arch, node: process.version },
  cases: {}
};

function writeJson(name, value) {
  fs.writeFileSync(path.join(output, 'logs', name), JSON.stringify(value, null, 2) + '\n');
}

async function login(page, username) {
  await page.goto(base + '/login', { waitUntil: 'domcontentloaded' });
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('form[action="/login"] button[type=submit]').click();
  await page.waitForURL(/\/explore$/, { timeout: 15000 });
}

async function openConversation(page, id = 1) {
  await page.goto(base + '/conversations/' + id, { waitUntil: 'domcontentloaded' });
  await page.locator('#messages').waitFor({ state: 'visible' });
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
}

async function installProbe(page) {
  await page.evaluate(probeSource);
  assert.equal(await page.evaluate(() => Boolean(window.MingleRetryProbe?.installed)), true);
}

async function arm(page, mode) {
  await page.evaluate(async selectedMode => { await window.MingleRetryProbe.arm(selectedMode); }, mode);
  const records = await page.evaluate(() => window.MingleRetryProbe.summary().records);
  assert.ok(records.some(record => record.event === 'ready' && record.mode === mode));
}

async function summary(page) {
  return JSON.parse(await page.evaluate(() => window.MingleRetryProbe.json()));
}

async function waitForResponses(page, count) {
  await page.waitForFunction(expected => {
    const records = window.MingleRetryProbe?.summary().records || [];
    return records.filter(record => record.event === 'post_response').length >= expected;
  }, count, { timeout: 15000 });
}

async function restore(page) {
  if (await page.evaluate(() => Boolean(window.MingleRetryProbe?.installed))) {
    await page.evaluate(() => window.MingleRetryProbe.restore());
  }
}

async function reloadBoth() {
  await Promise.all([
    zhou.reload({ waitUntil: 'domcontentloaded' }),
    lin.reload({ waitUntil: 'domcontentloaded' })
  ]);
  await Promise.all([
    zhou.locator('#messages').waitFor({ state: 'visible' }),
    lin.locator('#messages').waitFor({ state: 'visible' })
  ]);
}

async function messageCount(page, messageId) {
  return page.locator(`#messages .message[data-message-id="${messageId}"]`).count();
}

async function runD501() {
  await openConversation(zhou);
  await openConversation(lin);
  await installProbe(zhou);
  await arm(zhou, 'drop');

  const body = `D-W5 2026-12-04 D5-01 mouse retry ${stamp}`;
  await zhou.locator('#body').fill(body);
  await zhou.locator('#message-form button[type=submit]').click();
  await zhou.locator('.message-retry').waitFor({ state: 'visible', timeout: 15000 });

  const pending = await zhou.locator('.message.pending').evaluate(row => ({
    clientMessageId: row.dataset.clientMessageId,
    text: row.querySelector('p')?.textContent,
    retryText: row.querySelector('.message-retry')?.textContent,
    retryVisible: !row.querySelector('.message-retry')?.hidden
  }));
  await zhou.screenshot({ path: path.join(output, 'images', 'D_W5_retry_mouse_before.png'), fullPage: true });

  await zhou.locator('.message-retry').click();
  await waitForResponses(zhou, 2);
  await zhou.waitForFunction(() => document.querySelectorAll('.message.pending').length === 0, null, { timeout: 10000 });
  const result = await summary(zhou);
  const posts = result.records.filter(record => record.event === 'post_response');
  assert.equal(posts.length, 2);
  assert.equal(posts[0].clientMessageId, posts[1].clientMessageId);
  assert.equal(posts[0].serverMessageId, posts[1].serverMessageId);
  assert.ok(result.records.some(record => record.event === 'successful_response_hidden' && record.mode === 'drop'));

  const serverMessageId = posts[0].serverMessageId;
  await restore(zhou);
  await reloadBoth();
  assert.equal(await messageCount(zhou, serverMessageId), 1);
  assert.equal(await messageCount(lin, serverMessageId), 1);
  await zhou.screenshot({ path: path.join(output, 'images', 'D_W5_retry_mouse_after.png'), fullPage: true });
  await lin.screenshot({ path: path.join(output, 'images', 'D_W5_retry_mouse_recipient.png'), fullPage: true });

  const evidence = {
    outcome: 'PASS',
    body,
    pending,
    sameClientMessageId: posts[0].clientMessageId,
    sameServerMessageId: serverMessageId,
    responseStatuses: posts.map(post => post.status),
    zhouCountAfterRefresh: 1,
    linCountAfterRefresh: 1,
    probe: result
  };
  writeJson('D_W5_retry_mouse.json', evidence);
  run.cases['D5-01'] = evidence;
  console.log('PASS D5-01 mouse Retry: same client/server identity and one message per participant after refresh.');
}

async function runD502() {
  await openConversation(zhou);
  await openConversation(lin);
  await installProbe(zhou);
  await arm(zhou, 'drop');

  const draft = `D-W5 2026-12-04 D5-02 retained draft ${stamp}`;
  await zhou.locator('#body').fill(draft);
  await zhou.locator('#emoji-toggle').click();
  await zhou.locator('#sticker-tab').click();
  const stickerButton = zhou.locator('#sticker-panel [data-sticker-id]').last();
  const sticker = await stickerButton.getAttribute('data-sticker-id');
  const stickerLabel = await stickerButton.getAttribute('data-sticker-label');
  const countBeforeZhou = await zhou.locator(`#messages .sticker-bubble[data-sticker="${sticker}"]`).count();
  const countBeforeLin = await lin.locator(`#messages .sticker-bubble[data-sticker="${sticker}"]`).count();
  await stickerButton.click();
  await zhou.locator('.message-retry').waitFor({ state: 'visible', timeout: 15000 });
  assert.equal(await zhou.locator('#body').inputValue(), draft);

  const focusInfo = await zhou.evaluate(() => {
    const focusable = [...document.querySelectorAll('a[href],button:not([disabled]):not([hidden]),textarea:not([disabled]),input:not([type=hidden]):not([disabled]),summary')]
      .filter(element => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.visibility !== 'hidden' && style.display !== 'none' && rect.width > 0 && rect.height > 0;
      });
    const retry = document.querySelector('.message-retry');
    const index = focusable.indexOf(retry);
    const previous = index > 0 ? focusable[index - 1] : null;
    previous?.focus();
    return {
      retryIndex: index,
      previousTag: previous?.tagName || null,
      previousText: previous?.textContent?.trim() || null,
      activeBeforeTab: document.activeElement?.outerHTML?.slice(0, 160) || null
    };
  });
  await zhou.keyboard.press('Tab');
  const focused = await zhou.evaluate(() => ({
    tag: document.activeElement?.tagName,
    className: document.activeElement?.className,
    text: document.activeElement?.textContent?.trim(),
    isRetry: document.activeElement?.classList?.contains('message-retry') || false
  }));
  assert.equal(focused.isRetry, true, 'Tab did not focus the Retry button.');
  await zhou.screenshot({ path: path.join(output, 'images', 'D_W5_retry_keyboard_before.png'), fullPage: true });

  await zhou.keyboard.press('Enter');
  await waitForResponses(zhou, 2);
  await zhou.waitForFunction(() => document.querySelectorAll('.message.pending').length === 0, null, { timeout: 10000 });
  const result = await summary(zhou);
  const posts = result.records.filter(record => record.event === 'post_response');
  assert.equal(posts.length, 2);
  assert.equal(posts[0].clientMessageId, posts[1].clientMessageId);
  assert.equal(posts[0].serverMessageId, posts[1].serverMessageId);
  assert.equal(await zhou.locator('#body').inputValue(), draft);
  await zhou.screenshot({ path: path.join(output, 'images', 'D_W5_retry_keyboard_draft_retained.png'), fullPage: true });

  const serverMessageId = posts[0].serverMessageId;
  await restore(zhou);
  await reloadBoth();
  assert.equal(await messageCount(zhou, serverMessageId), 1);
  assert.equal(await messageCount(lin, serverMessageId), 1);
  const countAfterZhou = await zhou.locator(`#messages .sticker-bubble[data-sticker="${sticker}"]`).count();
  const countAfterLin = await lin.locator(`#messages .sticker-bubble[data-sticker="${sticker}"]`).count();
  assert.equal(countAfterZhou, countBeforeZhou + 1);
  assert.equal(countAfterLin, countBeforeLin + 1);
  await zhou.screenshot({ path: path.join(output, 'images', 'D_W5_retry_keyboard_after.png'), fullPage: true });
  await lin.screenshot({ path: path.join(output, 'images', 'D_W5_retry_keyboard_recipient.png'), fullPage: true });

  const evidence = {
    outcome: 'PASS',
    draft,
    draftStillPresentAfterKeyboardRetry: true,
    sticker: { id: sticker, label: stickerLabel },
    focusInfo,
    focusedRetry: focused,
    sameClientMessageId: posts[0].clientMessageId,
    sameServerMessageId: serverMessageId,
    stickerCounts: {
      before: { zhou: countBeforeZhou, lin: countBeforeLin },
      afterRefresh: { zhou: countAfterZhou, lin: countAfterLin }
    },
    probe: result
  };
  writeJson('D_W5_retry_keyboard.json', evidence);
  run.cases['D5-02'] = evidence;
  console.log('PASS D5-02 keyboard Retry: draft retained, same send identity and one sticker per participant after refresh.');
}

async function runD503() {
  await openConversation(zhou);
  await openConversation(lin);
  await installProbe(zhou);
  await arm(zhou, 'late');

  const body = `D-W5 2026-12-04 D5-03 poll before failure ${stamp}`;
  await zhou.locator('#body').fill(body);
  await zhou.locator('#message-form button[type=submit]').click();
  await zhou.waitForFunction(() => {
    const records = window.MingleRetryProbe?.summary().records || [];
    return records.some(record => record.event === 'poll_confirmed_before_failure');
  }, null, { timeout: 20000 });
  const result = await summary(zhou);
  const pollIndex = result.records.findIndex(record => record.event === 'poll_confirmed_before_failure');
  const hiddenIndex = result.records.findIndex(record => record.event === 'successful_response_hidden' && record.mode === 'late');
  assert.ok(pollIndex >= 0);
  assert.ok(hiddenIndex > pollIndex);
  const confirmed = result.records[pollIndex];
  const hidden = result.records[hiddenIndex];
  assert.equal(confirmed.clientMessageId, hidden.clientMessageId);
  const savedPost = result.records.find(record => record.event === 'post_response'
    && record.clientMessageId === hidden.clientMessageId && record.serverMessageId);
  assert.ok(savedPost, 'The probe did not record a saved message response.');
  const serverMessageId = savedPost.serverMessageId;
  await zhou.locator(`#messages .message[data-message-id="${serverMessageId}"]`).waitFor({ state: 'visible', timeout: 5000 });
  const pendingCountAfterFailure = await zhou.locator('.message.pending').count();
  assert.equal(pendingCountAfterFailure, 0);
  assert.equal(await messageCount(zhou, serverMessageId), 1);
  await zhou.screenshot({ path: path.join(output, 'images', 'D_W5_poll_first.png'), fullPage: true });

  await restore(zhou);
  await reloadBoth();
  assert.equal(await messageCount(zhou, serverMessageId), 1);
  assert.equal(await messageCount(lin, serverMessageId), 1);
  await lin.screenshot({ path: path.join(output, 'images', 'D_W5_poll_first_recipient.png'), fullPage: true });

  const evidence = {
    outcome: 'PASS',
    body,
    observedOrder: ['poll_confirmed_before_failure', 'successful_response_hidden'],
    sameClientMessageId: confirmed.clientMessageId,
    sameServerMessageId: serverMessageId,
    pendingCountAfterFailure,
    confirmedBubbleDidNotRegress: true,
    zhouCountAfterRefresh: 1,
    linCountAfterRefresh: 1,
    probe: result
  };
  writeJson('D_W5_poll_first.json', evidence);
  run.cases['D5-03'] = evidence;
  console.log('PASS D5-03 poll-first ordering: confirmed bubble did not regress after the simulated late failure.');
}

let browser, normal, privateContext, zhou, lin;
(async () => {
  browser = await chromium.launch({ headless: true, executablePath: chromePath });
  run.browser = browser.version();
  normal = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-US' });
  privateContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-US' });
  zhou = await normal.newPage();
  lin = await privateContext.newPage();
  await login(zhou, 'demo_zhou');
  await login(lin, 'demo_lin');

  await runD501();
  await runD502();
  await runD503();

  run.finishedAt = new Date().toISOString();
  writeJson('D_W5_chat_retry_summary.json', run);
  console.log('Wrote ' + path.join(output, 'logs', 'D_W5_chat_retry_summary.json'));
  await browser.close();
})().catch(async error => {
  console.error(error.stack || error);
  run.error = { message: String(error), stack: error.stack };
  run.finishedAt = new Date().toISOString();
  writeJson('D_W5_chat_retry_summary.json', run);
  if (browser) await browser.close().catch(() => {});
  process.exit(1);
});
