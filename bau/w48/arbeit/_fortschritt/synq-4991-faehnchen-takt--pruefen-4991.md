# Prüfung Synq 4.99.1 (adversarial)
Erledigt: Pflicht (chk.py): 39 Blöcke node --check ok, MS 2000 1x, live: true 1x. Server 8812 auf s4991/srv (neu == arbeit/synq/index.html).
adv3.cjs (s4991/t): Undo 1 Schritt pro Ziehen (Ende, Anfang, Vorlauf), hin-und-zurück 0, Halten->Menü 0, „automatisch“ 1, 3/4-Takt: 15/15 bei 428x926 Touch, 926x428 Touch, 926x428 Maus, 760x1000 Touch. Logs log-adv3-*.txt.
Nächster Schritt: Clip kürzer als Aufnahme (Länge 2->1 Takt) im Haupt-Transport, Song-Ansicht kurz; dann Bericht.
FEHLER GEFUNDEN + BEHOBEN: 1-Takt-Clip mit Auftakt: vtqPreQ rundete Vorlauf auf 1 Takt = ganze Clip-Länge -> vrnSpec null -> gefalteter Vorlauf im Haupt-Transport fiel weg (4.99.0 ging). Fix in s4991/b_vtq.js (cap < Clip-Länge − 1/4 Schlag, sonst Zählzeit), alt: b_vtq.js.vor-pruef. Neu gebaut: s4991/neu2.html md5 617dc1da67ca90b868318b656adacdb3 (reproduzierbar), liegt in srv/neu. probeL.cjs bestätigt.
Nächster Schritt: Regressionslauf test4991/test494/adv1/adv2/adv3, dann neu2 -> arbeit/synq/index.html + CHANGES-Eintrag ergänzen.
