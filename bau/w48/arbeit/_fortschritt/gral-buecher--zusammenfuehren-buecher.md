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
## Entscheidungen Dubletten (Schritt 2, geplant)
- Kommer bleibt gral in sachbuch/geld-anlegen. praxis/geld-finanzen gral := Tenhagen "Das Finanztip-Buch" (aus sachbuch geheimtipp verschoben). sachbuch/geld-anlegen geheimtipp := Martin Weber "Genial einfach investieren" (aus praxis geheimtipp). praxis geheimtipp := Kommer "Souverän investieren vor und im Ruhestand" (bisher alt) – Titel prüfen.
- Largo bleibt gral in sachbuch/kinder-erziehung. praxis/erziehung gral := Juul (aus PL hochgestuft); PL := kostenloses Angebot (kindergesundheit-info.de, prüfen) ; Largo alt+siehe.
- Gombrich bleibt sachbuch gral. geist/geschichte-welt PL := Harari Taschenbuch gebraucht/Bibliothek.
- Haffner bleibt sachbuch gral. geist/geschichte-deutschland GT := Hagen Schulze "Kleine deutsche Geschichte".
- Sacks bleibt natur-technik gral. geist/psychologie GT := Gigerenzer "Bauchentscheidungen" (oder Cialdini, falls nicht belegbar).
- WebSearch-Budget ist AUFGEBRAUCHT (Test 1. Aufruf). Nur direkte Abrufe (Wikipedia-Artikel per curl/WebFetch) möglich.
## Schritt 3 (laufend): Stichproben per Wikipedia-API (Skript notizen/zusammen/wikiholen.py, Rohtexte in notizen/zusammen/wiki/)
- gemeinfrei-Liste: notizen/zusammen/gemeinfrei.txt
