# Fortschritt: Elektronik-Werkstatt – Reparatur-Methodik (Recherche)
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/elektronik/daten/reparatur.json
Teile: (1) Entscheidungsbäume (2) Typische Fehler 80er/90er (3) Ersatzteile/Nachbau (4) Werkzeug (5) Rechtliches

## Stand
- [x] Ordner + Fortschrittsdatei angelegt (Start, keine Vorarbeit vorhanden)
- [x] Quellen recherchiert -> daten/_quellen.md (WebFetch blockiert, nur WebSearch; reicht)
- [ ] Teil 1 Bäume -> daten/_teil1.json
- [ ] Teil 2 -> daten/_teil2.json
- [ ] Teil 3 -> daten/_teil3.json
- [ ] Teil 4+5 -> daten/_teil45.json
- [ ] Zusammenführen + python3-Prüfung -> reparatur.json

## Nächster Schritt
Noch 1 Suche (UrhG 53/69d, Entsorgung), dann Bausteine _quellen.json, _teil1.json ... per Python schreiben.
Struktur: quellen{id:{titel,url}}, baeume[{id,titel,start,knoten{id:{pruefen,messwert,frage,antworten[{text,weiter}]}|{ergebnis,tun,verweis}}}], fehler[], ersatzteile{beschaffen[],nachbau[]}, werkzeug[], recht[]
