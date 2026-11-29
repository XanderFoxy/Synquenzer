// Prüft die Übersicht: Kacheln, Blätter, Suche, Chips, Zurück-Geste, Kopieren, Hell/Dunkel, Tippflächen, Querformat, Konsole.
// Aufruf:  NODE_PATH=$(npm root -g) nice -n 15 node _test/test.mjs [port] [ordner]     (startet einen eigenen kleinen Server)
//   ordner = die Übersicht, die geprüft wird (auch über UEBERSICHT_ORT). Standard: die veröffentlichte Fassung (push/uebersicht).
//   Alle erwarteten Zahlen (Kacheln, Kacheln je Chip, Neu-Zahl, Versionen, Wochen, Reihenfolge) liest der Test aus der geprüften
//   Seite selbst: APPS und GRUPPEN aus index.html, Texte und Verlauf aus <script id="daten">. Nichts davon steht fest im Test.
// Fotos landen in fotos/ neben _test (oder UEBERSICHT_FOTOS), nie im geprüften Ordner (Pixeldichte 2).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node-tools/node_modules/playwright'); }
const { chromium } = playwright;

const HIER = path.dirname(fileURLToPath(import.meta.url));
const STANDARD_ORT = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/push/uebersicht';
const ORT = path.resolve(process.env.UEBERSICHT_ORT || process.argv[3] || STANDARD_ORT);
if (!fs.existsSync(path.join(ORT, 'index.html'))) { console.error(`Keine index.html in ${ORT} – Ordner als 2. Argument oder UEBERSICHT_ORT angeben.`); process.exit(2); }
const FOTOS = path.resolve(process.env.UEBERSICHT_FOTOS || path.join(HIER, '..', 'fotos'));
fs.mkdirSync(FOTOS, { recursive: true });
const PORT = Number(process.argv[2] || 8791);

/* ---------- Erwartung aus der Seite selbst ---------- */
const HTML = fs.readFileSync(path.join(ORT, 'index.html'), 'utf8');
const ausSkript = (name, re) => {
  const m = HTML.match(re);
  if (!m) { console.error(`${name} nicht in index.html gefunden`); process.exit(2); }
  return vm.runInNewContext('(' + m[1] + ')');
};
const APPS = ausSkript('APPS', /\bconst APPS = (\[[\s\S]*?\n\]);/);
const GRUPPEN = ausSkript('GRUPPEN', /\bconst GRUPPEN = (\{[^;]*?\});/);
const WEGE_ZEIGEN = /\bconst WEGE_ZEIGEN = true\b/.test(HTML);
const DATEN = JSON.parse(ausSkript('daten', /<script id="daten" type="application\/json">([\s\S]*?)<\/script>/) && HTML.match(/<script id="daten" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const HAUPT = (DATEN.apps && DATEN.apps.haupt) || [], WZ = (DATEN.apps && DATEN.apps.werkzeuge) || [], VERLAUF = (DATEN.verlauf && DATEN.verlauf.apps) || {};
// Zusammenführen nach denselben Regeln wie die Seite: APPS, dann Texte ohne APPS-Zeile, dann Werkzeuge ohne beides
const inApps = id => APPS.some(a => a.id === id);
const LISTE = [
  ...APPS.map(a => {
    const t = HAUPT.find(x => x.id === a.id) || {}, w = WZ.find(x => x.id === a.id) || {};
    return { ...w, ...t, ...a, ver: a.ver || t.version || '', link: a.adr ? 'https://' + a.adr.replace(/^https?:\/\//, '') : a.link };
  }),
  ...HAUPT.filter(t => !inApps(t.id)).map(t => ({ ...t, ver: t.version || '' })),
  ...WZ.filter(w => !inApps(w.id) && !HAUPT.some(t => t.id === w.id)).map(w => ({ gruppe: 'werkzeuge', ...w }))
];
const gruppeVon = a => (Object.prototype.hasOwnProperty.call(GRUPPEN, a.gruppe) ? a.gruppe : '');
const REIHE = [...Object.keys(GRUPPEN), ''].flatMap(g => LISTE.filter(a => gruppeVon(a) === g));
const CHIPS = Object.keys(GRUPPEN).filter(g => LISTE.some(a => gruppeVon(a) === g));
const proGruppe = g => LISTE.filter(a => gruppeVon(a) === g).length;
const jetzt = new Date(), wtag = (jetzt.getDay() + 6) % 7;
const DIESE = new Date(Date.UTC(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() - wtag)).toISOString().slice(0, 10);
const wochenVon = id => (VERLAUF[id] && VERLAUF[id].wochen) || [];
const NEU = LISTE.filter(a => wochenVon(a.id).some(w => w.von === DIESE)).map(a => a.id);
const ALLE_VON = [...new Set(LISTE.flatMap(a => wochenVon(a.id).map(w => w.von)))].sort().reverse();
const WOCHE_VORIGE = ALLE_VON[1] || ALLE_VON[0] || null; // für die alte Adresse #woche=…
const OFFEN = LISTE.flatMap(a => (Array.isArray(a.brauche) ? a.brauche : []).slice(0, 9).map(t => [a, t]));
const norm = s => String(s).toLowerCase().replace(/­/g, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const ersterNamensTreffer = wort => LISTE.find(a => norm([a.name, a.chip || '', a.adr || '', GRUPPEN[gruppeVon(a)] || ''].join(' ')).includes(norm(wort)));
// Apps für die Bedien-Schritte: die gewohnten, sonst die erste passende in der Reihenfolge der Seite
const hat = id => REIHE.some(a => a.id === id);
const waehle = (wunsch, passt = a => a.adr) => (hat(wunsch) && passt(REIHE.find(a => a.id === wunsch)) ? wunsch : (REIHE.find(passt) || REIHE[0]).id);
const app = id => REIHE.find(a => a.id === id);
const BLATT_APP = waehle('synq', () => true);
const KOPIER_APP = waehle('atem');
const OEFFNE_APP = waehle('kb', a => a.adr && !a.extern);
const TIPP_APP = waehle('atem', a => a.adr && !a.extern);
const WISCH_APP = waehle('mischpult', () => true);
const MAUS_APP = waehle('foto', () => true);
const FINGER_APPS = [...new Set(['synq', 'mischpult', 'foto'].map(id => waehle(id, () => true)))];
const zielVon = id => new URL(app(id).link).href; // so steht die Adresse nach dem Öffnen in der Leiste

// Versions-Quellen der Apps als kleine Platzhalter: je App eine Fassung weiter als die bekannte (ver), damit sichtbar wird,
// dass die Seite frisch gelesen hat. Der Text wird aus dem Muster der Seite gebaut und gegen das Muster geprüft.
function musterText(muster, wert) {
  const s = muster.source
    .replace(/\((?!\?)(?:\\.|[^()\\])*\)/, '\u0000') // die eine Klammer = der Wert
    .replace(/\\s[*?]/g, '').replace(/\\s\+?/g, ' ') // \s* → nichts, \s+ → ein Leerzeichen
    .replace(/\\(.)/g, '$1') // \. → .
    .replace('\u0000', () => wert);
  const m = s.match(muster);
  return m && m[1] === wert ? s : null;
}
const STUB = {}, FRISCH = {}, OHNE_STUB = [];
for (const a of LISTE) {
  const q = a.quelle;
  if (!q || !q.url || !q.muster) continue;
  const u = new URL(q.url, `http://127.0.0.1:${PORT}/alle/index.html`), vor = q.vor || '';
  const basis = String(a.ver || '').startsWith(vor) ? String(a.ver || '').slice(vor.length) : String(a.ver || '');
  const wert = basis.replace(/(\d+)(?!.*\d)/, n => String(Number(n) + 1));
  const text = a.ver && wert && u.host === `127.0.0.1:${PORT}` ? musterText(q.muster, wert) : null;
  if (!text) { OHNE_STUB.push(a.id); continue; }
  STUB[u.pathname] = (STUB[u.pathname] ? STUB[u.pathname] + '\n' : '') + text;
  FRISCH[a.id] = vor + wert;
}

const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (u.startsWith('/alle/')) {
    const f = path.join(ORT, u.slice(6) || 'index.html');
    if (f.startsWith(ORT + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TYP[path.extname(f)] || 'application/octet-stream' }); return r.end(fs.readFileSync(f)); }
  }
  if (u === '/favicon.ico') { r.writeHead(204); return r.end(); }
  if (STUB[u] != null) { r.writeHead(200, { 'content-type': TYP[path.extname(u)] || 'text/plain' }); return r.end(STUB[u]); }
  r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end('<!doctype html><title>App</title><p>App-Platzhalter</p>');
});
await new Promise(res => server.listen(PORT, '127.0.0.1', res));
const BASIS = `http://127.0.0.1:${PORT}/alle/index.html`;

console.log(`Geprüft: ${ORT}`);
console.log(`Aus der Seite: ${LISTE.length} Kacheln · ${CHIPS.map(g => `${GRUPPEN[g]} ${proGruppe(g)}`).join(' · ')}${proGruppe('') ? ` · Weitere ${proGruppe('')}` : ''}`
  + ` · Neu diese Woche (ab ${DIESE}): ${NEU.length} · Brauche: ${OFFEN.length} · frisch prüfbar: ${Object.keys(FRISCH).length}`
  + (OHNE_STUB.length ? ` (ohne Platzhalter: ${OHNE_STUB.join(', ')})` : ''));

let fehlerZahl = 0, okZahl = 0;
const ok = (bed, text) => { if (bed) { okZahl++; console.log('  ok  ', text); } else { fehlerZahl++; console.log('  FEHLER', text); } };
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
const geheZu = (page, id) => Promise.all([page.waitForURL(u => u.href.startsWith(zielVon(id)), { timeout: 3000 }).catch(() => {}), page.locator(`.kachel[data-id="${id}"] .k-link`).tap()]);

// Tippflächen ≥ 44 px, kein seitliches Scrollen, Namen passen in die Kachel. Ist ein Blatt offen, zählt nur das Blatt.
async function pruefeFlaeche(page, wo) {
  const r = await page.evaluate(() => {
    const klein = [];
    const sichtbar = el => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && b.width > 0 && b.height > 0; };
    const dlg = document.querySelector('dialog[open]');
    const wurzel = dlg || document.body;
    const wo = el => { const k = el.closest('[data-id]'); return k ? k.dataset.id + ': ' : ''; };
    wurzel.querySelectorAll('a, button, input, summary').forEach(el => {
      if (!sichtbar(el)) return;
      const b = el.getBoundingClientRect();
      if (b.width < 44 - .5 || b.height < 44 - .5) klein.push(`${el.tagName.toLowerCase()}.${el.className || ''} „${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}“ ${Math.round(b.width)}×${Math.round(b.height)}`);
    });
    const namen = [...wurzel.querySelectorAll('.k-name')].filter(n => n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1).map(n => wo(n) + n.textContent);
    const plak = [...wurzel.querySelectorAll('.plak')].filter(n => n.scrollWidth > n.clientWidth + 1).map(n => `${wo(n)}„${n.textContent}“ ${n.clientWidth}/${n.scrollWidth}px`);
    const gekuerzt = [...wurzel.querySelectorAll('*')].filter(el => { const s = getComputedStyle(el); return s.textOverflow === 'ellipsis' && s.visibility !== 'hidden' && el.getClientRects().length && el.scrollWidth > el.clientWidth + 1; }).map(el => wo(el) + el.textContent.trim());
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
    // Versionen frisch lesen lassen (die Seite liest sie im Leerlauf, spätestens nach 1,5 s)
    await page.waitForFunction(f => Object.entries(f).every(([id]) => { const el = document.querySelector(`.kachel[data-id="${id}"] .plak[data-ver]`); return el && el.dataset.frisch === '1'; }), FRISCH, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(300);
    const n = await page.locator('.kachel').count();
    ok(n === LISTE.length, `${LISTE.length} Kacheln (${n})`);
    const ver = await page.evaluate(f => Object.entries(f).map(([id, soll]) => { const el = document.querySelector(`.kachel[data-id="${id}"] .plak[data-ver]`); return [id, soll, el ? el.textContent : null, !!el && el.dataset.frisch === '1']; }), FRISCH);
    const falsch = ver.filter(([, soll, ist, frisch]) => ist !== soll || !frisch);
    ok(falsch.length === 0, `Versionen frisch gelesen (${ver.length - falsch.length}/${ver.length}${ver.length ? ', z. B. ' + ver[0][0] + ' ' + ver[0][2] : ''})${falsch.length ? ' – ' + falsch.map(([id, soll, ist]) => `${id}: ${ist} statt ${soll}`).join(', ') : ''}`);
    const cls = await page.evaluate(() => window.__cls);
    ok(cls < 0.01, `kein Layout-Sprung (CLS ${cls.toFixed(4)})`);
    await pruefeFlaeche(page, 'Startseite');
    await page.screenshot({ path: path.join(FOTOS, `${a.name}-${schema}-start.png`) });
    if (a.name === '428-hoch') await page.screenshot({ path: path.join(FOTOS, `${a.name}-${schema}-ganz.png`), fullPage: true });
    // Blatt einer App
    await page.locator(`.kachel[data-id="${BLATT_APP}"] .k-info`).click();
    await page.waitForTimeout(400);
    ok(await page.locator('dialog[open]').count() === 1, 'i öffnet das Blatt');
    await pruefeFlaeche(page, `Blatt ${app(BLATT_APP).name}`);
    await page.screenshot({ path: path.join(FOTOS, `${a.name}-${schema}-blatt-${BLATT_APP}.png`) });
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
  // Neu-Plaketten und Zahl (Apps mit einem Eintrag in der Woche ab Montag DIESE)
  const neuZahl = await page.locator('#neu-zahl').textContent();
  const neuSichtbar = await page.locator('#neu-zahl').isVisible();
  const neuPlak = await page.locator('.plak.neu').count();
  ok(NEU.length ? neuSichtbar && Number(neuZahl) === NEU.length && neuPlak === NEU.length : !neuSichtbar && neuPlak === 0,
    `Neu-Zahl ${neuSichtbar ? neuZahl : '(aus)'} = Plaketten ${neuPlak} = Apps mit Eintrag ab ${DIESE}: ${NEU.length}`);
  // Chips filtern, nochmal tippen zeigt alles
  const chips = await page.locator('.chip').evaluateAll(cs => cs.map(c => c.dataset.gruppe));
  ok(chips.join() === CHIPS.join(), `Chips ${CHIPS.map(g => GRUPPEN[g]).join(' · ')}${chips.join() === CHIPS.join() ? '' : ' – auf der Seite: ' + chips.join(', ')}`);
  for (const g of CHIPS) {
    await page.locator(`.chip[data-gruppe="${g}"]`).tap();
    const n = await page.locator('.kachel').count();
    ok(n === proGruppe(g), `Chip ${GRUPPEN[g]}: ${proGruppe(g)} Kacheln (${n})`);
    if (g === 'lernen') await page.screenshot({ path: path.join(FOTOS, '428-chip-lernen.png') });
    await page.locator(`.chip[data-gruppe="${g}"]`).tap();
    const alle = await page.locator('.kachel').count();
    ok(alle === LISTE.length, `Chip ${GRUPPEN[g]} nochmal: alle ${LISTE.length} (${alle})`);
  }
  // Brauche-Zeile → Blatt → Eintrag → App-Blatt bei „Brauche ich von dir“
  if (OFFEN.length) {
    ok(await page.locator('#brauche .zahl').textContent() === String(OFFEN.length), `Brauche-Zeile zählt ${OFFEN.length} Punkte`);
    await page.locator('#brauche').tap();
    await page.waitForTimeout(350);
    ok(await page.evaluate(() => location.hash) === '#brauche', 'Brauche-Blatt offen (#brauche)');
    await page.screenshot({ path: path.join(FOTOS, '428-blatt-brauche.png') });
    const erster = OFFEN[0][0].id;
    await page.locator(`.br-liste a[href="#app=${erster}"]`).first().tap();
    await page.waitForTimeout(350);
    ok(await page.evaluate(() => location.hash) === `#app=${erster}`, `Eintrag öffnet das App-Blatt (#app=${erster})`);
    const braSichtbar = await page.evaluate(() => { const e = document.querySelector('dialog .bra'); if (!e) return false; const b = e.getBoundingClientRect(); return b.top >= 0 && b.top < innerHeight; });
    ok(braSichtbar, 'Blatt springt zu „Brauche ich von dir“');
    await page.goBack(); await page.waitForTimeout(350);
    ok(await page.evaluate(() => location.hash) === '#brauche' && await page.locator('dialog[open]').count() === 1, 'Zurück: wieder im Brauche-Blatt');
    await page.goBack(); await page.waitForTimeout(400);
    ok(await page.locator('dialog[open]').count() === 0 && await page.evaluate(() => location.hash) === '', 'Zurück: Blatt zu, Startseite');
  } else ok(await page.locator('#brauche').isHidden(), 'Nichts offen: keine Brauche-Zeile');
  // Blättern im App-Blatt ersetzt den Schritt (Zurück schließt direkt)
  const i = REIHE.findIndex(a => a.id === BLATT_APP), naechste = REIHE[i + 1];
  if (naechste) {
    await page.locator(`.kachel[data-id="${BLATT_APP}"] .k-info`).tap();
    await page.waitForTimeout(350);
    await page.locator('dialog .blaettern button').nth(1).tap();
    await page.waitForTimeout(200);
    ok(await page.evaluate(() => location.hash) === `#app=${naechste.id}`, `Blättern: nächste App (${naechste.id})`);
    await page.goBack(); await page.waitForTimeout(400);
    ok(await page.locator('dialog[open]').count() === 0, 'Zurück nach Blättern: Blatt zu');
  }
  // Kopieren
  await page.locator(`.kachel[data-id="${KOPIER_APP}"] .k-info`).tap();
  await page.waitForTimeout(350);
  await page.locator('dialog .kopie').tap();
  await page.waitForTimeout(200);
  const kopiert = await page.evaluate(() => navigator.clipboard.readText());
  const sollKopie = 'https://' + app(KOPIER_APP).adr;
  ok(kopiert === sollKopie, `Adresse kopiert (${kopiert})`);
  ok((await page.locator('dialog .kopie').textContent()).includes('Kopiert'), 'Knopf zeigt „Kopiert“');
  await page.screenshot({ path: path.join(FOTOS, `428-blatt-${KOPIER_APP}-kopiert.png`) });
  // Tipp auf den abgedunkelten Rand schließt
  await page.mouse.click(214, 20);
  await page.waitForTimeout(400);
  ok(await page.locator('dialog[open]').count() === 0, 'Tipp neben das Blatt schließt');
  // Suche (Beispiel aus dem Suchfeld der Seite: „Chor“)
  await page.locator('#suche').fill('chor');
  await page.waitForTimeout(100);
  const t = await page.locator('.treffer li').count();
  ok(t > 0 && await page.locator('.kachel').count() > 0, `Suche „chor“: Kacheln und ${t} Text-Treffer`);
  await page.screenshot({ path: path.join(FOTOS, '428-suche-chor.png') });
  await page.locator('#suche').fill('xyzq');
  ok(await page.locator('#leer').isVisible(), 'Suche ohne Treffer: „Nichts gefunden.“');
  if (WEGE_ZEIGEN && hat('synq')) {
    await page.locator('#suche').fill('wo finde video');
    ok(await page.locator('.treffer a[href="#finden"]').count() > 0, 'Suche findet Wege im Synquenzer');
    await page.locator('.treffer a[href="#finden"]').first().tap();
    await page.waitForTimeout(400);
    ok(await page.locator('dialog details#finden[open]').count() === 1, 'Weg-Treffer öffnet Synquenzer-Blatt mit den Wegen');
    await page.goBack(); await page.waitForTimeout(400);
  }
  const wort = hat('rom') ? 'rom' : norm(REIHE[0].name).split(/\s+/)[0], treffer = ersterNamensTreffer(wort);
  await page.locator('#suche').fill(wort);
  const sollEnter = new URL(treffer.link).href;
  await Promise.all([page.waitForURL(u => u.href.startsWith(sollEnter), { timeout: 3000 }).catch(() => {}), page.locator('#suche').press('Enter')]);
  ok(page.url().startsWith(sollEnter), `Enter öffnet den ersten Namens-Treffer (${treffer.name}: ${page.url()})`);
  await page.goBack(); await page.waitForTimeout(300);
  // Kachel antippen öffnet die App
  await page.locator('#suche').fill('');
  await page.locator('#suche').dispatchEvent('input');
  await geheZu(page, OEFFNE_APP);
  ok(page.url().startsWith(zielVon(OEFFNE_APP)), `Kachel öffnet die App (${page.url()})`);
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
  await page.locator(`.kachel[data-id="${MAUS_APP}"]`).scrollIntoViewIfNeeded();
  const b = await page.locator(`.kachel[data-id="${MAUS_APP}"] .k-link`).boundingBox();
  await page.mouse.move(b.x + 30, b.y + b.height - 20);
  await page.mouse.down(); await page.waitForTimeout(650); await page.mouse.up();
  await page.waitForTimeout(400);
  ok(page.url().includes('/alle/') && await page.evaluate(() => location.hash) === `#app=${MAUS_APP}`, 'Lange drücken öffnet das Info-Blatt, nicht die App');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  await page.locator(`.kachel[data-id="${MAUS_APP}"]`).click({ button: 'right' });
  await page.waitForTimeout(350);
  ok(await page.evaluate(() => location.hash) === `#app=${MAUS_APP}`, 'Rechtsklick öffnet das Info-Blatt');
  for (const [h, pruef, text] of [
    ...(WOCHE_VORIGE ? [[`#woche=${WOCHE_VORIGE}`, '.wo[aria-pressed="true"]', `alte Adresse #woche=${WOCHE_VORIGE} öffnet „Was ist neu“ bei der Woche`]] : []),
    ...(WEGE_ZEIGEN && hat('synq') ? [['#finden', 'details#finden[open]', 'alte Adresse #finden öffnet die Wege']] : []),
    [`#app=${OEFFNE_APP}`, '#blatt-titel', `alte Adresse #app=${OEFFNE_APP} öffnet das Blatt`]
  ]) {
    await page.goto(BASIS + h); await page.waitForTimeout(400);
    ok(await page.locator('dialog[open] ' + pruef).count() === 1, text);
    if (h.startsWith('#woche=')) await page.screenshot({ path: path.join(FOTOS, '428-woche-voriges.png') });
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
  for (const id of FINGER_APPS) {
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
  const w = await page.locator(`.kachel[data-id="${WISCH_APP}"] .k-link`).boundingBox();
  await finger('touchStart', w.x + w.width / 2, w.y + w.height / 2);
  for (let i = 1; i <= 8; i++) { await finger('touchMove', w.x + w.width / 2, w.y + w.height / 2 - i * 25); await page.waitForTimeout(30); }
  await page.waitForTimeout(600); await finger('touchEnd'); await page.waitForTimeout(400);
  ok(page.url().includes('/alle/') && await page.locator('dialog[open]').count() === 0 && await page.evaluate(() => scrollY) > 0, `${vp.width}: Wischen auf einer Kachel scrollt und öffnet nichts`);
  // danach öffnet ein kurzer Tipp die App ganz normal
  await page.locator(`.kachel[data-id="${TIPP_APP}"]`).scrollIntoViewIfNeeded();
  await Promise.all([page.waitForURL(u => u.href.startsWith(zielVon(TIPP_APP)), { timeout: 3000 }).catch(() => {}), page.locator(`.kachel[data-id="${TIPP_APP}"] .k-name`).tap()]);
  ok(page.url().startsWith(zielVon(TIPP_APP)), `${vp.width}: kurzer Tipp danach öffnet die App (${TIPP_APP})`);
  await page.goBack(); await page.waitForTimeout(300);
  // Blättern-Knöpfe in jedem App-Blatt: Namen ungekürzt
  const ids = await page.evaluate(() => [...document.querySelectorAll('.kachel')].map(k => k.dataset.id));
  ok(ids.join() === REIHE.map(a => a.id).join(), `${vp.width}: Reihenfolge der Kacheln wie GRUPPEN und APPS`);
  const gekuerzt = [];
  for (const id of ids) {
    await page.evaluate(i => { location.hash = 'app=' + i; }, id); await page.waitForTimeout(60);
    gekuerzt.push(...await page.evaluate(i => [...document.querySelectorAll('dialog[open] .blaettern button')].filter(b => getComputedStyle(b).visibility !== 'hidden' && b.scrollWidth > b.clientWidth + 1).map(b => `${i}: ${b.textContent.trim()}`), id));
  }
  ok(gekuerzt.length === 0, `${vp.width}: Blättern-Knöpfe aller ${ids.length} Blätter ungekürzt${gekuerzt.length ? ' – ' + gekuerzt.join(' | ') : ''}`);
  ok(konsole.length === 0, `Konsole ohne Fehler${konsole.length ? ': ' + konsole.join(' | ') : ''}`);
  await ctx.close();
}

await browser.close();
server.close();
console.log(`\n${okZahl} ok, ${fehlerZahl} FEHLER`);
console.log(fehlerZahl ? `${fehlerZahl} FEHLER` : 'Alles in Ordnung.');
process.exit(fehlerZahl ? 1 : 0);
