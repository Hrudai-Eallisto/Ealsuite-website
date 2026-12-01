// Segment 1: create a quote from the Quotes list. node seg1.js [--save]
const R = require('./rec.js');
const SAVE = process.argv.includes('--save');
(async () => {
  const { ctx, page } = await R.open();
  const out = __dirname + '/video';
  require('fs').mkdirSync(out, { recursive: true });
  await page.goto('https://hrudaiuae.ealsuite.com/?app=quotes/list/', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await page.evaluate(R.PREP); await R.wait(page, 3000);
  const rec = await R.startRec(page, __dirname + '/frames/seg1');
  await R.wait(page, 1200);
  // Create
  const create = page.locator('a, button').filter({ hasText: /^\s*Create\s*$/ }).first();
  await R.click(page, create, { after: 3500 });
  await page.evaluate(R.PREP);
  await R.wait(page, 800);
  await R.select2(page, 'cid', 'Tamr');
  await R.click(page, page.locator('#title'));
  await R.type(page, 'Electrical package - Jebel Ali warehouse', 45);
  await R.wait(page, 400);
  await R.select2(page, 'payment_terms', 'Net 30');
  await R.select2(page, 'sales_person', 'Hrudai');
  // items
  await R.click(page, page.locator('.item-add'), { after: 2500 });
  const s = page.locator('#modal_bill_item_search');
  const pick = async (q, name) => {
    await R.click(page, s, { after: 200 });
    await s.fill(''); await R.type(page, q, 80); await page.keyboard.press('Enter'); await R.wait(page, 2200);
    await R.click(page, page.locator('.modal tbody tr', { hasText: name }).locator('input.modal_bill_item'), { after: 700 });
  };
  await pick('Easy9', 'Easy9 MCB 1P 16A');
  await pick('Easy9', 'RCCB 2P 40A');
  await pick('Twin', '13A Twin Switched Socket');
  await R.click(page, page.locator('.modal button.update'), { after: 2500 });
  // remove the empty line the grid adds, set quantities
  const rows = page.locator('#invform tr:has(.qty)');
  const n = await rows.count();
  for (let i = n - 1; i >= 0; i--) {
    const t = await rows.nth(i).locator('.select2-selection__rendered').first().textContent().catch(() => '');
    if (/Choose the product/.test(t || '')) await R.click(page, rows.nth(i).locator('.bill_item_remove'), { after: 900 });
  }
  const qty = [240, 60, 400];
  for (let i = 0; i < 3; i++) {
    const q = rows.nth(i).locator('.qty');
    await R.click(page, q, { after: 150 });
    await page.keyboard.press('Control+A'); await R.type(page, String(qty[i]), 110); await page.keyboard.press('Tab');
    await R.wait(page, 700);
  }
  // show the totals
  const tot = await page.evaluate(() => { const e = [...document.querySelectorAll('*')].find(x => /^Total$/.test((x.textContent || '').trim()) && x.offsetParent); return e ? e.getBoundingClientRect().top + scrollY : document.body.scrollHeight; });
  await R.smoothScroll(page, Math.max(0, tot - 520), 1200);
  await R.wait(page, 2200);
  const totalTxt = await page.evaluate(() => document.body.innerText.match(/Total[\s\S]{0,40}/g)?.slice(-2));
  if (SAVE) {
    await R.click(page, page.locator('.default_bill_form_submit, button:has-text("Save")').last(), { after: 5000 });
    await page.evaluate(R.PREP);
    await R.wait(page, 2500);
  } else {
    await R.wait(page, 1500);
  }
  const n2 = await R.stopRec(rec, out + (SAVE ? '/seg1.mp4' : '/seg1-dry.mp4'));
  console.log('frames', n2, 'url', page.url(), 'title', await page.title(), JSON.stringify(totalTxt));
  await ctx.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
