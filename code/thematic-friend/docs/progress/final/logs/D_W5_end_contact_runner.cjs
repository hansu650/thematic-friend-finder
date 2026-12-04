#!/usr/bin/env node
'use strict';

// Controlled W5 check for D5-04 on the dedicated demo_zhou/demo_chen relationship.
// This action closes that test relationship permanently for the disposable database.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const playwrightPath = process.env.D_W5_PLAYWRIGHT_MODULE;
const password = process.env.D_W5_TEST_PASSWORD;
const base = process.env.D_W5_BASE_URL || 'http://127.0.0.1:18080';
const output = path.resolve(process.env.D_W5_OUTPUT_DIR || '.');
const chromePath = process.env.D_W5_BROWSER_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!playwrightPath || !password) throw new Error('Set D_W5_PLAYWRIGHT_MODULE and D_W5_TEST_PASSWORD.');
const { chromium } = require(playwrightPath);

fs.mkdirSync(path.join(output, 'images'), { recursive: true });
fs.mkdirSync(path.join(output, 'logs'), { recursive: true });

const evidence = {
  localTestOnly: true,
  startedAt: new Date().toISOString(),
  baseUrl: base,
  dedicatedRelationship: { conversationId: 2, participants: ['demo_zhou', 'demo_chen'] },
  browser: null,
  environment: { platform: process.platform, arch: process.arch, node: process.version }
};

async function login(page, username) {
  await page.goto(base + '/login', { waitUntil: 'domcontentloaded' });
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('form[action="/login"] button[type=submit]').click();
  await page.waitForURL(/\/explore$/, { timeout: 15000 });
}

async function csrfFromDiscover(page) {
  await page.goto(base + '/explore?lang=zh', { waitUntil: 'domcontentloaded' });
  const token = await page.locator('input[name="_csrf"]').first().inputValue();
  assert.ok(token);
  return token;
}

async function restrictedSend(page, token, username) {
  const response = await page.context().request.post(base + '/api/conversations/2/messages', {
    form: { body: `D-W5 2026-12-04 D5-04 denied send ${username}`, clientMessageId: `d-w5-denied-${username}-20261204` },
    headers: { 'X-CSRF-TOKEN': token }
  });
  return { status: response.status(), body: (await response.text()).slice(0, 500) };
}

let browser;
(async () => {
  browser = await chromium.launch({ headless: true, executablePath: chromePath });
  evidence.browser = browser.version();
  const zhouContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-US' });
  const chenContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-US' });
  const zhou = await zhouContext.newPage();
  const chen = await chenContext.newPage();
  await login(zhou, 'demo_zhou');
  await login(chen, 'demo_chen');

  const initialReads = {};
  for (const [username, page] of [['demo_zhou', zhou], ['demo_chen', chen]]) {
    const response = await page.goto(base + '/conversations/2', { waitUntil: 'domcontentloaded' });
    initialReads[username] = response.status();
    await page.locator('#messages').waitFor({ state: 'visible' });
  }
  assert.deepEqual(initialReads, { demo_zhou: 200, demo_chen: 200 });
  evidence.initialReadStatus = initialReads;

  await zhou.goto(base + '/conversations/2', { waitUntil: 'domcontentloaded' });
  await zhou.locator('.chat-menu summary').click();
  zhou.once('dialog', dialog => dialog.accept());
  await zhou.locator('form[action="/connections/2/end"] button[type=submit]').click();
  await zhou.waitForURL(/\/connections$/, { timeout: 10000 });
  const endNotice = (await zhou.locator('.notice').first().innerText()).trim();
  assert.equal(endNotice, 'Connection ended. Neither participant can use this conversation again.');
  evidence.endNotice = endNotice;

  const readAfterEnd = {};
  for (const [username, page] of [['demo_zhou', zhou], ['demo_chen', chen]]) {
    const response = await page.goto(base + '/conversations/2', { waitUntil: 'domcontentloaded' });
    readAfterEnd[username] = { status: response.status(), text: (await page.locator('body').innerText()).slice(0, 500) };
    assert.equal(response.status(), 403);
  }
  evidence.readAfterEnd = readAfterEnd;
  await zhou.screenshot({ path: path.join(output, 'images', 'D_W5_end_contact_read_denied.png'), fullPage: true });

  const sendAfterEnd = {};
  for (const [username, page] of [['demo_zhou', zhou], ['demo_chen', chen]]) {
    const token = await csrfFromDiscover(page);
    sendAfterEnd[username] = await restrictedSend(page, token, username);
    assert.equal(sendAfterEnd[username].status, 403);
  }
  evidence.sendAfterEnd = sendAfterEnd;

  const visibleEntrances = {};
  for (const [username, page] of [['demo_zhou', zhou], ['demo_chen', chen]]) {
    await page.goto(base + '/connections', { waitUntil: 'domcontentloaded' });
    visibleEntrances[username] = await page.locator('a.contact-row[href="/conversations/2"]').count();
    assert.equal(visibleEntrances[username], 0);
    await page.screenshot({ path: path.join(output, 'images', `D_W5_end_contact_${username}.png`), fullPage: true });
  }
  evidence.oldEntranceVisibleAfterEnd = visibleEntrances;
  evidence.outcome = 'PASS';
  evidence.finishedAt = new Date().toISOString();
  fs.writeFileSync(path.join(output, 'logs', 'D_W5_end_contact.json'), JSON.stringify(evidence, null, 2) + '\n');
  console.log('PASS D5-04: dedicated relationship closed; both participants received 403 for read and send; old entrances disappeared.');
  await browser.close();
})().catch(async error => {
  console.error(error.stack || error);
  evidence.outcome = 'FAIL';
  evidence.error = { message: String(error), stack: error.stack };
  evidence.finishedAt = new Date().toISOString();
  fs.writeFileSync(path.join(output, 'logs', 'D_W5_end_contact.json'), JSON.stringify(evidence, null, 2) + '\n');
  if (browser) await browser.close().catch(() => {});
  process.exit(1);
});
