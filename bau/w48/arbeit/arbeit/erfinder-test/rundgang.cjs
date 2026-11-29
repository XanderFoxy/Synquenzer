// Erfinder-Check: (1) alle inneren Links (Breitensuche über alle Akten/Personen) – landet jeder auf seiner Seite?
// (2) Knöpfe auf Musterseiten antippen – tun sie etwas? (3) Unterbrechung: Ansicht + Scrollstelle bleiben. (4) Long Tasks 4×.
// Aufruf: NODE_PATH=/opt/node-tools/node_modules node rundgang.cjs [basis] [hoch|quer|falt]
const { chromium } = require('playwright');
const fs = require('fs');
const BASIS = process.argv[2] || 'http://127.0.0.1:8784/';
const FORM = process.argv[3] || 'hoch';
const VP = { hoch: { width: 428, height: 926 }, quer: { width: 926, height: 428 }, falt: { width: 760, height: 1000 } }[FORM];
const ok = [], fail = []; const pruef = (b, t, x = '') => (b ? ok : fail).push(t + (x ? ' [' + x + ']' : ''));

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: VP, hasTouch: true, isMobile: true, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] });
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', (e) => fehler.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
  await p.goto(BASIS + '#/'); await p.waitForSelector('.karte');

  // (1) Links: hash setzen und prüfen, ob die Seite passt (unbekannt → App fällt still auf Start zurück)
  const offen = ['#/'], gesehen = new Set(offen), tot = [];
  let n = 0;
  while (offen.length) {
    const h = offen.shift(); n++;
    await p.evaluate((h) => { location.hash = h; }, h);
    await p.waitForFunction((h) => (location.hash || '#/') === h && !document.querySelector('.lade-schale'), h, { timeout: 5000 }).catch(() => {});
    await p.waitForTimeout(60);
    const info = await p.evaluate(() => ({
      start: !!document.querySelector('.held'), h1: document.querySelector('#ansicht h1')?.textContent.trim().slice(0, 50) || '',
      links: [...document.querySelectorAll('a[href^="#/"]')].map((a) => a.getAttribute('href')),
      leer: [...document.querySelectorAll('a[href]')].filter((a) => !a.getAttribute('href') || a.getAttribute('href') === '#').length,
      extern: [...document.querySelectorAll('a[href^="http"]')].filter((a) => a.target !== '_blank' || !/noopener/.test(a.rel)).length,
    }));
    if (h !== '#/' && info.start) tot.push(h);
    if (info.leer) tot.push(h + ' (leerer Link)');
    if (info.extern) tot.push(h + ` (${info.extern} externe Links ohne neuen Tab/noopener)`);
    for (const l of info.links) if (!gesehen.has(l)) { gesehen.add(l); offen.push(l); }
  }
  pruef(tot.length === 0, `Links: ${n} Seiten erreicht, keine ins Leere`, tot.slice(0, 10).join(' | '));

  // (2) Knöpfe auf Musterseiten
  const SEL = 'button:not([disabled]), [role="button"], summary';
  const muster = ['#/', '#/akte/gluehbirne', '#/akte/telefon', '#/bereich/licht', '#/personen', '#/person/thomas-alva-edison', '#/info'];
  const knoepfe = [];
  for (const r of muster) {
    await p.goto('about:blank'); await p.goto(BASIS + r); await p.waitForTimeout(500);
    const anzahl = await p.evaluate((SEL) => [...document.querySelectorAll(SEL)].filter((e) => { const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0; }).length, SEL);
    for (let i = 0; i < anzahl; i++) {
      await p.goto('about:blank'); await p.goto(BASIS + r); await p.waitForTimeout(450);
      const inf = await p.evaluate(({ SEL, i }) => { const e = [...document.querySelectorAll(SEL)].filter((e) => { const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0; })[i]; if (!e) return null; e.setAttribute('data-rg', '1'); const q = e.getBoundingClientRect(); return { text: (e.getAttribute('aria-label') || e.textContent).replace(/\s+/g, ' ').trim().slice(0, 40), w: Math.round(q.width), h: Math.round(q.height) }; }, { SEL, i });
      if (!inf) continue;
      const vor = await p.evaluate(() => ({ html: document.body.innerHTML, hash: location.hash, y: scrollY }));
      const dl = p.waitForEvent('download', { timeout: 700 }).then(() => 'Download').catch(() => '');
      let art = '';
      try { await p.locator('[data-rg]').tap({ timeout: 2000 }); } catch (e) { art = 'NICHT TIPPBAR'; }
      await p.waitForTimeout(500);
      const nach = await p.evaluate(() => ({ html: document.body.innerHTML, hash: location.hash, y: scrollY, ab: (() => { try { return navigator.clipboard ? 'ja' : ''; } catch { return ''; } })() }));
      const z = (await dl);
      if (!art) { const t = []; if (nach.hash !== vor.hash) t.push('Adresse'); if (Math.abs(nach.y - vor.y) > 20) t.push('Scroll'); if (!t.length && nach.html !== vor.html) t.push('Anzeige'); if (z) t.push(z); art = t.join(', ') || 'NICHTS'; }
      knoepfe.push({ seite: r, ...inf, art });
    }
  }
  const nichts = knoepfe.filter((k) => /NICHTS|NICHT TIPPBAR/.test(k.art));
  const klein = knoepfe.filter((k) => k.w < 44 || k.h < 44);
  pruef(nichts.length === 0, `Knöpfe: ${knoepfe.length} geprüft, alle mit Wirkung`, nichts.map((k) => k.seite + ' ' + k.text + ' → ' + k.art).join(' | '));
  pruef(klein.length === 0, 'Knöpfe: Tippfläche ≥ 44 px', klein.map((k) => `${k.seite} ${k.text} ${k.w}×${k.h}`).join(' | '));

  // (3) Unterbrechung: Akte offen, weit gescrollt → verdeckt/wieder da → selbe Ansicht + Scrollstelle; Suche bleibt
  await p.goto(BASIS + '#/akte/gluehbirne'); await p.waitForTimeout(500);
  await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(200);
  const y0 = await p.evaluate(() => scrollY);
  await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { get: () => 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); });
  await p.waitForTimeout(300);
  await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { get: () => 'visible', configurable: true }); window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); document.dispatchEvent(new Event('visibilitychange')); });
  await p.waitForTimeout(300);
  const st = await p.evaluate(() => ({ hash: location.hash, y: scrollY }));
  pruef(st.hash === '#/akte/gluehbirne' && Math.abs(st.y - y0) < 5, 'Unterbrechung: Akte + Scrollstelle bleiben', JSON.stringify(st));
  await p.goto(BASIS + '#/'); await p.waitForSelector('#q');
  await p.locator('#q').fill('Tesla'); await p.waitForTimeout(600);
  const treffer = await p.locator('#start-inhalt .karte').count();
  await p.locator('#start-inhalt .karte').first().tap(); await p.waitForTimeout(400);
  await p.goBack(); await p.waitForTimeout(500);
  const qWert = await p.locator('#q').inputValue();
  pruef(treffer > 0 && qWert === 'Tesla', 'Suche: Treffer, und nach Zurück steht die Suche noch', `${treffer} Treffer, Feld „${qWert}“`);
  pruef(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'kein Quer-Scroll');

  // (4) Long Tasks beim Tippen (4× gedrosselt)
  const cdp = await ctx.newCDPSession(p);
  await p.goto('about:blank'); await p.goto(BASIS + '#/'); await p.waitForSelector('.karte'); await p.waitForTimeout(500);
  await p.evaluate(() => { window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask' }); });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const mess = {};
  const m = async (name, fn) => { await p.evaluate(() => { window.__lt.length = 0; }); await fn(); await p.waitForTimeout(700); mess[name] = await p.evaluate(() => [...window.__lt]); };
  await m('Ampel-Filter', () => p.locator('[data-ampel="mythos"]').tap());
  await m('Akte öffnen', () => p.locator('#ansicht a[href^="#/akte/"]').first().tap());
  await m('Zurück', () => p.goBack());
  await m('Suche tippen (3 Zeichen, Volltext laden)', () => p.locator('#q').type('Dam', { delay: 80 }));
  await m('Personen', () => p.locator('.leiste-unten a[data-tab="personen"]').tap());
  await m('So geprüft', () => p.locator('.leiste-unten a[data-tab="info"]').tap());
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });

  pruef(fehler.length === 0, 'keine Konsolenfehler', fehler.slice(0, 5).join(' | '));
  fs.writeFileSync(__dirname + `/rundgang-${FORM}.json`, JSON.stringify({ knoepfe, tot, mess }, null, 1));
  console.log(JSON.stringify({ form: FORM, ok: ok.length, fail, mess }, null, 1)); for (const o of ok) console.log('ok:', o);
  await b.close(); process.exit(fail.length ? 1 : 0);
})();
