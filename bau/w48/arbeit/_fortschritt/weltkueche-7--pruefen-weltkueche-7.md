# Prüfrunde Weltküche 7 – Fortschritt
Start 2026-11-29. Schritt 1: Struktur sichten.
- Stichprobe gezogen: werkzeug-wk7/pruef7/stichprobe.py, IDs in werkzeug-wk7/pruef7/stichprobe_ids.json (30, Seed 2911). Anzeige: werkzeug-wk7/pruef7/zeige.py
- Gesamt 788 Gerichte.
- Europa 7 geprüft: ok. Offen: Sarmale "Taste of Europe Platz 3" prüfen; Einheit "Stk Stangen"/"Stk Scheiben" (nl-erwtensoep) doppelt.
- Asien 7 geprüft: ok (Biryani, Mutabbaq Samak, Dolma, Imam bayildi, Nasi katok, Sel roti, Gado-gado).
- Afrika 6 geprüft: inhaltlich ok. Offen: ID "et--3" (aus äthiop. Schrift entstanden) – prüfen, wie viele solche IDs, ggf. in ergaenzen.py lesbar machen (Fassung 7 unveröffentlicht).
- Amerika/Ozeanien 10 geprüft: inhaltlich ok. Offen: "1 Stk Stück Ingwer" (fj-curry) -> systematisch Einheit-Doppelungen suchen; "2 Zehe" Plural prüfen (app.js).
- Einheiten "Stk Stück/Stangen" harmlos: App zeigt bei Stk nur die Zahl. "Zehe" wird von app.js gebeugt. Kein Fehler.
- Sarmale Platz 3: Netz zur Quelle (novinite) gesperrt; passt zu BG Platz 1 / LT Platz 2 derselben Quelle -> belassen.
- FEHLER gefunden: IDs et-, et--2..6, er- (Originalname in äthiop. Schrift -> leerer Slug). Alle neu in F7 (alte IDs et-doro-wat, et-kitfo, er-tsebhi-* bleiben). Fix in skripte/bau_app.py: Slug-Rückfall auf Klammerinhalt bzw. Namen. Alte IDs: werkzeug-wk7/pruef7/alt/ (aus Sicherung).
- ID-Fix gebaut: bau_app.py (gericht_slug), Neubau ok, 788 Gerichte, alle 296 alten IDs vorhanden, ET/ER jetzt et-injera, et-tibs, et-yemisir-wat, et-gomen, et-firfir, et-genfo, er-hilbet. sw.js Version weltkueche-7-18c1eef5. Sicherung alte bau_app: werkzeug-wk7/pruef7/bau_app.vor-pruef7.py
- Nächster Schritt: Querprüfung aller 788 (Mengen, Arbeitsnotizen), dann Tests.
- Querprüfung aller 788 (werkzeug-wk7/pruef7/quer.py): Mengen/Zeiten/Portionen ok; 1 Arbeitsnotiz gefunden: Tschad la-boule "(siehe vorhanden)" -> "(steht hier ebenfalls)" in daten/neu/afrika.json + bau-afrika.json/TD.json (Sicherung werkzeug-wk7/pruef7/afrika.vor-pruef7.json). Neubau: Version weltkueche-7-e074ff9c.
- Nächster Schritt: Tests (node --check, pruefung.js, logik, offline, gegenprobe).
- pruefung.js grün (lauf: werkzeug-wk7/pruef7/lauf-pruefung.txt)
- logik 22 ok, offline 94 ok; gegenprobe 2 Läufe je 1 Ruckler 54 ms an wechselnder Stelle (Suche/Filter Alle) = Messrauschen, kein Code geändert
- gegenprobe 3. Lauf: wieder 1 Ruckler 51 ms bei "Filter Alle" (Grenze 50, 194 Karten in einem innerHTML). Kein Code geändert -> als offener Punkt melden (Vorschlag: Liste in Stücken zeichnen).
- README.md: Absatz "Prüfrunde Fassung 7" ergänzt. Veröffentlichungsliste unverändert.
- FERTIG bis auf Bericht.
