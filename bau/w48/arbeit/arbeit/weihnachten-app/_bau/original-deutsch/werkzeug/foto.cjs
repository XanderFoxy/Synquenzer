const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 920, height: 900 }, deviceScaleFactor: 1 });
  const fehler = [];
  p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
  for (const id of process.argv.slice(2)) {
    await p.goto('file:///tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/_bau/original-deutsch/sicht/' + id + '.html');
    await p.screenshot({ path: '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/_bau/original-deutsch/sicht/' + id + '.png', fullPage: true });
  }
  console.log('Konsolenfehler:', fehler.length);
  await b.close();
})();
