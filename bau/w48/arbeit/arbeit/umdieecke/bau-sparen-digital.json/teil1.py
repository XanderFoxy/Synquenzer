# Baustein 1: d01–d07 (app_web, kasse). Erzeugt teil1.json
import json, os
B = os.path.dirname(os.path.abspath(__file__))
def Q(t, u): return {"titel": t, "url": u}
def kost(a, b, h): return {"ueblich_eur": a, "kniff_eur": b, "hinweis": h}
def zeit(a, b): return {"ueblich_min": a, "kniff_min": b}
def kauf(was, wo, q): return {"was": was, "wo": wo, "link": "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=" + q}

K = []
K.append(dict(
 id="d01", unterthema="app_web",
 titel="Münzen im Browser kaufen",
 ziel="Münzen für Geschenke in einer Kurzvideo-App (z. B. TikTok) aufladen – für weniger Geld.",
 ueblicher_weg="Direkt in der App auf dem iPhone kaufen, mit einem Tipp über das Apple-Konto.",
 kniff="Die Münzen nicht in der App, sondern im Browser auf der offiziellen Münz-Seite des Anbieters (tiktok.com/coin) kaufen. Sie landen im selben Konto und sind laut mehreren Ratgebern rund 20–25 % günstiger.",
 schritte=[
  "Im Browser (nicht in der App) die Adresse tiktok.com/coin selbst eintippen.",
  "Mit demselben Konto anmelden wie in der App.",
  "Paket wählen und mit Karte oder Bezahldienst zahlen.",
  "In der App nachsehen: Der Münzstand ist sofort derselbe."],
 warum="Wer in einer iPhone- oder Android-App Digitales verkauft, muss dafür das Bezahlsystem der App-Plattform nutzen – und die Plattform behält eine Provision ein: üblich sind 30 %, bei kleinen Anbietern und bei Abos ab dem zweiten Jahr 15 %. Viele Anbieter schlagen diese Gebühr auf den App-Preis auf. Auf der eigenen Webseite rechnet der Anbieter über einen normalen Zahlungsdienst ab, der nur wenige Prozent kostet, und gibt einen Teil des Unterschieds weiter. Die Münze ist dieselbe Gutschrift im selben Konto – nur die Kasse ist eine andere.",
 kosten=kost(1.09, 0.82, "App Store (DE): 70 Münzen 1,09 €. Webpreis: Ratgeber nennen 20–25 % weniger, der Anbieter selbst nannte rund 25 %. 0,82 € ist ein Überschlag mit 25 %, kein abgelesener Webpreis. Bei großen Paketen spart man entsprechend mehr."),
 zeit=zeit(1, 3),
 kaufen=[],
 grenzen="Im Browser gibt es teils nur feste Pakete. Ob der Webverkauf so bleibt, entscheidet der Anbieter; Berichte erwähnen Streit mit der App-Plattform darüber. Münzen sind Ausgeben, nicht Sparen: Gekaufte Münzen bekommt man in der Regel nicht zurück. Kaufen, senden und empfangen dürfen Geschenke laut Richtlinie der Plattform nur Menschen ab 18 Jahren.",
 gefahr="vorsicht",
 sicherheitshinweis="Die Adresse immer selbst eintippen. Seiten, die „Gratis-Münzen“ oder einen „Münz-Generator“ versprechen, sind Betrug und wollen Login- oder Zahlungsdaten abgreifen. Für Kinder: Ausgabegrenzen in den Familien-Einstellungen setzen.",
 mythos=False, bild=None,
 quellen=[
  Q("GIGA: TikTok-Münzen kaufen und aufladen – so geht’s", "https://www.giga.de/tipp/tiktok-muenzen-kaufen-aufladen-so-gehts/"),
  Q("iphone-ticker: Videodienst umgeht App-Store-Provision", "https://www.iphone-ticker.de/umsatz-ohne-apple-beteiligung-tiktok-spielt-mit-dem-feuer-234079/"),
  Q("netzwelt: TikTok-Coins günstig kaufen", "https://www.netzwelt.de/news/220175-tiktok-coins-guenstig-kaufen-so-gehts.html"),
  Q("App Store (DE): App-Eintrag mit In-App-Preisen", "https://apps.apple.com/DE/app/id835599320"),
  Q("Apple Newsroom: App Store Small Business Program (15 %)", "https://www.apple.com/de/newsroom/2020/11/apple-announces-app-store-small-business-program/"),
  Q("TikTok Newsroom: Geschenke-Richtlinie – Kauf erst ab 18", "https://newsroom.tiktok.com/aktualisierung-unserer-geschenke-richtlinien-zum-schutz-unserer-community?lang=de-DE")],
 beleg="geprüft", beleg_hinweis="Ersparnis-Spanne aus mehreren Ratgebern; genauer Webpreis nicht abgelesen.",
 beste_wahl=True))

K.append(dict(
 id="d02", unterthema="app_web",
 titel="Abo im Browser abschließen",
 ziel="Ein Musik-, Video- oder Werbefrei-Abo zum niedrigeren Preis bekommen.",
 ueblicher_weg="Das Abo in der iPhone-App abschließen – es wird dann über das Apple-Konto abgerechnet.",
 kniff="Das gleiche Abo auf der Webseite des Anbieters abschließen. Beispiel YouTube Premium (Stand Juni 2026): im Web 14,99 € im Monat, über den App Store laut Bericht 16,99 €.",
 schritte=[
  "Nachsehen, wo das Abo läuft: iPhone-Einstellungen → eigener Name → Abonnements.",
  "Läuft es dort: kündigen und das Ende des bezahlten Zeitraums abwarten.",
  "Danach im Browser auf der Seite des Anbieters mit demselben Konto neu abschließen.",
  "In der App einfach anmelden – alles ist freigeschaltet wie vorher."],
 warum="Den Preis im App Store legt der Anbieter selbst fest, nicht Apple. Weil die Plattform bei Abos 15–30 % Provision einbehält, verlangen manche Anbieter in der App mehr, um am Ende gleich viel zu verdienen. Inhalt, Qualität und Konto sind identisch – es ändert sich nur, wer das Geld einzieht.",
 kosten=kost(16.99, 14.99, "YouTube Premium Einzelabo pro Monat: Web 14,99 € (mehrere Quellen), App Store 16,99 € (eine Quelle). Unterschied 24 € im Jahr. Andere Dienste: selbst vergleichen – manche verkaufen in der App gar nicht."),
 zeit=zeit(1, 5),
 kaufen=[],
 grenzen="Nicht jeder Dienst ist in der App teurer; manche bieten den Abschluss in der App gar nicht an. Beim Umzug kann eine Lücke von ein paar Tagen entstehen, und Probe-Angebote gelten oft nur für Neukunden. Der App-Store-Weg hat einen Vorteil: alle Abos an einer Stelle kündbar.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("ifun.de: YouTube Premium über den App Store wird noch teurer", "https://www.ifun.de/youtube-premium-ueber-den-app-store-wird-es-noch-teurer-283390/"),
  Q("mobiflip: YouTube dreht an der Preisschraube (Juni 2026)", "https://www.mobiflip.de/youtube-dreht-an-der-preisschraube-viele-nutzer-in-deutschland-zahlen-jetzt-deutlich-mehr/"),
  Q("teltarif: YouTube Premium auf iOS günstiger bekommen", "https://www.teltarif.de/so-gehts/youtube-premium-guenstiger-ios.html"),
  Q("MonsterDealz: YouTube-Premium-Preise 2026 inkl. App Store", "https://www.monsterdealz.de/magazin/youtube-premium-preiserhoehung")],
 beleg="geprüft", beleg_hinweis="App-Store-Preis 16,99 € nur aus einer Quelle.",
 beste_wahl=False))

K.append(dict(
 id="d03", unterthema="app_web",
 titel="Spielwährung im Hersteller-Shop",
 ziel="Edelsteine, Juwelen oder Pässe für ein Handyspiel kaufen und mehr dafür bekommen.",
 ueblicher_weg="Im Spiel auf „Kaufen“ tippen und über die App-Plattform bezahlen.",
 kniff="Viele große Spielefirmen haben einen eigenen, offiziellen Web-Shop (z. B. der Supercell Store). Dort gibt es für das gleiche Geld oft Bonus-Gegenstände oder Shop-Punkte obendrauf.",
 schritte=[
  "Auf der offiziellen Seite des Spieleherstellers nach „Store“ oder „Shop“ suchen.",
  "Mit dem Spielkonto des Herstellers anmelden (dasselbe wie im Spiel).",
  "Angebot mit dem In-App-Preis vergleichen – nur kaufen, wenn es wirklich mehr gibt.",
  "Im Spiel abholen: Die Ware erscheint im Postfach oder direkt im Konto."],
 warum="Es ist dasselbe Prinzip wie bei Münzen und Abos: Im eigenen Shop spart der Hersteller die Provision der App-Plattform. Statt den Preis zu senken, legen viele Hersteller lieber etwas drauf – mehr Edelsteine oder Bonuspunkte für denselben Betrag.",
 kosten=kost(None, None, "Beispiel aus einem Ratgeber-Blog: 1.045 statt 950 Edelsteine für denselben Preis (rund 10 % mehr) – nicht unabhängig geprüft. Der Hersteller selbst nennt nur allgemein „Store-Boni“."),
 zeit=zeit(1, 4),
 kaufen=[],
 grenzen="Nicht jedes Spiel hat einen offiziellen Web-Shop, und nicht jedes Angebot dort ist besser. Ein Herstellerkonto ist Pflicht. Achtung bei fremden „Top-up“-Seiten mit Tiefstpreisen: Sie sind keine offiziellen Shops.",
 gefahr="vorsicht",
 sicherheitshinweis="Nur im offiziellen Shop des Herstellers kaufen. Fremde Aufladeseiten verbietet z. B. der Hersteller ausdrücklich; dort drohen Betrug und die Sperre des Spielkontos.",
 mythos=False, bild=None,
 quellen=[
  Q("Supercell Support: What is the Supercell Store?", "https://support.supercell.com/supercell-store/en/articles/what-is-the-supercell-store-3.html"),
  Q("Supercell: New store features", "https://supercell.com/en/news/new-store-features/"),
  Q("pocketgamer.biz: Supercell bringt weiteres Spiel in den Web-Store", "https://www.pocketgamer.biz/supercell-to-bring-clash-royale-to-web-store"),
  Q("topuplist: Edelstein-Pakete 2026 (Web vs. App)", "https://topuplist.com/de/blogs/detail/brawl-stars-gems-price-best-value-packs-2026")],
 beleg="geprüft", beleg_hinweis="Prinzip vom Hersteller bestätigt; Zahlenbeispiel nur aus einem Blog.",
 beste_wahl=False))

K.append(dict(
 id="d04", unterthema="kasse",
 titel="Guthabenkarte nur mit Bonus",
 ziel="Guthaben für App Store, Spiele oder Musik aufladen – und dabei 10 % oder mehr sparen.",
 ueblicher_weg="Guthaben irgendwann an der Kasse kaufen oder direkt mit Karte im Store zahlen.",
 kniff="Guthabenkarten nur während einer Bonus-Aktion im Supermarkt oder in der Drogerie kaufen. 2026 gab es z. B. 10 % zurück (als Einkaufsgutschein des Markts); früher auch 15–20 % Extra-Guthaben direkt auf die Karte.",
 schritte=[
  "Ausgaben fürs nächste halbe Jahr grob schätzen (Abo, Spiele, Musik).",
  "Prospekte, Händler-Apps oder Apple-Fach-Nachrichtenseiten auf „Bonus auf Guthabenkarten“ beobachten.",
  "In der Aktionswoche passend kaufen, oft muss dafür die Kundenkarte oder Händler-App an der Kasse gescannt werden.",
  "Den Bonus-Coupon rechtzeitig einlösen – er gilt oft nur wenige Tage."],
 warum="Händler nutzen Guthabenkarten als Lockangebot: Sie verdienen an der Karte selbst wenig, holen aber Kunden in den Laden. Das Guthaben ist dasselbe wie beim normalen Kauf – man bezahlt es nur mit einem Rabatt, den der Händler oder der Kartenanbieter trägt.",
 kosten=kost(100.0, 90.0, "Pro 100 € Guthaben, wenn ein 10-%-Bonus voll genutzt wird (Beispiele 2026: Supermarkt im Mai, Discounter mit App im Juli/August). Vorsicht: Oft ist der Bonus ein Einkaufsgutschein des Markts, kein Extra-Guthaben."),
 zeit=zeit(2, 5),
 kaufen=[{"was": "Guthabenkarte (App Store, Spiele-Store oder Musik) in einer Bonus-Aktion", "wo": "Supermarkt, Drogerie, Discounter", "link": "https://www.mydealz.de/search?q=guthabenkarte+bonus"}],
 grenzen="Lohnt nur, wenn man das Geld ohnehin ausgegeben hätte. Coupons haben Mindesteinkauf oder kurze Laufzeit. Guthaben lässt sich nicht auszahlen und gilt nur im Store-Land der Karte (deutsche Karte = deutsches Konto).",
 gefahr="vorsicht",
 sicherheitshinweis="Niemals einen Kartencode am Telefon, per Chat oder E-Mail weitergeben. Wer Bezahlung per Guthabenkarte verlangt (angebliches Amt, Paketdienst, Gewinnspiel, „Support“), ist ein Betrüger.",
 mythos=False, bild=None,
 quellen=[
  Q("mydealz: Apple-Guthaben-Aktionen 2026 (Übersicht)", "https://www.mydealz.de/magazin/apple-guthaben-netto-payback-extra-punkte-oktober-rabatt-10-prozent-iphone-18-iphone-duo-74862"),
  Q("mydealz: Apple Geschenkkarte – 10 % zurück als Supermarkt-Bonus", "https://www.mydealz.de/deals/apple-geschenkkarte-10-cashback-rewe-bonus-2858336"),
  Q("iphone-ticker: Themenseite Apple-Guthaben (Bonus-Aktionen)", "https://www.iphone-ticker.de/tag/apple-guthaben/"),
  Q("ifun.de: Apple-Guthaben mit bis zu 15 % Bonus", "https://www.ifun.de/apple-guthaben-diese-woche-gibt-es-bis-zu-15-bonus-152223/")],
 beleg="geprüft", beleg_hinweis="Aktionsdaten 2026 aus Deal-Portalen; ob und wann wieder Aktionen kommen, ist offen.",
 beste_wahl=True))

K.append(dict(
 id="d05", unterthema="kasse",
 titel="Preiswecker stellen",
 ziel="Ein Gerät, Spiel oder Zubehör zum günstigen Zeitpunkt kaufen, ohne täglich nachzuschauen.",
 ueblicher_weg="Immer wieder selbst Preise vergleichen – oder genervt zum gerade aktuellen Preis kaufen.",
 kniff="Im Preisvergleich beim Produkt einen Wunschpreis eintragen. Sobald ein Shop ihn erreicht, kommt eine E-Mail oder Push-Meldung. Der Preisverlauf zeigt vorher, ob der Wunschpreis realistisch ist.",
 schritte=[
  "Produkt im Preisvergleich suchen (z. B. idealo oder Geizhals).",
  "Preisverlauf öffnen: Wie tief war der Preis in den letzten Monaten?",
  "Wunschpreis knapp über dem bisherigen Tiefstwert eintragen, E-Mail bestätigen.",
  "Bei der Meldung schnell prüfen: Versandkosten, seriöser Shop, gleiche Ausführung."],
 warum="Online-Preise schwanken ständig – Händler passen sie oft mehrmals pro Woche an. Der Preiswecker nutzt genau das: Er wartet automatisch auf den Tiefpunkt. Das Produkt ist dasselbe, nur der Kaufzeitpunkt ist besser.",
 kosten=kost(None, 0, "Der Dienst ist kostenlos, weil die Shops die Portale bezahlen. Die Ersparnis hängt vom Produkt ab."),
 zeit=zeit(None, 3),
 kaufen=[],
 grenzen="Preisvergleiche erfassen nur Online-Shops, nicht den Laden um die Ecke. Laut Verbraucherschützern sind sie nur scheinbar kostenlos (Werbeplätze, Provisionen). Bei sehr gefragten Produkten wird der Wunschpreis vielleicht nie erreicht.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("Finanztip: Preisvergleich – die besten Preissuchmaschinen", "https://finanztip.de/preisvergleich/"),
  Q("ZDFheute: Preisvergleichs-Apps mit Preisalarm", "https://www.zdfheute.de/ratgeber/preisvergleich-app-preise-vergleichen-preisalarm-100.html"),
  Q("GIGA: idealo-Funktionen (Preisverlauf, Preiswecker)", "https://www.giga.de/ratgeber/tipps/idealo-preisvergleich-mehr-sparen-mit-allen-funktionen-der-seite/")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d06", unterthema="kasse",
 titel="Preis gefallen? Widerrufen",
 ziel="Nach einem Online-Kauf nicht draufzahlen, wenn der Preis kurz danach sinkt.",
 ueblicher_weg="Sich ärgern und den höheren Preis behalten.",
 kniff="Online gekaufte Ware darf man in der Regel innerhalb von 14 Tagen ohne Grund widerrufen. Fällt der Preis, kann man zurückschicken und günstiger neu bestellen – oder den Händler zuerst freundlich um die Differenz bitten.",
 schritte=[
  "Prüfen: Ist der Kauf weniger als 14 Tage her und ist das Angebot noch zu haben?",
  "Zuerst beim Händler höflich nach einer Preis-Anpassung fragen; manche haben eine Tiefpreis-Garantie.",
  "Klappt das nicht: neu zum niedrigeren Preis bestellen, dann den alten Kauf über den Widerrufs-Knopf im Kundenkonto widerrufen.",
  "Die erste Ware innerhalb von 14 Tagen zurückschicken, Beleg aufheben."],
 warum="Das Widerrufsrecht im Online-Handel gibt Käufern 14 Tage Bedenkzeit – einen Grund muss man nicht nennen. Seit 19. Juni 2026 müssen Online-Shops dafür einen gut sichtbaren Widerrufs-Knopf anbieten. Ergebnis: dieselbe Ware zum neuen Preis. Der Bundesgerichtshof hat 2016 entschieden, dass es nicht rechtsmissbräuchlich ist, unter Hinweis auf den Widerruf einen Preisnachlass zu verlangen.",
 kosten=kost(None, None, "Ersparnis = Preisunterschied minus eventuelle Rücksendekosten. Einen gesetzlichen Anspruch auf Erstattung der Differenz gibt es nicht."),
 zeit=zeit(None, 15),
 kaufen=[],
 grenzen="Gilt nicht für Käufe im Laden (dort nur freiwilliger Umtausch) und nicht für alles: z. B. versiegelte Hygieneartikel nach dem Öffnen oder Maßanfertigungen. Rücksendekosten können anfallen. Das Recht ist kein Dauer-Leihschein: Ware muss ohne übermäßige Gebrauchsspuren zurück.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("netzwelt: Black Friday gekauft, dann fällt der Preis – welche Regeln gelten", "https://www.netzwelt.de/news/260807-black-friday-gekauft-dann-faellt-preis-regeln-gelten-amazon-mediamarkt.html"),
  Q("Europäisches Verbraucherzentrum: Widerrufsrecht beim Online-Einkauf", "https://www.evz.de/de/verbraucherthemen/einkaufen/einkaufen-im-internet/widerruf-beim-onlinekauf/"),
  Q("Finanztip: Vertrag widerrufen (Widerrufsbutton ab Juni 2026)", "https://finanztip.de/vertrag-widerrufen/"),
  Q("LTO: BGH VIII ZR 146/15 – Widerruf trotz Tiefpreisgarantie nicht rechtsmissbräuchlich", "https://www.lto.de/recht/nachrichten/n/bgh-urteil-viii-zr-146-15-widerruf-fernabsatzvertrag-online-handel-rechtsmissbrauch/print.html")],
 beleg="geprüft", beste_wahl=False))

K.append(dict(
 id="d07", unterthema="kasse",
 titel="Digitalen Fehlkauf zurückgeben",
 ziel="Geld für eine App, ein In-App-Paket oder ein Spiel zurückbekommen, das man versehentlich oder vergeblich gekauft hat.",
 ueblicher_weg="Den Kauf abhaken – „digital kann man ja nicht zurückgeben“.",
 kniff="Beim iPhone über die Apple-Seite „Problem melden“ (reportaproblem.apple.com) eine Erstattung beantragen – innerhalb von 14 Tagen meist ohne lange Begründung. Bei PC-Spielen erstattet z. B. Steam in der Regel, wenn der Kauf höchstens 14 Tage her ist und man höchstens 2 Stunden gespielt hat.",
 schritte=[
  "iPhone: reportaproblem.apple.com öffnen und mit dem Apple-Konto anmelden.",
  "„Rückerstattung anfordern“ wählen, Grund angeben (z. B. „versehentlich gekauft“), den Kauf auswählen.",
  "PC-Spiel: im Hilfe-Bereich des Spieleladens „Rückerstattung“ wählen; die 2-Stunden-Grenze im Blick behalten.",
  "Antwort abwarten – das Geld kommt aufs ursprüngliche Zahlungsmittel oder Guthaben."],
 warum="Bei digitalen Inhalten erlischt das gesetzliche Widerrufsrecht meist, sobald man dem sofortigen Download zustimmt. Die großen Plattformen haben deshalb eigene, freiwillige Rückgaberegeln – sie wollen, dass Kunden ohne Angst kaufen. Wer sie kennt, holt sein Geld zurück, statt es abzuschreiben.",
 kosten=kost(None, None, "Erstattet wird der volle Kaufpreis, wenn der Antrag angenommen wird."),
 zeit=zeit(None, 5),
 kaufen=[],
 grenzen="Es gibt keinen Anspruch: Anträge werden geprüft und manchmal abgelehnt, bei Apple wird teils an den App-Anbieter verwiesen. Wer häufig erstatten lässt, bekommt eher Absagen. Verbrauchte Spielwährung ist meist nicht erstattbar.",
 gefahr="keine", sicherheitshinweis=None, mythos=False, bild=None,
 quellen=[
  Q("heise: App Store – App zurückgeben, so geht’s", "https://www.heise.de/tipps-tricks/App-Store-App-zurueckgeben-so-geht-s-7486175.html"),
  Q("netzwelt: App Store – Käufe zurückgeben", "https://www.netzwelt.de/galerie/19107-app-store-so-gibst-musik-filme-tv-sendungen-apps-buecher-ueck.html"),
  Q("heise: Steam – Spiel zurückgeben", "https://www.heise.de/tipps-tricks/Steam-Spiel-zurueckgeben-so-geht-s-4338921.html"),
  Q("Steam: Rückerstattungen (offizielle Seite)", "https://store.steampowered.com/steam_refunds/")],
 beleg="geprüft", beleg_hinweis="Aussage zum Erlöschen des Widerrufsrechts bei digitalen Inhalten aus allgemeinem Rechtswissen (§ 356 Abs. 5 BGB).",
 beste_wahl=False))

json.dump(K, open(os.path.join(B, "teil1.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(K), "Kniffe in teil1.json")
