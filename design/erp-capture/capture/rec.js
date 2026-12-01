// Recording helpers: sharp page-only video via CDP screencast frames, a visible cursor, human-paced input.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CURSOR = `
(() => {
  if (window.__cur) return; window.__cur = 1;
  const add = () => {
    if (!document.body) return setTimeout(add, 50);
    const c = document.createElement('div');
    c.id = '__cursor';
    c.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l15 9.5-6.6 1.4 3.9 7.3-2.7 1.4-3.9-7.3L4 19z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transform: 'translate(900px,450px)', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.35))' });
    document.body.appendChild(c);
    const r = document.createElement('div'); r.id = '__ripple';
    Object.assign(r.style, { position: 'fixed', width: '34px', height: '34px', margin: '-17px 0 0 -17px', borderRadius: '50%', background: 'rgba(33,150,243,.35)', zIndex: 2147483646, pointerEvents: 'none', opacity: 0, transition: 'opacity .35s, transform .35s', transform: 'scale(.4)' });
    document.body.appendChild(r);
    const p = JSON.parse(sessionStorage.__curpos || '[900,450]');
    c.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
    addEventListener('mousemove', e => { c.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; sessionStorage.__curpos = JSON.stringify([e.clientX, e.clientY]); }, true);
    addEventListener('mousedown', e => { r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; r.style.transition = 'none'; r.style.opacity = 1; r.style.transform = 'scale(.4)'; requestAnimationFrame(() => { r.style.transition = 'opacity .45s, transform .45s'; r.style.opacity = 0; r.style.transform = 'scale(1.6)'; }); }, true);
  };
  add();
  const hideBanner = () => { for (const s of document.querySelectorAll('span')) if (!s.children.length && /FREE TRIAL/i.test(s.textContent)) s.parentElement.style.display = 'none'; };
  const iv = setInterval(hideBanner, 100); setTimeout(() => clearInterval(iv), 20000);
  const st = () => { if (!document.head) return setTimeout(st, 20); const e = document.createElement('style'); e.textContent = '.pace,.pace-activity,.pace-progress{display:none!important} ::-webkit-scrollbar{display:none}'; document.head.appendChild(e); }; st();
})();`;

const PREP = `(() => {
  for (const s of document.querySelectorAll('span')) if (/FREE TRIAL/i.test(s.textContent) && !s.children.length) s.parentElement.style.display = 'none';
  document.body && document.body.classList.remove('mini-navbar');
  if (!document.getElementById('__prepst')) { const st = document.createElement('style'); st.id='__prepst'; st.textContent = '.pace{display:none!important} ::-webkit-scrollbar{display:none}'; document.head.appendChild(st); }
})()`;

async function open({ headless = true } = {}) {
  const ctx = await chromium.launchPersistentContext(path.join(__dirname, 'profile'), {
    channel: 'chrome', headless, viewport: { width: 1800, height: 900 }, deviceScaleFactor: 1,
  });
  await ctx.addInitScript(CURSOR);
  const page = ctx.pages()[0] || await ctx.newPage();
  page.on('dialog', d => d.dismiss().catch(() => {}));
  // keep the trial banner hidden on every page
  page.on('domcontentloaded', () => page.evaluate(PREP).catch(() => {}));
  return { ctx, page };
}

async function startRec(page, dir) {
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', async (f) => {
    const n = frames.length; const file = path.join(dir, `f${String(n).padStart(6, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, maxWidth: 1800, maxHeight: 900, everyNthFrame: 1 });
  return { cdp, frames, dir };
}

async function stopRec(rec, outMp4, tailSec = 1.5) {
  await rec.cdp.send('Page.stopScreencast').catch(() => {});
  const fr = rec.frames;
  if (!fr.length) throw new Error('no frames');
  let list = '';
  for (let i = 0; i < fr.length; i++) {
    const d = i + 1 < fr.length ? Math.max(fr[i + 1].t - fr[i].t, 0.001) : tailSec;
    list += `file '${fr[i].file.replace(/\\/g, '/')}'\nduration ${d.toFixed(4)}\n`;
  }
  list += `file '${fr[fr.length - 1].file.replace(/\\/g, '/')}'\n`;
  const lf = path.join(rec.dir, 'list.txt'); fs.writeFileSync(lf, list);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lf,
    '-vf', 'fps=30,scale=1800:900:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', outMp4]);
  return fr.length;
}

// human-paced helpers
const wait = (page, ms) => page.waitForTimeout(ms);
async function moveTo(page, loc, opts = {}) {
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  const b = await loc.boundingBox();
  if (!b) throw new Error('no box');
  const x = b.x + (opts.dx ?? b.width / 2), y = b.y + (opts.dy ?? b.height / 2);
  await page.mouse.move(x, y, { steps: opts.steps || 28 });
  return { x, y };
}
async function click(page, loc, opts = {}) {
  await moveTo(page, loc, opts); await wait(page, opts.before || 250);
  await loc.click({ timeout: 15000, position: opts.dx !== undefined ? { x: opts.dx, y: opts.dy } : undefined });
  await wait(page, opts.after || 600);
}
async function type(page, text, delay = 70) { await page.keyboard.type(text, { delay }); }
async function smoothScroll(page, to, ms = 900) {
  await page.evaluate(([to, ms]) => new Promise(res => {
    const from = scrollY, t0 = performance.now();
    const step = (t) => { const k = Math.min((t - t0) / ms, 1); const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, from + (to - from) * e); k < 1 ? requestAnimationFrame(step) : res(); };
    requestAnimationFrame(step);
  }), [to, ms]);
}
async function select2(page, containerId, text) {
  await click(page, page.locator('#select2-' + containerId + '-container'));
  const search = page.locator('.select2-container--open .select2-search__field');
  if (await search.isVisible().catch(() => false)) { await type(page, text, 80); await wait(page, 1800); }
  else await wait(page, 600);
  const opt = page.locator('.select2-results__option', { hasText: text }).first();
  await opt.waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
  if (await opt.isVisible().catch(() => false)) await click(page, opt, { after: 1000 });
  else { await page.keyboard.press('Enter'); await wait(page, 1200); }
}

module.exports = { open, startRec, stopRec, wait, moveTo, click, type, smoothScroll, select2, PREP };

// pick an option in a select by its label: select2 when present, else native select
module.exports.pick = async function pick(page, id, label) {
  const R = module.exports;
  if (await page.locator('#select2-' + id + '-container').count()) return R.select2(page, id, label);
  await R.moveTo(page, page.locator('#' + id)); await R.wait(page, 300);
  await page.selectOption('#' + id, { label }); await R.wait(page, 900);
};
