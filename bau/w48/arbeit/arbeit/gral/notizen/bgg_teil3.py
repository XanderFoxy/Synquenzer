# Kategorien 12-17: Rechtschreibung, Stil, Rhetorik, Recht, Kunstgeschichte, Musikgeschichte
from bgg_hilfe import amazon, booklooker, gutenberg, links, bild, q, GB, frei, pg_org

U_REGELWERK = "https://www.rechtschreibrat.com/DOX/RfdR_Amtliches-Regelwerk_2024.pdf"
U_SCHOPENHAUER = "https://www.projekt-gutenberg.org/schopenh/eristik/index.html"
U_JHERING = GB + "rudolf-von-ihering/books/der-kampf-ums-recht"
U_GESETZE = "https://www.gesetze-im-internet.de/"

K = []

# 12 --------------------------------------------------------------------------
K.append({
 "id": "rechtschreibung",
 "name": "Rechtschreibung und Grammatik",
 "warum_wichtig": "Bewerbung, Behördenbrief, Abschlussarbeit: Fehlerfreie Texte wirken sofort kompetenter – und ein gutes Nachschlagewerk beendet jeden Streit.",
 "gral": {
  "produkt": "Duden – Die deutsche Rechtschreibung (Band 1)",
  "hersteller": "Dudenredaktion",
  "jahr": "29. Auflage 2024 (Erstausgabe von Konrad Duden 1880)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Dudenverlag, 29. Auflage vom 20. August 2024, 1.328 Seiten, gebunden",
  "preis_ca_eur": 35,
  "preis_hinweis": "35 € (D) laut Verlag, Buchpreisbindung",
  "warum": "Seit Konrad Dudens erstem orthografischen Wörterbuch von 1880 ist der Duden das Nachschlagewerk für richtiges Deutsch. Die 29. Auflage verzeichnet rund 151.000 Stichwörter nach dem amtlichen Regelwerk von 2024, mit Trennstellen, Betonung, Grammatikangaben und einer Empfehlung, wo mehrere Schreibungen erlaubt sind. In Schulen, Redaktionen und Büros ist er der gemeinsame Bezugspunkt.",
  "einzigartig": {
   "was_nur_er_kann": "Markiert bei erlaubten Varianten, welche Schreibung empfohlen wird – das erspart in Teams viele Diskussionen.",
   "gegenueber": "Das amtliche Regelwerk ist die eigentliche Rechtsgrundlage, hat aber ein kleineres Wörterverzeichnis und keine Empfehlungen; der Wahrig ist die Alternative mit eigenem Profil.",
   "beleg": "Duden-Pressemappe zur 29. Auflage (1.328 Seiten, 35 €, rund 151.000 Stichwörter, davon etwa 3.000 neu); Gründungsjahr 1880: aus_wissen."
  },
  "links": [amazon("Duden Die deutsche Rechtschreibung 29. Auflage"), booklooker("Duden Die deutsche Rechtschreibung")]
 },
 "preis_leistung": {
  "produkt": "Amtliches Regelwerk der deutschen Rechtschreibung 2024 – kostenlos als PDF",
  "hersteller": "Rat für deutsche Rechtschreibung",
  "jahr": 2024,
  "preis_ca_eur": 0,
  "preis_hinweis": "0 € (offizielles PDF); für einzelne Wörter zusätzlich kostenlose Online-Wörterbücher",
  "warum": "Das Regelwerk ist seit dem 1. Juli 2024 für Schulen und Verwaltung verbindlich und ersetzt die Fassung von 2006. Es erklärt alle Regeln – Groß- und Kleinschreibung, Getrennt- und Zusammenschreibung, Komma – und enthält ein Wörterverzeichnis. Wer die Regel verstehen will, statt nur ein Wort nachzuschlagen, ist hier richtig.",
  "kostenlos_url": U_REGELWERK,
  "links": [frei("Rat für deutsche Rechtschreibung (PDF, kostenlos)", U_REGELWERK), frei("Überblick über die Änderungen 2024 (PDF)", "https://rechtschreibrat.com/DOX/RfdR_Amtliches-Regelwerk_2024_UeberblickAenderungen.pdf")]
 },
 "geheimtipp": {
  "produkt": "Duden – Sprachliche Zweifelsfälle (Band 9)",
  "hersteller": "Dudenredaktion, herausgegeben von Mathilde Hennig",
  "jahr": "9. Auflage 2021",
  "deutsche_ausgabe": "Dudenverlag, 9., überarbeitete und erweiterte Auflage 2021",
  "preis_ca_eur": 30,
  "preis_hinweis": "28–30 € laut Duden-Verlagsverzeichnissen 2021–2024",
  "warum": "Heißt es ‚wegen dem‘ oder ‚wegen des‘, ‚gewinkt‘ oder ‚gewunken‘, ‚der‘ oder ‚das Virus‘? Band 9 beantwortet genau die Fragen, bei denen das Rechtschreibwörterbuch schweigt – Grammatik, Stil, Komma, Fremdwörter –, und erklärt, was richtig, was üblich und was Geschmackssache ist. Für Vielschreiber oft nützlicher als Band 1.",
  "einzigartig": {
   "was_nur_er_kann": "Sortiert Zweifelsfälle nach Stichwort und sagt ehrlich, wo beide Formen korrekt sind.",
   "gegenueber": "Band 1 sagt, wie man ein Wort schreibt; Band 9, wie man es im Satz richtig verwendet.",
   "beleg": "Duden-Verlagsvorschauen 2021 und 2024 (Auflage, Preis); Inhaltsbeispiele aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Das Buch, das am Schreibtisch am meisten benutzt wird – vor allem bei Komma- und Grammatikfragen. (sinngemäß aus Wissen)",
  "links": [amazon("Duden Sprachliche Zweifelsfälle Band 9"), booklooker("Duden Sprachliche Zweifelsfälle")]
 },
 "alternativen": [
  {"produkt": "Wahrig – Die deutsche Rechtschreibung", "hersteller": "Wahrig-Redaktion", "wofuer": "das zweite große Rechtschreibwörterbuch, gleichwertig im Regelteil"},
  {"produkt": "Digitales Wörterbuch der deutschen Sprache (DWDS)", "hersteller": "Berlin-Brandenburgische Akademie der Wissenschaften", "wofuer": "kostenloses wissenschaftliches Online-Wörterbuch mit Bedeutungen und Beispielen"},
  {"produkt": "Duden – Die Grammatik (Band 4)", "hersteller": "Dudenredaktion", "wofuer": "die ausführliche Grammatik für alle, die es genau wissen wollen"},
  {"produkt": "Der Dativ ist dem Genitiv sein Tod", "hersteller": "Bastian Sick", "wofuer": "unterhaltsame Sprachglossen – von Sprachwissenschaftlern wegen zu strenger Urteile teils kritisiert"}
 ],
 "fuer_wen": "Alle, die schreiben – Schule, Beruf, Studium",
 "lesezeit_ca_h": 2,
 "lesezeit_hinweis": "Nachschlagewerk – die Zeit gilt für das Querlesen des Regelteils",
 "gemeinfrei": False,
 "worauf_achten": [
  "Auf die Auflage achten: Seit Juli 2024 gilt das überarbeitete Regelwerk; Ausgaben vor der 29. Auflage kennen die Änderungen nicht.",
  "Für Schule und Prüfungen gilt das amtliche Regelwerk, nicht ein bestimmtes Wörterbuch."
 ],
 "vermeiden": [
  "Sehr alte Wörterbücher von vor 2006 – sie folgen teils noch der Rechtschreibung vor der Reform"
 ],
 "quellen": [
  q("Duden: Pressemappe zur 29. Auflage", "https://cdn.duden.de/public_files/2024-08/Pressemappe_D1_29_Aufl_digital.pdf", "verlag"),
  q("Rat für deutsche Rechtschreibung: Amtliches Regelwerk 2024 (PDF)", U_REGELWERK, "offiziell"),
  q("Rat für deutsche Rechtschreibung: Pressemitteilung 03.07.2024", "https://www.rechtschreibrat.com/DOX/RfdR_PM_2024-07-03_Aktualisierung_Regelwerk.pdf", "offiziell"),
  q("Duden: Vorschau Herbst 2024 (Preise)", "https://cdn.duden.de/public_files/2024-05/Duden_Vorschau_Herbst%202024.pdf", "verlag")
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "Ob 2026 eine 30. Duden-Auflage angekündigt ist"
})

# 13 --------------------------------------------------------------------------
K.append({
 "id": "stil-schreiben",
 "name": "Gut schreiben – Stil",
 "warum_wichtig": "Klare Sätze werden gelesen, verstanden und befolgt – im Beruf, in Mails und in jeder Bewerbung.",
 "gral": {
  "produkt": "Deutsch für Profis. Wege zu gutem Stil",
  "hersteller": "Wolf Schneider",
  "jahr": "1984 (laut Händlerangabe)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; Goldmann-Taschenbuch (Penguin Random House)",
  "preis_ca_eur": 12,
  "preis_hinweis": "Taschenbuch ca. 10–13 € (aus Wissen, nicht geprüft); gebraucht wenige Euro",
  "warum": "Wolf Schneider leitete die Henri-Nannen-Journalistenschule und brachte Generationen von Journalisten bei, verständlich zu schreiben. Sein Buch zeigt an vielen echten Beispielen aus Zeitungen, Ämtern und Werbung, warum kurze Sätze, starke Verben und konkrete Wörter wirken – und Schachtelsätze, Substantivketten und Modewörter nicht. In Redaktionen und Schreibkursen gilt es bis heute als Standardwerk.",
  "einzigartig": {
   "was_nur_er_kann": "Gibt einfache, sofort anwendbare Regeln und begründet jede mit Beispielen, über die man lacht oder sich ärgert.",
   "gegenueber": "Reiners’ ‚Stilkunst‘ ist älter und belesener, Ratgeber für Geschäftsbriefe sind enger; Schneider ist der zupackende Praktiker.",
   "beleg": "Penguin-Verlagsangabe (Goldmann-Taschenbuch, ISBN 978-3-442-16175-1); Schneiders Leitung der Henri-Nannen-Schule und der Medienpreis für Sprachkultur der Gesellschaft für deutsche Sprache laut Verlags- und Autorenporträts."
  },
  "links": links("Wolf Schneider Deutsch für Profis", "Goldmann")
 },
 "preis_leistung": {
  "produkt": "Deutsch für Profis – gebraucht oder aus der Bibliothek",
  "hersteller": "Wolf Schneider",
  "preis_ca_eur": 4,
  "preis_hinweis": "gebraucht oft 2–6 € (aus Wissen)",
  "warum": "Das Buch erscheint seit Jahrzehnten in hohen Auflagen, ältere Taschenbücher gibt es entsprechend billig. Die Regeln für guten Stil sind dieselben geblieben.",
  "links": [booklooker("Deutsch für Profis"), amazon("Wolf Schneider Deutsch für Profis gebraucht")]
 },
 "geheimtipp": {
  "produkt": "Deutsche Stilkunst",
  "hersteller": "Eduard Engel",
  "jahr": 1911,
  "deutsche_ausgabe": "Original deutsch; Neuausgabe in zwei Bänden bei Die Andere Bibliothek 2016 (976 Seiten)",
  "preis_ca_eur": 45,
  "preis_hinweis": "Neuausgabe ca. 40–50 € (aus Wissen, nicht geprüft); alte Ausgaben antiquarisch",
  "warum": "Das große Stilbuch der Kaiserzeit: Engel zeigt an unzähligen Beispielen aus Literatur und Presse, was lebendiges, klares Deutsch ausmacht. Jahrzehntelang kannte man es kaum – die bekanntere ‚Stilkunst‘ von Ludwig Reiners (1943/44) übernahm nach Darstellung des Verlags und einer Bamberger Dissertation Aufbau, Beispiele und Maßstäbe von Engel. Die Neuausgabe gibt dem Original seinen Platz zurück.",
  "einzigartig": {
   "was_nur_er_kann": "Ist das Original, aus dem ein ganzes Jahrhundert deutscher Stillehre schöpfte.",
   "gegenueber": "Reiners war lange der Klassiker, steht aber unter Plagiatsvorwurf; Schneider ist moderner und knapper.",
   "beleg": "Verlagstext Die Andere Bibliothek (Perlentaucher); Dissertation von Heidi Reuschel, Universität Bamberg 2014 (‚Tradition oder Plagiat?‘). Engel starb 1938, sein Werk ist gemeinfrei."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Wer sich durch die zwei Bände liest, hat danach ein Ohr für jeden schiefen Satz. (sinngemäß aus Wissen)",
  "links": [amazon("Eduard Engel Deutsche Stilkunst"), booklooker("Deutsche Stilkunst Engel")]
 },
 "alternativen": [
  {"produkt": "Deutsch! Das Handbuch für attraktive Texte", "hersteller": "Wolf Schneider", "wofuer": "Schneiders spätere Zusammenfassung für alle, die beruflich schreiben (Rowohlt)"},
  {"produkt": "Stilkunst. Ein Lehrbuch deutscher Prosa", "hersteller": "Ludwig Reiners", "wofuer": "lange das Standardwerk (C.H. Beck), mit dem Plagiatsvorwurf gegenüber Engel im Hinterkopf lesen"},
  {"produkt": "The Elements of Style", "hersteller": "William Strunk Jr., E. B. White", "wofuer": "der englische Klassiker der Kürze – wer auf Englisch schreibt"}
 ],
 "fuer_wen": "Einsteiger bis Profis",
 "lesezeit_ca_h": 7,
 "gemeinfrei": False,
 "worauf_achten": [
  "Stilregeln sind Faustregeln: Schneider ist bewusst zugespitzt.",
  "Nach dem Lesen eigene Texte laut lesen – das ist die wichtigste Übung."
 ],
 "vermeiden": [
  "Textbaustein-Sammlungen, die steifes Amtsdeutsch als ‚professionell‘ verkaufen"
 ],
 "quellen": [
  q("Penguin Random House: Wolf Schneider, Deutsch für Profis (Taschenbuch)", "https://www.penguin.de/buecher/wolf-schneider-deutsch-fuer-profis/taschenbuch/9783442161751", "verlag"),
  q("Perlentaucher: Eduard Engel, Deutsche Stilkunst (Andere Bibliothek 2016)", "https://perlentaucher.de/buch/eduard-engel/deutsche-stilkunst.html", "rezension"),
  q("Universität Bamberg: Reuschel, Tradition oder Plagiat? (2014)", "https://fis.uni-bamberg.de/handle/uniba/21066", "studie"),
  q("Wikisource: Eduard Engel", "https://de.wikisource.org/wiki/Eduard_Engel", "lexikon")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktuelle Preise Schneider-Taschenbuch und Engel-Neuausgabe; Erstausgabejahr ‚Deutsch für Profis‘"
})

# 14 --------------------------------------------------------------------------
K.append({
 "id": "rhetorik-argumentieren",
 "name": "Rhetorik und Argumentieren",
 "warum_wichtig": "Wer überzeugend reden und fair argumentieren kann – und Manipulation erkennt –, setzt sich in Schule, Job und Familie besser durch.",
 "gral": {
  "produkt": "Rhetorik",
  "hersteller": "Aristoteles",
  "jahr": "4. Jahrhundert v. Chr.",
  "sprache_original": "Altgriechisch",
  "deutsche_ausgabe": "Übersetzt und herausgegeben von Gernot Krapinger, Reclams Universal-Bibliothek (2005, Neuauflagen)",
  "preis_ca_eur": 8,
  "preis_hinweis": "Reclam ca. 7–9 € (ältere Angabe 6,60 €, Händler 2020: 7,80 €)",
  "warum": "Aristoteles beschreibt als Erster systematisch, wodurch eine Rede überzeugt: durch die Glaubwürdigkeit des Redners (Ethos), die Gefühle der Zuhörer (Pathos) und die Argumente selbst (Logos). Er erklärt, wie man Beweise aufbaut, Einwände vorwegnimmt und Gefühle wie Zorn oder Mitleid versteht. Fast jedes moderne Rhetorik- und Präsentationstraining steht auf diesem Gerüst.",
  "einzigartig": {
   "was_nur_er_kann": "Liefert die Grundbegriffe, mit denen man jede Rede, Werbung oder Debatte analysieren kann – seit über 2.300 Jahren gültig.",
   "gegenueber": "Ratgeber geben Tipps, Aristoteles erklärt, warum sie funktionieren; Cicero ist eleganter, aber weniger systematisch.",
   "beleg": "Reclam-Ausgaben mit Krapinger-Übersetzung laut Bibliothekskatalogen (UB 18006, 2005); Wirkung aus_wissen."
  },
  "links": links("Aristoteles Rhetorik Reclam", "Krapinger"),
  "bild": bild("Aristotle Altemps Inv8575.jpg", "Foto: Marie-Lan Nguyen (Jastrow), 2006 – römische Marmorkopie einer griechischen Bronzebüste, Palazzo Altemps, Rom", "Public Domain (vom Fotografen gemeinfrei gestellt, laut Spiegelkopien der Commons-Dateiseite)")
 },
 "preis_leistung": {
  "produkt": "Die Kunst, Recht zu behalten – kostenlos online",
  "hersteller": "Arthur Schopenhauer",
  "jahr": "um 1830",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 € (Projekt Gutenberg-DE, auch als E-Book); gedruckt wenige Euro",
  "warum": "Schopenhauer listet mit bösem Humor 38 unfaire Kunstgriffe, mit denen man in Diskussionen ‚Recht behält‘, ohne Recht zu haben – etwa die Behauptung des Gegners übertreiben, ablenken oder persönlich werden. Gedacht als Entlarvung: Wer die Tricks kennt, fällt nicht mehr darauf herein. Kurz, gemeinfrei und in einer Stunde gelesen.",
  "kostenlos_url": U_SCHOPENHAUER,
  "links": [gutenberg(U_SCHOPENHAUER), amazon("Schopenhauer Die Kunst Recht zu behalten"), booklooker("Die Kunst, Recht zu behalten")],
  "bild": bild("Arthur Schopenhauer by J Schäfer, 1859b.jpg", "Johann Schäfer, Fotografie, 1859", "Public Domain (PD-old laut Spiegelkopien der Commons-Dateiseite; Lizenzfeld vor dem Einbau prüfen)")
 },
 "geheimtipp": {
  "produkt": "Die Kunst des guten Arguments",
  "hersteller": "Anthony Weston",
  "jahr": "1987 (5. Auflage 2017)",
  "sprache_original": "Englisch (A Rulebook for Arguments)",
  "deutsche_ausgabe": "Reclam 2020, übersetzt von Ute Kruse-Ebeling nach der 5. Auflage",
  "preis_ca_eur": 7,
  "preis_hinweis": "ca. 6–8 € (aus Wissen, nicht geprüft)",
  "warum": "Ein schmales Regelbuch fürs Argumentieren: In kurzen, nummerierten Regeln erklärt der amerikanische Philosoph, wie man Gründe ordnet, Beispiele, Vergleiche und Quellen richtig nutzt und typische Fehlschlüsse erkennt. Gedacht für Aufsätze, Reden und Diskussionen im Alltag – schnell gelesen, lange nützlich.",
  "einzigartig": {
   "was_nur_er_kann": "Ist das Gegenstück zu Schopenhauer: nicht wie man trickst, sondern wie man sauber begründet.",
   "gegenueber": "Aristoteles liefert die Theorie, Weston die Checkliste für den eigenen Text.",
   "beleg": "Reclam-Leseprobe mit Impressum (Übersetzung, Vorlage 5. Auflage 2017)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Die beste Hilfe für Erörterungen und Hausarbeiten – man sieht danach sofort, wo eine Begründung wackelt. (sinngemäß aus Wissen)",
  "links": [amazon("Anthony Weston Die Kunst des guten Arguments Reclam"), booklooker("Die Kunst des guten Arguments")]
 },
 "alternativen": [
  {"produkt": "Das Harvard-Konzept", "hersteller": "Roger Fisher, William Ury, Bruce Patton", "wofuer": "das Standardwerk zum fairen Verhandeln: Interessen statt Positionen"},
  {"produkt": "Über den Redner (De oratore)", "hersteller": "Marcus Tullius Cicero", "wofuer": "der römische Klassiker über die Ausbildung des guten Redners"},
  {"produkt": "Miteinander reden", "hersteller": "Friedemann Schulz von Thun", "wofuer": "warum Gespräche schiefgehen – Kommunikationspsychologie für den Alltag"}
 ],
 "fuer_wen": "Einsteiger (Schopenhauer, Weston) bis Fortgeschritten (Aristoteles)",
 "lesezeit_ca_h": 9,
 "gemeinfrei": True,
 "gemeinfrei_hinweis": "Der Text des Aristoteles ist gemeinfrei, die empfohlene Reclam-Übersetzung aber geschützt; eine kostenlose deutsche Fassung haben wir nicht geprüft. Kostenlos lesbar ist der Preis-Leistungs-Tipp von Schopenhauer.",
 "worauf_achten": [
  "Bei Aristoteles eine Ausgabe mit Anmerkungen wählen – viele Beispiele beziehen sich auf das alte Athen.",
  "Schopenhauers Kniffe zum Erkennen nutzen, nicht zum Anwenden."
 ],
 "vermeiden": [
  "‚Schlagfertig in 7 Tagen‘-Bücher, die nur Konter-Sprüche sammeln"
 ],
 "quellen": [
  q("Bücherhallen Hamburg: Aristoteles, Rhetorik (Reclam UB 18006)", "https://www.buecherhallen.de/suchergebnis-detail/medium/T011859228.html", "katalog"),
  q("Projekt Gutenberg-DE: Schopenhauer, Die Kunst, Recht zu behalten", U_SCHOPENHAUER, "gemeinfrei_text"),
  q("Reclam: Weston, Die Kunst des guten Arguments (Leseprobe)", "https://www.reclam.de/data/media/978-3-15-011286-1.pdf", "verlag"),
  q("Campus: Das Harvard-Konzept (Leseprobe)", "https://www.campus.de/uploads/tx_campus/leseproben/9783593502670.pdf", "verlag")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktueller Reclam-Preis Aristoteles und Weston; Gutenberg-Link Schopenhauer (alte Adressstruktur) anklicken; Commons-Lizenzen der Bilder"
})

# 15 --------------------------------------------------------------------------
K.append({
 "id": "recht-fuer-laien",
 "name": "Recht für Laien",
 "warum_wichtig": "Miete, Kauf, Arbeit, Erbe, Bußgeld: Wer die Grundzüge des Rechts kennt, lässt sich weniger leicht übervorteilen.",
 "gral": {
  "produkt": "Fast alles, was Recht ist. Jura für Nichtjuristen",
  "hersteller": "Uwe Wesel",
  "jahr": 1992,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Erstausgabe in der Anderen Bibliothek (Eichborn) 1992, viele Auflagen; Neuausgabe bei C.H. Beck (2021, rund 400 Seiten)",
  "preis_ca_eur": 25,
  "preis_hinweis": "ca. 20–28 € (aus Wissen; Eichborn-Ausgabe 2007 kostete 24,95 €)",
  "warum": "Der Berliner Rechtsprofessor Uwe Wesel erklärt in kurzen Kapiteln, wie das deutsche Recht funktioniert – Verfassung, Strafrecht, Familie, Erbe, Miete, Arbeit und Gerichte. Er schreibt ohne Juristendeutsch, mit Fällen und einer Prise Ironie, und erklärt auch, warum Gesetze so sind, wie sie sind. Seit über drei Jahrzehnten ist es der Klassiker unter den Rechtsbüchern für Nichtjuristen.",
  "einzigartig": {
   "was_nur_er_kann": "Gibt den Überblick über das ganze Rechtssystem in Alltagssprache – vom Grundgesetz bis zur Scheidung in einem Band.",
   "gegenueber": "Ratgeber (Verbraucherzentrale, Stiftung Warentest) helfen bei einem konkreten Problem; Gesetzestexte sind genau, aber schwer lesbar. Wesel verbindet beides zum Verständnis.",
   "beleg": "Erstausgabe 1992 in der Anderen Bibliothek, 8. Eichborn-Auflage 2007 (24,95 €) laut LTO-Rezension; Beck-Neuausgabe 2021 laut Händlerangaben; Rezension Universität Augsburg 2023."
  },
  "links": links("Fast alles was Recht ist", "Wesel")
 },
 "preis_leistung": {
  "produkt": "Gesetze im Internet – alle Bundesgesetze kostenlos und aktuell",
  "hersteller": "Bundesministerium der Justiz",
  "preis_ca_eur": 0,
  "preis_hinweis": "0 € online; das Grundgesetz gibt es gedruckt kostenlos bei der Bundeszentrale für politische Bildung",
  "warum": "Das Bundesjustizministerium stellt fast alle Bundesgesetze – Grundgesetz, BGB, Strafgesetzbuch, Mietrecht im BGB – kostenlos und in der jeweils gültigen Fassung ins Netz. Wer einen Paragrafen nachlesen will, braucht kein Buch. Dazu schickt die bpb das Grundgesetz kostenlos per Post.",
  "kostenlos_url": U_GESETZE,
  "links": [frei("Gesetze im Internet (kostenlos, amtlich)", U_GESETZE), frei("bpb: Grundgesetz kostenlos bestellen", "https://www.bpb.de/shop/buecher/grundgesetz/34367")]
 },
 "geheimtipp": {
  "produkt": "Der Kampf ums Recht",
  "hersteller": "Rudolf von Jhering",
  "jahr": 1872,
  "deutsche_ausgabe": "Original deutsch; Vortrag vor der Wiener Juristischen Gesellschaft am 11. März 1872, im selben Jahr gedruckt; kostenlos bei Projekt Gutenberg-DE",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 €; Taschenbuchausgaben wenige Euro (aus Wissen)",
  "warum": "Einer der berühmtesten Juristen seiner Zeit erklärt in einem leidenschaftlichen Vortrag, warum Recht nicht von allein gilt: Wer sein Recht verteidigt, verteidigt zugleich die Rechtsordnung aller. Kurz, mitreißend und in viele Sprachen übersetzt – mit Seitenblicken auf Shakespeares Shylock und Kleists Michael Kohlhaas.",
  "einzigartig": {
   "was_nur_er_kann": "Erklärt das Rechtsgefühl – warum uns Unrecht so empört – in einer Stunde Lektüre.",
   "gegenueber": "Wesel erklärt, wie das Recht funktioniert; Jhering, warum man dafür eintreten sollte.",
   "beleg": "Vortragsdatum und Druck laut Ostfalia-Beitrag und Deutscher Digitaler Bibliothek; Volltext bei Projekt Gutenberg-DE (Ausgabe Manz 1884). Literarische Bezüge aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Ein alter Text, der erstaunlich gut erklärt, warum man sich Unrecht nicht gefallen lassen sollte. (sinngemäß aus Wissen)",
  "links": [gutenberg(U_JHERING), amazon("Jhering Der Kampf ums Recht"), booklooker("Der Kampf ums Recht")]
 },
 "alternativen": [
  {"produkt": "BGB (Beck-Texte im dtv)", "hersteller": "Beck/dtv", "wofuer": "das Bürgerliche Gesetzbuch als günstiges Taschenbuch mit Einführung"},
  {"produkt": "Ratgeber der Verbraucherzentralen und der Stiftung Warentest", "hersteller": "Verbraucherzentrale / Stiftung Warentest", "wofuer": "konkrete Hilfe bei Miete, Erbe, Vertrag und Kündigung"},
  {"produkt": "Verbrechen", "hersteller": "Ferdinand von Schirach", "wofuer": "literarische Strafrechtsfälle eines Verteidigers – Erzählungen, kein Ratgeber"}
 ],
 "fuer_wen": "Einsteiger",
 "lesezeit_ca_h": 12,
 "gemeinfrei": False,
 "worauf_achten": [
  "Ein Buch ersetzt keine Rechtsberatung: Bei Fristen (Kündigung, Widerspruch, Einspruch) lieber Verbraucherzentrale, Mieterverein oder Anwalt fragen.",
  "Auf das Erscheinungsjahr achten – Gesetze ändern sich laufend; Paragrafen immer in der aktuellen Fassung online nachlesen."
 ],
 "vermeiden": [
  "Musterbrief-Sammlungen ohne Datum und ohne Hinweis auf die Rechtslage"
 ],
 "quellen": [
  q("Universität Augsburg: Rezension zu Wesel, Fast alles, was Recht ist (2023)", "https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/year/2023/docId/101080", "rezension"),
  q("Deutsche Digitale Bibliothek: Wesel, Fast alles, was Recht ist", "https://www.deutsche-digitale-bibliothek.de/item/2L3HYM6SWJPF4R5MLFQZRTC7NBW6A4PI", "katalog"),
  q("Projekt Gutenberg-DE: Jhering, Der Kampf um's Recht", U_JHERING, "gemeinfrei_text"),
  q("Ostfalia: Beitrag zu Jherings ‚Kampf ums Recht‘", "https://www.ostfalia.de/cms/de/r/.content/documents/fakultaet/belsreport/2018/18-08-15-BR-Jhering-Mecke.pdf", "studie"),
  q("heise: Grundgesetz kostenlos bestellen", "https://www.heise.de/tipps-tricks/Grundgesetz-kostenlos-bestellen-so-geht-s-7114242.html", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktuelle Beck-Ausgabe und Preis von Wesel; Gesetze-im-Internet-Link einmal anklicken"
})

# 16 --------------------------------------------------------------------------
K.append({
 "id": "kunstgeschichte",
 "name": "Kunstgeschichte",
 "warum_wichtig": "Wer weiß, warum ein Bild so gemalt wurde, hat im Museum, auf Reisen und vor jeder Kirche mehr davon.",
 "gral": {
  "produkt": "Die Geschichte der Kunst",
  "hersteller": "Ernst H. Gombrich",
  "jahr": 1950,
  "sprache_original": "Englisch (The Story of Art)",
  "deutsche_ausgabe": "Phaidon (deutsche Ausgabe in vielen Auflagen, zuletzt 2024 in neuer Ausstattung); englisch in der 16. Auflage",
  "preis_ca_eur": 45,
  "preis_hinweis": "ca. 40–50 € (aus Wissen, deutscher Neupreis nicht geprüft); ältere Ausgaben gebraucht deutlich günstiger",
  "warum": "Gombrich erzählt die Kunst von den Höhlenmalereien bis zur Moderne als eine zusammenhängende Geschichte und bildet dabei die Werke ab, über die er spricht. Er schreibt so klar, dass man ohne Vorwissen folgen kann, und erklärt, warum Künstler in jeder Zeit so arbeiteten, wie sie arbeiteten. Mit über acht Millionen verkauften Exemplaren in mehr als 30 Sprachen gehört es zu den meistverkauften Kunstbüchern überhaupt.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Text und Abbildung so eng, dass man Kunstgeschichte wie einen Roman lesen kann.",
   "gegenueber": "Lehrbücher wie Janson sind umfassender, aber nüchterner; Berger fragt nach dem Sehen selbst statt nach der Abfolge der Epochen.",
   "beleg": "Über 8 Mio. Exemplare, über 30 Sprachen, 16. Auflage 2022 laut Wikipedia; ‚meistverkauftes Kunstbuch der Welt‘ ist eine Verlagsangabe (Phaidon)."
  },
  "links": links("Gombrich Die Geschichte der Kunst", "Phaidon")
 },
 "preis_leistung": {
  "produkt": "Die Geschichte der Kunst – ältere Auflage gebraucht",
  "hersteller": "Ernst H. Gombrich (Phaidon, ältere Taschenbuch- und Hardcover-Ausgaben)",
  "preis_ca_eur": 15,
  "preis_hinweis": "gebraucht ca. 10–25 € (aus Wissen)",
  "warum": "Gombrichs Text hat sich über die Auflagen nur wenig verändert; neuere Ausgaben haben vor allem größere und farbigere Abbildungen. Ein gut erhaltenes älteres Exemplar bietet fast das ganze Buch für einen Bruchteil des Preises.",
  "links": [booklooker("Gombrich Die Geschichte der Kunst"), amazon("Gombrich Geschichte der Kunst gebraucht")]
 },
 "geheimtipp": {
  "produkt": "Sehen. Das Bild der Welt in der Bilderwelt",
  "hersteller": "John Berger",
  "jahr": 1972,
  "sprache_original": "Englisch (Ways of Seeing)",
  "deutsche_ausgabe": "Fischer-Taschenbuch, 4. Auflage 2016 (160 Seiten)",
  "preis_ca_eur": 12,
  "preis_hinweis": "ca. 10–13 € (aus Wissen, nicht geprüft)",
  "warum": "Aus einer BBC-Fernsehreihe von 1972 entstanden: Berger zeigt in kurzen Essays, wie Reproduktion, Werbung und der Blick auf Frauen unsere Wahrnehmung von Bildern prägen. Einige Kapitel bestehen nur aus Bildern. Danach schaut man Werbeplakate und Ölgemälde mit anderen Augen an.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt in 160 Seiten bei, Bilder zu befragen – wer hat sie gemacht, für wen, und was sollen sie mit uns tun?",
   "gegenueber": "Gombrich erzählt die Geschichte der Kunst; Berger stellt die Frage, wie wir sie heute sehen.",
   "beleg": "Fischer-Ausgabe laut Schweitzer-Katalog; Entstehung aus der Fernsehserie laut Verlagstext (Leseprobe)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Ein dünnes Buch, das das Sehen dauerhaft verändert – Standardlektüre in Kunst- und Designschulen. (sinngemäß aus Wissen)",
  "links": [amazon("John Berger Sehen Das Bild der Welt in der Bilderwelt"), booklooker("Sehen. Das Bild der Welt in der Bilderwelt")]
 },
 "alternativen": [
  {"produkt": "Kunstgeschichte. Eine Einführung", "hersteller": "Hans Belting u. a.", "wofuer": "der Einstieg ins Studium: Methoden und Fragen der Kunstgeschichte"},
  {"produkt": "Lebensläufe der berühmtesten Maler, Bildhauer und Architekten", "hersteller": "Giorgio Vasari", "wofuer": "die Gründungsurkunde der Kunstgeschichte von 1550 – voller Anekdoten (Original gemeinfrei)"},
  {"produkt": "Eine kurze Weltgeschichte für junge Leser", "hersteller": "Ernst H. Gombrich", "wofuer": "derselbe Autor für den großen geschichtlichen Rahmen (siehe Weltgeschichte)"}
 ],
 "fuer_wen": "Einsteiger",
 "lesezeit_ca_h": 20,
 "gemeinfrei": False,
 "worauf_achten": [
  "Bei Kunstbüchern zählt die Bildqualität – vor dem Gebrauchtkauf Fotos der Innenseiten ansehen.",
  "Gombrich endet im Kern mit der Moderne; für Gegenwartskunst ein eigenes Buch nehmen."
 ],
 "vermeiden": [
  "Bildbände mit vielen Bildern und kaum Erklärung, wenn man verstehen will"
 ],
 "quellen": [
  q("Wikipedia: The Story of Art", "https://en.wikipedia.org/wiki/The_Story_of_Art", "lexikon"),
  q("Phaidon: The Story of Art", "https://www.phaidon.com/products/the-story-of-art-16th-edition", "verlag"),
  q("Galaxus: Die Geschichte der Kunst, deutsche Ausgabe 2024", "https://www.galaxus.ch/en/s18/product/die-geschichte-der-kunst-german-eh-gombrich-2024-non-fiction-45632800", "haendler"),
  q("Schweitzer: John Berger, Sehen (Fischer-Taschenbuch)", "https://www.schweitzer-online.de/en/buch/Berger/Sehen/9783596036776/A36420663/", "haendler"),
  q("Lesejury: Leseprobe Berger, Sehen", "https://lesejury.de/media/samples/776/9783596036776_leseprobe.pdf", "verlag")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutscher Neupreis Gombrich (Phaidon 2024); Berger-Preis"
})

# 17 --------------------------------------------------------------------------
K.append({
 "id": "musikgeschichte",
 "name": "Musikgeschichte",
 "warum_wichtig": "Wer weiß, wie Musik gebaut ist und woher sie kommt, hört im Konzert, im Radio und in der eigenen Playlist mehr.",
 "gral": {
  "produkt": "dtv-Atlas Musik",
  "hersteller": "Ulrich Michels",
  "jahr": "ursprünglich zwei Bände (1977 und 1985, aus Wissen); heute einbändig",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "dtv/Bärenreiter, einbändige Ausgabe mit 576 Seiten und 250 farbigen Bildtafeln",
  "preis_ca_eur": 35,
  "preis_hinweis": "ca. 30–40 € (aus Wissen, nicht geprüft); ältere zweibändige Taschenbuchausgabe gebraucht günstig",
  "warum": "Der dtv-Atlas erklärt auf Doppelseiten aus Text und farbiger Bildtafel zuerst Instrumente, Gattungen und Formen wie Fuge oder Sonate und dann die Musikgeschichte von der Frühzeit bis zu E- und U-Musik des 20. Jahrhunderts. Notenbeispiele, Grafiken und Zeitleisten machen sichtbar, was man sonst nur hört. Im deutschen Sprachraum ist er seit Jahrzehnten das Nachschlagewerk für Musikstudium, Schule und interessierte Hörer.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Instrumentenkunde, Formenlehre und Geschichte in einem Band – wie ein Lexikon zum Anschauen.",
   "gegenueber": "Grout/Burkholder ist das internationale Lehrbuch, ausführlicher, aber nur auf Englisch; Alex Ross erzählt nur das 20. Jahrhundert, dafür packend.",
   "beleg": "dtv-Verlagsangaben (576 Seiten, 250 Farbtafeln, Aufbau; Pressezitat Stuttgarter Nachrichten: gehöre ‚in jeden Haushalt‘); Erscheinungsjahre der Erstausgaben aus_wissen."
  },
  "links": links("dtv-Atlas Musik", "Michels")
 },
 "preis_leistung": {
  "produkt": "dtv-Atlas zur Musik – ältere zweibändige Taschenbuchausgabe gebraucht",
  "hersteller": "Ulrich Michels (dtv/Bärenreiter)",
  "preis_ca_eur": 10,
  "preis_hinweis": "gebraucht ca. 5–15 € für beide Bände (aus Wissen)",
  "warum": "Band 1 reicht bis zur Renaissance, Band 2 vom Barock bis zur Gegenwart. Inhaltlich fast gleich wie die neue Ausgabe, nur mit älterer Gestaltung – für den Einstieg mehr als genug.",
  "links": [booklooker("dtv-Atlas zur Musik"), amazon("dtv-Atlas zur Musik Band 1 Band 2")]
 },
 "geheimtipp": {
  "produkt": "The Rest Is Noise. Das 20. Jahrhundert hören",
  "hersteller": "Alex Ross",
  "jahr": 2007,
  "sprache_original": "Englisch (The Rest Is Noise. Listening to the Twentieth Century)",
  "deutsche_ausgabe": "Piper 2009, übersetzt von Ingo Herzke (rund 700 Seiten); Taschenbuch bei Piper 2013",
  "preis_ca_eur": 16,
  "preis_hinweis": "Taschenbuch ca. 14–18 € (aus Wissen, nicht geprüft)",
  "warum": "Der Musikkritiker des ‚New Yorker‘ erzählt das 20. Jahrhundert über seine Musik – von Strauss und Mahler über Schönberg, Strawinsky und Schostakowitsch bis zur Minimal Music – und verknüpft sie mit Politik, Krieg und Alltag. Auch wer bei ‚Neuer Musik‘ abwinkt, versteht danach, warum sie so klingt. Zum Buch gibt es auf der Website kostenlose Hörbeispiele.",
  "einzigartig": {
   "was_nur_er_kann": "Macht die schwierigste Epoche der Musikgeschichte zur spannenden Erzählung.",
   "gegenueber": "Der dtv-Atlas erklärt systematisch, Ross erzählt – und begeistert für Stücke, die man sonst nie anhören würde.",
   "beleg": "National Book Critics Circle Award 2007 (Kritik) und Pulitzer-Finalist 2008 laut Macmillan/Powell’s und Encyclopedia.com; deutsche Ausgabe laut Perlentaucher und jpc."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Mit dem Buch und den Hörbeispielen nebenher hört man plötzlich Musik, die man vorher für Lärm hielt. (sinngemäß aus Wissen)",
  "links": [amazon("Alex Ross The Rest Is Noise Piper"), booklooker("The Rest Is Noise"), frei("Hörbeispiele zum Buch (englisch, kostenlos)", "https://www.therestisnoise.com/audio")]
 },
 "alternativen": [
  {"produkt": "A History of Western Music", "hersteller": "J. Peter Burkholder, Donald J. Grout, Claude V. Palisca", "wofuer": "das international meistgenutzte Lehrbuch der westlichen Musikgeschichte (Norton, englisch, seit 1960)"},
  {"produkt": "Geschichte der Musik. Vom Mittelalter bis in die Gegenwart", "hersteller": "Paul Griffiths", "wofuer": "kompakte Gesamtdarstellung auf Deutsch (Bärenreiter/Metzler 2008)"},
  {"produkt": "The Oxford History of Western Music", "hersteller": "Richard Taruskin", "wofuer": "das große sechsbändige Werk für Fortgeschrittene (englisch)"}
 ],
 "fuer_wen": "Einsteiger bis Fortgeschritten",
 "lesezeit_ca_h": 15,
 "gemeinfrei": False,
 "worauf_achten": [
  "Musikbücher am besten mit Hörbeispielen lesen – Streaming oder Bibliothek nebenher.",
  "Der dtv-Atlas ist zum Nachschlagen gedacht, Ross zum Durchlesen."
 ],
 "vermeiden": [
  "Komponisten-Anekdotenbücher ohne Werkbezug, wenn man Musik verstehen will"
 ],
 "quellen": [
  q("dtv: dtv-Atlas Musik (Verlagsseite)", "https://www.dtv.de/foreign-rights/buch/dtv-atlas-musik-1-3022", "verlag"),
  q("Thomann: dtv-Atlas Musik Teil 1 (Inhalt, Rezensionen)", "https://www.thomann.co.uk/baerenreiter_dtv_atlas_musik_teil_1.htm", "haendler"),
  q("Yale Music Library: Grout, A History of Western Music", "https://musiclib-exhibits.library.yale.edu/exhibits/histories/grout_hwm.html", "studie"),
  q("Perlentaucher: Alex Ross, The Rest Is Noise", "https://www.perlentaucher.de/buch/alex-ross/the-rest-is-noise.html", "rezension"),
  q("Macmillan: The Rest Is Noise (Auszeichnungen)", "https://academic.macmillan.com/academictrade/9780312427719/therestisnoise", "verlag"),
  q("Encyclopedia.com: Alex Ross", "https://encyclopedia.com/arts/educational-magazines/ross-alex-1968", "lexikon")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preis und Erscheinungsjahre dtv-Atlas; Taschenbuchpreis Ross; Hörbeispiel-Link anklicken"
})
