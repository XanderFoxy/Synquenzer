# Weltküche Fotos – Afrika + Nahost (Recherche)
Ziel: arbeit/weltkueche/daten/fotos/afrika-nahost.json
Quellen: daten/afrika.json (48 Länder, 65 Gerichte), daten/nahost_nordafrika.json (19 Länder, 35 Gerichte) = 100 Gerichte. Keine id-Felder in den Daten.
neu/: kein fertiges Afrika/Nahost-File; neu/bau-asien-sued-nahost.json/<ISO>.json (EG DZ BH IQ JO IR ...) wird parallel gebaut -> am Ende prüfen, neue Gerichte ggf. ergänzen.
Arbeitsordner Werkzeug/Cache: scratchpad/fotos-an/ (werkzeug/, cache/)
## Stand
- [x] Bestand gelesen
## Nächster Schritt
Werkzeug api.py (1 Anfrage/s, 429-Retry, Cache), Artikel-Titel je Gericht zuordnen.
