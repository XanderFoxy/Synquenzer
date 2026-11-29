# Fortschritt: Koran-App 1.3 – Farben/Legende + Widerspruchs-Netz (bauen-B-farben-netz)
Arbeitsordner: arbeit/koran/ (Stand 1.2, SW koran-1.2-08635766). Bausteine: arbeit/koran-netz-bausteine/

## Start
- Fortschrittsdatei angelegt. Nächster Schritt: App lesen (bau.py, app.js, stil.css, daten), Sicherung 1.2 anlegen.

## Schritt 1 fertig: App gelesen, Sicherung 1.2, Netz-Prototyp
- Sicherung 1.2: arbeit/koran-netz-bausteine/{app-1.2.js, stil-1.2.css, bau-1.2.py, sw-1.2.js, index-1.2.html, test-1.2.cjs, test-arabisch-1.2.cjs}
- Baustein arbeit/koran-netz-bausteine/netz_teil.py (für bau.py): LEIT-Arten (w Widerspruch[widerspruch,naht,abrogation], s Wissenschaft,
  p Psychologie, h Geschichte/Überlieferung[ueberlieferung,parallele,wunder], g Gewalt, e Ethik & Recht[ethik,recht,frauen,andersglaeubige], l Sprache),
  leit_von_kat (Notiz/Vers: meiste Kategorien, Gleichstand erste), leit_sure (hervortretend: geglätteter Anteil/Koran-Anteil, Glättung 6),
  netz_bauen -> daten/netz/NNN.json {s, v:{vers:[[art,ziel,qi,satz?]]}, q:[quellen], g:[gruppen], vg:{vers:[gi]}}
  Arten: a Aufhebung, w Widerspruch, g Gegenstimme, b Bezug (nur rückwärts, ohne Satz). Satz-/Satzteil-Regeln, Bibel-/Talmud-Filter, Subjekt-Regel.
- Probelauf: arbeit/koran-netz-bausteine/probe_netz.py (-t Beispiele). Messwerte: 6605 Verknüpfungen an 3204 Versen (a148 w310 g91 b6056),
  228 Themen-Gruppen, 1,13 MB gesamt, Sure 2: 106 kB / 33 kB gz. Suren-Leit hervortretend: s26 p17 h15 l15 g12 e11 w11 leer7.
- Nächster Schritt: netz_teil.py in bau.py einbauen (FASSUNG 1.3, 'l' in index/notizen/suche/kategorien, 'leit' in index.json, netz/ leeren, Prüfung)
