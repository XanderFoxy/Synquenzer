// Bildwerk 1.0 – Oberfläche „Bestes Gesicht aus der Serie“ (Retusche → Chip „Bestes Gesicht“). Lädt erst, wenn der Chip geöffnet wird.
// Ablauf: Fotos derselben Serie wählen → die App prüft jedes (Format, Ausrichtung, Inhalt, Aufnahmezeit) → Gesicht antippen →
// Varianten dieses Gesichts aus den Serienbildern → Tipp tauscht (ausrichten, Licht/Farbe angleichen, weich mischen, nachprüfen).
// Schutz: Spender nur aus geprüften Serienbildern, immer dieselbe Stelle im Bild (dieselbe Person); kein Laden einzelner
// Gesichtsfotos, kein Tausch zwischen Personen. Rechnung: serie.js im Rechen-Worker. Anzeige: Flicken-Stufe 'serie' (vor der Retusche).
import { ART, neuerSchritt, neueId, gesichtsKopie, IDENTITAET } from './typen.js';
import { reglerZeile } from './regler.js';
import { quelleZuBildschirm } from './zuschnitt.js';
import * as S from './serie.js';

const SV = (d, g = 22) => `<svg viewBox="0 0 24 24" width="${g}" height="${g}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  fotos: SV('<rect x="7" y="3.5" width="13.5" height="13.5" rx="2"/><path d="M4 7v12.5a1 1 0 0 0 1 1h12.5"/><path d="M9.5 14l3-3.2 2.2 2.2 1.6-1.6 2.2 2.6"/>'),
  info: SV('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><path d="M12 7.6v.2" stroke-width="2.4"/>', 20),
  haken: SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16), weg: SV('<path d="M6 6l12 12M18 6L6 18"/>', 16),
  stern: SV('<path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="currentColor" stroke="none"/>', 14),
  auge: SV('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 14),
  augeZu: SV('<path d="M3 11c2.5 3 5.5 4.5 9 4.5s6.5-1.5 9-4.5"/><path d="M6 14.5l-1.5 2M12 15.5v2.5M18 14.5l1.5 2"/>', 14),
  allesBesser: SV('<path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z"/><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/>'),
};
// Zeichnung für den leeren Zustand: drei versetzte Bildrahmen, vorne ein Gesicht mit Häkchen (nur SVG-Formen)
const BILD_LEER = `<svg viewBox="0 0 160 112" width="160" height="112" aria-hidden="true"><g fill="none" stroke-linejoin="round">
  <rect x="14" y="14" width="76" height="60" rx="8" stroke="#4a4239" stroke-width="2" fill="#16130f"/><rect x="30" y="24" width="76" height="60" rx="8" stroke="#5c5145" stroke-width="2" fill="#1c1813"/>
  <rect x="48" y="34" width="80" height="64" rx="9" stroke="#e2a64b" stroke-width="2.2" fill="#241e16"/>
  <ellipse cx="88" cy="64" rx="15" ry="18" fill="#3a3128" stroke="#e8d6bf" stroke-width="1.8"/><path d="M80.5 60.5h3.5M92 60.5h3.5" stroke="#e8d6bf" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M82.5 71c3.4 2.4 7.6 2.4 11 0" stroke="#e8d6bf" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="122" cy="40" r="11" fill="#e2a64b" stroke="none"/><path d="M116.5 40.2l3.6 3.6 6.6-7" stroke="#1a1206" stroke-width="2.4" stroke-linecap="round"/></g></svg>`;
const WARUM = 'Bestes Gesicht nimmt ein Gesicht nur aus einem anderen Foto derselben Serie: dieselbe Person, dieselbe Szene, kurz nacheinander. Ein Gesicht aus einem fremden Foto einzusetzen geht hier bewusst nicht. Das schützt Menschen davor, in Bilder montiert zu werden, in denen sie nie waren.';
const GRENZEN_TEXT = 'Gut geht es, wenn der Kopf ähnlich gedreht ist und nichts das Gesicht verdeckt. Schwierig sind stark gedrehte Köpfe, Hände vor dem Gesicht, Blitz in nur einem Foto, wandernde Spiegelungen in Brillen und sehr kleine Gesichter. Das Bewegtbild eines Live-Fotos kommt im Browser nicht an, nur das Standbild.';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const kl = (v, a, b) => Math.min(b, Math.max(a, v));
const leinwand = (b, h) => (typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(b, h) : Object.assign(document.createElement('canvas'), { width: b, height: h }));
const pixel = (c) => { const x = c.getContext('2d', { willReadFrequently: true }); return { b: c.width, h: c.height, daten: x.getImageData(0, 0, c.width, c.height).data }; };

/** Serie je Dokument (nur im Speicher; „Serie vergessen“ leert sie). */
const SERIEN = new Map();
const MERK = { bereich: 'auto', uebergang: 50 };

/** Einstieg (app.js, Retusche → „Bestes Gesicht“). ctx: { app, wz, meldung, fehler, ui: { status } } → { zerstoere() } */
export function serieUI(rg, ctx) {
  const { app } = ctx, d0 = rg.ownerDocument, aus = [];
  const doc = () => app.zustand().doc;
  const el = d0.createElement('div'); el.className = 'se'; rg.appendChild(el);
  const datei = d0.createElement('input'); datei.type = 'file'; datei.accept = 'image/*,.heic,.heif'; datei.multiple = true; datei.hidden = true; el.after(datei);
  aus.push(() => datei.remove());
  const ringe = d0.createElement('div'); ringe.className = 'se-ringe'; app.bildflaeche.appendChild(ringe); aus.push(() => ringe.remove());
  const status = (vor, haupt) => ctx.ui?.status?.(vor, haupt);
  let serie = doc() ? SERIEN.get(doc().id) || null : null, arbeitet = false, warum = false;

  // ---------------------------------------------------------------- Gesichter des Hauptbildes
  /** Gesichter: erkannte (doc.gesichter) plus von Hand angetippte (nur in der Serie gemerkt). */
  const gesichter = () => [...(doc()?.gesichter || []).map((g, i) => ({ ...g, id: g.id || 'g' + i, nr: i + 1 })), ...(serie?.hand || [])];
  const mitte = (g) => ({ x: g.box.x + g.box.b / 2, y: g.box.y + g.box.h / 2 });
  async function imCache(id) { try { const st = await app.ki.rufe('status', {}); return !!st?.ids?.[id]?.imCache; } catch { return false; } }
  async function frageModell(ids, text) {
    const M = await import('./modelle.js');
    return new Promise((ok) => { let fertig = false; const h = app.blatt('Modell laden', (c) => M.modellUI(c, { ids, ki: app.ki, hinweis: text, onFertig: (g) => { if (fertig) return; fertig = true; ok(!!g); setTimeout(() => h.schliesse(), 0); } })); });
  }
  async function gesichterFinden(frage) {
    if (!(await imCache('gesicht-landmarken'))) {
      if (!frage) return false;
      if (!(await frageModell(['gesicht-landmarken'], 'Zum Finden der Gesichter und Augen wird das Modell „Gesichtspunkte“ geladen (etwa 3,6 MB, beim ersten Mal dazu die Bild-Laufzeit). Es bleibt danach auf dem Gerät und läuft auch offline.'))) return false;
    }
    status('Bestes Gesicht', 'Gesichter werden gesucht …');
    const k = await gesichtsKopie(app.quelleBitmap(), 1280), g = await app.ki.rufe('gesichter', { bild: k }, { transfer: [k] });
    if (g?.length) app.setzeGesichter(g); else ctx.meldung('Kein Gesicht gefunden – tippe ein Gesicht im Bild an.');
    if (serie) for (const b of serie.bilder) if (b.pruefung?.ok && !b.gesichter) b.gesichter = await spenderGesichter(b).catch(() => null);
    return !!g?.length;
  }
  async function spenderGesichter(b) {
    if (!(await imCache('gesicht-landmarken'))) return null;
    const k = await createImageBitmap(b.klein); return app.ki.rufe('gesichter', { bild: k }, { transfer: [k] });
  }

  // ---------------------------------------------------------------- Serie laden und prüfen
  async function hauptGrau() {
    const bmp = app.quelleBitmap(), s = 256 / Math.max(bmp.width, bmp.height), c = leinwand(Math.max(1, Math.round(bmp.width * s)), Math.max(1, Math.round(bmp.height * s)));
    const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, c.width, c.height);
    return S.grau(pixel(c), 256);
  }
  async function zeitVon(blob) { try { return S.zeitAus(new Uint8Array(await blob.slice(0, 131072).arrayBuffer())); } catch { return null; } }
  async function ladeSerie(dateien) {
    const d = doc(); if (!d || !dateien.length) return;
    if (!serie || serie.docId !== d.id) { serie = { docId: d.id, bilder: [], hand: [], aktiv: null, varianten: new Map() }; SERIEN.set(d.id, serie); }
    const frei = S.GRENZEN.maxBilder - 1 - serie.bilder.length;
    if (dateien.length > frei) ctx.meldung(`Höchstens ${S.GRENZEN.maxBilder} Fotos je Serie – die ersten ${Math.max(0, frei)} werden genommen.`);
    arbeitet = true; baue();
    try {
      if (!serie.haupt) { const orig = await app.raster.hole(d.quelle.rasterId).catch(() => null); serie.haupt = { grau: await hauptGrau(), zeit: orig instanceof Blob ? await zeitVon(orig) : null }; }
      const neu = [];
      for (const f of dateien.slice(0, Math.max(0, frei))) {
        const b = { nr: serie.bilder.length + 2, name: f.name || 'Foto', datei: f, pruefung: null, laeuft: true };
        serie.bilder.push(b); neu.push(b); baue();
        try {
          const voll = await app.dekodiere(f); b.b = voll.width; b.h = voll.height;
          const s = Math.min(1, 1280 / Math.max(b.b, b.h)), kb = Math.max(1, Math.round(b.b * s)), kh = Math.max(1, Math.round(b.h * s)), c = leinwand(kb, kh), x = c.getContext('2d', { willReadFrequently: true });
          x.imageSmoothingQuality = 'high'; x.drawImage(voll, 0, 0, kb, kh); voll.close?.();   // volle Auflösung sofort wieder freigeben (Speicher)
          b.klein = c; b.grau = S.grau(pixel(c), 256); b.zeit = await zeitVon(f);
        } catch (e) { b.pruefung = { ok: false, grund: 'nicht lesbar' }; b.laeuft = false; console.warn('Serie', e); }
      }
      const offen = neu.filter((b) => b.grau);
      if (offen.length) {
        const kaesten = gesichter().map((g) => g.box);
        const r = await app.rechnen.rufe('serie-pruefen', { haupt: serie.haupt.grau, bilder: offen.map((b) => b.grau), kaesten, zeitHaupt: serie.haupt.zeit, zeiten: offen.map((b) => b.zeit) });
        offen.forEach((b, i) => { b.pruefung = r[i]; b.laeuft = false; });
      }
      for (const b of neu) { b.laeuft = false; if (b.pruefung?.ok) b.gesichter = await spenderGesichter(b).catch(() => null); }
      serie.varianten.clear();
      const ok = serie.bilder.filter((b) => b.pruefung?.ok).length, nein = serie.bilder.length - ok;
      ctx.meldung(ok ? `${ok} Foto${ok > 1 ? 's' : ''} passt zur Serie${nein ? ` · ${nein} nicht` : ''} – jetzt ein Gesicht antippen` : 'Keins der Fotos gehört zu dieser Serie – Gründe stehen unter den Kacheln.');
      if (!gesichter().length && ok) gesichterFinden(false).catch(() => {});
    } catch (e) { ctx.fehler(e); } finally { arbeitet = false; baue(); }
  }

  // ---------------------------------------------------------------- Varianten eines Gesichts
  const pxA = (B, H) => [B, 0, -0.5, 0, H, -0.5], normA = (B, H) => [1 / B, 0, 0.5 / B, 0, 1 / H, 0.5 / H];
  /** Spender-Pixel (volle Auflösung des Serienbildes) → Haupt-Pixel (Quelle). */
  function spenderZuHaupt(b, g) {
    const d = doc(), B = d.quelle.b, H = d.quelle.h;
    const dg = b.spender?.[g.id] ?? null;
    if (dg) { const a = S.ausrichtungAusPunkten(dg, b.b, b.h, g, B, H); if (a && a.p) return { p: a.p, art: 'punkte', rest: a.rest }; }
    const qInv = S.invertiereA(b.pruefung.q);   // normiert Serienbild → normiert Haupt
    return { p: S.verketteA(pxA(B, H), S.verketteA(qInv, normA(b.b, b.h))), art: 'serie' };
  }
  /** Gesicht g im Serienbild: eigenes erkanntes Gesicht (nah an der abgebildeten Stelle) oder die abgebildete Stelle. */
  function spenderGesicht(b, g) {
    const m = mitte(g), [u, v] = S.wendeA(b.pruefung.q, m.x, m.y);
    b.spender ||= {}; b.spender[g.id] = null;
    if (b.gesichter?.length) {
      let best = null, bd = Infinity; for (const x of b.gesichter) { const c = mitte(x), dd = Math.hypot(c.x - u, (c.y - v) * (b.h / b.b)); if (dd < bd) { bd = dd; best = x; } }
      if (best && bd < 0.6 * g.box.b) b.spender[g.id] = best;
    }
    return { u, v, eigen: b.spender[g.id] };
  }
  /** Augenpunkte eines Gesichts im Serienbild (Pixel des kleinen Bildes): eigene Punkte, sonst die abgebildeten des Hauptbildes. */
  function spenderAugen(b, g) {
    const d = doc(), sp = b.spender?.[g.id], kb = b.klein.width, kh = b.klein.height;
    if (sp) return S.augen(sp, kb, kh);
    const a = S.augen(g, d.quelle.b, d.quelle.h); if (!a) return null;
    return a.map(([x, y]) => { const [u, v] = S.wendeA(b.pruefung.q, x / d.quelle.b, y / d.quelle.h); return [u * kb, v * kh]; });
  }
  /** Kachel (rund) eines Gesichts aus einem Bild (kleine Fassung) + Augen-Kontrast für die Bewertung ohne Modell. */
  function gesichtsKachel(bild, bb, bh, cx, cy, r, augenPx) {
    const k = 112, c = d0.createElement('canvas'); c.width = k; c.height = k; const x = c.getContext('2d', { willReadFrequently: true });
    const s = r * 2.3; x.imageSmoothingQuality = 'high'; x.drawImage(bild, cx - s / 2, cy - s / 2, s, s, 0, 0, k, k);
    let kontrast = null;
    if (augenPx) { const z = 2.6 * r, sk = Math.min(1, 320 / z), zw = Math.max(8, Math.round(z * sk)), cz = leinwand(zw, zw), zx = cz.getContext('2d', { willReadFrequently: true });
      zx.drawImage(bild, cx - z / 2, cy - z / 2, z, z, 0, 0, zw, zw); kontrast = S.augenKontrast(pixel(cz), augenPx.map(([ax, ay]) => [(ax - (cx - z / 2)) * sk, (ay - (cy - z / 2)) * sk])); }
    return { canvas: c, kontrast };
  }
  async function varianten(g) {
    if (serie.varianten.has(g.id)) return serie.varianten.get(g.id);
    const d = doc(), B = d.quelle.b, H = d.quelle.h, m = mitte(g), r = Math.max(g.box.b * B, g.box.h * H) / 2;
    // Original aus dem Hauptbild (1280er Kopie für vergleichbare Auflösung)
    const hk = serie.hauptKlein || (serie.hauptKlein = await gesichtsKopie(app.quelleBitmap(), 1280)), sh = hk.width / B;
    const aO = S.augen(g, B, H)?.map(([x, y]) => [x * sh, y * sh]);
    const o = gesichtsKachel(hk, hk.width, hk.height, m.x * hk.width, m.y * hk.height, r * sh, aO);
    const liste = [{ original: true, nr: 1, canvas: o.canvas, wert: { ear: S.ear(g, B, H), kontrast: o.kontrast, gieren: S.gieren(g, B, H) } }];
    for (const b of serie.bilder) {
      if (!b.pruefung?.ok) { liste.push({ nr: b.nr, b, gesperrt: b.pruefung?.grund || 'nicht geprüft' }); continue; }
      const sp = spenderGesicht(b, g), kb = b.klein.width, kh = b.klein.height, rs = r * (kb / b.b) * Math.sqrt(Math.abs(b.pruefung.q[0] * b.pruefung.q[4] - b.pruefung.q[1] * b.pruefung.q[3])) * (b.b / B);
      const cx = (sp.eigen ? mitte(sp.eigen).x : sp.u) * kb, cy = (sp.eigen ? mitte(sp.eigen).y : sp.v) * kh, aS = spenderAugen(b, g);
      const k = gesichtsKachel(b.klein, kb, kh, cx, cy, rs, aS);
      let gesperrt = null;
      if (sp.eigen && g.landmarken && sp.eigen.landmarken) { const gz = S.gieren(g, B, H), gs = S.gieren(sp.eigen, kb, kh); if (gz != null && gs != null && Math.abs(gz - gs) > 12) gesperrt = 'Kopf zu anders gedreht'; }
      liste.push({ nr: b.nr, b, canvas: k.canvas, gesperrt, wert: { ear: sp.eigen && g.landmarken ? S.ear(sp.eigen, kb, kh) : null, kontrast: k.kontrast, gieren: sp.eigen ? S.gieren(sp.eigen, kb, kh) : null } });
    }
    // Bewertung je Person über die Serie (EAR nur, wenn alle Gesichtspunkte haben – sonst Augen-Kontrast)
    const nutzbar = liste.filter((v) => !v.gesperrt), alleEar = nutzbar.every((v) => v.wert?.ear);
    const bw = S.bewerteVarianten(nutzbar.map((v) => ({ ear: alleEar ? v.wert.ear : null, kontrast: alleEar ? null : v.wert.kontrast, gieren: v.wert.gieren })));
    nutzbar.forEach((v, i) => { v.bewertung = bw[i]; });
    const orig = liste[0], beste = nutzbar.filter((v) => !v.original).sort((p, q) => q.bewertung.punkte - p.bewertung.punkte)[0];
    if (beste && beste.bewertung.punkte >= orig.bewertung.punkte + 6) beste.beste = true;
    serie.varianten.set(g.id, liste); return liste;
  }
  const verbesserbar = (g) => { const l = serie?.varianten.get(g.id); return !!l && !!l[0].bewertung?.marke && l.some((v) => v.beste); };

  // ---------------------------------------------------------------- Tausch
  const schrittVon = (gid) => (doc()?.schritte || []).find((s) => s.art === ART.SERIE && s.params?.gesicht === gid) || null;
  async function stufeBereit() {
    const E = await import('./entfernen.js'); app.pipeline.registriereStufen(S.STUFEN); E.setzeFlickenLader((id) => app.raster.hole(id), () => app.neuZeichnen()); return E;
  }
  /** Prüft (falls das Modell „Gesichts-Merkmale“ schon im Cache liegt), ob Spender und Ziel dieselbe Person sind. → null | Grund */
  async function identitaet(g, v) {
    try {
      if (!(await imCache('merkmal'))) return null;
      const H = await import('./hoch.js'), d = doc(), sp = v.b.spender?.[g.id]; if (!g.punkte5 || !sp?.punkte5) return null;
      if (g.augenAbstandPx && g.augenAbstandPx < IDENTITAET.mindestAugenPx) return null;
      const a = await H.gesichtsMerkmal(app.ki, serie.hauptKlein || app.quelleBitmap(), g), b = await H.gesichtsMerkmal(app.ki, await createImageBitmap(v.b.klein), sp);
      const k = H.vergleiche(a, b); v.identitaet = +k.toFixed(3);
      return k < IDENTITAET.schwelle ? 'andere Person' : null;
    } catch (e) { console.warn('Identität', e); return null; }
    finally { void doc; }
  }
  async function rechneTausch(g, v, bereich) {
    const d = doc(), B = d.quelle.b, H = d.quelle.h, bmp = app.quelleBitmap(), m = mitte(g), r = Math.max(g.box.b * B, g.box.h * H) / 2;
    const sw = Math.min(B, Math.round(r * 2.7)), shh = Math.min(H, Math.round(r * 2.7)), sx = kl(Math.round(m.x * B - sw / 2), 0, B - sw), sy = kl(Math.round(m.y * H - shh / 2), 0, H - shh);
    const K = Math.min(1, 768 / Math.max(sw, shh)), kb = Math.max(8, Math.round(sw * K)), kh = Math.max(8, Math.round(shh * K));
    const cz = leinwand(kb, kh), zx = cz.getContext('2d', { willReadFrequently: true }); zx.imageSmoothingQuality = 'high'; zx.drawImage(bmp, sx, sy, sw, shh, 0, 0, kb, kh);
    const ziel = pixel(cz);
    // Spender: volle Auflösung kurz dekodieren, mit der Ausrichtung in den Ausschnitt zeichnen, sofort freigeben
    const M = spenderZuHaupt(v.b, g), C = [K, 0, -sx * K, 0, K, -sy * K]; let quelle = null, skal = 1;
    try { quelle = await app.dekodiere(v.b.datei); } catch { quelle = v.b.klein; skal = v.b.b / v.b.klein.width; }
    const A = S.verketteA(C, S.verketteA(M.p, [skal, 0, 0, 0, skal, 0]));
    const cs = leinwand(kb, kh), sxx = cs.getContext('2d', { willReadFrequently: true }); sxx.imageSmoothingQuality = 'high';
    sxx.setTransform(A[0], A[3], A[1], A[4], A[2], A[5]); sxx.drawImage(quelle, 0, 0); sxx.setTransform(1, 0, 0, 1, 0, 0);
    if (quelle !== v.b.klein) quelle.close?.();
    const spender = pixel(cs);
    // Lücken (Spender reicht nicht bis an den Rand des Ausschnitts) mit dem Ziel füllen
    for (let i = 3; i < spender.daten.length; i += 4) if (spender.daten[i] < 250) { for (let c = 1; c <= 3; c++) spender.daten[i - c] = ziel.daten[i - c]; spender.daten[i] = 255; }
    const umr = (x, y) => [(x - sx) * K, (y - sy) * K];
    const form = S.bereichForm(g, B, H, umr, bereich), suchForm = S.bereichForm(g, B, H, umr, 'gesicht'), augenZiel = S.augen(g, B, H)?.map(([x, y]) => umr(x, y)) || null;
    const zd = { b: ziel.b, h: ziel.h, daten: new Uint8ClampedArray(ziel.daten) }, sd = { b: spender.b, h: spender.h, daten: new Uint8ClampedArray(spender.daten) };
    const t0 = performance.now();
    const r2 = await app.rechnen.rufe('serie-tausch', { ziel: zd, spender: sd, form, suchForm, uebergang: MERK.uebergang / 100, augenZiel }, { transfer: [zd.daten.buffer, sd.daten.buffer] });
    return { ...r2, px: { x: sx, y: sy, b: sw, h: shh }, ausrichtung: M.art, ms: Math.round(performance.now() - t0) };
  }
  /** Einen Tausch rechnen, prüfen, als Schritt anlegen. → Schritt | null (mit Meldung) */
  async function tauschSchritt(g, v) {
    const auto = MERK.bereich === 'auto', nurAugen = !!v.bewertung && v.bewertung.augen != null && (serie.varianten.get(g.id)?.[0]?.bewertung?.marke === 'Augen zu');
    const kannAugen = !!S.augen(g, doc().quelle.b, doc().quelle.h);
    const versuche = auto ? (nurAugen && kannAugen ? ['augen', 'gesicht'] : kannAugen ? ['gesicht', 'augen'] : ['gesicht']) : [MERK.bereich === 'augen' && !kannAugen ? 'gesicht' : MERK.bereich];
    const id = await identitaet(g, v); if (id) { ctx.meldung(`Dieses Gesicht passt nicht: ${id} – getauscht wird nur dieselbe Person.`); return null; }
    let r = null, bereich = null;
    for (const b of versuche) { r = await rechneTausch(g, v, b); bereich = b; if (r.pruefung.ok) break; }
    if (!r.pruefung.ok) { ctx.meldung(`Dieses Gesicht passt nicht sauber: ${r.pruefung.gruende[0] || 'Prüfung nicht bestanden'} – nichts geändert.`); return null; }
    const E = await stufeBereit(), rasterId = await app.raster.lege(r.flicken, 'flicken'); E.merkeFlicken(rasterId, r.flicken);
    const d = doc(), f = { id: neueId('flicken'), art: 'serie', px: r.px, rasterId, maskeId: null, verfahren: r.ausrichtung === 'punkte' ? 'serie-punkte' : 'serie-lage', erstellt: Date.now(), quelle: { b: d.quelle.b, h: d.quelle.h } };
    const s = neuerSchritt(ART.SERIE, { flicken: f, gesicht: g.id, spender: { foto: v.nr, name: v.b.name }, bereich, uebergang: MERK.uebergang, pruefung: { ...r.pruefung, ms: r.ms, ausrichtung: r.ausrichtung, identitaet: v.identitaet ?? null } },
      { flickenId: f.id, name: `Bestes Gesicht – Person ${g.nr || 1} aus Foto ${v.nr}` });
    return s;
  }
  function legeSchritte(neu, name) {
    const ids = new Set(neu.map((s) => s.params.gesicht));
    app.aendere((dd) => { dd.schritte = [...dd.schritte.filter((s) => !(s.art === ART.SERIE && ids.has(s.params?.gesicht))), ...neu]; return dd; }, { name });
  }
  async function waehle(g, v) {
    if (arbeitet) { ctx.meldung('Einen Moment – es wird noch gerechnet.'); return; }
    if (v.original) { const s = schrittVon(g.id); if (s) app.aendere((dd) => { dd.schritte = dd.schritte.filter((x) => x.id !== s.id); return dd; }, { name: `Bestes Gesicht – Person ${g.nr || 1}: Original` }); baue(); return; }
    if (v.gesperrt) { ctx.meldung(`Foto ${v.nr}: ${v.gesperrt}`); return; }
    arbeitet = true; v.laeuft = true; baue(); status('Bestes Gesicht', `Person ${g.nr || 1} – aus Foto ${v.nr} wird eingesetzt …`);
    try { const s = await tauschSchritt(g, v); if (s) { legeSchritte([s], s.name); ctx.meldung(`Person ${g.nr || 1}: Gesicht aus Foto ${v.nr}`); } }
    catch (e) { ctx.fehler(e); } finally { v.laeuft = false; arbeitet = false; baue(); }
  }
  async function alleVerbessern() {
    if (arbeitet) return; arbeitet = true; baue();
    try {
      const neu = [];
      for (const g of gesichter()) { const l = await varianten(g), b = l.find((v) => v.beste); if (!b || !l[0].bewertung?.marke) continue;
        status('Bestes Gesicht', `Person ${g.nr || 1} wird verbessert …`); const s = await tauschSchritt(g, b); if (s) neu.push(s); }
      if (neu.length) { legeSchritte(neu, `Bestes Gesicht – ${neu.length} ${neu.length > 1 ? 'Gesichter' : 'Gesicht'}`); ctx.meldung(`${neu.length} ${neu.length > 1 ? 'Gesichter' : 'Gesicht'} verbessert – ein Rückgängig nimmt alles zurück`); }
      else ctx.meldung('Nichts zu verbessern – alle Gesichter sind schon die besten der Serie.');
    } catch (e) { ctx.fehler(e); } finally { arbeitet = false; baue(); }
  }

  // ---------------------------------------------------------------- Bildfläche: Ringe und Antippen
  function ringeZeichnen() {
    const d = doc(); ringe.innerHTML = ''; if (!d || !serie || !serie.bilder.some((b) => b.pruefung?.ok)) return;
    const an = app.ansicht(), q = d.quelle;
    for (const g of gesichter()) {
      const a = quelleZuBildschirm({ x: g.box.x, y: g.box.y }, an, d.geometrie, q.b, q.h), e = quelleZuBildschirm({ x: g.box.x + g.box.b, y: g.box.y + g.box.h }, an, d.geometrie, q.b, q.h);
      const cx = (a.x + e.x) / 2, cy = (a.y + e.y) / 2, gr = Math.max(44, Math.max(Math.abs(e.x - a.x), Math.abs(e.y - a.y)) * 1.05);
      const l = serie.varianten.get(g.id), marke = l?.[0]?.bewertung?.marke || '', getauscht = !!schrittVon(g.id), art = getauscht ? 'fertig' : marke ? 'besser' : l ? 'gut' : 'offen';
      const b = d0.createElement('button'); b.type = 'button'; b.className = 'se-ring'; b.dataset.g = g.id; b.dataset.art = art; b.setAttribute('aria-pressed', String(serie.aktiv === g.id));
      b.setAttribute('aria-label', `Person ${g.nr || 1}${marke ? ': ' + marke : ''}`);
      b.style.cssText = `left:${Math.round(cx - gr / 2)}px;top:${Math.round(cy - gr / 2)}px;width:${Math.round(gr)}px;height:${Math.round(gr)}px`;
      b.innerHTML = `<span>${getauscht ? 'getauscht' : marke || `Person ${g.nr || 1}`}</span>`;
      ringe.appendChild(b);
    }
  }
  ringe.addEventListener('pointerdown', (e) => { if (e.target.closest('.se-ring')) e.stopPropagation(); });
  ringe.addEventListener('click', (e) => { const b = e.target.closest('.se-ring'); if (!b) return; e.stopPropagation(); waehleGesicht(b.dataset.g); });
  aus.push(app.on('gerendert', () => { if (serie) ringeZeichnen(); }));
  aus.push(app.on('gesichter', () => { if (serie) { serie.varianten.clear(); baue(); } }));
  async function waehleGesicht(id) {
    const g = gesichter().find((x) => x.id === id); if (!g || !serie) return;
    serie.aktiv = id; baue();
    try { await varianten(g); } catch (e) { ctx.fehler(e); } baue();
  }
  aus.push(app.on('tipp', (p) => {
    if (!serie || !serie.bilder.some((b) => b.pruefung?.ok) || arbeitet) return;
    const d = doc(), asp = d.quelle.h / d.quelle.b;
    const treffer = gesichter().find((g) => p.x >= g.box.x - g.box.b * 0.15 && p.x <= g.box.x + g.box.b * 1.15 && p.y >= g.box.y - g.box.h * 0.15 && p.y <= g.box.y + g.box.h * 1.15);
    if (treffer) { waehleGesicht(treffer.id); return; }
    if ((d.gesichter || []).length) { ctx.meldung('Dort ist kein erkanntes Gesicht – tippe auf einen Ring.'); return; }
    // Ohne Modell: Gesicht von Hand (Kreis); Größe über den Regler
    const r = 0.08, g = { id: 'hand-' + Date.now().toString(36), nr: (serie.hand.length || 0) + 1, hand: true, box: { x: p.x - r * 0.8 * asp, y: p.y - r * 0.875, b: r * 1.6 * asp, h: r * 1.75 } };
    serie.hand.push(g); waehleGesicht(g.id);
  }));

  // ---------------------------------------------------------------- Oberfläche
  function filmstreifen() {
    const kachel = (b) => { const st = b.laeuft ? 'laeuft' : b.pruefung?.ok ? 'ok' : 'nein';
      return `<li class="se-kachel" data-st="${st}"><span class="se-bild">${b.klein ? `<canvas data-nr="${b.nr}" width="56" height="56"></canvas>` : ''}<i>${st === 'ok' ? ICON.haken : st === 'nein' ? ICON.weg : ''}</i></span><small>${st === 'laeuft' ? 'prüfe …' : st === 'ok' ? `Foto ${b.nr}` : esc(b.pruefung?.grund || '')}</small></li>`; };
    return `<ol class="se-film" aria-label="Fotos der Serie"><li class="se-kachel" data-st="haupt"><span class="se-bild"><canvas data-nr="1" width="56" height="56"></canvas></span><small>Dieses Foto</small></li>${serie.bilder.map(kachel).join('')}
      <li class="se-kachel se-mehr"><button type="button" data-a="dazu" aria-label="Weitere Fotos der Serie wählen">${ICON.fotos}</button><small>dazu</small></li></ol>`;
  }
  function kachelnMalen() {
    for (const c of el.querySelectorAll('canvas[data-nr]')) {
      const nr = Number(c.dataset.nr), q = nr === 1 ? app.quelleBitmap() : serie.bilder.find((b) => b.nr === nr)?.klein; if (!q) continue;
      const w = q.width, h = q.height, s = Math.max(56 / w, 56 / h), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(q, (56 - w * s) / 2, (56 - h * s) / 2, w * s, h * s);
    }
  }
  function variantenLeiste(g) {
    const l = serie.varianten.get(g.id); if (!l) return '<p class="se-leise">Varianten werden gesucht …</p>';
    const jetzt = schrittVon(g.id)?.params?.spender?.foto || 1;
    return `<div class="se-varianten" role="listbox" aria-label="Varianten von Person ${g.nr || 1}">${l.map((v, i) => {
      const bw = v.bewertung, sym = bw?.augen == null ? '' : bw.marke === 'Augen zu' ? ICON.augeZu : ICON.auge;
      return `<button type="button" class="se-var" data-v="${i}" role="option" aria-selected="${v.nr === jetzt}" data-beste="${!!v.beste}" ${v.gesperrt ? 'data-gesperrt="1"' : ''} aria-label="${v.original ? 'Original' : `Foto ${v.nr}`}${bw?.marke ? ': ' + bw.marke : ''}${v.beste ? ' (beste)' : ''}${v.gesperrt ? ': ' + esc(v.gesperrt) : ''}">
        <span class="se-rund">${v.canvas ? '' : ICON.weg}${v.laeuft ? '<em class="se-dreh"></em>' : ''}${v.beste ? `<b class="se-stern">${ICON.stern}</b>` : ''}</span><small>${sym}${v.original ? 'Original' : `Foto ${v.nr}`}</small></button>`; }).join('')}</div>`;
  }
  function baue() {
    const d = doc(); el.innerHTML = ''; if (!d) return;
    if (!serie || serie.docId !== d.id) serie = SERIEN.get(d.id) || null;
    // a) noch keine Serie
    if (!serie || !serie.bilder.length) {
      status('Retusche', 'Bestes Gesicht aus der Serie');
      el.innerHTML = `<div class="se-leer">${BILD_LEER}<p>Augen zu oder weggeschaut? Wähle 2–${S.GRENZEN.maxBilder - 1} weitere Fotos derselben Aufnahme, kurz nacheinander gemacht. Dann ein Gesicht antippen – die App nimmt es aus dem besten Foto.</p>
        <button type="button" class="haupt breit" data-a="dazu">${ICON.fotos}<span>Fotos der Serie wählen</span></button>
        <button type="button" class="se-warum" data-a="warum" aria-expanded="${warum}">${ICON.info}<span>Nur innerhalb einer Serie – warum?</span></button>${warum ? `<p class="se-leise">${esc(WARUM)}</p><p class="se-leise">${esc(GRENZEN_TEXT)}</p>` : ''}</div>`;
      ringeZeichnen(); return;
    }
    const ok = serie.bilder.filter((b) => b.pruefung?.ok).length, gs = gesichter(), g = gs.find((x) => x.id === serie.aktiv) || null;
    const box = (cls, html) => { const x = d0.createElement('div'); x.className = cls; x.innerHTML = html; el.appendChild(x); return x; };
    box('se-kopf', filmstreifen()); kachelnMalen();
    if (!ok) { box('se-hinweis', `<p>Keins der Fotos gehört zu dieser Serie. Gründe stehen unter den Kacheln. Nur Fotos derselben Aufnahme lassen sich verwenden.</p><button type="button" class="se-warum" data-a="warum">${ICON.info}<span>Warum?</span></button>${warum ? `<p class="se-leise">${esc(WARUM)}</p>` : ''}`); status('Bestes Gesicht', 'Keine passenden Fotos'); ringeZeichnen(); return; }
    const zeitT = serie.haupt?.zeit ? '' : ' Aufnahmezeit nicht lesbar – geprüft nach Bildinhalt.';
    if (!g) {
      const n = gs.filter(verbesserbar).length;
      status('Bestes Gesicht', gs.length ? 'Gesicht antippen' : 'Gesicht im Bild antippen');
      box('se-hinweis', gs.length ? `<p><b>Tippe ein Gesicht an</b> – die Ringe zeigen, wo die App Gesichter kennt.${esc(zeitT)}</p>` : `<p><b>Tippe im Bild auf ein Gesicht.</b> Die App nimmt dieselbe Stelle aus den anderen Fotos und richtet sie aus.${esc(zeitT)}</p><button type="button" data-a="finden">Gesichter und Augen automatisch finden</button>`);
      if (gs.length) box('se-reihe', `<button type="button" class="haupt breit" data-a="alle" ${arbeitet ? 'disabled' : ''}>${ICON.allesBesser}<span>Alle verbessern${n ? ` (${n})` : ''}</span></button>`);
      box('se-reihe', `<button type="button" class="chip leise" data-a="vergessen">Serie vergessen</button><button type="button" class="chip leise" data-a="warum">${ICON.info}<span>Nur Serie – warum?</span></button>`);
      if (warum) box('se-leise', esc(WARUM));
      ringeZeichnen(); bewerteImHintergrund(); return;
    }
    // c) Gesicht gewählt: Varianten
    const s = schrittVon(g.id);
    status('Du bearbeitest', `Person ${g.nr || 1}${s ? ` – aus Foto ${s.params.spender.foto}` : ' – Original'}`);
    box('se-kopf2', `<button type="button" class="chip leise" data-a="zurueck">Alle Gesichter</button><span class="se-was">Person ${g.nr || 1}${g.hand ? ' · von Hand' : ''}</span>`);
    box('se-wahl', variantenLeiste(g));
    for (const [i, v] of (serie.varianten.get(g.id) || []).entries()) { const sp = el.querySelector(`[data-v="${i}"] .se-rund`); if (sp && v.canvas) { const c = d0.createElement('canvas'); c.width = 112; c.height = 112; c.getContext('2d').drawImage(v.canvas, 0, 0); sp.prepend(c); } }
    box('se-leise', g.hand ? 'Ohne Gesichtspunkte: die App nimmt den Kreis aus den anderen Fotos und richtet ihn am Kopfumriss aus.' : (g.landmarken ? 'Ausgerichtet an Stirn, Nase, Wangen und Augenwinkeln – Lider und Mund bleiben frei.' : 'Ausgerichtet nach der Lage im Bild und dem Kopfumriss. Person nach Lage im Bild zugeordnet.'));
    // Feiner (aufklappbar)
    const f = box('se-feiner', `<details ${MERK.offen ? 'open' : ''}><summary>Feiner</summary><div class="se-seg" role="group" aria-label="Bereich">${[['auto', 'Automatisch'], ['augen', 'Augen'], ['gesicht', 'Gesicht']].map(([k, t]) => `<button type="button" data-bereich="${k}" aria-pressed="${MERK.bereich === k}" ${k === 'augen' && !S.augen(g, doc().quelle.b, doc().quelle.h) ? 'disabled' : ''}>${t}</button>`).join('')}</div><div class="se-regler"></div></details>`);
    f.querySelector('details').addEventListener('toggle', (e) => { MERK.offen = e.target.open; });
    const rb = f.querySelector('.se-regler');
    reglerZeile(rb, { id: 'uebergang', titel: 'Übergang', min: 0, max: 100, standard: 50, einheit: '%' }, MERK.uebergang, (_, w, phase) => { MERK.uebergang = w; if (phase === 'ende') neuRechnen(g); });
    if (g.hand) reglerZeile(rb, { id: 'groesse', titel: 'Größe des Kreises', min: 4, max: 30, standard: 8, einheit: '%' }, Math.round(g.box.h / 1.75 * 100), (_, w, phase) => {
      const c = mitte(g), asp = doc().quelle.h / doc().quelle.b, r = w / 100; g.box = { x: c.x - r * 0.8 * asp, y: c.y - r * 0.875, b: r * 1.6 * asp, h: r * 1.75 }; ringeZeichnen();
      if (phase === 'ende') { serie.varianten.delete(g.id); waehleGesicht(g.id); } });
    box('se-reihe', `<button type="button" class="chip leise" data-a="warum">${ICON.info}<span>Nur Serie – warum?</span></button>`);
    if (warum) box('se-leise', esc(WARUM));
    ringeZeichnen();
  }
  /** Bewertung aller Gesichter im Hintergrund (Ringe: „Augen zu“ usw.). */
  let bewertet = false;
  async function bewerteImHintergrund() {
    if (bewertet || !serie) return; bewertet = true;
    for (const g of gesichter()) { if (!serie.varianten.has(g.id)) { try { await varianten(g); } catch (e) { console.warn(e); } } }
    bewertet = false; if (!serie.aktiv) { const v = el.querySelector('[data-a="alle"] span'); if (v) { const n = gesichter().filter(verbesserbar).length; v.textContent = `Alle verbessern${n ? ` (${n})` : ''}`; } ringeZeichnen(); }
  }
  async function neuRechnen(g) { const s = schrittVon(g.id); if (!s) return; const v = serie.varianten.get(g.id)?.find((x) => x.nr === s.params.spender.foto); if (v) await waehle(g, v); }
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a, v = e.target.closest('[data-v]'), br = e.target.closest('[data-bereich]');
    if (v) { const g = gesichter().find((x) => x.id === serie?.aktiv), l = g && serie.varianten.get(g.id); if (l) waehle(g, l[Number(v.dataset.v)]); return; }
    if (br) { MERK.bereich = br.dataset.bereich; const g = gesichter().find((x) => x.id === serie?.aktiv); baue(); if (g) neuRechnen(g); return; }
    if (a === 'dazu') datei.click();
    else if (a === 'warum') { warum = !warum; baue(); }
    else if (a === 'finden') gesichterFinden(true).then(() => baue()).catch(ctx.fehler);
    else if (a === 'alle') alleVerbessern();
    else if (a === 'zurueck') { serie.aktiv = null; baue(); }
    else if (a === 'vergessen') { SERIEN.delete(doc()?.id); for (const b of serie?.bilder || []) b.klein = null; serie = null; baue(); ctx.meldung('Serie vergessen – getauschte Gesichter bleiben im Bild.'); }
  });
  datei.addEventListener('change', () => { const f = [...datei.files]; datei.value = ''; if (f.length) ladeSerie(f).catch(ctx.fehler); });
  aus.push(app.on('zustand', () => { if (serie && !arbeitet) ringeZeichnen(); }));
  baue();
  return { zerstoere() { for (const f of aus.splice(0)) try { f(); } catch (e) { console.warn(e); } el.remove(); }, _serie: () => serie, _lade: ladeSerie, _waehleGesicht: waehleGesicht, _waehle: (i) => { const g = gesichter().find((x) => x.id === serie?.aktiv); const l = g && serie.varianten.get(g.id); return l ? waehle(g, l[i]) : null; }, _alle: alleVerbessern };
}
