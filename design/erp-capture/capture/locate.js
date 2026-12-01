// Replays each shot (scale 1, same 1800x900 frame) and records element boxes for notes and crops.
// node locate.js [ids]  -> probe/boxes.json
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const shots = require('./shots.js');
const T = require('./targets.js');
const only = process.argv[2] ? process.argv[2].split(',') : null;
const src = fs.readFileSync(path.join(__dirname, 'shoot.js'), 'utf8');
const PREP = src.match(/const PREP = `([\s\S]*?)`;/)[1];
(async () => {
  const ctx = await chromium.launchPersistentContext(path.join(__dirname, 'profile'), { channel: 'chrome', headless: true, viewport: { width: 1800, height: 900 }, deviceScaleFactor: 1 });
  const page = ctx.pages()[0] || await ctx.newPage();
  page.on('dialog', d => d.dismiss().catch(() => {}));
  const file = path.join(__dirname, 'probe/boxes.json');
  const all = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  for (const s of shots) {
    if (only && !only.includes(s.id)) continue;
    await page.goto('https://hrudaiuae.ealsuite.com/?app=' + s.app, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(s.wait || 5000);
    await page.evaluate(PREP);
    for (const st of s.steps || []) {
      try {
        if (st.click) await page.getByText(st.click, { exact: true }).nth(st.nth || 0).click({ timeout: 5000 });
        if (st.js) await page.evaluate(st.js);
        if (st.scroll) await page.evaluate(([t, off]) => { const el = [...document.querySelectorAll('.ibox-title, h1, h2, h3, h4, h5, .card3-title, [class*=title]')].find(e => (e.innerText || '').trim().split('\n')[0].trim() === t); const box = el.closest('.ibox') || el; scrollTo(0, box.getBoundingClientRect().top + scrollY - 60 - off); }, [st.scroll, st.offset ?? 24]);
        if (st.y !== undefined) await page.evaluate(y => scrollTo(0, y), st.y);
      } catch (e) { }
      await page.waitForTimeout(st.wait || 1500);
    }
    await page.evaluate(PREP); await page.waitForTimeout(800);
    const res = await page.evaluate((targets) => {
      const R = e => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
      const inView = b => b[2] > 0 && b[3] > 0 && b[1] < 900 && b[1] + b[3] > 0 && b[0] < 1800;
      const boxes = [...document.querySelectorAll('.ibox, .card3, .card')].filter(e => e.offsetParent).map(e => ({ t: ((e.querySelector('.ibox-title, .card3-title, h5, h4') || {}).innerText || '').trim().split('\n')[0].slice(0, 40), b: R(e) })).filter(o => inView(o.b));
      const hits = {};
      for (const [k, q] of Object.entries(targets || {})) {
        let el = null;
        if (q.sel) el = [...document.querySelectorAll(q.sel)].filter(e => e.offsetParent)[q.nth || 0];
        else el = [...document.querySelectorAll('body *')].filter(e => e.offsetParent && e.children.length <= (q.kids ?? 0) && (q.re ? new RegExp(q.re, 'i').test(e.textContent.trim()) : e.textContent.trim() === q.text))[q.nth || 0];
        hits[k] = el ? R(el) : null;
      }
      return { boxes, hits };
    }, T[s.id] || {});
    all[s.id] = res;
    console.log(s.id, res.boxes.length, Object.entries(res.hits).map(([k, v]) => k + (v ? '' : ':MISSING')).join(' '));
  }
  fs.writeFileSync(file, JSON.stringify(all, null, 1));
  await ctx.close();
})();
