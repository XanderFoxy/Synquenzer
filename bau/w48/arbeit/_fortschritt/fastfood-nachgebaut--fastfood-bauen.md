# Fortschritt: Fastfood-App bauen (Nachgebaut)
Arbeitsordner: scratchpad/arbeit/fastfood/ (App in app/, Bauskripte in bau/)
## Erledigt
- Daten gesichtet (29.11.): teil1 (23 Produkte, Zutat-Felder name/menge/einheit/hinweis/stueck/verweis, konsens hoch/mittel/umstritten,
  'sicherheit'=Beleglage geprüft/aus_wissen), dessert (22 Produkte, zutat/menge/einheit/hinweis, konsens stark/mittel/einzelstimme/eigener_tipp,
  quellen als ids q-..., 'sicherheit'=Liste Lebensmittelsicherheit, Grundlagen gl-* mit Verweisen im Text), rahmen (markenrecht regeln m1-m7,
  sicherheit.themen mit 'fuer'-Listen, Acrylamid-Konflikt Pommes 180-185 °C).
- Bildserver (upload.wikimedia.org) gesperrt -> keine Sichtprüfung -> NUR eigene SVG-Zeichnungen, keine Fotos.
- Kaufpreise: in den Daten NICHT belegt -> App sagt ehrlich "Kaufpreis nicht belegt", kein Vergleich erfunden.
## Plan / Entscheidungen
- Kategorien (8): burger(rind+veggie), huhn_fisch, beilagen, saucen, fruehstueck, eis_dessert(eis+gebaeck), shakes, getraenke(kaffee+limo); dazu Grundrezepte/Techniken.
- Quellentitel: Kettenname/Produktmarken neutralisiert (Kette, Café-Bereich ...), Vorbild nur in kleiner Vorbild-Zeile.
- Dateien: app/index.html, stil.css, app.js, bilder.js, speicher.js, sw.js (V + DATEIEN + PRUEF aus bau/bau.py), manifest, icons;
  app/daten/index.json (klein, Suche) + k-<kat>.json (bei Bedarf) + grund.json + info.json.
- FERTIG Baustein 1: bau/motive.py + bau/bau_daten.py -> app/daten/index.json (20 KB), k-*.json (8 Dateien, 9-50 KB), grund.json, info.json.
  45 Rezepte, 11 Grundrezepte/Techniken, Markenprüfung 0 Fehler (Mc-Muster case-sensitiv), Verweise als [[id]].
- FERTIG Baustein 2: app/speicher.js (lesen/schreiben/entfernen/speicherGeht, Präfix 'nachgebaut.'), app/bilder.js (15 SVG-Vorlagen,
  Burger-Schichten mit .lay/--i für Fall-Animation; Pommes im neutralen Körbchen, nicht rot). Prüfbild: arbeit/fastfood/_pruef/motive.png (bau/vorschau.mjs, bau/foto.cjs).
- FERTIG Baustein 3: app/index.html (Icon-Sprite, Kopf/Suche/Chips, Ansichten, Reiter unten, Rezept-Blatt, Timer-Dock, Toast), app/stil.css (Diner-Look, dunkel, quer kompakt, 2 Spalten ab 700 px).
## Nächster Schritt
- app/speicher.js, app/bilder.js (SVG-Vorlagen), app/app.js, app/stil.css, app/index.html, dann sw.js + manifest + icons (bau/sw_liste.py, bau/icons.js), dann Test bau/test.js
