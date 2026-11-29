# Fortschritt: bohlen-auftritte (Recherche)
Ziel: $S/arbeit/fanseiten/recherche-bohlen/bohlen-auftritte.json
## Stand
- 0. Start (29.11.2026). Fortschrittsdatei angelegt.
## Nächster Schritt
- Roh-Wikis in recherche-bohlen/roh nach Auftritten/Tourneen durchsuchen; wpapi.py ansehen.
- 1. Netz: curl nur *.wikipedia.org; setlist.fm, concertarchives.org, eventim, dieterbohlen.de per WebFetch/curl gesperrt (ENOTFOUND). WebSearch geht (liefert setlist-URLs als Treffer).
- Roh-Wikis (roh/de_Modern_Talking.wiki Z.36-40,70; en_Modern_Talking.wiki Z.42; en_Dieter_Bohlen.wiki Z.106) enthalten: MT 1987 zehn Konzerte Moskau/Leningrad; Silvester 2002 Moskau 2x; 7.6.2003 Rostock 25.000 Trennung verkündet; Berlin 2 Wochen später; März 1998 Wetten dass; 2026 zwei Bohlen-Konzerte Litauen abgesagt.
- 2. TV aus de.wikipedia (curl): auftritte-roh/hitparade_treffer.json (20 ZDF-Hitparade-Auftritte, Sunday 1982 + Blue System 1987-1995), auftritte-roh/wettendass_treffer.json (14 Wetten-dass-Einträge; Folge 129 = Künstler, nicht Wettpate). Werkzeuge: werkzeug-auftritte/hitparade.py, wettendass.py.
- Nächster Schritt: WebSearch Tourneen MT 1998-2003, Bohlen-Touren 2020er + Termine 2026/27, Blue System UdSSR/DDR/Sachsen.
- 3. en-Wiki "Back for Good Tour" (gelöscht, unbelegt) alte Fassung oldid=960441400 -> auftritte-roh/en_bfg_tour_alt.wiki (Tourdaten 1998, nur als UNBELEGT markieren). API wikipedia 429 -> index.php action=raw/history geht.
- WebSearch-Funde: Cheri Cheri Lady Tour 2027 (Berlin 21.5., Oberhausen 22.5., München Circus Krone 26.5., Hamburg 28.5.?, Magdeburg 29.5.); 2026 Open Airs Nordhorn 15.8., Wiesmoor 21.8., Halle Peißnitzinsel 10.7., Bochum RuhrCongress 10.10.2026 (abgesagt?); MT setlist.fm St. Petersburg 23.10.2002, Berlin Wuhlheide 21.6.2003; BS concertarchives Sopot 19.8.1989.
- 4. WebSearch-Rohfunde gesichert: auftritte-roh/websuche-notizen.md. Nächster: BS UdSSR 1989/90, MT 1987/2002/2003 Details, Staubelsbad-Suche, dann JSON bauen (werkzeug-auftritte/bau.py).
- 5. BS-Ost/UdSSR-Funde in websuche-notizen.md ergänzt. Nächster: Staubelsbad weiter (Forum-Liste 1990/91/93/94), MT 1985-87 TV, dann bau.py
- 6. 1990/91/93-Fanlisten in websuche-notizen.md. Nächster: Staubelsbad-Lautsuche, dann bau.py
- 7. Bohlen 2019/2023 in websuche-notizen.md. Nächster: MT TV 1985-87, Bohlen 2024/25 kurz, dann bau.py
- 8. Recherche abgeschlossen; schreibe jetzt werkzeug-auftritte/bau.py (liest hitparade_treffer.json, wettendass_treffer.json, en_bfg_tour_alt.wiki) -> bohlen-auftritte.json
- 9. bohlen-auftritte.json gebaut (51 TV, 77 Konzerte/Tourneen, 6 künftig, 47 BfG-Termine unbelegt). Nächster: Prüfung mit python3.
- 10. Korrekturen: 2023 Regensburg/Rostock Tag offen (C), Dresden 5.5.; 2025 Tour 'Jetzt oder nie' + Zwickau 9.10.2025 ergänzt; Formel Eins = Geiselgasteig. JSON neu gebaut.
- 11. FERTIG. Prüfung python3: JSON gültig, alle Pflichtfelder vorhanden, 135 Einträge, 7 Staubelsbad-Kandidaten. Datei: arbeit/fanseiten/recherche-bohlen/bohlen-auftritte.json; Baustein: werkzeug-auftritte/bau.py; Roh: auftritte-roh/.
