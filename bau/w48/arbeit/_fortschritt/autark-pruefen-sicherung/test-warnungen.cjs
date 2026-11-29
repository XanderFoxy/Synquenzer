// Konsolen-Warnungen und Ladezeit beim ersten Öffnen: node bau/test-warnungen.cjs
const { chromium } = require('playwright');
const LINK = 'http://127.0.0.1:8791/#setup=rodecaster-pro-2,yamaha-ag06-mk1,tc-helicon-perform-vk,korg-microkorg-2002,kodamo-essencefm,yamaha-reface-dx,roland-gaia-sh01,korg-microarranger';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  const meld = []; let bytes = 0; const dateien = [];
  p.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') meld.push(m.type() + ': ' + m.text()); });
  p.on('response', async (r) => { try { const buf = await r.body(); bytes += buf.length; dateien.push(r.url().replace(/^.*8791\//, '') + ' ' + buf.length); } catch {} });
  const t0 = Date.now();
  await p.goto(LINK, { waitUntil: 'load' });
  await p.waitForSelector('.geraet');
  const t1 = Date.now() - t0;
  await p.waitForTimeout(3500);
  console.log('bis Setup sichtbar:', t1, 'ms (lokal)');
  console.log('geladen beim Start:', Math.round(bytes / 1024), 'KB in', dateien.length, 'Dateien');
  console.log(dateien.join('\n'));
  console.log('Meldungen:', meld.length ? meld.join('\n') : 'keine');
  await b.close();
})();
