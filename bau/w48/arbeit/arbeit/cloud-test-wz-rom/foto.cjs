// Fotos: node foto.cjs <url> <name> [breite höhe] [hash...]
const { chromium } = require('playwright');
(async () => {
  const [url, name, b = 428, h = 926, ...hashes] = process.argv.slice(2);
  const br = await chromium.launch();
  const c = await br.newContext({ viewport: { width: +b, height: +h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const p = await c.newPage();
  p.on('console', m => { if (m.type() === 'error') console.log('KONSOLE', m.text()); });
  await p.goto(url); await p.waitForTimeout(1500);
  await p.screenshot({ path: __dirname + '/fotos/' + name + '.png' });
  for (const hs of hashes) { await p.evaluate(x => { location.hash = x; }, hs); await p.waitForTimeout(1200); await p.screenshot({ path: __dirname + '/fotos/' + name + '-' + hs.replace(/[^a-z0-9]/gi, '_') + '.png' }); }
  await br.close();
})();
