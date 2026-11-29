# Weltküche Fotos – Afrika + Nahost (Recherche)
Ziel: arbeit/weltkueche/daten/fotos/afrika-nahost.json
Quellen: daten/afrika.json (48 Länder, 65 Gerichte), daten/nahost_nordafrika.json (19 Länder, 35 Gerichte) = 100 Gerichte. Keine id-Felder in den Daten.
neu/: kein fertiges Afrika/Nahost-File; neu/bau-asien-sued-nahost.json/<ISO>.json (EG DZ BH IQ JO IR ...) wird parallel gebaut -> am Ende prüfen, neue Gerichte ggf. ergänzen.
Arbeitsordner Werkzeug/Cache: scratchpad/fotos-an/ (werkzeug/, cache/)
## Stand
- [x] Bestand gelesen
## Nächster Schritt
Werkzeug api.py (1 Anfrage/s, 429-Retry, Cache), Artikel-Titel je Gericht zuordnen.
- Netz: nur en/de.wikipedia erreichbar (commons + upload.wikimedia gesperrt -> keine Sichtprüfung der Bilder, nur Beschreibung/Kategorien/Bildunterschrift). en-API zeitweise 429 (Retry-After beachten), action=raw klappt.
- [x] Werkzeug: fotos-an/werkzeug/wapi.py (Cache fotos-an/cache), kandidaten.py (Artikel je Gericht), fotos-an/gerichte.json (100 Gerichte)
- [~] Schritt 1 läuft: werkzeug/schritt1_raw.py -> fotos-an/schritt1.json (Bilder+Unterschriften je Artikel), Log schritt1.log
- [x] Schritt 1 fertig: fotos-an/schritt1.json (100 Gerichte). Nächster: schritt2_info.py -> fotos-an/info.json
- [x] Schritt 2 fertig: fotos-an/info.json (758 Dateien Metadaten). Nächster: Sichtung je Gericht mit werkzeug/zeige.py von bis, Urteile in fotos-an/urteile.json
- [~] Schritt 3 läuft: Dateisuche (en-API ns6 + srinterwiki findet Commons-Dateien!) werkzeug/schritt3_suche.py -> fotos-an/suche.json
- [x] Sichtung Artikelbilder 0-99 fertig -> fotos-an/urteile_vorlaeufig.md. Nächster: Suchergebnisse (suche.json) für offene/aehnlich prüfen
- API-Suche zu langsam (429 ~1/min) -> abgebrochen; neu: werkzeug/schritt3b_suche.py über index.php Special:Search (ns6, enthält Commons, kein 429) -> fotos-an/suche2.json
- [x] Suche fertig (suche2.json, suche3.json); neue Kandidaten in fotos-an/kandidaten_neu.txt; nächster: Metadaten holen (schritt2_info.py mit Dateinamen)
- [x] Entscheidungen 0-99 fertig (urteile_vorlaeufig.md, Abschnitt "Nach Suche" überschreibt frühere). Kapana -> 'Roasting beef at Single Quoters in Windhoek "Kapana".jpg' genau; 69 -> Machboos (cropped).JPG aehnlich
- NEU entdeckt: daten/neu/asien-sued-nahost.json fertig (06:23) mit 45 neuen Gerichten für Nahost-Länder -> ebenfalls bearbeiten (Index 100-144, fotos-an/gerichte_neu.json). daten/neu/bau-afrika.json/ (leer, läuft) am Ende nochmal prüfen.
- [x] werkzeug/entscheidungen.py (0-99 endgültig) + werkzeug/bauen.py -> Zwischenstand arbeit/weltkueche/daten/fotos/afrika-nahost.json geschrieben (100: 77 genau, 11 aehnlich, 12 keins)
- [~] werkzeug/neu_schritt.py läuft -> fotos-an/schritt1_neu.json, gerichte_neu.json (45 neue Nahost-Gerichte). Danach: Suchbegriffe englisch nachsuchen, Metadaten, entscheidungen_neu.py, bauen.py erneut
- [x] Suche neue Gerichte (englisch) -> fotos-an/suche_neu.json
