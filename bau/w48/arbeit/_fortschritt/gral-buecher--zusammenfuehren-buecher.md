# Fortschritt: gral-buecher / zusammenfuehren-buecher
Start 2026-11-29. Schritt 0: Struktur der 6 buecher-*.json lesen.
## Schritt 1 (erledigt): Struktur + Dubletten gefunden
- 6 Dateien, 102 Kategorien, 329 Hauptplätze (gral/fach_standardwerk/preis_leistung/geheimtipp) + Alternativen. Liste: arbeit/gral/notizen/zusammen/liste.txt
- Kollisionen Hauptplatz<->Hauptplatz zwischen Dateien (5):
  1 Kommer Souverän investieren: praxis/geld-finanzen gral <-> sachbuch-bestseller/geld-anlegen gral
  2 Largo Babyjahre: praxis/erziehung gral <-> sachbuch-bestseller/kinder-erziehung gral
  3 Gombrich Kurze Weltgeschichte: geist/geschichte-welt preis_leistung <-> sachbuch/weltgeschichte-kurz gral
  4 Haffner Anmerkungen zu Hitler: geist/geschichte-deutschland geheimtipp <-> sachbuch/zeitgeschichte-ns gral
  5 Sacks Mann/Hut: geist/psychologie geheimtipp <-> natur-technik/gehirn-denken gral
- Viele Hauptplatz<->Alternative-Doppelungen: diese bekommen Verweis-Feld "siehe" in alternativen.
Nächster Schritt: Kollisionen auflösen (Patch-Skript notizen/zusammen/patch_dubletten.py)
