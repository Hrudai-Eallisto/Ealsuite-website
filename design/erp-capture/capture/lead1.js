// seg10: create a new lead from the Leads list.
const R = require('./rec.js');
(async () => {
  const { ctx, page } = await R.open();
  const log = [];
  try {
    await page.goto('https://hrudaiuae.ealsuite.com/?app=leads/list', { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await R.wait(page, 2500);
    const rec = await R.startRec(page, __dirname + '/frames/seg10');
    await R.wait(page, 1200);
    await R.click(page, page.locator('a, button').filter({ hasText: /^\s*Create\s*$/ }).first(), { after: 3500 });
    const f = async (sel, txt, d = 60) => { await R.click(page, page.locator(sel).first()); await R.type(page, txt, d); };
    await f('#last_name', 'Nadia Haddad');
    await f('input[name=company]', 'Palm Vista Facilities Management L.L.C.', 40);
    await R.pick(page, 'stage', 'Opportunity');
    await f('#title', 'Procurement Manager', 50);
    await f('#email', 'nadia.haddad@palmvistafm.ae', 40);
    await f('#phone', '+971 50 412 7736', 60);
    await R.pick(page, 'source', 'Trade Show');
    await R.pick(page, 'industry', 'Construction');
    await f('#city', 'Dubai', 60);
    await f('#state', 'Dubai', 60);
    await f('#memo', 'Met at Big 5 Global. Needs LED lighting and DB boards for two towers in JLT, delivery in January.', 30);
    const v = await page.evaluate(() => ({ n: document.getElementById('last_name').value, st: document.getElementById('stage').value, so: document.getElementById('source').value, ind: document.getElementById('industry').value }));
    if (v.n !== 'Nadia Haddad' || v.st !== 'Opportunity' || v.so !== 'Trade Show') throw new Error('lead form ' + JSON.stringify(v));
    await R.click(page, page.locator('button#submit, button:has-text("Save")').first(), { after: 5000 });
    await page.waitForLoadState('networkidle').catch(() => {}); await R.wait(page, 3000);
    log.push(['lead', page.url(), await page.title()]);
    log.push(['frames', await R.stopRec(rec, __dirname + '/video/seg10.mp4')]);
  } catch (e) { log.push(['ERR', e.message.split('\n')[0], page.url()]); }
  console.log(JSON.stringify(log));
  await ctx.close();
})();
