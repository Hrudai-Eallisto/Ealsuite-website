// Re-checks the P1 fixes in a real browser. Usage: AUDIT_BASE=http://localhost:3000 node verify-p1.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3000';
const OUT = path.resolve(import.meta.dirname, '..', 'evidence', 'p1-verification');
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const R = {};
const ctx = async (vp, { mobile = false, visited = true } = {}) => {
  const c = await b.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile });
  if (visited) await c.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  return c;
};
const DESK = { width: 1440, height: 900 }, MOB = { width: 390, height: 844 }, SMALL = { width: 360, height: 800 };
const shot = (p, n, o = {}) => p.screenshot({ path: path.join(OUT, n + '.jpg'), type: 'jpeg', quality: 72, ...o });

// P1-6 desktop menus
{
  const c = await ctx(DESK); const p = await c.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(800);
  await p.locator('header button[aria-controls="menu-products"]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  const afterEsc = await p.evaluate(() => ({ focused: document.activeElement?.getAttribute('aria-controls') ?? document.activeElement?.tagName, panel: getComputedStyle(document.getElementById('menu-products')).visibility }));
  await p.locator('header button[aria-controls="menu-solutions"]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  for (let i = 0; i < 25; i++) await p.keyboard.press('Tab');
  await p.waitForTimeout(400);
  const afterTabOut = await p.evaluate(() => ({ focusInHeader: !!document.activeElement?.closest('header'), panel: getComputedStyle(document.getElementById('menu-solutions')).visibility }));
  R.menus = { escapeReturnsFocusTo: afterEsc.focused, panelAfterEscape: afterEsc.panel, solutionsAfterTabbingOut: afterTabOut };
  await c.close();
}

// P1-2 + P1-6 mobile header and sheet
for (const [vp, name] of [[MOB, '390'], [SMALL, '360']]) {
  const c = await ctx(vp, { mobile: true }); const p = await c.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(800);
  const cta = await p.evaluate(() => { const a = [...document.querySelectorAll('header nav a')].find((x) => /book a demo/i.test(x.textContent || '')); const r = a?.getBoundingClientRect(); return a && r.width ? { w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right) } : null; });
  const burger = await p.evaluate(() => { const r = document.querySelector('header nav button[aria-label]')?.getBoundingClientRect(); return r ? Math.round(r.right) : null; });
  await shot(p, `header-${name}`, { clip: { x: 0, y: 0, width: vp.width, height: 90 } });
  R[`header_${name}`] = { ctaInBar: cta, burgerRight: burger, viewport: vp.width };
  if (name === '390') {
    const burgerBtn = p.locator('header nav button[aria-label]');
    await burgerBtn.tap(); await p.waitForTimeout(500);
    const focusAfterOpen = await p.evaluate(() => (document.activeElement?.closest('[aria-hidden="false"]') ? 'inside sheet' : document.activeElement?.tagName));
    let escaped = false;
    for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); if (await p.evaluate(() => { const e = document.activeElement; return !!e && e !== document.body && !e.closest('header') && e.tagName !== 'NEXTJS-PORTAL'; })) escaped = true; }   // body = browser chrome; nextjs-portal = dev overlay only
    const inert = await p.evaluate(() => document.querySelector('.site > main')?.hasAttribute('inert'));
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    const afterEsc = await p.evaluate(() => ({ focused: document.activeElement?.getAttribute('aria-label'), expanded: document.querySelector('header nav button[aria-label]')?.getAttribute('aria-expanded'), mainInert: document.querySelector('.site > main')?.hasAttribute('inert') }));
    R.mobileSheet = { focusAfterOpen, focusEscapedSheetIn40Tabs: escaped, mainInertWhileOpen: inert, afterEscape: afterEsc };
  }
  await c.close();
}

// P1-7 overflow
R.overflow = [];
for (const [u, vp, mobile] of [['/trading-and-wholesale-distribution-erp-uae/', SMALL, true], ['/professional-services-erp-uae/', SMALL, true], ['/erp-software-for-startups-in-uae/', SMALL, true], ['/features/', { width: 768, height: 1024 }, false], ['/manufacturing-erp-uae/', { width: 768, height: 1024 }, true], ['/', MOB, true]]) {
  const c = await ctx(vp, { mobile }); const p = await c.newPage();
  await p.goto(BASE + u, { waitUntil: 'load' }); await p.waitForTimeout(800);
  const o = await p.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, innerWidth }));
  R.overflow.push({ url: u, width: vp.width, ...o, ok: o.scrollWidth <= o.clientWidth && o.innerWidth === o.clientWidth });
  if (u.startsWith('/trading')) await shot(p, 'trading-360-after');
  await c.close();
}

// P1-4 home booking lazy-load; P1-3 contact sizing
{
  const c = await ctx(DESK); const p = await c.newPage(); const calReq = [];
  p.on('request', (r) => { if (/cal\.com/.test(r.url())) calReq.push(r.url()); });
  await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const atLoad = calReq.length;
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } });
  await p.waitForSelector('#my-cal-inline iframe', { timeout: 20000 }).catch(() => {});
  R.homeBooking = { calRequestsBeforeScroll: atLoad, calRequestsAfterScroll: calReq.length, iframe: await p.evaluate(() => !!document.querySelector('#my-cal-inline iframe')) };
  await c.close();
}
for (const [vp, name, mobile] of [[MOB, 'mobile', true], [DESK, 'desktop', false]]) {
  const c = await ctx(vp, { mobile }); const p = await c.newPage();
  await p.goto(BASE + '/contact/', { waitUntil: 'load' });
  await p.waitForSelector('#my-cal-inline iframe', { timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(6000);
  const m = await p.evaluate(() => { const box = document.querySelector('#my-cal-inline'); const card = box?.parentElement; const f = box?.querySelector('iframe'); return { iframeH: f ? Math.round(f.getBoundingClientRect().height) : 0, boxH: box ? Math.round(box.getBoundingClientRect().height) : 0, cardScroll: card ? card.scrollHeight - card.clientHeight : null, boxScroll: box ? box.scrollHeight - box.clientHeight : null }; });
  await p.locator('#my-cal-inline').scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
  await shot(p, `contact-booking-${name}`, { fullPage: name === 'mobile' });
  R[`contactBooking_${name}`] = { ...m, nestedScroll: (m.cardScroll ?? 0) > 2 || (m.boxScroll ?? 0) > 2 };
  await c.close();
}

// P1-10 intro
{
  const c = await ctx(DESK, { visited: false }); const p = await c.newPage();
  const t0 = Date.now(); await p.goto(BASE + '/', { waitUntil: 'commit' });
  let doneAt = null, skipSeen = false;
  for (let i = 0; i < 60; i++) {
    await p.waitForTimeout(100);
    const s = await p.evaluate(() => ({ intro: document.documentElement.dataset.intro, skip: !![...document.querySelectorAll('button')].find((x) => /skip intro/i.test(x.textContent || '') && x.getBoundingClientRect().width) })).catch(() => ({}));
    if (s.skip) skipSeen = true;
    if (i === 8) await shot(p, 'intro-with-skip');
    if (s.intro === 'done' || s.intro === 'skip') { doneAt = Date.now() - t0; break; }
  }
  R.intro = { msUntilDone: doneAt, skipButtonShown: skipSeen };
  await c.close();
  const c2 = await ctx(DESK, { visited: false }); const p2 = await c2.newPage();
  await p2.goto(BASE + '/', { waitUntil: 'domcontentloaded' }); await p2.waitForTimeout(700);
  const t1 = Date.now(); await p2.getByRole('button', { name: /skip intro/i }).click().catch(() => {});
  await p2.waitForFunction(() => document.documentElement.dataset.intro === 'done', null, { timeout: 5000 }).catch(() => {});
  R.intro.msFromSkipClickToDone = Date.now() - t1;
  await c2.close();
}

// P1-5 ribbon
for (const [vp, name, mobile] of [[MOB, 'touch phone', true], [DESK, 'desktop', false]]) {
  const c = await ctx(vp, { mobile }); const p = await c.newPage();
  await p.goto(BASE + '/blog/', { waitUntil: 'load' }); await p.waitForTimeout(4000);
  R[`ribbon_${name}`] = await p.evaluate(() => ({ liveCanvasRunning: document.querySelector('.page-bg')?.hasAttribute('data-live') ?? false }));
  await c.close();
}

// P1-9 schema and meta
{
  const c = await ctx(DESK); const p = await c.newPage(); R.schema = {};
  for (const u of ['/', '/manufacturing-erp-uae/', '/about/', '/blog/how-to-choose-erp-uae/', '/ar/features/']) {
    await p.goto(BASE + u, { waitUntil: 'domcontentloaded' });
    R.schema[u] = await p.evaluate(() => {
      const graphs = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent || '{}'));
      const types = graphs.flatMap((g) => (g['@graph'] ?? [g]).map((n) => n['@type']));
      const rel = JSON.stringify(graphs).match(/"(@id|url)":"\/[^"]*"/g) ?? [];
      const meta = (sel) => document.querySelector(sel)?.getAttribute('content') ?? null;
      return { types, relativeUrls: rel.length, ogType: meta('meta[property="og:type"]'), timeToRead: meta('meta[name="twitter:label1"]'), articleMeta: document.querySelectorAll('meta[property^="article:"]').length };
    });
  }
  await c.close();
}

// P1-8 / P1-11 content spot checks
{
  const c = await ctx(DESK); const p = await c.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' });
  const home = await p.evaluate(() => ({ metric: document.body.innerText.includes('Invoices issued'), oldMetric: document.body.innerText.includes('E-invoices processed'), letsTalk: [...document.querySelectorAll('figcaption')].map((f) => f.innerText.replace(/\s+/g, ' ')).find((t) => /Let.s Talk/.test(t)) }));
  await p.goto(BASE + '/about/', { waitUntil: 'load' });
  const h1 = await p.evaluate(() => document.querySelector('h1')?.innerText);
  await p.goto(BASE + '/erp-software-for-startups-in-uae/', { waitUntil: 'load' });
  const startups = await p.evaluate(() => document.querySelectorAll('main figure img').length);
  R.content = { ...home, aboutH1: h1, startupsScreenshotCount: startups };
  await c.close();
}

await b.close();
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 1));
console.log(JSON.stringify(R, null, 1));
