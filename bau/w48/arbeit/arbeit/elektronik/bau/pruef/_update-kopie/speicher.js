// Elektronik-Werkstatt – Speicher-Hülle.
// Heute: localStorage auf diesem Gerät. Später: Cloud-Speicher mit derselben Schnittstelle (laden/speichern sind schon async).
// Jeder Zugriff in try/catch: im privaten Fenster oder bei gesperrtem Speicher läuft die App weiter, nur ohne Merken.
// Nur eigener Schlüssel, nie localStorage.clear() (andere Apps können denselben Ursprung teilen).
const KEY = 'elektronik-werkstatt.v1';
export const ART = 'lokal';
let ok = true;

export async function laden() {
  try {
    const t = localStorage.getItem(KEY);
    return t ? JSON.parse(t) : null;
  } catch { ok = false; return null; }
}

export async function speichern(zustand) {
  try {
    localStorage.setItem(KEY, JSON.stringify(zustand));
    ok = true;
    return true;
  } catch { ok = false; return false; }
}

export async function loeschen() {
  try { localStorage.removeItem(KEY); } catch { /* egal */ }
}

export function verfuegbar() { return ok; }
