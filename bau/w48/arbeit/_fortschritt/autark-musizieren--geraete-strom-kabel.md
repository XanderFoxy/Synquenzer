# Fortschritt: autark-musizieren / geraete-strom-kabel (Recherche)
Start 2026-11-29. Arbeitsordner: scratchpad/arbeit/autark/daten/
- [x] Grundlagen gelesen (kabel/ergebnis.md, produkte.md, geraete_a/b/c.md) – 7 Kerngeräte + 6 Produkte belegt
- [~] geraete.json: werkzeug/geraete_teil1.py (41) + geraete_teil2.py (37) = 78 Geräte fertig; Bilder offen
- [ ] Bilder über en.wikipedia API -> daten/roh/bilder.json
- [x] produkte.json (werkzeug/produkte_bau.py): 7 Einkaufslinks (7. = B07HVQVPYS TopChargeur 12V-Netzteil für Korg DSA-42D-12, + Mitte) + 4 Empfehlungen + 2 Varianten, 13 Typen mit Suchlinks
- [ ] wissen.json
- [ ] JSON prüfen
Netz: en.wikipedia.org, korg.com, roland.com per curl OK; boss.info, teenage.engineering, arturia, elektron, behringer, zoomcorp per curl gesperrt (000) -> WebFetch/WebSearch testen.
Nächster Schritt: produkte.json bauen (werkzeug/produkte_bau.py); Bilder laufen im Hintergrund (daten/roh/bilder.json, Cache wiki_cache.json, Log bilder_log.txt)
- 12:40 Neustart erkannt: Bilder-Lauf war abgebrochen -> neu gestartet (nohup, Cache wird genutzt; Backup roh/wiki_cache.bak.json). Teil1+2 laden zusammen: 79 Geräte (teil2 braucht G aus teil1 via exec). wissen_bau.py existiert (11 Einträge) -> noch ausführen.
- Nächster Schritt: werkzeug/geraete_bau.py (T1+T2+bilder.json -> daten/geraete.json), wissen.json erzeugen, produkte.json prüfen, alles mit python3 validieren.
- 12:50 produkte.json neu gebaut: Typen mit id + Typ „Step-up 5→12 V Mitte −“ ergänzt (14 Typen, 13 Produkte). wissen.json erstmals erzeugt (11 Einträge, wird noch ergänzt).
- 12:58 werkzeug/geraete_bau.py geschrieben (prüft Felder, setzt Bilder aus roh/bilder.json ein) -> daten/geraete.json 79 Geräte, Bilder noch 0 (Lauf hängt in 429-Wartezeiten). OP-Z Quelle ergänzt.
- 13:05 Interne Dateiverweise in Quellen ersetzt (geraete/produkte), wissen.json 12 Einträge (neu: welcher_weg). Wartet nur noch auf Bilder.
- 13:12 Bilder: Wikipedia-API drosselt die IP stark (429 fast immer). Alter Lauf beendet; Plan-Stichwörter verschärft (falsche Treffer wie Circuit Mono Station, Generationen). Neues Skript werkzeug/bilder2.py: 50 Titel je Anfrage, Zwischenspeichern nach jeder Runde.
- werkzeug/pruefen.py geschrieben (Aufbau, Pflichtgeräte, ASINs, Links, Querverweise). bilder2 läuft (Log roh/bilder2_log.txt), 9 Bilder schon in roh/bilder.json.
- wissen.json markenneutral gemacht (Marken nur noch in quelle). Bauen: python3 -I werkzeug/{geraete_bau.py daten | produkte_bau.py daten/produkte.json | wissen_bau.py daten/wissen.json}; prüfen: werkzeug/pruefen.py daten -> OK. Offen: nur Bilder (bilder2 läuft), danach geraete_bau + pruefen erneut.
- FERTIG (12:52): bilder2 durch (11 frei lizenzierte Treffer, KeyStep-Sammelfoto verworfen -> 10 Bilder). daten/geraete.json (79 Geräte), produkte.json (13 Produkte + 14 Typen, Ladegerät-Stufen als Liste), wissen.json (12 Einträge). werkzeug/pruefen.py -> OK. Alles mit python3 json.load geprüft.
- Offen: Bild-Vorschauen liegen auf thumb.wikimedia.org (hier vom Proxy gesperrt, im Browser normal erreichbar); 69 Geräte ohne freies Bild (null).
