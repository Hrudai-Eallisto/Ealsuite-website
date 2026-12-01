// Exploration driver: node drive.js <app-path> <steps-file.js>
// steps file exports an async function (page, snap) that performs UI steps; snap(name) saves a 1x screenshot.
// Exploration only: steps must not click Save.
const { chromium } = require('playwright');
(async () => {
  const [app, stepsFile] = process.argv.slice(2);
  const ctx = await chromium.launchPersistentContext(__dirname + '/profile', {
    channel: 'chrome', headless: true, viewport: { width: 1800, height: 900 }, deviceScaleFactor: 1,
  });
  const page = ctx.pages()[0] || await ctx.newPage();
  page.on('dialog', d => d.dismiss().catch(() => {}));
  await page.goto('https://hrudaiuae.ealsuite.com/?app=' + app, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await page.waitForTimeout(4000);
  const snap = async (n) => page.screenshot({ path: `${__dirname}/probe/${n}.png` });
  try { const r = await require(require('path').resolve(stepsFile))(page, snap); if (r !== undefined) console.log(JSON.stringify(r, null, 1)); }
  catch (e) { console.log('ERR', e.message.split('\n')[0]); await snap('err'); }
  await ctx.close();
})();
