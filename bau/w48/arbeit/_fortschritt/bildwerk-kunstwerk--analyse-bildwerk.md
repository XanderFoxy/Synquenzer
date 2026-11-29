# Fortschritt: Bildwerk Kunstwerk – Analyse + Plan
- [x] Start, Fortschrittsdatei angelegt
- [x] Code gelesen: README, labor.js (Shader plastik/mehrband/bereich, autoSchaerfe, schaerfeVorschlag), modi.js (licht/schaerfe/bereiche),
      auswahl.js (kombiniere plus/minus/schnitt, hautMaske Mahalanobis, magischerBereich, auswahlUI), modelle.js (klassen 16 MB selfie_multiclass 256),
      app.js (Auto = analyse.autoSchritte), analyse.js (belichtung p50/clip, vorschlaege)
- Befunde (Kurz):
  * Licht "Automatisch": erst Stil antippen, Standard staerke 50; kein Ein-Knopf über alles (Licht+Schärfe+Bereiche) 
  * Tonwertschutz: grenzeAuf() (weich ≤0,995, ≥15 % des Werts), mitLuma() Gamut-Schutz – aber kein Histogramm-/Zonen-Ziel, kein Low/High-Key
  * Schärfe: autoSchaerfe -> moderate Werte (16–65), Vorschau zeigt feine Bänder nur angedeutet
  * Auswahl: Plus/Minus/Schnitt vorhanden (auswahlUI), aber keine Toleranz für Antippen/Farbe, keine Maskenliste/Nachbearbeiten, kein Luminanz-/Farbbereich-Verfeinern, kein „Stärke“ je Maske
  * Haut: Klassenmodell (256²) + Mahalanobis; Antippen auf Haut nimmt nur Objekt (Interactive Segmenter), nicht ganze Haut der Person
- [ ] kurze Messung (bw-test/kunst-mess.js): Wirkung staerke 50 / auto-schärfe, Clip, Farbdrift
- [ ] PLAN-KUNSTWERK.md schreiben (arbeit/foto/)
Nächster Schritt: Messskript schreiben + laufen lassen
