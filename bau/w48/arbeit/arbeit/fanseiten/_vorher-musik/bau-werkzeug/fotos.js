// Schnelle Prüfbilder: node fotos.js <basis> <ordner> <thema> <hash> <breite> <hoehe> <name>
const { chromium } = require('playwright');
(async () => {
  const [basis, ordner, th, hash, w, h, name] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  await p.goto(basis + th + '/' + (hash || ''), { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  await p.screenshot({ path: ordner + '/' + name + '.png' });
  await b.close();
})();
