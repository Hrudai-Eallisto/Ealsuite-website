import { chromium } from 'playwright';
const BASE = process.env.AUDIT_BASE ?? 'http://localhost:3001';
const b = await chromium.launch({ channel: 'chrome' });
const res = {};
for (const path of ['/', '/ar/']) {
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  const t0 = Date.now(); await p.goto(BASE + path, { waitUntil: 'commit' });
  let done = null, skipButton = false;
  for (let i = 0; i < 80 && done === null; i++) { await p.waitForTimeout(100); const s = await p.evaluate(() => ({ intro: document.documentElement.dataset.intro, btn: [...document.querySelectorAll('button')].some((x) => /skip|تخطي/i.test(x.textContent || '')) })).catch(() => ({})); if (s.btn) skipButton = true; if (s.intro === 'done') done = Date.now() - t0; }
  const c2 = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p2 = await c2.newPage();
  await p2.goto(BASE + path, { waitUntil: 'load' }); await p2.waitForTimeout(300);
  const t1 = Date.now(); await p2.mouse.click(720, 450);
  await p2.waitForFunction(() => document.documentElement.dataset.intro === 'done', null, { timeout: 5000 }).catch(() => {});
  res[path] = { msUntilDone: done, skipButtonShown: skipButton, clickToDoneMs: Date.now() - t1, pageErrors: errs };
  await c.close(); await c2.close();
}
await b.close();
console.log(JSON.stringify(res));
