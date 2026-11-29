# Fortschritt: weihnachten-originalnoten / satz-international
Start 29.11. – Ordner daten/noten/original angelegt.
Nächster Schritt: bestehende Notensätze + Konventionen sichten.
## Stand 1 (Bestand gesichtet)
- Vorhandene Werkzeuge (Nachbaraufgabe): arbeit/weihnachten-app/_bau/klavier/werkzeug/ (ly_lesen.py, klavier_bau.py, parser_test.mjs); Wiki-Rohtexte in _bau/klavier/roh-wiki/ (en/de, mit <score>: Hark (SATB, IMSLP-Vorlage), Joy (Mason 1839 Modern Psalmist No.144 SATB), Tochter Zion de/en)
- Netz: curl nur *.wikipedia.org (en oft 429). Commons/IMSLP/archive per curl NICHT. WebFetch/WebSearch testen.
- Eigener Werkzeugordner (keine Kollision): arbeit/weihnachten-app/_bau/original-int/
Nächster Schritt: Quellen per WebFetch (Mutopia .ly, hymnary) testen
## Stand 2 (Quellenlage)
- Erreichbar: de/en.wikipedia (Rate-Limit, langsam!), raw.githubusercontent.com (Mutopia-Quelltexte: .../MutopiaProject/master/ftp/<Pfad>), WebSearch. NICHT: Commons/upload, IMSLP, CPDL, mutopiaproject.org, gutenberg, archive.org, fr/nl/... wikipedia.
- Geholt: roh/mutopia/antioch.ly (cyberhymnal, Dunlop), mendelssohn.ly (Pfad Mendelssohn-BartholdyF/mendelssohn/)
- Fakt Jingle Bells (en-wiki): Original 1857 As-Dur, Refrain-Akkorde As–Es/G–Fm–C–Des–As/Es–Es7–As; Strophe fast gleich wie heute; Text-Unterschiede: hills/fields, Oh what sport/What fun it is, joy/fun.
## Stand 3 (Quellen je Lied)
- Tochter Zion: original = Erstdruck Ranke/Reichardt G-Dur 4/4 SATB (de-wiki <score>, Quelle Reichardt "Christliche liebliche Lieder" Nr.12, Cranz Hamburg); Handel-Bezug laut de-wiki: ATB = Händel T.57-72 (außer T.13-14), Sopran T.5-8 aus Varianten T.29-30/55-56. Standard = F-Dur 2/2 SATB (en-wiki <score>).
- Joy: original = Mason 1839 Modern Psalmist No.144 SATB (en-wiki). Mutopia antioch.ly (cyberhymnal, Tippfehler moeglich).
- Hark: SATB en-wiki (IMSLP PMLP576994) == Mutopia mendelssohn.ly (cyberhymnal) -> Cummings-Harmonisierung (en-wiki: Cummings' original harmonisation bis heute fuer Str.1-2)
- Parser einlesen.js: ignoriert Wiederholungen + Liedtext -> Wiederholungen ausschreiben.
- Offen: Jingle 1857 Refrain-Noten, O Holy Night Original-Tonart, Deck/WeWish/FirstNoel Originalnoten (keine Notenquelle erreichbar)
## Stand 4 (Entscheidung, Ehrlichkeit)
- Original-Dateien NUR wo Notenquelle belegt: joy (Mason 1839 SATB), tochter-zion (Erstdruck G-Dur SATB), hark (Cummings-Harmonisierung, 2 heutige Abschriften, nicht am Druck 1856 geprueft -> unsicher)
- KEINE Original-Datei (Quelle nicht erreichbar, nicht erfinden): jingle-bells 1857, o-holy-night 1847 (Es-Dur laut IMSLP-Katalog), deck-the-halls 1862/1794, we-wish 1935 Warrell (1883-1939, "I wish you"), first-noel (Gilbert 1823/Sandys 1833)
- Standard: hark/tochter = SATB-Satz; joy/jingle(Refrain)/deck/wewish/firstnoel = Melodie + eigene LH (klavier_bau.py der Nachbaraufgabe importiert); o-holy-night: keine Datei (Rhythmus aus dem Gedaechtnis nicht sicher)
- Liedtext nur wo Silbenverteilung sicher: tochter, hark, deck, wewish, jingle-Refrain. NICHT joy (Quelle widerspruechlich), first-noel.
- Deck gegengeprueft mit Nottingham-ABC (roh/nottingham/..xmas.abc, "Nos Galan")
Naechster Schritt: werkzeug/ly2.py (Parser) + satz.py (SATB-MusicXML)
## Stand 5 (Werkzeuge)
- _bau/original-int/werkzeug/: ly2.py (LilyPond-Leser, Akkorde, unfold nach relative-Aufloesung, \bezug-Reset), satz.py (SATB->Klavier MusicXML 4.0), quellen.py (Stimmen aus Wiki-Rohtext), probe.py, vergleich_hark.py
- Hark: Sopran in en-wiki(IMSLP) und Mutopia identisch, Mittelstimmen weichen ab -> KEIN "Original" (Cummings 1856 unbelegt); Standard = en-wiki-SATB
- Joy Mason: 20 Takte 2/4 geprueft (Tenor D3-D4, Bass Orgelpunkt D2 T.9-12)
- Tochter Erstdruck: 16 Takte A+B geparst ok; Form A B A (A mit \bezug neu)
Naechster Schritt: lieder_int.py + bauen_int.py schreiben, bauen
## Stand 6 (gebaut)
- 9 Dateien in daten/noten/original/: joy-to-the-world-original, tochter-zion-original, tochter-zion-standard, hark-the-herald-angels-sing-standard (SATB, satz.py); joy-/jingle-bells-/deck-the-halls-/we-wish-you-a-merry-christmas-/the-first-noel-standard (Melodie+LH, klavier_bau)
- Daten: _bau/original-int/werkzeug/lieder_int.py, Bau: bauen_int.py, Bericht: _bau/original-int/bau-bericht.json
Naechster Schritt: pruefen.py (Taktfuellung/Ties/Tonart) + Node-Parsertest + Sichtpruefung
## Stand 7
- Balken (balken.py) eingefuegt, pruefen.py: 9/9 OK, parser_test.mjs (einlesen.js): 9/9 OK, OSMD-Bilder _bau/original-int/pruef/bilder/*.png ohne Konsolenfehler
- Joy: Wikipedia: erste Fassung 1836 (andere Harmonisierung), 1839 nah an heute, heute meist 1848 -> Titel/Etikett korrigiert
- international.json geschrieben (werkzeug/json_int.py): 8 Lieder, 9 Dateien; ohne Original: jingle, o-holy-night, hark, deck, we-wish, first-noel; o-holy-night auch ohne Standard
Naechster Schritt: Endpruefung, Bericht
## Stand 8 – FERTIG
- Endpruefung: pruefen.py 0 Fehler (pruef/xml-pruefung.txt), einlesen.js 0 Fehler (pruef/parser-test-ergebnis.txt)
- Offen (braucht Netzfreigabe imslp.org + upload.wikimedia.org): Originale Jingle 1857, O Holy Night 1847 (+Standard), Hark (Festgesang/Cummings), Deck 1794/1862, We Wish (Warrell 1935), First Noel (1823/1833, Stainer 1871)
- sw.js / App NICHT angefasst (Hauptsitzung)
