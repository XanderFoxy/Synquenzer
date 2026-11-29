# Fortschritt: Recherche Charts 1960er/1970er (Original-Finder)
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-1960er-1970er.json
Bausteine: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/charts-1960er-1970er.json-bau/

## Erledigt
- Ordner angelegt, Hilfsskripte aus charts80-bau kopiert (hole_seite.py, batch_hole.py, infobox.py, suche.py, finde_artikel.py)
- Plan: DE-Nr.1 1960-1979 aus de.wikipedia "Liste der Nummer-eins-Hits in Deutschland (JAHR)"; international = Billboard Year-End Top 10 (en.wikipedia) je Jahr, Dubletten raus

## Nächster Schritt
- Listen holen -> listen/de_nr1_JAHR.json, listen/bb_JAHR.json
- listen/de_listen.json (20 DE-Listen), listen/bb_listen.json (20 Billboard Year-End) geholt
- parse_de.py -> nr1_de.json (195 Nr.-1-Lieder 1960-79) + jahr_de.json (Jahreshitparade Top 10 je Jahr)
- parse_bb.py -> bb_top12.json (US Year-End Plätze 1-12; 1964 Platz 2 She Loves You von Hand)
- baue_basis.py -> lieder_basis.json: 476 Lieder (195 DE-Nr.1, ~100 nur DE-Jahres-Top-10, ~181 nur US-Jahres-Top-10)
- Entscheidung: getrennte Sprachfassungen (Mendocino Holm/Sir Douglas, Delilah Alexander/Jones) bleiben getrennte Einträge mit Querverweis
## Nächster Schritt
- batch_hole.py de listen/de_art_titel.txt art/de.json ; en listen/en_art_titel.txt art/en.json ; dann fehlende per Suche
- art/de.json (185) + art/en.json (198) geholt (Inhalt + langlinks)
- verknuepfe.py -> lieder_verkn.json (de_t/en_t je Lied), Nachladelisten listen/en2_titel.txt, de2_titel.txt, such/ohne.json (104 ohne Artikel)
- auswerten.py -> fakten.json (Infobox en/de, DE-/US-Peak, offizielles Video aus "External music video", Alben-Listen listen/alb_en.txt/alb_de.txt)
- ACHTUNG: alter Hintergrundprozess schrieb parallel art/en.json – laufen lassen, danach batch_hole erneut (überspringt Vorhandenes)
- alben.py (Album-Infoboxen -> alb_fakten.json, braucht art/alb_en.json/alb_de.json), auswerten_hilfe.py, baue_json.py (Endausgabe; optional hand.json = Handkorrekturen je nr, disko.json = Diskografie-Funde) geschrieben; Probelauf ok
- art/en2.json (214) + art/de2.json (47) fertig. finde_artikel abgebrochen (429 -> falsche Leertreffer); neu: suche2.py (speichert Fehler nicht) -> such/treffer_roh.json
- auswerten.py: Charts nur aus dem Abschnitt der passenden Fassung (mehrere Infoboxen), Bubbling-Under raus; baue_json: DE-Höchstplatz nur bei Übereinstimmung
- art/alb_en.json (206), art/alb_de.json (53) geholt; alben.py -> alb_fakten.json; disko.py geschrieben (Charteintrag-Parser, Alben-Abschnitte übersprungen), Test mit Roy Black ok
- Suche zu langsam (429) -> abgebrochen; stattdessen Titel-Kandidaten raten: listen/en4_titel.txt, de4_titel.txt -> art/en4.json, art/de4.json; such/kandidaten.json
- baue_json: Autor-Satz + Soundtrack-Satz im Hintergrund; auswerten: writer/genre aus en-Infobox; kandidaten_waehlen.py geschrieben (wartet auf art/en4.json, de4.json)
- en4 fertig: kandidaten_waehlen -> 44 en-Treffer (such/treffer.json); de4 + disko laufen
- de4 fertig; kandidaten_waehlen erneut; baue_json: min(en,de)-Datum, Konflikt Jahr>Chartjahr -> aus_wissen mit Hinweis, Infobox ohne Interpret nur bei passendem Jahr, Album-first auch bei type ''
- disko (196 Seiten) + alb_en2/alb_de2 fertig; disko.py -> disko.json; baue_json neu
- hand.json: 8 Handeinträge aus Artikeltexten (Kincade, Gaucho Mexicano, Zug nach Nirgendwo, Kleiner Prinz, Bianca, Rudern, Miezekatze, Herzlichst); disko.py: Doppeltitel in umgekehrter Reihenfolge
- pruefe.py (Strukturprüfung) geschrieben; Ausgabe 476 Lieder, 464 geprüft; Fehler behoben (&nbsp;)
- 05:1x Neustart/Fortsetzung: pruefe.py erneut -> 476 Lieder, 0 Fehler, 464 geprüft / 12 aus_wissen. Nächster Schritt: Stichproben (Inhalt), dann Bericht
- baue_json.py: Autor-Satz eingedeutscht ("and"->"und", (music)->(Musik) usw., "*"-Listenzeichen weg); neu gebaut, 0 Fehler. Sicherung alter Ausgabe: bau/ausgabe_vorher.json
- Lücke gefunden: 52 US-Einträge ohne Hot-100-Höchstplatz (Charttabelle im Artikel nicht parsbar). Plan: listen/us_nr1_titel.txt (Hot-100-Nr.-1-Listen 1960-79) -> art/us_nr1.json -> us_nr1.py ergänzt platz=1 + Wochen
- Auch prüfen: A Fifth of Beethoven (Album falsch = SNF-Soundtrack), Satisfaction ohne Album (US: Out of Our Heads)
- us_nr1.py -> us_nr1.json (492 Einträge, Wochensummen je Jahr = 52/53 ok); baue_json nutzt es (Titel+Jahr±1+Interpret-Wort), Feld chart.wochen_platz_1, chart.wochen_bedeutung, Quelle = en-Liste der Nr.-1-Hits
- us_peak_hand.json: 19 US-Höchstplätze aus Artikel-Fließtext von Hand -> alle 182 US-Einträge haben jetzt platz
- Album-Korrekturen in hand.json (Sicherung hand.vorher.json): Fifth of Beethoven (Album statt SNF), Satisfaction (Out of Our Heads US), Ballroom Blitz (Desolation Boulevard US 1975), In the Summertime, Crying in the Chapel, Mull of Kintyre (kein Album; London Town nur Bonus, Wings Greatest = Compilation). Belege: art/alb_nach.json
- baue_json: neue hand-Felder kaufen_extra, hintergrund_zusatz; original_album.hinweis fließt in Kauf-Hinweis
- Autor-Satz: "|" -> ", ", B-Seiten-Autoren weg; pruefe.py prüft jetzt auch | { } < >. Stand: 476 Lieder, 0 Fehler
- NEU (läuft): Ergänzung Disco-/Schlager-Klassiker, die in keiner Liste stehen (~18 Kandidaten). Datei erg_kandidaten.json -> art/erg_de.json, art/erg_en.json; neue Einträge werden HINTEN an lieder_verkn.json angehängt (nr ab 476, hand.json-Schlüssel bleiben gültig), quelle_liste="ergaenzung"; baue_json bekommt eigenen Zweig. Nur aufnehmen, was Wikipedia mit DE-Chartplatz belegt.
- Ergänzung: 16 Lieder (2 weggelassen: Get Up and Boogie, Tanze Samba mit mir – kein passender Artikel). erg_anhaengen.py hängt an (aus lieder_verkn.vor_erg.json), auswerten.py lädt art/erg_*.json; fakten.json 492, alte 476 unverändert. Sicherungen: *.vor_erg.*. Chartwerte aus Fließtext: erg_kandidaten.json chart_hand. Nächster Schritt: baue_json Zweig "ergaenzung"
- alben.py liest auch art/alb_en3/alb_de3 (9+1 neue Alben); alb_fakten 277, alte unverändert
- baue_json: Zweig "ergaenzung" (chart_hand / de_charts / en_charts), auswahl "Ergänzung Disco|Schlager", Kopf-Hinweise ergänzt
- FEHLER BEHOBEN: (1) Album-vor-Single nur noch bei sicher früherem Datum (Monat 0 zählt nicht) -> 2 Lieder korrigiert; (2) Single-Datum aus "X (Album) / Y (Single)" nahm Albumdatum -> 9 Lieder jetzt korrekt Album zuerst (Come Together, Whole Lotta Love, Cecilia, Y.M.C.A., Wooden Heart, Monday Monday, Sunshine of Your Love, I Feel Love ...)
- Stand: 492 Lieder, 480 geprüft, 0 Fehler. Nächster Schritt: Schluss-Stichprobe, Bericht
## FERTIG (05:27)
- Ausgabe: arbeit/musik/daten/charts-1960er-1970er.json – 492 Lieder (195 DE-Nr.1, 99 DE-Jahres-Top-10, 182 US-Jahres-Top-10, 16 Ergänzung Disco/Schlager), 480 geprüft (97,6 %), 12 aus_wissen, JSON gültig, pruefe.py 0 Fehler
- Offen/unsicher: Kauf-Links nur Suchlinks; 24 DE-Einträge ohne Höchstplatz; 32 mit unklarer Reihenfolge Single/Album (markiert); 103 ohne Label; 60er-Wochen Näherungen
- Bericht an Hauptsitzung übergeben
