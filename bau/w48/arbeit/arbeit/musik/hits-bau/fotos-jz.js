// Prüfbilder: Start + jedes Jahrzehnt (hochkant), nur für die Sichtprüfung
const { chromium } = require('playwright');
const path = require('path');
const PORT = process.argv[2] || '8765';
const W = +(process.argv[3] || 428), H = +(process.argv[4] || 926);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true });
  const p = await ctx.newPage();
  const fehler = [];
  p.on('pageerror', e => fehler.push(e.message));
  p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
  await p.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle' });
  await p.waitForSelector('.kachel');
  await p.screenshot({ path: path.join(__dirname, 'fotos', `jz-${W}-start-voll.png`), fullPage: true });
  for (const jz of [1960, 1970, 1980, 1990, 2000, 2010, 2020]) {
    await p.goto(`http://127.0.0.1:${PORT}/#/jz/${jz}`);
    await p.waitForSelector('#liste .karte');
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(__dirname, 'fotos', `jz-${W}-${jz}.png`) });
  }
  console.log('Fehler:', fehler.length, fehler.slice(0, 3).join(' | '));
  await b.close();
})();
