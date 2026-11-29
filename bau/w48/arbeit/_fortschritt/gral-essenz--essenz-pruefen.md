# Fortschritt: gral-essenz / essenz-pruefen (adversariale Prüfung Nur das Beste 1.1)
Start: 2026-11-29
## Erledigt
- (noch nichts) Fortschrittsdatei angelegt
## Nächster Schritt
- Struktur sichten (daten/, app/, test.cjs), dann Prüfpunkte 1-5
## Zwischenstand 1 (Fotos + Stichproben 1-5)
- Netz: commons/9to5google/ableton/bahn/1password per Fetch gesperrt; en.wikipedia API ok (Ratenlimit, Sammelabfrage nutzen); WebSearch geht.
- Fotos (Datei pruef-essenz/fotos_api.txt): 12/13 Urheber+Lizenz stimmen mit API. PROBLEM: Sapiens-Umschlag (buecher-geist-gesellschaft) als "Public domain"+trademarked, Umschlag 2014 -> in DE riskant -> foto entfernen (null).
- S1 Pixel 10a: UVP 549->649 € Okt 2026, Händler ab 400 € (t3n) OK; Quelle 9to5google unbelegt -> auf t3n.de/news/google-pixel-10a-preis-teurer-1766629/ umstellen.
- S2 Ableton EDU 50 %, nicht Upgrades, 20%-Aktion Live 12/13 nicht kombinierbar: OK (479 = 599-20 %).
- S3 Canon R50 399 € am 13.04.2026 OK.  S4 1Password 47,88/71,88 $ (5 Pers.) OK.  S5 D-Ticket 63 €, Job 44,10 € OK.
## Fixliste (noch anwenden in essenz-teil*.py bzw. _essenz.json)
- technik spar_umweg.quelle -> t3n
- buecher-geist-gesellschaft foto -> null
## Zwischenstand 2 (Stichproben 6-20, alle per WebSearch)
- essenz-zusammen.py: filme-horror in Ausnahmeliste (sonst Abbruch); Ausgabe identisch mit vorher (Backup pruef-essenz/_essenz_vorher.json)
- OK: Quest3 457,98 BW2025; Duck 9,99$/99,99$; RC-505 B-Stock 459/499; Launchkey Live 12 Lite; CeraVe 14,39/16,85; Ninja 277 Prime; Lavazza Rossmann 12,60; Leatherman billiger ab 127,20; Garmin UVP 749,99 (965 ab 499 unbelegt, schon "teilweise")
- FEHLER: AirPods Tiefstpreis 2026 = 177,64 € (Amazon, 16.06.2026, mydealz magazin 66559), nicht 186,99
- FEHLER: iPhone: seit 9.9.2026 Apple iPhone 17 256 GB 1.099 €, iPhone 16 128 GB 999 € (netzwelt 258428) -> Spar-Umweg veraltet
- FEHLER: Tausendundeine Nacht Ott dtv TB "Wie alles begann" 22,00 € (nicht 16)
- unsicher: 1%-Methode 12 € (eBay neu 15 €), Bildung 14 € (penguin 16?) -> bleiben als ca., schon markiert
## Zwischenstand 3: Fixes angewendet (Skript pruef-essenz/fix1.py; Vorher-Kopien in pruef-essenz/*.vorher.*)
- technik Quelle -> t3n; AirPods Tiefstpreis 177,64; iPhone Spar-Umweg neu (1.099/919/999); 1001 Nacht 22 €; Sapiens-Foto entfernt
- _essenz.json neu erzeugt (essenz-zusammen.py)
## Nächster Schritt: Horror 10 Stichproben, dann Ab-18, Affiliate, Name, UI-Test
- Horror 10 Stichproben (de.wikipedia API, pruef-essenz/horror_stichproben.txt): 10/10 Regie+FSK stimmen
- Ab18 ok (0 Bilder, laut Presse 56x, keine Motor-Bauanleitung/explizit abgeraten, keine Porno-Links, Gate-Text ok, ab18 nicht in suche/index). Affiliate: 4978 Links, 0 verdächtig. Rest-Gral nur Zitate/Redewendungen + Kelch-Symbol (offen).
- Neu gebaut (Version 20261129-8016cc82), test.cjs: 586 OK (Aufruf: NODE_PATH=$(npm root -g) node werkzeug-app/test.cjs app pruefbilder)
- fix2: Bildung 14 -> 16 € (penguin.de) in essenz-teil1.py; fix3_daten.py: Bereichsdaten Bildung 16 €, 1001 Nacht 22 € (Vorher-Kopien pruef-essenz/daten-vorher/)
- Name/Nr.1-Prüfung (pruef-essenz/name_nr1.cjs): 25/25 Bereiche Nr.-1-Karte oben, 0x "Gral" im sichtbaren Text. Offener Punkt: Kelch-Symbol als Logo.
- Neu gebaut 20261129-3f68b4f5; nächster Schritt: test.cjs erneut, dann Bericht
- test.cjs nach letztem Bau: 586/586 OK (_test_lauf3.txt). FERTIG – nur noch Bericht.
