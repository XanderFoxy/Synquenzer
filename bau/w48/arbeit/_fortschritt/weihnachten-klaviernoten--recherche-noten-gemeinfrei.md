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
