// Nachgebaut – kleine Speicher-Hülle. Alles bleibt auf diesem Gerät (vorerst localStorage), nichts wird gesendet.
// Jeder Zugriff in try/catch: im privaten Fenster oder bei gesperrtem Speicher läuft die App weiter, merkt sich dann nur nichts.
// Später kann hier ein anderer Speicher (z. B. IndexedDB) eingesetzt werden, ohne dass app.js sich ändert.
const VOR = 'nachgebaut.';
let ok = true;
const fluechtig = new Map();   // Ersatz, wenn localStorage nicht geht (gilt bis zum Schließen)

export function lesen(schluessel, standard) {
  try {
    const roh = ok ? localStorage.getItem(VOR + schluessel) : fluechtig.get(schluessel);
    if (roh == null) return standard;
    const w = JSON.parse(roh);
    return w == null ? standard : w;
  } catch {
    return standard;
  }
}

export function schreiben(schluessel, wert) {
  const roh = JSON.stringify(wert);
  if (ok) {
    try { localStorage.setItem(VOR + schluessel, roh); return true; }
    catch { ok = false; }
  }
  fluechtig.set(schluessel, roh);
  return false;
}

export function entfernen(schluessel) {
  try { if (ok) localStorage.removeItem(VOR + schluessel); } catch { /* egal */ }
  fluechtig.delete(schluessel);
}

export const speicherGeht = () => {
  if (!ok) return false;
  try { localStorage.setItem(VOR + '_probe', '1'); localStorage.removeItem(VOR + '_probe'); return true; }
  catch { ok = false; return false; }
};
