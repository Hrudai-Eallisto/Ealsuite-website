// Segment 5: payment by post-dated cheque on the invoice, then the outstanding cheques list.
const R = require('./rec.js');
(async () => {
  const inv = process.argv[2];
  const { ctx, page } = await R.open();
  await page.goto(`https://hrudaiuae.ealsuite.com/?app=invoices/view/${inv}/`, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await R.wait(page, 2500);
  const rec = await R.startRec(page, __dirname + '/frames/seg5');
  await R.wait(page, 1500);
  await R.click(page, page.locator('button, a').filter({ hasText: /^\s*Payments\s*$/ }).first(), { after: 900 });
  await R.click(page, page.locator('.dropdown-menu:visible a').filter({ hasText: /Add Payment/ }).first(), { after: 3500 });
  await R.select2(page, 'account', 'Emirates NBD');
  await R.select2(page, 'pmethod', 'Cheque');
  await R.click(page, page.locator('#cheque_number'));
  await R.type(page, '418275', 110);
  const cd = page.locator('#ajax-modal input[name=cheque_date]');
  await R.click(page, cd, { after: 900 });
  await page.evaluate(() => { const el = document.querySelector('#ajax-modal input[name=cheque_date]'); const $ = window.jQuery;
    if ($ && $(el).data('datepicker')) $(el).datepicker('update', '25/12/2026'); el.value = '25/12/2026'; $ && $(el).trigger('change'); });
  await R.wait(page, 1200);
  await R.click(page, page.locator('#ajax-modal .modal-title, #ajax-modal h4, #ajax-modal .modal-header').first(), { after: 700 });
  if (await page.locator('#description').isVisible().catch(() => false)) {
    await R.click(page, page.locator('#description')); await page.keyboard.press('Control+A');
    await R.type(page, 'PDC received against INV-01307', 45);
  }
  await R.wait(page, 1200);
  const vals = await page.evaluate(() => ({ acct: document.querySelector('#select2-account-container').textContent.trim(), pm: document.getElementById('pmethod').value, no: document.getElementById('cheque_number').value, cd: document.querySelector('#ajax-modal input[name=cheque_date]').value, amt: document.getElementById('amount').value }));
  if (!/Emirates/.test(vals.acct) || vals.pm !== 'Cheque' || vals.cd !== '25/12/2026') throw new Error('form check failed ' + JSON.stringify(vals));
  await R.click(page, page.locator('#ajax-modal button').filter({ hasText: /^\s*Save\s*$/ }).first(), { after: 5000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  await R.wait(page, 3000);
  const after = await page.evaluate(() => (document.body.innerText.match(/(Paid|Unpaid|Partially Paid)/) || [])[0]);
  await R.wait(page, 1500);
  // the PDC in the outstanding cheques list
  await page.goto('https://hrudaiuae.ealsuite.com/?app=transactions/incoming_cheques', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await R.wait(page, 2500);
  await R.click(page, page.getByText('Outstanding Cheques', { exact: true }).first(), { after: 3500 });
  const row = page.locator('tr', { hasText: '418275' }).first();
  if (await row.count()) await R.moveTo(page, row, { dx: 300 });
  await R.wait(page, 3000);
  const n = await R.stopRec(rec, __dirname + '/video/seg5.mp4');
  console.log(JSON.stringify({ vals, after, frames: n, found: await row.count() }));
  await ctx.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
