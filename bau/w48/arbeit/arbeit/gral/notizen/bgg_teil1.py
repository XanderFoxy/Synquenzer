# Kategorien 1-5: Philosophie (Einstieg, Grundwerke), Psychologie, Wirtschaft (Einstieg, Klassiker)
from bgg_hilfe import amazon, booklooker, gutenberg, links, bild, q, GB, frei, pg_org

U_POLITEIA = GB + "platon/books/platon-aus-saemtliche-werke-band-2-politeia"
U_APOLOGIE = GB + "platon/books/apologie-des-sokrates"
U_SMITH = "https://www.gutenberg.org/ebooks/3300"

K = []

# 1 ---------------------------------------------------------------------------
K.append({
 "id": "philosophie-einstieg",
 "name": "Philosophie – der Einstieg",
 "warum_wichtig": "Philosophie lehrt, die großen Fragen – Was kann ich wissen? Was soll ich tun? – sauber zu stellen; ein guter Einstieg entscheidet, ob man dabeibleibt.",
 "gral": {
  "produkt": "Sofies Welt. Roman über die Geschichte der Philosophie",
  "hersteller": "Jostein Gaarder",
  "jahr": 1991,
  "sprache_original": "Norwegisch (Sofies verden)",
  "deutsche_ausgabe": "Übersetzt von Gabriele Haefs, Carl Hanser Verlag 1993; ausgezeichnet mit dem Deutschen Jugendliteraturpreis 1994. Taschenbuchausgaben im Handel (Verlag je nach Ausgabe).",
  "preis_ca_eur": 15,
  "preis_hinweis": "ca. 12–25 € je nach Ausgabe (aus Wissen, nicht einzeln geprüft); gebraucht oft nur wenige Euro",
  "warum": "Die 14-jährige Sofie findet in ihrem Briefkasten Zettel mit Fragen wie ‚Wer bist du?‘ und bekommt von einem geheimnisvollen Lehrer einen Fernkurs durch rund 2.500 Jahre Philosophie – von den Vorsokratikern bis Sartre. Gaarder verpackt die Denkgeschichte in einen spannenden Roman mit einer überraschenden Wendung. Das Buch wurde in über 60 Sprachen übersetzt, millionenfach verkauft und ist für viele der erste Kontakt mit Philosophie überhaupt.",
  "einzigartig": {
   "was_nur_er_kann": "Erzählt die ganze europäische Philosophiegeschichte als Rätselroman – man lernt, ohne zu merken, dass man lernt.",
   "gegenueber": "Sachliche Einführungen (Nagel, Russell, Störig) sind genauer und knapper, aber weniger zugänglich; Precht ordnet nach Themen statt nach Epochen.",
   "beleg": "Deutscher Jugendliteraturpreis 1994 und deutsche Erstausgabe Hanser 1993 (dewiki-Spiegel, Lesejury); laut Literaturagentur 64 Sprachen und über 50 Mio. Exemplare, laut Lexikon über 40 Mio. – die Zahlen schwanken je nach Quelle."
  },
  "links": links("Sofies Welt", "Gaarder")
 },
 "preis_leistung": {
  "produkt": "Was bedeutet das alles? Eine ganz kurze Einführung in die Philosophie",
  "hersteller": "Thomas Nagel (übersetzt von Michael Gebauer, Reclam)",
  "jahr": 1987,
  "preis_ca_eur": 6,
  "preis_hinweis": "Reclams Universal-Bibliothek Nr. 19000: 6 € laut Verlagsverzeichnis; gebunden 12 €",
  "warum": "Rund hundert Seiten, neun Grundfragen – Wissen, Leib und Seele, freier Wille, Recht und Unrecht, Gerechtigkeit, Tod, Sinn des Lebens –, fast ohne Namen und Fachwörter. Der New Yorker Philosoph zeigt in Reinform, wie Philosophieren geht: Man prüft Gründe, statt Meinungen zu sammeln.",
  "einzigartig": {
   "was_nur_er_kann": "Lässt die Geschichte bewusst weg und trainiert das eigene Denken.",
   "gegenueber": "Sofies Welt erzählt, wer was gedacht hat; Nagel zeigt, wie man selbst weiterdenkt.",
   "beleg": "Reclam-Verlagsangaben (Original Oxford University Press 1987, Inhaltsverzeichnis, Preise)."
  },
  "links": [amazon("Thomas Nagel Was bedeutet das alles Reclam"), booklooker("Was bedeutet das alles")]
 },
 "geheimtipp": {
  "produkt": "Die philosophische Hintertreppe. 34 große Philosophen in Alltag und Denken",
  "hersteller": "Wilhelm Weischedel",
  "jahr": 1966,
  "deutsche_ausgabe": "Original deutsch; seit 1975 als dtv-Taschenbuch, Jubiläumsausgabe 2011",
  "preis_ca_eur": 12,
  "preis_hinweis": "ca. 10–14 € (aus Wissen); gebraucht ab wenigen Euro",
  "warum": "Weischedel betritt das Haus der Philosophie nicht durch das Hauptportal, sondern über die Hintertreppe: Zu jedem der 34 Denker von der Antike bis ins 20. Jahrhundert erzählt er erst eine menschliche Begebenheit und führt dann auf wenigen Seiten zum Kern der Lehre. So bleiben die Gedanken über die Menschen im Gedächtnis.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Lebensgeschichte und Lehre in Häppchen von zehn Seiten – ideal zum Nachschlagen und Abend-für-Abend-Lesen.",
   "gegenueber": "Russell und Störig sind gründlicher, aber trockener; Weischedel ist kurzweiliger.",
   "beleg": "dtv-Ausgaben seit 1975 mit hohen Auflagen (Katalog KIT, Deutsche Nationalbibliothek: Jubiläumsausgabe 2011)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Endlich merkt man, dass Philosophen auch Menschen mit Eigenheiten waren – ein Kapitel pro Abend, und nach einem Monat kennt man die ganze Runde. (sinngemäß aus Wissen)",
  "links": [amazon("Weischedel Die philosophische Hintertreppe"), booklooker("Die philosophische Hintertreppe")]
 },
 "alternativen": [
  {"produkt": "Philosophie des Abendlandes", "hersteller": "Bertrand Russell", "wofuer": "die ganze westliche Philosophiegeschichte in einem Band – geistreich, klar und bewusst parteiisch (1945; deutsch seit 1950, Europa Verlag/Piper)"},
  {"produkt": "Kleine Weltgeschichte der Philosophie", "hersteller": "Hans Joachim Störig", "wofuer": "das deutsche Nachschlage-Standardwerk mit Indien und China; laut Verlag über eine halbe Million Exemplare (Kohlhammer, 18. Auflage)"},
  {"produkt": "Wer bin ich – und wenn ja, wie viele?", "hersteller": "Richard David Precht", "wofuer": "Philosophie nach Themen, verknüpft mit Hirnforschung – populärer Einstieg"}
 ],
 "fuer_wen": "Einsteiger (Sofies Welt ab etwa 14 Jahren)",
 "lesezeit_ca_h": 16,
 "gemeinfrei": False,
 "worauf_achten": [
  "Sofies Welt ist ein Roman mit Rahmenhandlung: Wer nur die Ideen will, liest Nagel oder Weischedel.",
  "Ältere Taschenbuchausgaben gebraucht reichen völlig – der Text ist derselbe."
 ],
 "vermeiden": [
  "Zusammenfassungs-Apps statt Buch – beim Philosophieren zählt das eigene Mitdenken."
 ],
 "quellen": [
  q("Oslo Literary Agency: Sophie's World – 30 Jahre", "https://osloliteraryagency.no/?p=13017", "verlag"),
  q("Sofies Welt (Lexikon, Spiegel der deutschen Wikipedia)", "https://dewiki.de/Lexikon/Sofies_Welt", "lexikon"),
  q("Reclam: Thomas Nagel, Was bedeutet das alles? (Leseprobe mit Impressum)", "https://www.reclam.de/data/media/978-3-15-011297-7.pdf", "verlag"),
  q("KIT-Katalog: Weischedel, Die philosophische Hintertreppe (dtv)", "https://katalog.bibliothek.kit.edu/bib/969572", "katalog"),
  q("Kohlhammer/Händler: Störig, Kleine Weltgeschichte der Philosophie", "https://www.genialokal.de/Produkt/Hans-Joachim-Stoerig/Kleine-Weltgeschichte-der-Philosophie_lid_29672346.html", "haendler")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktuelle Taschenbuchausgabe und Preis von Sofies Welt; Preis Weischedel"
})

# 2 ---------------------------------------------------------------------------
K.append({
 "id": "philosophie-grundwerke",
 "name": "Philosophie – die Grundwerke im Original",
 "warum_wichtig": "Wer einen Klassiker selbst liest statt nur über ihn, merkt, wie lebendig und streitbar diese Texte bis heute sind.",
 "gral": {
  "produkt": "Der Staat (Politeia)",
  "hersteller": "Platon",
  "jahr": "um 375 v. Chr. (ungefähre Datierung)",
  "sprache_original": "Altgriechisch",
  "deutsche_ausgabe": "Klassische Übersetzung von Friedrich Schleiermacher (1828, gemeinfrei, kostenlos online). Moderne Übersetzung von Gernot Krapinger: Reclams Universal-Bibliothek Nr. 19512 (2017, 579 Seiten).",
  "preis_ca_eur": 12,
  "preis_hinweis": "Reclam-Ausgabe 12 € laut Verlags- und Händlerangabe; Schleiermacher online 0 €",
  "warum": "In Gesprächsform fragt Sokrates, was Gerechtigkeit ist, und entwirft dafür einen ganzen Idealstaat mit Philosophen an der Spitze. Darin stehen das berühmte Höhlengleichnis, die Ideenlehre und eine scharfe Kritik an Demokratie und Tyrannei. Kaum ein Text hat Philosophie, Politik und Erziehung im Westen so lange geprägt – auch dort, wo man ihm heftig widerspricht.",
  "einzigartig": {
   "was_nur_er_kann": "Enthält mit dem Höhlengleichnis das wohl bekannteste Denkbild der Philosophie und denkt Gerechtigkeit im einzelnen Menschen und im Staat zusammen.",
   "gegenueber": "Aristoteles’ Ethik und Politik sind nüchterner und systematischer; Platons Dialoge sind lebendiger, aber auch provokanter (Zensur der Dichter, Herrschaft weniger Weiser).",
   "beleg": "Reclam-Ausgabe (UB 19512, 579 S., 12 €) laut Verlag/Lesejury; Schleiermacher-Volltext bei Projekt Gutenberg-DE. Wirkungsgeschichte: aus_wissen."
  },
  "links": links("Platon Der Staat Politeia", "Reclam")
 },
 "preis_leistung": {
  "produkt": "Apologie des Sokrates – kostenlos online",
  "hersteller": "Platon (Übersetzung Friedrich Schleiermacher)",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 €; als Reclam-Heft wenige Euro (aus Wissen)",
  "warum": "Die Verteidigungsrede des Sokrates vor Gericht ist der beste Einstieg in Platon: rund 40 Seiten, spannend wie ein Gerichtsdrama, und man erfährt, warum Sokrates lieber stirbt, als mit dem Fragen aufzuhören. Der Text und Schleiermachers Übersetzung sind gemeinfrei.",
  "kostenlos_url": U_APOLOGIE,
  "links": [gutenberg(U_APOLOGIE), amazon("Platon Apologie des Sokrates Reclam"), booklooker("Apologie des Sokrates")]
 },
 "geheimtipp": {
  "produkt": "Essais",
  "hersteller": "Michel de Montaigne",
  "jahr": "1580–1588",
  "sprache_original": "Französisch",
  "deutsche_ausgabe": "Erste moderne Gesamtübersetzung von Hans Stilett (Eichborn, Die Andere Bibliothek, 1998; mehrere Auflagen)",
  "preis_ca_eur": 40,
  "preis_hinweis": "Gesamtausgabe je nach Ausstattung ca. 30–80 €, Auswahlbände deutlich günstiger (aus Wissen, nicht geprüft)",
  "warum": "Ein französischer Landadliger zieht sich in seinen Turm zurück und schreibt über alles, was ihn bewegt – Freundschaft, Angst, Tod, Kindererziehung, fremde Völker, seine eigenen Schwächen. Dabei erfindet er eine neue Gattung, den Essay, und ein neues Thema: das ehrliche Nachdenken über sich selbst. Leicht, skeptisch und überraschend modern.",
  "einzigartig": {
   "was_nur_er_kann": "Philosophie ohne System, als Selbstgespräch – man kann irgendwo aufschlagen und findet einen klugen Gesprächspartner.",
   "gegenueber": "Platon und Kant bauen Lehrgebäude; Montaigne prüft im Plauderton, was er selbst eigentlich weiß.",
   "beleg": "Stilett-Übersetzung als erste moderne Gesamtübersetzung (Eichborn 1998, nach fast 15 Jahren Arbeit) laut revierpassagen.de und Bibliothekskatalogen; Inhalt aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Der erste Autor, der sich anfühlt wie ein kluger Freund – jeden Morgen ein Essay, und der Tag fängt besser an. (sinngemäß aus Wissen)",
  "links": [amazon("Montaigne Essais Stilett"), booklooker("Montaigne Essais")]
 },
 "alternativen": [
  {"produkt": "Nikomachische Ethik", "hersteller": "Aristoteles", "wofuer": "der Grundtext der Ethik: Glück, Tugend, Freundschaft, das rechte Maß"},
  {"produkt": "Selbstbetrachtungen", "hersteller": "Marc Aurel", "wofuer": "stoische Lebenskunst eines römischen Kaisers – kurz, persönlich, gemeinfrei"},
  {"produkt": "Meditationen über die Erste Philosophie", "hersteller": "René Descartes", "wofuer": "‚Ich denke, also bin ich‘ – der Startpunkt der neuzeitlichen Philosophie"},
  {"produkt": "Beantwortung der Frage: Was ist Aufklärung?", "hersteller": "Immanuel Kant", "wofuer": "zehn Seiten, die das Programm der Aufklärung auf den Punkt bringen – gemeinfrei"}
 ],
 "fuer_wen": "Einsteiger (Apologie) bis Fortgeschritten (Politeia)",
 "lesezeit_ca_h": 14,
 "gemeinfrei": True,
 "gemeinfrei_hinweis": "Platons Text und Schleiermachers Übersetzung sind gemeinfrei; die Reclam-Übersetzung von Krapinger ist geschützt.",
 "kostenlos_lesen_url": U_POLITEIA,
 "worauf_achten": [
  "Mit der kurzen Apologie anfangen, dann die Politeia – nicht umgekehrt.",
  "Ausgaben mit Anmerkungen oder Nachwort helfen bei Namen und Anspielungen."
 ],
 "vermeiden": [
  "Gekürzte ‚Best-of‘-Ausgaben ohne Angabe, was fehlt."
 ],
 "quellen": [
  q("Lesejury/Reclam: Platon, Der Staat (UB 19512)", "https://www.lesejury.de/platon/buecher/der-staat/9783150195123", "verlag"),
  q("Projekt Gutenberg-DE: Platon, Politeia (Schleiermacher)", U_POLITEIA, "gemeinfrei_text"),
  q("Projekt Gutenberg-DE: Platon, Apologie des Sokrates", U_APOLOGIE, "gemeinfrei_text"),
  q("Revierpassagen: Die Essais des Michel de Montaigne und ihr deutscher Übersetzer", "https://www.revierpassagen.de/106616/die-essais-des-michel-de-montaigne-und-ihr-deutscher-uebersetzer-doppelte-ermutigung-zum-unzeitgemaessen-leben/20200317_1043", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preis der Montaigne-Ausgaben; Gutenberg-Links einmal anklicken"
})

# 3 ---------------------------------------------------------------------------
K.append({
 "id": "psychologie",
 "name": "Psychologie",
 "warum_wichtig": "Wer versteht, wie Denken, Fühlen und Entscheiden funktionieren – und wo sie uns täuschen –, versteht sich und andere besser.",
 "gral": {
  "produkt": "Schnelles Denken, langsames Denken",
  "hersteller": "Daniel Kahneman",
  "jahr": 2011,
  "sprache_original": "Englisch (Thinking, Fast and Slow)",
  "deutsche_ausgabe": "Übersetzt von Thorsten Schmidt, Siedler 2012 (624 Seiten); Taschenbuch bei Penguin seit 2016",
  "preis_ca_eur": 15,
  "preis_hinweis": "Taschenbuch ca. 14–16 € (aus Wissen, nicht einzeln geprüft); gebraucht deutlich günstiger",
  "warum": "Kahneman, Psychologe und Träger des Wirtschaftsnobelpreises 2002, fasst Jahrzehnte eigener Forschung zusammen: Unser Kopf arbeitet mit einem schnellen, intuitiven System 1 und einem langsamen, anstrengenden System 2. An vielen kleinen Denkaufgaben zeigt er, wie Ankereffekte, Verlustangst und Selbstüberschätzung unsere Urteile verzerren. Das Buch hat Psychologie, Wirtschaft und Politikberatung gleichermaßen geprägt.",
  "einzigartig": {
   "was_nur_er_kann": "Lässt einen die eigenen Denkfehler beim Lesen selbst erleben – viele Aufgaben im Buch löst man prompt falsch.",
   "gegenueber": "Das Lehrbuch von Gerrig/Zimbardo deckt das ganze Fach ab, ist aber über 860 Seiten Prüfungsstoff; Ratgeber-Psychologie hat selten diese Forschungstiefe.",
   "beleg": "Ausgaben laut Penguin/Lesejury; Rezensionsnotizen bei Perlentaucher. Nobelpreis 2002: aus_wissen."
  },
  "links": links("Schnelles Denken langsames Denken", "Kahneman")
 },
 "preis_leistung": {
  "produkt": "Schnelles Denken, langsames Denken – Taschenbuch gebraucht oder aus der Bibliothek",
  "hersteller": "Daniel Kahneman (Penguin-Taschenbuch)",
  "preis_ca_eur": 7,
  "preis_hinweis": "gebraucht häufig um 5–10 € (aus Wissen); in vielen Stadtbibliotheken ausleihbar",
  "warum": "Das Buch war ein Weltbestseller, deshalb gibt es sehr viele gebrauchte Exemplare. Text und Übersetzung sind in allen deutschen Ausgaben gleich – das günstigste Taschenbuch genügt.",
  "links": [booklooker("Schnelles Denken, langsames Denken"), amazon("Kahneman Schnelles Denken langsames Denken Taschenbuch")]
 },
 "geheimtipp": {
  "produkt": "Der Mann, der seine Frau mit einem Hut verwechselte",
  "hersteller": "Oliver Sacks",
  "jahr": 1985,
  "sprache_original": "Englisch (The Man Who Mistook His Wife for a Hat)",
  "deutsche_ausgabe": "rororo (übersetzt von Dirk van Gunsteren), Neuausgabe 2023",
  "preis_ca_eur": 14,
  "preis_hinweis": "ca. 12–15 € (aus Wissen); gebraucht wenige Euro",
  "warum": "Der Neurologe Oliver Sacks erzählt Fallgeschichten von Menschen, deren Gehirn anders arbeitet: ein Musiklehrer, der Gesichter und Dinge nicht mehr erkennt, Zwillinge, die mit riesigen Zahlen spielen, ein Mann ohne Kurzzeitgedächtnis. Daraus werden berührende Erzählungen über Wahrnehmung und Identität. Medizinisch genau, menschlich warm – und jede Geschichte in einer halben Stunde gelesen.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt an echten Menschen, wie zerbrechlich und erstaunlich das ist, was wir ‚Ich‘ nennen.",
   "gegenueber": "Kahneman erforscht, wie gesunde Köpfe sich irren; Sacks, was geschieht, wenn Teile des Gehirns ausfallen.",
   "beleg": "rororo-Ausgaben laut Deutscher Nationalbibliothek/Händlern; Inhalt aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Liest sich wie ein Erzählband, und man sieht danach das eigene Gehirn mit anderen Augen. (sinngemäß aus Wissen)",
  "links": [amazon("Oliver Sacks Der Mann der seine Frau mit einem Hut verwechselte"), booklooker("Der Mann, der seine Frau mit einem Hut verwechselte")]
 },
 "alternativen": [
  {"produkt": "Psychologie", "hersteller": "Richard J. Gerrig (begründet von Philip G. Zimbardo)", "wofuer": "das verbreitete Standard-Lehrbuch fürs Studium (Pearson, 21. Auflage, rund 860 Seiten)"},
  {"produkt": "Miteinander reden", "hersteller": "Friedemann Schulz von Thun", "wofuer": "deutscher Klassiker der Kommunikationspsychologie (Vier-Seiten-Modell einer Nachricht)"},
  {"produkt": "… trotzdem Ja zum Leben sagen", "hersteller": "Viktor E. Frankl", "wofuer": "Überleben im KZ und die Frage nach dem Sinn – Grundlage der Logotherapie"},
  {"produkt": "Die Psychologie des Überzeugens", "hersteller": "Robert B. Cialdini", "wofuer": "wie Werbung und Verkäufer uns beeinflussen – und wie man es merkt"}
 ],
 "fuer_wen": "Einsteiger (Sacks) bis Fortgeschritten (Kahneman verlangt Geduld)",
 "lesezeit_ca_h": 18,
 "gemeinfrei": False,
 "worauf_achten": [
  "Einige im Buch zitierte Studien (vor allem zum ‚Priming‘) ließen sich später nicht wiederholen; Kahneman hat das selbst eingeräumt. Der Kern – zwei Denksysteme, Verlustaversion, Ankereffekt – gilt als gut belegt. (aus Wissen)",
  "Wer prüfungsrelevantes Grundwissen braucht, nimmt das Lehrbuch."
 ],
 "vermeiden": [
  "Pop-Psychologie mit Heilsversprechen und ohne Quellenangaben"
 ],
 "quellen": [
  q("Perlentaucher: Kahneman, Schnelles Denken, langsames Denken", "https://perlentaucher.de/buch/daniel-kahneman/schnelles-denken-langsames-denken.html", "rezension"),
  q("Penguin: Taschenbuchausgabe (ISBN 978-3-328-10034-8)", "https://www.penguin.de/buecher/daniel-kahneman-schnelles-denken-langsames-denken/taschenbuch/9783328100348", "verlag"),
  q("Deutsche Digitale Bibliothek: Sacks, rororo-Ausgabe", "https://deutsche-digitale-bibliothek.de/item/USJOID7TE334CIYD6RSLLHATH7QLSCKU", "katalog"),
  q("Schweitzer: Gerrig, Psychologie (Pearson)", "https://www.schweitzer-online.de/en/buch/Gerrig/Psychologie/9783868942132/B100868/", "haendler")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktuelle Preise Kahneman-Taschenbuch und Sacks-Neuausgabe"
})

# 4 ---------------------------------------------------------------------------
K.append({
 "id": "wirtschaft-einstieg",
 "name": "Wirtschaft verstehen – der Einstieg",
 "warum_wichtig": "Preise, Löhne, Inflation, Zinsen: Wer die Grundmechanik der Wirtschaft kennt, trifft bessere Entscheidungen und durchschaut politische Versprechen.",
 "gral": {
  "produkt": "Grundzüge der Volkswirtschaftslehre",
  "hersteller": "N. Gregory Mankiw und Mark P. Taylor",
  "jahr": "US-Original 1997 (Principles of Economics); deutsche Ausgabe seit den 2000er-Jahren, 9. Auflage 2024",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "Schäffer-Poeschel, 9., überarbeitete Auflage 2024, rund 1.260 Seiten",
  "preis_ca_eur": 65,
  "preis_hinweis": "ca. 55–75 € neu (aus Wissen, nicht geprüft); ältere Auflagen gebraucht viel günstiger",
  "warum": "Das Lehrbuch erklärt Volkswirtschaft von Grund auf: Angebot und Nachfrage, Märkte und Wettbewerb, Arbeitslosigkeit, Geld und Inflation. Mankiw beginnt mit zehn einfachen Grundprinzipien, auf die er das ganze Buch aufbaut, und erklärt jedes Thema mit Alltagsbeispielen statt Formelwüsten. Weltweit fangen viele Studierende mit diesem Buch an.",
  "einzigartig": {
   "was_nur_er_kann": "Die zehn Grundprinzipien am Anfang geben ein Gerüst, an dem man fast jede Wirtschaftsnachricht einordnen kann.",
   "gegenueber": "Samuelson/Nordhaus ist der ältere Klassiker, dichter und formaler; populäre Bücher wie Harford erklären einzelne Phänomene, aber nicht das ganze System.",
   "beleg": "Auflagen laut Bibliothekskatalogen (Uni Regensburg, TU München: 9. Aufl. 2024, Schäffer-Poeschel). Die Verbreitung ist aus_wissen und nicht durch eine Statistik belegt."
  },
  "links": links("Grundzüge der Volkswirtschaftslehre", "Mankiw Taylor")
 },
 "preis_leistung": {
  "produkt": "Grundzüge der Volkswirtschaftslehre – ältere Auflage gebraucht oder aus der Bibliothek",
  "hersteller": "Mankiw/Taylor (z. B. 6.–8. Auflage)",
  "preis_ca_eur": 15,
  "preis_hinweis": "gebraucht ca. 10–25 € (aus Wissen); in Uni- und Stadtbibliotheken meist vorhanden",
  "warum": "Die Grundprinzipien ändern sich von Auflage zu Auflage kaum; neu sind vor allem aktuelle Beispiele und Zahlen. Wer nicht für eine Prüfung lernt, spart mit einer älteren Auflage viel Geld.",
  "links": [booklooker("Grundzüge der Volkswirtschaftslehre Mankiw"), amazon("Mankiw Grundzüge der Volkswirtschaftslehre gebraucht")]
 },
 "geheimtipp": {
  "produkt": "Ökonomics. Warum die Reichen reich sind und die Armen arm und Sie nie einen günstigen Gebrauchtwagen bekommen",
  "hersteller": "Tim Harford",
  "jahr": 2005,
  "sprache_original": "Englisch (The Undercover Economist)",
  "deutsche_ausgabe": "Riemann, übersetzt von Elisabeth Liebl",
  "preis_ca_eur": 6,
  "preis_hinweis": "nur noch gebraucht, laut Preisvergleich Juli 2025 ca. 5,50 €",
  "warum": "Warum ist der Kaffee am Bahnhof so teuer, und warum bekommt man kaum einen guten Gebrauchtwagen? Der Wirtschaftsjournalist Tim Harford erklärt an Alltagsrätseln, wie Knappheit, Preisdifferenzierung und versteckte Informationen wirken. Unterhaltsam wie eine Kolumne, aber sauber an der Lehrbuch-Ökonomie entlang.",
  "einzigartig": {
   "was_nur_er_kann": "Macht ökonomische Grundbegriffe am eigenen Einkaufszettel sichtbar.",
   "gegenueber": "Mankiw ist vollständig, Harford schnell und anschaulich – eine gute Vorspeise.",
   "beleg": "Deutsche Ausgabe Riemann, Übersetzung Elisabeth Liebl (getAbstract); Gebrauchtpreis laut buchtips.net."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Nach dem Buch geht man anders einkaufen – und erkennt die Preistricks im Supermarkt. (sinngemäß aus Wissen)",
  "links": [booklooker("Ökonomics Harford"), amazon("Tim Harford Ökonomics")]
 },
 "alternativen": [
  {"produkt": "Volkswirtschaftslehre", "hersteller": "Paul A. Samuelson, William D. Nordhaus", "wofuer": "der ältere Lehrbuch-Klassiker, über Jahrzehnte das Standardwerk"},
  {"produkt": "Das Kapital im 21. Jahrhundert", "hersteller": "Thomas Piketty", "wofuer": "Vermögen und Ungleichheit über 300 Jahre, mit großem Datenapparat"},
  {"produkt": "Informationen zur politischen Bildung (Hefte zu Wirtschaftsthemen)", "hersteller": "Bundeszentrale für politische Bildung", "wofuer": "kostenlose Hefte und PDFs zu Grundfragen von Markt und Staat"}
 ],
 "fuer_wen": "Einsteiger (Harford) bis Studium (Mankiw)",
 "lesezeit_ca_h": 40,
 "gemeinfrei": False,
 "worauf_achten": [
  "Lehrbücher erscheinen alle paar Jahre neu: Für den Einstieg reicht eine ältere Auflage.",
  "Bei populären Wirtschaftsbüchern prüfen, ob der Autor eine klare politische Richtung vertritt."
 ],
 "vermeiden": [
  "‚Reich-werden‘-Ratgeber, die sich als Wirtschaftsbuch ausgeben"
 ],
 "quellen": [
  q("Katalog Uni Regensburg: Mankiw/Taylor, 9. Auflage 2024", "https://katalog.uni-regensburg.de/vufind/Record/DE-604.BV049848503?lng=en", "katalog"),
  q("getAbstract: Harford, Ökonomics", "https://www.getabstract.com/en/summary/oekonomics/8164", "rezension"),
  q("buchtips.net: Rezension Ökonomics", "https://www.buchtips.net/rez2719.pdf", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Neupreis Mankiw 9. Auflage; bpb-Heft mit passendem Wirtschaftsthema auswählen und verlinken"
})

# 5 ---------------------------------------------------------------------------
K.append({
 "id": "wirtschaft-klassiker",
 "name": "Wirtschaft – die großen Klassiker",
 "warum_wichtig": "Marktwirtschaft, Arbeitsteilung, Kapitalismuskritik, Staatseingriffe: Fast alle heutigen Wirtschaftsdebatten gehen auf eine Handvoll Bücher zurück.",
 "gral": {
  "produkt": "Der Wohlstand der Nationen",
  "hersteller": "Adam Smith",
  "jahr": 1776,
  "sprache_original": "Englisch (An Inquiry into the Nature and Causes of the Wealth of Nations)",
  "deutsche_ausgabe": "Übersetzt und herausgegeben von Horst Claus Recktenwald (dtv, vollständig nach der 5. Auflage von 1789, rund 850 Seiten); gekürzte dtv-Neuausgabe 2018, herausgegeben von Georg von Wallwitz (rund 400 Seiten)",
  "preis_ca_eur": 25,
  "preis_hinweis": "ca. 20–30 € je nach Ausgabe (aus Wissen, nicht geprüft); englisches Original kostenlos",
  "warum": "Smith erklärt am Beispiel einer Stecknadel-Werkstatt, wie Arbeitsteilung den Wohlstand vervielfacht, und beschreibt, wie Märkte ohne zentrale Lenkung Angebot und Nachfrage ausgleichen – die berühmte ‚unsichtbare Hand‘. Zugleich warnt er vor Monopolen, Preisabsprachen von Händlern und abstumpfender Arbeit. Das Buch gilt als Gründungsdokument der Volkswirtschaftslehre.",
  "einzigartig": {
   "was_nur_er_kann": "Ist das Original, auf das sich Befürworter wie Kritiker des freien Marktes bis heute berufen – und es ist deutlich differenzierter als sein Ruf.",
   "gegenueber": "Marx’ ‚Kapital‘ antwortet ein Jahrhundert später kritisch, Keynes’ ‚Allgemeine Theorie‘ begründet Staatseingriffe in Krisen; beide setzen Smith voraus.",
   "beleg": "dtv-Ausgaben laut Katalogen (dtv-Klassik 2208, 1988; Neuausgabe 2018); englischer Volltext gemeinfrei bei Project Gutenberg (eBook 3300)."
  },
  "links": links("Adam Smith Der Wohlstand der Nationen", "dtv"),
  "bild": bild("Adam Smith The Muir portrait.jpg", "unbekannter Maler, um 1800 (sogenanntes Muir-Porträt)", "Public Domain (gemeinfrei laut Spiegelkopien der Commons-Dateiseite; Lizenzfeld vor dem Einbau einmal prüfen)")
 },
 "preis_leistung": {
  "produkt": "The Wealth of Nations – englischer Volltext kostenlos",
  "hersteller": "Project Gutenberg / Standard Ebooks",
  "preis_ca_eur": 0,
  "preis_hinweis": "0 € als E-Book (EPUB, Kindle, HTML); deutsche gekürzte dtv-Ausgabe 2018 als günstiger Druck-Einstieg",
  "warum": "Das englische Original ist gemeinfrei und als E-Book kostenlos; Standard Ebooks bietet eine sorgfältig gesetzte Fassung. Wer lieber Deutsch liest, nimmt die gekürzte dtv-Ausgabe, die sich auf die wichtigsten Kapitel beschränkt.",
  "kostenlos_url": U_SMITH,
  "links": [pg_org(3300), frei("Standard Ebooks (kostenlos, gemeinfrei)", "https://standardebooks.org/ebooks/adam-smith/the-wealth-of-nations"), amazon("Adam Smith Wohlstand der Nationen dtv 2018")]
 },
 "geheimtipp": {
  "produkt": "Kein Kapitalismus ist auch keine Lösung. Die Krise der heutigen Ökonomie oder Was wir von Smith, Marx und Keynes lernen können",
  "hersteller": "Ulrike Herrmann",
  "jahr": 2016,
  "deutsche_ausgabe": "Original deutsch; Westend 2016, Taschenbuch bei Piper 2018 (rund 290 Seiten)",
  "preis_ca_eur": 13,
  "preis_hinweis": "Taschenbuch ca. 12–14 € (aus Wissen, nicht geprüft)",
  "warum": "Die Wirtschaftsjournalistin erzählt Leben und Ideen der drei wichtigsten Ökonomen – Smith, Marx und Keynes – verständlich und mit Blick auf heutige Krisen. Ihre These: Die drei hätten den Kapitalismus realistischer beschrieben als viele moderne Modelle. Man muss ihr nicht in allem folgen, bekommt aber in einem Band den Überblick, für den man sonst drei dicke Klassiker bräuchte.",
  "einzigartig": {
   "was_nur_er_kann": "Bündelt die drei großen Klassiker in Alltagssprache in einem handlichen Band.",
   "gegenueber": "Lehrbücher behandeln Ideengeschichte meist nur am Rand; Herrmann stellt sie in den Mittelpunkt – mit klarer, kapitalismuskritischer eigener Haltung.",
   "beleg": "Westend-Verlagsangabe (Titel/Untertitel); taz-Interview mit der Autorin; Taschenbuch Piper 2018 laut Händlerangabe."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Endlich verständlich, was Marx und Keynes eigentlich gesagt haben – auch ohne VWL-Studium. (sinngemäß aus Wissen)",
  "links": [amazon("Ulrike Herrmann Kein Kapitalismus ist auch keine Lösung"), booklooker("Kein Kapitalismus ist auch keine Lösung")]
 },
 "alternativen": [
  {"produkt": "Das Kapital, Band 1", "hersteller": "Karl Marx", "wofuer": "die einflussreichste Kritik der Marktwirtschaft (1867, gemeinfrei)"},
  {"produkt": "Allgemeine Theorie der Beschäftigung, des Zinses und des Geldes", "hersteller": "John Maynard Keynes", "wofuer": "Grundlage staatlicher Konjunkturpolitik seit der Weltwirtschaftskrise (1936)"},
  {"produkt": "Der Weg zur Knechtschaft", "hersteller": "Friedrich A. von Hayek", "wofuer": "die klassische liberale Warnung vor Planwirtschaft (1944)"}
 ],
 "fuer_wen": "Fortgeschritten (Smith im Original), Einsteiger (Herrmann)",
 "lesezeit_ca_h": 30,
 "gemeinfrei": True,
 "gemeinfrei_hinweis": "Smiths englisches Original ist gemeinfrei; die deutsche Übersetzung von Recktenwald ist geschützt.",
 "kostenlos_lesen_url": U_SMITH,
 "worauf_achten": [
  "Vollständige oder gekürzte Ausgabe? Für den Überblick reicht die gekürzte dtv-Fassung.",
  "Smith nicht nur aus Zitaten kennen: Er kritisiert Händlerinteressen schärfer, als viele denken."
 ],
 "vermeiden": [
  "Zitatsammlungen, die nur die ‚unsichtbare Hand‘ herausgreifen"
 ],
 "quellen": [
  q("Project Gutenberg: The Wealth of Nations (eBook 3300)", U_SMITH, "gemeinfrei_text"),
  q("KIT-Katalog: Der Wohlstand der Nationen, dtv-Klassik", "https://katalog.bibliothek.kit.edu/bib/1073583", "katalog"),
  q("Galaxus: dtv-Neuausgabe 2018 (Hg. Georg von Wallwitz)", "https://www.galaxus.de/en/s12/product/dtv-der-wohlstand-der-nationen-german-adam-smith-georg-von-wallwitz-horst-claus-recktenwald-2018-ref-7099739", "haendler"),
  q("Westend Verlag: Herrmann, Kein Kapitalismus ist auch keine Lösung (Leseprobe)", "https://westendverlag.de/media/37/18/e6/1705665465/9783864891410.pdf", "verlag"),
  q("taz: Interview mit Ulrike Herrmann", "https://taz.de/Es-bringt-nichts-Marx-wie-eine-Bibel-zu-lesen/!5507705", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktuelle dtv-Preise; Commons-Lizenz des Smith-Porträts"
})
