// Manual-style interaction and keyboard checks, scripted so they are repeatable.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE ?? 'https://ealsuiteweb.vercel.app';
const ROOT = process.env.AUDIT_ROOT ? path.resolve(process.env.AUDIT_ROOT) : path.resolve(import.meta.dirname, '..');
const SHOTS = path.join(ROOT, 'screenshots', '_interactions');
fs.mkdirSync(SHOTS, { recursive: true });
const log = {};
const browser = await chromium.launch({ channel: 'chrome' });
const mk = async (vp, { visited = true, reduced = false, mobile = false } = {}) => {
  const ctx = await browser.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  if (visited) await ctx.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  return ctx;
};
const shot = (p, name, opts = {}) => p.screenshot({ path: path.join(SHOTS, name + '.jpg'), type: 'jpeg', quality: 75, ...opts });
const DESK = { width: 1440, height: 900 }, MOB = { width: 390, height: 844 };

// 1. Intro overlay on a fresh visit
{
  const ctx = await mk(DESK, { visited: false }); const p = await ctx.newPage();
  const t0 = Date.now();
  await p.goto(BASE + '/', { waitUntil: 'commit' });
  const states = [];
  for (const ms of [300, 1000, 2000, 3000, 4500, 6000]) {
    await p.waitForTimeout(ms - (Date.now() - t0) > 0 ? ms - (Date.now() - t0) : 0);
    const st = await p.evaluate(() => document.documentElement.dataset.intro).catch(() => null);
    states.push({ ms, intro: st });
    if (ms === 1000 || ms === 3000) await shot(p, `intro-fresh-visit-${ms}ms`);
  }
  log.intro = { states, note: 'data-intro: on = overlay playing, done = finished, skip = not shown' };
  await ctx.close();
  const c2 = await mk(DESK, { visited: false, reduced: true }); const p2 = await c2.newPage();
  await p2.goto(BASE + '/'); log.intro.reducedMotion = await p2.evaluate(() => document.documentElement.dataset.intro); await c2.close();
}

// 2. Keyboard: tab order and focus visibility on home (desktop)
{
  const ctx = await mk(DESK); const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'networkidle' }).catch(() => {});
  await p.waitForTimeout(800);
  const stops = [];
  for (let i = 0; i < 28; i++) {
    await p.keyboard.press('Tab');
    const info = await p.evaluate(() => {
      const e = document.activeElement; if (!e || e === document.body) return null;
      const c = getComputedStyle(e); const r = e.getBoundingClientRect();
      return { tag: e.tagName, text: (e.innerText || e.getAttribute('aria-label') || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 40), outline: `${c.outlineStyle} ${c.outlineWidth} ${c.outlineColor}`, boxShadow: c.boxShadow !== 'none', inViewport: r.top >= 0 && r.bottom <= innerHeight && r.width > 0, visible: r.width > 0 && c.visibility !== 'hidden' };
    });
    stops.push(info);
    if (i === 0) await shot(p, 'keyboard-01-skip-link');
  }
  log.tabOrderHome = stops;
  // Dropdown via keyboard
  await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(500);
  await p.locator('header button[aria-controls="menu-products"]').focus();
  await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  const expanded = await p.locator('header button[aria-controls="menu-products"]').getAttribute('aria-expanded');
  await shot(p, 'keyboard-02-products-menu-open-via-enter');
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab');
  const inPanel = await p.evaluate(() => !!document.activeElement.closest('#menu-products'));
  const focusedText = await p.evaluate(() => document.activeElement.innerText.slice(0, 40));
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  const afterEsc = await p.evaluate(() => ({ active: document.activeElement.tagName + ' ' + (document.activeElement.innerText || '').slice(0, 30), panelVisible: getComputedStyle(document.getElementById('menu-products')).visibility }));
  // Tab past an open menu without escaping: does it stay open?
  await p.locator('header button[aria-controls="menu-solutions"]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  for (let i = 0; i < 25; i++) await p.keyboard.press('Tab');
  const afterTabOut = await p.evaluate(() => ({ active: (document.activeElement.innerText || '').slice(0, 30), solutionsStillOpen: getComputedStyle(document.getElementById('menu-solutions')).visibility }));
  log.dropdownKeyboard = { ariaExpandedAfterEnter: expanded, tabMovesIntoPanel: inPanel, focusedText, afterEscape: afterEsc, afterTabbingOutOfSolutions: afterTabOut };
  await ctx.close();
}

// 3. Hover mega menus (desktop)
{
  const ctx = await mk(DESK); const p = await ctx.newPage();
  await p.goto(BASE + '/features/', { waitUntil: 'load' }); await p.waitForTimeout(800);
  for (const id of ['products', 'solutions', 'resources', 'company']) {
    await p.hover(`header button[aria-controls="menu-${id}"]`); await p.waitForTimeout(600);
    await shot(p, `desktop-menu-${id}`, { clip: { x: 0, y: 0, width: 1440, height: 620 } });
  }
  await ctx.close();
}

// 4. Mobile menu sheet
{
  const ctx = await mk(MOB, { mobile: true }); const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(800);
  await shot(p, 'mobile-390-header-closed', { clip: { x: 0, y: 0, width: 390, height: 140 } });
  const headerCta = await p.locator('header .' + 'x').count().catch(() => 0);
  const ctaVisible = await p.evaluate(() => [...document.querySelectorAll('header a')].filter(a => /book a demo/i.test(a.innerText) && a.offsetWidth).length);
  await p.locator('header button[aria-expanded]').last().tap(); await p.waitForTimeout(500);
  await shot(p, 'mobile-390-menu-open');
  await p.locator('header details summary').first().tap(); await p.waitForTimeout(300);
  await shot(p, 'mobile-390-menu-products-expanded');
  // focus management: where is focus after opening? can tab reach page content behind the sheet?
  const afterOpen = await p.evaluate(() => document.activeElement.tagName + ' ' + (document.activeElement.getAttribute('aria-label') || ''));
  const behind = [];
  for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); behind.push(await p.evaluate(() => !document.activeElement.closest('header'))); }
  log.mobileMenu = { headerCtaVisibleAt390: ctaVisible, focusAfterOpen: afterOpen, focusEscapesSheetWithin40Tabs: behind.some(Boolean), bodyScrollLocked: await p.evaluate(() => document.body.style.overflow) };
  await ctx.close();
  const c2 = await mk({ width: 360, height: 800 }, { mobile: true }); const p2 = await c2.newPage();
  await p2.goto(BASE + '/contact/', { waitUntil: 'load' }); await p2.waitForTimeout(800);
  await shot(p2, 'smallmobile-360-header', { clip: { x: 0, y: 0, width: 360, height: 140 } });
  await c2.close();
}

// 5. Contact page booking embed
for (const [vp, name, mobile] of [[DESK, 'desktop', false], [MOB, 'mobile', true]]) {
  const ctx = await mk(vp, { mobile }); const p = await ctx.newPage();
  const errs = []; p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 200)));
  const t0 = Date.now();
  await p.goto(BASE + '/contact/', { waitUntil: 'load' });
  const frame = await p.waitForSelector('#my-cal-inline iframe', { timeout: 20000 }).catch(() => null);
  const iframeMs = Date.now() - t0;
  await p.waitForTimeout(5000);
  const info = await p.evaluate(() => { const f = document.querySelector('#my-cal-inline iframe'); const box = document.querySelector('#my-cal-inline'); return { iframe: !!f, title: f?.title ?? null, height: f ? Math.round(f.getBoundingClientRect().height) : 0, boxH: box ? Math.round(box.getBoundingClientRect().height) : 0, top: box ? Math.round(box.getBoundingClientRect().top + scrollY) : null }; });
  if (frame) await frame.scrollIntoViewIfNeeded();
  await p.waitForTimeout(800);
  await shot(p, `contact-booking-embed-${name}`);
  log[`calEmbed_${name}`] = { ...info, msToIframe: iframeMs, consoleErrors: errs };
  await ctx.close();
}

// 6. Language switch and 404 handling
{
  const ctx = await mk(DESK); const p = await ctx.newPage();
  await p.goto(BASE + '/features/', { waitUntil: 'load' });
  await p.click('header a[hreflang="ar"]'); await p.waitForLoadState('load');
  log.languageSwitch = { landedOn: new URL(p.url()).pathname, htmlLang: await p.evaluate(() => document.documentElement.lang), dir: await p.evaluate(() => document.documentElement.dir) };
  await shot(p, 'ar-features-desktop-after-switch');
  const r404 = await p.goto(BASE + '/this-page-does-not-exist/'); log.notFoundEn = { status: r404.status(), title: await p.title() };
  await shot(p, '404-en-desktop');
  const r404ar = await p.goto(BASE + '/ar/this-page-does-not-exist/'); log.notFoundAr = { status: r404ar.status(), title: await p.title(), lang: await p.evaluate(() => document.documentElement.lang) };
  for (const old of ['/category/news/', '/home/', '/features', '/about', '/index.php', '/wp-admin/']) { const r = await p.goto(BASE + old).catch(e => null); (log.legacyUrls ??= []).push({ path: old, status: r?.status(), finalUrl: p.url().replace(BASE, '') }); }
  await ctx.close();
}

// 7. Home interactive widgets: module tabs keyboard + growth slider
{
  const ctx = await mk(DESK); const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(600);
  const tabs = p.locator('[role=tablist] [role=tab]');
  const n = await tabs.count();
  if (n) {
    await tabs.first().focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200);
    const arrowWorks = await p.evaluate(() => document.activeElement.getAttribute('aria-selected') === 'true' && document.activeElement !== document.querySelector('[role=tab]'));
    const panelLabelled = await p.evaluate(() => { const pn = document.querySelector('[role=tabpanel]'); return { labelledby: pn?.getAttribute('aria-labelledby'), tabControls: document.querySelector('[role=tab]')?.getAttribute('aria-controls') }; });
    await tabs.first().scrollIntoViewIfNeeded(); await shot(p, 'home-module-tabs');
    log.moduleTabs = { tabs: n, arrowKeyMovesSelection: arrowWorks, ...panelLabelled };
  }
  await ctx.close();
}

// 8. Reduced motion: does the page background animation stop?
{
  const ctx = await mk(DESK, { reduced: true }); const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(1500);
  log.reducedMotion = await p.evaluate(() => ({ canvas: !!document.querySelector('.page-bg canvas'), live: document.querySelector('.page-bg')?.hasAttribute('data-live'), autoplayVideos: [...document.querySelectorAll('video')].filter(v => !v.paused).length }));
  await ctx.close();
}

await browser.close();
fs.writeFileSync(path.join(ROOT, 'accessibility', 'manual-interaction-checks.json'), JSON.stringify(log, null, 1));
console.log(JSON.stringify(log, null, 1));
