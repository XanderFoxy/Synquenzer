# Fortschritt: Weltküche Recherche DACH + West (Auftrag 7)
Stand: Start 29.11.

## Erledigt
- Quelldaten gelesen: europa_nord_ost.json (DE, AT, CH, LI) + europa_west_sued.json (DE, AT, CH, LI, LU, BE, NL, FR, MC, AD)
- Vorhanden: DE Sauerbraten, Currywurst | AT Wiener Schnitzel, Sachertorte | CH Käsefondue, Rösti | LI Käsknöpfle, Ribel | LU Judd mat Gaardebounen | BE Moules-frites, Stoofvlees | NL Boerenkoolstamppot, Erwtensoep | FR Pot-au-feu, Ratatouille | MC Barbagiuan | AD Trinxat
- Ordner angelegt: daten/neu/, daten/neu/bau-dach-west.json/ (Bausteine je Land: <ISO>.json)

## Plan neue Gerichte (Entwurf)
- DE +8: Schnitzel (Schweineschnitzel/Jäger), Bratwurst, Schweinebraten+Knödel, Rinderrouladen, Käsespätzle, Kartoffelsalat, Brezel, Schwarzwälder Kirschtorte
- AT +5/6: Tafelspitz, Kaiserschmarrn, Apfelstrudel, Wiener Saftgulasch, Semmelknödel/Marillenknödel
- CH +3: Raclette, Zürcher Geschnetzeltes, Birchermüesli
- LU +3, BE +3, NL +3, FR +8, MC +2, AD +2
## Korrektur-Kandidaten
- nord_ost Currywurst: Datum 4.9.1949 als Tatsache (nur Überlieferung)
- LI: nord_ost "Käsknöpfle = Nationalgericht" vs west_sued "Ribel = Nationalspeise (Regierungsbroschüre)" -> Widerspruch klären

## Nächster Schritt
- Recherche Referenzgericht DE (Belege), dann Bausteine je Land schreiben

## Stand 2 (DE fertig)
- Netz: nur Wikipedia (WebFetch) + WebSearch erreichbar; Tourismus-/Amtsseiten blockiert -> Quellen v. a. Wikipedia
- FERTIG: daten/neu/bau-dach-west.json/DE.json (Referenz Bratwurst, 7 neue Gerichte: Bratwurst, Jägerschnitzel, Schweinebraten, Rouladen, Käsespätzle, Kartoffelsalat, Brezel, Schwarzwälder) – geprüft
- Nächster: AT (Tafelspitz, Kaiserschmarrn, Apfelstrudel, Saftgulasch, Tiroler Speckknödel, Marillenknödel)
- (Korrektur: DE hat 8 neue Gerichte, gesamt 10)
## Stand 3 (AT fertig)
- FERTIG: AT.json (Referenz Wiener Schnitzel vorhanden; 6 neu: Tafelspitz, Kaiserschmarrn, Apfelstrudel, Saftgulasch, Speckknödel, Marillenknödel; 2 Korrekturen Sachertorte nord_ost)
- Nächster: CH (Raclette, Zürcher Geschnetzeltes, Birchermüesli), dann LI, LU
## Stand 4 (CH fertig)
- FERTIG: CH.json (Referenz Fondue vorhanden, Umfrage 2015 Statista; 3 neu: Raclette, Zürcher Geschnetzeltes, Birchermüesli)
- Nächster: LI (Widerspruch Ribel/Käsknöpfle), LU, BE, NL, FR, MC, AD
## Stand 5 (LI, LU fertig)
- FERTIG: LI.json (Referenz Käsknöpfle, Streit Ribel; 1 neu Hafalaab; 1 Korrektur), LU.json (Referenz Judd; 3 neu Kniddelen, Gromperekichelcher, Bouneschlupp)
- Nächster: BE (Waffeln, Waterzooi, Chicons au gratin), NL (Haring, Bitterballen, Stroopwafel), FR (8), MC (2), AD (2)
## Stand 6 (BE, NL fertig)
- FERTIG: BE.json (Referenz Moules-frites; 3 neu: Lütticher Waffeln, Waterzooi, Chicons au gratin; 1 Korrektur Beinote Carbonade), NL.json (Referenz Stamppot; 3 neu: Matjes/Hollandse Nieuwe, Bitterballen, Stroopwafels)
- Nächster: FR (Bœuf bourguignon, Coq au vin, Blanquette, Cassoulet, Quiche lorraine, Crêpes, Croissant, Crème brûlée), dann MC, AD, Zusammenführen
## FR Recherche (Zwischenstand, gesichert)
- Referenz FR = Bœuf bourguignon (NEU): Ipsos bva 2026 „Plat qui représente le mieux la France à travers le monde": Bourguignon 46 %, Cassoulet 27 %, Blanquette 23 %, Escargots/Raclette 18 % (n=1000); Ipsos 2025: 39/31/22, Confit 20 %
  URLs: https://www.ipsos.com/sites/default/files/ct/news/documents/2026-03/Enqu%C3%AAte%20Ipsos%20bva%20les%20Fran%C3%A7ais%20et%20la%20gastronomie%202026.pdf ; https://www.ipsos.com/fr-fr/boeuf-bourguignon-cassoulet-et-blanquette-de-veau-les-3-plats-ambassadeurs-de-la-france
- Pot-au-feu: National Geographic „national dish", Raymond Blanc „most celebrated dish" (en.wiki) -> Streit nennen
- Fakten: Bourguignon 1867 Larousse, erst im 20. Jh. als burgundisch, Julia Child 1961; Coq au vin erst frühes 20. Jh. dokumentiert (1906 Richardin), Legende Caesar; Blanquette: Fleisch blanchiert, Eigelb-Sahne-Zitrone; Cassoulet: Legende 1355 Belagerung Castelnaudary (keine Belagerung), Trinität Castelnaudary/Carcassonne/Toulouse, Confrérie 1970; Quiche: 1586 Karl III. Lothringen, Wort 1605 lothr./1805 frz., evtl. von „Kuchen", trad. ohne Käse; Crêpes: Chandeleur 2.2., Galette Buchweizen; Croissant: Kipferl 13. Jh., August Zang Boulangerie Viennoise 1838/39 Paris, erstes Rezept 1905, Türkenlegende ohne Belege; Crème brûlée: Massialot 1691, burnt cream 1702, Trinity 1879, 1980er Le Cirque
- fr.wikipedia NICHT erreichbar
## Stand 7 (FR fertig)
- FERTIG: FR.json (Referenz Bœuf bourguignon NEU; 8 neu; Namen = im Deutschen übliche frz. Namen, dt. Übersetzung als Beinote in kurz)
- NL: Stroopwafels umbenannt (Beinote Sirupwaffeln)
- Nächster: MC (Stocafi, Fougasse monégasque), AD (Escudella + 1), dann zusammenführen -> daten/neu/dach-west.json
## Stand 8 (MC, AD fertig – alle 10 Bausteine da)
- FERTIG: MC.json (Referenz Barbagiuan; 2 neu Stocafi, Fougasse monégasque), AD.json (Referenz Escudella NEU; 1 neu Escudella; 2 Korrekturen Trinxat)
- Nächster: zusammenführen -> daten/neu/dach-west.json, Schema-/Plausibilitätsprüfung, Bericht
## Stand 9 (ZUSAMMENGEFÜHRT)
- daten/neu/dach-west.json geschrieben + mit python3 geprüft: 10 Länder, 38 neue Gerichte, 12 Korrekturen (inkl. 3 Namens-Korrekturen NL/BE/LU)
- referenz.name_des_gerichts = exakter Name in den Quelldaten bzw. neuen Gerichten
- Nächster: nur noch Bericht an Hauptsitzung
