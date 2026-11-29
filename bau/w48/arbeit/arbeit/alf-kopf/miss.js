// Misst den Kopfbereich (Bühne) der ALF-Startseite. Aufruf: node miss.js <url> <name> [bildordner] [bereich]
const { chromium } = require('playwright');
const URL = process.argv[2], NAME = process.argv[3], BILD = process.argv[4], BEREICH = process.argv[5];
const FORMATE = [[428, 926, 'hoch'], [926, 428, 'quer'], [760, 1000, 'falt']];
(async () => {
  const browser = await chromium.launch();
  for (const [w, h, f] of FORMATE) {
    for (const rm of ['no-preference', 'reduce']) {
      if (rm === 'reduce' && f !== 'hoch') continue;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: f !== 'quer', reducedMotion: rm });
      const page = await ctx.newPage();
      const fehler = [];
      page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) fehler.push(m.text()); });
      page.on('pageerror', e => fehler.push('pageerror ' + e.message));
      page.on('response', r => { if (r.status() >= 400 && !/wikimedia\.org/.test(r.url())) fehler.push('HTTP ' + r.status() + ' ' + r.url()); });
      await page.goto(URL, { waitUntil: 'networkidle' });
      await page.waitForSelector('.buehne');
      const m = await page.evaluate(() => {
        const b = document.querySelector('.buehne').getBoundingClientRect();
        const leiste = document.querySelector('.leiste').getBoundingClientRect();
        const k = [...document.querySelectorAll('.kachel')].map(e => e.getBoundingClientRect());
        const wk = document.querySelector('.wk'); const wr = wk ? wk.getBoundingClientRect() : null;
        const sicht = k.filter(r => r.bottom <= leiste.top + 1).length;
        const teil = k.filter(r => r.top < leiste.top - 40).length;
        return { hoehe: Math.round(b.height), unten: Math.round(b.bottom), anteil: Math.round(b.height / innerHeight * 100),
          wkUnten: wr ? Math.round(wr.bottom) : null, ersteKachelOben: k.length ? Math.round(k[0].top) : null,
          kachelnGanz: sicht, kachelnAnsatz: teil, leisteOben: Math.round(leiste.top), breit: document.documentElement.scrollWidth > innerWidth + 1 };
      });
      console.log(NAME, f, rm, JSON.stringify(m), fehler.length ? 'FEHLER ' + fehler.join(' | ') : 'keine Konsolenfehler');
      if (BILD) {
        await page.screenshot({ path: `${BILD}/${NAME}-${f}${rm === 'reduce' ? '-ruhig' : ''}.png` });
        if (BEREICH && rm !== 'reduce') {
          await page.goto(URL + '#/b/' + BEREICH, { waitUntil: 'networkidle' });
          await page.waitForTimeout(400);
          const mo = await page.evaluate(() => { const e = document.querySelector('.motiv'); if (!e) return null; const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), oben: Math.round(r.top) }; });
          console.log(NAME, f, 'motiv in', BEREICH, JSON.stringify(mo), fehler.length ? 'FEHLER ' + fehler.join(' | ') : 'keine Konsolenfehler');
          await page.screenshot({ path: `${BILD}/${NAME}-${f}-${BEREICH}.png` });
        }
      }
      await ctx.close();
    }
  }
  await browser.close();
})();
