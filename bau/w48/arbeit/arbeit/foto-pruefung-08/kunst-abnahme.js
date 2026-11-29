// Abnahme Bau-Schritt A (Bildwerk 0.8): Kunstwerk je Stil, Schärfe auf einen Tipp, Tonwert-Wächter (Bereich +1 EV, Belichtung +1,5/−2,5 EV,
// Schwarz/Weiß-Regler). Misst Clipping vorher/nachher, Farbton-Abweichung, Histogramm-Lücken, örtlichen Kontrast (ganz/Motiv), Feinanteil,
// Laufzeiten (Einmessen, Vorschau). Testbilder sind selbst erzeugt (Porträt-Attrappe mit gesetztem Gesicht, Landschaft ohne Gesicht).
// Aufruf: node kunst-abnahme.js [bilder]  → kunst-abnahme.json (+ PNG vorher/nachher in ./bilder, wenn „bilder“ angegeben)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.resolve(__dirname, '../../arbeit/foto'), BILDER = process.argv.includes('bilder');
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(WURZEL, u === '/' ? 'index.html' : u);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((ok) => server.listen(0, ok)); const port = server.address().port;
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  const fehler = []; page.on('pageerror', (e) => fehler.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && /Stufe|Programm|GLSL|shader/i.test(m.text()))) fehler.push(m.type() + ': ' + m.text()); });
  await page.goto(`http://localhost:${port}/index.html?test`); await page.waitForFunction(() => !!window.bildwerk, null, { timeout: 20000 });
  await page.exposeFunction('speichereBild', (name, b64) => { if (!BILDER) return; const d = path.join(__dirname, 'bilder'); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, name + '.png'), Buffer.from(b64, 'base64')); });
  const r = await page.evaluate(async (BILDER) => {
    const app = window.bildwerk, aus = { bilder: {} }, W = 1600, H = 1200;
    let s = 7; const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s / 4294967296; };
    const rauschen = (x) => { const id = x.getImageData(0, 0, W, H); for (let i = 0; i < id.data.length; i += 4) { const n = (rnd() + rnd() + rnd() - 1.5) * 3; for (let k = 0; k < 3; k++) id.data[i + k] = Math.max(0, Math.min(255, id.data[i + k] + n)); } x.putImageData(id, 0, 0); };
    function portraet() {
      const c = new OffscreenCanvas(W, H), x = c.getContext('2d');
      const bg = x.createLinearGradient(0, 0, W, H); bg.addColorStop(0, 'rgb(70,78,90)'); bg.addColorStop(1, 'rgb(150,140,125)'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgb(235,235,230)'; x.fillRect(1250, 80, 260, 360);
      const kopf = x.createRadialGradient(700, 380, 20, 760, 440, 230); kopf.addColorStop(0, 'rgb(240,200,175)'); kopf.addColorStop(0.7, 'rgb(190,135,105)'); kopf.addColorStop(1, 'rgb(110,70,50)');
      x.fillStyle = kopf; x.beginPath(); x.ellipse(760, 440, 170, 220, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(40,30,28)'; for (const ex of [700, 820]) { x.beginPath(); x.ellipse(ex, 400, 22, 11, 0, 0, 7); x.fill(); }
      x.fillStyle = 'rgb(150,70,70)'; x.beginPath(); x.ellipse(760, 545, 45, 14, 0, 0, 7); x.fill();
      const arm = x.createLinearGradient(300, 0, 520, 0); arm.addColorStop(0, 'rgb(120,78,58)'); arm.addColorStop(0.5, 'rgb(225,180,150)'); arm.addColorStop(1, 'rgb(105,68,50)');
      x.fillStyle = arm; x.save(); x.translate(410, 900); x.rotate(-0.35); x.fillRect(-110, -260, 220, 560); x.restore();
      for (let i = 0; i < 600; i++) { const v = 30 + rnd() * 60; x.strokeStyle = `rgb(${v * 1.2},${v * 0.85},${v * 0.6})`; x.beginPath(); const x0 = 600 + rnd() * 330; x.moveTo(x0, 200); x.quadraticCurveTo(x0 + (rnd() - 0.5) * 90, 160, x0 + (rnd() - 0.5) * 60, 230 + rnd() * 120); x.stroke(); }
      x.fillStyle = 'rgb(60,80,120)'; x.fillRect(560, 700, 520, 500);
      for (let y = 700; y < 1200; y += 3) for (let xx = 560; xx < 1080; xx += 3) if (rnd() < 0.5) { x.fillStyle = `rgba(20,30,60,${0.25 * rnd()})`; x.fillRect(xx, y, 2, 2); }
      rauschen(x); return c;
    }
    function landschaft() {
      const c = new OffscreenCanvas(W, H), x = c.getContext('2d');
      const hi = x.createLinearGradient(0, 0, 0, 700); hi.addColorStop(0, 'rgb(110,150,205)'); hi.addColorStop(1, 'rgb(215,225,232)'); x.fillStyle = hi; x.fillRect(0, 0, W, 700);
      x.fillStyle = 'rgb(250,248,240)'; x.beginPath(); x.arc(1240, 170, 60, 0, 7); x.fill();
      for (let k = 0; k < 3; k++) { x.fillStyle = ['rgb(95,110,120)', 'rgb(70,95,70)', 'rgb(55,80,45)'][k]; x.beginPath(); x.moveTo(0, 600 + k * 90); for (let xx = 0; xx <= W; xx += 40) x.lineTo(xx, 560 + k * 110 - 80 * Math.sin(xx / (300 + 90 * k) + k) - 30 * rnd()); x.lineTo(W, H); x.lineTo(0, H); x.fill(); }
      for (let i = 0; i < 3000; i++) { const gx = rnd() * W, gy = 850 + rnd() * 350, v = 40 + rnd() * 70; x.strokeStyle = `rgb(${v * 0.7},${v},${v * 0.45})`; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (rnd() - 0.5) * 6, gy - 8 - rnd() * 14); x.stroke(); }
      x.fillStyle = 'rgb(70,45,30)'; x.fillRect(745, 520, 26, 260);
      for (let i = 0; i < 1600; i++) { const a = rnd() * 7, rr = Math.sqrt(rnd()) * 150, v = 30 + rnd() * 80; x.fillStyle = `rgb(${v * 0.6},${v},${v * 0.4})`; x.beginPath(); x.arc(758 + Math.cos(a) * rr * 1.2, 450 + Math.sin(a) * rr, 3 + rnd() * 5, 0, 7); x.fill(); }
      rauschen(x); return c;
    }
    const L0 = await app.labor();
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const Y = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    const fein = (b) => { let su = 0, n = 0; for (let y = 1; y < H - 1; y += 3) for (let xx = 1; xx < W - 1; xx += 3) { const i = (y * W + xx) * 4; su += Math.abs(4 * Y(b.daten, i) - Y(b.daten, i - 4) - Y(b.daten, i + 4) - Y(b.daten, i - 4 * W) - Y(b.daten, i + 4 * W)); n++; } return su / n; };
    const luecken = (b) => { const h = new Float64Array(256); for (let i = 0; i < b.daten.length; i += 4) h[Math.round(Y(b.daten, i))]++; let l = 0; for (let k = 2; k < 253; k++) if (h[k] === 0 && h[k - 1] > 20 && h[k + 1] > 20) l++; return l; };
    const png = async (b, name) => { if (!BILDER) return; const c = new OffscreenCanvas(b.b, b.h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.daten.buffer, b.daten.byteOffset, b.daten.byteLength), b.b, b.h), 0, 0);
      const bl = await c.convertToBlob({ type: 'image/png' }); const u8 = new Uint8Array(await bl.arrayBuffer()); let t = ''; for (let i = 0; i < u8.length; i += 0x8000) t += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); await window.speichereBild(name, btoa(t)); };
    async function bildTest(name, leinwand, gesichter) {
      const ergebnis = {};
      await app.oeffne(new File([await leinwand.convertToBlob({ type: 'image/png' })], name + '.png', { type: 'image/png' }));
      for (let i = 0; i < 100 && !app.test.analyse(); i++) await new Promise((o) => setTimeout(o, 100));
      if (gesichter) app.setzeGesichter(gesichter);
      await new Promise((o) => setTimeout(o, 300));
      const L = L0;
      const roh = async (schritte) => { app.aendere((d) => { d.schritte = schritte; return d; }, { name: 't' }); await new Promise((ok) => setTimeout(ok, 30)); return app.exportiere({ roh: true }); };
      const v = await roh([]); await png(v, name + '-vorher');
      const K = await L.motivKarteFuer(app); const gew = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) gew[y * W + x] = K.daten[(Math.min(K.h - 1, Math.floor(y / H * K.h)) * K.b + Math.min(K.b - 1, Math.floor(x / W * K.b))) * 4] / 255;
      const lkGanz0 = L.oertlicherKontrast(v, null, 16), lkMotiv0 = L.oertlicherKontrast(v, gew, 16), fein0 = fein(v), lu0 = luecken(v);
      ergebnis.motivKarte = { ...K.mess, b: K.b, h: K.h };
      ergebnis.vorher = { lokalGanz: +lkGanz0.toFixed(2), lokalMotiv: +lkMotiv0.toFixed(2), fein: +fein0.toFixed(2), histLuecken: lu0 };
      const fall = async (fn, schritte, extra = {}) => {
        const t = performance.now(); const b = await roh(schritte); const ms = Math.round(performance.now() - t); const p = L.tonPruefung(v, b);
        ergebnis[fn] = { ...extra, exportMs: ms, clipVorherProzent: +(p.clipVorher * 100).toFixed(3), clipNachherProzent: +(p.clipNachher * 100).toFixed(3), farbtonGrad: +p.farbton.toFixed(2),
          histLuecken: luecken(b), lokalGanzFaktor: +(L.oertlicherKontrast(b, null, 16) / lkGanz0).toFixed(3), lokalMotivFaktor: +(L.oertlicherKontrast(b, gew, 16) / lkMotiv0).toFixed(3), feinFaktor: +(fein(b) / fein0).toFixed(3),
          mittelDeltaY: (() => { let d = 0, n = 0; for (let i = 0; i < b.daten.length; i += 64) { d += Math.abs(Y(b.daten, i) - Y(v.daten, i)); n++; } return +(d / n).toFixed(2); })() };
        await png(b, `${name}-${fn}`);
      };
      for (const stil of Object.keys(L.KUNST_STILE)) {
        app.aendere((d) => { d.schritte = []; return d; }, { name: 't' });
        const t = performance.now(); const p = await L.kunstVorbereiten(app, { stil }); const msV = Math.round(performance.now() - t);
        await fall('kunst_' + stil, [L.kunstSchritt(p)], { einmessenMs: msV, kal: p.kal, kalLicht: p.kalLicht, pruefung: p.pruefung });
      }
      const sw = await L.schaerfeEinTipp(app); const { grund, ...swW } = sw;
      await fall('schaerfe_ein_tipp', [L.mehrbandSchritt(swW)], { werte: { fein: sw.fein, haare: sw.haare, textur: sw.textur, kanten: sw.kanten, plastizitaet: sw.plastizitaet } });
      await fall('bereich_hell_EV+1', [{ ...(await L.neuerBereich(app, { x: 0.5, y: 0.37 }, { modus: 'ueberall', belichtung: 1 })) }]);
      const regler = (werte) => { const s0 = { id: 'reg-' + Math.random().toString(36).slice(2), art: 'regler', stufe: 40, an: true, deckkraft: 1, params: {} }; Object.assign(s0.params, werte); return s0; };
      await fall('regler_belichtung_+1.5', [regler({ belichtung: 1.5 })]);
      await fall('regler_belichtung_-2.5', [regler({ belichtung: -2.5 })]);
      await fall('regler_weiss+100_schwarz+100_kontrast+80', [regler({ weiss: 100, schwarz: 100, kontrast: 80 })]);
      // Vorschau-Laufzeit (Software-GL, NICHT iPhone): Kunstwerk Plastisch, Bildschirm 428×926 @1
      app.aendere((d) => { d.schritte = [L.kunstSchritt({ stil: 'plastisch', karte: K.id, mess: K.mess, kal: ergebnis.kunst_plastisch.kal })]; return d; }, { name: 't' });
      const zeit = async () => { await new Promise((o) => setTimeout(o, 200)); app.test.lesePixel(0, 0, 1, 1); const z = []; for (let i = 0; i < 5; i++) { const t = performance.now(); app.test.lesePixel(0, 0, 1, 1); z.push(performance.now() - t); } z.sort((a, b) => a - b); return Math.round(z[2]); };
      ergebnis.vorschauMsMedian = await zeit();   // Rendern + Zurücklesen (wartet auf die GPU), Bildschirm 428×926 @1
      app.aendere((d) => { d.schritte = []; return d; }, { name: 't' }); ergebnis.vorschauOhneSchritteMsMedian = await zeit();
      return ergebnis;
    }
    aus.portraet = await bildTest('portraet', portraet(), [{ id: 'g1', box: { x: 590 / W, y: 220 / H, b: 340 / W, h: 440 / H }, landmarken: null, punkte5: new Float32Array([700 / W, 400 / H, 820 / W, 400 / H, 760 / W, 470 / H, 715 / W, 545 / H, 805 / W, 545 / H]), sicherheit: 0.99, augenAbstandPx: 120 }]);
    aus.landschaft = await bildTest('landschaft', landschaft(), null);
    return aus;
  }, BILDER);
  r.fehler = fehler; const ziel = path.join(__dirname, 'kunst-abnahme.json'); fs.writeFileSync(ziel, JSON.stringify(r, null, 1)); console.log(JSON.stringify(r, null, 1));
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
