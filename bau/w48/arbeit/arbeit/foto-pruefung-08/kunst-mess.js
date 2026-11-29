// Kurzmessung für PLAN-KUNSTWERK: Wie stark wirkt ein Knopfdruck heute? (Licht Stil 50 %, Auto-Schärfe), Clipping, Farbdrift.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.resolve(__dirname, '../../arbeit/foto');
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(WURZEL, u === '/' ? 'index.html' : u);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((ok) => server.listen(0, ok)); const port = server.address().port;
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  const fehler = []; page.on('pageerror', (e) => fehler.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
  await page.goto(`http://localhost:${port}/index.html?test`); await page.waitForFunction(() => !!window.bildwerk, null, { timeout: 20000 });
  const r = await page.evaluate(async () => {
    const app = window.bildwerk, aus = {}, W = 1600, H = 1200, c = new OffscreenCanvas(W, H), x = c.getContext('2d');
    let s = 7; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 4294967296; };
    // „Porträt“: weicher Hintergrund-Verlauf, Kopf/Arm mit Lichtverlauf (Haut), Stoff-Textur, Haare, helles Fenster
    const bg = x.createLinearGradient(0, 0, W, H); bg.addColorStop(0, 'rgb(70,78,90)'); bg.addColorStop(1, 'rgb(150,140,125)'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgb(235,235,230)'; x.fillRect(1250, 80, 260, 360);   // Fenster (hell, nicht geclippt)
    const kopf = x.createRadialGradient(700, 380, 20, 760, 440, 230); kopf.addColorStop(0, 'rgb(240,200,175)'); kopf.addColorStop(0.7, 'rgb(190,135,105)'); kopf.addColorStop(1, 'rgb(110,70,50)');
    x.fillStyle = kopf; x.beginPath(); x.ellipse(760, 440, 170, 220, 0, 0, 7); x.fill();
    const arm = x.createLinearGradient(300, 0, 520, 0); arm.addColorStop(0, 'rgb(120,78,58)'); arm.addColorStop(0.5, 'rgb(225,180,150)'); arm.addColorStop(1, 'rgb(105,68,50)');
    x.fillStyle = arm; x.save(); x.translate(410, 900); x.rotate(-0.35); x.fillRect(-110, -260, 220, 560); x.restore();
    for (let i = 0; i < 600; i++) { const v = 30 + rnd() * 60; x.strokeStyle = `rgb(${v * 1.2},${v * 0.85},${v * 0.6})`; x.beginPath(); const x0 = 600 + rnd() * 330; x.moveTo(x0, 200); x.quadraticCurveTo(x0 + (rnd() - 0.5) * 90, 160, x0 + (rnd() - 0.5) * 60, 230 + rnd() * 120); x.stroke(); }
    x.fillStyle = 'rgb(60,80,120)'; x.fillRect(560, 700, 520, 500);
    for (let y = 700; y < 1200; y += 3) for (let xx = 560; xx < 1080; xx += 3) if (rnd() < 0.5) { x.fillStyle = `rgba(20,30,60,${0.25 * rnd()})`; x.fillRect(xx, y, 2, 2); }
    const id = x.getImageData(0, 0, W, H); for (let i = 0; i < id.data.length; i += 4) { const n = (rnd() + rnd() + rnd() - 1.5) * 3; for (let k = 0; k < 3; k++) id.data[i + k] = Math.max(0, Math.min(255, id.data[i + k] + n)); } x.putImageData(id, 0, 0);
    await app.oeffne(new File([await c.convertToBlob({ type: 'image/png' })], 'kunst.png', { type: 'image/png' }));
    for (let i = 0; i < 100 && !app.test.analyse(); i++) await new Promise((o) => setTimeout(o, 100));
    const L = await app.labor(); await new Promise((o) => setTimeout(o, 400));
    const roh = async (schritte) => { app.aendere((d) => { d.schritte = schritte; return d; }, { name: 't' }); await new Promise((ok) => setTimeout(ok, 30)); return app.exportiere({ roh: true }); };
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const ok = (d, i) => { const r = lin(d[i]), g = lin(d[i + 1]), b = lin(d[i + 2]); const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0514 * b), m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b), q = Math.cbrt(0.0883 * r + 0.2817 * g + 0.6300 * b);
      return [0.2105 * l + 0.7936 * m - 0.0041 * q, 1.978 * l - 2.4286 * m + 0.4506 * q, 0.0259 * l + 0.7828 * m - 0.8087 * q]; };
    const Y = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    const vergleiche = (a, b) => { let dY = 0, dC = 0, dh = 0, nh = 0, clipA = 0, clipB = 0, n = 0, hist = new Float64Array(64), histA = new Float64Array(64);
      for (let i = 0; i < a.daten.length; i += 16) { const ya = Y(a.daten, i), yb = Y(b.daten, i); dY += Math.abs(yb - ya); n++;
        const oa = ok(a.daten, i), ob = ok(b.daten, i), Ca = Math.hypot(oa[1], oa[2]), Cb = Math.hypot(ob[1], ob[2]); dC += Cb - Ca;
        if (Ca > 0.04 && Cb > 0.04) { let d = Math.atan2(ob[2], ob[1]) - Math.atan2(oa[2], oa[1]); d = Math.atan2(Math.sin(d), Math.cos(d)); dh += Math.abs(d) * 180 / Math.PI; nh++; }
        const ca = a.daten[i] >= 254 || a.daten[i + 1] >= 254 || a.daten[i + 2] >= 254 || ya <= 1, cb = b.daten[i] >= 254 || b.daten[i + 1] >= 254 || b.daten[i + 2] >= 254 || yb <= 1; clipA += ca; clipB += cb;
        hist[Math.min(63, yb >> 2)]++; histA[Math.min(63, ya >> 2)]++; }
      let luecken = 0; for (let k = 1; k < 63; k++) if (hist[k] === 0 && hist[k - 1] > 0 && hist[k + 1] > 0) luecken++;
      return { mittelDeltaY: +(dY / n).toFixed(2), mittelDeltaChroma: +(dC / n).toFixed(4), mittelFarbtonDrift: +(dh / Math.max(1, nh)).toFixed(2), clipVorher: +(clipA / n * 100).toFixed(2), clipNachher: +(clipB / n * 100).toFixed(2), histLuecken: luecken }; };
    // örtlicher Kontrast (Std der Luma in 40-px-Blöcken, gemittelt) und Feinanteil (|Laplace|)
    const lokal = (b) => { let su = 0, n = 0; for (let by = 0; by + 40 <= H; by += 40) for (let bx = 0; bx + 40 <= W; bx += 40) { let m = 0, q = 0; for (let y = by; y < by + 40; y += 2) for (let xx = bx; xx < bx + 40; xx += 2) { const v = Y(b.daten, (y * W + xx) * 4); m += v; q += v * v; } m /= 400; q = q / 400 - m * m; su += Math.sqrt(Math.max(0, q)); n++; } return su / n; };
    const fein = (b) => { let su = 0, n = 0; for (let y = 1; y < H - 1; y += 3) for (let xx = 1; xx < W - 1; xx += 3) { const i = (y * W + xx) * 4; su += Math.abs(4 * Y(b.daten, i) - Y(b.daten, i - 4) - Y(b.daten, i + 4) - Y(b.daten, i - 4 * W) - Y(b.daten, i + 4 * W)); n++; } return su / n; };
    const v = await roh([]); aus.vorher = { lokal: +lokal(v).toFixed(2), fein: +fein(v).toFixed(2) };
    const fall = async (name, schritte) => { const t = performance.now(); const b = await roh(schritte); aus[name] = { ms: Math.round(performance.now() - t), ...vergleiche(v, b), lokalFaktor: +(lokal(b) / aus.vorher.lokal).toFixed(3), feinFaktor: +(fein(b) / aus.vorher.fein).toFixed(3) }; };
    await fall('licht_plastisch_50', [L.plastikSchritt({ stil: 'plastisch', staerke: 50 })]);
    await fall('licht_malerisch_100', [L.plastikSchritt({ stil: 'malerisch', staerke: 100 })]);
    const as = await L.autoSchaerfe(app); aus.autoSchaerfeWerte = as;
    await fall('auto_schaerfe', [L.mehrbandSchritt({ fein: as.fein, haare: as.haare, textur: as.textur, kanten: as.kanten, plastizitaet: as.plastizitaet, rauschSchwelle: as.rauschSchwelle, hautschutz: as.hautschutz })]);
    await fall('licht50_plus_auto_schaerfe', [L.mehrbandSchritt({ fein: as.fein, haare: as.haare, textur: as.textur, kanten: as.kanten, plastizitaet: as.plastizitaet }), L.plastikSchritt({ stil: 'plastisch', staerke: 50 })]);
    await fall('bereich_hell_EV+1', [{ ...(await L.neuerBereich(app, { x: 0.5, y: 0.37 }, { modus: 'ueberall', belichtung: 1 })) }]);
    aus.bandSichtbarkeit_12MP_428px = L.bandSichtbarkeit((428 * 2) / 4032);   // Vorschau iPhone hochkant (≈ 2 Gerätepixel/CSS-px, angenommen)
    aus.analyseBelichtung = (() => { const a = app.test.analyse()?.belichtung; return a ? { p001: a.p001, p50: a.p50, p999: a.p999, clipLichter: a.clipLichter } : null; })();
    return aus;
  });
  r.fehler = fehler; const ziel = path.join(__dirname, 'kunst-mess.json'); fs.writeFileSync(ziel, JSON.stringify(r, null, 1)); console.log(JSON.stringify(r, null, 1));
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
