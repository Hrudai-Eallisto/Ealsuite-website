// Live-site crawl: screenshots at 5 viewports, console/network errors, overflow, SEO + DOM extraction.
// Usage: node crawl.mjs  (reads ../evidence/urls.txt; writes ../evidence/crawl/*.json and ../screenshots/)
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE ?? 'https://ealsuiteweb.vercel.app';
const ROOT = process.env.AUDIT_ROOT ? path.resolve(process.env.AUDIT_ROOT) : path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'evidence', 'crawl');
const SHOTS = path.join(ROOT, 'screenshots');
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900, mobile: false },
  { name: 'laptop-1366', width: 1366, height: 768, mobile: false },
  { name: 'tablet-768', width: 768, height: 1024, mobile: true },
  { name: 'mobile-390', width: 390, height: 844, mobile: true },
  { name: 'smallmobile-360', width: 360, height: 800, mobile: true },
];

const urls = fs.readFileSync(path.join(ROOT, 'evidence', 'urls.txt'), 'utf8').trim().split(/\r?\n/)
  .map(u => u.replace('https://ealsuite.com', BASE));
const only = process.argv[2]; // optional filter substring

const slug = u => {
  const p = new URL(u).pathname.replace(/^\/|\/$/g, '');
  return p === '' ? 'home' : p === 'ar' ? 'ar-home' : p.replace(/\//g, '--');
};

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.5;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y); await new Promise(r => setTimeout(r, 260));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
}

async function extractSeo(page) {
  return page.evaluate(() => {
    const m = n => document.querySelector(`meta[name="${n}"]`)?.content ?? null;
    const p = n => document.querySelector(`meta[property="${n}"]`)?.content ?? null;
    const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => ({ tag: h.tagName, text: h.innerText.trim().replace(/\s+/g, ' ').slice(0, 140), visible: !!(h.offsetWidth || h.offsetHeight) }));
    const imgs = [...document.querySelectorAll('img')].map(i => ({
      src: i.currentSrc || i.src, alt: i.getAttribute('alt'), w: i.getAttribute('width'), h: i.getAttribute('height'),
      natural: [i.naturalWidth, i.naturalHeight], rendered: [Math.round(i.getBoundingClientRect().width), Math.round(i.getBoundingClientRect().height)],
      loading: i.getAttribute('loading'), broken: i.complete && i.naturalWidth === 0 && !!(i.currentSrc || i.src),
    }));
    const links = [...document.querySelectorAll('a[href]')].map(a => ({ href: a.href, text: (a.innerText || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 80), target: a.target || null, rel: a.rel || null }));
    const jsonld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { return JSON.parse(s.textContent); } catch (e) { return { parseError: String(e) }; } });
    const text = document.querySelector('main')?.innerText ?? document.body.innerText;
    return {
      title: document.title, titleLen: document.title.length, description: m('description'), descLen: (m('description') || '').length,
      robots: m('robots'), canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
      hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(l => [l.hreflang, l.href]),
      og: { title: p('og:title'), description: p('og:description'), image: p('og:image'), url: p('og:url'), type: p('og:type'), locale: p('og:locale') },
      twitter: { card: m('twitter:card'), image: m('twitter:image') },
      lang: document.documentElement.lang, dir: document.documentElement.dir,
      headings: heads, h1Count: heads.filter(h => h.tag === 'H1').length,
      images: imgs, links, jsonld, wordCount: text.split(/\s+/).filter(Boolean).length,
      hasMain: !!document.querySelector('main'), landmarks: { header: document.querySelectorAll('header').length, nav: document.querySelectorAll('nav').length, footer: document.querySelectorAll('footer').length },
      videos: [...document.querySelectorAll('video')].map(v => ({ src: v.currentSrc, poster: v.poster, autoplay: v.autoplay, muted: v.muted, controls: v.controls, preload: v.preload })),
      iframes: [...document.querySelectorAll('iframe')].map(f => ({ src: f.src, title: f.title })),
      scripts: [...document.querySelectorAll('script[src]')].map(s => s.src),
      stylesheets: [...document.querySelectorAll('link[rel="stylesheet"]')].map(s => s.href),
      preloads: [...document.querySelectorAll('link[rel="preload"]')].map(s => [s.as, s.href]),
    };
  });
}

async function extractStyles(page) {
  return page.evaluate(() => {
    const pick = el => { const c = getComputedStyle(el); return { ff: c.fontFamily.split(',')[0].replace(/"/g, ''), fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight, ls: c.letterSpacing, color: c.color, maxW: Math.round(el.getBoundingClientRect().width) }; };
    const sample = sel => [...document.querySelectorAll(sel)].filter(e => e.offsetWidth).slice(0, 6).map(e => ({ text: e.innerText.trim().slice(0, 50), ...pick(e) }));
    const tally = (prop, sel = 'body *') => { const t = {}; for (const e of document.querySelectorAll(sel)) { if (!e.offsetWidth) continue; const v = getComputedStyle(e)[prop]; if (!v || v === 'none' || v === '0px' || v === 'normal' || v === 'rgba(0, 0, 0, 0)') continue; t[v] = (t[v] || 0) + 1; } return Object.entries(t).sort((a, b) => b[1] - a[1]).slice(0, 25); };
    const buttons = [...document.querySelectorAll('a,button')].filter(e => { const c = getComputedStyle(e); return e.offsetWidth && (c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.borderStyle !== 'none') && parseFloat(c.paddingLeft) >= 10; })
      .slice(0, 15).map(e => { const c = getComputedStyle(e); const r = e.getBoundingClientRect(); return { text: e.innerText.trim().slice(0, 40), h: Math.round(r.height), w: Math.round(r.width), pad: `${c.paddingTop} ${c.paddingRight}`, radius: c.borderRadius, bg: c.backgroundColor, color: c.color, border: c.border, fs: c.fontSize, fw: c.fontWeight, ff: c.fontFamily.split(',')[0] }; });
    const sections = [...document.querySelectorAll('main > *, main section')].filter(e => e.offsetHeight).slice(0, 30).map(e => { const c = getComputedStyle(e); return { cls: (e.className || '').toString().slice(0, 60), tag: e.tagName, pt: c.paddingTop, pb: c.paddingBottom, mt: c.marginTop, h: Math.round(e.offsetHeight) }; });
    const containers = [...document.querySelectorAll('main *')].filter(e => { const c = getComputedStyle(e); return c.maxWidth !== 'none' && e.offsetWidth > 600; }).slice(0, 40).map(e => getComputedStyle(e).maxWidth);
    const rootVars = (() => { const out = {}; for (const sh of document.styleSheets) { try { for (const r of sh.cssRules) { if (r.selectorText === ':root') { for (const p of r.style) if (p.startsWith('--')) out[p] = r.style.getPropertyValue(p).trim(); } } } catch (e) {} } return out; })();
    return {
      body: pick(document.body), h1: sample('h1'), h2: sample('h2'), h3: sample('h3'), p: sample('main p'), navLinks: sample('header a'), footerLinks: sample('footer a').slice(0, 3),
      buttons, sections, containerMaxWidths: [...new Set(containers)],
      tallies: { fontSize: tally('fontSize'), fontFamily: tally('fontFamily'), color: tally('color'), backgroundColor: tally('backgroundColor'), borderRadius: tally('borderRadius'), boxShadow: tally('boxShadow'), fontWeight: tally('fontWeight') },
      rootVars, fontsLoaded: [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} ${f.weight} ${f.style}`),
    };
  });
}

async function overflow(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    const offenders = [];
    for (const e of document.querySelectorAll('body *')) {
      const r = e.getBoundingClientRect();
      if (r.width && (r.right > vw + 1 || r.left < -1)) {
        let el = e, hidden = false;
        while (el && el !== document.body) { const o = getComputedStyle(el).overflowX; if (o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll') { if (el !== e) { hidden = true; break; } } el = el.parentElement; }
        if (!hidden) offenders.push({ tag: e.tagName, cls: (e.className || '').toString().slice(0, 60), text: (e.innerText || '').trim().slice(0, 40), left: Math.round(r.left), right: Math.round(r.right) });
      }
    }
    return { clientWidth: vw, scrollWidth: sw, horizontalScroll: sw > vw + 1, offenders: offenders.slice(0, 10), pageHeight: document.documentElement.scrollHeight };
  });
}

async function crawlOne(browser, url, vp, isPrimary) {
  const s = slug(url);
  const dir = path.join(SHOTS, s); fs.mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  const page = await ctx.newPage();
  const consoleMsgs = [], failed = [], bad = [], pageErrors = [];
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) consoleMsgs.push({ type: m.type(), text: m.text().slice(0, 400) }); });
  page.on('pageerror', e => pageErrors.push(String(e).slice(0, 400)));
  page.on('requestfailed', r => failed.push({ url: r.url(), err: r.failure()?.errorText }));
  page.on('response', r => { if (r.status() >= 400) bad.push({ url: r.url(), status: r.status() }); });
  const t0 = Date.now();
  let status = null;
  try {
    const resp = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    status = resp?.status();
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  } catch (e) { pageErrors.push('NAV: ' + e.message.slice(0, 200)); }
  const loadMs = Date.now() - t0;
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(dir, `${vp.name}-viewport.jpg`), type: 'jpeg', quality: 72 });
  await scrollThrough(page);
  const ov = await overflow(page);
  await page.screenshot({ path: path.join(dir, `${vp.name}-full.jpg`), type: 'jpeg', quality: 60, fullPage: true }).catch(e => pageErrors.push('SHOT: ' + e.message.slice(0, 120)));
  const result = { url, viewport: vp.name, status, loadMs, overflow: ov, console: consoleMsgs, pageErrors, failedRequests: failed, httpErrors: bad };
  if (isPrimary) { result.seo = await extractSeo(page); result.styles = await extractStyles(page); }
  if (vp.name === 'mobile-390') {
    result.mobileStyles = await page.evaluate(() => {
      const pick = sel => [...document.querySelectorAll(sel)].filter(e => e.offsetWidth).slice(0, 3).map(e => { const c = getComputedStyle(e); return { text: e.innerText.trim().slice(0, 40), fs: c.fontSize, lh: c.lineHeight, fw: c.fontWeight }; });
      const small = [...document.querySelectorAll('a,button,input,select,[role=button]')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.width < 24 || r.height < 24); }).slice(0, 15).map(e => ({ text: (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 30), w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height) }));
      return { h1: pick('h1'), h2: pick('h2'), p: pick('main p'), smallTargets: small };
    });
  }
  await ctx.close();
  return result;
}

const browser = await chromium.launch({ channel: 'chrome' });
const jobs = [];
for (const u of urls) {
  if (only && !u.includes(only)) continue;
  const isAr = new URL(u).pathname.startsWith('/ar');
  const vps = isAr ? VIEWPORTS.filter(v => ['desktop-1440', 'mobile-390'].includes(v.name)) : VIEWPORTS;
  jobs.push({ u, vps });
}
let done = 0;
const queue = [...jobs];
async function worker() {
  while (queue.length) {
    const { u, vps } = queue.shift();
    const results = [];
    for (const vp of vps) {
      try { results.push(await crawlOne(browser, u, vp, vp.name === 'desktop-1440')); }
      catch (e) { results.push({ url: u, viewport: vp.name, fatal: e.message }); }
    }
    fs.writeFileSync(path.join(OUT, `${slug(u)}.json`), JSON.stringify(results, null, 1));
    console.log(`[${++done}/${jobs.length}] ${u}`);
  }
}
await Promise.all([worker(), worker(), worker()]);
await browser.close();
console.log('DONE');
