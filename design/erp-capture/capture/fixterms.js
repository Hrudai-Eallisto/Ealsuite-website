// Replace the workspace's default document terms (which contain "desecration") with realistic Waha Crest terms.
const { chromium } = require('playwright');
const SALES = '1. Goods remain the property of Waha Crest Building Materials Trading L.L.C. until paid in full.\n2. Returns are accepted within 7 days in original packing with this invoice. Cut cables and special-order items cannot be returned.\n3. Delivery within Dubai and Sharjah is charged as shown. Please check goods on delivery.';
const QUOTE = '1. Prices are valid until the expiry date shown and are subject to stock availability.\n2. Delivery within 3 working days of order confirmation, Dubai and Sharjah.\n3. Payment as per the payment terms shown, by bank transfer or cheque.';
const PO = '1. Please quote our PO number on your delivery note and invoice.\n2. Deliver to the warehouse shown, Sunday to Thursday, 8 am to 5 pm.\n3. Goods must match the specification ordered. Rejected items will be returned at the supplier\'s cost.';
const PLAN = { 'Invoice': SALES, 'Retail Invoice': SALES, 'Quote': QUOTE, 'Sales Order': QUOTE, 'Delivery Note': SALES, 'Pro Forma Invoice': QUOTE, 'Purchase Order': PO, 'Lead Quote': QUOTE, 'Credit Note': SALES };
const URL = 'https://hrudaiuae.ealsuite.com/?app=preference/terms/1';
(async () => {
  const ctx = await chromium.launchPersistentContext(__dirname + '/profile', { channel: 'chrome', headless: true, viewport: { width: 1800, height: 900 } });
  const page = ctx.pages()[0] || await ctx.newPage();
  page.on('dialog', d => d.dismiss().catch(() => {}));
  const out = [];
  for (const [tab, text] of Object.entries(PLAN)) {
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(2500);
    const ok = await page.evaluate((tab) => {
      const sel = document.querySelector('#page-wrapper select'); if (!sel) return false; const o = [...sel.options].find(o => o.text.trim() === tab); if (!o) return false; jQuery(sel).val(o.value).trigger('change'); return true;
    }, tab);
    if (!ok) { out.push(tab + ': no tab'); continue; }
    await page.waitForTimeout(2500);
    const row = page.locator('tr:visible', { hasText: 'desecration' }).first();
    if (!(await row.count())) { out.push(tab + ': no typo row'); continue; }
    await row.locator('a.add_terms').first().click(); await page.waitForTimeout(2000);
    await page.locator('.modal:visible textarea#terms').fill(text);
    await page.locator('.modal:visible button.terms_submit').click();
    await page.waitForLoadState('networkidle').catch(() => {}); await page.waitForTimeout(2500);
    out.push(tab + ': updated');
  }
  console.log(out.join('\n'));
  await ctx.close();
})();
