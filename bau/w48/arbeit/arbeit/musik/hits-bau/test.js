// Prüflauf Hit-Archiv: node test.js <port>  (NODE_PATH=$(npm root -g))
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const PORT = process.argv[2] || '8765';
const BASIS = `http://127.0.0.1:${PORT}/`;
const FOTOS = path.join(__dirname, 'fotos');
fs.mkdirSync(FOTOS, { recursive: true });
const GROESSEN = [[428, 926], [926, 428], [760, 1000]];
const index = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'hits', 'daten', 'suche.json'), 'utf8'));

function proben() {
  const out = {};
  const titelZahl = {};
  index.forEach(r => { titelZahl[r[1].toLowerCase()] = (titelZahl[r[1].toLowerCase()] || 0) + 1; });
  index.forEach(r => {
    const jz = r[4][0];
    if (!out[jz] && r[1].length >= 6 && titelZahl[r[1].toLowerCase()] === 1 && /^[A-Za-z0-9 ]+$/.test(r[1])) out[jz] = r;
  });
  return out;
}

async function kleineZiele(page) {
  return page.evaluate(() => {
    const zu = [];
    document.querySelectorAll('a[href], button, [role="tab"], input').forEach(el => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const st = getComputedStyle(el);
      if (st.visibility === 'hidden' || st.display === 'none') return;
      if (el.closest('[hidden]') || el.closest('.sheet:not(.offen)')) return;
      if (el.classList.contains('skip')) return;
      // Chips haben eine unsichtbare Tippfläche (::after), die 3 px übersteht
      let h = r.height, w = r.width;
      if (el.classList.contains('chip')) h += 6;
      if (h < 44 - 0.5 || w < 44 - 0.5) zu.push((el.className || el.tagName) + ' ' + Math.round(w) + 'x' + Math.round(h) + ' „' + (el.textContent || '').trim().slice(0, 30) + '“');
    });
    return zu;
  });
}

(async () => {
  const browser = await chromium.launch();
  const bericht = [];
  const P = proben();
  for (const [w, h] of GROESSEN) {
    const tag = `${w}x${h}`;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage();
    const fehler = [];
    page.on('console', m => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
    page.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    const ok = (bed, text) => bericht.push(`${tag} ${bed ? 'OK ' : 'FEHLER'} ${text}`);

    await page.goto(BASIS, { waitUntil: 'networkidle' });
    await page.waitForSelector('.kachel');
    ok(await page.locator('.kachel').count() === 8, 'Start: 7 Jahrzehnt-Kacheln + Merkliste');
    const gross = await page.evaluate(() => [...document.querySelectorAll('.kachel.gross')].map(k => k.dataset.jz).join(','));
    ok(gross === '1980,1990', 'hervorgehoben: ' + gross);
    const ueberlauf = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(ueberlauf <= 0, 'kein seitliches Scrollen Start (' + ueberlauf + ')');
    let klein = await kleineZiele(page);
    ok(!klein.length, 'Tippflächen Start ' + (klein.length ? klein.slice(0, 5).join(' | ') : ''));
    await page.screenshot({ path: path.join(FOTOS, `${tag}-1-start.png`), fullPage: false });

    // Jahrzehnt öffnen
    await page.locator('.kachel[data-jz="1980"]').click();
    await page.waitForSelector('#liste .karte');
    ok((await page.locator('#liste .karte').count()) > 10, 'Jahrzehnt 80er: Karten da');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-2-80er.png`) });
    klein = await kleineZiele(page);
    ok(!klein.length, 'Tippflächen 80er ' + (klein.length ? klein.slice(0, 6).join(' | ') : ''));
    const ueb2 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(ueb2 <= 0, 'kein seitliches Scrollen 80er (' + ueb2 + ')');

    // Filter Jahr
    await page.locator('.chip[data-f="jahr"][data-v="1984"]').click();
    await page.waitForTimeout(150);
    const jahre = await page.evaluate(() => [...document.querySelectorAll('#liste .karte .pille.jahr')].map(e => e.textContent));
    ok(jahre.length > 0 && jahre.every(j => j === '1984'), 'Filter Jahr 1984: ' + jahre.length + ' Karten');
    // Filter Land
    await page.locator('.chip[data-f="land"][data-v="UK"]').click();
    await page.waitForTimeout(150);
    const ukErg = await page.locator('#erg').textContent();
    ok(/Großbritannien/.test(ukErg), 'Filter Land UK: ' + ukErg.trim());
    await page.locator('#erg button[data-f="reset"]').click();
    await page.waitForTimeout(100);
    // nur Originale
    const vorher = await page.locator('#erg span').textContent();
    await page.locator('.chip[data-f="orig"]').click();
    await page.waitForTimeout(150);
    const nachher = await page.locator('#erg span').textContent();
    ok(parseInt(nachher) < parseInt(vorher), `Nur Originale: ${parseInt(vorher)} -> ${parseInt(nachher)}`);
    await page.screenshot({ path: path.join(FOTOS, `${tag}-3-filter.png`) });
    await page.locator('#erg button[data-f="reset"]').click();
    await page.waitForTimeout(100);

    // Hintergrund aufklappen
    const erste = page.locator('#liste .karte').first();
    await erste.locator('.mehr').click();
    ok(await erste.locator('.details').isVisible(), 'Hintergrund aufklappbar');
    await erste.scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(FOTOS, `${tag}-4-karte-offen.png`) });
    klein = await kleineZiele(page);
    ok(!klein.length, 'Tippflächen Details ' + (klein.length ? klein.slice(0, 6).join(' | ') : ''));
    const hrefs = await page.evaluate(() => [...document.querySelectorAll('a[href^="http"]')].map(a => a.href));
    ok(hrefs.every(u => !/[?&](at|ct|affId|tag|aff)=/i.test(u)), 'keine Partner-Parameter in Links');
    ok(await page.evaluate(() => [...document.querySelectorAll('a[target=_blank]')].every(a => /noopener/.test(a.rel))), 'externe Links mit noopener');

    // Merkliste
    const idErste = await erste.getAttribute('data-id');
    await erste.locator('[data-merk="will"]').click();
    ok((await erste.locator('[data-merk="will"]').getAttribute('aria-pressed')) === 'true', 'Will ich kaufen gesetzt');
    const zweite = page.locator('#liste .karte').nth(1);
    await zweite.locator('[data-merk="habe"]').click();
    await page.goto(BASIS + '#/merk');
    await page.waitForSelector('#merk-liste .karte');
    ok(await page.locator(`#merk-liste .karte[data-id="${idErste}"]`).count() === 1, 'Merkliste zeigt gemerktes Lied');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-5-merk.png`) });
    await page.locator('[data-tab="habe"]').click();
    ok(await page.locator('#merk-liste .karte').count() === 1, 'Tab Habe ich: 1 Lied');
    // nach Neuladen noch da
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('#merk-tabs .tab');
    ok(/1/.test(await page.locator('[data-tab="will"] .n').textContent()), 'Merkliste übersteht Neuladen');

    // Suche je Jahrzehnt
    await page.goto(BASIS + '#/');
    await page.waitForSelector('#q');
    for (const jz of Object.keys(P).sort()) {
      const r = P[jz];
      await page.fill('#q', r[1]);
      await page.waitForSelector(`#such-erg a[href="#/lied/${r[0]}"]`, { timeout: 4000 }).then(() => ok(true, `Suche ${jz}: „${r[1]}“`), () => ok(false, `Suche ${jz}: „${r[1]}“ nicht gefunden`));
    }
    // Interpret + Jahr
    await page.fill('#q', 'abba 1976');
    await page.waitForTimeout(200);
    ok(await page.locator('#such-erg .treffer-z').count() > 0, 'Suche „abba 1976“ findet etwas');
    await page.fill('#q', P[1990][1]);
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(FOTOS, `${tag}-6-suche.png`) });
    klein = await kleineZiele(page);
    ok(!klein.length, 'Tippflächen Suche ' + (klein.length ? klein.slice(0, 6).join(' | ') : ''));
    await page.locator(`#such-erg a[href="#/lied/${P[1990][0]}"]`).click();
    await page.waitForSelector('#sheet.offen .karte');
    await page.waitForTimeout(400);
    ok(true, 'Liedkarte öffnet sich aus der Suche');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-7-sheet.png`) });
    await page.locator('.sheet-zu').click();
    await page.waitForTimeout(400);
    ok(!(await page.locator('#sheet.offen').count()) && (await page.inputValue('#q')) === P[1990][1], 'Sheet schließt, Suche bleibt');

    // Deep-Link (frischer Aufruf in neuem Tab)
    const p2 = await ctx.newPage();
    p2.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    await p2.goto(BASIS + '#/lied/' + P[1960][0]);
    await p2.waitForSelector('#sheet.offen .karte', { timeout: 5000 }).then(() => ok(true, 'Direktlink auf Lied (kalt)'), () => ok(false, 'Direktlink auf Lied (kalt)'));
    await p2.waitForTimeout(350);
    await p2.locator('.sheet-zu').click();
    await p2.waitForSelector('#liste .karte', { timeout: 5000 }).then(() => ok(true, 'nach Schließen: Jahrzehnt des Lieds sichtbar'), () => ok(false, 'nach Schließen: Jahrzehnt'));
    ok((await p2.evaluate(() => location.hash)) === '#/jz/1960', 'Adresse danach #/jz/1960');
    await p2.close();

    // Info
    await page.goto(BASIS + '#/info');
    await page.waitForSelector('.info-text');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-8-info.png`) });

    // Offline: SW aktiv, dann 80er einmal über den SW laden
    await page.goto(BASIS);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload({ waitUntil: 'networkidle' });
    const gesteuert = await page.evaluate(() => !!navigator.serviceWorker.controller);
    ok(gesteuert, 'Service Worker steuert die Seite');
    await page.goto(BASIS + '#/jz/1980');
    await page.waitForSelector('#liste .karte');
    await page.waitForTimeout(300);
    await ctx.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#liste .karte', { timeout: 6000 }).then(() => ok(true, 'offline: 80er laden aus dem Speicher'), () => ok(false, 'offline: 80er'));
    await page.goto(BASIS + '#/');
    await page.waitForSelector('.kachel');
    await page.fill('#q', P[2010][1]);
    await page.waitForSelector(`#such-erg a[href="#/lied/${P[2010][0]}"]`, { timeout: 4000 }).then(() => ok(true, 'offline: Suche geht'), () => ok(false, 'offline: Suche'));
    await page.goto(BASIS + '#/jz/2020');
    await page.waitForSelector('#liste .leer, #liste .karte', { timeout: 6000 });
    const offTxt = await page.locator('#liste').textContent();
    ok(/offline|gespeichert/i.test(offTxt) || (await page.locator('#liste .karte').count()) > 0, 'offline: nicht geladenes Jahrzehnt ehrlich gemeldet');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-9-offline.png`) });
    await ctx.setOffline(false);

    const echteFehler = fehler.filter(f => !/ERR_INTERNET_DISCONNECTED|Failed to load resource|net::ERR/.test(f));
    ok(!echteFehler.length, 'keine Konsolenfehler ' + echteFehler.slice(0, 4).join(' | '));
    await ctx.close();
  }
  await browser.close();
  const text = bericht.join('\n');
  fs.writeFileSync(path.join(__dirname, 'test-ergebnis.txt'), text + '\n');
  console.log(text);
  console.log(bericht.filter(z => / FEHLER /.test(z)).length + ' Fehler');
})();
