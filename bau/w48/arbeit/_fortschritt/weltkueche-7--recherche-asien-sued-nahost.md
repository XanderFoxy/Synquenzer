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
- Länder fertig (Bausteine): AF BD BT IN KZ KG MV MN NP PK LK TJ TM UZ (Asien komplett) + EG DZ BH IQ JO IR IL YE QA KW LB  | offen: LY MA OM SA SD SY TN AE, dann zusammenbau.py + URL-Prüfung
- Plan (neu): KZ Baursak+Manty | KG Beschbarmak kirg.+Lagman | MV Mas riha | MN Khuushuur+Tsuivan | NP Sel roti+Dhido | PK Karahi+Sindhi Biryani+Haleem | LK Kottu+Hoppers+Ambul thiyal | TJ Sambusa+Shakarob | TM Palaw(Referenz)+Ishlekli | UZ Samsa+Lagman+Manty | EG Molokhia+Taameya+Fatta | DZ Rechta+Chorba frik+Mhadjeb | BH - | IQ Dolma+Quzi | IR Abgoosht+Fesenjan+Zereshk polo+Ash reshteh+Kashk-e bademjan | IL Israel. Salat+Meorav+Hamin | YE Bint al-Sahn+Shafut | JO Galayet bandora+Zarb | QA Machboos (Garnelen) | KW Machboos Laham | LB Kibbeh bil sanieh+Fattoush+Manakish+Shawarma+Baba ghanoush | LY Mbakbaka | MA Couscous 7 Gemüse+Harira+Tanjia+Rfissa+Zaalouk | OM Mashuai | SA Saleeg+Maqshush | SD Salata aswad/Dakwa+Asida | SY Muhammara+Fatteh+Kebab karaz | TN Kosksi+Lablabi+Harissa | AE Harees
