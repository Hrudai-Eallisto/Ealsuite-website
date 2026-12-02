import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
for (const [u, w, h] of [['/features/', 768, 1024], ['/manufacturing-erp-uae/', 768, 1024], ['/trading-and-wholesale-distribution-erp-uae/', 360, 800], ['/professional-services-erp-uae/', 360, 800]]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
  await c.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  const p = await c.newPage(); await p.goto('https://ealsuiteweb.vercel.app' + u, { waitUntil: 'load' }); await p.waitForTimeout(1000);
  const r = await p.evaluate(() => { const vw = document.documentElement.clientWidth; const out = [];
    for (const e of document.querySelectorAll('main *')) { const r = e.getBoundingClientRect(); if (r.right > vw + 0.5 && r.width) { const kids = [...e.children].some(k => k.getBoundingClientRect().right > vw + 0.5); if (!kids) out.push({ tag: e.tagName, cls: String(e.className).slice(0, 50), text: (e.innerText || '').slice(0, 50), right: Math.round(r.right), w: Math.round(r.width) }); } }
    return { vw, sw: document.documentElement.scrollWidth, leaf: out.slice(0, 6) }; });
  console.log(u, w, JSON.stringify(r));
  await c.close();
}
await b.close();
