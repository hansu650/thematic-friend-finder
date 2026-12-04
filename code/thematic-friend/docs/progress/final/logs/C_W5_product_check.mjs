import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { mkdir, mkdtemp, open } from 'node:fs/promises';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const { chromium } = await import(process.env.MINGLE_PLAYWRIGHT_MODULE ?? 'playwright');
const jar = path.resolve('target/thematic-friend-0.0.1-SNAPSHOT.jar');
const parent = path.resolve(process.env.MINGLE_TEST_OUTPUT ?? '.local/w5-c-product');
await mkdir(parent, { recursive: true });
const output = await mkdtemp(path.join(parent, 'product-run-'));
const reservation = createServer();
await new Promise(resolve => reservation.listen(0, '127.0.0.1', resolve));
const port = reservation.address().port;
await new Promise(resolve => reservation.close(resolve));
const base = 'http://127.0.0.1:' + port;
const password = randomUUID();
const java = process.env.JAVA_HOME
  ? path.join(process.env.JAVA_HOME, 'bin', process.platform === 'win32' ? 'java.exe' : 'java')
  : 'java';
const log = await open(path.join(output, 'private-server.log'), 'a');
const server = spawn(java, [
  '-jar', jar, '--spring.profiles.active=demo', '--server.address=127.0.0.1',
  '--server.port=' + port,
], {
  env: { ...process.env, APP_DATA_DIR: path.join(output, 'database'),
    TONGPIN_DEMO_PASSWORD: password, TONGPIN_CHINESE_ENABLED: 'false' },
  stdio: ['ignore', log.fd, log.fd],
});
const serverSpawned = once(server, 'spawn');

let browser;
async function visit(page, route) {
  return page.goto(base + route, { waitUntil: 'domcontentloaded' });
}
async function clickAndReadResponse(button, page) {
  const [response] = await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded' }), button.click(),
  ]);
  assert.ok(response);
  return response;
}
async function login(username) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await visit(page, '/login');
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await clickAndReadResponse(page.locator('form[action="/login"] button[type=submit]'), page);
  assert.equal(new URL(page.url()).pathname, '/explore');
  return page;
}
async function screenshot(page, name) {
  await page.screenshot({ path: path.join(output, name), animations: 'disabled' });
}
const attend = page => page.locator('form[action$="/attendance"] button');
const save = page => page.locator('form[action$="/save"] button');

try {
  await serverSpawned;
  await log.close();
  for (let attempt = 0; ; attempt++) {
    assert.ok(server.exitCode === null && attempt < 120, 'Candidate startup failed or timed out');
    if (await fetch(base + '/login', { signal: AbortSignal.timeout(1000) }).then(r => r.ok, () => false)) break;
    await delay(500);
  }
  browser = await chromium.launch({ executablePath: process.env.MINGLE_BROWSER_PATH });
  console.log('Chrome ' + browser.version());
  const home = await browser.newPage();
  await visit(home, '/');
  const heading = (await home.locator('#home-title').innerText()).replace(/\s+/g, ' ').trim();
  assert.equal(heading, 'Find friends with shared interests.');
  await screenshot(home, 'C_W5_interest_home.png');
  console.log('PASS interest-based homepage: ' + heading);

  const jamie = await login('demo_zhou');
  const alex = await login('demo_lin');
  const third = await login('demo_chen');
  await jamie.locator('.people-card').filter({ has: jamie.getByRole('heading', { name: 'Alex Lin', exact: true }) }).click();
  await clickAndReadResponse(jamie.locator('#like-form button'), jamie);
  for (const page of [jamie, alex]) {
    await visit(page, '/connections');
    assert.equal(await page.locator('.contact-row').count(), 0);
  }
  await visit(alex, '/explore');
  await alex.locator('.people-card').filter({ has: alex.getByRole('heading', { name: 'Jamie Zhou', exact: true }) }).click();
  await clickAndReadResponse(alex.locator('#like-form button'), alex);
  await alex.locator('#open-conversation').click();
  await alex.locator('#message-form #body').fill('Fictional W5 acceptance greeting');
  await alex.locator('#message-form button[type=submit]').click();
  await alex.locator('#messages').getByText('Fictional W5 acceptance greeting', { exact: true }).waitFor();
  await visit(jamie, '/connections');
  await jamie.locator('.contact-row', { hasText: 'Alex Lin' }).click();
  await jamie.locator('#messages').getByText('Fictional W5 acceptance greeting', { exact: true }).waitFor();
  console.log('PASS unilateral Like created no conversation; reciprocal Like opened a conversation and recipient read the saved greeting.');

  await visit(jamie, '/events/new');
  await jamie.locator('#title').fill('W5 Fictional Reading Circle');
  await jamie.locator('#description').fill('Private acceptance fixture for a two-seat event.');
  await jamie.locator('#city').fill('Wuhan');
  await jamie.locator('#venue').fill('Fictional library');
  await jamie.locator('#startsAt').fill(new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 16));
  await jamie.locator('#capacity').fill('2');
  await clickAndReadResponse(jamie.getByRole('button', { name: 'Publish event', exact: true }), jamie);
  const detail = new URL(jamie.url()).pathname;
  assert.match(detail, /^\/events\/\d+$/);
  await clickAndReadResponse(save(jamie), jamie);
  await jamie.reload({ waitUntil: 'domcontentloaded' });
  assert.equal(await save(jamie).getAttribute('aria-pressed'), 'true');
  assert.equal(await jamie.locator('.attendee').count(), 0);
  await visit(jamie, '/events?view=saved');
  await jamie.locator('.event-card', { hasText: 'W5 Fictional Reading Circle' }).waitFor();
  await visit(jamie, '/events?view=going');
  assert.equal(await jamie.locator('.event-card', { hasText: 'W5 Fictional Reading Circle' }).count(), 0);
  console.log('PASS Save persists on reload, appears in Saved, does not RSVP or appear in Going.');

  await visit(third, detail);
  const alternate = await third.context().newPage();
  await visit(alternate, detail);
  for (const page of [jamie, alex]) {
    await visit(page, detail);
    await clickAndReadResponse(attend(page), page);
  }
  const full = await clickAndReadResponse(attend(third), third);
  assert.equal(full.status(), 409);
  await third.getByText('This event is full. Try another event.', { exact: true }).waitFor();
  await screenshot(third, 'C_W5_event_full.png');
  await third.getByRole('link', { name: 'Back to this event', exact: true }).click();
  assert.equal(new URL(third.url()).pathname, detail);
  assert.equal(await attend(third).isDisabled(), true);
  assert.equal(await third.locator('.attendee').count(), 2);
  assert.equal((await clickAndReadResponse(attend(alternate), alternate)).status(), 409);
  await alternate.getByRole('link', { name: 'Browse other events', exact: true }).click();
  assert.equal(new URL(alternate.url()).pathname, '/events');
  await clickAndReadResponse(attend(alex), alex);
  await visit(third, detail);
  assert.equal(await attend(third).innerText(), 'Attend');
  await clickAndReadResponse(attend(third), third);
  assert.equal(await attend(third).innerText(), 'Cancel RSVP');
  assert.equal(await third.locator('.attendee').count(), 2);
  await screenshot(third, 'C_W5_event_refilled.png');
  console.log('PASS stale RSVP returned HTTP 409; both recovery links worked; cancellation opened a seat; third account took it.');
} finally {
  try {
    await browser?.close();
  } finally {
    if (server.exitCode === null && server.signalCode === null) {
      const exit = once(server, 'exit');
      server.kill();
      await exit;
    }
  }
}
console.log('Evidence directory: ' + output);
