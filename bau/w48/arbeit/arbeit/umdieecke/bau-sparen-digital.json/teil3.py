# Baustein 3: d18–d30 (bibliothek, ermaessigung, mythen, sicherheit). Erzeugt teil3.json
import json, os
B = os.path.dirname(os.path.abspath(__file__))
def Q(t, u): return {"titel": t, "url": u}
def kost(a, b, h): return {"ueblich_eur": a, "kniff_eur": b, "hinweis": h}
def zeit(a, b): return {"ueblich_min": a, "kniff_min": b}

K = []
K.append(dict(
 id="d18", unterthema="bibliothek",
 titel="E-Books und Hörbücher leihen",
 ziel="Bücher, Hörbücher und Zeitschriften auf Handy, Tablet oder E-Reader lesen und hören – ohne sie zu kaufen.",
 ueblicher_weg="Jedes E-Book einzeln kaufen oder ein Hörbuch-Abo bezahlen.",
 kniff="Mit dem Ausweis der Stadtbibliothek die Onleihe nutzen: E-Books, Hörbücher, Zeitungen und Zeitschriften digital ausleihen, rund um die Uhr, ohne Weg zur Bücherei. Die Ausleihe selbst kostet nichts.",
 schritte=[
  "Auf onleihe.de nachsehen, ob die eigene Stadt- oder Gemeindebücherei mitmacht.",
  "Bibliotheksausweis holen (vor Ort, manchmal online) – Bescheid mitnehmen, falls es eine Ermäßigung gibt.",
  "Onleihe-App laden, Bibliothek wählen, mit Ausweisnummer und Passwort anmelden.",
  "Titel ausleihen; nach der Leihfrist verschwindet er von selbst – Mahngebühren gibt es dafür nicht."],
 warum="Bibliotheken kaufen Lizenzen für digitale Medien und verleihen sie wie gedruckte Bücher: ein Exemplar, eine Person, eine Frist. Weil die Datei nach Ablauf automatisch gesperrt wird, kann nichts verloren gehen oder zu spät kommen. Der Text ist derselbe wie beim gekauften E-Book.",
 kosten=kost(None, 10.0, "Nur die Jahresgebühr des Ausweises, je Stadt verschieden: z. B. Berlin 10 € (ermäßigt 5 €, mit Bürgergeld/Grundsicherung frei), Heidelberg 24 € (ab Juli 2026), Köln 30 €. Ausleihe selbst kostenlos."),
 zeit=zeit(None, 3),
 kaufen=[],
 grenzen="Beliebte Neuheiten haben Wartelisten, weil jede Lizenz nur einmal gleichzeitig verliehen wird. Manche E-Reader eines großen Versandhändlers unterstützen das Format nicht. Das Angebot ist je Bibliothek unterschiedlich groß.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Onleihe: teilnehmende Bibliotheken", "https://www.onleihe.de/"),
  Q("Stadtbibliothek Karlsruhe: Flyer Online-Medien (Leihfristen, Grenzen)", "https://stadtbibliothek.karlsruhe.de/fileadmin/user_upload/07_Mandantenseiten/Stadtbibliothek/Stadtbibliothek_pdf/SB_Flyer_Online-Medien_03-2025_WEB.pdf"),
  Q("Berliner Bibliotheken (VÖBB): Gebühren und Befreiungen", "https://www.berlin.de/bibliotheken-mh/service/artikel.106384.php"),
  Q("Stadt Heidelberg: Gebühren der Stadtbücherei ab Juli 2026", "https://www.heidelberg.de/HD/Presse/12_06_2026+stadtbuecherei_+gebuehren+steigen+leicht+an.html"),
  Q("Stadt Köln: Stadtbibliothek Jahresbeitrag", "https://www.stadt-koeln.de/artikel/05051/index.html")],
 beleg="geprüft", beste_wahl=True))

K.append(dict(
 id="d19", unterthema="bibliothek",
 titel="Filme mit dem Bibliotheksausweis",
 ziel="Spielfilme, Dokus, Kinderfilme und Serien streamen, ohne Abo.",
 ueblicher_weg="Ein weiteres Video-Abo abschließen.",
 kniff="Viele Bibliotheken bieten das werbefreie Film-Streaming filmfriend an. Man meldet sich mit der Ausweisnummer an und schaut ohne Zusatzkosten.",
 schritte=[
  "Auf der Seite der eigenen Bibliothek unter „Digitale Angebote“ nach Film-Streaming suchen.",
  "Auf der Streaming-Seite oder in der App die eigene Bibliothek auswählen.",
  "Mit Ausweisnummer und Passwort bzw. PIN anmelden.",
  "Schauen – auch auf dem Fernseher, wenn die App es dort gibt."],
 warum="Die Bibliothek bezahlt eine Lizenz für alle ihre Kunden, ähnlich wie für Zeitschriften im Lesesaal. Für den Einzelnen ist der Zugang darum im Ausweis enthalten. Laut Anbieter ist der Dienst werbefrei und auf Bildung und gute Filme ausgerichtet.",
 kosten=kost(15.99, 0, "Vergleich: ein Standard-Video-Abo 15,99 € im Monat gegen 0 € zusätzlich zum Bibliotheksausweis."),
 zeit=zeit(None, 3),
 kaufen=[],
 grenzen="Nicht jede Bibliothek macht mit. Das Programm ist kleiner als bei großen Diensten: eher Arthouse, Klassiker, Dokus und Kinderfilme als die neuesten Blockbuster.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("filmfriend: Über uns", "https://www.filmfriend.de/about-us"),
  Q("ifun.de: filmfriend – Video-Streaming der Bibliotheken", "https://www.ifun.de/filmfriend-video-streamingportal-der-bibliotheken-111737/"),
  Q("Stadtbibliothek Treptow-Köpenick: Digitale Angebote", "https://www.berlin.de/stadtbibliothek-treptow-koepenick/angebote/digitale-medien/")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d20", unterthema="bibliothek",
 titel="Zeitungen über die Bücherei",
 ziel="Tageszeitungen und Magazine digital lesen, auch Artikel hinter Bezahlschranken.",
 ueblicher_weg="Mehrere Digital-Abos von Zeitungen abschließen oder einzelne Artikel kaufen.",
 kniff="Mit dem Bibliotheksausweis auf die Presse-Datenbanken der Bücherei zugreifen: Dienste wie PressReader (Tausende Zeitungen weltweit), Genios (rund 400 deutsche Zeitungen und Zeitschriften) oder Munzinger – je nach Bibliothek.",
 schritte=[
  "Auf der Bibliotheks-Seite unter „Digitale Angebote“ nach Presse- oder Zeitungs-Datenbanken suchen.",
  "Den gewünschten Dienst öffnen und sich mit „Bibliothek oder Gruppe“ und der Ausweisnummer anmelden.",
  "Zeitung wählen und lesen; bei manchen Diensten auch auf dem Handy in einer App.",
  "Für Recherchen das Archiv nutzen – z. B. 90 Tage zurück."],
 warum="Bibliotheken kaufen eine Sammellizenz für ihre Kunden, so wie früher den Zeitungsständer im Lesesaal. Es sind dieselben Ausgaben und Artikel wie im Bezahl-Abo, nur über den Zugang der Bibliothek.",
 kosten=kost(None, 0, "Im Bibliotheksausweis enthalten (z. B. laut Stadtbibliothek Heilbronn „mit einem gültigen Bibliotheksausweis kostenlos“). Welche Dienste es gibt, ist je Bibliothek verschieden."),
 zeit=zeit(None, 3),
 kaufen=[],
 grenzen="Nicht jede Zeitung ist dabei, und die Auswahl hängt von der Bibliothek ab. Manche Dienste laufen nur im Browser oder nur für eine bestimmte Zeit pro Anmeldung. Lokalzeitungen fehlen öfter.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Stadtbibliothek Heilbronn: Digitale Medien 2026", "https://stadtbibliothek.heilbronn.de/fileadmin/daten/stadtbibliothek/PDF/Digitale_Medien_2026.pdf"),
  Q("Stadtbücherei Münster: So nutzen Sie PressReader", "https://www.stadt-muenster.de/buecherei/angebote/online/ebooks-und-emedien/so-nutzen-sie-pressreader"),
  Q("Stadtbücherei Heidelberg: Digitale Angebote", "https://www.heidelberg.de/stadtbuecherei/startseite/ausleihe/digitale+angebote.html")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d21", unterthema="ermaessigung",
 titel="Rundfunkbeitrag: befreien lassen",
 ziel="Mit Bürgergeld oder anderen Sozialleistungen den Rundfunkbeitrag nicht mehr zahlen.",
 ueblicher_weg="Weiter 18,36 € im Monat zahlen, weil die Befreiung nicht von allein kommt.",
 kniff="Mit dem Bewilligungsbescheid einen Antrag auf Befreiung beim Beitragsservice stellen – online oder per Formular. Wer etwa Bürgergeld (seit Juli 2026 neue Grundsicherung) bekommt, spart 220,32 € im Jahr.",
 schritte=[
  "Auf rundfunkbeitrag.de das Formular „Befreiung oder Ermäßigung beantragen“ öffnen.",
  "Ausfüllen und eine Kopie oder ein Foto des aktuellen Bescheids beilegen (z. B. vom Jobcenter).",
  "Absenden und Antwort abwarten; in einer Bedarfsgemeinschaft reicht ein Antrag für den Haushalt.",
  "Bei jedem neuen Bescheid rechtzeitig einen Folgeantrag stellen – die Befreiung gilt nur so lange wie der Bescheid."],
 warum="Der Rundfunkstaatsvertrag befreit Menschen, die bestimmte Sozialleistungen erhalten, vom Beitrag (§ 4 RBStV). Entscheidend ist der Bezug der Leistung, nicht ihr Name – deshalb gilt das auch nach der Umbenennung des Bürgergelds. Die Befreiung gibt es aber nur auf Antrag. Der Befreiungsbescheid öffnet oft weitere Türen, z. B. einen Sozialtarif für das Telefon-Festnetz.",
 kosten=kost(220.32, 0, "Rundfunkbeitrag 2026: 18,36 € im Monat = 220,32 € im Jahr. Mit Merkzeichen RF im Schwerbehindertenausweis: Ermäßigung auf 6,12 €. Rückwirkend höchstens 3 Jahre laut einer Ratgeberseite."),
 zeit=zeit(None, 15),
 kaufen=[],
 grenzen="Ohne gültigen Bescheid keine Befreiung. Wer knapp über der Grenze liegt, kann eine Härtefall-Befreiung beantragen, braucht dafür aber meist einen Ablehnungsbescheid vom Amt. Für die Zeit vor dem Antrag gibt es nur begrenzt Geld zurück.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Beitragsservice: Befreiung und Ermäßigung (offiziell)", "https://www.rundfunkbeitrag.de/"),
  Q("betanet: Rundfunkbeitrag – Befreiung und Ermäßigung", "https://www.betanet.de/rundfunkbeitrag-befreiung-ermaessigung.html"),
  Q("gegen-hartz.de: Wer nichts beantragt, zahlt weiter", "https://www.gegen-hartz.de/news/buergergeld-wer-nichts-beantragt-zahlt-weiter-den-rundfunkbeitrag"),
  Q("Verbraucherzentrale: Sozialtarif der Telekom (mit Befreiungsbescheid)", "https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/sozialtarif-der-telekom-wer-kann-sparen-10377")],
 beleg="geprüft", beste_wahl=True))

K.append(dict(
 id="d22", unterthema="ermaessigung",
 titel="Deutschlandticket zum Sozialpreis",
 ziel="Bus und Bahn mit dem Deutschlandticket nutzen – für deutlich weniger als 63 € im Monat.",
 ueblicher_weg="Das normale Deutschlandticket für 63 € im Monat kaufen.",
 kniff="Beim örtlichen Verkehrsverbund oder Sozialamt nach dem Sozial-Deutschlandticket fragen. Einige Länder und Städte geben es mit Bescheid günstiger ab, z. B. Berlin als „Berlin-Ticket S“ für 27,50 €.",
 schritte=[
  "Auf der Seite des eigenen Verkehrsverbunds oder der Stadt „Deutschlandticket Sozial“ suchen.",
  "Berechtigung prüfen: meist Bürgergeld/Grundsicherung, Sozialhilfe, Wohngeld oder Asylleistungen.",
  "Nachweis besorgen (Bescheid, Sozialpass oder Berechtigungskarte).",
  "Ticket im Abo beim Verkehrsunternehmen bestellen – es gilt bundesweit wie das normale."],
 warum="Das Deutschlandticket hat einen bundesweiten Grundpreis, aber Länder und Kommunen dürfen aus eigenem Geld Rabatte für Menschen mit wenig Einkommen dazugeben. Man fährt mit genau demselben Ticket überall im Nahverkehr – nur der Zuschuss ist anders.",
 kosten=kost(63.0, 27.5, "Grundpreis 63 € im Monat seit 1.1.2026. Sozialpreise je Ort, Angaben in den Quellen teils widersprüchlich: Berlin 27,50 €, Bremen 25 €, Hamburg 19–27,50 €, Hessen rund 44 €, NRW meist 53 €. Für 2027 wird eine weitere Erhöhung gemeldet."),
 zeit=zeit(None, 30),
 kaufen=[],
 grenzen="Es gibt keinen bundesweiten Sozialtarif – in vielen Regionen gibt es gar keinen Rabatt. Meist nur im Abo und nur mit Wohnsitz im Gebiet. Wer nur selten fährt, ist mit Einzelfahrten eventuell billiger.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("buerger-geld.org: Deutschlandticket Sozial – Preise nach Ländern", "https://www.buerger-geld.org/news/finanzen/deutschlandticket-sozial-hamburg-2750-euro-nrw-53-euro-ohne-rabatt-63-euro/"),
  Q("Finanztip: Deutschlandticket", "https://finanztip.de/deutschlandticket/"),
  Q("gegen-hartz.de: Hier ist das Deutschlandticket 2026 günstiger", "https://www.gegen-hartz.de/news/buergergeld-hier-ist-das-deutschlandticket-2026-guenstiger-zu-haben"),
  Q("netzwelt: So bekommt man das Deutschlandticket günstiger", "https://www.netzwelt.de/news/249215-trotz-preiserhoehung-so-bekommt-deutschlandticket-guenstiger.html")],
 beleg="geprüft", beleg_hinweis="Regionale Sozialpreise in den Quellen uneinheitlich; vor Ort prüfen.",
 beste_wahl=False))

K.append(dict(
 id="d23", unterthema="ermaessigung",
 titel="Sozialpass: Kultur fast gratis",
 ziel="Museum, Kino, Theater, Schwimmbad und Bücherei für wenig Geld nutzen.",
 ueblicher_weg="Vollen Eintritt zahlen – oder aus Kostengründen gar nicht hingehen.",
 kniff="Bei der Stadt den örtlichen Sozial- oder Kulturpass beantragen (Name je Stadt verschieden, z. B. München-Pass, Kulturpass Frankfurt für 1 € im Jahr). Zusätzlich vermitteln Kulturlogen oft kostenlose Restkarten.",
 schritte=[
  "Auf der Seite der Stadt nach „Sozialpass“, „Kulturpass“ oder „Familienpass“ suchen.",
  "Kurzen Antrag mit Bescheid stellen (Bürgergeld, Grundsicherung, Wohngeld oder Kinderzuschlag – je nach Stadt).",
  "Liste der Partner ansehen: Museen, Kinos, Bäder, Volkshochschule, Bücherei.",
  "Zusätzlich bei der örtlichen Kulturloge anmelden, falls es eine gibt."],
 warum="Viele Städte wollen, dass alle am Kulturleben teilnehmen können, und zahlen deshalb die Ermäßigung aus dem eigenen Haushalt. Kulturlogen bekommen nicht verkaufte Plätze geschenkt, die sonst leer blieben. Die Vorstellung ist dieselbe, nur der Eintritt nicht.",
 kosten=kost(None, None, "Je Stadt verschieden; Beispiel Frankfurt: Kulturpass 1 € für ein Jahr. Berlin hat den Berlin-Pass abgeschafft, die Ermäßigungen laufen dort über die Berechtigung zum Sozialticket."),
 zeit=zeit(None, 20),
 kaufen=[],
 grenzen="Gilt meist nur in der ausstellenden Stadt; nicht jede Stadt hat einen Pass. Bearbeitung dauert oft 2–4 Wochen. Restkarten der Kulturlogen gibt es nicht für jede Wunschvorstellung.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Stadt München: München-Pass", "https://stadt.muenchen.de/service/suche/sozialpas/"),
  Q("gegen-hartz.de: Sozial-Pass richtig nutzen", "https://www.gegen-hartz.de/news/sozial-pass-viel-wert-bei-brgergeld-grundsicherung-und-sozialhilfe-wenn-man-den-ausweis-richtig-nutzt"),
  Q("Stadt Ulm: LobbyCard und KinderBonusCard (Flyer)", "https://www.ulm.de/-/media/ulm/so/downloads/soziale-verguenstigungen/20220721-bm2bsflyer-lobbycard--kinderbonuscardweb.pdf")],
 beleg="geprüft", beleg_hinweis="Frankfurt-Beispiel und Berlin-Angabe aus einer Ratgeberseite.",
 beste_wahl=False))

K.append(dict(
 id="d24", unterthema="ermaessigung",
 titel="Halber Preis für Junge",
 ziel="Musik-, Video- oder Versand-Abos als Studentin, Student oder junger Mensch billiger bekommen.",
 ueblicher_weg="Den normalen Preis zahlen, weil man den Rabatt nicht kennt.",
 kniff="Beim Abschluss den Studierenden- oder Jugendtarif wählen und den Status nachweisen. Beispiele: Musik-Streaming (Spotify) Student 6,99 € statt 12,99 €; Versand-und-Video-Mitgliedschaft (Amazon Prime) für Studierende und 18- bis 24-Jährige 4,49 € statt 8,99 €.",
 schritte=[
  "Auf der Tarifseite des Dienstes nach „Student“, „Studierende“ oder „Jugend“ suchen.",
  "Mit Hochschul-E-Mail oder Immatrikulationsbescheinigung über den Prüfdienst bestätigen.",
  "Probezeit nutzen, aber das Ende im Kalender eintragen.",
  "Jährliche Neu-Bestätigung nicht vergessen, sonst springt der volle Preis an."],
 warum="Anbieter gewinnen junge Kunden lieber früh und günstig, in der Hoffnung, dass sie später zum vollen Preis bleiben. Der Rabatt ist Werbegeld. Der Dienst ist derselbe wie im normalen Tarif.",
 kosten=kost(8.99, 4.49, "Versand-und-Video-Mitgliedschaft pro Monat (Studierende/18–24). Musik-Streaming: 12,99 € gegen 6,99 €. Bei Video- und Apple-Musik-Studentenpreisen sind die Quellen widersprüchlich – selbst prüfen."),
 zeit=zeit(None, 10),
 kaufen=[],
 grenzen="Nur mit Nachweis, der regelmäßig erneuert werden muss; Musik-Student-Tarife meist erst ab 18. Wer nicht mehr studiert, muss wechseln – unberechtigt weiterzunutzen verstößt gegen die Bedingungen.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("MonsterDealz: Prime für Studierende 2026 – Kosten und Verifizierung", "https://www.monsterdealz.de/magazin/amazon-prime-student"),
  Q("mydealz: Prime Student – Bedingungen", "https://www.mydealz.de/magazin/amazon-prime-student-so-gibt-es-12-monate-kostenlos-statt-6-71385"),
  Q("Notebookcheck: Spotify-Preise in Deutschland (inkl. Student)", "https://www.notebookcheck.com/Spotify-Premium-ist-in-Deutschland-jetzt-noch-teurer-als-angekuendigt.1089328.0.html")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d25", unterthema="mythen",
 titel="Mythos: In der App gilt der echte Preis",
 ziel="Wissen, ob der Preis in der App wirklich der offizielle ist.",
 ueblicher_weg="Annehmen, dass ein Abo oder Paket überall gleich viel kostet – und bequem in der App kaufen.",
 kniff="Vor jedem In-App-Kauf kurz auf der Webseite des Anbieters nachsehen. Ist es dort billiger, dort kaufen (siehe „Münzen im Browser“ und „Abo im Browser“).",
 schritte=[
  "Preis in der App merken.",
  "Im Browser die offizielle Seite des Anbieters öffnen und denselben Tarif suchen.",
  "Ist der Webpreis niedriger: dort mit demselben Konto kaufen."],
 warum="Der Preis in der App wird vom Anbieter festgelegt. Weil die App-Plattform davon 15–30 % Provision einbehält, setzen viele Anbieter den App-Preis höher an. Den „einen echten Preis“ gibt es also nicht – es gibt einen Preis pro Kasse.",
 was_stimmt="Falsch ist: „In der App ist es genauso teuer.“ Richtig ist: Viele Anbieter verlangen in der App mehr, weil sie dort Provision abgeben müssen. Beispiele 2026: Münzen einer Kurzvideo-App rund 20–25 % teurer, ein Video-Werbefrei-Abo 16,99 € statt 14,99 €.",
 kosten=kost(16.99, 14.99, "Beispiel YouTube Premium pro Monat (App Store laut einer Quelle gegen Web)."),
 zeit=zeit(None, 2),
 kaufen=[],
 grenzen="Manche Anbieter halten die Preise gleich oder verkaufen in der App gar nicht. Seit 2026 ändern sich wegen neuer EU-Regeln die Gebühren der App-Plattformen – die Lücke kann kleiner oder größer werden.",
 gefahr="keine", sicherheitshinweis=None, mythos=True, bild=None,
 quellen=[
  Q("Apple Community: Preis im App Store legt der Anbieter fest", "https://communities.apple.com/de/thread/256266332"),
  Q("ifun.de: YouTube Premium über den App Store wird noch teurer", "https://www.ifun.de/youtube-premium-ueber-den-app-store-wird-es-noch-teurer-283390/"),
  Q("Macwelt: App-Store-Provision 15 % für kleine Entwickler", "https://www.macwelt.de/article/980474/apple-senkt-app-store-provision-kleine-entwickler-zahlen-nur-15-prozent.html"),
  Q("Apple Newsroom: Änderungen für Apps in der EU (Aug. 2026)", "https://www.apple.com/newsroom/2026/08/apple-announces-changes-for-apps-in-the-european-union/")],
 beleg="geprüft", beste_wahl=True))

K.append(dict(
 id="d26", unterthema="mythen",
 titel="Mythos: Inkognito macht billiger",
 ziel="Flüge, Hotels oder Technik nicht teurer angezeigt bekommen, nur weil man schon öfter gesucht hat.",
 ueblicher_weg="Im privaten Fenster (Inkognito) suchen oder Cookies löschen, in der Hoffnung auf niedrigere Preise.",
 kniff="Statt auf Inkognito zu setzen, das tun, was nachweislich hilft: Preise mehrerer Anbieter vergleichen, flexibel bei Datum und Ort sein, einen Preiswecker stellen und immer den Endpreis (mit Gepäck, Versand) vergleichen.",
 schritte=[
  "In zwei oder drei Vergleichsportalen und direkt beim Anbieter suchen.",
  "Mit flexiblen Daten (±3 Tage) oder anderen Abflugorten probieren.",
  "Preiswecker stellen, statt immer wieder neu zu laden.",
  "Endpreise vergleichen, nicht Lockpreise."],
 warum="Preise im Netz schwanken ständig – je nach Nachfrage, Restplätzen und Tageszeit. Wer zweimal sucht und beim zweiten Mal mehr sieht, hält das leicht für „Strafe fürs Suchen“. Belege dafür, dass Shops den Preis nach dem Suchverlauf hochsetzen, gibt es kaum; eine Studie für das Bundesjustizministerium fand nur geringen Einfluss der technischen Ausstattung der Nutzer. Inkognito schadet nicht, bringt aber beim Preis meist nichts.",
 was_stimmt="Falsch ist: „Im Inkognito-Modus sind Flüge und Waren billiger.“ Richtig ist: Preise schwanken durch Nachfrage und Zeitpunkt; Vergleichen, Flexibilität und Preiswecker sparen nachweislich, Inkognito kaum.",
 kosten=kost(None, None, "Keine feste Zahl – die Ersparnis kommt vom Vergleichen und vom Zeitpunkt."),
 zeit=zeit(None, 10),
 kaufen=[],
 grenzen="Ganz ausschließen kann man persönliche Preise nicht, Studien finden aber bisher wenig davon. Inkognito ist auch kein Schutz vor Verfolgung im Netz: Webseiten und Anbieter sehen trotzdem die Verbindung.",
 gefahr="keine", sicherheitshinweis=None, mythos=True, bild=None,
 quellen=[
  Q("Verbraucherzentrale Hamburg: Dynamische Preise im Online-Shop", "https://vzhh.de/print/pdf/node/4037"),
  Q("The Flight Club: Inkognito spart keinen Euro (Aug. 2026)", "https://www.theflightclub.it/de/2026/08/wenn-du-fluge-im-inkognito-modus-suchst-sparst-du-keinen-einzigen-euro/"),
  Q("leinetal24: Browser-Verlauf löschen – werden Flüge günstiger?", "https://www.leinetal24.de/leben/reise/reise-guenstig-verlauf-buchung-mythos-wahrheit-flug-preis-browser-urlaub-zr-92046352.html")],
 beleg="geprüft", beleg_hinweis="Keine große unabhängige Studie speziell zu Inkognito gefunden; Aussage stützt sich auf Verbraucherzentrale und Branchen-Beobachtungen.",
 beste_wahl=False))

K.append(dict(
 id="d27", unterthema="mythen",
 titel="Mythos: Zurückbuchen ist Kündigen",
 ziel="Ein ungewolltes Abo sicher und ohne Ärger beenden.",
 ueblicher_weg="Die Lastschrift bei der Bank zurückholen und glauben, damit sei das Abo erledigt.",
 kniff="Zuerst richtig kündigen (Kündigungsknopf, Bestätigung speichern). Eine Rückbuchung nur bei wirklich unberechtigten Abbuchungen nutzen – und dann zusätzlich dem Anbieter schreiben.",
 schritte=[
  "Abo über den Kündigungsknopf oder schriftlich kündigen, Bestätigung aufheben.",
  "Wurde danach trotzdem abgebucht: Anbieter mit Beweis zur Erstattung auffordern.",
  "Erst wenn das nicht hilft: Lastschrift innerhalb von 8 Wochen über die Bank zurückgeben.",
  "Bei Streit die Verbraucherzentrale fragen."],
 warum="Die Rückbuchung holt nur Geld zurück – der Vertrag läuft rechtlich weiter. Der Anbieter hat dann eine offene Forderung, kann Rücklastschrift-Gebühren und Mahnkosten verlangen und an ein Inkassobüro abgeben. Viele Plattformen sperren außerdem das Konto, wenn Zahlungen zurückgeholt werden. Erst die Kündigung beendet den Vertrag.",
 was_stimmt="Falsch ist: „Wenn ich das Geld zurückbuche, ist das Abo gekündigt.“ Richtig ist: Nur die Kündigung beendet den Vertrag. Eine Rückbuchung ohne Kündigung führt oft zu Mahnungen, Gebühren und Inkasso.",
 kosten=kost(None, None, "Mögliche Folgekosten einer Rückbuchung: Rücklastschrift-Gebühr und Mahnkosten. Rückbuchungsfrist bei erlaubter Lastschrift 8 Wochen, bei nicht erlaubter bis 13 Monate."),
 zeit=zeit(None, 5),
 kaufen=[],
 grenzen="Bei echten Fehlabbuchungen oder Betrug ist die Rückbuchung richtig und wichtig – dann sofort auch die Bank informieren. Bei Kreditkarte und Bezahldiensten gelten eigene Regeln.",
 gefahr="vorsicht",
 sicherheitshinweis="Eine Rückbuchung ohne Kündigung kann zu Mahnungen, Inkasso und gesperrten Konten bei Spiele- oder App-Plattformen führen – samt Verlust gekaufter Inhalte. Immer zuerst kündigen und belegen.",
 mythos=True, bild=None,
 quellen=[
  Q("Europäisches Verbraucherzentrum: Warum App löschen und Geld zurückholen nicht ausreichen", "https://www.evz.de/aktuelles/pressemitteilungen/vertrag-beenden/"),
  Q("Verivox: Rücklastschrift – Fristen und Folgen", "https://www.verivox.de/girokonto/themen/ruecklastschrift/"),
  Q("teltarif: Falsche Rechnung – Lastschrift widerrufen oder nicht?", "https://www.teltarif.de/verbraucher/falsche-rechnung/sepa-widerruf.html"),
  Q("Finanztip: Rücklastschrift-Gebühren", "https://www.finanztip.de/blog/ruecklastschrift-die-typischen-5-euro-sind-zu-viel/")],
 beleg="geprüft", beleg_hinweis="Kontosperren bei Plattformen nach Rückbuchungen aus allgemeinem Wissen und Berichten, nicht aus einer offiziellen Quelle.",
 beste_wahl=False))

K.append(dict(
 id="d28", unterthema="sicherheit",
 titel="Billig-Land per VPN oder Store-Wechsel",
 ziel="Apps, Münzen oder Streaming zu den niedrigeren Preisen eines anderen Landes bekommen.",
 ueblicher_weg="Deal-Seiten werben damit, per VPN, ausländischem Store-Konto oder Gutscheinkarten aus einem Billigland zu kaufen.",
 kniff="Finger weg – das verstößt in aller Regel gegen die Nutzungsbedingungen. Stattdessen die legalen Wege nehmen: im Browser statt in der App kaufen, Jahres- oder Familienabo, Guthaben mit Bonus.",
 schritte=[],
 warum="Ein Store-Konto ist an das Land gebunden, in dem man wohnt: Für einen Wechsel verlangt Apple eine Zahlungsart und Rechnungsadresse aus dem neuen Land. Ein VPN ändert nur die angezeigte Internet-Adresse, nicht das Konto-Land – und Video-Dienste schließen das Umgehen von Länderkatalogen in ihren Bedingungen aus. Das Gesetz verbietet VPNs nicht, aber der Vertrag mit dem Anbieter schon. Folgen können sein: gesperrtes Konto, verlorene gekaufte Inhalte und Guthaben, gekündigte Abos, zurückgebuchte oder abgelehnte Zahlungen. Bei Guthabenkarten aus dem Ausland von Dritthändlern kommt das Betrugsrisiko dazu.",
 kosten=kost(None, None, "Der Preisvorteil kann durch Sperre und Verlust aller Käufe auf dem Konto ins Gegenteil kippen."),
 zeit=zeit(None, None),
 kaufen=[],
 grenzen="Erlaubt ist: im Urlaub in der EU das eigene deutsche Abo weiter nutzen (EU-Portabilität) und nach einem echten Umzug das Store-Land ordentlich wechseln.",
 gefahr="finger_weg",
 sicherheitshinweis="Kein VPN- oder Länder-Trick für Käufe. Sichere Alternativen: Münzen und Abos im Browser kaufen, Jahres- und Familientarife, Guthabenkarten mit Bonus, Studierenden- oder Sozialtarife.",
 mythos=False, bild=None,
 quellen=[
  Q("Apple Support: Land oder Region des Apple Accounts ändern", "https://support.apple.com/de-DE/118283"),
  Q("Apple Support: Zahlungsmethoden für den Apple Account", "https://support.apple.com/de-de/HT206142"),
  Q("GIGA: Geoblocking umgehen – was man beachten sollte (mit Anwalts-Einschätzung)", "https://www.giga.de/tipp/geoblocking-umgehen-laendersperren-bei-netflix-co.-ausschalten-das-sollte-man-beachten/"),
  Q("Vodafone featured: Netflix im Urlaub nutzen (EU-Portabilität)", "https://www.vodafone.de/featured/article/netflix-im-urlaub-nutzen-so-streamst-du-im-ausland-213052")],
 beleg="geprüft", beleg_hinweis="Konkrete Sperr-Fälle nicht offiziell belegt; Risiken nach Nutzungsbedingungen und Berichten.",
 beste_wahl=False))

K.append(dict(
 id="d29", unterthema="sicherheit",
 titel="Spiele-Keys vom Graumarkt",
 ziel="PC- oder Konsolenspiele weit unter dem offiziellen Preis bekommen.",
 ueblicher_weg="Auf Key-Marktplätzen Codes für einen Bruchteil des Ladenpreises kaufen.",
 kniff="Finger weg von Codes unbekannter Herkunft. Sicher günstiger wird es über offizielle Rabattaktionen der Spieleläden, Preiswecker, ältere Spiele-Editionen oder Spiele-Abos mit Familienkonto.",
 schritte=[],
 warum="Auf Graumarkt-Plattformen verkaufen oft Privatleute oder unbekannte Händler. Ein Teil der Codes stammt laut Entwicklern und Fachpresse aus Käufen mit gestohlenen Kreditkarten. Fliegt das auf, wird die Zahlung zurückgebucht und der Code gesperrt – das Spiel verschwindet, das Geld ist weg. Hersteller können in ihren Bedingungen solche Codes deaktivieren, und im schlimmsten Fall gerät das ganze Spielkonto in Gefahr.",
 kosten=kost(None, None, "Scheinbar 50–80 % billiger, aber mit dem Risiko, alles zu verlieren."),
 zeit=zeit(None, None),
 kaufen=[],
 grenzen="Nicht jeder Code dort ist illegal – aber als Käufer kann man die Herkunft nicht prüfen. Offizielle Händler mit Lizenz des Herstellers sind etwas anderes.",
 gefahr="finger_weg",
 sicherheitshinweis="Nur bei offiziellen Spieleläden oder autorisierten Händlern kaufen. Sichere Alternativen: Rabattaktionen im offiziellen Store, Preiswecker, Rückgabe-Regeln nutzen, Familien-Abo.",
 mythos=False, bild=None,
 quellen=[
  Q("PC-Welt: Spiele-Keys online kaufen – ist das legal?", "https://www.pcwelt.de/article/2225257/spiele-keys-online-kaufen-legal.html"),
  Q("PC-Welt: Entwickler warnt vor Key-Resellern", "https://www.pcwelt.de/article/1178759/entwickler-warnt-vor-key-resellern.html"),
  Q("web.de: Das riskante Geschäft mit Software-Keys", "https://web.de/magazine/digital/riskante-geschaeft-software-keys-32313628"),
  Q("Europakonsument: Verdächtige Key-Dienste", "https://europakonsument.at/en/page/suspicious-key-services")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d30", unterthema="sicherheit",
 titel="Gratis-Guthaben-Generatoren",
 ziel="Kostenlos Münzen, Edelsteine oder Guthaben bekommen.",
 ueblicher_weg="Videos und Seiten versprechen „unendlich Münzen“ oder einen Gutschein-Generator – man muss nur Login, Telefonnummer oder eine kleine Gebühr eingeben.",
 kniff="Finger weg – solche Generatoren gibt es nicht. Wer echtes Gratis-Guthaben will, nutzt offizielle Treueprogramme, Bonus-Aktionen im Handel oder die Belohnungen im Spiel selbst.",
 schritte=[],
 warum="Guthaben-Codes erzeugt nur der Anbieter selbst in seinem System; ein fremdes Programm kann keine gültigen Codes „ausrechnen“. Die Seiten wollen etwas anderes: Login-Daten (dann wird das Konto übernommen), Telefonnummern für teure Abos, Zahlungsdaten oder Schadsoftware. Wer gestohlene oder erschlichene Codes einlöst, riskiert zudem Ärger mit dem Recht und die Sperre des Kontos.",
 kosten=kost(None, None, "Statt Gratis-Guthaben: Gefahr von Konto-Verlust, Abo-Fallen und gestohlenen Zahlungsdaten."),
 zeit=zeit(None, None),
 kaufen=[],
 grenzen="Echte Gratis-Angebote gibt es – aber nur direkt vom Anbieter (z. B. Tagesbelohnungen, offizielle Gewinnspiele, Treuepunkte im Handel), nie über fremde Generatoren.",
 gefahr="finger_weg",
 sicherheitshinweis="Nie Login-Daten, Bestätigungscodes oder Kartencodes auf fremden Seiten eingeben. Sichere Alternativen: Guthabenkarten mit Bonus, Münzen im Browser kaufen, Familien-Ausgabegrenzen für Kinder.",
 mythos=False, bild=None,
 quellen=[
  Q("ZDFheute: Betrugsmasche mit Gutscheinkarten", "https://www.zdfheute.de/ratgeber/betrugsmasche-gutscheinkarten-geschenkkarten-betrug-100.html"),
  Q("netzwelt: Polizei warnt vor Guthabenkarten-Trick", "https://www.netzwelt.de/news/247751-polizei-warnt-guthabenkarten-trick-kostet-euch-vermoegen.html"),
  Q("t-online: Betrugsmasche bei Gutscheinkarten – Polizei warnt", "https://www.t-online.de/digital/id_100433768/betrugsmasche-bei-gutscheinkarten-polizei-warnt.html")],
 beleg="aus_wissen", beleg_hinweis="Quellen belegen Betrug mit Gutscheinkarten allgemein; dass Generatoren keine gültigen Codes erzeugen können und auf Datenklau zielen, ist allgemeines Fachwissen.",
 beste_wahl=False))

json.dump(K, open(os.path.join(B, "teil3.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(K), "Kniffe in teil3.json")
