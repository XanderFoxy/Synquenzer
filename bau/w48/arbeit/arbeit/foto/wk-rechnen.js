// Bildwerk – Rechen-Worker (Agent C). Nachrichten FEST (ARCH.md §5).
import { bediene } from './rpc.js';
import { VERSION } from './typen.js';
import * as analyse from './analyse.js';
import * as zuschnitt from './zuschnitt.js';
// INTEGRATION (Ladezeit): Auswahl/Entfernen/Hoch erst beim ersten Auftrag laden (Start ohne ~150 KB Modul-Code)
const maskenM = () => import('./masken.js'), kontextFehlt = () => Object.assign(new Error('Masken-Kontext fehlt'), { code: 'kontext' });
const serieM = () => import('./serie.js'), auswahlM = () => import('./auswahl.js'), entfernenM = () => import('./entfernen.js'), hochM = () => import('./hoch.js'), laborM = () => import('./labor.js');

bediene(self, {
  async hallo() { return { version: VERSION, worker: 'rechnen' }; },
  // INTEGRATION: Ränder (falls nicht mitgegeben) hier rechnen und an analysiere() geben (schwarze Balken verfälschen sonst WB/Schwarzpunkt);
  // quelle {b,h} für Megapixel/Rausch-Hochrechnung. Ergebnis enthält zusätzlich `raender`.
  async analyse({ bild, gesichter, haut, raender, quelle }) {
    let r = raender; if (r === undefined) { try { r = zuschnitt.erkenneRaender(bild); } catch { r = null; } }
    const rOk = r && r.sicherheit > 0.5 && r.rechteck && (r.rechteck.b < 0.995 || r.rechteck.h < 0.995) ? r : null;
    const a = analyse.analysiere(bild, { gesichter, haut, raender: rOk, quelle });
    return { analyse: a, detailkarte: analyse.detailKarte(bild, { haut, gesichter }), raender: r };
  },
  async raender({ bild }) { return zuschnitt.erkenneRaender(bild); },
  async histogramm({ bild, maske }) { return analyse.histogramme(bild, { maske }); },
  async 'maske-verfeinern'({ maske, fuehrung, opts }) { return (await auswahlM()).verfeinereKante(maske, fuehrung, opts); },
  async 'maske-weich'(d) { return (await auswahlM()).weichzeichnen(d.maske, d.radius); },
  async 'maske-bauen'(d) { return (await auswahlM()).baueMaske(d.ref, { b: d.b, h: d.h, teile: d.teile || {}, fuehrung: d.fuehrung, gesichter: d.gesichter || [], klassen: d.klassen }); },
  async magisch({ bild, punkt, toleranz }) { return (await auswahlM()).magischerBereich(bild, punkt, { toleranz }); },
  async flickensuche({ bild, maske, opts }) { return (await entfernenM()).flickenSuche(bild, maske, opts); },
  async einblenden({ original, gefuellt, maske, opts }) { return (await entfernenM()).einblenden(original, gefuellt, maske, opts); },
  async 'hoch-klassisch'({ kachel, faktor }) { return (await hochM()).hochskaliereKlassisch(kachel, faktor); },
  // 0.6 Labor: Energie je Schärfe-Band (Ausschnitt in Quell-Auflösung) und Grenze „nur zusammenhängend“ für Bereiche
  async 'labor-energie'({ bild, sigmaL, kurzQuelle }) {
    const L = await laborM(); let px = bild;
    if (typeof ImageBitmap !== 'undefined' && bild instanceof ImageBitmap) {
      const c = new OffscreenCanvas(bild.width, bild.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(bild, 0, 0);
      px = { b: bild.width, h: bild.height, daten: x.getImageData(0, 0, bild.width, bild.height).data }; bild.close?.();
    }
    return L.bandEnergie(px, { sigmaL, kurzQuelle });
  },
  async 'labor-bereich'({ bild, params }) { return (await laborM()).bereichGate(bild, params); },
  // 0.9 Masken (masken.js): Kontext je Bild einmal schicken (Führungsbild 1024), danach nur noch Rezepte
  async 'masken-kontext'({ schl, fuehrung, gesichter }) { const M = await maskenM(); const c = M.kontext(schl, fuehrung, gesichter); return { b: c.b, h: c.h }; },
  async 'masken-klassen'({ schl, liste }) { const M = await maskenM(); const c = M.holeKontext(schl); if (!c) throw kontextFehlt(); M.setzeKlassen(c, liste); return { personen: M.personen(c)?.anzahl || 0 }; },
  async 'masken-bauen'({ schl, ref, b, h, teilRaster, gesichter, sichern }) {
    const M = await maskenM(); const c = M.holeKontext(schl); if (!c) throw kontextFehlt();
    if (gesichter) M.kontext(schl, null, gesichter);
    return M.baueMaskeV2(ref, c, b, h, { teilRaster: teilRaster || {}, sichern: !!sichern });
  },
  async 'masken-verfeinern'({ schl, maske, opts }) {
    const M = await maskenM(), A = await auswahlM(); const c = M.holeKontext(schl); if (!c) throw kontextFehlt();
    return A.verfeinereKante(A.skaliereMaske(maske, c.b, c.h), c.fuehrung, opts || {});
  },
  // 1.0 Bestes Gesicht aus der Serie (serie.js): Serie prüfen (Graubilder 256 px), Tausch auf dem Gesichts-Ausschnitt (≤ 768 px)
  async 'serie-pruefen'({ haupt, bilder, kaesten, zeitHaupt, zeiten }) { return (await serieM()).pruefeSerie(haupt, bilder, { kaesten, zeitHaupt, zeiten }); },
  async 'serie-tausch'(d) { return (await serieM()).tausch(d); },
  async 'masken-was'({ schl, punkt }) { const M = await maskenM(); const c = M.holeKontext(schl); if (!c) throw kontextFehlt(); return M.wasIstHier(c, punkt); },
  async 'masken-referenz'({ schl, punkt }) { const M = await maskenM(); const c = M.holeKontext(schl); if (!c) throw kontextFehlt(); return M.referenz(c, punkt); },
});
