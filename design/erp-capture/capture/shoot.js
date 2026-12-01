// Takes the showcase screenshots. Read-only: navigates, clicks period chips / tabs / menus, scrolls.
// Never clicks save/submit. Page area only (no browser UI).
// node shoot.js [ids comma-separated] [--scale 1|2] [--out dir]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const shots = require('./shots.js');

const args = process.argv.slice(2);
const only = args[0] && !args[0].startsWith('--') ? args[0].split(',') : null;
const scale = +(args[args.indexOf('--scale') + 1] || 2) || 2;
const out = args.includes('--out') ? args[args.indexOf('--out') + 1]
  : 'C:/Users/hrudai_04/Documents/GitHub Repositories/ealsuite-website/design/erp-capture/shots/uae/raw';
fs.mkdirSync(out, { recursive: true });

const PREP = `
  (() => {
    // hide the trial banner (its parent row)
    for (const s of document.querySelectorAll('span')) if (/FREE TRIAL/i.test(s.textContent) && !s.children.length) s.parentElement.style.display = 'none';
    // keep header and sidebar in view when scrolled, like the earlier site screenshots
    document.body.classList.remove('mini-navbar');
    const nav = document.getElementById('ib_navbar');
    if (nav) Object.assign(nav.style, { position: 'fixed', top: '60px', height: 'calc(100vh - 60px)', overflow: 'hidden' });
    const st = document.createElement('style');
    st.textContent = '.toast,#toast-container,.pace{display:none!important} ::-webkit-scrollbar{display:none}';
    document.head.appendChild(st);
  })()`;

async function scrollToTitle(page, title, offset = 24) {
  await page.evaluate(([t, off]) => {
    const el = [...document.querySelectorAll('.ibox-title, h1, h2, h3, h4, h5, .card3-title, [class*=title]')]
      .find(e => (e.innerText || '').trim().split('\n')[0].trim() === t);
    if (!el) throw new Error('title not found: ' + t);
    const box = el.closest('.ibox') || el;
    window.scrollTo(0, box.getBoundingClientRect().top + scrollY - 60 - off);
  }, [title, offset]);
}

async function clickText(page, text, opts = {}) {
  const loc = page.getByText(text, { exact: true });
  const n = await loc.count();
  const idx = opts.nth ?? 0;
  if (n <= idx) throw new Error(`text not found: ${text} (${n})`);
  if (opts.all) { for (let i = 0; i < n; i++) await loc.nth(i).click({ timeout: 5000 }).catch(() => {}); }
  else await loc.nth(idx).click({ timeout: 5000 });
}

(async () => {
  const ctx = await chromium.launchPersistentContext(path.join(__dirname, 'profile'), {
    channel: 'chrome', headless: true, viewport: { width: 1800, height: 900 }, deviceScaleFactor: scale,
  });
  const page = ctx.pages()[0] || await ctx.newPage();
  page.on('dialog', d => d.dismiss().catch(() => {}));
  const log = [];
  for (const s of shots) {
    if (only && !only.includes(s.id)) continue;
    try {
      await page.goto('https://hrudaiuae.ealsuite.com/?app=' + s.app, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
      await page.waitForTimeout(s.wait || 5000);
      await page.evaluate(PREP);
      for (const step of s.steps || []) {
        if (step.click) await clickText(page, step.click, step);
        if (step.css) await page.locator(step.css).nth(step.nth || 0).click({ timeout: 5000 });
        if (step.js) await page.evaluate(step.js);
        if (step.scroll) await scrollToTitle(page, step.scroll, step.offset);
        if (step.y !== undefined) await page.evaluate(y => window.scrollTo(0, y), step.y);
        await page.waitForTimeout(step.wait || 1500);
      }
      await page.evaluate(PREP);
      await page.mouse.move(1795, 895);
      await page.waitForTimeout(1200);
      const file = path.join(out, `${s.id}.png`);
      await page.screenshot({ path: file, clip: s.clip });
      log.push(`${s.id} ok`);
    } catch (e) { log.push(`${s.id} FAIL ${e.message.split('\n')[0]}`); }
    console.log(log[log.length - 1]);
  }
  await ctx.close();
})();
