import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import crypto from 'node:crypto';
import {spawn, execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const {chromium} = await import(process.env.MINGLE_PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(process.env.MINGLE_APP_ROOT || process.cwd());
const parent = path.resolve(process.env.MINGLE_TEST_OUTPUT || path.join(root, '.local/usability-checks'));
await fs.mkdir(parent, {recursive:true});
const output = await fs.mkdtemp(path.join(parent, 'B-W5-'));
const jar = path.resolve(process.env.MINGLE_TEST_JAR || path.join(root, 'target/thematic-friend-0.0.1-SNAPSHOT.jar'));
const sha = file => crypto.createHash('sha256').update(fsSync.readFileSync(file)).digest('hex');
const git = args => execFileSync('git', args, {cwd:root, encoding:'utf8', windowsHide:true, stdio:['ignore','pipe','pipe']}).trim();
const result = {startedAt:new Date().toISOString(), command:'node B_W5_browser_runner.mjs',
  operator:'Codex automated inspection; not participant observation or a human screen-reader test',
  jarSha256:sha(jar), runnerSha256:sha(fileURLToPath(import.meta.url)), node:process.version, checks:[], focus:[], errors:[], captures:[]};
try {result.baseCommit=git(['rev-parse','HEAD']); result.workingTree=git(['status','--short']);} catch {result.baseCommit=null;}
const sourceHashes = {};
function sourceTree(dir) {
  for (const entry of fsSync.readdirSync(dir, {withFileTypes:true})) {
    const file=path.join(dir,entry.name);
    if(entry.isDirectory()) sourceTree(file);
    else sourceHashes[path.relative(root,file).replaceAll('\\','/')]=sha(file);
  }
}
sourceTree(path.join(root,'src')); result.sourceSha256=sourceHashes;
const socket=net.createServer();
await new Promise(resolve=>socket.listen(0,'127.0.0.1',resolve));
const port=socket.address().port;
await new Promise(resolve=>socket.close(resolve));
const base='http://127.0.0.1:'+port;
const password=crypto.randomBytes(20).toString('base64url');
const java=process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME,'bin',process.platform==='win32'?'java.exe':'java') : 'java';
result.java=execFileSync(java,['--version'],{encoding:'utf8',windowsHide:true}).trim();
const log=fsSync.openSync(path.join(output,'server.log'),'w');
const server=spawn(java,['-jar',jar,'--spring.profiles.active=demo','--server.address=127.0.0.1','--server.port='+port,'--app.demo-conversations=true'],{
  cwd:root,windowsHide:true,stdio:['ignore',log,log],
  env:{...process.env,APP_DATA_DIR:path.join(output,'database'),TONGPIN_DEMO_PASSWORD:password,TONGPIN_CHINESE_ENABLED:'false'}});
fsSync.closeSync(log);
let browser,active,launchError;
server.on('error',e=>{launchError=e;});
async function settled(page) {
  await page.waitForFunction(()=>document.getAnimations().every(a=>!['running','pending'].includes(a.playState)));
}
async function screenshot(page,name) {
  await settled(page); await page.screenshot({path:path.join(output,name+'.png'),fullPage:true});
  result.captures.push(name+'.png');
}
async function inspectFocus(page,selector) {
  // Native Tab focus may trigger smooth scrolling. Wait for visibility without
  // scrolling or moving focus from the harness; an off-screen control still fails.
  await page.waitForFunction(selector=>{
    const el=document.querySelector(selector);
    if(!el)return false;
    const visual=el.matches('.interest-options input') ? el.labels[0]?.querySelector('span') : el;
    const r=visual.getBoundingClientRect();
    const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
    return r.width>0&&r.height>0&&r.x+r.width/2>=0&&r.x+r.width/2<innerWidth&&r.y>=0&&r.bottom<=innerHeight&&Boolean(hit&&(visual===hit||visual.contains(hit)));
  },selector,{timeout:2500}).catch(()=>{});
  const info=await page.locator(selector).first().evaluate(el=>{
    const visual=el.matches('.interest-options input') ? (el.labels[0]?.querySelector('span') || el) : el;
    const r=visual.getBoundingClientRect(),s=getComputedStyle(visual),x=r.x+r.width/2,y=r.y+r.height/2;
    const hit=document.elementFromPoint(x,y);
    return {selector:el.id || el.getAttribute('href') || el.tagName, text:visual.textContent.trim().slice(0,70),
      rect:{x:r.x,y:r.y,width:r.width,height:r.height},viewport:{width:innerWidth,height:innerHeight},
      visible:r.width>0&&r.height>0&&x>=0&&x<innerWidth&&y>=0&&y<innerHeight,
      unobscured:Boolean(hit&&(visual===hit||visual.contains(hit)||el===hit||el.contains(hit))),
      outline:s.outlineStyle+' '+s.outlineWidth,boxShadow:s.boxShadow,focusVisible:el.matches(':focus-visible')};
  });
  result.focus.push({route:new URL(page.url()).pathname,...info});
  assert.ok(info.visible&&info.unobscured,'Focused control must be visible and unobscured: '+JSON.stringify(info));
  assert.ok(info.focusVisible,'Keyboard focus should match :focus-visible');
  assert.ok(!info.outline.startsWith('none')||info.boxShadow!=='none','Focus indication must exist: '+selector);
}
async function tabTo(page,selector) {
  for(let i=0;i<120;i++){
    if(await page.locator(selector).first().evaluate(el=>el===document.activeElement)){
      await inspectFocus(page,selector); return;
    }
    await page.keyboard.press('Tab');
  }
  throw Error('Keyboard could not reach '+selector);
}
async function activate(page,selector,navigation=false) {
  await tabTo(page,selector);
  if(navigation) {await Promise.all([page.waitForNavigation(),page.keyboard.press('Enter')]);await settled(page);}
  else await page.keyboard.press('Enter');
}
async function type(page,selector,value) {
  await tabTo(page,selector); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.type(value);
}
async function navigate(page,route,width) {
  const menu=width<640?'.mobile-nav':null;
  if(menu) {
    await activate(page,menu+' summary');
    await activate(page,menu+' a[href="'+route+'"]',true);
  } else if(route==='/profile') {
    await activate(page,'.site-account summary');
    await activate(page,'.site-account a[href="/profile"]',true);
  } else await activate(page,'.site-links a[href="'+route+'"]',true);
  await settled(page);
}
async function login(width=390,options={}) {
  const context=await browser.newContext({viewport:{width,height:844},locale:'en-GB',...options});
  await context.addInitScript(()=>{
    window.auditEffects=[]; const seen=new WeakSet();
    function sample(){for(const a of document.getAnimations())if(!seen.has(a)){
      seen.add(a); const target=a.effect?.target;
      if(target instanceof Element)window.auditEffects.push({chat:Boolean(target.closest('#messages')),className:target.className,id:target.id,duration:a.effect.getTiming().duration,type:a.constructor.name});
    } requestAnimationFrame(sample);}
    document.addEventListener('DOMContentLoaded',sample,{once:true});
  });
  const page=await context.newPage();active=page;page.setDefaultTimeout(12000);
  page.on('pageerror',e=>result.errors.push(e.message));
  await page.goto(base+'/login');
  await type(page,'#username','demo_zhou');await type(page,'#password',password);
  await activate(page,'form[action="/login"] button[type=submit]',true);
  await settled(page);
  return {context,page};
}
async function noOverflow(page) {
  const size=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
  assert.ok(size.scroll<=size.width,'Page overflows: '+page.url()+' '+JSON.stringify(size));
}
async function check(id,body) {
  if(process.env.MINGLE_CHECK_GROUP && id!==process.env.MINGLE_CHECK_GROUP)return;
  const started=Date.now();
  try {const detail=await body();result.checks.push({id,status:'PASS',detail,durationMs:Date.now()-started});console.log('PASS '+id+' '+detail);}
  catch(error) {result.checks.push({id,status:'FAIL',error:error.stack,durationMs:Date.now()-started});console.error('FAIL '+id+' '+error.message);
    if(active&&!active.isClosed())await screenshot(active,id+'-failure').catch(()=>{});
  }
}
try {
  let ready=false;
  for(let i=0;i<150;i++){
    if(launchError)throw launchError;if(server.exitCode!==null)throw Error('Server exited');
    try{if((await fetch(base+'/login',{signal:AbortSignal.timeout(600)})).ok){ready=true;break;}}catch{}
    await new Promise(r=>setTimeout(r,400));
  }
  assert.ok(ready,'Isolated server starts');
  browser=await chromium.launch({headless:true,...(process.env.MINGLE_BROWSER_PATH?{executablePath:process.env.MINGLE_BROWSER_PATH}:{})});
  result.browser=browser.version();
  await check('B5-01-390-INBOX',async()=>{
    const {page,context}=await login(390);
    try {
      await navigate(page,'/connections',390);
      // HTTP readiness can precede CommandLineRunner's seeded conversations.
      // This is fixture setup, before the measured UI checks; no data is invented.
      const fixtureStarted=Date.now(); let fixtureReloads=0;
      while(await page.locator('.contact-row').count()===0 && Date.now()-fixtureStarted<20000) {
        await new Promise(r=>setTimeout(r,500)); await page.reload(); await settled(page); fixtureReloads++;
      }
      result.fixtureReadiness={reloads:fixtureReloads,waitMs:Date.now()-fixtureStarted,contacts:await page.locator('.contact-row').count()};
      assert.ok(result.fixtureReadiness.contacts>0,'Fresh demo conversation fixtures become visible within 20 seconds');
      await noOverflow(page);
      result.inboxGeometry=await page.evaluate(()=>{
        const rect=el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width};};
        return {viewport:innerWidth,workspace:rect(document.querySelector('.inbox-workspace')),pane:rect(document.querySelector('.inbox-list-pane')),
          controls:[...document.querySelectorAll('#contact-search,.contact-row,.unread-badge')].map(el=>({selector:el.className||el.id,...rect(el)}))};
      });
      const g=result.inboxGeometry;
      assert.ok(g.pane.width<=g.workspace.width);
      assert.ok(g.controls.every(r=>r.left>=g.pane.left && r.right<=g.pane.right && r.right<=g.workspace.right));
      const before=await page.locator('.contact-row').count();
      const targetName=await page.locator('.contact-row').first().getAttribute('data-contact-name');
      await type(page,'#contact-search',targetName);
      await page.waitForFunction(name=>[...document.querySelectorAll('.contact-row')].filter(e=>e.getClientRects().length).every(e=>e.dataset.contactName.toLowerCase().includes(name.toLowerCase())),targetName);
      assert.ok(await page.locator('.contact-row:visible').count()>0);
      await screenshot(page,'B_W5_search_390');
      await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.press('Backspace');
      assert.equal(await page.locator('.contact-row:visible').count(),before);
      await activate(page,'button[data-inbox-filter="unread"]');
      assert.equal(await page.locator('button[data-inbox-filter="unread"]').getAttribute('aria-pressed'),'true');
      const unread=await page.locator('.contact-row:visible').evaluateAll(rows=>rows.map(r=>({name:r.dataset.contactName,unread:Number(r.dataset.unread)})));
      assert.ok(unread.length>0 && unread.every(r=>r.unread>0),'Seeded unread filter must show unread contacts');
      result.unreadRows=unread;
      await screenshot(page,'B_W5_unread_390');
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.locator('button[data-inbox-filter="all"]').evaluate(e=>e===document.activeElement),true);
      await inspectFocus(page,'button[data-inbox-filter="all"]');
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('.contact-row:visible').count(),before);
      await activate(page,'.contact-row',true); await settled(page); await noOverflow(page);
      await type(page,'#body','B W5 fictional keyboard message');
      await tabTo(page,'#message-form button[type=submit]');
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.locator('#body').evaluate(e=>e===document.activeElement),true);
      await inspectFocus(page,'#body');
      await screenshot(page,'B_W5_reverse_focus_390');
      await page.keyboard.press('Tab'); await inspectFocus(page,'#message-form button[type=submit]');
      await page.keyboard.press('Enter');
      await page.locator('#messages .message:not(.pending)>p').filter({hasText:'B W5 fictional keyboard message'}).waitFor();
      await screenshot(page,'B_W5_sent_390');
      result.reverseTabChecks=['Unread filter to All filter','Send button to message input'];
      return '390px emulation: inner bounds, contact search, seeded unread filter, Tab/Shift+Tab, visible/unobscured focus, fictional message sent. No physical keyboard/IME or human observation claim.';
    } catch(error) {await screenshot(page,'B_W5_failure_390').catch(()=>{});throw error;} finally {await context.close();}
  });
  for(const width of [390]) await check('B5-01-KEYBOARD-'+width,async()=>{
    const {page,context}=await login(width);
    try {
      await navigate(page,'/profile',width);
      const original=await page.locator('#nickname').inputValue();
      await type(page,'#nickname','W'.repeat(30));
      await type(page,'#bio','X'.repeat(300));
      assert.equal(await page.locator('#preview-name').innerText(),'W'.repeat(30));
      await noOverflow(page);await screenshot(page,'B_profile_limits_'+width);
      await activate(page,'#profile-form button[type=reset]');
      await page.waitForFunction(()=>document.querySelector('#profile-form').dataset.dirty==='false');
      assert.equal(await page.locator('#nickname').inputValue(),original);
      await type(page,'#nickname','Keyboard '+width);
      await activate(page,'#profile-form button[type=submit]',true);
      assert.equal(await page.locator('#nickname').inputValue(),'Keyboard '+width);
      await navigate(page,'/discover',width);await noOverflow(page);
      await tabTo(page,'#like-form button');
      await screenshot(page,'B_discover_keyboard_'+width);
      await navigate(page,'/events',width);
      await activate(page,'.event-card',true);await noOverflow(page);
      const save='form[action$="/save"] button';
      const before=await page.locator(save).getAttribute('aria-pressed');
      await activate(page,save,true);
      assert.notEqual(await page.locator(save).getAttribute('aria-pressed'),before);
      await screenshot(page,'B_event_keyboard_'+width);
      await navigate(page,'/connections',width);await noOverflow(page);
      await activate(page,'.contact-row',true);await settled(page);await noOverflow(page);
      await type(page,'#body','Keyboard walkthrough '+width);
      await activate(page,'#message-form button[type=submit]');
      await page.locator('#messages .message:not(.pending)>p').filter({hasText:'Keyboard walkthrough '+width}).waitFor();
      await screenshot(page,'B_chat_keyboard_'+width);
      // Final release-mode guard, with no claim that user text is translated.
      await page.goto(base+'/profile?lang=zh');
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      assert.equal(await page.locator('.language-switch:visible').count(),0);
      return 'Keyboard login, profile edit/reset/save, Meet control, event save and conversation send; 30/300-character profile; no document overflow; final English mode.';
    } catch(error) {await screenshot(page,'B_failure_'+Date.now()).catch(()=>{});throw error;} finally {await context.close();}
  });
  assert.deepEqual(result.errors,[]);
} catch(error) {result.errors.push(error.stack||error.message);}
finally {
  if(browser)await browser.close();server.kill();
  if(server.exitCode===null)await Promise.race([new Promise(r=>server.once('exit',r)),new Promise(r=>setTimeout(r,5000))]);
  result.finishedAt=new Date().toISOString();
  result.exitCode=result.errors.length||result.checks.some(c=>c.status==='FAIL')?1:0;
  await fs.writeFile(path.join(output,'results.json'),JSON.stringify(result,null,2)+'\n');
  console.log('Usability inspection: '+output);process.exitCode=result.exitCode;
}

