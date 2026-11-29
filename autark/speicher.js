// Autark musizieren – Speicher-Hülle.
// Heute: localStorage auf diesem Gerät. Später kann hier ein anderer Speicher hinein, die Schnittstelle bleibt (async).
// Jeder Zugriff in try/catch: Im privaten Fenster oder bei gesperrtem Speicher läuft die App weiter, nur ohne Merken.
// Nur der eigene Schlüssel, nie localStorage.clear().
const KEY = 'autark-musizieren.v1';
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
