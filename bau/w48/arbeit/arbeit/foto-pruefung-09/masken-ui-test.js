// Bildwerk 0.9 – Oberfläche „Masken“ in 428×926, 926×428, 760×1000. Modell „Haut, Haare, Kleidung“ als Attrappe (Klassen-Karte
// des selbst erzeugten Testbilds, absichtlich ungenau: Unterarm im Schatten als „Kleidung“, Hand halb verpasst).
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.resolve(__dirname, '../../arbeit/foto');
const BILDER = path.join(__dirname, 'ui09'); fs.mkdirSync(BILDER, { recursive: true });
const DATEN = JSON.parse(fs.readFileSync(path.join(__dirname, 'masken-test-daten.json'), 'utf8'));
const PNG = fs.readFileSync(path.join(__dirname, 'masken-test.png')).toString('base64');
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(WURZEL, u === '/' ? 'index.html' : u);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const ergebnis = { ok: true, punkte: [] };
const pruefe = (name, bed, info) => { ergebnis.punkte.push({ name, ok: !!bed, info }); if (!bed) ergebnis.ok = false; console.log(bed ? 'OK  ' : 'FEHL', name, info !== undefined ? JSON.stringify(info) : ''); };
const warte = (ms) => new Promise((o) => setTimeout(o, ms));
async function kleineKnoepfe(page) {
  return page.evaluate(() => [...document.querySelectorAll('#kopf button, #reiter button, #bildleiste button, #werkzeug button, #regler button, #regler .rg-z')].filter((b) => {
    const r = b.getBoundingClientRect(); if (!r.width || !r.height || b.closest('[hidden]')) return false; return r.width < 43.5 || r.height < 43.5;
  }).map((b) => `${(b.textContent.trim() || b.getAttribute('aria-label') || '').slice(0, 20)} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
}
const masken = (page) => page.evaluate(() => window.bildwerk.zustand().doc.schritte.filter((s) => s.art === 'lokal' && s.maske?.v === 2).map((s) => ({ id: s.id, name: s.name, regler: s.params.regler, menge: s.params.menge,
  teile: s.maske.teile.map((t) => ({ q: t.quelle, m: t.modus, tol: t.params?.toleranz, raster: !!t.rasterId, art: t.params?.art })), rid: s.maske.rasterId, weich: s.maske.weich, umk: s.maske.umkehren })));
const ueberlauf = (page) => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
const ruhig = (page) => page.waitForFunction(() => !document.querySelector('#regler .mo-karte') || true, null, { timeout: 1000 }).catch(() => {});
/** Maske (wie gerechnet) im Worker auf 256×192 bauen und mit der Wahrheit vergleichen. */
async function vergleich(page, idx, wahrName) {
  const m = await page.evaluate(async (idx) => {
    const app = window.bildwerk, d = app.zustand().doc, s = d.schritte.filter((x) => x.art === 'lokal' && x.maske?.v === 2)[idx];
    const schl = `${d.id}:${d.quelle?.rasterId}:${(d.gesichter || []).map((g) => g.id).join(',')}`, teilRaster = {};
    for (const t of s.maske.teile) if (t.rasterId) teilRaster[t.rasterId] = await app.raster.hole(t.rasterId);
    const r = await app.rechnen.rufe('masken-bauen', { schl, ref: s.maske, b: 256, h: 192, teilRaster });
    return Array.from(r.maske.daten);
  }, idx);
  const w = DATEN.wahr[wahrName]; let tp = 0, fn = 0, fp = 0, tn = 0;
  for (let i = 0; i < w.length; i++) { const d = m[i] >= 128; if (w[i]) d ? tp++ : fn++; else d ? fp++ : tn++; }
  return { treffer: +(tp / Math.max(1, tp + fn)).toFixed(3), fehlgriff: +(fp / Math.max(1, fp + tn)).toFixed(4) };
}
/** Auf dem Bild ziehen (Quell-Koordinaten normiert). */
async function ziehe(page, a, b) {
  const p = await page.evaluate(([a, b]) => {
    const app = window.bildwerk, r = app.bildflaeche.getBoundingClientRect(), an = app.ansicht(), d = app.zustand().doc;
    // Bild füllt die Fläche eingepasst (Zoom 1): Quelle → Schirm
    const s = Math.min(r.width / d.quelle.b, r.height / d.quelle.h) * (an.zoom || 1), ox = r.left + (r.width - d.quelle.b * s) / 2, oy = r.top + (r.height - d.quelle.h * s) / 2;
    return [[ox + a.x * d.quelle.b * s, oy + a.y * d.quelle.h * s], [ox + b.x * d.quelle.b * s, oy + b.y * d.quelle.h * s]];
  }, [a, b]);
  await page.mouse.move(p[0][0], p[0][1]); await page.mouse.down(); for (let k = 1; k <= 8; k++) await page.mouse.move(p[0][0] + (p[1][0] - p[0][0]) * k / 8, p[0][1] + (p[1][1] - p[0][1]) * k / 8); await page.mouse.up();
}
async function tippeBild(page, q) { await page.evaluate((q) => { const app = window.bildwerk; const h = app.test.intern; /* Tipp-Ereignis wie app.js */ }, q); await page.evaluate((q) => window.__maskenTipp(q), q); }
async function ziehRegler(page, sel, dx) {
  const el = page.locator(sel).first(); await el.scrollIntoViewIfNeeded(); const r = await el.boundingBox();
  await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await page.mouse.down(); for (let k = 1; k <= 6; k++) await page.mouse.move(r.x + r.width / 2 + dx * k / 6, r.y + r.height / 2); await page.mouse.up();
}

async function lauf(browser, port, B, H, kurz) {
  const fehler = [];
  const ctx = await browser.newContext({ viewport: { width: B, height: H }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { localStorage.setItem('bildwerk-einfuehrung', '1'); } catch {} window.__MISS = true; });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') fehler.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => fehler.push(`pageerror: ${e.message}`));
  await page.goto(`http://localhost:${port}/index.html?test`); await page.waitForFunction(() => !!window.bildwerk, null, { timeout: 20000 });
  await page.evaluate(async ({ png, roh, gesichter }) => {
    const app = window.bildwerk, roh8 = { b: roh.b, h: roh.h, kanaele: roh.kanaele.map((c) => Uint8Array.from(c)) };
    // Modell-Attrappe: nur „Haut, Haare, Kleidung“ liegt im Cache; die Klassen-Karte ist die des Testbilds
    const echt = app.ki.rufe.bind(app.ki); let klassenRufe = 0;
    app.ki.rufe = async (typ, daten, o) => {
      if (typ === 'status') { const s = await echt('status', {}).catch(() => ({ ids: {} })); s.ids = { ...(s.ids || {}) }; s.ids.klassen = { ...(s.ids.klassen || {}), imCache: true }; return s; }
      if (typ === 'klassen') { daten?.bild?.close?.(); klassenRufe++; if (klassenRufe > 1 && daten?.bild && false) throw new Error('nur einmal'); return { b: 8, h: 8, klassen: new Uint8Array(64), vertrauen: new Uint8Array(64), roh: { b: roh8.b, h: roh8.h, kanaele: roh8.kanaele.map((c) => Uint8Array.from(c)) } }; }
      return echt(typ, daten, o);
    };
    window.__zeiten = []; const miss = (o, n) => { const f = o[n].bind(o); o[n] = (...a) => { const t = performance.now(); const r = f(...a); const fertig = () => { const d = performance.now() - t; if (d > 40) window.__zeiten.push([n, Math.round(d)]); }; if (r?.then) r.then(fertig, fertig); else fertig(); return r; }; };
    if (window.__MISS) { miss(app.pipeline, 'setzeRaster'); miss(app.pipeline, 'rendereVorschau'); miss(app, 'aendere'); miss(app.pipeline, 'entferneRaster'); }
    const bin = atob(png), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    await app.oeffne(new File([u8], 'masken.png', { type: 'image/png' }));
    for (let i = 0; i < 100 && !app.test.analyse(); i++) await new Promise((o) => setTimeout(o, 100));
    app.setzeGesichter(gesichter.map((g) => ({ ...g, punkte5: new Float32Array(g.punkte5) })));
    // Tippen wie app.js (Quell-Koordinaten) – für den Test direkt auslösen
    window.__maskenTipp = (q) => { const f = app.bildflaeche; const r = f.getBoundingClientRect(); const an = app.ansicht(), d = app.zustand().doc;
      const s = Math.min(r.width / d.quelle.b, r.height / d.quelle.h) * (an.zoom || 1), ox = r.left + (r.width - d.quelle.b * s) / 2, oy = r.top + (r.height - d.quelle.h * s) / 2;
      const x = ox + q.x * d.quelle.b * s, y = oy + q.y * d.quelle.h * s;
      for (const t of ['pointerdown', 'pointerup']) f.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 77, isPrimary: true, pointerType: 'touch' })); };
  }, { png: PNG, roh: DATEN.roh, gesichter: DATEN.gesichter });
  await warte(400);
  const k = `${B}x${H}`;
  // Modus „Masken“
  const reiter = page.locator('#reiter [data-r="auswahl"]'); await reiter.scrollIntoViewIfNeeded();
  pruefe(`${k}: Reiter heißt „Masken“`, (await reiter.textContent()).trim() === 'Masken');
  await reiter.click(); await page.waitForSelector('#regler .mk-kachel', { timeout: 10000 }); await warte(300);
  pruefe(`${k}: 6 automatische + 6 Hand-Werkzeuge`, await page.evaluate(() => document.querySelectorAll('#regler .mk-kachel.auto').length === 6 && document.querySelectorAll('#regler .mk-kachel:not(.auto)').length === 6));
  pruefe(`${k}: „Neue Maske“ in der Werkzeugleiste`, await page.evaluate(() => !!document.querySelector('#werkzeug [data-a="neu"]')));
  await page.screenshot({ path: path.join(BILDER, `${kurz}-1-werkzeuge.png`) });
  // 1) Haut auf einen Tipp
  let t0 = Date.now();
  await page.click('#regler [data-wz="haut"]');
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.some((s) => s.maske?.v === 2 && s.maske.teile[0].quelle === 'haut'), null, { timeout: 30000 });
  const msHaut = Date.now() - t0; await warte(300);
  let ms = await masken(page);
  pruefe(`${k}: „Haut“ legt Maske mit Start-Vorlage an (sofort sichtbar)`, ms.length === 1 && ms[0].regler.klarheit === -22 && ms[0].teile[0].raster, { ms: msHaut, maske: ms[0] });
  pruefe(`${k}: Maske im Rendern vorhanden`, await page.evaluate((rid) => window.bildwerk.pipeline.hatRaster(rid), ms[0].rid));
  const vH = await vergleich(page, 0, 'haut');
  pruefe(`${k}: ganze Haut (inkl. Unterarm im Schatten + Hand) – Treffer ≥ 0,95, Fehlgriff ≤ 1 %`, vH.treffer >= 0.95 && vH.fehlgriff <= 0.01, vH);
  pruefe(`${k}: Ansicht „Anpassen“ mit Vorlagen und Reglern`, await page.evaluate(() => document.querySelector('#regler [data-sicht="anpassen"]')?.getAttribute('aria-pressed') === 'true' && document.querySelectorAll('#regler .rg-z').length >= 12 && document.querySelectorAll('#regler [data-vorlage]').length >= 8));
  await page.screenshot({ path: path.join(BILDER, `${kurz}-2-haut.png`) });
  // Rote Maske über die Bildleiste
  const mk = page.locator('#bildleiste [data-b="maske"]');
  pruefe(`${k}: Bildleiste hat „Maske“`, await mk.isVisible());
  await mk.click(); await warte(200);
  pruefe(`${k}: rote Überlagerung an`, await page.evaluate((rid) => window.bildwerk.test.intern.maskeZeigen === rid, ms[0].rid));
  await page.screenshot({ path: path.join(BILDER, `${kurz}-3-haut-maske.png`) });
  await mk.click(); await warte(200);
  pruefe(`${k}: rote Überlagerung aus`, await page.evaluate(() => !window.bildwerk.test.intern.maskeZeigen));
  // Regler Belichtung (anheben) → ein Rückgängig-Schritt
  const undo0 = await page.evaluate(() => window.bildwerk.test.intern ? null : null);
  await ziehRegler(page, '#regler .rg-z[aria-label="Belichtung"]', 60); await warte(300);
  ms = await masken(page);
  pruefe(`${k}: Belichtung der Maske angehoben`, ms[0].regler.belichtung > 0.2, ms[0].regler);
  await page.click('#regler [data-vorlage="plastisch"]'); await warte(200);
  ms = await masken(page);
  pruefe(`${k}: Vorlage „Plastisch“ setzt die Regler`, ms[0].regler.klarheit === 32 && ms[0].regler.schaerfe === 30, ms[0].regler);
  // 2) Auswahl: Toleranz ziehen, Teil hinzufügen (Kreis), Modus wechseln
  await page.click('#regler [data-sicht="auswahl"]'); await page.waitForSelector('#regler .mk-teil', { timeout: 5000 });
  pruefe(`${k}: Teile-Liste zeigt „Haut“`, await page.evaluate(() => document.querySelectorAll('#regler .mk-teil').length === 1 && document.querySelector('#regler .mk-tname').textContent.includes('Haut')));
  pruefe(`${k}: Toleranz-Regler für Haut`, await page.evaluate(() => !!document.querySelector('#regler .rg-z[aria-label="Toleranz"]')));
  const rid0 = (await masken(page))[0].rid;
  await ziehRegler(page, '#regler .rg-z[aria-label="Toleranz"]', -80);
  await page.waitForFunction((r0) => { const s = window.bildwerk.zustand().doc.schritte.find((x) => x.maske?.v === 2); return s.maske.rasterId !== r0 && s.maske.teile[0].rasterId; }, rid0, { timeout: 30000 })
    .catch(async (e) => { console.log('DIAG', JSON.stringify(await masken(page)), rid0, fehler.slice(0, 3)); throw e; }); await warte(600);
  ms = await masken(page);
  pruefe(`${k}: Toleranz geändert, Teil neu gerechnet und gesichert`, ms[0].teile[0].tol < 50 && ms[0].teile[0].raster, ms[0].teile);
  await page.screenshot({ path: path.join(BILDER, `${kurz}-4-auswahl.png`) });
  await page.click('#regler [data-dazu="minus"]'); await page.waitForSelector('#regler .mk-kachel', { timeout: 5000 });
  await page.click('#regler [data-wz="radial"]'); await warte(200);
  await ziehe(page, { x: 0.62, y: 0.78 }, { x: 0.7, y: 0.78 });
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.find((x) => x.maske?.v === 2)?.maske.teile.length === 2, null, { timeout: 20000 }); await warte(400);
  ms = await masken(page);
  pruefe(`${k}: „Minus“ + „Kreis“ zieht Teil ab`, ms[0].teile[1].q === 'verlauf' && ms[0].teile[1].m === 'minus' && ms[0].teile[1].art === 'radial', ms[0].teile);
  await page.click('#regler [data-tm="1"]');
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.find((x) => x.maske?.v === 2)?.maske.teile[1].modus === 'schnitt', null, { timeout: 20000 }); await warte(300);
  pruefe(`${k}: Modus-Knopf wechselt zu „Schnitt“`, true);
  await page.click('#regler [data-a="umkehren"]');
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.find((x) => x.maske?.v === 2)?.maske.umkehren === true, null, { timeout: 20000 }); await warte(300);
  pruefe(`${k}: Umkehren`, true);
  await page.screenshot({ path: path.join(BILDER, `${kurz}-5-teile.png`) });
  // Rückgängig: Umkehren zurück; Neu-Bau aus dem Rezept (Raster freigegeben)
  await page.evaluate(() => window.bildwerk.rueckgaengig()); await warte(200);
  ms = await masken(page);
  pruefe(`${k}: Rückgängig nimmt „Umkehren“ zurück`, ms[0].umk === false);
  await page.waitForFunction((rid) => window.bildwerk.pipeline.hatRaster(rid), ms[0].rid, { timeout: 20000 }).catch(() => {});
  pruefe(`${k}: alte Fassung wird aus dem Rezept neu gebaut`, await page.evaluate((rid) => window.bildwerk.pipeline.hatRaster(rid), ms[0].rid));
  // 3) Neue Maske: Himmel
  await page.click('#werkzeug [data-a="neu"]'); await page.waitForSelector('#regler [data-wz="himmel"]');
  await page.click('#regler [data-wz="himmel"]');
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.filter((s) => s.maske?.v === 2).length === 2, null, { timeout: 30000 }); await warte(300);
  ms = await masken(page);
  const vS = await vergleich(page, 1, 'himmel');
  pruefe(`${k}: „Himmel“ – Treffer ≥ 0,95, Fehlgriff ≤ 1 %, Vorlage „Himmel tiefer“`, vS.treffer >= 0.95 && vS.fehlgriff <= 0.01 && ms[1].regler.lichter === -35, { ...vS, name: ms[1].name });
  // 4) Neue Maske: Farbe antippen (Holztisch) mit Toleranz
  await page.click('#werkzeug [data-a="neu"]'); await page.waitForSelector('#regler [data-wz="farbe"]');
  await page.click('#regler [data-wz="farbe"]'); await warte(200);
  pruefe(`${k}: Farbe wartet aufs Antippen`, await page.evaluate(() => !!document.querySelector('#regler .mk-karte')));
  await page.evaluate(() => window.__maskenTipp({ x: 0.83, y: 0.82 }));
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.filter((s) => s.maske?.v === 2).length === 3, null, { timeout: 30000 }); await warte(300);
  ms = await masken(page);
  pruefe(`${k}: Farbe angetippt → Maske mit Toleranz + weicher Kante`, ms[2].teile[0].q === 'farbe' && await page.evaluate(() => !!document.querySelector('#regler .rg-z[aria-label="Toleranz"]') && !!document.querySelector('#regler .rg-z[aria-label="Weiche Kante"]')), ms[2]);
  await page.screenshot({ path: path.join(BILDER, `${kurz}-6-farbe.png`) });
  // 5) Neue Maske: Pinsel malen
  await page.click('#werkzeug [data-a="neu"]'); await page.waitForSelector('#regler [data-wz="pinsel"]');
  await page.click('#regler [data-wz="pinsel"]'); await warte(200);
  await ziehe(page, { x: 0.1, y: 0.5 }, { x: 0.25, y: 0.55 });
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.filter((s) => s.maske?.v === 2).length === 4, null, { timeout: 30000 }); await warte(300);
  await ziehe(page, { x: 0.1, y: 0.6 }, { x: 0.25, y: 0.62 }); await warte(800);
  ms = await masken(page);
  pruefe(`${k}: Pinsel legt Maske an, zweiter Strich kommt dazu`, ms[3].teile[0].q === 'pinsel', ms[3]);
  const striche = await page.evaluate(() => window.bildwerk.zustand().doc.schritte.filter((s) => s.maske?.v === 2)[3].maske.teile[0].params.striche.length);
  pruefe(`${k}: zwei Striche im Pinsel-Teil`, striche === 2, { striche });
  await page.screenshot({ path: path.join(BILDER, `${kurz}-7-pinsel.png`) });
  // Liste: Maske wechseln, ausblenden
  await page.click('#werkzeug [data-wahl]'); await warte(300);
  pruefe(`${k}: Maske 1 aus der Liste gewählt`, await page.evaluate(() => document.querySelector('#werkzeug .mo-bereich[aria-current="true"]')?.textContent.includes('Maske 1')));
  await page.click('#werkzeug [data-auge]'); await warte(200);
  pruefe(`${k}: Auge blendet Maske aus`, await page.evaluate(() => window.bildwerk.zustand().doc.schritte.find((s) => s.maske?.v === 2).an === false));
  await page.click('#werkzeug [data-auge]'); await warte(200);
  pruefe(`${k}: Tippflächen ≥ 44 px`, (await kleineKnoepfe(page)).length === 0, await kleineKnoepfe(page));
  pruefe(`${k}: kein waagerechtes Überlaufen`, !(await ueberlauf(page)));
  // Werkzeug-Kacheln auch im Querformat erreichbar
  await page.click('#werkzeug [data-a="neu"]'); await warte(200);
  pruefe(`${k}: Tippflächen ≥ 44 px (Kacheln)`, (await kleineKnoepfe(page)).length === 0, await kleineKnoepfe(page));
  const langeAufgaben = await page.evaluate(() => window.bildwerk.test.langeAufgaben.filter((d) => d > 200).length);
  const rz = await page.evaluate(() => { const r = window.bildwerk.test.renderZeiten().map((x) => (typeof x === 'number' ? x : x.ms ?? x.dauer ?? 0)).sort((a, b) => a - b); return { n: r.length, median: r[r.length >> 1], max: r[r.length - 1], ueber200: r.filter((x) => x > 200).length }; });
  const la = await page.evaluate(() => window.bildwerk.test.langeAufgaben.slice().sort((a, b) => b - a).slice(0, 8).map(Math.round));
  console.log('RENDER', JSON.stringify(rz), 'LANG', JSON.stringify(la), 'ZEITEN', JSON.stringify(await page.evaluate(() => window.__zeiten.slice(0, 40))));
  pruefe(`${k}: keine Konsolenfehler`, fehler.length === 0, fehler.slice(0, 5));
  ergebnis[k] = { msHaut, haut: vH, himmel: vS, langeAufgaben200: langeAufgaben };
  await ctx.close();
}

(async () => {
  await new Promise((o) => server.listen(0, o)); const port = server.address().port;
  const browser = await chromium.launch();
  try {
    const nur = process.argv[2];
    for (const [B, H, kurz] of [[428, 926, 'hoch'], [926, 428, 'quer'], [760, 1000, 'falt']]) { if (nur && nur !== kurz) continue; try { await lauf(browser, port, B, H, kurz); } catch (e) { pruefe(`${B}x${H}: Lauf`, false, String(e.stack || e).slice(0, 600)); } }
  } finally { await browser.close(); server.close(); }
  fs.writeFileSync(path.join(__dirname, 'masken-ui-test.json'), JSON.stringify(ergebnis, null, 1));
  console.log(ergebnis.ok ? 'ALLES OK' : 'FEHLER');
})();
