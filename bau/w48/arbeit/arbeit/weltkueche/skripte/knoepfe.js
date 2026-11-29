// Knopf-Abtastung: node skripte/knoepfe.js
// Öffnet jede Ansicht hochkant (428×926, Touch, CPU 4× gedrosselt), tippt jeden sichtbaren Knopf-/Link-Typ einmal an
// (gleichartige Elemente nur einmal) und meldet: keine Wirkung, Konsolenfehler, lange Aufgaben (> 50 ms) beim Tippen,
// Layout-Sprünge. Danach werden alle internen Links (#/…) einzeln aufgerufen: führt keiner ins Leere?
// Ergebnis: _pruefung/knoepfe.json und eine kurze Liste in der Konsole.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const WURZEL = path.join(__dirname, '..');
const LEAFLET = process.argv[2] || '';
const PORT = 8774;
const TYPEN = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const KACHEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEUlEQVR4nGN48eACVsQwtCQA4oimATON1J0AAAAASUVORK5CYII=', 'base64');
// Ansicht → woran man erkennt, dass sie fertig ist. merk+ = Merkliste mit 2 Einträgen (vorher gesetzt)
const ROUTEN = [['#/', '.karte'], ['#/merkliste', '.merk-kopf'], ['merk+#/merkliste', '.merk-zeile'], ['#/g/us-chili-con-carne', '#g-spalten .block'],
  ['#/g/eg-kushari', '#g-spalten .block'], ['#/g/eg-kushari/kochen', '#kochen:not([hidden]) #kochen-schritt']];

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(WURZEL, p);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

// Im Browser: Kandidaten sammeln (sichtbar, bedienbar), Signatur je Art
const SAMMELN = () => {
  const sel = 'a[href], button, [role="button"], summary, [data-aktion], input, select, textarea, [tabindex="0"]';
  const zustand = /^(aktiv|offen|an|gewaehlt|richtig|falsch|blass|fertig|rein|zeigen|laeuft|angehalten|hoch|gemerkt|gesehen)$/;
  const out = [];
  document.querySelectorAll(sel).forEach((el) => {
    if (el.closest('[hidden]') || el.disabled) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none') return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    const inner = el.parentElement && el.parentElement.closest(sel);
    if (inner && inner !== el && inner.tagName !== 'LABEL') return;   // verschachtelt: nur das äußere zählt
    const kl = [...el.classList].filter((c) => !zustand.test(c)).sort().join('.');
    const da = [...el.attributes].filter((a) => a.name.startsWith('data-') && !/^data-(id|ziel|k|i|n)$/.test(a.name))
      .map((a) => a.name + (/^data-(aktion|kk|q|art|oep|f|seg|tab)$/.test(a.name) ? '=' + a.value : '')).sort().join(',');
    let href = el.getAttribute('href') || '';
    if (href.startsWith('#/')) href = href.replace(/^(#\/[\w-]+)\/.+$/, '$1/*');
    else if (/^https?:/.test(href)) href = 'extern';
    const sig = [el.tagName.toLowerCase(), el.id ? '#' + el.id : '', kl, da, href, el.getAttribute('type') || ''].join('|');
    const text = (el.getAttribute('aria-label') || el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    out.push({ sig, text, href: el.getAttribute('href') || '', target: el.getAttribute('target') || '', rel: el.getAttribute('rel') || '' });
  });
  return out;
};
const ELEMENT = ([sig, sel]) => {
  // gleiche Sammellogik, liefert das erste Element mit dieser Signatur
  const liste = [];
  const zustand = /^(aktiv|offen|an|gewaehlt|richtig|falsch|blass|fertig|rein|zeigen|laeuft|angehalten|hoch|gemerkt|gesehen)$/;
  for (const el of document.querySelectorAll(sel)) {
    if (el.closest('[hidden]') || el.disabled) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const inner = el.parentElement && el.parentElement.closest(sel);
    if (inner && inner !== el && inner.tagName !== 'LABEL') continue;
    const kl = [...el.classList].filter((c) => !zustand.test(c)).sort().join('.');
    const da = [...el.attributes].filter((a) => a.name.startsWith('data-') && !/^data-(id|ziel|k|i|n)$/.test(a.name))
      .map((a) => a.name + (/^data-(aktion|kk|q|art|oep|f|seg|tab)$/.test(a.name) ? '=' + a.value : '')).sort().join(',');
    let href = el.getAttribute('href') || '';
    if (href.startsWith('#/')) href = href.replace(/^(#\/[\w-]+)\/.+$/, '$1/*');
    else if (/^https?:/.test(href)) href = 'extern';
    const s = [el.tagName.toLowerCase(), el.id ? '#' + el.id : '', kl, da, href, el.getAttribute('type') || ''].join('|');
    if (s === sig) { liste.push(el); break; }
  }
  const el = liste[0];
  if (!el) return null;
  el.scrollIntoView({ block: 'center', behavior: 'instant' });
  el.setAttribute('data-abtast', '1');
  return true;
};
const SCHNAPPSCHUSS = () => {
  let h = 0;
  const s = document.body.innerHTML + '|' + document.documentElement.className + '|' + (document.activeElement ? document.activeElement.outerHTML.slice(0, 200) : '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return { h, url: location.href, y: Math.round(window.scrollY), x: Math.round(document.scrollingElement.scrollLeft) };
};

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true });
  const extern = new Set();
  await ctx.route((u) => !u.href.startsWith(`http://localhost:${PORT}/`), async (route) => {
    const url = route.request().url();
    if (url.startsWith('https://cdnjs.cloudflare.com/') && LEAFLET) {
      const f = path.join(LEAFLET, url.split('/').pop());
      if (fs.existsSync(f)) return route.fulfill({ status: 200, headers: { 'Content-Type': f.endsWith('.css') ? 'text/css' : 'text/javascript', 'Access-Control-Allow-Origin': '*' }, body: fs.readFileSync(f) });
    }
    if (url.startsWith('https://tile.openstreetmap.org/')) return route.fulfill({ status: 200, headers: { 'Content-Type': 'image/png' }, body: KACHEL });
    extern.add(url);
    return route.abort();
  });
  await ctx.addInitScript(() => {
    window.__lt = []; window.__cls = 0;
    try { new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push({ t: e.startTime, d: Math.round(e.duration) }))).observe({ type: 'longtask', buffered: true }); } catch (e) { /* alt */ }
    try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); } catch (e) { /* alt */ }
  });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  page.on('dialog', (d) => d.dismiss());
  const popups = [];
  ctx.on('page', (p) => { if (p !== page) { popups.push(p.url()); p.close().catch(() => {}); } });

  const befunde = [];
  const alleLinks = new Set();
  const basis = `http://localhost:${PORT}/`;
  let bereit = '';
  const oeffne = async (r) => {
    await page.goto(basis + 'manifest.webmanifest').catch(() => {});
    const merk = r.startsWith('merk+');
    await page.evaluate((m) => { try { localStorage.clear(); if (m) localStorage.setItem('wk.merkliste', JSON.stringify(['eg-kushari', 'us-chili-con-carne'])); } catch (e) { /* */ } }, merk).catch(() => {});
    await page.goto(basis + r.replace(/^merk\+/, ''), { waitUntil: 'load' });
    await page.waitForSelector(bereit, { timeout: 15000 });
    await page.waitForTimeout(700);
  };
  for (const [r, b] of ROUTEN) {
    bereit = b;
    await oeffne(r);
    const k = await page.evaluate(SAMMELN);
    k.forEach((x) => { if (x.href.startsWith('#/')) alleLinks.add(x.href); });
    const arten = [];
    const gesehen = new Set();
    for (const x of k) { if (!gesehen.has(x.sig)) { gesehen.add(x.sig); arten.push(x); } }
    console.log(`\n${r}: ${k.length} bedienbare Elemente, ${arten.length} Arten`);
    for (const x of arten) {
      if (x.href === 'extern' || /^https?:/.test(x.href)) {
        const gut = x.target === '_blank' && /noopener/.test(x.rel);
        if (!gut) befunde.push({ r, text: x.text, art: 'externer Link ohne target=_blank/noopener', href: x.href });
        continue;
      }
      await oeffne(r);
      const k0 = konsole.length;
      const da = await page.evaluate(ELEMENT, [x.sig, 'a[href], button, [role="button"], summary, [data-aktion], input, select, textarea, [tabindex="0"]']).catch(() => null);
      if (!da) { console.log(`  (nicht mehr gefunden) ${x.text}`); continue; }
      await page.waitForTimeout(250);
      const box = await page.locator('[data-abtast="1"]').boundingBox();
      await page.evaluate(() => document.querySelector('[data-abtast="1"]').removeAttribute('data-abtast'));
      const s0 = await page.evaluate(SCHNAPPSCHUSS);
      const t0 = await page.evaluate(() => { window.__cls = 0; return performance.now(); });
      if (!box) continue;
      const istFeld = /^(input|textarea|select)\|/.test(x.sig);
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(600);
      let s1 = await page.evaluate(SCHNAPPSCHUSS);
      if (JSON.stringify(s0) === JSON.stringify(s1)) { await page.waitForTimeout(1200); s1 = await page.evaluate(SCHNAPPSCHUSS); }
      const lt = await page.evaluate((t) => window.__lt.filter((e) => e.t >= t - 5), t0);
      const cls = await page.evaluate(() => window.__cls);
      const maxLt = lt.reduce((m, e) => Math.max(m, e.d), 0);
      const wirkung = JSON.stringify(s0) !== JSON.stringify(s1) || popups.length;
      popups.length = 0;
      const zeile = { r, text: x.text, sig: x.sig, wirkung: !!wirkung, maxLongtask: maxLt, cls: +cls.toFixed(3), fehler: konsole.slice(k0) };
      const schlecht = (!wirkung && !istFeld) || maxLt > 50 || cls > 0.05 || zeile.fehler.length;
      console.log(`  ${schlecht ? '!!' : 'ok'} ${x.text || x.sig}${wirkung ? '' : ' – KEINE WIRKUNG'}${maxLt > 50 ? ` – Longtask ${maxLt} ms` : ''}${cls > 0.05 ? ` – CLS ${cls.toFixed(3)}` : ''}${zeile.fehler.length ? ' – ' + zeile.fehler.join(' | ') : ''}`);
      if (schlecht) befunde.push(zeile);
    }
  }
  // Alle internen Links aufrufen (Gericht muss mit Inhalt erscheinen, nicht zurück zum Start springen)
  console.log(`\nInterne Links: ${alleLinks.size}`);
  const leer = [];
  await page.goto(basis + '#/', { waitUntil: 'load' });
  await page.waitForSelector('.karte');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const ziele = await page.$$eval('a[href^="#/g/"]', (l) => [...new Set(l.map((a) => a.getAttribute('href')))]);
  ziele.forEach((z) => alleLinks.add(z));
  for (const l of alleLinks) {
    await page.evaluate((h) => { location.hash = h; }, l);
    const ok = await page.waitForFunction((h) => location.hash === h && (h === '#/' || h === '#/merkliste' || document.querySelector('#g-spalten .block, #g-spalten .fehler-box')), l, { timeout: 8000 }).then(() => true).catch(() => false);
    if (!ok || await page.$('#g-spalten .fehler-box')) leer.push(l);
  }
  console.log(leer.length ? `  Ins Leere: ${leer.join(', ')}` : '  alle Ziele vorhanden');
  if (leer.length) befunde.push({ art: 'Links ins Leere', leer });
  console.log(`  geprüft: ${alleLinks.size} Ziele`);
  if (extern.size) console.log(`Externe Anfragen (abgefangen): ${[...extern].slice(0, 8).join(', ')}`);
  fs.mkdirSync(path.join(WURZEL, '_pruefung'), { recursive: true });
  fs.writeFileSync(path.join(WURZEL, '_pruefung', 'knoepfe.json'), JSON.stringify({ befunde, konsole }, null, 1));
  console.log(`\n${befunde.length} Auffälligkeiten, ${konsole.length} Konsolenmeldungen`);
  await browser.close();
  server.close();
})();
