import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
const b = await chromium.launch({ channel: 'chrome' });
const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
await c.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
const p = await c.newPage(); await p.goto('http://localhost:3200/features/sales/', { waitUntil: 'load' }); await p.waitForTimeout(800);
const r = await new AxeBuilder({ page: p }).withRules(['color-contrast']).analyze();
const reasons = {};
for (const n of r.incomplete.flatMap((i) => i.nodes)) { const m = (n.any[0]?.message || '').replace(/\d+(\.\d+)?/g, 'N').slice(0, 120); reasons[m] = (reasons[m] || 0) + 1; }
console.log(r.incomplete.reduce((a, i) => a + i.nodes.length, 0), reasons);
await b.close();
