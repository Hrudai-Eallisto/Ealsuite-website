// Tests a Content-Security-Policy before it ships: serves the local build with the header added and records every
// violation (including inside the cal.com booking flow and Ahrefs analytics). Usage: AUDIT_BASE=... node csp-test.mjs "<policy>"
import { chromium } from 'playwright';
const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3001';
const CSP = process.argv[2];
if (!CSP) throw new Error('pass the policy as the first argument');
const PAGES = process.env.CSP_PAGES ? process.env.CSP_PAGES.split(',') : ['/', '/contact/', '/features/', '/features/sales/', '/product-tour/', '/about/', '/blog/uae-vat-return-guide/', '/ar/', '/ar/contact/', '/manufacturing-erp-uae/'];
const b = await chromium.launch({ channel: 'chrome' });
const out = {};
for (const p of PAGES) {
  const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
  // Only the HTML documents get the header (as on the real server); everything else passes through untouched.
  await c.route(`${BASE}/**`, async (route) => {
    if (route.request().resourceType() !== "document") return route.continue();
    try {
      const r = await route.fetch();
      await route.fulfill({ status: r.status(), headers: { ...r.headers(), "content-security-policy": CSP }, body: await r.body() });
    } catch { await route.continue().catch(() => {}); }
  });
  const pg = await c.newPage();
  const v = [];
  pg.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) v.push(m.text().slice(0, 220)); });
  await pg.addInitScript(() => { document.addEventListener('securitypolicyviolation', (e) => console.error(`Refused to load (CSP) ${e.violatedDirective} ${e.blockedURI}`)); });
  await pg.goto(BASE + p, { waitUntil: 'load' });
  await pg.waitForTimeout(1500);
  await pg.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } });
  if (p.includes('contact') || p === '/') { await pg.waitForSelector('#my-cal-inline iframe', { timeout: 20000 }).catch(() => {}); await pg.waitForTimeout(6000); }
  const cal = await pg.evaluate(() => { const f = document.querySelector('#my-cal-inline iframe'); return f ? Math.round(f.getBoundingClientRect().height) : null; });
  const hydrated = await pg.evaluate(() => !!document.querySelector('header button[aria-controls]') && typeof window !== 'undefined');
  out[p] = { violations: [...new Set(v)], calIframeHeight: cal, ok: v.length === 0 };
  await c.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
