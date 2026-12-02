import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
const b = await chromium.launch({ channel: 'chrome' });
const c = await b.newContext(); const p = await c.newPage();
const r = await p.goto('https://ealsuiteweb.vercel.app/', { waitUntil: 'domcontentloaded' });
console.log('playwright+chrome OK', r.status(), await p.title(), b.version());
const ax = await new AxeBuilder({ page: p }).withTags(['wcag2a']).analyze();
console.log('axe OK, engine', ax.testEngine.version, 'violations', ax.violations.length);
await b.close();
