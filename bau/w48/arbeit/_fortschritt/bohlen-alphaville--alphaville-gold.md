# Fortschritt: alphaville-gold (Recherche)
Arbeitsordner: arbeit/fanseiten/recherche-alphaville/
Ziel: alphaville.json (Entstehung, Marian Gold, Diskografie AV + Gold solo, Mitwirkungen, Konzerte, Bohlen-Verbindung)
Hinweis Schwester-Aufgaben: Discogs/MusicBrainz/YouTube/Apple per Proxy gesperrt; Wikipedia per curl action=raw geht (werkzeug/fetch.py, Pause 0.7 s).
## Stand 0
- [x] Ordner angelegt, roh/ mit 6 Wikipedia-Rohtexten (Kopie aus recherche-bohlen/roh)
- [ ] 1 Entstehung/Zeitleiste/Mitglieder + Marian Gold Leben
- [ ] 2 Diskografie (Singles, Alben, Remixe, Gold solo)
- [ ] 3 Mitwirkungen
- [~] 4 Konzerte: Termine gesammelt in roh/notizen-netz.md (offizielle Seite gesperrt, nur Suchindex)
- [ ] 5 Bohlen-Verbindung (Schwester-Ergebnis: nicht belegt; selbst nachprüfen)
- [ ] JSON bauen + python3 prüfen
Nächster Schritt: Rohtexte lesen, fehlende Artikel holen (Singles, Alben, Gold-Soloalben).
## Stand 1
- Netz: nur Wikipedia (curl) + WebSearch. alphaville.earth/setlist.fm/Apple/YouTube gesperrt -> Suchlinks, Termine aus Suchindex (Veranstalter/Hallen) mit Quelle.
- roh/notizen-netz.md: ~20 Termine 2025–2027 mit Quellen.
- Nächster Schritt: Wikipedia-Artikel Singles/Alben/Gold-Solo/Mitglieder holen (werkzeug/fetch.py) -> roh/en_seiten.json, roh/de_seiten.json
