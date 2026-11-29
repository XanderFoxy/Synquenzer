# Fortschritt: Recherche Charts 1990er (Original-Finder)
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-1990er.json
Bausteine: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/charts-1990er.json-bau/
Vorlage: Skripte aus arbeit/musik/charts80-bau kopiert (hole_seite.py, suche.py, batch_hole.py, finde_artikel.py)

## Erledigt
- Ordner angelegt, Skripte kopiert

## Nächster Schritt
- listen/de_nr1_1990..1999.json von de.wikipedia holen
- jahr_11_20.txt: 1990 drin (WebSearch extended). nr1: parse_nr1.py -> nr1_alle.json (93 Zeilen)
- jahr_11_20.txt: 1991, 1992 drin
- jahr_11_20.txt: 1993, 1994 drin
- jahr_11_20.txt: 1995, 1996 drin (1996 Pl.14 unsicher)
- jahr_11_20.txt: 1997, 1998 drin
- jahr_11_20.txt: 1999 drin -> KOMPLETT 1990-1999 (1999 Reihenfolge weniger sicher)
- baue_basis.py -> lieder_basis.json (201 Lieder nach Kelly-Fix)
- de_art.json: 117 bekannte de-Artikel geholt (batch_hole.py, mit en-langlinks). de-Infobox Song: Veröffentlichung, Album; {{Charts|DEU-S|Platz|Wochen}} = DE-Höchstplatz+Wochen
- such_de.json: Suche fehlender de-Artikel läuft (finde_artikel.py, Log such_de.log)
- Nächster Schritt: fehlende de-Artikel holen (de_art2.json), dann en-Artikel (en_art.json) für Label/Release; parse_art.py schreiben
- Wikipedia-Suche (list=search) stark gedrosselt (429) -> abgebrochen nach 19 (such_de.json). Statt Suche: kandidaten.py (Titelvarianten) + batch_hole.py -> de_kand.json (läuft)
- en_art.json: 112 en-Artikel (über de-langlinks). en-Infobox liefert label, released, album (+Link), {{YouTube|ID}} = offizielles Video
- wtparse.py: Hilfsfunktionen (find_templates, split_params, plain, first_link, year, norm)
- de_titel_je_lied.json, en_titel_je_lied.json erzeugt; en-Kandidaten kand_en.json -> en_kand.json (läuft)
- notizen/notizen_a.json (93 Nr.-1-Lieder) + notizen/notizen_b.json (108 Top-20-Lieder): hintergrund-Texte, Schlüssel = Titel wie in lieder_basis.json
- Ergänzungen (7 Eurodance + 7 UK/US) erg_en.txt/erg_de.txt -> in en_kand.json/de_kand.json geholt; manuelle Treffer 2. Runde (kand2_*.txt)
- resolve.py -> roh.json (215 Lieder inkl. 14 Ergänzungen 202-215 aus ergaenzungen.json); Alben-Liste alben_en.txt -> alben_en.json (holen)
- alben_en.json: 156 en-Albumartikel geholt. Nächster Schritt: resolve.py Jahr-bewusste Infobox-Wahl, dann baue_json.py (Endformat) + manuell.json (Cover/Sonderfälle)
- baue_json.py -> stufe1.json (215, Rohfassung). notizen_erg.json für 202-215. Nächster Schritt: Durchsicht + manuell.json
- review.txt = Übersichtstabelle stufe1. Gefundene Baustellen: Label-Parsing ('|'), Platz>20 verwerfen + en {{single chart|Germany}} als Ersatz, Overrides für 5,65,73,125,140,121,191,201,78 + Cover 22,33,40,82,92,148,161,183 + aus_wissen-Fälle
- manuell.json (Overrides/Cover/Vorlagen, 60 Einträge) geschrieben; baue_json.py erweitert (Label, Platz>20, en-Peak, chart-Override, compilation_ist_original)
- ENDFASSUNG geschrieben: arbeit/musik/daten/charts-1990er.json (endfassung.py aus stufe1.json). 215 Lieder (93 Nr.1, 108 Top20, 7 Eurodance, 7 UK/US), 206 geprüft, 9 aus_wissen, 156 mit Video-ID. Strukturprüfung ok.
- Nächster Schritt: Stichproben-Durchsicht (Labels, Daten, Plätze), dann Bericht
- Jahrescharts-Abgleich: 144 Plätze stimmen mit Liedartikeln, 1 Widerspruch (Computerliebe 1995: 17 vs 27). Feld beleg je Jahrescharts-Eintrag. Endfassung neu geschrieben.
- FERTIG. Bericht an Hauptsitzung. Offene Punkte siehe Bericht.
