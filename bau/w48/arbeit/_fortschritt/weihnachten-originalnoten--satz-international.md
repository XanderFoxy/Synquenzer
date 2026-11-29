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
