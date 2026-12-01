// Purchase to pay demo: PO (Gulf Volt) -> Accepted -> Purchase Receipt -> Purchase Bill -> supplier payment by bank transfer.
// Each stage is recorded as its own segment (seg6..seg9). Every save is preceded by a form check.
const R = require('./rec.js');
const fs = require('fs');
const BASE = 'https://hrudaiuae.ealsuite.com/?app=';
const log = [];
async function okModal(page) {
  const ok = page.locator('.modal:visible button, .modal:visible a.btn').filter({ hasText: /^\s*OK\s*$/ }).first();
  if (await ok.isVisible().catch(() => false)) await R.click(page, ok, { after: 3500 });
}
async function menu(page, btn, item) {
  await R.click(page, page.locator('button, a').filter({ hasText: new RegExp('^\\s*' + btn + '\\s*$') }).first(), { after: 900 });
  await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: item }).first(), { after: 1500 });
  await okModal(page);
  await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 2500);
}
async function rows(page) { return page.evaluate(() => [...document.querySelectorAll('#invform .qty')].filter(e => e.offsetParent).map(e => +e.value)); }
async function totalsAndSave(page) {
  const tot = await page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => /^Total$/.test((x.textContent || '').trim()) && x.offsetParent); return e ? e.getBoundingClientRect().top + scrollY : 0; });
  await R.smoothScroll(page, Math.max(0, tot - 520), 1200); await R.wait(page, 1800);
  await R.click(page, page.locator('.default_bill_form_submit, button:has-text("Save")').last(), { after: 5000 });
  await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 3000);
}
(async () => {
  const { ctx, page } = await R.open();
  const out = __dirname + '/video';
  try {
    // ---- seg6: purchase order
    await page.goto(BASE + 'purchases/list/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await R.wait(page, 2500);
    let rec = await R.startRec(page, __dirname + '/frames/seg6');
    await R.wait(page, 1200);
    await R.click(page, page.locator('a, button').filter({ hasText: /^\s*Create\s*$/ }).first(), { after: 3500 });
    await R.select2(page, 'cid', 'Gulf Volt');
    await R.click(page, page.locator('#title')); await R.type(page, 'Stock replenishment - Schneider Easy9', 45);
    await R.select2(page, 'payment_terms', 'Net 45');
    await R.click(page, page.locator('.item-add'), { after: 2500 });
    const s = page.locator('#modal_bill_item_search');
    for (const name of ['Easy9 MCB 1P 16A', 'RCCB 2P 40A']) {
      await R.click(page, s, { after: 200 }); await s.fill(''); await R.type(page, 'Easy9', 80); await page.keyboard.press('Enter'); await R.wait(page, 2200);
      await R.click(page, page.locator('.modal tbody tr', { hasText: name }).locator('input.modal_bill_item'), { after: 700 });
    }
    await R.click(page, page.locator('.modal button.update'), { after: 2500 });
    const rl = page.locator('#invform tr:has(.qty)');
    for (let i = (await rl.count()) - 1; i >= 0; i--) {
      const t = await rl.nth(i).locator('.select2-selection__rendered').first().textContent().catch(() => '');
      if (/Choose the product/.test(t || '')) await R.click(page, rl.nth(i).locator('.bill_item_remove'), { after: 900 });
    }
    const q = [600, 150];
    for (let i = 0; i < 2; i++) { await R.click(page, rl.nth(i).locator('.qty'), { after: 150 }); await page.keyboard.press('Control+A'); await R.type(page, String(q[i]), 110); await page.keyboard.press('Tab'); await R.wait(page, 700); }
    const poRows = await rows(page);
    if (JSON.stringify(poRows) !== '[600,150]') throw new Error('PO rows ' + JSON.stringify(poRows));
    await totalsAndSave(page);
    log.push(['live-po-1', await page.title(), page.url()]);
    if (!/purchases\/view/.test(page.url())) throw new Error('PO not saved');
    await menu(page, 'Mark As', /^\s*Accepted\s*$/);
    await R.wait(page, 1500);
    log.push(['seg6 frames', await R.stopRec(rec, out + '/seg6.mp4')]);
    // ---- seg7: purchase receipt
    rec = await R.startRec(page, __dirname + '/frames/seg7');
    await R.wait(page, 1200);
    await menu(page, 'Convert', /Purchase Receipt/);
    const prRows = await rows(page);
    if (!/purchase-receipt/.test(page.url()) || JSON.stringify(prRows) !== '[600,150]') throw new Error('PR form ' + page.url() + JSON.stringify(prRows));
    await totalsAndSave(page);
    log.push(['live-pr-1', await page.title(), page.url()]);
    if (!/view/.test(page.url())) throw new Error('PR not saved');
    log.push(['seg7 frames', await R.stopRec(rec, out + '/seg7.mp4')]);
    // ---- seg8: purchase bill
    rec = await R.startRec(page, __dirname + '/frames/seg8');
    await R.wait(page, 1200);
    await menu(page, 'Convert', /Purchase Bill/);
    const pbRows = await rows(page);
    const pbFields = await page.evaluate(() => [...document.querySelectorAll('#invform input')].filter(e => e.offsetParent && !/\[\]/.test(e.name)).map(e => [e.id, e.name, e.value]));
    fs.writeFileSync(__dirname + '/probe/pb_form.json', JSON.stringify({ url: page.url(), pbRows, pbFields }, null, 1));
    if (!/purchase_bill/.test(page.url()) || JSON.stringify(pbRows) !== '[600,150]') throw new Error('PB form ' + page.url() + JSON.stringify(pbRows));
    const ref = page.locator('#reference, input[name=reference], #bill_number, input[name=bill_number]').first();
    if (await ref.isVisible().catch(() => false)) { await R.click(page, ref); await R.type(page, 'GV/INV/26/4471', 70); }
    await totalsAndSave(page);
    log.push(['live-pb-1', await page.title(), page.url()]);
    if (!/view/.test(page.url())) throw new Error('PB not saved');
    log.push(['seg8 frames', await R.stopRec(rec, out + '/seg8.mp4')]);
    // ---- seg9: supplier payment by bank transfer
    rec = await R.startRec(page, __dirname + '/frames/seg9');
    await R.wait(page, 1200);
    await R.click(page, page.locator('button, a').filter({ hasText: /^\s*Payments\s*$/ }).first(), { after: 900 });
    await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: /Add Payment/ }).first(), { after: 3500 });
    await R.select2(page, 'account', 'Emirates NBD');
    await R.select2(page, 'pmethod', 'Electronic Transfer');
    const ref2 = page.locator('#ajax-modal #ref');
    if (await ref2.isVisible().catch(() => false)) { await R.click(page, ref2); await R.type(page, 'ENBD TT 26112514', 70); }
    const v = await page.evaluate(() => ({ acct: document.querySelector('#select2-account-container').textContent.trim(), pm: document.getElementById('pmethod').value, amt: document.getElementById('amount').value }));
    if (!/Emirates/.test(v.acct) || !/Electronic/.test(v.pm)) throw new Error('payment form ' + JSON.stringify(v));
    await R.click(page, page.locator('#ajax-modal button').filter({ hasText: /^\s*Save\s*$/ }).first(), { after: 5000 });
    await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 3000);
    log.push(['live-pay-sup-1', v, (await page.evaluate(() => (document.body.innerText.match(/\b(Paid|Unpaid|Partially Paid)\b/) || [])[0]))]);
    log.push(['seg9 frames', await R.stopRec(rec, out + '/seg9.mp4')]);
  } catch (e) { log.push(['ERR', e.message.split('\n')[0], page.url()]); }
  console.log(JSON.stringify(log, null, 1));
  await ctx.close();
})();
