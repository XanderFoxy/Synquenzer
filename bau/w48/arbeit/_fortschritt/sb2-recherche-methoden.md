# Second Brain v2 – Recherche: Methoden, Stand 2024–2026

Stand: 29.11.2026. Nur Methodenwissen, nichts Persönliches gesucht.
Ziel: Ein Second Brain für EINE Person mit vielen Themen (Musikproduktion, Apps, Lernen, Alltag,
Gesundheit, Geld), das eine KI (Claude, Codex, Gemini …) schnell und richtig lesen kann.

## Kernergebnis (10 Zeilen)

1. Den einen Standard gibt es nicht. Profis kombinieren 2025/26 vier Bausteine: PARA (Ordner), MOCs/Index (Einstieg), atomare Notizen (Inhalt) und eine Regeldatei für die KI.
2. Für die KI ist das Muster „LLM Wiki“ von Karpathy (April 2026) maßgeblich: `raw/` mit unveränderten Quellen, `wiki/` mit den Seiten, die die KI pflegt, und eine Schema-Datei (AGENTS.md/CLAUDE.md).
3. Die KI liest zuerst `index.md`, einen Katalog mit je einer Zeile und einem Link pro Seite. `log.md` ist ein Protokoll, an das nur angehängt wird, mit gleichen Präfixen, damit man es mit grep durchsuchen kann.
4. Die oberste Ebene ist PARA nach Forte. Die Ablage richtet sich danach, wann etwas gebraucht wird, nicht nach dem Thema. Gesundheit, Geld, Musik und Apps sind „Bereiche“, alles mit Ziel und Enddatum ist ein „Projekt“.
5. Johnny.Decimal liefert nur die Nummern-Präfixe (00-, 10-, 20- …). Sie halten die Reihenfolge fest und die Pfade kurz. Die volle ID für jede Datei (AC.ID) ist für viele wechselnde Themen zu starr.
6. Die Tiefe bleibt bei höchstens 2–3 Ebenen. Tiefe Verschachtelung kostet die KI Tokens für die Pfade.
7. Jeder Bereich bekommt eine Einstiegsseite (MOC nach Nick Milo, ab etwa 5 Notizen) mit Links und einem Satz Kontext. Die Notizen selbst sind atomar: eine Sache pro Datei (Zettelkasten, Matuschak).
8. Jede Datei hat flaches YAML-Frontmatter mit `type`, `status`, `bereich`, `tags` (Liste), `created`/`updated` (ISO-Datum) und `summary` (ein Satz). Flache Schlüssel funktionieren in Obsidian Bases (Kern-Plugin seit 1.9, Mai 2025) und in jeder KI.
9. Die Regeldatei ist AGENTS.md (offener Standard, seit Dez. 2025 bei der Agentic AI Foundation der Linux Foundation). CLAUDE.md importiert sie per `@AGENTS.md`. Die offizielle Claude-Doku empfiehlt unter 200 Zeilen.
10. Für den Rhythmus wird die Inbox wöchentlich geleert, monatlich werden Projekte und Bereiche geprüft, und ein KI-„Lint“ sucht verwaiste Seiten, Widersprüche und Veraltetes. Das Ganze liegt als privates git-Repo (Versionen). Gesundheit und Geld kommen nur in ein privates Repo.

## Vergleich der Methoden

| Methode | Was sie löst | Stärke | Schwäche | Für eine Person mit vielen Themen und KI |
|---|---|---|---|---|
| PARA (Forte) | Wohin kommt eine Datei? | 4 klare Fächer nach Handlungsnähe, Archiv statt Löschen | sagt nichts über den Inhalt der Notizen | **Ja, als oberste Ordnerebene** |
| CODE (Forte) | Arbeitsablauf: Capture, Organize, Distill, Express | „Distill“ (schrittweises Verdichten) passt gut zu `summary`-Feldern | ein Prozess, keine Struktur | **Ja, als Ablauf** (Inbox → einsortieren → verdichten → nutzen) |
| Zettelkasten / Evergreen | Wissen wächst durch kleine, verlinkte Notizen | atomar, konzeptbezogen, gut für KI-Abruf | zu feines Zerstückeln macht unübersichtlich | **Ja, im Wissens-Teil**; Atomarität als Ziel, nicht als Zwang |
| Maps of Content (Milo, LYT/ACE) | Überblick über ein Thema | Einstiegsseiten pro Thema, ACE ergänzt Zeit/Kalender | ohne Pflege veralten sie | **Ja, eine MOC pro Bereich** (für die KI zugleich Teil-Index) |
| Johnny.Decimal | feste Nummern, man findet alles wieder | max. 10 Bereiche × 10 Kategorien, flach, 00–09 ist für das System reserviert | starr, wenn Themen oft wechseln | **Teilweise: nur Präfixe** für die oberste Ebene |
| Karpathy „LLM Wiki“ (2026) | Wie eine KI eine Wissensbasis dauerhaft pflegt | raw/wiki/Schema, index.md, log.md, Ingest/Query/Lint, git | auf Wissen ausgelegt, nicht auf Aufgaben | **Ja, als KI-Betriebsschicht** |
| AGENTS.md / CLAUDE.md | Regeln für die KI | Standard, den viele Werkzeuge lesen; die nächstgelegene Datei gilt | zu lang heißt teurer und schlechter befolgt | **Ja, kurz halten** (<200 Zeilen), Details in Unterdateien |
| llms.txt (Howard, 2024) | Markdown-Wegweiser für KIs | Markdown statt XML/JSON, auch per Regex auswertbar | für Webseiten gedacht | **Idee übernehmen**: `index.md` ist im Grunde ein llms.txt |
| Inbox und Review (GTD/BASB) | Das System verwahrlost nicht | wöchentlich taktisch, monatlich strategisch (Forte) | braucht Disziplin | **Ja**; die KI kann die Inbox vorsortieren und Lint-Berichte schreiben |
| YAML-Frontmatter | Metadaten, die man abfragen kann | Filter wie „status: aktiv und bereich: geld“ | verschachteltes YAML macht in Obsidian Probleme | **Ja, flach** und mit `type`-Feld plus Vorlage pro Typ |
| git | Versionen, nichts geht verloren | Verlauf, Rückgängig, Vergleich | – | **Ja**, privates Repo |

## Empfohlene Struktur (Synthese: PARA + JD-Präfixe + LLM-Wiki + MOC)

```
second-brain/
  AGENTS.md            # Regeln/Schema für jede KI (<200 Zeilen); CLAUDE.md enthält nur "@AGENTS.md"
  index.md             # Katalog: jede Seite 1 Zeile "- [Titel](pfad.md) – Satz", gruppiert nach Bereich
  log.md               # nur anhängen: "## 2026-11-29 ingest | Titel" / "query" / "lint" / "review"
  00-inbox/            # alles Neue unsortiert; wird wöchentlich geleert
  10-projekte/         # Ziel + Enddatum (eine Datei oder ein Ordner pro Projekt)
  20-bereiche/         # dauerhaft: ich, gesundheit, geld, musikproduktion, apps, lernen, alltag
                       #   je Bereich: _moc.md (Einstieg) + wenige Kern-Notizen
  30-wissen/           # Ressourcen/Themen: atomare Notizen, verlinkt, MOCs pro Thema
  40-quellen/          # "raw": unveränderte Originale (Transkripte, PDFs, Chat-Auszüge); die KI liest, ändert nie
  50-journal/          # Zeit-Achse (ACE "Calendar"): 2026/2026-11-29.md, Reviews
  90-archiv/           # Erledigtes und Pausiertes; nie löschen, nur verschieben
  99-system/           # vorlagen/ (eine pro type), skripte/ (z. B. Lint), glossar.md
```

Frontmatter-Vorlage (flach, ISO-Daten, Listen im Plural):

```yaml
---
title: Schlafrhythmus
type: notiz            # projekt | bereich | moc | notiz | quelle | person | journal | review
status: aktiv          # aktiv | pausiert | fertig | archiv
bereich: gesundheit
tags: [schlaf, routine]
created: 2026-11-29
updated: 2026-11-29
summary: "Ein Satz, der die Notiz zusammenfasst (die KI liest ihn statt der ganzen Datei)."
sensibel: true         # Gesundheit/Geld: nie in öffentliche Repos/Seiten
---
```

Regeln, die eine KI leicht befolgen kann (in AGENTS.md):
- Dateinamen in kebab-case, ASCII, eindeutig (`schlaf-rhythmus.md`). Die Umlaute stehen im `title`.
- Eine Sache pro Datei, kurz halten. Lange Inhalte nach `40-quellen/` legen und nur verlinken (eigene Empfehlung, keine Quelle).
- Normale relative Markdown-Links `[Text](../20-bereiche/geld/_moc.md)` funktionieren in jeder KI und auf GitHub. Wikilinks `[[…]]` funktionieren nur in Obsidian (dort lassen sie sich auf Markdown-Links umstellen).
- Nach jeder Änderung `index.md` und `updated:` anpassen, eine Zeile in `log.md` anhängen, git-Commit machen.
- Lint (monatlich): verwaiste Seiten ohne eingehende Links, Widersprüche, veraltete `status: aktiv`, Projekte ohne Enddatum.
- Ab einigen hundert Seiten zusätzlich eine Suche (z. B. qmd oder ein eigenes Skript). Bis dahin reicht `index.md` (Karpathy).

Hinweis zum TikTok-Video: Den Kanal („Mr. Tech“) habe ich nicht gefunden. Die verbreiteten Videovorlagen (`00_Inbox`, `01_Projekte`, `02_Bereiche` … plus CLAUDE.md im Hauptordner) sind PARA mit Nummern-Präfixen, also genau die oberste Ebene oben. Stand der Technik ergänzt sie um index.md, log.md, raw/wiki-Trennung, Frontmatter und Lint.

## Quellen

Primär oder offiziell:
- Karpathy, „LLM Wiki“ (Gist, April 2026, gelesen): https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
- Forte, PARA (Building a Second Brain): https://buildingasecondbrain.com/para · Einführung: https://every.to/praxis/para-an-introduction-827085
- Forte, Weekly/Monthly Review: https://fortelabs.com/blog/the-weekly-review-is-an-operating-system/ · https://fortelabs.com/blog/the-monthly-review-is-a-systems-check/
- Johnny.Decimal, Areas & Categories: https://johnnydecimal.com/10-19-concepts/11-core/11.02-areas-and-categories · IDs: https://johnnydecimal.com/concepts/ids/
- Matuschak, Evergreen notes atomic: https://notes.andymatuschak.org/zNUaiGAXp21eorsER1Jm9yU · Zettelkasten: https://notes.andymatuschak.org/Zettelkasten
- zettelkasten.de, Atomarität: https://zettelkasten.de/posts/principle-of-atomicity-difference-between-principle-and-implementation/
- Nick Milo, ACE: https://blog.linkingyourthinking.com/notes/the-ace-folder-framework-flexes-for-you · LYT-Glossar: https://blog.linkingyourthinking.com/notes/lyt-glossary
- AGENTS.md: https://www.agents.md · Agentic AI Foundation: https://openai.com/blog/agentic-ai-foundation
- Claude Code Memory (CLAUDE.md, <200 Zeilen, @-Imports): https://code.claude.com/docs/en/memory
- llms.txt: https://llmstxt.org/ · https://www.answer.ai/posts/2024-09-03-llmstxt
- Obsidian Properties: https://obsidian.md/help/properties · Bases-Syntax: https://obsidian.md/help/bases/syntax

Praxisberichte (2025/26, Obsidian und Claude):
- Kenneth Reitz, Obsidian Vaults & Claude Code: https://kennethreitz.org/essays/2026-03-06-obsidian_vaults_and_claude_code
- Claudesidian Starter-Kit: https://cdn.jsdelivr.net/gh/heyitsnoah/claudesidian@main/README.md
- obsidian-second-brain Skill: https://raw.githubusercontent.com/eugeniughelbur/obsidian-second-brain/main/SKILL.md
- DEV, Second Brain mit Obsidian + Claude Code: https://dev.to/malik_chohra/how-to-build-a-second-brain-with-obsidian-and-claude-code-step-by-step-5gol
- Frontmatter-Schemata (type-Feld, flach, Bases): https://laoujin.github.io/Atlas/research/2026-04-30-upgrading-a-personal-obsidian-workflow-in-2026/frontmatter-tagging-schemas-for-extraction/
- Second Brain KI-kompatibel machen: https://juanjofuchs.github.io/productivity/2025/12/16/making-second-brain-ai-compatible.html
- Deutsch, Obsidian + Claude Code: https://pasqualepillitteri.it/de/news/965/obsidian-claude-code-zweites-gehirn-persistenter-speicher

Einschränkung: fortelabs.com, johnnydecimal.com, kennethreitz.org und juanjofuchs.github.io waren aus dieser
Sitzung nicht abrufbar (Netzwerk-Freigabe). Ihre Inhalte stammen aus den Suchergebnis-Auszügen. Den
Karpathy-Gist habe ich vollständig gelesen (bis auf die letzten ~5.000 Zeichen der Kommentare).
