# Teil 3: Survival/Notfallvorsorge, Heimwerken/Reparieren, Garten, Erziehung
from hilfe import amazon, booklooker, frei, links, q, wp, bild

K = []

# ---------------------------------------------------------------- Survival
K.append({
 "id": "survival-notfallvorsorge",
 "name": "Survival und Notfallvorsorge",
 "warum_wichtig": "Stromausfall, Unwetter oder eine Panne in der Wildnis: Wer vorbereitet ist und ein paar Grundtechniken kennt, bleibt ruhig und handlungsfähig.",
 "gral": {
  "art": "weltweit bekanntestes Survival-Handbuch",
  "produkt": "The SAS Survival Handbook",
  "hersteller": "John ‚Lofty‘ Wiseman",
  "jahr": "1986 (mehrfach überarbeitet)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "deutsche Ausgaben existieren (aus Wissen); Titel, Verlag und Übersetzer nicht geprüft",
  "preis_ca_eur": 15,
  "preis_hinweis": "Schätzung, nicht geprüft; es gibt auch eine kleine Taschenausgabe",
  "warum": "Wiseman diente 26 Jahre in der britischen Spezialeinheit SAS und bildete dort Soldaten im Überleben aus. Sein Buch deckt alles ab, was man in der Natur braucht: Wasser finden und aufbereiten, Feuer, Unterschlupf, Orientierung, essbare Pflanzen, Signale, Erste Hilfe – für Wüste, Tropen, Kälte und Meer. Es ist nüchtern, reich bebildert und seit Jahrzehnten der Maßstab des Genres.",
  "einzigartig": {
   "was_nur_er_kann": "Survival-Wissen eines langjährigen Ausbilders, geordnet nach Klimazonen und Notlagen.",
   "gegenueber": "Bushcraft-Bücher sind tiefer beim Leben im Wald, das BBK-Heft praktischer für Notfälle zu Hause.",
   "beleg": "Wikipedia ‚Lofty Wiseman‘: mit 18 Jahren 1959 jüngster Bewerber, der die SAS-Auswahl bestand, 26 Jahre im SAS; erstes Buch ‚The SAS Survival Handbook‘ 1986."
  },
  "links": links("SAS Survival Handbuch", "Wiseman", "SAS Survival")
 },
 "preis_leistung": {
  "produkt": "Ratgeber für Notfallvorsorge und richtiges Handeln in Notsituationen",
  "hersteller": "Bundesamt für Bevölkerungsschutz und Katastrophenhilfe (BBK)",
  "preis_ca_eur": 0,
  "preis_hinweis": "kostenlos online und als Broschüre",
  "warum": "Die offizielle Anleitung der zuständigen Bundesbehörde: Vorrat für zehn Tage, Trinkwasser, Hausapotheke, Dokumentenmappe, Verhalten bei Stromausfall, Hochwasser, Feuer und Unwetter, mit Checklisten. Für den Alltag in Deutschland ist das wichtiger als jedes Wildnisbuch – und es kostet nichts.",
  "einzigartig": {
   "was_nur_er_kann": "Auf deutsche Verhältnisse und Behörden abgestimmte Vorsorge mit Checklisten zum Abhaken.",
   "gegenueber": "Survival-Bücher denken an die Wildnis; das BBK an die eigene Wohnung.",
   "beleg": "Wikipedia ‚Bundesamt für Bevölkerungsschutz und Katastrophenhilfe‘ (Weblink zum Ratgeber). Inhalt (zehn Tage Vorrat, Checklisten): aus Wissen."
  },
  "kostenlos_legal_url": "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html",
  "kostenlos_hinweis": "Kostenlose Behördeninformation.",
  "links": [frei("BBK: Vorsorge (kostenlos)", "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html")]
 },
 "geheimtipp": {
  "produkt": "Bushcraft – Outdoor Skills and Wilderness Survival",
  "hersteller": "Mors Kochanski",
  "jahr": "1980er (aus Wissen)",
  "deutsche_ausgabe": "deutsche Ausgabe nicht belegt; englisch",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Der kanadische Naturkundler Kochanski unterrichtete Militär und Zivilisten in Kanada, den USA, Großbritannien und Schweden. Sein Buch zeigt, wie man mit Messer, Axt und dem, was der Wald hergibt, längere Zeit draußen leben kann: Feuer, Schnitzen, Schutzbauten, Seile, Pflanzenkunde. Unter Outdoor-Kennern ein Klassiker, außerhalb Nordamerikas wenig bekannt.",
  "einzigartig": {
   "was_nur_er_kann": "Bushcraft als Handwerk – nicht ‚überleben um jeden Preis‘, sondern sich draußen wohlfühlen können.",
   "gegenueber": "Wiseman deckt alle Klimazonen ab, Kochanski geht tiefer in den nördlichen Wald.",
   "beleg": "Wikipedia ‚Mors Kochanski‘: international bekannter Lehrer, das Buch wurde ein kanadischer Bestseller."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: der ‚Lehrer der Lehrer‘ – viele bekannte Bushcraft-Ausbilder berufen sich auf ihn. (sinngemäß aus Wissen)",
  "links": links("Bushcraft Kochanski", "", "Kochanski Bushcraft")
 },
 "alternativen": [
  {"produkt": "Das Worst-Case-Szenario-Survival-Handbuch", "hersteller": "Joshua Piven, David Borgenicht", "wofuer": "kuriose Notlagen mit Strichmännchen-Anleitungen – eher unterhaltsam (dt. Neuausgabe arsEdition 2020)"},
  {"produkt": "Where There Is No Doctor", "hersteller": "David Werner (Hesperian)", "wofuer": "medizinische Selbsthilfe, wenn kein Arzt erreichbar ist (kostenloses PDF; siehe Erste Hilfe)"}
 ],
 "fuer_wen": "Alle (BBK) bis Outdoor-Begeisterte (Wiseman, Kochanski)",
 "lesezeit_ca_h": 12,
 "gemeinfrei": False,
 "worauf_achten": [
  "Pflanzen und Pilze nie allein nach einem Buch essen – Verwechslungen können tödlich sein.",
  "Bushcraft in Deutschland: Feuer machen, Bäume fällen und Übernachten im Wald sind meist nur mit Erlaubnis oder an ausgewiesenen Plätzen erlaubt (aus Wissen, je nach Bundesland)."
 ],
 "vermeiden": ["‚Prepper‘-Bücher, die mit Angst Ausrüstung verkaufen"],
 "quellen": [
  wp("en", "Lofty_Wiseman"),
  wp("de", "Bundesamt_für_Bevölkerungsschutz_und_Katastrophenhilfe"),
  wp("en", "Mors_Kochanski")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutsche Ausgabe Wiseman; Erscheinungsjahr Kochanski; aktueller Stand des BBK-Ratgebers"
})

# ---------------------------------------------------------------- Heimwerken
K.append({
 "id": "heimwerken-reparieren",
 "name": "Heimwerken und Reparieren",
 "warum_wichtig": "Wer selbst repariert, spart Geld, Wartezeit und Müll – und versteht die Dinge, die er besitzt.",
 "gral": {
  "art": "meistverkaufte Reparaturbuch-Reihe im deutschsprachigen Raum",
  "produkt": "So wird's gemacht (Reparaturanleitungen für Pkw)",
  "hersteller": "Hans-Rüdiger Etzold (Autor bis 2017), Delius Klasing Verlag",
  "jahr": "1974 (erster Band: VW Passat)",
  "sprache_original": "Deutsch (neuere Bände teils übersetzt aus der britischen Haynes-Reihe)",
  "deutsche_ausgabe": "Delius Klasing Verlag; über 150 Bände, je ein Band pro Fahrzeugmodell; ältere Bände auch als Online-Ausgabe.",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung pro Band, nicht geprüft; ältere Bände gebraucht günstig",
  "warum": "Für fast jedes gängige Auto gibt es einen eigenen Band, der Wartung und Reparaturen Schritt für Schritt mit Zeichnungen, Anzugsdrehmomenten und Fehlersuche erklärt. Die Reihe hat Generationen von Hobbyschraubern begleitet und eine Gesamtauflage von über sieben Millionen erreicht. Für Haus und Wohnung gibt es kein vergleichbar klar belegtes Einzelwerk – dort helfen die großen Heimwerker-Handbücher (siehe Alternativen) und kostenlose Anleitungen im Netz.",
  "einzigartig": {
   "was_nur_er_kann": "Werkstattwissen genau für das eigene Modell, verständlich für Laien.",
   "gegenueber": "Allgemeine Kfz-Bücher bleiben vage; Herstellerhandbücher sind für Werkstätten geschrieben.",
   "beleg": "Wikipedia ‚So wird’s gemacht‘: seit 1974, über 150 Ausgaben, Gesamtauflage über sieben Millionen; Autor bis 2017 Hans-Rüdiger Etzold."
  },
  "links": links("So wird's gemacht", "Etzold", "So wird's gemacht")
 },
 "preis_leistung": {
  "produkt": "iFixit – kostenlose Reparaturanleitungen",
  "hersteller": "iFixit (Gemeinschaftsprojekt mit Firmensitz in Kalifornien)",
  "preis_ca_eur": 0,
  "preis_hinweis": "Anleitungen 0 €; Werkzeug und Ersatzteile kosten extra",
  "warum": "Eine riesige, wiki-artige Sammlung bebilderter Schritt-für-Schritt-Anleitungen für Handys, Laptops, Konsolen, Haushaltsgeräte und vieles mehr, geschrieben von Nutzern und Fachleuten, auch auf Deutsch. Für Elektronik ist das heute ergiebiger als jedes gedruckte Buch.",
  "einzigartig": {
   "was_nur_er_kann": "Anleitungen für Tausende einzelne Geräte, laufend ergänzt, mit Fotos von jedem Schritt.",
   "gegenueber": "Gedruckte Heimwerkerbücher erklären Grundtechniken, iFixit das konkrete Gerät.",
   "beleg": "Wikipedia ‚iFixit‘: seit 2003, kostenlose wiki-artige Reparaturanleitungen und Zerlegungen."
  },
  "kostenlos_legal_url": "https://www.ifixit.com/de-de",
  "kostenlos_hinweis": "Kostenlos, aber nicht gemeinfrei (Inhalte unter eigener Lizenz).",
  "links": [frei("iFixit (deutsch, kostenlos)", "https://www.ifixit.com/de-de")]
 },
 "geheimtipp": {
  "produkt": "Zen und die Kunst, ein Motorrad zu warten",
  "hersteller": "Robert M. Pirsig",
  "jahr": 1974,
  "deutsche_ausgabe": "deutsche Ausgabe bei S. Fischer (aus Wissen; Übersetzer nicht geprüft)",
  "preis_ca_eur": 14,
  "preis_hinweis": "Schätzung Taschenbuch, nicht geprüft",
  "warum": "Kein Reparaturhandbuch, sondern ein Roman über eine Motorradreise, in dem es darum geht, warum sorgfältiges Reparieren glücklich macht: Der eine Fahrer verzweifelt an jeder Panne, der andere findet den Fehler mit ruhigem, logischem Vorgehen. Pirsig bekam 121 Absagen, bevor das Buch erschien – danach wurde es zum meistverkauften Philosophiebuch überhaupt.",
  "einzigartig": {
   "was_nur_er_kann": "Erklärt die Haltung hinter jeder guten Reparatur: Geduld, Neugier und Qualität.",
   "gegenueber": "Handbücher sagen, was zu tun ist; Pirsig, wie man denkt, wenn das Handbuch nicht weiterhilft.",
   "beleg": "Wikipedia ‚Zen and the Art of Motorcycle Maintenance‘: 121 Ablehnungen, später ‚best-selling philosophy book of all time‘; das Motorrad steht heute im Smithsonian."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: nach dem Buch flucht man beim Schrauben weniger und sucht systematischer. (sinngemäß aus Wissen)",
  "links": links("Zen und die Kunst ein Motorrad zu warten", "Pirsig", "Zen und die Kunst ein Motorrad zu warten")
 },
 "alternativen": [
  {"produkt": "Haynes-Reparaturanleitungen", "hersteller": "Haynes (Großbritannien)", "wofuer": "das britische Gegenstück, in 15 Sprachen inklusive Deutsch, auch für Motorräder"},
  {"produkt": "Complete Do-it-yourself Manual", "hersteller": "Reader's Digest", "wofuer": "klassisches Heimwerker-Handbuch für Haus und Wohnung (aus Wissen; deutsche Ausgaben nicht geprüft)"},
  {"produkt": "Ich schraube, also bin ich (Shop Class as Soulcraft)", "hersteller": "Matthew B. Crawford", "wofuer": "warum Handwerk dem Kopf guttut – ein Philosoph und Motorradmechaniker (deutscher Titel aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (iFixit) bis Hobbyschrauber (So wird's gemacht)",
 "lesezeit_ca_h": 10,
 "gemeinfrei": False,
 "worauf_achten": [
  "Bei Strom aus der Steckdose, Gas und Bremsen gilt: im Zweifel Fachbetrieb – Fehler können lebensgefährlich sein.",
  "Repair-Cafés helfen kostenlos beim Reparieren; in Deutschland sind rund 1.750 bei reparatur-initiativen.de verzeichnet (Stand der Recherche)."
 ],
 "vermeiden": ["Lithium-Akkus selbst öffnen oder zerlegen"],
 "quellen": [
  wp("de", "So_wird’s_gemacht"),
  wp("de", "Hans-Rüdiger_Etzold"),
  wp("en", "Haynes_Manual"),
  wp("en", "IFixit", "Wikipedia (en): iFixit"),
  wp("en", "Zen_and_the_Art_of_Motorcycle_Maintenance"),
  q("Verbraucherzentrale: Repair-Cafés – reparieren statt wegwerfen", "https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/nachhaltigkeit/repaircafes-reparieren-statt-wegwerfen-8208", "ratgeber")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Ein belegtes Standard-Heimwerkerbuch für Haus und Wohnung (deutsche Ausgabe) ergänzen; Preise; deutsche Pirsig-Ausgabe"
})

# ---------------------------------------------------------------- Garten
K.append({
 "id": "garten",
 "name": "Garten – Gemüse, Kräuter, Obst ohne Gift",
 "warum_wichtig": "Ein gesunder Boden und die richtigen Nachbarn im Beet ersparen Dünger, Spritzmittel und Enttäuschungen.",
 "gral": {
  "art": "Standardwerk für naturgemäßes Gärtnern",
  "produkt": "Der Biogarten",
  "hersteller": "Marie-Luise Kreuter",
  "jahr": "1981 (27. Auflage 2016)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "BLV Buchverlag, 27. Auflage 2016 (ISBN 978-3-8354-1485-3); auch nach dem Tod der Autorin (2009) weiter aufgelegt.",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, nicht geprüft; ältere Auflagen gebraucht für wenige Euro",
  "warum": "Kreuter war eine Pionierin des ökologischen Gärtnerns und zeigt, wie Boden, Kompost, Mulch, Mischkultur und Fruchtfolge zusammenspielen. Das Buch führt durch Gemüse, Kräuter, Obst und Zierpflanzen und erklärt, wie man Schädlinge ohne Gift in Schach hält. Seit über 40 Jahren ist es das deutsche Standardwerk zum Biogarten.",
  "einzigartig": {
   "was_nur_er_kann": "Der ganze Garten nach ökologischen Regeln in einem Band – vom Boden bis zur Ernte.",
   "gegenueber": "Spezialbücher (Hochbeet, Permakultur) gehen tiefer in einzelne Themen, ersetzen aber nicht diesen Überblick.",
   "beleg": "Wikipedia ‚Marie-Luise Kreuter‘: ‚Der Biogarten‘ wurde zum Standardwerk für naturgemäßes Gärtnern, in 28 Jahren über 1,5 Millionen Mal verkauft und übersetzt."
  },
  "links": links("Der Biogarten", "Kreuter")
 },
 "preis_leistung": {
  "produkt": "Gesunder Garten durch Mischkultur",
  "hersteller": "Gertrud Franck",
  "preis_ca_eur": 5,
  "preis_hinweis": "meist nur gebraucht, oft für wenige Euro (nicht geprüft)",
  "warum": "Franck entwickelte ab den 1940er-Jahren in ihrem großen Hausgarten eine eigene Methode: Gemüse in Reihen, die sich gegenseitig fördern, dazwischen Spinat und Gründüngung, Flächenkompost statt Umgraben. Ihr Anbauplan wurde vielfach übernommen. Das Buch ist alt, aber gebraucht sehr günstig und inhaltlich bis heute gültig.",
  "einzigartig": {
   "was_nur_er_kann": "Ein durchdachter Beetplan, der Fruchtfolge, Gründüngung und Mischkultur in einem System verbindet.",
   "gegenueber": "Kreuter erklärt Mischkultur als eine Methode unter vielen; Franck hat daraus ein komplettes System gemacht.",
   "beleg": "Wikipedia ‚Gertrud Franck‘: Reihenmischkultur mit integrierter Fruchtfolge, Gründüngung und Flächenkompostierung; ‚Gesunder Garten durch Mischkultur‘ (Südwest 1980)."
  },
  "links": links("Gesunder Garten durch Mischkultur", "Gertrud Franck")
 },
 "geheimtipp": {
  "produkt": "The New Organic Grower",
  "hersteller": "Eliot Coleman",
  "jahr": "1989 (2. Auflage 1995)",
  "deutsche_ausgabe": "deutsche Ausgabe nicht geprüft; englisch",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Coleman baut auf seinem Hof in Maine fast das ganze Jahr Gemüse an – sogar im Winter in kaum beheizten Folientunneln. Sein Buch ist das Standardwerk für kleine, intensive Bio-Gemüsebetriebe und Selbstversorger, inspiriert von Marktgärten in den Niederlanden, Frankreich und Deutschland. In Deutschland unter Profis bekannt, bei Hobbygärtnern noch ein Geheimtipp.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt, wie man auf kleiner Fläche und in kalter Jahreszeit erstaunlich viel erntet.",
   "gegenueber": "Kreuter ist für den Hausgarten, Coleman für alle, die mehr anbauen oder verkaufen wollen.",
   "beleg": "Wikipedia ‚Eliot Coleman‘: Erstausgabe 1989, 2. Ausgabe 1995; Ganzjahresanbau auf der Four Season Farm; früher Direktor der IFOAM."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: die Bibel der kleinen Marktgärtnereien. (sinngemäß aus Wissen)",
  "links": links("The New Organic Grower", "Eliot Coleman")
 },
 "alternativen": [
  {"produkt": "Der Große Weg hat kein Tor (The One-Straw Revolution)", "hersteller": "Masanobu Fukuoka (1975)", "wofuer": "Philosophie des ‚Nicht-Tuns‘: Anbau ohne Pflügen und Spritzmittel (deutscher Titel aus Wissen)"},
  {"produkt": "Kräuter und Gewürze aus dem eigenen Garten", "hersteller": "Marie-Luise Kreuter (BLV 1979)", "wofuer": "Kräutergarten im Detail"}
 ],
 "fuer_wen": "Einsteiger (Kreuter) bis Selbstversorger (Coleman)",
 "lesezeit_ca_h": 10,
 "gemeinfrei": False,
 "worauf_achten": ["Gartenbücher aus anderen Klimazonen (USA, Großbritannien) haben andere Saattermine – auf die eigene Region achten."],
 "vermeiden": ["Bücher, die Mondkalender oder ‚Wunderdünger‘ als Wissenschaft verkaufen"],
 "quellen": [
  wp("de", "Marie-Luise_Kreuter"),
  wp("de", "Gertrud_Franck"),
  wp("en", "Eliot_Coleman"),
  wp("en", "Masanobu_Fukuoka")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Aktuelle Auflage und Preis ‚Der Biogarten‘; deutscher Fukuoka-Titel"
})

# ---------------------------------------------------------------- Erziehung
K.append({
 "id": "erziehung",
 "name": "Erziehung und kindliche Entwicklung",
 "warum_wichtig": "Wer weiß, was ein Kind in welchem Alter kann und braucht, erwartet weniger Falsches und streitet seltener.",
 "gral": {
  "art": "Standardwerk zur kindlichen Entwicklung",
  "produkt": "Babyjahre – Entwicklung und Erziehung in den ersten vier Jahren",
  "hersteller": "Remo H. Largo",
  "jahr": "1993 (überarbeitete Neuausgabe 2017)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "zuerst Carlsen 1993; Neuausgabe Piper, München 2017 (ISBN 978-3-492-30684-3).",
  "preis_ca_eur": 15,
  "preis_hinweis": "Schätzung Taschenbuch, nicht geprüft",
  "warum": "Der Zürcher Kinderarzt Largo hat jahrzehntelang die Entwicklung tausender Kinder wissenschaftlich begleitet. In ‚Babyjahre‘ zeigt er, wie unterschiedlich Kinder sich entwickeln – beim Schlafen, Essen, Sprechen, Laufen und Sauberwerden – und dass ‚normal‘ eine große Bandbreite hat. Das nimmt Eltern Druck und hilft, das eigene Kind zu verstehen statt es mit anderen zu vergleichen.",
  "einzigartig": {
   "was_nur_er_kann": "Entwicklungsforschung aus Langzeitstudien, übersetzt in gelassene Ratschläge für den Alltag.",
   "gegenueber": "Juul schreibt über Beziehung und Haltung, Largo über Entwicklung und Biologie – beide ergänzen sich.",
   "beleg": "Wikipedia ‚Remo H. Largo‘: ‚Babyjahre‘ (1993) und ‚Kinderjahre‘ (1999) wurden Longseller, in viele Sprachen übersetzt, über eine Million Exemplare verkauft."
  },
  "links": links("Babyjahre", "Remo Largo"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/b/ba/Remo_H._Largo.jpg",
               "https://commons.wikimedia.org/wiki/File:Remo_H._Largo.jpg",
               "Urban Explorer Hamburg (www.sommer-in-hamburg.de)", "CC BY-SA 2.0")
 },
 "preis_leistung": {
  "produkt": "Dein kompetentes Kind",
  "hersteller": "Jesper Juul",
  "preis_ca_eur": 12,
  "preis_hinweis": "Schätzung Taschenbuch (Rowohlt), nicht geprüft; gebraucht sehr günstig",
  "warum": "Der dänische Familientherapeut Juul vertritt die Idee der ‚Gleichwürdigkeit‘: Kinder sind von Anfang an soziale, kompetente Wesen, deren Gefühle und Grenzen ernst genommen werden sollen – ohne dass Eltern ihre Führung abgeben. Das Buch hat die Erziehungsdebatte im deutschsprachigen Raum stark geprägt und ist als Taschenbuch günstig.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Perspektivwechsel weg von Gehorsam und Belohnung hin zu Beziehung auf Augenhöhe.",
   "gegenueber": "Ratgeber mit Belohnungs- und Strafsystemen setzen auf Verhalten, Juul auf Beziehung.",
   "beleg": "Wikipedia ‚Jesper Juul‘: dän. ‚Dit kompetente barn‘ 1996, deutsche Erstausgabe Rowohlt 1997, Neuübersetzung 2009; Begriff ‚Gleichwürdigkeit‘."
  },
  "links": links("Dein kompetentes Kind", "Jesper Juul"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/8/88/Jesper_Juul.jpg",
               "https://commons.wikimedia.org/wiki/File:Jesper_Juul.jpg", "Lucarelli", "CC BY-SA 3.0")
 },
 "geheimtipp": {
  "produkt": "How to Talk So Kids Will Listen & Listen So Kids Will Talk",
  "hersteller": "Adele Faber und Elaine Mazlish",
  "jahr": "1980 (aus Wissen)",
  "deutsche_ausgabe": "deutsche Ausgaben existieren (aus Wissen); Titel und Verlag nicht geprüft",
  "preis_ca_eur": 15,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Die beiden Autorinnen, Schülerinnen des Kinderpsychologen Haim Ginott, zeigen ganz konkret, welche Sätze Streit anheizen und welche ihn entschärfen – mit Comic-Beispielen ‚so nicht / so besser‘ und Übungen. Man kann es am Abend lesen und am nächsten Morgen anwenden. In den USA ein Dauerbrenner, bei uns weniger bekannt.",
  "einzigartig": {
   "was_nur_er_kann": "Fertige Gesprächswerkzeuge für den Familienalltag, so anschaulich wie kein anderes Erziehungsbuch.",
   "gegenueber": "Juul und Largo erklären das Warum, Faber und Mazlish das Wie im Gespräch.",
   "beleg": "Wikipedia ‚Adele Faber‘ (Hauptwerke, Studium bei Haim Ginott); Erscheinungsjahr und Verbreitung: aus Wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: die Comics hängen bei vielen Familien am Kühlschrank. (sinngemäß aus Wissen)",
  "links": links("How to Talk So Kids Will Listen", "Faber Mazlish", "Faber Mazlish")
 },
 "alternativen": [
  {"produkt": "Kinderjahre", "hersteller": "Remo H. Largo (Piper 1999, Neuausgabe 2019)", "wofuer": "die Fortsetzung für das Schulalter"},
  {"produkt": "Kinder verstehen. Born to be wild", "hersteller": "Herbert Renz-Polster (Kösel 2009)", "wofuer": "kindliches Verhalten aus Sicht der Evolution, vom Kinderarzt erklärt"},
  {"produkt": "The Common Sense Book of Baby and Child Care", "hersteller": "Benjamin Spock (1946)", "wofuer": "historisch: eines der meistverkauften Bücher des 20. Jahrhunderts, rund 50 Millionen Exemplare bis 1998, 39 Sprachen (deutsch u. a. als ‚Säuglings- und Kinderpflege‘, aus Wissen)"}
 ],
 "fuer_wen": "Eltern, Großeltern, Erzieherinnen und Erzieher",
 "lesezeit_ca_h": 10,
 "gemeinfrei": False,
 "worauf_achten": ["Bei Entwicklungsfragen ersetzen Bücher nicht die Vorsorgeuntersuchungen beim Kinderarzt."],
 "vermeiden": ["Ratgeber, die Schreienlassen-Programme oder Strafen als Patentrezept verkaufen"],
 "quellen": [
  wp("de", "Remo_H._Largo"),
  wp("de", "Jesper_Juul"),
  wp("en", "Adele_Faber"),
  wp("de", "Herbert_Renz-Polster"),
  wp("en", "The_Common_Sense_Book_of_Baby_and_Child_Care")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutscher Titel Faber/Mazlish; Preise"
})
