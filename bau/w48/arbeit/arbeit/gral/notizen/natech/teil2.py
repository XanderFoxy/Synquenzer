# Kategorien 5-8: Medizin & Körper, Mathematik, Informatik, Ingenieurwesen & Erfindungen
from hilfe import amazon, booklooker, frei, links, q

K = []

# 5 Medizin & Körper -----------------------------------------------------------
K.append({
 "id": "medizin-koerper",
 "name": "Medizin & Körper",
 "warum_wichtig": "Wer seinen Körper versteht, stellt dem Arzt bessere Fragen und fällt seltener auf Gesundheitsmythen herein.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Eine kurze Geschichte des menschlichen Körpers",
  "hersteller": "Bill Bryson",
  "jahr": 2019,
  "sprache_original": "Englisch (The Body. A Guide for Occupants)",
  "deutsche_ausgabe": "Übersetzt von Sebastian Vogel, Goldmann; gebunden 2020 (24 €), Taschenbuch September 2022 (672 Seiten, 16 €).",
  "preis_ca_eur": 16,
  "preis_hinweis": "Taschenbuch 16 € laut Verlagsangabe 2022; als Hörbuch und E-Book erhältlich",
  "warum": "Bryson reist vom Scheitel bis zur Sohle durch den Körper: Haut, Herz, Gehirn, Darm, Immunsystem, Schlaf, Geburt und Tod. Er fragt Ärzte und Forscher, erzählt die oft verrückte Geschichte medizinischer Entdeckungen und bleibt dabei erstaunlich genau. Ein Rundum-Überblick, den man nicht wie ein Lehrbuch, sondern wie einen Reisebericht liest.",
  "einzigartig": {
   "was_nur_er_kann": "Der ganze Körper in einem einzigen, unterhaltsamen Band – mit Medizingeschichte und aktuellem Forschungsstand.",
   "gegenueber": "‚Darm mit Charme‘ oder Bücher über einzelne Krankheiten gehen bei einem Thema tiefer; Bryson bietet den Gesamtüberblick.",
   "beleg": "Verlagsseite Penguin Random House (Goldmann) und Perlentaucher; Rezension bild der wissenschaft."
  },
  "links": links("Eine kurze Geschichte des menschlichen Körpers", "Bryson")
 },
 "fach_standardwerk": {
  "art": "Fach-Nachschlagewerk",
  "produkt": "Pschyrembel Klinisches Wörterbuch",
  "hersteller": "Pschyrembel-Redaktion (begründet auf Otto Dornblüth, benannt nach Willibald Pschyrembel)",
  "jahr": "Wurzel 1894; 270. Auflage",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "De Gruyter, 270. Auflage (269. Auflage 2023); auch als kostenpflichtiges Online-Angebot.",
  "preis_ca_eur": 60,
  "preis_hinweis": "ca.; ein Schweizer Händler nennt CHF 62,40 für die 270. Auflage, Euro-Preis nicht geprüft",
  "warum": "Der ‚Pschyrembel‘ ist das Nachschlagewerk, das in fast jeder Arztpraxis, Klinik und Pflegeschule im deutschsprachigen Raum steht. Er erklärt Fachbegriffe, Krankheiten, Untersuchungen und Wirkstoffe knapp und verlässlich – praktisch, wenn man einen Arztbrief verstehen will.",
  "einzigartig": {
   "was_nur_er_kann": "Über 125 Jahre gewachsene, laufend aktualisierte Fachsprache der Medizin in einem Band.",
   "gegenueber": "Laienlexika vereinfachen stärker; Lehrbücher wie der ‚Herold‘ (Innere Medizin) sind ausführlicher, aber nur für ein Fach.",
   "beleg": "Wikipedia ‚Pschyrembel Klinisches Wörterbuch‘; Rezension (Ursprung in Dornblüths Wörterbuch von 1894, ab 1901 ‚Klinisches Wörterbuch‘)."
  },
  "links": links("Pschyrembel Klinisches Wörterbuch", "De Gruyter")
 },
 "preis_leistung": {
  "produkt": "Bryson als Taschenbuch – oder kostenlos aus der Bibliothek",
  "hersteller": "Goldmann / öffentliche Bibliotheken",
  "preis_ca_eur": 16,
  "preis_hinweis": "Taschenbuch 16 €; in vielen Stadtbibliotheken und über die Onleihe auszuleihen (Bestand je nach Bibliothek)",
  "warum": "Das Taschenbuch kostet nur zwei Drittel der gebundenen Ausgabe und ist inhaltlich gleich. Wer gar nichts ausgeben will, leiht es aus – Bryson steht in praktisch jeder Bibliothek. Für Fragen zu einer konkreten Krankheit ist ein kostenloses, unabhängiges Portal wie gesundheitsinformation.de (IQWiG) oft verlässlicher als ein Buch.",
  "links": links("Eine kurze Geschichte des menschlichen Körpers Taschenbuch", "Bryson", "Eine kurze Geschichte des menschlichen Körpers") + [frei("gesundheitsinformation.de (IQWiG, kostenlos)", "https://www.gesundheitsinformation.de")]
 },
 "geheimtipp": {
  "produkt": "Sterblich sein. Was am Ende wirklich zählt",
  "hersteller": "Atul Gawande",
  "jahr": "2014 (deutsch 2015)",
  "deutsche_ausgabe": "S. Fischer 2015 (336 Seiten, 19,99 €), Fischer Taschenbuch 2017.",
  "preis_ca_eur": 13,
  "preis_hinweis": "ca., Taschenbuch; Preis nicht einzeln geprüft",
  "warum": "Ein Chirurg fragt, was Medizin tun soll, wenn sie nicht mehr heilen kann: im Alter, bei unheilbarer Krankheit, am Lebensende. Gawande erzählt von Patienten und vom Sterben seines eigenen Vaters und zeigt, welche Gespräche wirklich helfen. Ein Buch, das fast jede Familie irgendwann brauchen kann.",
  "einzigartig": {
   "was_nur_er_kann": "Gibt konkrete Fragen an die Hand, mit denen man mit Ärzten und Angehörigen über Ziele statt nur über Behandlungen spricht.",
   "gegenueber": "Mukherjee erzählt die große Geschichte des Krebses; Gawande bleibt beim Einzelnen und seinen Entscheidungen.",
   "beleg": "Perlentaucher (S. Fischer 2015, ISBN 9783100024411); Open Library (Taschenbuch 2017)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: sollte man lesen, bevor die Eltern alt werden, nicht erst danach. (sinngemäß aus Wissen)",
  "links": links("Sterblich sein", "Gawande")
 },
 "alternativen": [
  {"produkt": "Der König aller Krankheiten. Krebs – eine Biografie", "hersteller": "Siddhartha Mukherjee", "wofuer": "Geschichte der Krebsmedizin – Pulitzerpreis 2011, Wissensbuch des Jahres 2012"},
  {"produkt": "Darm mit Charme", "hersteller": "Giulia Enders", "wofuer": "Verdauung locker erklärt, internationaler Bestseller aus Deutschland (aus Wissen)"},
  {"produkt": "Sobotta Atlas der Anatomie", "hersteller": "Sobotta (Elsevier)", "wofuer": "der klassische Anatomie-Atlas im Medizinstudium (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Bryson, Gawande) bis Fachleute und Pflege (Pschyrembel)",
 "lesezeit_ca_h": 18,
 "gemeinfrei": False,
 "worauf_achten": [
  "Populäre Bücher ersetzen keine ärztliche Beratung – bei konkreten Beschwerden zählt die Diagnose.",
  "Beim Pschyrembel reicht für Laien auch eine ältere Auflage, bei Medikamenten und Leitlinien aber immer die neueste."
 ],
 "vermeiden": [
  "Wunderheilungs- und Entgiftungsbücher ohne Belege",
  "Diät-Bestseller, die eine einzelne Studie zur Regel machen"
 ],
 "quellen": [
  q("Penguin Random House: Bryson, Eine kurze Geschichte des menschlichen Körpers", "https://www.penguin.de/buecher/bill-bryson-eine-kurze-geschichte-des-menschlichen-koerpers/buch/9783442313983", "verlag"),
  q("Perlentaucher: Bryson, Eine kurze Geschichte des menschlichen Körpers", "https://www.perlentaucher.de/buch/bill-bryson/eine-kurze-geschichte-des-menschlichen-koerpers.html", "rezension"),
  q("Wikipedia: Pschyrembel Klinisches Wörterbuch", "https://en.wikipedia.org/wiki/Pschyrembel_Klinisches_W%C3%B6rterbuch", "lexikon"),
  q("Ex Libris: Pschyrembel, 270. Auflage", "https://www.exlibris.ch/de/buecher-buch/deutschsprachige-buecher/willibald-pschyrembel/pschyrembel-klinisches-woerterbuch/id/9783111318981/", "katalog"),
  q("Perlentaucher: Gawande, Sterblich sein", "https://perlentaucher.de/buch/atul-gawande/sterblich-sein.html", "rezension"),
  q("Perlentaucher: Mukherjee, Der König aller Krankheiten", "https://www.perlentaucher.de/buch/siddharta-mukherjee/der-koenig-aller-krankheiten.html", "rezension"),
  q("wissenschaft.de: Der König aller Krankheiten (Wissensbuch des Jahres)", "https://wissenschaft.de/artikel/der-koenig-aller-krankheiten-2", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Euro-Preis und Erscheinungsjahr Pschyrembel 270. Auflage; Taschenbuchpreis Gawande"
})

# 6 Mathematik -------------------------------------------------------------------
K.append({
 "id": "mathematik",
 "name": "Mathematik",
 "warum_wichtig": "Mathematik ist die Sprache aller Naturwissenschaften und Technik – und sie kann spannender sein als jeder Krimi.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Fermats letzter Satz. Die abenteuerliche Geschichte eines mathematischen Rätsels",
  "hersteller": "Simon Singh",
  "jahr": 1997,
  "sprache_original": "Englisch (Fermat's Last Theorem)",
  "deutsche_ausgabe": "Übersetzt von Klaus Fritz, dtv-Taschenbuch seit 2000 (368 Seiten, über 20 Auflagen).",
  "preis_ca_eur": 13,
  "preis_hinweis": "ca., dtv-Taschenbuch; Preis nicht einzeln geprüft; gebraucht ab ca. 3 €",
  "warum": "Ein Satz, den sich ein Jurist um 1637 an den Rand eines Buches schrieb, hielt die besten Köpfe 358 Jahre lang zum Narren – bis Andrew Wiles ihn nach sieben Jahren heimlicher Arbeit bewies. Singh erzählt diese Jagd und nimmt nebenbei die ganze Mathematikgeschichte von Pythagoras bis heute mit. Das Buch wurde ein internationaler Bestseller und hat vielen Lesern gezeigt, was Mathematiker eigentlich tun.",
  "einzigartig": {
   "was_nur_er_kann": "Macht einen echten Beweis der Spitzenforschung als Abenteuergeschichte erlebbar, ohne dass man ihn rechnen muss.",
   "gegenueber": "‚Gödel, Escher, Bach‘ ist tiefer und verspielter, aber viel schwerer; Lehrbücher erklären Methoden, nicht die Leidenschaft dahinter.",
   "beleg": "dtv-Verlagsangaben (ET 1.3.2000, 23. Auflage); Wikipedia ‚Fermat's Last Theorem (book)‘."
  },
  "links": links("Fermats letzter Satz", "Simon Singh")
 },
 "fach_standardwerk": {
  "art": "Fach-Nachschlagewerk",
  "produkt": "Taschenbuch der Mathematik (der ‚Bronstein‘)",
  "hersteller": "I. N. Bronstein, K. A. Semendjajew, G. Musiol, H. Mühlig",
  "jahr": "russisches Original 1945 (aus Wissen); 12. deutsche Auflage 2026",
  "sprache_original": "Russisch",
  "deutsche_ausgabe": "Verlag Europa-Lehrmittel (früher Harri Deutsch), 11. Auflage 2020 mit rund 1.280 Seiten, 12. Auflage 2026.",
  "preis_ca_eur": 45,
  "preis_hinweis": "Schätzung, Preis nicht geprüft; ältere Auflagen gebraucht ca. 10–20 €",
  "warum": "Der ‚Bronstein‘ ist seit Jahrzehnten das Formel- und Nachschlagewerk, das Ingenieure, Physiker und Studierende neben sich liegen haben: Algebra, Analysis, Geometrie, Statistik, Integraltafeln. Er beweist wenig, sondern zeigt schnell, wie man etwas rechnet.",
  "einzigartig": {
   "was_nur_er_kann": "Fast die ganze angewandte Mathematik auf über 1.200 Seiten, inklusive umfangreicher Integraltafel – ideal zum schnellen Nachschlagen.",
   "gegenueber": "Papula oder Lehrbücher der Analysis erklären ausführlicher, decken aber nur Teile ab.",
   "beleg": "Europa-Lehrmittel (Leseprobe 12. Auflage); KIT-Katalog; Wikipedia ‚Handbook of Mathematics‘ (Verlagswechsel 2013)."
  },
  "links": links("Taschenbuch der Mathematik", "Bronstein")
 },
 "preis_leistung": {
  "produkt": "Bronstein – ältere Auflage gebraucht",
  "hersteller": "Harri Deutsch / Europa-Lehrmittel",
  "preis_ca_eur": 15,
  "preis_hinweis": "gebraucht ca. 10–20 € (Schätzung nach Marktplatz-Angeboten)",
  "warum": "Formeln veralten nicht: Für Schule, Studium und Beruf leistet eine gebrauchte ältere Auflage fast dasselbe wie die neue. Fürs Lesevergnügen ist das dtv-Taschenbuch von Singh gebraucht für wenige Euro zu haben.",
  "links": [booklooker("Bronstein Taschenbuch der Mathematik"), booklooker("Fermats letzter Satz")]
 },
 "geheimtipp": {
  "produkt": "Was ist Mathematik?",
  "hersteller": "Richard Courant, Herbert Robbins",
  "jahr": "1941 (deutsch 1962)",
  "deutsche_ausgabe": "Springer, 5. Auflage (2001, Taschenbuch 2010).",
  "preis_ca_eur": 40,
  "preis_hinweis": "Schätzung; gebraucht deutlich günstiger",
  "warum": "Zwei große Mathematiker zeigen, wie Mathematik wirklich aussieht: Zahlen, Konstruktionen mit Zirkel und Lineal, Topologie, Grenzwerte, Infinitesimalrechnung – mit echten Ideen statt bloßer Rechenrezepte. Das Buch ist seit über 80 Jahren im Druck und schlägt die Brücke zwischen Schulmathematik und Universität.",
  "einzigartig": {
   "was_nur_er_kann": "Führt Neugierige ohne Studium bis an echte mathematische Gedanken heran – mit Beweisen, die man nachvollziehen kann.",
   "gegenueber": "Singh erzählt Geschichten über Mathematik; Courant und Robbins lassen einen selbst Mathematik machen.",
   "beleg": "Springer-Verlagsseite (5. Auflage, Reihe ‚Golden Oldies‘); Wikipedia ‚What Is Mathematics?‘."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Buch, das man gern vor dem Studium gelesen hätte; man braucht Stift und Papier. (sinngemäß aus Wissen)",
  "links": links("Was ist Mathematik", "Courant Robbins")
 },
 "alternativen": [
  {"produkt": "Gödel, Escher, Bach", "hersteller": "Douglas R. Hofstadter", "wofuer": "Logik, Selbstbezug und Bewusstsein – Pulitzerpreis 1980, sehr anspruchsvoll (aus Wissen)"},
  {"produkt": "Mathematik für Ingenieure und Naturwissenschaftler", "hersteller": "Lothar Papula", "wofuer": "das verbreitete Lehrbuch zum Rechnenlernen im Ingenieurstudium (aus Wissen)"},
  {"produkt": "Geheime Botschaften", "hersteller": "Simon Singh", "wofuer": "Geschichte der Verschlüsselung – vom Caesar-Code bis zum Internet (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Singh) bis Fortgeschritten (Courant/Robbins, Bronstein)",
 "lesezeit_ca_h": 10,
 "gemeinfrei": False,
 "worauf_achten": [
  "Der Bronstein ist ein Nachschlagewerk, kein Lehrbuch – zum Lernen braucht man zusätzlich ein erklärendes Buch.",
  "Prüfungen erlauben oft nur bestimmte Formelsammlungen; vorher nachfragen."
 ],
 "vermeiden": [
  "Rechentrick-Bücher, die ‚Mathe ohne Verstehen‘ versprechen"
 ],
 "quellen": [
  q("Lesejury/dtv: Simon Singh, Fermats letzter Satz", "https://www.lesejury.de/simon-singh/buecher/fermats-letzter-satz/9783423330527", "verlag"),
  q("Wikipedia: Fermat's Last Theorem (book)", "https://en.wikipedia.org/wiki/Fermat%27s_Last_Theorem_(book)", "lexikon"),
  q("Europa-Lehrmittel: Leseprobe Taschenbuch der Mathematik, 12. Auflage", "https://www.europa-lehrmittel.de/leseprobe/56702-12.pdf", "verlag"),
  q("Wikipedia: Bronshtein and Semendyayev (Handbook of Mathematics)", "https://en.wikipedia.org/wiki/Handbook_of_Mathematics", "lexikon"),
  q("Springer: Courant/Robbins, Was ist Mathematik?", "https://www.springer.com/de/book/9783540637776", "verlag"),
  q("Wikipedia: What Is Mathematics?", "https://en.wikipedia.org/wiki/What_Is_Mathematics%3F", "lexikon")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preise Bronstein 12. Auflage und Courant/Robbins; Jahr des russischen Originals (aus Wissen)"
})

# 7 Informatik & Programmieren -------------------------------------------------------
K.append({
 "id": "informatik-programmieren",
 "name": "Informatik & Programmieren",
 "warum_wichtig": "Computer bestimmen Arbeit und Alltag – wer weiß, wie sie im Innersten funktionieren, lässt sich weniger vormachen.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Code. Wie Computer funktionieren",
  "hersteller": "Charles Petzold",
  "jahr": "1999 (2. Auflage 2022)",
  "sprache_original": "Englisch (Code: The Hidden Language of Computer Hardware and Software)",
  "deutsche_ausgabe": "mitp, Juli 2023 (Übersetzung der 2. Auflage, 472 Seiten).",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, Preis nicht geprüft",
  "warum": "Petzold baut einen Computer im Kopf des Lesers – vom Morsecode und der Taschenlampe über Relais und Logikgatter bis zu Speicher, Prozessor und Maschinensprache. Schritt für Schritt versteht man, wie aus Strom Rechnen wird. Seit 1999 empfehlen Programmierer das Buch Einsteigern, die das ‚Warum‘ hinter der Software verstehen wollen.",
  "einzigartig": {
   "was_nur_er_kann": "Erklärt den Computer von ganz unten, ohne Vorwissen, und kommt trotzdem bis zur echten Prozessorarbeit.",
   "gegenueber": "Programmierbücher lehren eine Sprache, aber nicht, was darunter passiert; Fachbücher zur Rechnerarchitektur setzen Studium voraus.",
   "beleg": "jpc und O'Reilly-Leseprobe zur deutschen Ausgabe (mitp 2023); Empfehlung als Klassiker: aus Wissen."
  },
  "links": links("Code Wie Computer funktionieren", "Petzold")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Algorithmen – Eine Einführung",
  "hersteller": "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
  "jahr": "1990 (englisch, aus Wissen); 4. englische Auflage 2022",
  "sprache_original": "Englisch (Introduction to Algorithms)",
  "deutsche_ausgabe": "De Gruyter (früher Oldenbourg); 4. Auflage 2013 mit 1.319 Seiten, vollständig überarbeitete Neuauflage Oktober 2025 (rund 1.380 Seiten, 150 neue Übungen).",
  "preis_ca_eur": 90,
  "preis_hinweis": "Schätzung, Preis nicht geprüft; in Hochschulbibliotheken Standard",
  "warum": "Der ‚Cormen‘ (nach den Autoren oft ‚CLRS‘ genannt) ist das weltweit verbreitetste Lehrbuch der Algorithmen: Sortieren, Suchen, Graphen, dynamische Programmierung, Komplexität. Fast jedes Informatikstudium nutzt es, und es dient als Nachschlagewerk für Bewerbungsgespräche und Berufspraxis.",
  "einzigartig": {
   "was_nur_er_kann": "Jeder Algorithmus mit Pseudocode, Korrektheitsbeweis und Laufzeitanalyse – vollständig und genau.",
   "gegenueber": "Knuths ‚The Art of Computer Programming‘ ist tiefer, aber kaum als Einstieg nutzbar; Sedgewick ist praxisnäher, aber weniger umfassend.",
   "beleg": "De Gruyter und Schweitzer (Neuauflage 2025); KIT-Katalog (4. Auflage 2013). Verbreitung: aus Wissen."
  },
  "links": links("Algorithmen Eine Einführung", "Cormen")
 },
 "preis_leistung": {
  "produkt": "Automate the Boring Stuff with Python – kostenlos online",
  "hersteller": "Al Sweigart",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 € (englisch, Creative-Commons-Lizenz); gedruckt kostenpflichtig",
  "warum": "Ein komplettes Programmier-Einsteigerbuch, das vom Autor selbst frei ins Netz gestellt wurde. Man lernt Python an Aufgaben, die sofort Zeit sparen: Dateien umbenennen, Tabellen auswerten, Webseiten abfragen. Für Anfänger ohne Budget der beste Start.",
  "kostenlos_legal_url": "https://automatetheboringstuff.com/",
  "kostenlos_hinweis": "Vom Autor unter Creative-Commons-Lizenz frei gegeben, nicht gemeinfrei.",
  "links": [frei("automatetheboringstuff.com (kostenlos)", "https://automatetheboringstuff.com/")]
 },
 "geheimtipp": {
  "produkt": "The Elements of Computing Systems (Kurs ‚Nand to Tetris‘)",
  "hersteller": "Noam Nisan, Shimon Schocken",
  "jahr": "2005 (2. Auflage 2021, aus Wissen)",
  "deutsche_ausgabe": "nur englisch (MIT Press); keine deutsche Ausgabe bekannt",
  "preis_ca_eur": 0,
  "preis_hinweis": "Kursunterlagen und Projekte kostenlos (nicht-kommerziell); Buch gedruckt ca. 40–50 € (Schätzung)",
  "warum": "Man baut einen Computer selbst – aus einem einzigen Logikbaustein (NAND) über Prozessor, Assembler und Compiler bis zu einem Betriebssystem, auf dem am Ende ein Spiel wie Tetris läuft. Zwölf Projekte, alles am eigenen Rechner im Simulator. Wer das durchzieht, versteht Computer vollständig.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Hardware und Software in einem einzigen durchgängigen Bauprojekt – kein anderes Buch führt so lückenlos vom Gatter zum Programm.",
   "gegenueber": "Petzold erklärt dasselbe zum Lesen; Nand to Tetris lässt es einen selbst bauen.",
   "beleg": "nand2tetris.org (Kurs frei, Teil I Hardware Kap. 1–6, Teil II Software Kap. 7–12); Communications of the ACM."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das lehrreichste Projekt, das man als Selbstlerner machen kann – aber man braucht einige Wochen Durchhaltevermögen. (sinngemäß aus Wissen)",
  "kostenlos_legal_url": "https://www.nand2tetris.org/",
  "links": [frei("nand2tetris.org (Kurs kostenlos)", "https://www.nand2tetris.org/"), amazon("The Elements of Computing Systems Nisan Schocken")]
 },
 "alternativen": [
  {"produkt": "Structure and Interpretation of Computer Programs", "hersteller": "Harold Abelson, Gerald Jay Sussman", "wofuer": "der Klassiker über das Denken in Programmen, frei online (CC BY-SA 4.0 laut Wikipedia)"},
  {"produkt": "The Art of Computer Programming", "hersteller": "Donald E. Knuth", "wofuer": "das monumentale Grundlagenwerk – für Spezialisten (aus Wissen)"},
  {"produkt": "Moderne Betriebssysteme", "hersteller": "Andrew S. Tanenbaum", "wofuer": "das Standard-Lehrbuch zu Betriebssystemen (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Petzold, Automate) bis Fortgeschritten (Cormen, Nand to Tetris)",
 "lesezeit_ca_h": 14,
 "gemeinfrei": False,
 "worauf_achten": [
  "Bei Programmierbüchern auf die Sprachversion achten (z. B. Python 3) – veraltete Bücher frustrieren.",
  "Algorithmen-Lehrbücher lohnen sich erst, wenn man schon etwas programmieren kann."
 ],
 "vermeiden": [
  "‚In 24 Stunden lernen‘-Bücher und Kurse, die nur Befehle auswendig lernen lassen"
 ],
 "quellen": [
  q("jpc: Charles Petzold, Code (mitp 2023)", "https://www.jpc.de/jpcng/books/detail/-/art/charles-petzold-code/hnum/11476798", "katalog"),
  q("O'Reilly: Code – Wie Computer funktionieren (deutsche Leseprobe)", "https://www.oreilly.com/library/view/code-wie/9783747506301/Text/k00.html", "verlag"),
  q("De Gruyter: Cormen u. a., Algorithmen (Neuauflage)", "https://www.degruyterbrill.com/document/isbn/9783111327471/html", "verlag"),
  q("Automate the Boring Stuff with Python (offizielle Seite)", "https://automatetheboringstuff.com/", "verlag"),
  q("nand2tetris.org", "https://www.nand2tetris.org/", "institution"),
  q("Communications of the ACM: Nand to Tetris", "https://cacm.acm.org/research/nand-to-tetris-building-a-modern-computer-system-from-first-principles", "studie"),
  q("Wikipedia: Structure and Interpretation of Computer Programs", "https://en.wikipedia.org/wiki/Structure_and_Interpretation_of_Computer_Programs", "lexikon")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preise Petzold (mitp) und Cormen-Neuauflage; Erscheinungsjahre 1990/2005/2021 (aus Wissen)"
})

# 8 Ingenieurwesen & Erfindungen ---------------------------------------------------
K.append({
 "id": "ingenieurwesen-erfindungen",
 "name": "Ingenieurwesen & Erfindungen",
 "warum_wichtig": "Von der Schraube bis zum Smartphone: Wer Maschinen versteht, kann reparieren, verbessern und selbst erfinden.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Das neue große Mammut-Buch der Technik",
  "hersteller": "David Macaulay (mit Neil Ardley)",
  "jahr": "1988 (englisch), aktualisierte Neuausgabe 2024",
  "sprache_original": "Englisch (The Way Things Work)",
  "deutsche_ausgabe": "Dorling Kindersley, 30.09.2024 (408 Seiten, vollständig überarbeitet, u. a. mit Cybersicherheit); frühere Ausgaben bei Tessloff (1991, 1999).",
  "preis_ca_eur": 30,
  "preis_hinweis": "29,95 € laut Verlagsangabe (2024)",
  "warum": "Macaulay erklärt mit Hunderten detailreicher Zeichnungen, wie Hebel, Motoren, Kameras, Computer und Kraftwerke funktionieren – geordnet nach physikalischen Prinzipien statt nach Geräten. Ein liebenswertes Mammut führt durch das Buch. Es ist für Kinder gemacht und wird von Erwachsenen genauso gern gelesen; das Original wurde ein Bestseller der New York Times.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt in Schnittzeichnungen, dass tausend Geräte auf wenigen Grundprinzipien beruhen – so erkennt man Technik wieder, statt sie auswendig zu lernen.",
   "gegenueber": "Fotobasierte Technik-Lexika zeigen Geräte, erklären aber selten das gemeinsame Prinzip dahinter.",
   "beleg": "Dorling Kindersley (Verlagsangaben 2024); Katalog Technisches Museum Wien (Tessloff-Ausgabe 1999)."
  },
  "links": links("Das neue große Mammut-Buch der Technik", "Macaulay")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Dubbel – Taschenbuch für den Maschinenbau",
  "hersteller": "begründet von Heinrich Dubbel; herausgegeben u. a. von Beate Bender und Dietmar Göhlich",
  "jahr": "1914 (erste Auflage); 26. Auflage 2020",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Springer Vieweg, 26. Auflage 2020 in drei Bänden (Bd. 1 Grundlagen und Tabellen).",
  "preis_ca_eur": 150,
  "preis_hinweis": "Schätzung für das Gesamtwerk, nicht geprüft; über Hochschulbibliotheken oft als E-Book",
  "warum": "Der ‚Dubbel‘ ist seit über hundert Jahren das Nachschlagewerk der Maschinenbauer: Mechanik, Festigkeit, Werkstoffe, Maschinenelemente, Thermodynamik, Fertigung, Antriebe. Zwischen 1914 und 1994 wurden rund 920.000 Exemplare verkauft – kaum ein Ingenieur im deutschsprachigen Raum kommt an ihm vorbei.",
  "einzigartig": {
   "was_nur_er_kann": "Das gesammelte Ingenieurwissen des Maschinenbaus mit Berechnungsverfahren und Tabellen, von Fachleuten laufend aktualisiert.",
   "gegenueber": "Das ‚Tabellenbuch Metall‘ ist günstiger und für Ausbildung und Werkstatt ideal, aber knapper; ‚Hütte‘ deckt das Ingenieurwesen breiter, weniger tief ab.",
   "beleg": "Rezension (Springer-Fachzeitschrift 2012) zur 23. Auflage; TUM-Katalog zur 26. Auflage; Verkaufszahl laut Wikipedia."
  },
  "links": links("Dubbel Taschenbuch für den Maschinenbau", "Springer Vieweg", "Dubbel Taschenbuch für den Maschinenbau")
 },
 "preis_leistung": {
  "produkt": "Mammut-Buch der Technik – ältere Ausgabe gebraucht",
  "hersteller": "David Macaulay (Tessloff)",
  "preis_ca_eur": 8,
  "preis_hinweis": "gebraucht ca. 5–15 € (Schätzung nach Marktplatz-Angeboten)",
  "warum": "Die Grundprinzipien – Hebel, Zahnräder, Wärme, Elektrizität – sind in der Tessloff-Ausgabe von 1999 genauso gut erklärt. Es fehlt nur die neueste Digitaltechnik. Für Neugierige und Familien ist das der günstigste Weg zum Klassiker.",
  "links": [booklooker("Mammut-Buch der Technik")]
 },
 "geheimtipp": {
  "produkt": "Structures: Or Why Things Don't Fall Down",
  "hersteller": "J. E. Gordon",
  "jahr": 1978,
  "deutsche_ausgabe": "nur englisch; keine deutsche Übersetzung gefunden",
  "preis_ca_eur": 15,
  "preis_hinweis": "ca., englisches Taschenbuch; nicht einzeln geprüft",
  "warum": "Warum halten Brücken, Kathedralen, Flugzeugflügel und Knochen – und warum brechen manche plötzlich? Gordon, ein Mitbegründer der modernen Werkstoffwissenschaft, erklärt Spannung, Dehnung und Bruch mit Witz und vielen Alltagsbeispielen. Unter Ingenieuren gilt es als das Buch, das man Laien schenkt.",
  "einzigartig": {
   "was_nur_er_kann": "Macht Statik und Festigkeitslehre ohne Formelwust verständlich – von der Hängebrücke bis zum Kleid im Schrägschnitt.",
   "gegenueber": "Macaulay zeigt, wie Maschinen laufen; Gordon, warum Dinge halten oder versagen.",
   "beleg": "Händlerangaben (Springer-Nachdruck der Ausgabe 1978, 395 Seiten); buecher.de zum Autor. Ruf unter Ingenieuren: aus Wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: nach dem Buch sieht man in jeder Brücke und jedem Stuhl die Kräfte. (sinngemäß aus Wissen)",
  "links": [amazon("Structures Or Why Things Don't Fall Down Gordon"), booklooker("Structures Gordon")]
 },
 "alternativen": [
  {"produkt": "Tabellenbuch Metall", "hersteller": "Europa-Lehrmittel", "wofuer": "das Standard-Tabellenbuch in Ausbildung und Werkstatt (aus Wissen)"},
  {"produkt": "Das neue große Mammut-Buch der Technik", "hersteller": "David Macaulay", "wofuer": "als Geschenk für Kinder ab etwa 10 Jahren"},
  {"produkt": "Längengrad", "hersteller": "Dava Sobel", "wofuer": "die Geschichte einer Erfindung, die die Seefahrt veränderte (siehe Wissenschaftsgeschichte)"}
 ],
 "fuer_wen": "Einsteiger und Familien (Macaulay) bis Ingenieure (Dubbel)",
 "lesezeit_ca_h": 10,
 "gemeinfrei": False,
 "worauf_achten": [
  "Macaulay ist ein Blätter- und Nachschlagebuch – man muss es nicht von vorn bis hinten lesen.",
  "Für Ausbildung und Prüfung zählt oft eine bestimmte Auflage des Tabellenbuchs; vorher fragen."
 ],
 "vermeiden": [
  "‚Erfindungen, die die Industrie verheimlicht‘-Bücher ohne Quellen"
 ],
 "quellen": [
  q("Dorling Kindersley: Das neue große Mammut-Buch der Technik (Verlagsblatt)", "https://www.dorlingkindersley.de/9783831049691.pdf", "verlag"),
  q("Technisches Museum Wien, Katalog: Das neue Mammut-Buch der Technik (1999)", "https://webopac.technischesmuseum.at/Details/fullCatalogue/2731", "katalog"),
  q("Springer-Fachzeitschrift: Rezension Dubbel 23. Auflage", "https://link.springer.com/content/pdf/10.1007/s35148-012-0348-5.pdf", "rezension"),
  q("TUM-Katalog: Dubbel, Band 1 Grundlagen und Tabellen", "https://search.ub.tum.de/vufind/Record/DE-604.BV048597456", "katalog"),
  q("Thalia: J. E. Gordon, Structures", "https://www.thalia.de/shop/home/artikeldetails/A1032472741", "katalog")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preis Dubbel 26. Auflage bzw. Nachfolgeauflage; deutsche Übersetzung von Gordon (DNB-Suche)"
})
