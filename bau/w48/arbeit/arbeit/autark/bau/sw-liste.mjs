// Schreibt V, PRUEF, KERN, REST in app/sw.js. Aufruf: node bau/sw-liste.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const APP = join(dirname(fileURLToPath(import.meta.url)), '..', 'app');
const alle = [];
(function lauf(d) { for (const n of readdirSync(d).sort()) { const p = join(d, n); if (statSync(p).isDirectory()) lauf(p); else alle.push(relative(APP, p).split('\\').join('/')); } })(APP);
const dateien = alle.filter((f) => f !== 'sw.js' && !f.startsWith('.') && !/\.(md|txt|map)$/.test(f));
// Kern: alles, was der Start und „Mein Setup“ brauchen
const KERN = ['./', 'index.html', 'app.css', 'app.js', 'logik.js', 'symbole.js', 'speicher.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'daten/geraete.json', 'daten/produkte.json'];
for (const k of KERN) if (k !== './' && !dateien.includes(k)) throw new Error('fehlt: ' + k);
const REST = dateien.filter((f) => !KERN.includes(f));
const h = createHash('sha256');
for (const f of dateien) { h.update(f + '\0'); h.update(readFileSync(join(APP, f))); }
const PRUEF = h.digest('hex').slice(0, 16);
const ver = (readFileSync(join(APP, 'app.js'), 'utf8').match(/export const VERSION = '([^']+)'/) || [])[1];
if (!ver) throw new Error('VERSION in app.js nicht gefunden');
const sw = readFileSync(join(APP, 'sw.js'), 'utf8');
const block = `// >>> automatisch (bau/sw-liste.mjs)\nconst V = 'am-${ver}';\nconst PRUEF = '${PRUEF}';\nconst KERN = ${JSON.stringify(KERN)};\nconst REST = ${JSON.stringify(REST)};\n// <<< automatisch`;
const neu = sw.replace(/\/\/ >>> automatisch[\s\S]*?\/\/ <<< automatisch/, block);
if (neu === sw) console.log('sw.js unverändert'); else { writeFileSync(join(APP, 'sw.js'), neu); console.log('sw.js geschrieben'); }
console.log('V=am-' + ver, 'PRUEF=' + PRUEF, 'Kern', KERN.length, 'Rest', REST.length, 'Dateien gesamt', dateien.length);
