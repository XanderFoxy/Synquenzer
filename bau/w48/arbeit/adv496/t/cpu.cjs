// CPU A/B 4.94 vs neu: neutraler MS-2000-Klang (Säge, Filter, 4 Stimmen), abwechselnd im selben Prozess
const {render, load, sqmk} = require('./nrender.cjs');
const Wa = load(process.argv[2]), Wb = load(process.argv[3]); const Ma = sqmk(Wa.html), Mb = sqmk(Wb.html);
const mk = M => { const p = M.init(), T = p.t[0]; T.o2.w = 1; T.mix.o2 = 80; T.f.cut = 80; T.f.res = 40; T.f.eg = 30; T.e1.s = 100; T.e2.s = 127; return M.normMk(p); };
const ev = [[0, 'on', 48, .8], [0, 'on', 55, .8], [0, 'on', 60, .8], [0, 'on', 64, .8], [9.9, 'off', 48], [9.9, 'off', 55], [9.9, 'off', 60], [9.9, 'off', 64]];
const A = [], B = [];
for (let k = 0; k < 6; k++) { const a = render(Wa, {mk: mk(Ma), ev, sec: 10, seed: 1}).ms, b = render(Wb, {mk: mk(Mb), ev, sec: 10, seed: 1}).ms; if (k) { A.push(a); B.push(b); } }
const mn = x => Math.min(...x), md = x => x.slice().sort((p, q) => p - q)[x.length >> 1];
console.log('4.94 ms/10s min', mn(A).toFixed(1), 'med', md(A).toFixed(1), '| neu min', mn(B).toFixed(1), 'med', md(B).toFixed(1), '| neu/alt min', (mn(B) / mn(A)).toFixed(3), 'med', (md(B) / md(A)).toFixed(3));
