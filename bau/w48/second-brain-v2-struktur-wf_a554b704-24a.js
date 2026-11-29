export const meta = {
  name: 'second-brain-v2-struktur',
  description: 'Xanders privates Second Brain nach Stand der Technik neu gliedern (für KIs optimal lesbar), Gesundheit/Geld wieder aufnehmen – nur lokal',
  phases: [
    { title: 'Recherche', detail: 'Methoden und KI-lesbare Strukturen' },
    { title: 'Entwurf', detail: 'Zielstruktur festlegen' },
    { title: 'Umbau', detail: 'in neuen Ordner überführen' },
    { title: 'Prüfen', detail: 'Vollständigkeit, Links, Zip' },
  ],
}
const S = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad'
const ZS = (label) => `
ZWISCHENSPEICHERN (Pflicht – Xander zahlt jede verlorene Minute mit seinen Credits):
- Fortschrittsdatei: ${S}/_fortschritt/second-brain-v2--${label}.md. Lies sie ZUERST; steht dort Fortschritt, mach genau dort weiter.
- Nach jedem Teilschritt (spätestens alle 10 Minuten) aktualisieren: erledigt, Dateien, nächster Schritt. Zwischenergebnisse sofort als Dateien speichern.
`
const PRIVAT = `
STRENG PRIVAT: Das Second Brain liegt in ${S}/zweites-gehirn/ (alt) und wird nach ${S}/zweites-gehirn-v2/ (neu) überführt. Nie ins Netz, nie in ein Repo, kein git, kein Upload, KEINE sichern-einmal.sh für diese Ordner. Web-Suche NUR für allgemeines Methodenwissen, nie mit persönlichen Inhalten.
NEUE REGEL VON XANDER (29.11.): Gesundheit, Psyche und Geld GEHÖREN hinein („Es soll ja mich widerspiegeln“). Ausnahmen bleiben: keine Krypto-Mengen/-Beträge/-Kaufkurse (nur „hat BTC/ETH, interessiert sich für …“), keine Kontonummern/IBAN, Kunden-/BG-Nummern, Passwörter, Schlüssel; Dritte nur mit Rolle statt Namen (z. B. „Sachbearbeiterin“, „Freundin aus Ägypten“, „Lernerin“). Keine Diagnosen erfinden: nur seine eigenen Worte und Belegtes, mit Datum.
`
phase('Recherche')
const R = await parallel([
  ['methoden', `RECHERCHE (Web, nur Methodenwissen; nichts Persönliches suchen). Was ist Stand der Technik (2024–2026) beim Aufbau eines persönlichen „Second Brain“? Vergleiche: PARA und CODE (Tiago Forte), Zettelkasten/atomare Notizen, Maps of Content (MOC), Johnny.Decimal, Inbox-/Review-Rhythmus, Frontmatter/Metadaten (YAML), Verlinkung, Versionierung. Was davon ist für eine EINZELNE Person mit vielen Themen (Musikproduktion, Apps, Lernen, Alltag, Gesundheit, Geld) am besten? Schreibe ${S}/_fortschritt/sb2-recherche-methoden.md (Quellen mit URL). Antwort: 10 Zeilen Kernergebnis.`],
  ['ki-lesbar', `RECHERCHE (Web, nur Methodenwissen). Wie strukturiert man ein persönliches Wissens-/Kontext-Archiv so, dass KIs (Claude, ChatGPT, Gemini, NotebookLM, lokale Modelle) es optimal lesen: Konventionen wie CLAUDE.md/AGENTS.md, llms.txt, „user profile“/„about me“-Dateien, README als Einstieg mit Lesereihenfolge, YAML-Frontmatter (type, tags, updated, confidence), Dateigröße/Chunking (Kontextfenster, eine Datei pro Thema), Markdown-Regeln (Überschriften, Tabellen, keine Bilder ohne Text), Zitate mit Datum, Widersprüche/Changelog, „context engineering“-Praktiken 2025/2026, Import in Claude Projects / ChatGPT Projects / NotebookLM. Schreibe ${S}/_fortschritt/sb2-recherche-ki.md (Quellen). Antwort: 10 Zeilen.`],
  ['tiktok-vorbild', `RECHERCHE (Web). Ein TikTok-Creator (Name evtl. „Mr. Tech“ oder ähnlich, deutsch- oder englischsprachig, verbreitet KI-Videos) zeigte eine Ordnerhierarchie für ein „Second Brain“ mit KI (vermutlich Obsidian + Claude/ChatGPT, „Claude Code Second Brain“, „AI second brain folder structure“). Finde heraus, wer das sein könnte und welche Ordnerstruktur in solchen viralen Videos 2025/2026 gezeigt wird (z. B. 00_Inbox, 01_Projects, 02_Areas, 03_Resources, 04_Archive, CLAUDE.md im Wurzelordner, Templates, Daily Notes). Ehrlich: wenn der Creator nicht eindeutig zu finden ist, sag es und beschreibe die typischen gezeigten Strukturen mit Quellen. Schreibe ${S}/_fortschritt/sb2-recherche-tiktok.md. Antwort: 8 Zeilen.`],
].map(([l, p]) => () => agent(ZS(l) + p, { label: 'recherche:' + l, phase: 'Recherche' })))
const fundus = R.map((t, i) => `[${['methoden', 'ki-lesbar', 'tiktok-vorbild'][i]}] ${t ? String(t).slice(0, 2500) : 'FEHLGESCHLAGEN'}`).join('\n')

phase('Entwurf')
const plan = await agent(ZS('entwurf') + PRIVAT + `
ENTWURF: Lies die drei Recherche-Dateien ${S}/_fortschritt/sb2-recherche-*.md und den Bestand ${S}/zweites-gehirn/ (README.md, FUER-KI.md, INHALT.md falls vorhanden, alle Ordner – nur lesen). Lege die Zielstruktur für ${S}/zweites-gehirn-v2/ fest: die für KIs am besten lesbare, professionelle Gliederung (z. B. PARA mit Nummern-Präfixen + Einstiegsdateien), mit: Wurzel-Einstieg (README/START + AGENTS.md/CLAUDE.md-artige KI-Anleitung + llms.txt-artige Kurzkarte), ein kompaktes Profil „Über mich“ (1 Seite, für jede KI zuerst), Bereiche (Musik, Apps/Projekte, Lernen/Wissen, Alltag, Gesundheit und Psyche, Geld und Recht/Amt, Beziehungen als Rollen), Kompetenz-Landkarte, offene Fragen/Einstufung, Inbox/Neuigkeiten, Archiv, Vorlagen; Frontmatter-Schema (type, bereich, tags, stand, sicherheit, quellen); Dateigrößen-Regel; Verlinkungsregel; Changelog. Schreibe ${S}/zweites-gehirn-v2/_PLAN-STRUKTUR.md mit Ordnerbaum, Zuordnungstabelle ALT-Datei → NEU-Datei (jede alte Datei genau einmal), Frontmatter-Schema und Begründung mit Quellen. Antwort: Ordnerbaum + 5 Zeilen.

RECHERCHE-KURZFASSUNG:
${fundus}`, { label: 'entwurf', phase: 'Entwurf' })

phase('Umbau')
const teile = await parallel([
  ['umbau-kern', 'Wurzel-Einstieg, KI-Anleitung, Kurzkarte, Profil „Über mich“, Kompetenz-Landkarte, offene Fragen/Einstufung (Regel „keine Fragen zu Gesundheit/Geld“ STREICHEN – jetzt erlaubt; Krypto-Beträge bleiben tabu), Inbox/Neuigkeiten, Vorlagen, Changelog'],
  ['umbau-musik-projekte', 'alle Musik-Dateien und Projekte/Apps (Karten je App mit Kurzlink *.pages.dev, Stand, Ziele)'],
  ['umbau-ich-wissen-alltag', 'Ich/Denkweise/Kommunikation/Arbeitsweise, Wissen, Alltag – PLUS neue bzw. wieder vollständige Dateien „Gesundheit und Psyche“ und „Geld, Amt und Recht“ aus seinen eigenen Aussagen in ' + S + '/zweites-gehirn/_quellen/xander-nachrichten.md (nur seine Worte, mit Datum, Sicherheit; keine Krypto-Beträge, keine Nummern, Dritte nur als Rolle)'],
].map(([l, auftrag]) => () => agent(ZS(l) + PRIVAT + `
UMBAU (nur lokal): Lies ${S}/zweites-gehirn-v2/_PLAN-STRUKTUR.md und setze DEINEN Teil um: ${auftrag}. Quelle ist ${S}/zweites-gehirn/ (alt, NICHT ändern oder löschen). Schreibe nur in ${S}/zweites-gehirn-v2/ in die im Plan festgelegten Pfade; Inhalte vollständig übernehmen (nichts weglassen außer den Ausnahmen oben), Frontmatter nach Schema, relative Links, Dateigrößen-Regel. Andere Agenten bauen gleichzeitig die übrigen Teile – nur deine Pfade anfassen. Antwort: geschriebene Dateien + 4 Zeilen.`, { label: l, phase: 'Umbau' })))

phase('Prüfen')
const pruef = await agent(ZS('pruefen') + PRIVAT + `
PRÜFEN UND PACKEN (nur lokal): (1) Vollständigkeit: jede Datei/jeder Abschnitt aus ${S}/zweites-gehirn/ (ohne _quellen, _fortschritt) steht in ${S}/zweites-gehirn-v2/ (Zuordnungstabelle im Plan abhaken; Fehlendes nachtragen). (2) Alle relativen Links in v2 auflösen (Skript), kaputte reparieren. (3) Frontmatter in jeder .md vorhanden und gültig. (4) Datenschutz-grep: keine Krypto-Mengen/Kurse (Zahlen wie 0.00… BTC/ETH, „[privat-5]“), keine IBAN/Kontonummern, keine Kunden-/BG-Nummern, keine Namen Dritter (Rollen statt Namen), keine E-Mail-Adressen. (5) Wurzel-Einstieg testweise wie eine fremde KI lesen: findet man in 2 Minuten, wer er ist, wie man mit ihm spricht, wo was steht? Verbessern. (6) Zip bauen: cd ${S} && rm -f zweites-gehirn-export/zweites-gehirn-v2-29-11-2026.zip && zip -qr zweites-gehirn-export/zweites-gehirn-v2-29-11-2026.zip zweites-gehirn-v2 -x 'zweites-gehirn-v2/_PLAN-STRUKTUR.md'. Antwort: 8 Zeilen (Ordnerbaum oberste Ebene, Zahl Dateien, Funde, Zip-Pfad).`, { label: 'pruefen', phase: 'Prüfen' })
return { plan, teile, pruef }
