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
- [x] Messung: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/bw-test/kunst/kunst-mess.js -> kunst-mess.json
      Licht plastisch 50: dY 1,46/255, lokal x1,10, fein x1,05 | malerisch 100: dY 4,4, lokal x1,09, fein x0,75, clip 0,1 %
      Auto-Schärfe (synth.): haare 6/textur 11 -> dY 0,19, fein x1,01 | Bereich EV+1 überall: 0,96 % an 254 gedrückt
      Vorschau 428 px bei 12 MP: Bänder fein/haare/textur nur 9/16/27 % sichtbar | Farbtondrift <=0,4° | gl.js rendereLupe vorhanden, ungenutzt
- [x] PLAN-KUNSTWERK.md geschrieben: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/foto/PLAN-KUNSTWERK.md
Nächster Schritt: FERTIG – Kurzfassung an Hauptsitzung (Handback)
