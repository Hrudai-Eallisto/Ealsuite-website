// seg11 appointment, seg12 lead quote (Accepted), seg13 convert to customer. Lead id 30 (LEAD-00368).
// Appointment mail stays unticked. Every save is preceded by a check.
const R = require('./rec.js');
const fs = require('fs');
const L = 'https://hrudaiuae.ealsuite.com/?app=leads/lead_view/30/';
(async () => {
  const { ctx, page } = await R.open();
  const log = [];
  try {
    // ---- seg11: appointment
    await page.goto(L + 'appointment/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await R.wait(page, 2500);
    let rec = await R.startRec(page, __dirname + '/frames/seg11');
    await R.wait(page, 1200);
    await R.click(page, page.locator('a.btn-primary.waves-effect').filter({ hasText: 'Appointment' }).first(), { after: 2500 });
    await R.click(page, page.locator('.modal:visible #adate'), { after: 900 });
    await R.click(page, page.locator('.datepicker-container:visible li[data-view="day"]:not(.muted)').filter({ hasText: /^30$/ }).first(), { after: 900 });
    await page.evaluate(() => { document.querySelectorAll('.datepicker-container').forEach(d => d.style.display = 'none'); });
    await R.click(page, page.locator('.modal:visible #atime'), { after: 500 });
    await page.keyboard.press('Control+A'); await R.type(page, '10:30', 120);
    await R.click(page, page.locator('.modal:visible .modal-header').first(), { dx: 200, dy: 28, after: 700 });
    const a = await page.evaluate(() => ({ d: document.getElementById('adate').value, t: document.getElementById('atime').value, mail: document.getElementById('appointment_mail').checked }));
    if (a.mail || a.d !== '30/11/2026') throw new Error('appointment form ' + JSON.stringify(a));
    await R.click(page, page.locator('.modal:visible button[type=submit]').first(), { after: 4000 });
    await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 2500);
    log.push(['appointment', a]);
    log.push(['seg11', await R.stopRec(rec, __dirname + '/video/seg11.mp4')]);
    // ---- seg12: lead quote, Accepted
    await page.goto(L + 'quotes/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await R.wait(page, 2500);
    rec = await R.startRec(page, __dirname + '/frames/seg12');
    await R.wait(page, 1200);
    await R.click(page, page.locator('a, button').filter({ hasText: /^\s*\+?\s*Quote\s*$/ }).last(), { after: 3500 });
    await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 1500);
    if (!/quotes_add/.test(page.url())) throw new Error('not on lead quote form ' + page.url());
    await R.click(page, page.locator('#title')); await R.type(page, 'LED lighting and DB boards - JLT towers', 45);
    await R.pick(page, 'status', 'Accepted');
    await R.pick(page, 'sales_person', 'Hrudai');
    await R.click(page, page.locator('.item-add'), { after: 2500 });
    const s = page.locator('#modal_bill_item_search');
    for (const [q, name] of [['CoreLine', 'CoreLine LED Panel'], ['Acti9', 'Acti9 Distribution Board']]) {
      await R.click(page, s, { after: 200 }); await s.fill(''); await R.type(page, q, 80); await page.keyboard.press('Enter'); await R.wait(page, 2200);
      await R.click(page, page.locator('.modal tbody tr', { hasText: name }).first().locator('input.modal_bill_item'), { after: 700 });
    }
    await R.click(page, page.locator('.modal button.update'), { after: 2500 });
    const rl = page.locator('#invform tr:has(.qty)');
    for (let i = (await rl.count()) - 1; i >= 0; i--) {
      const t = await rl.nth(i).locator('.select2-selection__rendered').first().textContent().catch(() => '');
      if (/Choose the product/.test(t || '')) await R.click(page, rl.nth(i).locator('.bill_item_remove'), { after: 900 });
    }
    const q = [420, 24];
    for (let i = 0; i < 2; i++) { await R.click(page, rl.nth(i).locator('.qty'), { after: 150 }); await page.keyboard.press('Control+A'); await R.type(page, String(q[i]), 110); await page.keyboard.press('Tab'); await R.wait(page, 700); }
    const qr = await page.evaluate(() => [...document.querySelectorAll('#invform .qty')].filter(e => e.offsetParent).map(e => +e.value));
    if (JSON.stringify(qr) !== '[420,24]') throw new Error('lead quote rows ' + JSON.stringify(qr));
    const tot = await page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => /^Total$/.test((x.textContent || '').trim()) && x.offsetParent); return e ? e.getBoundingClientRect().top + scrollY : 0; });
    await R.smoothScroll(page, Math.max(0, tot - 520), 1200); await R.wait(page, 1800);
    await R.click(page, page.locator('.default_bill_form_submit, button:has-text("Save")').last(), { after: 5000 });
    await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 3000);
    log.push(['lead quote', page.url(), await page.title()]);
    log.push(['seg12', await R.stopRec(rec, __dirname + '/video/seg12.mp4')]);
    // ---- seg13: convert to customer
    await page.goto(L + 'summary/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await R.wait(page, 2500);
    rec = await R.startRec(page, __dirname + '/frames/seg13');
    await R.wait(page, 1500);
    await R.click(page, page.locator('.act_convert_to_customer, a:has-text("Convert to Customer")').first(), { after: 1800 });
    const ok = page.locator('.modal:visible button').filter({ hasText: /^\s*OK\s*$/ }).first();
    await R.click(page, ok, { after: 3000 });
    // a second dialog may ask which quote to carry over
    const dlg = await page.evaluate(() => [...document.querySelectorAll('.modal, .swal2-popup, .bootbox')].filter(m => m.offsetParent).map(m => m.innerText.slice(0, 300)));
    fs.writeFileSync(__dirname + '/probe/convert2.json', JSON.stringify(dlg, null, 1));
    const last = page.locator('.modal:visible label, .modal:visible button, .modal:visible a').filter({ hasText: /Last Revised Quote/ }).first();
    if (await last.isVisible().catch(() => false)) {
      await R.click(page, last, { after: 1200 });
      const go = page.locator('.modal:visible button').filter({ hasText: /^\s*(OK|Submit|Convert|Save)\s*$/ }).first();
      if (await go.isVisible().catch(() => false)) await R.click(page, go, { after: 3500 });
    }
    await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 3500);
    log.push(['converted', page.url(), await page.title(), dlg]);
    log.push(['seg13', await R.stopRec(rec, __dirname + '/video/seg13.mp4')]);
  } catch (e) { log.push(['ERR', e.message.split('\n')[0], page.url()]); }
  console.log(JSON.stringify(log, null, 1));
  await ctx.close();
})();
