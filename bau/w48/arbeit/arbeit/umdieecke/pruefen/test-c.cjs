// Prüflauf Schritt C (Buchlook): node pruefen/test-c.cjs  (eigener kleiner Server auf app/)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'app'), BILD = path.join(__dirname, 'bilder');
const typ = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, a) => {
  let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html';
  const p = path.join(APP, f);
  fs.readFile(p, (e, d) => { if (e) { a.writeHead(404); a.end(); return; } a.writeHead(200, { 'content-type': typ[path.extname(p)] || 'application/octet-stream' }); a.end(d); });
}).listen(0);
const URL0 = 'http://127.0.0.1:' + srv.address().port + '/';
const schritt = async (name, fn, log) => { try { await fn(); log.push('ok   ' + name); } catch (e) { log.push('FEHL ' + name + ': ' + String(e.message).split('\n')[0]); } };
(async () => {
  const b = await chromium.launch();
  let alleOk = true;
  const sw = fs.readFileSync(path.join(APP, 'sw.js'), 'utf8');
  if (!/VERSION = 'ude-4'/.test(sw) || !/'schritt\.js'/.test(sw)) { console.log('FEHL sw.js VERSION nicht ude-4 oder schritt.js fehlt'); alleOk = false; }
  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }]) {
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: URL0.slice(0, -1) });
    await ctx.route(/upload\.wikimedia\.org/, r => r.fulfill({ status: 200, contentType: 'image/png', body: fs.readFileSync(path.join(APP, 'icon-192.png')) }));
    const p = await ctx.newPage(), fehler = [], log = [];
    p.on('console', m => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
    p.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    p.on('requestfailed', r => fehler.push('request: ' + r.url()));
    p.on('response', r => { if (r.status() >= 400) fehler.push('HTTP ' + r.status() + ' ' + r.url()); });
    const tag = 'd-' + vp.width + 'x' + vp.height;
    const breit = async (wo) => { const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (w[0] > w[1] + 1) throw new Error('waagrechter Überlauf ' + wo + ' ' + w); };
    const klein = async (sel) => {
      const k = await p.evaluate((s) => [...document.querySelectorAll(s)].filter(e => e.offsetParent !== null).map(e => { const r = e.getBoundingClientRect(); return [e.className + ':' + e.textContent.trim().slice(0, 18), Math.round(r.width), Math.round(r.height)]; }).filter(x => x[1] < 44 || x[2] < 44), sel);
      if (k.length) throw new Error('zu klein: ' + JSON.stringify(k.slice(0, 4)));
    };
    const bild = async (n) => { await p.waitForTimeout(350); await p.screenshot({ path: path.join(BILD, tag + '-' + n + '.png') }); };

    await schritt('Start: Kniff des Tages passt zum Datum, Werkzeuge, Hinweise, Fuß', async () => {
      await p.goto(URL0); await p.waitForSelector('.heute');
      const r = await p.evaluate(async () => {
        const s = await (await fetch('daten/start.json')).json(); const d = new Date();
        const nr = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); const x = s.tag[nr % s.tag.length];
        return [x[2], document.querySelector('.heute strong').textContent, document.querySelector('.heute').getAttribute('href')];
      });
      if (r[0] !== r[1] || !/^#\/n\//.test(r[2])) throw new Error(JSON.stringify(r));
      if ((await p.locator('.wzk').count()) !== 2) throw new Error('Werkzeug-Kacheln fehlen');
      if (!(await p.locator('a.quer[href="https://heiliger-gral.pages.dev/"]').count())) throw new Error('Hinweis heiliger-gral fehlt');
      const sp = await p.locator('.appfuss a.spende').getAttribute('href'); if (sp !== 'https://paypal.me/XanderFox') throw new Error('Spende ' + sp);
      if (!/Gib einen Kaffee aus/.test(await p.locator('.appfuss').textContent())) throw new Error('Spendentext');
      if (await p.locator('script[src*="paypal"]').count()) throw new Error('Bezahl-Skript eingebunden');
      await breit('Start'); await klein('.heute, .wzsuche, .wzk, .quer, .spende, .messer a, .reiter a'); await bild('1-start');
    }, log);
    await schritt('Finder: „Draht biegen“ → Büroklammer (sofort beim Tippen)', async () => {
      await p.locator('.wzsuche').tap(); await p.waitForSelector('#ffq'); await p.waitForSelector('#fferg .paar');
      await p.locator('#ffq').fill('Draht biegen');
      await p.waitForFunction(() => { const e = document.querySelector('#fferg .paar'); return e && /Büroklammer/.test(e.textContent); }, null, { timeout: 2000 });
      await p.waitForSelector('#fferg .zeilen .zeile', { timeout: 4000 }).catch(() => {});
      await breit('Finder'); await klein('.ichfeld, #ffideen .chip, .paar a'); await bild('2-finder');
      await p.locator('#ffideen [data-ffq="Trichter"]').tap();
      await p.waitForFunction(() => /PET-Flasche/.test((document.querySelector('#fferg .paar') || {}).textContent || ''), null, { timeout: 2000 });
    }, log);
    await schritt('Spar-Rechner: Latte 5×/Woche = 819 €, Plus, pro Monat, anderer Kniff, eigene Preise', async () => {
      await p.goto(URL0 + '#/rechner/k01'); await p.waitForSelector('#reerg strong');
      const t = async () => (await p.locator('#reerg strong').textContent()).replace(/\s/g, ' ');
      if (!/819 €/.test(await t())) throw new Error('Start ' + await t());
      await p.locator('[data-re="1"]').tap(); if (!/983 €/.test(await t())) throw new Error('Plus ' + await t());
      await p.locator('[data-takt="m"]').tap(); if (!/227 €/.test(await t())) throw new Error('Monat ' + await t());
      await p.selectOption('#reid', 'd16'); await p.waitForFunction(() => /324/.test(document.querySelector('#reerg strong').textContent));
      if (!/rechner\/d16$/.test(await p.evaluate(() => location.hash))) throw new Error('Adresse');
      await p.locator('.re-eigen summary').tap(); await p.locator('#reea').fill('30'); // (30 − 14,99) × 12 = 180
      await p.waitForFunction(() => /180/.test(document.querySelector('#reerg strong').textContent));
      await breit('Rechner'); await klein('.stepper button, .seg button, .re-los .knopf, .re-eigen summary'); await bild('3-rechner');
    }, log);
    await schritt('Kniff-Karte: Teilen (Teilen-Menü und Ersatz: Link kopieren), Hochrechnen', async () => {
      await p.goto(URL0 + '#/n/kueche/k01'); await p.waitForSelector('.karte .teilen');
      await p.evaluate(() => { window.__geteilt = []; navigator.share = (d) => { window.__geteilt.push(d); return Promise.resolve(); }; });
      await p.locator('.karte .band .teilen').tap();
      const g = await p.evaluate(() => window.__geteilt[0]);
      if (!g || !/#k01$/.test(g.url) || !/Latte/.test(g.title)) throw new Error('share ' + JSON.stringify(g));
      await p.evaluate(() => { navigator.share = undefined; });
      await p.locator('.teilzeile .knopf').tap(); await p.waitForSelector('.toast.an');
      const tt = await p.locator('.toast').textContent(); if (!/Link/.test(tt)) throw new Error('Toast ' + tt);
      const clip = await p.evaluate(() => navigator.clipboard.readText().catch(() => ''));
      if (clip && !/#k01$/.test(clip)) throw new Error('Zwischenablage ' + clip);
      await breit('Karte'); await klein('.karte .band .teilen, .karte .band .merk, .hoch, .teilzeile .knopf'); await bild('4-karte');
      await p.locator('a.hoch').tap(); await p.waitForSelector('#reerg strong');
    }, log);
    await schritt('Direktlinks #k01 und #kniff-z15 öffnen die Karte', async () => {
      const p2 = await ctx.newPage(); p2.on('pageerror', e => fehler.push('pageerror: ' + e.message));
      await p2.goto(URL0 + '#k01'); await p2.waitForSelector('.k-kopf h1');
      if (!/Latte/.test(await p2.locator('.k-kopf h1').textContent())) throw new Error('k01');
      if ((await p2.evaluate(() => location.hash)) !== '#/n/kueche/k01') throw new Error('Hash ' + await p2.evaluate(() => location.hash));
      await p2.goto(URL0 + '#kniff-z15'); await p2.waitForSelector('.k-kopf h1');
      if (!/Silber/.test(await p2.locator('.k-kopf h1').textContent())) throw new Error('z15');
      await p2.goto(URL0 + '#gibtsnicht'); await p2.waitForSelector('.heute');
      await p2.close();
    }, log);
    await schritt('Aus der Not eine Tugend: 19 Erzählkarten, 13 Bücher mit Gebraucht-Links', async () => {
      await p.goto(URL0 + '#/k/not'); await p.waitForSelector('.erz');
      const n = await p.locator('.erz').count(); if (n !== 19) throw new Error('Erzählkarten ' + n);
      const h1 = await p.locator('.kapkopf h1').textContent(); if (h1 !== 'Aus der Not eine Tugend') throw new Error(h1);
      await breit('Not'); await bild('5-not');
      await p.locator('.uts [data-ut="buecher"]').tap(); await p.waitForTimeout(500);
      const nb = await p.locator('#ut-buecher .buch').count(); if (nb !== 13) throw new Error('Bücher ' + nb);
      const l = await p.locator('#ut-buecher .buch-links a').first().getAttribute('href'); if (!/^https:\/\//.test(l)) throw new Error(l);
      const txt = await p.locator('#ut-buecher').textContent(); if (/Xander|Amazon|eBay|booklooker|ZVAB/i.test(txt)) throw new Error('Name/Marke im Text');
      await klein('#ut-buecher .buch-links a, #ut-buecher .buch-mehr summary'); await bild('6-buecher');
      await p.locator('.erz').first().scrollIntoViewIfNeeded(); await p.locator('.erz').first().tap(); await p.waitForSelector('.k-kopf h1');
      if (!/Die Idee/.test(await p.locator('.v-kniff h3').textContent())) throw new Error('Geschichten-Wörter');
    }, log);
    await schritt('Taschenmesser: 6 Werkzeuge in der Leiste, alle erreichbar, Heute = Kniff des Tages', async () => {
      await p.goto(URL0); await p.waitForSelector('.heute strong');
      const ziele = await p.$$eval('.messer a', l => l.map(a => a.getAttribute('href')));
      if (ziele.join(' ') !== '#/finder #/rechner #/kombinator #/suche #/merk #/heute') throw new Error('Leiste ' + ziele.join(' '));
      await klein('.messer a');
      const imBild = await p.$$eval('.messer a', l => l.every(a => { const r = a.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1; }));
      if (!imBild) throw new Error('Werkzeug außerhalb des Bildschirms');
      const heute = await p.locator('.heute strong').textContent();
      await p.locator('.messer a[data-wz="heute"]').tap(); await p.waitForSelector('.k-kopf h1');
      if ((await p.locator('.k-kopf h1').textContent()) !== heute) throw new Error('Heute ' + heute);
      await p.locator('.messer a[data-wz="suche"]').tap(); await p.waitForSelector('#suchfeld');
      if ((await p.locator('.messer a.an').getAttribute('data-wz')) !== 'suche') throw new Error('aktives Werkzeug');
      await p.locator('.messer a[data-wz="merk"]').tap(); await p.waitForFunction(() => /Merkliste/.test(document.title));
    }, log);
    await schritt('Was ist da? (Kombinator als eigenes Werkzeug): Mehl + Ei + Milch → Pfannkuchen', async () => {
      await p.locator('.messer a[data-wz="kombinator"]').tap(); await p.waitForSelector('#kbchips .chip');
      for (const z of ['Mehl', 'Ei', 'Milch']) await p.locator('#kbchips [data-z="' + z + '"]').tap();
      await p.waitForFunction(() => /Pfannkuchen/.test(document.getElementById('kbtreffer').textContent));
      await breit('Kombinator'); await klein('#kbchips .chip, #kbtreffer a.zeile'); await bild('7-kombinator');
      for (const z of ['Mehl', 'Ei', 'Milch']) await p.locator('#kbchips [data-z="' + z + '"]').tap();
    }, log);
    await schritt('Schrittbilder: jede Kniff-Karte hat Kopfbild + ein nummeriertes Bild je Schritt', async () => {
      await p.goto(URL0 + '#/n/kueche/k01'); await p.waitForSelector('.k-kopf svg.kopfbild');
      const r = await p.evaluate(() => [document.querySelectorAll('.schritte li').length, document.querySelectorAll('.schritte li svg.sb').length,
        [...document.querySelectorAll('.schritte li svg.sb')].map(s => s.getAttribute('data-akt') + '/' + s.getAttribute('data-ger')).join(' ')]);
      if (!r[0] || r[0] !== r[1]) throw new Error('Schritte/Bilder ' + r);
      if (!/tasse/.test(r[2])) throw new Error('Gerät ' + r[2]);
      const ffn = await p.evaluate(() => { const li = document.querySelector('.schritte li'); return getComputedStyle(li, '::before').width; });
      if (parseFloat(ffn) < 44) throw new Error('Nummer zu klein ' + ffn);
      await p.locator('.schritte').scrollIntoViewIfNeeded(); await bild('8-schritte');
    }, log);
    await schritt('Weihnachten verlinkt die Weihnachts-App', async () => {
      await p.goto(URL0 + '#/k/weihnachten'); await p.waitForSelector('.kapkopf');
      if (!(await p.locator('a.quer[href="https://weihnachts-app.pages.dev/"]').count())) throw new Error('fehlt');
      await breit('Weihnachten');
    }, log);
    await p.waitForTimeout(300);
    console.log('== ' + vp.width + '×' + vp.height); log.forEach(x => console.log('  ' + x));
    if (fehler.length) console.log('  Konsolen-/Netzfehler: ' + JSON.stringify(fehler.slice(0, 6)));
    if (fehler.length || log.some(x => x.startsWith('FEHL'))) alleOk = false;
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(alleOk ? 'ALLES OK' : 'ES GIBT FEHLER');
  process.exit(alleOk ? 0 : 1);
})();
