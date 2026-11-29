// Prüfbild nur der Signalweg-Zeichnungen: node bau/test-signalbild.cjs
const { chromium } = require('playwright');
const LINK = 'http://127.0.0.1:8791/#setup=rodecaster-pro-2,yamaha-ag06-mk1,tc-helicon-perform-vk,korg-microkorg-2002,kodamo-essencefm,yamaha-reface-dx,roland-gaia-sh01,korg-microarranger&box=minirig4';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  await p.goto(LINK, { waitUntil: 'networkidle' });
  await p.click('#nav button[data-b="signal"]');
  await p.waitForSelector('.signal-svg');
  const s = await p.$$('.signal-svg');
  await s[0].screenshot({ path: 'bau/bilder/signal-ton.png' });
  await s[1].screenshot({ path: 'bau/bilder/signal-strom.png' });
  await b.close();
})();
