// Gegenprüfung (adversarial) zusätzlich zu bau-werkzeug/pruefe.js.
// Aufruf: node gegenpruefung.js http://127.0.0.1:8765/ <bildordner>
// Prüft: ALLE Tippflächen (auch Bildunterschrift + Quellenlisten, inkl. unsichtbar vergrößerter Trefferfläche),
// Foto-Ersatz wenn Wikimedia nicht lädt, Startgewicht, Wusstest-Knopf, Links zu anderen Fanseiten, Verfügbarkeits-Links.
const { chromium } = require('playwright');
const BASIS = process.argv[2], BILD = process.argv[3];
const THEMEN = ['garfield', 'alf', 'achtziger'];
const FORMATE = [[428, 926, 'hoch'], [926, 428, 'quer'], [760, 1000, 'falt']];
const fehler = [], hinweise = [];
const f = t => { fehler.push(t); console.log('FEHLER', t); };
const h = t => { hinweise.push(t); console.log('HINWEIS', t); };

async function kleine(page) {
  return page.evaluate(() => {
    const out = [];
    const px = v => parseFloat(v) || 0;
    document.querySelectorAll('a[href], button, summary, input, select').forEach(e => {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (getComputedStyle(e).visibility === 'hidden') return;
      let w = r.width, hh = r.height;
      const a = getComputedStyle(e, '::after');
      if (a.content && a.content !== 'none' && a.position === 'absolute') {
        // unsichtbar vergrößerte Trefferfläche
        w = Math.max(w, r.width - px(a.left) - px(a.right));
        hh = Math.max(hh, r.height - px(a.top) - px(a.bottom));
      }
      if (hh < 43.5 || w < 43.5) {
        const wo = e.closest('figcaption') ? 'Bildunterschrift' : e.closest('details.quellen') ? 'Quellenliste' : e.closest('.quellen-liste') ? 'Quellen-Seite' : 'sonst';
        out.push(wo + ': ' + (e.tagName + '.' + (e.className || '')).slice(0, 30) + ' ' + Math.round(w) + 'x' + Math.round(hh) + ' "' + (e.textContent || '').trim().slice(0, 18) + '"');
      }
    });
    return out;
  });
}

(async () => {
  const browser = await chromium.launch();
  for (const th of THEMEN) {
    for (const [w, hgt, name] of FORMATE) {
      const ctx = await browser.newContext({ viewport: { width: w, height: hgt }, deviceScaleFactor: 1, hasTouch: true, isMobile: name !== 'quer' });
      const page = await ctx.newPage();
      const konsole = [];
      let bytes = 0;
      page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) konsole.push(m.text()); });
      page.on('pageerror', e => konsole.push('pageerror ' + e.message));
      page.on('response', async r => { if (r.url().startsWith(BASIS)) { try { bytes += (await r.body()).length; } catch (e) {} } });
      await page.goto(BASIS + th + '/', { waitUntil: 'networkidle' });
      if (name === 'hoch') h(`${th}: Start lädt ${Math.round(bytes / 1024)} KB (ohne Fotos)`);
      // Wusstest du – Noch eins
      const t1 = await page.$eval('.wusst-text, [data-act="wk"]', e => (e.closest('section,div') || e).textContent).catch(() => '');
      await page.click('[data-act="wk"]').catch(() => f(`${th} ${name}: Noch-eins-Knopf fehlt`));
      await page.waitForTimeout(150);
      const t2 = await page.$eval('[data-act="wk"]', e => (e.closest('section,div') || e).textContent).catch(() => '');
      if (t1 && t1 === t2) h(`${th} ${name}: „Noch eins“ zeigte denselben Text (Zufall möglich)`);
      // Links zu den anderen Fanseiten
      const fremd = await page.$$eval('a[href^="../"]', a => a.map(x => x.getAttribute('href')));
      for (const u of new Set(fremd)) {
        const r = await page.request.get(new URL(u, BASIS + th + '/').href);
        if (!r.ok()) f(`${th}: Fanseiten-Link ${u} -> ${r.status()}`);
      }
      // alle Bereiche durchgehen: Tippflächen + Foto-Ersatz
      const kacheln = await page.$$eval('.kachel', a => a.map(x => x.getAttribute('href')));
      const klein = new Set();
      for (const k of [null, ...kacheln]) {
        if (k) {
          await page.evaluate(hh => { location.hash = hh; }, k);
          await page.waitForFunction(() => !document.getElementById('laedt'), null, { timeout: 5000 }).catch(() => f(`${th} ${name}: ${k} lädt nicht`));
          await page.waitForTimeout(80);
        }
        // alles aufklappen, damit auch Quellenlisten gemessen werden
        await page.$$eval('details', d => d.forEach(x => { x.open = true; }));
        (await kleine(page)).forEach(x => klein.add(x));
        if (name === 'hoch' && k) {
          await page.waitForTimeout(600);
          const kaputt = await page.$$eval('figure.bild img', im => im.filter(i => {
            const fig = i.closest('figure');
            const ersatz = fig.querySelector('.ersatz');
            const sichtbar = ersatz && getComputedStyle(ersatz).display !== 'none' && ersatz.getBoundingClientRect().height > 0;
            return i.complete && i.naturalWidth === 0 && !sichtbar && getComputedStyle(i).display !== 'none';
          }).length);
          if (kaputt) f(`${th}: ${kaputt} kaputte Fotos ohne Ersatz-Symbol in ${k}`);
        }
      }
      if (klein.size) {
        const arr = [...klein];
        const gruppen = {};
        arr.forEach(x => { const g = x.split(':')[0]; gruppen[g] = (gruppen[g] || 0) + 1; });
        f(`${th} ${name}: ${arr.length} kleine Tippflächen ${JSON.stringify(gruppen)} z. B. ${arr.slice(0, 3).join(' | ')}`);
      }
      if (th === 'achtziger') {
        await page.evaluate(() => { location.hash = '#/b/serien'; });
        await page.waitForSelector('.serie', { state: 'attached' });
        const pr = await page.$$eval('a[href*="justwatch"]', a => a.map(x => x.href));
        const direkt = pr.filter(u => /\/de\/Serie\//.test(u));
        if (direkt.length) f(`achtziger: ${direkt.length} direkte JustWatch-Links übrig`);
        if (name === 'hoch') h(`achtziger: ${pr.length} Verfügbarkeits-Links, alle als Suche`);
      }
      const ohneRel = await page.$$eval('a[target="_blank"]', a => a.filter(x => !/noopener/.test(x.rel)).length);
      if (ohneRel) f(`${th}: ${ohneRel} Links ohne rel=noopener`);
      if (konsole.length) f(`${th} ${name}: Konsole ${[...new Set(konsole)].slice(0, 4).join(' | ')}`);
      if (name === 'hoch' && th !== 'achtziger') {
        await page.evaluate(() => { location.hash = '#/b/ueber'; });
        await page.waitForTimeout(300);
        const txt = await page.evaluate(() => document.body.innerText);
        if (!/offline/i.test(txt)) h(`${th}: „Über diese Seite“ erwähnt Offline nicht (oder Bereich heißt anders)`);
      }
      await ctx.close();
    }
  }
  await browser.close();
  console.log(`\nHINWEISE ${hinweise.length}, FEHLER ${fehler.length}`);
  console.log(fehler.length ? 'NICHT OK' : 'ALLES OK');
})().catch(e => { console.error(e); process.exit(1); });
