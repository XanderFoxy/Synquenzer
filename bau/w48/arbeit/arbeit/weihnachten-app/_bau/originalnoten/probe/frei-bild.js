const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  const f = []; p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL|ERR_PROXY|ERR_NAME/.test(m.text())) f.push(m.text()); });
  await p.goto('http://localhost:8951/#lieder/noten/frei/stille-nacht-original');
  await p.waitForSelector('.bl-verweis'); await p.waitForTimeout(400);
  console.log('Verweis:', await p.$eval('.bl-verweis', e => e.getAttribute('href') + ' | ' + e.textContent), 'Fehler:', f);
  await p.screenshot({ path: __dirname + '/../bilder/428-frei-verweis.png' });
  await b.close();
})();
