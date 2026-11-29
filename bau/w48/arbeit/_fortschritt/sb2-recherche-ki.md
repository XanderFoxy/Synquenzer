---
title: Recherche – Second Brain so aufsetzen, dass KIs es optimal lesen
type: recherche
updated: 2026-11-29
confidence: mittel (Kern belegt durch Anthropic-Doku + Karpathy; Plattform-Limits nur Drittquellen)
---

# Second Brain für KI-Leser – Methodenwissen (Stand 29.11.2026)

> Kurzfassung: Es gibt keinen einzigen offiziellen Standard. State of the Art 2026 ist eine Mischung aus
> (1) PARA-Ordnern mit Nummern-Präfix, (2) einer Regel-/Schema-Datei für KIs (AGENTS.md, CLAUDE.md importiert sie),
> (3) einem Index als Einstieg (README/index.md im llms.txt-Stil), (4) einem append-only Verlauf (log.md),
> (5) kleinen Ein-Thema-Dateien mit YAML-Frontmatter. Das ist Karpathys „LLM Wiki“ + Forte (PARA) + Anthropic „context engineering“.

## 1. Belegte Kernregeln

| Regel | Quelle (Art) |
|---|---|
| Kleinste Menge Tokens mit hohem Signal; mehr Kontext = schlechteres Erinnern („context rot“) | Anthropic Engineering (offiziell) |
| Nur Verweise vorladen (Pfade, Links), Inhalte „just in time“ nachladen; schrittweises Aufdecken | Anthropic Engineering |
| Ordner-Hierarchie, Dateinamen und Zeitstempel sind selbst Signale für die KI | Anthropic Engineering |
| Stabile, wichtige Dinge vorladen (CLAUDE.md), Rest auf Abruf („hybrid“) | Anthropic Engineering |
| CLAUDE.md unter 200 Zeilen; Überschriften + Stichpunkte statt Fließtext; Widersprüche entfernen (KI wählt sonst zufällig) | Claude-Code-Doku memory.md (offiziell) |
| `@pfad`-Imports bis 4 Ebenen; Imports sparen KEINEN Kontext; Pfade mit Leerzeichen brauchen `\ ` | Claude-Code-Doku |
| Claude Code liest AGENTS.md nur, wenn KEINE CLAUDE.md existiert; empfohlen: CLAUDE.md importiert `@AGENTS.md` (eine Quelle für alle KIs) | Claude-Code-Doku |
| Auto-Memory lädt nur erste 200 Zeilen / 25 KB von MEMORY.md | Claude-Code-Doku |
| AGENTS.md = offenes Format (OpenAI, Google, Cursor u. a.; seit 12/2025 Linux Foundation / Agentic AI Foundation), keine Pflichtfelder, nächstgelegene Datei gilt | InfoQ, Tessl, Socket (Fachpresse) |
| 3 Schichten: `raw/` (Quellen, unverändert) → Wiki (KI-gepflegte Seiten) → Schema-Datei (CLAUDE.md/AGENTS.md) | Karpathy Gist „LLM Wiki“ (04/2026) |
| `index.md` = Katalog: jede Seite mit Link + 1-Zeilen-Zusammenfassung (+ Datum), KI liest ihn ZUERST | Karpathy Gist |
| `log.md` = chronologisch, nur anhängen, Einträge `## [JJJJ-MM-TT] typ \| Titel` (mit grep auswertbar) | Karpathy Gist |
| Pflege-Läufe („lint“): Widersprüche, veraltete Aussagen, verwaiste Seiten, fehlende Querverweise | Karpathy Gist |
| Index-Ansatz trägt bis ca. 100 Quellen / einige hundert Seiten ohne Vektor-Datenbank | Karpathy Gist |
| llms.txt: Markdown, H1 Name, `>` Kurzbeschreibung, H2-Abschnitte mit Linklisten + Kurznotiz, Abschnitt „Optional“ für Nebensachen; Begleitdatei „-full“ = alles in einer Datei | llmstxt.org (nur Suchauszug, Seite gesperrt) |
| PARA: Projekte (mit Ende) / Bereiche (ohne Ende, z. B. Gesundheit, Geld) / Ressourcen / Archiv, + Inbox | Forte, buildingasecondbrain.com |
| Johnny.Decimal: max. 10 Bereiche (00–09 … 90–99), Kategorien 2-stellig, Inhalte nur in IDs → max. 2 Ebenen tief; Master-Index (JDex) | johnnydecimal.com (offiziell) |
| Flache Struktur statt tiefer Verschachtelung (Pfade kosten Kontext) | DEV/Substack-Tutorials (Meinung) |
| Markdown für Abruf (RAG): an Überschriften teilen, keine Ebenen überspringen (H1→H3), Tabellen/Code nicht zerschneiden, Frontmatter (title, version, audience …), Stückgröße ~400–512 Tokens | Firecrawl, DEV, LangChain, AWS (Suchauszug) |
| „Über mich“-Profil als Markdown, eine Bildschirmseite, Abschnitte: wer ich bin, wie ich Antworten will, Grenzen; kein offizieller Standard (Vorschläge: PACS, me.txt, .aim) | DEV, TNW, OpenAI-Forum (Community) |

## 2. Plattform-Import (Grenzen, teils unbestätigt)

| Ziel | Was gilt | Folge fürs Second Brain |
|---|---|---|
| Claude Code / Ordner | liest CLAUDE.md (bzw. AGENTS.md) automatisch, Rest per Werkzeug | ideal: Ordner direkt nutzen |
| Claude Projects | RAG schaltet sich automatisch nach Wissensgröße ein (offiziell); 30 MB/Datei (Drittquelle) | Ein-Thema-Dateien mit klaren Titeln, README als erste Datei |
| ChatGPT Projects | Datei-Limit je Plan widersprüchlich (Plus ~20–25, Free ~5); Projekt-Anweisungen überschreiben globale | Sammeldateien („Bündel“) je Bereich bauen |
| NotebookLM | 500.000 Wörter oder 200 MB je Quelle (Google-FAQ); 50 Quellen/Notizbuch gratis (Drittquelle); .md wird angenommen | ein Bündel je Bereich, nicht hunderte Einzeldateien |
| Gemini / lokale Modelle | kleines Kontextfenster bei lokalen Modellen | README + ICH.md müssen allein reichen |

## 3. Daraus abgeleitet: empfohlener Aufbau (Methode, ohne persönliche Daten)

```
second-brain/
  README.md        Einstieg im llms.txt-Stil: H1, > Zweck, Lesereihenfolge, Ordnerkarte (Link + 1 Zeile je Datei)
  AGENTS.md        Regeln für jede KI (wie lesen, wie schreiben, was nie ändern, Widerspruch → neuestes Datum gilt)
  CLAUDE.md        eine Zeile: @AGENTS.md
  00_ich/          ICH.md (≤ 1 Bildschirm, das Wichtigste), werte, ziele, stil-und-sprache, grenzen
  10_projekte/     laufend, mit Ende
  20_bereiche/     ohne Ende: gesundheit, geld, familie, arbeit, hobbys …
  30_wissen/       Ressourcen, Themen
  40_verlauf/      log.md (append-only), zitate.md (wörtlich, mit Datum + Herkunft)
  90_archiv/       Erledigtes, nichts löschen
  _quellen/        Rohmaterial unverändert (Chats, Exporte)
  _bündel/         automatisch erzeugte Sammeldateien für Upload (je Bereich + alles-in-einem.md, wie llms-full.txt)
```

Frontmatter je Datei (Kern = belegt, Rest = verbreitete Praxis):
```yaml
---
title: Geld – Überblick
type: bereich        # ich | projekt | bereich | wissen | verlauf | quelle
tags: [geld, finanzen]
updated: 2026-11-29  # ISO-Datum, immer pflegen
status: aktiv        # aktiv | ruhend | archiv
confidence: hoch     # hoch | mittel | niedrig (wie sicher ist die Aussage)
source: "Funk 255, 01.10.2026"
---
```

Schreibregeln: eine Datei = ein Thema; jede H2 für sich verständlich (Teil-Abruf); Datum zu jeder Aussage,
die veralten kann („Stand 11/2026“); Bilder nur mit Textbeschreibung; Abkürzungen beim ersten Auftreten ausschreiben;
Tabellen klein; keine Ebenen überspringen; Widersprüche nicht still überschreiben, sondern im log.md vermerken.

## 4. TikTok „Mr. Tech“

Nicht gefunden (keine verlässliche Quelle zum Video). Die beschriebene „Ordnerhierarchie“ entspricht dem gängigen
Muster nummerierter PARA-Ordner (00_Inbox, 01_Projekte …), das viele Creator 2026 zeigen. Methodisch besser belegt
ist Karpathys LLM-Wiki (index.md + log.md + Schema-Datei), weil es auf das Lesen durch KIs ausgelegt ist.

## 5. Nicht erreichbar (Netz gesperrt, nur Suchauszüge genutzt)
kennethreitz.org, llmstxt.org, www.mindstudio.ai, youmind.com, docs.aws.amazon.com

## Quellen
- Anthropic, Effective context engineering for AI agents: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents (gelesen)
- Claude Code Doku, How Claude remembers your project: https://code.claude.com/docs/en/memory (gelesen)
- Karpathy, LLM Wiki (Gist): https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f (gelesen)
- llms.txt Vorschlag: https://llmstxt.org/ · https://github.com/AnswerDotAI/llms-txt
- AGENTS.md: https://infoq.com/news/2025/08/agents-md/ · https://tessl.io/blog/the-rise-of-agents-md-an-open-standard-and-single-source-of-truth-for-ai-coding-agents/ · https://socket.dev/blog/agents-md-gains-traction-as-an-open-format-for-ai-coding-agents
- PARA: https://buildingasecondbrain.com/para · https://every.to/praxis/para-an-introduction-827085
- Johnny.Decimal: https://johnnydecimal.com/documentation/areas-and-categories · https://johnnydecimal.com/concepts/ids/
- Obsidian + Claude Second Brain (Praxis): https://dev.to/malik_chohra/how-to-build-a-second-brain-with-obsidian-and-claude-code-step-by-step-5gol · https://pasqualepillitteri.it/en/news/962/obsidian-claude-code-second-brain-persistent-memory · https://www.basicthinking.de/blog/2026/11/15/second-brain-claude-chatgpt/ · https://www.skool.com/ai-automation-society/how-i-structure-projects-so-my-obsidian-second-brain-works-efficiently
- Markdown/Chunking: https://www.firecrawl.dev/blog/best-chunking-strategies-rag · https://dev.to/liora_22/how-to-make-your-documentation-rag-ready-without-rewriting-everything-1bb4 · https://docs.aws.amazon.com/prescriptive-guidance/latest/writing-best-practices-rag/best-practices.html · https://docs.langchain.com/oss/python/langchain/chunking
- Profil-Datei: https://dev.to/onlyoneaman/export-your-brain-a-simple-way-to-make-any-ai-know-you-from-day-one-2bnd · https://thenextweb.com/news/llms-remember-code-not-life-portable-context-layer · https://community.openai.com/t/proposal-personal-ai-context-standard-pacs-portable-user-controlled-ai-context/1392720
- Claude Projects RAG: https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects
- ChatGPT Projects: https://help.openai.com/en/articles/10169521-projects-in-chatgpt · https://community.openai.com/t/chatgpt-projects-20-file-limit/1064482
- NotebookLM: https://support.google.com/notebooklm/answer/16269187 · https://fast.io/resources/notebooklm-max-sources/
