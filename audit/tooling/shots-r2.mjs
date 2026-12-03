import { chromium } from 'playwright';
const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3001';
const b = await chromium.launch({ channel: 'chrome' });
async function shot(url, vp, name, { mobile = false, scrollTo } = {}) {
  const c = await b.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1, reducedMotion: 'reduce' });
  await c.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  const p = await c.newPage(); await p.goto(BASE + url, { waitUntil: 'load' }); await p.waitForTimeout(800);
  if (scrollTo) { await p.evaluate((sel) => { const el = document.querySelector(sel); if (el) window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 140); }, scrollTo); await p.waitForTimeout(1200); }
  await p.screenshot({ path: `../evidence/round2/${name}.jpg`, type: 'jpeg', quality: 70 });
  await c.close();
}
await shot('/features/sales/', { width: 1440, height: 900 }, 'module-sales-desktop');
await shot('/features/sales/', { width: 1440, height: 900 }, 'module-sales-capabilities', { scrollTo: '#capabilities' });
await shot('/features/', { width: 1440, height: 900 }, 'features-topbar', { scrollTo: '#purchase' });
await shot('/contact/', { width: 1440, height: 900 }, 'contact-enquiry-desktop', { scrollTo: 'form' });
await shot('/trading-and-wholesale-distribution-erp-uae/', { width: 1440, height: 900 }, 'trading-workflow', { scrollTo: '#workflow' });
await shot('/features/purchase/', { width: 390, height: 844 }, 'module-purchase-mobile', { mobile: true, scrollTo: '#screens' });
await shot('/ar/features/tax/', { width: 390, height: 844 }, 'ar-module-tax-mobile', { mobile: true });
await b.close(); console.log('ok');
