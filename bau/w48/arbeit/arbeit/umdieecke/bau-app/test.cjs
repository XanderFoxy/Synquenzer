// Prüflauf: node bau-app/test.cjs  (startet selbst einen kleinen Server auf app/)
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
  for (const vp of [{ width: 428, height: 926, m: true }, { width: 926, height: 428, m: true }, { width: 760, height: 1000, m: true }]) {
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, hasTouch: true, isMobile: vp.m });
    await ctx.route(/upload\.wikimedia\.org/, r => r.fulfill({ status: 200, contentType: 'image/png', body: fs.readFileSync(path.join(APP, 'icon-192.png')) }));
    const p = await ctx.newPage(), fehler = [], log = [];
    p.on('console', m => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
    p.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    p.on('requestfailed', r => fehler.push('request: ' + r.url()));
    p.on('response', r => { if (r.status() >= 400) fehler.push('HTTP ' + r.status() + ' ' + r.url()); });
    const tag = vp.width + 'x' + vp.height;
    const breit = async (wo) => { const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (w[0] > w[1] + 1) throw new Error('waagrechter Überlauf ' + wo + ' ' + w); };
    await schritt('Start lädt, 13 Kniffe des Kapitels', async () => {
      await p.goto(URL0); await p.waitForSelector('.top'); const n = await p.locator('.raster .top').count(); if (n !== 13) throw new Error('nur ' + n); await breit('Start');
      await p.waitForTimeout(400); await p.screenshot({ path: path.join(BILD, tag + '-1-start.png') });
    }, log);
    await schritt('Tippflächen ≥ 44 px (Kopf, Reiter)', async () => {
      const klein = await p.evaluate(() => [...document.querySelectorAll('.kopf a, .kopf button, .reiter a')].map(e => { const r = e.getBoundingClientRect(); return [e.textContent.trim().slice(0, 20), Math.round(r.width), Math.round(r.height)]; }).filter(x => x[1] < 44 || x[2] < 44));
      if (klein.length) throw new Error(JSON.stringify(klein.slice(0, 4)));
    }, log);
    await schritt('Kapitel öffnen (Register-Liste: Küche)', async () => {
      await p.locator('.kapliste .kap').first().tap(); await p.waitForSelector('.kapkopf'); await p.waitForSelector('.ut .zeile'); await breit('Kapitel');
      await p.waitForTimeout(400); await p.screenshot({ path: path.join(BILD, tag + '-2-kapitel.png') });
    }, log);
    await schritt('Karte öffnen, „Warum“ aufklappen', async () => {
      await p.locator('.ut .zeile').nth(1).tap(); await p.waitForSelector('.k-kopf h1');
      await p.locator('details.warum summary').tap(); if (!(await p.locator('details.warum[open]').count())) throw new Error('nicht offen');
      await breit('Karte'); await p.waitForTimeout(400); await p.screenshot({ path: path.join(BILD, tag + '-3-karte.png'), fullPage: false });
    }, log);
    await schritt('Merken und Merkliste', async () => {
      await p.locator('.merk').tap(); await p.waitForFunction(() => document.querySelector('.merk').getAttribute('aria-pressed') === 'true');
      await p.goto(URL0 + '#/merk'); await p.waitForSelector('.zeilen .zeile');
    }, log);
    await schritt('Suche „Espresso“ findet den Latte-Kniff (k01)', async () => {
      await p.goto(URL0 + '#/suche'); await p.waitForSelector('#suchfeld'); await p.locator('#suchfeld').fill('Espresso');
      await p.waitForSelector('#treffer a[href*="/k01"]', { timeout: 4000 }); await breit('Suche');
      await p.waitForTimeout(400); await p.screenshot({ path: path.join(BILD, tag + '-4-suche.png') });
      await p.locator('#treffer a[href*="/k01"]').first().tap(); await p.waitForSelector('.k-kopf h1');
      const t = await p.locator('.k-kopf h1').textContent(); if (!/Latte/.test(t)) throw new Error(t);
      await p.waitForTimeout(300); await p.waitForTimeout(400); await p.screenshot({ path: path.join(BILD, tag + '-5-latte.png') });
    }, log);
    await schritt('Filter: 5 Minuten + ohne Einkauf + spart am meisten', async () => {
      await p.goto(URL0 + '#/suche'); await p.waitForSelector('#suchfeld'); await p.locator('#suchfeld').fill('');
      for (const f of ['fuenf', 'ohne']) await p.locator('[data-f="' + f + '"]').tap();
      await p.waitForSelector('#treffer .zeile'); const n1 = await p.locator('#treffer .zeile').count(); if (!n1) throw new Error('keine Treffer');
      await p.locator('[data-f="fuenf"]').tap(); await p.locator('[data-f="ohne"]').tap(); await p.locator('[data-f="spar"]').tap();
      await p.waitForSelector('#treffer .zeile');
    }, log);
    await schritt('Finger-weg-Karte ohne Schritte', async () => {
      await p.goto(URL0 + '#/n/billiger/db07'); await p.waitForSelector('.fw-karte'); if (await p.locator('.schritte').count()) throw new Error('hat Schritte');
      await p.waitForTimeout(400); await p.screenshot({ path: path.join(BILD, tag + '-6-fingerweg.png') });
    }, log);
    await schritt('Mythos-Karte mit Stempel', async () => {
      await p.goto(URL0 + '#/n/zweck/z16'); await p.waitForSelector('.stempel'); await p.waitForTimeout(400); await p.screenshot({ path: path.join(BILD, tag + '-7-mythos.png') });
    }, log);
    await schritt('Kombinator (Aus dem, was da ist)', async () => {
      await p.goto(URL0 + '#/k/daheim'); await p.waitForSelector('#kbchips .chip');
      for (const z of ['Mehl', 'Ei', 'Milch']) await p.locator('#kbchips .chip[data-z="' + z + '"]').tap();
      await p.waitForSelector('#kbtreffer .zeile');
    }, log);
    await schritt('Finder (Zweckentfremden)', async () => {
      await p.goto(URL0 + '#/k/zweck'); await p.waitForSelector('#fffeld'); await p.locator('#fffeld').fill('Stift');
      const n = await p.locator('#ffliste > div:not([hidden])').count(); if (!n) throw new Error('nichts');
    }, log);
    await schritt('Foto mit Urheber (Commons)', async () => {
      await p.goto(URL0 + '#/n/kueche/k01'); await p.waitForSelector('.foto figcaption'); const t = await p.locator('.foto figcaption').textContent(); if (!/Lizenz/.test(t)) throw new Error(t);
    }, log);
    await schritt('alle 13 Kapitel laden ohne Fehler', async () => {
      const ids = await p.evaluate(() => [...document.querySelectorAll('.reiter a[data-k]')].map(a => a.getAttribute('data-k')).filter(Boolean));
      for (const id of ids) { await p.goto(URL0 + '#/k/' + id); await p.waitForSelector('.kapkopf'); await breit(id); }
    }, log);
    if (fehler.length) log.push('FEHL Konsole/Netz: ' + [...new Set(fehler)].slice(0, 6).join(' | '));
    else log.push('ok   keine Konsolenfehler');
    console.log('== ' + tag); log.forEach(l => console.log('  ' + l));
    if (log.some(l => l.startsWith('FEHL'))) alleOk = false;
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(alleOk ? 'ALLES OK' : 'ES GIBT FEHLER');
})();
