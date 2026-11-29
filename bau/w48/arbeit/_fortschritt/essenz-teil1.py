# Essenz-Baustein Teil 1 (Bereiche 1-13). Wird von essenz-zusammen.py eingelesen.
# Preise: "Stand" nennt das Datum der Fundstelle; "aus Gral-Daten" = aus den vorhandenen daten/*.json, nicht neu live geprüft.
GS = 'https://geizhals.de/?fs='

E1 = {
'alltag-werkzeug': {
  'begruendung': 'Zange, zwei Klingen, Säge, Feile, Schere und Bit-Schraubendreher in einem Teil – ersetzt im Haushalt, am Rad und unterwegs den halben Werkzeugkasten.',
  'hersteller_foto_link': 'https://www.leatherman.com/',
  'guenstigste_quelle': {'wo': 'Preisvergleich (billiger.de, schwarze Ausführung)', 'preis_ca_eur': 127,
      'stand': 'Suchergebnis 29.11.2026, Angebotsdatum nicht angegeben', 'link': GS + 'Leatherman+Wave%2B'},
  'spar_umweg': {'text': 'Preise vergleichen statt beim erstbesten Händler kaufen: Die gefundenen Angebote reichen von ca. 124 € (finnischer Shop, Aktion) über ca. 127 € (billiger.de) bis ca. 186 € (MediaMarkt Österreich). Wem 14 Werkzeuge reichen, nimmt die günstigere Schwester Wingman (ca. 60 €, gleiche 25 Jahre Garantie).',
      'ersparnis': 'bis ca. 60 € (gut 30 %) zwischen teuerstem und günstigstem gefundenen Angebot; Wingman statt Wave+ ca. 70 €',
      'quelle': 'https://www.billiger.de/pricelist/5528510168-leatherman-wave-plus-2-multitool-groesse-one-size-silber', 'belegt': 'teilweise – Angebotsdaten undatiert, Wingman-Preis aus Gral-Daten'},
  'wie_es_dazu_kam': 'Tim Leatherman reiste in den 1970er-Jahren mit einem alten Auto durch Europa und musste ständig mit einem Taschenmesser reparieren – ihm fehlte eine Zange. Nach Jahren mit Prototypen kam 1983 das erste Modell, das „Pocket Survival Tool“, in den Handel. Die Wave brachte später (1998, aus Wissen) Klingen, die außen liegen und sich bei geschlossener Zange einhändig öffnen lassen; die heutige Wave+ hat zusätzlich austauschbare Drahtschneider.',
  'aehnliche_konzepte': [
      {'name': 'Schweizer Taschenmesser', 'satz': 'Der Vorläufer des Gedankens „viele Werkzeuge in einem Griff“ – ohne Zange, dafür leichter und günstiger.'},
      {'name': 'Leatherman Wingman', 'satz': 'Kleinere, günstigere Zange mit 14 Werkzeugen und Federzange – für Haushalt und Fahrrad meist genug.'},
      {'name': 'Werkzeugkarte im Scheckkartenformat', 'satz': 'Flaches Blech mit Schlüsselweiten, Öffner und Lineal für das Portemonnaie – kann wenig, ist aber immer dabei.'},
      {'name': 'Bit-Schraubendreher mit Wechselbits', 'satz': 'Ein Griff, viele Schraubenköpfe – im Haushalt oft das meistgenutzte Einzelwerkzeug.'},
  ]},

'apps': {
  'begruendung': 'Ein Passwort-Manager wird von fast jedem täglich gebraucht, und 1Password bündelt Passwörter, Passkeys, Einmal-Codes, sichere Notizen und Familienfreigabe in einer App auf allen Systemen.',
  'hersteller_foto_link': 'https://1password.com',
  'guenstigste_quelle': {'wo': 'direkt beim Anbieter (Abo im Web)', 'preis_ca_eur': 42,
      'stand': 'Gral-Daten Nov 2026: 47,88 $/Jahr seit 27.03.2026 (Euro-Wert gerundet)', 'link': 'https://1password.com/pricing'},
  'spar_umweg': {'text': 'Das Familienabo teilen: 71,88 $/Jahr gelten für bis zu 5 Personen im Haushalt – das sind rund 14,38 $ pro Person statt 47,88 $ im Einzelabo. Wer gar nichts zahlen will, nimmt die Gratisversion von Bitwarden (unbegrenzte Passwörter und Geräte).',
      'ersparnis': 'ca. 70 % pro Person (14,38 $ statt 47,88 $ im Jahr) bei 5 Personen',
      'quelle': 'https://1password.com/pricing', 'belegt': 'ja – Preise laut Gral-Daten und Preisvergleichsseiten; je nach Abrechnung (monatlich/jährlich) können sie abweichen, vor Kauf prüfen'},
  'wie_es_dazu_kam': '1Password erschien 2006 zuerst für den Mac, entwickelt von der kanadischen Firma AgileBits (Dave Teare und Roustem Karimov). Die Idee: Man merkt sich nur noch ein Master-Passwort, die App erzeugt und füllt alle anderen. 2016 kam der Familientarif dazu, später Cloud-Konten im Abo, Warnungen vor geleakten Passwörtern und Passkeys.',
  'aehnliche_konzepte': [
      {'name': 'Bitwarden', 'satz': 'Quelloffener Passwort-Manager, dessen Gratisversion schon unbegrenzt viele Passwörter und Geräte erlaubt.'},
      {'name': 'Passwortspeicher im Betriebssystem', 'satz': 'Apple und Google speichern Passwörter und Passkeys inzwischen selbst – gut, solange man in einer Geräte-Welt bleibt.'},
      {'name': 'KeePassXC', 'satz': 'Speichert alles in einer verschlüsselten Datei auf dem eigenen Gerät, ganz ohne Cloud-Konto.'},
      {'name': 'Passkeys', 'satz': 'Anmelden ohne Passwort per Gerät und Fingerabdruck – der Nachfolger des Passworts selbst.'},
      {'name': 'Hardware-Sicherheitsschlüssel', 'satz': 'Ein kleiner USB/NFC-Schlüssel als zweiter Faktor, der Phishing praktisch ausschließt.'},
  ]},

'besondere-instrumente': {
  'begruendung': 'Eine Loopstation macht aus jeder Stimme und jedem Instrument eine Ein-Personen-Band – sie funktioniert für Sänger, Beatboxer, Gitarristen und Keyboarder gleichermaßen, statt nur für eine Spielart.',
  'hersteller_foto_link': 'https://www.boss.info/global/products/rc-505mk2/',
  'guenstigste_quelle': {'wo': 'Thomann (neu)', 'preis_ca_eur': 499,
      'stand': 'Händlerseite laut Suchergebnis 29.11.2026', 'link': GS + 'Boss+RC-505+MKII'},
  'spar_umweg': {'text': 'B-Ware nehmen: Thomann verkauft Rückläufer der RC-505 MKII als „B-Stock“ mit voller Garantie und eventuell leichten Gebrauchsspuren. Wer nur übt und Songs skizziert, kommt mit dem Ein-Fuß-Pedal Boss RC-5 (ca. 200 €) aus.',
      'ersparnis': 'ca. 40 € (8 %): 459 € statt 499 €',
      'quelle': 'https://www.thomann.de/de/boss_rc_505_mkii_b_stock.htm', 'belegt': 'ja – Preise laut Suchergebnis, Verfügbarkeit von B-Ware wechselt'},
  'wie_es_dazu_kam': 'Musik aus Schleifen begann mit Tonbändern: In den 1970ern spielte Robert Fripp mit zwei Bandmaschinen ganze Konzerte aus übereinandergelegten Schleifen. Digitale Looper-Pedale machten das in den 1990ern bühnentauglich. Boss brachte mit der RC-505 eine Tisch-Loopstation mit fünf Spuren für Hände statt Füße, die in der Beatbox-Szene zum Standard wurde; die MKII (2020, aus Wissen) erweiterte Effekte und Speicher.',
  'aehnliche_konzepte': [
      {'name': 'Ein-Fuß-Looper-Pedal', 'satz': 'Kleiner Bodentreter für Gitarristen: aufnehmen, überspielen, stoppen – mit einem Fuß.'},
      {'name': 'Sampler mit Pads', 'satz': 'Kurze Klänge auf Tasten legen und als Beat abspielen statt live Schicht für Schicht aufzunehmen.'},
      {'name': 'Looper-App auf dem Tablet', 'satz': 'Dasselbe Prinzip auf dem iPad, günstig, aber mit mehr Fummelei auf der Bühne.'},
      {'name': 'Session-Ansicht einer DAW', 'satz': 'Clips im Rechner frei und taktgenau starten – Live-Looping mit Computer.'},
  ]},

'buecher-deutsch': {
  'begruendung': 'Über 200 kurze Geschichten in einem Buch, die Kinder und Erwachsene lesen, vorlesen und in der ganzen Welt wiedererkennen – und der vollständige Text ist gemeinfrei.',
  'hersteller_foto_link': None,
  'guenstigste_quelle': {'wo': 'kostenlos online (Projekt Gutenberg-DE); gedruckt im Buchhandel ab ca. 10 €', 'preis_ca_eur': 0,
      'stand': 'Gral-Daten Nov 2026 (Druckpreis aus Wissen, nicht einzeln geprüft)', 'link': 'https://projekt-gutenberg.org/authors/brueder-grimm/books/kinder-und-hausmaerchen/'},
  'spar_umweg': {'text': 'Die Brüder Grimm starben 1859 bzw. 1863 – der Text ist gemeinfrei und vollständig kostenlos lesbar, auch als E-Book. Wer Papier will: gebraucht über Buchportale.',
      'ersparnis': '100 % gegenüber einer gedruckten Gesamtausgabe (ca. 10 €)',
      'quelle': 'https://projekt-gutenberg.org/authors/brueder-grimm/books/kinder-und-hausmaerchen/', 'belegt': 'ja'},
  'wie_es_dazu_kam': 'Jacob und Wilhelm Grimm sammelten ab etwa 1806 Märchen aus mündlicher Erzählung und alten Büchern; 1812 erschien der erste, 1815 der zweite Band. Wilhelm überarbeitete den Ton über sieben Auflagen bis zur Ausgabe letzter Hand 1857. Das Goethe-Institut nennt die Sammlung das meistgelesene und meistübersetzte deutschsprachige Buch; ihre Handexemplare gehören seit 2005 zum UNESCO-Weltdokumentenerbe (aus Wissen).',
  'aehnliche_konzepte': [
      {'name': 'Charles Perrault: Märchen (1697)', 'satz': 'Die französische Sammlung mit Aschenputtel und Rotkäppchen, über hundert Jahre vor den Grimms.'},
      {'name': 'Hans Christian Andersens Märchen', 'satz': 'Selbst erfundene Kunstmärchen wie „Die kleine Meerjungfrau“ statt gesammelter Volksmärchen.'},
      {'name': 'Wilhelm Hauffs Märchen', 'satz': 'Deutsche Kunstmärchen in einer Rahmenerzählung, ebenfalls gemeinfrei.'},
      {'name': 'Tausendundeine Nacht', 'satz': 'Die große orientalische Erzählsammlung, in der eine Geschichte die nächste rahmt.'},
      {'name': 'Ludwig Bechsteins Deutsches Märchenbuch', 'satz': 'Im 19. Jahrhundert zeitweise beliebter als die Grimms, heute fast vergessen.'},
  ]},

'buecher-geist-gesellschaft': {
  'begruendung': 'Ein einziges, gut lesbares Buch verbindet Biologie, Geschichte, Wirtschaft und Religion zu einer Erzählung darüber, wie Menschen zusammenleben – das breiteste Fundament in diesem Bereich.',
  'hersteller_foto_link': None,
  'guenstigste_quelle': {'wo': 'Buchhandel (Taschenbuch; wegen Buchpreisbindung überall gleich)', 'preis_ca_eur': 15,
      'stand': 'Gral-Daten Nov 2026, Schätzung (nicht einzeln geprüft)', 'link': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Eine+kurze+Geschichte+der+Menschheit'},
  'spar_umweg': {'text': 'Neue Bücher kosten in Deutschland überall gleich viel (Buchpreisbindung) – sparen geht nur gebraucht oder über die Stadtbibliothek, oft auch als E-Book in der Onleihe.',
      'ersparnis': 'gebraucht ca. 4–8 € statt ca. 15 € (rund 50–70 %), Bibliothek 0 € pro Buch (Jahresgebühr je nach Stadt)',
      'quelle': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Eine+kurze+Geschichte+der+Menschheit', 'belegt': 'nein – Gebrauchtpreise sind eine Schätzung aus den Gral-Daten; Onleihe-Verfügbarkeit je Bibliothek prüfen'},
  'wie_es_dazu_kam': 'Yuval Noah Harari, Historiker an der Hebräischen Universität Jerusalem, entwickelte das Buch aus seiner Einführungsvorlesung zur Weltgeschichte. Es erschien 2011 auf Hebräisch, 2013 auf Deutsch und 2014 auf Englisch und wurde ein weltweiter Bestseller. Kernidee: Menschen arbeiten in riesiger Zahl zusammen, weil sie an gemeinsame Erfindungen wie Geld, Staaten und Religionen glauben.',
  'aehnliche_konzepte': [
      {'name': 'Jared Diamond: Arm und Reich', 'satz': 'Erklärt mit Geografie und Biologie, warum sich Weltregionen so unterschiedlich entwickelt haben.'},
      {'name': 'Ernst Gombrich: Eine kurze Weltgeschichte für junge Leser', 'satz': 'Die Weltgeschichte in einfachen Kapiteln, ursprünglich 1936 für Kinder geschrieben.'},
      {'name': 'Big History', 'satz': 'Lehrfach, das Geschichte vom Urknall bis heute als eine einzige Erzählung erzählt.'},
      {'name': 'Rutger Bregman: Im Grunde gut', 'satz': 'Eine Menschheitsgeschichte mit der Gegenthese, dass Menschen meist kooperativ und freundlich sind.'},
  ]},

'buecher-natur-technik': {
  'begruendung': 'Physik, Chemie, Geologie, Biologie und Kosmos in einem unterhaltsamen Band für Laien – kein anderes Buch deckt so viele Naturwissenschaften auf einmal ab.',
  'hersteller_foto_link': None,
  'guenstigste_quelle': {'wo': 'Buchhandel (Goldmann-Taschenbuch; Buchpreisbindung)', 'preis_ca_eur': 14,
      'stand': 'Gral-Daten Nov 2026, Preis nicht einzeln geprüft', 'link': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Eine%20kurze%20Geschichte%20von%20fast%20allem'},
  'spar_umweg': {'text': 'Gebraucht kaufen (sehr hohe Auflage, daher viele Angebote) oder in der Stadtbibliothek ausleihen – neue Bücher kosten wegen der Buchpreisbindung überall gleich viel.',
      'ersparnis': 'gebraucht ca. 3–6 € statt ca. 14 € (rund 60–80 %)',
      'quelle': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Eine%20kurze%20Geschichte%20von%20fast%20allem', 'belegt': 'nein – Gebrauchtpreis ist eine Schätzung aus den Gral-Daten'},
  'wie_es_dazu_kam': 'Der Reiseschriftsteller Bill Bryson merkte, dass er kaum etwas über den Planeten wusste, auf dem er lebt – etwa wie man das Alter der Erde oder das Gewicht eines Atoms bestimmt. Er sprach jahrelang mit Fachleuten und erzählte die Naturwissenschaften als Geschichte der oft schrulligen Menschen, die sie entdeckten. Das Buch erschien 2003 und gewann 2004 den Aventis-Preis für Wissenschaftsbücher.',
  'aehnliche_konzepte': [
      {'name': 'Stephen Hawking: Eine kurze Geschichte der Zeit', 'satz': 'Der Klassiker der populären Kosmologie von 1988, enger auf Physik und Weltall begrenzt.'},
      {'name': 'Carl Sagan: Unser Kosmos', 'satz': 'Buch und Fernsehserie von 1980, die Astronomie mit Wissenschaftsgeschichte verbindet.'},
      {'name': 'Bill Bryson: Eine kurze Geschichte des menschlichen Körpers', 'satz': 'Dasselbe Erzählprinzip, angewandt auf den eigenen Körper.'},
      {'name': 'Ernst Peter Fischer: Die andere Bildung', 'satz': 'Was man von den Naturwissenschaften wissen sollte – als Antwort auf geisteswissenschaftliche Bildungskanons.'},
  ]},

'buecher-praxis': {
  'begruendung': 'Ein Buch über Gewohnheiten hilft bei fast jedem Ziel – Sport, Ernährung, Geld, Lernen, Ordnung – statt nur bei einem Thema wie die anderen Praxisbücher.',
  'hersteller_foto_link': None,
  'guenstigste_quelle': {'wo': 'Buchhandel (deutsch: „Die 1%-Methode“, Goldmann-Taschenbuch 2020; Buchpreisbindung)', 'preis_ca_eur': 12,
      'stand': 'Gral-Daten Nov 2026, Schätzung – Verlagspreis nicht gefunden', 'link': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Die%201%25-Methode'},
  'spar_umweg': {'text': 'Gebraucht kaufen oder ausleihen; das Taschenbuch ist häufig auf Marktplätzen zu finden.',
      'ersparnis': 'gebraucht ab ca. 9 € gefunden (eBay, plus Versand) – also nur wenige Euro; Bibliothek 0 €',
      'quelle': 'https://www.ebay.de/itm/157683850530', 'belegt': 'teilweise – Einzelangebot, Neupreis nicht geprüft'},
  'wie_es_dazu_kam': 'James Clear begann 2012, auf seiner Webseite über Gewohnheiten zu schreiben; im Buch erzählt er, wie er sich nach einer schweren Sportverletzung in der Schulzeit mit kleinen täglichen Routinen zurückkämpfte. „Atomic Habits“ erschien 2018 und wurde zu einem der meistverkauften Sachbücher seiner Zeit; auf Deutsch heißt es seit 2020 „Die 1%-Methode“. Es fasst Forschung zu Auslösern, Belohnung und Umgebung in vier einfache Regeln.',
  'aehnliche_konzepte': [
      {'name': 'Charles Duhigg: Die Macht der Gewohnheit', 'satz': 'Erklärt die Gewohnheitsschleife aus Auslöser, Routine und Belohnung mit vielen Fallgeschichten.'},
      {'name': 'BJ Fogg: Tiny Habits', 'satz': 'Ein Verhaltensforscher zeigt, wie man neue Gewohnheiten an winzige Schritte hängt.'},
      {'name': 'Wenn-dann-Pläne', 'satz': 'Aus der Psychologie: „Wenn X passiert, dann tue ich Y“ – erhöht nachweislich die Umsetzung von Vorsätzen.'},
      {'name': 'David Allen: Getting Things Done', 'satz': 'Ein System, um Aufgaben aus dem Kopf in eine verlässliche Liste zu bringen.'},
      {'name': 'Seneca: Von der Kürze des Lebens', 'satz': 'Antiker Text über Zeit und Prioritäten, in alter Übersetzung gemeinfrei.'},
  ]},

'buecher-sachbuch-bestseller': {
  'begruendung': 'Geschichte, Literatur, Kunst, Musik und Philosophie in einem Band – genau das „alles, was man wissen muss“ für Menschen, die nur ein Buch für die Allgemeinbildung lesen wollen.',
  'hersteller_foto_link': None,
  'guenstigste_quelle': {'wo': 'Buchhandel (Goldmann-Taschenbuch; Buchpreisbindung)', 'preis_ca_eur': 16,
      'stand': 'Verlagsseite penguin.de: Taschenbuch 16,00 € (geprüft Nov 2026)', 'link': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Bildung%20Alles%20was%20man%20wissen%20muss'},
  'spar_umweg': {'text': 'Wegen der sehr hohen Auflage gibt es das Buch gebraucht in großer Zahl; in Bibliotheken fast immer vorhanden.',
      'ersparnis': 'gebraucht oft ab ca. 3–5 € statt 16 € (rund 70–80 %)',
      'quelle': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Bildung%20Alles%20was%20man%20wissen%20muss', 'belegt': 'nein – Schätzung aus den Gral-Daten'},
  'wie_es_dazu_kam': 'Dietrich Schwanitz, Professor für Anglistik in Hamburg und Autor des Romans „Der Campus“, schrieb das Buch als lockeren Gang durch die europäische Kultur. Es erschien 1999 und stand im Jahr 2000 auf Platz 1 der Spiegel-Bestsellerliste. Es wurde zum Symbol der Bildungsdebatte jener Jahre – auch weil es die Naturwissenschaften bewusst ausklammerte, was eine eigene Gegen-Veröffentlichung auslöste.',
  'aehnliche_konzepte': [
      {'name': 'Ernst Peter Fischer: Die andere Bildung', 'satz': 'Die direkte Antwort auf Schwanitz: was man von den Naturwissenschaften wissen sollte.'},
      {'name': 'Bill Bryson: Eine kurze Geschichte von fast allem', 'satz': 'Die Naturwissenschaften als ein großes, witziges Lesebuch.'},
      {'name': 'Marcel Reich-Ranicki: Der Kanon', 'satz': 'Eine Sammlung der wichtigsten deutschsprachigen Romane, Dramen, Erzählungen und Gedichte.'},
      {'name': 'Freie Online-Enzyklopädie', 'satz': 'Nachschlagen statt durchlesen – breiter, aktueller, aber ohne den roten Faden eines Buchs.'},
  ]},

'buecher-weltliteratur': {
  'begruendung': 'Hunderte Geschichten in einem Werk – Abenteuer, Liebe, Märchen, Gaunerstücke – für Kinder wie Erwachsene, und eine ältere vollständige Übersetzung ist kostenlos zu lesen.',
  'hersteller_foto_link': None,
  'guenstigste_quelle': {'wo': 'Buchhandel (Übersetzung Claudia Ott, dtv-Taschenbuch „Wie alles begann“; Buchpreisbindung)', 'preis_ca_eur': 22,
      'stand': 'dtv-Verlagspreis 22,00 € (Taschenbuch, 704 Seiten), geprüft Nov 2026', 'link': 'https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Tausendundeine%20Nacht'},
  'spar_umweg': {'text': 'Die ältere Übersetzung von Gustav Weil (19. Jahrhundert) ist gemeinfrei und bei Projekt Gutenberg-DE kostenlos lesbar – ehrlich: sprachlich altmodischer und nach einer anderen Textfassung als die moderne Übersetzung von Claudia Ott.',
      'ersparnis': '100 % (0 € statt 22 €)',
      'quelle': 'https://projekt-gutenberg.org/authors/gustav-weil/books/tausend-und-eine-nacht-erster-band', 'belegt': 'ja'},
  'wie_es_dazu_kam': 'Der Kern geht auf eine persische Sammlung zurück, die schon im 10. Jahrhundert erwähnt wird; arabische Erzähler erweiterten sie um Geschichten aus Bagdad und Kairo, die älteste vollständige Handschrift stammt aus dem 14./15. Jahrhundert. In Europa berühmt wurde das Werk durch die französische Übersetzung von Antoine Galland ab 1704, der auch Aladdin und Ali Baba hinzufügte, die er von dem syrischen Erzähler Hanna Diyab hörte (aus Wissen). Claudia Ott übersetzte 2004 erstmals die älteste arabische Handschrift ins Deutsche.',
  'aehnliche_konzepte': [
      {'name': 'Boccaccio: Decamerone', 'satz': 'Hundert Geschichten, die sich zehn junge Leute auf der Flucht vor der Pest erzählen – ebenfalls eine Rahmenerzählung.'},
      {'name': 'Chaucer: Canterbury-Erzählungen', 'satz': 'Pilger erzählen sich unterwegs Geschichten – das englische Gegenstück aus dem 14. Jahrhundert.'},
      {'name': 'Panchatantra', 'satz': 'Altindische Fabelsammlung, deren Geschichten über Persien und Arabien bis nach Europa wanderten.'},
      {'name': 'Grimms Kinder- und Hausmärchen', 'satz': 'Die deutsche Sammlung mündlich überlieferter Märchen.'},
      {'name': 'Wilhelm Hauff: Die Karawane', 'satz': 'Deutsche Märchen im Stil des Orients, erzählt von Reisenden einer Karawane.'},
  ]},

'ernaehrung-fitness': {
  'begruendung': 'Eine Uhr misst Training, Schlaf, Puls und Erholung, navigiert mit Offline-Karten und begleitet jede Sportart – sie unterstützt mehr Ziele gleichzeitig als jedes einzelne Trainingsgerät.',
  'hersteller_foto_link': 'https://www.garmin.com/de-DE/',
  'guenstigste_quelle': {'wo': 'Handel/Preisvergleich', 'preis_ca_eur': 620,
      'stand': 'Gral-Daten Nov 2026: UVP 749,99 €, im Handel ca. 620–640 €', 'link': GS + 'Garmin+Forerunner+970'},
  'spar_umweg': {'text': 'Vorgängermodell nehmen: Die Forerunner 965 hat ebenfalls AMOLED-Display, GPS und Karten, aber keine eingebaute Taschenlampe und kein EKG; billiger.de listete Angebote ab 499 €. Schon der Händlerpreis der 970 liegt rund 17 % unter der UVP.',
      'ersparnis': 'ca. 120 € (rund 20 %) mit der 965 gegenüber dem Händlerpreis der 970; ca. 130 € (17 %) Händlerpreis statt UVP',
      'quelle': 'https://www.billiger.de/baseproducts/104318-garmin-forerunner-965', 'belegt': 'teilweise – Angebotsdatum bei billiger.de nicht angegeben'},
  'wie_es_dazu_kam': 'Garmin, ursprünglich ein Hersteller von GPS-Geräten für Flugzeuge und Boote, brachte 2003 mit der Forerunner 201 eine GPS-Laufuhr für das Handgelenk heraus (aus Wissen). Aus dem reinen Tempo- und Streckenmesser wurde über die Jahre ein Gesundheitsgerät mit Pulsmessung am Handgelenk, Schlafanalyse, Karten und Musik. Die Forerunner 970 kam 2025 mit AMOLED-Display, EKG-App und eingebauter LED-Taschenlampe (aus Wissen).',
  'aehnliche_konzepte': [
      {'name': 'Brustgurt-Pulsmesser', 'satz': 'Misst den Puls genauer als jede Uhr am Handgelenk – seit den 1980ern im Sport verbreitet.'},
      {'name': 'Allround-Smartwatch', 'satz': 'Mehr Apps und Telefonfunktionen, dafür meist deutlich kürzere Akkulaufzeit.'},
      {'name': 'Gesundheitsring ohne Display', 'satz': 'Schlaf und Erholung messen, ohne eine Uhr zu tragen.'},
      {'name': 'Lauf-App auf dem Handy', 'satz': 'GPS-Strecke und Tempo kostenlos – aber man muss das Handy mitnehmen.'},
      {'name': 'Garmin Forerunner 165', 'satz': 'Die günstige Laufuhr mit AMOLED und GPS für etwa ein Viertel des Preises.'},
  ]},

'filme-doku': {
  'begruendung': 'Eine Serie, die Kinder, Eltern und Großeltern gemeinsam schauen können, ohne Sprachhürde staunen lässt und nebenbei Biologie und Erdkunde lehrt – nur die Jagdszenen sind etwas für Größere.',
  'hersteller_foto_link': None,
  'guenstigste_quelle': {'wo': 'digital kaufen oder leihen (Videoportale) bzw. 4K-Blu-ray', 'preis_ca_eur': 15,
      'stand': 'Gral-Daten Nov 2026, geschätzt (nicht einzeln geprüft); in DE kein Abo-Stream belegt', 'link': 'https://www.justwatch.com/de/Suche?q=Planet%20Erde%20II'},
  'spar_umweg': {'text': 'Erst schauen, wo es gerade läuft: Über JustWatch sieht man Leih-, Kauf- und Abo-Angebote auf einen Blick; digital kaufen ist meist günstiger als die 4K-Blu-ray. Viele Stadtbibliotheken verleihen Dokumentationen auch als DVD/Blu-ray.',
      'ersparnis': 'ca. 5–15 € (digital ca. 15 € statt Blu-ray ca. 20–30 €)',
      'quelle': 'https://www.justwatch.com/de/Suche?q=Planet%20Erde%20II', 'belegt': 'nein – Schätzung aus den Gral-Daten, Bibliotheksbestand nicht geprüft'},
  'wie_es_dazu_kam': 'Die Naturfilm-Abteilung der BBC drehte 2006 „Planet Erde“ und setzte zehn Jahre später mit „Planet Erde II“ (2016) nach – sechs Folgen, erzählt von David Attenborough. Neu waren leichte, stabilisierte Kameras und Drohnen, mit denen Tiere auf Augenhöhe begleitet wurden, und die Aufnahme in Ultra-HD/HDR. Die Szene, in der junge Meerechsen vor Schlangen fliehen, ging um die Welt.',
  'aehnliche_konzepte': [
      {'name': 'Unser Planet', 'satz': 'Naturserie mit David Attenborough, deren erste Staffel kostenlos auf YouTube steht.'},
      {'name': 'Blauer Planet II', 'satz': 'Dieselben Macher, diesmal ganz unter Wasser.'},
      {'name': 'Planet Erde (2006)', 'satz': 'Das Original, das die Großaufnahme aus der Luft im Naturfilm etablierte.'},
      {'name': 'Mikrokosmos', 'satz': 'Kinofilm von 1996 über Insekten in einer Wiese – fast ohne Worte.'},
  ]},

'foto-video': {
  'begruendung': 'Fotos und 4K-Video, Sucher und Selfie-Display, Motiverkennung und erklärende Menüs bei 375 g – die Kamera, mit der Einsteiger fast jede Situation abdecken und in die man hineinwachsen kann.',
  'hersteller_foto_link': 'https://www.canon.de/cameras/eos-r50/',
  'guenstigste_quelle': {'wo': 'Handel/Preisvergleich (Kit mit RF-S 18-45 mm)', 'preis_ca_eur': 650,
      'stand': 'Gral-Daten Nov 2026: Kit ca. 650–800 €', 'link': GS + 'Canon+EOS+R50+18-45'},
  'spar_umweg': {'text': 'Auf eine Aktion warten und einen Preisalarm setzen: Im April 2026 gab es das Kit laut Notebookcheck schon für 399 €. Wer keinen Sucher braucht, spart mit der EOS R100 weiter.',
      'ersparnis': 'ca. 250 € (rund 38 %): 399 € statt ca. 650 €',
      'quelle': 'https://www.notebookcheck.com/Deal-Canon-EOS-R50-mit-OLED-Sucher-und-Objektiv-gibts-jetzt-fuer-nur-399-Euro.1272877.0.html', 'belegt': 'ja – einmalige Aktion vom 13.04.2026, nicht dauerhaft'},
  'wie_es_dazu_kam': 'Spiegellose Systemkameras ersetzen den Klappspiegel der Spiegelreflex durch einen elektronischen Sucher; die erste kam 2008 von Panasonic. Canon stieg 2018 mit dem RF-Bajonett ein und stellte 2023 die EOS R50 als kleine Einsteiger- und Vlog-Kamera vor. Sie übernahm den Motiverkennungs-Autofokus der teuren Modelle in ein Gehäuse von rund 375 g.',
  'aehnliche_konzepte': [
      {'name': 'Smartphone-Kamera', 'satz': 'Immer dabei und rechnerisch stark – an Grenzen stößt sie bei Zoom, Bewegung und wenig Licht.'},
      {'name': 'Kompaktkamera mit großem Sensor', 'satz': 'Hosentaschenformat mit fest eingebautem Zoom, ohne Wechselobjektive.'},
      {'name': 'Gebrauchte Vollformatkamera', 'satz': 'Ältere Profi-Modelle aus zweiter Hand bieten viel Bildqualität fürs Geld.'},
      {'name': 'Vlog-Kamera ohne Sucher', 'satz': 'Auf Video und Selfie-Aufnahmen getrimmt, dafür ohne Blick durch den Sucher.'},
  ]},

'genuss': {
  'begruendung': 'Eine Bohne, die im Vollautomaten, im Siebträger und in der Espressokanne gelingt, überall zu bekommen ist und vielen schmeckt – das tägliche Genussmittel mit der breitesten Verwendung.',
  'hersteller_foto_link': 'https://www.lavazza.de',
  'guenstigste_quelle': {'wo': 'Online-Handel (1-kg-Beutel)', 'preis_ca_eur': 19,
      'stand': 'testbericht.de, Stand 31.07.2026: ca. 19,19–25,50 € zzgl. Versand', 'link': 'https://www.testbericht.de/produkte/lavazza-super-crema-1000-g'},
  'spar_umweg': {'text': 'Nur im Prospekt-Angebot kaufen und auf Vorrat legen (Bohnen halten verschlossen Monate): 2026 gab es 1-kg-Packungen von Lavazza mehrfach für ca. 11,50–14 €, z. B. bei Rossmann mit 10-%-App-Coupon oder mit der Lidl-Plus-App. Ehrlich: Diese Aktionen betrafen andere Lavazza-Sorten; für Super Crema selbst ist kein Aktionspreis belegt.',
      'ersparnis': 'rund 30–40 % (ca. 12–14 € statt ca. 19–21 € pro kg)',
      'quelle': 'https://www.mydealz.de/deals/rossmann-lavazza-ganze-bohnen-1-kg-versch-sorten-wie-crema-e-aroma-fur-1260-eur-statt-2099-eur-uvp-mit-10-app-coupon-2837745', 'belegt': 'teilweise – Aktionspreise für Schwester-Sorten'},
  'wie_es_dazu_kam': 'Luigi Lavazza eröffnete 1895 in Turin einen Lebensmittelladen und begann, Kaffees verschiedener Herkunft zu mischen – die Mischung statt einer einzelnen Sorte wurde zum Kern der Marke (aus Wissen). Super Crema ist eine solche Mischung aus Arabica und Robusta, abgestimmt auf Espresso mit dicker Crema. Die Crema selbst wurde erst mit den Hebelmaschinen der Nachkriegszeit zum Markenzeichen des Espressos.',
  'aehnliche_konzepte': [
      {'name': 'Hausmischung der lokalen Rösterei', 'satz': 'Frischer geröstet und oft kaum teurer, wenn man ein Kilo nimmt.'},
      {'name': 'Kaffeekapseln', 'satz': 'Bequem und sauber, aber pro Tasse ein Vielfaches teurer als Bohnen.'},
      {'name': 'Tchibo Barista Caffè Crema', 'satz': 'Die ähnlich vielseitige deutsche Supermarkt-Bohne, oft im Angebot.'},
      {'name': 'Instantkaffee', 'satz': 'Gefriergetrockneter Kaffee zum Auflösen – schnell, aber ohne Crema.'},
  ]},
}
