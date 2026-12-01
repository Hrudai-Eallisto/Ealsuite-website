const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ deviceScaleFactor: 1 });
  for (const [bg, f] of [['#ffffff', 'tpl-w.png'], ['#000000', 'tpl-k.png']]) {
    await p.setContent(`<body style="margin:0;background:${bg}"><div id=c style="position:absolute;left:10px;top:10px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l15 9.5-6.6 1.4 3.9 7.3-2.7 1.4-3.9-7.3L4 19z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg></div></body>`);
    await p.screenshot({ path: f, clip: { x: 10, y: 10, width: 26, height: 26 } });
  }
  await b.close();
})();
