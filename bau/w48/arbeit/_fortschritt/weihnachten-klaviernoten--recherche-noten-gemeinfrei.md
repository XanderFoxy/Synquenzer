# Fortschritt: weihnachten-klaviernoten / recherche-noten-gemeinfrei
Start: 2026-11-29
- [ ] Bestand sichten (noten/, Parser einlesen.js)
- [ ] Recherche Quellen (IMSLP/Mutopia/Commons) -> daten-roh/noten-gemeinfrei.json
- [ ] 12 eigene Klavierfassungen MusicXML
- [ ] Parser-Test
Nächster Schritt: Bestand sichten
## Stand 1 (Bestand gesichtet)
- Parser: klavier/app/js/einlesen.js -> einlesen(text,name); staves=2 -> oben/unten
- Vorlage-Bauskript Melodien: arbeit/musik/weihnachten-bausteine/noten_bau.py (Token "C4:4:Silbe", divisions=4)
- Wikipedia-Rohtexte (Notenbeispiele LilyPond) geholt nach arbeit/weihnachten-app/_bau/klavier/roh-wiki/ (+ _scores.txt)
- Werkzeug: _bau/klavier/werkzeug/wiki_holen.py
Nächster Schritt: LilyPond-relative-Leser + Klavier-Bauskript schreiben
## Stand 2
- Netz: nur *.wikipedia.org per curl erreichbar (IMSLP/Commons/CPDL/Mutopia geblockt). WebSearch geht (URLs bestätigen).
- Links aus Wikipedia-Vorlagen (IMSLP2/ChoralWiki/Commonscat/Datei) -> _bau/klavier/roh-wiki/_links.txt (Werkzeug links_ziehen.py)
- Melodie-Quellen (LilyPond in Wikipedia) -> roh-wiki/_scores.txt, _scores2.txt
- Auswahl 12 (+evtl. Jingle Bells): stille-nacht, o-tannenbaum, o-du-froehliche, leise-rieselt, alle-jahre-wieder, ihr-kinderlein-kommet, kling-gloeckchen, lasst-uns-froh, morgen-kommt-der-weihnachtsmann, joy-to-the-world, o-come-all-ye-faithful, hark-the-herald
Nächster Schritt: werkzeug/ly_lesen.py (relative-Leser) + klavier_bau.py
## Stand 3
- werkzeug/ly_lesen.py fertig (relative-Leser, Transposition, Silben)
- Fakt: Eduard Ebel 1839–1905 (de-wiki), NICHT †1929 -> Text gemeinfrei seit 1976; Melodie Urheber unbelegt. Originaltext: "still und starr liegt der See".
- Entscheidungen: Lyrics je Note explizit mit "_" fuer Melisma; LH-Muster Grundton+Akkord, Stimmfuehrung automatisch (3 Toene, 7er ohne Quinte)
Nächster Schritt: werkzeug/klavier_bau.py + lieder_klavier.py (Liederdaten) schreiben
## Stand 4
- werkzeug/klavier_bau.py + lieder_klavier.py + bauen.py fertig; 13 Klavierfassungen gebaut nach arbeit/weihnachten-app/daten/noten/<id>-klavier.musicxml (vorhandene Melodie-Dateien unberuehrt)
- Bau-Bericht: _bau/klavier/bau-bericht.json (keine Kollisionen RH/LH; Fremdtoene = Durchgaenge, geprueft)
Nächster Schritt: Node-Parsertest (einlesen.js), dann Recherche-JSON
## Stand 5
- Parsertest OK fuer alle 13 Klavierdateien (werkzeug/parser_test.mjs -> _bau/klavier/parser-test-ergebnis.txt, Fehler 0)
- Jingle-Bells-Oktavfehler behoben (g,4.), Grundton jetzt am tiefsten Akkordton (weniger Sprung)
- Melodien+Silben geprueft: _bau/klavier/zeige.txt
Nächster Schritt: Recherche-JSON daten-roh/noten-gemeinfrei.json (>=20 Lieder, Links aus Wikipedia-Vorlagen + WebSearch-Bestaetigung)
## Stand 6
- Commons-Lizenzen ueber de.wikipedia-API geholt -> _bau/klavier/roh-wiki/_commons_meta.json (Werkzeug commons_meta.py; en-API 429 -> de-API nehmen)
- Fakten-Korrekturen fuer lieder_klavier.py offen: Kling Gloeckchen Text Enslin 1854, Melodie Urheber unbekannt (nicht Widmann); Ihr Kinderlein Text um 1808/10
Nächster Schritt: WebSearch IMSLP/Mutopia-URLs bestaetigen, dann JSON schreiben
## Stand 7
- 14 Klavierdateien gebaut + Parsertest OK (neu: stille-nacht-original-klavier = Grubers Originalmelodie zweistimmig, D-Dur; RH 2 Stimmen)
- Fakten korrigiert (Kling: Enslin 1854/Melodie unbekannt; Kinderlein: Text um 1808/10)
- Bestaetigte URLs (WebSearch): IMSLP Nutcracker suite/ballet, Judas Maccabaeus HWV 63 (+ Datei Tochter Zion Ed.Kleemeyer), Festgesang WoO 9, Mozart K.265, Joy to the World (Mason), Kirkpatrick-Kategorie, Silcher "Alle Jahre wieder", Silcher Kinderlieder, Pierpont-Kategorie, Schulz-Kategorie; Mutopia: GruberFX-Liste, stille-orig (.ly/.pdf), First Noel id=1243, Es ist ein Ros id=1175, Adeste id=367; CPDL Category:Christmas
Nächster Schritt: werkzeug/json_bauen.py -> daten-roh/noten-gemeinfrei.json
## Stand 8 – FERTIG
- daten-roh/noten-gemeinfrei.json: 27 Lieder (Array), 14 mit eigener Datei, JSON geprueft (werkzeug/json_bauen.py)
- 14 Dateien daten/noten/*-klavier.musicxml, XML wohlgeformt, Parsertest 0 Fehler
- Offen (Hauptsitzung): Bereich "Klaviernoten" in der App einbauen; neue Dateien in sw.js REST + VEROEFFENTLICHEN.txt, VERSION hochzaehlen; sw.js NICHT angefasst
