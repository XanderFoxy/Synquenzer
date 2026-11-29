/* Fotoschule – Bildlabor (Canvas). Wird erst geladen, wenn eine Bearbeitungs-Lektion es braucht.
   Alle Bilder werden hier gezeichnet bzw. berechnet – keine fremden Fotos. Rechnet auf Pixelebene: echte Histogramme,
   echte Grenzwerte, echtes Schärfen. Animationen gibt es hier keine; gezeichnet wird nur nach einer Eingabe. */
(function () {
  'use strict';
  var FS = window.FS, esc = FS.esc, B = FS.bilder;
  var W = 480, H = 320, N = W * H;
  function klemm(v, a, b) { return v < a ? a : v > b ? b : v; }
  function glatt(a, b, x) { var t = klemm((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function rafDrossel(fn) { var an = false; return function () { if (an) return; an = true; requestAnimationFrame(function () { an = false; fn(); }); }; }
  function rnd(seed) { var s = seed >>> 0; return function () { s += 0x6D2B79F5; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // sRGB <-> linear (Näherung mit Gamma 2,2) als Tabellen
  var ZU_LIN = new Float32Array(256); for (var i = 0; i < 256; i++) ZU_LIN[i] = Math.pow(i / 255, 2.2);
  var AUS = new Uint8ClampedArray(4097); for (i = 0; i <= 4096; i++) AUS[i] = Math.round(Math.pow(i / 4096, 1 / 2.2) * 255);
  function ausLin(v) { return v <= 0 ? 0 : v >= 1 ? 255 : AUS[(v * 4096) | 0]; }

  // ---------- Szenen mit Canvas 2D zeichnen; zweite Leinwand trägt Bereichs-Kennungen (Rot=1, Grün=2, Blau=3) ----------
  function leinwand() { var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
  function zeichneLandschaft(g, k) {
    var v = g.createLinearGradient(0, 0, 0, 190); v.addColorStop(0, '#6fa6d8'); v.addColorStop(0.75, '#cfe2ef'); v.addColorStop(1, '#f6e6c8');
    g.fillStyle = v; g.fillRect(0, 0, W, 200);
    var s = g.createRadialGradient(370, 70, 4, 370, 70, 70); s.addColorStop(0, 'rgba(255,250,235,1)'); s.addColorStop(0.25, 'rgba(255,240,200,.9)'); s.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = s; g.fillRect(280, 0, 200, 160);
    g.fillStyle = '#fff'; g.globalAlpha = 0.85; [[90, 60, 40], [130, 52, 30], [60, 66, 26], [250, 90, 34], [282, 84, 24]].forEach(function (c) { g.beginPath(); g.ellipse(c[0], c[1], c[2], c[2] * 0.45, 0, 0, 7); g.fill(); }); g.globalAlpha = 1;
    k.fillStyle = '#f00'; k.fillRect(0, 0, W, 200);
    g.fillStyle = '#7d8fa6'; g.beginPath(); g.moveTo(0, 196); [[60, 140], [120, 176], [190, 120], [260, 170], [330, 132], [400, 168], [480, 140], [480, 210], [0, 210]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.fill();
    k.fillStyle = '#000'; k.beginPath(); k.moveTo(0, 196); [[60, 140], [120, 176], [190, 120], [260, 170], [330, 132], [400, 168], [480, 140], [480, 320], [0, 320]].forEach(function (p) { k.lineTo(p[0], p[1]); }); k.fill();
    var m = g.createLinearGradient(0, 190, 0, 320); m.addColorStop(0, '#7fae5e'); m.addColorStop(1, '#3f6b33'); g.fillStyle = m; g.fillRect(0, 196, W, 124);
    g.fillStyle = '#d6c19a'; g.beginPath(); g.moveTo(170, 320); g.quadraticCurveTo(220, 250, 300, 200); g.lineTo(312, 200); g.quadraticCurveTo(260, 260, 260, 320); g.fill();
    // Baum mit Schatten
    g.fillStyle = 'rgba(10,25,8,.75)'; g.beginPath(); g.ellipse(110, 262, 80, 18, 0, 0, 7); g.fill();
    k.fillStyle = '#00f'; k.beginPath(); k.ellipse(110, 262, 80, 18, 0, 0, 7); k.fill();
    g.fillStyle = '#4a3424'; g.fillRect(100, 180, 14, 84);
    g.fillStyle = '#2f5a2c'; [[107, 150, 46], [80, 170, 30], [136, 168, 32], [104, 126, 30]].forEach(function (c) { g.beginPath(); g.arc(c[0], c[1], c[2], 0, 7); g.fill(); });
    k.fillStyle = '#00f'; [[107, 150, 46], [80, 170, 30], [136, 168, 32], [104, 126, 30]].forEach(function (c) { k.beginPath(); k.arc(c[0], c[1], c[2], 0, 7); k.fill(); });
    // Person
    g.fillStyle = '#b8453a'; g.beginPath(); g.moveTo(350, 320); g.quadraticCurveTo(352, 240, 390, 236); g.quadraticCurveTo(428, 240, 430, 320); g.fill();
    g.fillStyle = '#d39a74'; g.fillRect(382, 214, 16, 26); g.beginPath(); g.ellipse(390, 196, 21, 26, 0, 0, 7); g.fill();
    g.fillStyle = '#3a2a20'; g.beginPath(); g.ellipse(390, 182, 22, 16, 0, Math.PI, 0); g.fill();
    k.fillStyle = '#0f0'; k.beginPath(); k.ellipse(390, 198, 18, 22, 0, 0, 7); k.fill();
  }
  function bereichsKarte(k) {
    var d = k.getImageData(0, 0, W, H).data, r = new Uint8Array(N);
    for (var p = 0; p < N; p++) { var q = p * 4; r[p] = d[q] > 128 && d[q + 1] < 100 ? 1 : d[q + 1] > 128 && d[q] < 100 ? 2 : d[q + 2] > 128 && d[q] < 100 ? 3 : 0; }
    return r;
  }
  function linear(c) { var d = c.getContext('2d').getImageData(0, 0, W, H).data, a = new Float32Array(N * 3); for (var p = 0; p < N; p++) { a[p * 3] = ZU_LIN[d[p * 4]]; a[p * 3 + 1] = ZU_LIN[d[p * 4 + 1]]; a[p * 3 + 2] = ZU_LIN[d[p * 4 + 2]]; } return a; }
  function rauschen(a, staerke, seed) { var r = rnd(seed || 1); for (var i = 0; i < a.length; i += 3) { var n = (r() - 0.5) * staerke; a[i] *= 1 + n; a[i + 1] *= 1 + n; a[i + 2] *= 1 + n; } }
  function szene(art) {
    var c = leinwand(), g = c.getContext('2d'), kc = leinwand(), k = kc.getContext('2d');
    k.fillStyle = '#000'; k.fillRect(0, 0, W, H);
    if (art === 'landschaft') zeichneLandschaft(g, k);
    else if (art === 'portraet') {
      var hg = g.createLinearGradient(0, 0, W, 0); hg.addColorStop(0, '#6f8f8a'); hg.addColorStop(1, '#8aa39a'); g.fillStyle = hg; g.fillRect(0, 0, W, H);
      g.fillStyle = '#5f8a4c'; [[60, 80, 40], [40, 140, 34], [84, 130, 30], [420, 100, 36], [448, 150, 28]].forEach(function (z) { g.beginPath(); g.ellipse(z[0], z[1], z[2], z[2] * 1.5, 0.4, 0, 7); g.fill(); });
      g.fillStyle = '#b57a52'; g.fillRect(20, 230, 90, 90); g.fillRect(380, 210, 80, 110);
      k.fillStyle = '#00f'; k.fillRect(0, 0, W, H);
      g.fillStyle = '#f2f0ec'; g.beginPath(); g.moveTo(140, 320); g.quadraticCurveTo(150, 238, 240, 230); g.quadraticCurveTo(330, 238, 340, 320); g.fill();
      k.fillStyle = '#f00'; k.beginPath(); k.moveTo(140, 320); k.quadraticCurveTo(150, 238, 240, 230); k.quadraticCurveTo(330, 238, 340, 320); k.fill();
      g.fillStyle = '#d9a27c'; g.fillRect(224, 190, 32, 44); g.beginPath(); g.ellipse(240, 150, 46, 58, 0, 0, 7); g.fill();
      k.fillStyle = '#0f0'; k.fillRect(224, 190, 32, 40); k.beginPath(); k.ellipse(240, 154, 42, 52, 0, 0, 7); k.fill();
      g.fillStyle = '#3a2418'; g.beginPath(); g.ellipse(240, 118, 50, 34, 0, Math.PI, 0); g.fill(); g.fillRect(192, 110, 12, 50); g.fillRect(276, 110, 12, 50);
      g.fillStyle = '#2b1d16'; g.beginPath(); g.ellipse(222, 150, 6, 4, 0, 0, 7); g.ellipse(258, 150, 6, 4, 0, 0, 7); g.fill();
      g.strokeStyle = '#a3534a'; g.lineWidth = 4; g.beginPath(); g.moveTo(226, 182); g.quadraticCurveTo(240, 190, 254, 182); g.stroke();
      g.strokeStyle = '#d8d4cc'; g.lineWidth = 3; g.beginPath(); g.moveTo(240, 232); g.lineTo(226, 262); g.moveTo(240, 232); g.lineTo(254, 262); g.stroke();
      k.fillStyle = '#000'; k.fillRect(200, 100, 80, 40);
    } else if (art === 'dodge') {
      g.fillStyle = '#5a5550'; g.fillRect(0, 0, W, H); g.fillStyle = '#4a4540'; g.fillRect(0, 240, W, 80);
      g.fillStyle = '#b88a5a'; g.beginPath(); g.arc(140, 170, 82, 0, 7); g.fill();
      k.fillStyle = '#f00'; k.beginPath(); k.arc(140, 170, 82, 0, 7); k.fill();
      g.fillStyle = '#d4a07c'; g.fillRect(328, 196, 34, 50); g.beginPath(); g.ellipse(345, 150, 56, 70, 0, 0, 7); g.fill();
      k.fillStyle = '#0f0'; k.beginPath(); k.ellipse(345, 150, 56, 70, 0, 0, 7); k.fill();
      g.fillStyle = '#3a2a20'; g.beginPath(); g.ellipse(345, 104, 60, 40, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#2b1d16'; g.beginPath(); g.ellipse(325, 150, 7, 4, 0, 0, 7); g.ellipse(365, 150, 7, 4, 0, 0, 7); g.fill();
      g.fillStyle = '#c4906c'; g.beginPath(); g.moveTo(345, 152); g.lineTo(337, 182); g.lineTo(353, 182); g.fill();
      g.strokeStyle = '#9a4c40'; g.lineWidth = 4; g.beginPath(); g.moveTo(330, 198); g.quadraticCurveTo(345, 206, 360, 198); g.stroke();
      g.fillStyle = '#3c4a5a'; g.beginPath(); g.moveTo(276, 320); g.quadraticCurveTo(282, 252, 345, 246); g.quadraticCurveTo(408, 252, 414, 320); g.fill();
    } else if (art === 'auge') {
      var hz = g.createRadialGradient(240, 160, 40, 240, 160, 320); hz.addColorStop(0, '#e2b08e'); hz.addColorStop(1, '#b98463'); g.fillStyle = hz; g.fillRect(0, 0, W, H);
      g.fillStyle = '#f4efe9'; g.beginPath(); g.moveTo(80, 170); g.quadraticCurveTo(240, 50, 400, 170); g.quadraticCurveTo(240, 260, 80, 170); g.fill();
      var ir = g.createRadialGradient(240, 166, 10, 240, 166, 62); ir.addColorStop(0, '#2c5a3a'); ir.addColorStop(0.6, '#4f8a5a'); ir.addColorStop(1, '#203a28'); g.fillStyle = ir; g.beginPath(); g.arc(240, 166, 62, 0, 7); g.fill();
      g.strokeStyle = 'rgba(200,230,180,.35)'; g.lineWidth = 1.2; for (var a = 0; a < 48; a++) { var w2 = a / 48 * Math.PI * 2; g.beginPath(); g.moveTo(240 + Math.cos(w2) * 26, 166 + Math.sin(w2) * 26); g.lineTo(240 + Math.cos(w2) * 58, 166 + Math.sin(w2) * 58); g.stroke(); }
      g.fillStyle = '#0d0b0a'; g.beginPath(); g.arc(240, 166, 24, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(256, 150, 8, 0, 7); g.fill();
      g.strokeStyle = '#1d1410'; g.lineWidth = 4; g.beginPath(); g.moveTo(80, 170); g.quadraticCurveTo(240, 50, 400, 170); g.stroke();
      g.lineWidth = 1.6; for (var w3 = 0; w3 < 34; w3++) { var t = w3 / 33, x = 96 + t * 288, y = 170 - Math.sin(t * Math.PI) * 92 * 0.86; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (t - 0.5) * 30, y - 26, x + (t - 0.5) * 50, y - 40); g.stroke(); }
      g.strokeStyle = 'rgba(80,40,30,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(90, 190); g.quadraticCurveTo(240, 250, 390, 190); g.stroke();
      k.fillStyle = '#0f0'; k.beginPath(); k.moveTo(80, 170); k.quadraticCurveTo(240, 50, 400, 170); k.quadraticCurveTo(240, 260, 80, 170); k.fill();
    }
    var lin = linear(c), reg = bereichsKarte(k);
    return { lin: lin, reg: reg };
  }
  // RAW-Szene: Sonnenuntergang, rechnerisch erzeugt, Werte über 1 = mehr Licht, als ein fertiges Bild speichern kann
  function rawSzene() {
    var a = new Float32Array(N * 3), reg = new Uint8Array(N), r = rnd(5);
    for (var y = 0; y < H; y++) {
      var huegel = 230 + Math.sin(y * 0) * 0;
      for (var x = 0; x < W; x++) {
        var p = y * W + x, q = p * 3, hz = 226 + Math.sin(x / 40) * 10 + Math.sin(x / 13) * 4;
        if (y < hz) {
          var t = y / hz, dx = x - 330, dy = y - 212, d = Math.sqrt(dx * dx + dy * dy);
          var R = 0.06 + t * t * 0.9, G = 0.09 + t * t * 0.42, Bl = 0.26 - t * 0.16;
          var glanz = 3.2 * Math.exp(-d / 46) + 1.2 * Math.exp(-d / 140);
          R += glanz * 1.0; G += glanz * 0.62; Bl += glanz * 0.25;
          if (d < 18) { R = 6; G = 5; Bl = 3.6; }
          a[q] = R; a[q + 1] = G; a[q + 2] = Bl; reg[p] = 1;
        } else {
          var baum = (x % 37 < 4 && y > hz + 4 && y < hz + 30) ? 0.6 : 1, n = 0.92 + r() * 0.16;
          a[q] = 0.032 * baum * n; a[q + 1] = 0.026 * baum * n; a[q + 2] = 0.03 * baum * n; reg[p] = 3;
        }
      }
    }
    return { lin: a, reg: reg };
  }

  // ---------- Hülle ----------
  function rueck(el, art, text) { el.className = 'rueck ' + (art || ''); el.innerHTML = text; }
  function erfolg(h, api, text) {
    if (h.erfolg.firstChild) return;
    h.erfolg.innerHTML = '<div class="erfolg">' + B.STEMPEL + '<div><b>Geschafft!</b><br><span class="leise">' + text + '</span></div></div>';
    api.erfolg();
  }
  function huelle(platz, auftrag, histo) {
    platz.innerHTML = '<p class="auftrag">' + auftrag + '</p><div class="szene labor-szene"><canvas width="' + W + '" height="' + H + '"></canvas></div>' +
      (histo ? '<canvas class="histo" width="480" height="64" aria-hidden="true"></canvas>' : '') + '<div class="labor-leiste" aria-live="polite"></div><div class="steuer"></div><div class="rueck" aria-live="polite"></div><div class="erfolg-platz"></div>';
    var q = function (s) { return platz.querySelector(s); };
    return { platz: platz, cv: q('.szene canvas'), ctx: q('.szene canvas').getContext('2d'), histo: histo ? q('.histo') : null, leiste: q('.labor-leiste'), steuer: q('.steuer'), rueck: q('.rueck'), erfolg: q('.erfolg-platz') };
  }
  var nid = 0;
  function regler(r) {
    var id = 'lr' + (++nid);
    return '<div class="regler"><label for="' + id + '">' + esc(r.label) + '</label><input type="range" id="' + id + '" data-k="' + r.id + '" min="' + r.min + '" max="' + r.max + '" step="' + (r.step || 1) + '" value="' + r.wert + '"><output for="' + id + '"></output></div>';
  }
  function chips(id, label, optionen, wert) {
    return '<div class="regler" style="grid-template-columns:minmax(88px,auto) 1fr"><span style="font-size:14px;color:var(--text2)">' + esc(label) + '</span><div class="chips" data-c="' + id + '">' +
      optionen.map(function (o, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === wert) + '">' + esc(o) + '</button>'; }).join('') + '</div></div>';
  }
  function vz(v, nk) { var s = (nk ? v.toFixed(nk) : String(Math.round(v))).replace('.', ','); return v > 0 ? '+' + s : s; }
  // Bild aus Ausgabewerten (0..1, Gamma) in den Puffer, mit Warnstreifen
  function streifen(x, y) { return ((x + y) >> 3) & 1; }
  function malHisto(cv, hist, linksWarn, rechtsWarn) {
    var g = cv.getContext('2d'), w = cv.width, hh = cv.height, max = 1, n = hist.length;
    for (var i = 1; i < n - 1; i++) if (hist[i] > max) max = hist[i];
    g.clearRect(0, 0, w, hh); g.fillStyle = '#0c0b0a'; g.fillRect(0, 0, w, hh);
    g.fillStyle = 'rgba(243,237,228,.75)';
    for (i = 0; i < n; i++) { var hoehe = Math.min(1, hist[i] / max) * (hh - 6); g.fillRect(i * w / n, hh - hoehe, w / n - 1, hoehe); }
    if (linksWarn) { g.fillStyle = '#86b6dc'; g.fillRect(0, 0, 6, hh); }
    if (rechtsWarn) { g.fillStyle = '#e8553f'; g.fillRect(w - 6, 0, 6, hh); }
  }
  function verdrahte(h, w, neu) {
    h.steuer.addEventListener('input', function (e) { var k = e.target.dataset.k; if (!k) return; w[k] = parseFloat(e.target.value); w._bewegt = (w._bewegt || {}); w._bewegt[k] = 1; neu(); });
    h.steuer.addEventListener('click', function (e) {
      var c = e.target.closest('.chips[data-c] .chip'); if (!c) return;
      var g = c.parentNode; w[g.dataset.c] = +c.dataset.i; g.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); neu();
    });
  }
  function ausgaben(h, w, fmt) { h.steuer.querySelectorAll('input[data-k]').forEach(function (i) { var o = i.nextElementSibling; o.textContent = fmt[i.dataset.k] ? fmt[i.dataset.k](w[i.dataset.k]) : w[i.dataset.k]; }); }
  function vorherKnopf() { return '<button type="button" class="knopf" data-vorher aria-pressed="false">Vorher zeigen</button>'; }
  function vorherVerdrahten(h, w, neu) {
    h.steuer.addEventListener('click', function (e) { var b = e.target.closest('[data-vorher]'); if (!b) return; w._vorher = !w._vorher; b.setAttribute('aria-pressed', w._vorher); b.textContent = w._vorher ? 'Nachher zeigen' : 'Vorher zeigen'; neu(); });
  }

  // ---------- Übung: Belichtungskorrektur (L4) ----------
  function belichtung(platz, api) {
    var h = huelle(platz, 'Das Bild ist zu hell. <b>Zieh die Belichtung zurück</b>, bis keine Warnflächen mehr auf Himmel, Gesicht und Schatten liegen. Rote Streifen = ausgebrannt, blau = reines Schwarz.', true);
    var S = szene('landschaft'), w = { ev: 1.6 }, img = h.ctx.createImageData(W, H), d = img.data;
    h.steuer.innerHTML = regler({ id: 'ev', label: 'Belichtung', min: -3, max: 3, step: 0.1, wert: 1.6 });
    var neu = rafDrossel(function () {
      var k = Math.pow(2, w.ev), hist = new Uint32Array(64), hell = [0, 0, 0, 0], dunkel = [0, 0, 0, 0], n = [0, 0, 0, 0], gsum = 0;
      for (var p = 0; p < N; p++) {
        var q = p * 3, r = S.lin[q] * k, g = S.lin[q + 1] * k, b = S.lin[q + 2] * k, x = p % W, y = (p / W) | 0, o = p * 4, re = S.reg[p];
        var R = ausLin(r), G = ausLin(g), Bv = ausLin(b), l = (R * 0.3 + G * 0.59 + Bv * 0.11) / 255;
        hist[Math.min(63, (l * 64) | 0)]++; n[re]++; if (re === 2) gsum += l;
        var aus = r >= 0.995 || g >= 0.995 || b >= 0.995, schw = l <= 0.02;
        if (aus) hell[re]++; if (schw) dunkel[re]++;
        if (aus && streifen(x, y)) { R = 232; G = 85; Bv = 63; } else if (schw && streifen(x, y)) { R = 70; G = 140; Bv = 220; }
        d[o] = R; d[o + 1] = G; d[o + 2] = Bv; d[o + 3] = 255;
      }
      h.ctx.putImageData(img, 0, 0);
      var himmelAus = hell[1] / n[1], gesicht = gsum / Math.max(1, n[2]), gesichtAus = hell[2] / Math.max(1, n[2]), schattenSchwarz = dunkel[3] / Math.max(1, n[3]);
      malHisto(h.histo, hist, dunkel[0] + dunkel[1] + dunkel[2] + dunkel[3] > N * 0.005, hell[0] + hell[1] + hell[2] + hell[3] > N * 0.005);
      ausgaben(h, w, { ev: function (v) { return vz(v, 1) + ' EV'; } });
      h.leiste.innerHTML = '<span class="warnband ' + (himmelAus > 0.02 ? 'hell' : 'ok') + '">Himmel ' + (himmelAus > 0.02 ? Math.round(himmelAus * 100) + ' % weiß' : 'ok') + '</span><span class="warnband ' + (gesichtAus > 0.02 ? 'hell' : gesicht < 0.28 ? 'dunkel' : 'ok') + '">Gesicht ' + (gesichtAus > 0.02 ? 'zu hell' : gesicht < 0.28 ? 'zu dunkel' : 'ok') + '</span><span class="warnband ' + (schattenSchwarz > 0.08 ? 'dunkel' : 'ok') + '">Schatten ' + (schattenSchwarz > 0.08 ? 'schwarz' : 'ok') + '</span>';
      var ok = himmelAus <= 0.02 && gesichtAus <= 0.02 && gesicht >= 0.28 && schattenSchwarz <= 0.08;
      if (ok && w._bewegt) { rueck(h.rueck, 'gut', '<b>Ausgewogen.</b> Das Histogramm berührt keinen Rand: Himmel mit Wolken, Gesicht natürlich, Schatten mit Zeichnung.'); erfolg(h, api, 'In der Kamera-App: Fokus sperren, dann mit der Sonne heller oder dunkler – vor dem Auslösen.'); }
      else if (himmelAus > 0.02) rueck(h.rueck, 'warn', 'Am rechten Rand des Histogramms stapeln sich die Werte: Der Himmel ist weiß ausgebrannt. Was weiß ist, kann keine Bearbeitung zurückholen.');
      else if (schattenSchwarz > 0.08 || gesicht < 0.28) rueck(h.rueck, 'warn', 'Jetzt zu dunkel: Die Schatten saufen ab (blau). Ein kleines Stück zurück.');
      else rueck(h.rueck, '', 'Fast – bewege den Regler.');
    });
    verdrahte(h, w, neu); neu();
    return {};
  }

  // ---------- Übung: RAW gegen fertiges Bild (L26) ----------
  function raw(platz, api) {
    var h = huelle(platz, 'Links das fertige Bild (JPEG/HEIF), rechts dieselbe Aufnahme als RAW. <b>Hol die Sonne zurück</b> (Belichtung runter) und <b>hell die Schatten auf</b>. Welches Bild hält durch?', false);
    var S = rawSzene(), w = { ev: 0, t: 0 }, img = h.ctx.createImageData(W, H), d = img.data, sahMinus = false, sahTiefen = false;
    // fertiges Bild: Kamera hat schon entschieden – Werte über 1 abgeschnitten, auf 8 Bit gerundet, Schatten grob komprimiert
    var fertig = new Float32Array(N * 3);
    for (var i = 0; i < N * 3; i++) { var v = Math.min(1, S.lin[i]), gm = Math.pow(v, 1 / 2.2); gm = gm < 0.25 ? Math.round(gm * 40) / 40 : Math.round(gm * 255) / 255; fertig[i] = Math.pow(gm, 2.2); }
    h.steuer.innerHTML = regler({ id: 'ev', label: 'Belichtung', min: -2.5, max: 1, step: 0.1, wert: 0 }) + regler({ id: 't', label: 'Tiefen', min: 0, max: 100, wert: 0 }) +
      '<div class="dateigroesse"><span><b>JPEG/HEIF</b> etwa 2–5 MB</span><span><b>RAW</b> laut Apple ca. 25 MB (12 MP) bzw. 75 MB (48 MP)</span></div>';
    var neu = rafDrossel(function () {
      var k = Math.pow(2, w.ev), tt = w.t / 100;
      for (var p = 0; p < N; p++) {
        var x = p % W, links = x < W / 2, q = p * 3, o = p * 4, src = links ? fertig : S.lin;
        for (var c = 0; c < 3; c++) {
          var v = src[q + c] * k, g = Math.pow(Math.max(0, v), 1 / 2.2);
          g = g + tt * 0.55 * (1 - glatt(0, 0.6, g)) * (links ? 1 : 1);
          if (links && tt > 0 && g < 0.5) g = Math.round(g * (20 + 30 * (1 - tt))) / (20 + 30 * (1 - tt)); // 8-Bit-Reserven reichen nicht: Treppen
          d[o + c] = g >= 1 ? 255 : g * 255;
        }
        d[o + 3] = 255;
        if (x === W / 2 || x === W / 2 - 1) { d[o] = 255; d[o + 1] = 255; d[o + 2] = 255; }
      }
      h.ctx.putImageData(img, 0, 0);
      h.ctx.font = '700 13px ui-monospace, Menlo, monospace'; h.ctx.fillStyle = 'rgba(0,0,0,.6)'; h.ctx.fillRect(8, 8, 70, 22); h.ctx.fillRect(W - 58, 8, 50, 22);
      h.ctx.fillStyle = '#fff'; h.ctx.fillText('JPEG', 16, 24); h.ctx.fillText('RAW', W - 50, 24);
      ausgaben(h, w, { ev: function (v) { return vz(v, 1) + ' EV'; }, t: function (v) { return '+' + v; } });
      if (w.ev <= -1) sahMinus = true; if (w.t >= 50) sahTiefen = true;
      var t = [];
      if (w.ev <= -1) t.push('Belichtung runter: Im RAW kehrt die Sonne mit Farbverlauf zurück, im fertigen Bild wird das Weiß nur zu flachem Grau.');
      if (w.t >= 50) t.push('Tiefen hoch: Im fertigen Bild entstehen Treppenstufen und Flecken, das RAW bleibt weich.');
      if (sahMinus && sahTiefen) { rueck(h.rueck, 'gut', t.join(' ') + ' <b>Darum RAW</b> für schwierige Motive – im Alltag reicht das normale Format.'); erfolg(h, api, 'RAW lohnt sich bei großem Kontrast und wenn du viel bearbeiten willst.'); }
      else rueck(h.rueck, t.length ? 'warn' : '', (t.join(' ') || 'Beide Hälften sehen gleich aus – noch.') + ' <span class="leise">Probiere ' + [sahMinus ? '' : 'Belichtung unter −1', sahTiefen ? '' : 'Tiefen über +50'].filter(Boolean).join(' und ') + '.</span>');
    });
    verdrahte(h, w, neu); neu();
    return {};
  }

  // ---------- Übung: Licht bearbeiten mit Grenzwert (L38) ----------
  function weicheGrenze(g) { if (g > 0.85) return 0.85 + 0.15 * Math.tanh((g - 0.85) / 0.15); if (g < 0.06) return 0.06 * Math.exp((g - 0.06) / 0.06); return g; }
  function lichtKurve(g, w, grenze) {
    var wH = glatt(0.45, 1, g), wS = 1 - glatt(0, 0.55, g), wB = 1 - glatt(0, 0.2, g);
    g = g + w.li / 100 * 0.3 * wH + w.ti / 100 * 0.3 * wS + w.sc / 100 * 0.12 * wB;
    g = 0.5 + (g - 0.5) * (1 + w.ko / 100);
    return grenze ? weicheGrenze(g) : g;
  }
  function licht(platz, api) {
    var h = huelle(platz, 'Gegenlicht-Landschaft: Himmel hell, Wiese zu dunkel. <b>Mach das Bild ausgewogen</b> mit Belichtung, Lichtern, Tiefen, Schwarz und Kontrast. Die weiche Grenze bremst, bevor etwas ausbrennt.', true);
    var S = szene('landschaft'), img = h.ctx.createImageData(W, H), d = img.data, amLimit = 0, letzt = null;
    for (var p0 = 0; p0 < N; p0++) if (S.reg[p0] !== 1) { S.lin[p0 * 3] *= 0.22; S.lin[p0 * 3 + 1] *= 0.22; S.lin[p0 * 3 + 2] *= 0.22; }
    var w = { ev: 0, li: 0, ti: 0, sc: 0, ko: 0, gr: 0 };
    h.steuer.innerHTML = regler({ id: 'ev', label: 'Belichtung', min: -2, max: 2, step: 0.1, wert: 0 }) + regler({ id: 'li', label: 'Lichter', min: -100, max: 100, wert: 0 }) + regler({ id: 'ti', label: 'Tiefen', min: -100, max: 100, wert: 0 }) +
      regler({ id: 'sc', label: 'Schwarz', min: -100, max: 100, wert: 0 }) + regler({ id: 'ko', label: 'Kontrast', min: -100, max: 100, wert: 0 }) + chips('gr', 'Grenze', ['weich (bremst)', 'hart'], 0) + '<div class="zeile">' + vorherKnopf() + '</div>';
    var neu = rafDrossel(function () {
      var k = Math.pow(2, w.ev), hist = new Uint32Array(64), lim = 0, nH = 0, nL = 0, sumL = 0, sumS = 0, nS = 0, schwarz = 0, grenze = w.gr === 0;
      var orig = w._vorher;
      for (var p = 0; p < N; p++) {
        var q = p * 3, o = p * 4, x = p % W, y = (p / W) | 0, out = [0, 0, 0], am = false;
        for (var c = 0; c < 3; c++) {
          var g = Math.pow(S.lin[q + c] * (orig ? 1 : k), 1 / 2.2);
          if (!orig) g = lichtKurve(g, w, grenze);
          if (g >= (grenze ? 0.985 : 1)) am = true;
          out[c] = g;
        }
        var l = out[0] * 0.3 + out[1] * 0.59 + out[2] * 0.11;
        hist[Math.min(63, Math.max(0, (l * 64) | 0))]++;
        if (S.reg[p] === 1) { nH++; if (am) lim++; sumS += l; nS++; } else { nL++; sumL += l; if (l < 0.03) schwarz++; }
        if (am && !orig && streifen(x, y)) { d[o] = 232; d[o + 1] = 85; d[o + 2] = 63; }
        else if (!orig && l < 0.03 && streifen(x, y)) { d[o] = 70; d[o + 1] = 140; d[o + 2] = 220; }
        else { d[o] = klemm(out[0], 0, 1) * 255; d[o + 1] = klemm(out[1], 0, 1) * 255; d[o + 2] = klemm(out[2], 0, 1) * 255; }
        d[o + 3] = 255;
      }
      h.ctx.putImageData(img, 0, 0);
      var himmelLim = lim / nH, land = sumL / nL, schwarzA = schwarz / nL;
      malHisto(h.histo, hist, schwarzA > 0.02, himmelLim > 0.01);
      ausgaben(h, w, { ev: function (v) { return vz(v, 1); }, li: vz, ti: vz, sc: vz, ko: vz });
      // Hochziehen, obwohl schon am Limit?
      var summe = w.ev * 50 + w.li + w.ti + w.ko;
      if (letzt != null && summe > letzt && himmelLim > 0.03) amLimit++; else if (himmelLim < 0.01) amLimit = 0;
      letzt = summe;
      h.leiste.innerHTML = '<span class="warnband ' + (himmelLim > 0.01 ? 'hell' : 'ok') + '">Himmel ' + (himmelLim > 0.01 ? Math.round(himmelLim * 100) + ' % am Limit' : 'mit Zeichnung') + '</span><span class="warnband ' + (land < 0.3 ? 'dunkel' : 'ok') + '">Wiese ' + (land < 0.3 ? 'zu dunkel' : 'ok') + '</span><span class="warnband ' + (schwarzA > 0.02 ? 'dunkel' : 'ok') + '">Schwarz ' + (schwarzA > 0.02 ? 'säuft ab' : 'ok') + '</span>';
      var bewegt = Object.keys(w._bewegt || {}).length;
      if (orig) { rueck(h.rueck, '', 'Das ist das Original. Tippe auf „Nachher zeigen“.'); return; }
      if (amLimit >= 3) { rueck(h.rueck, 'warn', '<b>Die Tonwerte sind am Limit.</b> Weiter hochziehen bringt nur flache weiße Flächen. Nimm stattdessen die Lichter zurück und hol die Wiese mit den Tiefen.'); return; }
      if (himmelLim <= 0.01 && land >= 0.3 && schwarzA <= 0.02 && bewegt >= 2) { rueck(h.rueck, 'gut', '<b>Ausgewogen.</b> Himmel mit Zeichnung, Wiese hell, Schwarz sauber. Vergleiche mit „Vorher zeigen“.'); erfolg(h, api, 'Lichter runter, Tiefen hoch – und nie über die Grenze.'); return; }
      rueck(h.rueck, himmelLim > 0.01 ? 'warn' : '', himmelLim > 0.01 ? 'Der Himmel stößt an die Grenze (Streifen). ' + (grenze ? 'Die weiche Grenze bremst schon – nimm die Lichter zurück.' : 'Mit harter Grenze bricht er hart ab. Schalte auf „weich“.') : land < 0.3 ? 'Die Wiese ist noch zu dunkel. Tiefen hoch – das hellt nur die dunklen Bereiche auf.' : 'Fast. Bewege mindestens zwei Regler.');
    });
    verdrahte(h, w, neu); vorherVerdrahten(h, w, neu); neu();
    return {};
  }

  // ---------- Übung: Farbe (L39) ----------
  function farbe(platz, api) {
    var h = huelle(platz, 'Porträt unter warmem Lampenlicht – das weiße Hemd ist gelb-orange. <b>Stell Temperatur und Tönung so ein, dass das Hemd neutral wird.</b>', false);
    var S = szene('portraet'), img = h.ctx.createImageData(W, H), d = img.data, runde = 1;
    for (var p0 = 0; p0 < N; p0++) { S.lin[p0 * 3] *= 1.0; S.lin[p0 * 3 + 1] *= 0.8; S.lin[p0 * 3 + 2] *= 0.5; }
    var w = { te: 0, to: 0, sa: 0, dy: 0 };
    function steuer() {
      h.steuer.innerHTML = regler({ id: 'te', label: 'Temperatur', min: -100, max: 100, wert: w.te }) + regler({ id: 'to', label: 'Tönung', min: -100, max: 100, wert: w.to }) +
        (runde > 1 ? regler({ id: 'sa', label: 'Sättigung', min: -100, max: 100, wert: w.sa }) + regler({ id: 'dy', label: 'Dynamik', min: -100, max: 100, wert: w.dy }) : '') + '<div class="zeile">' + vorherKnopf() + '</div>';
    }
    steuer();
    var neu = rafDrossel(function () {
      var mr = Math.pow(2, w.te / 100 * 0.9), mb = Math.pow(2, -w.te / 100 * 0.9), mg = Math.pow(2, -w.to / 100 * 0.5), orig = w._vorher;
      var hem = [0, 0, 0], nh = 0, hautSat = 0, nHaut = 0, hgSat = 0, nHg = 0, zuBunt = 0;
      for (var p = 0; p < N; p++) {
        var q = p * 3, o = p * 4, re = S.reg[p], x = p % W, y = (p / W) | 0;
        var r = S.lin[q], g = S.lin[q + 1], b = S.lin[q + 2];
        if (!orig) { r *= mr; g *= mg; b *= mb; }
        var R = Math.pow(klemm(r, 0, 1), 1 / 2.2), G = Math.pow(klemm(g, 0, 1), 1 / 2.2), Bb = Math.pow(klemm(b, 0, 1), 1 / 2.2);
        if (!orig && runde > 1) {
          var l = R * 0.3 + G * 0.59 + Bb * 0.11, mx = Math.max(R, G, Bb), mn = Math.min(R, G, Bb), sat = mx - mn;
          var haut = re === 2 ? 0.25 : 1, k = 1 + w.sa / 100 + (w.dy / 100) * (1 - klemm(sat * 2.2, 0, 1)) * haut;
          R = l + (R - l) * k; G = l + (G - l) * k; Bb = l + (Bb - l) * k;
        }
        R = klemm(R, 0, 1); G = klemm(G, 0, 1); Bb = klemm(Bb, 0, 1);
        var s2 = Math.max(R, G, Bb) - Math.min(R, G, Bb);
        if (re === 1) { hem[0] += R; hem[1] += G; hem[2] += Bb; nh++; }
        if (re === 2) { hautSat += s2; nHaut++; if (runde > 1 && s2 > 0.42) zuBunt++; }
        if (re === 3) { hgSat += s2; nHg++; }
        if (!orig && runde > 1 && re === 2 && s2 > 0.42 && streifen(x, y)) { R = 0.91; G = 0.33; Bb = 0.25; }
        d[o] = R * 255; d[o + 1] = G * 255; d[o + 2] = Bb * 255; d[o + 3] = 255;
      }
      h.ctx.putImageData(img, 0, 0);
      var hr = hem[0] / nh, hg = hem[1] / nh, hb = hem[2] / nh, abw = Math.max(Math.abs(hr - hg), Math.abs(hb - hg), Math.abs(hr - hb));
      ausgaben(h, w, { te: vz, to: vz, sa: vz, dy: vz });
      // kleine Zielscheibe für das Hemd
      var cx = W - 46, cy = 46, px = cx + klemm((hr - hb) * 140, -32, 32), py = cy + klemm((hg - (hr + hb) / 2) * -140, -32, 32);
      h.ctx.fillStyle = 'rgba(0,0,0,.6)'; h.ctx.beginPath(); h.ctx.arc(cx, cy, 38, 0, 7); h.ctx.fill();
      h.ctx.strokeStyle = 'rgba(255,255,255,.5)'; h.ctx.lineWidth = 1; h.ctx.beginPath(); h.ctx.arc(cx, cy, 8, 0, 7); h.ctx.moveTo(cx - 34, cy); h.ctx.lineTo(cx + 34, cy); h.ctx.moveTo(cx, cy - 34); h.ctx.lineTo(cx, cy + 34); h.ctx.stroke();
      h.ctx.fillStyle = abw < 0.03 ? '#92cc9c' : '#ffd699'; h.ctx.beginPath(); h.ctx.arc(px, py, 6, 0, 7); h.ctx.fill();
      h.ctx.fillStyle = '#fff'; h.ctx.font = '700 10px ui-monospace, Menlo, monospace'; h.ctx.fillText('HEMD', cx - 13, cy + 52 > H ? cy - 42 : cy + 52);
      var neutral = abw < 0.03;
      h.leiste.innerHTML = '<span class="warnband ' + (neutral ? 'ok' : 'hell') + '">Hemd ' + (neutral ? 'neutral' : 'Abweichung ' + Math.round(abw * 100) + ' %') + '</span>' + (runde > 1 ? '<span class="warnband ' + (zuBunt / nHaut > 0.04 ? 'hell' : 'ok') + '">Haut ' + (zuBunt / nHaut > 0.04 ? 'zu bunt' : 'natürlich') + '</span><span class="warnband ok">Hintergrund-Farbe ' + Math.round(hgSat / nHg * 100) + '</span>' : '');
      if (w._vorher) { rueck(h.rueck, '', 'Original mit Farbstich. Tippe auf „Nachher zeigen“.'); return; }
      if (runde === 1) {
        if (neutral && w._bewegt) {
          rueck(h.rueck, 'gut', '<b>Neutral!</b> Weiß ist wieder weiß – und die Hautfarbe stimmt gleich mit.');
          if (!h.platz.querySelector('[data-runde2]')) h.steuer.insertAdjacentHTML('beforeend', '<button type="button" class="knopf haupt breit" data-runde2>Weiter: Sättigung oder Dynamik?</button>');
        } else rueck(h.rueck, '', hr > hb + 0.03 ? 'Noch zu warm. Temperatur nach links (kühler).' : hb > hr + 0.03 ? 'Jetzt zu kühl. Temperatur etwas nach rechts.' : hg > (hr + hb) / 2 + 0.02 ? 'Leichter Grünstich: Tönung etwas nach rechts (Magenta).' : 'Leichter Magentastich: Tönung etwas nach links (Grün).');
        return;
      }
      var hgBasis = w._hgBasis || (w._hgBasis = hgSat / nHg), buntHg = hgSat / nHg > hgBasis * 1.3, hautZu = zuBunt / nHaut > 0.04;
      if (!neutral) { rueck(h.rueck, 'warn', 'Der Weißabgleich ist verrutscht – zuerst das Hemd wieder neutral.'); return; }
      if (hautZu) { rueck(h.rueck, 'warn', 'Die Haut wird orange (rote Streifen). Sättigung dreht alle Farben gleich stark auf. Probier lieber Dynamik.'); return; }
      if (buntHg) { rueck(h.rueck, 'gut', '<b>Kräftiger Hintergrund, natürliche Haut.</b> Dynamik hebt vor allem blasse Farben und schont Hauttöne.'); erfolg(h, api, 'Erst Weißabgleich, dann Dynamik statt Sättigung.'); return; }
      rueck(h.rueck, '', 'Der Hintergrund ist noch blass. Mach die Farben kräftiger – aber die Haut soll natürlich bleiben.');
    });
    verdrahte(h, w, neu); vorherVerdrahten(h, w, neu);
    h.steuer.addEventListener('click', function (e) { if (e.target.closest('[data-runde2]')) { runde = 2; steuer(); neu(); } });
    neu();
    return {};
  }

  // ---------- Übung: lokale Korrekturen (L40) ----------
  function lokal(platz, api) {
    var h = huelle(platz, 'Himmel zu hell, Person im Schatten. <b>Wähle ein Werkzeug</b> und lege es aufs Bild: Verlauf (ziehen), Kreis (ziehen) oder Pinsel (malen). Dann mit „Wirkung“ heller oder dunkler.', false);
    var S = szene('landschaft'), img = h.ctx.createImageData(W, H), d = img.data;
    for (var p0 = 0; p0 < N; p0++) { var f0 = S.reg[p0] === 1 ? 1.5 : S.reg[p0] === 2 ? 0.35 : 1; if (p0 % W > 345 && (p0 / W | 0) > 160 && S.reg[p0] !== 1) f0 = 0.35; S.lin[p0 * 3] *= f0; S.lin[p0 * 3 + 1] *= f0; S.lin[p0 * 3 + 2] *= f0; }
    var person = new Uint8Array(N); for (var p1 = 0; p1 < N; p1++) { var xx = p1 % W, yy = (p1 / W) | 0; person[p1] = (xx > 348 && xx < 432 && yy > 168 && S.reg[p1] !== 1) ? 1 : 0; }
    var korr = [], akt = { form: null, maske: new Float32Array(N), ev: 0 }, w = { wz: 0, wk: 0, wi: 0, we: 50 }, zug = null;
    var basisH = mittel(1, null), basisP = mittel(2, null);
    function mittel(art, masken) {
      var s = 0, n = 0;
      for (var p = 0; p < N; p += 3) { if (art === 1 ? S.reg[p] !== 1 : !person[p]) continue; var f = 1; if (masken) masken.forEach(function (m) { f *= Math.pow(2, m.ev * m.maske[p]); }); s += Math.pow(Math.min(1, (S.lin[p * 3 + 1]) * f), 1 / 2.2); n++; }
      return s / n;
    }
    h.steuer.innerHTML = chips('wz', 'Werkzeug', ['Verlauf', 'Kreis', 'Pinsel'], 0) + regler({ id: 'wi', label: 'Wirkung', min: -2, max: 2, step: 0.1, wert: 0 }) + regler({ id: 'we', label: 'Weichheit', min: 0, max: 100, wert: 50 }) +
      chips('wk', 'Maske zeigen', ['an', 'aus'], 0) + '<div class="zeile"><button type="button" class="knopf" data-neu>Neue Korrektur</button>' + vorherKnopf() + '</div>';
    h.cv.parentNode.classList.add('greif');
    function baueMaske() {
      var m = akt.maske, F = akt.form; if (!F || F.art === 'pinsel') return;
      var weich = 0.02 + w.we / 100 * 0.98;
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var p = y * W + x, v;
        if (F.art === 'verlauf') { var dx = F.x1 - F.x0, dy = F.y1 - F.y0, L2 = dx * dx + dy * dy || 1, t = ((x - F.x0) * dx + (y - F.y0) * dy) / L2; v = 1 - glatt(0.5 - weich / 2, 0.5 + weich / 2, t); }
        else { var r = Math.hypot(x - F.x0, y - F.y0) / Math.max(8, F.r); v = 1 - glatt(1 - weich * 0.8, 1 + weich * 0.4, r); }
        m[p] = v;
      }
    }
    function pinsel(x, y) { var R = 26, weich = 0.1 + w.we / 100 * 0.9; for (var yy = Math.max(0, y - R | 0); yy < Math.min(H, y + R); yy++) for (var xx = Math.max(0, x - R | 0); xx < Math.min(W, x + R); xx++) { var dd = Math.hypot(xx - x, yy - y) / R; if (dd > 1) continue; var v = 1 - glatt(1 - weich, 1, dd), p = yy * W + xx; if (v > akt.maske[p]) akt.maske[p] = v; } }
    var neu = rafDrossel(function () {
      akt.ev = w.wi;
      var alle = korr.concat([akt]), zeig = w.wk === 0, orig = w._vorher;
      for (var p = 0; p < N; p++) {
        var q = p * 3, o = p * 4, fak = 1;
        if (!orig) for (var j = 0; j < alle.length; j++) { var mv = alle[j].maske[p]; if (mv) fak *= Math.pow(2, alle[j].ev * mv); }
        var R = ausLin(S.lin[q] * fak), G = ausLin(S.lin[q + 1] * fak), Bv = ausLin(S.lin[q + 2] * fak);
        if (zeig && !orig && akt.maske[p] > 0.02) { var a = akt.maske[p] * 0.45; R = R * (1 - a) + 232 * a; G = G * (1 - a) + 60 * a; Bv = Bv * (1 - a) + 50 * a; }
        d[o] = R; d[o + 1] = G; d[o + 2] = Bv; d[o + 3] = 255;
      }
      h.ctx.putImageData(img, 0, 0);
      ausgaben(h, w, { wi: function (v) { return vz(v, 1) + ' EV'; }, we: function (v) { return v + ' %'; } });
      if (orig) { rueck(h.rueck, '', 'Original. Tippe auf „Nachher zeigen“.'); return; }
      // harte Kante über der Person?
      var an = 0, n = 0; for (var p2 = 0; p2 < N; p2 += 2) if (person[p2]) { n++; if (akt.maske[p2] > 0.5) an++; }
      var teil = an / n, hart = w.we < 25 && teil > 0.15 && teil < 0.85 && akt.form && akt.form.art !== 'pinsel';
      var mh = mittel(1, alle), mp = mittel(2, alle), himmelOk = mh < basisH - 0.08, personOk = mp > basisP + 0.07;
      h.leiste.innerHTML = '<span class="warnband ' + (himmelOk ? 'ok' : 'hell') + '">Himmel ' + (himmelOk ? 'abgedunkelt' : 'zu hell') + '</span><span class="warnband ' + (personOk ? 'ok' : 'dunkel') + '">Person ' + (personOk ? 'aufgehellt' : 'im Schatten') + '</span>' + (hart ? '<span class="warnband hell">harte Kante!</span>' : '');
      if (hart) { rueck(h.rueck, 'warn', '<b>Harte Kante</b> quer über die Person – das sieht man sofort. Mehr Weichheit oder einen Pinsel nehmen.'); return; }
      if (himmelOk && personOk) { rueck(h.rueck, 'gut', '<b>Gezielt bearbeitet.</b> Der Himmel hat Zeichnung, die Person tritt aus dem Schatten – ohne dass der Rest leidet.'); erfolg(h, api, 'Lokale Korrekturen: nur da ändern, wo es nötig ist – mit weichen Übergängen.'); return; }
      if (!akt.form && !korr.length) { rueck(h.rueck, '', 'Zieh mit dem Verlauf von oben in den Himmel hinein – oder leg einen Kreis auf die Person.'); return; }
      rueck(h.rueck, '', (himmelOk ? 'Himmel erledigt. ' : personOk ? 'Person erledigt. ' : '') + (w.wi === 0 ? 'Jetzt „Wirkung“ verändern.' : 'Für die zweite Stelle: „Neue Korrektur“ antippen und das nächste Werkzeug anlegen.'));
    });
    verdrahte(h, w, function () { if (akt.form && akt.form.art !== 'pinsel') baueMaske(); neu(); });
    vorherVerdrahten(h, w, neu);
    h.steuer.addEventListener('click', function (e) {
      if (e.target.closest('[data-neu]')) { if (akt.form) korr.push(akt); akt = { form: null, maske: new Float32Array(N), ev: 0 }; w.wi = 0; var r = h.steuer.querySelector('input[data-k="wi"]'); r.value = 0; neu(); }
    });
    function lp(e) { var r = h.cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
    h.cv.addEventListener('pointerdown', function (e) {
      var p = lp(e), art = ['verlauf', 'kreis', 'pinsel'][w.wz]; zug = p;
      if (akt.form && akt.form.art !== art) { korr.push(akt); akt = { form: null, maske: new Float32Array(N), ev: w.wi }; }
      if (art === 'pinsel') { akt.form = { art: 'pinsel' }; pinsel(p.x, p.y); }
      else akt.form = { art: art, x0: p.x, y0: p.y, x1: p.x, y1: p.y + 60, r: 30 };
      if (art !== 'pinsel') baueMaske();
      try { h.cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); neu();
    });
    h.cv.addEventListener('pointermove', function (e) {
      if (!zug) return; var p = lp(e), F = akt.form;
      if (F.art === 'pinsel') pinsel(p.x, p.y);
      else if (F.art === 'verlauf') { F.x1 = p.x; F.y1 = p.y; if (Math.hypot(F.x1 - F.x0, F.y1 - F.y0) < 10) F.y1 = F.y0 + 10; baueMaske(); }
      else { F.r = Math.hypot(p.x - F.x0, p.y - F.y0); baueMaske(); }
      neu();
    });
    function los() { zug = null; }
    h.cv.addEventListener('pointerup', los); h.cv.addEventListener('pointercancel', los);
    neu();
    return {};
  }

  // ---------- Übung: Dodge and Burn (L41) ----------
  function dodge(platz, api) {
    var h = huelle(platz, 'Kugel und Gesicht in flachem Licht. <b>Male mit „Licht“ und „Schatten“</b> in geringer Stärke Form hinein – zum Beispiel oben links heller, unten rechts dunkler. Jeder Strich wirkt nur ein wenig.', false);
    var S = szene('dodge'), img = h.ctx.createImageData(W, H), d = img.data, karte = new Float32Array(N), zug = null;
    var w = { pi: 0, st: 10, gr: 30, ga: 0 };
    h.steuer.innerHTML = chips('pi', 'Pinsel', ['Licht (Dodge)', 'Schatten (Burn)'], 0) + regler({ id: 'st', label: 'Stärke', min: 2, max: 30, wert: 10 }) + regler({ id: 'gr', label: 'Größe', min: 10, max: 70, wert: 30 }) +
      chips('ga', 'Graustufen-Hilfe', ['aus', 'an'], 0) + '<div class="zeile">' + vorherKnopf() + '<button type="button" class="knopf" data-weg>Alles zurücksetzen</button></div>';
    h.cv.parentNode.classList.add('greif');
    function malen(x, y) {
      var R = w.gr, s = w.st / 100 * 0.12 * (w.pi === 0 ? 1 : -1);
      for (var yy = Math.max(0, y - R | 0); yy < Math.min(H, y + R); yy++) for (var xx = Math.max(0, x - R | 0); xx < Math.min(W, x + R); xx++) {
        var dd = Math.hypot(xx - x, yy - y) / R; if (dd > 1) continue; var p = yy * W + xx;
        karte[p] = klemm(karte[p] + s * (1 - glatt(0.3, 1, dd)), -1, 1);
      }
    }
    function form() { // Plastizität der Kugel: oben links gegen unten rechts
      var a = 0, na = 0, b = 0, nb = 0;
      for (var y = 100; y < 240; y += 2) for (var x = 70; x < 210; x += 2) { var p = y * W + x; if (S.reg[p] !== 1) continue; var l = wert(p, 1); if (x < 140 && y < 170) { a += l; na++; } else if (x > 140 && y > 170) { b += l; nb++; } }
      return (a / na) - (b / nb);
    }
    function wert(p, c) { var g = Math.pow(S.lin[p * 3 + c], 1 / 2.2), m = karte[p]; return m > 0 ? g + m * (1 - g) : g + m * g; }
    var neu = rafDrossel(function () {
      var orig = w._vorher, grenz = 0;
      for (var p = 0; p < N; p++) {
        var o = p * 4, x = p % W, y = (p / W) | 0, R, G, Bv;
        if (orig) { R = Math.pow(S.lin[p * 3], 1 / 2.2); G = Math.pow(S.lin[p * 3 + 1], 1 / 2.2); Bv = Math.pow(S.lin[p * 3 + 2], 1 / 2.2); }
        else { R = wert(p, 0); G = wert(p, 1); Bv = wert(p, 2); }
        if (w.ga === 1) { var l = R * 0.3 + G * 0.59 + Bv * 0.11; R = G = Bv = l; }
        var lu = R * 0.3 + G * 0.59 + Bv * 0.11;
        if (!orig && (lu > 0.94 || lu < 0.05) && karte[p] !== 0) { grenz++; if (streifen(x, y)) { if (lu > 0.5) { R = 0.91; G = 0.33; Bv = 0.25; } else { R = 0.27; G = 0.55; Bv = 0.86; } } }
        d[o] = R * 255; d[o + 1] = G * 255; d[o + 2] = Bv * 255; d[o + 3] = 255;
      }
      h.ctx.putImageData(img, 0, 0);
      ausgaben(h, w, { st: function (v) { return v + ' %'; }, gr: function (v) { return v + ' px'; } });
      var fz = form();
      h.leiste.innerHTML = '<span class="warnband ' + (fz > 0.12 ? 'ok' : 'dunkel') + '">Form der Kugel ' + Math.round(klemm(fz / 0.12, 0, 1) * 100) + ' %</span>' + (grenz > 200 ? '<span class="warnband hell">nahe Weiß/Schwarz – Wirkung stoppt</span>' : '');
      if (orig) { rueck(h.rueck, '', 'Vorher: flach. Tippe auf „Nachher zeigen“.'); return; }
      if (fz > 0.12 && grenz < 2500) { rueck(h.rueck, 'gut', '<b>Plastisch!</b> Licht oben links, Schatten unten rechts – die Kugel bekommt Volumen. Genau so modelliert man Gesichter: Wangenknochen, Nasenrücken, Kinn.'); erfolg(h, api, 'Dodge and Burn: viele leichte Striche statt eines kräftigen.'); return; }
      if (grenz >= 2500) { rueck(h.rueck, 'warn', 'Hier ist schon fast Weiß oder Schwarz erreicht (Streifen) – die Wirkung stoppt dort. Lieber mit geringer Stärke über eine größere Fläche.'); return; }
      rueck(h.rueck, '', w.st > 20 ? 'Hohe Stärke wirkt schnell fleckig. Lieber 5–15 % und mehrere Striche.' : 'Male auf der Kugel: oben links „Licht“, unten rechts „Schatten“.');
    });
    verdrahte(h, w, neu); vorherVerdrahten(h, w, neu);
    h.steuer.addEventListener('click', function (e) { if (e.target.closest('[data-weg]')) { karte.fill(0); neu(); } });
    function lp(e) { var r = h.cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
    h.cv.addEventListener('pointerdown', function (e) { zug = lp(e); malen(zug.x, zug.y); try { h.cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); neu(); });
    h.cv.addEventListener('pointermove', function (e) { if (!zug) return; var p = lp(e); if (Math.hypot(p.x - zug.x, p.y - zug.y) > w.gr * 0.35) { malen(p.x, p.y); zug = p; neu(); } });
    h.cv.addEventListener('pointerup', function () { zug = null; }); h.cv.addEventListener('pointercancel', function () { zug = null; });
    neu();
    return {};
  }

  // ---------- Übung: Schärfe (L42) ----------
  function boxBlur(src, dst, r, tmp) {
    for (var y = 0; y < H; y++) { var s = 0, n = 0, x; for (x = -r; x <= r; x++) { s += src[y * W + klemm(x, 0, W - 1)]; n++; } for (x = 0; x < W; x++) { tmp[y * W + x] = s / n; s += src[y * W + klemm(x + r + 1, 0, W - 1)] - src[y * W + klemm(x - r, 0, W - 1)]; } }
    for (var x2 = 0; x2 < W; x2++) { var s2 = 0, n2 = 0, y2; for (y2 = -r; y2 <= r; y2++) { s2 += tmp[klemm(y2, 0, H - 1) * W + x2]; n2++; } for (y2 = 0; y2 < H; y2++) { dst[y2 * W + x2] = s2 / n2; s2 += tmp[klemm(y2 + r + 1, 0, H - 1) * W + x2] - tmp[klemm(y2 - r, 0, H - 1) * W + x2]; } }
  }
  function schaerfe(platz, api) {
    var h = huelle(platz, 'Ein Auge, leicht weich aufgenommen. <b>Schärfe es nach</b> – mit Stärke, Radius und Maske. Zieh im Bild den Trenner: links Original, rechts geschärft.', false);
    var S = szene('auge'), img = h.ctx.createImageData(W, H), d = img.data, tr = 0.5, sahTrenner = false;
    // weich machen und Hautrauschen dazu
    var g = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], tmp = new Float32Array(N), bl = [new Float32Array(N), new Float32Array(N), new Float32Array(N)];
    for (var p0 = 0; p0 < N; p0++) for (var c0 = 0; c0 < 3; c0++) g[c0][p0] = Math.pow(S.lin[p0 * 3 + c0], 1 / 2.2);
    for (var c1 = 0; c1 < 3; c1++) { boxBlur(g[c1], g[c1], 1, tmp); }
    var r0 = rnd(9); for (var p1 = 0; p1 < N; p1++) { var n0 = (r0() - 0.5) * 0.035; g[0][p1] += n0; g[1][p1] += n0; g[2][p1] += n0; }
    var kante = new Float32Array(N); for (var y0 = 1; y0 < H - 1; y0++) for (var x0 = 1; x0 < W - 1; x0++) { var p = y0 * W + x0; kante[p] = Math.abs(g[1][p + 1] - g[1][p - 1]) + Math.abs(g[1][p + W] - g[1][p - W]); }
    var kanteW = new Float32Array(N); boxBlur(kante, kanteW, 1, tmp);
    var w = { st: 0, ra: 1, ma: 0 }, letzterR = -1;
    h.steuer.innerHTML = regler({ id: 'st', label: 'Stärke', min: 0, max: 200, wert: 0 }) + regler({ id: 'ra', label: 'Radius', min: 1, max: 4, step: 1, wert: 1 }) + regler({ id: 'ma', label: 'Maske', min: 0, max: 100, wert: 0 }) +
      '<div class="lupe-zeile"><canvas class="lupe" width="160" height="100" aria-hidden="true"></canvas><span class="klein leise">Lupe: Wimpernkante, 4-fach vergrößert</span></div>';
    var lupe = h.steuer.querySelector('.lupe'), lctx = lupe.getContext('2d');
    h.cv.parentNode.classList.add('greif');
    var neu = rafDrossel(function () {
      if (letzterR !== w.ra) { for (var c = 0; c < 3; c++) boxBlur(g[c], bl[c], w.ra, tmp); letzterR = w.ra; }
      var a = w.st / 100, th = w.ma / 100 * 0.12, xt = Math.round(tr * W), saum = 0;
      for (var p = 0; p < N; p++) {
        var x = p % W, o = p * 4, links = x < xt;
        var m = th > 0 ? glatt(th, th + 0.04, kanteW[p]) : 1;
        for (var c2 = 0; c2 < 3; c2++) {
          var v = g[c2][p];
          if (!links) { v = v + a * m * (v - bl[c2][p]); if (c2 === 1 && (v > 1.02 || v < -0.02)) saum++; }
          d[o + c2] = klemm(v, 0, 1) * 255;
        }
        d[o + 3] = 255;
        if (x === xt || x === xt - 1) { d[o] = 255; d[o + 1] = 255; d[o + 2] = 255; }
      }
      h.ctx.putImageData(img, 0, 0);
      h.ctx.fillStyle = '#fff'; h.ctx.beginPath(); h.ctx.arc(xt, H / 2, 16, 0, 7); h.ctx.fill(); h.ctx.fillStyle = '#222'; h.ctx.font = '700 14px sans-serif'; h.ctx.fillText('‹ ›', xt - 10, H / 2 + 5);
      h.ctx.font = '700 12px ui-monospace, Menlo, monospace'; h.ctx.fillStyle = 'rgba(0,0,0,.6)'; h.ctx.fillRect(8, H - 30, 82, 22); h.ctx.fillRect(W - 98, H - 30, 90, 22); h.ctx.fillStyle = '#fff'; h.ctx.fillText('ORIGINAL', 16, H - 15); h.ctx.fillText('GESCHÄRFT', W - 90, H - 15);
      lctx.imageSmoothingEnabled = false; lctx.drawImage(h.cv, 300, 92, 40, 25, 0, 0, 160, 100);
      if (xt > 300) { lctx.fillStyle = 'rgba(0,0,0,.55)'; lctx.fillRect(0, 0, 160, 100); lctx.fillStyle = '#fff'; lctx.font = '12px sans-serif'; lctx.fillText('Trenner nach links', 28, 54); }
      ausgaben(h, w, { st: function (v) { return v + ' %'; }, ra: function (v) { return v + ' px'; }, ma: function (v) { return v; } });
      var halo = a * w.ra > 2.4 || saum > 1500, korn = th < 0.02 && a > 0.9;
      h.leiste.innerHTML = '<span class="warnband ' + (halo ? 'hell' : 'ok') + '">Säume ' + (halo ? 'sichtbar' : 'keine') + '</span><span class="warnband ' + (korn ? 'hell' : 'ok') + '">Haut ' + (korn ? 'körnig' : 'ruhig') + '</span>';
      if (halo) { rueck(h.rueck, 'warn', 'Zu viel: Helle und dunkle <b>Säume</b> laufen um die Wimpern – typisches Überschärfen. Stärke oder Radius zurück.'); return; }
      if (korn) { rueck(h.rueck, 'warn', 'Die Haut wird körnig: Ohne Maske schärft der Regler auch das Rauschen. Maske hochziehen – dann wird nur an Kanten geschärft.'); return; }
      if (a >= 0.4 && th >= 0.03 && sahTrenner) { rueck(h.rueck, 'gut', '<b>Knackig, aber ehrlich.</b> Wimpern und Iris sind klar, die Haut bleibt ruhig. Wichtig: Schärfen betont nur vorhandene Kanten – fehlende Details erfindet es nicht.'); erfolg(h, api, 'Schärfe zuletzt, mit Maske und Augenmaß.'); return; }
      rueck(h.rueck, '', a < 0.4 ? 'Stärke erhöhen und rechts im Bild beobachten.' : th < 0.03 ? 'Jetzt die Maske hochziehen, damit die Haut ruhig bleibt.' : 'Zieh den weißen Trenner im Bild hin und her, um Original und Ergebnis zu vergleichen.');
    });
    verdrahte(h, w, neu);
    var zieht = false;
    function setzeTr(e) { var r = h.cv.getBoundingClientRect(); tr = klemm((e.clientX - r.left) / r.width, 0.02, 0.98); sahTrenner = sahTrenner || tr < 0.3 || tr > 0.7; neu(); }
    h.cv.addEventListener('pointerdown', function (e) { zieht = true; setzeTr(e); try { h.cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    h.cv.addEventListener('pointermove', function (e) { if (zieht) setzeTr(e); });
    h.cv.addEventListener('pointerup', function () { zieht = false; }); h.cv.addEventListener('pointercancel', function () { zieht = false; });
    neu();
    return {};
  }

  var ARTEN = { belichtung: belichtung, raw: raw, licht: licht, farbe: farbe, lokal: lokal, dodge: dodge, schaerfe: schaerfe };
  FS.labor = {
    starte: function (platz, api, art) {
      var c = document.createElement('canvas');
      if (!c.getContext || !c.getContext('2d')) { platz.innerHTML = '<p class="leise">Dein Browser kann hier keine Bilder berechnen.</p>'; return {}; }
      return (ARTEN[art] || belichtung)(platz, api) || {};
    }
  };
})();
