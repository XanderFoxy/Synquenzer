# Recherche „Serien der 80er“ – Fortschritt
Ziel: arbeit/fanseiten/daten/achtziger.json (>=60 Serien, stand "Nov 2026")
Teildateien: arbeit/fanseiten/daten/achtziger-teile/*.json (je Block ein Array von Serien) -> am Ende mit bau.py zusammenführen

## Netz-Lage (wichtig)
- curl: alles gesperrt (Proxy 403). WebFetch: nur de.wikipedia.org geht; justwatch, werstreamt.es, tvmovie gesperrt.
- WebSearch geht (liefert Zusammenfassung, Datum oft unklar) -> Streaming-Angaben daraus, als "laut Suche Nov 2026" markieren.
- quelle_verfuegbarkeit: JustWatch-DE-Suchlink https://www.justwatch.com/de/suche?q=<Titel>

## Serienliste (Plan, ~72)
A: Knight Rider, MacGyver, A-Team, Colt, Trio, Airwolf, Magnum, Miami Vice, Duke, Chips, Baywatch, Model&Schnüffler, Remington Steele, Hart aber herzlich, Mord ist ihr Hobby, Agentin mit Herz, 21 Jump Street, Engel auf Erden
D: Dallas, Denver-Clan, Falcon Crest, Fackeln im Sturm, Dornenvögel, Fame, Schöne und das Biest
K: ALF, Schrecklich nette Familie, Wer ist hier der Boss, Full House, Bill Cosby Show, Golden Girls, Familienbande, Unser lautes Heim, Wunderbare Jahre, Cheers, Grieche erobert Chicago, Roseanne, Parker Lewis(1990)
SF: TNG, V, Galactica 1980, Unglaubliche Geschichten, Zurück in die Vergangenheit, Twin Peaks(1990)
Z: He-Man, She-Ra, BraveStarr, Saber Rider, Transformers, Thundercats, Real Ghostbusters, DuckTales, Schlümpfe, Captain Future, Es war einmal der Mensch, Gummibärenbande, Chip&Chap, Turtles, Inspector Gadget, Fraggles, Alfred J. Kwak, Nils Holgersson, Garfield und seine Freunde
DE: Pumuckl, Schwarzwaldklinik, Traumschiff, Lindenstraße, Kir Royal, Monaco Franze, Das Boot, Drombuschs, Ich heirate eine Familie, Liebling Kreuzberg, Ein Fall für zwei, Irgendwie und Sowieso, Löwenzahn, Erbe der Guldenburgs

## Stand
- A-Team Wiki: ARD 12.03.1987 (Vorabend, 26 Folgen), RTL ab 1990 Rest; DVD Universal komplett 27 DVDs.
- Knight Rider Suche: Joyn wirbt mit allen Staffeln; Kauf Amazon/Apple; widersprüchlich -> "laut Joyn-Seite".

## Nächster Schritt
- a1.json fertig (7: KR, MacGyver, A-Team, Colt, Airwolf, Magnum, Miami Vice). Weiter: Trio (Wiki-URL Trio_mit_vier_Fäusten), Duke, Chips, Baywatch, Model, Remington, Hart aber herzlich, Mord, Agentin, 21 Jump, Engel -> a2.json
- a2.json fertig (6: Trio, Duke, Baywatch, Model, Remington, Mord). Engel auf Erden + 21 Jump Street gestrichen (Zeit). Weiter: Drama-Block d.json (Dallas, Denver, Falcon Crest, Fackeln, Dornenvögel, Fame, Schöne&Biest)
- d1.json fertig (4: Dallas, Denver, Falcon Crest, Fackeln). Dornenvögel/Schöne&Biest/Fame gestrichen. Summe bisher 17. Weiter: Komödie k1 (ALF, Schrecklich nette Familie, Boss, Full House, Cosby, Golden Girls)
- WICHTIG: curl auf de.wikipedia.org API geht! Skript achtziger-teile/wiki_holen.py holt Texte nach achtziger-teile/wiki/*.txt (alle Serien schon geholt), auszug.py zeigt Sender/DVD-Sätze.
- k1.json fertig (7: ALF, Schrecklich nette Familie, Boss, Full House, Cosby, Golden Girls, Wunderbare Jahre). Summe 24.
- Weiter: k2 (Familienbande, Unser lautes Heim, Cheers, Grieche, Roseanne, Parker Lewis) + sf (TNG, V, Galactica 1980, Unglaubliche Geschichten, Quantum Leap, Twin Peaks) – Streaming-Suchen stehen noch aus.
- k2.json (6) + sf.json (6) fertig. Summe 36. Weiter: Zeichentrick z1/z2 (19) – Wiki-Texte liegen in wiki/, nur Streaming-Suchen fehlen. Danach DE-Serien de.json (14), dann bau.py (Zusammenführen + Prüfen).
- z1.json fertig (10: He-Man, She-Ra, Saber Rider, Captain Future, Es war einmal, Gummibären, DuckTales, Schlümpfe, ThunderCats, Chip&Chap). Summe 46.
- Weiter: z2 (BraveStarr, Transformers, Real Ghostbusters, Turtles, Inspector Gadget, Fraggles, Kwak, Nils, Garfield) – Suchen; dann de.json.
- z2.json fertig (9). Summe 55. Weiter: de.json (14 deutsche Serien; Wiki-Texte liegen schon in wiki/), danach bau.py.
- de.json fertig (13; Das Boot gestrichen). Summe 68. Weiter: bau.py schreiben (Teile -> achtziger.json, Prüfungen: Pflichtfelder, doppelte ids, URLs, Markennamen-Hinweis), dann Bericht.
- FERTIG: achtziger.json gebaut (68 Serien, 0 Fehler, alle 68 Wikipedia-Links per API geprüft: wikicheck.py). Nur noch Bericht an Hauptsitzung.
