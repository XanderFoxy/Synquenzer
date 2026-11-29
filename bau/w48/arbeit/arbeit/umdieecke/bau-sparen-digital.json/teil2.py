# Baustein 2: d08–d17 (teilen, laufzeit, gleichwertig). Erzeugt teil2.json
import json, os
B = os.path.dirname(os.path.abspath(__file__))
def Q(t, u): return {"titel": t, "url": u}
def kost(a, b, h): return {"ueblich_eur": a, "kniff_eur": b, "hinweis": h}
def zeit(a, b): return {"ueblich_min": a, "kniff_min": b}

K = []
K.append(dict(
 id="d08", unterthema="teilen",
 titel="Familienabo statt Einzelabos",
 ziel="Musik-Streaming für alle im Haushalt – ohne für jeden ein eigenes Abo.",
 ueblicher_weg="Jede Person im Haushalt schließt ihr eigenes Einzelabo ab.",
 kniff="Ein Familien- oder Duo-Abo nehmen und die anderen im selben Haushalt einladen. Beim Musikdienst Spotify kostet „Family“ 21,99 € für bis zu 6 Konten – bei 6 Personen rund 3,67 € pro Kopf statt 12,99 €.",
 schritte=[
  "Zählen, wie viele Personen unter einem Dach denselben Dienst nutzen.",
  "Ab 2 Personen Duo, ab 3 Personen Familie durchrechnen.",
  "Eine Person schließt das Familienabo ab und lädt die anderen per Link ein.",
  "Alle behalten ihr eigenes Konto mit eigenen Playlists und Empfehlungen; alte Einzelabos danach kündigen."],
 warum="Anbieter verkaufen Familien-Tarife bewusst günstiger pro Kopf: Ein Haushalt soll als Ganzes beim Dienst bleiben, statt dass jeder einzeln überlegt. Jedes Mitglied bekommt ein vollwertiges eigenes Konto – das Ergebnis ist dasselbe wie beim Einzelabo, nur geteilt bezahlt.",
 kosten=kost(12.99, 3.67, "Spotify DE (unverändert seit Aug. 2025): Individual 12,99 €, Duo 17,99 € (2 Personen, 9 € pro Kopf), Family 21,99 € für bis zu 6 Konten. 3,67 € gilt bei 6 Personen. Ähnlich: YouTube Premium Familie 27,99 € für bis zu 6 (seit Juni 2026)."),
 zeit=zeit(None, 10),
 kaufen=[],
 grenzen="Erlaubt nur für Menschen, die wirklich unter derselben Adresse wohnen; Anbieter können das prüfen. Wer allein wohnt, hat nichts davon. Der Abo-Inhaber zahlt alles und muss das Geld selbst einsammeln.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("iphone-ticker: Spotify-Preisrunde 2026 – Deutschland vorerst unverändert", "https://www.iphone-ticker.de/spotify-preiserhoehung-2026-neue-preisrunde-in-europa-laeuft-an-283281/"),
  Q("Notebookcheck: Spotify Premium in Deutschland teurer (Aug. 2025)", "https://www.notebookcheck.com/Spotify-Premium-ist-in-Deutschland-jetzt-noch-teurer-als-angekuendigt.1089328.0.html"),
  Q("Spotify: Premium-Tarife (offizielle Seite)", "https://www.spotify.com/de/premium/"),
  Q("deskmodder: YouTube Premium wird teurer (Juni 2026)", "https://www.deskmodder.de/blog/2026/06/11/youtube-premium-wird-in-deutschland-teurer-google-erhoeht-die-preise-fuer-alle-abos/")],
 beleg="geprüft", beste_wahl=True))

K.append(dict(
 id="d09", unterthema="teilen",
 titel="Einmal kaufen, ganze Familie",
 ziel="Bezahlte Apps, Filme, Bücher und Speicher nicht für jedes Familienmitglied neu kaufen.",
 ueblicher_weg="Jedes Familienmitglied kauft dieselbe App oder denselben Film auf seinem eigenen Konto.",
 kniff="Die Familienfreigabe auf dem iPhone einschalten. Bis zu 6 Personen teilen dann Käufe, viele Abos und den Cloud-Speicher – jede Person behält trotzdem ihr eigenes Konto.",
 schritte=[
  "Einstellungen → eigener Name → Familie → Familienfreigabe einrichten.",
  "Bis zu 5 weitere Personen einladen (Kinder können auch ein Kinderkonto bekommen).",
  "„Käufe teilen“ einschalten – das müssen alle Beteiligten tun.",
  "Im App Store unter „Gekauft“ die Käufe der Familie ansehen und gratis laden; für Kinder „Kaufanfrage“ aktivieren."],
 warum="Apple verkauft eine Lizenz pro Familie, wenn der App-Anbieter das erlaubt. Der Kauf ist an die Familiengruppe gebunden, nicht nur an ein Konto – deshalb kann jedes Mitglied ihn laden, ohne erneut zu zahlen. Die Funktion selbst kostet nichts.",
 kosten=kost(None, 0, "Funktion kostenlos; man spart jeden doppelten Kauf. Wie viel, hängt davon ab, was die Familie kauft."),
 zeit=zeit(None, 10),
 kaufen=[],
 grenzen="Nicht jede App ist teilbar – das entscheidet der Anbieter (In-App-Käufe meist nicht). Alle Käufe laufen über die Zahlungsart des Organisators. Wer die Gruppe verlässt, verliert den Zugriff auf geteilte Käufe der anderen.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Apple Support: Funktionsweise der Familienfreigabe", "https://support.apple.com/de-de/HT201060"),
  Q("Vodafone featured: Apple-Familienfreigabe – so funktioniert’s", "https://www.vodafone.de/featured/article/apple-familienfreigabe-so-funktioniert-das-feature-79078"),
  Q("Macwelt: Familienfreigabe – warum nur sechs Mitglieder", "https://www.macwelt.de/article/979967/familienfreigabe-warum-nur-sechs-mitglieder-erlaubt-sind.html")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d10", unterthema="teilen",
 titel="Konsolen-Abo für acht",
 ziel="Online spielen und die Spiele-Sammlung der Konsole für mehrere Leute freischalten.",
 ueblicher_weg="Jeder Spieler kauft eine eigene Einzelmitgliedschaft – oft sogar Monat für Monat.",
 kniff="Bei der Nintendo-Konsole gibt es eine Familienmitgliedschaft für 12 Monate: bis zu 8 Konten in einer Familiengruppe, zusammen 34,99 € – kaum mehr als zwei Einzel-Jahresabos.",
 schritte=[
  "Im Nintendo-Konto eine Familiengruppe anlegen und die Mitspieler einladen.",
  "Familienmitgliedschaft für 12 Monate kaufen (im Online-Shop oder als Code im Handel).",
  "Prüfen, ob alle Konten der Gruppe Online-Spiel und die Klassiker-Sammlung sehen.",
  "Automatische Verlängerung im Konto kontrollieren und Preis vergleichen."],
 warum="Die Mitgliedschaft hängt an der Familiengruppe, nicht an einem einzelnen Konto. Für den Anbieter ist es fast kein Mehraufwand, ob 1 oder 8 Konten online spielen – darum ist der Aufpreis klein. Jeder bekommt denselben Zugang wie mit einem eigenen Abo.",
 kosten=kost(19.99, 4.37, "Einzel 12 Monate 19,99 € (monatlich 3,99 €). Familie 12 Monate 34,99 € = 4,37 € pro Person bei 8 Personen. Mit Erweiterungspaket: Einzel 39,99 €, Familie 69,99 €. Händler-Codes sind zeitweise billiger."),
 zeit=zeit(None, 10),
 kaufen=[{"was": "Familienmitgliedschaft 12 Monate (Code)", "wo": "online oder Elektronikmarkt", "link": "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=nintendo+switch+online+familienmitgliedschaft+12+monate"}],
 grenzen="Die Familiengruppe ist für Familie oder enge Freunde gedacht; der Verwalter sieht und steuert die Gruppe. Nur als 12-Monats-Paket. Wer nur ein paar Wochen spielt, fährt mit dem 1- oder 3-Monats-Abo besser.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("GIGA: Nintendo-Switch-Familienmitgliedschaft einrichten", "https://www.giga.de/tipp/nintendo-switch-familienmitgliedschaft-einrichten-alle-infos/"),
  Q("netzwelt: Nintendo Switch Online – Abos und Preise", "https://www.netzwelt.de/nintendo-switch/nintendo-switch-online/index.html"),
  Q("Nintendo: Nintendo Switch Online – FAQ", "https://www.nintendo.com/de-ch/Support/Nintendo-Account/Nintendo-Switch-Online-FAQ-1442566.html")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d11", unterthema="teilen",
 titel="Zusatzplatz statt Passwort teilen",
 ziel="Jemandem außerhalb des eigenen Haushalts (z. B. Kind in der WG, Oma) die Video-Serien ermöglichen.",
 ueblicher_weg="Das eigene Passwort weitergeben – oder die andere Person zahlt ein volles eigenes Abo.",
 kniff="Beim Video-Dienst Netflix einen offiziellen Zusatzplatz („Zusatzmitglied“) buchen: 5,99 € im Monat statt eines eigenen Standard-Abos für 15,99 €.",
 schritte=[
  "Im Konto unter „Mitgliedschaft“ bzw. „Zusätzliche Mitglieder“ nachsehen, ob der eigene Tarif Plätze hat (Standard 1, Premium 2).",
  "Platz kaufen und die Einladung an die E-Mail-Adresse der Person schicken.",
  "Die Person richtet ein eigenes Login mit eigenem Profil ein.",
  "Wer schon ein Profil hatte, kann es samt Verlauf übertragen."],
 warum="Ein Konto ist laut Nutzungsbedingungen für einen Haushalt gedacht. Der Zusatzplatz ist der vom Anbieter vorgesehene Weg für eine Person außerhalb: Sie bekommt ein eigenes Login mit vollem Zugriff, kostet aber nur einen Teil eines Abos, weil sie das Hauptkonto mitnutzt.",
 kosten=kost(15.99, 5.99, "Stand nach Preiserhöhung vom 3. Sept. 2026: Standard 15,99 €, Premium 21,99 €, Zusatzmitglied 5,99 €. Ob es Zusatzplätze auch im Werbe-Tarif (6,99 €) gibt, ist in den Quellen widersprüchlich."),
 zeit=zeit(None, 10),
 kaufen=[],
 grenzen="Ein Zusatzplatz kann nur ein Gerät gleichzeitig streamen und gilt nur im selben Land. Für mehrere Personen im eigenen Haushalt braucht man ihn nicht – die gehören ohnehin dazu.",
 gefahr="vorsicht",
 sicherheitshinweis="Das Passwort an Menschen außerhalb des Haushalts weiterzugeben, widerspricht den Nutzungsbedingungen; der Dienst kann solche Geräte sperren. Außerdem sieht dann jemand anderes Zahlungsdaten und Konto – lieber den offiziellen Zusatzplatz nutzen.",
 mythos=False, bild=None,
 quellen=[
  Q("ifun.de: Netflix wird teurer – Premium kostet jetzt 21,99 €", "https://www.ifun.de/netflix-wird-teurer-premium-abo-kostet-jetzt-2199-euro-288115/"),
  Q("GamePro: Netflix-Preiserhöhung Deutschland 2026", "https://www.gamepro.de/artikel/netflix-deutschland-preiserhoehung-2026,3459094.html"),
  Q("Vodafone featured: Was kostet Netflix 2026?", "https://www.vodafone.de/featured/article/was-kostet-netflix-alle-preise-im-ueberblick-125907")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d12", unterthema="laufzeit",
 titel="Jahresabo statt Monatsabo",
 ziel="Ein Abo, das man sowieso das ganze Jahr nutzt, billiger bezahlen.",
 ueblicher_weg="Monatlich zahlen, weil das beim Abschluss voreingestellt ist.",
 kniff="Bei Diensten, die man dauerhaft nutzt, auf den Jahrestarif wechseln. Beispiel Konsolen-Online-Abo (Nintendo): 12 × 3,99 € = 47,88 € – als Jahresabo 19,99 €.",
 schritte=[
  "Alle laufenden Abos auflisten (iPhone: Einstellungen → Name → Abonnements; dazu Kontoauszug durchsehen).",
  "Für jedes ehrlich fragen: Nutze ich das wirklich jeden Monat?",
  "Nur für diese Dienste den Jahrespreis mit 12 Monatspreisen vergleichen.",
  "Wechseln und einen Kalender-Erinnerer kurz vor die Verlängerung setzen."],
 warum="Anbieter tauschen Rabatt gegen Sicherheit: Wer für ein Jahr vorauszahlt, kündigt nicht spontan, und das Geld ist sofort da. Diesen Vorteil geben sie als Preisnachlass weiter. Der Dienst ist derselbe – man zahlt nur seltener und weniger.",
 kosten=kost(47.88, 19.99, "Konsolen-Online-Abo (Nintendo) Einzel. Weitere Beispiele: YouTube Premium 12 × 14,99 € = 179,88 € gegen 149,99 € Jahresabo; Microsoft 365 Single 12 × 10 € = 120 € gegen 99 €, Family 12 × 13 € = 156 € gegen 129 € (rund 17 % weniger)."),
 zeit=zeit(None, 5),
 kaufen=[],
 grenzen="Lohnt nur bei Diensten, die man wirklich durchgehend nutzt; wer nach drei Monaten aufhört, zahlt drauf. Das Geld ist auf einmal weg. Manche Dienste haben keinen Jahrestarif (z. B. für Familien), und Preiserhöhungen kommen trotzdem bei der Verlängerung.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("netzwelt: Nintendo Switch Online – Abos und Preise", "https://www.netzwelt.de/nintendo-switch/nintendo-switch-online/index.html"),
  Q("mobiflip: YouTube-Premium-Preise Juni 2026 (inkl. Jahresabo)", "https://www.mobiflip.de/youtube-dreht-an-der-preisschraube-viele-nutzer-in-deutschland-zahlen-jetzt-deutlich-mehr/"),
  Q("Microsoft: Microsoft 365 für Privatpersonen (Preise)", "https://www.microsoft.com/de-de/microsoft-365"),
  Q("Hagel-IT: Was kostet Microsoft 365 für Privatpersonen?", "https://www.hagel-it.de/microsoft-365-insights/was-kostet-microsoft-365-fuer-privatpersonen")],
 beleg="geprüft", beste_wahl=True))

K.append(dict(
 id="d13", unterthema="laufzeit",
 titel="Streaming im Wechsel",
 ziel="Die Serien und Filme mehrerer Dienste sehen, ohne alle gleichzeitig zu bezahlen.",
 ueblicher_weg="Drei oder vier Video-Abos laufen parallel – die meisten davon ungenutzt.",
 kniff="Immer nur einen Dienst gleichzeitig buchen, dort gezielt schauen, was man sehen will, und gleich nach dem Abschluss wieder kündigen. Nächsten Monat ist der nächste Dienst dran.",
 schritte=[
  "Eine Merkliste anlegen: Welche Serie läuft bei welchem Dienst?",
  "Einen Dienst mit monatlicher Laufzeit buchen.",
  "Sofort kündigen – das Abo läuft trotzdem bis zum Ende des bezahlten Monats.",
  "Nächsten Monat den nächsten Dienst der Liste buchen."],
 warum="Video-Dienste rechnen pro Monat ab, und die meisten Monatsabos sind jederzeit zum Ende des Zeitraums kündbar. Wer nacheinander statt nebeneinander bucht, sieht über das Jahr fast alles Gewünschte – zahlt aber zu jedem Zeitpunkt nur einen Dienst. In Umfragen sagt ein großer Teil, das schon einmal gemacht zu haben.",
 kosten=kost(30.98, 15.99, "Rechenbeispiel pro Monat: zwei Abos parallel (Netflix Standard 15,99 € + YouTube Premium 14,99 €) gegen eines im Wechsel. Mit mehr Diensten wächst der Unterschied."),
 zeit=zeit(None, 5),
 kaufen=[],
 grenzen="Funktioniert nur mit monatlich kündbaren Tarifen – günstige Jahres- oder 12-Monats-Pakete sind nicht dafür gedacht. Neue Folgen kommen oft wöchentlich; man schaut dann eben später alles am Stück. Probe-Angebote gibt es meist nur einmal.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Finanztip: Abo-Hopping – so optimierst du deine Streaming-Kosten", "https://www.finanztip.de/daily/abo-hopping-so-optimierst-du-deine-streaming-kosten/"),
  Q("Verivox: Streaming-Anbieter kündigen", "https://www.verivox.de/streaming/anbieter-kuendigen/"),
  Q("Europäisches Verbraucherzentrum: Online-Abos und Kündigung", "https://www.evz.de/de/online-handel/online-abos/")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d14", unterthema="laufzeit",
 titel="Kündigen mit einem Klick",
 ziel="Ein Online-Abo oder einen Vertrag schnell und ohne Hotline loswerden.",
 ueblicher_weg="Kündigungsadresse suchen, Brief schreiben oder in der Warteschleife hängen – und es dann aufschieben.",
 kniff="Auf der Webseite des Anbieters den Knopf „Verträge hier kündigen“ suchen. Jedes Unternehmen, bei dem man online Verträge abschließen kann, muss ihn haben. Nach der Mindestlaufzeit ist ein Vertrag außerdem mit höchstens einem Monat Frist kündbar.",
 schritte=[
  "Auf der Anbieter-Seite (oft unten bei Kontakt/Impressum) „Verträge hier kündigen“ suchen.",
  "Name, Kundennummer und gewünschten Termin eintragen; „zum nächstmöglichen Termin“ ist erlaubt.",
  "Auf „jetzt kündigen“ tippen und die Bestätigungsseite als Bildschirmfoto speichern.",
  "Die Bestätigungs-E-Mail aufheben – sie ist der Beweis."],
 warum="Das Gesetz für faire Verbraucherverträge schreibt den Kündigungsknopf seit 1. Juli 2022 vor (§ 312k BGB), auch für ältere Verträge. Seit 1. März 2022 dürfen sich neue Verträge nach der Mindestlaufzeit nicht mehr um ein ganzes Jahr verlängern, sondern nur noch unbefristet mit höchstens einem Monat Kündigungsfrist. Die Kündigung ist genauso wirksam wie ein Brief – nur schneller.",
 kosten=kost(None, 0, "Spart Porto und Zeit; vor allem aber die Monate, die man aus Bequemlichkeit weiterzahlt."),
 zeit=zeit(20, 3),
 kaufen=[],
 grenzen="Eine Mindestlaufzeit (bis 24 Monate) bleibt gültig – der Knopf beendet nur zum frühestmöglichen Termin. Für Telefon- und Internetverträge gelten eigene, ähnliche Regeln aus dem Telekommunikationsgesetz. Fehlt der Knopf, hilft die Verbraucherzentrale; manche Anbieter setzen die Pflicht noch immer nicht um.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("IHK Hannover: Kündigungsbutton bei Dauerschuldverhältnissen ab Juli 2022", "https://www.ihk.de/hannover/hauptnavigation/recht/wirtschafts-und-wettbewerbsrecht2/wirtschaftsrecht/dauerschuldverhaeltnisse-pflicht-fuer-kuendigungsbutton-ab-juli-5584142"),
  Q("Bundesregierung: Faire Verbraucherverträge", "https://www.bundesregierung.de/breg-de/themen/buerokratieabbau/faire-verbrauchervertraege-1829172"),
  Q("Verbraucherzentrale: Gesetz für fairere Verträge", "https://www.verbraucherzentrale.de/node/55274"),
  Q("vzbv: Marktcheck – jeder siebte Anbieter mit rechtswidrigen AGB", "https://www.vzbv.de/meldungen/marktcheck-jeder-siebte-anbieter-mit-rechtswidrigen-agb")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d15", unterthema="gleichwertig",
 titel="Gratis-Mediatheken zuerst",
 ziel="Filme, Serien und Dokus schauen, ohne ein weiteres Abo abzuschließen.",
 ueblicher_weg="Für jeden Film-Abend ein bezahltes Streaming-Abo buchen.",
 kniff="Zuerst in den kostenlosen, legalen Angeboten suchen: Mediatheken von ARD, ZDF und arte, werbefinanzierte Gratis-Dienste mit Filmkanälen und das Video-Streaming der Stadtbibliothek.",
 schritte=[
  "Mediathek-Apps der öffentlich-rechtlichen Sender laden (ohne Anmeldung nutzbar).",
  "Einen werbefinanzierten Gratis-Dienst mit Film- und Serienkanälen dazunehmen.",
  "Mit einer Film-Such-Seite oder der Suche der Apps nachsehen, wo ein Titel gratis läuft.",
  "Erst wenn er dort fehlt, an ein bezahltes Abo denken."],
 warum="Die öffentlich-rechtlichen Mediatheken sind über den Rundfunkbeitrag bereits bezahlt – jeder Haushalt finanziert sie ohnehin mit. Werbefinanzierte Dienste verdienen an Werbespots statt an Abos. Die Filme sind legal lizenziert, nur bezahlt man mit Werbung oder gar nicht.",
 kosten=kost(15.99, 0, "Vergleich: ein Standard-Video-Abo (15,99 € im Monat, Stand Sept. 2026) gegen 0 € für Mediatheken und werbefinanzierte Dienste."),
 zeit=zeit(None, 2),
 kaufen=[],
 grenzen="Viele Sendungen sind nur eine begrenzte Zeit abrufbar; große neue Serien laufen meist nur bei Bezahldiensten. Gratis-Dienste zeigen Werbung und haben oft ältere Filme. Ab Ende 2026 sollen ZDF-Inhalte zusätzlich kostenlos auf einer privaten Plattform laufen.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Verivox: Kostenlose Streaming-Alternativen", "https://www.verivox.de/streaming/kostenlose-alternativen/"),
  Q("teltarif: ZDF-Inhalte auf Joyn ab dem 4. Quartal 2026", "https://www.teltarif.de/arch/2026/kw30/s104838.html"),
  Q("GIGA: Kostenlos Serien schauen – legale Quellen", "https://www.giga.de/extra/tv-serien/tipps/kostenlos-serien-schauen-die-besten-legalen-quellen-im-netz/")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d16", unterthema="gleichwertig",
 titel="Selbes Netz, kleiner Preis",
 ziel="Mit dem Handy telefonieren und surfen – im gleichen Mobilfunknetz, aber für viel weniger Geld.",
 ueblicher_weg="Vertrag direkt beim großen Netzbetreiber im Laden abschließen.",
 kniff="Einen Tarif bei einem Discounter oder einer Zweitmarke nehmen, die dasselbe Netz nutzt. Beispiel aus einem Vergleich: 100 GB im gleichen Netz für 14,99 € statt 41,95 € beim Netzbetreiber.",
 schritte=[
  "Herausfinden, welches Netz am Wohnort und auf dem Arbeitsweg am besten funktioniert (Netzkarten der Betreiber).",
  "In einem unabhängigen Tarifvergleich nur Tarife in diesem Netz anzeigen lassen.",
  "Monatlich kündbaren Tarif oder Prepaid wählen, die Rufnummer mitnehmen.",
  "Alten Vertrag fristgerecht kündigen (Knopf „Verträge hier kündigen“)."],
 warum="In Deutschland gibt es nur wenige echte Mobilfunknetze. Discounter mieten Kapazität in genau diesen Netzen und verkaufen sie unter eigenem Namen weiter – ohne teure Läden und Werbung. Die Funkmasten, über die man telefoniert, sind dieselben; laut Vergleichsportalen ist die Netzqualität sehr ähnlich.",
 kosten=kost(41.95, 14.99, "Beispiel pro Monat, 100 GB im selben Netz (Vergleich eines Fachportals, mit Aktionen). Finanztip nennt z. B. 25 GB Prepaid im Telekom-Netz für 9,77 € im Monat. Preise ändern sich oft."),
 zeit=zeit(None, 30),
 kaufen=[],
 grenzen="Manche Discounter haben eine gedrosselte Höchstgeschwindigkeit, nicht immer das neueste Netz (z. B. 5G) oder weniger Service im Laden. Wer ein neues Handy mitfinanzieren will, bekommt das hier meist nicht. Nicht jeder Discounter ist in jedem Fall billiger – vergleichen.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Finanztip: Mobilfunkanbieter-Vergleich – Netzbetreiber gegen Discounter", "https://finanztip.de/handytarife/mobilfunkanbieter-vergleich/"),
  Q("Finanztip: Allnet-Flat-Vergleich", "https://www.finanztip.de/handytarife/allnet-flat/"),
  Q("inside-digital: Mobilfunk-Discounter", "https://www.inside-digital.de/thema/mobilfunk-discounter"),
  Q("Verivox: Handy-Discounter", "https://www.verivox.de/handy/discounter/")],
 beleg="geprüft", beleg_hinweis="Preisbeispiel aus einem Fachportal, Stand nicht genau datiert.",
 beste_wahl=True))

K.append(dict(
 id="d17", unterthema="gleichwertig",
 titel="Office ohne Abo",
 ziel="Briefe, Tabellen und Präsentationen schreiben, die andere problemlos öffnen können.",
 ueblicher_weg="Ein Office-Abo für 99 € im Jahr abschließen.",
 kniff="Mit einem kostenlosen Konto die Office-Programme im Browser nutzen – oder ein freies Office-Paket installieren, das die üblichen Dateiformate öffnen und speichern kann.",
 schritte=[
  "Für gelegentliche Briefe: im Browser die kostenlose Web-Version von Word, Excel und PowerPoint öffnen und mit einem Gratis-Konto anmelden.",
  "Wer offline arbeiten will: ein freies Office-Paket wie LibreOffice von der offiziellen Seite laden.",
  "Beim Speichern das gewünschte Format wählen (z. B. .docx oder PDF).",
  "Wichtige Dokumente vor dem Versand als PDF exportieren – dann sehen sie überall gleich aus."],
 warum="Die Web-Versionen sind dieselben Programme in abgespeckter Form; der Anbieter hofft, dass man später ein Abo kauft. Freie Office-Pakete werden von einer Gemeinschaft entwickelt und können die gängigen Office-Dateiformate lesen und schreiben. Für normale Briefe und Tabellen ist das Ergebnis gleich.",
 kosten=kost(99.0, 0, "Microsoft 365 Single 99 € pro Jahr (oder 10 € im Monat). Web-Version mit Gratis-Konto und freies Office-Paket: 0 €."),
 zeit=zeit(None, 10),
 kaufen=[],
 grenzen="Die Web-Version kann deutlich weniger und funktioniert nur mit Internet. Bei komplizierten Dokumenten (Makros, besondere Schriften, aufwendige Layouts) kann ein freies Office-Paket das Aussehen leicht verändern. Die Gratis-Web-Version ist laut Lizenz nicht für Firmen gedacht.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Microsoft: Kostenloses Office im Web", "https://www.microsoft.com/de-de/microsoft-365/free-office-online-for-the-web"),
  Q("PC-Welt: Microsoft Office kostenlos nutzen", "https://www.pcwelt.de/article/1206617/microsoft-office-kostenlos.html"),
  Q("LibreOffice (deutschsprachige Projektseite)", "https://de.libreoffice.org/")],
 beleg="geprüft", beleg_hinweis="Aussage zur Dateikompatibilität freier Office-Pakete aus allgemeinem Wissen.",
 beste_wahl=False))

json.dump(K, open(os.path.join(B, "teil2.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(K), "Kniffe in teil2.json")
