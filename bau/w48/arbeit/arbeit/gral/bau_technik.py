#!/usr/bin/env python3
# Erzeugt daten/technik.json fuer "Heiliger Gral" (Bereich Technik-Alltag). Stand Nov 2026.
import json, os

HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, "daten", "technik.json")

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + q.replace(" ", "+")}

K = []

# 1 Smartphone
K.append({
 "id": "smartphone-preis-leistung",
 "name": "Smartphones (Preis-Leistung)",
 "warum_wichtig": "Das Gerät, das man täglich stundenlang benutzt – hier entscheidet sich, ob man jahrelang Ruhe hat oder nach zwei Jahren ohne Updates dasteht.",
 "gral": {
  "produkt": "Google Pixel 10a",
  "hersteller": "Google",
  "preis_ca_eur": 420,
  "preis_hinweis": "ca., Stand Nov 2026: Google hat die UVP im Oktober 2026 wegen gestiegener Speicherpreise von 549 € auf 649 € (128 GB) erhöht; Amazon und MediaMarkt verkauften es zuletzt teils ab rund 400 €. Händlerpreis ist hier der entscheidende Wert.",
  "warum": "Sieben Jahre Android- und Sicherheits-Updates, 120-Hz-OLED, Pixel-Kamera mit sehr guter Bildverarbeitung und ein 5.100-mAh-Akku, der im Notebookcheck-WLAN-Test knapp 20 Stunden lief. Chip ist der Tensor G4 aus dem Vorgänger – nicht der schnellste, im Alltag aber flüssig.",
  "einzigartig": {
   "was_nur_er_kann": "Notruf über Satellit (Satellite SOS) in einem Android-Handy um 400–500 € – erstmals in der Pixel-A-Serie – zusammen mit sieben Jahren Update-Zusage.",
   "gegenueber": "Galaxy A57/A37, Nothing Phone (4a) und Poco F8 Pro haben keinen Satelliten-Notruf (aus_wissen); vorher gab es ihn bei Google nur in den teureren Pixel-9-/10-Topmodellen. Bei Apple bieten ihn auch günstigere iPhones.",
   "beleg": "Google-Store-Vergleich Pixel 10a vs. 9a und Berichte zum Marktstart (Feb 2026): erstes A-Modell mit Satellite SOS über neues Modem; Google-Support: 7 Jahre Updates ab Pixel 8."
  },
  "links": [
   {"shop": "Google Store", "url": "https://store.google.com/de/config/pixel_10a?hl=de"},
   amz("Google Pixel 10a")
  ]
 },
 "preis_leistung": {
  "produkt": "Google Pixel 9a (Vorgänger, Abverkauf)",
  "preis_ca_eur": 300,
  "preis_hinweis": "ca., Stand Nov 2026, schwankt stark im Abverkauf (aus_wissen)",
  "warum": "Gleicher Tensor-G4-Chip und gleich großer 5.100-mAh-Akku wie das 10a, dazu ebenfalls 7 Jahre Updates (Pixel 8 und neuer). Man verzichtet im Kern nur auf den Satelliten-Notruf und ein paar Kleinigkeiten – für rund 100 € weniger.",
  "einzigartig": {
   "was_nur_er_kann": "Fast das komplette Pixel-10a-Paket (Chip, Akku, Update-Dauer) zum Abverkaufspreis.",
   "gegenueber": "Neue Mittelklasse-Handys um 300 € (z. B. Nothing Phone (4a)) bekommen oft nur 3 Jahre Android-Updates.",
   "beleg": "itwire/Notebookcheck: Pixel 10a nutzt denselben G4-Chip und denselben 5.100-mAh-Akku wie das 9a; Notebookcheck zum Nothing Phone (4a): nur 3 Jahre Android-Updates."
  },
  "links": [
   {"shop": "Google Store", "url": "https://store.google.com/de/?hl=de"},
   amz("Google Pixel 9a")
  ]
 },
 "geheimtipp": {
  "produkt": "Xiaomi Poco F8 Pro",
  "preis_ca_eur": 490,
  "preis_hinweis": "ca., Stand Nov 2026; Testberichte nennen 469–700 €, im Handel meist knapp unter 500 €",
  "warum": "Für rund 70–100 € mehr als das Pixel 10a bekommt man Spitzenklasse-Leistung (Snapdragon 8 Elite), einen 6.210-mAh-Akku mit bis zu 100 W Schnellladen und eine Telekamera. GameStar titelte: so stark wie ein Galaxy S25 Ultra, aber Hunderte Euro günstiger.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Poco ist der klassische „Flaggschiff-Killer“ – volle Oberklasse-Leistung für Mittelklasse-Geld; Kompromisse bei Software (HyperOS) und Update-Dauer nimmt man dafür in Kauf. (Einschätzung aus Tests, keine direkt gelesenen Reddit-Threads.)",
  "einzigartig": {
   "was_nur_er_kann": "Oberklasse-Chip plus über 6.000 mAh plus 100-W-Laden unter 500 € in einem Gerät.",
   "gegenueber": "Pixel 10a (Tensor G4, 5.100 mAh, 30 W) und Galaxy A57 (45 W) liegen bei Leistung und Ladetempo klar darunter.",
   "beleg": "Notebookcheck-Test Poco F8 Pro (starke Leistung, überdurchschnittliche Laufzeit), Galaxus-Test (Akku und Tele top, Klang nur Durchschnitt), GameStar-Test."
  },
  "links": [
   {"shop": "Xiaomi", "url": "https://www.mi.com/de/product/poco-f8-pro/"},
   amz("Poco F8 Pro")
  ]
 },
 "alternativen": [
  {"produkt": "Samsung Galaxy A57", "wofuer": "Wer ein großes 6,7-Zoll-AMOLED und 45-W-Laden will und Samsung-Software mag", "preis_ca_eur": 500},
  {"produkt": "Apple iPhone 17e", "wofuer": "Günstigster Einstieg ins Apple-System", "preis_ca_eur": None},
  {"produkt": "Nothing Phone (4a)", "wofuer": "Schickes Design unter 400 € – aber nur 3 Jahre Android-Updates, kein eSIM, nicht wasserdicht", "preis_ca_eur": 389},
  {"produkt": "Fairphone 6", "wofuer": "Akku und Display selbst tauschen, Updates bis 2033", "preis_ca_eur": 519}
 ],
 "worauf_achten": [
  "Update-Zusage in Jahren (ideal 6–7 Jahre) – sie bestimmt, wie lange das Handy sicher bleibt",
  "Händlerpreis statt UVP vergleichen: 2026 haben Hersteller wegen der Speicherkrise die UVP erhöht, Händler oft nicht",
  "Akku ab 5.000 mAh und ein Laufzeit-Test (z. B. Notebookcheck-WLAN-Test)",
  "Wasserschutz (IP67/IP68) und eSIM-Unterstützung",
  "Bildschirm: 120 Hz und möglichst ohne starkes PWM-Flimmern"
 ],
 "vermeiden": [
  "Pixel 10a im Google Store zur erhöhten UVP (649 €) kaufen, wenn Händler es für rund 400 € anbieten",
  "Billig-Handys mit nur 2–3 Jahren Updates als Langzeit-Gerät",
  "Speicher unter 128 GB – nicht erweiterbar und schnell voll"
 ],
 "quellen": [
  {"titel": "Notebookcheck: Google erhöht Preis des Pixel 10a", "url": "https://www.notebookcheck.com/Dieses-Google-Pixel-Smartphone-ist-ab-sofort-teurer.1416538.0.html", "art": "presse"},
  {"titel": "9to5Google: Pixel 10a price hike (Okt 2026)", "url": "https://9to5google.com/2026/10/02/google-pixel-10a-price-hike/", "art": "presse"},
  {"titel": "Notebookcheck-Test Google Pixel 10a", "url": "https://www.notebookcheck.com/Braucht-es-ueberhaupt-mehr-Smartphone-Test-Google-Pixel-10a.1318381.0.html", "art": "test"},
  {"titel": "Google Store: Pixel 10a vs. 9a", "url": "https://store.google.com/de/magazine/pixel-10a-vs-9a?hl=de", "art": "hersteller"},
  {"titel": "Android Authority: Pixel 10a Modem und Satelliten-SOS", "url": "https://www.androidauthority.com/google-pixel-10a-modem-3639784/", "art": "presse"},
  {"titel": "itwire: Pixel 10a Review – gleicher G4-Chip wie 9a", "url": "https://itwire.com/your-it-news/home-it/pixel-10a-review-same-g4-chip-as-the-9a-but-googles-849-mid-ranger-still-out-updates-the-iphone-17e-and-samsungs-galaxy-a-trio", "art": "test"},
  {"titel": "Tech Advisor: Galaxy A57 vs Pixel 10a", "url": "https://www.techadvisor.com/article/3121288/samsung-galaxy-a57-vs-google-pixel-10a-which-to-buy.html", "art": "test"},
  {"titel": "Notebookcheck-Test Poco F8 Pro", "url": "https://www.notebookcheck.com/Xiaomi-Poco-F8-Pro-Im-Test-mit-starker-Performance-grossen-Akku-und-Bose-Sound.1188681.0.html", "art": "test"},
  {"titel": "Galaxus: Poco F8 Pro im Test", "url": "https://www.galaxus.at/de/page/poco-f8-pro-im-test-akkulaufzeit-und-telekamera-top-sound-nur-durchschnittlich-40592", "art": "test"},
  {"titel": "Notebookcheck: Nothing Phone (4a) Review", "url": "https://www.notebookcheck.net/Bargain-potential-and-stylish-design-Nothing-Phone-4a-review.1294915.0.html", "art": "test"}
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "2027-03 (Pixel 11a erwartet, Preise wegen Speicherkrise beobachten)"
})

# 2 Powerbank
K.append({
 "id": "powerbank",
 "name": "Powerbanks",
 "warum_wichtig": "Wer unterwegs Handy, Tablet oder Laptop laden muss, merkt erst bei der falschen Powerbank, wie viel Leistung und Gewicht ausmachen.",
 "gral": {
  "produkt": "Anker Prime Powerbank (26K, 300W)",
  "hersteller": "Anker",
  "preis_ca_eur": 200,
  "preis_hinweis": "ca., Stand Nov 2026; in den USA 229,99 $ Listenpreis, Aktionen um 180 $; Euro-Preis im Anker-Shop vor Kauf prüfen",
  "warum": "26.250 mAh (knapp unter 100 Wh, also flugtauglich ohne Genehmigung), zwei USB-C-Ports mit je bis zu 140 W plus USB-A, zusammen 300 W. Mit einem 140-W-Netzteil ist sie in rund einer Stunde wieder voll. Display und App zeigen, was gerade fließt.",
  "einzigartig": {
   "was_nur_er_kann": "Zwei leistungshungrige Laptops gleichzeitig mit je 140 W laden – aus einer Akku-Packung im Taschenformat.",
   "gegenueber": "Cuktech 20 (210 W gesamt, 140 W nur an einem Port) und Ugreen Nexode 25000 mAh 200 W teilen ihre Leistung auf, sobald zwei Laptops hängen.",
   "beleg": "Notebookcheck und Smartzone-Test: 2 × 140 W (PD 3.1) gleichzeitig, 300 W gesamt; Expert Reviews: beste Powerbank insgesamt; How-To Geek: man kauft Tempo, nicht Kapazität."
  },
  "links": [
   {"shop": "Anker", "url": "https://www.anker.com/de/products/a110a-anker-prime-powerbank-26250mah-300w"},
   amz("Anker Prime Powerbank 26K 300W")
  ]
 },
 "preis_leistung": {
  "produkt": "Ugreen Nexode Powerbank 25000 mAh 200 W",
  "preis_ca_eur": 100,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen, schwankt)",
  "warum": "Laut Technobezz rund 90 % der Fähigkeiten der Anker Prime zum etwa halben Preis; Creative Bloq zieht sie wegen schlankerer, leichterer Bauform der Cuktech 20 knapp vor. Reicht für Laptop plus Handy gleichzeitig.",
  "links": [
   {"shop": "Ugreen", "url": "https://de.ugreen.com/"},
   amz("Ugreen Nexode Powerbank 25000 200W")
  ]
 },
 "geheimtipp": {
  "produkt": "Cuktech 20 (25.000 mAh, 210 W)",
  "preis_ca_eur": 95,
  "preis_hinweis": "ca., Stand Nov 2026; Tests nennen 99,99 $/£",
  "warum": "Für ungefähr den Preis der Ugreen bekommt man ein Farbdisplay, das pro Anschluss Watt, Volt und Ampere live anzeigt – also gleich ein eingebautes USB-Messgerät. So sieht man sofort, ob ein Kabel oder Gerät bremst. Schwäche: 630 g schwer.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Cuktech ist der Geheimtipp der Lade-Nerds – fast Anker-Prime-Niveau mit genauer Anzeige für deutlich weniger Geld. (Aus Tests zusammengefasst; Reddit nicht direkt gelesen.)",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt für jeden Port getrennt Spannung, Strom und Leistung sowie Ein- und Ausgang gesamt an.",
   "gegenueber": "Einfache Powerbanks (z. B. Einsteigermodelle von INIU oder Anker Zolo) zeigen nur Prozent oder LEDs.",
   "beleg": "Testberichte TechRadar, Android Authority, Gear Diary zur Cuktech 20 (TFT-Display mit W/A/V pro Port)."
  },
  "links": [
   {"shop": "Cuktech", "url": "https://www.cuktech.com/"},
   amz("Cuktech 20 Powerbank")
  ]
 },
 "alternativen": [
  {"produkt": "Anker Nano Powerbank 10K mit eingebautem USB-C-Kabel", "wofuer": "Nur Handy, leicht für die Hosentasche", "preis_ca_eur": 30},
  {"produkt": "Anker MagGo (Qi2) Powerbank", "wofuer": "iPhone/Qi2-Handys magnetisch kabellos laden", "preis_ca_eur": 60},
  {"produkt": "Cuktech 10 Mini", "wofuer": "Günstige kleine Powerbank (Expert Reviews: beste günstige)", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Wattstunden (Wh) statt nur mAh: unter 100 Wh ist im Flugzeug ohne Genehmigung erlaubt (Wh ≈ mAh × 3,7 ÷ 1000)",
  "Leistung pro Port, nicht nur Gesamtleistung (für Laptops mind. 65–100 W an einem USB-C)",
  "Gewicht: 25.000 mAh wiegen 500–630 g",
  "Eigene Ladegeschwindigkeit (Eingang) – sonst dauert das Aufladen eine Nacht",
  "Anzeige (Display) hilft, Kabel- und Ladeprobleme zu erkennen"
 ],
 "vermeiden": [
  "No-Name-Powerbanks mit unrealistischen mAh-Angaben und ohne Schutzschaltungen",
  "Powerbanks über 160 Wh – im Flugzeug als Handgepäck verboten",
  "Bei Lufthansa-Gruppe (seit 15.01.2026): Powerbank an Bord benutzen oder laden ist verboten, ins Gepäckfach darf sie nicht, max. zwei Stück"
 ],
 "quellen": [
  {"titel": "Expert Reviews: Anker Prime A110A Test", "url": "https://www.expertreviews.co.uk/technology/batteries-charging/anker-prime-a110a-review-the-ultimate-mobile-power-bank", "art": "test"},
  {"titel": "Smartzone: Anker Prime 300W Powerbank im Test", "url": "https://www.smartzone.de/anker-prime-300w-powerbank-test/", "art": "test"},
  {"titel": "Notebookcheck: Anker Prime 26K 300W", "url": "https://www.notebookcheck.net/Anker-s-new-powerful-26-250mAh-Prime-power-bank-brings-300W-charging-in-travel-ready-form.1099002.0.html", "art": "presse"},
  {"titel": "Digital Camera World: Anker Prime 26K Review", "url": "https://www.digitalcameraworld.com/tech/chargers-power-banks-and-batteries/anker-prime-power-bank-26k-300w-review", "art": "test"},
  {"titel": "Technobezz: Best high capacity power banks", "url": "https://www.technobezz.com/best/best-high-capacity-power-banks-w5k", "art": "test"},
  {"titel": "TechRadar: Cuktech 20 Review", "url": "https://www.techradar.com/phones/phone-accessories/cuktech-20-power-bank-review", "art": "test"},
  {"titel": "Creative Bloq: Cuktech 20 eine Woche getragen", "url": "https://www.creativebloq.com/tech/accessories/i-carried-the-cuktech-20-power-bank-with-me-for-a-week-and-its-never-let-me-down-but-boy-is-it-heavy", "art": "test"},
  {"titel": "Lufthansa Group: Powerbanks an Bord ab 15.01.2026", "url": "https://business.lufthansagroup.com/de/de/program/experts/news/power-banks-on-board--updated-regulations-from-january-2026.html", "art": "hersteller"},
  {"titel": "ADAC: Powerbanks im Flugzeug 2026", "url": "https://www.adac.de/news/reise-powerbanks-flugzeug-2026/", "art": "presse"}
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "2027-06 (neue Anker-Prime-/Cuktech-Generation, Airline-Regeln)"
})

# 3 Ladegeraet
K.append({
 "id": "ladegeraet-usb-c",
 "name": "Ladegeräte (USB-C Power Delivery)",
 "warum_wichtig": "Ein gutes Netzteil ersetzt die ganze Schublade voller Ladegeräte – Handy, Tablet und Laptop an einem Stecker.",
 "gral": {
  "produkt": "Anker Prime Ladegerät (160W, 3 Ports, Smart Display)",
  "hersteller": "Anker",
  "preis_ca_eur": 120,
  "preis_hinweis": "ca., Stand Nov 2026; UVP 129,99 €, Aktionen 119,99 €",
  "warum": "Drei USB-C-Ports mit zusammen 160 W in 65 × 52 × 35 mm und 220 g, klappbarer Stecker. Unterstützt PD 3.1 bis 140 W, PPS und den neuen AVS-Standard; das Display zeigt, wie viel jeder Port gerade liefert. techtest.org nannte es das beste Ladegerät der 140-W-Klasse.",
  "einzigartig": {
   "was_nur_er_kann": "Ein MacBook Pro 16 mit vollen 140 W laden und gleichzeitig Handy und Tablet versorgen – mit Live-Anzeige pro Anschluss – in einem Gerät kaum größer als ein 65-W-Lader.",
   "gegenueber": "Ugreen Nexode 100 W und Anker Prime 100 W schaffen keine 140 W an einem Port; die meisten 140-W-Lader haben kein Display.",
   "beleg": "Anker-Datenblatt A2687 (PD 3.1, 160 W, Maße/Gewicht), techtest.org-Test, Smartzone-Test. Hinweis: für 140 W müssen Gerät und 240-W-Kabel mitspielen (Anker-FAQ)."
  },
  "links": [
   {"shop": "Anker", "url": "https://www.anker.com/de/products/a2687-anker-prime-ladegeraet-160w-3-ports-gan"},
   amz("Anker Prime Ladegerät 160W 3 Ports")
  ]
 },
 "preis_leistung": {
  "produkt": "Ugreen Nexode 65W (3 Ports)",
  "preis_ca_eur": 35,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen, häufig im Angebot)",
  "warum": "Macwelt führt es als bestes Wandladegerät mit drei Ports; PCWelt lobt Preis und kleine Bauform. 65 W reichen für Handy, Tablet und ein MacBook Air oder Ultrabook.",
  "links": [
   {"shop": "Ugreen", "url": "https://de.ugreen.com/"},
   amz("Ugreen Nexode 65W 3 Port")
  ]
 },
 "geheimtipp": {
  "produkt": "Ugreen Nexode 100W (3× USB-C + 1× USB-A)",
  "preis_ca_eur": 55,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "Für rund 20 € mehr als ein 65-W-Lader bekommt man 100 W und vier Anschlüsse – genug für ein MacBook Pro 14 (Macwelt: braucht 96 W oder mehr) plus Handy und Kopfhörer. Mehrere Ratgeber nennen es den Preis-Leistungs-Sieger bei hoher Leistung.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Ugreen gilt als die günstigere Anker-Alternative, die technisch kaum schlechter ist. (Aus Ratgebern zusammengefasst; Reddit nicht direkt gelesen.) Bekannter Haken: wird unter Volllast warm, Kabel liegt nicht bei.",
  "einzigartig": {
   "was_nur_er_kann": "Vier Geräte inkl. eines 14-Zoll-Profi-Laptops an einem Stecker für rund 55 €.",
   "gegenueber": "Typische 65-W-Lader (Anker Nano II, Ugreen Nexode Air) haben nur einen Port oder zu wenig Leistung für ein MacBook Pro 14.",
   "beleg": "Alphonso Labs/Gadgeteer-Ratgeber 2026 (best value high-wattage multiport); Macwelt zum Leistungsbedarf des MacBook Pro 14."
  },
  "links": [
   {"shop": "Ugreen", "url": "https://de.ugreen.com/"},
   amz("Ugreen Nexode 100W 4 Port")
  ]
 },
 "alternativen": [
  {"produkt": "Ugreen Nexode Air 65W", "wofuer": "Winziger Ein-Port-Lader; erstes Produkt mit TÜV-SÜD-Bestnote S für kompaktes Hochleistungsladen (Notebookcheck, Juli 2026)", "preis_ca_eur": 35},
  {"produkt": "Anker 715 Nano II 65W", "wofuer": "Bewährter Ein-Port-Lader (Macwelt: bester mit einem Port)", "preis_ca_eur": 43},
  {"produkt": "Anker Prime 100W", "wofuer": "Kompakter Mehrfachlader für Laptop plus Handy", "preis_ca_eur": None},
  {"produkt": "INIU 65W 3-Port", "wofuer": "Budget mit 3 Jahren Garantie", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Leistung pro Port (nicht nur Summe): MacBook Air ~30–70 W, MacBook Pro 14 ab 96 W, MacBook Pro 16 140 W",
  "PPS-Unterstützung für Samsung-Schnellladen (25/45 W)",
  "GaN-Technik für kleine Bauform und weniger Wärme",
  "Klappbarer Stecker für die Reise",
  "Über 60 W braucht es ein Kabel mit E-Marker (5 A), für 140 W ein 240-W-Kabel"
 ],
 "vermeiden": [
  "No-Name-Lader ohne CE-/Sicherheitsprüfung – Brand- und Stromschlaggefahr",
  "Hoch-Watt-Lader kaufen und dann ein 60-W-Kabel benutzen",
  "Glauben, dass 120-W-Ladegerät ein Handy automatisch schneller lädt – das Handy bestimmt das Tempo (Stiftung Warentest)"
 ],
 "quellen": [
  {"titel": "techtest.org: Anker Prime Charger 160W im Test", "url": "https://techtest.org/das-beste-ladegeraet-der-140-w-klasse-der-anker-prime-charger-160w-im-test/", "art": "test"},
  {"titel": "Smartzone: Anker Prime Ladegerät 160W im Test", "url": "https://www.smartzone.de/anker-prime-ladegeraet-160w-im-test/", "art": "test"},
  {"titel": "Anker-FAQ: Warum erreicht ein Port keine 140 W?", "url": "https://service.anker.com/article-description/Why-can-t-the-single-port-output-of-Anker-Prime-Charger-160W-3-Ports-Smart-Display-reach-140W", "art": "hersteller"},
  {"titel": "Macwelt: Die besten USB-C-Ladegeräte für den Mac", "url": "https://www.macwelt.de/article/1510530/die-besten-usb-c-ladegerate-fur-den-mac.html", "art": "test"},
  {"titel": "Notebookcheck-Test Ugreen Nexode Air 65W", "url": "https://www.notebookcheck.com/Kompakt-leistungsstark-und-sparsam-Test-Ugreen-Nexode-Air-65W-USB-C-GaN-Ladegeraet.1341773.0.html", "art": "test"},
  {"titel": "Stiftung Warentest: Universal-Ladegeräte im Test", "url": "https://www.test.de/USB-C-Ladegeraete-im-Test-Ein-Ladegeraet-fuer-alle-Faelle-6169942-0/", "art": "test"},
  {"titel": "Stiftung Warentest: Smartphone laden per USB-C", "url": "https://www.test.de/smartphone-laden-per-usb-c-ladegeraet-5792004-0/", "art": "test"},
  {"titel": "The Gadgeteer: Best 100W GaN chargers 2026", "url": "https://the-gadgeteer.com/2026/05/26/best-100w-gan-chargers-2026/", "art": "presse"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (AVS/PD-3.2-Lader, neue Prime-Generation)"
})

# 4 Kabel
K.append({
 "id": "usb-c-kabel",
 "name": "USB-C-Kabel",
 "warum_wichtig": "Das Kabel ist oft der heimliche Flaschenhals: Ein billiges 60-W-Kabel bremst das teuerste Ladegerät aus.",
 "gral": {
  "produkt": "Anker Prime USB-C-Kabel 240W (Upcycled-Flechtdesign)",
  "hersteller": "Anker",
  "preis_ca_eur": 25,
  "preis_hinweis": "ca., Stand Nov 2026; 0,9 m 24,99 € im Anker-Shop",
  "warum": "240 W (PD 3.1, E-Marker), geflochtener Mantel, laut Anker über 300.000 Biegungen und 100 kg Zuglast – rund zehnmal mehr als das ältere Anker 765 (35.000 Biegungen). 24 Monate Garantie, Kabelbinder dabei.",
  "einzigartig": {
   "was_nur_er_kann": "Vom Hersteller auf 300.000 Biegezyklen ausgelegt – das „Kabel fürs Leben“ für Laptop und Handy.",
   "gegenueber": "Typische 240-W-Kabel um 10 € (Ugreen, INIU, LISEN) nennen meist keine oder niedrigere Biegezahlen (aus_wissen); Ankers eigenes älteres 765: 35.000.",
   "beleg": "Notebookcheck zur Vorstellung und Anker-Produktseite (Herstellerangaben, kein unabhängiger Knicktest gefunden)."
  },
  "links": [
   {"shop": "Anker", "url": "https://www.anker.com/de/products/a88e2-anker-prime-usb-c-kabel-90cm-240w-upcycled-geflochten"},
   amz("Anker Prime USB-C Kabel 240W")
  ]
 },
 "preis_leistung": {
  "produkt": "Ugreen USB-C-Kabel 240W (bzw. INIU/LISEN 240W)",
  "preis_ca_eur": 9,
  "preis_hinweis": "ca., Stand Nov 2026; techtest-Vergleich: Ugreen 9–10 €, LISEN 7–8 €, INIU 7–9 €",
  "warum": "Volle 240 W mit E-Marker für unter 10 €. Im techtest-Vergleich der 240-W-Kabel liegen diese Modelle vorn, wenn es nur ums Laden geht. Daten meist nur USB-2-Tempo – zum Laden egal.",
  "links": [
   {"shop": "Ugreen", "url": "https://de.ugreen.com/"},
   amz("Ugreen USB C Kabel 240W")
  ]
 },
 "geheimtipp": {
  "produkt": "Ugreen Nexode 240W USB-C-Kabel mit Display",
  "preis_ca_eur": 13,
  "preis_hinweis": "ca., Stand Nov 2026",
  "warum": "Für 3–4 € mehr als ein normales Kabel zeigt ein kleines Display live die Ladeleistung in Watt. So merkt man sofort, ob Netzteil, Powerbank oder Gerät bremst – ohne extra Messgerät. techtest maß bei solchen Displaykabeln 0–5 % Abweichung (ungenau erst unter 5 W).",
  "worauf_die_leute_schwoeren": "Sinngemäß: Ein Kabel mit Watt-Anzeige ist das billigste Diagnose-Werkzeug für alles rund ums Laden. (Aus Tests; Reddit nicht direkt gelesen.)",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt die tatsächlich fließende Leistung direkt am Stecker an.",
   "gegenueber": "Anker Prime 240W, Belkin BoostCharge 240W und normale Ugreen-Kabel haben keine Anzeige.",
   "beleg": "PCWelt/GIGA/Korben zum Ugreen-Displaykabel; techtest.org-Messung an 240-W-Displaykabeln (0–5 % Abweichung). Notebookcheck merkt an: keine USB-IF-Zertifizierung."
  },
  "links": [
   {"shop": "Ugreen", "url": "https://de.ugreen.com/"},
   amz("Ugreen Nexode 240W Kabel Display")
  ]
 },
 "alternativen": [
  {"produkt": "USB4-Kabel 40 Gbit/s, 240 W (z. B. Silkland, Cable Matters), max. 0,8 m", "wofuer": "Ein Kabel für Laden, Monitor (8K) und schnelle SSDs", "preis_ca_eur": 12},
  {"produkt": "Belkin BoostCharge 240W", "wofuer": "Doppelter E-Marker mit Überhitzungsschutz, 20 Gbit/s", "preis_ca_eur": None},
  {"produkt": "Anker Thunderbolt-5-Kabel 1 m", "wofuer": "Für Thunderbolt-Docks und schnellste Daten", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Watt-Angabe am Kabel: 60 W (3 A), 100 W (5 A) oder 240 W (EPR) – über 60 W braucht es einen E-Marker",
  "Datenrate getrennt prüfen: viele Ladekabel können nur USB 2.0 (480 Mbit/s)",
  "Für 40 Gbit/s passiv höchstens ca. 0,8 m Länge",
  "Geflochtener Mantel und verstärkte Knickschutz-Tüllen",
  "Am besten wenige gute 240-W-Kabel statt vieler unterschiedlicher"
 ],
 "vermeiden": [
  "Kabel ohne Watt-Angabe aus der Grabbelkiste – bremsen Laptops auf 60 W oder weniger",
  "Lange USB4-/Thunderbolt-Kabel ohne aktive Elektronik – liefern nicht die volle Datenrate",
  "Herstellerangaben zur Haltbarkeit blind glauben – unabhängige Knicktests gibt es kaum"
 ],
 "quellen": [
  {"titel": "techtest.org: Die 5 besten 240-W-Kabel im Vergleich", "url": "https://techtest.org/usb-c-ladekabel-im-vergleich-die-5-besten-240-w-kabel-im-vergleich/", "art": "test"},
  {"titel": "techtest.org: Kauftipp USB4-Kabel mit 240 W und Display", "url": "https://techtest.org/kauftipp-usb-4-kabel-mit-240w-und-display-fuer-unter-10e/", "art": "test"},
  {"titel": "Notebookcheck: Ugreens USB-C-Kabel mit Display", "url": "https://www.notebookcheck.com/Ein-kurzer-Blick-auf-Ugreens-USB-C-Kabel-mit-Display-und-Touchknopf.1427046.0.html", "art": "test"},
  {"titel": "Notebookcheck: Anker Prime 240W Kabel", "url": "https://www.notebookcheck.net/Anker-releases-new-tougher-Prime-240W-USB-C-to-USB-C-Cable.873547.0.html", "art": "presse"},
  {"titel": "Anker: Prime USB-C-Kabel 240W (Produktseite)", "url": "https://www.anker.com/de/products/a88e2-anker-prime-usb-c-kabel-90cm-240w-upcycled-geflochten", "art": "hersteller"},
  {"titel": "Macworld: Best USB-C and Thunderbolt cables", "url": "https://www.macworld.com/article/2051607/best-usb-c-and-thunderbolt-cables-for-iphone-ipad-and-mac.html", "art": "test"},
  {"titel": "PCWorld: The best USB-C cables", "url": "https://www.pcworld.com/article/3632629/the-best-usb-c-cables-for-charging-and-transferring-data.html", "art": "test"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-11 (Kabelpreise stabil; nur bei neuen Standards)"
})

# 5 True Wireless
K.append({
 "id": "true-wireless",
 "name": "True-Wireless-Kopfhörer (In-Ear)",
 "warum_wichtig": "Die Kopfhörer, die man täglich in Bahn, Büro und Sport trägt – Geräuschunterdrückung und Halt entscheiden über Freude oder Frust.",
 "gral": {
  "produkt": "Sony WF-1000XM6",
  "hersteller": "Sony",
  "preis_ca_eur": 260,
  "preis_hinweis": "ca., Stand Nov 2026; UVP 299 €, test.de-Mittelpreis 275 € (Juni 2026), Prime Day 249 €",
  "warum": "Bei RTINGS und SoundGuys (Nov 2026) die Nummer 1. Vier statt drei Mikrofone pro Ohrhörer, ANC laut Sony 25 % stärker als beim Vorgänger; heise: Top-ANC, 90 Punkte. Klanglich laut Tests nochmals verbessert, mit LDAC für hochauflösenden Funk.",
  "einzigartig": {
   "was_nur_er_kann": "Spitzen-Geräuschunterdrückung zusammen mit LDAC-Hi-Res-Bluetooth für Android-Handys in einem Paar.",
   "gegenueber": "AirPods Pro 3 (nur AAC) und Bose QuietComfort Ultra Earbuds (2. Gen., aptX) unterstützen kein LDAC.",
   "beleg": "RTINGS-Bestenliste, SoundGuys (03.11.2026), heise-Test, Computerbase-Test. LDAC-Vergleich: aus_wissen."
  },
  "links": [
   {"shop": "Sony", "url": "https://www.sony.de/headphones/products/wf-1000xm6"},
   amz("Sony WF-1000XM6")
  ]
 },
 "preis_leistung": {
  "produkt": "EarFun Air Pro 4+",
  "preis_ca_eur": 90,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen); nicht mit Air Pro 4 oder 4i verwechseln",
  "warum": "SoundGuys nennt sie die beste Budget-Wahl: mehr aktuelle Technik als jede andere Kopfhörer der Liste zum etwa halben Preis der großen Marken. Expert Reviews kürte sie zum Preis-Leistungs-Tipp 2026, sieht das ANC aber nicht an der Spitze.",
  "links": [
   {"shop": "EarFun", "url": "https://www.myearfun.com/"},
   amz("EarFun Air Pro 4+")
  ]
 },
 "geheimtipp": {
  "produkt": "Sennheiser Momentum True Wireless 5",
  "preis_ca_eur": 280,
  "preis_hinweis": "ca., Stand Nov 2026; Start 03.09.2026 zu 299,95 $ / 250 £",
  "warum": "Zum gleichen Preis wie die Sony bekommt man Ohrhörer, deren Akkus man selbst tauschen kann – in beiden Hörern und im Ladecase. Damit sterben sie nicht nach drei Jahren am verbrauchten Akku. Dazu Sennheiser-typisch starker Klang (Expert Reviews: beste Ohrhörer insgesamt, 12.11.2026).",
  "worauf_die_leute_schwoeren": "Sinngemäß: Wer Klang über ANC stellt und Kopfhörer lange behalten will, nimmt Sennheiser. (Aus Tests; Reddit nicht direkt gelesen.) Haken: SoundGuys maß deutlich weniger Akkulaufzeit als angegeben; Auracast fehlte zum Start.",
  "einzigartig": {
   "was_nur_er_kann": "Akkus in beiden Ohrhörern und im Ladecase mit normalem Werkzeug selbst austauschbar.",
   "gegenueber": "Sony WF-1000XM6, AirPods Pro 3 und Bose QC Ultra Earbuds haben fest verklebte Akkus.",
   "beleg": "RTINGS (bessere Bauqualität wegen tauschbarer Akkus), Notebookcheck und Gizmodo zum Marktstart, SoundGuys-Test (abnehmbare Bodenplatte am Case)."
  },
  "links": [
   {"shop": "Sennheiser", "url": "https://www.sennheiser-hearing.com/de-DE/"},
   amz("Sennheiser Momentum True Wireless 5")
  ]
 },
 "alternativen": [
  {"produkt": "Apple AirPods Pro 3", "wofuer": "iPhone-Nutzer; Hörtest und Hörgerätefunktion (bis 10 h), sehr gutes ANC", "preis_ca_eur": 249},
  {"produkt": "Bose QuietComfort Ultra Earbuds (2. Gen.)", "wofuer": "Engadget: beste insgesamt; bequem, sehr starkes ANC", "preis_ca_eur": None},
  {"produkt": "Soundcore Liberty 5", "wofuer": "Budget mit mehr Bass, gute Laufzeit", "preis_ca_eur": 100},
  {"produkt": "Technics EAH-AZ100", "wofuer": "Engadget-Zweiter; Klang und Verbindung zu mehreren Geräten", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Passform zuerst: ANC wirkt nur mit dichtem Sitz (verschiedene Aufsätze testen)",
  "Handy-System: AirPods für iPhone, LDAC/aptX für Android",
  "Multipoint (zwei Geräte gleichzeitig)",
  "Akku-Laufzeit mit ANC und ob der Akku tauschbar ist",
  "Firmware-Stand und App-Pflege des Herstellers"
 ],
 "vermeiden": [
  "Sony WF-1000XM6 mit Firmware 1.5: Nutzer berichten von ausfallendem ANC – Updates prüfen (unbestätigte Nutzerberichte)",
  "Billig-Ohrhörer ohne App/Updates – ANC und Mikrofon meist schwach",
  "Modellnamen verwechseln (EarFun Air Pro 4 / 4+ / 4i sind verschieden)"
 ],
 "quellen": [
  {"titel": "RTINGS: Best truly wireless earbuds", "url": "https://www.rtings.com/headphones/reviews/best/by-type/truly-wireless-earbuds", "art": "test"},
  {"titel": "SoundGuys: Best earbuds", "url": "https://www.soundguys.com/best-earbuds-2014-2623/", "art": "test"},
  {"titel": "hifi.de: Sony WF-1000XM6 im Test", "url": "https://hifi.de/test/sony-wf-1000xm6-test-264219", "art": "test"},
  {"titel": "mobiflip: Sony WF-1000XM6 im Test", "url": "https://www.mobiflip.de/sony-wf-1000xm6-test/", "art": "test"},
  {"titel": "Computerbase-Forum: WF-1000XM6 im Test", "url": "https://www.computerbase.de/forum/threads/sony-wf-1000xm6-im-test-das-beste-anc-und-auch-klanglich-nochmal-besser.2267753/", "art": "test"},
  {"titel": "Notebookcheck: Momentum True Wireless 5 mit tauschbaren Akkus", "url": "https://www.notebookcheck.net/Sennheiser-s-Momentum-True-Wireless-5-earbuds-launch-with-a-new-design-and-user-replaceable-batteries-for-299-95.1374075.0.html", "art": "presse"},
  {"titel": "SoundGuys: Sennheiser MTW5 Review", "url": "https://www.soundguys.com/sennheiser-momentum-true-wireless-5-review-161261/", "art": "test"},
  {"titel": "Expert Reviews: Best wireless earbuds (12.11.2026)", "url": "https://www.expertreviews.co.uk/headphones/1408478/best-wireless-earbuds", "art": "test"},
  {"titel": "Expert Reviews: EarFun Air Pro 4+ Review", "url": "https://www.expertreviews.co.uk/technology/headphones-audio/earfun-air-pro-4-plus-review", "art": "test"},
  {"titel": "Apple: Hörgesundheit mit AirPods Pro", "url": "https://www.apple.com/de/airpods-pro/hearing-health/", "art": "hersteller"},
  {"titel": "Engadget: The best wireless earbuds", "url": "https://www.engadget.com/best-wireless-earbuds-120058222.html", "art": "test"}
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "2027-09 (AirPods-/Bose-Nachfolger, Firmware-Probleme XM6 beobachten)"
})

# 6 Over-Ear ANC
K.append({
 "id": "over-ear-anc",
 "name": "Over-Ear-Kopfhörer mit Geräuschunterdrückung",
 "warum_wichtig": "Für Flug, Zug und konzentriertes Arbeiten: Ruhe auf Knopfdruck und Klang für Stunden ohne Druck auf den Ohren.",
 "gral": {
  "produkt": "Sony WH-1000XM6",
  "hersteller": "Sony",
  "preis_ca_eur": 340,
  "preis_hinweis": "ca., Stand Nov 2026; UVP 449 €, Amazon und MediaMarkt zuletzt 333 € (Juli 2026)",
  "warum": "Zwölf Mikrofone und neuer QN3-Chip; RTINGS lobt die außergewöhnliche Geräuschdämpfung und lange Laufzeit (ca. 30 h mit ANC). TechRadar und What Hi-Fi sehen sie bei Funktionen vor der Bose, Engadget nennt sie die besten Kopfhörer, die noch besser wurden.",
  "einzigartig": {
   "was_nur_er_kann": "Gemessene Spitzen-Geräuschdämpfung plus 30 h Laufzeit plus LDAC – in einem faltbaren Bügel.",
   "gegenueber": "Bose QuietComfort Ultra (2. Gen.) hält nur rund 24 h und hat kein LDAC; Apple AirPods Max hat kein LDAC und keine 30 h.",
   "beleg": "RTINGS-Test und Vergleich XM6 vs. Bose QCU 2. Gen.; What Hi-Fi (24 h vs. 30 h). LDAC-Aussage: aus_wissen."
  },
  "links": [
   {"shop": "Sony", "url": "https://www.sony.de/headphones/products/wh-1000xm6"},
   amz("Sony WH-1000XM6")
  ]
 },
 "preis_leistung": {
  "produkt": "Soundcore Space Q45",
  "preis_ca_eur": 90,
  "preis_hinweis": "ca., Stand Nov 2026; oft unter 100 € im Angebot (aus_wissen)",
  "warum": "RTINGS' Budget-Empfehlung: im Preisbereich unter 100 $ schnitt im Labor nichts besser ab. Ordentliches ANC, App mit Equalizer, sehr lange Laufzeit.",
  "links": [
   {"shop": "Soundcore", "url": "https://www.soundcore.com/de"},
   amz("Soundcore Space Q45")
  ]
 },
 "geheimtipp": {
  "produkt": "Sennheiser Momentum 4 Wireless",
  "preis_ca_eur": 200,
  "preis_hinweis": "ca., Stand Nov 2026; test.de-Mittelpreis 199 € (Aug 2026), Start 349,90 €",
  "warum": "Für deutlich weniger Geld als die Sony bekommt man doppelt so viel Akku: bis zu 60 Stunden mit ANC – die meisten Konkurrenten schaffen rund 30. Dazu kräftiger, ausgewogener Sennheiser-Klang und guter Tragekomfort.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Der „Dauerläufer“ – einmal pro Woche laden, Klang über ANC-Rekord. (Aus Tests; Reddit nicht direkt gelesen.) Schwächer als Sony/Bose bei der Geräuschunterdrückung und nicht faltbar.",
  "einzigartig": {
   "was_nur_er_kann": "Bis zu 60 Stunden Laufzeit mit eingeschalteter Geräuschunterdrückung.",
   "gegenueber": "Sony WH-1000XM6 (ca. 30 h), Bose QC Ultra (ca. 24 h), AirPods Max (ca. 20 h).",
   "beleg": "hifi.de-Test („ANC-Dauerläufer“, Herstellerangabe 60 h als Rekord), Futurezone (Konkurrenz meist ~30 h), What Hi-Fi (Bose 24 h)."
  },
  "links": [
   {"shop": "Sennheiser", "url": "https://www.sennheiser-hearing.com/de-DE/"},
   amz("Sennheiser Momentum 4 Wireless")
  ]
 },
 "alternativen": [
  {"produkt": "Bose QuietComfort Ultra Headphones (2. Gen.)", "wofuer": "Bequemster Sitz, Tom's Guide sieht das ANC vorn", "preis_ca_eur": None},
  {"produkt": "Sony WH-CH720N", "wofuer": "Leichter Budget-Kopfhörer mit ANC", "preis_ca_eur": 80},
  {"produkt": "Apple AirPods Max", "wofuer": "iPhone-/Mac-Nutzer mit Apple-Komfortfunktionen", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Tragekomfort über Stunden (Gewicht, Anpressdruck, Polster)",
  "Laufzeit mit ANC",
  "Faltbar und mit Etui für die Reise",
  "Kabelbetrieb (Klinke/USB-C), falls der Akku leer ist",
  "Multipoint für Laptop und Handy gleichzeitig"
 ],
 "vermeiden": [
  "Zum UVP kaufen – Sony/Bose sind fast immer 25–30 % reduziert zu haben",
  "Billig-ANC ohne Test: oft nur leichte Bassdämpfung und Rauschen",
  "Für Musikproduktion: Bluetooth-ANC-Kopfhörer ersetzen keine Studio-Kopfhörer (Verzögerung, gefärbter Klang)"
 ],
 "quellen": [
  {"titel": "RTINGS: Sony WH-1000XM6 Review", "url": "https://www.rtings.com/headphones/reviews/sony/wh-1000xm6", "art": "test"},
  {"titel": "RTINGS: XM6 vs Bose QC Ultra (2nd Gen)", "url": "https://www.rtings.com/headphones/tools/compare/bose-quietcomfort-ultra-headphones-2nd-gen-sony-wh-1000xm6/112689/63313", "art": "test"},
  {"titel": "What Hi-Fi: Sony WH-1000XM6 vs Bose QC Ultra", "url": "https://www.whathifi.com/headphones/wireless-headphones/sony-wh-1000xm6-vs-bose-quietcomfort-ultra-headphones-which-are-better", "art": "test"},
  {"titel": "PCGH: WH-1000XM6 für 333 €", "url": "https://www.pcgameshardware.de/Kopfhoerer-Hardware-255599/News/Amazon-und-MediaMarkt-im-Bestpreis-Duell-bei-ausgezeichnetemSonyWH-1000XM6-1548857/", "art": "presse"},
  {"titel": "RTINGS: Best budget noise cancelling headphones", "url": "https://rtings.com/headphones/reviews/best/budget-noise-cancelling-headphones", "art": "test"},
  {"titel": "hifi.de: Sennheiser Momentum 4 Wireless im Test", "url": "https://hifi.de/test/sennheiser-momentum-4-wireless-test-106988", "art": "test"},
  {"titel": "Stiftung Warentest: Bluetooth-Kopfhörer (Momentum 4)", "url": "https://www.test.de/Bluetooth-Kopfhoerer-Test-4378783-detail/CT-113!IC21776-0141-00/", "art": "test"},
  {"titel": "Engadget: Sony WH-1000XM6 review", "url": "https://engadget.com/audio/headphones/sony-wh-1000xm6-review-the-best-headphones-just-keep-on-getting-better-160058170.html", "art": "test"}
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "2027-05 (Sony XM-Zyklus, möglicher Momentum-5-Bügelkopfhörer)"
})

# 7 Tablet
K.append({
 "id": "tablet",
 "name": "Tablets",
 "warum_wichtig": "Zum Lesen, Noten und Musik-Apps, Filmen und Lernen – ein gutes Tablet ersetzt für viele den Laptop auf dem Sofa.",
 "gral": {
  "produkt": "Apple iPad Air 11\" (M4, 2026)",
  "hersteller": "Apple",
  "preis_ca_eur": 590,
  "preis_hinweis": "ca., Stand Nov 2026; UVP 649 € (128 GB, WLAN), Amazon zuletzt 576 €; Magic Keyboard kostet extra 329 €",
  "warum": "M4-Chip mit 12 GB Arbeitsspeicher (vorher 8 GB) im dünnen Gehäuse, Apple-Pencil-Pro-Unterstützung und viele Jahre Updates. testit.de: Note 1,5, „bestes Gesamtpaket für die meisten“.",
  "einzigartig": {
   "was_nur_er_kann": "Läuft mit dem größten Ökosystem für Musik- und Kreativ-Apps: Logic Pro für iPad, GarageBand und AUv3-Plugins, die man wie im Studio verketten kann – mit sehr geringer Audio-Latenz.",
   "gegenueber": "Android-Tablets (Xiaomi Pad 9, Galaxy Tab S10/S11, OnePlus Pad 3) haben kein Logic/GarageBand und kein vergleichbares Plugin-System.",
   "beleg": "Testit/Macwelt-Test zum iPad Air M4 (Chip, RAM, Preis); Musik-App-Vorteil: aus_wissen."
  },
  "links": [
   {"shop": "Apple", "url": "https://www.apple.com/de/ipad-air/"},
   amz("iPad Air M4 11")
  ]
 },
 "preis_leistung": {
  "produkt": "Apple iPad (A16, 11. Generation)",
  "preis_ca_eur": 330,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen, im Handel oft unter UVP)",
  "warum": "Computerwoche nennt es den Preis-Tipp unter den iPads: dieselben Apps, lange Updates, für Schule, Lesen, Filme und einfache Musik-Apps völlig ausreichend. Abstriche: 60-Hz-Display, kein Pro-Stift-Support.",
  "links": [
   {"shop": "Apple", "url": "https://www.apple.com/de/ipad/"},
   amz("iPad A16 11")
  ]
 },
 "geheimtipp": {
  "produkt": "Xiaomi Pad 9",
  "preis_ca_eur": 470,
  "preis_hinweis": "ca., Stand Nov 2026; Notebookcheck: Einstieg 467 €",
  "warum": "Unter dem Preis des iPad Air bekommt man ein deutlich besseres Display als beim Basis-iPad: 144 Hz ohne PWM-Flimmern und gemessene 802 cd/m² (iPad 11: 547 cd/m²), dazu Snapdragon 8s Gen 4, 12 GB RAM und WLAN 7. Notebookcheck: „Preis-Leistungs-König ist zurück – das beste Tablet unter 500 Euro“.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Xiaomi-Tablets sind die Preis-Leistungs-Könige unter Android – viel Display und Leistung fürs Geld; man lebt dafür mit kürzerer Update-Politik. (Aus Tests; Reddit nicht direkt gelesen.)",
  "einzigartig": {
   "was_nur_er_kann": "144-Hz-Display ohne PWM mit über 800 cd/m² unter 500 €.",
   "gegenueber": "iPad (A16) mit 60 Hz und rund 550 cd/m²; Galaxy Tab S10 FE mit 90 Hz.",
   "beleg": "Notebookcheck-Test Xiaomi Pad 9 (Messwerte Helligkeit, PWM, Preis 467 €). Tab-S10-FE-Wert: aus_wissen."
  },
  "links": [
   {"shop": "Xiaomi", "url": "https://www.mi.com/de/"},
   amz("Xiaomi Pad 9")
  ]
 },
 "alternativen": [
  {"produkt": "OnePlus Pad 3", "wofuer": "Großes 13-Zoll-Film- und Spiele-Tablet ab rund 400 €", "preis_ca_eur": 400},
  {"produkt": "Samsung Galaxy Tab S10 FE", "wofuer": "Stift im Karton, wasserfest, lange Samsung-Updates", "preis_ca_eur": None},
  {"produkt": "Xiaomi Pad 9 Pro (Import)", "wofuer": "12,5 Zoll, 11.000 mAh, matte Display-Option – bisher nur Import ab ca. 557 €", "preis_ca_eur": 557},
  {"produkt": "Apple iPad mini", "wofuer": "Klein für Noten am Notenständer und unterwegs", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "System passend zu Handy und Apps (Musik-Apps: iPad klar vorn)",
  "Display: Bildwiederholrate, Helligkeit, PWM-Flimmern",
  "Update-Dauer (Apple sehr lang, Samsung lang, Xiaomi kürzer)",
  "Speicher: 128 GB Minimum, nicht erweiterbar beim iPad",
  "Zubehörpreise (Stift, Tastatur) gleich mitrechnen"
 ],
 "vermeiden": [
  "Billig-Tablets unter 150 € mit schwachem Chip für mehr als Videos",
  "iPad mit 64 GB (falls noch im Abverkauf) – schnell voll",
  "Teures Tastatur-Cover kaufen, wenn ein Laptop eigentlich besser passt"
 ],
 "quellen": [
  {"titel": "Macwelt: iPad Air M4 im Test", "url": "https://www.macwelt.de/article/3084762/ipad-air-m4-test.html", "art": "test"},
  {"titel": "Notebookcheck-Test Apple iPad Air 11 (2026)", "url": "https://www.notebookcheck.com/Test-Apple-iPad-Air-11-2026-Schlankes-Tablet-mit-der-Power-des-Apple-M4.1248713.0.html", "art": "test"},
  {"titel": "Macwelt: iPad Air 11 M4 Bestpreis", "url": "https://www.macwelt.de/article/3109020/apple-ipad-air-11-m4-576-euro-bestpreis-amazon.html", "art": "presse"},
  {"titel": "testit.de: Tablet-Test 2026", "url": "https://www.testit.de/artikel/tablet-test.html", "art": "test"},
  {"titel": "Computerwoche: Die besten Tablets im Test", "url": "https://www.computerwoche.de/article/4233417/die-besten-tablets-im-test-so-finden-sie-das-perfekte-modell-fur-sich.html", "art": "test"},
  {"titel": "Notebookcheck-Test Xiaomi Pad 9", "url": "https://www.notebookcheck.com/Preis-Leistungs-Koenig-ist-zurueck-Das-beste-Tablet-unter-500-Euro-Test-Xiaomi-Pad-9.1426755.0.html", "art": "test"},
  {"titel": "Notebookcheck-Test Xiaomi Pad 9 Pro", "url": "https://www.notebookcheck.com/Endgegner-fuers-iPad-Air-zum-Schnaeppchen-Preis-Test-Xiaomi-Pad-9-Pro.1438699.0.html", "art": "test"},
  {"titel": "Vodafone: Beste Android-Tablets 2026", "url": "https://www.vodafone.de/featured/smartphones-tablets/samsung/die-besten-tablets-fuer-android-nutzer/", "art": "presse"},
  {"titel": "Stiftung Warentest: Tablets im Test", "url": "https://www.test.de/Tablets-Es-muss-kein-iPad-sein-4469683-0/", "art": "test"}
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "2027-03 (iPad-Air-/iPad-Nachfolger, Xiaomi Pad 9 Pro EU-Start)"
})

# 8 Laptop
K.append({
 "id": "laptop-musik-alltag",
 "name": "Laptops für Musik und Alltag",
 "warum_wichtig": "Für Musikproduktion zählen Stille, stabile Audio-Treiber und Akku – ein falscher Laptop knackt, rauscht oder lärmt bei der Aufnahme.",
 "gral": {
  "produkt": "Apple MacBook Air 13\" (aktuelle M-Generation, 16 GB RAM)",
  "hersteller": "Apple",
  "preis_ca_eur": 1000,
  "preis_hinweis": "ca., Stand Nov 2026; Einstieg mit 16 GB/256 GB im Handel meist um 950–1.100 € (aus_wissen, Generation und Preis vor Kauf prüfen)",
  "warum": "Lautlos, weil ohne Lüfter, dazu 15–18 Stunden Akku und Leistung, die für Projekte mit vielen Spuren und Plugins reicht. macOS bringt Core Audio mit: Audio-Interfaces laufen meist ohne Extra-Treiber mit niedriger Latenz. Logic Pro gibt es einmalig für rund 230 €.",
  "einzigartig": {
   "was_nur_er_kann": "Volle Leistung für Musikproduktion völlig lautlos – kein Lüfter, der in Gesangs- oder Akustikaufnahmen rauscht.",
   "gegenueber": "Vergleichbar schnelle Windows-Laptops (Dell XPS, Surface Laptop, Zenbook) haben Lüfter; Windows braucht für niedrige Latenz meist ASIO-Treiber, auf ARM-Windows fehlen manchen Interfaces noch Treiber.",
   "beleg": "aus_wissen (Apple-Datenblätter: lüfterloses Design seit M1; Core Audio class-compliant). In dieser Runde nicht neu recherchiert."
  },
  "links": [
   {"shop": "Apple", "url": "https://www.apple.com/de/macbook-air/"},
   amz("MacBook Air 16GB")
  ]
 },
 "preis_leistung": {
  "produkt": "MacBook Air M2/M3 (generalüberholt oder Abverkauf, mind. 16 GB)",
  "preis_ca_eur": 750,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; Apple Refurbished Store oder seriöse Händler mit Garantie)",
  "warum": "Für Musik und Alltag kaum langsamer als das aktuelle Modell, ebenfalls lüfterlos und mit sehr gutem Akku. Wichtig sind 16 GB Arbeitsspeicher, weil RAM nicht nachrüstbar ist.",
  "links": [
   {"shop": "Apple (Refurbished)", "url": "https://www.apple.com/de/shop/refurbished/mac"},
   amz("MacBook Air M3 16GB")
  ]
 },
 "geheimtipp": {
  "produkt": "Generalüberholter Lenovo ThinkPad (T14/T14s/X13, 2–3 Jahre alt)",
  "preis_ca_eur": 450,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; bei Refurbish-Händlern mit 12–36 Monaten Garantie)",
  "warum": "Für den Preis eines Billig-Laptops bekommt man ein ehemaliges Firmengerät: sehr gute Tastatur, robustes Gehäuse, Ersatzteile über Jahre, oft tauschbare SSD und teils RAM. Für Windows-DAWs (Ableton, Reaper, FL Studio) und Büro ein ehrliches Arbeitstier.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Ein gebrauchtes ThinkPad schlägt jeden neuen 500-€-Laptop – bessere Tastatur, besseres Gehäuse, ewig reparierbar. (Bekannter Forenkonsens aus Wissen; Reddit in dieser Runde nicht direkt gelesen.)",
  "einzigartig": {
   "was_nur_er_kann": "TrackPoint (roter Knopf in der Tastatur) und Business-Qualität mit langer Ersatzteilversorgung zum Gebrauchtpreis.",
   "gegenueber": "Neue Einsteiger-Laptops von Acer, HP oder Lenovo IdeaPad haben Plastikgehäuse, oft verlöteten RAM und kaum Ersatzteile.",
   "beleg": "aus_wissen"
  },
  "links": [
   {"shop": "Lenovo", "url": "https://www.lenovo.com/de/de/thinkpad/"},
   amz("ThinkPad T14 generalüberholt")
  ]
 },
 "alternativen": [
  {"produkt": "Apple MacBook Pro 14 (Basismodell)", "wofuer": "Große Projekte, besseres Display, HDMI und SD-Slot – mit leisem Lüfter", "preis_ca_eur": None},
  {"produkt": "Framework Laptop 13", "wofuer": "Komplett reparier- und aufrüstbar, Anschlüsse als Steckmodule", "preis_ca_eur": None},
  {"produkt": "Apple Mac mini", "wofuer": "Wenn kein Akku nötig ist: viel Mac-Leistung für wenig Geld (Monitor nötig)", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Mindestens 16 GB RAM (beim Mac nicht nachrüstbar)",
  "SSD ab 512 GB, wenn Sample-Bibliotheken drauf sollen – oder externe SSD einplanen",
  "Lüftergeräusch unter Last (für Aufnahmen entscheidend)",
  "Audio-Latenz/Treiber: beim Windows-Laptop ASIO-Treiber des Interfaces und DPC-Latenz prüfen",
  "Genug USB-C/Thunderbolt-Anschlüsse für Interface, Controller und SSD"
 ],
 "vermeiden": [
  "Mac mit 8 GB RAM für Musikproduktion",
  "Gaming-Laptops für Aufnahmen – laute Lüfter, schwerer Akku",
  "Windows-on-ARM-Laptop kaufen, bevor geklärt ist, ob das eigene Audio-Interface ARM-Treiber hat",
  "Gebrauchtgeräte ohne Garantie von Privat ohne Akku-Zustandsangabe"
 ],
 "quellen": [
  {"titel": "Apple: MacBook Air (Produktseite)", "url": "https://www.apple.com/de/macbook-air/", "art": "hersteller"},
  {"titel": "Apple: Logic Pro", "url": "https://www.apple.com/de/logic-pro/", "art": "hersteller"},
  {"titel": "Framework: Laptop 13 mit AMD Ryzen AI 300", "url": "https://frame.work/blog/introducing-the-framework-laptop-13-powered-by-amd-ryzen-ai-300-series", "art": "hersteller"},
  {"titel": "Lenovo: ThinkPad-Reihe", "url": "https://www.lenovo.com/de/de/thinkpad/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-03 (neue MacBook-Air-Generation; Preise und Generation in dieser Runde nicht geprüft)"
})

# 9 E-Reader
K.append({
 "id": "e-reader",
 "name": "E-Reader",
 "warum_wichtig": "Lesen ohne müde Augen und ohne Ablenkung – mit Akku für Wochen.",
 "gral": {
  "produkt": "Kobo Libra Colour",
  "hersteller": "Rakuten Kobo",
  "preis_ca_eur": 230,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "7-Zoll-Farb-E-Ink, echte Blättertasten, wasserdicht und offen für EPUB-Bücher aus fast jedem Shop. Mit dem Kobo-Stift kann man in Büchern markieren und handschriftliche Notizen machen.",
  "einzigartig": {
   "was_nur_er_kann": "Blättertasten, Farbe und Stift-Notizen in einem handlichen 7-Zoll-Gerät.",
   "gegenueber": "Kindle Paperwhite und Kindle Colorsoft haben keine Blättertasten und keine Stift-Funktion; Stift gibt es bei Amazon nur im großen Kindle Scribe.",
   "beleg": "aus_wissen (Kobo-Produktangaben)."
  },
  "links": [
   {"shop": "Kobo", "url": "https://www.kobo.com/de/de"},
   amz("Kobo Libra Colour")
  ]
 },
 "preis_leistung": {
  "produkt": "Amazon Kindle Paperwhite (2026)",
  "preis_ca_eur": 210,
  "preis_hinweis": "ca., Stand Nov 2026; 209,99 € (mit Werbung), ohne Werbung Aufpreis; Amazon-Rabatte häufig",
  "warum": "Am 01.10.2026 neu aufgelegt (flache Front, dünneres Gehäuse). Schnell, wasserdicht, riesige Buchauswahl, Bücher per WLAN in Sekunden. Für Kindle-Unlimited- und Audible-Nutzer die bequemste Wahl.",
  "links": [
   amz("Kindle Paperwhite 2026")
  ]
 },
 "geheimtipp": {
  "produkt": "tolino shine 5",
  "preis_ca_eur": 150,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "Günstiger als Paperwhite und Libra Colour, hat trotzdem Blättertasten und – das Entscheidende in Deutschland – die Onleihe direkt eingebaut: E-Books aus der Stadtbücherei kostenlos ausleihen, ohne Computer. Für einen Büchereiausweis (meist 10–20 € im Jahr) liest man so fast unbegrenzt.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Wer viel liest und einen Büchereiausweis hat, spart mit tolino und Onleihe in einem Jahr mehr, als der Reader kostet. (Aus Wissen; Foren nicht direkt gelesen.)",
  "einzigartig": {
   "was_nur_er_kann": "Onleihe der deutschen Stadtbibliotheken direkt auf dem Gerät.",
   "gegenueber": "Amazon Kindle unterstützt die Onleihe in Deutschland nicht; bei Kobo geht es nur über Umwege.",
   "beleg": "aus_wissen (Onleihe-Kompatibilitätsliste der Bibliotheken nennt tolino; Kindle nicht unterstützt)."
  },
  "links": [
   {"shop": "tolino", "url": "https://mytolino.com/"},
   amz("tolino shine 5")
  ]
 },
 "alternativen": [
  {"produkt": "Kindle Colorsoft (2026)", "wofuer": "Farb-Kindle für Comics, Kochbücher, Markierungen", "preis_ca_eur": 300},
  {"produkt": "Kindle Scribe", "wofuer": "Großer 10-Zoll-Reader zum Schreiben und für PDFs/Noten", "preis_ca_eur": None},
  {"produkt": "Kobo Clara BW", "wofuer": "Kleiner, günstiger Kobo mit EPUB", "preis_ca_eur": None},
  {"produkt": "Boox Palma", "wofuer": "Handy-großer E-Ink mit Android und eigenen Apps", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Bücher-Ökosystem: Amazon (Kindle-Format) oder offen (EPUB, tolino/Kobo)",
  "Onleihe gewünscht? Dann tolino (oder Kobo mit Umweg), nicht Kindle",
  "Blättertasten, Bildschirmgröße (6 vs. 7 Zoll), warmes Licht",
  "Wasserschutz für Badewanne und Strand",
  "Bei Kindle: Version mit oder ohne Werbung"
 ],
 "vermeiden": [
  "Kindle kaufen, wenn man die Onleihe nutzen will",
  "Farb-E-Ink nur für Romane – kostet mehr und ist bei Schwarzweiß etwas dunkler",
  "Uralte Gebrauchtgeräte ohne USB-C und ohne Updates"
 ],
 "quellen": [
  {"titel": "Amazon: Neue Kindle-, Scribe- und Paperwhite-Reihe", "url": "https://aboutamazon.com/news/devices/new-kindle-color-scribe-paperwhite-entry", "art": "hersteller"},
  {"titel": "Kobo Deutschland", "url": "https://www.kobo.com/de/de", "art": "hersteller"},
  {"titel": "tolino (Hersteller)", "url": "https://mytolino.com/", "art": "hersteller"},
  {"titel": "Onleihe: Geräte und Hilfe", "url": "https://www.onleihe.de/", "art": "hersteller"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (neue Kobo-/tolino-Generation; Preise Kobo/tolino in dieser Runde nicht geprüft)"
})

# 10 Smart Home
K.append({
 "id": "smart-home-einstieg",
 "name": "Smart-Home-Einstieg",
 "warum_wichtig": "Licht, Heizung und Steckdosen automatisch steuern – wer falsch einsteigt, landet bei fünf Apps und Geräten, die nicht zusammenpassen.",
 "gral": {
  "produkt": "Home Assistant Green",
  "hersteller": "Nabu Casa (Home Assistant)",
  "preis_ca_eur": 120,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen); für Zigbee/Thread zusätzlich ein Funk-Stick (Home Assistant Connect) nötig",
  "warum": "Ein kleiner, fertiger Rechner mit vorinstalliertem Home Assistant: Steckt man ihn ins Netzwerk, findet er Geräte von Philips Hue, IKEA, Shelly, tado, Sonos und Tausenden anderen Marken. Alles läuft lokal zu Hause, ohne Cloud-Zwang und ohne Abo.",
  "einzigartig": {
   "was_nur_er_kann": "Geräte fast aller Marken in einer App und in gemeinsamen Automationen – lokal, quelloffen, ohne Herstellerbindung.",
   "gegenueber": "Hersteller-Zentralen (Philips Hue Bridge, IKEA Dirigera, Amazon Echo, Google Nest) steuern vor allem eigene oder Matter-Geräte und hängen oft an der Cloud.",
   "beleg": "aus_wissen (Home-Assistant-Projektseite: über 2.000 Integrationen)."
  },
  "links": [
   {"shop": "Home Assistant", "url": "https://www.home-assistant.io/green/"},
   amz("Home Assistant Green")
  ]
 },
 "preis_leistung": {
  "produkt": "IKEA Dirigera Hub mit IKEA-Lampen und -Sensoren",
  "preis_ca_eur": 70,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen); Lampen und Sensoren meist 5–20 €",
  "warum": "Der günstigste Weg zu Licht und Sensoren, die einfach funktionieren: Die IKEA-Zentrale ist zugleich Matter-Bridge und Thread-Router, sodass IKEA-Geräte auch mit Apple Home, Google Home, Alexa oder später Home Assistant zusammenarbeiten.",
  "links": [
   {"shop": "IKEA", "url": "https://www.ikea.com/de/de/"},
   amz("IKEA Dirigera")
  ]
 },
 "geheimtipp": {
  "produkt": "Shelly Unterputz-Relais (Gen 3/Gen 4) und Shelly Plug",
  "preis_ca_eur": 20,
  "preis_hinweis": "ca., Stand Nov 2026 pro Stück (aus_wissen)",
  "warum": "Statt jede Lampe zu tauschen, macht ein Shelly den vorhandenen Lichtschalter smart: Er sitzt in der Unterputzdose hinter dem Schalter, der normale Schalter funktioniert weiter. Jedes Gerät hat eine eigene Weboberfläche und funktioniert ohne Zentrale und ohne Cloud.",
  "worauf_die_leute_schwoeren": "Sinngemäß: Shelly ist der Liebling der Home-Assistant-Gemeinde – billig, lokal, zuverlässig, und die vorhandenen Schalter bleiben. (Aus Wissen; Foren nicht direkt gelesen.)",
  "einzigartig": {
   "was_nur_er_kann": "Bestehende Wandschalter und Deckenlampen smart machen, ohne neue Leuchtmittel und ohne Zentrale.",
   "gegenueber": "Philips Hue und IKEA brauchen smarte Lampen und meist eine Zentrale; wird der normale Schalter ausgeschaltet, sind sie offline.",
   "beleg": "aus_wissen"
  },
  "links": [
   {"shop": "Shelly", "url": "https://www.shelly.com/"},
   amz("Shelly 1PM Gen3")
  ]
 },
 "alternativen": [
  {"produkt": "Philips Hue (Bridge + Lampen)", "wofuer": "Beste Licht-App und Farbqualität, dafür teuer", "preis_ca_eur": None},
  {"produkt": "Homematic IP", "wofuer": "Heizkörperthermostate; lag bei Stiftung Warentest (2023) vorn", "preis_ca_eur": None},
  {"produkt": "tado X", "wofuer": "Heizung mit Matter/Thread, einige Komfortfunktionen nur im Abo", "preis_ca_eur": None},
  {"produkt": "Apple HomePod mini / Apple TV", "wofuer": "Zentrale für Apple-Home-Nutzer (Matter/Thread)", "preis_ca_eur": None}
 ],
 "worauf_achten": [
  "Matter-Unterstützung, damit Geräte markenübergreifend zusammenarbeiten",
  "Funkstandard: WLAN (einfach), Zigbee/Thread (stromsparend, braucht Zentrale)",
  "Funktioniert es lokal ohne Internet und ohne Abo?",
  "Klein anfangen: ein Raum, ein System, dann erweitern",
  "Bei Mietwohnung: Lösungen ohne Umbau (Stecker, Lampen) wählen"
 ],
 "vermeiden": [
  "No-Name-WLAN-Steckdosen mit Cloud-Zwang – fallen aus, wenn der Hersteller den Server abschaltet",
  "Für jede Marke eine eigene App und Zentrale sammeln",
  "Arbeiten an 230 V in der Unterputzdose selbst machen – in Deutschland gehört das in die Hand einer Elektrofachkraft"
 ],
 "quellen": [
  {"titel": "Home Assistant Green (Projektseite)", "url": "https://www.home-assistant.io/green/", "art": "hersteller"},
  {"titel": "Shelly (Hersteller)", "url": "https://www.shelly.com/", "art": "hersteller"},
  {"titel": "IKEA Smart Home", "url": "https://www.ikea.com/de/de/", "art": "hersteller"},
  {"titel": "nextpit: tado X im Test", "url": "https://www.nextpit.de/tests/tado-x-test", "art": "test"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-03 (Matter-Geräte, IKEA- und Hue-Neuheiten; Preise in dieser Runde nicht geprüft)"
})

DATEN = {
 "bereich": "Technik-Alltag",
 "stand": "Nov 2026",
 "hinweise": [
  "Preise sind ca.-Werte, Stand Nov 2026; 2026 schwanken sie wegen der Speicherkrise stärker als üblich (UVP oft erhöht, Händler günstiger).",
  "Links ohne Affiliate: Herstellerseite und Amazon.de-Suche.",
  "Recherche über Websuche (Fachpresse, Stiftung Warentest, RTINGS, SoundGuys, Notebookcheck). Reddit-Threads waren in dieser Runde nicht direkt abrufbar; Feld worauf_die_leute_schwoeren gibt den Konsens sinngemäß aus Tests/Wissen wieder.",
  "Laptops, E-Reader und Smart Home sind überwiegend aus Wissen (sicherheit: aus_wissen/teilweise), weil das Suchbudget dieser Runde aufgebraucht war – dort zuerst neu prüfen.",
  "Bilder weggelassen: keine frei lizenzierten Wikimedia-Bilder mit geprüftem Urheber/Lizenz gefunden."
 ],
 "kategorien": K
}

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(DATEN, f, ensure_ascii=False, indent=1)
print(ZIEL, len(K), "Kategorien")
