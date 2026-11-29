# Fortschritt: SB2-Umbau, Teil Musik + Apps
Stand: 2026-11-29
Auftrag: 20-bereiche/musik/* (7 + _moc) und 20-bereiche/apps/* (25 Dateien, _moc aus projekte/README.md) nach Plan.
Erledigt: alle 32 Quelldateien gelesen (musik/7, projekte/25). Noch nichts geschrieben.
Vorgehen: Python-Skript $S/_fortschritt/sb2-musik-apps-bau.py kopiert Text wortgleich, setzt Frontmatter, "Teil von", Links (relativ), Kurzlinks klickbar, "## Verwandt".
Nächster Schritt: Skript schreiben und ausführen, dann _moc.md für musik und apps.
- 04:3x Entscheidungen: Text wortgleich; H1 ohne "(Stand …)" (Stand-Zeile darunter); Kurzlinks in Backticks -> [x.pages.dev](https://x.pages.dev), falsche alte Namen (atem/bildwerk/feinschliff/the-wall/uebersicht.pages.dev) bleiben Code; CLAUDE.md/SPIELSYSTEM.md/PFLEGE.md (App-Repos) bleiben Code; quellen = Zeitstempel, die als Überschrift in _quellen existieren; summary enthält Ziel; mocs von Hand (lange Zeilen, <=80).
- 04:4x ERLEDIGT: 31 Dateien gebaut (musik 7, apps 24) mit Skript; alle unter Grenze (mastering 208 Z/16,4 KB beobachten).
Nächster Schritt: Stichprobe prüfen, dann musik/_moc.md und apps/_moc.md von Hand, dann Link-Check + Datenschutz-grep.
- 04:5x ERLEDIGT: musik/_moc.md (49 Z) und apps/_moc.md (78 Z) von Hand. Lint: Frontmatter vollständig, 0 tote Links (Ziele = Plan-Pfade), Zeitstempel alle in Quellen, Größen ok, Datenschutz-grep ohne Treffer, Vollständigkeit Zeile für Zeile geprüft (nur gewollte Umbauten).
STATUS: FERTIG. Offen für andere Teile: Links zeigen auf 10-projekte/the-wall-fertig.md, weihnachtssong.md, _moc.md, 99-system/widersprueche.md, entwicklung/*, geld-und-amt/*, gesundheit-und-psyche/gesundheit-und-ruhe.md, 30-wissen/*, AGENTS.md, index.md (von anderen Agenten).
