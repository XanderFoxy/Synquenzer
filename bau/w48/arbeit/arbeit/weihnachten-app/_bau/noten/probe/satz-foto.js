const { chromium } = require('playwright');
(async () => {
  const [,, breite, dateien, bild] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +breite + 16, height: 900 }, deviceScaleFactor: 1 });
  const fehler = [];
  p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
  p.on('pageerror', e => fehler.push(String(e)));
  await p.goto('http://127.0.0.1:8937/_bau/noten/probe/satz.html?b=' + breite + '&d=' + dateien);
  await p.waitForFunction(() => document.title !== '', null, { timeout: 10000 }).catch(() => {});
  console.log('Titel:', await p.title(), 'Fehler:', fehler.join(' | ') || 'keine');
  await p.screenshot({ path: bild, fullPage: true });
  await b.close();
})();
