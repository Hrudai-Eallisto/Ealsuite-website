// Full EalSuite walkthrough, recorded live in the UAE demo workspace. One clip per chapter.
// node walk.js c1 [c2 ...]   (state shared through walk-state.json; every save is checked first)
const R = require('./rec.js');
const fs = require('fs');
const BASE = 'https://hrudaiuae.ealsuite.com/?app=';
const OUT = __dirname + '/video-walk';
const SF = __dirname + '/walk-state.json';
const S = fs.existsSync(SF) ? JSON.parse(fs.readFileSync(SF)) : {};
const save = () => fs.writeFileSync(SF, JSON.stringify(S, null, 1));
fs.mkdirSync(OUT, { recursive: true });

const CUST = 'Qasr Line Fit-Out Contracting L.L.C.';
const PROD = 'LED Panel Light 60x60 cm 40W';

async function go(page, app) {
  await page.goto(BASE + app, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await page.evaluate(R.PREP).catch(() => {}); await R.wait(page, 2500);
}
const btn = (page, re) => page.locator('a, button').filter({ hasText: re }).first();
async function okModal(page) {
  const ok = page.locator('.modal:visible button, .modal:visible a.btn').filter({ hasText: /^\s*OK\s*$/ }).first();
  await ok.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  if (await ok.isVisible().catch(() => false)) { await R.click(page, ok, { after: 1500 }); await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 2000); }
}
async function menu(page, b, item) {
  await R.click(page, btn(page, new RegExp('^\\s*' + b + '\\s*$')), { after: 900 });
  await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: item }).first(), { after: 1500 });
  await okModal(page);
  await page.waitForLoadState('networkidle').catch(() => {}); await page.evaluate(R.PREP).catch(() => {}); await R.wait(page, 2500);
}
async function scrollTo(page, text, off = 160, ms = 1400) {
  const y = await page.evaluate((t) => { const e = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,span,div,label,th')].find(x => x.offsetParent && x.children.length === 0 && x.textContent.trim() === t); return e ? e.getBoundingClientRect().top + scrollY : null; }, text);
  if (y !== null) await R.smoothScroll(page, Math.max(0, y - off), ms);
  return y;
}
async function fill(page, sel, text, delay = 55) {
  await R.click(page, page.locator(sel).first(), { after: 150 });
  await page.keyboard.press('Control+A'); await R.type(page, text, delay); await R.wait(page, 350);
}
async function rows(page) { return page.evaluate(() => [...document.querySelectorAll('#invform .qty')].filter(e => e.offsetParent).map(e => +e.value)); }
async function totalsAndSave(page) {
  const tot = await page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => /^Total$/.test((x.textContent || '').trim()) && x.offsetParent); return e ? e.getBoundingClientRect().top + scrollY : 0; });
  await R.smoothScroll(page, Math.max(0, tot - 520), 1200); await R.wait(page, 2000);
  await R.click(page, page.locator('.default_bill_form_submit, button:has-text("Save")').last(), { after: 5000 });
  await page.waitForLoadState('networkidle').catch(() => {}); await page.evaluate(R.PREP).catch(() => {}); await R.wait(page, 3000);
}
async function addItems(page, items) { // items: [search, row text, qty]
  await R.click(page, page.locator('.item-add'), { after: 2500 });
  const s = page.locator('#modal_bill_item_search');
  for (const [q, name] of items) {
    await R.click(page, s, { after: 200 }); await s.fill(''); await R.type(page, q, 80); await page.keyboard.press('Enter'); await R.wait(page, 2200);
    await R.click(page, page.locator('.modal tbody tr', { hasText: name }).first().locator('input.modal_bill_item'), { after: 700 });
  }
  await R.click(page, page.locator('.modal button.update'), { after: 2500 });
  const rl = page.locator('#invform tr:has(.qty)');
  for (let i = (await rl.count()) - 1; i >= 0; i--) {
    const t = await rl.nth(i).locator('.select2-selection__rendered').first().textContent().catch(() => '');
    if (/Choose the product/.test(t || '')) await R.click(page, rl.nth(i).locator('.bill_item_remove'), { after: 900 });
  }
  for (let i = 0; i < items.length; i++) {
    await R.click(page, rl.nth(i).locator('.qty'), { after: 150 });
    await page.keyboard.press('Control+A'); await R.type(page, String(items[i][2]), 110); await page.keyboard.press('Tab'); await R.wait(page, 700);
  }
  const got = await rows(page);
  if (JSON.stringify(got) !== JSON.stringify(items.map(i => i[2]))) throw new Error('rows ' + JSON.stringify(got));
}
const RANGE = async (page, a, b) => {
  await page.evaluate(([a, b]) => { const $ = jQuery; const el = [...document.querySelectorAll('input,#reportrange,div')].find(i => $(i).data('daterangepicker')); if (!el) return; const d = $(el).data('daterangepicker'); d.setStartDate(a); d.setEndDate(b); $(el).trigger('apply.daterangepicker', d); }, [a, b]);
  await R.wait(page, 2500);
  const f = page.locator('button, a.btn').filter({ hasText: /^\s*Filter\s*$/ }).first();
  if (await f.isVisible().catch(() => false)) await R.click(page, f, { after: 5000 });
};

const CH = {
  // 1. the dashboard
  async c1(page) {
    await go(page, 'dashboard/');
    const rec = await R.startRec(page, OUT + '/f-c1'); await R.wait(page, 2500);
    const chip = page.locator('.card3-filter').filter({ hasText: /^\s*QTD\s*$/ }).first();
    if (await chip.isVisible().catch(() => false)) await R.click(page, chip, { after: 2500 });
    for (const t of ['Cash Flow', 'Profit & Loss', 'Receivables Summary']) { await scrollTo(page, t, 140, 1600); await R.wait(page, 3200); }
    await R.smoothScroll(page, 0, 1400); await R.wait(page, 1500);
    return R.stopRec(rec, OUT + '/c1.mp4');
  },
  // 2. a new customer
  async c2(page) {
    if (S.customer) throw new Error('customer already created ' + S.customer);
    await go(page, 'contacts/list/');
    const rec = await R.startRec(page, OUT + '/f-c2'); await R.wait(page, 1500);
    await R.click(page, btn(page, /^\s*Create\s*$/), { after: 3500 }); await page.evaluate(R.PREP);
    if (!/contacts\/add/.test(page.url())) throw new Error('not on add customer ' + page.url());
    await fill(page, '#account', CUST);
    await fill(page, '#company', 'Qasr Line Fit-Out');
    await R.select2(page, 'emirate', 'Dubai');
    await fill(page, '#business_number', '100482736500003', 90);
    await fill(page, '#email', 'procurement@qasrlinefitout.ae');
    await fill(page, '#phone', '+971 4 338 2190', 80);
    await R.select2(page, 'payment_terms', 'Net 30');
    await scrollTo(page, 'Billing Address', 200);
    await fill(page, '#address', 'Warehouse 14, Al Quoz Industrial Area 3');
    await fill(page, '#city', 'Dubai');
    await R.click(page, page.locator('#same_address'), { after: 900 });
    const v = await page.evaluate(() => ({ a: document.getElementById('account').value, e: document.getElementById('emirate').value, t: document.getElementById('business_number').value }));
    if (v.a !== CUST || v.e !== 'Dubai' || v.t !== '100482736500003') throw new Error('customer form ' + JSON.stringify(v));
    await R.click(page, page.locator('button:visible').filter({ hasText: /^\s*Save\s*$/ }).last(), { after: 5000 });
    await page.waitForLoadState('networkidle').catch(() => {}); await page.evaluate(R.PREP).catch(() => {}); await R.wait(page, 3500);
    S.customer = page.url(); save();
    return R.stopRec(rec, OUT + '/c2.mp4');
  },
  // 3. a new product with opening stock
  async c3(page) {
    if (S.product) throw new Error('product already created ' + S.product);
    await go(page, 'ps/inventory_list/');
    const rec = await R.startRec(page, OUT + '/f-c3'); await R.wait(page, 1500);
    await R.click(page, btn(page, /^\s*Create\s*$/), { after: 3500 }); await page.evaluate(R.PREP);
    if (!/p-new/.test(page.url())) throw new Error('not on add item ' + page.url());
    await fill(page, '#name', PROD);
    await R.select2(page, 'unit', 'Pcs');
    await scrollTo(page, 'Purchase', 120);
    await fill(page, '#cost_price', '42', 120);
    await fill(page, '#sales_price', '68', 120);
    await scrollTo(page, 'Opening Stock', 300);
    await fill(page, '#inventory', '300', 120);
    await R.pick(page, 'default_warehouse', 'Al Quoz Main Store');
    await fill(page, '#stock_value', '12600', 110);
    await fill(page, '#inventory_alert', '50', 120);
    if (await page.locator('#select2-item_group-container, #item_group + .select2').count()) {
      const ig = page.locator('#item_group + .select2 .select2-search__field').first();
      if (await ig.isVisible().catch(() => false)) { await R.click(page, ig); await R.type(page, 'Electrical', 80); await R.wait(page, 1200); await page.keyboard.press('Enter'); await R.wait(page, 800); }
    }
    const v = await page.evaluate(() => ({ nm: document.getElementById('name').value, c: document.getElementById('cost_price').value, s: document.getElementById('sales_price').value, i: document.getElementById('inventory').value, t: document.getElementById('tid').value, tr: document.getElementById('track_inventory').value }));
    const num = (x) => parseFloat(String(x).replace(/[^\d.]/g, ''));
    if (v.nm !== PROD || num(v.c) !== 42 || num(v.s) !== 68 || num(v.i) !== 300) throw new Error('item form ' + JSON.stringify(v));
    await R.wait(page, 1200);
    await R.click(page, page.locator('button:visible').filter({ hasText: /^\s*Save\s*$/ }).last(), { after: 5000 });
    await page.waitForLoadState('networkidle').catch(() => {}); await page.evaluate(R.PREP).catch(() => {}); await R.wait(page, 3500);
    S.product = page.url(); save();
    return R.stopRec(rec, OUT + '/c3.mp4');
  },
  // 4. quote -> accepted -> invoice
  async c4(page) {
    if (S.invoice) throw new Error('invoice already created ' + S.invoice);
    await go(page, 'quotes/list/');
    const rec = await R.startRec(page, OUT + '/f-c4'); await R.wait(page, 1500);
    if (!S.quote) {
      await R.click(page, btn(page, /^\s*Create\s*$/), { after: 3500 }); await page.evaluate(R.PREP);
      await R.select2(page, 'cid', 'Qasr Line');
      await fill(page, '#title', 'Lighting and sockets - Business Bay office fit-out', 40);
      await R.select2(page, 'payment_terms', 'Net 30');
      await R.select2(page, 'sales_person', 'Hrudai');
      await addItems(page, [['LED Panel', PROD, 120], ['Twin', '13A Twin Switched Socket', 80]]);
      await totalsAndSave(page);
      if (!/quotes\/view/.test(page.url())) throw new Error('quote not saved ' + page.url());
      S.quote = page.url(); save();
    } else await go(page, S.quote.split('app=')[1]);
    await menu(page, 'Mark As', /^\s*Accepted\s*$/);
    await menu(page, 'Convert', /Invoice/);
    const r = await rows(page);
    if (!/invoices/.test(page.url()) || JSON.stringify(r) !== '[120,80]') throw new Error('invoice form ' + page.url() + JSON.stringify(r));
    await totalsAndSave(page);
    if (!/invoices\/view/.test(page.url())) throw new Error('invoice not saved ' + page.url());
    S.invoice = page.url(); S.invoiceTotal = await page.evaluate(() => (document.body.innerText.match(/Total[^\n]*\n?[^\n]*AED[^\n]*/) || [''])[0]); save();
    await R.smoothScroll(page, 0, 1000); await R.wait(page, 2500);
    return R.stopRec(rec, OUT + '/c4.mp4');
  },
  // 5. customer payment by bank transfer
  async c5(page) {
    if (S.paid) throw new Error('already paid');
    await go(page, S.invoice.split('app=')[1]);
    const rec = await R.startRec(page, OUT + '/f-c5'); await R.wait(page, 1500);
    await R.click(page, btn(page, /^\s*Payments\s*$/), { after: 900 });
    await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: /Add Payment/ }).first(), { after: 3500 });
    await R.select2(page, 'account', 'Emirates NBD');
    await R.select2(page, 'pmethod', 'Electronic Transfer');
    const ref = page.locator('#ajax-modal #ref');
    if (await ref.isVisible().catch(() => false)) { await R.click(page, ref); await R.type(page, 'ENBD TT 26112603', 70); }
    const v = await page.evaluate(() => ({ acct: document.querySelector('#select2-account-container').textContent.trim(), pm: document.getElementById('pmethod').value, amt: document.getElementById('amount').value }));
    if (!/Emirates/.test(v.acct) || !/Electronic/.test(v.pm)) throw new Error('payment form ' + JSON.stringify(v));
    await R.wait(page, 1000);
    await R.click(page, page.locator('#ajax-modal button').filter({ hasText: /^\s*Save\s*$/ }).first(), { after: 5000 });
    await page.waitForLoadState('networkidle').catch(() => {}); await page.evaluate(R.PREP).catch(() => {}); await R.wait(page, 4000);
    S.paid = v; save();
    return R.stopRec(rec, OUT + '/c5.mp4');
  },
  // 6. purchase order to restock
  async c6(page) {
    if (S.po) throw new Error('PO already created ' + S.po);
    await go(page, 'purchases/list/');
    const rec = await R.startRec(page, OUT + '/f-c6'); await R.wait(page, 1500);
    await R.click(page, btn(page, /^\s*Create\s*$/), { after: 3500 }); await page.evaluate(R.PREP);
    await R.select2(page, 'cid', 'Gulf Volt');
    await fill(page, '#title', 'Restock - LED panels', 45);
    await R.select2(page, 'payment_terms', 'Net 45');
    await addItems(page, [['LED Panel', PROD, 200]]);
    await totalsAndSave(page);
    if (!/purchases\/view/.test(page.url())) throw new Error('PO not saved ' + page.url());
    S.po = page.url(); save();
    await R.smoothScroll(page, 0, 1000); await R.wait(page, 2500);
    return R.stopRec(rec, OUT + '/c6.mp4');
  },
  // 7. stock by warehouse
  async c7(page) {
    await go(page, 'reports/warehouse_stock');
    const rec = await R.startRec(page, OUT + '/f-c7'); await R.wait(page, 2500);
    const row = page.locator('tr', { hasText: 'LED Panel' }).first();
    if (await row.count()) { await R.moveTo(page, row, { dx: 200 }); await R.wait(page, 3500); }
    else { await R.smoothScroll(page, 400, 1500); await R.wait(page, 3000); }
    await go(page, 'dashboard/canvas/&type=inventory');
    await R.wait(page, 2500); await scrollTo(page, 'Stock Value by Warehouse', 140, 1600); await R.wait(page, 3500);
    return R.stopRec(rec, OUT + '/c7.mp4');
  },
  // 8. VAT 201
  async c8(page) {
    await go(page, 'reports/vat_201');
    await RANGE(page, '01/10/2026', '31/12/2026');
    const rec = await R.startRec(page, OUT + '/f-c8'); await R.wait(page, 3000);
    await R.smoothScroll(page, 350, 1800); await R.wait(page, 3500);
    await R.smoothScroll(page, 0, 1400); await R.wait(page, 1500);
    return R.stopRec(rec, OUT + '/c8.mp4');
  },
  // 9. profit and loss, balance sheet, back to the dashboard
  async c9(page) {
    await go(page, 'reports/profit_and_loss/');
    await RANGE(page, '01/01/2026', '26/11/2026');
    const rec = await R.startRec(page, OUT + '/f-c9'); await R.wait(page, 3500);
    await R.smoothScroll(page, 400, 1800); await R.wait(page, 2500);
    await go(page, 'reports/balance_sheet/'); await R.wait(page, 3500);
    await go(page, 'dashboard/'); await R.wait(page, 3500);
    return R.stopRec(rec, OUT + '/c9.mp4');
  },
};

(async () => {
  const { ctx, page } = await R.open();
  // keep the sidebar in view when a page scrolls
  const PIN = `(() => { const nav = document.getElementById('ib_navbar'); if (nav) Object.assign(nav.style, { position: 'fixed', top: '60px', height: 'calc(100vh - 60px)', overflow: 'hidden' }); })()`;
  page.on('load', () => page.evaluate(PIN).catch(() => {}));
  page.on('domcontentloaded', () => page.evaluate(PIN).catch(() => {}));
  for (const c of process.argv.slice(2)) {
    try { const n = await CH[c](page); console.log(c, 'ok frames', n, page.url()); }
    catch (e) { console.log(c, 'ERR', e.message.split('\n')[0], page.url()); await page.screenshot({ path: `${__dirname}/probe/err-${c}.png` }).catch(() => {}); break; }
  }
  console.log(JSON.stringify(S));
  await ctx.close();
})();
