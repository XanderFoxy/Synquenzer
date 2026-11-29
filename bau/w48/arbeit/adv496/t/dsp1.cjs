// Adversariale DSP-Kurzprüfung MS 2000 (4.95/4.96): node dsp1.cjs <alt 4.94 html> <neu html>
// A bitgleich 4.94 -> neu (nur MK1–MK10-Felder), B Fuzz aller neuen Felder (NaN/Inf/Spitze/DC/Denormale),
// C Sprünge stetiger Werte bei klingender Note (M-KLICK gegen den gleichen Sprung bei Filter 1), D Pegel DRIVE mit Säge, E Strukturwechsel-Paare
const {render, load, sqmk} = require('./nrender.cjs'); const A = require('./ana.cjs');
const Wa = load(process.argv[2]), Wb = load(process.argv[3]); const Ma = sqmk(Wa.html), Mb = sqmk(Wb.html); const sr = 48000;
let fails = 0; const ok = (id, c, t) => { console.log((c ? '  ok   ' : '  FEHL ') + id + ' ' + t); if (!c) fails++; };
let seed = 4711; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; const ri = (a, b) => Math.round(a + (b - a) * rnd());
const md = (a, b) => { let d = 0; for (let i = 0; i < a.l.length; i++) d = Math.max(d, Math.abs(a.l[i] - b.l[i]), Math.abs(a.r[i] - b.r[i])); return d; };
const hp = x => { const y = Float64Array.from(x); for (let st = 0; st < 2; st++) { const g = Math.tan(Math.PI * 4000 / sr), k = Math.SQRT2, a1 = 1 / (1 + g * (g + k)), a2 = g * a1, a3 = g * a2; let i1 = 0, i2 = 0; for (let i = 0; i < y.length; i++) { const v0 = y[i], v3 = v0 - i2, v1 = a1 * i1 + a2 * v3, v2 = i2 + a2 * i1 + a3 * v3; i1 = 2 * v1 - i1; i2 = 2 * v2 - i2; y[i] = v0 - k * v1 - v2; } } return y; };
const med = a => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
function klick(x, i0, span) { const h = hp(x), W2 = 96, wE = (a, n) => { let e = 0; for (let i = a; i < a + n; i++) e += h[i] * h[i]; return 10 * Math.log10(e / n + 1e-30); };
  const pre = [], post = []; for (let a = i0 - 14400; a < i0 - 480; a += W2) pre.push(wE(a, W2)); for (let a = i0 + (span || 4800); a < i0 + (span || 4800) + 14400; a += W2) post.push(wE(a, W2));
  const ref = Math.max(med(pre), med(post)); let worst = -1e9; for (let a = i0 - W2; a < i0 + (span || 2400); a += W2 / 2) { const e = wE(a, W2); if (e > -80) worst = Math.max(worst, e); }
  const rw = a => A.rms(x, a, a + 480), mp = [], mq = []; for (let a = i0 - 14400; a < i0 - 960; a += 240) mp.push(rw(a)); for (let a = i0 + (span || 4800); a < i0 + (span || 4800) + 14400; a += 240) mq.push(rw(a));
  const quiet = Math.min(med(mp), med(mq)); let mn = 1e9; for (let a = i0 - 240; a < i0 + (span || 2400); a += 120) mn = Math.min(mn, rw(a)); return {klick: worst - ref, ein: A.db(mn / quiet)}; }
const chord = (sec) => [[0, 'on', 48, .9], [0, 'on', 55, .7], [.01, 'on', 60, .8], [.02, 'on', 64, .6], [sec - .05, 'off', 48], [sec - .05, 'off', 55], [sec - .05, 'off', 60], [sec - .05, 'off', 64]];

// ---------- A: bitgleich 4.94 -> neu ----------
{ let worst = 0, n = 0;
  const ev = [[0, 'on', 48, .9], [0, 'on', 55, .7], [.05, 'on', 64, .8], [.08, 'on', 67, .6], [.5, 'off', 48], [.5, 'off', 55], [.6, 'off', 64], [.65, 'on', 72, .6], [.7, 'off', 67], [.9, 'off', 72]];
  for (let k = 0; k < 60; k++) {
    const p = Ma.init(), T = p.t[0];
    T.o1.w = ri(0, 7); T.o1.c1 = ri(0, 127); T.o1.c2 = ri(0, 127); T.o2.w = ri(0, 2); T.o2.mod = ri(0, 3); T.o2.semi = ri(-12, 12); T.mix.o2 = ri(0, 127); T.mix.n = ri(0, 60);
    T.f.type = ri(0, 3); T.f.cut = ri(20, 127); T.f.res = ri(0, 120); T.f.eg = ri(-63, 63); T.a.dist = ri(0, 1); T.e1.a = ri(0, 40); T.e1.d = ri(0, 127); T.e2.r = ri(0, 60); T.e1.rst = ri(0, 1); T.l1.f = ri(0, 127); T.l2.w = ri(0, 3);
    T.p = [{s: ri(0, 7), d: ri(0, 7), i: ri(-63, 63)}, {s: ri(0, 7), d: ri(0, 7), i: ri(-63, 63)}, {s: 2, d: 4, i: 0}, {s: 4, d: 5, i: 0}];
    if (k % 3 === 1) { T.seq.on = 1; T.seq.q[0] = {k: ri(1, 30), m: ri(0, 1), v: Array.from({length: 16}, () => ri(-40, 40))}; }
    if (k % 4 === 0) { p.mode = ri(1, 2); p.tv = ri(0, 2); p.t[1] = JSON.parse(JSON.stringify(T)); p.t[1].o1.w = 1; p.t[1].asg = ri(0, 2); }
    if (k % 5 === 0) { T.asg = ri(0, 2); T.udet = ri(0, 99); }
    if (k % 6 === 0) { p.mfx && (p.mfx.typ = ri(0, 3)); p.dly && (p.dly.dep = ri(0, 90)); }
    const ra = render(Wa, {mk: Ma.normMk(p), ev, sec: 1.2, seed: 3}), rb = render(Wb, {mk: Mb.normMk(p), ev, sec: 1.2, seed: 3});
    const d = md(ra, rb); worst = Math.max(worst, d); n++;
  }
  ok('A', worst === 0, `4.94 -> 4.96, ${n} Zufallsklänge (MK1–MK10-Felder), max |Δ| ${worst}`);
  // normMk: neue Felder neutral, alt gespeicherter Klang (ohne neue Felder) bleibt ansonsten gleich
  const p = Ma.normMk(Ma.init()); const q = Mb.normMk(JSON.parse(JSON.stringify(p)));
  const T = q.t[0]; ok('A2', T.e3 && T.f2 && T.f2.egs === 1 && T.fr === 0 && T.drv.typ === 0 && q.vmax === 4 && JSON.stringify(Mb.normMk(q)) === JSON.stringify(q), `alter Klang in 4.96: e3 ${JSON.stringify(T.e3)} f2.egs ${T.f2.egs} fr ${T.fr} drv ${JSON.stringify(T.drv)} vmax ${q.vmax}, normMk idempotent`);
  // Müll aus alten/kaputten Projekten: normMk wirft nicht und liefert gültige Werte
  let thrown = 0; for (const bad of [{}, {t: []}, {t: [{}]}, {vmax: 99, t: [{o1: {w: 99}, f2: {type: 'x', egs: 7}, drv: {typ: -5, amt: 1e9}, e3: null, fr: NaN}]}, {mode: 2, t: [null, {p: [{s: 99, d: 99}]}]}]) { try { const r = Mb.normMk(bad); if (!r || !r.t || !r.t[0] || ![4, 8].includes(r.vmax) || !(r.t[0].o1.w >= 0 && r.t[0].o1.w <= 8) || !(r.t[0].drv.amt <= 127) || !(r.t[0].fr >= 0 && r.t[0].fr <= 3)) thrown++; } catch (e) { thrown++; console.log('    normMk wirft:', e.message); } }
  ok('A3', thrown === 0, `normMk mit kaputten Feldern: ${thrown} Probleme`);
}

// ---------- B: Fuzz aller neuen Felder ----------
{ let nan = 0, den = 0, pk = 0, dcw = 0, worstK = -1;
  for (let k = 0; k < 120; k++) {
    const p = Mb.init(), T = p.t[0];
    T.o1.w = ri(0, 8); T.o1.c1 = ri(0, 127); T.o1.c2 = ri(0, 127); T.o2.w = ri(0, 2); T.o2.mod = ri(0, 3); T.o2.semi = ri(-24, 24); T.mix.o1 = ri(0, 127); T.mix.o2 = ri(0, 127); T.mix.n = ri(0, 127);
    T.f.type = ri(0, 3); T.f.cut = ri(0, 127); T.f.res = ri(0, 127); T.f.eg = ri(-63, 63); T.f.kbd = ri(-63, 63); T.a.dist = ri(0, 1);
    T.f2 = {type: ri(0, 4), cut: ri(0, 127), res: ri(0, 127), eg: ri(-63, 63), vel: ri(-63, 63), kbd: ri(-63, 63), egs: rnd() < .5 ? 1 : 3}; T.fr = ri(0, 3); T.fbal = ri(0, 127);
    T.drv = {typ: ri(0, 3), amt: ri(0, 127)}; T.e3 = {a: ri(0, 127), d: ri(0, 127), s: ri(0, 127), r: ri(0, 127), rst: ri(0, 1)};
    T.p = [0, 1, 2, 3].map(() => ({s: ri(0, 8), d: ri(0, 9), i: ri(-63, 63)}));
    if (k % 2) { T.seq.on = 1; T.seq.q[0] = {k: ri(1, 40), m: ri(0, 1), v: Array.from({length: 16}, () => ri(-63, 63))}; T.seq.q[1] = {k: ri(1, 40), m: ri(0, 1), v: Array.from({length: 16}, () => ri(-63, 63))}; }
    p.vmax = rnd() < .6 ? 8 : 4; if (k % 3 === 0) { p.mode = ri(1, 2); p.tv = ri(0, 2); p.t[1] = JSON.parse(JSON.stringify(T)); p.t[1].o1.w = ri(0, 8); p.t[1].asg = ri(0, 2); }
    if (k % 4 === 0) { T.asg = 2; T.udet = ri(0, 99); }
    const notes = [36, 43, 48, 55, 60, 64, 67, 72, 79, 96].slice(0, ri(1, 10)), ev = [];
    notes.forEach((nn, j) => { ev.push([j * .01, 'on', nn, .3 + .7 * rnd()]); ev.push([.7 + j * .01, 'off', nn]); });
    const r = render(Wb, {mk: Mb.normMk(p), ev, sec: 1.2, seed: k + 1}), b = A.bad(r);
    let dc = 0; for (let i = 0; i < r.l.length; i++) dc += r.l[i]; dc /= r.l.length;
    nan += b.nan; den += b.den; if (b.pk > pk) { pk = b.pk; worstK = k; } dcw = Math.max(dcw, Math.abs(dc));
  }
  ok('B', nan === 0 && den === 0 && pk < 4, `120 Zufallsklänge mit Filter 2/ROUTING/DRIVE/EG 3/Formant/8 Stimmen/Dual: NaN/Inf ${nan}, Denormale ${den}, Spitze ${pk.toFixed(3)} (Klang ${worstK}), |DC| max ${dcw.toExponential(2)}`);
}

// ---------- C: Sprünge stetiger Werte bei klingender Note ----------
{ const base = f => { const p = Mb.init(), T = p.t[0]; T.mix.o2 = 60; T.o2.w = 0; T.o2.semi = 7; T.f.cut = 90; T.f.res = 30; T.e1.s = 127; T.e2.s = 127; f && f(T, p); return Mb.normMk(p); };
  const run = (mk, path, v) => { const r = render(Wb, {mk, ev: chord(1.6), sec: 1.6, seed: 5, at: [[.7, {mkSet: {[path]: v}}]]}); return klick(r.l, Math.round(.7 * sr / 128) * 128); };
  const ref = run(base(T => { T.f.cut = 20; }), 't.0.f.cut', 127);
  const cases = [
    ['F2-CUTOFF 10→127 (seriell, 24LPF)', base(T => { T.f2.type = 1; T.fr = 1; T.f2.cut = 10; }), 't.0.f2.cut', 127],
    ['F2-CUTOFF 127→10 (parallel, 12HPF)', base(T => { T.f2.type = 4; T.fr = 2; T.f2.cut = 127; }), 't.0.f2.cut', 10],
    ['F2-RESO 0→127', base(T => { T.f2.type = 1; T.fr = 1; T.f2.cut = 70; }), 't.0.f2.res', 127],
    ['F-BALANCE 0→127', base(T => { T.f2.type = 4; T.fr = 2; T.f2.cut = 90; T.fbal = 0; }), 't.0.fbal', 127],
    ['DRIVE weich 0→127', base(T => { T.drv.typ = 1; T.drv.amt = 0; }), 't.0.drv.amt', 127],
    ['DRIVE hart 0→127', base(T => { T.drv.typ = 2; T.drv.amt = 0; }), 't.0.drv.amt', 127],
    ['DRIVE Falter 0→127', base(T => { T.drv.typ = 3; T.drv.amt = 0; }), 't.0.drv.amt', 127],
    ['DRIVE Falter 127→0', base(T => { T.drv.typ = 3; T.drv.amt = 127; }), 't.0.drv.amt', 0],
    ['F2-HK-INT −63→+63 (EG 3)', base(T => { T.f2.type = 1; T.fr = 1; T.f2.cut = 50; T.f2.egs = 3; T.e3.s = 127; T.f2.eg = -63; }), 't.0.f2.eg', 63],
    ['PATCH EG 3→CUTOFF Int. 0→63', base(T => { T.f.cut = 30; T.e3.s = 127; T.p[0] = {s: 8, d: 4, i: 0}; }), 't.0.p.0.i', 63],
    ['FORMANT STEUER 1 0→127 (Sprung)', base(T => { T.o1.w = 8; T.o1.c1 = 0; }), 't.0.o1.c1', 127],
  ];
  const L = [`Bezug F1-CUTOFF 20→127: M-KLICK ${ref.klick.toFixed(1)} dB`]; let bad = 0;
  for (const [nm, mk, path, v] of cases) { const k = run(mk, path, v); L.push(`${nm}: ${k.klick.toFixed(1)} dB / Einbruch ${k.ein.toFixed(1)} dB`); if (k.klick > Math.max(6, ref.klick + 1.5)) bad++; }
  ok('C', bad === 0, L.join(' · '));
}

// ---------- D: Pegel DRIVE mit Säge-Akkord (Ziel ±2 dB gegen aus, MK11-06 sinngemäß) ----------
{ const mk = (typ, amt) => { const p = Mb.init(), T = p.t[0]; T.o1.w = 0; T.f.cut = 127; T.e1.s = 127; T.e2.s = 127; T.drv = {typ, amt}; return Mb.normMk(p); };
  const lv = m => { const r = render(Wb, {mk: m, ev: chord(1.2), sec: 1.2, seed: 2}); return A.db(A.rms(r.l, 9600, 48000)); };
  const off = lv(mk(0, 0)); const L = []; let worst = 0;
  for (const typ of [1, 2, 3]) for (const amt of [0, 32, 64, 96, 127]) { const d = lv(mk(typ, amt)) - off; worst = Math.max(worst, Math.abs(d)); L.push(`${['', 'weich', 'hart', 'Falter'][typ]} ${amt}: ${d >= 0 ? '+' : ''}${d.toFixed(1)}`); }
  ok('D', worst <= 3, `DRIVE-Pegel gegen aus (Säge-Akkord, dB): ${L.join(', ')} · schlechtester ${worst.toFixed(1)} dB`);
}

// ---------- E: Strukturwechsel-Paare bei klingender Note (F2-TYP aus ↔ an bei ROUTING einzeln, Falter ↔ aus, Formant ↔ Säge mit 8 Stimmen) ----------
{ const base = f => { const p = Mb.init(), T = p.t[0]; T.f.cut = 100; T.e1.s = 127; T.e2.s = 127; f && f(T, p); return Mb.normMk(p); };
  const run = (mk, set) => { const r = render(Wb, {mk, ev: chord(1.6), sec: 1.6, seed: 5, at: [[.7, {mkSet: set}]]}); return klick(r.l, Math.round(.7 * sr / 128) * 128); };
  const cases = [
    ['F2-TYP aus→24LPF + ROUTING seriell (ein Schritt)', base(), {'t.0.f2.type': 1, 't.0.fr': 1}],
    ['ROUTING seriell→einzeln', base(T => { T.f2.type = 4; T.fr = 1; T.f2.cut = 80; }), {'t.0.fr': 0}],
    ['DRIVE Falter 100 → aus', base(T => { T.drv = {typ: 3, amt: 100}; }), {'t.0.drv.typ': 0}],
    ['DRIVE aus → hart 100', base(T => { T.drv = {typ: 0, amt: 100}; }), {'t.0.drv.typ': 2}],
    ['WELLE Säge→Formant (8 Stimmen)', base((T, p) => { p.vmax = 8; }), {'t.0.o1.w': 8}],
    ['F2-HK EG 1→EG 3', base(T => { T.f2.type = 1; T.fr = 1; T.f2.cut = 40; T.f2.eg = 50; T.e3.s = 0; T.e3.d = 20; }), {'t.0.f2.egs': 3}],
  ];
  const L = []; let bad = 0;
  for (const [nm, mk, set] of cases) { const k = run(mk, set); L.push(`${nm}: ${k.klick.toFixed(1)} dB / ${k.ein.toFixed(1)} dB`); if (k.klick > 6 || k.ein < -6) bad++; }
  ok('E', bad === 0, L.join(' · '));
}
console.log(fails ? 'FEHLER: ' + fails : 'alle OK');
