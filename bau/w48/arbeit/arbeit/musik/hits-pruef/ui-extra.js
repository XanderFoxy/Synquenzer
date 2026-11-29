// Zusatzprüfung (adversarial): node ui-extra.js <port>   (NODE_PATH=$(npm root -g))
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const PORT = process.argv[2] || '8765';
const BASIS = `http://127.0.0.1:${PORT}/`;
const WURZEL = path.join(__dirname, '..', 'hits');
const FOTOS = path.join(__dirname, 'fotos');
fs.mkdirSync(FOTOS, { recursive: true });
const idx = JSON.parse(fs.readFileSync(path.join(WURZEL, 'daten', 'suche.json'), 'utf8'));
const idVon = t => (idx.find(r => r[1] === t) || [])[0];

(async () => {
  const browser = await chromium.launch();
  const out = [];
  const ok = (b, t) => out.push((b ? 'OK     ' : 'FEHLER ') + t);
  for (const [w, h] of [[428, 926], [926, 428], [760, 1000]]) {
    const tag = `${w}x${h}`;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage();
    const fehler = [];
    page.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
    page.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    const geladen = [];
    page.on('response', r => { if (r.url().startsWith(BASIS)) geladen.push(r.url().slice(BASIS.length) || 'index.html'); });

    // 1) Startseite: was wird geladen, wie groß (roh / gzip)?
    await page.goto(BASIS, { waitUntil: 'networkidle' });
    await page.waitForSelector('.kachel');
    if (tag === '428x926') {
      let roh = 0, gz = 0;
      const zeilen = [...new Set(geladen)].map(u => {
        const f = path.join(WURZEL, u.split('?')[0]);
        if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return u + ' (?)';
        const b = fs.readFileSync(f); const g = zlib.gzipSync(b, { level: 9 }).length;
        roh += b.length; gz += g;
        return `${u} ${(b.length / 1024).toFixed(1)} KB (gz ${(g / 1024).toFixed(1)})`;
      });
      out.push('INFO   Startseite lädt: ' + zeilen.join(', '));
      out.push(`INFO   Startseite gesamt: ${(roh / 1024).toFixed(1)} KB roh, ${(gz / 1024).toFixed(1)} KB gzip`);
      ok(!geladen.some(u => /daten\/\d{4}\.json/.test(u)), 'Startseite lädt keine Jahrzehnt-Datei');
    }

    // 2) Fehlbedienung: kaputte Merkliste im Speicher, unbekanntes Lied, Sonderzeichen in der Suche
    await page.evaluate(() => { try { localStorage.setItem('hit-archiv.merk.v1', '{kaputt'); } catch (e) {} });
    await page.reload({ waitUntil: 'networkidle' });
    ok(await page.locator('.kachel').count() === 8, 'kaputte Merkliste im Speicher: Start lädt trotzdem');
    await page.goto(BASIS + '#/lied/h00000000');
    await page.waitForTimeout(600);
    const txtUnbek = await page.locator('body').innerText();
    ok(!fehler.length && txtUnbek.length > 20, 'unbekanntes Lied (#/lied/h00000000): kein Absturz');
    await page.goto(BASIS + '#/');
    await page.waitForSelector('#q');
    for (const q of ['Simon & Garfunkel', '<img src=x onerror=alert(1)>', 'Ärzte', "Don't", '’', '%', 'a'.repeat(300), '   ']) {
      await page.fill('#q', q);
      await page.waitForTimeout(150);
    }
    ok(await page.evaluate(() => !document.querySelector('#such-erg img')), 'Suche: HTML wird nicht eingeschleust');
    await page.fill('#q', 'Simon & Garfunkel');
    await page.waitForTimeout(250);
    ok(await page.locator('#such-erg .treffer-z').count() >= 3, 'Suche „Simon & Garfunkel“ findet Lieder');

    // 3) Remix-Lied mit [1,2,2,3]: Karte zeigt Stufe 2 UND Stufe 3
    const id = idVon('I Follow Rivers (The Magician Remix)');
    await page.goto(BASIS + '#/lied/' + id);
    await page.waitForSelector('#sheet.offen .karte');
    await page.waitForTimeout(400);
    const stufen = await page.evaluate(() => [...document.querySelectorAll('#sheet .leiter a')].map(a => a.className));
    ok(stufen.join(',') === 's2,s3', 'Remix-Karte: kleine Knöpfe ' + stufen.join(','));
    const kl = await page.evaluate(() => [...document.querySelectorAll('#sheet a[href], #sheet button')].filter(e => {
      const r = e.getBoundingClientRect(); return r.width && r.height && (r.height < 43.5 || r.width < 43.5) && !e.closest('[hidden]');
    }).map(e => e.className + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)));
    ok(!kl.length, 'Tippflächen Liedkarte (Sheet) ' + kl.slice(0, 5).join(' | '));
    const zu = await page.locator('.sheet-zu').boundingBox();
    ok(zu && zu.y >= 0 && zu.y + zu.height <= h, 'Schließen-Knopf im Bild');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-remix-sheet.png`) });
    await page.locator('.sheet-zu').click();
    await page.waitForTimeout(400);

    // 4) Video-Suchlink mit & korrekt kodiert
    const id2 = idVon('Bridge Over Troubled Water');
    await page.goto(BASIS + '#/lied/' + id2);
    await page.waitForSelector('#sheet.offen .karte');
    const vhref = await page.locator('#sheet a.video').getAttribute('href');
    ok(/search_query=Simon%20%26%20Garfunkel/.test(vhref) || /watch\?v=/.test(vhref), 'Video-Link mit & korrekt: ' + vhref.slice(0, 90));
    const alleLinks = await page.evaluate(() => [...document.querySelectorAll('#sheet a[href^="http"]')].map(a => a.getAttribute('href')));
    ok(alleLinks.every(u => /^https:\/\//.test(u) && !/[ &]term|search_query=[^&]*&/.test(u)), 'alle Links https und sauber kodiert');
    await page.locator('.sheet-zu').click();

    // 5) Merkliste mit Lied aus zwei Jahrzehnten + Filter in 760er Breite
    await page.goto(BASIS + '#/jz/1990');
    await page.waitForSelector('#liste .karte');
    const ueb = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(ueb <= 0, 'kein seitliches Scrollen 90er (' + ueb + ')');

    ok(!fehler.length, 'keine Konsolenfehler ' + fehler.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(__dirname, 'ui-extra-ergebnis.txt'), out.join('\n') + '\n');
  console.log(out.join('\n'));
  console.log(out.filter(z => z.startsWith('FEHLER')).length + ' Fehler');
})();
