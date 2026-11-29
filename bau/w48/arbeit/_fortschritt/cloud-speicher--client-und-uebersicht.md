# Cloud-Speicher: Client-Baustein + Übersicht
## Erledigt
- Schritt 0: gelesen (BACKEND.md, plan-*.md, backend/speicher/index.ts, push/uebersicht).
- Arbeitskopie Übersicht: arbeit/speicher/uebersicht-neu/ (Kopie von push/uebersicht, 29.11.).
## Entscheidungen (Entwurf)
- speicher.js: IIFE, window.Speicher; IDB `speicher-v1` (werte, schlange, dateien, meta), Merker LS `speicher-code` + IDB meta.
- Anfragen als text/plain (kein CORS-Preflight), keepalive bei pagehide.
- geaendert = max(jetzt, bekannt+1) gegen Uhr-Versatz; abgelehnt mit gleicher Zeit = eigener Stand.
- spiegel:[LS-Schlüssel/Präfix*] fängt localStorage.setItem/removeItem ab; Cloud-Wert = derselbe Text.
- Konflikt: verlierender Stand als `~alt/<geraet>/<name>` (nie verlieren).
- Übersicht: #sync nur für angeschlossene Apps (SPEICHER-Liste an:true) – Code bliebe sonst in der Adresszeile fremder Apps.
## Nächster Schritt
- speicher.js schreiben -> arbeit/speicher/speicher.js
## Neustart 2 (Container-Neustart erkannt)
- Gefunden: arbeit/speicher/speicher.js (526 Zeilen, 40 KB, node --check OK, 06:38) – vor Neustart geschrieben, Fortschritt nicht nachgetragen. Wird geprüft statt neu geschrieben.
- Geprüft: speicher.js ist vollständig (start/lade/speichere/datei/uebernehmeLokal/status/abzeichen/Ereignisse/Verschlüsselung optional). 13,4 KB gzip.
- Gefundene Fehler (werden jetzt behoben): uebernehmeLokal liest doppelt + Merker gilt je App statt je Quelle (LS-Spiegel blockiert spätere IDB-Übernahme); ladeAlle doppelter Lesegang; loeschen >500 Namen; lade() wartet bis 30 s aufs Netz; Option warte/warten verwechselbar -> entprellen.
- uebersicht-neu neu kopiert (push war 13:36 neuer, keine eigenen Änderungen verloren).
- Übersicht-Entwurf: APPS-Eintrag bekommt `sync: '<cloud-app-name>'` = angeschlossen; nur diese Kacheln bekommen #sync. Mini-Client inline (neuer_code/pruefen/liste), gleicher LS-Schlüssel `speicher-code` wie speicher.js.
- ERLEDIGT Baustein 1: speicher.js 1.0 korrigiert (Sicherung vorher: arbeit/speicher/_speicher-v1.0-vor-fix.js). Neu: idbAusCloud({db,store}), Datei-Fehler blockieren nicht mehr alles, IDB-Schlüssel eindeutig (#JSON). 43 KB roh, 14,1 KB gzip; speicher.min.js (esbuild 0.24 aus npx-Cache, --target=safari15) 28,9 KB / 11,0 KB gzip.
- NÄCHSTER Schritt: Übersicht-Bereich „Dein Speicher-Code“ in arbeit/speicher/uebersicht-neu/index.html.
- ERLEDIGT Baustein 2 (Entwurf): Übersicht-Bereich als Patch: arbeit/speicher/bau/{sp-stil.css, sp-block.js, uebersicht_einbauen.py}. Anwenden: python3 bau/uebersicht_einbauen.py push/uebersicht/index.html arbeit/speicher/uebersicht-neu/index.html (bricht ab, wenn eine Stelle nicht genau 1× passt). Syntax OK.
  Knopf (Wolke + Punkt) oben vor Hell/Dunkel, Zeile „Speicher einrichten“ (nur ohne Code + angeschlossene Apps), Blatt #speicher, linkVon(a) für Kachel/Öffnen/Enter.
- NÄCHSTER Schritt: Playwright-Test arbeit/speicher/test/ (echtes Backend, Test-Code, danach code_loeschen).
- ERLEDIGT Baustein 3: Test arbeit/speicher/test/test.cjs (+ testseite.html), echtes Backend, 60 OK / 0 FEHL (ergebnis.txt), Testcode danach gelöscht + geprüft ungültig. Fotos in test/fotos/ (01–09).
  Dabei behoben: uebernehmeLokal(localStorage) stürzte ab (dateien fehlte) – speicher.js; Kachel-Link ohne „/“ vor #; Status in der Übersicht wird bei Öffnen/Rückkehr frisch geprüft.
  Messwerte: speichern→gesichert ≈ 620 ms (inkl. 300 ms Entprellen), 1 MB hoch ≈ 1,8 s, runter ≈ 1,2 s (von hier, nicht aus DE).
- NÄCHSTER Schritt: Fotos ansehen, dann EINBAU.md + PFLEGE.md-Absatz.
- Test erweitert: quer ohne Code, Verschlüsselung (verschluesseln:true) -> 63 OK / 0 FEHL. Einheiten in der Übersicht dezimal (800 MB wie Server).
- NÄCHSTER Schritt: EINBAU.md schreiben (arbeit/speicher/EINBAU.md), PFLEGE.md-Absatz in uebersicht-neu.
- ERLEDIGT Baustein 4: arbeit/speicher/EINBAU.md (Schritte A1–A8, Tabelle je App, Reihenfolge a/b/c, Grenzen). uebersicht-neu/PFLEGE.md um Abschnitt „Speicher-Code“ ergänzt.
- Letzte Runde: test.cjs 63 OK / 0 FEHL (Testcode gelöscht), alter Übersicht-Test arbeit/uebersicht/_test/test.mjs gegen uebersicht-neu: 186 ok / 0 FEHLER, Dunkelmodus-Blick (test/dunkel.cjs) ohne Skriptfehler.
- FERTIG. Nichts veröffentlicht, kein git. Bericht an Hauptsitzung geschickt.
