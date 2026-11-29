// Reiter „Filme“ – Besitz-Abgleich (Xander 29.11.2026):
//  1. Apple nennt bei manchen Filmen das Jahr einer Neuauflage statt des Kinostarts. Ein Titel-Treffer zählt dann auch mit größerem
//     Abstand – aber nur, wenn Katalog/Radar keinen zweiten Film dieses Namens kennen; Remakes bleiben getrennt.
//  2. Most-Wanted-Alarm für Filme, die du hast: der Radar kennt die Sammlung nie. Die Seite zählt sie nicht als Alarm, die
//     Start-Kachel zeigt sie nicht, und der Push-Link (#film=…) sagt hier ehrlich „Hast du schon“.
// Alle Titel ausgedacht (keine echte Sammlung). Geräte: 428 × 926, 926 × 428, 760 × 1000. Fotos nach $MV_SHOTS/filme-besitz/.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, normalize, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import vm from 'node:vm';

const HIER = dirname(fileURLToPath(import.meta.url));
const MV = join(HIER, '..');
const WURZEL = join(MV, '..');
const FIX = join(HIER, 'fixtures');
const NEU = join(FIX, 'filme-neu');
const FOTOS = join(process.env.MV_SHOTS || join(tmpdir(), 'mein-vorteil-shots'), 'filme-besitz');
const JETZT = '2026-12-04T10:30:00Z';
const PFAD = 'vorteile-daten/vorteile/data/';
const DATEN = { 'filme.json': 'filme.json', 'filmkatalog.json': 'filmkatalog.json', 'musikstore.json': 'musikstore.json' };

function modul(speicher = {}) {
  const localStorage = { getItem: k => (k in speicher ? speicher[k] : null), setItem: (k, v) => { speicher[k] = String(v); }, removeItem: k => { delete speicher[k]; } };
  const ctx = { window: {}, localStorage, Intl, Date, console };
  vm.runInNewContext(readFileSync(join(MV, 'filme.js'), 'utf8'), ctx);
  return { F: ctx.window.MeinVorteilFilme, speicher };
}

// --- Jahr laut Apple -----------------------------------------------------------------------------------------------------------
const SAMMLUNG = ['Die Larve (1994)', 'Schlau und Schlauer (Ungeschnitten) (1994)', 'Im Tal vor unserer Zeit (1988)', 'Hilfe, die Nachbarn kommen (1985)',
  'Blechpolizist (1987)', 'Kampfkind (1984)', 'Riesenechse (2014)', 'Der Löwenprinz (2019)', 'Die nackte Pistole (1988)', 'Die nackte Pistole (2025)'];
const KATALOG = [
  { id: 'itunes:11', titel: 'Die Larve', jahr: 1997 }, // nur im Katalog, Apple-Jahr der Neuauflage
  { id: 'itunes:12', titel: 'Schlau und Schlauer (Ungeschnitten)', jahr: 1997 },
  { id: 'itunes:13', titel: 'Im Tal vor unserer Zeit', jahr: 1988 }, { id: 'itunes:13', titel: 'Im Tal vor unserer Zeit', jahr: 2014 }, // Radar 1988, Katalog 2014
  { id: 'itunes:14', titel: 'Hilfe, die Nachbarn kommen!', jahr: 2014 },
  { id: 'itunes:22', titel: 'Blechpolizist', jahr: 2014 }, // im Store nur das Remake
  { id: 'itunes:31', titel: 'Kampfkind', jahr: 1984 }, { id: 'itunes:32', titel: 'Kampfkind', jahr: 2010 },
  { id: 'itunes:41', titel: 'Riesenechse', jahr: 1998 }, // im Store nur das ältere Original
  { id: 'itunes:51', titel: 'Der Löwenprinz', jahr: 1994 }, { id: 'itunes:52', titel: 'Der Löwenprinz (2019)', jahr: 2019 },
  { id: 'itunes:61', titel: 'Die nackte Pistole', jahr: 1988 }, { id: 'itunes:62', titel: 'Die nackte Pistole', jahr: 2025 }, { id: 'itunes:63', titel: 'Die nackte Pistole', jahr: 1999 },
  { id: 'itunes:71', titel: 'Die Larve – Die nächste Generation', jahr: 2005 },
];
const LISTEN = [ // Most Wanted / Reihen des Radars
  { id: 'liste:blechpolizist-1987', titel: 'Blechpolizist', jahr: 1987 }, { id: 'itunes:22', titel: 'Blechpolizist', jahr: 2014 }, // Reihe kennt beide
  { id: 'liste:hilfe-die-nachbarn-kommen-1985', titel: 'Hilfe, die Nachbarn kommen', jahr: 1985 }, // nicht gefunden (Apple sagt 2014)
];

test('Jahr laut Apple: Neuauflage zählt, wenn es nur einen Film dieses Namens gibt – Remakes, Untertitel und Titel mit Jahr bleiben getrennt', () => {
  const I = modul().F._intern;
  const b = { liste: SAMMLUNG.map(I.besitzEintrag) };
  const bek = I.bekanntAus(KATALOG, LISTEN);
  const hat = (id, titel, jahr) => I.besitzt({ id, titel, jahr, typ: 'film' }, b, bek);
  // Neuauflage / Restaurierung: Apple-Jahr später, nur ein Film dieses Namens
  assert.ok(hat('itunes:11', 'Die Larve', 1997), '1994 -> Apple 1997');
  assert.ok(hat('itunes:12', 'Schlau und Schlauer (Ungeschnitten)', 1997), 'Zusatz in Klammern bleibt Teil des Titels');
  assert.ok(hat('itunes:13', 'Im Tal vor unserer Zeit', 2014), 'gleiche Apple-Nummer kennt die Seite mit 1988');
  assert.ok(hat('itunes:14', 'Hilfe, die Nachbarn kommen!', 2014), '1985 -> Apple 2014, Satzzeichen egal; der nicht gefundene Listen-Titel ist kein zweiter Film');
  assert.ok(hat('liste:hilfe-die-nachbarn-kommen-1985', 'Hilfe, die Nachbarn kommen', 1985), 'Listen-Karte mit Kinojahr');
  // Remakes bleiben getrennt
  assert.ok(!hat('itunes:22', 'Blechpolizist', 2014), 'Liste des Radars kennt 1987 und 2014 -> das Remake ist nicht deins');
  assert.ok(hat('itunes:31', 'Kampfkind', 1984)); assert.ok(!hat('itunes:32', 'Kampfkind', 2010), 'zwei Filme dieses Namens im Store');
  assert.ok(!hat('itunes:41', 'Riesenechse', 1998), 'Apple-Jahr VOR deinem: Original passt nie auf dein Remake');
  assert.ok(hat('itunes:52', 'Der Löwenprinz (2019)', 2019)); assert.ok(!hat('itunes:51', 'Der Löwenprinz', 1994));
  assert.ok(hat('itunes:61', 'Die nackte Pistole', 1988)); assert.ok(hat('itunes:62', 'Die nackte Pistole', 2025));
  assert.ok(!hat('itunes:63', 'Die nackte Pistole', 1999), 'zwei Jahre in deiner Liste: nur genau diese');
  assert.ok(!hat('itunes:71', 'Die Larve – Die nächste Generation', 2005), 'Untertitel zählt nur mit passendem Jahr');
  // Titel mit Jahr im Namen: nur dieses Jahr
  const b2 = { liste: ['Der Löwenprinz (1990)'].map(I.besitzEintrag) };
  assert.ok(!I.besitzt({ id: 'itunes:52', titel: 'Der Löwenprinz (2019)', jahr: 2019, typ: 'film' }, b2, I.bekanntAus([KATALOG[10]])));
  // Boxen nie, auch nicht mit gleichem Namen
  assert.ok(!I.besitzt({ id: 'itunes:99', titel: 'Die Larve', jahr: 1997, typ: 'box' }, b, bek));
});

test('Jahr laut Apple: gibt es ein Remake, hilft das korrigierte Jahr derselben Apple-Nummer (filme.json) – Treffer verrät, welche Zeile passt', () => {
  const I = modul().F._intern;
  const b = { liste: ['Die Larve (1994)'].map(I.besitzEintrag) };
  const remake = { id: 'itunes:15', titel: 'Die Larve', jahr: 2021 };
  const ohne = I.bekanntAus([KATALOG[0], remake]);
  assert.ok(!I.besitzt({ id: 'itunes:11', titel: 'Die Larve', jahr: 1997, typ: 'film' }, b, ohne), 'zwei Filme, kein Beleg fürs Jahr -> nicht deins');
  const mit = I.bekanntAus([KATALOG[0], remake, { id: 'itunes:11', titel: 'Die Larve', jahr: 1994 }]);
  assert.equal(I.besitzTreffer({ id: 'itunes:11', titel: 'Die Larve', jahr: 1997, typ: 'film' }, b, mit)?.roh, 'Die Larve (1994)');
  assert.ok(!I.besitzt({ id: 'itunes:15', titel: 'Die Larve', jahr: 2021, typ: 'film' }, b, mit), 'das Remake bleibt fremd');
  // gleiche Nummer oder Jahr ±1 = ein Film; ohne Jahr zählt nur, wenn sonst keiner da ist
  assert.equal(I.filmZahl([{ id: 'a', j: 1994 }, { id: 'a', j: 1997 }, { id: 'b', j: 1995 }]), 1);
  assert.equal(I.filmZahl([{ id: 'a', j: 1987 }, { id: 'b', j: 2014 }]), 2);
  assert.equal(I.filmZahl([{ id: 'a', j: null }, { id: 'b', j: 2014 }]), 1);
  assert.equal(I.filmZahl([{ id: 'a', j: null }]), 1);
});

test('Jahr laut Apple – Prüfung: nur das Remake auf Most Wanted, neuere Einträge, unbekannte Titel, Staffeln und kurze Titel schlucken nichts', () => {
  const I = modul().F._intern;
  const hat = (b, bek, id, titel, jahr, typ = 'film') => I.besitzt({ id, titel, jahr, typ }, { liste: b.map(I.besitzEintrag) }, bek);
  // Most Wanted nennt nur das Remake (2019), du hast das Original (1980): kein „hast du schon“, der Alarm bleibt
  const remake = { id: 'itunes:81', titel: 'Kampfstern', jahr: 2019 };
  assert.ok(!hat(['Kampfstern (1980)'], I.bekanntAus([remake], [remake]), 'itunes:81', 'Kampfstern', 2019), 'Listen-Jahr 2019 ≠ 1980');
  assert.ok(hat(['Kampfstern (1980)'], I.bekanntAus([remake]), 'itunes:81', 'Kampfstern', 2019), 'ohne Liste: Jahr laut Apple (Fußnote erklärt den Haken)');
  assert.ok(hat(['Kampfstern (1980)'], I.bekanntAus([remake], [{ id: 'liste:kampfstern-1980', titel: 'Kampfstern', jahr: 1980 }]), 'itunes:81', 'Kampfstern', 2019),
    'Liste nennt dein Jahr (nicht gefunden): Apple-Nummer mit späterem Jahr ist die Neuauflage');
  // dein Eintrag ab 2006: nur ±1 (sonst schluckte ein kurzer Titel von 2014 jeden späteren gleichnamigen Film)
  for (const [roh, titel, jahr] of [['Lumo (2014)', 'Lumo', 2031], ['Pim (2011)', 'Pim', 2027], ['Tox (2012)', 'Tox', 2029], ['Jaxo (2019)', 'Jaxo', 2030], ['Vyra (2018)', 'Vyra', 2033], ['Mox (2018)', 'The Mox', 2032]]) {
    const neu = { id: 'itunes:90', titel, jahr };
    assert.ok(!hat([roh], I.bekanntAus([neu]), 'itunes:90', titel, jahr), `${roh} -> ${titel} (${jahr})`);
  }
  // kurze Titel: Fortsetzungen und Untertitel anderer Jahre bleiben fremd
  const bek = I.bekanntAus([]);
  assert.ok(!hat(['Jaxo (2019)'], bek, 'itunes:91', 'Jaxo: Zweiter Tanz', 2024));
  assert.ok(!hat(['Vyra (2018)'], bek, 'itunes:92', 'Vyra: Gemetzel', 2021));
  assert.ok(!hat(['Mox (2018)'], bek, 'itunes:93', 'Mox 2: Die Tiefe', 2023));
  assert.ok(!hat(['Tox (2012)'], bek, 'itunes:94', 'Tox 2', 2015));
  assert.ok(!hat(['Pim (2011)'], bek, 'itunes:95', 'Pim – Ein ganz anderer Film', 1985));
  assert.ok(!hat(['Lumo – Ein Film (2014)'], bek, 'itunes:99', 'Lumo', 1990), 'Untertitel: kurzer Haupttitel anderer Jahre bleibt fremd');
  assert.ok(hat(['Lumo (2014)'], bek, 'itunes:96', 'Lumo', 2014));
  // Titel, den die Seite gar nicht kennt, und Staffeln: nur ±1
  assert.ok(!hat(['Kampfstern (1980)'], bek, 'itunes:97', 'Kampfstern', 2019));
  const st = { id: 'itunes:98', titel: 'Kampfstern', jahr: 2019, typ: 'staffel' };
  assert.ok(!hat(['Kampfstern (1980)'], I.bekanntAus([st]), 'itunes:98', 'Kampfstern', 2019, 'staffel'));
});

test('Jahr laut Apple – Haken zurück: deine Zeile bleibt, nur diese Apple-Nummer zählt nicht mehr; Haken wieder an hebt das auf', () => {
  const speicher = { 'mein-vorteil-filme-besitz': JSON.stringify({ v: 1, roh: ['Kampfstern (1980)'], modus: 'markieren' }) };
  const { F } = modul(speicher);
  const I = F._intern;
  const S = I.zustand();
  S.n = I.normalisiere({ version: 1, gruppen: { fuer399: [{ id: 'itunes:81', typ: 'film', titel: 'Kampfstern', jahr: 2019, preis: 3.99 }] } });
  S.b = I.besitzLesen();
  const t = S.n.gruppen.fuer399[0];
  assert.ok(I.besitzt(t), 'Jahr laut Apple');
  I.besitzWeg(t);
  const d = JSON.parse(speicher['mein-vorteil-filme-besitz']);
  assert.deepEqual(d.roh, ['Kampfstern (1980)'], 'Zeile bleibt');
  assert.deepEqual(d.nicht, ['itunes:81']);
  assert.ok(!I.besitzt(t));
  I.besitzDazu([I.eintragText(t)], t.id);
  assert.ok(I.besitzt(t));
  assert.equal(JSON.parse(speicher['mein-vorteil-filme-besitz']).nicht, undefined);
});

test('Most Wanted: deine Filme zählen nicht als Alarm; Apple-Nummern deiner Filme nur im Gerät (für die Start-Kachel)', () => {
  const speicher = { 'mein-vorteil-filme-besitz': JSON.stringify({ v: 1, roh: ['Dino-Park (1993)'], modus: 'markieren' }) };
  const { F } = modul(speicher);
  const I = F._intern;
  const n = I.normalisiere(JSON.parse(readFileSync(join(NEU, 'filme.json'), 'utf8')));
  const S = I.zustand();
  S.n = n;
  assert.equal(I.startChip(n), 'most', 'Dino-Park III und Nachtfahrer: weiter Alarm');
  const t = n.most.reihen[0].filme[0];
  assert.equal(t.titel, 'Dino-Park'); assert.ok(t.unterAlarm); assert.ok(I.besitzt(t));
  const karte = I.karte(t, false, 'most', true);
  assert.match(karte, /hast du schon/); assert.doesNotMatch(karte, /unter Alarm/);
  assert.match(I.karte(n.most.reihen[0].filme[2], false, 'most', true), /unter Alarm/);
});

// --- Browser ----------------------------------------------------------------------------------------------------------------------
let pw = null;
try { pw = createRequire(import.meta.url)('playwright'); } catch { /* nicht installiert */ }
const ohnePw = pw ? false : 'Playwright nicht installiert';
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
let server, basis, browser;
before(async () => {
  if (!pw) return;
  server = createServer(async (rq, rs) => {
    let pfad = decodeURIComponent(new URL(rq.url, 'http://x').pathname);
    if (pfad.endsWith('/')) pfad += 'index.html';
    const datei = normalize(join(WURZEL, pfad));
    if (!datei.startsWith(WURZEL)) { rs.writeHead(403); rs.end(); return; }
    try { const inhalt = await readFile(datei); rs.writeHead(200, { 'content-type': TYP[extname(datei)] || 'application/octet-stream', 'cache-control': 'no-cache' }); rs.end(inhalt); }
    catch { rs.writeHead(404); rs.end('nicht gefunden'); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  basis = `http://localhost:${server.address().port}`;
  browser = await pw.chromium.launch();
  await mkdir(FOTOS, { recursive: true });
});
after(async () => { await browser?.close(); await new Promise(r => (server ? server.close(r) : r())); });

const ANDERE = {
  'schnaeppchen-daten/schnaeppchen/data/current.json': 'schnaeppchen-current.json', 'vorteile-daten/vorteile/data/aktuell.json': 'vorteile-aktuell.json',
  'konzerte-daten/konzerte/data/konzerte.json': 'konzerte-konzerte.json', 'konzerte-daten/konzerte/data/releases.json': 'konzerte-releases.json',
  'konzerte-daten/konzerte/data/status.json': 'konzerte-status.json',
};
// zwei Most-Wanted-/Film-Pushes des Radars (ausgedacht, Format wie filme.mjs neuerEintrag)
const PUSH = (id, titel, wert, gruppe) => ({
  id: `film-${id}`, kategorie: 'filme', titel, zeile: 'Kaufen 3,99 €', soGehts: 'In der TV-App kaufen.', link: `https://itunes.apple.com/de/movie/x/id${id}`,
  quelle: 'Apple TV', wert, sofort: true, grund: gruppe === 'most' ? 'Most Wanted zum Alarm-Preis' : 'Film im Angebot', frist: null,
  datum: '2026-12-04T10:05:00.000Z', bis: null, sichtbarBis: '2026-12-06T10:05:00.000Z', preis: 3.99,
  extra: { filmId: `itunes:${id}`, typ: 'film', jahr: 1993, gruppe, ...(gruppe === 'most' ? { filmTitel: titel.replace(/ \(\d{4}\) für.*$/, '') } : {}) },
});
function aktuellMitFilmen() {
  const d = JSON.parse(readFileSync(join(FIX, 'vertrag', 'vorteile-aktuell.json'), 'utf8'));
  d.kategorien.filme = [PUSH('1991000001', 'Dino-Park (1993) für 3,99 €', 93, 'most'), PUSH('1991000101', 'Polizeischule 1 (1984) für 3,99 €', 80, 'angebot')];
  return JSON.stringify(d);
}
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#3a5a7a"/></svg>';
async function oeffne({ breite = 428, hoehe = 926, pfad = '/mein-vorteil/#filme', speicher = null, warteFilme = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width: breite, height: hoehe }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'de-DE', timezoneId: 'Europe/Berlin', serviceWorkers: 'block' });
  const z = { alle: [] };
  await ctx.route('https://raw.githubusercontent.com/**', async route => {
    const rest = new URL(route.request().url()).pathname.replace(/^\/XanderFoxy\/Synquenzer\//, '');
    const kopf = { 'access-control-allow-origin': '*' };
    if (rest.startsWith(PFAD) && DATEN[rest.slice(PFAD.length)]) return route.fulfill({ status: 200, contentType: 'application/json', headers: kopf, body: readFileSync(join(NEU, DATEN[rest.slice(PFAD.length)])) });
    if (rest === 'vorteile-daten/vorteile/data/aktuell.json') return route.fulfill({ status: 200, contentType: 'application/json', headers: kopf, body: aktuellMitFilmen() });
    if (ANDERE[rest]) return route.fulfill({ status: 200, contentType: 'application/json', headers: kopf, body: readFileSync(join(FIX, 'vertrag', ANDERE[rest])) });
    return route.fulfill({ status: 404, headers: kopf, body: '' });
  });
  await ctx.route(/^https:\/\/(?!raw\.githubusercontent\.com)/, route => route.fulfill({ status: 200, contentType: 'image/svg+xml', body: svg }).catch(() => {}));
  if (speicher) await ctx.addInitScript(s => { if (!sessionStorage.getItem('init')) { sessionStorage.setItem('init', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); } }, speicher);
  const page = await ctx.newPage();
  const fehler = [];
  page.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
  page.on('pageerror', e => fehler.push(String(e)));
  page.on('request', r => z.alle.push(r.url()));
  await page.clock.setFixedTime(new Date(JETZT));
  await page.goto(basis + pfad);
  if (warteFilme) await page.waitForFunction(() => document.querySelector('#p-filme .fi-chips') && !/Lade Filme/.test(document.getElementById('p-filme').textContent), null, { timeout: 10000 });
  return { ctx, page, fehler, z };
}
const BESITZ = roh => ({ 'mein-vorteil-filme-besitz': JSON.stringify({ v: 1, roh, modus: 'markieren' }) });
const LINK = (id, titel, jahr) => `/mein-vorteil/#film=${encodeURIComponent(id)}&titel=${encodeURIComponent(titel).replace(/%20/g, '+')}&jahr=${jahr}`;
const nbsp = s => s.replace(/[\u00a0\u202f]/g, ' ');
async function pruefeLayout(page, wo) {
  const r = await page.evaluate(() => {
    const zuKlein = [];
    for (const el of document.querySelectorAll('#p-filme button, #p-filme a[href], #p-filme summary, #p-filme [role="tab"]')) {
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height || el.closest('[hidden]') || el.closest('details:not([open]) > :not(summary)')) continue;
      if (b.height < 44 || b.width < 44) zuKlein.push(`${el.tagName} „${el.textContent.trim().slice(0, 30)}“ ${Math.round(b.width)}×${Math.round(b.height)}`);
    }
    const k = document.querySelector('.fi-pruef');
    return { zuKlein, sw: document.documentElement.scrollWidth, bw: document.body.scrollWidth, pruefRechts: k ? k.getBoundingClientRect().right : 0 };
  });
  assert.deepEqual(r.zuKlein, [], `${wo}: Tippflächen unter 44 px`);
  const vw = page.viewportSize().width;
  assert.ok(r.sw <= vw && r.bw <= vw, `${wo}: seitliches Scrollen (${r.sw}/${r.bw} > ${vw})`);
  assert.ok(r.pruefRechts <= vw, `${wo}: Prüf-Karte ragt hinaus`);
}

for (const [breite, hoehe, lage] of [[428, 926, 'hoch'], [926, 428, 'quer'], [760, 1000, 'falt']]) {
  test(`Push-Link „hast du schon“ ${breite}×${hoehe} (${lage}): ehrlich geprüft, Most Wanted offen, nichts ins Netz, Tippflächen ≥ 44 px`, { skip: ohnePw }, async () => {
    const { ctx, page, fehler, z } = await oeffne({ breite, hoehe, pfad: LINK('itunes:1991000001', 'Dino-Park', 1993), speicher: BESITZ(['Dino-Park (1993)', 'Polizeischule 1']) });
    assert.equal(await page.evaluate(() => location.hash), '#filme', 'Adresse ohne Film-Angaben');
    assert.equal(await page.locator('[data-fi-chip="most"]').getAttribute('aria-selected'), 'true');
    const karte = page.locator('.fi-pruef');
    await karte.waitFor();
    assert.match(await karte.getAttribute('class'), /fi-hab/);
    const text = nbsp(await karte.innerText());
    assert.match(text, /Hast du schon/); assert.match(text, /Dino-Park \(1993\) steht in deiner Sammlung/);
    assert.match(text, /weil der Radar deine Sammlung nicht kennt/);
    assert.equal(await karte.locator('a', { hasText: 'Trotzdem bei Apple ansehen' }).getAttribute('href'), 'https://itunes.apple.com/de/movie/x/id1991000001');
    // Most Wanted: dein Film zählt nicht als Alarm, steht mit „hast du schon“
    assert.match(nbsp(await page.locator('#fi-liste .fi-mw-kopf').innerText()), /2 unter deiner Alarm-Schwelle · 1 im Angebot hast du schon/);
    const mwz = page.locator('#fi-liste .fi-mwz', { hasText: 'Dino-Park (1993)' }).first();
    assert.match(await mwz.innerText(), /hast du schon/); assert.doesNotMatch(await mwz.innerText(), /unter Alarm/);
    assert.ok(!z.alle.some(u => /Dino-Park|Polizeischule|besitz|film=/i.test(u)), 'Sammlung und Prüfung bleiben im Gerät');
    await pruefeLayout(page, lage);
    await page.screenshot({ path: join(FOTOS, `${lage}-hast-du.png`) });
    if (lage === 'hoch') {
      // umschalten: „Habe ich doch nicht“ -> Fehlt dir noch, Sammlung ohne den Film; Schließen
      await karte.locator('[data-fi-pruef="hab"]').click();
      await page.waitForFunction(() => document.querySelector('.fi-pruef.fi-fehlt'));
      assert.match(nbsp(await page.locator('.fi-pruef').innerText()), /Fehlt dir noch[\s\S]*Dino-Park \(1993\) für 3,99 € – unter deiner Alarm-Schwelle \(3,99 €\)/);
      assert.deepEqual(JSON.parse(await page.evaluate(() => localStorage.getItem('mein-vorteil-filme-besitz'))).roh, ['Polizeischule 1']);
      assert.match(nbsp(await page.locator('#fi-liste .fi-mw-kopf').innerText()), /3 unter deiner Alarm-Schwelle · Alarm/);
      await page.screenshot({ path: join(FOTOS, `${lage}-fehlt.png`) });
      await page.locator('[data-fi-pruef="hab"]').click();
      await page.waitForFunction(() => document.querySelector('.fi-pruef.fi-hab'));
      await page.locator('[data-fi-pruef="zu"]').click();
      assert.equal(await page.locator('.fi-pruef').count(), 0);
    }
    assert.deepEqual(fehler, []);
    await ctx.close();
  });
}

test('Push-Link: Film fehlt dir -> „Fehlt dir noch“ mit Apple-Knopf; leere Sammlung ehrlich; zweiter Push bei offener Seite (hashchange)', { skip: ohnePw }, async () => {
  const { ctx, page, fehler } = await oeffne({ pfad: LINK('itunes:1991000003', 'Dino-Park III', 2001), speicher: BESITZ(['Dino-Park (1993)']) });
  const karte = page.locator('.fi-pruef');
  await karte.waitFor();
  assert.match(await karte.getAttribute('class'), /fi-fehlt/);
  assert.match(nbsp(await karte.innerText()), /Fehlt dir noch[\s\S]*Dino-Park III \(2001\) für 3,99 €[\s\S]*steht er nicht/);
  assert.equal(await karte.locator('a', { hasText: 'Bei Apple öffnen' }).getAttribute('href'), 'https://itunes.apple.com/de/movie/x/id1991000003');
  // zweiter Push, Seite offen: nur die Adresse ändert sich
  await page.evaluate(h => { location.hash = h; }, LINK('itunes:1991000001', 'Dino-Park', 1993).replace('/mein-vorteil/', ''));
  await page.waitForFunction(() => document.querySelector('.fi-pruef.fi-hab'));
  assert.equal(await page.evaluate(() => location.hash), '#filme');
  // unbekannte Nummer, aber Titel im Link: trotzdem gegen die Sammlung geprüft
  await page.evaluate(h => { location.hash = h; }, LINK('itunes:1991999999', 'Dino-Park', 1993).replace('/mein-vorteil/', ''));
  await page.waitForFunction(() => /Hast du schon/.test(document.querySelector('.fi-pruef')?.textContent || ''));
  assert.equal(await page.locator('.fi-pruef a').count(), 0, 'ohne Daten kein Apple-Link');
  assert.deepEqual(fehler, []);
  await ctx.close();
  const leer = await oeffne({ pfad: LINK('itunes:1991000003', 'Dino-Park III', 2001) });
  assert.match(nbsp(await leer.page.locator('.fi-pruef').innerText()), /Sammlung leer[\s\S]*kann die Seite nicht wissen/);
  assert.deepEqual(leer.fehler, []);
  await leer.ctx.close();
});

test('Start-Kachel „Filme“: Push-Treffer zu einem Film, den du hast, steht nicht da (Apple-Nummern nur im Gerät)', { skip: ohnePw }, async () => {
  const kachel = page => page.locator('#kacheln a[data-sprung="filme"]').innerText().then(nbsp);
  const warte = page => page.waitForFunction(() => /für 3,99 €/.test(document.querySelector('#kacheln a[data-sprung="filme"]')?.textContent || ''));
  const ohne = await oeffne({ pfad: '/mein-vorteil/', warteFilme: false });
  await warte(ohne.page);
  assert.match(await kachel(ohne.page), /Dino-Park \(1993\) für 3,99 €/);
  await ohne.ctx.close();
  // Sammlung mit Dino-Park: Filme-Reiter einmal geöffnet -> Nummer gemerkt -> Kachel ohne Dino-Park, mit dem nächsten Treffer
  const mit = await oeffne({ speicher: BESITZ(['Dino-Park (1993)']) });
  assert.deepEqual(JSON.parse(await mit.page.evaluate(() => localStorage.getItem('mein-vorteil-filme-hab'))).ids, ['itunes:1991000001']);
  await mit.page.locator('.sprung a[data-ziel="start"]').click();
  await warte(mit.page);
  const k = await kachel(mit.page);
  assert.doesNotMatch(k, /Dino-Park/); assert.match(k, /Polizeischule 1 \(1984\) für 3,99 €/);
  // Haken weg (Sammlung) -> Kachel zeigt ihn wieder, ohne neu zu laden
  await mit.page.locator('.sprung a[data-reiter="filme"]').click();
  await mit.page.locator('[data-fi-chip="most"]').click();
  await mit.page.locator('#fi-liste .fi-mwz', { hasText: 'Dino-Park (1993)' }).first().locator('.fi-haken').click();
  await mit.page.locator('.sprung a[data-ziel="start"]').click();
  await mit.page.waitForFunction(() => /Dino-Park/.test(document.querySelector('#kacheln a[data-sprung="filme"]')?.textContent || ''));
  assert.deepEqual(mit.fehler, []);
  await mit.ctx.close();
});
