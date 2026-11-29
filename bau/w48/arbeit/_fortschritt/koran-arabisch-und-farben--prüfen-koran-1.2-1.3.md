# Prüfung Koran 1.2–1.3 (adversarial) – Fortschritt
Arbeitsordner: arbeit/koran/. Prüf-Bausteine: arbeit/koran-pruef-bausteine/ (Skripte + Ergebnisse)

## (1) Text – FERTIG, ohne Befund
- p1_text.py: alle 6236 Verse daten/u == Tanzil quran-uthmani-1.1.txt (Basmala-Feld bas + ' ' + v1 == Quellzeile, 95/97 Schadda-Form), 0 Fehler;
  Versanzahl je Sure == quran-data.xml == deutsche Datei s/NNN.json; keine Steuerzeichen, keine Doppel-Leerzeichen. sha256 beider Quelldateien OK.
- p1b_spiegel.py: zweiter Spiegel (sqlite rashad) 6236/6236 gleich.
- Lizenzblock lizenz-tanzil.txt == Original-Block der Quelldatei (identisch). Stichprobe 50 (probe50.json) -> Render-Prüfung im Browser steht noch aus.
## (2) Orientierung
- p2_ref.py: eigene Referenz aus quran-data.xml (ref_lage.json). p2_orient.cjs: Lage aller 6236 Verse 0 falsch, Marken 0 falsch.
  Stichproben: 2:142 J2 H3 S22, 2:255 J3 H5 S42, 18:1 J15 H30 S293, 67:1 J29 H57 S562, Seite 604 = 112:1.
- Sprungfeld 149 Eingaben, 15 echte Lücken: traditionelle Juzʾ-Namen (لن تنالوا, لا يحب الله, وإذا سمعوا, يعتذرون, وما من دابة, ربما, أمن خلق,
  اتل ما أوحي, وما لي, قال فما خطبكم, قد سمع الله = Eingabe länger als gespeicherte 2 Wörter), Ordnungszahlen (الجزء الثالث/الثلاثون),
  Alias „تبارك“ (67), „ن“ (68). (صفحة ٢٩٣ -> 17:105 ist RICHTIG, Seite beginnt dort.)
- Entscheidung: orient.js wird von bau.py aus religion/... kopiert -> Fix als App-Fassung werkzeug/orient.js, bau.py nimmt diese bevorzugt.
## Nächster Schritt: weitere Prüfungen sammeln (Lizenz in Über, RTL-Layout, Netz, Leistung), dann Fixes bündeln
