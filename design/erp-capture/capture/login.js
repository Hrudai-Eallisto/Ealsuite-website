// Opens a Chromium window on the EalSuite sign-in page. The user signs in themselves.
// The session is kept in ./profile (deleted at the end of the work). Exits once signed in.
const { chromium } = require('playwright');
(async () => {
  const ctx = await chromium.launchPersistentContext(__dirname + '/profile', {
    channel: 'chrome', headless: false, viewport: { width: 1400, height: 860 },
  });
  const page = ctx.pages()[0] || await ctx.newPage();
  await page.goto('https://hrudaiuae.ealsuite.com/');
  const deadline = Date.now() + 15 * 60 * 1000;
  while (Date.now() < deadline) {
    const ok = await page.evaluate(() =>
      location.hostname.startsWith('hrudaiuae') && /app=/.test(location.search) &&
      !document.querySelector('input[type=password]')).catch(() => false);
    if (ok) { console.log('SIGNED_IN', page.url()); await page.waitForTimeout(3000); await ctx.close(); return; }
    await page.waitForTimeout(2000);
  }
  console.log('TIMEOUT'); await ctx.close();
})();
