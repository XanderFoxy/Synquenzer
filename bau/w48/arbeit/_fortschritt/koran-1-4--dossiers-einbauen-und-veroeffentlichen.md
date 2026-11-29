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
- [ ] Schritt 3: push/koran kopieren, node --check, Krypto-grep, Übersicht (index.html, apps.json, verlauf.json), einbetten.py, test.mjs, commit, push, ls-remote
## Nächster Schritt
Schritt 3 (Veröffentlichen)
