// Schnellblick: jede neue Seite einmal öffnen, Fehler sammeln, Prüfbild (nur für die Sichtprüfung)
const { chromium } = require('playwright');
const path = require('path');
const PORT = process.argv[2] || '8766';
const W = +(process.argv[3] || 428), H = +(process.argv[4] || 926);
const SEITEN = (process.argv[5] || '/,/kalender?d=1960-03-12,/kalender?d=1985-01-01,/kalender?d=1955-07-01,/jahrbuch,/jahr/1985,/jahr/1955,/kuenstler,/k/abba,/stile,/stil/disco,/charts').split(',');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true });
  const p = await ctx.newPage();
  const fehler = [];
  p.on('pageerror', e => fehler.push('pageerror ' + e.message));
  p.on('console', m => { if (m.type() === 'error') fehler.push('console ' + m.text()); });
  for (const s of SEITEN) {
    await p.goto(`http://127.0.0.1:${PORT}/#${s}`);
    await p.waitForTimeout(900);
    const name = s.replace(/[^a-z0-9]+/gi, '_') || 'start';
    await p.screenshot({ path: path.join(__dirname, 'fotos2', `${W}-${name}.png`), fullPage: process.argv[6] === 'voll' });
    const ueb = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(s, 'ueberlauf', ueb, 'titel', await p.evaluate(() => (document.querySelector('.titelzeile') || {}).textContent || ''));
  }
  console.log('FEHLER', fehler.length, fehler.slice(0, 10).join('\n'));
  await b.close();
})();
