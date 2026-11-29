import { readFileSync, readdirSync } from 'node:fs';
import { einlesen } from '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/klavier/app/js/einlesen.js';
const dir = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/noten';
const namen = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','H'];
for (const f of readdirSync(dir).filter(x => x.endsWith('.musicxml')).sort()) {
  try {
    const st = await einlesen(readFileSync(dir + '/' + f, 'utf8'), f);
    const noten = (st.noten || st.toene || []);
    const keys = Object.keys(st);
    const n = Array.isArray(noten) ? noten.length : '?';
    const erste = Array.isArray(noten) ? noten.slice(0, 6).map(x => x.midi !== undefined ? namen[x.midi % 12] + (Math.floor(x.midi/12)-1) : JSON.stringify(x).slice(0,40)).join(' ') : '';
    console.log('OK', f, '| Titel:', st.titel, '| Takte:', st.takte?.length, '| Tempo:', st.tempo, '| Noten:', n, '|', erste, '| keys:', keys.join(','));
  } catch (e) { console.log('FEHLER', f, e.text || e.message); }
}
