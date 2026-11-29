# Fortschritt: bohlen-leben-diskografie (Recherche)
Arbeitsordner: arbeit/fanseiten/recherche-bohlen/
Ziel: bohlen-leben-diskografie.json (Leben, MT+BS Diskografie, Pseudonyme)

## Stand
- [ ] 1 Leben/Zeitleiste
- [ ] 2a Modern Talking Singles/Alben
- [ ] 2b Blue System Singles/Alben
- [ ] 3 Pseudonyme
- [ ] JSON zusammenbauen + python3 prüfen

## Nächster Schritt
Web-Recherche starten (Wikipedia de/en).

## Update 1
- Rohdaten Wikipedia in arbeit/fanseiten/recherche-bohlen/roh/ (de_*.wiki, en_*.wiki; de-bohlen.wiki/de-liste.wiki gehören Schwester-Aufgabe bohlen-produktionen, nicht löschen)
- Parser werkzeug/ld_parse.py -> ld-teil-mt-de.json (12 Studioalben, 8 Kompilationen, 21 Singles), ld-teil-bs-de.json (13 Alben, 27 Singles) mit Datum, Label, chart_de
- de_Dieter_Bohlen.wiki gelesen (Leben: geb. 7.2.1954 Berne, Intersong, Monza 1978, Steve Benson 1980, Sunday 1981, Pseudonyme)
- Nächster Schritt: Discogs-API (Katalognummern, Maxis, Credits), en-wiki MT (Autoren/Produzenten)

## Update 2
- Discogs, MusicBrainz, offiziellecharts, hitparade.ch: vom Proxy gesperrt (403/ENOTFOUND). Nur Wikipedia per curl action=raw (API ratenbegrenzt -> werkzeug/ld_fetch.py holt einzeln mit Pause).
- roh/en_seiten_mt_bs.json (54 en-Artikel MT/BS Singles+Alben), ld-teil-en-infobox.json (Autoren, Produzenten, Label, B-Seite)
- roh/en_tracklistings.txt: Maxi-Formate mit Katalognummern (Hansa 6xx xxx, 74321 ...), Album-Tracklisten mit Autoren (Anders-Titel auf Alone/Dragon/America/Victory)
- Nächster Schritt: restliche BS-Single-Artikel holen, dann JSON-Bau-Skript werkzeug/ld_bau.py

## Update 3
- roh/de_seiten_2.json (Sunday, Thomas Anders, Luis Rodriguez, Dieter Bohlen/Diskografie), roh/en_seiten_bs2.json (14 BS-Singles)
- ld-teil-bohlen-solo-de.json: frühe Singles (Monza 1978, Steve Benson 1980/81, René d'Angelo 1980, Ryan Simmons 1984/85) mit Datum
- Nächster Schritt: Pseudonyme aus de-liste.wiki (Schwester-Datei, nur lesen) belegen, dann werkzeug/ld_bau.py

## Update 4
- roh/ld_pseudonym_zeilen.txt: 152 Zeilen Pseudonym-Belege aus de-Liste (Steve Benson 56, Joseph Cooley 49, Howard Houston 19, Marcel Mardello 18, Fabricio Bastino 17, Dee Bass 15, Art of Music 14, Jennifer Blake 13); dazu René d'Angelo, Ryan Simmons, David Bernhardt (Saint Michelle 1980)
- roh/ld_youtube_wiki.txt: offizielle Video-IDs aus en-Wikipedia-Infobox "External music video" (MT 20, BS 13)
- YouTube/Apple/Discogs direkt nicht erreichbar -> Suchlinks; offiziell_url nur wo Wikipedia-Infobox belegt
- Nächster Schritt: werkzeug/ld_bau.py schreiben (Leben manuell + Diskografie aus Teil-JSONs)

## Update 5
- [x] Baustein 1 werkzeug/ld_leben.py (Geburt, Familie knapp, Ausbildung, 39 Zeitleisten-Einträge, frühe Bands, Verlage, TV kurz)
- [x] Baustein 3 werkzeug/ld_pseudo.py (12 Pseudonyme, Zählung aus roh/ld_pseudonym_zeilen.txt + de-liste.wiki)
- [ ] Baustein 2 werkzeug/ld_bau.py (MT/BS Diskografie + Zusammenbau) – als Nächstes
- ld_bau.py läuft: erste JSON erzeugt (21+9 MT-Singles, 27 BS-Singles, 25 Alben, 261 Albumtitel); nun Qualitätsprüfung
- Albenfix: BS-Albumartikel (Backstreet Dreams/Forever Blue/Body to Body) nachgeholt, 295 Albumtitel; Autoren-Hinweise eingedeutscht

## FERTIG (Update 6)
- bohlen-leben-diskografie.json (191 KB) gebaut mit `python3 -I werkzeug/ld_bau.py` aus recherche-bohlen/, JSON per python3 geprüft (gültig, 675 URLs, keine Wiki-Reste)
- Zahlen: 39 Zeitleiste; MT 21 Singles + 9 Promo, 12 Studioalben, 8 Kompilationen, 4 Remixalben, 3 EPs, 3 Videoalben; BS 27 Singles, 13 Alben, 6 Kompi/Box/Video; 295 Albumtitel; 55 Formate/Maxis; 16 Singles mit Katalognummer; 35 mit offiziellem Video-Beleg; 12 Pseudonyme
- Offen: Katalognummern/YouTube nur teilweise (Discogs/YouTube/Apple gesperrt)
