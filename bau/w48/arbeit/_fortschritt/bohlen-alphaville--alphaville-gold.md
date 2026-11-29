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
## Stand 2
- roh/en_seiten.json (37 Artikel), roh/de_seiten.json (24 Artikel) via werkzeug/fetch.py
- werkzeug/infobox.py -> roh/infobox.json (Autoren, Produzenten, Label, B-Seite, YouTube-IDs, Titellisten); roh/tracks-uebersicht.txt
- roh/youtube-belegt.json: 12 offizielle Video-IDs mit Wikipedia-Beleg
- Plan JSON: entstehung{zeitleiste,mitglieder}, marian_gold, diskografie{studioalben,...,singles,promo,gold_solo}, mitwirkungen, konzerte{chronologie,termine}, bohlen_verbindung
- Nächster Schritt: werkzeug/bau.py schreiben (Baustein A Entstehung/Gold, B Diskografie, C Mitwirkungen, D Konzerte, E Bohlen)
## Stand 3
- Rohdaten gelesen (Band, Gold, Mitglieder, Alben, Singles, Mitwirkungen); Fakten-Notizen in roh/notizen-netz.md
- Nächster Schritt: kurze Websuche (Gold-Soloalben Details, Bohlen-Verbindung, Absagen 2025/26), dann werkzeug/bau.py
## Stand 4
- [x] werkzeug/hilfe.py (Linkbauer apple/youtube/musixmatch/setlist, Quellen)
- [x] Baustein 1 werkzeug/b1_entstehung.py -> teil-entstehung.json (39 Zeitleiste, 17 Mitglieder, Marian Gold)
- Nächster Schritt: werkzeug/b2_diskografie.py (Singles von Hand, Alben + Titellisten aus roh/infobox.json, Gold solo)
## Stand 5
- [x] werkzeug/b2a_singles.py -> teil-singles.json (34 Singles/Promo/Remix-Singles, 8 mit belegtem Video)
- [x] werkzeug/b2b_alben.py -> teil-alben.json (23 Alben/Boxen/Videos, 138 Titel mit Musik/Text-Autoren)
- Nächster Schritt: b2c (Remixe + Gold solo), b3 Mitwirkungen, b4 Konzerte, b5 Bohlen, bau.py
## Stand 6
- [x] b2c_remixe_gold.py -> teil-remixe.json (29), teil-gold-solo.json (2 Alben, 6 Singles)
- [x] b3_mitwirkungen.py -> teil-mitwirkungen.json (21)
- [x] b4_konzerte.py -> teil-konzerte.json (33 Chronologie, 12 kommende Termine bis 20.08.2027)
- Nächster Schritt: b5_bohlen.py + bau.py (Zusammenbau alphaville.json, python3-Prüfung)
## Stand 7 – FERTIG (Bau)
- [x] b5_bohlen.py -> teil-bohlen.json (nicht belegt; nur gemeinsame Bühnen mit Thomas Anders)
- [x] bau.py -> alphaville.json (195 KB), python3-Prüfung OK, 55 Wikipedia-URLs alle HTTP 200
- Neubau: cd recherche-alphaville && for f in b1_entstehung b2a_singles b2b_alben b2c_remixe_gold b3_mitwirkungen b4_konzerte b5_bohlen bau; do python3 -I werkzeug/$f.py; done
- Rest: Bericht an Aufrufer
