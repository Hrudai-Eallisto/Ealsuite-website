// After-fix captures of the spots flagged in the audit (text over the ribbon), from a local server.
import { chromium } from 'playwright';
import path from 'node:path';
const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3000';
const OUT = path.resolve(import.meta.dirname, '..', 'evidence', 'p0-verification');
const b = await chromium.launch({ channel: 'chrome' });
async function shot(url, vp, name, heading) {
  const c = await b.newContext({ viewport: vp, reducedMotion: 'reduce' });
  await c.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  const p = await c.newPage(); await p.goto(BASE + url, { waitUntil: 'load' }); await p.waitForTimeout(1500);
  if (heading) { const h = p.getByText(heading, { exact: false }).first(); await h.scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, -180)); await p.waitForTimeout(1500); }
  await p.screenshot({ path: path.join(OUT, `after__${name}.jpg`), type: 'jpeg', quality: 75 });
  await c.close();
}
await shot('/', { width: 1440, height: 900 }, 'home-hero-desktop');
await shot('/', { width: 1440, height: 900 }, 'home-logo-strip-desktop', 'Trusted by businesses');
await shot('/product-tour/', { width: 1440, height: 900 }, 'product-tour-tax-invoice-desktop', 'Tax invoices carry');
await shot('/about/', { width: 1440, height: 900 }, 'about-hero-desktop');
await shot('/manufacturing-erp-uae/', { width: 1440, height: 900 }, 'manufacturing-capabilities-desktop', 'Bills of materials');
await shot('/features/', { width: 1440, height: 900 }, 'features-manufacturing-desktop', 'Turn raw materials');
await shot('/', { width: 390, height: 844 }, 'home-hero-mobile');
await b.close();
console.log('done');
