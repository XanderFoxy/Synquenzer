// Sichtprüfung: Noten mit dem Notensatz der Klavier-App als SVG setzen (nur für mich, nicht für die App).
import { readFileSync, writeFileSync } from 'node:fs';
import { einlesen } from '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/klavier/app/js/einlesen.js';
import { setze } from '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/klavier/app/js/notensatz.js';
const W = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/_bau/original-deutsch';
const ber = JSON.parse(readFileSync(W + '/bau-bericht.json', 'utf8'));
const nur = process.argv.slice(2);
for (const [id, b] of Object.entries(ber)) {
  if (nur.length && !nur.includes(id)) continue;
  const st = await einlesen(readFileSync(b.datei, 'utf8'), id + '.musicxml');
  const { svg, layout } = setze(st, { breite: 900 });
  writeFileSync(W + '/sicht/' + id + '.html', `<!doctype html><meta charset=utf-8><body style="margin:0;background:#fff;color:#111"><h3 style="font:14px sans-serif;margin:6px">${id}</h3><svg xmlns="http://www.w3.org/2000/svg" class="ns" viewBox="0 0 ${layout.breite} ${layout.hoehe}" width="${layout.breite}" height="${layout.hoehe}">${svg}</svg></body>`);
}
console.log('ok');
