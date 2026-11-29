# Fortschritt: weihnachten-klaviernoten / bauen-noten-bereich
Start: 2026-11-29. Arbeitsordner: scratchpad/arbeit/weihnachten-app/ (Stand wz-3)
## Erledigt
- (noch nichts) Fortschrittsdatei angelegt
## Nächster Schritt
- app.js, bereiche.js, index.html, sw.js lesen; Struktur verstehen
- [05:30] App gelesen: bereiche.js = cat _bau/b-teile/0*.js (bereiche-bauen.sh), Lieder in 03-lieder.js; app.js VERSION '3'; sw.js wz-3 (KERN/REST).
- Plan: Segment „Klaviernoten“ unter Lieder (#lieder/noten, #lieder/noten/original, #lieder/noten/frei/<id>, #lieder/noten/original/<id>);
  eigene Dateien noten.js + noten.css (lazy aus bereiche.js), Daten daten/noten-frei.json + daten/noten-original.json (gebaut von _bau/noten-daten-bauen.py);
  eigene SVG-Notendarstellung (2 Systeme, Balken, Bindebögen, Text) + Klavier-Player (Lookahead, Tempo, Hände, Antippen=ab Takt).
- [05:40] FERTIG Baustein 1: _bau/noten/daten-bauen.py → daten/noten-frei.json (37 KB, 27 Lieder, 14 mit Datei), daten/noten-original.json (53 KB, 30 Lieder; Leise rieselt nur in frei), _bau/noten/verweise.json (47 Lied-IDs → Route).
- Nächster: noten.js aus _bau/noten/teile/1-kopf.js, 2-satz.js (Parser+SVG), 3-spieler.js, 4-ansicht.js, 5-ende.js; bauen mit _bau/noten/bauen.sh
- [05:55] FERTIG Baustein 2: _bau/noten/teile/1-kopf.js + 2-satz.js (lesen(xml), setzen(st, breite) → {svg, spalten, zeilen, takte}); Prüfbilder _bau/noten/probe/s1-s3.png sehen gut aus
  (Testseite _bau/noten/probe/satz.html, Server: python3 -m http.server 8937 im App-Ordner; Port 8765 gehört einer anderen Sitzung!).
- Nächster: 3-spieler.js (Web Audio, Lookahead), 4-ansicht.js (Liste/Detail), noten.css, Einbau in 03-lieder.js + index.html Segment
- [06:05] FERTIG Baustein 3: _bau/noten/teile/3-spieler.js (audioBereit, ton, spielNoten, neuerSpieler(st,{zeit,ende}) mit spielen/stopp/tempo/hand/position).
- Nächster: 4-ansicht.js (zeige(ziel, rest, H): Liste frei/original, Detail frei mit Notenblatt+Leiste, Detail original), 5-ende.js (window.WZN)
- [06:20] FERTIG Baustein 4: 4-ansicht.js + 5-ende.js; _bau/noten/bauen.sh → noten.js (58 KB, Syntax ok). daten-bauen.py säubert interne Notizen („die App dürfte…“).
- Nächster: noten.css, Einbau in _bau/b-teile/03-lieder.js (Segment noten, notenLaden, VERWEIS, Klavier-Knopf), index.html Segment, Version 4 (app.js, index.html, sw.js wz-4)
- [06:35] FERTIG Baustein 5: noten.css; _bau/noten/einbau-lieder.py (+einbau-block.js) → 03-lieder.js/06-suche.js (Segment, notenLaden, KLAVIER-Verweise, Klavier-Knopf, Start-Karte), bereiche.js neu gebaut (99 KB);
  index.html Segment „Klaviernoten“ + ?v=4; app.js VERSION '4'; sw.js wz-4 mit noten.js/css, 2 JSON, 14 Klavier-Dateien; VEROEFFENTLICHEN.txt ergänzt. Sicherung wz-3: _bau/noten/vorher-wz3/
- Nächster: Playwright-Lauf (_bau/noten/test-noten.js) 428x926, 926x428, 760x1000; Prüfbilder _bau/noten/bilder/
- [06:45] Playwright _bau/noten/test-noten.js: alle 3 Größen OK (27 frei, 30 Originale, Abspielen läuft, Antippen springt, keine Tippflächen <44, kein Querscrollen, keine Konsolenfehler außer gesperrten Wikimedia-Bildern). Ergebnis _bau/noten/test-ergebnis.txt, Bilder _bau/noten/bilder/
- Nächster: Prüfbilder ansehen, Feinschliff
- [07:00] Feinschliff: Listen-Einzug/Hinweisgröße (noten.css), Leiste deckend, Notenblatt scrollt beim Start ins Bild, „Lizenz: Lizenz“ doppelt behoben, Schwierigkeits-Bezug beschriftet.
  Endprüfung: node --check app.js/bereiche.js/noten.js/sw.js ok, JSON ok, test-noten.js OK in 428x926/926x428/760x1000. noten.js 59 KB (18 KB gzip), noten.css 10 KB.
- STAND: FERTIG. Nur noch Bericht. Nicht veröffentlicht (macht die Hauptsitzung).
