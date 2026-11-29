# Teil 1: Kategorien 1–6 (Antike bis Roman des 19. Jahrhunderts)
from hilfe import links, q, Q_BOKKLUBBEN, Q_ZANE

KATEGORIEN = [
 {
  "id": "epos-antike",
  "name": "Epos der Antike",
  "warum_wichtig": "Die großen Heldenerzählungen sind die Urform des Erzählens – fast jede Reise-, Heimkehr- und Abenteuergeschichte steht auf ihren Schultern.",
  "gral": {
   "produkt": "Odyssee",
   "hersteller": "Homer",
   "jahr": "um 700 v. Chr. (mündlich gewachsen, später aufgeschrieben)",
   "sprache_original": "Altgriechisch",
   "deutsche_ausgabe": "Klassische Versübersetzung: Johann Heinrich Voß (1781). Genaue Prosaübersetzung: Wolfgang Schadewaldt (1958, Taschenbuch bei Rowohlt). Neuere Versfassung mit Kommentar: Kurt Steinmann (Manesse 2007, in der Kritik umstritten).",
   "preis_ca_eur": 12,
   "preis_hinweis": "ca., Taschenbuch je nach Übersetzung ca. 8–15 €; Voß kostenlos online (aus Wissen, Preise nicht einzeln geprüft)",
   "warum": "Odysseus braucht nach dem Trojanischen Krieg zehn Jahre für den Heimweg nach Ithaka – mit Zyklop, Sirenen, Zauberin Kirke und einer Heimkehr, bei der er erst als Bettler sein eigenes Haus zurückerobern muss. Die Odyssee ist die Mutter aller Reise- und Heimkehrgeschichten und wird bis heute ständig neu übersetzt, verfilmt und zitiert. Wörter wie „Odyssee“ oder „Mentor“ stammen direkt aus ihr.",
   "einzigartig": {
    "was_nur_er_kann": "Kunstvoll verschachtelte Erzählung: Ein großer Teil der Irrfahrt wird als Rückblick von Odysseus selbst erzählt – eine Technik, die fast 2.700 Jahre alt ist und bis heute in Romanen und Filmen benutzt wird.",
    "gegenueber": "Die Ilias erzählt nur wenige Wochen eines Krieges; das Gilgamesch-Epos ist älter, aber nur in Bruchstücken erhalten; Vergils Aeneis ahmt Homer bewusst nach.",
    "beleg": "Auf praktisch allen Kanonlisten der Weltliteratur vertreten (aus Wissen, nicht einzeln geprüft); Übersetzungsvergleich bei Perlentaucher."
   },
   "links": links("Odyssee", "Homer")
  },
  "preis_leistung": {
   "produkt": "Odyssee in der Übersetzung von Johann Heinrich Voß – kostenlos online",
   "hersteller": "Homer / Übersetzung J. H. Voß",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei Projekt Gutenberg-DE (auch als E-Book); als Taschenbuch mehrerer Verlage ca. 5–10 €",
   "warum": "Die Voß-Übersetzung gilt bis heute als Maßstab für Homer auf Deutsch und hat die deutsche Literatursprache geprägt. Sie ist gemeinfrei und kostet online nichts. Für Einsteiger etwas altertümlich – wer es leichter will, nimmt Schadewaldts Prosa.",
   "einzigartig": {
    "was_nur_er_kann": "Gibt den Hexameter-Rhythmus des Originals auf Deutsch wieder.",
    "gegenueber": "Prosaübersetzungen lesen sich leichter, verlieren aber den Klang.",
    "beleg": "Perlentaucher-Rezensionsüberblick: Voß als klassischer, nicht überholter Maßstab."
   },
   "kostenlos_url": "https://projekt-gutenberg.org/authors/homer/books/odyssee",
   "links": links("Odyssee Voß", "Homer")
  },
  "geheimtipp": {
   "produkt": "Das Gilgamesch-Epos",
   "hersteller": "unbekannt (babylonische Überlieferung)",
   "jahr": "Wurzeln um 2000 v. Chr., die bekannte Fassung aus Ninive um 1200 v. Chr.",
   "deutsche_ausgabe": "Neu übersetzt und kommentiert von Stefan M. Maul (C.H. Beck, 2005, mehrere Auflagen)",
   "preis_ca_eur": 26,
   "preis_hinweis": "ca., gebunden; Preis nicht neu geprüft",
   "warum": "Über tausend Jahre älter als Homer: Der König Gilgamesch verliert seinen Freund Enkidu und zieht los, um dem Tod zu entkommen. Es ist eine der ältesten erhaltenen Dichtungen der Menschheit, auf Tontafeln in Keilschrift überliefert – und erstaunlich modern in seiner Frage, was nach dem Tod bleibt. Kurz genug für ein Wochenende.",
   "einzigartig": {
    "was_nur_er_kann": "Enthält eine Sintflut-Erzählung, die deutlich älter ist als die biblische – ein direkter Blick in die frühesten Geschichten der Menschheit.",
    "gegenueber": "Homers Epen sind jünger und kennen diese Vorlagen nicht unmittelbar; Nacherzählungen glätten die Lücken der Tafeln, Mauls Ausgabe macht sie sichtbar.",
    "beleg": "Verlagsangaben C.H. Beck (Neuübersetzung aus dem Original, mit Einleitung und Kommentar); Mauls Kritik an Raoul Schrotts freierer Fassung (Propylaeum-Dok Heidelberg)."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Erstaunlich, wie heutig ein über 3.000 Jahre alter Text über Freundschaft und Sterblichkeit wirkt. Wer Lücken nicht mag, liest vorher die Einleitung. (sinngemäß aus Wissen)",
   "links": links("Das Gilgamesch-Epos", "Stefan Maul")
  },
  "alternativen": [
   {"produkt": "Ilias", "hersteller": "Homer", "wofuer": "der Zorn des Achill im Trojanischen Krieg – das ältere, härtere Schwesterwerk der Odyssee"},
   {"produkt": "Aeneis", "hersteller": "Vergil", "wofuer": "das römische Nationalepos, Grundlage der lateinischen Schulbildung über Jahrhunderte"},
   {"produkt": "Metamorphosen", "hersteller": "Ovid", "wofuer": "rund 250 Verwandlungssagen – die wichtigste Quelle für antike Mythen in Kunst und Literatur"},
   {"produkt": "Nibelungenlied", "hersteller": "unbekannt", "wofuer": "das germanisch-mittelalterliche Heldenepos (siehe auch deutsche Literatur)"}
  ],
  "fuer_wen": "Einsteiger (mit Prosaübersetzung) bis Fortgeschritten (Versfassung)",
  "lesezeit_ca_h": 12,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und Voß-Übersetzung gemeinfrei; neuere Übersetzungen (Schadewaldt, Steinmann) sind geschützt.",
  "kostenlos_lesen_url": "https://projekt-gutenberg.org/authors/homer/books/odyssee",
  "worauf_achten": ["Prosa oder Vers? Prosa (Schadewaldt) liest sich leichter, Vers (Voß) klingt wie das Original.", "Ausgabe mit Namensregister oder Karte erleichtert den Überblick."],
  "vermeiden": ["Stark gekürzte Nacherzählungen, wenn man das Werk selbst kennenlernen will"],
  "quellen": [
   q("Perlentaucher: Homer, Odyssee – Rezensionen zu den Übersetzungen", "https://www.perlentaucher.de/buch/homer/odyssee.html", "rezension"),
   q("Projekt Gutenberg-DE: Odyssee (Voß)", "https://projekt-gutenberg.org/authors/homer/books/odyssee", "gemeinfrei_text"),
   q("Universitätsbibliothek Heidelberg: Das Gilgamesch-Epos, übers. von Stefan M. Maul", "https://heibib.ub.uni-heidelberg.de/search/Record/882764853", "katalog"),
   q("Propylaeum-Dok Heidelberg: Stefan M. Maul zu Raoul Schrotts Gilgamesch", "https://archiv.ub.uni-heidelberg.de/propylaeumdok/4987", "studie")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Preise der Taschenbuchausgaben"
 },
 {
  "id": "mittelalter",
  "name": "Mittelalter",
  "warum_wichtig": "Zwischen Antike und Neuzeit entstehen die Werke, mit denen die europäischen Nationalsprachen überhaupt erst literaturfähig werden.",
  "gral": {
   "produkt": "Die Göttliche Komödie (La Commedia)",
   "hersteller": "Dante Alighieri",
   "jahr": "ca. 1307–1321",
   "sprache_original": "Italienisch (Toskanisch)",
   "deutsche_ausgabe": "Prosa, zweisprachig: Hartmut Köhler (Reclam, 3 Bände ab 2010, von der FAZ gelobt). Prosa mit ausführlichem Kommentar: Kurt Flasch (S. Fischer 2011, auch als Taschenbuch).",
   "preis_ca_eur": 18,
   "preis_hinweis": "ca., Flasch als Taschenbuch; die dreibändige Reclam-Ausgabe kostet zusammen deutlich mehr (aus Wissen, Preise neu prüfen)",
   "warum": "Dante wandert in hundert Gesängen durch Hölle, Läuterungsberg und Paradies und trifft unterwegs Päpste, Politiker, Liebende und Dichter seiner Zeit. Das Werk machte die Volkssprache Italienisch zur Literatursprache und prägt bis heute unsere Bilder von Hölle und Jenseits. Kein Werk des Mittelalters wird so viel gelesen, kommentiert und neu übersetzt.",
   "einzigartig": {
    "was_nur_er_kann": "Ein komplettes, streng gebautes Weltgebäude: jeder Sünde ihr Höllenkreis, jeder Gesang in Dreizeilern (Terzinen) – Architektur und Erzählung in einem.",
    "gegenueber": "Andere mittelalterliche Jenseitsvisionen sind kürzer und weniger durchkomponiert; die Artus- und Heldenepen erzählen Abenteuer, aber kein ganzes Weltbild.",
    "beleg": "Übersetzungskritik bei Perlentaucher und im Freitag; Rang als Hauptwerk des europäischen Mittelalters ist literaturgeschichtlicher Konsens (aus Wissen)."
   },
   "links": links("Commedia Göttliche Komödie", "Dante")
  },
  "preis_leistung": {
   "produkt": "Göttliche Komödie in der Übersetzung von Philalethes – kostenlos online",
   "hersteller": "Dante / Übersetzung Philalethes (König Johann von Sachsen, 19. Jh.)",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei Projekt Gutenberg-DE",
   "warum": "Eine vollständige, gemeinfreie Versübersetzung des 19. Jahrhunderts – gut zum Hineinlesen, bevor man sich eine moderne kommentierte Ausgabe kauft. Die Sprache ist altertümlich; für das Verständnis hilft eine moderne Ausgabe oder eine Bibliotheksausleihe.",
   "einzigartig": {
    "was_nur_er_kann": "Ganzer Text sofort und gratis, ohne Anmeldung.",
    "gegenueber": "Moderne Ausgaben haben bessere Kommentare, kosten aber Geld.",
    "beleg": "Projekt Gutenberg-DE (Übersetzer Philalethes)."
   },
   "kostenlos_url": "https://projekt-gutenberg.org/authors/dante-alighieri/books/goettliche-komoedie",
   "links": links("Göttliche Komödie Philalethes", "Dante")
  },
  "geheimtipp": {
   "produkt": "Die Njáls saga (Die Saga von Brennu-Njáll)",
   "hersteller": "unbekannt (Island)",
   "jahr": "um 1280",
   "deutsche_ausgabe": "In: Isländersagas, 4 Bände, hg. von Klaus Böldl, Andreas Vollmer und Julia Zernack (S. Fischer 2011, Neuübersetzung)",
   "preis_ca_eur": None,
   "preis_hinweis": "Die vierbändige Ausgabe ist teuer (Preis nicht geprüft) – am besten aus der Bibliothek leihen oder gebraucht suchen",
   "warum": "Eine Familienfehde, die über Jahrzehnte eskaliert, bis zum Brand des Hofes – nüchtern erzählt, fast wie ein moderner Thriller ohne Kommentar des Erzählers. Sie gilt als längste und kunstvollste der Isländersagas und als Gipfel dieser Erzähltradition. Außerhalb Skandinaviens kennen sie nur wenige.",
   "einzigartig": {
    "was_nur_er_kann": "Knallharter, fast filmischer Realismus aus dem 13. Jahrhundert: Figuren werden nur durch Taten und kurze Sätze gezeigt, nie erklärt.",
    "gegenueber": "Ritterromane und Heldenepen der Zeit sind stark idealisiert; die Saga wirkt dagegen wie ein Gerichtsprotokoll mit Spannungsbogen.",
    "beleg": "Auf der Bokklubben-Liste 2002 der 100 zentralen Werke; Wikipedia (engl.): längste und am höchsten entwickelte Isländersaga; Perlentaucher zur Fischer-Ausgabe 2011."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Spannender als viele moderne Thriller über Blutfehden; anfangs die vielen Namen notieren. (sinngemäß aus Wissen)",
   "links": links("Isländersagas", "Böldl")
  },
  "alternativen": [
   {"produkt": "Decameron", "hersteller": "Giovanni Boccaccio", "wofuer": "100 Novellen, erzählt von jungen Leuten auf der Flucht vor der Pest – Urform der Novelle"},
   {"produkt": "Die Canterbury-Erzählungen", "hersteller": "Geoffrey Chaucer", "wofuer": "Pilger erzählen sich Geschichten – Anfang der englischen Literatur"},
   {"produkt": "Canzoniere", "hersteller": "Francesco Petrarca", "wofuer": "Liebessonette, Vorbild der europäischen Liebeslyrik für Jahrhunderte"},
   {"produkt": "Parzival", "hersteller": "Wolfram von Eschenbach", "wofuer": "Gralssuche des Artusritters (siehe auch deutsche Literatur)"}
  ],
  "fuer_wen": "Fortgeschritten (mit Kommentar auch für Neugierige machbar)",
  "lesezeit_ca_h": 20,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und Übersetzungen des 19. Jahrhunderts gemeinfrei; Köhler und Flasch sind geschützt.",
  "kostenlos_lesen_url": "https://projekt-gutenberg.org/authors/dante-alighieri/books/goettliche-komoedie",
  "worauf_achten": ["Unbedingt eine Ausgabe mit Kommentar: Viele Figuren sind Zeitgenossen Dantes.", "Zweisprachig (Köhler) lohnt sich, wenn man den Klang des Italienischen mitnehmen will."],
  "vermeiden": ["Reine Versübersetzungen ohne Anmerkungen für den ersten Durchgang"],
  "quellen": [
   Q_BOKKLUBBEN,
   q("Perlentaucher: Dante, La Commedia (Köhler, Reclam)", "https://www.perlentaucher.de/buch/dante-alighieri/la-commedia-die-goettliche-komoedie-band-1.html", "rezension"),
   q("Der Freitag: Missklang in heiligen Sphären (Köhler und Flasch im Vergleich)", "https://www.freitag.de/autoren/michael-jaeger/missklang-in-heiligen-sphaeren", "rezension"),
   q("Projekt Gutenberg-DE: Göttliche Komödie (Philalethes)", "https://projekt-gutenberg.org/authors/dante-alighieri/books/goettliche-komoedie", "gemeinfrei_text"),
   q("Perlentaucher: Isländersagas, vier Bände (S. Fischer 2011)", "https://www.perlentaucher.de/buch/islaendersagas-vier-baende.html", "rezension"),
   q("Wikipedia: Njáls saga", "https://en.wikipedia.org/wiki/Nj%C3%A1ls_saga", "lexikon")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Preise Flasch-Taschenbuch, Reclam-Köhler und Isländersagas"
 },
 {
  "id": "drama",
  "name": "Drama",
  "warum_wichtig": "Theaterstücke zeigen Menschen im Konflikt ohne Erzähler – die besten werden seit Jahrhunderten jeden Abend irgendwo auf der Welt gespielt.",
  "gral": {
   "produkt": "Hamlet",
   "hersteller": "William Shakespeare",
   "jahr": "um 1600",
   "sprache_original": "Englisch",
   "deutsche_ausgabe": "Klassisch: August Wilhelm Schlegel (um 1798, Reclam Universal-Bibliothek). Modern und bühnennah: Maik Hamburger / Adolf Dresen (Reclam). Zweisprachig: Reclam Englisch–Deutsch.",
   "preis_ca_eur": 4,
   "preis_hinweis": "ca., Reclam-Heft mit Schlegel-Text; zweisprachige oder modern übersetzte Ausgaben ca. 8–14 € (Händlerangaben, nicht neu geprüft)",
   "warum": "Ein Prinz soll den Mord an seinem Vater rächen – und zögert, zweifelt, spielt den Verrückten und bringt am Ende fast alle um sich herum ins Unglück. Hamlet ist das meistzitierte und meistgedeutete Stück der Weltliteratur; die großen Fragen nach Handeln, Gewissen und Tod stellt es so, dass jede Generation ihre eigene Antwort findet.",
   "einzigartig": {
    "was_nur_er_kann": "Die Hauptfigur denkt laut vor dem Publikum (Monologe) – man sieht einem Menschen beim Zweifeln zu wie in kaum einem Stück zuvor.",
    "gegenueber": "Antike Tragödien (z. B. König Ödipus) treiben das Schicksal geradlinig voran; Hamlet macht das Zögern selbst zum Thema.",
    "beleg": "Einziges Theaterstück unter den Top 10 der Umfrage unter 125 Schriftstellern (Zane, Platz 6); auf der Bokklubben-Liste mit King Lear und Othello."
   },
   "links": links("Hamlet", "Shakespeare", "Reclam")
  },
  "preis_leistung": {
   "produkt": "Hamlet in Schlegels Übersetzung – kostenlos online oder als Reclam-Heft",
   "hersteller": "Shakespeare / Übersetzung A. W. Schlegel",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei Projekt Gutenberg-DE; Reclam-Heft ca. 4 €",
   "warum": "Schlegels Fassung ist die Übersetzung, aus der viele deutsche Redewendungen stammen, und sie ist gemeinfrei. Für Schule und Theaterbesuch reicht sie völlig; das englische Original gibt es ebenfalls kostenlos.",
   "einzigartig": {
    "was_nur_er_kann": "Kostenlos und zugleich die sprachgeschichtlich wichtigste deutsche Fassung.",
    "gegenueber": "Moderne Übersetzungen sind näher an heutiger Bühnensprache, aber geschützt und kostenpflichtig.",
    "beleg": "Projekt Gutenberg-DE (Hamlet, übers. von A. W. Schlegel); englisches Original bei Project Gutenberg."
   },
   "kostenlos_url": "https://projekt-gutenberg.org/authors/william-shakespeare/books/hamlet-uebersetzt-von-august-wilhelm-von-schlegel",
   "links": links("Hamlet Schlegel", "Shakespeare", "Reclam")
  },
  "geheimtipp": {
   "produkt": "Das Leben ein Traum (La vida es sueño)",
   "hersteller": "Pedro Calderón de la Barca",
   "jahr": "1635",
   "deutsche_ausgabe": "Johann Diederich Gries (19. Jh., gemeinfrei, auch bei Reclam); zweisprachig: Hartmut Köhler (Reclam 2009)",
   "preis_ca_eur": 6,
   "preis_hinweis": "ca., Reclam; Gries-Übersetzung kostenlos online",
   "warum": "Ein Prinz wird von Geburt an in einem Turm gefangen gehalten, weil ein Orakel Unheil vorhersagt – dann darf er für einen Tag König sein und soll hinterher glauben, alles sei nur geträumt. Das Hauptwerk des spanischen Barocktheaters stellt die Frage, was Wirklichkeit ist, Jahrhunderte vor Kino und Simulationstheorie. Die deutsche Romantik hat es begeistert wiederentdeckt; heute kennt es außerhalb Spaniens kaum jemand.",
   "einzigartig": {
    "was_nur_er_kann": "Verbindet Freiheit, Schicksal und die Frage „Ist das Leben nur ein Traum?“ in einem spannenden, kurzen Stück.",
    "gegenueber": "Shakespeares Stücke fragen nach dem richtigen Handeln; Calderón fragt, ob man der eigenen Wahrnehmung überhaupt trauen kann.",
    "beleg": "Projekt Gutenberg-DE (Gries-Übersetzung); Reclam-Ausgaben (Gries 1964, Köhler 2009)."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Wer Filme über Traum und Simulation mag, findet hier die barocke Urfassung der Frage nach der Wirklichkeit. (sinngemäß aus Wissen)",
   "kostenlos_url": "https://projekt-gutenberg.org/authors/pedro-caldern-de-la-barca/books/pedro-caldern-de-la-barca-das-leben-ein-traum",
   "links": links("Das Leben ein Traum", "Calderón")
  },
  "alternativen": [
   {"produkt": "König Ödipus", "hersteller": "Sophokles", "wofuer": "die Urform der Tragödie und des Detektivplots"},
   {"produkt": "Tartuffe / Der Menschenfeind", "hersteller": "Molière", "wofuer": "die großen französischen Komödien"},
   {"produkt": "Nora oder Ein Puppenheim", "hersteller": "Henrik Ibsen", "wofuer": "Beginn des modernen Gesellschaftsdramas"},
   {"produkt": "Der Kirschgarten", "hersteller": "Anton Tschechow", "wofuer": "leise Tragikomödie über das Ende einer Epoche"},
   {"produkt": "Warten auf Godot", "hersteller": "Samuel Beckett", "wofuer": "das Schlüsselstück des absurden Theaters"}
  ],
  "fuer_wen": "Einsteiger",
  "lesezeit_ca_h": 4,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und Schlegel-Übersetzung gemeinfrei; moderne Übersetzungen geschützt.",
  "kostenlos_lesen_url": "https://projekt-gutenberg.org/authors/william-shakespeare/books/hamlet-uebersetzt-von-august-wilhelm-von-schlegel",
  "worauf_achten": ["Am besten zusätzlich eine gute Inszenierung oder Verfilmung ansehen – Dramen sind für die Bühne geschrieben.", "Zweisprachige Ausgabe, wenn man die berühmten Stellen im Original kennen will."],
  "vermeiden": [],
  "quellen": [
   Q_ZANE, Q_BOKKLUBBEN,
   q("Projekt Gutenberg-DE: Hamlet, übersetzt von A. W. Schlegel", "https://projekt-gutenberg.org/authors/william-shakespeare/books/hamlet-uebersetzt-von-august-wilhelm-von-schlegel", "gemeinfrei_text"),
   q("Project Gutenberg: Hamlet (englisches Original)", "https://www.gutenberg.org/ebooks/1524", "gemeinfrei_text"),
   q("Projekt Gutenberg-DE: Calderón, Das Leben ein Traum (Gries)", "https://projekt-gutenberg.org/authors/pedro-caldern-de-la-barca/books/pedro-caldern-de-la-barca-das-leben-ein-traum", "gemeinfrei_text")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "Reclam-Preise"
 },
 {
  "id": "lyrik",
  "name": "Lyrik der Weltliteratur",
  "warum_wichtig": "Gedichte sind die verdichtetste Form von Sprache – ein einziger Band kann verändern, was eine ganze Epoche für schön hält.",
  "gral": {
   "produkt": "Die Blumen des Bösen (Les Fleurs du Mal)",
   "hersteller": "Charles Baudelaire",
   "jahr": "1857",
   "sprache_original": "Französisch",
   "deutsche_ausgabe": "Zweisprachig, neu übersetzt von Simon Werle (Rowohlt 2017, Eugen-Helmlé-Preis); historische Nachdichtung von Stefan George (1901, gemeinfrei, nur Auswahl)",
   "preis_ca_eur": 30,
   "preis_hinweis": "ca., zweisprachige Werle-Ausgabe gebunden (nicht neu geprüft); günstigere Auswahlbände anderer Verlage ab ca. 8 €",
   "warum": "Baudelaire schreibt in strenger Form über Großstadt, Rausch, Langeweile, Verfall und Erotik – Themen, die vorher als unpoetisch galten. Der Band wurde nach Erscheinen wegen Verstoßes gegen die Moral verurteilt, mehrere Gedichte mussten entfernt werden. Er gilt als Beginn der modernen Lyrik; fast jede Dichtung danach, von Rimbaud bis Rilke, steht in seinem Schatten.",
   "einzigartig": {
    "was_nur_er_kann": "Schönheit gerade im Hässlichen und Alltäglichen der modernen Stadt finden – in klassischen Versformen.",
    "gegenueber": "Petrarca und die Romantiker besingen Liebe und Natur; Baudelaire macht den Großstadtmenschen mit seinen Abgründen zum Thema.",
    "beleg": "Perlentaucher zur Werle-Übersetzung; Prozess von 1857 und Rolle als Anfang der Moderne literaturgeschichtlich Allgemeingut (z. B. Hugo Friedrich, Die Struktur der modernen Lyrik; aus Wissen)."
   },
   "links": links("Die Blumen des Bösen", "Baudelaire", "zweisprachig")
  },
  "preis_leistung": {
   "produkt": "Stefan Georges Nachdichtung – kostenlos bei Wikisource",
   "hersteller": "Baudelaire / Umdichtung Stefan George",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos online",
   "warum": "George hat 1901 eine eigene, sehr formstrenge deutsche Fassung geschaffen, die selbst zu einem Klassiker wurde. Sie ist gemeinfrei, aber eine Auswahl und eher George als Baudelaire – ideal zum Hineinschnuppern, nicht als einzige Ausgabe.",
   "einzigartig": {
    "was_nur_er_kann": "Kostenloser Einstieg in einer eigenständig berühmten Nachdichtung.",
    "gegenueber": "Werle übersetzt vollständig und näher am Original, kostet aber.",
    "beleg": "Wikisource: Charles Baudelaire (Die Blumen des Bösen, übers. von Stefan George, Bondi 1901)."
   },
   "kostenlos_url": "https://de.wikisource.org/wiki/Charles_Baudelaire",
   "links": links("Die Blumen des Bösen George", "Baudelaire")
  },
  "geheimtipp": {
   "produkt": "Museum der modernen Poesie",
   "hersteller": "Hans Magnus Enzensberger (Herausgeber)",
   "jahr": "1960 (erweiterte Neuausgabe 1980)",
   "deutsche_ausgabe": "Suhrkamp; antiquarisch leicht zu finden",
   "preis_ca_eur": 10,
   "preis_hinweis": "ca., gebraucht; Neuauflagen schwanken",
   "warum": "Eine Weltreise durch die Lyrik des 20. Jahrhunderts: rund 350 Gedichte von 96 Dichterinnen und Dichtern aus vielen Ländern, nicht nach Ländern, sondern nach Themen und Verfahren geordnet. Für viele deutsche Leser war das Buch das Tor zur internationalen modernen Poesie – heute fast vergessen, aber gebraucht für wenig Geld zu haben.",
   "einzigartig": {
    "was_nur_er_kann": "Zeigt in einem einzigen Band, dass moderne Lyrik eine gemeinsame „Weltsprache“ über Ländergrenzen hinweg spricht.",
    "gegenueber": "Normale Anthologien ordnen nach Ländern oder Epochen; Enzensberger stellt Dichter aus verschiedenen Kontinenten direkt nebeneinander.",
    "beleg": "Fachaufsatz in IASL (De Gruyter) zum Erfolg der Anthologie; Rezension 1961 (96 Dichter, 350 Gedichte)."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Die beste Art, in einer Woche zehn Dichterinnen und Dichter zu entdecken, von denen man vorher nie gehört hat. (sinngemäß aus Wissen)",
   "links": links("Museum der modernen Poesie", "Enzensberger")
  },
  "alternativen": [
   {"produkt": "Canzoniere", "hersteller": "Francesco Petrarca", "wofuer": "Vorbild der Liebeslyrik und des Sonetts in ganz Europa"},
   {"produkt": "Die Sonette", "hersteller": "William Shakespeare", "wofuer": "154 Liebesgedichte, oft zweisprachig erhältlich"},
   {"produkt": "Grashalme", "hersteller": "Walt Whitman", "wofuer": "freier Vers und amerikanische Weite"},
   {"produkt": "Der Diwan", "hersteller": "Hafis", "wofuer": "persische Liebes- und Weinlyrik, Anstoß für Goethes West-östlichen Divan"},
   {"produkt": "Zwanzig Liebesgedichte und ein Lied der Verzweiflung", "hersteller": "Pablo Neruda", "wofuer": "einer der meistgelesenen Gedichtbände des 20. Jahrhunderts"}
  ],
  "fuer_wen": "Fortgeschritten (zweisprachig auch für Neugierige)",
  "lesezeit_ca_h": 8,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und Georges Fassung gemeinfrei; Werle und andere neue Übersetzungen geschützt.",
  "kostenlos_lesen_url": "https://de.wikisource.org/wiki/Charles_Baudelaire",
  "worauf_achten": ["Zweisprachige Ausgabe wählen – bei Lyrik geht in jeder Übersetzung viel verloren.", "Nicht am Stück lesen: ein paar Gedichte pro Tag wirken besser."],
  "vermeiden": [],
  "quellen": [
   q("Perlentaucher: Baudelaire, Les Fleurs du Mal / Die Blumen des Bösen (Werle)", "https://www.perlentaucher.de/buch/charles-baudelaire/les-fleurs-du-mal-die-blumen-des-boesen.html", "rezension"),
   q("Falter: Funken der Schönheit aus dem Dreck der Welt (zur Werle-Übersetzung)", "https://www.falter.at/zeitung/20171213/funken-der-schoenheit-aus-dem-dreck-der-welt", "rezension"),
   q("Wikisource: Charles Baudelaire (George-Übersetzung)", "https://de.wikisource.org/wiki/Charles_Baudelaire", "gemeinfrei_text"),
   q("IASL (De Gruyter): Studie zu Enzensbergers Museum der modernen Poesie", "https://www.degruyterbrill.com/document/doi/10.1515/iasl-2019-0018/html", "studie")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "Preis der Werle-Ausgabe, Lieferbarkeit des Museums der modernen Poesie"
 },
 {
  "id": "roman-anfaenge",
  "name": "Der Roman der Neuzeit beginnt (17./18. Jahrhundert)",
  "warum_wichtig": "Hier wird der Roman erfunden, wie wir ihn kennen – mit Ironie, Alltag und Figuren, die zweifeln und scheitern.",
  "gral": {
   "produkt": "Don Quijote von der Mancha",
   "hersteller": "Miguel de Cervantes",
   "jahr": "1605 / 1615",
   "sprache_original": "Spanisch",
   "deutsche_ausgabe": "Susanne Lange (Hanser 2008; dtv-Taschenbuch 2016, Teil I und II, 1.488 Seiten, ISBN 978-3-423-14469-8) – ausgezeichnet mit dem Johann-Heinrich-Voß-Preis 2009",
   "preis_ca_eur": 20,
   "preis_hinweis": "dtv-Taschenbuch laut Verlag 20 € (DE)",
   "warum": "Ein verarmter Landadeliger hat so viele Ritterromane gelesen, dass er selbst als Ritter loszieht – mit dem bauernschlauen Sancho Panza an seiner Seite und Windmühlen, die er für Riesen hält. Was als Parodie beginnt, wird zum ersten modernen Roman: komisch, traurig und voller Spiel mit dem Erzählen selbst. 2002 wählten 100 Autorinnen und Autoren aus 54 Ländern es mit großem Abstand zum besten Werk der Weltliteratur.",
   "einzigartig": {
    "was_nur_er_kann": "Der zweite Teil weiß, dass es den ersten Teil als Buch gibt – Figuren haben ihn gelesen und reden darüber. Dieses Spiel mit Fiktion und Wirklichkeit war 1615 völlig neu.",
    "gegenueber": "Frühere Ritter- und Schelmenromane erzählen Abenteuer geradeaus; Cervantes macht das Lesen und Erzählen selbst zum Thema.",
    "beleg": "Bokklubben-Umfrage 2002: einziges hervorgehobenes Werk, rund 50 % mehr Stimmen als jedes andere; dtv-Verlagsangaben zur Lange-Übersetzung."
   },
   "links": links("Don Quijote von der Mancha", "Cervantes", "Susanne Lange")
  },
  "preis_leistung": {
   "produkt": "Don Quijote in Ludwig Tiecks Übersetzung – kostenlos online",
   "hersteller": "Cervantes / Übersetzung Ludwig Tieck (1799–1801)",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei Project Gutenberg (deutsch, Band 1); weitere Bände und Digitalisate über Wikisource",
   "warum": "Tiecks romantische Übersetzung hat den Quijote in Deutschland berühmt gemacht und ist gemeinfrei. Sie liest sich altmodischer als Susanne Lange, ist aber vollständig und kostenlos – oder man leiht die Lange-Übersetzung in der Bibliothek beziehungsweise über die Onleihe.",
   "einzigartig": {
    "was_nur_er_kann": "Gratis-Zugang zu einem 1.500-Seiten-Klassiker.",
    "gegenueber": "Lange trifft den Witz des Originals deutlich frischer.",
    "beleg": "Project Gutenberg eBook 77337 (Tieck, Reclam-Ausgabe 1893); Wikisource-Seite zu Cervantes."
   },
   "kostenlos_url": "https://www.gutenberg.org/ebooks/77337",
   "links": links("Don Quijote Tieck", "Cervantes")
  },
  "geheimtipp": {
   "produkt": "Leben und Ansichten von Tristram Shandy, Gentleman",
   "hersteller": "Laurence Sterne",
   "jahr": "1759–1767",
   "deutsche_ausgabe": "Michael Walter (zuerst Haffmans 1983; neu in der Sterne-Werkausgabe bei Galiani 2018, Europäischer Übersetzerpreis Offenburg 2018)",
   "preis_ca_eur": 30,
   "preis_hinweis": "ca., Einzelband; ältere Walter-Ausgaben gebraucht günstiger (nicht neu geprüft)",
   "warum": "Der Erzähler will sein Leben erzählen und kommt vor lauter Abschweifungen erst im dritten Band zu seiner Geburt. Es gibt eine schwarze Seite, eine marmorierte Seite, Kringel-Linien als Handlungsdiagramm. Ein Roman aus dem 18. Jahrhundert, der experimenteller ist als fast alles, was danach kam – unter Schriftstellern verehrt, unter Lesern kaum bekannt.",
   "einzigartig": {
    "was_nur_er_kann": "Spielt mit dem Buch als Gegenstand – Grafiken, leere Seiten, vertauschte Kapitel – 150 Jahre vor der literarischen Moderne.",
    "gegenueber": "Robinson Crusoe oder Tom Jones erzählen geradlinig; Sterne zerlegt das Erzählen, wie es später Joyce tat.",
    "beleg": "Auf der Bokklubben-Liste 2002; Der Freitag (Interview mit Michael Walter); Nominierung der Werkausgabe für den Preis der Leipziger Buchmesse 2018."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Das lustigste Buch des 18. Jahrhunderts – nicht versuchen, der Handlung zu folgen, sondern sich treiben lassen. (sinngemäß aus Wissen)",
   "links": links("Tristram Shandy", "Laurence Sterne", "Michael Walter")
  },
  "alternativen": [
   {"produkt": "Robinson Crusoe", "hersteller": "Daniel Defoe", "wofuer": "der Abenteuer- und Inselroman schlechthin (1719)"},
   {"produkt": "Gullivers Reisen", "hersteller": "Jonathan Swift", "wofuer": "Satire im Gewand einer Reiseerzählung (1726)"},
   {"produkt": "Candide", "hersteller": "Voltaire", "wofuer": "kurze, bissige Satire auf blinden Optimismus (1759)"},
   {"produkt": "Die Prinzessin von Clèves", "hersteller": "Madame de La Fayette", "wofuer": "erster psychologischer Roman Frankreichs (1678)"}
  ],
  "fuer_wen": "Einsteiger mit Geduld (sehr lang, aber komisch und gut lesbar)",
  "lesezeit_ca_h": 40,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und Tieck-Übersetzung gemeinfrei; Lange-Übersetzung geschützt.",
  "kostenlos_lesen_url": "https://www.gutenberg.org/ebooks/77337",
  "worauf_achten": ["Beide Teile lesen – der zweite Teil (1615) ist für viele der bessere.", "Ausgabe mit Anmerkungen hilft bei Anspielungen auf Ritterromane."],
  "vermeiden": ["Gekürzte Jugendausgaben, wenn man den eigentlichen Roman lesen will"],
  "quellen": [
   Q_BOKKLUBBEN,
   q("Dawn (2002): Don Quixote crowned world's best novel", "https://www.dawn.com/news/32154/don-quixote-crowned-world-s-best-novel", "presse"),
   q("dtv: Don Quijote von der Mancha, übers. von Susanne Lange (Verlagsangaben)", "https://www.dtv.de/product/b501495f17764ff489311b7378f6fc7b/pdf-download", "verlag"),
   q("Project Gutenberg: Don Quijote, Band 1 (Tieck)", "https://www.gutenberg.org/ebooks/77337", "gemeinfrei_text"),
   q("Wikisource: Miguel de Cervantes (Digitalisate der Tieck-Ausgabe)", "https://de.wikisource.org/wiki/Miguel_de_Cervantes", "gemeinfrei_text"),
   q("Der Freitag: Syntax, ihm egal (Michael Walter über Sterne)", "https://www.freitag.de/autoren/michael-maar/syntax-ihm-egal", "rezension")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "Preis der Galiani-Ausgabe von Tristram Shandy"
 },
 {
  "id": "roman-19jh",
  "name": "Der große Roman des 19. Jahrhunderts (West- und Mitteleuropa, USA)",
  "warum_wichtig": "Im 19. Jahrhundert wird der Roman zur wichtigsten Kunstform – genau beobachtet, psychologisch, gesellschaftskritisch.",
  "gral": {
   "produkt": "Madame Bovary",
   "hersteller": "Gustave Flaubert",
   "jahr": "1856/1857",
   "sprache_original": "Französisch",
   "deutsche_ausgabe": "Elisabeth Edl (Hanser 2012; dtv-Taschenbuch 2014, 768 Seiten mit Anmerkungen, ISBN 978-3-423-14343-1)",
   "preis_ca_eur": 18,
   "preis_hinweis": "dtv-Taschenbuch laut Verlag 18 €",
   "warum": "Emma, Frau eines braven Landarztes, sucht das große Leben aus ihren Romanen – in Affären, Kleidern und Schulden – und geht daran zugrunde. Flaubert erzählt das ohne zu moralisieren, mit einer Genauigkeit in jedem Satz, die den modernen Roman begründet hat. In der Umfrage unter 125 Schriftstellern landete das Buch auf Platz 2 aller Zeiten.",
   "einzigartig": {
    "was_nur_er_kann": "Der Erzähler verschwindet hinter den Dingen: Man sieht die Welt durch Emmas Augen, ohne dass einem gesagt wird, was man denken soll – Vorbild für unzählige Romane danach.",
    "gegenueber": "Dickens oder Hugo kommentieren und urteilen; Flaubert zeigt nur – und lässt den Leser urteilen.",
    "beleg": "Zane, The Top Ten (Platz 2); dtv-Verlagsangaben und Perlentaucher zur Edl-Übersetzung."
   },
   "links": links("Madame Bovary", "Flaubert", "Elisabeth Edl")
  },
  "preis_leistung": {
   "produkt": "Madame Bovary in der Übersetzung von Arthur Schurig – kostenlos online",
   "hersteller": "Flaubert / Übersetzung Arthur Schurig",
   "preis_ca_eur": 0,
   "preis_hinweis": "kostenlos bei Projekt Gutenberg-DE und Project Gutenberg",
   "warum": "Eine ältere, vollständige Insel-Übersetzung, gemeinfrei und gut lesbar. Wer den Stil genau erleben will, greift später zur Edl-Übersetzung oder leiht sie in der Bibliothek.",
   "einzigartig": {
    "was_nur_er_kann": "Gratis, vollständig, sofort lesbar.",
    "gegenueber": "Edl ist genauer und hat Anmerkungen, kostet aber 18 €.",
    "beleg": "Projekt Gutenberg-DE (Insel Verlag, Übersetzer Arthur Schurig); Project Gutenberg eBook 15711."
   },
   "kostenlos_url": "https://projekt-gutenberg.org/authors/gustave-flaubert/books/madame-bovary",
   "links": links("Madame Bovary", "Flaubert")
  },
  "geheimtipp": {
   "produkt": "Middlemarch",
   "hersteller": "George Eliot (Mary Ann Evans)",
   "jahr": "1871/1872",
   "deutsche_ausgabe": "Melanie Walz (Rowohlt 2019, Taschenbuch 2021, 1.264 Seiten) oder überarbeitete Fassung von Rainer Zerbst (dtv 2019, laut NZZ präziser)",
   "preis_ca_eur": 18,
   "preis_hinweis": "ca., Taschenbuch (nicht neu geprüft)",
   "warum": "Ein Panorama einer englischen Kleinstadt um 1830: eine idealistische junge Frau, ein ehrgeiziger Arzt, Ehen, die sich als Irrtum erweisen, Geld, Klatsch und Reformpolitik. In England gilt es als einer der größten Romane überhaupt – in der Umfrage unter 125 Schriftstellern unter den Top 10 –, in Deutschland lesen es vergleichsweise wenige. Virginia Woolf nannte es sinngemäß einen der wenigen englischen Romane für Erwachsene.",
   "einzigartig": {
    "was_nur_er_kann": "Verwebt Dutzende Lebensläufe einer ganzen Stadt so, dass man versteht, wie kleine Entscheidungen große Leben formen.",
    "gegenueber": "Austen bleibt bei wenigen Familien und Heiratsfragen; Eliot zeigt die ganze Gesellschaft mit Politik, Medizin und Religion.",
    "beleg": "Zane, The Top Ten (Platz 10); Perlentaucher zu den Neuübersetzungen 2019."
   },
   "worauf_die_leute_schwoeren": "Sinngemäß: Anfangs langsam, ab etwa einem Viertel nicht mehr wegzulegen; ein Buch, das mit dem eigenen Alter mitwächst. (sinngemäß aus Wissen)",
   "links": links("Middlemarch", "George Eliot")
  },
  "alternativen": [
   {"produkt": "Stolz und Vorurteil", "hersteller": "Jane Austen", "wofuer": "die meistgeliebte Liebesgeschichte, Platz 2 der BBC-Leserwahl 2003"},
   {"produkt": "Rot und Schwarz", "hersteller": "Stendhal", "wofuer": "ein Aufsteiger zwischen Ehrgeiz und Liebe im Frankreich der Restauration"},
   {"produkt": "Moby-Dick", "hersteller": "Herman Melville", "wofuer": "die Jagd auf den weißen Wal – der große amerikanische Roman"},
   {"produkt": "Die Elenden", "hersteller": "Victor Hugo", "wofuer": "Sozialepos um Jean Valjean, Vorlage des Musicals"},
   {"produkt": "Große Erwartungen", "hersteller": "Charles Dickens", "wofuer": "Dickens auf der Höhe: Waisenjunge, Geheimnis, Aufstieg"}
  ],
  "fuer_wen": "Einsteiger bis Fortgeschritten",
  "lesezeit_ca_h": 14,
  "gemeinfrei": True,
  "gemeinfrei_hinweis": "Original und Schurig-Übersetzung gemeinfrei; Edl-Übersetzung geschützt.",
  "kostenlos_lesen_url": "https://projekt-gutenberg.org/authors/gustave-flaubert/books/madame-bovary",
  "worauf_achten": ["Bei Flaubert lohnt eine neue Übersetzung besonders, weil der Stil die Hauptsache ist."],
  "vermeiden": [],
  "quellen": [
   Q_ZANE,
   q("The Marginalian: The Greatest Books of All Time, As Voted by 125 Famous Authors", "https://www.themarginalian.org/2012/01/30/writers-top-ten-favorite-books/", "kanonliste"),
   q("Perlentaucher: Flaubert, Madame Bovary (Edl, 2012)", "https://perlentaucher.de/buch/gustave-flaubert/madame-bovary-roman-2012.html", "rezension"),
   q("dtv: Madame Bovary (Verlagsangaben Taschenbuch)", "https://dtv.de/product/c7e3b6e026b447adb3e650d2924cdb8f/pdf-download", "verlag"),
   q("Projekt Gutenberg-DE: Madame Bovary (Schurig)", "https://projekt-gutenberg.org/authors/gustave-flaubert/books/madame-bovary", "gemeinfrei_text"),
   q("Perlentaucher: George Eliot, Middlemarch (2019)", "https://www.perlentaucher.de/buch/george-eliot/middlemarch-eine-studie-ueber-das-leben-in-der-provinz-roman-2019.html", "rezension")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "Preis Middlemarch-Taschenbuch"
 }
]
