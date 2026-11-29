// Zählt die Fragen in Kaninchenbau (nur lesen)
const p = process.argv[2];
const m = await import(p + '/wesen.js');
let n = 0, z = 0;
for (const [k, v] of Object.entries(m)) { if (Array.isArray(v) && v[0] && v[0].id && /^[a-z]-/.test(v[0].id)) { n += v.length; } }
const F = m.FRAGEN || m.fragen; if (Array.isArray(F)) console.log('FRAGEN', F.length, F.slice(0,2).map(f=>f.id));
console.log(Object.keys(m), n);
