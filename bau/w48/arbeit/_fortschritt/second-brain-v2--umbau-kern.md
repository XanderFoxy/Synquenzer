# Fortschritt: second-brain-v2 / umbau-kern
Start: 29.11.2026
## Mein Teil (laut _PLAN-STRUKTUR.md)
README.md, AGENTS.md, CLAUDE.md, index.md, ueber-mich.md, log.md, 00-inbox/neuigkeiten.md,
20-bereiche/entwicklung/{kompetenz-landkarte,offene-fragen,einstufungsfragen,einstufungsfragen-themen}.md,
99-system/vorlagen/{notiz,moc,app,projekt,thema,quelle}.md
## Erledigt
- Plan gelesen, Teil bestimmt
- Quellen gelesen: README, FUER-KI, INHALT, kompetenz-landkarte, FRAGEN-AN-XANDER, offene-fragen, neuigkeiten, ziele, wie-man-ihm-hilft
## Nächster Schritt
- Werkzeug $S/sb2-kern-werkzeug/umbau.py (Links umschreiben, Frontmatter) -> Landkarte, Fragen (Teilung), offene-fragen, neuigkeiten
- danach von Hand: CLAUDE.md, AGENTS.md, README.md, ueber-mich.md, index.md, log.md, vorlagen
## Entscheidungen
- Regel 9 Einstufungsfragen: Gesundheit/Psyche/Geld jetzt erlaubt (behutsam); Krypto-Beträge, Nummern, Adresse, Namen bleiben tabu
- Vorlagen: Frontmatter type: vorlage, eigentliche Vorlage im Codeblock
## Stand 2 (nach Werkzeug)
- FERTIG: 20-bereiche/entwicklung/kompetenz-landkarte.md, einstufungsfragen.md, einstufungsfragen-themen.md, offene-fragen.md (Skript umbau_entwicklung.py)
- FERTIG: 00-inbox/neuigkeiten.md (Skript umbau_inbox.py, 23 alte Zeilen + 2 neue, Spalte Status), CLAUDE.md
- Nächster Schritt: AGENTS.md, README.md, ueber-mich.md, index.md, log.md, vorlagen/*
- FERTIG: AGENTS.md (150 Zeilen), ueber-mich.md (60 Zeilen, <4 KB)
- Nächster Schritt: README.md, index.md, log.md, vorlagen/*
- Zeitstempel in quellen geprüft (nur echte Überschriften aus _quellen), Kurzlinks im Eingang klickbar
- Nächster Schritt: README.md, index.md (Summaries der Geschwister-Dateien nutzen), log.md, vorlagen/*
- FERTIG: README.md, index.md
- Nächster Schritt: log.md, vorlagen/* (6), dann Lint (Links, Größen, Datenschutz-grep)
- FERTIG: log.md (5 Einträge), 99-system/vorlagen/{notiz,moc,app,projekt,thema,quelle}.md
- Nächster Schritt: Lint meiner Dateien (Links gegen Plan-Pfade, Größen, Frontmatter, Datenschutz-grep), dann Bericht
- Lint (lint_kern.py): 0 Fehler außer Beispiel-Link in Backticks (AGENTS §9, gewollt); Datenschutz-grep ohne Treffer; Größen ok
- Vollständigkeit geprüft (Wortvergleich alt/neu): nur gewollte Umbauten fehlen
- STATUS: FERTIG bis auf Bericht
