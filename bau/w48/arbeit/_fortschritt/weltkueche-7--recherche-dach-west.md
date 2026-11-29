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
