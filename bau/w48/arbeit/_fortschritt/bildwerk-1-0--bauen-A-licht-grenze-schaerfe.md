# Bildwerk 1.0 Schritt A – Fortschritt
Arbeitsordner: scratchpad/arbeit/foto (App). Tests: scratchpad/bw-test/plan10 (+ neu: scratchpad/bw-test/a10/)
- [x] Sicherung: scratchpad/.sicherung/foto-vor-1-0/ (alle 26 Dateien aus arbeit/foto, Stand vor 1.0)
- [x] PLAN-1-0.md gelesen, Code gelesen (gl.js FS_WAECHTER, labor.js kunst/mehrband, modi.js kunstFeld/licht/schaerfe, app.js aendere/setzeRegler/reiterNeu, regler.js zeile)
## Entwurf (Entscheidungen)
- A1 Anker gleicher Helligkeit: gl.js FS_WAECHTER + labor.js gamutOk
- grenze.js (neu, rein): tonPruefung(vor,nach) Metriken + ok; mischeDocs(A,B,t) Zahlen interpolieren; Bisektion
- app.js: generische Nachprüfung nach jeder Änderung (entprellt, nicht beim Ziehen): Probebild 256 px gegen Basis (nur Retusche-Schritte),
  verletzt -> Änderung per Bisektion zurücknehmen (ohneVerlauf) + Meldung „Grenze erreicht“; Regler (belichtung, kontrast, lichter, tiefen, weiss, schwarz): Bereich beim Start suchen, beim Ziehen am Rand stehen bleiben
- A6 Vorschläge als Schalter (kein Stapeln)
- Licht formen = Kunstwerk-Knopf umbenannt + neue D&B-Stile natuerlich/plastisch/dramatisch (Bildmaßstab-Details, Licht folgt Motiv, Haut entsättigt), Low/High-Key bleiben
- Schärfe: Bildmaßstab-Bänder struktur/kontur in mehrband, Lupe 1:1 automatisch (gl.js rendereAusschnitt, app.js Lupe)
## Stand
- nächster Schritt: A1 + grenze.js
- [x] A1 Anker (gl.js FS_WAECHTER Zeile 109 + labor.js gamutOk Zeile 323): min(q.x, cbrt(g)) statt mix(q.x,0.5,0.6)
- [x] grenze.js geschrieben (tonPruefung, bewerte, erlaubt, sucheStaerke, zwischen, zwischenSchritte, pruefArt, pruefungFuer, grenzText) – noch nicht node --check / nicht eingebunden
- (12:40 Neustart nach Unterbrechung; weiter mit: node --check grenze.js, Einbau app.js)
- 12:50 Code gelesen (app.js Auto-Modus Kunstwerk-Knopf, modi.js kunstFeld/licht/schaerfe, labor.js kunst-Shader/KUNST_STILE, regler.js zeile). Entscheidung neu: „Licht formen“ = EIGENE Schritt-Art (ART.LICHTFORM) mit eigenem Shader, neuer Knopf ganz oben im Auto-Modus; Kunstwerk bleibt unverändert (keine Regression).
## Bauplan (13:00)
1 typen.js (VERSION 1.0.0-a, ART.LICHTFORM 'lichtform', STUFE 89, STANDARD) · 2 labor.js (Shader lichtform + Karte labor-lf (geführte Basen 1,2 %/4 %, Motiv-Maske geführt verfeinert), LF_STILE natuerlich/plastisch/dramatisch, lichtformVorlaeufig/Vorbereiten mit Einmessen auf lok. Kontrast; Mehrband neue Bildmaßstab-Bänder struktur/kontur (BILD_BAENDER), schaerfeEinTipp kräftiger)
3 grenze.js pruefArt + lichtform · 4 gl.js rendereAusschnitt (1:1-Pixel) · 5 app.js Grenze (Nachprüfung + Reglerbereich), Knopf „Licht formen“ ganz oben im Auto-Modus, Vorschläge als Schalter, Lupe · 6 modi.js lichtformFeld + Schärfe-Lupe · 7 index.html CSS · 8 sw.js v14 + grenze.js · 9 README
Tests: scratchpad/bw-test/a10/ (neu)
- 13:25 ERLEDIGT: typen.js (1.0.0-a, ART.LICHTFORM), labor.js LF-Shader (lfJ0/lfJ2/lfKarte/lichtform) + rendereLichtform + LF_STILE + lichtformVorlaeufig/Vorbereiten + Modul; gl.js rendereAusschnitt. Test bw-test/a10/mess-a.js (BW_OPS=lf|kunst|schaerfe|eins). Bausteine: bw-test/a10/bausteine/*.txt
  Smoke (portraet klein): plastisch lok32 ×1,28 (Ziel 1,5), Überschwinger 39 % (!), aura 5,4 → nächster Schritt: Halo-Bremse an harten Kanten + kräftiger
- 14:05 LF abgestimmt (klein): Licht = Haut aufhellen (Farbe je Pixel) + Umgebung über breiten Spot nachbelichten (kein Schein), Bänder mit geführten Basen (eps klein) + tanh-Kappe + Varianz-Halo-Bremse + an harten Kanten leiser (Umkehr!). Einmessen jetzt mit Umkehr ≤ 2,5 ‰ (grenze.js). Werte klein portraet kal5: lok32 1,38 / Umkehr 2,7 / aura −4,5. grenze.js pruefArt lichtform='voll'.
  nächster Schritt: 12-MP-Messung aller 4 Szenen (läuft im Hintergrund: bw-test/a10/mess-a-lf.json), parallel app.js (Grenze, Knopf, Lupe)
- 14:35 LF 12 MP (mess-a-lf.json): plastisch lok32 Porträt 1,53 / Ganzkörper 1,43 / Landschaft 1,48 / Gegenlicht 1,09; Umkehr ≤ 2,9 ‰, Clip 0. Neu: Tonwert-Spreizung (Platz bis Weiß/Schwarz, punktweise), Aufhellen ohne Maske nur Gesicht (Wand hautfarben!), Haut −22…−35 %.
  Offen LF: Gegenlicht schwach (Himmel lässt keinen Platz), Ganzkörper aura +8 (breiter Spot). Jetzt: app.js.
- 14:55 app.js gepatcht (bausteine/app-patch.py): Grenze (GZ, grenzeLauf, grenzBereichSuchen, setzeRegler-Anschlag), Knopf „Licht formen“ ganz oben im Auto-Modus (feld lform/kunst), Lupe (zeigeLupe), Vorschläge als Schalter, ladeBitmap verwirft Prüfung. grenze.js: pruefungFuer ignoriert reine Farb-/Effekt-Regler.
  Offen: modi.js lichtformAuto + Schärfe-Lupe, regler.js h.grenze, labor.js Bildmaßstab-Bänder, CSS, sw.js, README, Tests.
- 15:15 modi.js (lformFeld/lichtformAuto, Schärfe: Bildmaßstab-Stufen oben + Lupe automatisch), labor.js Mehrband Struktur/Kontur (BILD_BAENDER, Shader cI1/cI2, schaerfeEinTipp 70/60), regler.js (Grenzmarke/Anschlag), index.html CSS (lform, lupe, grenze), sw.js v14 + grenze.js, gl.js leerePipeline. Alle node --check ok.
  nächster Schritt: Messung Schärfe (mess-a.js schaerfe,eins) + Grenztest (neu: bw-test/a10/grenze-a.js) + Playwright UI
- 15:50 Schärfe (mess-a-sch.json): Struktur/Kontur aktiv (Fix aktiv-Prüfung), Begrenzung auf 60 % bis örtl. Min/Max → Umkehr ≤ 0,7 ‰; Vorschau akut 1,21/1,23/0,96/1,31, Haare 1,30/1,13/1,04, 1:1 lok8 1,21–1,31. grenze.js: Art 'detail' (Schärfe nur Clipping).
  Grenztest grenze-a.js (echte Reglerzeile): Porträt +10× → stoppt +0,75 EV, −10× → −1,66 EV, Clip 0, Umkehr 0 (grenze-a-v1-portraet.json). Danach: Meldungen verbessert, Grenzwerte Probe enger (Lichter-Zeichnung 0,8, neu hell 0,8 %), Test mit echter Maus.
- 16:40 Grenztest alle 4 Szenen (grenze-a.json + grenze-a-portraet.json): 10× plus stoppt bei +0,63…+0,95 EV (Gegenlicht 0), 10× minus bei −1,61…−1,77 EV, neue Clip-Pixel 0, Umkehr 0. UI-Test ui-a.js 3 Größen ohne Konsolenfehler, Lupe und „Grenze erreicht“ sichtbar.
  LF: Aufhellen über glatte Haut-Karte (Umkehr im Probebild), feinste Stufe erst ab 2,5 px, Einmessen gegen Grenz-Probebild (Stärke bleibt, wenn leiser nicht hilft). Nächster Schritt: Schlussmessung mess-a (lf,schaerfe,eins) + ui-a, Prüfbilder, README.
- 17:15 Ursache „Licht formen wird beim 1. Tipp auf 75 % begrenzt“: Umkehr im 256er-Probebild durch Haut-Karte (Texel = Pixel) → Aufhellen nutzt jetzt geglättete Karte (3×3), Aufhell-Kurve nach Pixel-Helligkeit, feine Bänder in Miniaturen ausgeblendet. Probe-Umkehr 7,8 → 0 ‰. Jetzt Schlussläufe.
- 17:45 Saum am Hemd entfernt (Bänder im Min/Max eines Fensters in Struktur-Größe, labor-vor-saum.js = Stand davor in bausteine/), Spreizung stärker. Schluss LF plastisch lok32 1,47/1,51/1,07/1,46 (mess-a-final.json). Status zeigt am Anschlag den echten Wert. Jetzt: UI-Test, README, Bericht.
- 18:20 Fehler gefunden+behoben: (1) LF-Basen kamen aus der Karte des Originals → nach Belichtung helle Säume; jetzt live (labor-vor-live-basen.js = Stand davor). (2) Grenze nahm neuen Regler-Schritt über Deckkraft zurück (Regler zeigte +5, Wirkung 0) → jetzt Zwischenwerte ab neutralen Reglerwerten (grenze.js importiert typen.js). UI-Test 3 Größen: stoppt bei +0,55 EV. Schlusslauf grenze-a (alle 4) läuft → grenze-a-final.json. Danach README + Bericht.
- 18:40 FERTIG (Schritt A). Schlussläufe: grenze-a-final.json (4 Szenen: +0,63…+0,95 / −1,61…−1,77 EV, Clip 0, Umkehr 0), mess-a-final.json (LF plastisch lok32 1,47/1,50/1,07/1,46), mess-a-sch.json (Schärfe), ui-a.json (3 Größen ohne Fehler, Lupe, Grenze +0,55). README-Abschnitt 1.0.0-a geschrieben. Prüfbilder bw-test/a10/bilder/.
  Geänderte Dateien: typen.js, labor.js, gl.js, app.js, modi.js, regler.js, grenze.js (neu), index.html, sw.js (v14), README.md. Sicherung vorher: .sicherung/foto-vor-1-0/.
