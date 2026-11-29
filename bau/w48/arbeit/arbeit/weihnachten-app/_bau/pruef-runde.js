// Prüfrunde: node _bau/pruef-runde.js  – Startgewicht, Tippflächen, tote Links/Knöpfe, Konsole, Kranz-Daten
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const APP = path.resolve(__dirname, '..');
const BILDER = path.join(__dirname, 'bilder-pruef'); fs.mkdirSync(BILDER, { recursive: true });
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.musicxml': 'application/xml' };
const geladen = [];
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(APP, p);
  if (!f.startsWith(APP) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nicht da'); }
  const b = fs.readFileSync(f); const ext = path.extname(f);
  const gz = /\.(woff2|png)$/.test(ext) ? b.length : zlib.gzipSync(b, { level: 9 }).length;
  geladen.push({ p, roh: b.length, gz });
  res.writeHead(200, { 'Content-Type': TYP[ext] || 'application/octet-stream' }); res.end(b);
});
const fehler = [], ok = [];
function pruef(bed, text) { (bed ? ok : fehler).push(text); console.log(bed ? '  ok ' : 'FEHLER', text); }
const ROUTEN = ['#kranz', '#kalender', '#welt', '#welt/ursprung', '#welt/dazu', '#welt/land/DE', '#lieder', '#lieder/alle', '#lieder/stille-nacht', '#rezepte', '#rezepte/r-vanillekipferl', '#gedichte', '#gedichte/g-storm-ruprecht', '#suche'];

(async () => {
  await new Promise((r) => server.listen(0, r));
  const BASIS = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  async function seite(vp, iso) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, serviceWorkers: 'block' });
    const page = await ctx.newPage(); const log = [];
    page.on('console', (m) => { if (m.type() === 'error') log.push(m.text()); });
    page.on('pageerror', (e) => log.push('pageerror: ' + e.message));
    page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASIS)) log.push('HTTP ' + r.status() + ' ' + r.url()); });
    await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.request().resourceType() === 'image' ? r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"/>' }) : r.abort());
    await page.clock.setFixedTime(new Date(iso || '2026-11-29T10:00:00+01:00'));
    await page.addInitScript(() => { window.__offen = []; window.open = (u) => { window.__offen.push(u); return null; }; });
    return { ctx, page, log };
  }

  // 1) Startgewicht (ohne Bereichsdaten)
  {
    geladen.length = 0;
    const { ctx, page, log } = await seite({ width: 428, height: 926 });
    await page.goto(BASIS); await page.waitForTimeout(1500);
    const roh = geladen.reduce((s, x) => s + x.roh, 0), gz = geladen.reduce((s, x) => s + x.gz, 0);
    console.log('Start lädt:', geladen.map((x) => x.p + ' ' + Math.round(x.roh / 1024) + 'K').join(', '));
    pruef(roh < 300 * 1024, 'Startseite übertragen ' + Math.round(roh / 1024) + ' KB roh / ' + Math.round(gz / 1024) + ' KB gezippt (< 300 KB), ' + geladen.length + ' Dateien');
    pruef(!geladen.some((x) => /bereiche|welt|lieder|rezepte|gedichte/.test(x.p)), 'Start lädt keine Bereichsdaten');
    pruef(!log.length, 'Start ohne Konsolenfehler ' + log.join(' | '));
    await ctx.close();
  }

  // 2) Kranz-Kerzen nach Datum
  for (const [iso, n] of [['2026-11-29T09:00:00+01:00', 1], ['2026-12-06T09:00:00+01:00', 2], ['2026-12-13T09:00:00+01:00', 3], ['2026-12-20T09:00:00+01:00', 4]]) {
    const { ctx, page } = await seite({ width: 428, height: 926 }, iso);
    await page.goto(BASIS); await page.waitForTimeout(700);
    const brennt = await page.evaluate(() => document.querySelectorAll('#kranz .kerze.brennt').length);
    const status = await page.$eval('#k-status', (e) => e.textContent.trim());
    pruef(brennt === n, iso.slice(0, 10) + ': ' + brennt + ' Kerze(n) brennen (soll ' + n + ') · ' + status);
    await ctx.close();
  }

  // 3) Je Ansicht: Tippflächen, Links, Knöpfe, Konsole
  const VPS = [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }];
  const internLinks = new Set();
  for (const vp of VPS) {
    const tag = vp.width + 'x' + vp.height;
    const { ctx, page, log } = await seite(vp);
    await page.goto(BASIS); await page.waitForTimeout(800);
    for (const r of ROUTEN) {
      await page.evaluate((h) => { location.hash = h; }, r); await page.waitForTimeout(r === '#welt' && vp === VPS[0] ? 1200 : 500);
      const info = await page.evaluate(() => {
        const sichtbar = (e) => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e); return b.width > 0 && b.height > 0 && s.visibility !== 'hidden' && !e.closest('[hidden]'); };
        const els = [...document.querySelectorAll('a[href], button, input, select, summary, [role=button], [tabindex="0"]')].filter(sichtbar);
        const klein = [], innen = [], aussen = [], tot = [];
        for (const e of els) {
          const b = e.getBoundingClientRect();
          const imText = e.tagName === 'A' && e.closest('p, li.text, .fliess') && !e.classList.length; // Inline-Links im Fließtext sind ausgenommen
          if ((b.width < 44 || b.height < 44) && !imText && e.type !== 'range') klein.push([Math.round(b.width), Math.round(b.height), e.tagName + '.' + [...e.classList].join('.'), (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 24)]);
          const h = e.getAttribute('href');
          if (e.tagName === 'A') {
            if (!h || h === '#' || /^javascript:/i.test(h)) tot.push('leerer Link: ' + e.outerHTML.slice(0, 90));
            else if (h[0] === '#') innen.push(h);
            else if (/^https?:/.test(h)) { if (e.target !== '_blank') aussen.push('ohne _blank: ' + h); }
            else if (!/^(mailto:|tel:|daten\/|[\w.-]+\.(musicxml|json|xml))/.test(h)) tot.push('seltsamer Link: ' + h);
          }
        }
        const sx = document.documentElement.scrollWidth - innerWidth;
        return { klein, innen, aussen, tot, sx, n: els.length };
      });
      info.innen.forEach((h) => internLinks.add(h));
      pruef(!info.klein.length, tag + ' ' + r + ': Tippflächen ≥ 44 (' + info.n + ' Elemente) ' + (info.klein.length ? JSON.stringify(info.klein.slice(0, 8)) : ''));
      pruef(!info.tot.length && !info.aussen.length, tag + ' ' + r + ': Links ok ' + info.tot.concat(info.aussen).slice(0, 4).join(' | '));
      pruef(info.sx <= 1, tag + ' ' + r + ': kein seitliches Scrollen (' + info.sx + ')');
      if (vp === VPS[0] || /^#(kranz|kalender|welt\/land|lieder\/stille|rezepte\/r-|gedichte\/g)/.test(r)) await page.screenshot({ path: path.join(BILDER, tag + '-' + r.replace(/[#/]/g, '_') + '.png') });
    }
    pruef(!log.length, tag + ': keine Konsolenfehler ' + log.slice(0, 5).join(' | '));
    await ctx.close();
  }

  // 4) Alle internen Links einmal anspringen: Ansicht darf nicht leer / Fehler sein
  {
    const { ctx, page, log } = await seite({ width: 428, height: 926 });
    await page.goto(BASIS); await page.waitForTimeout(600);
    const leer = [];
    for (const h of internLinks) {
      await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(220);
      const z = await page.evaluate(() => {
        const v = [...document.querySelectorAll('section.ansicht')].find((s) => !s.hidden);
        const t = v ? v.innerText.trim() : '';
        return { id: v && v.id, len: t.length, fehler: /nicht gefunden|gibt es nicht|Fehler beim Laden/i.test(t) };
      });
      if (!z.id || z.len < 40 || z.fehler) leer.push(h + ' -> ' + JSON.stringify(z));
    }
    pruef(!leer.length, internLinks.size + ' interne Links führen zu Inhalt ' + leer.slice(0, 8).join(' | '));
    pruef(!log.length, 'Linkrunde ohne Konsolenfehler ' + log.slice(0, 5).join(' | '));
    await ctx.close();
  }

  // 5) Tote Knöpfe: jeden sichtbaren Knopf je Ansicht antippen, es muss etwas passieren
  {
    const { ctx, page, log } = await seite({ width: 428, height: 926 });
    await page.goto(BASIS); await page.waitForTimeout(600);
    const tot = []; let gesamt = 0;
    for (const r of ROUTEN) {
      await page.evaluate((h) => { location.hash = h; }, r); await page.waitForTimeout(500);
      const anzahl = await page.evaluate(() => [...document.querySelectorAll('section.ansicht:not([hidden]) button')].filter((e) => e.getBoundingClientRect().width > 0).length);
      for (let i = 0; i < Math.min(anzahl, 25); i++) {
        await page.evaluate((h) => { if (location.hash !== h) location.hash = h; document.querySelector('#blatt').hidden = true; }, r); await page.waitForTimeout(150);
        const erg = await page.evaluate(async (i) => {
          const k = [...document.querySelectorAll('section.ansicht:not([hidden]) button')].filter((e) => e.getBoundingClientRect().width > 0)[i];
          if (!k) return null;
          const name = (k.getAttribute('aria-label') || k.textContent || '').trim().slice(0, 30);
          if (k.disabled) return { name, ok: true };
          let m = 0; const mo = new MutationObserver((l) => { m += l.filter((x) => !(x.target.closest && x.target.closest('.schnee'))).length; });
          mo.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
          const h0 = location.hash, o0 = window.__offen.length;
          k.click(); await new Promise((r) => setTimeout(r, 450)); mo.disconnect();
          return { name, ok: m > 0 || location.hash !== h0 || window.__offen.length > o0 };
        }, i);
        if (erg) { gesamt++; if (!erg.ok) tot.push(r + ': „' + erg.name + '“'); }
      }
    }
    pruef(!tot.length, gesamt + ' Knöpfe angetippt, tote: ' + tot.join(' | '));
    pruef(!log.length, 'Knopfrunde ohne Konsolenfehler ' + log.slice(0, 5).join(' | '));
    await ctx.close();
  }

  await browser.close(); server.close();
  console.log('\nERGEBNIS: ' + ok.length + ' ok, ' + fehler.length + ' Fehler');
  fs.writeFileSync(path.join(__dirname, 'pruef-runde-ergebnis.txt'), ok.map((x) => 'ok  ' + x).concat(fehler.map((x) => 'FEHLER ' + x)).join('\n') + '\n');
})();
