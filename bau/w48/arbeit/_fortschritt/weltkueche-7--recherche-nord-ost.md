# Fortschritt weltkueche-7 recherche nord-ost
Start: 29.11. – keine vorherige Datei, frisch begonnen.
Schritt 1: Daten lesen (laeufig)
Schritt 1 erledigt: Bestand gelesen (europa_nord_ost.json + europa_west_sued.json; Dubletten bei AL, BA, HR, ME, MK, RS, SI). Format wie Geschwister neu/bau-sued-gb.json/GR.json (original = Latein + Schrift in Klammern).
Plan neue Gerichte (~98): DK Frikadeller,Flæskesteg,Wienerbrød | NO Kjøttkaker,Pinnekjøtt,Raspeballer | SE Gravlax,Janssons,Kanelbullar,Ärtsoppa | FI Karjalanpaisti,Lohikeitto,Korvapuusti | IS Plokkfiskur,Skyr | EE Kiluvõileib,Kama | LV Sklandrausis,Aukstā zupa | LT Šaltibarščiai,Kugelis,Kibinai | PL Kotlet schabowy,Żurek,Gołąbki,Rosół,Barszcz | CZ Segedínský guláš,Houskové knedlíky,Kachna se zelím,Smažený sýr,Česnečka,Ovocné knedlíky | SK Kapustnica,Skalický trdelník,Bryndzové pirohy | HU Pörkölt,Paprikás csirke,Halászlé,Lángos,Lecsó,Dobos | RU Bliny,Stroganoff,Olivier,Pirozhki,Seledka pod schuboj,Okroschka | UA Varenyky,Holubtsi,Deruny,Kyiv-Kotelett,Pampushky | BY Machanka,Kalduny | MD Plăcinte,Zeamă | SI Žganci,Žlikrofi,Prekm.gibanica | HR Peka,Crni rižot,Fritule | BA Burek,Begova čorba,Tufahija | RS Karađorđeva,Pasulj,Sarma | ME Brav u mlijeku,Priganice | MK Pastrmajlija,Selsko meso | AL Byrek,Qofte | RO Perișoare,Papanași,Salată de vinete | BG Tarator,Kavarma,Kebapche | GE Lobio,Pkhali,Badrijani,Chakhokhbili | AM Khorovats,Tolma,Ghapama | AZ Plov,Qutab,Dushbara | TR Iskender/Döner,Adana,Mercimek,Lahmacun,Mantı,İmam bayıldı,Menemen
Fakten geprüft: Wikipedia National dish Liste (s. Quellen); FI: Iltalehti-Umfrage 2007 Karjalanpaisti, 2016 Abstimmung Roggenbrot (Karjalanpaisti 2.); EE: keine amtl. Wahl (Wettbewerb 'Uus rahvustoit' 2016-17 ohne klaren Sieger), WP nennt kama; Szegediner: Name nach József Székely, nicht Szeged, Herkunft umstritten (Wien?); Trdelník: Prag-Touristenware seit ca. 2000er/2012, Skalický trdelník g.g.A. Dez. 2007.
Schritt 2 (laeufig): restliche Fakten pruefen, dann je Land Bausteine in daten/neu/bau-nord-ost.json/<ISO>.json
Schritt 3: Bausteine DK, NO fertig (bau-nord-ost.json/DK.txt, NO.txt -> .json via bau.py). Naechste: SE FI IS EE LV LT ...
Bausteine fertig: DK NO SE FI IS EE. Naechste: LV LT PL CZ
Bausteine fertig bis PL
Bausteine fertig bis CZ
Bausteine fertig bis SK
Bausteine fertig bis HU
Bausteine fertig bis RU
Bausteine fertig bis UA
Bausteine fertig bis MD
Bausteine fertig bis BA
Bausteine fertig bis ME
Bausteine fertig bis AL
Bausteine fertig bis BG
Bausteine fertig bis GE
Bausteine fertig bis AZ; fehlt nur noch TR, dann URL-Pruefung und --final
Bausteine fertig: alle 29 Laender (TR zuletzt). Naechste: URL-Pruefung, dann bau.py --final
URL-Pruefung erledigt (en/de geprueft via API; nicht-en/de-Wikis durch en ersetzt, da nicht erreichbar). Naechste: Inhalts-Stichprobe, --final
FERTIG: daten/neu/nord-ost.json geschrieben (bau.py --final), JSON mit python3 geprueft (308 KB). 29 Laender, 96 neue Gerichte, 22 Korrekturen (12 original+Schrift, 9 Dubletten, 1 kurz-Beinote). Referenz neu: AZ Plov, TR Doener Kebap. weltberuehmt neu 7, vorhanden 6.
Bausteine: daten/neu/bau-nord-ost.json/<ISO>.txt (Quelle) -> <ISO>.json; bau.py, urlfix.py, urlpruef.py.
Offen: ru/uk/be/bg/ka/hy/mk/sv/no/fi/pl/cs/hr/bs/is-Wikipedia + ich.unesco.org im Netz nicht erreichbar -> durch en/de-Seiten ersetzt bzw. UNESCO-URLs per Websuche bestaetigt.
