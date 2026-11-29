// Prüfung Buchlook (unabhängig von test-c): node pruefen/pruef-d.cjs
// Je Format und Seite: Werkzeugleiste ganz im Bild (1 Tipp), Tippflächen >= 44 px (Fließtext-Links getrennt),
// Kontrast Text/Hintergrund (WCAG: 4,5 bzw. 3 für große Schrift), unten nichts von der Leiste verdeckt,
// waagrechter Überlauf, Konsolenfehler. Dazu Offline-Lauf mit Service Worker.
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app');
const typ = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, a) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const p = path.join(APP, f);
  fs.readFile(p, (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { 'content-type': typ[path.extname(p)] || 'application/octet-stream' }); a.end(d); }); }).listen(0);
const U = 'http://127.0.0.1:' + srv.address().port + '/';
const SEITEN = [['start', '#/', '.heute'], ['kapitel', '#/k/kueche', '.kapkopf'], ['karte', '#/n/kueche/k01', '.schritte'], ['fingerweg', '#/n/experimente/fw01', '.fw-karte'],
  ['vorsicht', '#/n/lieblinge/churros', '.k-kopf'], ['finder', '#/finder', '#ffq'], ['rechner', '#/rechner/k01', '#reerg strong'], ['kombinator', '#/kombinator', '#kbchips .chip'],
  ['suche', '#/suche', '#suchfeld'], ['merk', '#/merk', '.seite'], ['not', '#/k/not', '.erz'], ['cookies', '#/k/cookies', '.kapkopf'], ['experimente', '#/k/experimente', '.kapkopf']];
const nurFehler = process.argv.includes('--kurz');
(async () => {
  const b = await chromium.launch(); let ok = true; const bericht = [];
  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await ctx.route(/upload\.wikimedia\.org/, r => r.fulfill({ status: 200, contentType: 'image/png', body: fs.readFileSync(path.join(APP, 'icon-192.png')) }));
    const p = await ctx.newPage(), fehler = [];
    p.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); }); p.on('pageerror', e => fehler.push(e.message));
    await p.goto(U); await p.waitForSelector('.heute');
    // eine Merkung, damit die Merkliste und der Zähler etwas zeigen
    await p.evaluate(() => { location.hash = '#/n/kueche/k01'; }); await p.waitForSelector('.karte .merk');
    if ((await p.locator('.karte .merk').getAttribute('aria-pressed')) !== 'true') await p.locator('.karte .merk').tap();
    for (const [name, hash, sel] of SEITEN) {
      await p.evaluate(h => { location.hash = h; }, hash); await p.waitForSelector(sel, { timeout: 6000 }); await p.waitForTimeout(250);
      const r = await p.evaluate(() => {
        const sichtbar = e => { const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
        const rgb = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; };
        const lum = c => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
        const hg = e => { let stapel = []; for (let x = e; x; x = x.parentElement) { const c = rgb(getComputedStyle(x).backgroundColor); if (c && c[3] > 0) { stapel.push(c); if (c[3] >= 1) break; } }
          let erg = [255, 255, 255]; for (let i = stapel.length - 1; i >= 0; i--) { const c = stapel[i]; erg = [0, 1, 2].map(j => c[j] * c[3] + erg[j] * (1 - c[3])); } return erg; };
        // 1. Werkzeugleiste
        const ms = [...document.querySelectorAll('.messer a')];
        const leiste = ms.length === 6 && ms.every(a => { const r = a.getBoundingClientRect(); return sichtbar(a) && r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1 && r.width >= 44 && r.height >= 44; });
        // 2. Tippflächen
        const klein = [], fliess = [];
        document.querySelectorAll('a[href], button, summary, input:not([type=hidden]), select, textarea, [role=button]').forEach(e => {
          if (!sichtbar(e)) return; const r = e.getBoundingClientRect(); if (r.width >= 44 && r.height >= 44) return;
          if (e.closest('.messer')) return;
          const im = getComputedStyle(e).display === 'inline' && e.parentElement && /^(P|LI|FIGCAPTION|DD|SPAN|SMALL|B|EM)$/.test(e.parentElement.tagName) && e.parentElement.textContent.trim().length > e.textContent.trim().length + 3;
          (im ? fliess : klein).push((e.className || e.tagName).toString().slice(0, 24) + ':' + e.textContent.trim().slice(0, 16) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
        });
        // 3. Kontrast
        const kon = [];
        const geh = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const gesehen = new Set();
        for (let t = geh.nextNode(); t; t = geh.nextNode()) {
          if (!t.textContent.trim()) continue; const e = t.parentElement; if (!e || gesehen.has(e) || !sichtbar(e)) continue; gesehen.add(e);
          if (e.closest('svg, [aria-hidden=true], .lade')) continue;
          const s = getComputedStyle(e); if (parseFloat(s.opacity) === 0) continue;
          const fg = rgb(s.color); if (!fg) continue; const bg = hg(e);
          const fgm = [0, 1, 2].map(j => fg[j] * fg[3] + bg[j] * (1 - fg[3]));
          const L1 = lum(fgm), L2 = lum(bg), k = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
          const gr = parseFloat(s.fontSize), gross = gr >= 24 || (gr >= 18.6 && parseInt(s.fontWeight) >= 700);
          if (k < (gross ? 3 : 4.5)) kon.push(e.tagName + '.' + (e.className || '').toString().slice(0, 18) + ' "' + t.textContent.trim().slice(0, 18) + '" ' + k.toFixed(2) + ' ' + s.color + ' auf rgb(' + bg.map(Math.round) + ') ' + gr + 'px');
        }
        // 4. Unten: ganz runterscrollen, letztes Element nicht von der Leiste verdeckt
        return { leiste, klein, fliess, kon, ueber: document.documentElement.scrollWidth - innerWidth };
      });
      await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(150);
      const unten = await p.evaluate(() => {
        const sp = document.querySelector('.appfuss .spende'); if (!sp) return 'kein Fuß';
        const r = sp.getBoundingClientRect(), m = document.getElementById('messer').getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.bottom - 4; const e = document.elementFromPoint(x, y);
        return (e && sp.contains(e)) ? '' : 'Fuß verdeckt (' + Math.round(r.bottom) + ' / Leiste ' + Math.round(m.top) + ')';
      });
      const f = [];
      if (!r.leiste) f.push('Werkzeugleiste nicht ganz im Bild');
      if (r.klein.length) f.push('klein: ' + r.klein.slice(0, 6).join(' | ') + (r.klein.length > 6 ? ' (+' + (r.klein.length - 6) + ')' : ''));
      if (r.kon.length) f.push('Kontrast: ' + r.kon.slice(0, 6).join(' | ') + (r.kon.length > 6 ? ' (+' + (r.kon.length - 6) + ')' : ''));
      if (r.ueber > 1) f.push('waagrechter Überlauf ' + r.ueber);
      if (unten) f.push(unten);
      if (f.length) ok = false;
      bericht.push(vp.width + 'x' + vp.height + ' ' + name + ': ' + (f.length ? 'FEHL ' + f.join(' ;; ') : 'ok') + (r.fliess.length && !nurFehler ? '  [Fließtext-Links <44: ' + r.fliess.length + ']' : ''));
    }
    if (fehler.length) { ok = false; bericht.push(vp.width + ' Konsole: ' + fehler.slice(0, 5).join(' | ')); }
    await ctx.close();
  }
  // Offline mit Service Worker (localhost gilt als sicher; die App registriert selbst nur unter https)
  {
    const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    const p = await ctx.newPage(), fehler = [];
    p.on('pageerror', e => fehler.push(e.message));
    await p.goto(U); await p.waitForSelector('.heute');
    await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; });
    await p.reload(); await p.waitForSelector('.heute');
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 5000 });
    for (const h of ['#/k/kueche', '#/n/kueche/k01', '#/finder', '#/rechner/k01']) { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(700); }
    await ctx.setOffline(true);
    const o = [];
    await p.evaluate(() => { location.hash = '#/'; }); await p.reload(); try { await p.waitForSelector('.heute', { timeout: 5000 }); o.push('Start ok'); } catch (e) { o.push('FEHL Start offline'); }
    for (const [h, sel] of [['#/n/kueche/k01', '.schritte'], ['#/finder', '#ffq'], ['#/rechner/k01', '#reerg strong'], ['#/k/zweck', '.fehler, .kapkopf'], ['#/kombinator', '.fehler, #kbchips'], ['#/suche', '#suchfeld']]) {
      await p.evaluate(x => { location.hash = x; }, h);
      try { await p.waitForSelector(sel, { timeout: 5000 }); const t = await p.evaluate(() => document.querySelector('main').textContent.trim().slice(0, 60)); o.push(h + ' ok (' + t.replace(/\s+/g, ' ') + ')'); }
      catch (e) { o.push('FEHL ' + h + ': ' + (await p.evaluate(() => document.querySelector('main').textContent.trim().slice(0, 80))).replace(/\s+/g, ' ')); }
    }
    // Suchen offline: Eingabe tippen, gibt es Treffer oder eine ehrliche Meldung?
    try { await p.locator('#suchfeld').fill('Kaffee'); await p.waitForTimeout(800); o.push('Suche offline: ' + (await p.evaluate(() => document.querySelector('main').textContent.replace(/\s+/g, ' ').slice(0, 120)))); } catch (e) { o.push('Suche offline nicht prüfbar'); }
    if (fehler.length) o.push('Fehler: ' + fehler.join(' | '));
    if (o.some(x => x.startsWith('FEHL'))) ok = false;
    bericht.push('OFFLINE: ' + o.join('\n  '));
    await ctx.close();
  }
  await b.close(); srv.close();
  bericht.forEach(x => { if (!nurFehler || /FEHL|Konsole|OFFLINE/.test(x)) console.log(x); });
  console.log(ok ? 'ALLES OK' : 'ES GIBT BEFUNDE'); process.exit(ok ? 0 : 1);
})();
