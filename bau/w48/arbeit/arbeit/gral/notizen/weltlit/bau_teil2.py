# Teil 2: Kategorien 7–12 (Russland, Moderne, Lateinamerika, China, Japan, Indien)
from hilfe import links, q, Q_BOKKLUBBEN, Q_ZANE, Q_MODLIB

KATEGORIEN = [
 {
  "id": "russischer-roman",
  "name": "Der russische Roman",
  "warum_wichtig": "Tolstoi und Dostojewski gelten weltweit als Gipfel des Romans – kaum eine Kanonliste kommt ohne sie aus.",
  "gral": {
   "produkt": "Anna Karenina",
   "hersteller": "Lew Tolstoi",
   "jahr": "1877/1878",
   "sprache_original": "Russisch",
   "deutsche_ausgabe": "Rosemarie Tietze (Hanser 2009; dtv-Taschenbuch 2011, 1.296 Seiten, ISBN 978-3-423-13995-3)",
   "preis_ca_eur": 20,
   "preis_hinweis": "dtv-Taschenbuch laut Verlag 20 € (DE)",
   "warum": "Anna verlässt für den Offizier Wronski Mann und Sohn und zerbricht an einer Gesellschaft, die ihr das nicht verzeiht; parallel sucht der Gutsbesitzer Lewin auf dem Land nach einem sinnvollen Leben. Tolstoi verbindet Liebesroman, Gesellschaftsbild und Lebensfragen so, dass sich fast jeder darin wiederfindet. In der Umfrage unter 125 Schriftstellern wurde es auf Platz 1 aller Zeiten gewählt.",
   "einzigartig": {
    "was_nur_er_kann": "Zwei fast gleich große Handlungsstränge, die sich wie Spiegel zueinander verhalten: zerstörerische Leidenschaft hier, mühsam gefundenes Glück dort.",
    "gegenueber": "Krieg und Frieden ist breiter, aber für Einsteiger schwerer; Madame Bovary erzählt ein ähnliches Schicksal enger, ohne den zweiten Lebensentwurf.",
    "beleg": "Zane, The Top Ten (Platz 1, 125 befragte Autoren); dtv-Verlagsangaben und Perlentaucher zur Tietze-Übersetzung."
   },
   "links": links("Anna Karenina", "Tolstoi", "Tietze")
  },
  "preis_leistung": {
   "produkt": "Anna Karenina in der Übersetzung von Hans Moser – kostenlos online",
   "hersteller": "Tolstoi / Übersetzung Hans Moser (Reclam 1920)",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei Projekt Gutenberg-DE und Project Gutenberg (2 Bände)",
   "warum": "Eine ältere, vollständige Übersetzung, gemeinfrei und gut lesbar. Wer 20 € sparen will und kein Problem mit etwas älterem Deutsch hat, bekommt den ganzen Roman gratis.",
   "einzigartig": {
    "was_nur_er_kann": "1.200 Seiten Weltliteratur zum Nulltarif.",
    "gegenueber": "Tietze ist sprachlich frischer und näher am russischen Original.",
    "beleg": "Projekt Gutenberg-DE (Reclam 1920, Übersetzer Hans Moser); Project Gutenberg eBooks 44956 und 44957."
   },
   "kostenlos_url": "https://projekt-gutenberg.org/authors/lew-tolstoi/books/anna-karenina-erster-band",
   "links": links("Anna Karenina", "Tolstoi")
  },
  "geheimtipp": {
   "produkt": "Oblomow",
   "hersteller": "Iwan Gontscharow",
   "jahr": "1859",
   "deutsche_ausgabe": "Vera Bischitzky (Hanser 2012, 838 Seiten, von der Kritik gelobt)",
   "preis_ca_eur": 18,
   "preis_hinweis": "ca., Taschenbuchausgabe; gebunden teurer (nicht neu geprüft)",
   "warum": "Ein Gutsbesitzer schafft es auf den ersten 150 Seiten kaum aus dem Bett – und gerade darin steckt eine liebevolle, komische und traurige Studie über Trägheit, Träume und verpasstes Leben. In Russland wurde „Oblomowerei“ zum geflügelten Wort für lähmende Antriebslosigkeit. Hierzulande steht es im Schatten von Tolstoi und Dostojewski.",
   "einzigartig": {
    "was_nur_er_kann": "Macht Nichtstun zur spannenden Romanhandlung – und lässt einen den Helden trotzdem mögen.",
    "gegenueber": "Dostojewskis Figuren handeln fieberhaft; Oblomow ist das Gegenbild, ruhig und tragikomisch.",
    "beleg": "Perlentaucher zur Bischitzky-Übersetzung (Hanser 2012)."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Man erkennt sich peinlich genau wieder – und will danach dringend das eigene Leben anpacken. (sinngemäß aus Wissen)",
   "links": links("Oblomow", "Gontscharow", "Bischitzky")
  },
  "alternativen": [
   {"produkt": "Krieg und Frieden", "hersteller": "Lew Tolstoi", "wofuer": "das große Epos über Napoleons Russlandfeldzug (Platz 3 bei Zane)"},
   {"produkt": "Die Brüder Karamasow", "hersteller": "Fjodor Dostojewski", "wofuer": "Vatermord, Glaube und Zweifel – übersetzt von Swetlana Geier (Ammann 2003)"},
   {"produkt": "Verbrechen und Strafe", "hersteller": "Fjodor Dostojewski", "wofuer": "der Studentenmord von Raskolnikow – der spannendste Einstieg in Dostojewski"},
   {"produkt": "Der Meister und Margarita", "hersteller": "Michail Bulgakow", "wofuer": "der Teufel besucht das sowjetische Moskau – Satire und Fantastik"},
   {"produkt": "Die toten Seelen", "hersteller": "Nikolai Gogol", "wofuer": "Betrüger kauft verstorbene Leibeigene – russische Satire"}
  ],
  "fuer_wen": "Einsteiger mit Ausdauer",
  "lesezeit_ca_h": 35,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und Moser-Übersetzung gemeinfrei; Tietze geschützt.",
  "kostenlos_lesen_url": "https://projekt-gutenberg.org/authors/lew-tolstoi/books/anna-karenina-erster-band",
  "worauf_achten": ["Russische Namen: Ausgaben mit Personenverzeichnis wählen (Vor- und Vatersnamen wechseln ständig)."],
  "vermeiden": [],
  "quellen": [
   Q_ZANE, Q_BOKKLUBBEN,
   q("Perlentaucher: Tolstoi, Anna Karenina (Tietze 2009)", "https://www.perlentaucher.de/buch/leo-n-tolstoi/anna-karenina-roman-in-acht-teilen-2009.html", "rezension"),
   q("dtv: Anna Karenina (Verlagsangaben Taschenbuch)", "https://www.dtv.de/product/60670ab556604bf7921a8e8a90ddea29/pdf-download", "verlag"),
   q("Projekt Gutenberg-DE: Anna Karenina, Erster Band (Moser)", "https://projekt-gutenberg.org/authors/lew-tolstoi/books/anna-karenina-erster-band", "gemeinfrei_text"),
   q("Perlentaucher: Gontscharow, Oblomow (Bischitzky)", "https://perlentaucher.de/buch/iwan-gontscharow/oblomow.html", "rezension"),
   q("Perlentaucher: Dostojewski, Die Brüder Karamasow (Geier)", "https://perlentaucher.de/buch/fjodor-michailowitsch-dostojewski/die-brueder-karamasow.html", "rezension")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "Preis Oblomow-Taschenbuch"
 },
 {
  "id": "moderne",
  "name": "Die Moderne (frühes 20. Jahrhundert)",
  "warum_wichtig": "Um 1900–1930 wird das Erzählen neu erfunden: Bewusstseinsstrom, zersplitterte Zeit, Alltag als Abenteuer.",
  "gral": {
   "produkt": "Ulysses",
   "hersteller": "James Joyce",
   "jahr": "1922",
   "sprache_original": "Englisch",
   "deutsche_ausgabe": "Hans Wollschläger (Suhrkamp 1975; 2006 revidiert von Harald Beck und der Zürcher James Joyce Stiftung); auch kommentierte Ausgabe hg. von Dirk Vanderbeke (2004)",
   "preis_ca_eur": 20,
   "preis_hinweis": "ca., Taschenbuch; kommentierte Ausgabe deutlich teurer (Händlerangaben schwanken, neu prüfen)",
   "warum": "Ein einziger Tag in Dublin, der 16. Juni 1904: Der Anzeigenakquisiteur Leopold Bloom läuft durch die Stadt, seine Frau Molly erwartet ihren Liebhaber, der junge Stephen Dedalus sucht seinen Platz. Jedes Kapitel ist in einem anderen Stil geschrieben, und die Handlung spiegelt Homers Odyssee. Die Jury der Modern Library setzte es 1998 auf Platz 1 der besten englischsprachigen Romane des 20. Jahrhunderts.",
   "einzigartig": {
    "was_nur_er_kann": "Jedes der 18 Kapitel erfindet eine eigene Erzähltechnik – bis zum berühmten Schlussmonolog ohne Satzzeichen.",
    "gegenueber": "Proust und Woolf arbeiten ebenfalls mit Bewusstseinsstrom, bleiben aber im Ton einheitlicher; Joyce wechselt Stil wie Kostüme.",
    "beleg": "Modern Library 100 Best Novels (Platz 1); Suhrkamp-Logbuch zur Revision der Übersetzung."
   },
   "links": links("Ulysses", "James Joyce", "Wollschläger")
  },
  "preis_leistung": {
   "produkt": "Ulysses im englischen Original – kostenlos online",
   "hersteller": "James Joyce",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei Project Gutenberg (in der EU seit 2012 gemeinfrei); deutsche Übersetzung über die Bibliothek leihen",
   "warum": "Joyce starb 1941, sein Werk ist in der EU gemeinfrei. Wer gut Englisch liest, bekommt das Original gratis; die deutsche Wollschläger-Übersetzung ist geschützt und am günstigsten aus der Bibliothek oder gebraucht.",
   "einzigartig": {
    "was_nur_er_kann": "Gratis-Zugang zum Originalklang, auf den es bei Joyce besonders ankommt.",
    "gegenueber": "Die Übersetzung ist für die meisten deutschen Leser zugänglicher.",
    "beleg": "Project Gutenberg eBook 4300 (aus Wissen, Link nicht abrufbar geprüft); Joyces Todesjahr 1941."
   },
   "kostenlos_url": "https://www.gutenberg.org/ebooks/4300",
   "links": links("Ulysses", "James Joyce")
  },
  "geheimtipp": {
   "produkt": "Zenos Gewissen",
   "hersteller": "Italo Svevo",
   "jahr": "1923",
   "deutsche_ausgabe": "Barbara Kleiner (Zweitausendeins 2000; Neuausgabe Manesse 2011 mit Nachwort von Maike Albath)",
   "preis_ca_eur": 25,
   "preis_hinweis": "ca., gebunden; gebraucht deutlich günstiger (nicht neu geprüft)",
   "warum": "Ein Triester Geschäftsmann schreibt auf Rat seines Psychoanalytikers sein Leben auf – und betrügt sich dabei auf jeder Seite selbst, besonders beim ewigen Versuch, die „letzte Zigarette“ zu rauchen. Ein urkomischer, kluger Roman über Selbsttäuschung. Svevos Englischlehrer in Triest war James Joyce, der ihn ermutigte; bekannt ist er trotzdem nur unter Kennern.",
   "einzigartig": {
    "was_nur_er_kann": "Ein unzuverlässiger Ich-Erzähler, der sich selbst analysiert und dabei nichts begreift – Psychoanalyse als Komödie.",
    "gegenueber": "Ulysses ist ein Kraftakt; Zeno ist genauso modern, aber leicht und witzig zu lesen.",
    "beleg": "Auf der Bokklubben-Liste 2002; Perlentaucher zur Manesse-Ausgabe 2011 (FAZ: Hochgenuss); Penguin-Leseprobe zur Verbindung Joyce–Svevo."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Das lustigste Buch über Raucher, Ehemänner und Ausreden, das je geschrieben wurde. (sinngemäß aus Wissen)",
   "links": links("Zenos Gewissen", "Italo Svevo")
  },
  "alternativen": [
   {"produkt": "Auf der Suche nach der verlorenen Zeit", "hersteller": "Marcel Proust", "wofuer": "Erinnerung, Zeit und Gesellschaft in sieben Bänden (Platz 8 bei Zane)"},
   {"produkt": "Mrs Dalloway / Zum Leuchtturm", "hersteller": "Virginia Woolf", "wofuer": "Bewusstseinsstrom in kurzer, zugänglicher Form"},
   {"produkt": "Der Process", "hersteller": "Franz Kafka", "wofuer": "das Modell des modernen Albtraums (siehe auch deutsche Literatur)"},
   {"produkt": "Der große Gatsby", "hersteller": "F. Scott Fitzgerald", "wofuer": "kurz, glänzend, Platz 2 der Modern-Library-Liste"},
   {"produkt": "Schall und Wahn", "hersteller": "William Faulkner", "wofuer": "Südstaaten-Familie aus vier Blickwinkeln"}
  ],
  "fuer_wen": "Fortgeschritten (Ulysses); Einsteiger nehmen besser Zenos Gewissen oder Gatsby",
  "lesezeit_ca_h": 35,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Englisches Original in der EU seit 2012 gemeinfrei; deutsche Übersetzungen geschützt.",
  "kostenlos_lesen_url": "https://www.gutenberg.org/ebooks/4300",
  "worauf_achten": ["Einen Begleiter oder kommentierte Ausgabe nutzen – Joyce steckt voller Anspielungen.", "Nicht abschrecken lassen: Kapitel einzeln genießen, schwierige Stellen überspringen ist erlaubt."],
  "vermeiden": ["Ulysses als allerersten Klassiker überhaupt – erst Kürzeres der Moderne lesen"],
  "quellen": [
   Q_MODLIB, Q_BOKKLUBBEN,
   q("Suhrkamp Logbuch: Harald Beck über die Revision der Ulysses-Übersetzung", "https://logbuch-suhrkamp.de/harald-beck/uebersetzen-ist-ein-asymptotisches-handwerk", "verlag"),
   q("Perlentaucher: Svevo, Zenos Gewissen (Manesse 2011)", "https://www.perlentaucher.de/buch/italo-svevo/zenos-gewissen-roman-2011.html", "rezension"),
   q("Project Gutenberg: Ulysses (englisches Original)", "https://www.gutenberg.org/ebooks/4300", "gemeinfrei_text")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Aktueller Preis der Suhrkamp-Taschenbuchausgabe; Gutenberg-Link"
 },
 {
  "id": "lateinamerika",
  "name": "Lateinamerika",
  "warum_wichtig": "Der lateinamerikanische „Boom“ der 1960er-Jahre hat mit dem magischen Realismus die Weltliteratur verändert.",
  "gral": {
   "produkt": "Hundert Jahre Einsamkeit",
   "hersteller": "Gabriel García Márquez",
   "jahr": "1967",
   "sprache_original": "Spanisch",
   "deutsche_ausgabe": "Neuübersetzung von Dagmar Ploetz (Kiepenheuer & Witsch 2017; Fischer-Taschenbuch 2019, ISBN 978-3-596-90705-2); ältere Übersetzung von Curt Meyer-Clason",
   "preis_ca_eur": 14,
   "preis_hinweis": "ca., Taschenbuch (nicht neu geprüft)",
   "warum": "Sieben Generationen der Familie Buendía im erfundenen Dorf Macondo: Gründung, Bürgerkriege, Bananenplantage, Liebe, Wahnsinn und Untergang – erzählt so, dass fliegende Teppiche und Massaker im selben ruhigen Ton berichtet werden. Der Roman wurde weltweit zig Millionen Mal verkauft (Schätzungen um 50 Millionen) und wurde zum Inbegriff des magischen Realismus. García Márquez erhielt 1982 den Literaturnobelpreis.",
   "einzigartig": {
    "was_nur_er_kann": "Wunder und Alltag stehen gleichberechtigt nebeneinander – niemand im Dorf wundert sich, wenn es jahrelang regnet oder eine Frau in den Himmel auffährt.",
    "gegenueber": "Europäische Fantastik trennt Traum und Wirklichkeit; hier sind sie eins, erzählt mit der Stimme einer Großmutter.",
    "beleg": "Perlentaucher zur Ploetz-Neuübersetzung; Verkaufsschätzungen laut Presseberichten zur Serienverfilmung; Nobelpreis 1982 (aus Wissen)."
   },
   "links": links("Hundert Jahre Einsamkeit", "García Márquez")
  },
  "preis_leistung": {
   "produkt": "Ältere Übersetzung von Curt Meyer-Clason – gebraucht oder aus der Bibliothek",
   "hersteller": "García Márquez / Übersetzung Curt Meyer-Clason",
   "preis_ca_eur": 4,
   "preis_hinweis": "ca., gebrauchtes Taschenbuch; nicht gemeinfrei, daher kein kostenloser Volltext",
   "warum": "Die ältere Übersetzung war jahrzehntelang die deutsche Standardfassung und liegt in vielen Haushalten und Antiquariaten – gebraucht oft für wenige Euro. Die Neuübersetzung von Ploetz gilt als stilistisch näher am Original, die alte ist aber gut lesbar.",
   "einzigartig": {
    "was_nur_er_kann": "Günstigster Weg zum ganzen Roman.",
    "gegenueber": "Ploetz ist frischer und genauer.",
    "beleg": "Perlentaucher (Rezensionen zur Neuübersetzung im Vergleich)."
   },
   "links": links("Hundert Jahre Einsamkeit", "García Márquez", "Meyer-Clason")
  },
  "geheimtipp": {
   "produkt": "Pedro Páramo",
   "hersteller": "Juan Rulfo",
   "jahr": "1955",
   "deutsche_ausgabe": "Neu übersetzt von Dagmar Ploetz (Hanser 2008, rund 175 Seiten); Erstübersetzung Mariana Frenk 1958",
   "preis_ca_eur": 18,
   "preis_hinweis": "ca., gebunden; als Taschenbuch günstiger (nicht neu geprüft)",
   "warum": "Ein junger Mann sucht in einem verlassenen mexikanischen Dorf seinen Vater – und merkt nach und nach, dass er mit Toten spricht. Nur rund 175 Seiten, aber eines der dichtesten Bücher Lateinamerikas. García Márquez sagte, er habe es so oft gelesen, bis er es auswendig konnte; ohne Rulfo gäbe es Macondo vielleicht nicht.",
   "einzigartig": {
    "was_nur_er_kann": "Ein ganzer Roman aus Stimmen von Verstorbenen, in Bruchstücken erzählt – an einem Abend gelesen, monatelang im Kopf.",
    "gegenueber": "Hundert Jahre Einsamkeit ist ausladend; Pedro Páramo ist die verdichtete, düstere Urform des magischen Realismus.",
    "beleg": "Auf der Bokklubben-Liste 2002; Falter und Perlentaucher (García Márquez kannte es auswendig; Ploetz-Neuübersetzung 2008)."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Beim zweiten Lesen versteht man erst, wie genau alles gebaut ist – also gleich zweimal lesen. (sinngemäß aus Wissen)",
   "links": links("Pedro Páramo", "Juan Rulfo")
  },
  "alternativen": [
   {"produkt": "Fiktionen", "hersteller": "Jorge Luis Borges", "wofuer": "kurze, rätselhafte Erzählungen über Labyrinthe und unendliche Bibliotheken"},
   {"produkt": "Rayuela – Himmel und Hölle", "hersteller": "Julio Cortázar", "wofuer": "Roman, den man in verschiedenen Reihenfolgen lesen kann"},
   {"produkt": "Die nachträglichen Memoiren des Brás Cubas", "hersteller": "Joaquim Maria Machado de Assis", "wofuer": "Brasiliens großer Klassiker, erzählt von einem Toten (1881)"},
   {"produkt": "Das Geisterhaus", "hersteller": "Isabel Allende", "wofuer": "populärer Familienroman im Geist des magischen Realismus"},
   {"produkt": "Gespräch in der Kathedrale", "hersteller": "Mario Vargas Llosa", "wofuer": "politischer Großroman über Peru"}
  ],
  "fuer_wen": "Einsteiger",
  "lesezeit_ca_h": 14,
  "gemeinfrei": False,
  "gemeinfrei_hinweis": "García Márquez starb 2014 – Werk und Übersetzungen urheberrechtlich geschützt.",
  "kostenlos_lesen_url": None,
  "worauf_achten": ["Stammbaum der Familie Buendía griffbereit halten (in vielen Ausgaben vorne abgedruckt) – viele Figuren heißen gleich."],
  "vermeiden": [],
  "quellen": [
   Q_BOKKLUBBEN,
   q("Perlentaucher: García Márquez, Hundert Jahre Einsamkeit (Ploetz)", "https://perlentaucher.de/buch/gabriel-garcia-marquez/hundert-jahre-einsamkeit.html", "rezension"),
   q("Perlentaucher: Rulfo, Pedro Páramo (Ploetz 2008)", "https://www.perlentaucher.de/buch/juan-rulfo/pedro-paramo.html", "rezension"),
   q("Falter: Die Toten sind so geschwätzig wie wir (zu Pedro Páramo)", "https://www.falter.at/zeitung/20081210/die-toten-sind-so-geschwaetzig-wie-wir", "rezension"),
   q("Wikipedia: Pedro Páramo", "https://en.wikipedia.org/wiki/Pedro_P%C3%A1ramo", "lexikon")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Taschenbuchpreise; Verkaufszahlen sind Schätzungen"
 },
 {
  "id": "china",
  "name": "China",
  "warum_wichtig": "Die chinesische Erzählkunst ist eine der ältesten der Welt – ihre klassischen Romane kennt in China jedes Kind.",
  "gral": {
   "produkt": "Der Traum der roten Kammer (Hongloumeng)",
   "hersteller": "Cao Xueqin (Schluss vermutlich von Gao E)",
   "jahr": "Mitte 18. Jh., gedruckt 1791",
   "sprache_original": "Chinesisch",
   "deutsche_ausgabe": "Vollständig: Rainer Schwarz und Martin Woesler, „Der Traum der Roten Kammer oder Die Geschichte vom Stein“ (Europäischer Universitätsverlag Bochum 2006, 3 Bände). Gekürzt, aber berühmt: Franz Kuhn (Insel, u. a. insel taschenbuch 1772).",
   "preis_ca_eur": 15,
   "preis_hinweis": "ca., gekürzte Kuhn-Fassung (oft gebraucht); die vollständige dreibändige Ausgabe ist deutlich teurer (Preis nicht geprüft)",
   "warum": "Aufstieg und Niedergang einer reichen Adelsfamilie in Peking, erzählt aus der Welt der Frauengemächer und Gärten – mit Hunderten von Figuren, Gedichten, Festen und einer tragischen Liebe zwischen dem jungen Baoyu und seiner Cousine Daiyu. Der Roman gilt als Höhepunkt des klassischen chinesischen Romans; um ihn ist in China sogar eine eigene Forschungsrichtung entstanden.",
   "einzigartig": {
    "was_nur_er_kann": "Ein vollständiges Bild des Alltagslebens einer Großfamilie des 18. Jahrhunderts – vom Essen über Medizin bis zur Dichtkunst – mit großer psychologischer Feinheit.",
    "gegenueber": "Die anderen klassischen Romane Chinas (Reise nach dem Westen, Die Räuber vom Liangshan-Moor, Die Drei Reiche) sind Abenteuer- und Heldenerzählungen; dieser ist ein Familien- und Gesellschaftsroman.",
    "beleg": "OAG Hamburg (Nachruf auf Rainer Schwarz: erste vollständige deutsche Übersetzung); Europäischer Universitätsverlag; Rang als Höhepunkt des klassischen Romans ist Konsens der Sinologie (aus Wissen)."
   },
   "links": links("Der Traum der roten Kammer", "Cao Xueqin")
  },
  "preis_leistung": {
   "produkt": "Franz Kuhns gekürzte Fassung – gebraucht oder aus der Bibliothek",
   "hersteller": "Cao Xueqin / Übertragung Franz Kuhn",
   "preis_ca_eur": 6,
   "preis_hinweis": "ca., gebrauchtes Insel-Taschenbuch (rund 830 Seiten)",
   "warum": "Kuhn hat den riesigen Roman 1932 auf ein lesbares Maß gekürzt und damit in Deutschland bekannt gemacht. Für einen ersten Eindruck reicht das völlig; wer danach süchtig ist, greift zur vollständigen Bochumer Ausgabe aus der Bibliothek.",
   "einzigartig": {
    "was_nur_er_kann": "Bewältigbarer Einstieg in ein 2.500-Seiten-Werk.",
    "gegenueber": "Die vollständige Übersetzung bietet alles, ist aber teuer und sehr lang.",
    "beleg": "Deutsche Digitale Bibliothek (gekürzte Ausgaben Kuhn); OAG Hamburg."
   },
   "links": links("Der Traum der roten Kammer", "Franz Kuhn")
  },
  "geheimtipp": {
   "produkt": "Die wahre Geschichte des Ah Q",
   "hersteller": "Lu Xun",
   "jahr": "1921/1922",
   "deutsche_ausgabe": "In der Lu-Xun-Werkausgabe des Unionsverlags (hg. von Wolfgang Kubin, 1994), u. a. im Erzählband „Applaus“",
   "preis_ca_eur": 12,
   "preis_hinweis": "ca., Taschenbuch/gebraucht (nicht neu geprüft); chinesisches Original kostenlos",
   "warum": "Ein armer Tagelöhner redet sich jede Demütigung als „geistigen Sieg“ schön – bis er in den Wirren der Revolution von 1911 sinnlos hingerichtet wird. Die kurze Satire gilt als Gründungswerk der modernen chinesischen Literatur; Lu Xun ist in China so präsent wie hier Goethe, im Westen aber kaum bekannt. In zwei Stunden gelesen.",
   "einzigartig": {
    "was_nur_er_kann": "Eine Figur, deren Name in China zum Sprichwort für Selbstbetrug geworden ist – Gesellschaftskritik in Novellenlänge.",
    "gegenueber": "Die klassischen Romane sind riesig und höfisch; Lu Xun schreibt knapp, modern und in Umgangssprache.",
    "beleg": "NOAG-Rezension (Uni Hamburg) zur sechsbändigen Unionsverlag-Ausgabe 1994; Britannica-Eintrag zum Werk; chinesischer Volltext bei Project Gutenberg."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Bitterböse und komisch – man erkennt Ah-Q-Verhalten danach überall. (sinngemäß aus Wissen)",
   "kostenlos_url": "https://www.gutenberg.org/ebooks/25332",
   "links": links("Applaus Erzählungen", "Lu Xun")
  },
  "alternativen": [
   {"produkt": "Die Reise nach dem Westen", "hersteller": "Wu Cheng'en (zugeschrieben)", "wofuer": "der Affenkönig auf Pilgerreise – Abenteuerklassiker"},
   {"produkt": "Die Räuber vom Liangshan-Moor", "hersteller": "Shi Nai'an (zugeschrieben)", "wofuer": "Räuberbande als Volkshelden"},
   {"produkt": "Daodejing", "hersteller": "Laozi", "wofuer": "das meistübersetzte chinesische Buch (Philosophie, sehr kurz)"},
   {"produkt": "Das rote Kornfeld", "hersteller": "Mo Yan", "wofuer": "Literaturnobelpreis 2012, Landleben und Krieg"},
   {"produkt": "Die drei Sonnen", "hersteller": "Liu Cixin", "wofuer": "der weltweit erfolgreichste chinesische Science-Fiction-Roman"}
  ],
  "fuer_wen": "Fortgeschritten (Rote Kammer); Einsteiger beginnen mit Lu Xun",
  "lesezeit_ca_h": 25,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original aus dem 18. Jahrhundert gemeinfrei; die deutschen Übersetzungen (Kuhn †1961, Schwarz/Woesler) sind geschützt. Ein geprüfter kostenloser deutscher Volltext ist nicht bekannt.",
  "kostenlos_lesen_url": None,
  "worauf_achten": ["Gekürzt (Kuhn) oder vollständig (Schwarz/Woesler)? Vor dem Kauf prüfen.", "Personenverzeichnis nutzen – es gibt Hunderte Figuren."],
  "vermeiden": ["Billige Ausgaben ohne Angabe, ob gekürzt"],
  "quellen": [
   q("OAG Hamburg (NOAG 2007): Rainer Schwarz zur vollständigen Übersetzung", "https://www.oag.uni-hamburg.de/noag/noag-181-182-2007/noag2007-11.pdf", "studie"),
   q("Europäischer Universitätsverlag: Der Traum der Roten Kammer", "https://universitaetsverlag.com/9783865150103.html", "verlag"),
   q("NOAG 1994: Rezension der Lu-Xun-Werkausgabe (Unionsverlag)", "https://www.oag.uni-hamburg.de/noag/noag-155-156-1994/noag-1994-rez-01.pdf", "rezension"),
   q("Britannica: The True Story of Ah Q", "https://www.britannica.com/topic/The-True-Story-of-Ah-Q", "lexikon"),
   q("Project Gutenberg: 阿Q正傳 (chinesisches Original)", "https://www.gutenberg.org/ebooks/25332", "gemeinfrei_text")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Lieferbarkeit und Preise der deutschen Ausgaben"
 },
 {
  "id": "japan",
  "name": "Japan",
  "warum_wichtig": "Japans Literatur hat schon um das Jahr 1000 Werke hervorgebracht, die heute als frühe Romane der Weltliteratur gelten.",
  "gral": {
   "produkt": "Die Geschichte vom Prinzen Genji (Genji monogatari)",
   "hersteller": "Murasaki Shikibu",
   "jahr": "um 1000–1010",
   "sprache_original": "Japanisch (Hofsprache der Heian-Zeit)",
   "deutsche_ausgabe": "Oscar Benl, vollständig übersetzt (Manesse 1966; Neuausgabe 2014, 1.928 Seiten, ISBN 978-3-7175-2364-2)",
   "preis_ca_eur": 60,
   "preis_hinweis": "Manesse-Neuausgabe laut Perlentaucher 59,95 €; gebraucht und in Bibliotheken günstiger",
   "warum": "Eine Hofdame erzählt vom schönen, begabten Prinzen Genji, seinen Liebschaften und seinem Leben am Kaiserhof – und später vom Leben seiner Nachkommen. Das Werk gilt als einer der ersten Romane der Welt überhaupt, geschrieben von einer Frau, fast 600 Jahre vor Don Quijote. Es prägt Japans Kultur bis heute, von Malerei bis Manga.",
   "einzigartig": {
    "was_nur_er_kann": "Psychologisch feines Erzählen über Gefühle, Vergänglichkeit und Schönheit – im 11. Jahrhundert, in einer Länge von über 50 Kapiteln.",
    "gegenueber": "Europäische Literatur dieser Zeit besteht vor allem aus Heldenepen und Heiligenlegenden; Genji ist ein Roman über Innenleben.",
    "beleg": "Perlentaucher zur Manesse-Neuausgabe; Nachruf auf Oscar Benl (Uni Hamburg: erster Abendländer mit vollständiger Übersetzung)."
   },
   "links": links("Die Geschichte vom Prinzen Genji", "Murasaki Shikibu")
  },
  "preis_leistung": {
   "produkt": "Benl-Übersetzung gebraucht oder aus der Bibliothek",
   "hersteller": "Murasaki Shikibu / Übersetzung Oscar Benl",
   "preis_ca_eur": 20,
   "preis_hinweis": "ca., ältere Manesse-Ausgaben gebraucht; Bibliothek kostenlos",
   "warum": "Die zweibändigen Manesse-Ausgaben von 1966 und spätere Auflagen sind antiquarisch oft deutlich günstiger als die Neuausgabe. Bei einem Werk dieser Länge lohnt sich zuerst die Ausleihe.",
   "einzigartig": {
    "was_nur_er_kann": "Vollständiger Text zum Bruchteil des Neupreises.",
    "gegenueber": "Taschenbuchausgaben anderer Verlage vor dem Kauf auf Übersetzer und Vollständigkeit prüfen.",
    "beleg": "Katalogeinträge (CiNii) zur Manesse-Ausgabe 1966."
   },
   "links": links("Genji Benl Manesse", "Murasaki")
  },
  "geheimtipp": {
   "produkt": "Das Kopfkissenbuch",
   "hersteller": "Sei Shōnagon",
   "jahr": "um 1000",
   "deutsche_ausgabe": "Michael Stein, erstmals vollständig und kommentiert aus dem Japanischen (Manesse 2015, ISBN 978-3-7175-2314-7)",
   "preis_ca_eur": 30,
   "preis_hinweis": "ca., gebunden (nicht neu geprüft)",
   "warum": "Eine Hofdame, Zeitgenossin und Rivalin Murasakis, sammelt Listen, Beobachtungen und spitze Bemerkungen: „Dinge, die das Herz schneller schlagen lassen“, „Dinge, die ärgerlich sind“. Die kurzen Einträge wirken wie ein Blog aus dem Jahr 1000 – witzig, eitel, scharfsinnig. Außerhalb Japans kennt es kaum jemand.",
   "einzigartig": {
    "was_nur_er_kann": "Eine ganz persönliche Stimme vor über 1.000 Jahren – Listen und Momentaufnahmen statt durchgehender Handlung, in Häppchen lesbar.",
    "gegenueber": "Genji ist ein langer Roman; das Kopfkissenbuch kann man aufschlagen, wo man will.",
    "beleg": "Verlagsangaben Manesse/Penguin; Perlentaucher (Arno Widmann, Februar 2016)."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Man merkt, dass sich Menschen in tausend Jahren kaum verändert haben – sie ärgern sich über dieselben Kleinigkeiten. (sinngemäß aus Wissen)",
   "links": links("Kopfkissenbuch", "Sei Shonagon")
  },
  "alternativen": [
   {"produkt": "Ich der Kater", "hersteller": "Natsume Sōseki", "wofuer": "satirischer Klassiker der Meiji-Zeit (dt. von Otto Putz)"},
   {"produkt": "Kokoro", "hersteller": "Natsume Sōseki", "wofuer": "einer der meistverkauften Romane Japans – eine deutsche Ausgabe war nicht sicher nachweisbar, englisch bei Penguin"},
   {"produkt": "Schneeland", "hersteller": "Yasunari Kawabata", "wofuer": "Literaturnobelpreis 1968, leise Liebesgeschichte"},
   {"produkt": "Auf schmalen Pfaden durchs Hinterland", "hersteller": "Matsuo Bashō", "wofuer": "das berühmte Haiku-Reisetagebuch"},
   {"produkt": "Kafka am Strand", "hersteller": "Haruki Murakami", "wofuer": "der international bekannteste japanische Gegenwartsautor"}
  ],
  "fuer_wen": "Fortgeschritten (Genji); Kopfkissenbuch auch für Einsteiger",
  "lesezeit_ca_h": 55,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original gemeinfrei; die vollständigen deutschen Übersetzungen (Benl, Stein) sind geschützt. Kein geprüfter kostenloser deutscher Volltext.",
  "kostenlos_lesen_url": None,
  "worauf_achten": ["Viele Figuren tragen Titel statt Namen – Ausgaben mit Personenliste und Anmerkungen wählen."],
  "vermeiden": [],
  "quellen": [
   q("Perlentaucher: Murasaki Shikibu, Die Geschichte vom Prinzen Genji (Manesse 2014)", "https://www.perlentaucher.de/buch/murasaki-shikibu/die-geschichte-vom-prinzen-genji.html", "rezension"),
   q("Universität Hamburg: Nachruf auf Oscar Benl", "https://www.aai.uni-hamburg.de/japan/ueber-die-abteilung/medien-geschichte/benl-nachruf.pdf", "studie"),
   q("Penguin/Manesse: Sei Shonagon, Kopfkissenbuch", "https://www.penguin.de/buecher/sei-shonagon-kopfkissenbuch/buch/9783717523147", "verlag"),
   q("Perlentaucher: Vom Nachttisch geräumt (Arno Widmann zum Kopfkissenbuch)", "https://www.perlentaucher.de/vom-nachttisch-geraeumt/rosa-angehauchte-wolkenstreifen.html", "rezension"),
   q("Universität Yamaguchi: Studie zu Natsume Sōsekis deutschen Übersetzungen", "https://petit.lib.yamaguchi-u.ac.jp/23182/files/155463", "studie")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Preis Kopfkissenbuch; ob es inzwischen eine deutsche Kokoro-Ausgabe gibt"
 },
 {
  "id": "indien",
  "name": "Indien",
  "warum_wichtig": "Indiens Epen gehören zu den umfangreichsten und einflussreichsten Dichtungen der Menschheit – sie prägen Religion, Theater und Film bis heute.",
  "gral": {
   "produkt": "Mahabharata",
   "hersteller": "traditionell Vyasa zugeschrieben (über Jahrhunderte gewachsen)",
   "jahr": "etwa 4. Jh. v. Chr. bis 4. Jh. n. Chr. (Datierung unsicher)",
   "sprache_original": "Sanskrit",
   "deutsche_ausgabe": "„Mahabharata. Die große Erzählung von den Bharatas“ – Auszüge übersetzt, der Rest zusammengefasst und kommentiert von Georg von Simson (Verlag der Weltreligionen/Insel 2011, 927 Seiten). Die Bhagavad Gita, ein Teil des Epos, erschien in derselben Reihe gesondert.",
   "preis_ca_eur": None,
   "preis_hinweis": "Preis nicht geprüft, zeitweise vergriffen – gebraucht oder Bibliothek",
   "warum": "Zwei verwandte Fürstenfamilien, die Pandavas und die Kauravas, streiten um ein Königreich, bis es zur gewaltigen Schlacht von Kurukshetra kommt. Dazwischen stehen unzählige Mythen, Lehrgespräche und Nebengeschichten – mit rund 100.000 Doppelversen gilt es als eines der längsten Werke der Weltliteratur. Mitten darin steht die Bhagavad Gita, eines der meistgelesenen religiösen Bücher der Welt.",
   "einzigartig": {
    "was_nur_er_kann": "Verbindet Kriegsepos, Familiendrama, Philosophie und Religionslehre zu einem einzigen Werk – sinngemäß heißt es darin, was hier nicht steht, gibt es nirgends.",
    "gegenueber": "Das Ramayana ist kürzer und geradliniger (ein Held, eine Rettung); Homers Epen enthalten keine ausgearbeitete Philosophie.",
    "beleg": "Verlagsangaben zur Simson-Ausgabe (relbib-Katalog); Umfang und Stellung der Bhagavad Gita sind Lexikonwissen (aus Wissen)."
   },
   "links": links("Mahabharata", "Georg von Simson")
  },
  "preis_leistung": {
   "produkt": "Vollständige englische Übersetzung von K. M. Ganguli – kostenlos online",
   "hersteller": "Übersetzung Kisari Mohan Ganguli (1883–1896)",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei sacred-texts.com und Project Gutenberg (mehrere Bände); auf Deutsch günstiger Einstieg über eine Bhagavad-Gita-Taschenbuchausgabe (ca. 5–12 €)",
   "warum": "Die einzige vollständige Übersetzung, die gemeinfrei ist – alle 18 Bücher. Wer kein Englisch liest, beginnt günstig mit der Bhagavad Gita, dem bekanntesten Teil, und leiht sich Simsons Auswahl in der Bibliothek.",
   "einzigartig": {
    "was_nur_er_kann": "Gesamter Text kostenlos.",
    "gegenueber": "Simson ist auf Deutsch und lesbarer, aber gekürzt.",
    "beleg": "sacred-texts.com (einzige vollständige gemeinfreie Übersetzung); Project Gutenberg eBook 15474 u. a."
   },
   "kostenlos_url": "https://sacred-texts.com/hin/maha/",
   "links": links("Bhagavad Gita")
  },
  "geheimtipp": {
   "produkt": "Shakuntala (Abhijñānaśākuntalam)",
   "hersteller": "Kalidasa",
   "jahr": "um 4./5. Jh. n. Chr.",
   "deutsche_ausgabe": "Erste deutsche Fassung von Georg Forster (1791, über die englische Übersetzung von William Jones); verschiedene spätere Übersetzungen antiquarisch",
   "preis_ca_eur": 8,
   "preis_hinweis": "ca., antiquarisch; englische Übersetzung (Ryder) kostenlos online",
   "warum": "Ein König verliebt sich im Wald in die junge Shakuntala, vergisst sie durch einen Fluch – und erkennt sie erst durch einen verlorenen Ring wieder. Das berühmteste Drama des klassischen Indien löste 1791 in Deutschland eine Indien-Begeisterung aus; Goethe schrieb begeisterte Verse darauf, und das Vorspiel seines Faust soll davon angeregt sein. Heute liest es außerhalb Indiens kaum jemand.",
   "einzigartig": {
    "was_nur_er_kann": "Verbindet Naturpoesie, Liebe und Märchenmotive in einem eleganten Theaterstück – der Text, durch den Europa die Sanskrit-Dichtung entdeckte.",
    "gegenueber": "Das Mahabharata ist ein Ozean; Shakuntala ist ein einzelnes, feines Stück, an einem Abend gelesen.",
    "beleg": "Wikipedia (Shakuntala, Rezeption Forster/Goethe); Project Gutenberg eBook 16659 (Ryder). Faust-Bezug literaturgeschichtlich verbreitet, aus Wissen."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Wie ein indisches Shakespeare-Märchen – zart und überraschend modern. (sinngemäß aus Wissen)",
   "kostenlos_url": "https://www.gutenberg.org/ebooks/16659",
   "links": links("Sakuntala", "Kalidasa")
  },
  "alternativen": [
   {"produkt": "Ramayana", "hersteller": "Valmiki (zugeschrieben)", "wofuer": "die Geschichte von Rama und Sita, in ganz Süd- und Südostasien erzählt"},
   {"produkt": "Gitanjali", "hersteller": "Rabindranath Tagore", "wofuer": "Gedichte; Tagore erhielt 1913 als erster Nichteuropäer den Literaturnobelpreis"},
   {"produkt": "Mitternachtskinder", "hersteller": "Salman Rushdie", "wofuer": "Indiens Unabhängigkeit als magischer Roman, Booker-Preis 1981"},
   {"produkt": "Der Gott der kleinen Dinge", "hersteller": "Arundhati Roy", "wofuer": "Familientragödie in Kerala, Booker-Preis 1997"},
   {"produkt": "Panchatantra", "hersteller": "unbekannt", "wofuer": "indische Tierfabeln, Vorbild vieler Fabelsammlungen weltweit"}
  ],
  "fuer_wen": "Fortgeschritten (Mahabharata); Einsteiger beginnen mit Bhagavad Gita oder Shakuntala",
  "lesezeit_ca_h": 28,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und die englische Ganguli-Übersetzung gemeinfrei; Simsons deutsche Auswahl ist geschützt.",
  "kostenlos_lesen_url": "https://sacred-texts.com/hin/maha/",
  "worauf_achten": ["Fast alle deutschen Ausgaben sind Auswahlen oder Nacherzählungen – vor dem Kauf prüfen, was enthalten ist."],
  "vermeiden": ["Esoterik-Ausgaben ohne Angabe von Übersetzer und Vorlage"],
  "quellen": [
   q("relbib: Mahābhārata – Die große Erzählung von den Bhāratas (Simson)", "https://relbib.de/Record/1607014947", "katalog"),
   q("sacred-texts.com: The Mahabharata (Ganguli)", "https://sacred-texts.com/hin/maha/", "gemeinfrei_text"),
   q("Wikipedia: Kisari Mohan Ganguli", "https://en.wikipedia.org/wiki/Kisari_Mohan_Ganguli", "lexikon"),
   q("Wikipedia: Shakuntala (Theaterstück)", "https://en.wikipedia.org/wiki/Shakuntala_(play)", "lexikon"),
   q("Project Gutenberg: Translations of Shakuntala and Other Works (Ryder)", "https://www.gutenberg.org/ebooks/16659", "gemeinfrei_text")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Lieferbarkeit Simson-Ausgabe; deutsche Shakuntala-Ausgaben"
 }
]
