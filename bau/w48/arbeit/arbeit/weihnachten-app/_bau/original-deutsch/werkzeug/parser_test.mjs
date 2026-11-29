// Prüft die deutschen Original-/Standard-Dateien mit dem Parser der Klavier-App (einlesen.js).
import { readFileSync, writeFileSync } from 'node:fs';
import { einlesen } from '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/klavier/app/js/einlesen.js';
const W = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/_bau/original-deutsch';
const bericht = JSON.parse(readFileSync(W + '/bau-bericht.json', 'utf8'));
const N = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'H'];
const nm = (m) => N[m % 12] + (Math.floor(m / 12) - 1);
let fehler = 0; const aus = [];
for (const [id, b] of Object.entries(bericht)) {
  try {
    const st = await einlesen(readFileSync(b.datei, 'utf8'), id + '.musicxml');
    const oben = st.noten.filter((n) => n.system === 'oben'), unten = st.noten.filter((n) => n.system === 'unten');
    const letzter = st.takte.at(-1), ende = letzter.start + letzter.dauer;
    const ueber = st.noten.filter((n) => n.t + n.dauer > ende + 1e-6).length;
    // gebundene Noten zählt der Parser evtl. zusammengefasst -> nur grob vergleichen
    const ok = st.takte.length === b.takte && ueber === 0 && oben.length > 0 && unten.length > 0 && oben.length <= b.oben && unten.length <= b.unten;
    if (!ok) fehler++;
    const z = (ok ? 'OK ' : 'FEHLER ') + id + ' | ' + st.titel + ' | Takte ' + st.takte.length + ' | Takt ' + st.takte[0].taktart.join('/') +
      ' | Quinten ' + st.takte[0].tonart.quinten + ' | Tempo ' + st.tempo + ' | RH ' + oben.length + '/' + b.oben + ' LH ' + unten.length + '/' + b.unten +
      ' | Dauer ' + ende + ' Viertel | Anfang ' + oben.slice(0, 6).map((n) => nm(n.midi)).join(' ');
    aus.push(z); console.log(z);
  } catch (e) { fehler++; aus.push('FEHLER ' + id + ' ' + (e.text || e.message)); console.log('FEHLER', id, e.text || e.message); }
}
writeFileSync(W + '/parser-test-ergebnis.txt', aus.join('\n') + '\nFehler: ' + fehler + '\n');
console.log('Fehler:', fehler);
