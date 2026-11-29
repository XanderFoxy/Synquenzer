# Fortschritt: Elektronik-Werkstatt – Lehrplan Grundlagen (Recherche)
Auftrag: lehrplan.json (>=30 Lektionen) in arbeit/elektronik/daten/. Kein git, nichts bauen.

## Plan (46 Lektionen in 5 Teilen -> daten/teile/teil1..5.json, dann zusammenfuehren)
- Teil 1 (A Grundlagen, 1-12): sicherheit-zuerst, stromkreis, spannung, strom, widerstand, ohmsches-gesetz, leistung, reihenschaltung, parallelschaltung, spannungsteiler, kurzschluss-unterbrechung, gleich-wechselstrom
- Teil 2 (B Bauteile, 13-27): widerstand-farbcode, smd-codes, kondensator, elko-polung, diode, led, transistor, spannungsregler, ic, quarz, spule, trafo, sicherung, relais, schalter-taster-poti
- Teil 3 (C Lesen+Messen, 28-33): schaltplan-lesen, serviceunterlagen-datenblatt, multimeter-kennenlernen, spannung-messen, widerstand-durchgang-diodentest, strom-messen
- Teil 4 (D Werkstatt, 34-41): esd-schutz, arbeitsplatz-werkzeug, loeten, entloeten, platinen-leiterbahnen, flachbandkabel-folienleiter, steckverbinder-kontakte, netzteile-verstehen
- Teil 5 (E Reparieren, 42-46): fehlersuche-systematisch, alterungsfehler, displays-verstehen, ersatzteile-finden, nachbauen-emulieren

## Stand
- [x] Quellen-URLs pruefen: nur de/en.wikipedia.org erreichbar (ifixit, sparkfun, repaircafe usw. vom Proxy gesperrt). Gepruefte Liste: arbeit/elektronik/werkzeug/urls-ok.txt + urls-titel.tsv (Weiterleitungen -> kanonische Titel nehmen, z.B. Strommessgerät, Schmelzsicherung, Z-Diode, Schutzdiode, Antistatikband, Schneidklemme, Pitch_(Elektronik), Lot_(Metall), Stiftleiste, Fluoreszenzanzeige, 2-Propanol, Repair-Café)
- [x] Teil 1 (daten/teile/teil1.json, 12 Lektionen, JSON ok)  - [x] Teil 2 (teil2.json, 15 Lektionen, JSON ok)  - [x] Teil 3 (teil3.json, 6 Lektionen, JSON ok)  - [x] Teil 4 (teil4.json, 8 Lektionen, JSON ok)  - [x] Teil 5 (teil5.json, 6 Lektionen inkl. reparatur-abschliessen, JSON ok)
- [x] zusammenfuehren + pruefen: daten/lehrplan.json (47 Lektionen, 141 Quizfragen, Schema ok, alle Wikipedia-URLs per API kanonisch geprueft, werkzeug/url-bericht.json)

## Schema je Lektion
{id, nr, modul, titel, ziel, erklaerung, merksatz, interaktiv{typ,titel,ablauf,daten?}, quiz[3x{frage,antworten[4],richtig(0-basiert),erklaerung}], sicherheit(null|{stufe:hinweis|achtung|gefahr,text}), quellen[{titel,url}], dauer_min, stufe 1-3}
Zusatz: Lektion 47 reparatur-abschliessen (Teil 5).
Naechster Schritt: nur noch Bericht an Hauptsitzung (fertig).
- richtige Antworten im Ergebnis deterministisch auf Positionen verteilt (zusammenfuehren.py)
