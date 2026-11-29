# Weihnachts-App Schritt A (Grundgerüst + Kranz + Kalender)
Arbeitsordner: scratchpad/arbeit/weihnachten-app/
## Erledigt
- [x] Daten gesichtet (welt: ursprung 9, laender 34, was_dazugehoert 21; extras: gedichte 18, rezepte 22, adventskalender 24; geschichte: 10 Artikel; 6 musicxml)
- [x] Schriften lokal: fonts/ (Cinzel, Great Vibes, Nunito Sans latin(+ext), OFL) ~170 KB
- [x] _bau/daten-bauen.js -> daten/kalender.json 8.9K, gedichte 22K, rezepte 40K, welt 72K, lieder-artikel 38K, daten/noten/*.musicxml
      (Marken entfernt: Decca/Columbia/Epic/Billboard/CBS/Peanuts/Coca/Hal Leonard; nur_intern raus)
## Entscheidungen
- Tür N öffnet am N.12. (Berlin). Am 29.11. sind alle zu -> Startseite zeigt stattdessen "Zum 1. Advent" (Ursprung Adventskranz).
- Kalender-Layout: Fläche 36 (1x 2x2 = Tür 24, 9 Dominos, 14 Einzel) -> 4 Sp. (hochkant), 6 Sp. (760), 12 Sp. (quer); Layout per _bau/kalender-layout.js vorberechnet
- Schnee: CSS-transform-Flocken, aus bei reduced-motion, pausiert bei hidden
- [x] _bau/kalender-layout.js -> _bau/kalender-layout.json (4/6/12 Spalten, lückenlos)
- [x] index.html (Ansichten, Tab-Leiste, SVG-Symbole)
- [x] style.css (Look, Kranz-Animationen, Türchen-3D, quer/breit, reduced-motion)
- [x] app.js (Datum Berlin, Kranz-SVG prozedural, Kalender 3D-Türen, Router, Gerüste Welt/Lieder/Rezepte/Gedichte, Spieluhr MusicXML, ?datum=JJJJ-MM-TT Vorschau)
- [x] sw.js (VERSION wz-1), manifest.webmanifest, icon.svg; node --check ok
- [x] icon-180/192/512.png (_bau/icons.js)
- [x] _bau/test.js Lauf 1: alle Prüfungen grün (Kerzen 13 Datumsfälle, 3 Geräte, Türchen 1 auf/2 zu, Bereiche) -> _bau/test-ergebnis.txt, Bilder _bau/bilder/
- [x] Patch 1 (_bau/patch1.py): Kranz-Mitte weicher, innere Zweige, Türtexte Silbentrennung, Tabs quer als Zeile, Bild-Ersatz offline; daten/lieder.json = leerer Platzhalter (kein 404)
- [x] Test Lauf 2: OK 89 / FEHLER 0 inkl. Offline (SW) -> _bau/test-ergebnis.txt
- [x] Patch 2 (_bau/patch2.py + Edits in app.js): Flammen/Schein/Funken als eigene HTML/SVG-Ebenen über ruhendem Kranz-SVG (kein Neuzeichnen des Kranzes pro Bild); Stern ohne Animation; quer: Kranz kleiner
- [x] Test Lauf 3: OK 89 / FEHLER 0
- [x] Emoji-/Marken-Scan sauber; Größe ohne _bau 776 KB (Start lädt ~250 KB inkl. Schriften)
## Status: SCHRITT A FERTIG – Bericht abgegeben
## Offen für Schritt B
- Türchen-Texte sind auf 2026 zugeschnitten (z. B. Tür 6 = 2. Advent); für 2027 Daten anpassen
- daten/lieder.json ist leerer Platzhalter -> echte Liste einsetzen
- Lieder 'Lasst uns froh und munter sein', 'Sankta Lucia' (Tür 5/13) haben noch keinen Eintrag
- Gedichte: Wortlaut teils nicht gegen Wikisource geprüft (in App ehrlich vermerkt)
