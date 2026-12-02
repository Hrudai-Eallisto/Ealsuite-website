import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await c.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
const p = await c.newPage(); await p.goto('http://localhost:3000/', { waitUntil: 'load' }); await p.waitForTimeout(800);
await p.locator('header nav button[aria-label]').tap(); await p.waitForTimeout(500);
const seen = new Set();
for (let i = 0; i < 45; i++) { await p.keyboard.press('Tab'); seen.add(await p.evaluate(() => { const e = document.activeElement; return e.closest('header') ? 'header' : (e.tagName + ' ' + (e.className || '') + ' ' + (e.textContent || '').trim().slice(0, 20)); })); }
console.log([...seen]);
await b.close();
