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
