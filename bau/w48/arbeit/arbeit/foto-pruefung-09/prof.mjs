import { testbild } from './testbild.mjs';
const A = await import('../../arbeit/foto/auswahl.js');
const T = testbild(1024, 768);
const m = A.leer(1024, 768); for (let i = 0; i < m.daten.length; i++) m.daten[i] = T.wahr.haut[i] * 255;
let t = performance.now(); A.verfeinereKante(m, T.fuehrung, { radius: 0.004, band: 0.006 }); console.log('verfeinere', Math.round(performance.now() - t));
t = performance.now(); A.morph(A.morph(m, 3, 'dilat'), 3, 'ero'); console.log('morph3', Math.round(performance.now() - t));
t = performance.now(); A.verfeinereKante(m, T.fuehrung, { haar: true }); console.log('verfeinere haar', Math.round(performance.now() - t));
