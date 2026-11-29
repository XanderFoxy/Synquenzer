# Erzeugt daten/erotik-ab18.json (Heiliger Gral, Bereich Erotik, nur fuer Erwachsene)
import json, os

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "daten", "erotik-ab18.json")

def L(shop, url):
    return {"shop": shop, "url": url}

def Q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}

# Gemeinsame Quellen
WT_TOYS = Q("Stiftung Warentest: Sextoys im Test (test 11/2025, 19 Produkte)", "https://www.test.de/sextoys-sexspielzeug-im-test-5428416-0/", "Testmagazin")
WT_DATEN = Q("Stiftung Warentest Pressemitteilung: Sextoys – bei sensiblen Daten hört der Spaß auf", "https://www.test.de/presse/pressemitteilungen/Sextoys-Bei-sensiblen-Daten-hoert-der-Spass-auf-6254764-0/", "Testmagazin")
WT_2019 = Q("Stiftung Warentest Pressemitteilung 2019: Schadstoffe in Sexspielzeug – 5 von 18 stark belastet", "https://www.test.de/presse/pressemitteilungen/Schadstoffe-in-Sexspielzeug-5-von-18-stark-belastet-5432256-0/", "Testmagazin")
NW = Q("NW: Test – nur 7 von 19 Sextoys sind bedenkenlos nutzbar (Bericht über Warentest 11/2025)", "https://www.nw.de/gesundheit/24197700_Test-Nur-7-von-19-Sextoys-sind-bedenkenlos-nutzbar.html", "Presse")
KURIER = Q("Berliner Kurier: Wenn der Dildo zum Spion wird – Warentest warnt", "https://www.berliner-kurier.de/news/wenn-der-dildo-zum-spion-wird-warentest-warnt-nach-sexspielzeug-check-li.10002761", "Presse")
TESTACHATS = Q("Test-Achats (Belgien, Partnertest): Votre sextoy est-il sans danger ?", "https://www.test-achats.be/sante/sante-au-quotidien/bien-etre/news/test-sextoys", "Testmagazin")
VKI = Q("vienna.at: VKI-Test – diese Sextoys gefährden Gesundheit und Privatsphäre", "https://www.vienna.at/vki-test-diese-sextoys-gefaehrden-deine-gesundheit-und-privatsphaere/9936719", "Presse")
OT_GEL = Q("Öko-Test 10/2026: Gleitgel-Test – unbedenkliches Vergnügen möglich, aber nicht immer (24 wasserbasierte Gele)", "https://www.oekotest.de/gesundheit-medikamente/gleitgel-test-unbedenkliches-vergnuegen-moeglich-aber-nicht-immer_601822_1.html", "Testmagazin")
HB_GEL = Q("Handelsblatt: Gleitgele im Öko-Test – teuer flutscht nicht immer am besten", "https://www.handelsblatt.com/technik/medizin/liebeshelfer-unter-der-lupe-gleitgele-im-oeko-test-teuer-flutscht-nicht-immer-am-besten/100255652.html", "Presse")
HD24_GEL = Q("Heidelberg24: Öko-Test Gleitgel – diese drei Produkte fallen durch", "https://www.heidelberg24.de/verbraucher/einkauf-test/oeko-test-gleitgel-testbericht-warentest-vermeiden-94523634.html", "Presse")
WHO = Q("WHO Prequalification: Advisory Note Gleitmittel (Osmolalität, pH)", "https://extranet.who.int/prequal/node/31776", "Behörde/Norm")
PMC = Q("Studie: Characterization of Commercially Available Vaginal Lubricants – A Safety Perspective", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4190534", "Studie")
OT_KOND = Q("Öko-Test: Kondome im Test – diese Präservative halten dicht", "https://www.oekotest.de/gesundheit-medikamente/kondome-im-test-diese-praservative-halten-dicht_94091_1.html", "Testmagazin")
WT_KOND = Q("Stiftung Warentest: Kondome – so sicher wie nie (älterer Test)", "https://www.test.de/Kondome-So-sicher-wie-nie-1193915-0/", "Testmagazin")
WT_KOND2 = Q("Stiftung Warentest Pressemitteilung: Kondome – alle sicher und gut", "https://www.test.de/presse/pressemitteilungen/Kondome-Alle-sicher-und-gut-1767009-0/", "Testmagazin")
SRF = Q("SRF Kassensturz: Kondome im Test – drei geben krebsverdächtige Stoffe ab", "https://www.srf.ch/sendungen/kassensturz-espresso/tests/testsieger-kondome-im-test-drei-geben-krebsverdaechtige-stoffe-ab", "Testmagazin")
AOK = Q("AOK: Kondomgröße berechnen – so finden Sie das passende Kondom", "https://www.aok.de/pk/magazin/familie/verhuetung/kondomgroesse-berechnen-so-finden-sie-das-passende-kondom/", "Fachratgeber")
DM_KOND = Q("dm: Die passende Kondomgröße (Nennbreite nach ISO 4074)", "https://www.dm.de/tipps-und-trends/intimhygiene/verhuetung/kondomgroessen-144384", "Händler-Ratgeber")
DM_REIN = Q("dm: Sextoys richtig reinigen", "https://www.dm.de/tipps-und-trends/haushaltstipps/putztipps/sextoys-reinigen-2063688", "Händler-Ratgeber")
AU = Q("Apotheken Umschau: Sexspielzeuge und Gesundheit – wie Sie Sextoys richtig verwenden", "https://www.apotheken-umschau.de/gesund-bleiben/sex/sexspielzeuge-und-gesundheit-wie-sie-sextoys-richtig-verwenden-1423945.html", "Fachpresse")
REACH = Q("TÜV SÜD: EU REACH Anhang XVII – Ausweitung der Phthalat-Beschränkung (VO 2018/2005)", "https://www.tuvsud.com/en-us/e-ssentials-newsletter/consumer-products-and-retail-essentials/e-ssentials-23-2018/eu-reach-annex-xvii-amendment-of-phthalate-restriction-published", "Behörde/Norm")
REACH_TXT = Q("Verordnung (EU) 2018/2005, Anhang (Text)", "https://legislation.gov.uk/eur/2018/2005/annex?view=plain", "Behörde/Norm")
MEL_FLIP = Q("MEL Magazine: Tenga Flip Zero EV – Review", "https://melmagazine.com/en-us/story/tenga-flip-zero-ev-stroker-review", "Fachpresse")
INSIDEHOOK = Q("InsideHook: The 7 Best Strokers for Men", "https://www.insidehook.com/sex-and-dating/best-strokers-men", "Fachpresse")
T3_POW = Q("T3: Arcwave Pow – Review", "https://www.t3.com/reviews/arcwave-pow", "Fachpresse")
GREATIST = Q("Greatist: Best male sex toys (Reddit-Erwähnungen Tenga)", "https://greatist.com/discover/best-male-sex-toys", "Fachpresse")
VICE_W = Q("VICE: Best sex toys for women (Reddit-Echo zum Satisfyer Pro 2)", "https://www.vice.com/en/via/best-sex-toys-for-women/", "Fachpresse")
ROMPER = Q("Romper: Best clit-sucking toys & vibrators (Leser-/Kommentar-Umfrage)", "https://www.romper.com/life/best-clit-sucking-sex-toys-vibrators", "Fachpresse")
REVIEWED = Q("Reviewed: Best vibrators tested (Magic Wand Rechargeable)", "https://reviewed.com/health/best-right-now/best-vibrators-tested", "Fachpresse")
WUNDERWEIB = Q("Wunderweib: Womanizer vs. Satisfyer – welches Toy ist besser?", "https://www.wunderweib.de/womanizer-und-satisfyer-pro-im-test-welches-sextoy-ist-besser-97906.html", "Presse")
REDDIT = Q("Reddit r/sextoys (Community; Konsens hier meist indirekt über Presseberichte erfasst)", "https://www.reddit.com/r/sextoys/", "Community")
FUNFAC = Q("Wikipedia: Fun Factory (company) – Marke 2024 verkauft", "https://en.wikipedia.org/wiki/Fun_Factory_(company)", "Nachschlagewerk")
TRUSTED = Q("Trusted Shops: Online-Shops der Kategorie Erotik (Filter: Gütesiegel + Käuferschutz)", "https://www.trustedshops.de/shops/erotik/", "Verzeichnis")

kategorien = []

# 1 Masturbatoren fuer Maenner
kategorien.append({
    "id": "masturbatoren-maenner",
    "name": "Masturbatoren für Männer",
    "warum_wichtig": "Die Unterschiede liegen weniger im Preis als im Material (Silikon oder poröses TPE), in der Reinigbarkeit und in der Passform. Billige Sleeves ohne Materialangabe sind oft porös und können belastet sein. Im Warentest-Partnertest fiel ausgerechnet ein Markenklassiker durch bedenkliche Stoffe auf.",
    "gral": {
        "produkt": "Tenga Flip Zero (wiederverwendbar, auch als Strong Edition)",
        "hersteller": "Tenga (Japan)",
        "preis_ca_eur": 120,
        "warum": "Das Gehäuse lässt sich aufklappen. Dadurch lässt sich das Innenteil komplett reinigen und trocknen, bei Sleeves der größte Hygienevorteil. In Fachpresse und Community wird er seit Jahren als bester manueller Premium-Masturbator genannt. Für mehr Druck gibt es die Strong Edition.",
        "links": [
            L("Saturn (Händler: OH MY! FANTASY)", "https://www.saturn.de/de/product/_tenga-flip-zero-masturbator-masturbatoren-82470254.html"),
            L("Galaxus", "https://www.galaxus.de/en/s17/product/tenga-flip-zero-masturbators-8284289")
        ]
    },
    "preis_leistung": {
        "produkt": "Durex play Slide & Ride (Masturbator Sleeve)",
        "hersteller": "Durex (Reckitt)",
        "preis_ca_eur": 20,
        "warum": "Bester Masturbator im Sicherheits- und Schadstofftest der Stiftung Warentest (test 11/2025, Note 1,6). Gibt es in der Drogerie, ohne Vibration, etwa 10,5 cm lang. Die Preise schwanken: bei dm zuletzt 17,95 € (vorher 24,95 €), bei Rossmann 29,99 €.",
        "links": [
            L("dm", "https://www.dm.de/p/d/1427108/durex-masturbator-sleeve"),
            L("Rossmann", "https://www.rossmann.de/de/gesundheit-durex-masturbation-sleeve/p/4002448191094")
        ]
    },
    "geheimtipp": {
        "produkt": "Arcwave Voy (kompakter Stroker mit einstellbarer Enge)",
        "preis_ca_eur": 85,
        "warum": "Das Innenteil ist aus Silikon statt aus porösem TPE. Über das „Tightness Adjustment System“ lässt sich die Enge in 8 Stufen einstellen. Es gibt keinen Akku und keine Elektronik, die kaputtgehen kann, und die belüfteten Kappen helfen beim Trocknen. Bei Geizhals liegt er bei etwa 75–99 €.",
        "worauf_die_leute_schwoeren": "Er passt sich an, statt nur eine Einheitsgröße zu bieten. Silikon riecht nicht, hält länger als TPE-Sleeves und ist schnell gereinigt.",
        "links": [L("Geizhals (Preisvergleich)", "https://geizhals.de/arcwave-voy-a2871885.html")]
    },
    "alternativen": [
        {"produkt": "Arcwave Ion", "preis_ca_eur": 190, "fuer_wen": "Für Technikfans: Luftdruck-Stimulation („Pleatwave“), freihändig nutzbar. Die Meinungen gehen auseinander, manche sind begeistert, anderen ist er zu speziell. Ein Nachfolger „Ion 2“ ist bei Händlern gelistet.", "links": [L("Geizhals", "https://geizhals.de/arcwave-ion-a2452233.html")]},
        {"produkt": "Tenga Flip Zero Electronic Vibration", "preis_ca_eur": 219, "fuer_wen": "Wie der Gral, aber mit Vibration und Ladeständer, der zugleich als Trockenständer dient. Sehr Großen ist er laut Reviews teils zu eng.", "links": [L("Shop Apotheke", "https://www.shop-apotheke.com/arzneimittel/upmAPLUFH/tenga-flip-zero-electronic.htm")]},
        {"produkt": "Fleshlight (z. B. Quickshot oder Klassiker)", "preis_ca_eur": 70, "preis_hinweis": "grob geschätzt, je nach Modell ca. 35–90 €", "fuer_wen": "Der bekannte Klassiker mit großer Auswahl. Der Sleeve ist aus TPE und deshalb pflegeintensiv. Im belgischen Partnertest (Test-Achats) war Fleshlight der einzige Masturbator mit potenziell bedenklichen Stoffen. Vor dem Kauf den aktuellen Stand prüfen."},
        {"produkt": "Tenga Egg / Tenga Original Vacuum Cup", "preis_ca_eur": 10, "preis_hinweis": "grob geschätzt, ca. 7–12 €", "fuer_wen": "Zum günstigen Einstieg: Einweg- oder Wenig-Nutzungs-Produkte, um die Art auszuprobieren, bevor man Geld ausgibt."}
    ],
    "worauf_achten": [
        "Material: Silikon ist unporös und leichter sauber zu halten als TPE/TPR („Real Skin“, „Cyberskin“).",
        "Lässt sich das Gerät öffnen oder das Innenteil herausnehmen? Das entscheidet über die Hygiene.",
        "Bei TPE und Silikon nur wasserbasiertes Gleitmittel verwenden, Silikon-Gleitgel greift Sleeves an.",
        "Passform: Viele Modelle gibt es in „Gentle/Standard/Strong“ oder mit einstellbarer Enge.",
        "Bei elektrischen Geräten: Lautstärke, Wasserdichtheit (IPX7), Ersatz-Sleeves und Garantie.",
        "Bedienung am Gerät statt App-Zwang (Datenschutz, siehe Warentest 11/2025)."
    ],
    "vermeiden": [
        "No-Name-Sleeves vom Marktplatz ohne Material- und Herstellerangabe.",
        "Silikonbasiertes Gleitgel auf Silikon- oder TPE-Innenteilen.",
        "Trocknen mit Föhn oder auf der Heizung, das verformt und beschädigt das Material.",
        "Teilen ohne gründliche Reinigung (poröses TPE lässt sich nie ganz keimfrei machen).",
        "App-gesteuerte Geräte ohne Not mit Cloud-Konto verbinden."
    ],
    "quellen": [WT_TOYS, NW, TESTACHATS, MEL_FLIP, INSIDEHOOK, GREATIST, T3_POW, REDDIT],
    "sicherheit": "Nur mit wasserbasiertem Gleitmittel nutzen, nach jeder Nutzung reinigen und vollständig an der Luft trocknen. Saug- und Vakuumgeräte nicht über lange Zeit auf höchster Stufe laufen lassen. Bei Schmerzen, Taubheit oder Hautreizung aufhören.",
    "neu_pruefen": "Preise (schwanken stark), Tests zum Arcwave Ion 2, nächster Warentest-Test und ob der Fleshlight-Befund aus dem Partnertest noch gilt."
})

# 2 Vibratoren / Auflegevibratoren
kategorien.append({
    "id": "vibratoren-auflege",
    "name": "Vibratoren und Auflegevibratoren (inkl. Druckwellen)",
    "warum_wichtig": "Das ist die größte Produktgruppe. Laut Stiftung Warentest hängt es nicht vom Preis ab, ob ein Toy unbedenklich ist: Der Testsieger 2025 ist eine Drogerie-Eigenmarke für rund 30 €. Gute Geräte unterscheiden sich vor allem bei Material, Lautstärke, Akku und Bedienung.",
    "gral": {
        "produkt": "Womanizer Premium 2 (Druckwellen-Auflegevibrator)",
        "hersteller": "Womanizer (WOW Tech, Berlin)",
        "preis_ca_eur": 125,
        "warum": "Er ist die Referenz unter den Druckwellen-Toys: 14 Intensitäten, Autopilot und Smart-Silence-Funktion. In Presse- und Community-Listen wird er seit Jahren immer wieder genannt, der Hersteller sitzt in Deutschland und gibt Garantie. Im Preisvergleich ab ca. 124 €.",
        "links": [
            L("Galaxus", "https://www.galaxus.de/en/s17/product/womanizer-premium-2-vibrators-17217133"),
            L("Geizhals (Suche)", "https://geizhals.de/?fs=womanizer+premium+2")
        ]
    },
    "preis_leistung": {
        "produkt": "Satisfyer Pro 2",
        "hersteller": "Satisfyer",
        "preis_ca_eur": 30,
        "warum": "Der Budget-Klassiker unter den Druckwellen-Toys. In Reddit-Diskussionen gilt er laut VICE meist als der Konsens-Favorit. Satisfyer-Vibratoren schnitten im europäischen Partnertest (Test-Achats) gut ab. Im Vergleichstest von Wunderweib liegt er bei der Wirkung etwa gleichauf mit dem Womanizer und gewinnt klar beim Preis.",
        "links": [L("Galaxus", "https://www.galaxus.de/en/s17/product/satisfyer-pro-2-vibrators-20781013")]
    },
    "geheimtipp": {
        "produkt": "Purple Vibes (Vibrator)",
        "preis_ca_eur": 30,
        "warum": "Testsieger aller 19 Sextoys bei der Stiftung Warentest (test 11/2025, Note 1,3), mittlerer Onlinepreis 29,99 € (Stand 14.08.2025). Er ist eine Eigenmarke der Drogerie Müller („Young Hearts“) und auch im Laden erhältlich.",
        "worauf_die_leute_schwoeren": "Der Beweis, dass günstig auch unbedenklich sein kann. Man kann ihn bar im Laden kaufen, ohne Online-Konto und ohne Paket.",
        "links": [L("Müller (Filiale/Online)", "https://www.mueller.de/")]
    },
    "alternativen": [
        {"produkt": "Magic Wand Rechargeable (Vibratex)", "preis_ca_eur": 140, "preis_hinweis": "grob geschätzt, Preise in DE stark schwankend", "fuer_wen": "Der Auflege-Klassiker seit Jahrzehnten: sehr kräftig, groß, laut Reviewed trotzdem vergleichsweise leise. Gut für alle, denen kleine Geräte zu schwach sind.", "links": [L("Geizhals (Suche)", "https://geizhals.de/?fs=magic+wand+rechargeable")]},
        {"produkt": "Lelo Sona 2 / Sona Cruise", "preis_ca_eur": 120, "preis_hinweis": "grob geschätzt", "fuer_wen": "Premium-Alternative zum Womanizer, wasserdicht und reisetauglich. Manchen ist er zu intensiv."},
        {"produkt": "Le Wand Petite", "preis_ca_eur": None, "fuer_wen": "Kompakter Stabvibrator, in Leserumfragen öfter als Einsteiger-Tipp genannt."},
        {"produkt": "Fun Factory (Vibratoren aus Silikon)", "preis_ca_eur": None, "fuer_wen": "Traditionsmarke aus Bremen mit „Made in Germany“. Die Marke wurde 2024 verkauft, deshalb heutigen Produktionsort und Hersteller vor dem Kauf prüfen."}
    ],
    "worauf_achten": [
        "Material: Silikon (weich) oder ABS (hart). Beides ist unporös und gut zu reinigen.",
        "Wasserdicht nach IPX7, wenn er unter die Dusche oder in die Badewanne soll.",
        "Bedienung direkt am Gerät. Die App sollte optional sein.",
        "Lautstärke und Akkulaufzeit. Magnet-Ladekontakte trocken halten.",
        "Bei Nickelallergie auf Herstellerangaben zu Ladekontakten achten. In Tests fiel schon Nickel an Kontakten auf.",
        "Herstellergarantie, nur bei autorisierten Händlern kaufen (Fälschungen bekannter Marken sind im Umlauf)."
    ],
    "vermeiden": [
        "„Jelly“- oder PVC-Vibratoren ohne Materialangabe.",
        "Auffällig billige „Womanizer“ oder „Satisfyer“ von Marktplatz-Händlern (Fälschungsgefahr).",
        "App-Zwang mit Konto und Cloud. Warentest rät, App-Toys ohne App zu nutzen.",
        "Nicht wasserdichte Geräte im Wasser benutzen."
    ],
    "quellen": [WT_TOYS, NW, WT_2019, TESTACHATS, VICE_W, ROMPER, REVIEWED, WUNDERWEIB, FUNFAC, REDDIT],
    "sicherheit": "Vor und nach jeder Nutzung reinigen (Warentest). Ein Kunststoffgeruch ist kein zuverlässiger Hinweis auf Schadstoffe, umgekehrt heißt geruchlos nicht schadstofffrei. Bei Hautreaktionen nicht weiter benutzen.",
    "neu_pruefen": "Preise; ob neuere Modellgenerationen (z. B. Womanizer, Satisfyer Pro 2 Gen. 3) getestet wurden; Verfügbarkeit von Purple Vibes bei Müller."
})

# 3 Paar-Spielzeug
kategorien.append({
    "id": "paar-spielzeug",
    "name": "Paar-Spielzeug",
    "warum_wichtig": "Gerade bei Paar-Toys ist die App oft fester Bestandteil. Hier hat die Stiftung Warentest 2025 die größten Datenschutzprobleme gefunden: Drei teure App-Toys sendeten intime Nutzungsdaten an die Hersteller. Gute Paar-Toys funktionieren auch mit Fernbedienung oder ganz ohne Technik.",
    "gral": {
        "produkt": "We-Vibe Chorus (Paarvibrator)",
        "hersteller": "We-Vibe (WOW Tech)",
        "preis_ca_eur": 160,
        "warum": "Speziell für die Nutzung zu zweit entwickelt: Silikon, anpassbare Form, 10 Stufen, wasserdicht, mit Fernbedienung („Squeeze“-Steuerung) und Touch-Sense. Die App ist optional. Je nach Händler und Farbe ca. 150–180 €.",
        "links": [
            L("Geizhals", "https://geizhals.de/we-vibe-chorus-v30356.html"),
            L("Galaxus", "https://www.galaxus.de/en/s17/product/we-vibe-chorus-vibrators-54373797")
        ]
    },
    "preis_leistung": {
        "produkt": "Vibrierender Silikon-Penisring (wiederaufladbar)",
        "hersteller": "verschiedene (z. B. Satisfyer, We-Vibe, Durex play)",
        "preis_ca_eur": 25,
        "warum": "Das günstigste Paar-Toy, von dem beide etwas haben. Am besten ein dehnbares Modell aus Silikon mit Akku statt Knopfzelle wählen.",
        "links": [L("Geizhals (Suche)", "https://geizhals.de/?fs=penisring+vibration+silikon")]
    },
    "geheimtipp": {
        "produkt": "Lagerungskeil oder -kissen (z. B. Liberator Wedge)",
        "preis_ca_eur": 70,
        "preis_hinweis": "grob geschätzt",
        "warum": "Ein Gerät ohne Akku und App, das trotzdem viel verändert: bessere Winkel, mehr Komfort, entlasteter Rücken. Der Bezug lässt sich abnehmen und waschen.",
        "worauf_die_leute_schwoeren": "In Community-Diskussionen heißt es oft, ein Keil bringe mehr als das nächste Gadget, und keiner wisse vorher, wie viel er ausmacht.",
        "links": [L("Geizhals (Suche)", "https://geizhals.de/?fs=liberator+wedge")]
    },
    "alternativen": [
        {"produkt": "Auflegevibrator zu zweit (z. B. Womanizer, Satisfyer, Magic Wand)", "preis_ca_eur": 30, "fuer_wen": "Wer schon ein gutes Solo-Toy hat, braucht oft kein eigenes Paar-Gerät."},
        {"produkt": "Lovense (App-Toys für Fernbeziehungen)", "preis_ca_eur": None, "fuer_wen": "Nur für Paare, die wirklich Fernsteuerung über das Internet brauchen. Laut Warentest-Partnertest sendete die iOS-App zur Lovense Lush 4 sogar Daten an ChatGPT. Wenn möglich ohne App oder mit minimalen Rechten nutzen."},
        {"produkt": "Massageöl oder -kerze", "preis_ca_eur": 15, "preis_hinweis": "grob geschätzt", "fuer_wen": "Für die Einstimmung. Achtung: Öl verträgt sich nicht mit Latexkondomen."}
    ],
    "worauf_achten": [
        "Fernbedienung oder Tasten am Gerät statt App-Pflicht.",
        "Körperfreundliches Material (Silikon, ABS), wasserdicht.",
        "Penisringe dehnbar und nicht länger als etwa 20–30 Minuten tragen.",
        "Geteilte Toys gründlich reinigen oder mit Kondom nutzen.",
        "Datenschutzerklärung der App lesen: Werden Nutzungsdaten oder Audio übertragen?"
    ],
    "vermeiden": [
        "Starre Ringe aus Metall oder Hartplastik ohne Öffnung, die lassen sich im Notfall nicht abnehmen.",
        "App-Toys mit Cloud-Konto ohne echten Bedarf.",
        "Öl, Vaseline oder Bodylotion zusammen mit Latexkondomen."
    ],
    "quellen": [WT_DATEN, WT_TOYS, KURIER, VKI, TESTACHATS, AU, REDDIT],
    "sicherheit": "Bei Taubheit, Kälte, Schmerz oder Verfärbung den Ring sofort abnehmen. Bei geteiltem Spielzeug pro Person ein neues Kondom nutzen (Apotheken Umschau). Bei App-Toys: Standort, Mikrofon und Konto nur freigeben, wenn nötig.",
    "neu_pruefen": "Ob Lovense, Svakom und andere die Datenschutzmängel aus dem Warentest 11/2025 behoben haben; Preise We-Vibe Chorus und Chorus Pro."
})

# 4 Gleitmittel
kategorien.append({
    "id": "gleitmittel",
    "name": "Gleitmittel",
    "warum_wichtig": "Gleitmittel kommt mit Schleimhaut in Kontakt. Im Öko-Test 10/2026 (24 wasserbasierte Gele) waren 9 „sehr gut“, 3 fielen durch, und zwar vor allem wegen Konservierungsstoffen, darunter ein Formaldehydabspalter. Der Preis sagt nichts über die Qualität: Testsieger gab es schon ab unter 4 € pro 100 ml.",
    "gral": {
        "produkt": "Sliquid H2O (wasserbasiert)",
        "hersteller": "Sliquid (USA)",
        "preis_ca_eur": 15,
        "preis_hinweis": "grob geschätzt, je nach Größe und Shop",
        "warum": "Wasserbasiert, ohne Glycerin, Parabene und Duftstoffe. In der Community ist es seit Jahren der Favorit für empfindliche Haut und Schleimhaut. Es verträgt sich mit allen Kondomen und allen Toy-Materialien. Hinweis: Im Öko-Test 10/2026 war es nicht dabei.",
        "links": [L("Geizhals (Suche)", "https://geizhals.de/?fs=sliquid+h2o")]
    },
    "preis_leistung": {
        "produkt": "Preventivo Gleitgel wasserbasiert (Rossmann-Eigenmarke)",
        "hersteller": "Amor Gummiwaren für Rossmann",
        "preis_ca_eur": 3,
        "preis_hinweis": "laut Öko-Test unter 4 € pro 100 ml",
        "warum": "Öko-Test 10/2026: „sehr gut“. Es ist eines von drei Testsieger-Gelen für unter 4 € pro 100 ml und in jeder Rossmann-Filiale erhältlich.",
        "links": [L("Rossmann", "https://www.rossmann.de/")]
    },
    "geheimtipp": {
        "produkt": "Überlube (Silikon-Gleitmittel)",
        "preis_ca_eur": 25,
        "preis_hinweis": "grob geschätzt, ca. 50–100 ml",
        "warum": "Kurze Zutatenliste (Silikon plus Vitamin E), ohne Konservierungsstoffe. Es wird nicht klebrig, hält sehr lange und funktioniert auch im Wasser. Es ist latexkondom-verträglich.",
        "worauf_die_leute_schwoeren": "Fühlt sich seidig statt schmierig an, man braucht wenig, und es trocknet nicht ein. Für Silikon-Toys vorher an einer unauffälligen Stelle testen.",
        "links": [L("Geizhals (Suche)", "https://geizhals.de/?fs=uberlube")]
    },
    "alternativen": [
        {"produkt": "Chaps Gel (Med Device)", "preis_ca_eur": 3, "preis_hinweis": "unter 4 € pro 100 ml", "fuer_wen": "Öko-Test 10/2026 „sehr gut“, günstig."},
        {"produkt": "Waterglide Feel (Amor Gummiwaren)", "preis_ca_eur": 3, "preis_hinweis": "unter 4 € pro 100 ml", "fuer_wen": "Öko-Test 10/2026 „sehr gut“, günstig."},
        {"produkt": "Joydivision Aquaglide / Amorelie Care Gleitgel", "preis_ca_eur": None, "fuer_wen": "Laut Presseberichten ebenfalls „sehr gut“ im Öko-Test 10/2026. Die Einzelnote vor dem Kauf im Originaltest prüfen."},
        {"produkt": "pjur original (Silikon)", "preis_ca_eur": None, "fuer_wen": "Silikon-Klassiker für lange Ausdauer. Nicht verwechseln mit „pjur Basic Water“, das im Öko-Test 10/2026 „mangelhaft“ war."}
    ],
    "worauf_achten": [
        "Basis: Wasser ist universell und passt zu Kondomen und allen Toys. Silikon hält lange, ist aber nicht für Silikon-Toys gedacht. Öl verträgt sich nicht mit Latexkondomen.",
        "Konservierung: keine Formaldehydabspalter (z. B. Imidazolidinyl Urea). Phenoxyethanol höchstens 1 % (Kosmetik-Grenzwert). Möglichst ohne Parabene.",
        "Osmolalität: Die WHO nennt höchstens 1.200 mOsm/kg, wünschenswert sind etwa 380 oder weniger. Stark hyperosmolare Gele können die Schleimhaut reizen.",
        "pH-Wert: vaginal etwa 4,5, anal bzw. allgemein etwa 5,5–7 (WHO-Empfehlung).",
        "Bei empfindlicher Haut oder Neigung zu Pilzinfektionen: ohne Duft, ohne Wärme- oder Kühleffekt, möglichst ohne Glycerin.",
        "Für Anal-Nutzung eher dickere Gele oder Silikon."
    ],
    "vermeiden": [
        "Super Rutscher Sex Max (Joydivision): Öko-Test 10/2026 „ungenügend“, Formaldehydabspalter, freies Formaldehyd nachgewiesen. Der Hersteller hat zugesagt, auf den Stoff zu verzichten.",
        "pjur Basic Water und Eros Aqua (Megasol): Öko-Test 10/2026 „mangelhaft“, laut Presseberichten Phenoxyethanol über dem Grenzwert.",
        "Öl, Vaseline, Bodylotion oder Babyöl mit Latexkondomen, das macht das Latex porös.",
        "Gele mit Betäubungsmittel (z. B. Benzocain oder Lidocain): Sie unterdrücken das Warnsignal Schmerz.",
        "Silikon-Gleitmittel auf Silikon- oder TPE-Toys ohne vorherigen Test."
    ],
    "quellen": [OT_GEL, HB_GEL, HD24_GEL, WHO, PMC, REDDIT],
    "sicherheit": "Bei Brennen oder Jucken das Produkt wechseln, auf ein Gel ohne Konservierungsstoffe und Duft oder auf Silikon. Wer mit Kinderwunsch Gleitmittel braucht, sollte spermienfreundliche Produkte wählen, weil viele Gele die Beweglichkeit der Spermien bremsen.",
    "neu_pruefen": "Vollständige Liste der 9 „sehr gut“-Gele im Originaltest (test.de und oekotest.de waren in dieser Recherche nicht direkt abrufbar); ob Hersteller die Rezepturen geändert haben; Preise."
})

# 5 Kondome
kategorien.append({
    "id": "kondome",
    "name": "Kondome",
    "warum_wichtig": "Kondome sind das einzige Verhütungsmittel, das auch vor vielen sexuell übertragbaren Infektionen schützt. Fast alle Marken sind sicher (EN ISO 4074). Wenn etwas schiefgeht, liegt es meist an der falschen Größe oder an falscher Anwendung. Bei Latexkondomen gab es in Tests vereinzelt Befunde zu Nitrosaminen.",
    "gral": {
        "produkt": "MY.SIZE Kondome (Nennbreiten 47–69 mm)",
        "hersteller": "MY.SIZE",
        "preis_ca_eur": 10,
        "preis_hinweis": "grob geschätzt, 10er-Packung",
        "warum": "Die passende Größe ist der wichtigste Sicherheitsfaktor: Zu eng reißt eher, zu weit rutscht eher. MY.SIZE deckt in fein gestaffelten Größen fast alle Umfänge ab und ist in Drogerien und Apotheken erhältlich.",
        "links": [
            L("Rossmann (Markenseite)", "https://www.rossmann.de/de/marken/mysize/c/online-dachmarke_8137494"),
            L("Shop Apotheke", "https://www.shop-apotheke.com/arzneimittel/upmXRKHZX/my-size-classic-kondome.htm")
        ]
    },
    "preis_leistung": {
        "produkt": "Standard-Latexkondome aus der Drogerie (Eigenmarken oder Markenware im Mehrfachpack)",
        "hersteller": "verschiedene",
        "preis_ca_eur": 6,
        "preis_hinweis": "grob geschätzt, ca. 0,40–0,80 € pro Stück",
        "warum": "In den Kondomtests der Stiftung Warentest schnitten die Latexkondome durchweg gut ab, Risse gab es selbst bei starker Dehnung keine. Die Norm EN ISO 4074 gilt für alle. Für Standardgrößen ist teuer nicht automatisch sicherer.",
        "links": [L("dm", "https://www.dm.de/"), L("Rossmann", "https://www.rossmann.de/")]
    },
    "geheimtipp": {
        "produkt": "Skyn Original (latexfrei, Polyisopren)",
        "preis_ca_eur": 10,
        "preis_hinweis": "grob geschätzt, 10er-Packung",
        "warum": "Latexfrei, deshalb für Latexallergiker geeignet. Weicher als Latex, nimmt schnell Körperwärme an und riecht nicht nach Gummi. Verträgt sich mit Wasser- und Silikon-Gleitmittel.",
        "worauf_die_leute_schwoeren": "Viele finden, man spürt deutlich weniger. Wer das einmal probiert hat, will oft nicht zurück zu Latex.",
        "links": [L("Geizhals (Suche)", "https://geizhals.de/?fs=skyn+original+kondome")]
    },
    "alternativen": [
        {"produkt": "Ritex (Made in Germany)", "preis_ca_eur": None, "fuer_wen": "Für alle, die eine deutsche Traditionsmarke aus Bielefeld wollen, mit breitem Sortiment."},
        {"produkt": "Einhorn (vegan, fair)", "preis_ca_eur": None, "fuer_wen": "Für alle, denen Nachhaltigkeit und faire Kautschuk-Lieferketten wichtig sind."},
        {"produkt": "Durex Real Feel (Polyisopren)", "preis_ca_eur": None, "fuer_wen": "Latexfreie Alternative zu Skyn, überall erhältlich."},
        {"produkt": "Innenkondom (z. B. FC2 / Femidom, Nitril)", "preis_ca_eur": None, "fuer_wen": "Für alle, die die Kontrolle bei der Partnerin oder dem Partner haben wollen. Latexfrei, auch mit Öl nutzbar."}
    ],
    "worauf_achten": [
        "Größe: Die Nennbreite entspricht dem halben Umfang des erigierten Penis an der breitesten Stelle (ISO 4074). Das Kondom sollte etwa 10 % kleiner sein als der Umfang (dm).",
        "Ruhig drei benachbarte Größen ausprobieren (AOK-Tipp).",
        "Auf der Packung: CE-Kennzeichen und EN ISO 4074 (Latex) bzw. ISO 23409 (synthetisch). Ältere Warentest-Tests haben latexfreie Kondome mangels Norm nicht bewertet.",
        "Haltbarkeitsdatum prüfen. Kühl und trocken lagern, nicht dauerhaft im Portemonnaie oder in der Hosentasche.",
        "Nur passendes Gleitmittel: bei Latex Wasser oder Silikon, kein Öl."
    ],
    "vermeiden": [
        "Zwei Kondome übereinander, das erhöht die Reibung und das Risiko zu reißen.",
        "Öl, Vaseline oder Lotion mit Latex.",
        "Abgelaufene oder hitzegeschädigte Kondome.",
        "Mit Zähnen, Schere oder Fingernägeln öffnen.",
        "Scherzartikel-Kondome ohne CE und ISO-Angabe."
    ],
    "quellen": [WT_KOND, WT_KOND2, OT_KOND, SRF, AOK, DM_KOND],
    "sicherheit": "Kondome senken das Risiko vieler sexuell übertragbarer Infektionen stark, schützen aber nicht vollständig vor allen (z. B. HPV, Herpes, Syphilis über nicht bedeckte Haut). Eine HPV-Impfung und regelmäßige Tests ergänzen den Schutz. Zu Nitrosaminen in Latex gibt es keinen eigenen Grenzwert. Öko-Test und Kassensturz haben einzelne Produkte deswegen abgewertet.",
    "neu_pruefen": "Ob Stiftung Warentest oder Öko-Test einen neuen Kondomtest veröffentlicht haben (die vorliegenden Tests sind älter, Jahr im Original prüfen); Preise."
})

# 6 Reinigung / Hygiene
kategorien.append({
    "id": "reinigung-hygiene",
    "name": "Reinigung und Hygiene",
    "warum_wichtig": "Ein gutes Toy wird durch schlechte Pflege zum Problem: Keime, Schimmel in Sleeves, zerstörte Oberflächen. Die Stiftung Warentest rät, vor und nach jeder Nutzung gründlich zu reinigen. Gegen HPV reichen Wasser und Seife laut Apotheken Umschau womöglich nicht vollständig.",
    "gral": {
        "produkt": "Warmes Wasser und milde, unparfümierte Seife",
        "hersteller": "–",
        "preis_ca_eur": 2,
        "warum": "Das reicht für Silikon, Glas, Edelstahl und ABS. Es ist schonend, günstig und wird von Drogerie- und Gesundheitsratgebern empfohlen. Danach gründlich abspülen und an der Luft trocknen lassen.",
        "links": []
    },
    "preis_leistung": {
        "produkt": "Toy-Cleaner-Spray, alkoholfrei (z. B. Fleshlight Wash)",
        "hersteller": "verschiedene",
        "preis_ca_eur": 12,
        "preis_hinweis": "grob geschätzt",
        "warum": "Praktisch für Geräte mit Elektronik, die nicht ganz unter Wasser dürfen, und für unterwegs. Alkoholfreie Sprays schonen TPE und Silikon.",
        "links": [L("Shop Apotheke", "https://www.shop-apotheke.com/beauty/upmEK99GZ/fleshlight-wash-toy-reiniger.htm")]
    },
    "geheimtipp": {
        "produkt": "Abkochen: reine Silikon-, Glas- und Edelstahl-Toys ohne Elektronik",
        "preis_ca_eur": 0,
        "warum": "Ein paar Minuten in kochendem Wasser oder in der Spülmaschine (ohne Spülmittel mit Duft) desinfiziert unporöse Materialien zuverlässig und kostet nichts.",
        "worauf_die_leute_schwoeren": "Die Community kocht Silikon-Toys ohne Motor regelmäßig ab. TPE-Sleeves werden nach dem Trocknen mit etwas Maisstärke eingepudert, dann bleiben sie geschmeidig und kleben nicht.",
        "links": []
    },
    "alternativen": [
        {"produkt": "Trockenständer oder belüftete Box", "preis_ca_eur": 15, "preis_hinweis": "grob geschätzt", "fuer_wen": "Für Sleeves und Masturbatoren, die innen nie richtig trocknen. Manche Modelle (z. B. Tenga Flip, Arcwave Voy) haben das schon eingebaut."},
        {"produkt": "Maisstärke oder „Renewing Powder“", "preis_ca_eur": 5, "preis_hinweis": "grob geschätzt", "fuer_wen": "Pflege für TPE-Sleeves nach dem vollständigen Trocknen."},
        {"produkt": "Kondom über geteilten Toys", "preis_ca_eur": 1, "fuer_wen": "Für Paare und poröse Materialien, pro Person ein neues."},
        {"produkt": "Einzelne Stoffbeutel zur Aufbewahrung", "preis_ca_eur": 5, "preis_hinweis": "grob geschätzt", "fuer_wen": "Verschiedene Materialien nicht aneinander lagern, sie können miteinander reagieren."}
    ],
    "worauf_achten": [
        "Vor und nach jeder Nutzung reinigen (Stiftung Warentest).",
        "Vollständig trocknen lassen, ohne Wärmequelle und nicht mit einem gebrauchten Handtuch.",
        "Wasserdichtheit (IPX-Klasse) beachten, Ladebuchsen und -kontakte trocken halten.",
        "Poröse Materialien (TPE/TPR) gründlicher pflegen und eher nicht teilen."
    ],
    "vermeiden": [
        "Alkohol, Bleiche oder scharfe Desinfektionsmittel auf TPE und Silikon.",
        "Parfümierte oder antibakterielle Seifen mit vielen Zusätzen.",
        "Spülmaschine oder Kochen bei Geräten mit Motor oder Akku.",
        "Föhn, Heizung oder Sonne zum Trocknen.",
        "Verschiedene Toys unverpackt zusammen in einer Schublade."
    ],
    "quellen": [WT_TOYS, DM_REIN, AU, REDDIT],
    "sicherheit": "Bei geteiltem Spielzeug pro Person ein neues Kondom verwenden. Toys für den Analbereich nicht ohne gründliche Reinigung weiter verwenden. Bei Reizungen, Ausfluss oder Beschwerden nicht weiter benutzen und ärztlich abklären lassen.",
    "neu_pruefen": "Herstellerhinweise einzelner Produkte (manche erlauben ausdrücklich kein Abkochen)."
})

# 7 Materialien und Sicherheit
kategorien.append({
    "id": "materialien-sicherheit",
    "name": "Materialien, Schadstoffe und Datenschutz",
    "warum_wichtig": "Die Stiftung Warentest fand 2019 bei 5 von 18 Toys starke Schadstoffbelastung, 2025 waren nur 7 von 19 Produkten bedenkenlos nutzbar. Gefunden wurden unter anderem Nickel und Phenol. Dazu kamen Apps, die intime Daten senden. Das Material entscheidet über Sicherheit, Reinigung und Haltbarkeit.",
    "gral": {
        "produkt": "Toys aus platinvernetztem, körperfreundlichem Silikon",
        "hersteller": "z. B. Womanizer, We-Vibe, Arcwave, Lelo, Fun Factory",
        "preis_ca_eur": None,
        "warum": "Unporös, geruchsneutral, langlebig und leicht zu reinigen. Toys ohne Elektronik lassen sich sogar abkochen. Wichtig ist eine konkrete Materialangabe des Herstellers, nicht nur „hautfreundlich“.",
        "links": []
    },
    "preis_leistung": {
        "produkt": "ABS-Hartplastik (Gehäuse und Vibratoren)",
        "hersteller": "verschiedene",
        "preis_ca_eur": None,
        "warum": "Günstig, unporös und gut zu reinigen. Für Hartteile und Einsteiger-Vibratoren eine solide Wahl.",
        "links": []
    },
    "geheimtipp": {
        "produkt": "Borosilikatglas und medizinischer Edelstahl",
        "preis_ca_eur": 30,
        "preis_hinweis": "grob geschätzt",
        "warum": "Unporös, abkochbar und fast unverwüstlich. Im Warentest 11/2025 gewann bei den Analplugs ein Metallmodell (Easy Toys „Metal Butt Plug“, Note 1,8).",
        "worauf_die_leute_schwoeren": "In der Community heißt es: einmal gekauft, hält es ewig. Außerdem lässt es sich hygienisch am einfachsten pflegen. Bei Nickelallergie auf die Stahlsorte achten.",
        "links": []
    },
    "alternativen": [
        {"produkt": "TPE/TPR („Real Skin“, „Cyberskin“)", "preis_ca_eur": None, "fuer_wen": "Weich und günstig, aber porös. Nur wer auf richtige Pflege achtet, nicht zum Teilen ohne Kondom."},
        {"produkt": "„Silikon-Blend“ oder Mischmaterialien", "preis_ca_eur": None, "fuer_wen": "Nur mit klarer Herstellerangabe. Oft steckt weniger Silikon drin, als der Name vermuten lässt."}
    ],
    "worauf_achten": [
        "Konkrete Materialangabe und ein Hersteller mit Adresse in der EU (bei Elektronik CE-Kennzeichen).",
        "EU-Recht (REACH, VO 2018/2005): Die Phthalate DEHP, DBP, BBP und DIBP sind in weichgemachten Materialien seit dem 07.07.2020 nur unter 0,1 % erlaubt. Bei Billig-Importen wird das kaum kontrolliert.",
        "Kunststoffgeruch ist laut Warentest kein zuverlässiger Indikator, in beide Richtungen.",
        "Bei Nickelallergie: Ladekontakte und Metallteile prüfen. Im Warentest fiel schon Nickel auf.",
        "Datenschutz: Toy ohne App nutzen oder App-Rechte minimieren (Warentest 11/2025: drei App-Toys sendeten Nutzungsdaten; bei Lovense Lush 4 sendete die iOS-App Daten u. a. an ChatGPT).",
        "Für den Analbereich nur Toys mit breitem Fuß oder Rückholband."
    ],
    "vermeiden": [
        "„Jelly“, PVC und weiche Billigware ohne Materialangabe.",
        "Werbung mit „phthalatfrei“ ohne genaue Materialangabe.",
        "Toys, die klebrig oder ölig werden oder sich verfärben, die gehören entsorgt.",
        "„Flammentest“ oder andere Heimtests zur Materialbestimmung, die sind unzuverlässig und gefährlich.",
        "App-Toys mit Pflichtkonto, wenn es eine Variante ohne gibt."
    ],
    "quellen": [WT_TOYS, WT_2019, WT_DATEN, KURIER, TESTACHATS, VKI, REACH, REACH_TXT, AU],
    "sicherheit": "Bei Rötung, Juckreiz, Bläschen oder Schwellung (z. B. Kontaktallergie gegen Nickel) die Nutzung sofort beenden. Phenol gilt als giftig und steht im Verdacht, krebserregend zu sein, unbekannte Billigware deshalb meiden. Datenschutz-Einstellungen gehören zur Sicherheit dazu.",
    "neu_pruefen": "Einzelnoten und Mängelliste im Warentest-Originaltest (nur kostenpflichtig abrufbar); ob neue EU-Regeln zu Weichmachern oder PFAS gelten."
})

# 8 Seriöse Shops in DE
kategorien.append({
    "id": "shops-de",
    "name": "Seriöse Shops in Deutschland",
    "warum_wichtig": "Markengeräte werden auf Marktplätzen gefälscht, und Billigimporte umgehen EU-Regeln. Wer bei seriösen Händlern kauft, bekommt echte Ware, Garantie und diskreten Versand. Basics wie Kondome, Gleitgel und Einsteiger-Toys gibt es inzwischen günstig in jeder Drogerie, zum Teil sogar als Testsieger.",
    "gral": {
        "produkt": "Hersteller-Shops bzw. autorisierte Fachhändler",
        "hersteller": "z. B. Womanizer, We-Vibe, Arcwave (WOW Tech), Satisfyer",
        "preis_ca_eur": None,
        "warum": "Echtheitsgarantie, volle Herstellergarantie, Ersatzteile und Support. Die Hersteller sitzen in Deutschland bzw. in der EU.",
        "links": [
            L("Womanizer", "https://www.womanizer.com/"),
            L("We-Vibe", "https://www.we-vibe.com/"),
            L("Arcwave", "https://www.arcwave.com/"),
            L("Satisfyer", "https://www.satisfyer.com/")
        ]
    },
    "preis_leistung": {
        "produkt": "Drogerien: dm, Rossmann, Müller",
        "hersteller": "–",
        "preis_ca_eur": None,
        "warum": "Hier gibt es Kondome (auch MY.SIZE), Testsieger-Gleitgel (Preventivo), den Testsieger-Vibrator (Purple Vibes bei Müller) und den besten Masturbator im Warentest (Durex Slide & Ride). Man kann bar im Laden kaufen, ohne Versand und ohne Kundenkonto.",
        "links": [L("dm", "https://www.dm.de/"), L("Rossmann", "https://www.rossmann.de/"), L("Müller", "https://www.mueller.de/")]
    },
    "geheimtipp": {
        "produkt": "Online-Apotheken und Preisvergleich",
        "preis_ca_eur": None,
        "warum": "Online-Apotheken wie Shop Apotheke führen Markenware wie Tenga, We-Vibe, MY.SIZE und Toy-Cleaner. Mit Geizhals findet man den günstigsten seriösen Händler. Auf Apotheken-Marktplätzen den tatsächlichen Verkäufer prüfen.",
        "worauf_die_leute_schwoeren": "Bei Markenware erst den Preis vergleichen, dann beim Händler mit Impressum in der EU kaufen. Das spart oft 20–40 %, ohne dass man Fälschungen riskiert.",
        "links": [L("Shop Apotheke", "https://www.shop-apotheke.com/"), L("Geizhals", "https://geizhals.de/")]
    },
    "alternativen": [
        {"produkt": "Amorelie", "preis_ca_eur": None, "fuer_wen": "Berliner Online-Shop mit großem, kuratiertem Sortiment und Eigenmarke, Eigenmarken-Produkte auch in Drogerien.", "links": [L("Amorelie", "https://www.amorelie.de/")]},
        {"produkt": "Eis.de", "preis_ca_eur": None, "fuer_wen": "Sehr großes Sortiment, niedrige Preise, diskreter Versand. Es kommt viel Werbung, Newsletter-Einstellungen prüfen.", "links": [L("Eis.de", "https://www.eis.de/")]},
        {"produkt": "Orion", "preis_ca_eur": None, "fuer_wen": "Traditionsversender aus Flensburg mit breitem Sortiment.", "links": [L("Orion", "https://www.orion.de/")]},
        {"produkt": "Lovehoney (DE-Shop)", "preis_ca_eur": None, "fuer_wen": "Großer internationaler Händler mit deutschem Shop und vielen Kundenbewertungen.", "links": [L("Lovehoney", "https://www.lovehoney.de/")]},
        {"produkt": "Fachgeschäfte mit Beratung (Großstädte)", "preis_ca_eur": None, "fuer_wen": "Für alle, die vor dem Kauf anfassen und sich beraten lassen wollen."}
    ],
    "worauf_achten": [
        "Vollständiges Impressum mit Adresse in der EU, Altersprüfung bei ab-18-Artikeln.",
        "Diskreter Versand: neutrale Verpackung, neutraler Absender, unauffälliger Name auf der Abrechnung. Seriöse Shops erklären das auf ihrer Seite.",
        "Gütesiegel mit Käuferschutz (z. B. Trusted Shops) und echte Bewertungen.",
        "Widerruf: Versiegelte Hygieneartikel sind nach dem Öffnen vom Widerrufsrecht ausgeschlossen (§ 312g BGB). Deshalb lieber vorher Größe und Material prüfen.",
        "Datenschutz: Gastbestellung, Newsletter abwählen, Tracking begrenzen."
    ],
    "vermeiden": [
        "Unrealistisch billige Markengeräte von Marktplatz-Händlern (Fälschungen).",
        "Shops ohne Impressum oder nur mit Adresse außerhalb der EU (keine Haftung, Zoll, keine Kontrolle nach EU-Recht).",
        "Abo-Fallen und „Gratis-Toy“-Lockangebote.",
        "Pflicht-Kundenkonto, wenn eine Gastbestellung möglich ist."
    ],
    "quellen": [TRUSTED, WT_TOYS, FUNFAC, DM_KOND],
    "sicherheit": "Seriöse Shops verlangen eine Altersbestätigung. Für erotische Medien schreibt der Jugendschutz beim Versand eine echte Altersprüfung vor. Zahlungsdaten nur in Shops mit verschlüsselter Kasse und bekanntem Zahlungsdienst angeben.",
    "neu_pruefen": "Ob die Shops noch bestehen und wem sie gehören (Branche konsolidiert sich, z. B. Fun Factory 2024 verkauft); Versandkosten und Versandarten."
})

daten = {
    "bereich": "Erotik (nur für Erwachsene)",
    "stand": "Nov 2026",
    "ab18": True,
    "hinweis": "Sachlicher Ratgeber für Erwachsene im Stil eines Testmagazins. Keine Bilder, keine expliziten Inhalte, keine Links zu pornografischen Inhalten, keine Affiliate-Links. Preise ca., Stand Nov 2026 (wo „grob geschätzt“ steht, ist der Preis nicht belegt).",
    "methodik": "Testmagazine (Stiftung Warentest test 11/2025 Sextoys, Warentest 2019, Öko-Test 10/2026 Gleitgele, ältere Kondomtests von Warentest, Öko-Test und Kassensturz), Fachpresse, WHO/EU-Recht, Händler-Preisangaben (Geizhals, Galaxus, Drogerien) sowie das Echo aus der Community (Reddit, meist indirekt über Presseberichte). test.de und oekotest.de konnten in dieser Recherche nicht direkt geöffnet werden. Die Angaben stammen aus Presseberichten über die Tests, Einzelnoten vor Veröffentlichung im Original gegenprüfen.",
    "kategorien": kategorien
}

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=2)
print(ZIEL)
