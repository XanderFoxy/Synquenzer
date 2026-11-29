const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 760, height: 1000 }, deviceScaleFactor: 1 });
  const fehler = []; p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
  await p.goto('file://' + __dirname + '/stiche.html');
  await p.screenshot({ path: __dirname + '/stiche.png', fullPage: true });
  console.log('konsolenfehler', fehler.length);
  await b.close();
})();
