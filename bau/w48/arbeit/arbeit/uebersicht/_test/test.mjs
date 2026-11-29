// Prüft die Übersicht: Kacheln, Blätter, Suche, Chips, Zurück-Geste, Kopieren, Hell/Dunkel, Tippflächen, Querformat, Konsole.
// Aufruf im Ordner der Übersicht:  nice -n 15 node _test/test.mjs [port]     (startet einen eigenen kleinen Server)
// Fotos landen in fotos/ (Pixeldichte 2).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node-tools/node_modules/playwright'); }
const { chromium } = playwright;

const ORT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const FOTOS = path.join(ORT, 'fotos');
fs.mkdirSync(FOTOS, { recursive: true });
const PORT = Number(process.argv[2] || 8791);

// Server: die Übersicht unter /alle/, die Versions-Quellen der Apps als kleine Platzhalter
const STUB = {
  '/version.json': '{"version":"4.97.0"}',
  '/mischpult/index.html': '<p id="version">Version 0.2</p>',
  '/mein-vorteil/sw.js': "const C = 'mein-vorteil-13';",
  '/atem/app.js': "const VERSION = '0.2.3';",
  '/foto/typen.js': "export const VERSION = '0.7.0';",
  '/ticke/kern.js': "const VERSION = '0.3.0';",
  '/c2/sw.js': "const VERSION = '0.6.0';",
  '/kaninchenbau/app.js': "const VERSION = '0.2.1';",
  '/Deutsch-Mit-Xander/fassung.json': '{"fassung":"888"}'
};
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (u.startsWith('/alle/')) {
    const f = path.join(ORT, u.slice(6) || 'index.html');
    if (f.startsWith(ORT) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); return r.end(fs.readFileSync(f)); }
  }
  if (u === '/favicon.ico') { r.writeHead(204); return r.end(); }
  if (STUB[u]) { r.writeHead(200, { 'content-type': TYP[path.extname(u)] || 'text/plain' }); return r.end(STUB[u]); }
  r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end('<!doctype html><title>App</title><p>App-Platzhalter</p>');
});
await new Promise(res => server.listen(PORT, '127.0.0.1', res));
const BASIS = `http://127.0.0.1:${PORT}/alle/index.html`;

let fehlerZahl = 0;
const ok = (bed, text) => { if (bed) console.log('  ok  ', text); else { fehlerZahl++; console.log('  FEHLER', text); } };
const browser = await chromium.launch();

async function neueSeite(vp, schema = 'light', mobil = true) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: mobil, hasTouch: mobil, colorScheme: schema, locale: 'de-DE' });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: `http://127.0.0.1:${PORT}` });
  const page = await ctx.newPage();
  // Kurzlinks (*.pages.dev) sind aus der Sandbox nicht erreichbar: Antwort vortäuschen, Adresse prüfen
  await ctx.route(/https:\/\/[a-z0-9-]+\.pages\.dev\/.*/, r => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>kurz</title>ok' }));
  const konsole = [];
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', e => konsole.push('pageerror: ' + e.message));
  await page.addInitScript(() => {
    window.__cls = 0;
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
  });
  return { ctx, page, konsole };
}

// Tippflächen ≥ 44 px, kein seitliches Scrollen, Namen passen in die Kachel
async function pruefeFlaeche(page, wo) {
  const r = await page.evaluate(() => {
    const klein = [];
    const sichtbar = el => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && b.width > 0 && b.height > 0; };
    const dlg = document.querySelector('dialog[open]');
    const wurzel = dlg || document;
    wurzel.querySelectorAll('a, button, input, summary').forEach(el => {
      if (!sichtbar(el)) return;
      if (dlg && !dlg.contains(el)) return;
      const b = el.getBoundingClientRect();
      if (b.width < 44 - .5 || b.height < 44 - .5) klein.push(`${el.tagName.toLowerCase()}.${el.className || ''} „${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}“ ${Math.round(b.width)}×${Math.round(b.height)}`);
    });
    const namen = [...document.querySelectorAll('.k-name')].filter(n => n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1).map(n => n.textContent);
    const plak = [...document.querySelectorAll('.plak')].filter(n => n.scrollWidth > n.clientWidth + 1).map(n => n.textContent);
    const gekuerzt = [...document.querySelectorAll('body *')].filter(el => { const s = getComputedStyle(el); return s.textOverflow === 'ellipsis' && s.visibility !== 'hidden' && el.getClientRects().length && el.scrollWidth > el.clientWidth + 1; }).map(el => el.textContent.trim());
    return { klein, breit: document.documentElement.scrollWidth - innerWidth, namen, plak, gekuerzt };
  });
  ok(r.klein.length === 0, `${wo}: Tippflächen ≥ 44 px${r.klein.length ? ' – zu klein: ' + r.klein.join(' | ') : ''}`);
  ok(r.breit <= 0, `${wo}: kein seitliches Scrollen (${r.breit})`);
  ok(r.namen.length === 0, `${wo}: alle Namen passen in die Kachel${r.namen.length ? ' – ' + r.namen.join(', ') : ''}`);
  ok(r.plak.length === 0, `${wo}: Plaketten ungekürzt${r.plak.length ? ' – ' + r.plak.join(', ') : ''}`);
  ok(r.gekuerzt.length === 0, `${wo}: kein Text mit … gekürzt${r.gekuerzt.length ? ' – ' + r.gekuerzt.join(' | ') : ''}`);
}

const ANSICHTEN = [
  { name: '428-hoch', vp: { width: 428, height: 926 } },
  { name: '926-quer', vp: { width: 926, height: 428 } },
  { name: '760-auf', vp: { width: 760, height: 1000 } }
];

for (const schema of ['light', 'dark']) {
  for (const a of ANSICHTEN) {
    console.log(`\n${a.name} ${schema}`);
    const { ctx, page, konsole } = await neueSeite(a.vp, schema);
    await page.goto(BASIS);
    await page.waitForTimeout(2200); // Versionen frisch lesen lassen
    const n = await page.locator('.kachel').count();
    ok(n === 22, `22 Kacheln (${n})`);
    const frisch = await page.locator('.kachel[data-id="synq"] .plak[data-ver]').textContent();
    ok(frisch === '4.97.0', `Version frisch gelesen (${frisch})`);
    const cls = await page.evaluate(() => window.__cls);
    ok(cls < 0.01, `kein Layout-Sprung (CLS ${cls.toFixed(4)})`);
    await pruefeFlaeche(page, 'Startseite');
    await page.screenshot({ path: path.join(FOTOS, `${a.name}-${schema}-start.png`) });
    if (a.name === '428-hoch') await page.screenshot({ path: path.join(FOTOS, `${a.name}-${schema}-ganz.png`), fullPage: true });
    // Blatt einer App
    await page.locator('.kachel[data-id="synq"] .k-info').click();
    await page.waitForTimeout(400);
    ok(await page.locator('dialog[open]').count() === 1, 'i öffnet das Blatt');
    await pruefeFlaeche(page, 'Blatt Synquenzer');
    await page.screenshot({ path: path.join(FOTOS, `${a.name}-${schema}-blatt-synq.png`) });
    await page.locator('dialog [data-zu]').click();
    await page.waitForTimeout(400);
    ok(await page.locator('dialog[open]').count() === 0, 'Schließen-Knopf schließt');
    // Was ist neu
    await page.locator('#neu-knopf').click();
    await page.waitForTimeout(400);
    await pruefeFlaeche(page, 'Blatt Was ist neu');
    await page.screenshot({ path: path.join(FOTOS, `${a.name}-${schema}-blatt-neu.png`) });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    ok(await page.locator('dialog[open]').count() === 0, 'Esc schließt');
    ok(konsole.length === 0, `Konsole ohne Fehler${konsole.length ? ': ' + konsole.join(' | ') : ''}`);
    await ctx.close();
  }
}

console.log('\nBedienung 428 hochkant (Touch)');
{
  const { ctx, page, konsole } = await neueSeite({ width: 428, height: 926 });
  await page.goto(BASIS);
  await page.waitForTimeout(600);
  // Neu-Plaketten und Zahl
  const neuZahl = await page.locator('#neu-zahl').textContent();
  const neuPlak = await page.locator('.plak.neu').count();
  ok(Number(neuZahl) === neuPlak && neuPlak > 0, `Neu-Zahl ${neuZahl} = Plaketten ${neuPlak}`);
  // Chips filtern, nochmal tippen zeigt alles
  await page.locator('.chip[data-gruppe="lernen"]').tap();
  ok(await page.locator('.kachel').count() === 7, 'Chip Lernen: 7 Kacheln');
  await page.screenshot({ path: path.join(FOTOS, '428-chip-lernen.png') });
  await page.locator('.chip[data-gruppe="lernen"]').tap();
  ok(await page.locator('.kachel').count() === 22, 'Chip nochmal: alle 22');
  // Brauche-Zeile → Blatt → Eintrag → App-Blatt bei „Brauche ich von dir“
  await page.locator('#brauche').tap();
  await page.waitForTimeout(350);
  ok(await page.evaluate(() => location.hash) === '#brauche', 'Brauche-Blatt offen (#brauche)');
  await page.screenshot({ path: path.join(FOTOS, '428-blatt-brauche.png') });
  await page.locator('.br-liste a[href="#app=atem"]').tap();
  await page.waitForTimeout(350);
  ok(await page.evaluate(() => location.hash) === '#app=atem', 'Eintrag öffnet das App-Blatt (#app=atem)');
  const braSichtbar = await page.evaluate(() => { const b = document.querySelector('dialog .bra').getBoundingClientRect(); return b.top >= 0 && b.bottom <= innerHeight; });
  ok(braSichtbar, 'Blatt springt zu „Brauche ich von dir“');
  await page.goBack(); await page.waitForTimeout(350);
  ok(await page.evaluate(() => location.hash) === '#brauche' && await page.locator('dialog[open]').count() === 1, 'Zurück: wieder im Brauche-Blatt');
  await page.goBack(); await page.waitForTimeout(400);
  ok(await page.locator('dialog[open]').count() === 0 && await page.evaluate(() => location.hash) === '', 'Zurück: Blatt zu, Startseite');
  // Blättern im App-Blatt ersetzt den Schritt (Zurück schließt direkt)
  await page.locator('.kachel[data-id="synq"] .k-info').tap();
  await page.waitForTimeout(350);
  await page.locator('dialog .blaettern button').nth(1).tap();
  await page.waitForTimeout(200);
  ok(await page.evaluate(() => location.hash) === '#app=mischpult', 'Blättern: nächste App');
  await page.goBack(); await page.waitForTimeout(400);
  ok(await page.locator('dialog[open]').count() === 0, 'Zurück nach Blättern: Blatt zu');
  // Kopieren
  await page.locator('.kachel[data-id="atem"] .k-info').tap();
  await page.waitForTimeout(350);
  await page.locator('dialog .kopie').tap();
  await page.waitForTimeout(200);
  const kopiert = await page.evaluate(() => navigator.clipboard.readText());
  ok(kopiert === 'https://atem-app.pages.dev', `Adresse kopiert (${kopiert})`);
  ok((await page.locator('dialog .kopie').textContent()).includes('Kopiert'), 'Knopf zeigt „Kopiert“');
  await page.screenshot({ path: path.join(FOTOS, '428-blatt-atem-kopiert.png') });
  // Tipp auf den abgedunkelten Rand schließt
  await page.mouse.click(214, 20);
  await page.waitForTimeout(400);
  ok(await page.locator('dialog[open]').count() === 0, 'Tipp neben das Blatt schließt');
  // Suche
  await page.locator('#suche').fill('chor');
  await page.waitForTimeout(100);
  const t = await page.locator('.treffer li').count();
  ok(t > 0 && await page.locator('.kachel').count() > 0, `Suche „chor“: Kacheln und ${t} Text-Treffer`);
  await page.screenshot({ path: path.join(FOTOS, '428-suche-chor.png') });
  await page.locator('#suche').fill('xyzq');
  ok(await page.locator('#leer').isVisible(), 'Suche ohne Treffer: „Nichts gefunden.“');
  await page.locator('#suche').fill('wo finde video');
  ok(await page.locator('.treffer a[href="#finden"]').count() > 0, 'Suche findet Wege im Synquenzer');
  await page.locator('.treffer a[href="#finden"]').first().tap();
  await page.waitForTimeout(400);
  ok(await page.locator('dialog details#finden[open]').count() === 1, 'Weg-Treffer öffnet Synquenzer-Blatt mit den Wegen');
  await page.goBack(); await page.waitForTimeout(400);
  await page.locator('#suche').fill('rom');
  await Promise.all([page.waitForURL(/rom-app\.pages\.dev/), page.locator('#suche').press('Enter')]);
  ok(page.url().includes('rom-app.pages.dev'), 'Enter öffnet den ersten Namens-Treffer (Rom)');
  await page.goBack(); await page.waitForTimeout(300);
  // Kachel antippen öffnet die App
  await page.locator('#suche').fill('');
  await page.locator('#suche').dispatchEvent('input');
  await Promise.all([page.waitForURL(/kaninchenbau\.pages\.dev/), page.locator('.kachel[data-id="kb"] .k-link').tap()]);
  ok(page.url().includes('kaninchenbau.pages.dev'), 'Kachel öffnet die App');
  // Hell/Dunkel
  await page.goto(BASIS); await page.waitForTimeout(300);
  await page.locator('#thema').tap();
  ok(await page.evaluate(() => document.documentElement.dataset.theme) === 'light', 'Thema: Hell');
  await page.locator('#thema').tap();
  ok(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'Thema: Dunkel');
  await page.reload(); await page.waitForTimeout(200);
  ok(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'Thema bleibt nach Neuladen');
  await page.locator('#thema').tap();
  ok(await page.evaluate(() => !document.documentElement.dataset.theme), 'Thema: Auto');
  ok(konsole.length === 0, `Konsole ohne Fehler${konsole.length ? ': ' + konsole.join(' | ') : ''}`);
  await ctx.close();
}

console.log('\nLange drücken (Maus) und alte Adressen');
{
  const { ctx, page, konsole } = await neueSeite({ width: 428, height: 926 }, 'light', false);
  await page.goto(BASIS); await page.waitForTimeout(300);
  await page.locator('.kachel[data-id="foto"]').scrollIntoViewIfNeeded();
  const b = await page.locator('.kachel[data-id="foto"] .k-link').boundingBox();
  await page.mouse.move(b.x + 30, b.y + b.height - 20);
  await page.mouse.down(); await page.waitForTimeout(650); await page.mouse.up();
  await page.waitForTimeout(400);
  ok(page.url().includes('/alle/') && await page.evaluate(() => location.hash) === '#app=foto', 'Lange drücken öffnet das Info-Blatt, nicht die App');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  await page.locator('.kachel[data-id="foto"]').click({ button: 'right' });
  await page.waitForTimeout(350);
  ok(await page.evaluate(() => location.hash) === '#app=foto', 'Rechtsklick öffnet das Info-Blatt');
  for (const [h, pruef, text] of [
    ['#woche=2026-11-16', '.wo[aria-pressed="true"]', 'alte Adresse #woche=… öffnet „Was ist neu“ bei der Woche'],
    ['#finden', 'details#finden[open]', 'alte Adresse #finden öffnet die Wege'],
    ['#app=kb', '#blatt-titel', 'alte Adresse #app=kb öffnet das Blatt']
  ]) {
    await page.goto(BASIS + h); await page.waitForTimeout(400);
    ok(await page.locator('dialog[open] ' + pruef).count() === 1, text);
    if (h === '#woche=2026-11-16') await page.screenshot({ path: path.join(FOTOS, '428-woche-voriges.png') });
  }
  ok(konsole.length === 0, `Konsole ohne Fehler${konsole.length ? ': ' + konsole.join(' | ') : ''}`);
  await ctx.close();
}

console.log('\nLange drücken mit dem Finger, Wischen, Blättern-Knöpfe');
for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }]) {
  const { ctx, page, konsole } = await neueSeite(vp);
  const cdp = await ctx.newCDPSession(page);
  const finger = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await page.goto(BASIS); await page.waitForTimeout(300);
  // Loslassen nach dem langen Drücken darf nichts im eben geöffneten Blatt treffen (Öffnen-Knopf, abgedunkelter Rand)
  for (const id of ['synq', 'mischpult', 'foto']) {
    await page.locator(`.kachel[data-id="${id}"]`).scrollIntoViewIfNeeded();
    const b = await page.locator(`.kachel[data-id="${id}"] .k-link`).boundingBox();
    await finger('touchStart', b.x + b.width / 2 - 20, b.y + b.height / 2 + 20); await page.waitForTimeout(900);
    await finger('touchEnd'); await page.waitForTimeout(600);
    ok(page.url().includes('/alle/') && await page.evaluate(() => location.hash) === `#app=${id}` && await page.locator('dialog[open]').count() === 1,
      `${vp.width}: ${id} lange drücken – Blatt bleibt offen, App nicht geöffnet`);
    if (page.url().includes('/alle/') && await page.locator('dialog[open]').count()) { await page.locator('dialog [data-zu]').tap(); await page.waitForTimeout(400); }
    else { await page.goto(BASIS); await page.waitForTimeout(300); }
  }
  // Wischen, das auf einer Kachel beginnt: scrollt, öffnet nichts
  await page.evaluate(() => scrollTo(0, 0));
  const w = await page.locator('.kachel[data-id="mischpult"] .k-link').boundingBox();
  await finger('touchStart', w.x + w.width / 2, w.y + w.height / 2);
  for (let i = 1; i <= 8; i++) { await finger('touchMove', w.x + w.width / 2, w.y + w.height / 2 - i * 25); await page.waitForTimeout(30); }
  await page.waitForTimeout(600); await finger('touchEnd'); await page.waitForTimeout(400);
  ok(page.url().includes('/alle/') && await page.locator('dialog[open]').count() === 0 && await page.evaluate(() => scrollY) > 0, `${vp.width}: Wischen auf einer Kachel scrollt und öffnet nichts`);
  // danach öffnet ein kurzer Tipp die App ganz normal
  await page.locator('.kachel[data-id="atem"]').scrollIntoViewIfNeeded();
  await Promise.all([page.waitForURL(/atem-app\.pages\.dev/, { timeout: 3000 }).catch(() => {}), page.locator('.kachel[data-id="atem"] .k-name').tap()]);
  ok(page.url().includes('atem-app.pages.dev'), `${vp.width}: kurzer Tipp danach öffnet die App`);
  await page.goBack(); await page.waitForTimeout(300);
  // Blättern-Knöpfe in jedem App-Blatt: Namen ungekürzt
  const ids = await page.evaluate(() => [...document.querySelectorAll('.kachel')].map(k => k.dataset.id));
  const gekuerzt = [];
  for (const id of ids) {
    await page.evaluate(i => { location.hash = 'app=' + i; }, id); await page.waitForTimeout(60);
    gekuerzt.push(...await page.evaluate(() => [...document.querySelectorAll('dialog[open] .blaettern button')].filter(b => getComputedStyle(b).visibility !== 'hidden' && b.scrollWidth > b.clientWidth + 1).map(b => b.textContent.trim())));
  }
  ok(gekuerzt.length === 0, `${vp.width}: Blättern-Knöpfe aller ${ids.length} Blätter ungekürzt${gekuerzt.length ? ' – ' + gekuerzt.join(' | ') : ''}`);
  ok(konsole.length === 0, `Konsole ohne Fehler${konsole.length ? ': ' + konsole.join(' | ') : ''}`);
  await ctx.close();
}

await browser.close();
server.close();
console.log(fehlerZahl ? `\n${fehlerZahl} FEHLER` : '\nAlles in Ordnung.');
process.exit(fehlerZahl ? 1 : 0);
