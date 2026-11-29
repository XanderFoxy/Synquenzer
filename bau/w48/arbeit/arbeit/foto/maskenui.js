// Bildwerk 0.9 – Masken wie im Profi-Programm (Oberfläche). Wird erst geladen, wenn der Modus „Masken“ geöffnet wird.
// Werkzeugleiste: Masken-Liste (Auge + Name) und „Neue Maske“. Regler-Fläche: Werkzeug-Kacheln (Automatisch / Von Hand);
// bei einer Maske oben [Anpassen | Auswahl]: Anpassen = Vorlagen, Menge, 11 Regler; Auswahl = Teile (Plus/Minus/Schnitt),
// Feinregler des Teils (Toleranz, weiche Kante …), Kante verfeinern, Weichheit, Umkehren. Rechnen: masken.js im Rechen-Worker.
// Jede Maske ist ein lokaler Schritt (ART.LOKAL, maske.v = 2); der Tonwert-Wächter (gl.js) schützt auch hier Lichter und Tiefen.
import { ART, neuerSchritt, gesichtsKopie, BildwerkFehler, FEHLER } from './typen.js';
import { reglerZeile, reglerWert } from './regler.js';
import { bildschirmZuQuelle } from './zuschnitt.js';
import { maskenRasterId } from './masken.js';
import { pinselFlaeche } from './modi.js';

const S = (d, g = 22) => `<svg viewBox="0 0 24 24" width="${g}" height="${g}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  person: S('<circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 20.5c.4-3.9 3.1-6.5 6.5-6.5s6.1 2.6 6.5 6.5"/>'),
  haut: S('<path d="M8.2 20.5v-5.2L5.4 11.6a1.6 1.6 0 0 1 2.5-2l1.6 2V5a1.4 1.4 0 0 1 2.8 0v5.5V3.9a1.4 1.4 0 0 1 2.8 0v6.6V5.4a1.4 1.4 0 0 1 2.8 0v8.4c0 3.8-2.2 6.7-5.6 6.7z"/>'),
  gesicht: S('<ellipse cx="12" cy="12" rx="6.6" ry="8.4"/><path d="M9.4 10.6h.01M14.6 10.6h.01" stroke-width="2.4"/><path d="M9.7 15.2c1.4 1 3.2 1 4.6 0"/>'),
  haar: S('<path d="M5 19c-1.2-6.5 1.6-12.5 7-12.5S20.2 12.5 19 19"/><path d="M8.6 19c-.6-4.3.8-8.3 3.4-10M15.4 19c.6-4.3-.8-8.3-3.4-10M12 9v10"/>'),
  himmel: S('<path d="M6.8 18.5h10.4a3.9 3.9 0 0 0 .4-7.8 5.4 5.4 0 0 0-10.4 1.5 3.2 3.2 0 0 0-.4 6.3z"/><path d="M18.6 3.2v1.6M22 6.6h-1.6M20.9 4.3l-1.1 1.1"/>'),
  hintergrund: S('<path d="M2.5 19.5l5.6-7.2 3.4 4.3 2.7-3.2 7.3 6.1z"/><circle cx="16.5" cy="7" r="2.2"/>'),
  pinsel: S('<path d="M14.5 4.5l5 5-7.5 7.5-5-5z"/><path d="M7 12c-2.5 0-3.5 2-3.5 4.5S2 20 2 20s5 .5 6.5-1.5S9 15 9 14"/>'),
  verlauf: S('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 8.5h16"/><path d="M4 12.5h16" stroke-opacity=".6"/><path d="M4 16.5h16" stroke-opacity=".3"/>'),
  radial: S('<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.6" stroke-opacity=".55"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>'),
  farbe: S('<path d="M12 3.2c3.3 4.1 5.7 7.2 5.7 10.3a5.7 5.7 0 0 1-11.4 0c0-3.1 2.4-6.2 5.7-10.3z"/><path d="M9.3 14.3a2.8 2.8 0 0 0 2.6 2.4" stroke-opacity=".6"/>'),
  luminanz: S('<circle cx="12" cy="12" r="8.2"/><path d="M12 3.8a8.2 8.2 0 0 1 0 16.4z" fill="currentColor" stroke="none"/>'),
  objekt: S('<circle cx="12" cy="9" r="3"/><path d="M12 2v2M5 9H3M21 9h-2M7 4l1.4 1.4M17 4l-1.4 1.4"/><path d="M10 13.5V21l2.2-1.6L14 22l1.6-.8-1.8-2.8 2.7-.4z"/>'),
  plus: S('<path d="M12 5v14M5 12h14"/>', 20), minus: S('<path d="M5 12h14"/>', 20),
  schnitt: S('<circle cx="9.3" cy="12" r="5.6"/><circle cx="14.7" cy="12" r="5.6"/><path d="M12 7.1a5.6 5.6 0 0 1 0 9.8 5.6 5.6 0 0 1 0-9.8z" fill="currentColor" stroke="none"/>', 20),
  auge: S('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 20),
  augeZu: S('<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.3 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.4-1.1"/>', 20),
  muell: S('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', 20),
  zurueck: S('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>', 20),
  umkehren: S('<path d="M4 8h13l-3-3M20 16H7l3 3"/>', 20),
  kante: S('<path d="M4 18L18 4"/><path d="M7.5 18.5l2-2M11.5 18.5l4-4M15.5 18.5l3-3" stroke-opacity=".6"/>', 20),
  neu: S('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>', 20),
  radieren: S('<path d="M8.5 20h11"/><path d="M4.7 15.3l9.9-9.9a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 18H7.4z"/><path d="M9.2 10.8l5 5"/>', 20),
};
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const kl = (v, a, b) => Math.min(b, Math.max(a, v));

/** Werkzeuge (Teil-Arten). quelle = Teil im Rezept; zug = auf dem Bild ziehen/malen; tippen = ins Bild tippen. */
const WZ = [
  { id: 'person', titel: 'Motiv', quelle: 'person', auto: true, text: 'Erkennt Personen im Bild. Auf eine Person tippen: nur sie.' },
  { id: 'haut', titel: 'Haut', quelle: 'haut', auto: true, text: 'Die ganze Haut der Person – Gesicht, Hals, Arme, Hände, auch im Schatten.' },
  { id: 'gesicht', titel: 'Gesicht', quelle: 'gesicht', auto: true },
  { id: 'haar', titel: 'Haare', quelle: 'haar', auto: true },
  { id: 'himmel', titel: 'Himmel', quelle: 'himmel', auto: true },
  { id: 'hintergrund', titel: 'Hintergrund', quelle: 'hintergrund', auto: true },
  { id: 'pinsel', titel: 'Pinsel', quelle: 'pinsel', zug: 'pinsel', text: 'Mit dem Finger über die Stellen malen.' },
  { id: 'verlauf', titel: 'Verlauf', quelle: 'verlauf', zug: 'linear', text: 'Im Bild ziehen: wo der Finger aufsetzt, wirkt es voll; wo er loslässt, nicht mehr.' },
  { id: 'radial', titel: 'Kreis', quelle: 'verlauf', zug: 'radial', text: 'Im Bild ziehen: von der Mitte nach außen. Innen wirkt es, nach außen läuft es weich aus.' },
  { id: 'farbe', titel: 'Farbe', quelle: 'farbe', tippen: true, text: 'Auf eine Farbe im Bild tippen. Ähnliche Farben überall im Bild gehören dazu.' },
  { id: 'luminanz', titel: 'Helligkeit', quelle: 'luminanz', tippen: true, text: 'Auf eine Stelle tippen. Alles, was ähnlich hell ist, gehört dazu.' },
  { id: 'objekt', titel: 'Antippen', quelle: 'objekt', tippen: true, text: 'Auf ein Objekt tippen – es wird als Ganzes gewählt.' },
];
const WZ_ID = Object.fromEntries(WZ.map((w) => [w.id, w]));
const wzVon = (t) => (t.quelle === 'verlauf' ? WZ_ID[t.params?.art === 'radial' ? 'radial' : 'verlauf'] : WZ_ID[t.quelle]) || { id: t.quelle, titel: t.quelle };
const MODUS = { plus: { titel: 'Hinzufügen', kurz: 'Plus', icon: ICON.plus }, minus: { titel: 'Abziehen', kurz: 'Minus', icon: ICON.minus }, schnitt: { titel: 'Schnittmenge', kurz: 'Schnitt', icon: ICON.schnitt } };

/** Regler je Maske (alle mit Tonwert-Wächter). id = Pfad in schritt.params. */
const REGLER = [
  { id: 'menge', titel: 'Menge', min: 0, max: 200, standard: 100, einheit: '%', hinweis: 'Alle Werte dieser Maske zugleich stärker oder schwächer' },
  { kopf: 'Licht' },
  { id: 'regler.belichtung', titel: 'Belichtung', min: -3, max: 3, standard: 0, schritt: 0.01, einheit: 'EV' },
  { id: 'regler.kontrast', titel: 'Kontrast', min: -100, max: 100, standard: 0 },
  { id: 'regler.lichter', titel: 'Lichter', min: -100, max: 100, standard: 0 },
  { id: 'regler.tiefen', titel: 'Tiefen', min: -100, max: 100, standard: 0 },
  { id: 'regler.weiss', titel: 'Weiß', min: -100, max: 100, standard: 0 },
  { id: 'regler.schwarz', titel: 'Schwarz', min: -100, max: 100, standard: 0 },
  { kopf: 'Farbe' },
  { id: 'regler.temp', titel: 'Temperatur', min: -100, max: 100, standard: 0 },
  { id: 'regler.toenung', titel: 'Tönung', min: -100, max: 100, standard: 0 },
  { id: 'regler.saettigung', titel: 'Sättigung', min: -100, max: 100, standard: 0 },
  { kopf: 'Details' },
  { id: 'regler.klarheit', titel: 'Klarheit', min: -100, max: 100, standard: 0 },
  { id: 'regler.schaerfe', titel: 'Schärfe', min: -100, max: 100, standard: 0, hinweis: 'Minus = weicher' },
];
/** Vorlagen: ein Tipp setzt alle Regler der Maske (sofort sichtbar). */
const VORLAGEN = [
  { id: 'hervor', titel: 'Hervorheben', werte: { belichtung: 0.3, kontrast: 12, klarheit: 18, saettigung: 8 } },
  { id: 'plastisch', titel: 'Plastisch', werte: { kontrast: 16, lichter: -12, tiefen: 12, klarheit: 32, schaerfe: 30 } },
  { id: 'zurueck', titel: 'Zurücktreten', werte: { belichtung: -0.4, kontrast: -8, saettigung: -22, klarheit: -18 } },
  { id: 'heller', titel: 'Aufhellen', werte: { belichtung: 0.45, tiefen: 18 } },
  { id: 'dunkler', titel: 'Abdunkeln', werte: { belichtung: -0.45, lichter: -15 } },
  { id: 'haut', titel: 'Haut sanft', werte: { klarheit: -22, tiefen: 12, belichtung: 0.12, schaerfe: -15, temp: 4 } },
  { id: 'himmel', titel: 'Himmel tiefer', werte: { belichtung: -0.35, lichter: -35, kontrast: 8, saettigung: 30, klarheit: 8, temp: -10 } },
  { id: 'glanz', titel: 'Glanz', werte: { lichter: 12, klarheit: 22, schaerfe: 28, saettigung: 6 } },
  { id: 'waermer', titel: 'Wärmer', werte: { temp: 22, toenung: 4 } },
  { id: 'null', titel: 'Zurücksetzen', werte: {} },
];
const START = { person: 'hervor', haut: 'haut', gesicht: 'heller', haar: 'glanz', himmel: 'himmel', hintergrund: 'zurueck' };
/** Feinregler je Teil (in teil.params). */
const TEIL_REGLER = {
  haut: [{ id: 'toleranz', titel: 'Toleranz', min: 0, max: 100, standard: 50, hinweis: 'Wie weit die Hautfarbe abweichen darf (Schatten, Rötungen)' }],
  himmel: [{ id: 'toleranz', titel: 'Toleranz', min: 0, max: 100, standard: 50 }],
  farbe: [{ id: 'toleranz', titel: 'Toleranz', min: 0, max: 100, standard: 35 }, { id: 'weich', titel: 'Weiche Kante', min: 0, max: 100, standard: 30 }],
  luminanz: [{ id: 'toleranz', titel: 'Toleranz', min: 0, max: 100, standard: 30 }, { id: 'weich', titel: 'Weiche Kante', min: 0, max: 100, standard: 30 }],
  objekt: [{ id: 'toleranz', titel: 'Toleranz', min: 0, max: 100, standard: 50 }],
  verlauf: [{ id: 'weich', titel: 'Weicher Übergang', min: 0, max: 100, standard: 70 }],
};
const PINSEL_DEFS = [
  { id: 'groesse', titel: 'Größe', min: 10, max: 160, standard: 44, einheit: 'px' },
  { id: 'haerte', titel: 'Härte', min: 0, max: 100, standard: 50, einheit: '%' },
];

/** Bedienung, die beim Wechsel der Modi bleibt (nicht im Dokument). */
const MERK = { aktiv: null, sicht: 'anpassen', teil: -1, pinsel: { groesse: 44, haerte: 50, radieren: false } };
/** Kontext im Rechen-Worker (Führungsbild je Bild) + Klassen-Karte. */
const K = { schl: null, klassen: null, laeuft: null, ohneModell: new Set() };

/**
 * Einstieg (app.js). ctx: { app, wz, rg, ui: { status, wert, wertAus, maske, maskeAn, maskeAus }, meldung, fehler }
 * @returns {{ zerstoere(): void, _ausfuehren?: Function }}
 */
export function maskenUI(ctx) {
  const { app, wz, rg, ui } = ctx, aus = [];
  const doc = () => app.zustand().doc;
  const masken = () => (doc()?.schritte || []).filter((s) => s.art === ART.LOKAL && s.maske && s.maske.id !== '_vorwaermen');
  const aktiv = () => masken().find((s) => s.id === MERK.aktiv) || null;
  const v2 = (s) => s?.maske?.v === 2;
  let werkzeug = null;      // { id, modus, ziel: schrittId | null }
  let regH = null, teilH = null, pinselH = null, zugH = null, blitz = 0, laeuft = 0;
  const titelVon = (s) => s?.name || 'Maske';

  // ---------------------------------------------------------------- Status + rote Maske
  function status(t) {
    if (t) { ui.status('Masken', t); return; }
    const s = aktiv();
    if (werkzeug?.waehlen) ui.status(titelVon(aktiv()), MODUS[werkzeug.modus].titel + ' – Werkzeug wählen');
    else if (werkzeug) ui.status(werkzeug.ziel ? `${titelVon(aktiv())} · ${MODUS[werkzeug.modus].titel}` : 'Neue Maske', WZ_ID[werkzeug.id].titel + (WZ_ID[werkzeug.id].zug ? ' – im Bild ziehen' : WZ_ID[werkzeug.id].tippen ? ' – ins Bild tippen' : ''));
    else if (s) ui.status('Du bearbeitest', titelVon(s));
    else ui.status('Masken', 'Werkzeug wählen');
  }
  const zeigen = { an: false };
  function overlay() { const s = aktiv(); const an = !!s && (zeigen.an || !!blitz || laeuft > 0 && MERK.sicht === 'auswahl'); app.zeigeMaske(an ? (s.maske.rasterId || s.maske.id) : null); }
  function maskeRegistrieren() { ui.maske(aktiv() ? (an) => { zeigen.an = an; if (!an && blitz) { clearTimeout(blitz); blitz = 0; } overlay(); } : null, 'Maske'); }
  function blitze(ms = 1400) { clearTimeout(blitz); blitz = setTimeout(() => { blitz = 0; overlay(); }, ms); overlay(); }
  function blitzAus() { if (!blitz) return; clearTimeout(blitz); blitz = 0; overlay(); }

  // ---------------------------------------------------------------- Modelle
  async function imCache(id) { try { const st = await app.ki.rufe('status', {}); return !!st?.ids?.[id]?.imCache; } catch { return false; } }
  async function frageModell(ids, text) {
    const M = await import('./modelle.js');
    return new Promise((ok) => { let fertig = false;
      const h = app.blatt('Modell laden', (c) => M.modellUI(c, { ids, ki: app.ki, hinweis: text, onFertig: (g) => { if (fertig) return; fertig = true; ok(!!g); setTimeout(() => h.schliesse(), 0); } })); });
  }
  async function modell(id, text, frage = true) {
    if (await imCache(id)) return true;
    if (!frage || K.ohneModell.has(id)) return false;
    const ok = await frageModell([id], text); if (!ok) K.ohneModell.add(id); return ok;
  }
  const TEXT_KLASSEN = 'Zum Erkennen von Personen, Haut und Hintergrund wird das Modell „Haut, Haare, Kleidung“ geladen (etwa 16 MB, beim ersten Mal dazu die Bild-Laufzeit). Es bleibt danach auf dem Gerät und läuft auch offline.';

  // ---------------------------------------------------------------- Rechnen (Worker)
  const schluessel = (d) => `${d.id}:${d.quelle?.rasterId}:${(d.gesichter || []).map((g) => g.id).join(',')}`;
  async function kontextSchl() {
    const d = doc(); if (!d) throw new BildwerkFehler(FEHLER.UNBEKANNT, 'Kein Bild');
    const schl = schluessel(d); if (K.schl === schl) return schl;
    if (K.laeuft?.schl === schl) return K.laeuft.p;
    const p = (async () => {
      const f = await app.arbeitsbild({ kante: 1024 });
      await app.rechnen.rufe('masken-kontext', { schl, fuehrung: f, gesichter: d.gesichter || [] }, { transfer: [f.daten.buffer] });
      K.schl = schl; K.klassen = null; return schl;
    })();
    K.laeuft = { schl, p }; try { return await p; } finally { if (K.laeuft?.p === p) K.laeuft = null; }
  }
  /** Personen-Rahmen aus der groben Klassen-Karte (Hintergrund < 50 %) – für einen zweiten, feineren Lauf auf dem Ausschnitt. */
  function personRahmen(roh) {
    const { b, h, kanaele } = roh, bg = kanaele[0]; let x0 = b, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) if (bg[y * b + x] < 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    const rb = (x1 - x0 + 1) / b, rh = (y1 - y0 + 1) / h, mx = rb * 0.15, my = rh * 0.15;
    const ax = kl(x0 / b - mx, 0, 1), ay = kl(y0 / h - my, 0, 1), ex = kl((x1 + 1) / b + mx, 0, 1), ey = kl((y1 + 1) / h + my, 0, 1);
    return [ax, ay, ex - ax, ey - ay];
  }
  /** Klassen-Karte („Haut, Haare, Kleidung“) einmal je Bild rechnen und dem Worker geben. frage: Modell darf nachgefragt werden. */
  async function sichereKlassen(frage) {
    const schl = await kontextSchl(); if (K.klassen === schl) return true;
    if (!(await modell('klassen', TEXT_KLASSEN, frage))) return false;
    status('Personen werden erkannt …');
    const bmp = app.quelleBitmap(), kopie = await gesichtsKopie(bmp, 1280);
    const k1 = await app.ki.rufe('klassen', { bild: kopie, b: 8, h: 8 }, { transfer: [kopie] });
    const liste = [{ roh: k1.roh, rect: [0, 0, 1, 1] }], r = personRahmen(k1.roh);
    // kleine Person im Bild: zweiter Lauf auf dem Ausschnitt → feinere Kanten an Armen und Händen
    if (r && r[2] * r[3] < 0.45) {
      try {
        const W = bmp.width, H = bmp.height, sw = Math.max(1, Math.round(r[2] * W)), sh = Math.max(1, Math.round(r[3] * H)), s = Math.min(1, 1024 / Math.max(sw, sh));
        const crop = await createImageBitmap(bmp, Math.round(r[0] * W), Math.round(r[1] * H), sw, sh, { resizeWidth: Math.max(1, Math.round(sw * s)), resizeHeight: Math.max(1, Math.round(sh * s)), resizeQuality: 'high' });
        const k2 = await app.ki.rufe('klassen', { bild: crop, b: 8, h: 8 }, { transfer: [crop] });
        liste.push({ roh: k2.roh, rect: r });
      } catch { /* nur grob */ }
    }
    await app.rechnen.rufe('masken-klassen', { schl, liste });
    K.klassen = schl; return true;
  }
  /** Rezept rechnen → { ref (mit rasterId), teile[{i, info}], anteil }. persist: teure Teile als Raster sichern. */
  async function rechne(ref, persist) {
    let schl = await kontextSchl();
    const q = app.pipeline.quelleGroesse(), teilRaster = {};
    for (const t of ref.teile) if (t.rasterId && !t.aus) { const r = await app.raster.hole(t.rasterId); if (r) teilRaster[t.rasterId] = r; }
    let r = null;
    for (let versuch = 0; ; versuch++) {
      try { r = await app.rechnen.rufe('masken-bauen', { schl, ref, b: q.arbeitB, h: q.arbeitH, teilRaster, sichern: !!persist }); break; }
      catch (e) {
        if (versuch > 2) throw e;
        if (e.code === 'kontext') { K.schl = null; schl = await kontextSchl(); continue; }
        if (e.code === 'klassen') { if (await sichereKlassen(true)) continue; throw new BildwerkFehler(FEHLER.KEIN_MODELL, 'Ohne das Modell „Haut, Haare, Kleidung“ geht das nicht – „Antippen“, „Farbe“ oder „Pinsel“ nutzen.'); }
        throw e;
      }
    }
    const neu = structuredClone(ref);
    if (persist) for (const t of r.teile) if (t.neu) neu.teile[t.i].rasterId = await app.raster.lege(t.neu, 'maske-teil');
    neu.rasterId = maskenRasterId(neu);
    app.pipeline.setzeRaster(neu.rasterId, r.maske);
    return { ref: neu, teile: r.teile, anteil: r.anteil };
  }
  /** Warteschlange: Aufträge nacheinander; aufeinanderfolgende mit gleichem Schlüssel (Ziehen) werden zusammengelegt. */
  const schlange = [], gezogen = new Set(); let arbeitet = false;
  function auftrag(job) {
    const letzter = schlange[schlange.length - 1];
    if (letzter && job.schl && letzter.schl === job.schl) schlange[schlange.length - 1] = job; else schlange.push(job);
    if (!arbeitet) abarbeiten();
  }
  async function abarbeiten() {
    arbeitet = true; laeuft++; overlay();
    try { while (schlange.length) { const j = schlange.shift(); try { await j.lauf(); } catch (e) { ctx.fehler(e); } } }
    finally { arbeitet = false; laeuft--; overlay(); status(); }
  }
  /** Maske eines Schritts ändern: aendern(ref) am aktuellen Stand, rechnen, eintragen. o: { name, schl (Ziehen), phase } */
  function aendereMaske(schrittId, aendern, o = {}) {
    auftrag({ schl: o.schl ? `${schrittId}:${o.schl}` : null, lauf: async () => {
      const s = doc()?.schritte.find((x) => x.id === schrittId); if (!s) return;
      const ref = structuredClone(s.maske); aendern(ref);
      const persist = !o.phase || o.phase === 'ende';
      const r = await rechne(ref, persist);
      const alt = s.maske.rasterId, zk = o.schl ? `maske:${schrittId}:${o.schl}` : null;
      // Ziehen: der erste Zwischenstand legt den Rückgängig-Schritt an, das Ende (gesichert) ersetzt nur noch den Stand
      const ohne = o.phase === 'ende' && zk && gezogen.has(zk); if (o.phase === 'ende') gezogen.delete(zk); else if (o.phase === 'zieh' && zk) gezogen.add(zk);
      app.aendere((d) => { const x = d.schritte.find((y) => y.id === schrittId); if (x) x.maske = r.ref; return d; },
        ohne ? { ohneVerlauf: true } : { name: o.name || 'Maske', zusammenfassen: zk || undefined });
      aufraeumenRaster(alt);
      meldeInfo(r); o.danach?.(r); overlay();
      if (!o.phase) blitze();
    } });
  }
  /** Altes Masken-Raster freigeben, wenn kein Schritt es mehr braucht (Rückgängig baut es bei Bedarf neu). */
  function aufraeumenRaster(id) { if (!id || (doc()?.schritte || []).some((s) => s.maske?.rasterId === id)) return; app.pipeline.entferneRaster?.(id); }
  function meldeInfo(r) {
    const t = r.teile.map((x) => x.info?.text).filter(Boolean)[0];
    if (t) ctx.meldung(t);
    else if (r.teile.length && r.teile.every((x) => x.info?.leer)) ctx.meldung('Nichts gefunden – anderes Werkzeug versuchen.');
  }

  // ---------------------------------------------------------------- Teile anlegen
  /** Neuen Teil bauen (inkl. Modell-Fragen, Raster vom Haupt-Faden). → teil | null */
  async function neuerTeil(id, modus, p = {}) {
    const w = WZ_ID[id], t = { quelle: w.quelle, modus, params: {} };
    if (id === 'radial' || id === 'verlauf') Object.assign(t.params, { art: id === 'radial' ? 'radial' : 'linear', a: p.a, b: p.b, weich: 70 });
    if (id === 'pinsel') Object.assign(t.params, { striche: p.striche || [], kante: false });
    if (id === 'farbe' || id === 'luminanz') {
      const schl = await kontextSchl(), ref = await app.rechnen.rufe('masken-referenz', { schl, punkt: p.punkt });
      Object.assign(t.params, { punkt: p.punkt, ref: id === 'farbe' ? ref : ref[0], toleranz: id === 'farbe' ? 35 : 30, weich: 30 });
    }
    if (['person', 'hintergrund'].includes(id)) { if (!(await sichereKlassen(true))) { ctx.meldung('Ohne Modell nicht möglich – „Antippen“, „Farbe“ oder „Pinsel“ nutzen.'); return null; } if (p.punkt) t.params.punkt = p.punkt; }
    if (id === 'haut') { await sichereKlassen(true); t.params.toleranz = 50; if (p.punkt) t.params.punkt = p.punkt; }
    if (id === 'himmel') { await sichereKlassen(false); t.params.toleranz = 50; }
    if (id === 'gesicht') {
      if (!doc()?.gesichter?.length) {
        if (!(await modell('gesicht-landmarken', 'Zum Finden der Gesichter wird das Modell „Gesichtspunkte“ geladen (etwa 4 MB). Es bleibt danach auf dem Gerät.'))) { ctx.meldung('Ohne Gesichts-Modell nicht möglich – „Kreis“ oder „Pinsel“ nutzen.'); return null; }
        status('Gesichter werden gesucht …');
        const k = await gesichtsKopie(app.quelleBitmap(), 1280); const g = await app.ki.rufe('gesichter', { bild: k }, { transfer: [k] });
        if (!g?.length) { ctx.meldung('Kein Gesicht gefunden.'); return null; }
        app.setzeGesichter?.(g);
      }
      if (p.punkt) t.params.punkt = p.punkt;
    }
    if (id === 'haar') {
      if (await modell('haar', 'Für die Haare wird ein kleines Modell geladen (unter 1 MB, beim ersten Mal dazu die Bild-Laufzeit). Es bleibt danach auf dem Gerät.', !(await imCache('klassen')))) {
        status('Haare werden erkannt …');
        const schl = await kontextSchl(), k = await gesichtsKopie(app.quelleBitmap(), 1280);
        let m = await app.ki.rufe('haar', { bild: k, b: 512, h: Math.max(1, Math.round(512 * k.height / k.width)) }, { transfer: [k] });
        m = await app.rechnen.rufe('masken-verfeinern', { schl, maske: m, opts: { haar: true } });
        t.params.modell = 'haar'; t.rasterId = await app.raster.lege(m, 'maske-teil');
      } else if (!(await sichereKlassen(true))) { ctx.meldung('Ohne Modell nicht möglich – „Farbe“ oder „Pinsel“ nutzen.'); return null; }
    }
    if (id === 'objekt') {
      t.params = { punkt: p.punkt, toleranz: 50 };
      if (await modell('antippen', 'Zum Wählen ganzer Objekte per Antippen wird ein Modell geladen (etwa 30 MB). Es bleibt danach auf dem Gerät. Ohne Modell wählt Bildwerk nach Farbe und Helligkeit.')) {
        try {
          status('Objekt wird erkannt …');
          const schl = await kontextSchl(), k = await gesichtsKopie(app.quelleBitmap(), 1280);
          let m = await app.ki.rufe('antippen', { bild: k, striche: [{ modus: 'plus', punkte: [p.punkt] }] }, { transfer: [k] });
          m = await app.rechnen.rufe('masken-verfeinern', { schl, maske: m, opts: {} });
          t.params.modell = 'antippen'; t.rasterId = await app.raster.lege(m, 'maske-teil');
        } catch (e) { console.warn('Antippen', e); }
      }
    }
    return t;
  }
  /** Neue Maske mit einem ersten Teil anlegen (ein Rückgängig-Schritt). */
  function neueMaske(id, p = {}) {
    auftrag({ lauf: async () => {
      status(`${WZ_ID[id].titel} wird gewählt …`);
      const t = await neuerTeil(id, 'plus', p); if (!t) return;
      const nr = Math.max(0, ...masken().map((s) => s.nr || 0)) + 1;
      const ref = { v: 2, id: `maske-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`, teile: [t], weich: 0, verfeinern: id === 'farbe' || id === 'luminanz', umkehren: false };   // Verlauf/Pinsel bleiben glatt (Pinsel: „Kanten folgen“)
      const r = await rechne(ref, true);
      const vor = VORLAGEN.find((v) => v.id === START[id]);
      const s = neuerSchritt(ART.LOKAL, { regler: { ...(vor?.werte || {}) }, menge: 100 }, { maske: r.ref, name: `Maske ${nr} – ${WZ_ID[id].titel}` });
      s.nr = nr;
      app.aendere((d) => { d.schritte.push(s); return d; }, { name: s.name });
      MERK.aktiv = s.id; MERK.teil = 0; werkzeug = WZ_ID[id].zug === 'pinsel' ? { id, modus: 'plus', ziel: s.id } : null;
      // Auswahl zeigen, wenn noch etwas anzutippen ist (nichts gefunden, mehrere Personen, Haut ohne Modell)
      const inf = r.teile[0]?.info || {};
      MERK.sicht = WZ_ID[id].auto && !inf.leer && !(inf.personen > 1) && !inf.ohneModell ? 'anpassen' : 'auswahl';
      meldeInfo(r); baue(); blitze();
      if (vor) ctx.meldung(`${WZ_ID[id].titel}: ${vor.titel} – mit „Anpassen“ fein einstellen`);
    } });
  }
  /** Teil zu einer Maske hinzufügen (Plus/Minus/Schnitt). */
  function teilDazu(schrittId, id, modus, p = {}) {
    auftrag({ lauf: async () => {
      status(`${WZ_ID[id].titel} wird gewählt …`);
      const t = await neuerTeil(id, modus, p); if (!t) return;
      const s = doc()?.schritte.find((x) => x.id === schrittId); if (!s) return;
      const ref = structuredClone(s.maske); ref.teile.push(t);
      const r = await rechne(ref, true), alt = s.maske.rasterId;
      app.aendere((d) => { const x = d.schritte.find((y) => y.id === schrittId); if (x) x.maske = r.ref; return d; }, { name: `${titelVon(s)}: ${MODUS[modus].kurz} ${WZ_ID[id].titel}` });
      aufraeumenRaster(alt);
      MERK.teil = r.ref.teile.length - 1; MERK.sicht = 'auswahl';
      if (WZ_ID[id].zug !== 'pinsel') werkzeug = null;
      meldeInfo(r); baue(); blitze();
    } });
  }

  // ---------------------------------------------------------------- Bildfläche: Tippen, Pinsel, Verlauf ziehen
  const teilAktiv = () => { const s = aktiv(); return s && v2(s) && MERK.sicht === 'auswahl' ? s.maske.teile[MERK.teil] || null : null; };
  function tipp(p) {
    if (!doc() || p.x < -0.02 || p.x > 1.02 || p.y < -0.02 || p.y > 1.02) return;
    const pt = { x: kl(p.x, 0, 1), y: kl(p.y, 0, 1) };
    if (werkzeug) {
      const w = WZ_ID[werkzeug.id]; if (w.zug) return;
      if (w.tippen || w.auto) { const wk = werkzeug; if (w.tippen) werkzeug = null; if (wk.ziel) teilDazu(wk.ziel, wk.id, wk.modus, { punkt: pt }); else neueMaske(wk.id, { punkt: pt }); baue(); }
      return;
    }
    // Ohne Werkzeug: Tippen setzt die Referenz des gewählten Teils neu (Farbe, Helligkeit) bzw. wählt die Person/das Gesicht
    const s = aktiv(), t = teilAktiv(); if (!s || !t) return;
    const i = MERK.teil;
    if (t.quelle === 'farbe' || t.quelle === 'luminanz') {
      auftrag({ lauf: async () => { const schl = await kontextSchl(), ref = await app.rechnen.rufe('masken-referenz', { schl, punkt: pt });
        aendereMaske(s.id, (r) => { r.teile[i].params = { ...r.teile[i].params, punkt: pt, ref: t.quelle === 'farbe' ? ref : ref[0] }; }, { name: `${titelVon(s)}: neu angetippt` }); } });
    } else if (['haut', 'person', 'gesicht', 'haar'].includes(t.quelle) && !(t.quelle === 'haar' && t.params?.modell === 'haar')) {
      aendereMaske(s.id, (r) => { r.teile[i].params = { ...r.teile[i].params, punkt: pt }; delete r.teile[i].rasterId; }, { name: `${titelVon(s)}: Person gewählt` });
    } else if (t.quelle === 'objekt') {
      auftrag({ lauf: async () => { const neu = await neuerTeil('objekt', t.modus, { punkt: pt }); if (!neu) return;
        aendereMaske(s.id, (r) => { r.teile[i] = { ...neu, modus: r.teile[i].modus }; }, { name: `${titelVon(s)}: neu angetippt` }); } });
    }
  }
  aus.push(app.on('tipp', tipp));

  /** Zeichnen aktivieren je nach Werkzeug / gewähltem Teil. */
  function flaecheEinrichten() {
    pinselH?.zerstoere(); pinselH = null; zugH?.(); zugH = null; app.tippModus = false;
    const t = teilAktiv(), art = werkzeug ? WZ_ID[werkzeug.id]?.zug : t?.quelle === 'pinsel' ? 'pinsel' : t?.quelle === 'verlauf' ? (t.params?.art === 'radial' ? 'radial' : 'linear') : null;
    if (!art || !doc()) return;
    if (art === 'pinsel') {
      pinselH = pinselFlaeche(app, {
        farbe: () => (MERK.pinsel.radieren ? 'rgba(120,180,255,.45)' : 'rgba(224,85,63,.5)'),
        groesse: () => MERK.pinsel.groesse,
        onStrich: (st) => strich(st),
      });
      return;
    }
    zugH = verlaufZiehen(art);
  }
  function strich(st) {
    const neu = { punkte: st.punkte, radiusAnteil: st.radius, haerte: kl(MERK.pinsel.haerte / 100, 0, 0.95) };
    const s = aktiv();
    if (!s || (werkzeug && !werkzeug.ziel)) { werkzeug = null; neueMaske('pinsel', { striche: [neu] }); return; }
    const soll = MERK.pinsel.radieren ? 'minus' : (werkzeug?.modus || 'plus'), radieren = soll === 'minus';
    const teile = s.maske.teile; let i = MERK.teil;
    const passt = (t) => t && t.quelle === 'pinsel' && (t.modus || 'plus') === soll;
    if (!passt(teile[i])) i = teile.findIndex(passt);
    if (i < 0) { teilDazu(s.id, 'pinsel', soll, { striche: [neu] }); return; }
    MERK.teil = i;
    aendereMaske(s.id, (r) => { r.teile[i].params = { ...r.teile[i].params, striche: [...(r.teile[i].params.striche || []), neu] }; }, { name: radieren ? 'Radieren' : 'Pinsel' });
  }
  /** Verlauf/Kreis auf dem Bild ziehen (ein Finger; zwei Finger zoomen). */
  function verlaufZiehen(art) {
    const fl = app.bildflaeche, d = fl.ownerDocument, ueber = d.createElement('canvas'); ueber.className = 'mo-ueber'; fl.appendChild(ueber);
    app.tippHinweis?.(`<b>${art === 'radial' ? 'Kreis' : 'Verlauf'}</b> · ein Finger zieht · zwei Finger zoomen`);
    app.tippModus = true; let zug = null; const finger = new Set();
    const lok = (e) => { const r = fl.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const male = () => {
      const r = fl.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); ueber.width = Math.round(r.width * dpr); ueber.height = Math.round(r.height * dpr);
      const c = ueber.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, r.width, r.height); if (!zug) return;
      const [a, b] = [zug.a, zug.b]; c.lineWidth = 2; c.strokeStyle = 'rgba(239,232,220,.95)'; c.setLineDash([6, 5]);
      if (art === 'radial') { c.beginPath(); c.arc(a[0], a[1], Math.hypot(b[0] - a[0], b[1] - a[1]), 0, 7); c.stroke(); }
      else { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * 2000, ny = dx / L * 2000;
        for (const [p, al] of [[a, 1], [b, 0.5]]) { c.globalAlpha = al; c.beginPath(); c.moveTo(p[0] - nx, p[1] - ny); c.lineTo(p[0] + nx, p[1] + ny); c.stroke(); } c.globalAlpha = 1; }
      c.setLineDash([]); c.fillStyle = '#e2a64b'; for (const p of [a, b]) { c.beginPath(); c.arc(p[0], p[1], 6, 0, 7); c.fill(); }
    };
    const runter = (e) => { finger.add(e.pointerId); if (finger.size > 1) { zug = null; male(); return; } const p = lok(e); zug = { id: e.pointerId, a: p, b: p }; };
    const bewegt = (e) => { if (!zug || e.pointerId !== zug.id) return; zug.b = lok(e); requestAnimationFrame(male); };
    const hoch = (e) => {
      finger.delete(e.pointerId); if (!zug || e.pointerId !== zug.id) return; const z = zug; zug = null; male();
      if (e.type === 'pointercancel' || Math.hypot(z.b[0] - z.a[0], z.b[1] - z.a[1]) < 12) return;
      const dk = doc(); if (!dk) return; const an = app.ansicht(), q = dk.quelle, zu = ([x, y]) => { const p = bildschirmZuQuelle({ x, y }, an, dk.geometrie, q.b, q.h); return { x: +p.x.toFixed(5), y: +p.y.toFixed(5) }; };
      const a = zu(z.a), b = zu(z.b);
      const s = aktiv(), t = teilAktiv();
      if (werkzeug) { const wk = werkzeug; werkzeug = null; if (wk.ziel) teilDazu(wk.ziel, wk.id, wk.modus, { a, b }); else neueMaske(wk.id, { a, b }); return; }
      if (s && t?.quelle === 'verlauf') { const i = MERK.teil; aendereMaske(s.id, (r) => { r.teile[i].params = { ...r.teile[i].params, a, b }; }, { name: `${titelVon(s)}: Verlauf neu` }); }
    };
    fl.addEventListener('pointerdown', runter); fl.addEventListener('pointermove', bewegt); fl.addEventListener('pointerup', hoch); fl.addEventListener('pointercancel', hoch);
    return () => { app.tippModus = false; app.tippHinweis?.(null); fl.removeEventListener('pointerdown', runter); fl.removeEventListener('pointermove', bewegt); fl.removeEventListener('pointerup', hoch); fl.removeEventListener('pointercancel', hoch); ueber.remove(); };
  }

  // ---------------------------------------------------------------- Oberfläche
  const knopf = (html, attr = '', klasse = 'chip') => `<button type="button" class="${klasse}" ${attr}>${html}</button>`;
  function leiste() {
    const l = masken();
    wz.innerHTML = l.map((s) => { const w0 = wzVon(s.maske.teile?.[0] || { quelle: 'objekt' }); return `<div class="mo-bereich" data-id="${s.id}" aria-current="${s.id === MERK.aktiv}">
        <button type="button" class="mo-auge" data-auge="${s.id}" aria-pressed="${s.an !== false}" aria-label="${esc(titelVon(s))} ${s.an !== false ? 'ausblenden' : 'einblenden'}">${s.an !== false ? ICON.auge : ICON.augeZu}</button>
        <button type="button" class="mo-name" data-wahl="${s.id}">${ICON[w0.id] ? `<span class="mk-mini">${ICON[w0.id]}</span>` : ''}${esc(titelVon(s))}</button></div>`; }).join('')
      + knopf(`${ICON.neu}<span>Neue Maske</span>`, `data-a="neu" aria-pressed="${!aktiv()}"`, 'chip mk-neu');
    const cur = wz.querySelector('[aria-current="true"]') || (!aktiv() ? wz.querySelector('[data-a="neu"]') : null);
    if (cur) { const l2 = wz.getBoundingClientRect(), r = cur.getBoundingClientRect(); if (r.right > l2.right) wz.scrollLeft += r.right - l2.right + 8; else if (r.left < l2.left) wz.scrollLeft -= l2.left - r.left + 8; }
  }
  function kacheln(modus) {
    const gruppe = (auto) => WZ.filter((w) => !!w.auto === auto).map((w) => `<button type="button" class="mk-kachel${auto ? ' auto' : ''}" data-wz="${w.id}"><span class="mk-sym">${ICON[w.id]}</span><span>${esc(w.titel)}</span></button>`).join('');
    return `<h3 class="mk-kopf">Automatisch</h3><div class="mk-kacheln">${gruppe(true)}</div><h3 class="mk-kopf">Von Hand</h3><div class="mk-kacheln">${gruppe(false)}</div>`;
  }
  function baue() {
    if (werkzeug?.waehlen) { leiste(); maskeRegistrieren(); waehler(); return; }
    regH = null; teilH = null; rg.textContent = ''; ui.wertAus?.(); leiste(); maskeRegistrieren(); status(); flaecheEinrichten(); overlay();
    const s = aktiv(), box = (cls, html = '') => { const el = document.createElement('div'); if (cls) el.className = cls; el.innerHTML = html; rg.appendChild(el); return el; };
    // a) Werkzeug läuft (wartet auf Tippen/Ziehen/Malen)
    if (werkzeug) {
      const w = WZ_ID[werkzeug.id];
      box('mo-karte mk-karte', `<span class="mo-symbol">${ICON[w.id]}</span><div><strong>${esc(w.titel)}${werkzeug.ziel ? ` · ${MODUS[werkzeug.modus].titel}` : ''}</strong><p>${esc(w.text || '')}</p></div>`);
      if (w.zug === 'pinsel') pinselRegler();
      box('mo-reihe', knopf(`${ICON.zurueck}<span>${w.zug === 'pinsel' && aktiv() ? 'Fertig' : 'Abbrechen'}</span>`, 'data-a="abbrechen"', 'chip leise'));
      return;
    }
    // b) keine Maske gewählt: Werkzeuge
    if (!s) {
      box('', kacheln('neu'));
      box('mo-leise', 'Jede Maske hat eigene Regler. Teile lassen sich hinzufügen, abziehen und schneiden. Lichter und Tiefen bleiben dabei geschützt.');
      return;
    }
    // c) Maske gewählt: [Anpassen | Auswahl]
    box('mo-reihe', `<div class="mo-seg" role="group" aria-label="Ansicht">${knopf('Anpassen', `data-sicht="anpassen" aria-pressed="${MERK.sicht === 'anpassen'}"`)}${knopf('Auswahl', `data-sicht="auswahl" aria-pressed="${MERK.sicht === 'auswahl'}"`)}</div>`);
    if (MERK.sicht === 'anpassen') {
      box('mk-vorlagen', VORLAGEN.map((v) => knopf(esc(v.titel), `data-vorlage="${v.id}"`)).join(''));
      const rbox = box('rg');
      const zeilen = new Map();
      for (const d of REGLER) {
        if (d.kopf) { const h = document.createElement('h3'); h.textContent = d.kopf; rbox.appendChild(h); continue; }
        const w = lese(s.params, d.id);
        const z = reglerZeile(rbox, d, w ?? d.standard, (id, wert, phase) => {
          const x = aktiv(); if (!x) return;
          if (phase === 'start') { app.setzeQualitaet('zieh'); blitzAus(); }
          app.aendere((dd) => { const y = dd.schritte.find((q) => q.id === x.id); if (y) setze(y.params, d.id, wert); return dd; }, { zusammenfassen: `mk:${x.id}:${d.id}`, name: `${titelVon(x)}: ${d.titel}` });
          ui.wert(titelVon(x), `${d.titel} ${reglerWert(d, wert)}`, phase);
          if (phase === 'ende') { app.setzeQualitaet('voll'); app.zugEnde(); }
        });
        if (d.hinweis) z.el.title = d.hinweis; zeilen.set(d.id, z);
      }
      regH = { setze(p) { for (const [id, z] of zeilen) z.setze(lese(p, id) ?? REGLER.find((d) => d.id === id).standard); } };
      box('mo-reihe', knopf(`${ICON.muell}<span>Maske löschen</span>`, 'data-a="weg"', 'chip leise'));
      return;
    }
    // Auswahl: Teile
    if (!v2(s)) {
      box('mo-leise', 'Diese Auswahl stammt aus einer älteren Fassung. Ihre Teile lassen sich hier nicht ändern – die Regler unter „Anpassen“ schon.');
      box('mo-reihe', knopf(`${ICON.muell}<span>Maske löschen</span>`, 'data-a="weg"', 'chip leise')); return;
    }
    const teile = s.maske.teile; if (MERK.teil >= teile.length) MERK.teil = teile.length - 1;
    box('mk-teile', teile.map((t, i) => { const w = wzVon(t), m = MODUS[t.modus || 'plus'];
      return `<div class="mk-teil" aria-current="${i === MERK.teil}" data-i="${i}">
        <button type="button" class="mk-modus" data-tm="${i}" data-m="${t.modus || 'plus'}" aria-label="${m.titel} – antippen zum Wechseln">${m.icon}</button>
        <button type="button" class="mk-tname" data-ti="${i}"><span class="mk-sym">${ICON[w.id] || ''}</span><span>${esc(w.titel)}</span><small>${i === 0 && (t.modus || 'plus') === 'plus' ? '' : esc(m.kurz)}</small></button>
        <button type="button" class="mk-icon" data-tauge="${i}" aria-pressed="${!t.aus}" aria-label="Teil ${t.aus ? 'einblenden' : 'ausblenden'}">${t.aus ? ICON.augeZu : ICON.auge}</button>
        <button type="button" class="mk-icon" data-tweg="${i}" aria-label="Teil löschen" ${teile.length < 2 ? 'disabled' : ''}>${ICON.muell}</button></div>`; }).join(''));
    box('mo-reihe mk-dazu', Object.entries(MODUS).map(([k, m]) => knopf(`${m.icon}<span>${m.kurz}</span>`, `data-dazu="${k}" aria-label="${m.titel}"`)).join(''));
    // Feinregler des gewählten Teils
    const t = teile[MERK.teil];
    if (t) {
      const defs = t.quelle === 'pinsel' ? null : (t.quelle === 'objekt' && t.params?.modell) || (t.quelle === 'haar' && t.params?.modell) ? null : TEIL_REGLER[t.quelle];
      if (t.quelle === 'pinsel') pinselRegler(true);
      if (defs) {
        const tb = box('rg'), h = document.createElement('h3'); h.textContent = `${wzVon(t).titel} – fein`; tb.appendChild(h);
        const zeilen = new Map(), i = MERK.teil;
        for (const d of defs) zeilen.set(d.id, reglerZeile(tb, d, t.params?.[d.id] ?? d.standard, (id, wert, phase) => {
          const x = aktiv(); if (!x) return;
          if (phase === 'start') laeuft++;
          if (phase === 'ende') laeuft = Math.max(0, laeuft - 1);
          aendereMaske(x.id, (r) => { r.teile[i].params = { ...r.teile[i].params, [d.id]: wert }; delete r.teile[i].rasterId; }, { schl: `t${i}:${d.id}`, phase: phase === 'ende' ? 'ende' : 'zieh', name: `${titelVon(x)}: ${d.titel}` });
          ui.wert(wzVon(t).titel, `${d.titel} ${reglerWert(d, wert)}`, phase); overlay();
        }));
        teilH = { setze(p) { for (const [id, z] of zeilen) z.setze(p?.[id] ?? defs.find((d) => d.id === id).standard); } };
      }
      const tipps = { farbe: 'Ins Bild tippen: neue Farbe.', luminanz: 'Ins Bild tippen: neue Helligkeit.', haut: 'Auf eine Person tippen: ihre Haut.', person: 'Auf eine Person tippen: nur sie.', verlauf: 'Im Bild ziehen: Verlauf neu setzen.', objekt: 'Ins Bild tippen: anderes Objekt.', gesicht: 'Auf ein Gesicht tippen: dieses Gesicht.' };
      if (tipps[t.quelle]) box('mo-leise', tipps[t.quelle]);
    }
    // Ganze Maske
    const mb = box('rg'), mh = document.createElement('h3'); mh.textContent = 'Ganze Maske'; mb.appendChild(mh);
    const dw = { id: 'weich', titel: 'Weichheit', min: 0, max: 100, standard: 0 };
    reglerZeile(mb, dw, Math.round((s.maske.weich || 0) * 100), (id, wert, phase) => {
      const x = aktiv(); if (!x) return; if (phase === 'start') laeuft++; if (phase === 'ende') laeuft = Math.max(0, laeuft - 1);
      aendereMaske(x.id, (r) => { r.weich = wert / 100; }, { schl: 'weich', phase: phase === 'ende' ? 'ende' : 'zieh', name: `${titelVon(x)}: Weichheit` });
      ui.wert(titelVon(x), `Weichheit ${wert}`, phase); overlay();
    });
    box('mo-reihe', knopf(`${ICON.kante}<span>Kante verfeinern</span>`, `data-a="verfeinern" aria-pressed="${!!s.maske.verfeinern}"`) + knopf(`${ICON.umkehren}<span>Umkehren</span>`, `data-a="umkehren" aria-pressed="${!!s.maske.umkehren}"`)
      + knopf(`${ICON.muell}<span>Maske löschen</span>`, 'data-a="weg"', 'chip leise'));
  }
  function pinselRegler(mitKante = false) {
    const pr = document.createElement('div'); pr.className = 'mo-reihe'; rg.appendChild(pr);
    pr.innerHTML = `<div class="mo-seg" role="group" aria-label="Pinsel">${knopf(`${ICON.pinsel}<span>Malen</span>`, `data-pm="malen" aria-pressed="${!MERK.pinsel.radieren}"`)}${knopf(`${ICON.radieren}<span>Radieren</span>`, `data-pm="radieren" aria-pressed="${MERK.pinsel.radieren}"`)}</div>`;
    const b = document.createElement('div'); b.className = 'rg'; rg.appendChild(b);
    for (const d of PINSEL_DEFS) reglerZeile(b, d, MERK.pinsel[d.id], (id, wert, phase) => { MERK.pinsel[id] = wert; if (id === 'groesse') pinselH?.zeigeGroesse(); ui.wert('Pinsel', `${d.titel} ${reglerWert(d, wert)}`, phase); });
    if (mitKante) { const s = aktiv(), t = s?.maske.teile[MERK.teil]; if (t) { const r = document.createElement('div'); r.className = 'mo-reihe'; r.innerHTML = knopf(`${ICON.kante}<span>Kanten folgen</span>`, `data-a="pkante" aria-pressed="${!!t.params?.kante}"`); rg.appendChild(r); } }
  }
  const lese = (o, pfad) => pfad.split('.').reduce((x, k) => (x == null ? undefined : x[k]), o);
  const setze = (o, pfad, wert) => { const t = pfad.split('.'); let x = o; for (let i = 0; i < t.length - 1; i++) { x[t[i]] ??= {}; x = x[t[i]]; } x[t[t.length - 1]] = wert; };

  // ---------------------------------------------------------------- Klicks
  const klick = (e) => {
    const el = (sel) => e.target.closest(sel);
    if (el('[data-auge]')) { const id = el('[data-auge]').dataset.auge; app.aendere((d) => { const s = d.schritte.find((x) => x.id === id); if (s) s.an = s.an === false; return d; }, { name: 'Maske ein/aus' }); leiste(); return; }
    if (el('[data-wahl]')) { const id = el('[data-wahl]').dataset.wahl; if (MERK.aktiv !== id) { MERK.aktiv = id; MERK.teil = 0; } werkzeug = null; baue(); blitze(); return; }
    if (el('[data-sicht]')) { MERK.sicht = el('[data-sicht]').dataset.sicht; werkzeug = null; baue(); if (MERK.sicht === 'auswahl') blitze(); return; }
    if (el('[data-wz]')) {
      if (arbeitet) { ctx.meldung('Einen Moment – die Maske wird noch gerechnet.'); return; }
      const id = el('[data-wz]').dataset.wz, w = WZ_ID[id], ziel = werkzeug?.ziel || null, modus = werkzeug?.modus || 'plus';
      if (w.auto && !ziel) { werkzeug = null; neueMaske(id); baue(); return; }
      if (w.auto && ziel) { werkzeug = null; teilDazu(ziel, id, modus); baue(); return; }
      werkzeug = { id, modus, ziel }; baue(); return;
    }
    if (el('[data-dazu]')) { const s = aktiv(); if (!s) return; werkzeug = { id: null, modus: el('[data-dazu]').dataset.dazu, ziel: s.id, waehlen: true }; waehler(); return; }
    if (el('[data-vorlage]')) {
      const s = aktiv(); if (!s) return; const v = VORLAGEN.find((x) => x.id === el('[data-vorlage]').dataset.vorlage);
      blitzAus(); app.aendere((d) => { const x = d.schritte.find((y) => y.id === s.id); if (x) x.params = { ...x.params, regler: { ...v.werte }, menge: 100 }; return d; }, { name: `${titelVon(s)}: ${v.titel}` });
      regH?.setze(aktiv().params); ui.status('Du bearbeitest', `${titelVon(s)} – ${v.titel}`); return;
    }
    if (el('[data-tm]')) { const s = aktiv(), i = +el('[data-tm]').dataset.tm; if (!s) return; const reihe = ['plus', 'minus', 'schnitt'], neu = reihe[(reihe.indexOf(s.maske.teile[i].modus || 'plus') + 1) % 3];
      MERK.teil = i; aendereMaske(s.id, (r) => { r.teile[i].modus = neu; }, { name: `${titelVon(s)}: ${MODUS[neu].titel}`, danach: () => baue() }); return; }
    if (el('[data-ti]')) { MERK.teil = +el('[data-ti]').dataset.ti; werkzeug = null; baue(); blitze(); return; }
    if (el('[data-tauge]')) { const s = aktiv(), i = +el('[data-tauge]').dataset.tauge; if (!s) return; aendereMaske(s.id, (r) => { r.teile[i].aus = !r.teile[i].aus; }, { name: `${titelVon(s)}: Teil ein/aus`, danach: () => baue() }); return; }
    if (el('[data-tweg]')) { const s = aktiv(), i = +el('[data-tweg]').dataset.tweg; if (!s || s.maske.teile.length < 2) return; MERK.teil = Math.max(0, i - 1); aendereMaske(s.id, (r) => { r.teile.splice(i, 1); }, { name: `${titelVon(s)}: Teil gelöscht`, danach: () => baue() }); return; }
    if (el('[data-pm]')) { MERK.pinsel.radieren = el('[data-pm]').dataset.pm === 'radieren'; for (const b of rg.querySelectorAll('[data-pm]')) b.setAttribute('aria-pressed', String(b === el('[data-pm]'))); return; }
    const a = el('[data-a]')?.dataset.a; if (!a) return;
    const s = aktiv();
    if (a === 'neu') { MERK.aktiv = null; werkzeug = null; ui.maskeAus(); zeigen.an = false; baue(); }
    else if (a === 'abbrechen') { const malte = werkzeug?.id === 'pinsel' && aktiv(); werkzeug = null; if (malte) MERK.sicht = 'anpassen'; baue(); }
    else if (a === 'weg' && s) { ui.maskeAus(); zeigen.an = false; const alt = s.maske.rasterId; app.aendere((d) => { d.schritte = d.schritte.filter((x) => x.id !== s.id); return d; }, { name: `${titelVon(s)} löschen` }); aufraeumenRaster(alt); MERK.aktiv = masken().slice(-1)[0]?.id || null; baue(); }
    else if ((a === 'verfeinern' || a === 'umkehren') && s && v2(s)) aendereMaske(s.id, (r) => { r[a] = !r[a]; }, { name: `${titelVon(s)}: ${a === 'verfeinern' ? 'Kante verfeinern' : 'Umkehren'}`, danach: () => baue() });
    else if (a === 'pkante' && s) { const i = MERK.teil; aendereMaske(s.id, (r) => { r.teile[i].params = { ...r.teile[i].params, kante: !r.teile[i].params?.kante }; }, { name: 'Kanten folgen', danach: () => baue() }); }
  };
  /** Werkzeug-Kacheln für „Hinzufügen / Abziehen / Schnitt“. */
  function waehler() {
    regH = null; teilH = null; rg.textContent = ''; flaecheEinrichten();
    const m = MODUS[werkzeug.modus], k = document.createElement('div');
    k.innerHTML = `<div class="mo-reihe">${knopf(`${ICON.zurueck}<span>Zurück</span>`, 'data-a="abbrechen"', 'chip leise')}<span class="mk-was">${m.icon}<b>${esc(m.titel)}</b></span></div>${kacheln(werkzeug.modus)}`;
    rg.appendChild(k); status();
  }
  wz.addEventListener('click', klick); rg.addEventListener('click', klick);
  aus.push(() => { wz.removeEventListener('click', klick); rg.removeEventListener('click', klick); });
  aus.push(app.on('zustand', () => {
    const s = aktiv();
    if (MERK.aktiv && !s) { MERK.aktiv = masken().slice(-1)[0]?.id || null; baue(); return; }
    if (s && regH && MERK.sicht === 'anpassen') regH.setze(s.params);
    if (s && teilH && MERK.sicht === 'auswahl' && !laeuft) teilH.setze(s.maske.teile?.[MERK.teil]?.params);
  }));
  aus.push(() => { clearTimeout(blitz); pinselH?.zerstoere(); zugH?.(); app.tippModus = false; app.zeigeMaske(null); });

  if (MERK.aktiv && !aktiv()) MERK.aktiv = null;
  if (!MERK.aktiv) MERK.aktiv = masken().slice(-1)[0]?.id || null;
  baue();
  // Kontext im Hintergrund vorbereiten (Führungsbild an den Worker) – das erste Werkzeug reagiert dann schneller
  setTimeout(() => { if (doc()) kontextSchl().catch(() => {}); }, 120);
  return { zerstoere() { for (const f of aus.splice(0)) try { f(); } catch (e) { console.warn(e); } }, _neueMaske: neueMaske, _tipp: tipp, _merk: MERK };
}
