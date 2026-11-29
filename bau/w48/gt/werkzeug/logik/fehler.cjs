const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', (e) => console.log('pageerror', e.message)); p.on('console', (m) => console.log('console', m.type(), m.text()));
  await p.goto('http://localhost:8961/app/' + (process.argv[2] || '#uebung/vokal-leiter')); await p.waitForTimeout(2500);
  console.log((await p.locator('#ansicht').innerText()).slice(0, 300));
  await b.close();
})();
