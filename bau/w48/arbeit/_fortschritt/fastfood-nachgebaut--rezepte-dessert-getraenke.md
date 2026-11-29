# Fortschritt: fastfood-nachgebaut / rezepte-dessert-getraenke (Teil 2: Desserts, Eis, Getränke)
Start: 29.11.2026
Arbeitsordner: arbeit/fastfood/daten/
Ziel-Datei: arbeit/fastfood/daten/dessert-getraenke.json (+ quellen-notizen.md als Zwischenspeicher)

## Erledigt
- [x] Ordner angelegt, quellen-notizen.md begonnen (Netz: nur WebSearch)
## Nächster Schritt
- Recherche offizielle Zutaten (Softeis-Mix, Shakes, Apfeltasche, Sundae-Saucen)
- [x] Grundfakten Softeis/Maschine/McFlurry/Apfeltasche/Sundae gesammelt (quellen-notizen.md)
- [x] Offizielle Zutaten (DE 2019, AT 2025 via Suchauszug), McFlurry-Sorten, Getränke 2026, Cola-FAQ, Shake-Konsens gesammelt
- Hinweis: reddit.com für Suche gesperrt -> Sekundärquellen
## Nächster Schritt
- Restrecherche: Muffins DE, Softeis-Tüte DE, McFrappé, Sundae-Sauce-Nachbau, Apfeltasche-Nachbau, Softeis-Temperatur; dann JSON schreiben (Bausteine je Produkt in daten/bausteine/)
- [x] Recherche abgeschlossen (alles in daten/quellen-notizen.md)
## Bauplan JSON (Bausteine in daten/bausteine/, danach zusammenführen -> daten/dessert-getraenke.json)
- 00-meta-quellen.json, 01-grundlagen.json, 10-eis.json (Eisbecher+Sorten, Tüte, Sundae K/S), 20-shakes.json (V/E/S), 30-gebaeck.json (Apfeltasche, 3 Muffins), 40-kaffee.json (Cappu, LM, Flat White, Iced Latte, Frappé, Gewürz-Latte), 50-limo.json (Fizzer Drachenfrucht, Fizzer Sauerkirsch, Energizer Waldmeister, Refresher Erdbeer-Melone, Zapf-Cola)
- Schema je Produkt: id, kategorie, generischer_name, vorbild, vorbild_status, was_es_ausmacht, offizielle_zutaten_hinweise[{fakt,land,stand,quelle,gewissheit}], rezept{portionen,zutaten[{menge,einheit,zutat,hinweis}],schritte,zeit_min,zeit_aktiv_min,kosten_ca_eur,kosten_hinweis,geraete,variante_ohne_eismaschine}, geheimtipps[{tipp,konsens,gegenstimme,quellen}], quellen[ids], sicherheit[]
- [x] bausteine/00-meta-quellen.json (54 Quellen, EFSA/BfR-URLs geprüft)
- [x] bausteine/01-grundlagen.json (Softeis-Mix, ohne Eismaschine, Shake-Mix, Bindemittel, Kälte)
- Nächster: 10-eis.json
- [x] bausteine/10-eis.json (Eisbecher+16 Sorten, Tüte, Sundae Karamell, Sundae Schoko) geprüft
- Nächster: 20-shakes.json
- [x] bausteine/20-shakes.json (Vanille, Erdbeer, Schoko) geprüft
- Nächster: 30-gebaeck.json (Apfeltasche, Muffins Schoko/Heidelbeer/Apfel-Salzkaramell)
- [x] bausteine/30-gebaeck.json (Apfeltasche frittiert/gebacken/Blätterteig, Muffins Schoko, Heidelbeer(+Himbeer-Cheesecake, Marmor), Apfel-Salzkaramell(+Pecan)) geprüft; enthält quellen_zusatz (beim Zusammenführen in quellen mergen!)
- Nächster: 40-kaffee.json
- [x] bausteine/40-kaffee.json (Cappuccino, Latte Macchiato, Flat White, Iced Latte/Eiskaffee, Frappé Vanille, Winter-Gewürz-Latte; gemeinsam-Block; quellen_zusatz) geprüft
- Nächster: 50-limo.json, dann zusammenführen
- [x] bausteine/50-limo.json (Drachenfrucht-Fizzer, Sauerkirsch, Waldmeister-Energy, Erdbeer-Melone-Refresher(+Boba), Cola-Zapfhahn)
- Nächster: zusammenfuehren.py schreiben + laufen lassen
- [x] daten/zusammenfuehren.py geschrieben (Merge + Prüfung: Pflichtfelder, Quellen-IDs, Mengen als Zahl, Marken in Oberflächentexten inkl. offizielle Fakten)
- [x] daten/dessert-getraenke.json erzeugt: 22 Produkte, 16 Eisbecher-Sorten, 5 Grundlagen, 77 Quellen, 0 Fehler, 0 Markentreffer, keine ungenutzten Quellen
- Nächster: Plausibilitäts-Stichprobe (Mengen/Zeiten), dann Bericht
- [x] Plausibilität: zeit_hinweis ergänzt (Grundmix-/Gefrier-/Kühlzeiten), neu zusammengeführt, JSON gültig
## FERTIG – nur noch Bericht an Hauptsitzung
