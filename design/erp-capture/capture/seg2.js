// Segment 2: quote -> Accepted -> Convert to Sales Order -> Save.
const R = require('./rec.js');
const fs = require('fs');
async function confirmIfAsked(page) {
  const b = page.locator('.swal2-confirm:visible, .confirm:visible, .modal.in button.btn-primary:visible, .bootbox .btn-primary:visible').first();
  if (await b.isVisible().catch(() => false)) await R.click(page, b, { after: 2500 });
}
(async () => {
  const { ctx, page } = await R.open();
  await page.goto('https://hrudaiuae.ealsuite.com/?app=quotes/view/28/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await R.wait(page, 2500);
  const rec = await R.startRec(page, __dirname + '/frames/seg2');
  await R.wait(page, 1500);
  // Mark As -> Accepted
  await R.click(page, page.locator('button, a').filter({ hasText: /^\s*Mark As\s*$/ }).first(), { after: 900 });
  await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: /^\s*Accepted\s*$/ }).first(), { after: 2500 });
  await confirmIfAsked(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await R.wait(page, 2500);
  const status = await page.evaluate(() => (document.body.innerText.match(/\b(Accepted|Draft|Published)\b/) || [])[0]);
  // Convert -> Sales Order
  await R.click(page, page.locator('button, a').filter({ hasText: /^\s*Convert\s*$/ }).first(), { after: 900 });
  await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: /Sales Order/ }).first(), { after: 4000 });
  await confirmIfAsked(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await R.wait(page, 3000);
  const form = await page.evaluate(() => ({
    url: location.href,
    rows: [...document.querySelectorAll('#invform .qty')].filter(e => e.offsetParent).map(e => e.value),
    fields: [...document.querySelectorAll('#invform input')].filter(e => e.offsetParent && /date/i.test(e.id + e.name)).map(e => [e.id, e.name, e.value]),
  }));
  fs.writeFileSync(__dirname + '/probe/seg2-form.json', JSON.stringify({ status, form }, null, 1));
  const ok = /sales_order/.test(form.url) && form.rows.filter(v => +v > 1).length === 3;
  if (ok) {
    const sd = page.locator('#sales_order_shipment_date, [name=sales_order_shipment_date]').first();
    if (await sd.isVisible().catch(() => false)) {
      await R.click(page, sd); await page.keyboard.press('Control+A'); await R.type(page, '05/12/2026', 90); await page.keyboard.press('Escape'); await R.wait(page, 800);
    }
    const tot = await page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => /^Total$/.test((x.textContent || '').trim()) && x.offsetParent); return e ? e.getBoundingClientRect().top + scrollY : 0; });
    await R.smoothScroll(page, Math.max(0, tot - 520), 1200); await R.wait(page, 2000);
    await R.click(page, page.locator('.default_bill_form_submit, button:has-text("Save")').last(), { after: 5000 });
    await page.waitForLoadState('networkidle').catch(() => {});
    await R.wait(page, 3000);
  }
  const n = await R.stopRec(rec, __dirname + '/video/seg2.mp4');
  console.log(JSON.stringify({ status, ok, frames: n, url: page.url(), title: await page.title(), form }));
  await ctx.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
