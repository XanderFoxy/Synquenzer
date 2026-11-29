// Prüfbilder einzelner Bereiche (nur zur Sichtprüfung). Aufruf: node fotos_bino.js <basis-url> <ordner>
const { chromium } = require('playwright');
const [BASIS, OUT] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  const ziele = [['sendeplatz', 0], ['sendeplatz', 1500], ['weisstdu', 0], ['weisstdu', 700], ['macher', 900], ['videos', 0], ['kurioses', 0], ['steckbrief', 500]];
  for (const [w, h, name] of [[428, 926, 'hoch'], [760, 1000, 'falt']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    const fehler = [];
    page.on('pageerror', e => fehler.push(e.message));
    page.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
    await page.goto(BASIS + 'bimbambino/', { waitUntil: 'networkidle' });
    for (const [b, y] of ziele) {
      if (name === 'falt' && y) continue;
      await page.evaluate(x => { location.hash = '#/b/' + x; }, b);
      await page.waitForFunction(() => !document.getElementById('laedt'));
      await page.waitForTimeout(250);
      await page.evaluate(yy => window.scrollTo(0, yy), y);
      await page.waitForTimeout(250);
      await page.screenshot({ path: `${OUT}/bb-${name}-${b}-${y}.png` });
    }
    console.log(name, 'Fehler:', fehler.length ? fehler.join(' | ') : 'keine');
    await ctx.close();
  }
  await browser.close();
})();
