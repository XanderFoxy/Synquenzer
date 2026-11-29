# Koran 1.4 – Dossiers einbauen und veröffentlichen
Start: 2026-11-29
## Stand
- [x] Schritt 1: Sicherung religion/v2/dossiers (14 Dateien) -> scratchpad/.sicherung/koran-dossiers-vor-1.4/; 4 Dossiers aus dossiers-neu nach dossiers kopiert (md5 gleich, jetzt 18). Verweise (Dossier „Kurzname“) geprüft: alle Ziele vorhanden (Entstehung, Religionsvergleich, Struktur, Vorläufer, Halal und haram, Kaaba, Psychologie, Religion vor den Religionen, Schwein, Wissenschaftswunder, Älteste Schriften, Astrologie, Frauen, Gewalt, Wissen der Antike, Wunder). bau.py liest dossiers/*.json per glob -> keine Code-Änderung dafür nötig.
  Hinweis: neue Dossiers nennen „Xanders Frage/Gedanke“ 3x im Text – wie die alten Dossiers (Muster seit 1.x); nicht geändert, als offener Punkt melden.
- [~] Schritt 2: FASSUNG = '1.4' in bau.py gesetzt; erster Bau ok (20 Themen = 18 Dossiers + 2 Sammlungen).
  Befund: Suche kannte keine Themen -> neu: suche-de.json Feld 't' (key, i, titel, kurztext; i=-1 = ganzes Thema) + 'tt' (Kurztitel);
  app.js: Treffer-Gruppe „Themen“ vor den Notizen (Link #/t/key/abN, Klasse such-thema), Hinweistext der Suche ergänzt.
  Patches (idempotent, schon angewandt): scratchpad/koran14/patch_suche.py, scratchpad/koran14/patch_test.py (test.cjs prüft Göbekli-Tepe-Suche + 18 Dossier-Karten)
  Sicherungen vorher: scratchpad/koran14/app.vor-1.4.js, bau.vor-1.4.py, test.vor-1.4.cjs; Bau-Log scratchpad/koran14/bau.log
  [x] bau.py erneut: OK, sw.js VERSION koran-1.4-d2efa2b2, suche-de.json 1.57 MB (vorher 1.45), Privatsphäre-Prüfung bestanden (Log scratchpad/koran14/bau2.log)
  [x] test.cjs 111 ok „Alles ok“ (Testauswahl korrigiert: Klick auf Abschnitts-Treffer /ab…); test-arabisch.cjs 150 ok; test-netz.cjs 90 ok. Logs in scratchpad/koran14/
  [x] Prüfbild Suche „Gilgamesch“ 428/926: Gruppe „Themen (1)“, kein Querscrollen, 0 Konsolenfehler (scratchpad/koran14/foto-suche.cjs)
- [~] Schritt 3:
  [x] arbeit/koran (ohne werkzeug, ohne *.md) -> push/koran kopiert (tar mit Liste scratchpad/koran14/neu-liste.txt); nichts zu löschen (nur 4 neue Themen-Dateien); alle Dateien byte-gleich
  [x] node --check 3 JS ok; Krypto-grep leer; notiz-Abgleich: keine neuen Inhalte (3 kurze Thesen-Etiketten/Titel standen schon in 1.3.1, erlaubte Thesen)
  [x] Übersicht: scratchpad/koran14/patch_uebersicht.py (index.html ver 1.4, apps.json 1.4 + kurz „20 Themen“ + 2 neue ausprobieren (4 gesamt), verlauf.json Woche 23.–29.11. Version 1.4 + 3 Punkte oben, jetzt 8 Punkte = Hinweis); einbetten.py ok. Sicherung vorher: scratchpad/koran14/uebersicht-vorher/
  [x] test.mjs wörtlich (arbeit/uebersicht/_test, prüft arbeit/uebersicht): „Alles in Ordnung.“ Gegen push-Kopie (scratchpad/koran14/uebersicht-test): 32 FEHLER – identisch vor/nach Änderung (Test veraltet: erwartet 22 Kacheln statt 28, Plaketten „Fassung 13/5“) -> nicht durch Koran verursacht
  [x] Commit c8f0f551 „Koran im Faktencheck 1.4: vier neue Dossiers, Prüfung 1.3.1“ (Elter 928c3662 = Garfield-Commit einer anderen Sitzung), Push im 1. Versuch, git ls-remote origin main = c8f0f551. Übersicht-Diff nur Koran (Gral-Eintrag der anderen Sitzung erhalten).
  [x] sichern-einmal.sh
## FERTIG
Offen: test.mjs in arbeit/uebersicht ist veraltet (22 statt 28 Kacheln) – müsste nachgezogen werden; „Xander“ steht weiter in Dossier-Texten (alt und neu) und im Etikett „These Xander“.
