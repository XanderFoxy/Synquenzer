---
title: Recherche – Welche Second-Brain-Ordnerstruktur zeigen virale KI-Videos (TikTok-Vorbild „Mr. Tech“)
type: recherche
updated: 2026-11-29
confidence: Creator-Name niedrig (nicht gefunden); Ordnerstrukturen hoch (mehrere Quellen, eine Repo-README selbst gelesen)
---

# Ergebnis in 8 Zeilen

1. Creator: Einen „Mr. Tech“ (auch MrTech, Mister Tech) mit einem Second-Brain-Video habe ich nicht gefunden. Gesucht habe ich auf Deutsch und Englisch, über 15 Suchen. TikTok-Seiten selbst tauchen in der Websuche nicht auf. Ehrlich gesagt: Ich kenne den Namen nicht.
2. Die in solchen Videos 2025/2026 fast immer gezeigte Struktur ist PARA mit Nummern-Präfix: `00_Inbox / 01_Projects / 02_Areas / 03_Resources / 04_Archive`, dazu `05_Attachments`, `06_Metadata/Templates` und eine `CLAUDE.md` im Hauptordner. Vorlage ist das Starter-Kit „claudesidian“ (Noah Brier); dessen README habe ich selbst gelesen.
3. Die zweite virale Welle seit April 2026 folgt Karpathys „LLM Wiki“: `raw/` (Quellen, die die KI nur liest), `wiki/` (Seiten, die die KI schreibt), `index.md` (Katalog), `log.md` (Verlauf) und `CLAUDE.md`/`AGENTS.md` als Regeldatei. Meist kommt `outputs/` dazu.
4. Die dritte Variante ist das „AI OS“ bzw. „Life OS“ (Nate Herk „AIS-OS“, Moritz Kremb, Ethan Nelson): `context/` (Ich, Ziele, Prioritäten), `references/`, `projects/`, `templates/`, `.claude/` (Skills/Agents). Die `CLAUDE.md` dient dort als Wegweiser zu den Ordnern.
5. Bereiche wie Gesundheit und Finanzen sind in PARA ausdrücklich vorgesehen. Sie gehören zu den „Areas“ (`02_Areas/Gesundheit`, `02_Areas/Finanzen`), also zu Verantwortungen ohne Enddatum.
6. Deutsche Begleitquelle: BASIC thinking vom 15.11.2026 (Begleitartikel zu einem Video). Darin steht: Ordner „Second Brain“ anlegen, in der Claude-Desktop-App unter „Code“ öffnen, dann Karpathys LLM-Wiki als Vorlage nehmen und `raw` nie verändern.
7. Der gemeinsame Kern aller Videos: wenige, flache, nummerierte Ordner, eine Inbox als einziger Eingang und eine Regeldatei im Hauptordner, die die KI zuerst liest. Ab dem 2. Halbjahr 2026 kommen meist `index.md` und `log.md` dazu. Tiefe Verschachtelung raten mehrere Quellen ab, weil sie Tokens kostet.
8. Empfehlung für SB2: PARA-Nummern als oberste Ebene (das ist das, was Xander im Video gesehen hat), darin die Karpathy-Schicht (`index.md`, `log.md`, Quellen getrennt von KI-Seiten). Das deckt sich mit sb2-recherche-methoden.md.

# Belege

## A. claudesidian (heyitsnoah/claudesidian) – README selbst geladen
Ordnerbaum laut README, wörtlich:
```
00_Inbox/        # Temporary capture point for new ideas
01_Projects/     # Active, time-bound initiatives
02_Areas/        # Ongoing responsibilities
03_Resources/    # Reference materials and knowledge base
04_Archive/      # Completed projects and inactive items
05_Attachments/  # Images, PDFs, and other files
06_Metadata/     # Vault configuration and templates
  Reference/     # Documentation and guides
  Templates/     # Reusable note templates
.scripts/        # Helper scripts for automation
```
- Areas-Beispiele in der README, wörtlich: „Health“, „Finances“, „Team Management“.
- Der Setup-Assistent erzeugt eine persönliche CLAUDE.md. Es gibt „Thinking Mode vs Writing Mode“ und einen eigenen Agent-Ordner unter `06_Metadata/Agents/`.
- Quelle: https://raw.githubusercontent.com/heyitsnoah/claudesidian/main/README.md

## B. Karpathy „LLM Wiki“ (April 2026) – nur über Sekundärquellen in dieser Runde
- `raw/` ist der Ordner für Artikel, Transkripte und PDFs. `index.md` ist der Katalog aller Wiki-Seiten. CLAUDE.md heißt bei anderen Werkzeugen AGENTS.md.
- Quellen: youmind.com/de-DE/landing/x-viral-articles/karpathy-second-brain-claude-obsidian ; angelo-lima.fr/en/karpathy-second-brain-obsidian-claude-en/ ; den Original-Gist hat die Schwester-Recherche sb2-recherche-methoden.md gelesen.

## C. „AI OS“ / „Life OS“
- Nate Herk AIS-OS: `context/`, `references/`, optional `projects/`, `templates/`, `scripts/`, `.claude/agents/`. Die Root-CLAUDE.md dient als „Router“. Quellen: github.com/nateherkai/AIS-OS ; openclawdatabase.com/news/videos/2026-06-10-claude-fable-ai-os-second-brain-setup/
- Moritz Kremb „Claudia OS“ (Ordner, Memory-Loops, Skills, Routinen, postet auch auf TikTok). Quelle: creatoreconomy.so/p/build-a-claude-code-personal-os-step-by-step-moritz
- Ethan Nelson „/life-os“ („90% Ordnerhygiene, 10% Anweisungen“). Quelle: stork.ai/blog/your-ai-chatbot-is-obsolete-build-this-instead

## D. Weitere gezeigte Varianten (Blogs/Guides, nicht von TikTok)
- `/Projects /People /Daily Notes /Resources /Archive`, außerdem `/wiki /crm /journal /templates /inbox`. Dazu der Rat „flach statt tief“, weil tiefe Pfade Tokens kosten. Quellen: mindstudio.ai/blog/ai-second-brain-obsidian-vault-folder-architecture ; dev.to/malik_chohra/how-to-build-a-second-brain-with-obsidian-and-claude-code-step-by-step-5gol
- Nummerierung im Johnny-Decimal-Stil (100 Inbox, 201 Ideen, 302 Projekte, 403 Recherche) mit dem Rat „kein komplizierter Ordnerbaum“. Quelle: youmind.com/de-DE/landing/x-viral-articles/obsidian-claude-second-brain-setup
- Pro Projekt `progress.md` (Verlauf mit Datum) und `roadmap.md` (was als Nächstes kommt). Quelle: skool.com/ai-automation-society/how-i-structure-projects-so-my-obsidian-second-brain-works-efficiently
- Ein viraler Guide mit angeblich 13 Mio. Aufrufen wird kritisiert. Die Kritik verlangt ein Thema pro Datei und Klartext-Markdown, und sie bestreitet einige Behauptungen über CLAUDE.md. Quelle: youmind.com/landing/x-viral-articles/claude-code-second-brain-guide

## E. Deutsche Anleitungen (möglicherweise von Video-Creatorn, aber nicht als TikTok belegt)
- BASIC thinking 15.11.2026: https://www.basicthinking.de/blog/2026/11/15/second-brain-claude-chatgpt/ (nur Suchauszug, Seite nicht abrufbar)
- jonaskeil.com/blog/second-brain-erstellen/ ; willineubauer.com/second-brain/ ; solonaut.ai/second-brain/ ; kiohneteam.de/blog/second-brain-claude-obsidian ; brain.skaile.de ; galineo.com/blog/second-brain-mit-claude-einrichten (nur Suchauszug)

# Grenzen dieser Runde
- Nicht im Netz erlaubt waren: basicthinking.de, mindstudio.ai, cdn.jsdelivr.net, gist.githubusercontent.com, github.com (HTML). Erreichbar war raw.githubusercontent.com. Alles außer A stammt daher aus Suchauszügen.
- TikTok selbst kann ich nicht durchsuchen. Mit einem Link oder dem genauen @Namen könnte ich die gezeigte Struktur direkt abgleichen.
