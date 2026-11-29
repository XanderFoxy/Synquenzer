// Gesangstrainer – wach.js: den Bildschirm wach halten, solange eine Übung, das Mitsingen oder die Warm-up-Uhr läuft.
// Ohne das sperrt das iPhone nach 30 s ohne Berühren den Bildschirm – die Seite wird unsichtbar und die Übung hält an.
// export function wach(wer, an) – mehrere gleichzeitig möglich; die Sperre gilt, solange einer „an“ ist.
const wer = new Set();
let sperre = null, holt = false;
function holen() {
  if (sperre || holt || !wer.size || !navigator.wakeLock || document.visibilityState !== 'visible') return;
  holt = true;
  try {
    navigator.wakeLock.request('screen').then((s) => {
      holt = false;
      if (!wer.size) { s.release().catch(() => {}); return; }
      sperre = s; s.addEventListener('release', () => { if (sperre === s) sperre = null; });
    }, () => { holt = false; });
  } catch (e) { holt = false; }
}
export function wach(name, an) {
  if (an) wer.add(name); else wer.delete(name);
  if (wer.size) holen();
  else if (sperre) { const s = sperre; sperre = null; s.release().catch(() => {}); }
}
// Das System gibt die Sperre frei, sobald die Seite unsichtbar wird – beim Zurückkommen neu holen, falls noch etwas läuft.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') holen(); });
