import { readFileSync } from 'node:fs';
import { einlesen } from '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/klavier/app/js/einlesen.js';
const N = ['C','C#','D','D#','E','F','F#','G','G#','A','Bb','H'];
const nm = (m) => N[m % 12] + (Math.floor(m / 12) - 1);
for (const id of process.argv.slice(2)) {
  const st = await einlesen(readFileSync('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/daten/noten/' + id + '-klavier.musicxml', 'utf8'), id);
  const g = new Map();
  for (const n of st.noten.filter((n) => n.system === 'unten')) { const k = n.takt + '@' + n.t; if (!g.has(k)) g.set(k, []); g.get(k).push(nm(n.midi) + (n.bindung?.ende ? '*' : '')); }
  let z = '', alt = null;
  for (const [k, v] of g) { const t = k.split('@')[0]; if (t !== alt) { z += ' |' + t + ': '; alt = t; } z += '[' + v.join(' ') + '] '; }
  console.log('==', id, z);
}
