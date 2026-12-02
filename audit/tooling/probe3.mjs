import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
const c = await b.newContext({ viewport: { width: 768, height: 1024 }, isMobile: false });
const p = await c.newPage(); await p.goto('https://ealsuiteweb.vercel.app/manufacturing-erp-uae/', { waitUntil: 'load' }); await p.waitForTimeout(1000);
console.log(await p.evaluate(() => { const vw = innerWidth; const res = [];
  for (const e of document.querySelectorAll('body *')) { if (getComputedStyle(e).position === 'fixed') continue; const r = e.getBoundingClientRect(); if (r.right > 769) res.push(`${e.tagName}.${String(e.className).slice(0, 40)} right=${Math.round(r.right)} w=${Math.round(r.width)} parent=${e.parentElement.tagName}.${String(e.parentElement.className).slice(0, 30)}`); }
  return [document.documentElement.scrollWidth, innerWidth, document.documentElement.clientWidth, ...res.slice(0, 12)].join('\n'); }));
await b.close();
