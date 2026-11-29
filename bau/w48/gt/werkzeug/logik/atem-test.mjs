// bewerteAtem: Einatmen rauscht, Halten still, Ausatmen leises „sss“ – alt gegen neu.
const neu = await import('../../app/js/bewertung.js');
const alt = await import('./alt/app/js/bewertung.js');
const phasen = [{ t: 0, dauer: 4, art: 'ein' }, { t: 4, dauer: 4, art: 'halten' }, { t: 8, dauer: 8, art: 'aus' }];
function rahmen(sss, haltenLuft = false) {
  const r = []; let x = 1;
  const zufall = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  for (let t = -4; t < 16.5; t += 0.02) {
    let p = -66 + zufall() * 2, m = null, z = 0.05;
    if (Math.abs(t - Math.round(t)) < 0.02) p = -45;                 // Klick
    if (t >= 0 && t < 4) { p = -52 + zufall() * 3; z = 0.3; }         // hörbares Einatmen
    if (t >= 4 && t < 8 && haltenLuft) { p = -50; z = 0.3; }
    if (t >= 8.05 && t < 15.8) { p = sss + zufall() * 1.5; z = 0.35; }
    r.push({ t, m, p, z });
  }
  return r;
}
for (const [name, sss, luft] of [['leises sss -52 dB', -52, false], ['kräftiges sss -40 dB', -40, false], ['ohne sss', -66, false], ['Luft beim Halten', -42, true]]) {
  const a = alt.bewerteAtem(phasen, rahmen(sss, luft)), b = neu.bewerteAtem(phasen, rahmen(sss, luft));
  console.log(name.padEnd(22), '| alt:', a.gueltig ? a.gesamt + ' %' : 'ungültig', '| neu:', b.gueltig ? b.gesamt + ' %' : 'ungültig', '|', b.tipp.slice(0, 70));
}
