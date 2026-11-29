# Koran 1.4 – Dossiers einbauen und veröffentlichen
Start: 2026-11-29
## Stand
- [x] Schritt 1: Sicherung religion/v2/dossiers (14 Dateien) -> scratchpad/.sicherung/koran-dossiers-vor-1.4/; 4 Dossiers aus dossiers-neu nach dossiers kopiert (md5 gleich, jetzt 18). Verweise (Dossier „Kurzname“) geprüft: alle Ziele vorhanden (Entstehung, Religionsvergleich, Struktur, Vorläufer, Halal und haram, Kaaba, Psychologie, Religion vor den Religionen, Schwein, Wissenschaftswunder, Älteste Schriften, Astrologie, Frauen, Gewalt, Wissen der Antike, Wunder). bau.py liest dossiers/*.json per glob -> keine Code-Änderung nötig.
  Hinweis: neue Dossiers nennen „Xanders Frage/Gedanke“ 3x im Text – wie die alten Dossiers (Muster seit 1.x); nicht geändert, als offener Punkt melden.
- [ ] Schritt 2: FASSUNG 1.4 in bau.py, bau.py, test.cjs, test-arabisch.cjs, test-netz.cjs
- [ ] Schritt 3: push/koran kopieren, node --check, Krypto-grep, Übersicht (index.html, apps.json, verlauf.json), einbetten.py, test.mjs, commit, push, ls-remote
## Nächster Schritt
Schritt 2
