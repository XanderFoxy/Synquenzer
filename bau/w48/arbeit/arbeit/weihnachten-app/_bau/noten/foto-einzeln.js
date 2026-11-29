// Einzelne Prüfbilder: node foto-einzeln.js 428 926 '#lieder/noten/frei/jingle-bells' name [voll]
const { chromium } = require('playwright');
(async () => {
  const [,, w, h, ziel, name, voll] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  const fehler = []; p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL/.test(m.text())) fehler.push(m.text()); });
  await p.goto('http://127.0.0.1:8937/' + ziel); await p.waitForTimeout(1500);
  if (voll === 'blatt') { const el = await p.$('.nt-blatt'); await el.screenshot({ path: __dirname + '/bilder/' + name + '.png' }); }
  else await p.screenshot({ path: __dirname + '/bilder/' + name + '.png', fullPage: voll === 'voll' });
  console.log(name, fehler.length ? fehler.join(' | ') : 'ok'); await b.close();
})();
