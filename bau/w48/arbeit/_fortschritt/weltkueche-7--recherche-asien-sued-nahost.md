# Weltküche 7 – Recherche Asien-Süd/Zentral + Nahost/Nordafrika (33 Länder)
Start: 29.11. 
Ziel: daten/neu/asien-sued-nahost.json ; Bausteine je Land: daten/neu/bau-asien-sued-nahost.json/<ISO2>.json
Format wie Geschwister daten/neu/asien-ost.json (referenz/korrekturen/neue_gerichte/weltberuehmt_vorhandene)
## Stand
- [ ] Bestand gelesen
- Länder fertig: (keine)
## Nächster Schritt
Bestand lesen, dann Land für Land Bausteine schreiben.
- [x] Bestand gelesen (asien_sued_zentral.json 14 Länder, nahost_nordafrika.json 19 Länder; keine Doppel-Länder)
- Werkzeug: arbeit/weltkueche/werkzeug-wk7/zusammenbau.py (Kurzform zutaten "m|e|z", quellen "titel|url" -> volles Schema)
- Wikipedia-Rohtexte zum Prüfen: scratchpad/dl-wk7/*.txt (curl ...?action=raw klappt; API = Ratenlimit; UNESCO-Seite gesperrt)
- Länder fertig (Bausteine): ALLE 33. Zusammenbau gelaufen -> daten/neu/asien-sued-nahost.json. Nächster Schritt: URL-Prüfung + Schlusscheck
- Plan (neu): KZ Baursak+Manty | KG Beschbarmak kirg.+Lagman | MV Mas riha | MN Khuushuur+Tsuivan | NP Sel roti+Dhido | PK Karahi+Sindhi Biryani+Haleem | LK Kottu+Hoppers+Ambul thiyal | TJ Sambusa+Shakarob | TM Palaw(Referenz)+Ishlekli | UZ Samsa+Lagman+Manty | EG Molokhia+Taameya+Fatta | DZ Rechta+Chorba frik+Mhadjeb | BH - | IQ Dolma+Quzi | IR Abgoosht+Fesenjan+Zereshk polo+Ash reshteh+Kashk-e bademjan | IL Israel. Salat+Meorav+Hamin | YE Bint al-Sahn+Shafut | JO Galayet bandora+Zarb | QA Machboos (Garnelen) | KW Machboos Laham | LB Kibbeh bil sanieh+Fattoush+Manakish+Shawarma+Baba ghanoush | LY Mbakbaka | MA Couscous 7 Gemüse+Harira+Tanjia+Rfissa+Zaalouk | OM Mashuai | SA Saleeg+Maqshush | SD Salata aswad/Dakwa+Asida | SY Muhammara+Fatteh+Kebab karaz | TN Kosksi+Lablabi+Harissa | AE Harees
## FERTIG (29.11.)
- Ergebnis: arbeit/weltkueche/daten/neu/asien-sued-nahost.json (349 KB, JSON geprüft) – 33 Länder, 79 neue Gerichte, 17 Korrekturen
- 6 Referenzgerichte neu: KG Beschbarmak kirg., QA Machboos Lamm, LB Kibbeh vom Blech, MA Couscous 7 Gemüse, TN Kosksi, AE Harees
- weltberühmt neu: Butter Chicken, Samosa, Schawarma, Baba Ghanoush, Couscous (MA), Kosksi, Harissa; vorhanden: Biryani, Couscous DZ, Falafel, Hummus, Taboulé, Tajine, Shakshuka
- URLs: 129 Wikipedia-Links geprüft (200), 2 tote entfernt; 5 UNESCO-Links nicht prüfbar (Host gesperrt), stammen aus Bestand
- Offen: UNESCO-Länderliste Harees (3 vs. 7 Länder) – als Korrektur „prüfen“ vermerkt
