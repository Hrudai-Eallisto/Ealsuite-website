// Re-checks the P2 fixes in a real browser. Usage: AUDIT_BASE=http://localhost:3001 node verify-p2.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3000';
const OUT = path.resolve(import.meta.dirname, '..', 'evidence', 'p2-verification');
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const R = {};
const ctx = (vp = { width: 1440, height: 900 }, o = {}) => b.newContext({ viewport: vp, deviceScaleFactor: o.dpr ?? 1, isMobile: !!o.mobile, hasTouch: !!o.mobile })
  .then(async (c) => { await c.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} }); return c; });

// P2-3 tabs keyboard pattern (English and Arabic)
for (const [u, fwd] of [['/', 'ArrowRight'], ['/ar/', 'ArrowLeft']]) {
  const c = await ctx(); const p = await c.newPage();
  await p.goto(BASE + u, { waitUntil: 'load' }); await p.waitForTimeout(500);
  const first = p.locator('[role=tablist] [role=tab]').first();
  await first.scrollIntoViewIfNeeded(); await first.focus();
  await p.keyboard.press(fwd); await p.waitForTimeout(150);
  const afterArrow = await p.evaluate(() => { const tabs = [...document.querySelectorAll('[role=tab]')]; const a = document.activeElement; return { focusedIndex: tabs.indexOf(a), selectedIndex: tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'), tabStops: tabs.filter((t) => t.tabIndex === 0).length }; });
  await p.keyboard.press('End'); await p.waitForTimeout(150);
  const afterEnd = await p.evaluate(() => { const tabs = [...document.querySelectorAll('[role=tab]')]; const panel = document.querySelector('[role=tabpanel]'); const sel = tabs.find((t) => t.getAttribute('aria-selected') === 'true'); return { selectedIndex: tabs.indexOf(sel), of: tabs.length, panelLabelledBySelected: panel?.getAttribute('aria-labelledby') === sel?.id, controls: sel?.getAttribute('aria-controls') === panel?.id }; });
  R[`tabs ${u}`] = { afterArrow, afterEnd };
  await c.close();
}

// P2-2 legal markup
{
  const c = await ctx(); const p = await c.newPage(); R.legal = {};
  for (const u of ['/terms-of-service/', '/ar/terms-of-service/', '/privacy-policy/']) {
    await p.goto(BASE + u, { waitUntil: 'load' });
    R.legal[u] = await p.evaluate(() => ({ headings: [...document.querySelectorAll('main h1, main h2, main h3')].reduce((a, h) => { a[h.tagName] = (a[h.tagName] || 0) + 1; return a; }, {}), wpClasses: document.querySelectorAll('main [class*="wp-block"]').length, inlineStyles: document.querySelectorAll('main [style]').length, emptyLinks: [...document.querySelectorAll('main a')].filter((a) => !a.textContent.trim()).length }));
  }
  await p.screenshot({ path: path.join(OUT, 'privacy-desktop.jpg'), type: 'jpeg', quality: 70 });
  await c.close();
}

// P2-4 / P2-5 image selection
{
  const res = {};
  for (const [name, vp, o] of [['mobile 390 @2x', { width: 390, height: 844 }, { dpr: 2, mobile: true }], ['desktop 1440 @1x', { width: 1440, height: 900 }, {}], ['desktop 1440 @2x', { width: 1440, height: 900 }, { dpr: 2 }]]) {
    const c = await ctx(vp, o); const p = await c.newPage();
    await p.goto(BASE + '/features/', { waitUntil: 'load' }); await p.waitForTimeout(800);
    const hero = await p.evaluate(() => { const i = document.querySelector('main figure img'); return { src: i?.currentSrc.split('/').pop(), fetchpriority: i?.getAttribute('fetchpriority'), natural: i?.naturalWidth, rendered: Math.round(i?.getBoundingClientRect().width ?? 0) }; });
    const logo = await p.evaluate(() => document.querySelector('[data-brand-mark] img')?.currentSrc.split('/').pop());
    await p.goto(BASE + '/about/', { waitUntil: 'load' });
    await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); } });
    await p.waitForTimeout(600);
    const team = await p.evaluate(() => [...document.querySelectorAll('img')].filter((i) => /-560\.webp|(waseem|varun|sanjay)\.webp/.test(i.currentSrc)).map((i) => i.currentSrc.split('/').pop()).slice(0, 3));
    res[name] = { heroScreenshot: hero, headerLogo: logo, teamPhotos: team };
    await c.close();
  }
  R.images = res;
  const c = await ctx(); const p = await c.newPage();
  await p.goto(BASE + '/product-tour/', { waitUntil: 'domcontentloaded' });
  R.tourPosterPreload = await p.evaluate(() => [...document.querySelectorAll('link[rel=preload][as=image]')].map((l) => `${l.getAttribute('href')} ${l.getAttribute('fetchpriority')}`));
  await c.close();
}

// P2-6 breadcrumbs, P2-7 Arabic lang and titles
{
  const raw = async (u) => (await fetch(BASE + u)).text();
  const htmlTag = (h) => (h.match(/<html[^>]*>/) || [''])[0];
  const crumbs = (h) => (h.match(/"@type":"BreadcrumbList"/g) || []).length;
  R.seo = {
    arHomeRawHtml: htmlTag(await raw('/ar/')), enHomeRawHtml: htmlTag(await raw('/')),
    breadcrumbsManufacturing: crumbs(await raw('/manufacturing-erp-uae/')), breadcrumbsArSmes: crumbs(await raw('/ar/erp-software-for-smes-in-uae/')),
    arLongPostTitle: ((await raw('/ar/blog/uae-corporate-tax-records-small-business/')).match(/<title>([^<]*)<\/title>/) || [])[1],
    enPostTitle: ((await raw('/blog/how-to-choose-erp-uae/')).match(/<title>([^<]*)<\/title>/) || [])[1],
  };
}

// P2-8 products menu, P2-13 action colour, P2-1 tokens in use
{
  const c = await ctx(); const p = await c.newPage();
  await p.goto(BASE + '/features/', { waitUntil: 'load' }); await p.waitForTimeout(500);
  await p.hover('header button[aria-controls="menu-products"]'); await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(OUT, 'products-menu.jpg'), type: 'jpeg', quality: 75, clip: { x: 0, y: 0, width: 1440, height: 640 } });
  R.productsMenu = await p.evaluate(() => [...document.querySelectorAll('#menu-products a')].map((a) => a.querySelector('span')?.textContent?.trim()));
  R.styles = await p.evaluate(() => {
    const cs = (sel) => { const e = document.querySelector(sel); return e ? getComputedStyle(e) : null; };
    const link = [...document.querySelectorAll('main a')].find((a) => /documentation/i.test(a.textContent || ''));
    const btns = [...document.querySelectorAll('main a, header a')].filter((a) => /book a demo/i.test(a.textContent || '') && a.offsetWidth).map((a) => Math.round(a.getBoundingClientRect().height));
    const h2s = [...document.querySelectorAll('main h2')].filter((h) => h.offsetWidth).map((h) => getComputedStyle(h).fontSize);
    return { textLinkColor: link ? getComputedStyle(link).color : null, bookDemoHeights: [...new Set(btns)], h2Sizes: [...new Set(h2s)], rootTokens: { fsH2: cs(':root').getPropertyValue('--fs-h2').trim(), action: cs(':root').getPropertyValue('--c-action').trim() } };
  });
  await p.goto(BASE + '/', { waitUntil: 'load' });
  R.homeH2Sizes = await p.evaluate(() => [...new Set([...document.querySelectorAll('main h2')].filter((h) => h.offsetWidth).map((h) => getComputedStyle(h).fontSize))]);
  await c.close();
}

await b.close();
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 1));
console.log(JSON.stringify(R, null, 1));
