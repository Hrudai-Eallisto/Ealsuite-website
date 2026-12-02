// Re-checks the P0 fixes against a local build: axe (WCAG 2.2 AA + best practice) and before/after screenshots.
// Usage: AUDIT_BASE=http://localhost:3001 node verify-p0.mjs
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3000';
const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = process.env.AUDIT_OUT ? path.resolve(process.env.AUDIT_OUT) : path.join(ROOT, 'evidence', 'p0-verification');
fs.mkdirSync(OUT, { recursive: true });
const PAGES = process.env.AUDIT_PAGES ? process.env.AUDIT_PAGES.split(',') : ['/', '/features/', '/manufacturing-erp-uae/', '/real-estate/', '/product-tour/', '/contact/', '/about/', '/blog/', '/why-ealsuite/', '/ar/', '/ar/features/', '/ar/manufacturing-erp-uae/'];
const VPS = [{ name: 'desktop-1440', width: 1440, height: 900, mobile: false }, { name: 'mobile-390', width: 390, height: 844, mobile: true }];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const slug = p => p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '--');

const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
for (const p of PAGES) for (const vp of VPS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  await page.goto(BASE + p, { waitUntil: 'load', timeout: 90000 });
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, `${slug(p)}__${vp.name}.jpg`), type: 'jpeg', quality: 72 });
  const ax = await new AxeBuilder({ page }).withTags(TAGS).exclude('#my-cal-inline').exclude('nextjs-portal').analyze();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  results.push({ page: p, viewport: vp.name, violations: ax.violations.map(v => ({ id: v.id, count: v.nodes.length, sample: v.nodes.slice(0, 3).map(n => `${n.target.join(' ')} | ${(n.failureSummary || '').split('\n').pop().slice(0, 140)}`) })), contrastNeedsReview: ax.incomplete.find(i => i.id === 'color-contrast')?.nodes.length ?? 0, overflowPx: overflow, errors });
  console.log(p, vp.name, ax.violations.map(v => `${v.id}:${v.nodes.length}`).join(' ') || 'no violations', '| needs-review contrast', results.at(-1).contrastNeedsReview);
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(OUT, 'axe-results.json'), JSON.stringify({ base: BASE, generated: new Date().toISOString(), results }, null, 1));
