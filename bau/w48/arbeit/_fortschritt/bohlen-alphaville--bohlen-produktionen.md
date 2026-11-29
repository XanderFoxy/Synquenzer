# Fortschritt: bohlen-produktionen (Recherche)
Arbeitsordner: arbeit/fanseiten/recherche-bohlen/
- [x] Ordner angelegt
- [ ] Websuche/Wikipedia-Abruf Bohlen-Produktionen
- [ ] bohlen-produktionen.json schreiben (Bausteine in teil-*.json)
- [ ] Alphaville/Marian-Gold-Prüfung
- [ ] JSON mit python3 prüfen
Nächster Schritt: Wikipedia-Diskografie Dieter Bohlen abrufen
## Stand 1 (Rohdaten geladen)
- roh/de-bohlen.wiki, roh/de-liste.wiki (Wikipedia-Liste Autorenbeteiligungen, ~2900 Zeilen), roh/de-diskografie.wiki (Charts als Autor/Produzent)
- Nächster Schritt: Parser werkzeug/parse.py schreiben (Liste + Charts zusammenführen, MT/BS/Bohlen selbst raus)
## Stand 2
- werkzeug/parse_liste.py -> teil-liste.json (1313 Zeilen, 1072 Werke, inkl. MT/BS/Bohlen selbst – später rausfiltern)
- werkzeug/parse_charts.py -> teil-charts.json (172 Charteinträge, 159 mit DE)
- Nächster Schritt: Discogs-API testen (Credits Alphaville/Marian Gold), dann werkzeug/merge.py
## Stand 3
- Discogs (api.discogs.com) und musicbrainz.org vom Netz gesperrt -> nur Wikipedia + Websuche. Im Bericht erwähnen.
- Alphaville/Marian Gold: 0 Treffer "Bohlen" in de/en Alphaville, Marian Gold, Alphaville-Diskografie (roh/*); 0 Treffer Alphaville in Bohlen-Liste (1313 Zeilen) -> "nicht belegt"
- Nächster Schritt: Alben über Wikipedia-Backlinks auf Dieter_Bohlen (Kategorie Album) finden -> teil-alben.json
## Stand 4
- roh/backlinks.json (618 Artikel verlinken Bohlen, 61 Alben), roh/alben-artikel.json (Wikitext der 61 Albumartikel)
- werkzeug/parse_alben.py -> teil-alben.json (erste Fassung; Chartregex muss Jahrescharts überspringen, Feldnamen Künstler/Jahr ergänzen)
- Idee: Mitautoren aus Titellisten der Albumartikel ziehen (z. B. Berg-Alben: Bohlen, Andrea Berg, Oliver Lukas)
- Nächster Schritt: Backlinks mit blredirect=1 (Weiterleitungen), Albumparser v2, Mitautoren-Extraktor
## Stand 5
- roh/interpreten-artikel.json (54 Interpretenartikel), roh/interpreten-bohlen-zeilen.txt (Belegsätze für Alben: Al Martino The Voice to Your Heart 1993, Roy Black Rosenzeit 1991, Wildecker Kuschelzeit 1995, Semino Rossi Symphonie des Lebens 2013, Prince Damien Glücksmomente 2016, Tyler 3 Alben, Negroni Crazy 2012 ...)
- Nächster Schritt: werkzeug/merge.py (Lieder aus Liste + Charts + Mitautoren aus Titellisten) und werkzeug/alben.py (handverlesene Albenliste)
## Stand 6
- werkzeug/mitautoren.py -> teil-mitautoren.json (144 Titel, 101 mit Mitautoren; nur Autorenspalten, nie Produzent)
- Alben-Belege: Engelbert "Ich denk an Dich – Ein Abend voller Zärtlichkeit" 1989; Fantasy "Freudensprünge" 2016; C. C. Catch 4 Alben bis 1988/89 (en-WP "twelve singles and four albums"); Al Martino 1993 (en+de)
- Nächster Schritt: Liedartikel (verlinkte Titel) auf Autorenfelder prüfen, dann merge.py
## Stand 7
- roh/lied-artikel.json (Liedartikel mit Infobox Autor/Text/Musik/Produzent/Album)
- werkzeug/merge.py -> teil-lieder.json: 995 Lieder für andere (121 mit DE-Chart, 141 mit geprüften Autorenangaben, 68 mit Mitautoren); eigene Acts (MT, BS, Bohlen, Steve Benson, Sunday, Monza, Major T. usw.) ausgeschlossen und gezählt
- Nächster Schritt: werkzeug/alben.py (handverlesene Alben mit Belegen) + bau_json.py (Endformat bohlen-produktionen.json + Alphaville-Prüfung)
## Stand 8
- werkzeug/alben.py -> teil-alben-final.json (44 Alben/Soundtracks mit Belegen, DE-Albumcharts automatisch)
- Nächster Schritt: Alphaville-Titel in der Liste suchen (Cover?), dann werkzeug/bau_json.py -> bohlen-produktionen.json, python3-Prüfung
## Stand 9 – FERTIG
- bohlen-produktionen.json geschrieben + mit python3 geprüft (994 Lieder, 44 Alben, 227 Interpreten, 120 mit DE-Chart, 20 Nr. 1; Alphaville/Marian Gold: nicht belegt)
- Bausteine: werkzeug/parse_liste.py, parse_charts.py, parse_alben.py, mitautoren.py, merge.py, alben.py, bau_json.py; Neubau: merge.py . && alben.py . && bau_json.py .
- Offen: Discogs/MusicBrainz-Abgleich (Netz gesperrt), Mitautoren nur bei ~140 Titeln, weitere Alben (Peter Alexander 1991, Errol Brown 1992, Severino 2015, Dúlamán 2017, Tommy Gold 1988, Küblböck 2003) ohne geprüften Albumtitel
