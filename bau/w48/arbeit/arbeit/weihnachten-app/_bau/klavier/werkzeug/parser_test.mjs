import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { einlesen } from '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/klavier/app/js/einlesen.js';
const dir = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/daten/noten';
const bericht = JSON.parse(readFileSync('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/_bau/klavier/bau-bericht.json', 'utf8'));
const N = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','H'];
const nm = (m) => N[m % 12] + (Math.floor(m / 12) - 1);
let fehler = 0; const aus = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('-klavier.musicxml')).sort()) {
  try {
    const st = await einlesen(readFileSync(dir + '/' + f, 'utf8'), f);
    const oben = st.noten.filter((n) => n.system === 'oben'), unten = st.noten.filter((n) => n.system === 'unten');
    const ende = st.takte.at(-1).start + st.takte.at(-1).dauer;
    const ueber = st.noten.filter((n) => n.t + n.dauer > ende + 1e-6).length;
    const id = f.replace('-klavier.musicxml', '');
    const b = bericht[id] || {};
    const ok = oben.length === b.rh && unten.length === b.lh && st.takte.length === b.takte && ueber === 0 && unten.every((n) => n.midi < 64) && oben.every((n) => n.midi >= 59);
    if (!ok) fehler++;
    const z = (ok ? 'OK ' : 'FEHLER ') + f + ' | ' + st.titel + ' | Takte ' + st.takte.length + ' | Takt ' + st.takte[0].taktart.join('/') + ' | Quinten ' + st.takte[0].tonart.quinten + ' | Tempo ' + st.tempo + ' | RH ' + oben.length + ' LH ' + unten.length + ' | Dauer ' + ende + ' Viertel | RH ' + nm(Math.min(...oben.map((n) => n.midi))) + '-' + nm(Math.max(...oben.map((n) => n.midi))) + ' LH ' + nm(Math.min(...unten.map((n) => n.midi))) + '-' + nm(Math.max(...unten.map((n) => n.midi))) + ' | Anfang ' + oben.slice(0, 6).map((n) => nm(n.midi)).join(' ');
    aus.push(z); console.log(z);
  } catch (e) { fehler++; aus.push('FEHLER ' + f + ' ' + (e.text || e.message)); console.log('FEHLER', f, e.text || e.message); }
}
writeFileSync('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/_bau/klavier/parser-test-ergebnis.txt', aus.join('\n') + '\nFehler: ' + fehler + '\n');
console.log('Fehler:', fehler);
