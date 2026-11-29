// Kurztest der neuen Garfield-Teile: node neu-test.js <basis> <bildordner>
const { chromium } = require('playwright');
const [BASIS, BILD] = process.argv.slice(2);
const fehler = [];
const f = t => { fehler.push(t); console.log('FEHLER', t); };
(async () => {
  const b = await chromium.launch();
  for (const [w, h, n] of [[428, 926, 'hoch'], [926, 428, 'quer'], [760, 1000, 'falt']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: n !== 'quer' });
    const p = await ctx.newPage();
    const kon = [];
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) kon.push(m.text()); });
    p.on('pageerror', e => kon.push('pageerror ' + e.message));
    const geoeffnet = [];
    ctx.on('page', np => geoeffnet.push(np.url()));
    await p.route(/wikimedia\.org|gocomics\.com|fandom\.com/, r => r.abort());
    await p.goto(BASIS + 'garfield/', { waitUntil: 'networkidle' });
    // Start: Strip-Karte
    const sk = await p.$('.start-strip .strip-karte');
    if (!sk) f(n + ': Start-Strip-Karte fehlt');
    const heute = await p.$eval('.start-strip a.knopf.voll', a => a.href).catch(() => '');
    if (!/gocomics\.com\/garfield\/\d{4}\/\d\d\/\d\d$/.test(heute)) f(n + ': Strip-von-heute-Link falsch ' + heute);
    await p.screenshot({ path: `${BILD}/neu-${n}-start.png`, fullPage: false });
    await p.click('.start-strip [data-act="zufallsstrip"]');
    await p.waitForTimeout(400);
    const zl = await p.$eval('.start-strip [data-zuletzt]', e => e.hidden ? '' : e.textContent);
    if (!/Strip vom \d\d\.\d\d\.\d{4}/.test(zl)) f(n + ': Zufallsstrip ohne Anzeige');
    // Bereich Strips
    await p.evaluate(() => { location.hash = '#/b/strips'; });
    await p.waitForSelector('.streifen-karte');
    const z0 = await p.$eval('[data-sz]', e => e.textContent);
    await p.click('[data-act="streifen"][data-r="1"]');
    const z1 = await p.$eval('[data-sz]', e => e.textContent);
    if (z0 === z1) f(n + ': Blättern geht nicht ' + z0);
    await p.click('[data-act="streifen"][data-r="-1"]'); await p.click('[data-act="streifen"][data-r="-1"]');
    const z2 = await p.$eval('[data-sz]', e => e.textContent);
    if (!/^90 von 90/.test(z2)) f(n + ': Zurück über Anfang ' + z2);
    await p.fill('[data-act="wunschtag"]', '1985-07-28');
    const wl = await p.$eval('[data-wunsch]', a => a.href);
    if (!wl.endsWith('/1985/07/28')) f(n + ': Wunschtag-Link ' + wl);
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${BILD}/neu-${n}-strips.png` });
    const brt = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    if (brt[0] > brt[1] + 1) f(n + ': strips zu breit ' + brt);
    // Figuren-Filter
    await p.evaluate(() => { location.hash = '#/b/figuren'; });
    await p.waitForSelector('.karte');
    const filt = await p.$$eval('[data-act="filter"]', x => x.map(y => y.textContent));
    if (filt.length < 6) f(n + ': Figuren-Filter fehlen ' + filt);
    const sq = await p.$$eval('.karte h3', x => x.map(y => y.textContent));
    for (const nm of ['Squeak', 'Stretch', 'Pooky', 'Herman Vermin', 'Aunt Gussie']) if (!sq.includes(nm)) f(n + ': Figur fehlt ' + nm);
    if (n === 'hoch') await p.screenshot({ path: `${BILD}/neu-${n}-figuren.png` });
    // Spiele
    await p.evaluate(() => { location.hash = '#/b/spiele'; });
    await p.waitForSelector('.karte');
    const sp = await p.$$eval('.karte h3', x => x.map(y => y.textContent));
    if (!sp.some(t => /Kart 2/.test(t))) f(n + ': Kart 2 fehlt');
    if (n === 'hoch') await p.screenshot({ path: `${BILD}/neu-${n}-spiele.png` });
    // Suche
    for (const q of ['Pooky', 'Kart 2', 'Stretch', 'Squeak']) {
      await p.evaluate(() => { location.hash = '#/suche'; });
      await p.waitForSelector('#such-feld');
      await p.fill('#such-feld', q);
      await p.waitForTimeout(700);
      const t = await p.$$eval('main a, main li', x => x.length);
      const txt = await p.$eval('main', m => m.textContent);
      if (!new RegExp(q.replace(' ', '\\s*'), 'i').test(txt) || t < 2) f(n + ': Suche findet ' + q + ' nicht');
    }
    if (kon.length) f(n + ': Konsole ' + kon.join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(fehler.length ? fehler.length + ' Fehler' : 'alles gut');
})();
