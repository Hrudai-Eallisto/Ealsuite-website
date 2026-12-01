// Segments 3 and 4: SO -> Delivery Note (Delivered) -> Invoice. node seg34.js <soViewId>
const R = require('./rec.js');
const fs = require('fs');
async function convert(page, target) {
  await R.click(page, page.locator('button, a').filter({ hasText: /^\s*Convert\s*$/ }).first(), { after: 900 });
  await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: target }).first(), { after: 1200 });
  const ok = page.locator('.modal:visible button, .modal:visible a.btn').filter({ hasText: /^\s*OK\s*$/ }).first();
  if (await ok.isVisible().catch(() => false)) await R.click(page, ok, { after: 4000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  await R.wait(page, 3000);
}
async function rows(page) { return page.evaluate(() => [...document.querySelectorAll('#invform .qty')].filter(e => e.offsetParent).map(e => e.value)); }
async function showTotalAndSave(page) {
  const tot = await page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => /^Total$/.test((x.textContent || '').trim()) && x.offsetParent); return e ? e.getBoundingClientRect().top + scrollY : 0; });
  await R.smoothScroll(page, Math.max(0, tot - 520), 1200); await R.wait(page, 1800);
  await R.click(page, page.locator('.default_bill_form_submit, button:has-text("Save")').last(), { after: 5000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  await R.wait(page, 3000);
}
(async () => {
  const so = process.argv[2];
  const { ctx, page } = await R.open();
  const res = {};
  // --- segment 3: delivery note
  await page.goto(`https://hrudaiuae.ealsuite.com/?app=sales_order/view/${so}/`, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await R.wait(page, 2500);
  let rec = await R.startRec(page, __dirname + '/frames/seg3');
  await R.wait(page, 1500);
  await convert(page, /Delivery Note/);
  res.dnForm = { url: page.url(), rows: await rows(page) };
  if (!/delivery_challan/.test(page.url()) || res.dnForm.rows.length !== 3) throw new Error('DN form not as expected ' + JSON.stringify(res.dnForm));
  await R.select2(page, 'status', 'Delivered');
  if (await page.locator('#select2-challan_type-container').count()) await R.select2(page, 'challan_type', 'Others');
  else { await R.moveTo(page, page.locator('#challan_type')); await R.wait(page, 300); await page.selectOption('#challan_type', { label: 'Others' }); await R.wait(page, 900); }
  await showTotalAndSave(page);
  res.dn = { url: page.url(), title: await page.title() };
  res.seg3frames = await R.stopRec(rec, __dirname + '/video/seg3.mp4');
  if (!/view/.test(page.url())) throw new Error('DN not saved ' + JSON.stringify(res));
  // --- segment 4: invoice
  await R.wait(page, 1000);
  rec = await R.startRec(page, __dirname + '/frames/seg4');
  await R.wait(page, 1500);
  await convert(page, /Invoice/);
  res.invForm = { url: page.url(), rows: await rows(page) };
  if (!/invoices/.test(page.url()) || res.invForm.rows.length !== 3) throw new Error('Invoice form not as expected ' + JSON.stringify(res.invForm));
  await showTotalAndSave(page);
  res.inv = { url: page.url(), title: await page.title() };
  res.seg4frames = await R.stopRec(rec, __dirname + '/video/seg4.mp4');
  fs.writeFileSync(__dirname + '/probe/seg34.json', JSON.stringify(res, null, 1));
  console.log(JSON.stringify(res));
  await ctx.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
