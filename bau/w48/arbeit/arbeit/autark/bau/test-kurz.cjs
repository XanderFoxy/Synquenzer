// Schnelltest Setup: node bau/test-kurz.cjs
const { chromium } = require('playwright');
const BASIS = process.env.BASIS || 'http://127.0.0.1:8791/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  const fehler = [];
  p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
  p.on('pageerror', (e) => fehler.push('pageerror ' + e.message));
  await p.goto(BASIS, { waitUntil: 'networkidle' });
  await p.fill('#suche', 'rodecaster');
  await p.click('#treffer .vorschlag');
  await p.fill('#suche', 'perform');
  await p.click('#treffer .vorschlag');
  await p.fill('#suche', 'microarranger');
  await p.click('#treffer .vorschlag');
  await p.fill('#suche', '');
  await p.waitForTimeout(300);
  await p.screenshot({ path: 'bau/bilder/k1-setup.png', fullPage: false });
  await p.evaluate(() => window.scrollTo(0, 700));
  await p.screenshot({ path: 'bau/bilder/k2-setup.png' });
  await p.click('.geraet[data-id="tc-helicon-perform-vk"] [data-aktion="polcheck"]');
  await p.waitForTimeout(3500);
  await p.screenshot({ path: 'bau/bilder/k3-pol.png' });
  console.log('Hash:', await p.evaluate(() => location.hash));
  console.log('Fehler:', fehler.length ? fehler : 'keine');
  await b.close();
})();
