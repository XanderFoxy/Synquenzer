// Adversariale Browser-Prüfung Koran 1.2–1.3: node p4_browser.cjs <APP> <TANZIL-TXT> [bilder]
// A Render-Treue 50 Verse (DOM-Text == Tanzil)  B RTL-Layout 3 Größen (Überlauf, Überlappung im Kopf, Tippflächen)
// C Ortszeile 2:142, 2:255, 18:1, 67:1, Seite 604  D Sprungfeld neue Schreibweisen  E Netz: Ziele + Rückweg über mehrere Sprünge
// F Leistung: Start, Datenmenge, langsames Netz, Offline   G Konsole
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const APP = path.resolve(process.argv[2]);
const TXT = process.argv[3];
const BILDER = process.argv[4] || '';
const PORT = 8000 + Math.floor(Math.random() * 900);
const BASIS = `http://127.0.0.1:${PORT}/`;
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const ARZ = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

// Quelle: Zeile je Vers (Basmala in Vers 1 außer Sure 1/9 – wie Tanzil)
const zeilen = fs.readFileSync(TXT, 'utf8').split('\n').slice(0, 6236);
const meta = JSON.parse(fs.readFileSync(path.join(APP, 'daten/ar-meta.json')));
const START = []; { let p = 0; for (const s of meta.suren) { START.push(p); p += s[2]; } }
const quelle = (s, a) => zeilen[START[s - 1] + a - 1];
const probe = JSON.parse(fs.readFileSync(path.join(__dirname, 'probe50.json')));

let fehler = 0; const befunde = [];
const pruef = (ok, text) => { if (!ok) { fehler++; befunde.push(text); console.log('   FEHLER:', text); } else console.log('   ok:', text); };

(async () => {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: APP, stdio: 'ignore' });
  await warte(700);
  const browser = await chromium.launch();
  const konsole = [];
  const neueSeite = async (ctx) => {
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') konsole.push(m.text()); });
    page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
    return page;
  };
  const arabischAn = async (page) => {
    await page.goto(BASIS);
    await page.waitForSelector('.sure-zeile');
    await page.click('#knopf-sprache');
    await page.waitForSelector('.sure-zeile[dir="rtl"]');
  };
  try {
    // ---------------------------------------------------------------- A Render-Treue
    {
      console.log('\n== A Render-Treue (50 Verse, Mushaf-Schrift)');
      const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true });
      const page = await neueSeite(ctx);
      await arabischAn(page);
      let gleich = 0; const abw = [];
      const nachSure = {};
      probe.forEach(([s, a]) => (nachSure[s] = nachSure[s] || []).push(a));
      for (const s of Object.keys(nachSure).map(Number)) {
        await page.goto(BASIS + `#/s/${s}/${nachSure[s][0]}`);
        await page.waitForSelector(`#v${nachSure[s][0]} .ar.uth`);
        await page.waitForFunction(() => !!document.querySelector('.aend-uth'), null, { timeout: 5000 }).catch(() => {});
        for (const a of nachSure[s]) {
          await page.waitForSelector(`#v${a} .ar.uth`, { timeout: 5000 }).catch(() => {});
          await page.waitForFunction((a) => !!document.querySelector(`#v${a} .aend-uth`), a, { timeout: 3000 }).catch(() => {});
          const t = await page.evaluate((a) => {
            const el = document.querySelector(`#v${a} .ar.uth`) || (() => { return null; })();
            if (!el) return null;
            const kopie = el.cloneNode(true);
            kopie.querySelectorAll('.aend-uth, .aend, .sajda-z').forEach((x) => x.remove());
            return kopie.textContent;
          }, a).catch(() => null);
          let soll = quelle(s, a);
          if (a === 1 && s !== 1 && s !== 9) soll = soll.slice(soll.indexOf(' ', soll.indexOf('ٱلرَّحِيمِ')) + 1); // Basmala steht getrennt
          const ist = t == null ? null : t.replace(/\s+$/, '');
          if (ist === soll) gleich++; else abw.push(`${s}:${a}`);
        }
        if (nachSure[s].includes(1) && s !== 1 && s !== 9) {
          const b = await page.evaluate(() => (document.querySelector('#basmala .ar.uth') || {}).textContent);
          const q = quelle(s, 1); const soll = q.slice(0, q.indexOf('ٱلرَّحِيمِ') + 'ٱلرَّحِيمِ'.length);
          pruef(b === soll, `Basmala über Sure ${s} == Tanzil-Anfang von ${s}:1`);
        }
      }
      pruef(gleich === probe.length, `Mushaf-Text im DOM Zeichen für Zeichen = Tanzil (${gleich}/${probe.length})` + (abw.length ? ' Abweichung: ' + abw.join(' ') : ''));
      await ctx.close();
    }

    // ---------------------------------------------------------------- B RTL-Layout
    for (const [w, h] of [[428, 926], [926, 428], [760, 1000]]) {
      console.log(`\n== B RTL-Layout ${w}×${h}`);
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
      const page = await neueSeite(ctx);
      await arabischAn(page);
      const foto = async (n) => { if (BILDER) { await warte(300); await page.screenshot({ path: path.join(BILDER, `${w}x${h}-${n}.png`) }); } };
      const layout = async (wo) => {
        const r = await page.evaluate(() => {
          const W = window.innerWidth;
          const scrollt = (e) => { for (let p = e.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return true; } return false; };
          const sichtbar = (e) => { const s = getComputedStyle(e); return e.offsetParent !== null && s.visibility !== 'hidden' && s.opacity !== '0'; };
          const raus = [];
          for (const e of document.querySelectorAll('body *')) {
            if (!sichtbar(e) || e.closest('.sprung, .toast, [hidden], .wisch-pfeil')) continue;
            const b = e.getBoundingClientRect();
            if (b.width === 0 || b.height === 0) continue;
            if ((b.right > W + 1 || b.left < -1) && !scrollt(e)) raus.push(`${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} [${Math.round(b.left)},${Math.round(b.right)}]`);
          }
          // Kopf: Bestandteile überlappen nicht
          const kopf = [...document.querySelectorAll('#kopf > *')].filter((e) => sichtbar(e) && !e.hidden);
          const ueber = [];
          for (let i = 0; i < kopf.length; i++) for (let j = i + 1; j < kopf.length; j++) {
            const a = kopf[i].getBoundingClientRect(), b = kopf[j].getBoundingClientRect();
            if (a.width && b.width && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) ueber.push(kopf[i].id || kopf[i].className, kopf[j].id || kopf[j].className);
          }
          // abgeschnittener Text im Kopftitel (ohne gewollte Ellipse ist das ein Fehler)
          const kt = document.querySelector('.kopf-titel');
          const ktAb = kt && kt.scrollWidth > kt.clientWidth + 2 && getComputedStyle(kt).textOverflow !== 'ellipsis';
          return { sw: document.documentElement.scrollWidth - W, raus: raus.slice(0, 6), n: raus.length, ueber, ktAb };
        });
        pruef(r.sw <= 1 && r.n === 0, `${wo}: nichts ragt aus dem Bild (scroll ${r.sw}px${r.n ? ', ' + r.n + ': ' + r.raus.join(' ') : ''})`);
        pruef(r.ueber.length === 0, `${wo}: Kopf ohne Überlappung${r.ueber.length ? ': ' + r.ueber.join(' / ') : ''}`);
      };
      const tipp = async (wo) => {
        const klein = await page.evaluate(() => {
          const out = [];
          const blatt = document.getElementById('blatt');
          const wurzel = blatt && !blatt.hidden ? blatt : document;   // offenes Blatt: nur was man dort antippen kann
          const px = (v) => (v && v.endsWith('px') ? parseFloat(v) : 0);
          for (const e of wurzel.querySelectorAll('button, a, summary, input, select, [role="button"]')) {
            if (e.offsetParent === null || e.closest('[hidden], .sprung')) continue;
            if (e.tagName === 'A' && e.closest('p, li .txt, .txt, .lizenz, .nz-satz, .nz-gegen') && !e.classList.contains('chip')) continue; // Fließtext-Links
            if (e.tagName === 'A' && !e.classList.contains('chip') && e.parentElement && [...e.parentElement.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue; // Link mitten im Text
            const ziel = e.closest('.vers-sprung') || e;   // Eingabe im 44-px-Feld samt Beschriftung
            const b = ziel.getBoundingClientRect();
            if (b.width === 0) continue;
            // unsichtbarer Tipp-Rand (::after mit negativem Abstand) zählt mit
            const a = getComputedStyle(ziel, '::after');
            const ext = a.content !== 'none' && a.position === 'absolute' ? [-px(a.top), -px(a.bottom), -px(a.left), -px(a.right)].map((x) => Math.max(0, x)) : [0, 0, 0, 0];
            const bw = b.width + ext[2] + ext[3], bh = b.height + ext[0] + ext[1];
            if (bw < 44 - 0.5 || bh < 44 - 0.5) out.push(`${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0] || e.id} ${Math.round(bw)}×${Math.round(bh)}`);
          }
          return out;
        });
        pruef(klein.length === 0, `${wo}: Tippflächen ≥ 44 px` + (klein.length ? ` (${klein.length}: ${[...new Set(klein)].slice(0, 6).join(', ')})` : ''));
      };
      await layout('Start Suren'); await tipp('Start Suren'); await foto('b1-start');
      for (const r of ['juz', 'hizb', 'seite']) {
        await page.click(`[data-act="reiter"][data-r="${r}"]`); await warte(150);
        await layout('Reiter ' + r); await tipp('Reiter ' + r);
      }
      // Seite 604
      await page.fill('#seite-ein', ARZ(604)); await warte(100);
      const v604 = await page.textContent('#seite-vorschau');
      pruef(/الإخلاص/.test(v604), `Seite ٦٠٤ Vorschau nennt الإخلاص (112:1): „${v604.trim().slice(0, 60)}“`);
      await page.press('#seite-ein', 'Enter');
      await page.waitForFunction(() => location.hash === '#/s/112/1', null, { timeout: 4000 }).catch(() => {});
      pruef((await page.evaluate(() => location.hash)) === '#/s/112/1', 'Seite ٦٠٤ öffnet 112:1');

      // C Ortszeile
      for (const [s, a, soll] of [[2, 142, ['جزء ٢', 'حزب ٣', 'ص ٢٢']], [2, 255, ['جزء ٣', 'حزب ٥', 'ص ٤٢']], [18, 1, ['جزء ١٥', 'حزب ٣٠', 'ص ٢٩٣']], [67, 1, ['جزء ٢٩', 'حزب ٥٧', 'ص ٥٦٢']], [32, 15, ['جزء ٢١', 'ص ٤١٦']]]) {
        await page.goto(BASIS + `#/s/${s}/${a}`);
        await page.waitForSelector(`#v${a}`);
        await warte(350);
        const ort = await page.evaluate(() => (document.getElementById('kopf-ort') || {}).textContent || '');
        pruef(soll.every((x) => ort.includes(x)) && ort.includes('آية ' + ARZ(a)), `Ortszeile ${s}:${a}: „${ort}“`);
        if (s === 2 && a === 255) { await layout('Sure 2:255'); await tipp('Sure 2:255'); await foto('b2-sure2'); }
        if (s === 32) {
          const sj = await page.evaluate(() => ({ marke: !!document.querySelector('#v15 .rm-sajda'), zeichen: !!document.querySelector('#v15 .sajda-z') }));
          pruef(sj.marke && sj.zeichen, 'Sajda 32:15: Randmarke und ۩');
        }
      }
      // D Sprungfeld mit neuen Schreibweisen
      for (const [e, ziel] of [['جزء لا يحب الله', '#/s/4/148'], ['الجزء الثلاثون', '#/s/78/1'], ['سورة تبارك', '#/s/67/1'], ['۲:۲۵۵', '#/s/2/255'], ['يس ١٢', '#/s/36/12']]) {
        await page.click('.kopf-ort-knopf');
        await page.waitForSelector('#sprung-ein');
        if (e === 'جزء لا يحب الله') { await layout('Sprungblatt'); await tipp('Sprungblatt'); }
        await page.fill('#sprung-ein', e); await warte(80);
        const vs = await page.textContent('#sprung-vorschau');
        await page.press('#sprung-ein', 'Enter');
        await page.waitForFunction((z) => location.hash === z, ziel, { timeout: 4000 }).catch(() => {});
        pruef((await page.evaluate(() => location.hash)) === ziel, `Sprungfeld „${e}“ → ${ziel} (${vs.trim().slice(0, 40)})`);
        await page.waitForSelector('#blatt', { state: 'hidden' }).catch(() => {});
      }
      // weitere Seiten im Arabisch-Modus
      for (const [h, sel, n] of [['#/themen', '.thema-karte', 'Themen'], ['#/filter', 'main', 'Filter'], ['#/fahnen', 'main', 'Fähnchen'], ['#/suche', '#such-ein', 'Suche'], ['#/ueber', '.ar-box', 'Über']]) {
        await page.goto(BASIS + h); await page.waitForSelector(sel); await warte(250);
        await layout(n); await tipp(n);
        if (n === 'Über') await foto('b3-ueber');
      }
      // Netz-Blatt + Legende im Arabisch-Modus
      await page.goto(BASIS + '#/s/2/62'); await page.waitForSelector('#v62 .netz-zeile', { timeout: 6000 });
      await page.click('#v62 .nz-mehr'); await page.waitForSelector('#blatt:not([hidden]) .nz-liste');
      await warte(350); await layout('Netz-Blatt'); await tipp('Netz-Blatt'); await foto('b4-netzblatt');
      await page.click('#blatt [data-act="legende"]').catch(() => {});
      await warte(350); await layout('Legende'); await tipp('Legende'); await foto('b5-legende');
      await ctx.close();
    }

    // ---------------------------------------------------------------- E Netz: Ziele + Rückweg
    for (const [w, h, ar] of [[428, 926, false], [926, 428, true]]) {
      console.log(`\n== E Netz ${w}×${h} ${ar ? 'arabisch' : 'deutsch'}`);
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
      const page = await neueSeite(ctx);
      if (ar) await arabischAn(page);
      const lage = async (a) => page.evaluate((a) => {
        const el = document.getElementById('v' + a); if (!el) return null;
        const k = document.getElementById('kopf').getBoundingClientRect().bottom;
        const uk = document.querySelector('.unterkopf'); const ukb = uk && getComputedStyle(uk).position === 'sticky' ? uk.getBoundingClientRect().bottom : k;
        return { oben: Math.round(el.getBoundingClientRect().top - Math.max(k, ukb)), ziel: el.classList.contains('ziel') };
      }, a);
      const rueckText = async () => page.evaluate(() => { const r = document.getElementById('rueck'); return r.hidden ? '' : document.querySelector('#rueck-knopf span').textContent; });
      const springeChip = async (a) => {
        const z = await page.evaluate((a) => { const c = document.querySelector(`#v${a} .nz-z[data-act="netz-sprung"]`); return c ? c.dataset.z : null; }, a);
        if (!z) return null;
        await page.click(`#v${a} .nz-z[data-act="netz-sprung"] >> nth=0`);
        const [s, r] = z.split(':'); const v = +r.split('-')[0];
        await page.waitForFunction((h) => location.hash === h, `#/s/${s}/${v}`, { timeout: 5000 }).catch(() => {});
        await page.waitForSelector(`#v${v}`); await warte(400);
        return { z, s: +s, v };
      };
      await page.goto(BASIS + '#/s/2/62'); await page.waitForSelector('#v62 .netz-zeile', { timeout: 6000 }); await warte(300);
      const stationen = [{ s: 2, v: 62 }];
      for (let i = 0; i < 3; i++) {
        const von = stationen[stationen.length - 1];
        const z = await springeChip(von.v);
        if (!z) break;
        const l = await lage(z.v);
        const rt = await rueckText();
        pruef((await page.evaluate(() => location.hash)) === `#/s/${z.s}/${z.v}` && l && l.oben >= -4 && l.oben < 90, `Sprung ${i + 1}: ${von.s}:${von.v} → ${z.z} landet oben (${l && l.oben}px), Leiste „${rt}“`);
        pruef(rt.includes(ar ? ARZ(`${von.s}:${von.v}`) : `${von.s}:${von.v}`), `Rückweg-Leiste nennt ${von.s}:${von.v}`);
        stationen.push(z);
        await page.waitForSelector(`#v${z.v} .netz-zeile`, { timeout: 4000 }).catch(() => {});
      }
      if (BILDER) await page.screenshot({ path: path.join(BILDER, `${w}x${h}-e1-weg.png`) });
      // zurück Schritt für Schritt über die Leiste
      for (let i = stationen.length - 2; i >= 0; i--) {
        await page.click('#rueck-knopf');
        const st = stationen[i];
        await page.waitForFunction((h) => location.hash === h, `#/s/${st.s}/${st.v}`, { timeout: 5000 }).catch(() => {});
        await warte(450);
        const l = await lage(st.v);
        pruef((await page.evaluate(() => location.hash)) === `#/s/${st.s}/${st.v}` && l && Math.abs(l.oben) < 90, `Zurück → ${st.s}:${st.v} (${l && l.oben}px), Leiste danach „${await rueckText()}“`);
      }
      pruef((await rueckText()) === '', 'am Anfang des Wegs: Rückweg-Leiste verschwindet');
      // Browser-Zurück nach zwei Sprüngen, dann Krümel
      const z1 = await springeChip(62); const z2 = z1 && await springeChip(z1.v);
      if (z2) {
        await page.goBack(); await warte(500);
        pruef((await page.evaluate(() => location.hash)) === `#/s/${z1.s}/${z1.v}`, `Browser-Zurück → ${z1.s}:${z1.v}`);
        await page.goForward(); await warte(500);
        const kr = await page.$$('#weg-kruemel button');
        if (kr.length) {
          await kr[0].click(); await warte(500);
          pruef((await page.evaluate(() => location.hash)) === '#/s/2/62', `Krümel → zurück bis 2:62 (${await page.evaluate(() => location.hash)})`);
        } else pruef(true, 'keine Krümel bei 2 Stationen (erwartet ab 2 früheren)');
      }
      // 12 zufällige Netz-Ziele aus Dateien: Chip → richtige Stelle
      if (!ar) {
        const kandidaten = [];
        for (const s of [2, 3, 4, 5, 9, 16, 24, 33, 60]) {
          const N = JSON.parse(fs.readFileSync(path.join(APP, `daten/netz/${String(s).padStart(3, '0')}.json`)));
          for (const [a, l] of Object.entries(N.v)) for (const e of l) if (e[0] === 'a' || e[0] === 'w') kandidaten.push([s, +a, e[1]]);
        }
        let n = 0, ok = 0; const falsch = [];
        for (let i = 0; i < kandidaten.length && n < 12; i += Math.max(1, Math.floor(kandidaten.length / 12))) {
          const [s, a, z] = kandidaten[i]; n++;
          await page.goto(BASIS + `#/s/${s}/${a}`); await page.waitForSelector(`#v${a} .netz-zeile`, { timeout: 6000 }).catch(() => {});
          const c = await page.$(`#v${a} .nz-z[data-z="${z}"]`);
          if (!c) { // nicht in der Zeile (mehr als 3): über das Netz-Blatt
            await page.click(`#v${a} .nz-mehr`); await page.waitForSelector('#blatt:not([hidden])');
            await page.click(`#blatt .nz-c[data-z="${z}"] >> nth=0`);
          } else await c.click();
          const [zs, zr] = z.split(':'); const zv = +zr.split('-')[0];
          await page.waitForFunction((h) => location.hash === h, `#/s/${zs}/${zv}`, { timeout: 5000 }).catch(() => {});
          await warte(350);
          const l = await lage(zv);
          if ((await page.evaluate(() => location.hash)) === `#/s/${zs}/${zv}` && l && Math.abs(l.oben) < 90) ok++; else falsch.push(`${s}:${a}→${z} (${l && l.oben})`);
        }
        pruef(ok === n, `Netz-Ziele: ${ok}/${n} Chips führen an die richtige Stelle` + (falsch.length ? ': ' + falsch.join(' ') : ''));
      }
      await ctx.close();
    }

    // ---------------------------------------------------------------- F Leistung + Offline
    {
      console.log('\n== F Leistung');
      const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
      const page = await neueSeite(ctx);
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      // langsames Mobilnetz (≈ „Fast 3G“): 150 ms Latenz, 1,6 Mbit/s
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
      const t0 = Date.now();
      await page.goto(BASIS);
      await page.waitForSelector('.sure-zeile');
      const tListe = Date.now() - t0;
      const res = await page.evaluate(() => performance.getEntriesByType('resource').map((r) => [r.name.replace(location.origin + '/', ''), r.encodedBodySize]));
      const summe = res.reduce((s, [, b]) => s + b, 0);
      console.log('   Start lädt:', res.map(([n, b]) => `${n} ${(b / 1024).toFixed(1)}K`).join(', '));
      pruef(tListe < 6000, `Startseite mit Surenliste bei ≈Fast-3G nach ${tListe} ms (ohne gzip vom Testserver, ${Math.round(summe / 1024)} KB)`);
      pruef(!res.some(([n]) => /suche-de|daten\/s\/|daten\/u\/|netz\/|woff2|orient|ar-meta/.test(n)), 'Start lädt keine Suren, kein Netz, keinen Suchindex, nichts Arabisches');
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
      const t1 = Date.now();
      await page.goto(BASIS + '#/s/2/255'); await page.waitForSelector('#v255');
      const tSure = Date.now() - t1;
      pruef(tSure < 2500, `Sure 2 bis 2:255 sichtbar nach ${tSure} ms (lokal)`);
      // Offline: Schale + schon geöffnete Sure, ungeöffnete Sure ehrlich
      await page.evaluate(() => navigator.serviceWorker.ready);
      await warte(800);
      await page.reload(); await page.waitForSelector('#v255'); await warte(600);
      await ctx.setOffline(true);
      await page.goto(BASIS + '#/'); await page.reload(); await page.waitForSelector('.sure-zeile', { timeout: 5000 }).catch(() => {});
      pruef(!!(await page.$('.sure-zeile')), 'offline: Startseite kommt aus dem Service Worker');
      await page.goto(BASIS + '#/s/2/255'); await page.waitForSelector('#v255', { timeout: 5000 }).catch(() => {});
      pruef(!!(await page.$('#v255')), 'offline: schon geöffnete Sure 2 lesbar');
      await page.goto(BASIS + '#/s/77'); await warte(1500);
      const off = await page.evaluate(() => document.querySelector('main').innerText.slice(0, 160));
      pruef(/offline|Verbindung|nicht erreichbar|geladen/i.test(off), `offline: ungeöffnete Sure 77 sagt ehrlich Bescheid („${off.replace(/\s+/g, ' ').trim().slice(0, 90)}“)`);
      await ctx.setOffline(false);
      await ctx.close();
    }
    pruef(konsole.filter((k) => !/Failed to load resource|net::ERR_INTERNET_DISCONNECTED|503/.test(k)).length === 0, 'keine Konsolenfehler' + (konsole.length ? ': ' + [...new Set(konsole)].slice(0, 5).join(' | ') : ''));
  } catch (e) {
    fehler++; befunde.push('ABBRUCH ' + e.message); console.log('ABBRUCH:', e.message);
  } finally {
    await browser.close(); server.kill();
  }
  fs.writeFileSync(path.join(__dirname, 'p4_befunde.json'), JSON.stringify(befunde, null, 1));
  console.log(fehler ? `\n${fehler} Befund(e)` : '\nAlles ok');
  process.exit(fehler ? 1 : 0);
})();
