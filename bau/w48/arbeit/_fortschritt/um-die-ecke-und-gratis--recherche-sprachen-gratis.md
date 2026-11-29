# Fortschritt: Recherche „Sprachen kostenlos lernen" (Heiliger Gral)
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/gral/daten/sprachen-gratis.json
Format wie Nachbarn (apps.json / gratis-werkzeuge-Bausteine): {bereich, stand, hinweise[], kategorien:[{id,name,gruppe,niveau,warum_wichtig,gral,preis_leistung,geheimtipp,alternativen,worauf_achten,vermeiden,quellen,sicherheit,neu_pruefen}]}
Je Angebot: produkt, hersteller, preis_ca_eur, preis_hinweis, warum, login_noetig(ja/nein/optional), kostenlos_umfang, werbung, plattform, link, zuletzt_geprueft, sicherheit, links
Bausteine: .../arbeit/gral/daten/_sprachen-bausteine/ (notizen.md = Rechercheauszüge, kNN_<id>.py je Kategorie, bau.py)

## Stand
- [x] Recherche (Notizen: _sprachen-bausteine/notizen.md)
- [x] Bausteine k01–k10 Deutsch (einstieg-a1, alltag-a2-b1, beruf, pruefung, hoeren, sprechen, grammatik, wortschatz, kinder, apps-vergleich mit Tabelle „vergleich“)
- [x] Bausteine k11–k14 weitere Sprachen (englisch, italienisch, arabisch, spanisch; je Gral/Preis-Leistung/Geheimtipp)
- [x] bau.py: Prüfung ok, 14 Kategorien, 86 Angebote, 111 KB -> daten/sprachen-gratis.json
- [x] Trockenlauf durch bau_app.kategorie_von: alle 14 Kategorien ok, Vergleichstabelle wird erkannt
## Offene Punkte für die Hauptsitzung
- bau_app.py LABEL ergänzen: login_noetig, kostenlos_umfang, datenschutz_hinweis, zuletzt_geprueft, link (sonst „Login noetig“ etc.)
- bau_app.py übernimmt bei Alternativen nur produkt/wofuer/hersteller/preis/links -> Gratis-Umfang der Alternativen wird nicht angezeigt
- Bereich in index/bau_app eintragen (Datei daten/sprachen-gratis.json), Symbol wählen
## Nächster Schritt
FERTIG – nur noch Bericht.
