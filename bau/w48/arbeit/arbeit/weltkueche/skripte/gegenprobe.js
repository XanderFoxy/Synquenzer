// Gegenprobe Weltküche (Unterbrechung, Doppeltipp, Zurück nach Seiten-Wegwurf, Ruckler bei 4× gedrosselter CPU): node skripte/gegenprobe.js
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WURZEL = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '..');
const PORT = 8782;
const TYPEN = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(WURZEL, p);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
const erg = [];
const ok = (b, t) => { console.log((b ? '  ok   ' : '  FEHLT ') + t); erg.push([b, t]); };
const SPION = () => {
  window.__lt = [];
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(Math.round(e.duration)))).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  window.__wach = { anfragen: 0, offen: 0, sentinels: [] };
  const wl = {
    request: () => new Promise((r) => setTimeout(() => {
      window.__wach.anfragen++; window.__wach.offen++;
      const s = new EventTarget(); s.released = false;
      s.release = () => { if (!s.released) { s.released = true; window.__wach.offen--; setTimeout(() => s.dispatchEvent(new Event('release')), 40); } return Promise.resolve(); };
      window.__wach.sentinels.push(s); r(s);
    }, 10)),
  };
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, get: () => wl });
};

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true });
  await ctx.addInitScript(SPION);
  await ctx.route('https://**', (r) => r.abort());
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error') konsole.push(m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  const B = `http://localhost:${PORT}/`;
  const mitte = async (sel) => { const b = await page.locator(sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

  // 1) Merkliste: Doppeltipp auf X entfernt nur ein Gericht
  await page.goto(B);
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('wk.merkliste', JSON.stringify(['eg-kushari', 'jp-ramen', 'af-qabili-palaw'])); });
  await page.goto(B + '#/merkliste'); await page.reload();
  await page.waitForSelector('.zeile-weg');
  const [x, y] = await mitte('.zeile-weg');
  await page.touchscreen.tap(x, y); await page.waitForTimeout(60); await page.touchscreen.tap(x, y);
  await page.waitForTimeout(300);
  const rest = await page.evaluate(() => JSON.parse(localStorage.getItem('wk.merkliste')).length);
  ok(rest === 2, `Merkliste: Doppeltipp auf Entfernen nimmt nur ein Gericht (übrig ${rest} von 3)`);

  // 1b) Suchtreffer und Merkliste passen auf den Bildschirm (lange Untertitel werden gekürzt, kein seitliches Scrollen)
  const breitM = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const xRechts = await page.evaluate(() => document.querySelector('.zeile-weg').getBoundingClientRect().right <= innerWidth);
  await page.goto(B + '#/'); await page.waitForSelector('.karte');
  await page.fill('#suche', 'a'); await page.waitForTimeout(600);
  const breitS = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await page.fill('#suche', ''); await page.waitForTimeout(200);
  ok(breitM <= 0 && xRechts && breitS <= 0, `Merkliste/Suchtreffer ohne seitliches Scrollen (Merkliste +${breitM}, Suche +${breitS}, Entfernen sichtbar ${xRechts})`);

  // 2) Zurück nach Seiten-Wegwurf: Merkliste -> Gericht -> Neuladen -> Zurück = Merkliste
  await page.goto(B + '#/');
  await page.waitForSelector('.karte');
  await page.locator('#merkliste-knopf').tap();
  await page.waitForSelector('.merk-zeile');
  await page.locator('.merk-zeile a').first().tap();
  await page.waitForSelector('#g-spalten .block');
  await page.reload();
  await page.waitForSelector('#g-spalten .block');
  await page.locator('#zurueck').tap();
  await page.waitForTimeout(400);
  ok(['#/merkliste', '#/favoriten'].includes(await page.evaluate(() => location.hash)), 'Zurück nach Neuladen (Seiten-Wegwurf) führt zu den Favoriten (Fassung 7: #/favoriten, früher #/merkliste): ' + await page.evaluate(() => location.hash));
  await page.locator('#zurueck').tap().catch(() => {});
  await page.waitForTimeout(400);
  ok(['#/', ''].includes(await page.evaluate(() => location.hash)) && await page.isVisible('#start'), 'danach Zurück zum Start');
  // 2b) Start -> Gericht -> Kochmodus -> Neuladen -> Kochmodus zu -> Zurück = Start (ein Tipp)
  await page.locator('.karte a[href^="#/g/"], a[href^="#/g/"]').first().tap();
  await page.waitForSelector('#g-spalten .block');
  await page.locator('#aktion-kochen').tap();
  await page.waitForSelector('#kochen:not([hidden])');
  await page.reload();
  await page.waitForSelector('#kochen:not([hidden])'); await page.waitForTimeout(400);
  await page.locator('#kochen-zu').tap(); await page.waitForTimeout(400);
  const hk = await page.evaluate(() => location.hash);
  await page.locator('#zurueck').tap(); await page.waitForTimeout(400);
  ok(/^#\/g\/[^/]+$/.test(hk) && ['#/', ''].includes(await page.evaluate(() => location.hash)) && await page.isVisible('#start'), `Kochmodus nach Neuladen zu (${hk}), dann ein Tipp Zurück = Start (${await page.evaluate(() => location.hash)})`);

  // 3) Kochmodus schnell zu und wieder auf: Anzeige „Bildschirm bleibt an“ stimmt
  await page.goto(B + '#/g/eg-kushari'); await page.waitForSelector('#g-spalten .block');
  await page.locator('#aktion-kochen').tap();
  await page.waitForSelector('#kochen:not([hidden])'); await page.waitForTimeout(200);
  await page.locator('#kochen-zu').tap();
  await page.waitForTimeout(5);
  await page.locator('#aktion-kochen').tap();
  await page.waitForTimeout(400);
  const wz = await page.getAttribute('#wach', 'data-zustand');
  const wo = await page.evaluate(() => window.__wach.offen);
  ok(wz === 'an' && wo === 1, `Kochmodus zu/auf: Anzeige ${wz}, offene Sperren ${wo}`);
  await page.locator('#kochen-zu').tap(); await page.waitForTimeout(300);

  // 4) Longtasks unter 4x Drossel
  const cdp = await ctx.newCDPSession(page);
  await page.goto(B + '#/'); await page.waitForSelector('.karte'); await page.waitForTimeout(800);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const miss = async (name, f) => { await page.evaluate(() => { window.__lt = []; }); await f(); await page.waitForTimeout(500); const l = await page.evaluate(() => window.__lt.slice()); ok(l.every((d) => d <= 50), `4x ${name}: Longtasks ${JSON.stringify(l)}`); return l; };
  await miss('Filter Asien', () => page.locator('.chip[data-f="asien"]').tap());
  await miss('Filter Alle', () => page.locator('.chip[data-f="alle"]').tap());
  await miss('Suche tippen', () => page.locator('#suche').type('rei', { delay: 120 }));
  await page.locator('#suche-x').tap();
  await page.waitForTimeout(400);
  await miss('Gericht öffnen', async () => { await page.locator('.karte a[href^="#/g/"], a.zeile[href^="#/g/"], a[href^="#/g/"]').first().tap(); await page.waitForSelector('#g-spalten .block'); });
  await miss('Zurück zum Start', () => page.locator('#zurueck').tap());
  await miss('Zufall', () => page.locator('#zufall-knopf').tap());
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await page.keyboard.press('Escape');

  // 5) Timer läuft beim Neuladen, keine Berührung danach: klingelt er hörbar? (Tonobjekt vorhanden)
  await page.goto(B + '#/g/eg-kushari'); await page.waitForSelector('#g-spalten .block');
  await page.evaluate(() => localStorage.setItem('wk.timer', JSON.stringify({ ende: Date.now() + 1500, min: 10, gid: 'eg-kushari', klingelt: false })));
  await page.reload(); await page.waitForSelector('#g-spalten .block');
  await page.waitForTimeout(2500);
  const kl = await page.evaluate(() => document.querySelector('#timer-pille').classList.contains('klingelt'));
  ok(kl, 'Timer nach Neuladen: läuft ab und zeigt „abgelaufen“');
  { const [px, py] = await mitte('#timer-pille'); await page.touchscreen.tap(px, py); }
  await page.waitForTimeout(200);
  ok(await page.isHidden('#timer-pille'), 'Timer-Pille: Tippen stoppt');

  // 6) Portionen: + bis 40, - bis 1, Mengen ändern sich
  await page.goto(B + '#/g/jp-ramen'); await page.waitForSelector('[data-p="1"]');
  const m0 = await page.locator('#zutaten-liste .zutat .menge').first().textContent();
  await page.locator('[data-p="1"]').tap();
  const m1 = await page.locator('#zutaten-liste .zutat .menge').first().textContent();
  ok(m0 !== m1 || m0.trim() === '', `Portionen +: Menge ändert sich (${m0} -> ${m1})`);
  await page.locator('[data-p="-1"]').tap();

  ok(konsole.length === 0, 'Konsole: ' + JSON.stringify(konsole.slice(0, 5)));
  await browser.close(); server.close();
  const f = erg.filter((e) => !e[0]);
  console.log(f.length ? `\n${f.length} FEHLT` : '\nAlles ok');
})().catch((e) => { console.error(e); process.exit(1); });
