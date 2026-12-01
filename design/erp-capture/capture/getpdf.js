const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const ctx = await chromium.launchPersistentContext(__dirname + '/profile', { channel: 'chrome', headless: true });
  const r = await ctx.request.get('https://hrudaiuae.ealsuite.com/?app=client/ipdf/155/<share-token>/view////1');
  const b = await r.body(); console.log(r.status(), r.headers()['content-type'], b.length);
  if (/pdf/.test(r.headers()['content-type'] || '')) fs.writeFileSync('C:/Users/hrudai_04/Documents/GitHub Repositories/ealsuite-website/design/erp-capture/shots/uae/raw/N06-invoice-INV-01307.pdf', b);
  await ctx.close();
})();
