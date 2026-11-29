// Kurze Prüfung aller Fanseiten. Aufruf: node pruefe.js <basis-url> <bilderordner> [thema ...]
const { chromium } = require('playwright');
const BASIS = process.argv[2], BILD = process.argv[3];
const THEMEN = process.argv.slice(4).length ? process.argv.slice(4) : ['garfield', 'alf', 'achtziger', 'bimbambino', 'bohlen', 'alphaville'];
const FORMATE = [[428, 926, 'hoch'], [926, 428, 'quer'], [760, 1000, 'falt']];
const SUCHE = { garfield: 'Lasagne', alf: 'Tommi Piper', achtziger: 'Knight Rider', bimbambino: 'Bobobobs', bohlen: 'Cheri Cheri Lady', alphaville: 'Big in Japan' };
// Musikseiten (29.11.): je 5 Stichproben-Lieder müssen über die große Suche gefunden werden (Titel im Treffer)
const LIEDER = { bohlen: ['Cheri Cheri Lady', 'Brother Louie', 'Sorry Little Sarah', 'Midnight Lady', 'You Can Win If You Want'],
  alphaville: ['Big in Japan', 'Forever Young', 'Sounds Like a Melody', 'Dance with Me', 'Jerusalem'] };
const MUSIK = { bohlen: ['diskografie', 'auftritte'], alphaville: ['diskografie', 'konzerte'] };
const fremd = [];  // gesperrte Fremdadressen (in der Prüfumgebung nicht erreichbar) – nur gezählt
const fehler = [];
function f(t) { fehler.push(t); console.log('FEHLER', t); }
(async () => {
  const browser = await chromium.launch();
  for (const th of THEMEN) {
    for (const [w, h, name] of FORMATE) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: name !== 'quer' });
      const page = await ctx.newPage();
      const konsole = [];
      page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) konsole.push(m.text()); });
      page.on('pageerror', e => konsole.push('pageerror ' + e.message + ' @ ' + String(e.stack || '').split('\n').slice(1, 3).join(' ').trim()));
      page.on('requestfailed', r => { if (/^https?:\/\/127\.0\.0\.1/.test(r.url())) konsole.push('requestfailed ' + r.url()); else fremd.push(r.url()); });
      page.on('response', r => { if (r.status() >= 400 && !/wikimedia\.org/.test(r.url())) konsole.push('HTTP ' + r.status() + ' ' + r.url()); });
      await page.goto(BASIS + th + '/', { waitUntil: 'networkidle' });
      const ueber = async (wo) => {
        const o = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
        if (o[0] > o[1] + 1) f(`${th} ${name} ${wo}: waagrecht zu breit ${o[0]} > ${o[1]}`);
      };
      const klein = async (wo) => {
        const k = await page.evaluate(() => {
          const out = [];
          document.querySelectorAll('a, button, summary, input').forEach(e => {
            const r = e.getBoundingClientRect();
            if (!r.width || !r.height) return;
            if (e.closest('figcaption, details.quellen ul, .quellen-liste, .unsichtbar')) return;
            if (r.height < 43.5 || r.width < 43.5) out.push((e.className || e.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + (e.textContent || '').trim().slice(0, 20));
          });
          return out;
        });
        if (k.length) f(`${th} ${name} ${wo}: kleine Tippflächen ${k.slice(0, 5).join(' | ')} (${k.length})`);
      };
      await ueber('start'); await klein('start');
      await page.waitForTimeout(350); await page.screenshot({ path: `${BILD}/${th}-${name}-start.png` });
      await page.click('[data-act="wk"]');
      const kacheln = await page.$$eval('.kachel', a => a.map(x => x.getAttribute('href')));
      if (kacheln.length < 2) f(`${th}: zu wenige Kacheln`);
      for (const [i, k] of kacheln.entries()) {
        await page.evaluate(hh => { location.hash = hh; }, k);
        await page.waitForFunction(() => !document.getElementById('laedt'), null, { timeout: 5000 }).catch(() => f(`${th} ${name}: ${k} lädt nicht`));
        const bl = await page.$$eval('main .block', x => x.length);
        if (!bl) f(`${th} ${name}: ${k} leer`);
        await ueber(k);
        if (name === 'hoch' || i === 0) await klein(k);
        if (name === 'hoch' && (i < 3 || /spiele|serien|deutschland|sehen|quellen/.test(k))) {
          await page.waitForTimeout(350); await page.screenshot({ path: `${BILD}/${th}-${name}-${k.replace(/[#\/?=&]+/g, '_')}.png` });
        }
      }
      if (th !== 'achtziger') {
        await page.evaluate(() => { location.hash = '#/b/zeitleiste'; });
        await page.waitForSelector('.zl-spur .karte');
        const dek = await page.$$('.zl-dekaden button');
        if (dek.length > 2) {
          await dek[2].click(); await page.waitForTimeout(700);
          const sl = await page.$eval('.zl-spur', s => s.scrollLeft);
          if (sl < 50) f(`${th} ${name}: Jahrzehnt-Knopf scrollt nicht`);
        }
        await page.click('[data-act="zl"][data-r="1"]');
        if (name !== 'quer') await page.waitForTimeout(350); await page.screenshot({ path: `${BILD}/${th}-${name}-zeitleiste.png` });
      }
      const auf = await page.$('.mehr-knopf');
      if (auf) await auf.click();
      let m;
      if (MUSIK[th]) {
        await page.evaluate(z => { location.hash = z; }, '#/b/' + MUSIK[th][0]);
        await page.waitForSelector('.kat-liste li .kz');
        await page.click('.kat-liste li:first-child .kz');
        m = await page.$('.kat-liste li:first-child .merk');
      } else {
      await page.evaluate(z => { location.hash = z; }, th === 'achtziger' || th === 'bimbambino' ? '#/b/serien' : th === 'alf' ? '#/b/besetzung' : '#/b/figuren');
      await page.waitForFunction(() => !document.getElementById('laedt') && document.querySelector('.merk'));
      m = await page.$('.raster .merk, .serien-raster .merk, .zl-spur .merk');
      }
      if (m) await m.click();
      await page.click('.leiste a[data-nav="merken"]');
      await page.waitForTimeout(200);
      const gm = await page.$$eval('.treffer li', x => x.length);
      if (m && gm < 1) f(`${th} ${name}: Merken klappt nicht`);
      await page.click('.leiste a[data-nav="suche"]');
      await page.fill('#such-feld', SUCHE[th]);
      await page.waitForFunction(() => document.querySelectorAll('#such-liste a').length > 0, null, { timeout: 6000 }).catch(() => f(`${th} ${name}: Suche ohne Treffer`));
      const tz = await page.$eval('#such-info', e => e.textContent);
      if (name === 'hoch') { console.log(`${th}: Suche "${SUCHE[th]}" -> ${tz}`); await page.waitForTimeout(350); await page.screenshot({ path: `${BILD}/${th}-${name}-suche.png` }); }
      const first = await page.$('#such-liste a');
      if (first) {
        await first.click();
        await page.waitForSelector('.markiert', { timeout: 5000 }).catch(() => f(`${th} ${name}: Treffer nicht angesprungen`));
        if (name === 'hoch') await page.waitForTimeout(350); await page.screenshot({ path: `${BILD}/${th}-${name}-treffer.png` });
      }
      if (LIEDER[th]) {
        await page.click('.leiste a[data-nav="suche"]');
        const gef = [];
        for (const lied of LIEDER[th]) {
          await page.fill('#such-feld', lied);
          const ok = await page.waitForFunction(l => {
            const n = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
            return Array.from(document.querySelectorAll('#such-liste a b')).some(b => n(b.textContent).indexOf(n(l)) >= 0);
          }, lied, { timeout: 6000 }).then(() => true).catch(() => false);
          if (!ok) f(`${th} ${name}: Suche findet das Lied "${lied}" nicht`);
          else gef.push(lied + ' (' + (await page.$eval('#such-info', e => e.textContent)) + ')');
        }
        if (name === 'hoch') console.log(`${th}: Lieder gefunden ${gef.length}/5: ${gef.join(', ')}`);
        // Treffer -> Katalog-Eintrag aufgeklappt und markiert
        await page.fill('#such-feld', LIEDER[th][1]);
        await page.waitForSelector('#such-liste a');
        await page.click('#such-liste a');
        await page.waitForSelector('.kat-liste li.offen.markiert, .kat-liste li.markiert', { timeout: 5000 }).catch(() => f(`${th} ${name}: Lied-Treffer nicht im Katalog angesprungen`));
        const lk = await page.$$eval('.kat-liste li.offen .kz-links a', x => x.map(a => a.textContent.trim()));
        if (name === 'hoch') { console.log(`${th}: Knöpfe im Eintrag: ${lk.join(' | ')}`); await page.waitForTimeout(300); await page.screenshot({ path: `${BILD}/${th}-${name}-lied.png` }); }
        if (!lk.some(t => /kaufen|im store/i.test(t))) f(`${th} ${name}: Kauf-Link fehlt im Eintrag`);
        // Filter Art = Singles: Zahl im Knopf = Zahl der Treffer
        await page.evaluate(z => { location.hash = z; }, '#/b/' + MUSIK[th][0]);
        await page.waitForSelector('.kat-liste li');
        await page.click('[data-act="kf"][data-k="a"][data-w="single"]');
        await page.waitForTimeout(150);
        const soll = await page.$eval('[data-act="kf"][data-k="a"][data-w="single"] i', e => +e.textContent.replace(/\D/g, ''));
        const ist = await page.$eval('[data-kzahl]', e => +e.textContent.replace(/\./g, '').match(/\d+/)[0]);
        if (!soll || soll !== ist) f(`${th} ${name}: Filter Singles ${ist} statt ${soll}`);
        // Karte der Auftritte
        await page.evaluate(z => { location.hash = z; }, '#/b/' + MUSIK[th][1]);
        await page.waitForSelector('[data-act="kansicht"][data-w="karte"]');
        await page.click('[data-act="kansicht"][data-w="karte"]');
        await page.waitForSelector('.kat-karte svg', { timeout: 4000 }).catch(() => f(`${th} ${name}: Karte erscheint nicht`));
        await ueber('karte'); if (name === 'hoch') await klein('karte');
        if (name !== 'quer') { await page.$eval('.kat-karte', e => e.scrollIntoView({ block: 'start' })); await page.waitForTimeout(300); await page.screenshot({ path: `${BILD}/${th}-${name}-karte.png` }); }
        if (name === 'hoch') console.log(`${th}: Singles ${ist}, Karte ok`);
      }
      if (th === 'achtziger') {
        await page.evaluate(() => { location.hash = '#/b/serien?v=gratis'; });
        await page.waitForSelector('.serie', { state: 'attached' });
        await page.waitForTimeout(100);
        const sicht = await page.$$eval('.serie:not([hidden])', x => x.length);
        const soll = await page.$eval('[data-k="v"][data-w="gratis"] i', e => +e.textContent);
        if (sicht !== soll) f(`achtziger ${name}: Filter gratis ${sicht} statt ${soll}`);
        await page.click('[data-k="g"][data-w="Zeichentrick"]');
        const z2 = await page.$$eval('.serie:not([hidden])', x => x.length);
        await page.click('[data-k="v"][data-w="nicht"]');
        const leer = await page.$eval('#s-leer', e => !e.hidden);
        if (!leer) f('achtziger: Leer-Hinweis fehlt');
        await page.click('[data-act="sreset"]');
        await page.fill('[data-act="sfilter"]', 'pumuckl');
        const z3 = await page.$$eval('.serie:not([hidden])', x => x.length);
        if (z3 < 1) f('achtziger: lokale Suche findet Pumuckl nicht');
        if (name === 'hoch') console.log(`achtziger: gratis=${sicht}, +Zeichentrick=${z2}, pumuckl=${z3}, hash=${await page.evaluate(() => location.hash)}`);
        await page.fill('[data-act="sfilter"]', '');
        await page.click('#a-alf .mehr-knopf');
        if (name === 'hoch') { await page.$eval('#a-alf', e => e.scrollIntoView()); await page.waitForTimeout(350); await page.screenshot({ path: `${BILD}/${th}-${name}-serie-offen.png` }); }
      }
      if (th === 'bimbambino') {
        // Alle Serien: Filter Tele 5 / Kabel 1 und Suche in der Liste
        await page.evaluate(() => { location.hash = '#/b/alle'; });
        await page.waitForSelector('[data-liste] .liste li');
        const zahl = async () => page.$$eval('[data-liste] .liste li:not([hidden])', x => x.length);
        const alle = await zahl();
        await page.click('[data-act="lf"][data-w="tele5"]');
        const t5 = await zahl(), t5soll = await page.$eval('[data-act="lf"][data-w="tele5"] i', e => +e.textContent);
        await page.click('[data-act="lf"][data-w="kabel1"]');
        const k1 = await zahl(), k1soll = await page.$eval('[data-act="lf"][data-w="kabel1"] i', e => +e.textContent);
        if (t5 !== t5soll || k1 !== k1soll || !t5 || !k1 || t5 >= alle) f(`bimbambino ${name}: Filter Tele 5 ${t5}/${t5soll}, Kabel 1 ${k1}/${k1soll}, alle ${alle}`);
        await page.click('[data-act="lf"][data-w=""]');
        await page.fill('[data-act="lsuche"]', 'bobobobs');
        const bo = await zahl();
        if (bo < 1) f(`bimbambino ${name}: Listensuche findet Bobobobs nicht`);
        await page.fill('[data-act="lsuche"]', 'xyzxyz');
        const leer = await page.$eval('[data-lleer]', e => !e.hidden);
        if (!leer) f(`bimbambino ${name}: Leer-Hinweis der Liste fehlt`);
        await page.fill('[data-act="lsuche"]', '');
        if (name === 'hoch') {
          console.log(`bimbambino: alle=${alle}, tele5=${t5}, kabel1=${k1}, bobobobs=${bo}`);
          await page.click('[data-act="lf"][data-w="kabel1"]'); await page.waitForTimeout(300);
          await page.screenshot({ path: `${BILD}/${th}-${name}-alle-kabel1.png` });
        }
        // Serienkarten-Filter
        await page.evaluate(() => { location.hash = '#/b/serien'; });
        await page.waitForSelector('.raster .karte');
        const sf = await page.$$('.block .filter [data-act="filter"]');
        if (sf.length < 3) f(`bimbambino ${name}: Serien-Filter fehlt`);
        else {
          await sf[1].click();
          const n1 = await page.$$eval('.raster .karte:not([hidden])', x => x.length);
          const s1 = await sf[1].$eval('i', e => +e.textContent);
          if (n1 !== s1) f(`bimbambino ${name}: Serienfilter ${n1} statt ${s1}`);
          await sf[0].click();
        }
        await page.click('#a-bobobobs .mehr-knopf');
        if (name === 'hoch') { await page.$eval('#a-bobobobs', e => e.scrollIntoView()); await page.waitForTimeout(300); await page.screenshot({ path: `${BILD}/${th}-${name}-bobobobs.png` }); }
        // Erinnerungshilfe -> Serienkarte
        await page.evaluate(() => { location.hash = '#/b/weisstdu'; });
        await page.waitForSelector('.motiv svg');
        await page.click('.raster .karte .links a[href="#/b/serien/bobobobs"]');
        await page.waitForSelector('#a-bobobobs.markiert', { timeout: 5000 }).catch(() => f(`bimbambino ${name}: Link Erinnerung -> Bobobobs springt nicht`));
      }
      const links = await page.evaluate(() => Array.from(document.querySelectorAll('a[href]')).map(a => [a.getAttribute('href'), a.target]));
      for (const [hr, tg] of links) {
        if (/^https?:/.test(hr) && tg !== '_blank') f(`${th}: externer Link ohne neuen Tab ${hr}`);
        if (/^http:/.test(hr)) f(`${th}: unsicherer Link ${hr}`);
      }
      if (konsole.length) f(`${th} ${name}: Konsole ${[...new Set(konsole)].slice(0, 6).join(' | ')}`);
      await ctx.close();
    }
  }
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 } });
  const page = await ctx.newPage();
  await page.goto(BASIS + 'garfield/', { waitUntil: 'networkidle' });
  for (const t of THEMEN) { const r = await page.request.get(BASIS + t + '/icon-192.png'); if (!r.ok()) f('Icon fehlt ' + t); }
  await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 8000 }).catch(() => f('Service Worker übernimmt nicht'));
  await page.reload({ waitUntil: 'networkidle' });
  await ctx.setOffline(true);
  await page.evaluate(() => { location.hash = '#/b/spiele'; });
  await page.waitForFunction(() => !document.getElementById('laedt'), null, { timeout: 5000 }).catch(() => {});
  const off = await page.$$eval('main .karte', x => x.length);
  console.log('offline Spiele-Karten:', off);
  if (!off) f('offline: Bereich lädt nicht');
  await page.reload().catch(() => {});
  await page.waitForTimeout(500);
  await page.waitForFunction(() => !document.getElementById('laedt'), null, { timeout: 5000 }).catch(() => {});
  const off2 = await page.$$eval('main .karte', x => x.length).catch(() => 0);
  console.log('offline neu geladen, Karten:', off2);
  if (!off2) f('offline: Seite lädt nach Neuladen nicht');
  await browser.close();
  console.log('gesperrte Fremdadressen (nicht als Fehler gezählt):', [...new Set(fremd.map(u => u.split('/').slice(0, 3).join('/')))].join(', ') || 'keine');
  console.log(fehler.length ? `\n${fehler.length} FEHLER` : '\nALLES OK');
})().catch(e => { console.error(e); process.exit(1); });
