# Fortschritt: fastfood-nachgebaut -- rechtliches + bilder (Recherche)
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fastfood/daten/rahmen.json
Teile: (1) Markenrecht nominative Nutzung, (2) Bilder Commons-Lizenzen + SVG-Motive, (3) Lebensmittelsicherheit
## Stand
- [x] 1 Markenrecht
- [x] 2 Bilder
- [x] 3 Lebensmittelsicherheit
- [x] rahmen.json schreiben
## 06:35 Zwischenstand
- Netz: commons.wikimedia.org, bfr.bund.de, gesetze-im-internet.de NICHT erreichbar (ENOTFOUND). en.wikipedia.org/w/api.php geht (UA noetig, 429 bei schnellen Anfragen -> 7 s Pause).
- Skript: scratchpad/skripte_rahmen/commons_suche.py (Dateisuche ns6 ueber enwiki, extmetadata). Lauf im Hintergrund -> daten/_rahmen_roh/wp_suche.json + .log
- Markenrecht-Funde (WebSearch): Art. 14 UMV (VO 2017/1001) Beschraenkung, § 23 MarkenG (Bestimmungsangabe, anstaendige Gepflogenheiten); EuGH C-228/03 Gillette 17.03.2005; USA New Kids on the Block v. News America (9th Cir. 1992) 3 Prongs; Playboy v. Welles 279 F.3d 796. Markenrecht nur "im geschaeftlichen Verkehr" (§ 14 Abs. 2 MarkenG) – Wortlaut nicht direkt gelesen.
- Lebensmittel-Funde: BfR Verbrauchertipps PDF (nur Suchauszug), BfR Salmonellen-FAQ (Rohei/Eis), BfR Hackepeter-Presse; Acrylamid: BfR "Vergolden statt Verkohlen" (2024), AGES 175 °C nicht ueberschreiten, BfR <180 °C.
- Naechster Schritt: Kerntemperatur/Hack/Ei-Regeln per Suche belegen, Fettbrand, Bildliste auswerten, rahmen.json schreiben.
## 06:42
- Teil 1+3 Quellen gesammelt (Suchauszuege): VZ Hygiene 70 °C/2 min (verbraucherzentrale.de .../hygiene-in-der-kueche-...-8338), LGL Bayern 10 min, VZ NRW Hack <=2 °C sonst am Kauftag; BfR Eier <=7 °C, Rohei verzichten bei nicht erhitzten Speisen; LGL Tiramisu max 24 h <7 °C; Speiseeis: angetaut nicht wieder einfrieren (VZ Bayern via heidelberg24); Fettbrand StMI Bayern PDF; Acrylamid AGES 175 °C, BfR <180 °C. Markenrecht: § 14 nur geschaeftl. Verkehr (ra-plutte), § 23 MarkenG, Gillette C-228/03, New Kids 1992; Rezepte-Urheberrecht: US Copyright Office Circ. 33.
- Naechst: Bildsuche auswerten, rahmen.json schreiben.
## 06:50
- enwiki-Dateisuche: nur 2 Anfragen ok (Burger), dann dauerhaft 429 -> Skript gestoppt. Ergebnisse in daten/_rahmen_roh/wp_suche.json.
- Kandidaten per WebSearch (site commons): Homemade cheeseburger.jpg (Thogru CC BY 3.0), Homemade burgers.jpg (Yziyyan), Strawberry milkshake.jpg, Milkshake with metal mixing cup.jpg, Food photography.. milkshake.jpg, Egg breakfast sandwich.jpg (NCI PD), Fried egg on toasted muffin, Cromer.JPG, Hash Browns.jpg (Sumit Surai CC BY-SA 4.0), Homemade Fries (5331929811).jpg, Appleturnover.jpg (selbstgemacht, Musical Linguist), Chicken Nuggets.jpg
- Naechst: 1 gebuendelte imageinfo-Pruefung (enwiki, bis 50 Titel), dann rahmen.json.
## 06:58
- imageinfo geprueft (1 Anfrage, ok): daten/_rahmen_roh/imageinfo.json (37 Titel, 6 fehlen). Skript skripte_rahmen/imageinfo_pruefen.py
- Naechst: Vorschaubilder ansehen (upload.wikimedia.org) in eigenem Ordner bilder_vorschau/, dann rahmen.json bauen (Bau-Skript skripte_rahmen/rahmen_bauen.py).
- 07:05 teil1_marke.json fertig (_rahmen_bausteine/, Skript skripte_rahmen/teil1_marke.py)
## 13:40 (Neustart, weiter)
- Teil 1 erledigt: daten/_rahmen_bausteine/teil1_marke.json
- jetzt: Teil 2 (Bildliste aus imageinfo.json bewerten + SVG-Motive je Produkt), dann Teil 3, dann rahmen.json
- 13:50 teil2_bilder.json fertig (_rahmen_bausteine/, Skript skripte_rahmen/teil2_bilder.py); upload/thumb.wikimedia.org gesperrt -> keine Sichtpruefung. Naechst: teil2b_motive (SVG je Produkt)
- 13:55 teil2b_motive.json fertig (45 Motive, 14 Vorlagen). Naechst: Teil 3 Lebensmittelsicherheit (URLs per WebSearch belegen)
- 14:00 Teil 3 Quellen per WebSearch belegt (BfR 70C/2min, BfR Rohei, StMI Fettbrand, AGES/VZ 175C, BfR <180C, Eis: VZ Bayern via heidelberg24 + Herstelleranleitung). Naechst: teil3_sicherheit.py schreiben
- 14:08 teil3_sicherheit.json fertig (6 Themen, 14 Quellen; Konflikt Pommes 180-185 C / Ofen 220 C notiert). Naechst: rahmen_bauen.py -> rahmen.json
- 14:12 rahmen.json fertig (/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fastfood/daten/rahmen.json, Skript skripte_rahmen/rahmen_bauen.py). Nur noch Bericht.
- FERTIG 14:13, Bericht abgegeben
