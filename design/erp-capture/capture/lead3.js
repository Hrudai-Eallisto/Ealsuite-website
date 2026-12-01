// seg13: convert lead 30 to a customer, carrying over the last revised quote.
const R = require('./rec.js');
(async () => {
  const { ctx, page } = await R.open();
  const log = [];
  try {
    await page.goto('https://hrudaiuae.ealsuite.com/?app=leads/lead_view/30/summary/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await R.wait(page, 2500);
    const rec = await R.startRec(page, __dirname + '/frames/seg13');
    await R.wait(page, 1500);
    await R.click(page, page.locator('.act_convert_to_customer').first(), { after: 2000 });
    const selId = await page.evaluate(() => { const s = document.querySelector('#ajax-modal select'); return s ? s.id : null; });
    if (!selId) throw new Error('no conversion type select');
    await R.pick(page, selId, 'Last Revised Quote');
    await R.click(page, page.locator('#ajax-modal button.submit_quote_c, #ajax-modal button:has-text("Submit")').first(), { after: 2500 });
    const ok = page.locator('.modal:visible button').filter({ hasText: /^\s*OK\s*$/ }).first();
    if (await ok.isVisible().catch(() => false)) await R.click(page, ok, { after: 3500 });
    await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 4000);
    log.push(['after', page.url(), await page.title(), await page.evaluate(() => (document.body.innerText.match(/CUS-\d+/) || [])[0])]);
    log.push(['seg13', await R.stopRec(rec, __dirname + '/video/seg13.mp4')]);
  } catch (e) { log.push(['ERR', e.message.split('\n')[0], page.url()]); }
  console.log(JSON.stringify(log));
  await ctx.close();
})();
