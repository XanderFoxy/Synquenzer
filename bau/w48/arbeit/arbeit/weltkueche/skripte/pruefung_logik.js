// Logik-Prüfung: node skripte/pruefung_logik.js
// Unterbrechungen (App-Wechsel, Anruf, Neuladen durch das iPhone), Zurück-Weg, Doppeltipp, Timer, Ton, Bildschirm wach.
// Hochkant 428×926 mit Touch. Unterbrechung wird nachgestellt: visibilityState überschreiben + visibilitychange/pagehide,
// AudioContext.suspend(), Neuladen der Seite.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const WURZEL = path.join(__dirname, '..');
const PORT = 8775;
const TYPEN = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(WURZEL, p);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
const fehler = [];
const ok = (bed, t) => { console.log((bed ? '  ok   ' : '  FEHLT ') + t); if (!bed) fehler.push(t); };

// Im Browser vor dem Laden: Ton-Objekte und Wach-Anfragen mitzählen (die App selbst bleibt unverändert)
const SPION = () => {
  window.__ac = [];
  const AC = window.AudioContext;
  if (AC) window.AudioContext = class extends AC { constructor(...a) { super(...a); window.__ac.push(this); } };
  window.__wach = { anfragen: 0, offen: 0, sentinels: [] };
  const wl = {
    request: () => new Promise((r) => setTimeout(() => {
      window.__wach.anfragen++; window.__wach.offen++;
      const s = new EventTarget(); s.released = false;
      s.release = () => { if (!s.released) { s.released = true; window.__wach.offen--; s.dispatchEvent(new Event('release')); } return Promise.resolve(); };
      window.__wach.sentinels.push(s); r(s);
    }, 30)),
  };
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, get: () => wl });
};
const verstecken = (page, weg) => page.evaluate((w) => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (w ? 'hidden' : 'visible') });
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => w });
  if (w) window.__wach.sentinels.forEach((s) => s.release());   // so macht es das System im Hintergrund
  document.dispatchEvent(new Event('visibilitychange'));
  window.dispatchEvent(new PageTransitionEvent(w ? 'pagehide' : 'pageshow', { persisted: true }));
}, weg);

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true });
  await ctx.addInitScript(SPION);
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  const B = `http://localhost:${PORT}/`;
  const tippe = async (sel) => { const b = await page.locator(sel).first().boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); };

  try {
    // 1) Zurück-Weg: Favoriten (alte Merkliste wird übernommen) → Gericht → Zurück landet wieder bei den Favoriten (Fassung 7)
    await page.goto(B);
    await page.evaluate(() => { localStorage.clear(); localStorage.setItem('wk.merkliste', JSON.stringify(['eg-kushari', 'jp-ramen'])); });
    await page.goto(B + '#/merkliste');
    await page.reload();
    await page.waitForSelector('.merk-zeile');
    await tippe('.merk-zeile a');
    await page.waitForSelector('#g-spalten .block');
    await tippe('#zurueck');
    await page.waitForTimeout(300);
    ok(await page.evaluate(() => location.hash) === '#/merkliste' && await page.isVisible('.merk-zeile'), 'Zurück vom Gericht führt zur Merkliste (nicht zum Start)');
    await tippe('#zurueck');
    await page.waitForTimeout(300);
    ok(await page.evaluate(() => location.hash) === '#/' || await page.evaluate(() => location.hash) === '', 'Zurück von der Merkliste führt zum Start');

    // 2) Start → tief gescrollt → Länderseite → Zurück: dieselbe Karte an derselben Stelle (Fassung 7: Karte führt zur Länderseite)
    await page.goto(B + '#/');
    await page.waitForSelector('.karte');
    await page.evaluate(() => { const k = [...document.querySelectorAll('.karte')].find((x) => /Peru/.test(x.textContent)); k.scrollIntoView({ block: 'center', behavior: 'instant' }); });
    await page.waitForTimeout(400);
    await page.evaluate(() => { const k = [...document.querySelectorAll('.karte')].find((x) => /Peru/.test(x.textContent)); k.scrollIntoView({ block: 'center', behavior: 'instant' }); });
    await page.waitForTimeout(300);
    const vor = await page.evaluate(() => [...document.querySelectorAll('.karte')].find((x) => /Peru/.test(x.textContent)).getBoundingClientRect().top);
    const pb = await page.evaluate(() => { const r = [...document.querySelectorAll('.karte')].find((x) => /Peru/.test(x.textContent)).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    await page.touchscreen.tap(pb.x, pb.y);
    await page.waitForSelector('#land .gk');
    // 2b) Länderseite → Gericht → Zurück: Länderseite an derselben Stelle
    await page.evaluate(() => { const k = [...document.querySelectorAll('#land .gk')].pop(); k.scrollIntoView({ block: 'center', behavior: 'instant' }); });
    await page.waitForTimeout(300);
    const lv = await page.evaluate(() => [...document.querySelectorAll('#land .gk')].pop().getBoundingClientRect());
    await page.touchscreen.tap(lv.x + 40, lv.y + lv.height / 2);
    await page.waitForSelector('#g-spalten .block');
    await tippe('#zurueck');
    await page.waitForTimeout(500);
    const ln = await page.evaluate(() => [...document.querySelectorAll('#land .gk')].pop().getBoundingClientRect().top);
    ok(!(await page.isHidden('#land')) && Math.abs(ln - lv.top) < 12, `Zurück zur Länderseite: Karte an derselben Stelle (${Math.round(lv.top)} → ${Math.round(ln)})`);
    await tippe('#zurueck');
    await page.waitForTimeout(500);
    const nach = await page.evaluate(() => [...document.querySelectorAll('.karte')].find((x) => /Peru/.test(x.textContent)).getBoundingClientRect().top);
    ok(Math.abs(nach - vor) < 12, `Zurück zum Start: Karte an derselben Stelle (${Math.round(vor)} → ${Math.round(nach)})`);

    // 3) Gleicher Filter noch mal: nichts wird neu gezeichnet (kein Ruckler)
    await page.evaluate(() => { document.querySelector('.karte').dataset.marke = '1'; });
    await tippe('.chip[data-f="alle"]');
    await page.waitForTimeout(200);
    ok(await page.evaluate(() => !!document.querySelector('.karte[data-marke="1"]')), 'Tipp auf den schon gewählten Filter zeichnet nicht alles neu');

    // 4) Zutaten-Haken bleiben nach Neuladen (iPhone wirft Seite weg)
    await page.goto(B + '#/g/eg-kushari');
    await page.waitForSelector('.zutat');
    await page.evaluate(() => document.querySelector('.zutat').scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(200);
    await tippe('.zutat');
    await page.reload();
    await page.waitForSelector('.zutat');
    ok(await page.getAttribute('.zutat', 'aria-pressed') === 'true', 'Zutaten-Haken bleibt nach Neuladen');

    // 5) Kochmodus: Doppeltipp auf Weiter springt nur einen Schritt
    await page.goto(B + '#/g/eg-kushari');
    await page.waitForSelector('#g-spalten .block');
    await page.evaluate(() => { localStorage.removeItem('wk.schritte.eg-kushari'); });
    await page.reload();
    await page.waitForSelector('#g-spalten .block');
    await tippe('#aktion-kochen');
    await page.waitForSelector('#kochen:not([hidden])');
    await page.waitForTimeout(300);
    const wb = await page.locator('#kochen-weiter').boundingBox();
    await page.touchscreen.tap(wb.x + wb.width / 2, wb.y + wb.height / 2);
    await page.touchscreen.tap(wb.x + wb.width / 2, wb.y + wb.height / 2);
    await page.waitForTimeout(450);
    ok((await page.textContent('#kochen-zaehler')).startsWith('Schritt 2 '), 'Kochmodus: Doppeltipp auf Weiter = ein Schritt (' + await page.textContent('#kochen-zaehler') + ')');
    await page.touchscreen.tap(wb.x + wb.width / 2, wb.y + wb.height / 2);
    await page.waitForTimeout(450);
    ok((await page.textContent('#kochen-zaehler')).startsWith('Schritt 3 '), 'Kochmodus: normaler Tipp danach geht weiter');

    // 6) Bildschirm wach: im Hintergrund frei, beim Zurückkommen neu angefordert (nur eine Sperre gleichzeitig)
    await page.waitForTimeout(100);
    const w0 = await page.evaluate(() => ({ ...window.__wach, sentinels: 0 }));
    ok(w0.anfragen === 1 && w0.offen === 1 && await page.getAttribute('#wach', 'data-zustand') === 'an', `Kochmodus hält Bildschirm wach (${w0.anfragen} Anfrage)`);
    await verstecken(page, true);
    await page.waitForTimeout(150);
    await verstecken(page, false);
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));   // doppelt gemeldet: darf keine 2. Sperre geben
    await page.waitForTimeout(200);
    const w1 = await page.evaluate(() => ({ ...window.__wach, sentinels: 0 }));
    ok(w1.offen === 1 && w1.anfragen === 2 && await page.getAttribute('#wach', 'data-zustand') === 'an', `nach Unterbrechung wieder wach, genau eine Sperre (${w1.anfragen} Anfragen, ${w1.offen} offen)`);

    // 7) Timer: läuft im Hintergrund weiter, überlebt Neuladen, klingelt nach der Rückkehr; Ton nach Unterbrechung wieder an
    await page.evaluate(() => { localStorage.removeItem('wk.timer'); });
    let tk = page.locator('#kochen-timer [data-timer]:not([data-timer="stopp"])');
    for (let n = 0; n < 8 && !(await tk.count()); n++) { await tippe('#kochen-weiter'); await page.waitForTimeout(380); tk = page.locator('#kochen-timer [data-timer]:not([data-timer="stopp"])'); }
    ok(await tk.count() > 0, 'Kochmodus: Schritt mit Timer-Knopf gefunden');
    await tippe('#kochen-timer [data-timer]:not([data-timer="stopp"])');
    await page.waitForTimeout(200);
    ok(await page.evaluate(() => window.__ac.length) === 1, 'Timer: Ton wird beim Start vorbereitet');
    await page.evaluate(() => window.__ac[0].suspend());   // Anruf/App-Wechsel: iOS hält den Ton an
    await verstecken(page, true);
    await page.waitForTimeout(150);
    await verstecken(page, false);
    await page.waitForTimeout(250);
    ok(await page.evaluate(() => window.__ac[0].state) === 'running', 'Timer: Ton nach Unterbrechung wieder bereit');
    const gespeichert = await page.evaluate(() => JSON.parse(localStorage.getItem('wk.timer') || 'null'));
    ok(gespeichert && gespeichert.ende > Date.now(), 'Timer steht im Gerätespeicher');
    await page.reload();
    await page.waitForSelector('#kochen:not([hidden])');
    await page.waitForTimeout(700);
    ok(await page.locator('#kochen-timer [data-timer="stopp"]').count() === 1 && /\d:\d\d · stoppen/.test(await page.textContent('#kochen-timer [data-timer="stopp"]')), 'Timer läuft nach Neuladen weiter: ' + (await page.textContent('#kochen-timer [data-timer="stopp"]').catch(() => '-')));
    // Ablauf während die App weg ist: Ende in 1,5 s setzen, verstecken, 2 s warten, zurück → klingelt
    await page.evaluate(() => { const t = JSON.parse(localStorage.getItem('wk.timer')); t.ende = Date.now() + 1500; localStorage.setItem('wk.timer', JSON.stringify(t)); });
    await page.reload();
    await page.waitForSelector('#kochen:not([hidden])');
    await verstecken(page, true);
    await page.waitForTimeout(2200);
    await verstecken(page, false);
    await page.waitForTimeout(700);
    ok(await page.locator('#kochen-timer .klingelt').count() === 1, 'Timer abgelaufen, während die App weg war: klingelt beim Zurückkommen');
    // Abgelaufen + Seite weggeworfen: nach Neuladen noch sichtbar
    await page.reload();
    await page.waitForSelector('#kochen:not([hidden])');
    await page.waitForTimeout(500);
    ok(await page.locator('#kochen-timer .klingelt').count() === 1, 'abgelaufener Timer ist auch nach Neuladen noch zu sehen');
    await tippe('#kochen-timer [data-timer="stopp"]');
    await page.waitForTimeout(200);
    ok(await page.evaluate(() => localStorage.getItem('wk.timer')) === null && await page.locator('#kochen-timer .klingelt').count() === 0, 'Stoppen löscht den Timer');
    // Kochmodus nach Neuladen: an derselben Stelle (erster offener Schritt)
    const z0 = await page.textContent('#kochen-zaehler');
    await page.reload();
    await page.waitForSelector('#kochen:not([hidden])');
    await page.waitForTimeout(300);
    ok(await page.textContent('#kochen-zaehler') === z0, `Kochmodus nach Neuladen an derselben Stelle (${z0})`);
    // Schließen nach Neuladen bleibt in der App
    await tippe('#kochen-zu');
    await page.waitForTimeout(300);
    ok(await page.evaluate(() => location.hash) === '#/g/eg-kushari' && await page.isHidden('#kochen'), 'Kochmodus schließen nach Neuladen: zurück zum Rezept');
    await tippe('#zurueck');
    await page.waitForTimeout(300);
    ok(await page.evaluate(() => location.href.startsWith('http://localhost')), 'Zurück bleibt in der App');
  } catch (e) {
    fehler.push('Abbruch: ' + e.message.split('\n')[0]);
    console.log('ABBRUCH: ' + e.message.split('\n')[0]);
  }
  ok(konsole.length === 0, 'keine Konsolenfehler' + (konsole.length ? ': ' + konsole.slice(0, 4).join(' | ') : ''));
  await browser.close();
  server.close();
  console.log(fehler.length ? `\n${fehler.length} Fehler:\n- ${fehler.join('\n- ')}` : '\nAlles ok.');
  process.exit(fehler.length ? 1 : 0);
})();
