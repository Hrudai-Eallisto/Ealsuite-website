// Quality gate for pull requests (.github/workflows/quality.yml), run against the built site served locally.
// Fails when: a sitemap page doesn't return 200, axe finds a WCAG 2.2 AA / best-practice violation on a key page,
// a key page scrolls sideways, or a page throws a JavaScript error.
// Usage: AUDIT_BASE=http://localhost:3000 node ci-check.mjs [path/to/out]
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3000';
const OUT = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, '..', '..', 'out'));
const KEY = ['/', '/features/', '/features/sales/', '/features/tax/', '/product-tour/', '/contact/', '/about/', '/why-ealsuite/', '/blog/',
  '/blog/uae-vat-return-guide/', '/manufacturing-erp-uae/', '/erp-software-for-smes-in-uae/', '/terms-of-service/', '/ar/', '/ar/features/sales/', '/ar/contact/'];
const VPS = [{ name: 'desktop', width: 1440, height: 900, mobile: false }, { name: 'mobile', width: 390, height: 844, mobile: true }];
const failures = [];

// 1. Every sitemap URL answers 200.
const sitemap = fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>https:\/\/ealsuite\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const u of urls) {
  const r = await fetch(BASE + u).catch((e) => ({ status: String(e) }));
  if (r.status !== 200) failures.push(`HTTP ${r.status} ${u}`);
}
console.log(`sitemap: ${urls.length} URLs checked`);

// 2. Accessibility, sideways scroll and JS errors on key pages.
const browser = await chromium.launch({ channel: process.env.CI_BROWSER_CHANNEL || 'chrome' });
for (const p of KEY) for (const vp of VPS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(BASE + p, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); });
  await page.waitForTimeout(500);
  const ax = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).exclude('#my-cal-inline').analyze();
  for (const v of ax.violations) failures.push(`axe ${v.id} (${v.nodes.length}) ${p} [${vp.name}]: ${v.nodes[0]?.target.join(' ')}`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 0) failures.push(`sideways scroll ${overflow}px ${p} [${vp.name}]`);
  for (const e of errors) failures.push(`JS error ${p} [${vp.name}]: ${e}`);
  await ctx.close();
}
await browser.close();
console.log(`key pages: ${KEY.length} × ${VPS.length} viewports checked`);

if (failures.length) { console.error(`\n${failures.length} problem(s):\n` + failures.map((f) => ' - ' + f).join('\n')); process.exit(1); }
console.log('All checks passed.');
