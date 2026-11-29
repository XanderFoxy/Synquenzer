# Bildwerk 1.0 Schritt B – Fortschritt (Ablauf, Auswahl, Bestes Gesicht)
Arbeitsordner: scratchpad/arbeit/foto. Tests: scratchpad/bw-test/b10/ (neu)
## Stand
- Start: Fortschrittsdatei angelegt; Schritt-A-Fortschritt gelesen.
- nächster Schritt: PLAN-1-0.md + PLAN-GESICHT.md lesen, Code-Struktur lesen, Sicherung foto-vor-1-0-B anlegen
- [x] Sicherung vorher: scratchpad/.sicherung/foto-vor-1-0-B/ (27 Dateien, Stand nach Schritt A)
- [x] Gelesen: PLAN-1-0.md (D1–D6), PLAN-GESICHT.md (B1–B8), app.js (Gerüst, aendere/Undo, Reiter, Auto, Ebenen, Menü), maskenui.js, masken.js (Teile), entfernen.js (Flicken), typen.js, sw.js, wk-rechnen.js, Test-Harness bw-test/a10/ui-a.js + pruef10/szenen.js (Gesichter mit box+punkte5, landmarken null)
## Bauplan B (13:55)
B1 masken.js: teilKleidung (Klassen-Karte KLEIDUNG × Person), 'kleidung' in RASTER_TEILE/Cache-Regex; neu wasIstHier(c,punkt) (Rangliste aus Klassen-Karte, sonst Farbe/Lage) + wk-rechnen 'masken-was'
B2 maskenui.js: Werkzeug Kleidung; „Was ist hier?“-Wähler nahe am Finger (Tipp ohne Werkzeug, entprellt gegen Doppeltipp): erste Wahl sofort aktiv (rote Maske bleibt sichtbar), Alternativen umschalten, Plus/Minus = nächster Tipp fügt hinzu/zieht ab; ctx.startPunkt (aus Auto-Modus)
B3 app.js: Verlauf-Leiste oben im Bild (Original + Schritte aus Undo-Verlauf, Tipp = dorthin zurück/vor, Halten = Vorher dieses Schritts), Namen lesbar; Auto-Modus: geführte Schritte (4 Karten mit Erklärung, Häkchen) + Klartext statt EV/ΔE/ms; Tipp ins Bild im Auto-Modus → Masken + Wähler; Knopf gedrückt halten = Erklärung (data-hilfe/title); Vorher-Knopf kurz getippt → Hinweis; Menü „Über Bildwerk und Lizenzen“
B4 serie.js (rein): zeitAus (EXIF), grau, ECC affin (Pyramide), pruefePaar, aehnlich (robust), augenOffen (EAR / Kontrast), tausch (Naht-DP polar, Membran-Angleich, 2-Band-Mischung, Prüfmaße)
B5 wk-rechnen: serie-pruefen, serie-tausch; entfernen.js flickenStufe(arten,name,stufe); typen.js ART.SERIE/STUFE.SERIE=5, VERSION 1.0.0
B6 serieui.js: Retusche-Chip „Bestes Gesicht“ (leer → Serie wählen → Filmstreifen geprüft → Gesichter (Ringe) / antippen → Varianten → Tausch; Feiner: Augen|Gesicht, Übergang); ohne Modell = Lage + NCC; mit Gesichtspunkten = Ähnlichkeit aus starren Punkten; SFace nur wenn im Cache
B7 sw.js v15 (+serie.js, serieui.js), README 1.0, Tests bw-test/b10 (ui-b.js, serie-node.mjs)
- 14:10 ERLEDIGT B1 masken.js (teilKleidung, wasIstHier, kleidung in RASTER_TEILE/KLASSEN_TEILE/Cache), wk-rechnen 'masken-was'; B2 maskenui.js gepatcht (bw-test/b10/bausteine/maskenui-patch.py): Werkzeug Kleidung, Wähler „Was ist hier?“ (.wahl, Dazu/Weg/Maske, entprellt), ctx.start. node --check ok. CSS .wahl fehlt noch (index.html).
  nächster Schritt: B3 app.js (Verlauf-Leiste, geführte Schritte Auto, Tipp im Auto → Masken, Halten = Erklärung, Über/Lizenzen)
- 14:45 ERLEDIGT B3 app.js (bw-test/b10/bausteine/app-patch.py): Verlauf-Leiste #verlauf (springeZu, Halten = Vorher), geführte Schritte fuehrungHTML/klartext, Tipp im Auto → auswahl + Wähler, Halten = Erklärung (.hilfe-blase, data-hilfe), MODUS_ERKLAERUNG, Über/Lizenzen (ueberBlatt), Retusche-Chip „Bestes Gesicht“ (serieui), retuscheStufen ART.SERIE. entfernen.js flickenStufe(…, stufe) + ausbreiten exportiert. typen.js VERSION 1.0.0, ART.SERIE, STUFE.SERIE 5.
- 15:05 ERLEDIGT B4 serie.js (rein) + wk-rechnen serie-pruefen/serie-tausch. Node-Test bw-test/b10/serie-node.mjs → serie-node.json: Serie 4/4 angenommen (Fehler ≤ 0,18 px), Fremdes 3/3 abgelehnt, EXIF Δt 3,5 s / 302,75 s / ohne → null, Punkte-Ausrichtung max 0,2 px (Lider ohne Einfluss), Tausch: Augen-Kontrast 3 → 100…184, Naht ΔE 0, Kanten ×0,96–0,98, Überschwinger 0, Haut-ΔE 0,4–1,0, ~130 ms (300 px).
  nächster Schritt: B6 serieui.js (Oberfläche), dann CSS (index.html: #verlauf, .hilfe-blase, .fs-*, .wahl, .se-*), sw.js v15, README, Playwright
- 15:35 ERLEDIGT B6 serieui.js (neu, Oberfläche Bestes Gesicht), index.html CSS (#verlauf, .hilfe-blase, .fs-*, .wahl, .ueber, .se-*; Kachel 14 px, Modus-Leiste 12 px), sw.js v15 (+serie.js, serieui.js). node --check: alle 24 JS ok.
  nächster Schritt: Playwright bw-test/b10/ui-b.js (3 Größen: Öffnen → geführte Schritte → Auto → Verlauf springen/halten → Tipp ins Bild (Haut/Himmel/Person mit Klassen-Attrappe) → Bestes Gesicht mit 2 Szenen → Sichern), dann README
