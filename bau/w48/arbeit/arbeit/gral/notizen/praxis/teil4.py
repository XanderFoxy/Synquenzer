# Teil 4: Musiktheorie, Instrument, Gesang, Musikproduktion, Fotografie, Gestaltung, Zeichnen
from hilfe import amazon, booklooker, frei, links, q, wp, bild

K = []

# ---------------------------------------------------------------- Musiktheorie
K.append({
 "id": "musiktheorie",
 "name": "Musiktheorie",
 "warum_wichtig": "Noten, Intervalle, Tonleitern und Akkorde sind die Grammatik der Musik – wer sie kennt, lernt jedes Instrument schneller und kann eigene Stücke schreiben.",
 "gral": {
  "art": "Standardwerk der allgemeinen Musiklehre",
  "produkt": "ABC Musik – Allgemeine Musiklehre",
  "hersteller": "Wieland Ziegenrücker",
  "jahr": "6. Auflage 2009 (Erstauflage nicht geprüft)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Breitkopf & Härtel, Wiesbaden, 6. Auflage 2009 (ISBN 978-3-7651-0309-4).",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Das Buch erklärt in kurzen, nummerierten Lehrsätzen alles Grundlegende: Notenschrift, Rhythmus und Takt, Intervalle, Tonleitern, Tonarten, Akkorde, Verzierungen und Fachbegriffe. Es eignet sich zum Selbststudium wie zur Vorbereitung auf eine Aufnahmeprüfung an Musikschule oder Hochschule. Ziegenrücker war jahrzehntelang Verlagslektor und Musikpädagoge in Leipzig.",
  "einzigartig": {
   "was_nur_er_kann": "Die komplette Musiklehre kompakt zum Nachschlagen – jede Regel genau einmal, klar formuliert.",
   "gegenueber": "Harmonielehren (de la Motte) gehen tiefer in Akkordverbindungen, setzen dieses Grundwissen aber voraus.",
   "beleg": "Wikipedia ‚Wieland Ziegenrücker‘ (Ausgabe 2009 mit Rezension; dazu ‚Praktische Musiklehre‘ in drei Bänden mit CD). Einsatz für Aufnahmeprüfungen: aus Wissen."
  },
  "links": links("ABC Musik Allgemeine Musiklehre", "Ziegenrücker", "ABC Musik Ziegenrücker")
 },
 "fach_standardwerk": {
  "art": "Standard-Harmonielehre im Musikstudium",
  "produkt": "Harmonielehre",
  "hersteller": "Diether de la Motte",
  "jahr": "1976 (18. Auflage 2018)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Bärenreiter, Kassel (18. Auflage 2018, ISBN 978-3-7618-2115-2); zugleich als dtv-Taschenbuch (2004, ISBN 3-423-30166-X).",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung; die Taschenbuchausgabe ist günstiger (nicht geprüft)",
  "warum": "De la Motte erklärt Harmonik nicht als zeitloses Regelwerk, sondern an echter Musik, Epoche für Epoche von Bach bis ins 20. Jahrhundert. So versteht man, warum ein Akkord an einer Stelle wirkt und an einer anderen nicht. Seine Bücher gehören zur Standardliteratur für Musikstudierende.",
  "einzigartig": {
   "was_nur_er_kann": "Harmonielehre als Geschichte des Hörens – jede Regel wird an Werken gezeigt und begründet.",
   "gegenueber": "Amerikanische Lehrbücher (Kostka/Payne) sind schulmäßiger mit Übungen; de la Motte ist musikalischer erzählt.",
   "beleg": "Wikipedia ‚Diether de la Motte‘: Schriften zählen zur Standardliteratur für Studierende der Musik; Harmonielehre bei Bärenreiter/dtv seit 1976."
  },
  "links": links("Harmonielehre", "de la Motte", "de la Motte Harmonielehre")
 },
 "preis_leistung": {
  "produkt": "Harmonielehre (1911)",
  "hersteller": "Arnold Schönberg",
  "preis_ca_eur": 0,
  "preis_hinweis": "in der EU seit 1.1.2022 gemeinfrei (Schönberg starb 1951); freie Digitalisate der Erstausgabe gibt es in Online-Bibliotheken, ein Link wurde nicht geprüft",
  "warum": "Ausgerechnet der Erfinder der Zwölftonmusik schrieb eine der eigenwilligsten Lehren über klassische Harmonik – als Lehrer, der seinen Schülern das Denken statt Regeln beibringen wollte. Das Buch ist dick und anspruchsvoll, aber das deutsche Original darf heute frei gelesen und kopiert werden.",
  "einzigartig": {
   "was_nur_er_kann": "Ein großer Komponist erklärt, wie Harmonik entsteht und sich weiterentwickelt – kostenlos.",
   "gegenueber": "De la Motte ist moderner und leichter; Schönberg grundsätzlicher und persönlicher.",
   "beleg": "aus Wissen (Erscheinungsjahr 1911, Todesjahr 1951; Gemeinfreiheit nach EU-Regel 70 Jahre nach dem Tod). Englische Übersetzungen sind weiter geschützt."
  },
  "gemeinfrei": True,
  "links": links("Harmonielehre Schönberg", "", "Schönberg Harmonielehre")
 },
 "geheimtipp": {
  "produkt": "The Jazz Theory Book",
  "hersteller": "Mark Levine",
  "jahr": 1995,
  "deutsche_ausgabe": "deutsch als ‚Das Jazz Theorie Buch‘ (aus Wissen; Verlag nicht geprüft)",
  "preis_ca_eur": 40,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Levine, selbst Jazzpianist, erklärt Skalen, Akkordsymbole, Voicings, Reharmonisierung und Song-Formen anhand von über 750 Notenbeispielen aus echten Aufnahmen. Auch für Pop, Rock und Filmmusik ist das die beste Erklärung moderner Akkordsprache. Unter Jazzmusikern ein Standard, darüber hinaus wenig bekannt.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Theorie und Spielpraxis so eng, dass man jede Regel sofort am Instrument hört.",
   "gegenueber": "Klassische Harmonielehren behandeln Jazz-Akkorde kaum.",
   "beleg": "Wikipedia ‚The Jazz Theory Book‘: einflussreiches Standardwerk der Jazztheorie, über 750 Notenbeispiele; Levine (1938–2022)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Buch, nach dem man endlich versteht, was die anderen in der Session spielen. (sinngemäß aus Wissen)",
  "links": links("Das Jazz Theorie Buch", "Mark Levine", "Jazz Theorie Buch Levine")
 },
 "alternativen": [
  {"produkt": "Praktische Musiklehre (3 Bände mit CD)", "hersteller": "Wieland Ziegenrücker (Breitkopf & Härtel 2006–2010)", "wofuer": "dasselbe Wissen als Übungskurs mit Hörbeispielen und Lösungsheften"},
  {"produkt": "Tonal Harmony", "hersteller": "Stefan Kostka, Dorothy Payne", "wofuer": "das an US-Hochschulen verbreitete Lehrbuch mit Arbeitsheft (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Ziegenrücker) bis Fortgeschritten (de la Motte, Levine)",
 "lesezeit_ca_h": 8,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei ist hier nur Schönbergs Harmonielehre im deutschen Original (in der EU seit 2022).",
 "worauf_achten": ["Theorie immer am Instrument oder mit Hörbeispielen üben – nur Lesen bleibt nicht hängen."],
 "vermeiden": ["Bücher, die nur Akkordtabellen ohne Erklärung bieten"],
 "quellen": [
  wp("de", "Wieland_Ziegenrücker"),
  wp("de", "Diether_de_la_Motte"),
  wp("en", "The_Jazz_Theory_Book"),
  wp("en", "Mark_Levine_(musician)"),
  wp("en", "Stefan_Kostka")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Erstauflage Ziegenrücker; freier Link zu Schönbergs Harmonielehre (z. B. Digitalisat der Erstausgabe); deutsche Levine-Ausgabe"
})

# ---------------------------------------------------------------- Instrument
K.append({
 "id": "instrument-lernen",
 "name": "Ein Instrument lernen (Gitarre, Klavier, Üben)",
 "warum_wichtig": "Mit einer guten Schule und klugem Üben kommt man in Monaten weiter als mit Jahren planlosen Probierens.",
 "gral": {
  "art": "meistverkaufte Gitarrenschule im deutschsprachigen Raum",
  "produkt": "Peter Bursch's Gitarrenbuch",
  "hersteller": "Peter Bursch",
  "jahr": 1975,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Voggenreiter Verlag (aus Wissen), heute mit Audio-Material.",
  "preis_ca_eur": 20,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Bursch bringt Anfängern Akkorde, Rhythmen und Zupfmuster mit bekannten Songs bei, ohne dass man vorher Noten lesen muss – mit Griffbildern und Tabulatur. Generationen haben damit ihre ersten Lieder am Lagerfeuer gespielt. Für 1997 bekam er eine Auszeichnung für eine Million verkaufte Exemplare, die Presse nannte ihn den ‚Gitarrenlehrer der Nation‘.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt in wenigen Wochen zum ersten Lied – ohne Notenkenntnisse und ohne Lehrer.",
   "gegenueber": "Klassische Gitarrenschulen beginnen mit Noten und Etüden; Bursch mit Liedern.",
   "beleg": "Wikipedia ‚Peter Bursch‘: Gitarrenbuch von 1975 wurde Bestseller; Oktober 1997 Auszeichnung für 1 Million verkaufte Exemplare."
  },
  "links": links("Peter Bursch Gitarrenbuch", "", "Bursch Gitarrenbuch"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/9/90/Peter_Bursch_-_Burg_Herzberg_Festival_2024_05.jpg",
               "https://commons.wikimedia.org/wiki/File:Peter_Bursch_-_Burg_Herzberg_Festival_2024_05.jpg",
               "Frank Schwichtenberg", "CC BY-SA 4.0")
 },
 "preis_leistung": {
  "produkt": "Vorschule im Klavierspiel op. 101",
  "hersteller": "Ferdinand Beyer",
  "preis_ca_eur": 0,
  "preis_hinweis": "gemeinfrei (Beyer starb 1863), Noten kostenlos bei IMSLP; Druckausgaben günstig",
  "warum": "Die Klavierschule von 1851 führt in kleinen Schritten vom ersten Ton bis zu einfachen Stücken, viele davon vierhändig mit dem Lehrer. Sie wird bis heute im Unterricht verwendet und kostet als Download nichts.",
  "einzigartig": {
   "was_nur_er_kann": "Eine vollständige, bewährte Klavier-Anfängerschule, legal und kostenlos.",
   "gegenueber": "Moderne Schulen sind bunter und bringen Popsongs; Beyer ist trocken, aber systematisch.",
   "beleg": "Wikipedia ‚Ferdinand Beyer‘: ‚Bis heute von Lehrern verwendet wird seine umfassende Vorschule im Klavierspiel op. 101 (1851).‘"
  },
  "gemeinfrei": True,
  "kostenlos_lesen_url": "https://imslp.org/wiki/Category:Beyer,_Ferdinand",
  "kostenlos_hinweis": "IMSLP-Seite des Komponisten (Link aus Wikipedia-Vorlage; bei der Recherche nicht direkt abrufbar).",
  "links": [frei("IMSLP (Noten kostenlos)", "https://imslp.org/wiki/Category:Beyer,_Ferdinand")] + links("Beyer Vorschule im Klavierspiel op. 101", "", "Beyer Vorschule im Klavierspiel"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/0/0a/Beyer%2C_Ferdinand_1803-1863.jpg",
               "https://commons.wikimedia.org/wiki/File:Beyer,_Ferdinand_1803-1863.jpg", "Geminibrian (Foto/Scan)", "CC BY 3.0")
 },
 "geheimtipp": {
  "produkt": "Effortless Mastery",
  "hersteller": "Kenny Werner",
  "jahr": "1996 (aus Wissen; Jubiläumsausgabe 2016)",
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft; englisch, mit Meditations-Audio",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Der Jazzpianist Werner schreibt über das, was die meisten Schulen auslassen: Angst, Ehrgeiz und Verkrampfung beim Spielen. Er beschreibt vier Stufen vom entspannten einzelnen Ton bis zum mühelosen Spiel und liefert geführte Übungen dazu. Gilt für jedes Instrument und jeden Stil.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Übe-Buch für den Kopf: Es löst Blockaden, an denen Fingerübungen nichts ändern.",
   "gegenueber": "Instrumentalschulen trainieren die Hände, Werner die innere Haltung.",
   "beleg": "Wikipedia ‚Effortless Mastery‘: über 90.000 verkauft (Stand 2014), Jubiläumsausgabe 2016, vier Stufen mühelosen Spielens."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: hilft besonders, wenn man zu Hause gut spielt, aber vor Publikum einbricht. (sinngemäß aus Wissen)",
  "links": links("Effortless Mastery", "Kenny Werner")
 },
 "alternativen": [
  {"produkt": "Die Russische Klavierschule", "hersteller": "hg. von Alexander Nikolajew (Sikorski)", "wofuer": "sehr verbreitete moderne Klavierschule mit Hörbeispielen (aus Wissen)"},
  {"produkt": "The Inner Game of Music", "hersteller": "Barry Green, W. Timothy Gallwey", "wofuer": "Lampenfieber und Konzentration beim Musizieren (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Bursch, Beyer) bis Fortgeschrittene (Werner)",
 "lesezeit_ca_h": 5,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei ist hier die Klavierschule von Ferdinand Beyer (1851).",
 "worauf_achten": ["Täglich kurz üben bringt mehr als einmal pro Woche lange; ein paar Stunden bei einer Lehrkraft verhindern falsche Haltung."],
 "vermeiden": ["‚In 7 Tagen Klavier spielen‘-Versprechen"],
 "quellen": [
  wp("de", "Peter_Bursch"),
  wp("de", "Ferdinand_Beyer"),
  wp("en", "Effortless_Mastery")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Verlag Bursch; IMSLP-Seite der Vorschule op. 101 direkt verlinken; Erstjahr Effortless Mastery"
})

# ---------------------------------------------------------------- Gesang
K.append({
 "id": "gesang",
 "name": "Singen lernen",
 "warum_wichtig": "Die Stimme ist ein Instrument, das man nicht sehen kann – ein gutes Buch erklärt, was im Hals passiert, und schützt vor Überlastung.",
 "gral": {
  "art": "in Europa verbreitetstes Lehrsystem für Gesang aller Stilrichtungen",
  "produkt": "Complete Vocal Technique",
  "hersteller": "Cathrine Sadolin",
  "jahr": "2008 (Ausgabe Shout Publications; frühere Fassungen aus Wissen)",
  "sprache_original": "Dänisch/Englisch",
  "deutsche_ausgabe": "auch auf Deutsch erschienen (eine von sieben Sprachen); Ausgabe/Übersetzer nicht geprüft",
  "preis_ca_eur": 50,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Die dänische Sängerin und Stimmforscherin Sadolin ordnet alle Klänge – vom leisen Pop-Hauch bis zum Rock-Schrei – in vier ‚Modi‘ und erklärt, wie man sie gesund erzeugt. Dazu kommen Hörbeispiele und Übungen. Ihr Institut in Kopenhagen hat Hunderte Lehrkräfte ausgebildet; die Methode wird auch in der Stimmtherapie untersucht.",
  "einzigartig": {
   "was_nur_er_kann": "Ein einziges System für Klassik, Pop, Rock und Musical, das auch ‚unschöne‘ Effekte wie Verzerrung gesund erklärt.",
   "gegenueber": "Klassische Gesangsbücher (Miller) behandeln Pop- und Rockklänge kaum.",
   "beleg": "Wikipedia ‚Complete Vocal Institute‘: Buch ‚Complete Vocal Technique‘ (Shout Publications, Kopenhagen 2008), in sieben Sprachen inkl. Deutsch; 528 autorisierte Lehrkräfte, Absolventen aus über 30 Ländern."
  },
  "links": links("Complete Vocal Technique", "Sadolin")
 },
 "fach_standardwerk": {
  "art": "Standardwerk der klassischen Gesangspädagogik",
  "produkt": "The Structure of Singing – System and Art in Vocal Technique",
  "hersteller": "Richard Miller",
  "jahr": 1986,
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgabe nicht belegt",
  "preis_ca_eur": 60,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Miller, Gesangsprofessor am Oberlin-Konservatorium und international gefragter Lehrer, erklärt Atmung, Stütze, Resonanz, Registerausgleich und Vokale auf Grundlage der Stimmphysiologie. Das Buch ist im Gesangsstudium vieler Länder Pflichtlektüre und eher für Lehrende und Fortgeschrittene geschrieben.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Stimmwissenschaft und klassische Gesangstradition zu einem durchdachten System.",
   "gegenueber": "CVT ist stilübergreifend und praktischer; Miller tiefer in der klassischen Technik.",
   "beleg": "Wikipedia ‚Richard Miller (singer)‘: Schirmer Books 1986; Meisterkurse in vielen Ländern, Auszeichnungen der Voice Foundation (2006). Verbreitung im Studium: aus Wissen."
  },
  "links": links("The Structure of Singing", "Richard Miller")
 },
 "preis_leistung": {
  "produkt": "Meine Gesangskunst (englisch: How to Sing)",
  "hersteller": "Lilli Lehmann",
  "preis_ca_eur": 0,
  "preis_hinweis": "gemeinfrei (Lehmann starb 1929, Übersetzer Richard Aldrich 1937); englische Fassung kostenlos bei Project Gutenberg",
  "warum": "Eine der großen Sopranistinnen um 1900 beschreibt ihre Technik aus eigener Erfahrung: Atem, Sitz der Töne, Vokale, Pflege der Stimme. Manche Erklärungen sind nach heutigem Wissen bildhaft statt anatomisch richtig, aber die praktischen Hinweise lesen Sängerinnen und Sänger bis heute – und das kostenlos.",
  "einzigartig": {
   "was_nur_er_kann": "Gesangstechnik aus erster Hand einer Weltstar-Sängerin der Wagner-Zeit, frei verfügbar.",
   "gegenueber": "Moderne Bücher erklären die Anatomie genauer, Lehmann das Gefühl beim Singen.",
   "beleg": "Wikipedia ‚Lilli Lehmann‘: ‚Meine Gesangskunst‘ Berlin 1902; ‚How to Sing‘ (Übersetzung Richard Aldrich), Project Gutenberg Nr. 19116."
  },
  "gemeinfrei": True,
  "kostenlos_lesen_url": "https://www.gutenberg.org/ebooks/19116",
  "kostenlos_hinweis": "Englische Fassung; Link aus Wikipedia übernommen, bei der Recherche nicht direkt abrufbar.",
  "links": [frei("Project Gutenberg (englisch, kostenlos)", "https://www.gutenberg.org/ebooks/19116")] + links("Meine Gesangskunst", "Lilli Lehmann"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/7/72/Lilli_Lehmann.jpg",
               "https://commons.wikimedia.org/wiki/File:Lilli_Lehmann.jpg", "unbekannt", "Public domain")
 },
 "geheimtipp": {
  "produkt": "Singen – Die physische Natur des Stimmorgans",
  "hersteller": "Frederick Husler und Yvonne Rodd-Marling",
  "jahr": "1965 (aus Wissen)",
  "deutsche_ausgabe": "deutsche Ausgabe bei Schott (aus Wissen, nicht geprüft)",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Ein schmales Buch, das die Muskeln rund um den Kehlkopf als ‚Aufhängung‘ der Stimme beschreibt und zeigt, wie man verspannte oder brachliegende Teile gezielt anspricht. Unter Gesangslehrern geschätzt, bei Laien kaum bekannt.",
  "einzigartig": {
   "was_nur_er_kann": "Erklärt Stimmprobleme über die Muskulatur und gibt Wege, sie zu ‚wecken‘.",
   "gegenueber": "CVT ordnet Klänge, Husler erklärt den Körper dahinter.",
   "beleg": "aus Wissen (bei der Recherche nicht mit Quelle belegt)"
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: schwer, aber danach versteht man die eigene Stimme anders. (sinngemäß aus Wissen)",
  "links": links("Husler Rodd-Marling Singen", "", "Husler Singen")
 },
 "alternativen": [
  {"produkt": "Traité complet de l'art du chant", "hersteller": "Manuel García (Sohn), 1840/1847", "wofuer": "historisch: Lehrwerk des Mannes, der 1854 das Kehlkopfspiegeln erfand; gemeinfrei"}
 ],
 "fuer_wen": "Einsteiger (CVT, Lehmann) bis Gesangslehrende (Miller, Husler)",
 "lesezeit_ca_h": 8,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei sind Lilli Lehmann (1902) und Manuel García (1840/1847).",
 "worauf_achten": ["Bei Heiserkeit, die länger als zwei bis drei Wochen anhält, zum HNO-Arzt oder zur Phoniatrie – kein Buch ersetzt das (aus Wissen)."],
 "vermeiden": ["Methoden, die ‚Pressen‘ oder Schmerzen beim Singen als normal darstellen"],
 "quellen": [
  wp("en", "Complete_Vocal_Institute"),
  wp("en", "Richard_Miller_(singer)"),
  wp("en", "Lilli_Lehmann"),
  q("Project Gutenberg: How to Sing (Lilli Lehmann, Nr. 19116)", "https://www.gutenberg.org/ebooks/19116", "volltext"),
  wp("en", "Manuel_García_(baritone)")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutsche CVT-Ausgabe (Jahr, Preis); Geheimtipp Husler/Rodd-Marling belegen; deutscher Volltext ‚Meine Gesangskunst‘"
})

# ---------------------------------------------------------------- Musikproduktion
K.append({
 "id": "musikproduktion-mischen-mastering",
 "name": "Musikproduktion, Mischen und Mastering",
 "warum_wichtig": "Heute kann jeder zu Hause aufnehmen – ob es professionell klingt, entscheidet das Wissen über Pegel, Frequenzen und Raum, nicht die Ausrüstung.",
 "gral": {
  "art": "am weitesten verbreitetes Mischbuch",
  "produkt": "The Mixing Engineer's Handbook",
  "hersteller": "Bobby Owsinski",
  "jahr": "1999 (6. Auflage 2025)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft",
  "preis_ca_eur": 40,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Owsinski erklärt die Bausteine einer Mischung – Balance, Panorama, Frequenzen, Dynamik, Raum, Spannung – und lässt in Interviews bekannte Mischtonmeister erzählen, wie sie arbeiten. Seit über 25 Jahren wird das Buch laufend aktualisiert und gilt als Einstiegsklassiker. Er schrieb passend dazu Handbücher für Aufnahme und Mastering.",
  "einzigartig": {
   "was_nur_er_kann": "Ein klares Grundmodell der Mischung plus Einblick in die Arbeitsweise vieler Profis.",
   "gegenueber": "Dickreiters Handbuch erklärt die Technik wissenschaftlich, Owsinski das Handwerk.",
   "beleg": "Wikipedia ‚Bobby Owsinski‘: über 20 Bücher; The Mixing Engineer's Handbook 6. Auflage 2025 (1. Auflage 1999), Mastering Engineer's Handbook 5. Auflage 2024."
  },
  "links": links("Mixing Engineer's Handbook", "Owsinski", "Mixing Engineer's Handbook")
 },
 "fach_standardwerk": {
  "art": "deutsches Standardwerk der Tonstudiotechnik",
  "produkt": "Handbuch der Tonstudiotechnik",
  "hersteller": "Michael Dickreiter u. a.",
  "jahr": "Ausgabe 2014 in zwei Bänden (frühere Auflagen aus Wissen)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "De Gruyter, Berlin/Boston 2014, 2 Bände.",
  "preis_ca_eur": 150,
  "preis_hinweis": "Schätzung, nicht geprüft; in Hochschulbibliotheken oft als E-Book",
  "warum": "Das Nachschlagewerk für Tonstudios, Rundfunk und Medienberufe: Akustik, Mikrofone, Mischpulte, digitale Signalverarbeitung, Aufnahmeverfahren, Messtechnik. Dickreiter ist Tonmeister und bildete Rundfunkmitarbeiter aus. Für Hobbyproduzenten sehr tief, für alle, die es genau wissen wollen, ideal.",
  "einzigartig": {
   "was_nur_er_kann": "Die gesamte Tonstudiotechnik fachlich korrekt auf Deutsch, mit englischen Fachbegriffen.",
   "gegenueber": "Praxisbücher erklären Kniffe, Dickreiter die Physik dahinter.",
   "beleg": "Wikipedia ‚Michael Dickreiter‘: ‚Handbuch der Tonstudiotechnik‘, De Gruyter 2014 (Band 1 und 2), als ‚Standardwerk Tonstudiotechnik‘ bezeichnet."
  },
  "links": links("Handbuch der Tonstudiotechnik", "Dickreiter")
 },
 "preis_leistung": {
  "produkt": "Mixing Secrets for the Small Studio",
  "hersteller": "Mike Senior",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung, nicht geprüft; dazu kostenlose Übungs-Mehrspuraufnahmen auf der Website des Autors (aus Wissen)",
  "warum": "Senior, langjähriger Autor einer britischen Studio-Fachzeitschrift, schreibt genau für die Situation zu Hause: kleiner Raum, mittelmäßige Lautsprecher, wenig Geld. Er zeigt, wie man trotzdem verlässlich mischt, und stellt dazu eine große Bibliothek frei herunterladbarer Mehrspuraufnahmen zum Üben bereit – das macht das Buch besonders ergiebig.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Mischkurs mit echtem Übungsmaterial für das Heimstudio.",
   "gegenueber": "Owsinski beschreibt, wie Profis in großen Studios arbeiten; Senior, wie man es ohne sie schafft.",
   "beleg": "aus Wissen (bei der Recherche nicht mit Quelle belegt)"
  },
  "links": links("Mixing Secrets", "Mike Senior")
 },
 "geheimtipp": {
  "produkt": "Mastering Audio – The Art and the Science",
  "hersteller": "Bob Katz",
  "jahr": "2002 (aus Wissen; 2. Auflage 2007)",
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft",
  "preis_ca_eur": 50,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Katz hat Grammy-prämierte Alben gemastert und erklärt Lautheit, Dynamik, Dithering, Abhörpegel und die Frage, warum ‚lauter‘ nicht ‚besser‘ ist. Er entwickelte dafür das K-System zur Pegelmessung. Unter Hobbyproduzenten, die Mastering meist nur aus Videos kennen, weniger bekannt, unter Profis ein Standard.",
  "einzigartig": {
   "was_nur_er_kann": "Die Wissenschaft des letzten Schritts vor der Veröffentlichung, verständlich und ohne Mythen.",
   "gegenueber": "Mischbücher hören dort auf, wo Katz anfängt.",
   "beleg": "Wikipedia ‚Bob Katz‘: Buch laut Sound On Sound von manchen als ‚definitive work on mastering‘ angesehen; K-System; mehrere Grammy-Alben gemastert."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: danach dreht man den Limiter zurück und die Musik klingt besser. (sinngemäß aus Wissen)",
  "links": links("Mastering Audio", "Bob Katz")
 },
 "alternativen": [
  {"produkt": "The Mastering Engineer's Handbook", "hersteller": "Bobby Owsinski (5. Auflage 2024)", "wofuer": "leichterer Einstieg ins Mastering"},
  {"produkt": "The Recording Engineer's Handbook", "hersteller": "Bobby Owsinski (5. Auflage 2023)", "wofuer": "Mikrofonierung und Aufnahme"}
 ],
 "fuer_wen": "Hobbyproduzenten (Senior, Owsinski) bis Tonmeister (Dickreiter, Katz)",
 "lesezeit_ca_h": 12,
 "gemeinfrei": False,
 "worauf_achten": ["Neue Auflagen nehmen: Technik und Lautheitsnormen der Streamingdienste ändern sich; Grundlagen wie Balance und Frequenzen bleiben."],
 "vermeiden": ["‚Preset-Bücher‘, die feste Einstellungen für jedes Instrument versprechen"],
 "quellen": [
  wp("en", "Bobby_Owsinski"),
  wp("de", "Michael_Dickreiter"),
  wp("en", "Bob_Katz"),
  q("Sound On Sound: Bob Katz – Mastering Audio (Okt. 2003)", "http://www.soundonsound.com/sos/oct03/articles/bobkatz.htm", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Mike Senior belegen (Jahr, Verlag, Übungsbibliothek); deutsche Ausgaben Owsinski/Senior; Preise"
})

# ---------------------------------------------------------------- Fotografie
K.append({
 "id": "fotografie",
 "name": "Fotografie",
 "warum_wichtig": "Jeder hat heute eine gute Kamera in der Tasche – ein starkes Bild entsteht trotzdem erst durch Licht, Bildaufbau und den richtigen Moment.",
 "gral": {
  "art": "deutsches Standard-Lehrbuch der Fotografie",
  "produkt": "Andreas Feiningers Große Fotolehre",
  "hersteller": "Andreas Feininger",
  "jahr": "Original vor 1970 (aus Wissen); Neuauflage 2001",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Neuauflage Heyne, München 2001 (ISBN 3-453-17975-7).",
  "preis_ca_eur": 10,
  "preis_hinweis": "meist gebraucht, oft für wenige Euro (nicht geprüft)",
  "warum": "Feininger, Sohn des Bauhaus-Malers Lyonel Feininger und berühmt für seine New-York-Bilder, schrieb über 50 Lehrbücher und Bildbände. Die Große Fotolehre erklärt Licht, Schärfe, Perspektive, Bildaufbau und das ‚fotografische Sehen‘ so gründlich, dass sie an Fotoschulen zum Standard wurde. Die Technikteile stammen aus der Filmzeit, die Gestaltungslehre ist zeitlos.",
  "einzigartig": {
   "was_nur_er_kann": "Ein großer Fotograf erklärt Sehen und Gestalten systematisch, nicht nur Kameraknöpfe.",
   "gegenueber": "Moderne Digital-Fotoschulen sind aktueller bei der Technik, aber selten so tief bei der Bildsprache.",
   "beleg": "Wikipedia ‚Andreas Feininger‘: Lehrbücher wurden zu Standardwerken an fotografischen Hochschulen; über 50 Bücher; Große Fotolehre Neuauflage Heyne 2001."
  },
  "links": links("Feiningers Große Fotolehre", "Andreas Feininger", "Feininger Große Fotolehre")
 },
 "fach_standardwerk": {
  "art": "klassische Lehrbuchreihe zur Belichtung (Zonensystem)",
  "produkt": "The Camera / The Negative / The Print",
  "hersteller": "Ansel Adams",
  "jahr": "1980–1983 (Neufassung der Basic Photo Books von 1948–1950)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgaben ‚Die Kamera‘, ‚Das Negativ‘, ‚Das Positiv‘ (aus Wissen; Verlag nicht geprüft)",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung pro Band, gebraucht; nicht geprüft",
  "warum": "Der Landschaftsfotograf Adams entwickelte mit Fred Archer das Zonensystem: Man plant schon bei der Aufnahme, welche Helligkeit welcher Bildteil am Ende haben soll. Die drei Bände sind das gründlichste Werk über Belichtung und Tonwerte, das es gibt – und das Prinzip gilt auch für Digitalkameras und Bildbearbeitung.",
  "einzigartig": {
   "was_nur_er_kann": "Belichtung als planbares Handwerk statt als Glückssache.",
   "gegenueber": "Feininger behandelt Gestaltung breiter, Adams die Tonwertkontrolle tiefer.",
   "beleg": "Wikipedia ‚Ansel Adams‘: Zonensystem mit Fred Archer; ‚The Negative‘ (Little, Brown 1981); Basic Photo Books 1948–1950."
  },
  "links": links("Ansel Adams Das Negativ", "", "Ansel Adams Negativ")
 },
 "preis_leistung": {
  "produkt": "Feiningers Kompositionskurs der Fotografie",
  "hersteller": "Andreas Feininger",
  "preis_ca_eur": 5,
  "preis_hinweis": "nur gebraucht, oft für wenige Euro (nicht geprüft)",
  "warum": "Der dünnere Begleitband konzentriert sich ganz auf den Bildaufbau: Linien, Flächen, Kontraste, Gleichgewicht, Spannung. Weil Komposition nicht von der Kameratechnik abhängt, ist das alte Buch heute noch genauso brauchbar und gebraucht fast geschenkt.",
  "einzigartig": {
   "was_nur_er_kann": "Bildgestaltung pur vom Standardautor, für den Preis eines Kaffees.",
   "gegenueber": "Die Große Fotolehre ist umfassender, der Kompositionskurs fokussierter.",
   "beleg": "Wikipedia ‚Andreas Feininger‘ (Werkliste: ‚Feiningers Kompositionskurs der Fotografie‘, Econ 1974)."
  },
  "links": links("Feiningers Kompositionskurs der Fotografie", "", "Feininger Kompositionskurs")
 },
 "geheimtipp": {
  "produkt": "Das Foto – Bildaufbau und Farbdesign",
  "hersteller": "Harald Mante",
  "jahr": "2000 (2. Auflage 2007); Vorgänger ‚Bildaufbau‘ 1969",
  "deutsche_ausgabe": "Verlag Photographie, Gilching (ISBN 978-3-933131-94-2).",
  "preis_ca_eur": 40,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Der Fotograf und Hochschullehrer Mante überträgt die Gestaltungslehre des Bauhauses – Kandinsky, Klee, Itten – auf die Fotografie: Punkt, Linie, Fläche, Farbkontraste. Seine Bücher wurden in mehrere Sprachen lizenziert, sind beim breiten Publikum aber kaum bekannt.",
  "einzigartig": {
   "was_nur_er_kann": "Farbe als bewusstes Gestaltungsmittel in der Fotografie – systematisch wie in einer Kunsthochschule.",
   "gegenueber": "Feininger arbeitet stark in Schwarz-Weiß-Denken; Mante macht die Farbe zum Thema.",
   "beleg": "Wikipedia ‚Harald Mante‘: Bauhaus-Grundlagen auf die Fotografie übertragen; ‚Das Foto‘ 2000/2007, nominiert für den Deutschen Fotobuchpreis 2008; ‚Bildaufbau‘ (1969) mit Lizenzen in fünf Sprachen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: nach Mante sieht man Farben im Sucher als Formen. (sinngemäß aus Wissen)",
  "links": links("Das Foto Bildaufbau und Farbdesign", "Harald Mante", "Mante Das Foto")
 },
 "alternativen": [
  {"produkt": "The Photographer's Eye", "hersteller": "Michael Freeman", "wofuer": "moderne Bildgestaltung für Digitalfotografie (deutscher Titel ‚Der fotografische Blick‘ aus Wissen)"},
  {"produkt": "Understanding Exposure", "hersteller": "Bryan Peterson", "wofuer": "Belichtung leicht verständlich mit vielen Beispielen (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Feininger) bis Fortgeschrittene (Adams, Mante)",
 "lesezeit_ca_h": 12,
 "gemeinfrei": False,
 "worauf_achten": ["Bei älteren Lehrbüchern die Kapitel zu Film und Dunkelkammer überspringen; Licht, Bildaufbau und Belichtung gelten unverändert."],
 "vermeiden": ["Kaufberatungen für Kameras als Lehrbuch – sie veralten in einem Jahr"],
 "quellen": [
  wp("de", "Andreas_Feininger"),
  wp("en", "Ansel_Adams"),
  wp("de", "Harald_Mante"),
  wp("en", "Michael_Freeman_(photographer)")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Erstausgabe Große Fotolehre; deutsche Adams-Ausgaben; Lieferbarkeit Mante"
})

# ---------------------------------------------------------------- Gestaltung
K.append({
 "id": "gestaltung-design",
 "name": "Gestaltung und Design",
 "warum_wichtig": "Gute Gestaltung macht Dinge verständlich und schön – vom Plakat über die Präsentation bis zur Türklinke.",
 "gral": {
  "art": "meistzitiertes Buch über Gestaltung für Menschen",
  "produkt": "The Design of Everyday Things",
  "hersteller": "Donald (Don) Norman",
  "jahr": "1988 (als ‚The Psychology of Everyday Things‘; überarbeitet 2013)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgaben existieren (aus Wissen; Titel/Verlag nicht geprüft)",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Der Kognitionswissenschaftler Norman erklärt, warum wir an Türen ziehen, die man drücken muss, und Herdplatten verwechseln: Nicht der Mensch ist schuld, sondern das Design. Er führt Begriffe wie Affordance, Signifikanten, Rückmeldung und Fehlertoleranz ein, die heute jede Designausbildung prägen – von Möbeln bis zu Apps.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt bei, Gestaltung mit den Augen der Nutzer zu prüfen – für jedes Fach anwendbar.",
   "gegenueber": "Grafikdesign-Bücher (Bringhurst, Albers) behandeln Schrift und Farbe; Norman die Bedienbarkeit.",
   "beleg": "Wikipedia ‚The Design of Everyday Things‘: Bestseller, 1988 erschienen, 2013 überarbeitet und um ‚Signifier‘ erweitert."
  },
  "links": links("The Design of Everyday Things", "Don Norman")
 },
 "fach_standardwerk": {
  "art": "Standardwerk der Typografie",
  "produkt": "The Elements of Typographic Style",
  "hersteller": "Robert Bringhurst",
  "jahr": "1992 (Version 4.0 2012)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Bringhurst, Typograf und Dichter, beschreibt Satzspiegel, Zeilenabstand, Schriftwahl, Satzzeichen und die Geschichte der Schriften mit großer Genauigkeit und Schönheit. Wer Texte setzt – für Bücher, Webseiten oder Präsentationen – findet hier die Regeln, die gute Lesbarkeit ausmachen.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Nachschlagewerk, auf das sich Schriftgestalter weltweit berufen.",
   "gegenueber": "Kurze Typo-Ratgeber geben Faustregeln, Bringhurst die Begründungen.",
   "beleg": "Wikipedia ‚The Elements of Typographic Style‘: Hermann Zapf wünschte es sich als ‚Bibel der Typografen‘; Hoefler und Frere-Jones nennen es das beste Buch, das je über Typografie geschrieben wurde."
  },
  "links": links("The Elements of Typographic Style", "Bringhurst")
 },
 "preis_leistung": {
  "produkt": "The Non-Designer's Design Book",
  "hersteller": "Robin Williams",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung, nicht geprüft; ältere Auflagen gebraucht günstig",
  "warum": "Ein dünnes Buch für alle, die gestalten müssen, ohne es gelernt zu haben: Es erklärt vier Grundprinzipien – Nähe, Ausrichtung, Wiederholung, Kontrast – und zeigt an Vorher-nachher-Beispielen, wie aus einem holprigen Flyer ein klarer wird. In einem Nachmittag gelesen, sofort anwendbar.",
  "einzigartig": {
   "was_nur_er_kann": "Der schnellste Weg von ‚sieht irgendwie falsch aus‘ zu ‚wirkt professionell‘.",
   "gegenueber": "Bringhurst ist für Profis, Williams für alle anderen.",
   "beleg": "aus Wissen (bei der Recherche nicht mit Quelle belegt)"
  },
  "links": links("The Non-Designer's Design Book", "Robin Williams", "Non-Designer's Design Book")
 },
 "geheimtipp": {
  "produkt": "Interaction of Color",
  "hersteller": "Josef Albers",
  "jahr": 1963,
  "deutsche_ausgabe": "deutsche Ausgabe ‚Interaction of Color. Grundlegung einer Didaktik des Sehens‘ (aus Wissen; Verlag nicht geprüft)",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung für die Taschenbuchausgabe; es gibt auch eine App",
  "warum": "Der Bauhaus-Lehrer Albers zeigt mit Übungen, dass Farbe ‚fast nie so gesehen wird, wie sie wirklich ist‘: Dasselbe Grau wirkt neben Gelb ganz anders als neben Blau. Statt Theorie gibt es Experimente mit Farbpapier. Das Buch gilt als Grundlagenwerk der Farblehre und hat Generationen von Designern geprägt.",
  "einzigartig": {
   "was_nur_er_kann": "Lehrt Farbe durch eigenes Sehen und Ausprobieren statt durch Farbkreise und Formeln.",
   "gegenueber": "Klassische Farbenlehren (Goethe, Itten) ordnen Farben; Albers zeigt, wie sie einander verändern.",
   "beleg": "Wikipedia ‚Josef Albers‘: ‚Interaction of Color‘ (1963) gilt als ‚seminal work on color theory‘; Erstausgabe mit 150 Siebdrucktafeln in 2.000 Exemplaren, heute auch als App."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: nach den Übungen traut man den eigenen Augen nicht mehr – und gestaltet genau deshalb besser. (sinngemäß aus Wissen)",
  "links": links("Interaction of Color", "Josef Albers")
 },
 "alternativen": [
  {"produkt": "Thinking with Type", "hersteller": "Ellen Lupton", "wofuer": "moderne, bildreiche Einführung in die Typografie (aus Wissen)"},
  {"produkt": "Kunst der Farbe", "hersteller": "Johannes Itten", "wofuer": "die Bauhaus-Farbkontraste als Lehrbuch (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Williams, Norman) bis Gestalter (Bringhurst, Albers)",
 "lesezeit_ca_h": 9,
 "gemeinfrei": False,
 "worauf_achten": ["Albers lohnt nur in einer Ausgabe mit farbigen Tafeln oder als App – schwarz-weiß ist es sinnlos."],
 "vermeiden": ["Trend-Bücher über ‚Designs des Jahres‘ als Lehrbuch"],
 "quellen": [
  wp("en", "The_Design_of_Everyday_Things"),
  wp("en", "The_Elements_of_Typographic_Style"),
  wp("en", "Josef_Albers"),
  q("The Atlantic: When Bauhaus Met Lounge Music (S. Heller, 2015)", "https://www.theatlantic.com/entertainment/archive/2015/01/when-bauhaus-met-lounge-music/384711/", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutsche Ausgaben Norman, Bringhurst, Albers; Robin Williams belegen"
})

# ---------------------------------------------------------------- Zeichnen
K.append({
 "id": "zeichnen",
 "name": "Zeichnen lernen",
 "warum_wichtig": "Zeichnen ist vor allem genaues Sehen – das lässt sich lernen, auch wenn man glaubt, ‚kein Talent‘ zu haben.",
 "gral": {
  "art": "meistverbreitetes Zeichen-Lehrbuch",
  "produkt": "Drawing on the Right Side of the Brain",
  "hersteller": "Betty Edwards",
  "jahr": "1979 (4. Auflage)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsch als ‚Garantiert zeichnen lernen‘ (aus Wissen; Verlag nicht geprüft); in viele Sprachen übersetzt",
  "preis_ca_eur": 15,
  "preis_hinweis": "Schätzung Taschenbuch, nicht geprüft",
  "warum": "Edwards bringt Erwachsenen bei, zu zeichnen, was sie sehen, statt was sie zu wissen glauben: mit Übungen wie dem Abzeichnen eines auf dem Kopf stehenden Bildes, Konturzeichnen ohne Blick aufs Papier und dem Sehen von Zwischenräumen. Vorher-nachher-Porträts ihrer Kursteilnehmer zeigen, wie schnell das wirkt. Die Erklärung mit der ‚rechten Gehirnhälfte‘ ist nach heutiger Hirnforschung stark vereinfacht – die Übungen funktionieren trotzdem.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt auch völlige Anfänger in wenigen Wochen zu einem erkennbaren Porträt.",
   "gegenueber": "Klassische Zeichenschulen beginnen mit Formen und Perspektive; Edwards mit dem Sehen.",
   "beleg": "Wikipedia ‚Betty Edwards‘: das dominierende Buch zu seinem Thema, Standardtext an vielen Kunstschulen, u. a. ins Deutsche übersetzt. Hirnhälften-Erklärung als Vereinfachung: aus Wissen."
  },
  "links": links("Garantiert zeichnen lernen", "Betty Edwards", "Garantiert zeichnen lernen")
 },
 "fach_standardwerk": {
  "art": "Klassiker des Figurenzeichnens",
  "produkt": "Figure Drawing for All It's Worth",
  "hersteller": "Andrew Loomis",
  "jahr": "1943 (aus Wissen); Faksimile-Neuausgabe Titan Books 2011–2013",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung für die Titan-Neuausgabe, nicht geprüft",
  "warum": "Der amerikanische Illustrator Loomis erklärt den menschlichen Körper über Proportionen, einfache Grundformen und Licht, Schritt für Schritt bis zur fertigen Illustration. Seine ‚Loomis-Methode‘ für Köpfe wird bis heute in Kursen und Online-Tutorials gelehrt, und viele Comic- und Konzeptzeichner haben mit seinen Büchern angefangen.",
  "einzigartig": {
   "was_nur_er_kann": "Eine durchdachte Methode, Figuren aus dem Kopf überzeugend zu zeichnen.",
   "gegenueber": "Edwards lehrt Abzeichnen nach Sicht, Loomis Konstruieren ohne Vorlage.",
   "beleg": "Wikipedia ‚Andrew Loomis‘: bekannt für Lehrbücher und die ‚Loomis-Methode‘, Titan-Faksimiles 2011–2013, anhaltender Einfluss auf Zeichner."
  },
  "links": links("Figure Drawing for All It's Worth", "Loomis", "Loomis Figure Drawing")
 },
 "preis_leistung": {
  "produkt": "The Elements of Drawing",
  "hersteller": "John Ruskin",
  "preis_ca_eur": 0,
  "preis_hinweis": "gemeinfrei (1857), kostenlos bei Project Gutenberg (englisch)",
  "warum": "Der große viktorianische Kunstkritiker schrieb einen Zeichenkurs in Briefform für Anfänger, die er zum genauen Hinsehen erziehen wollte – Steine, Blätter, Licht und Schatten. Die Übungen sind einfach, die Gedanken über das Sehen bis heute inspirierend, und das Buch kostet nichts.",
  "einzigartig": {
   "was_nur_er_kann": "Ein kompletter, gemeinfreier Zeichenkurs mit Übungen, der das Sehen schult.",
   "gegenueber": "Edwards ist moderner und psychologischer, Ruskin poetischer und naturnäher.",
   "beleg": "Wikipedia ‚John Ruskin‘: ‚Elements of Drawing‘ (1857) entstand aus brieflichem Zeichenunterricht; Project-Gutenberg-Autorenseite Nr. 359."
  },
  "gemeinfrei": True,
  "kostenlos_lesen_url": "https://www.gutenberg.org/ebooks/author/359",
  "kostenlos_hinweis": "Autorenseite John Ruskin bei Project Gutenberg (Link aus Wikipedia-Vorlage; bei der Recherche nicht direkt abrufbar).",
  "links": [frei("Project Gutenberg (John Ruskin, kostenlos)", "https://www.gutenberg.org/ebooks/author/359")] + links("The Elements of Drawing", "Ruskin"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/0/0a/John_Ruskin_1863.jpg",
               "https://commons.wikimedia.org/wiki/File:John_Ruskin_1863.jpg", "W. & D. Downey (Foto 1863)", "Public domain")
 },
 "geheimtipp": {
  "produkt": "The Natural Way to Draw",
  "hersteller": "Kimon Nicolaïdes",
  "jahr": 1941,
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft",
  "preis_ca_eur": 20,
  "preis_hinweis": "Schätzung, nicht geprüft; in der EU vermutlich gemeinfrei (Autor starb 1938), ein freier Link wurde nicht geprüft",
  "warum": "Nicolaïdes, Lehrer an der Art Students League in New York, ordnete das Lernen als Arbeitsplan mit täglichen Übungen: Konturzeichnen, schnelle Gestenzeichnungen, Masse und Gewicht – und vor allem Zeichnen aus dem Gedächtnis. Das Buch erschien nach seinem Tod und wurde in Kunstschulen viel genutzt. Wer konsequent übt, merkt den Fortschritt.",
  "einzigartig": {
   "was_nur_er_kann": "Ein strenger Übungsplan, der Bewegung und Lebendigkeit ins Zeichnen bringt.",
   "gegenueber": "Edwards zielt auf genaues Abzeichnen, Nicolaïdes auf lebendige Bewegung.",
   "beleg": "Wikipedia ‚Kimon Nicolaïdes‘: ‚The Natural Way to Draw‘ (1941) bot eine neue Methode und war weit verbreitet; Kontur, Geste, Masse, Gedächtniszeichnen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: die Gestenzeichnungen machen Figuren endlich lebendig. (sinngemäß aus Wissen)",
  "links": links("The Natural Way to Draw", "Nicolaides"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/3/3d/Photograph_of_Kimon_Nicolaides%2C_attributed_to_Ben_Ross%2C_1930s.jpg",
               "https://commons.wikimedia.org/wiki/File:Photograph_of_Kimon_Nicolaides,_attributed_to_Ben_Ross,_1930s.jpg",
               "unbekannt (Ben Ross zugeschrieben, 1930er)", "Public domain")
 },
 "alternativen": [
  {"produkt": "Keys to Drawing", "hersteller": "Bert Dodson", "wofuer": "Übungsbuch mit 55 ‚Schlüsseln‘ für genaueres Sehen (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Edwards, Ruskin) bis Fortgeschritten (Loomis, Nicolaïdes)",
 "lesezeit_ca_h": 8,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei ist Ruskin (1857); Nicolaïdes ist in der EU wahrscheinlich gemeinfrei, in den USA möglicherweise nicht.",
 "worauf_achten": ["Zeichenbücher wirken nur mit Stift in der Hand: täglich 15 Minuten üben, alte Blätter aufheben und vergleichen."],
 "vermeiden": ["Malen-nach-Zahlen-Bücher, wenn man wirklich sehen lernen will"],
 "quellen": [
  wp("en", "Betty_Edwards"),
  wp("en", "Andrew_Loomis"),
  wp("en", "John_Ruskin"),
  wp("en", "Kimon_Nicolaïdes")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutscher Titel und Verlag Edwards; Erstjahr Loomis; freier Link Nicolaïdes und direkter Gutenberg-Link zu ‚The Elements of Drawing‘"
})
