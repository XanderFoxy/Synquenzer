# Fortschritt: Recherche „Sprachen kostenlos lernen" (Heiliger Gral)
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/gral/daten/sprachen-gratis.json
Format wie Nachbarn (apps.json / gratis-werkzeuge-Bausteine): {bereich, stand, hinweise[], kategorien:[{id,name,gruppe,niveau,warum_wichtig,gral,preis_leistung,geheimtipp,alternativen,worauf_achten,vermeiden,quellen,sicherheit,neu_pruefen}]}
Je Angebot: produkt, hersteller, preis_ca_eur, preis_hinweis, warum, login_noetig(ja/nein/optional), kostenlos_umfang, werbung, plattform, link, zuletzt_geprueft, sicherheit, links
Bausteine: .../arbeit/gral/daten/_sprachen-bausteine/ (notizen.md = Rechercheauszüge, kNN_<id>.py je Kategorie, bau.py)

## Stand
- [x] Recherche Deutsch (Notizen in _sprachen-bausteine/notizen.md)
- [x] Bausteine Deutsch k01–k10 fertig (inkl. apps-vergleich mit Tabelle „vergleich“)
- [ ] Weitere Sprachen: englisch, italienisch, arabisch, spanisch (je 3)
- [~] bau.py geschrieben (_sprachen-bausteine/bau.py), läuft fehlerfrei für k01–k03
## Nächster Schritt
Nächster Schritt: k11 englisch, k12 italienisch, k13 arabisch, k14 spanisch; dann bau.py: Alternativen bekommen automatisch links (bau_app.py liest bei Alternativen nur produkt/wofuer/hersteller/preis/links)
