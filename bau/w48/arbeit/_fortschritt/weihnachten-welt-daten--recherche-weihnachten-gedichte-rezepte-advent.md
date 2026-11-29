# Fortschritt: Recherche Weihnachten Gedichte/Rezepte/Advent
Ziel: arbeit/musik/daten/weihnachten-extras.json
Bausteine in scratchpad/arbeit/musik/weihnachten-extras-bau/ (gedichte.json, rezepte.json, advent.json) -> am Ende zusammenfuegen.

## Stand
- [x] Gedichte: 18 fertig -> bau/gedichte.json (Skript gedichte_bau.py, Wikipedia-Texte in wp_texte.json)
- [x] Rezepte: 22 (bau/rezepte_teil1.json + rezepte_teil2.json)
- [x] Adventskalender: 24 (bau/advent.json)
- [x] Adventssonntage 2026 geprueft
- [x] Zusammengefuegt (bau/zusammen.py) -> arbeit/musik/daten/weihnachten-extras.json (92,6 kB), python3-Pruefung ok

## Naechster Schritt
FERTIG. Offen: Gedichte ohne Wikipedia-Abgleich gegen Wikisource gegenlesen (Wikisource im Sitzungsnetz gesperrt).

## Notiz 1 (Netz)
- Netz: nur de/en.wikipedia.org erreichbar (Wikisource, Gutenberg, zeno gesperrt). Hilfsskript bau/wp.py (Suche + Wikitext).
- Wikipedia hat Volltext: Anna Ritter "Vom Christkind", Claudius "Ein Lied hinterm Ofen zu singen", Rossetti "In the Bleak Midwinter"; Teile: Storm KR (Handschrift-Fassung), Hoffmann "Der Traum" (10 Zeilen), Moerike Christblume (1 Strophe).
- Wikisource-Seitentitel belegt via Interwiki: "Advent (Es treibt der Wind im Winterwalde)", "Ein Lied hinterm Ofen zu singen", en: "A Visit from St. Nicholas", "In the Bleak Midwinter"; Gutenberg eText 17135 (Night before Christmas 1912).
- Plan Gedichte (18): Storm KR, Eichendorff, Rilke Advent, Rilke wunderweisse Naechte, Ritter, Moore, Hoffmann Traum, Heine Drei Koenige, Fontane Noch einmal, Busch Der Stern, Goethe Christgeschenk, Morgenstern Advent, Claudius, Rossetti, Longfellow Christmas Bells, Storm Weihnachtslied, Hardy The Oxen, Tennyson Ring out.

## Notiz 2 (Rezepte-Fakten, Wikipedia-Auszuege in bau/ex/)
- Stollen: "Dresdner Stollen" g.g.A. seit 2010; Butterbrief 1491 (Legende); Zeithainer Lustlager 1731.
- Nuernberger Lebkuchen g.g.A. seit 1.7.1996; Elisen = feinste Oblatenlebkuchen.
- Bethmaennchen: Legende 1838 Gautenier, umstritten (Bethmann +1826). Zimtstern: Schwaben, >=25% Mandeln, <=10% Mehl.
- Vanillekipferl: Wien, Legende 1683. Spekulatius: NL/BE, Nikolaustag. Pfeffernuss: "Pfeffer"=exot. Gewuerze, Offenbach.
- Feuerzangenbowle: Roman Spoerl 1933, Film 1944. Gluehwein: Conditum paradoxum, Rezept Wackerbarth 1834.
- Gans: von Martinsgans, Advent frueher Fastenzeit. Christmas Pudding: Stir-up Sunday erst spaetviktorianisch; 13 Zutaten = Mythos; Silbermuenze.
- Eggnog: Wort 1775 (Boucher), evtl. aus Posset. Gingerbread men: Hof Elisabeth I. Buche: 1879 erstmals erwaehnt. Lussekatt: 13.12., S-Form julgalt. Roscon: 6.1.
- Rezepte-Baustein: bau/rezepte_bau.py -> rezepte.json (22 Stueck geplant inkl. Butterplaetzchen)
- Rezepte Teil 1 (9 Gebaeck) fertig: bau/rezepte_teil1.json. Naechst: rezepte_teil2.py (Getraenke, Essen, international)
- Rezepte Teil 2 (14) fertig: bau/rezepte_teil2.json. Naechst: advent.py (24 Tuerchen)
- Adventssonntage 2026 per python geprueft: 29.11., 6.12., 13.12., 20.12. (6.12. Nikolaus und 13.12. Lucia fallen auf Sonntage). Advent-Baustein: bau/advent.py
- advent.json fertig (24). URL-Check laeuft (urlcheck.py). Naechst: zusammen.py -> daten/weihnachten-extras.json
