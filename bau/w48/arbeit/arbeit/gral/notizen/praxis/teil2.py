# Teil 2: Ernaehrung, Fitness, Geld, Gewohnheiten, Erste Hilfe
from hilfe import amazon, booklooker, frei, links, q, wp, bild

K = []

# ---------------------------------------------------------------- Ernaehrung
K.append({
 "id": "ernaehrung",
 "name": "Ernährung – was die Studien wirklich sagen",
 "warum_wichtig": "Kaum ein Thema ist so voller Moden und Mythen; ein evidenzbasiertes Buch spart Geld für Wundermittel und schützt die Gesundheit.",
 "gral": {
  "art": "meistbeachtetes deutsches Ernährungs-Sachbuch der letzten Jahre",
  "produkt": "Der Ernährungskompass – Das Fazit aller wissenschaftlichen Studien zum Thema Ernährung",
  "hersteller": "Bas Kast",
  "jahr": 2018,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "C. Bertelsmann, München 2018 (ISBN 978-3-570-10319-7); später als Taschenbuch (aus Wissen).",
  "preis_ca_eur": 12,
  "preis_hinweis": "Schätzung Taschenbuch, nicht geprüft; gebraucht deutlich günstiger",
  "warum": "Der Wissenschaftsjournalist Kast hat nach einem Herzproblem drei Jahre lang Ernährungsstudien gesichtet und die Ergebnisse in verständliche Regeln übersetzt: viel Gemüse, Hülsenfrüchte, Nüsse, guter Fisch, wenig stark verarbeitete Produkte. Er erklärt, wie belastbar die jeweilige Studienlage ist, statt eine Diät zu verkaufen. Das macht das Buch zum vernünftigen Einstieg für Menschen, die keine Lust auf Ernährungsdogmen haben.",
  "einzigartig": {
   "was_nur_er_kann": "Fasst die Studienlage zu vielen Lebensmitteln auf Deutsch und ohne Diät-Versprechen zusammen.",
   "gegenueber": "Diätbücher versprechen schnelle Erfolge; offizielle DGE-Empfehlungen sind kürzer, aber trockener und ohne Begründung im Detail.",
   "beleg": "Wikipedia ‚Bas Kast‘: drei Jahre Recherche nach Angina pectoris; laut buchreport (21.03.2018) Einstieg auf Platz 4 der Spiegel-Bestsellerliste."
  },
  "links": links("Der Ernährungskompass", "Bas Kast")
 },
 "preis_leistung": {
  "produkt": "DGE-Empfehlungen ‚Gut essen und trinken‘ und DGE-Ernährungskreis",
  "hersteller": "Deutsche Gesellschaft für Ernährung (DGE)",
  "preis_ca_eur": 0,
  "preis_hinweis": "kostenlos online",
  "warum": "Die DGE gibt die offiziellen deutschen Ernährungsempfehlungen heraus, die auf wissenschaftlicher Bewertung beruhen. Seit März 2024 lösen die Empfehlungen ‚Gut essen und trinken‘ die bekannten ‚10 Regeln‘ ab. Für alle, die nur wissen wollen, was als gesichert gilt, reicht das völlig.",
  "einzigartig": {
   "was_nur_er_kann": "Der fachliche Konsens in Deutschland – kostenlos und regelmäßig aktualisiert.",
   "gegenueber": "Kast erklärt ausführlicher und persönlicher, die DGE knapper und offizieller.",
   "beleg": "Wikipedia ‚Deutsche Gesellschaft für Ernährung‘: lebensmittelbezogene Empfehlungen ‚Gut Essen und Trinken‘ seit März 2024 statt der 10 Regeln; gelten für gesunde Erwachsene von 18 bis 65 Jahren."
  },
  "kostenlos_legal_url": "https://www.dge.de/",
  "kostenlos_hinweis": "Offizielle Empfehlungen, frei zugänglich (nicht gemeinfrei im urheberrechtlichen Sinn).",
  "links": [frei("DGE (kostenlos online)", "https://www.dge.de/")]
 },
 "geheimtipp": {
  "produkt": "Ultra-Processed People",
  "hersteller": "Chris van Tulleken",
  "jahr": 2023,
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft; englisches Taschenbuch 2024 (Penguin) mit Zusatzkapitel",
  "preis_ca_eur": 14,
  "preis_hinweis": "Schätzung, englisches Taschenbuch; nicht geprüft",
  "warum": "Der britische Arzt van Tulleken beschreibt, was stark verarbeitete Lebensmittel sind, wie sie entstehen, wer daran verdient und was sie nach aktuellem Wissen mit Körper und Appetit machen. Er verbindet Studien mit einem Selbstversuch und erzählt dabei spannend. Im deutschsprachigen Raum deutlich weniger bekannt als in Großbritannien.",
  "einzigartig": {
   "was_nur_er_kann": "Erklärt die Wirtschaft hinter Fertigprodukten ebenso wie die Medizin – man liest danach Zutatenlisten anders.",
   "gegenueber": "Kast und die DGE sagen, was man essen sollte; van Tulleken erklärt, warum es so schwer ist.",
   "beleg": "Wikipedia ‚Ultra-Processed People‘: Fortnum & Mason Debut Food Book Award 2024. Seine These, dass UPF wichtiger sei als Zucker oder Bewegungsmangel, ist eine Zuspitzung des Autors."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Buch, nach dem man im Supermarkt plötzlich die Rückseite der Packung liest. (sinngemäß aus Wissen)",
  "links": links("Ultra-Processed People", "van Tulleken")
 },
 "alternativen": [
  {"produkt": "In Defense of Food", "hersteller": "Michael Pollan (2008)", "wofuer": "die berühmteste Kurzformel: ‚Iss Essen. Nicht zu viel. Vor allem Pflanzen.‘ – sechs Wochen Platz 1 der NYT-Sachbuchliste"}
 ],
 "fuer_wen": "Einsteiger",
 "lesezeit_ca_h": 9,
 "gemeinfrei": False,
 "worauf_achten": [
  "Ernährungswissenschaft entwickelt sich weiter – bei älteren Büchern einmal mit den aktuellen DGE-Empfehlungen abgleichen.",
  "Bei Krankheiten (Diabetes, Nierenleiden, Allergien) ersetzt kein Buch die ärztliche oder ernährungstherapeutische Beratung."
 ],
 "vermeiden": ["Bücher, die eine einzige Zutat zur Ursache aller Krankheiten erklären", "Ratgeber mit Produktverkauf im Anhang"],
 "quellen": [
  wp("de", "Bas_Kast"),
  q("buchreport: Bas Kast erobert Rang 4 der Spiegel-Bestsellerliste (21.03.2018)", "https://www.buchreport.de/2018/03/21/der-ernaehrungs-coach/", "presse"),
  q("Quarks: Bas Kast und sein ‚Ernährungskompass‘ (Rezension)", "https://www.quarkundso.de/bas-kast-ernaehrungskompass/", "rezension"),
  wp("de", "Deutsche_Gesellschaft_für_Ernährung"),
  wp("en", "Ultra-Processed_People"),
  wp("en", "In_Defense_of_Food")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Taschenbuchpreis Kast; deutsche Ausgabe van Tulleken"
})

# ---------------------------------------------------------------- Fitness
K.append({
 "id": "fitness-krafttraining",
 "name": "Fitness und Krafttraining",
 "warum_wichtig": "Kraft ist die Grundlage für einen gesunden Rücken, starke Knochen und Selbstständigkeit im Alter – und richtig gelernt in wenigen Stunden pro Woche zu haben.",
 "gral": {
  "art": "Standardwerk für Langhantel-Grundübungen",
  "produkt": "Starting Strength – Basic Barbell Training",
  "hersteller": "Mark Rippetoe (1. Auflage mit Lon Kilgore)",
  "jahr": "2005 (3. Auflage)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgabe nicht belegt (nicht geprüft)",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Rippetoe erklärt die fünf großen Langhantelübungen – Kniebeuge, Kreuzheben, Bankdrücken, Schulterdrücken, Umsetzen – so genau wie kein anderes Buch: Stand, Griff, Blick, Bewegungsbahn und typische Fehler. Dazu kommt ein einfacher Plan, mit dem Anfänger Woche für Woche stärker werden. Das Buch wurde in seinem eigenen Studio über Jahre erprobt und verfeinert.",
  "einzigartig": {
   "was_nur_er_kann": "Technik der Grundübungen auf Hunderten Seiten mit Begründung aus der Mechanik – man versteht, warum eine Haltung sicherer ist.",
   "gegenueber": "Studio-Broschüren zeigen nur Bilder; Weinecks Lehrbuch erklärt die Trainingslehre, aber nicht die Technik jeder Übung.",
   "beleg": "Wikipedia ‚Mark Rippetoe‘: Programm im eigenen Studio getestet, 1. Auflage 2005 mit Lon Kilgore, drei Auflagen."
  },
  "links": links("Starting Strength", "Rippetoe")
 },
 "fach_standardwerk": {
  "art": "Lehrbuch der Trainingswissenschaft",
  "produkt": "Optimales Training – Leistungsphysiologische Trainingslehre unter besonderer Berücksichtigung des Kinder- und Jugendtrainings",
  "hersteller": "Jürgen Weineck",
  "jahr": "1980er (aus Wissen); 16. Auflage 2010",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Spitta Verlag, Balingen, 16. durchgesehene Auflage 2010 (ISBN 978-3-938509-96-8).",
  "preis_ca_eur": 50,
  "preis_hinweis": "Schätzung, nicht geprüft; ältere Auflagen gebraucht günstig",
  "warum": "Das Lehrbuch erklärt Ausdauer, Kraft, Schnelligkeit, Beweglichkeit und Koordination aus Sicht der Leistungsphysiologie und zeigt, wie man Training plant. Es ist seit Jahrzehnten im Sportstudium und in Trainerausbildungen verbreitet, wie die vielen Auflagen zeigen. Für Hobbysportler sehr ausführlich, für Übungsleiter ideal.",
  "einzigartig": {
   "was_nur_er_kann": "Die gesamte Trainingslehre auf Deutsch in einem Band, inklusive Kinder- und Jugendtraining.",
   "gegenueber": "Rippetoe ist praxisnäher, aber nur für Langhanteltraining.",
   "beleg": "Wikipedia ‚Jürgen Weineck‘ (16. Auflage 2010; dazu ‚Sportbiologie‘ in 10. Auflage). Verbreitung im Studium: aus Wissen."
  },
  "links": links("Optimales Training", "Weineck")
 },
 "preis_leistung": {
  "produkt": "Fit ohne Geräte – Trainieren mit dem eigenen Körpergewicht",
  "hersteller": "Mark Lauren (mit Joshua Clark, aus Wissen)",
  "preis_ca_eur": 15,
  "preis_hinweis": "Schätzung Taschenbuch; kein Studio, keine Geräte nötig",
  "warum": "Lauren, früher Ausbilder bei Spezialeinheiten, zeigt Übungen mit dem eigenen Körpergewicht, die in jeder Wohnung gehen, mit Stufen vom Anfänger bis zum Profi und fertigen Plänen. Wer sich kein Studio leisten will, kommt damit sehr weit. Das Buch verkaufte sich weltweit über eine Million Mal, den größten Teil davon in Deutschland.",
  "einzigartig": {
   "was_nur_er_kann": "Ein komplettes Kraftprogramm für 0 € laufende Kosten.",
   "gegenueber": "Langhanteltraining baut schneller maximale Kraft auf, braucht aber Gerät und Platz.",
   "beleg": "Wikipedia ‚Mark Lauren‘: ‚You Are Your Own Gym‘ (dt. ‚Fit ohne Geräte‘), zwölf Sprachen, über eine Million verkauft, Großteil in Deutschland."
  },
  "links": links("Fit ohne Geräte", "Mark Lauren")
 },
 "geheimtipp": {
  "produkt": "Practical Programming for Strength Training",
  "hersteller": "Mark Rippetoe (mit Andy Baker, aus Wissen)",
  "jahr": "mehrere Auflagen (3. Auflage)",
  "deutsche_ausgabe": "deutsche Ausgabe nicht belegt",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Das weniger bekannte Schwesterbuch zu Starting Strength beantwortet die Frage, die nach einigen Monaten kommt: Was tun, wenn es nicht mehr jede Woche aufwärts geht? Es erklärt, wie man Training für Fortgeschrittene in Wochen- und Monatszyklen plant.",
  "einzigartig": {
   "was_nur_er_kann": "Verständliche Trainingsplanung nach der Anfängerphase, ohne Sportstudium.",
   "gegenueber": "Weineck ist wissenschaftlicher, Practical Programming direkter umsetzbar.",
   "beleg": "Wikipedia ‚Mark Rippetoe‘ (Bibliografie: Practical Programming, Auflagen 1–3). Inhalt: aus Wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Buch für den Moment, in dem das Anfängerprogramm aufhört zu wirken. (sinngemäß aus Wissen)",
  "links": links("Practical Programming for Strength Training", "Rippetoe", "Practical Programming Rippetoe")
 },
 "alternativen": [
  {"produkt": "Fit ohne Geräte für Frauen", "hersteller": "Mark Lauren", "wofuer": "Variante mit anderen Schwerpunkten (in sechs Sprachen)"},
  {"produkt": "Sportbiologie", "hersteller": "Jürgen Weineck", "wofuer": "was im Körper beim Training passiert (10. Auflage 2010)"}
 ],
 "fuer_wen": "Einsteiger (Lauren, Rippetoe) bis Trainer (Weineck)",
 "lesezeit_ca_h": 10,
 "gemeinfrei": False,
 "worauf_achten": [
  "Technik vor Gewicht: die ersten Wochen mit leichter Last üben, am besten einmal filmen oder zeigen lassen.",
  "Wer Vorerkrankungen hat (Herz, Gelenke, Bandscheibe), klärt den Einstieg vorher ärztlich ab."
 ],
 "vermeiden": ["Programme, die ‚Sixpack in 7 Tagen‘ versprechen", "Bücher, die vor allem Nahrungsergänzungsmittel verkaufen"],
 "quellen": [
  wp("en", "Mark_Rippetoe"),
  wp("de", "Jürgen_Weineck"),
  wp("de", "Mark_Lauren")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutsche Ausgabe von Starting Strength; Erstauflage Weineck; Preise"
})

# ---------------------------------------------------------------- Geld
K.append({
 "id": "geld-finanzen",
 "name": "Geld und Finanzen – Grundlagen und Altersvorsorge",
 "warum_wichtig": "Kosten, Zinseszins und Streuung entscheiden über Zehntausende Euro im Leben – wer die Grundlagen kennt, fällt nicht auf teure Produkte herein.",
 "gral": {
  "art": "Standardwerk für Privatanleger in Deutschland",
  "produkt": "Souverän investieren mit Indexfonds und ETFs",
  "hersteller": "Gerd Kommer",
  "jahr": "2002 (siebenmal neu aufgelegt, zuletzt 2025)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Campus Verlag, Frankfurt am Main (aktuelle Auflage 2025).",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung, nicht geprüft; ältere Auflagen gebraucht günstiger, aber Steuer- und Produktteile veralten",
  "warum": "Kommer erklärt mit vielen Studien, warum breit gestreute, kostengünstige Indexfonds für die meisten Privatanleger besser abschneiden als Fondsmanager, Einzelaktien-Tipps oder teure Versicherungsprodukte. Er zeigt, wie man ein einfaches Weltportfolio baut, Risiko einschätzt und Fehler vermeidet. Das Buch ist anspruchsvoll, aber das gründlichste seiner Art auf Deutsch.",
  "einzigartig": {
   "was_nur_er_kann": "Belegt jede Empfehlung mit Forschung und rechnet sie auf deutsche Verhältnisse (Steuern, Produkte) herunter.",
   "gegenueber": "US-Klassiker wie Malkiels ‚Random Walk‘ sagen Ähnliches, passen aber nicht zum deutschen Steuerrecht; Finanztip ist einfacher, aber weniger tief.",
   "beleg": "Wikipedia ‚Gerd Kommer‘: über 150.000 verkauft, sieben Neuauflagen (zuletzt 2025), Deutscher Finanzbuchpreis 2016."
  },
  "links": links("Souverän investieren mit Indexfonds und ETFs", "Kommer")
 },
 "fach_standardwerk": {
  "art": "Klassiker der Anlage-Philosophie",
  "produkt": "The Intelligent Investor",
  "hersteller": "Benjamin Graham (kommentierte Ausgabe von Jason Zweig)",
  "jahr": "1949 (überarbeitet 1973; kommentiert 2003)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgabe ‚Intelligent investieren‘ (aus Wissen; Verlag nicht geprüft)",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Graham, der ‚Vater des Value Investing‘, unterscheidet streng zwischen Investieren und Spekulieren und erfand das Bild vom launischen ‚Mr. Market‘, der täglich Preise ausruft, die man annehmen oder ignorieren darf. Seine Lehre von Sicherheitsmarge und Gelassenheit prägt Anleger seit 75 Jahren. Wer Einzelaktien kaufen will, sollte ihn gelesen haben.",
  "einzigartig": {
   "was_nur_er_kann": "Vermittelt die Haltung eines Anlegers – Disziplin statt Börsenstimmung – besser als jedes Zahlenbuch.",
   "gegenueber": "Kommer rät für die meisten zu Indexfonds; Graham erklärt, worauf es ankommt, wenn man doch selbst auswählt.",
   "beleg": "Wikipedia ‚The Intelligent Investor‘: Warren Buffett nennt es ‚das mit Abstand beste Buch über das Investieren‘; Neuausgabe mit Kommentaren von Jason Zweig 2003."
  },
  "links": links("Intelligent investieren", "Benjamin Graham", "Intelligent Investor Graham")
 },
 "preis_leistung": {
  "produkt": "Finanztip-Ratgeber (online) und ‚Finanzen ganz einfach‘",
  "hersteller": "Finanztip (gemeinnützige Finanztip Stiftung); Buch von Chefredakteur Saidi Sulilatu",
  "preis_ca_eur": 0,
  "preis_hinweis": "Ratgeber online 0 €; Buch (Droemer Knaur 2025) Preis nicht geprüft",
  "warum": "Finanztip erklärt Konto, Versicherungen, Altersvorsorge und Geldanlage kostenlos, werbefrei im Sinne einer gemeinnützigen Stiftung und laufend aktualisiert – auch die neuen Regeln zur geförderten Altersvorsorge. Wer lieber ein Buch in der Hand hat: ‚Finanzen ganz einfach‘ von Chefredakteur Sulilatu stand eine Woche nach Erscheinen auf Platz 1 der Spiegel-Bestsellerliste.",
  "einzigartig": {
   "was_nur_er_kann": "Aktuell zum Stand der Gesetze – Bücher veralten bei Steuern und Förderung schnell.",
   "gegenueber": "Kommer ist gründlicher bei der Geldanlage, Finanztip breiter für den ganzen Haushalt.",
   "beleg": "Wikipedia ‚Finanztip‘: Tochter der gemeinnützigen Finanztip Stiftung, Artikel kostenlos; Buch ‚Finanzen ganz einfach‘ (3.11.2025) eine Woche später Platz 1 der Spiegel-Bestsellerliste Sachbuch."
  },
  "kostenlos_legal_url": "https://www.finanztip.de/",
  "kostenlos_hinweis": "Kostenlos lesbar, aber urheberrechtlich geschützt (nicht gemeinfrei).",
  "links": [frei("Finanztip (kostenlos online)", "https://www.finanztip.de/")] + links("Finanzen ganz einfach", "Sulilatu")
 },
 "geheimtipp": {
  "produkt": "Genial einfach investieren",
  "hersteller": "Martin Weber (Finanzprofessor, Universität Mannheim)",
  "jahr": "2007 (aus Wissen)",
  "deutsche_ausgabe": "Campus Verlag (aus Wissen)",
  "preis_ca_eur": 20,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Ein dünnes, nüchternes Buch eines Forschers für Verhaltensökonomie: Es erklärt, warum unser Bauchgefühl beim Anlegen fast immer teuer ist und wie eine einfache, breit gestreute Strategie diese Fallen umgeht. Weniger bekannt als die großen Bestseller, aber in wenigen Stunden gelesen.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Forschung zu Anlegerfehlern mit einer Strategie, die in ein paar Sätze passt.",
   "gegenueber": "Kommer ist umfassender, Weber kürzer und psychologischer.",
   "beleg": "aus Wissen (bei der Recherche nicht mit Quelle belegt)"
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Buch, das man Freunden schenkt, die ‚mit Geldanlage nichts zu tun haben wollen‘. (sinngemäß aus Wissen)",
  "links": links("Genial einfach investieren", "Martin Weber")
 },
 "alternativen": [
  {"produkt": "A Random Walk Down Wall Street", "hersteller": "Burton G. Malkiel", "wofuer": "der US-Klassiker für Indexfonds (1973, 13. Auflage 2023)"},
  {"produkt": "The Psychology of Money", "hersteller": "Morgan Housel (2020)", "wofuer": "warum Verhalten beim Geld wichtiger ist als Wissen – kurze Kapitel mit Geschichten"},
  {"produkt": "Mit ETFs Ihren Lebensstandard und Ihre Vermögensziele sichern", "hersteller": "Gerd Kommer (Campus 2020)", "wofuer": "Kommers Buch speziell zur Altersvorsorge und Entnahme"}
 ],
 "fuer_wen": "Einsteiger (Finanztip, Weber) bis Fortgeschritten (Kommer, Graham)",
 "lesezeit_ca_h": 14,
 "gemeinfrei": False,
 "worauf_achten": [
  "Steuer- und Förderregeln ändern sich: In Deutschland wird die geförderte Altersvorsorge neu geregelt (Altersvorsorgedepot); Bücher von vor 2026 kennen das noch nicht.",
  "Immer die neueste Auflage nehmen, wenn es um Produkte und Steuern geht; die Grundprinzipien (Kosten, Streuung, Geduld) veralten nicht."
 ],
 "vermeiden": ["Bücher, deren Autor eigene Kurse, Börsenbriefe oder Produkte verkauft", "‚Reich in 30 Tagen‘-Versprechen"],
 "quellen": [
  wp("de", "Gerd_Kommer"),
  wp("en", "The_Intelligent_Investor"),
  wp("en", "Benjamin_Graham"),
  wp("de", "Finanztip"),
  q("Droemer Knaur: Saidi Sulilatu, Finanzen ganz einfach", "https://www.droemer-knaur.de/buch/saidi-sulilatu-finanzen-ganz-einfach-9783426563014", "verlag"),
  wp("en", "Burton_Malkiel"),
  wp("en", "The_Psychology_of_Money")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Geheimtipp Weber (Jahr, Verlag, Lieferbarkeit); deutsche Graham-Ausgabe; Preise"
})

# ---------------------------------------------------------------- Gewohnheiten
K.append({
 "id": "gewohnheiten-selbstmanagement",
 "name": "Gewohnheiten und Selbstmanagement",
 "warum_wichtig": "Was wir täglich tun, entscheidet mehr über Gesundheit, Geld und Zufriedenheit als große Vorsätze.",
 "gral": {
  "art": "meistverkauftes Gewohnheitsbuch",
  "produkt": "Atomic Habits",
  "hersteller": "James Clear",
  "jahr": 2018,
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsch als ‚Die 1%-Methode‘ (aus Wissen; Verlag nicht geprüft)",
  "preis_ca_eur": 12,
  "preis_hinweis": "Schätzung Taschenbuch, nicht geprüft",
  "warum": "Clear zeigt, dass man Gewohnheiten nicht mit Willenskraft, sondern mit Gestaltung ändert: Auslöser sichtbar machen, die neue Handlung winzig klein beginnen, Belohnung sofort spüren, schlechte Gewohnheiten unbequem machen. ‚Jeden Tag ein Prozent besser‘ ist das Leitbild. Das Buch ist kurz, praktisch und voller Beispiele.",
  "einzigartig": {
   "was_nur_er_kann": "Macht aus der Forschung zur Gewohnheitsbildung eine Werkzeugkiste mit vier einfachen Regeln.",
   "gegenueber": "Duhigg (‚Die Macht der Gewohnheit‘) erzählt die Forschung spannender, Clear ist umsetzbarer.",
   "beleg": "Wikipedia ‚Atomic Habits‘: bis Februar 2024 fast 20 Millionen verkauft, 260 Wochen auf der NYT-Bestsellerliste."
  },
  "links": links("Die 1%-Methode", "James Clear", "Die 1%-Methode")
 },
 "fach_standardwerk": {
  "art": "Standard-System der Selbstorganisation",
  "produkt": "Getting Things Done",
  "hersteller": "David Allen",
  "jahr": "2001 (überarbeitet 2015)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsch als ‚Wie ich die Dinge geregelt kriege‘ (aus Wissen; Verlag nicht geprüft)",
  "preis_ca_eur": 13,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Allens Grundidee: Der Kopf ist zum Denken da, nicht zum Merken. Alles, was einen beschäftigt, wird erfasst, geklärt, geordnet und regelmäßig überprüft, bis nur noch der nächste konkrete Schritt übrig bleibt. Das System gilt als das einflussreichste Modell der persönlichen Arbeitsorganisation und funktioniert mit Papier wie mit jeder App.",
  "einzigartig": {
   "was_nur_er_kann": "Ein vollständiges, erprobtes Ablagesystem für Aufgaben, das den Kopf freimacht.",
   "gegenueber": "Clear arbeitet an Gewohnheiten, Allen an der Organisation von Aufgaben und Projekten.",
   "beleg": "Wikipedia ‚Getting Things Done‘ (erstmals 2001, überarbeitete Ausgabe 2015; Stufen erfassen, klären, ordnen, reflektieren, erledigen)."
  },
  "links": links("Wie ich die Dinge geregelt kriege", "David Allen")
 },
 "preis_leistung": {
  "produkt": "Von der Kürze des Lebens (De brevitate vitae)",
  "hersteller": "Seneca",
  "preis_ca_eur": 0,
  "preis_hinweis": "gemeinfreie Übersetzung von Otto Apelt (1923) kostenlos; zweisprachige Reclam-Ausgabe (Marion Giebel) ca. 5 € (Schätzung)",
  "warum": "Der römische Philosoph schrieb um 49 n. Chr. einen kurzen Brief darüber, dass das Leben nicht zu kurz ist, sondern dass wir es durch Aufschieben, Ehrgeiz und Beschäftigtsein verschwenden. Der Text ist in einer Stunde gelesen und erstaunlich modern. Kein Zeitmanagement-Ratgeber ist billiger oder älter.",
  "einzigartig": {
   "was_nur_er_kann": "Die Ur-Version aller Zeitmanagement-Bücher – 2.000 Jahre alt und kostenlos.",
   "gegenueber": "Burkemans ‚4000 Wochen‘ greift dieselbe Einsicht für die Gegenwart auf.",
   "beleg": "Wikipedia ‚De brevitate vitae‘: Entstehung um 49 n. Chr.; Ausgaben Reclam (Giebel) und Meiner 1923 (Übersetzer Otto Apelt) mit Internet-Archive-Link."
  },
  "gemeinfrei": True,
  "kostenlos_lesen_url": "https://archive.org/details/von-der-kuerze-des-lebens-seneca",
  "kostenlos_hinweis": "Übersetzung Otto Apelt (gestorben 1932) – gemeinfrei; Link aus Wikipedia übernommen, bei der Recherche nicht direkt abrufbar.",
  "links": [frei("Internet Archive (Übersetzung Apelt 1923, kostenlos)", "https://archive.org/details/von-der-kuerze-des-lebens-seneca")] + links("Von der Kürze des Lebens", "Seneca Reclam", "Von der Kürze des Lebens"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/4/44/Duble_herma_of_Socrates_and_Seneca_Antikensammlung_Berlin_07.jpg",
               "https://commons.wikimedia.org/wiki/File:Duble_herma_of_Socrates_and_Seneca_Antikensammlung_Berlin_07.jpg",
               "Calidius (Foto der Doppelherme Sokrates/Seneca, Antikensammlung Berlin)", "CC BY-SA 3.0")
 },
 "geheimtipp": {
  "produkt": "Four Thousand Weeks – Time Management for Mortals",
  "hersteller": "Oliver Burkeman",
  "jahr": 2021,
  "deutsche_ausgabe": "deutsch als ‚4000 Wochen‘ (aus Wissen; Verlag nicht geprüft)",
  "preis_ca_eur": 14,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Ein Anti-Ratgeber: Bei 80 Lebensjahren hat man rund 4.000 Wochen – man wird nie alles schaffen. Burkeman zeigt, warum Effizienz-Tricks oft nur mehr Arbeit erzeugen, und wie es entlastet, bewusst auszuwählen und den Rest loszulassen. Ideal für alle, die von Produktivitätsbüchern eher gestresst werden.",
  "einzigartig": {
   "was_nur_er_kann": "Nimmt den Druck aus dem Selbstmanagement, statt ihn zu erhöhen.",
   "gegenueber": "Clear und Allen helfen, mehr zu schaffen; Burkeman hilft zu entscheiden, was gar nicht sein muss.",
   "beleg": "Wikipedia ‚Four Thousand Weeks‘: NYT-Bestseller; Titel nach der Rechnung von rund 4.000 Wochen bei 80 Jahren."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das erste Zeitmanagement-Buch, nach dem man sich ruhiger statt getriebener fühlt. (sinngemäß aus Wissen)",
  "links": links("4000 Wochen", "Oliver Burkeman", "4000 Wochen")
 },
 "alternativen": [
  {"produkt": "Die Macht der Gewohnheit (The Power of Habit)", "hersteller": "Charles Duhigg (2012)", "wofuer": "die Forschung hinter Gewohnheiten erzählt: Auslöser – Routine – Belohnung"},
  {"produkt": "Tiny Habits", "hersteller": "BJ Fogg (2020)", "wofuer": "Gewohnheiten in winzigen Schritten, vom Stanford-Forscher, auf den sich auch Clear stützt"},
  {"produkt": "Die 7 Wege zur Effektivität", "hersteller": "Stephen R. Covey (1989)", "wofuer": "Klassiker über Haltung und Prioritäten, über 20 Mio. verkauft"},
  {"produkt": "Deep Work", "hersteller": "Cal Newport", "wofuer": "konzentriertes Arbeiten in einer Welt voller Ablenkung"}
 ],
 "fuer_wen": "Einsteiger",
 "lesezeit_ca_h": 6,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei ist hier die Preis-Leistungs-Empfehlung (Seneca, Übersetzung Apelt 1923).",
 "worauf_achten": ["Ein Buch nach dem anderen umsetzen – fünf Systeme gleichzeitig scheitern sicher."],
 "vermeiden": ["Ratgeber, die mit ‚Millionär durch Morgenroutine‘ werben"],
 "quellen": [
  wp("en", "Atomic_Habits"),
  wp("en", "Getting_Things_Done"),
  wp("de", "De_brevitate_vitae"),
  wp("en", "Four_Thousand_Weeks:_Time_Management_for_Mortals"),
  wp("en", "The_Power_of_Habit"),
  wp("en", "B._J._Fogg"),
  wp("en", "The_7_Habits_of_Highly_Effective_People")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutsche Titel und Verlage (Clear, Allen, Burkeman); Erreichbarkeit des Archive-Links"
})

# ---------------------------------------------------------------- Erste Hilfe
K.append({
 "id": "erste-hilfe",
 "name": "Erste Hilfe",
 "warum_wichtig": "In den ersten Minuten nach einem Unfall oder Herzstillstand entscheidet die Hilfe von Laien oft über Leben und Tod.",
 "gral": {
  "art": "offizielles Handbuch großer Hilfsorganisationen",
  "produkt": "First Aid Manual",
  "hersteller": "St John Ambulance, St Andrew's First Aid und British Red Cross (Autoren u. a. Margaret Austin, Rudy Crawford, Barry Klaassen)",
  "jahr": "10. Auflage 2016 (seitdem neuere Auflagen, aus Wissen)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "keine direkte Übersetzung belegt; vergleichbar auf Deutsch: ‚Erste-Hilfe-Handbuch‘ von Katie John (Dorling Kindersley, München 2002)",
  "preis_ca_eur": 15,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Das gemeinsame Handbuch der drei großen britischen Erste-Hilfe-Organisationen ist das, worauf deren Kurse aufbauen: Notfall erkennen, Wiederbelebung, Blutungen, Brüche, Verbrennungen, Vergiftungen, Notfälle bei Kindern. Jeder Handgriff ist in Schrittfotos gezeigt. Weil Fachleute es laufend an die aktuellen Leitlinien anpassen, ist es verlässlicher als frei geschriebene Ratgeber.",
  "einzigartig": {
   "was_nur_er_kann": "Offiziell abgestimmt mit Hilfsorganisationen – man lernt genau das, was auch im Kurs gelehrt wird.",
   "gegenueber": "Deutsche Ratgeber sind oft kürzer oder älter; das beste ‚Lehrbuch‘ bleibt ein Erste-Hilfe-Kurs.",
   "beleg": "Wikipedia ‚Erste Hilfe‘ (Literatur): First Aid Manual, 10. Auflage 2016, ‚offizielles Handbuch der St John Ambulance, St Andrew's First Aid und dem britischen Roten Kreuz‘ (ISBN 978-0-241-24123-3)."
  },
  "links": links("First Aid Manual", "St John Ambulance Red Cross", "First Aid Manual")
 },
 "preis_leistung": {
  "produkt": "Erste-Hilfe-Informationen des DRK und ein Erste-Hilfe-Kurs",
  "hersteller": "Deutsches Rotes Kreuz und andere Hilfsorganisationen",
  "preis_ca_eur": 0,
  "preis_hinweis": "Online-Infos 0 €; ein Kurs kostet je nach Anbieter etwas (nicht geprüft) und ist für den Führerschein ohnehin Pflicht",
  "warum": "Erste Hilfe lernt man mit den Händen: Ein Tageskurs mit Übungspuppe bringt mehr als jedes Buch. Zum Auffrischen stellt das DRK die wichtigsten Maßnahmen kostenlos online bereit; das freie Wikibook ‚Erste Hilfe‘ ergänzt das zum Nachlesen.",
  "einzigartig": {
   "was_nur_er_kann": "Praxis an der Puppe und Fragen an Ausbilder – das kann kein Buch.",
   "gegenueber": "Bücher eignen sich zum Wiederholen, nicht zum ersten Lernen.",
   "beleg": "Wikipedia ‚Erste Hilfe‘ (Weblinks: Erste-Hilfe-Informationen des DRK; Wikibooks ‚Erste Hilfe‘)."
  },
  "kostenlos_legal_url": "https://www.drk.de/hilfe-in-deutschland/erste-hilfe/",
  "kostenlos_hinweis": "Kostenlos, aber nicht gemeinfrei.",
  "links": [frei("DRK: Erste Hilfe (kostenlos)", "https://www.drk.de/hilfe-in-deutschland/erste-hilfe/"), frei("Wikibooks: Erste Hilfe (frei)", "https://de.wikibooks.org/wiki/Erste_Hilfe")]
 },
 "geheimtipp": {
  "produkt": "Where There Is No Doctor – A Village Health Care Handbook",
  "hersteller": "David Werner (Hesperian Health Guides)",
  "jahr": "1970 (spanisch ‚Donde No Hay Doctor‘), mehrfach überarbeitet",
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft; in über 100 Sprachen übersetzt",
  "preis_ca_eur": 0,
  "preis_hinweis": "als PDF kostenlos beim Herausgeber; gedruckt kostenpflichtig",
  "warum": "Ein Gesundheitshandbuch für Orte ohne Arzt: wie man Krankheiten und Verletzungen erkennt, was man selbst tun kann und wann man unbedingt Hilfe holen muss – in einfachster Sprache und mit vielen Zeichnungen. Es entstand aus Werners Arbeit in Dörfern im Westen Mexikos und wird weltweit von Gesundheitshelfern genutzt. Für Reisen, abgelegene Gegenden und Krisenvorsorge ein Schatz.",
  "einzigartig": {
   "was_nur_er_kann": "Medizinisches Grundwissen für den Fall, dass professionelle Hilfe weit weg ist – kostenlos.",
   "gegenueber": "Erste-Hilfe-Handbücher gehen davon aus, dass der Rettungsdienst in Minuten da ist; dieses Buch nicht.",
   "beleg": "Wikipedia ‚Where There Is No Doctor‘: über eine Million verkauft, in über 100 Sprachen, kostenlos als PDF; Wikipedia ‚Hesperian Health Guides‘: laut WHO möglicherweise das meistgenutzte Gesundheitshandbuch der Welt."
  },
  "kostenlos_legal_url": "https://hesperian.org/",
  "kostenlos_hinweis": "Kostenloses PDF vom Herausgeber, aber nicht gemeinfrei; Link zur Startseite, Download dort suchen (bei der Recherche nicht abrufbar).",
  "worauf_die_leute_schwoeren": "Sinngemäß: gehört in jeden Rucksack für Fernreisen und in jede Notfallkiste. (sinngemäß aus Wissen)",
  "links": [frei("Hesperian Health Guides (Herausgeber, kostenloses PDF)", "https://hesperian.org/")] + links("Where There Is No Doctor", "David Werner")
 },
 "alternativen": [
  {"produkt": "Erste Hilfe für Ihr Kind", "hersteller": "Martin Hörning (Red.), Malteser Hilfsdienst (DK 2001)", "wofuer": "Notfälle bei Säuglingen und Kindern"},
  {"produkt": "Erste Hilfe. Lebensrettende Sofortmaßnahmen", "hersteller": "Friedhelm Henke (Kohlhammer 2005)", "wofuer": "kompaktes deutsches Lehrbuch"},
  {"produkt": "Die erste Hilfe bei plötzlichen Unglücksfällen", "hersteller": "Friedrich von Esmarch (1882)", "wofuer": "nur historisch: das Gründungsbuch der Samariter-Bewegung in Deutschland, gemeinfrei, medizinisch veraltet"}
 ],
 "fuer_wen": "Alle",
 "lesezeit_ca_h": 6,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei ist nur die historische Alternative (Esmarch 1882) – für heutige Hilfe nicht verwenden.",
 "worauf_achten": [
  "Leitlinien zur Wiederbelebung werden regelmäßig erneuert (Europäischer Wiederbelebungsrat, etwa alle fünf Jahre, aus Wissen) – nur aktuelle Auflagen verwenden.",
  "Kurs alle zwei bis drei Jahre auffrischen (Empfehlung der Hilfsorganisationen, aus Wissen)."
 ],
 "vermeiden": ["Alte Erste-Hilfe-Bücher aus Flohmärkten für den Ernstfall", "Hausmittel-Ratgeber, die bei Notfällen vom Notruf abhalten"],
 "quellen": [
  wp("de", "Erste_Hilfe"),
  wp("en", "Where_There_Is_No_Doctor"),
  wp("en", "Hesperian_Health_Guides")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktuelle Auflage des First Aid Manual; deutsche Ausgabe von Where There Is No Doctor; Download-Seite bei Hesperian"
})
