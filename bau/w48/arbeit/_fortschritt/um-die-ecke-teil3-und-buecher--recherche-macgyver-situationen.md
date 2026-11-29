# Fortschritt: Recherche „Was tun, wenn …? – MacGyver im Alltag“ (Um die Ecke)
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/umdieecke/daten/was-tun-wenn.json
Format: wie strom-usb-reparieren.json (bereich, stand, hinweis, felder, zaehlung, denkweise, siehe_auch, kniffe[...], unterthemen, finger_weg_ids)
Präfix der IDs: wt-

## Erledigt
- [x] Format der vorhandenen Daten gelesen (Felder je Kniff: id, unterthema, titel, ziel, ueblicher_weg, kniff, schritte, warum, kosten{ueblich_eur,kniff_eur,hinweis}, zeit{ueblich_min,kniff_min}, kaufen[], grenzen, gefahr keine|vorsicht|finger_weg, sicherheitshinweis, mythos, was_stimmt (nur bei mythos), sichere_alternative (nur finger_weg), bild null, quellen[{titel,url}], beleg geprüft|aus_wissen, beleg_hinweis, beste_wahl)
- [x] Überschneidungen: zweckentfremden z17 (Reis-Mythos), z06 (Zipper ab), z23 (Bleistift/Kerze Reißverschluss); weihnachten w-wachsfleck-buegeleisen; strom su-radio-licht, su-powerstation, su-fw-aggregat -> siehe_auch

## Nächster Schritt
- Quellen per WebSearch sammeln -> Notizen in scratchpad/arbeit/umdieecke/bau-was-tun-wenn/quellen.md
- Dann JSON in Bausteinen (teil1..teil4 .py/.json) bauen und zusammenfügen
- [x] WebSearch-Budget war erschöpft (Limit 200/Runde), nur Wikipedia per WebFetch erreichbar; Notizen: scratchpad/arbeit/umdieecke/bau-was-tun-wenn/quellen.md
- [x] Recherche fertig (Wikipedia + vorhandene Quellen), Notizen in bau-was-tun-wenn/quellen.md
## Nächster Schritt (Bau in Bausteinen)
- bau-was-tun-wenn/teil1.py (handy_strom + zuhause) -> teil1.json
- teil2.py (kleidung_unterwegs + fahrrad) -> teil2.json
- teil3.py (erste_hilfe + notruf + nummern) -> teil3.json
- zusammen.py -> daten/was-tun-wenn.json (Meta, unterthemen, zaehlung, Prüfung)
- [x] teil1.json gebaut (handy_strom + zuhause)
- [x] teil2.json gebaut (kleidung_unterwegs + fahrrad)
- [x] teil3.json + nummern.json gebaut (erste_hilfe + notruf + Nummernliste)
