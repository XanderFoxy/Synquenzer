# Fortschritt: Bildwerk Bau-Schritt B (Masken wie Lightroom) -> 0.9.0
Arbeitsordner: scratchpad/arbeit/foto/  · Tests: scratchpad/bw-test/masken/
- [x] Start 29.11.; Sicherung 0.8.0 nach scratchpad/.sicherung/foto-vor-B/ (22 Dateien)
- [x] Code gelesen (auswahl.js, modi.js bereiche/maskenModus, app.js Reiter 'auswahl', regler.js 'lokal', labor.js Helfer, wk-ki klassen, wk-rechnen)
## Entwurf (fest)
- Reiter id bleibt 'auswahl', Titel „Masken“; app.js lädt neues maskenui.js (UI) statt auswahlUI. auswahlUI bleibt für Haare/Hintergrund „Selbst wählen“.
- Neues masken.js (rein, Worker+Haupt): Kontext (lab, a/L b/L, Kanten) je Bild-Schlüssel, Teile:
  person/motiv, haut (Person-Instanz aus Klassen + Hautmodell a/L,b/L Mahalanobis + Region-Growing mit Chroma-Kanten-Stopp + 2. Saat), gesicht,
  haare, himmel (Heuristik: hell, blau/neutral, glatt, mit oberem Rand verbunden; ehrlich), hintergrund, farbe {ref,toleranz,weich},
  luminanz {ref,toleranz,weich}, verlauf linear/radial {a,b,weich}, pinsel {striche}, objekt (antippen, Raster).
  baueMaskeNeu(ref v:2): Teile @Führung 1024 (Cache), kombinieren +/−/∩, verfeinern (Guided Filter), weich, umkehren, hoch auf Arbeit.
  auswahl.js baueMaske: ref.v===2 → masken.baueMaskeNeu (gleiches Ergebnis bei Neustart/Undo über bauFehlendeMasken).
- Teure Teile (person, haut, haare, hintergrund, himmel, objekt) → Raster in IDB (rasterId); billige Teile aus Parametern.
- Masken-Schritt = ART.LOKAL mit maske{v:2,...}, rasterId = deterministisch maske.id+Hash (nicht in IDB). params.menge (0–200 %),
  regler.temp (relativ ±100 → K=6504·2^(t/100)), Schärfe <0 → rauschL. regler.js 'lokal' rechnet das um. Wächter aus A greift (rendereRegion).
- Worker wk-rechnen: 'masken-kontext' {schl,fuehrung,gesichter}, 'masken-klassen' {schl,klassen}, 'masken-bauen' {schl,ref,b,h,teilRaster}.
- UI: Werkzeugleiste = Maskenliste (Auge + Name) + „Neue Maske“; Regler-Fläche: Kacheln Automatisch (Motiv, Haut, Gesicht, Haare, Himmel,
  Hintergrund) / Von Hand (Pinsel, Verlauf, Kreis, Farbe, Helligkeit, Antippen); bei aktiver Maske Segment [Anpassen | Auswahl]:
  Anpassen = Vorlagen + Menge + 11 Regler; Auswahl = Teile-Liste (+/−/∩ antippbar, löschen), Hinzufügen/Abziehen/Schnitt, Feinregler des Teils
  (Toleranz, Weiche Kante, Pinselgröße…), Kante verfeinern, Weichheit, Umkehren, Löschen. Auto-Masken mit passender Start-Vorlage (sofort sichtbar)
  + rote Maske blitzt 1,4 s. Bildleiste „Maske“ = rote Überlagerung ein/aus.
## Schritte
- [x] masken.js (rein) + Node-Test bw-test/masken/rein-test.mjs (+testbild.mjs, fehlerbild.mjs→fehler.png, png.mjs)
      Ergebnis: Haut mit (ungenauem) Modell Treffer 0,986 / Fehlgriff 0 (Modell allein 0,771), Himmel 0,998/0, Person 0,994/0,001;
      auswahl.js verfeinereKante: Führungs-Statistik-Cache (WeakMap) → 2. Aufruf 160 statt 400 ms
- [x] regler.js lokalParams (menge/temp/schärfe−), auswahl.js baueMaske v2→masken.baueAusRezept, wk-rechnen masken-kontext/-klassen/-bauen/-referenz/-verfeinern; modi.js export pinselFlaeche
- [x] maskenui.js geschrieben (Warteschlange, Ziehen=1 Undo, teure Teile persistiert), app.js Reiter 'auswahl' → Titel Masken + maskenui; bauFehlendeMasken löscht maskenInArbeit nach Erfolg
- [x] CSS index.html (.mk-*)
- [x] UI-Test bw-test/masken/masken-ui-test.js (+testbild-png.mjs → masken-test.png, masken-test-daten.json): 428x926 ALLES OK
      (Haut per Tipp 0,83 s Software-GL, Treffer 0,981/Fehlgriff 0,0007; Himmel 0,998/0; Toleranz, Minus+Kreis, Schnitt, Umkehren, Undo-Neubau, Farbe, Pinsel)
- [x] Version 0.9.0, sw.js v12 (+masken.js, maskenui.js), README Abschnitt 0.9; app.tippHinweis (Verlauf/Kreis-Hinweis); Vorlage Himmel kräftiger
- [x] Playwright masken-ui-test: 428x926 / 926x428 / 760x1000 ALLES OK (Fix: teure Teile beim Sichern auch aus dem Cache zurückgeben → opts.sichern)
      Lange Aufgaben ~270 ms = Software-GL-Rendern (Grundlinie ohne Masken 70–130 ms je Bild), JS-Aufrufe < 40 ms
- [x] oberflaeche-test 72/72 OK (Prüfpunkt Auswahl → Masken-Kacheln angepasst); Fixes: Haut ohne Modell = Gesichter+Tipp (Tipp Arm: 0,63/0), Pinsel „Fertig“ → Anpassen, Kante verfeinern nur Farbe/Helligkeit
- [x] labor-test 38 OK, kunst-ui-test ALLES OK (3 Größen), masken-ui-test Endlauf ALLES OK (3 Größen), node --check alle JS
- [x] Prüfskripte kopiert nach scratchpad/arbeit/foto-pruefung-09/
- FERTIG – nächster Schritt: Bericht an Hauptsitzung
