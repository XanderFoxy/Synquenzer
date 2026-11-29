// Startseiten aller Fanseiten: 3 Formate, Wusstest-du-Karte hat Titel + Text, alle Konsolenfehler ausgeben.
// Aufruf: node start-alle.js <basis-url> <ordner>
const { chromium } = require('playwright');
(async () => {
  const basis = process.argv[2], aus = process.argv[3];
  const browser = await chromium.launch();
  const meldungen = [];
  for (const seite of ['garfield', 'alf', 'achtziger', 'bimbambino']) {
    for (const [name, w, h] of [['hoch', 428, 926], ['quer', 926, 428], ['falt', 760, 1000]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      page.on('console', m => { if (m.type() === 'error') meldungen.push(seite + '/' + name + ' console: ' + m.text() + ' @ ' + (m.location().url || '')); });
      page.on('pageerror', e => meldungen.push(seite + '/' + name + ' pageerror: ' + e.message));
      await page.goto(basis + seite + '/#/start', { waitUntil: 'networkidle' });
      for (let i = 0; i < 8; i++) {
        const t = await page.$eval('#wk .wk-titel', e => e.textContent.trim()).catch(() => '');
        const x = await page.$eval('#wk .wk-text', e => e.textContent.trim()).catch(() => '');
        if (!t || x.length < 20) meldungen.push(seite + '/' + name + ': Wusstest-Karte ohne Titel oder Text');
        await page.click('[data-act="wk"]');
      }
      await page.click('a[href="#/b/' + (await page.$eval('.kachel', a => a.getAttribute('href').split('/')[2])) + '"]');
      await page.waitForTimeout(400);
      if (name === 'hoch') await page.screenshot({ path: `${aus}/${seite}-${name}-bereich.png` });
      await page.goto(basis + seite + '/#/start', { waitUntil: 'networkidle' });
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${aus}/${seite}-${name}-start.png` });
      const breit = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      if (breit) meldungen.push(seite + '/' + name + ': waagrechtes Scrollen');
      await ctx.close();
    }
  }
  await browser.close();
  const netz = meldungen.filter(m => /Failed to load resource: net::ERR_(FAILED|TUNNEL_CONNECTION_FAILED)/.test(m));
  const rest = meldungen.filter(m => netz.indexOf(m) < 0);
  console.log('Netz (gesperrte Fremd-Hosts in dieser Umgebung): ' + netz.length + ' – Hosts: ' + [...new Set(netz.map(m => (m.match(/@ https?:\/\/([^/]+)/) || [])[1]))].join(', '));
  console.log(rest.length ? 'ANDERE MELDUNGEN (' + rest.length + '):\n' + rest.join('\n') : 'keine anderen Meldungen');
})();
