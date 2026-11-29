// Labor-Test: Shader übersetzen, Testbild, Vorher/Nachher-Pixelstatistik, Kachel-Nähte, Ansichten, Viewports.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.resolve(__dirname, '../arbeit/foto');
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.md': 'text/plain', '.json': 'application/json' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(WURZEL, u === '/' ? 'index.html' : u);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
const nurTeil = process.argv[2] || 'alle';

(async () => {
  await new Promise((ok) => server.listen(0, ok)); const port = server.address().port;
  const browser = await chromium.launch();
  const ergebnis = { ok: true, punkte: [] };
  const pruefe = (name, bed, info) => { ergebnis.punkte.push({ name, ok: !!bed, info }); if (!bed) ergebnis.ok = false; console.log(bed ? 'OK  ' : 'FEHL', name, info !== undefined ? JSON.stringify(info) : ''); };

  if (nurTeil === 'alle' || nurTeil === 'engine') {
    const page = await browser.newPage({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
    const meldungen = [];
    page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && /Stufe|Labor|Shader|Programm/.test(m.text()))) meldungen.push(m.type() + ': ' + m.text()); });
    page.on('pageerror', (e) => meldungen.push('pageerror: ' + e.message));
    await page.goto(`http://localhost:${port}/index.html?test`);
    await page.waitForFunction(() => !!window.bildwerk, null, { timeout: 20000 });
    const r = await page.evaluate(async () => {
      const app = window.bildwerk, aus = {};
      const W = 1600, H = 1200, c = new OffscreenCanvas(W, H), x = c.getContext('2d');
      let s = 99; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 4294967296; };
      x.fillStyle = '#808080'; x.fillRect(0, 0, W, H);
      // A: Kante (0–500, 0–400): links 51, rechts 204
      x.fillStyle = 'rgb(51,51,51)'; x.fillRect(0, 0, 250, 400); x.fillStyle = 'rgb(204,204,204)'; x.fillRect(250, 0, 250, 400);
      // B: feine „Haare“ (500–1000, 0–400)
      x.fillStyle = 'rgb(170,160,150)'; x.fillRect(500, 0, 500, 400); x.strokeStyle = 'rgb(60,45,35)'; x.lineWidth = 1;
      for (let i = 0; i < 70; i++) { x.beginPath(); const x0 = 510 + i * 7; x.moveTo(x0, 5); x.bezierCurveTo(x0 + 30, 120, x0 - 30, 260, x0 + 10, 395); x.stroke(); }
      // C: Flächen (1000–1600, 0–400)
      [['rgb(200,40,40)', 1000], ['rgb(40,160,60)', 1150], ['rgb(40,70,190)', 1300], ['rgb(128,128,128)', 1450]].forEach(([f, x0]) => { x.fillStyle = f; x.fillRect(x0, 0, 150, 400); });
      // D: gemusterter dunkler Hintergrund + beleuchtete „Kugel“ (Haut) (0–800, 400–800)
      for (let y = 400; y < 800; y += 8) for (let xx = 0; xx < 800; xx += 8) { const v = 30 + ((xx >> 3) + (y >> 3)) % 2 * 25; x.fillStyle = `rgb(${v},${v + 5},${v + 10})`; x.fillRect(xx, y, 8, 8); }
      const gr = x.createRadialGradient(330, 560, 10, 400, 600, 150); gr.addColorStop(0, 'rgb(250,215,190)'); gr.addColorStop(0.6, 'rgb(205,150,120)'); gr.addColorStop(1, 'rgb(90,55,40)');
      x.fillStyle = gr; x.beginPath(); x.arc(400, 600, 150, 0, 7); x.fill();
      // E: Fassade mit Fenstern (800–1600, 400–800)
      x.fillStyle = 'rgb(35,40,55)'; x.fillRect(800, 400, 800, 400);
      x.fillStyle = 'rgb(230,190,110)'; for (const [fx, fy] of [[860, 460], [1060, 460], [1260, 460], [860, 640], [1260, 640]]) x.fillRect(fx, fy, 90, 110);
      // F: Verlauf + Haar-Strähnen (0–1600, 800–1200)
      const lg = x.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, 'rgb(10,10,10)'); lg.addColorStop(1, 'rgb(245,245,245)'); x.fillStyle = lg; x.fillRect(0, 800, 900, 400);
      x.fillStyle = 'rgb(85,55,35)'; x.fillRect(900, 800, 700, 400);
      for (let i = 0; i < 900; i++) { const v = 40 + rnd() * 110; x.strokeStyle = `rgb(${v * 1.15},${v * 0.8},${v * 0.55})`; x.beginPath(); const x0 = 900 + rnd() * 700; x.moveTo(x0, 800); x.quadraticCurveTo(x0 + (rnd() - 0.5) * 80, 1000, x0 + (rnd() - 0.5) * 60, 1200); x.stroke(); }
      // leichtes Rauschen überall (σ ≈ 1,5/255)
      const id = x.getImageData(0, 0, W, H); for (let i = 0; i < id.data.length; i += 4) { const n = (rnd() + rnd() + rnd() - 1.5) * 2.5; for (let k = 0; k < 3; k++) id.data[i + k] = Math.max(0, Math.min(255, id.data[i + k] + n)); } x.putImageData(id, 0, 0);
      const blob = await c.convertToBlob({ type: 'image/png' });
      await app.oeffne(new File([blob], 'labortest.png', { type: 'image/png' }));
      for (let i = 0; i < 100 && !app.test.analyse(); i++) await new Promise((o) => setTimeout(o, 100));
      aus.analyse = !!app.test.analyse();
      const L = await app.labor(); window.L = L;
      await new Promise((o) => setTimeout(o, 400));   // vorwärmen
      const roh = async (schritte, o = {}) => { app.aendere((d) => { d.schritte = schritte; return d; }, { name: 'test' }); await new Promise((ok) => setTimeout(ok, 30)); return app.exportiere({ roh: true, ...o }); };
      const vorher = await roh([]);
      const lum = (b, i) => 0.2126 * b.daten[i] + 0.7152 * b.daten[i + 1] + 0.0722 * b.daten[i + 2];
      const mittel = (b, x0, y0, x1, y1, f = lum) => { let su = 0, n = 0; for (let y = y0; y < y1; y++) for (let xx = x0; xx < x1; xx++) { su += f(b, (y * W + xx) * 4); n++; } return su / n; };
      const std = (b, x0, y0, x1, y1) => { const m = mittel(b, x0, y0, x1, y1); let q = 0, n = 0; for (let y = y0; y < y1; y++) for (let xx = x0; xx < x1; xx++) { const d = lum(b, (y * W + xx) * 4) - m; q += d * d; n++; } return Math.sqrt(q / n); };
      const rauschHP = (b, x0, y0, x1, y1) => { let q = 0, n = 0; for (let y = y0 + 2; y < y1 - 2; y++) for (let xx = x0 + 2; xx < x1 - 2; xx++) { let m = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) m += lum(b, ((y + j) * W + xx + i) * 4); const d = lum(b, (y * W + xx) * 4) - m / 25; q += d * d; n++; } return Math.sqrt(q / n); };   // Rauschen = Hochpass 5×5
      const clip = (b) => { let n = 0; for (let i = 0; i < b.daten.length; i += 4) if (b.daten[i] >= 255 || b.daten[i + 1] >= 255 || b.daten[i + 2] >= 255 || (b.daten[i] <= 0 && b.daten[i + 1] <= 0 && b.daten[i + 2] <= 0)) n++; return n / (W * H); };
      const profil = (b, y0, y1, x0, x1) => { const p = []; for (let xx = x0; xx < x1; xx++) p.push(mittel(b, xx, y0, xx + 1, y1)); return p; };
      const maxDiff = (a, b, x0 = 0, y0 = 0, x1 = W, y1 = H) => { let m = 0, su = 0, n = 0; for (let y = y0; y < y1; y++) for (let xx = x0; xx < x1; xx++) { const i = (y * W + xx) * 4; for (let k = 0; k < 3; k++) { const d = Math.abs(a.daten[i + k] - b.daten[i + k]); m = Math.max(m, d); su += d; n++; } } return { max: m, mittel: su / n }; };
      const pv = profil(vorher, 60, 340, 200, 300);
      aus.clipVorher = clip(vorher);

      // ---- 1) Mehrband
      const t1 = performance.now();
      const mb = await roh([L.mehrbandSchritt({ fein: 70, haare: 70, textur: 70, kanten: 70, plastizitaet: 50 })]);
      aus.mbMs = performance.now() - t1;
      const pm = profil(mb, 60, 340, 200, 300);   // Kante bei Index 50
      const links = pm.map((v, i) => v - pv[i]);
      aus.mbHaloFern = Math.max(...links.slice(0, 50 - 9).map(Math.abs), ...links.slice(50 + 9).map(Math.abs));   // > 8 px von der Kante
      aus.mbUeberNah = Math.max(pv[0] - Math.min(...pm.slice(0, 50)), Math.max(...pm.slice(50)) - pv[99]) / (pv[99] - pv[0]);   // Unter-/Überschwinger relativ zur Kantenhöhe
      aus.mbKanteSteiler = (pm[51] - pm[48]) - (pv[51] - pv[48]);
      aus.mbHaareStd = [std(vorher, 520, 20, 980, 380), std(mb, 520, 20, 980, 380)];
      aus.mbFlaecheStd = [rauschHP(vorher, 1470, 20, 1590, 380), rauschHP(mb, 1470, 20, 1590, 380)];
      aus.mbClip = clip(mb);
      // Kachel-Nähte: kleine Kacheln gegen eine große
      const k1 = await app.exportiere({ roh: true, kachel: 384 }), k2 = await app.exportiere({ roh: true, kachel: 2048 });
      aus.mbNaht = maxDiff(k1, k2);
      // negativ = beruhigen
      const mbN = await roh([L.mehrbandSchritt({ textur: -80, fein: -50 })]);
      aus.mbBeruhigtStd = [rauschHP(vorher, 1470, 20, 1590, 380), rauschHP(mbN, 1470, 20, 1590, 380)];

      // ---- 2) Licht & Schatten
      const t2 = performance.now();
      const pl = await roh([L.plastikSchritt({ stil: 'plastisch', staerke: 80, fein: { rand: 0 } })]);
      aus.plMs = performance.now() - t2;
      aus.plKugel = [mittel(vorher, 300, 480, 380, 560) - mittel(vorher, 440, 650, 520, 730), mittel(pl, 300, 480, 380, 560) - mittel(pl, 440, 650, 520, 730)];
      const pp = profil(pl, 60, 340, 200, 300), pVerschiebung = (a, i0, i1) => a.slice(i0, i1).reduce((x, y) => x + y, 0) / (i1 - i0);
      // Halo: Fläche dicht an der Kante (8–20 px) gegen weit weg (gleiche Seite) – Verschiebung gegenüber Vorher
      const dl = pVerschiebung(pp, 30, 42) - pVerschiebung(pv, 30, 42), dlf = mittel(pl, 20, 60, 120, 340) - mittel(vorher, 20, 60, 120, 340);
      const dr = pVerschiebung(pp, 58, 70) - pVerschiebung(pv, 58, 70), drf = mittel(pl, 380, 60, 480, 340) - mittel(vorher, 380, 60, 480, 340);
      aus.plHalo = [dl - dlf, dr - drf];
      aus.plClip = clip(pl);
      const plM = await roh([L.plastikSchritt({ stil: 'malerisch', staerke: 100 })]);
      aus.plMalerischClip = clip(plM); aus.plMalerischRand = [mittel(vorher, 0, 0, 60, 60), mittel(plM, 0, 0, 60, 60)];
      const plD = await roh([L.plastikSchritt({ stil: 'dezent', staerke: 60 })]);
      aus.plDezentDiff = maxDiff(vorher, plD).mittel; aus.plMalerischDiff = maxDiff(vorher, plM).mittel;
      // Pinsel: Abwedeln über der Fassade
      const ps = L.plastikSchritt({ auto: false, pinsel: { striche: [{ id: 'a', punkte: [{ x: 0.55, y: 0.58 }, { x: 0.95, y: 0.58 }], radius: 0.05, haerte: 0.5, deckkraft: 0.8, modus: 'abwedeln' }, { id: 'b', punkte: [{ x: 0.55, y: 0.95 }, { x: 0.95, y: 0.95 }], radius: 0.03, deckkraft: 1, modus: 'nachbelichten' }] } });
      const pin = await roh([ps]);
      aus.pinsel = [mittel(vorher, 1000, 685, 1040, 705), mittel(pin, 1000, 685, 1040, 705), mittel(vorher, 1000, 1130, 1040, 1150), mittel(pin, 1000, 1130, 1040, 1150)];

      // ---- 3) Bereiche
      const warten = async (f, ms = 8000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await new Promise((o) => setTimeout(o, 50)); return f(); };
      const bw = await L.neuerBereich(app, { x: 905 / W, y: 515 / H }, { modus: 'zusammen', toleranz: 35, weich: 30, waerme: 60, saettigung: 20 });
      app.aendere((d) => { d.schritte = [bw]; return d; }, { name: 't' });
      await warten(() => app.pipeline.hatRaster(L.gateId(bw.params)));
      const bwx = await app.exportiere({ roh: true });
      const bz = { ...bw, id: 'bz', params: { ...bw.params, leuchten: 50, belichtung: 0.4 } };
      app.aendere((d) => { d.schritte = [bz]; return d; }, { name: 't' });
      aus.gateDa = await warten(() => app.pipeline.hatRaster(L.gateId(bz.params)));
      const be = await app.exportiere({ roh: true });
      const RB = (b, x0, y0, x1, y1) => 100 * mittel(b, x0, y0, x1, y1, (bb, i) => (bb.daten[i] - bb.daten[i + 2]) / (bb.daten[i] + bb.daten[i + 2] + 1));   // Wärme (R−B)/(R+B), unabhängig von der Helligkeit
      aus.bereichFenster1 = [RB(vorher, 880, 480, 930, 550), RB(bwx, 880, 480, 930, 550), mittel(vorher, 880, 480, 930, 550), mittel(be, 880, 480, 930, 550), RB(be, 880, 480, 930, 550)];
      aus.bereichFenster3 = maxDiff(vorher, be, 1270, 470, 1340, 560);
      aus.bereichGlow = [mittel(vorher, 955, 480, 975, 550), mittel(be, 955, 480, 975, 550)];   // Fassade direkt neben Fenster 1
      aus.bereichFern = maxDiff(vorher, be, 0, 0, 500, 300);
      const bu = { ...bw, id: 'bu', params: { ...bw.params, modus: 'ueberall' } };
      const be2 = await roh([bu]);
      aus.bereichUeberall3 = [RB(vorher, 1270, 470, 1340, 560), RB(be2, 1270, 470, 1340, 560)];
      // Ansicht Maske
      app.aendere((d) => { d.schritte = [bu]; return d; }); L.zeigeMaske(app, 'bu'); await new Promise((o) => requestAnimationFrame(() => setTimeout(o, 50)));
      aus.anzeigeMaske = Array.from(await app.test.lesePixel(10, 10, 2, 2)).slice(0, 4); L.ansichtAus(app);

      // ---- 4) Haarfarbe (Test-Maske: Strähnen-Rechteck)
      const q = app.pipeline.quelleGroesse(), hm = new Uint8Array(q.arbeitB * q.arbeitH);
      for (let y = 0; y < q.arbeitH; y++) for (let xx = 0; xx < q.arbeitB; xx++) if (xx / q.arbeitB > 920 / W && xx / q.arbeitB < 1580 / W && y / q.arbeitH > 820 / H && y / q.arbeitH < 1180 / H) hm[y * q.arbeitB + xx] = 255;
      app.pipeline.setzeRaster('test-haar', { b: q.arbeitB, h: q.arbeitH, daten: hm });
      const ref = { id: 'test-haar', rasterId: 'test-haar', teile: [], weich: 0, verfeinern: false, umkehren: false };
      const hf = await roh([L.haarfarbeSchritt(ref, { farbe: '#a4522a', staerke: 100 })]);
      const ok = (b, x0, y0, x1, y1) => { let L0 = 0, a = 0, bb = 0, n = 0; for (let y = y0; y < y1; y += 2) for (let xx = x0; xx < x1; xx += 2) { const i = (y * W + xx) * 4, li = [0, 1, 2].map((k) => { const v = b.daten[i + k] / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); const o = L.okLab(...li); L0 += o[0]; a += o[1]; bb += o[2]; n++; } return [L0 / n, Math.atan2(bb / n, a / n) * 180 / Math.PI, Math.hypot(a / n, bb / n)]; };
      aus.haar = { vorher: ok(vorher, 950, 850, 1550, 1150), nachher: ok(hf, 950, 850, 1550, 1150), ziel: L.hexZuOklch('#a4522a').map((v, i) => (i === 2 ? v * 180 / Math.PI : v)) };
      aus.haarAussen = maxDiff(vorher, hf, 0, 820, 880, 1180);

      // ---- 5) Hintergrund-Fokus (Motiv = Kugel)
      const fm = new Uint8Array(q.arbeitB * q.arbeitH), sx = q.arbeitB / W, sy = q.arbeitH / H;
      for (let y = 0; y < q.arbeitH; y++) for (let xx = 0; xx < q.arbeitB; xx++) { const d = Math.hypot(xx / sx - 400, y / sy - 600); fm[y * q.arbeitB + xx] = d < 150 ? 255 : d < 152 ? Math.round(255 * (152 - d) / 2) : 0; }
      app.pipeline.setzeRaster('test-motiv', { b: q.arbeitB, h: q.arbeitH, daten: fm });
      const mref = { id: 'test-motiv', rasterId: 'test-motiv', teile: [], weich: 0, verfeinern: false, umkehren: false };
      const t5 = performance.now();
      const fo = await roh([L.fokusSchritt(mref, { unschaerfe: 70, abdunkeln: 0, entsaettigen: 0, kante: 40 })]);
      aus.foMs = performance.now() - t5;
      aus.foHintergrundStd = [std(vorher, 20, 420, 200, 780), std(fo, 20, 420, 200, 780)];
      aus.foMotiv = maxDiff(vorher, fo, 340, 540, 460, 660);
      // Einbluten: Ring 25–45 px außerhalb der Kugel (links) gegen weiten Hintergrund
      aus.foRing = [mittel(fo, 205, 590, 225, 610), mittel(fo, 40, 590, 120, 610)];
      aus.foClip = clip(fo);
      const foD = await roh([L.fokusSchritt(mref, { unschaerfe: 50, abdunkeln: 60, entsaettigen: 80 })]);
      aus.foDunkel = [mittel(vorher, 20, 420, 200, 780), mittel(foD, 20, 420, 200, 780)];

      // ---- Alles zusammen + Nähte + Vorschau-Zeiten
      const alle = [L.plastikSchritt({ staerke: 60 }), L.mehrbandSchritt({ haare: 40, textur: 30, plastizitaet: 30 }), { ...bz, id: 'bz2' }, L.haarfarbeSchritt(ref, { farbe: '#c9a46a' }), L.fokusSchritt(mref, { unschaerfe: 40 })];
      app.aendere((d) => { d.schritte = alle; return d; }, { name: 'alle' });
      await warten(() => app.pipeline.hatRaster(L.gateId(bz.params)));
      const a1 = await app.exportiere({ roh: true, kachel: 512 }), a2 = await app.exportiere({ roh: true, kachel: 2048 });
      aus.alleNaht = maxDiff(a1, a2); aus.alleClip = clip(a1);
      app.test.leereRenderZeiten(); const p0 = app.pipeline.statistik.passe;
      for (let i = 0; i < 6; i++) { app.neuZeichnen(); await new Promise((o) => requestAnimationFrame(() => setTimeout(o, 0))); }
      aus.vorschauMs = app.test.renderZeiten(); aus.passeJeBild = (app.pipeline.statistik.passe - p0) / 6;
      aus.speicher = app.pipeline.speicher();
      // Band-Ansicht + D&B-Karte
      const mbs = L.mehrbandSchritt({ haare: 50 }); mbs.id = 'mbz'; const pls = L.plastikSchritt({}); pls.id = 'plz';
      app.aendere((d) => { d.schritte = [pls, mbs]; return d; });
      for (const [art, sid, band] of [['band', 'mbz', 2], ['band', 'mbz', 5], ['karte', 'plz']]) { app.setzeAnzeige({ schritt: sid, art, band }); await new Promise((o) => requestAnimationFrame(() => setTimeout(o, 30))); aus['anzeige_' + art + (band || '')] = Array.from(await app.test.lesePixel(200, 200, 1, 1)).slice(0, 3); }
      app.setzeAnzeige(null);
      // Auto-Schärfe
      try { aus.auto = await L.autoSchaerfe(app); } catch (e) { aus.auto = 'Fehler: ' + e.message; }
      aus.sicht = L.bandSichtbarkeit(0.25).map((x) => +x.anteil.toFixed(2));
      return aus;
    });
    await page.screenshot({ path: path.join(__dirname, 'labor-428.png') });
    console.log(JSON.stringify(r, (k, v) => (typeof v === 'number' ? +v.toFixed(4) : v)));
    pruefe('Analyse lief', r.analyse);
    pruefe('Mehrband: kein Halo > 3/255 weiter als 8 px von der Kante', r.mbHaloFern < 3, r.mbHaloFern);
    pruefe('Mehrband: Überschwinger ≤ 12 % der Kantenhöhe', r.mbUeberNah <= 0.12, r.mbUeberNah);
    pruefe('Mehrband: Kante steiler', r.mbKanteSteiler > 2, r.mbKanteSteiler);
    pruefe('Mehrband: feine Linien +10 % Kontrast', r.mbHaareStd[1] > r.mbHaareStd[0] * 1.1, r.mbHaareStd);
    pruefe('Mehrband: Rauschen in Fläche ≤ +25 %', r.mbFlaecheStd[1] <= r.mbFlaecheStd[0] * 1.25, r.mbFlaecheStd);
    pruefe('Mehrband: kein Clipping-Zuwachs > 0,5 %', r.mbClip - r.clipVorher < 0.005, [r.clipVorher, r.mbClip]);
    pruefe('Mehrband: Kacheln nahtlos (max ≤ 2/255)', r.mbNaht.max <= 2, r.mbNaht);
    pruefe('Mehrband negativ beruhigt Fläche', r.mbBeruhigtStd[1] < r.mbBeruhigtStd[0] * 0.95, r.mbBeruhigtStd);
    pruefe('Licht & Schatten: Kugel plastischer (Licht–Schatten-Abstand größer)', r.plKugel[1] > r.plKugel[0] + 3, r.plKugel);
    pruefe('Licht & Schatten: kein Halo an der Kante (≤ 4/255)', Math.abs(r.plHalo[0]) <= 4 && Math.abs(r.plHalo[1]) <= 4, r.plHalo);
    pruefe('Licht & Schatten: kein Clipping-Zuwachs', r.plClip - r.clipVorher < 0.005 && r.plMalerischClip - r.clipVorher < 0.005, [r.plClip, r.plMalerischClip]);
    pruefe('Licht & Schatten: Rand dunkler (malerisch)', r.plMalerischRand[1] < r.plMalerischRand[0] - 1, r.plMalerischRand);
    pruefe('Stile gestaffelt (dezent < malerisch)', r.plDezentDiff < r.plMalerischDiff, [r.plDezentDiff, r.plMalerischDiff]);
    pruefe('Pinsel: Abwedeln heller, Nachbelichten dunkler', r.pinsel[1] > r.pinsel[0] + 8 && r.pinsel[3] < r.pinsel[2] - 8, r.pinsel);
    pruefe('Bereich: Grenze gerechnet', r.gateDa);
    pruefe('Bereich: Fenster 1 wärmer (nur Wärme + Sättigung)', r.bereichFenster1[1] > r.bereichFenster1[0] + 4, r.bereichFenster1);
    // 0.8: Tonwert-Wächter hält jeden Kanal ≤ 252/255 (kein Clipping) – sehr helle, warme Flächen dürfen darum nicht mehr wärmer als das
    // Original werden (das ginge nur mit Kanal an 255), sie dürfen aber auch nicht nach Weiß kippen: Wärme höchstens 2 unter dem Original.
    pruefe('Bereich: mit Aufhellen + Leuchten heller und nicht nach Weiß gekippt', r.bereichFenster1[3] > r.bereichFenster1[2] + 3 && r.bereichFenster1[4] > r.bereichFenster1[0] - 2, r.bereichFenster1);
    pruefe('Bereich zusammenhängend: Fenster 3 unverändert', r.bereichFenster3.max <= 2, r.bereichFenster3);
    pruefe('Bereich: Leuchten strahlt auf die Fassade', r.bereichGlow[1] > r.bereichGlow[0] + 2, r.bereichGlow);
    pruefe('Bereich: weit weg unverändert', r.bereichFern.max <= 2, r.bereichFern);
    pruefe('Bereich überall: Fenster 3 auch wärmer', r.bereichUeberall3[1] > r.bereichUeberall3[0] + 4, r.bereichUeberall3);
    pruefe('Bereich-Ansicht Maske liefert Pixel', Array.isArray(r.anzeigeMaske) && r.anzeigeMaske.length === 4, r.anzeigeMaske);
    const dh = Math.abs(((r.haar.nachher[1] - r.haar.ziel[2] + 540) % 360) - 180);
    pruefe('Haarfarbe: Farbton nahe Ziel (≤ 12°)', dh <= 12, { nachher: r.haar.nachher, ziel: r.haar.ziel });
    pruefe('Haarfarbe: Helligkeit erhalten (ΔL ≤ 0,03)', Math.abs(r.haar.nachher[0] - r.haar.vorher[0]) <= 0.03, [r.haar.vorher[0], r.haar.nachher[0]]);
    pruefe('Haarfarbe: außerhalb der Maske unverändert', r.haarAussen.max <= 1, r.haarAussen);
    pruefe('Fokus: Hintergrund weich (Std −50 %)', r.foHintergrundStd[1] < r.foHintergrundStd[0] * 0.5, r.foHintergrundStd);
    pruefe('Fokus: Motiv-Kern unverändert (≤ 1/255)', r.foMotiv.max <= 1, r.foMotiv);
    pruefe('Fokus: kein Einbluten des hellen Motivs (≤ 8/255)', r.foRing[0] - r.foRing[1] <= 8, r.foRing);
    pruefe('Fokus: abdunkeln wirkt', r.foDunkel[1] < r.foDunkel[0] - 5, r.foDunkel);
    pruefe('Alle zusammen: Kacheln nahtlos (max ≤ 2/255)', r.alleNaht.max <= 2, r.alleNaht);
    pruefe('Alle zusammen: kein Clipping-Zuwachs', r.alleClip - r.clipVorher < 0.006, r.alleClip);
    pruefe('Ansichten liefern Pixel', ['anzeige_band2', 'anzeige_band5', 'anzeige_karte'].every((k) => Array.isArray(r[k])), [r.anzeige_band2, r.anzeige_band5, r.anzeige_karte]);
    pruefe('Auto-Schärfe liefert Werte', typeof r.auto === 'object' && r.auto.haare >= 0, typeof r.auto === 'object' ? { fein: r.auto.fein, haare: r.auto.haare, textur: r.auto.textur, kanten: r.auto.kanten, plast: r.auto.plastizitaet, rs: r.auto.rauschSchwelle } : r.auto);
    pruefe('Keine Konsolenfehler / Shader-Warnungen', meldungen.length === 0, meldungen.slice(0, 6));
    console.log('Vorschau ms (SwiftShader, nur relativ):', r.vorschauMs.map((v) => Math.round(v)), 'Durchgänge je Bild:', r.passeJeBild, 'Speicher', r.speicher, 'Export-ms mb/pl/fo', Math.round(r.mbMs), Math.round(r.plMs), Math.round(r.foMs));
    await page.close();
  }

  if (nurTeil === 'alle' || nurTeil === 'ui') {
    for (const [b, h] of [[428, 926], [926, 428], [760, 1000]]) {
      const page = await browser.newPage({ viewport: { width: b, height: h }, deviceScaleFactor: 1 });
      const fehler = []; page.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); }); page.on('pageerror', (e) => fehler.push(e.message));
      await page.goto(`http://localhost:${port}/index.html?test`);
      await page.waitForFunction(() => !!window.bildwerk);
      await page.evaluate(() => document.querySelector('.einf [data-e="weg"]')?.click());   // 0.7: Einführung überspringen (eigener Test: oberflaeche-test.js)
      await page.evaluate(async () => { const c = new OffscreenCanvas(800, 600), x = c.getContext('2d'); x.fillStyle = '#468'; x.fillRect(0, 0, 800, 600); x.fillStyle = '#eca'; x.fillRect(200, 150, 300, 250); const blob = await c.convertToBlob({ type: 'image/png' }); await window.bildwerk.oeffne(new File([blob], 'ui.png', { type: 'image/png' })); });
      let klick = 0;
      for (const r of ['regler', 'looks', 'auswahl', 'retusche', 'zuschnitt', 'auto']) { await page.click(`#reiter [data-r="${r}"]`, { timeout: 3000 }); klick++; await page.waitForTimeout(120); }
      const kl = await page.evaluate(() => [...document.querySelectorAll('#reiter button, #kopf button')].map((e) => { const r = e.getBoundingClientRect(); return Math.min(r.width, r.height); }));
      await page.screenshot({ path: path.join(__dirname, `ui-${b}x${h}.png`) });
      pruefe(`UI ${b}×${h}: Reiter antippbar, Tippflächen ≥ 44 px, keine Fehler`, klick === 6 && Math.min(...kl) >= 44 && fehler.length === 0, { min: Math.min(...kl), fehler: fehler.slice(0, 3) });
      await page.close();
    }
  }
  await browser.close(); server.close();
  console.log(ergebnis.ok ? 'ALLES OK' : 'ES GIBT FEHLER', ergebnis.punkte.filter((p) => !p.ok).map((p) => p.name));
  process.exitCode = ergebnis.ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 2; server.close(); });
