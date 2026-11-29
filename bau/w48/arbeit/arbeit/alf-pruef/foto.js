// Kurzer ALF-Prüflauf: 3 Formate, Startseite + Bereiche, alle Konsolenmeldungen vom Typ "error" ausgeben.
// Aufruf: node foto.js <url> <ordner>
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2], aus = process.argv[3];
  const browser = await chromium.launch();
  const fehler = [];
  for (const [name, w, h] of [['hoch', 428, 926], ['quer', 926, 428], ['falt', 760, 1000]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') fehler.push(name + ' console: ' + m.text() + ' @ ' + (m.location().url || '')); });
    page.on('pageerror', e => fehler.push(name + ' pageerror: ' + e.message));
    await page.goto(url + '#/start', { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${aus}/${name}-start.png` });
    for (let i = 0; i < 6; i++) {
      const t = await page.$eval('#wk .wk-titel', e => e.textContent.trim());
      if (!t) fehler.push(name + ': Wusstest-Karte ohne Titel');
      await page.click('[data-act="wk"]');
    }
    if (name === 'hoch') {
      await page.screenshot({ path: `${aus}/${name}-wk.png`, clip: { x: 0, y: 380, width: 428, height: 420 } });
      for (const b of ['steckbrief', 'besetzung', 'theorien', 'deutschland', 'macher']) {
        await page.goto(url + '#/b/' + b, { waitUntil: 'networkidle' });
        await page.waitForTimeout(500);
        await page.screenshot({ path: `${aus}/${name}-${b}.png` });
      }
      await page.goto(url + '#/b/besetzung', { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${aus}/${name}-besetzung-lang.png`, fullPage: true });
      const klein = await page.$$eval('.links a, .links-block a', as => as.filter(a => a.getBoundingClientRect().height < 44).length);
      if (klein) fehler.push(name + ': ' + klein + ' Links kleiner als 44 px');
    }
    const breit = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (breit) fehler.push(name + ': waagrechtes Scrollen');
    await ctx.close();
  }
  await browser.close();
  console.log(fehler.length ? 'MELDUNGEN (' + fehler.length + '):\n' + fehler.join('\n') : 'keine Konsolenfehler, Wusstest-Titel ok');
})();
