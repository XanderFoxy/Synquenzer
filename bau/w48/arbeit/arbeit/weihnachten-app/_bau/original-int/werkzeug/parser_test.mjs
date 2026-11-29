import { readFileSync, writeFileSync } from 'node:fs';
import { einlesen } from '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/klavier/app/js/einlesen.js';
const dir = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/daten/noten/original/';
const bericht = JSON.parse(readFileSync(new URL('../bau-bericht.json', import.meta.url), 'utf8'));
const N = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','H'];
const nm = (m) => N[m % 12] + (Math.floor(m / 12) - 1);
let fehler = 0; const aus = [];
for (const id of Object.keys(bericht).sort()) {
  const f = id + '.musicxml';
  try {
    const st = await einlesen(readFileSync(dir + f, 'utf8'), f);
    const oben = st.noten.filter((n) => n.system === 'oben'), unten = st.noten.filter((n) => n.system === 'unten');
    const ende = st.takte.at(-1).start + st.takte.at(-1).dauer;
    const ueber = st.noten.filter((n) => n.t + n.dauer > ende + 1e-6).length;
    const b = bericht[id];
    const sollOben = b.art === 'satb' ? (b.noten.S + b.noten.A) : b.noten.RH;
    const sollUnten = b.art === 'satb' ? (b.noten.T + b.noten.B) : b.noten.LH;
    // Parser fasst Haltebögen zusammen: Zahl der Noten kann kleiner sein -> nur obere Grenze und >0 pruefen
    const ok = oben.length > 0 && unten.length > 0 && oben.length <= sollOben && unten.length <= sollUnten && st.takte.length === b.takte && ueber === 0;
    if (!ok) fehler++;
    const z = (ok ? 'OK ' : 'FEHLER ') + f + ' | ' + st.titel + ' | Takte ' + st.takte.length + ' | Takt ' + st.takte[0].taktart.join('/') +
      ' | Quinten ' + st.takte[0].tonart.quinten + ' | Tempo ' + st.tempo + ' | oben ' + oben.length + '/' + sollOben + ' unten ' + unten.length + '/' + sollUnten +
      ' | Dauer ' + ende + ' Viertel | oben ' + nm(Math.min(...oben.map((n) => n.midi))) + '-' + nm(Math.max(...oben.map((n) => n.midi))) +
      ' unten ' + nm(Math.min(...unten.map((n) => n.midi))) + '-' + nm(Math.max(...unten.map((n) => n.midi))) +
      ' | Anfang ' + oben.filter((n)=>n.stimme===1||true).slice(0, 6).map((n) => nm(n.midi)).join(' ');
    aus.push(z); console.log(z);
  } catch (e) { fehler++; aus.push('FEHLER ' + f + ' ' + (e.text || e.message)); console.log('FEHLER', f, e.text || e.message); }
}
writeFileSync(new URL('../pruef/parser-test-ergebnis.txt', import.meta.url), aus.join('\n') + '\nFehler: ' + fehler + '\n');
console.log('Fehler:', fehler);
