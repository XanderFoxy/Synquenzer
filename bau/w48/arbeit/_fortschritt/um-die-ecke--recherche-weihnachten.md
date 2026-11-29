# Um die Ecke – Recherche Weihnachten (Fortschritt)
Ziel: arbeit/umdieecke/daten/weihnachten.json (~28 Kniffe), Bausteine in arbeit/umdieecke/bau-weihnachten.json/

## Stand 29.11.2026
- Ordner angelegt; Wikipedia-Auszüge in arbeit/umdieecke/wiki/ (de_*.txt), Hol-Skript arbeit/umdieecke/wiki_hol.py (langsam, Rate-Limit beachten!)
- Belegt aus Wikipedia: Lebkuchengewürz-Zusammensetzung, 1-2-3-Mürbeteig, Heidesand (Rolle+Scheiben), Glühwein (<80 °C, Alkohol ab 78 °C), Kinderpunsch=Früchtetee, Rumkugel, Gebrannte Mandeln, Fettreif, Furoshiki, Vanillezucker vs Vanillinzucker (1 g Schote/16 g Zucker), Eiweißglasur, Paraffin 50-60 °C, Kerze (Docht, Zugluft, Brandursache Beaufsichtigung)

## Kniff-Liste (geplant, 28)
plaetzchen: k01 erdnuss-3-zutaten, k02 backmischung-kekse, k03 cornflakes-crossies, k04 rolle-statt-ausstechen(1-2-3), k05 blaetterteig-schweineohren, k06 lebkuchengewuerz-mischen, k07 mythos-roher-teig
lebkuchenhaus: k08 butterkeks-haus-milchkarton (+Eiweißglasur)
getraenke: k09 gluehwein-gewuerzbeutel, k10 kinderpunsch-fruechtetee, k11 mythos-alkohol-verkocht, k12 trinkschoko-aus-schokofiguren
konfekt: k13 quarkstollen-konfekt, k14 rumkugeln-aus-resten, k15 gebrannte-mandeln-pfanne, k16 schokobruch
deko: k17 orangenscheiben, k18 butterbrottueten-stern, k19 klopapierrollen-stern, k20 zweige-handstrauss
verpacken: k21 tuch-furoshiki, k22 packpapier-kartoffeldruck
geschenke: k23 backmischung-im-glas, k24 vanillezucker-schote, k25 kerzen-aus-resten(vorsicht)
kranz_kerzen: k26 kranz-ohne-rohling, k27 wachsfleck-buegeleisen, k28 finger_weg echte-kerzen-am-baum/trockener-kranz

## Nächster Schritt
WebSearch: BfR roher Teig, Alkohol-Rest beim Erhitzen, Adventskranz-Brände, §39 BNatSchG, Geschenkpapier-Entsorgung, Preise. Dann Bausteine schreiben.
- Belege gesammelt in arbeit/umdieecke/belege-weihnachten.md (29.11.)
- 29.11.: Preise+Belege Teil 2 in belege-weihnachten.md ergänzt (Butter 1,15 €, Kuvertüre 1,99 €, Strom 38 ct). Nächst: letzte Suchen (Crossies, Klopapierrolle, Lebkuchenhaus Butterkeks, Wachsbrand), dann Bausteine b1..b8 schreiben.
- 29.11.: Recherche abgeschlossen (alle Belege in belege-weihnachten.md, inkl. Glühwein 4,60 €/Tasse, Nordmann 25–33 €/m, Ilex besonders geschützt, Wunderkerze 1100 °C, Wichern 1839). Commons-API nicht erreichbar → bild: null überall.
- Nächst: Bausteine b1_plaetzchen.json … b8_kranz.json in bau-weihnachten.json/ schreiben (Inhalte gemäß Kniff-Liste oben), dann zusammenbauen mit bau.py.
- b1_plaetzchen.json fertig (7 Kniffe, gültig). Nächst: b2_lebkuchenhaus, b3_getraenke
- b2_lebkuchenhaus (1) + b3_getraenke (4) fertig, gültig. Nächst: b4_konfekt, b5_deko
- b4_konfekt (4) + b5_deko (4) fertig, gültig. Nächst: b6_verpacken, b7_geschenke, b8_kranz_kerzen, dann bau.py
- b6_verpacken (2) + b7_geschenke (3) fertig, gültig. Nächst: b8_kranz_kerzen, dann bau.py
- b8_kranz_kerzen (3) fertig; bau-weihnachten.py baut daten/weihnachten.json mit Prüfungen. ERGEBNIS: 28 Kniffe erzeugt.
- Schokobruch + Vanillezucker auf aus_wissen gesetzt (Kern-Kniff ohne direkte Quelle). Endstand 26/28 geprüft. FERTIG bis auf Bericht.
