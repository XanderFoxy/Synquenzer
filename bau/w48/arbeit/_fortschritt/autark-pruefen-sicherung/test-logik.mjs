// Kurzer Logik-Test ohne Browser: node bau/test-logik.mjs
import { readFileSync } from 'node:fs';
import * as L from '../app/logik.js';
const lade = (n) => JSON.parse(readFileSync(new URL('../app/daten/' + n + '.json', import.meta.url)));
const G = lade('geraete').geraete; const P = lade('produkte'); const PB = lade('powerbanks');
const byId = Object.fromEntries(G.map((g) => [g.id, g]));
const ids = ['rodecaster-pro-2', 'yamaha-ag06-mk1', 'tc-helicon-perform-vk', 'korg-microkorg-2002', 'kodamo-essencefm', 'yamaha-reface-dx', 'roland-gaia-sh01', 'korg-microarranger'];
let fehler = 0; const ok = (c, t) => { if (!c) { fehler++; console.log('FEHLER', t); } };
const h = L.setupHash(ids, { 'korg-microarranger': 'p' });
const back = L.parseSetup(h);
ok(back.ids.join() === ids.join() && back.gem['korg-microarranger'] === 'p', 'Hash hin und zurück');
for (const id of ids) {
  const g = byId[id]; const pol = L.polaritaet(g, null); const k = L.kabel(g, pol, P.typen);
  console.log(id.padEnd(24), k.titel, '|', k.typen.map((t) => t.typ).join(' / '), '|', L.warnungen(g, pol).map((w) => w.stufe).join(','));
}
ok(L.kabel(byId['tc-helicon-perform-vk'], L.polaritaet(byId['tc-helicon-perform-vk']), P.typen).titel.includes('Mitte −'), 'Perform-VK Mitte −');
ok(L.kabel(byId['kodamo-essencefm'], L.polaritaet(byId['kodamo-essencefm']), P.typen).titel.includes('12 V, Mitte +'), 'EssenceFM 12 V Mitte +');
ok(L.kabel(byId['korg-microarranger'], L.polaritaet(byId['korg-microarranger']), P.typen).messen, 'microARRANGER messen');
ok(L.warnungen(byId['korg-microarranger'], L.polaritaet(byId['korg-microarranger'])).some((w) => w.stufe === 'rot'), 'microARRANGER rot');
const korb = P.produkte.filter((p) => p.herkunft === 'einkaufskorb');
console.log('\nEinkaufskorb × Setup');
for (const p of korb) console.log(p.asin, ids.map((id) => L.pruefe(p, byId[id], L.polaritaet(byId[id])).stufe[0]).join(' '), p.titel.slice(0, 50));
const txt = korb.map((p) => p.link + '/ref=xyz?th=1').join('\n') + '\nhttps://amzn.to/3abc B0GX1BKMT5 https://www.amazon.de/-/en/gp/product/B09LCJPZ1P?psc=1';
const f = L.findeAsins(txt);
ok(f.asins.length === 8 && f.kurz.length === 1, 'ASIN-Erkennung ' + f.asins.length + '/' + f.kurz.length);
const bed = ids.map((id) => L.bedarfGeraet(byId[id], L.polaritaet(byId[id])));
console.log('\nBedarf', bed.map((b) => `${b.name}:${b.weg}${b.v || ''}/${b.w}W`).join('  '));
for (const m of [...PB.modelle, ...PB.alternative_powerstation.modelle]) {
  const r = L.bewerte(m, bed, 3, 0, m.powerstation ? 0.85 : 0.8);
  console.log(m.id.padEnd(24), r.status.padEnd(9), 'Stück', r.stueck, '(Ports', r.stueckPorts, 'Energie', r.stueckEnergie, ') Last', r.last, 'Wh', Math.round(r.bedarfWh), 'nie:', r.nie.map((b) => b.name).join(', '));
}
const zwei = ['tc-helicon-perform-vk', 'rodecaster-pro-2'].map((id) => L.bedarfGeraet(byId[id], L.polaritaet(byId[id])));
const u = L.bewerte(PB.modelle.find((m) => m.id === 'ugreen-130w-20k'), zwei, 1, 0, 0.8);
console.log('\nUGREEN 2 Geräte:', u.status, u.zuordnung.map((z) => z.port.name + '=' + z.geraete.map((g) => g.b.name).join('+')).join(', '));
ok(u.status === 'passt' && u.zuordnung.find((z) => z.port.name === 'USB-C1').geraete[0].b.id === 'rodecaster-pro-2', 'RØDECaster an C1');
const a737 = L.bewerte(PB.modelle.find((m) => m.id === 'anker-737-24k'), zwei, 2, 0, 0.8);
ok(a737.status === 'teilweise' && a737.nie[0].id === 'tc-helicon-perform-vk', 'Anker 737: 12 V fehlt');
console.log(fehler ? `\n${fehler} FEHLER` : '\nalles OK');
process.exit(fehler ? 1 : 0);
