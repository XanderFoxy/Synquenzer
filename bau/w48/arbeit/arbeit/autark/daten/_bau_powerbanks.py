# Baut powerbanks.json (Recherche Stand 29.11.2026). Belege: _notizen-powerbank.md
import json, os

HIER = os.path.dirname(os.path.abspath(__file__))

def amz(q):
    return "https://www.amazon.de/s?k=" + q.replace(" ", "+")

def port(fest, beleg, pps=None, max_w=None, hinweis=None):
    v = [s.split(" ")[0] for s in fest]
    d = {"fest": fest, "hat_9V": "9V" in v, "hat_12V": "12V" in v, "hat_15V": "15V" in v}
    if max_w is not None: d["max_w"] = max_w
    if pps: d["pps"] = pps
    if hinweis: d["hinweis"] = hinweis
    d["beleg"] = beleg
    return d

FLUG = ("Unter 100 Wh: im Handgepäck ohne Genehmigung (nie im Koffer). Lufthansa Group seit 15.1.2026: höchstens 2 Powerbanks, "
        "an Bord weder benutzen noch laden. Andere Airlines können strenger sein.")
FLUG_Q = "https://business.lufthansagroup.com/de/de/program/experts/news/power-banks-on-board--updated-regulations-from-january-2026.html"

modelle = [
 {
  "id": "ugreen-130w-20k",
  "name": "UGREEN Nexode Power Bank 20000 mAh 130 W (Variante mit 2× USB-C-Buchse + 1× USB-A)",
  "eignung": "empfohlen_guenstig",
  "kapazitaet_wh": 72, "kapazitaet_mah": 20000, "gewicht_g": 476,
  "ports": ["USB-C1 (100 W)", "USB-C2 (30 W)", "USB-A (22,5 W)"],
  "pd_stufen": {
   "USB-C1": port(["5V 3A", "9V 3A", "12V 3A", "15V 3A", "20V 5A"], "https://ugreen.com/products/ugreen-nexode-power-bank-20000mah-130w", max_w=100),
   "USB-C2": port(["5V 3A", "9V 3A", "10V 2,25A", "12V 2,5A"], "https://ugreen.com/products/ugreen-nexode-power-bank-20000mah-130w", max_w=30,
                  hinweis="KEINE 15 V – das Mischpult (15 V) gehört an USB-C1."),
   "USB-A": port(["5V 3A", "9V 2A", "10V 2,25A", "12V 1,5A"], "https://ugreen.com/products/ugreen-nexode-power-bank-20000mah-130w", max_w=22.5,
                 hinweis="Kein PD: 9/12 V nur über Quick-Charge-Auslöser, nicht über normale USB-C-PD-Auslösekabel.")
  },
  "gesamt_w": 130,
  "gleichzeitig_hinweis": "Nur 2 Ausgänge mit PD: Mischpult an C1 (15 V), 12-V-Effekt per Auslösekabel an C2. Ein 9-V-Synth passt nur noch an USB-A (QC-Auslöser) – für 2 Synths besser zweite Bank. Beim Anstecken eines weiteren Geräts kann die Bank alle Ausgänge kurz neu aushandeln (Abbruch möglich, nicht modellspezifisch gemessen).",
  "pass_through": "nicht belegt – vor dem Auftritt selbst testen",
  "luefter": "kein Lüfter bekannt (passiv); Test meldet hohe Temperaturen mit Lade-/Entladestopp bis zum Abkühlen",
  "messwert": "techtest: im Mittel ca. 16.400 mAh nutzbar (~82 %), schlechtester Wert 74 %",
  "preis_ca_eur": "60 (Angebot im Hersteller-Shop 59,99; Normalpreis 79,99)",
  "link": amz("UGREEN Nexode Powerbank 20000mAh 130W"),
  "quellen": [
   "https://ugreen.com/products/ugreen-nexode-power-bank-20000mah-130w",
   "https://eu.ugreen.com/collections/power-bank/products/ugreen-nexode-power-bank-130w-20000mah",
   "https://de.ugreen.com/products/ugreen-nexode-powerbank-130w-20000mah",
   "https://techtest.org/ugreen-nexode-130w-20000mah-powerbank-im-test-leistung-kapazitaet-und-ladezeit-im-ueberblick",
   "https://www.smartzone.de/ugreen-nexode-20000mah-powerbank-im-test-leistungsstark-mit-temperaturproblemen/"
  ],
  "sicherheit": "Nicht zudecken, nicht in die Sonne (Hitzeabschaltung mitten im Song möglich). Achtung: Es gibt eine Variante mit eingebautem Kabel und anderer Port-Aufteilung – Modell vor dem Kauf prüfen. " + FLUG
 },
 {
  "id": "anker-165w-25k",
  "name": "Anker Power Bank 25K 165 W mit 2 eingebauten USB-C-Kabeln (A1695)",
  "eignung": "empfohlen_mittel",
  "kapazitaet_wh": 90, "kapazitaet_wh_hinweis": "25.000 mAh × 3,6 V = 90 Wh (so auch auf Anker-Seiten, laut Suchauszug)",
  "kapazitaet_mah": 25000,
  "ports": ["USB-C-Kabel 1 (eingebaut, einziehbar)", "USB-C-Kabel 2 (eingebaut, Trageschlaufe)", "USB-C-Buchse", "USB-A (33 W)"],
  "pd_stufen": {
   "USB-C (Kabel 1, Kabel 2, Buchse)": port(["5V 3A", "9V 3A", "12V 1,5A", "15V 3A", "20V 5A"],
        "https://service.anker.com/au/article-description/Specification-of-Anker-Power-Bank-25K-165W-Built-In-and-Retractable-Cables", max_w=100,
        hinweis="Anker-Seiten widersprechen sich bei 12 V: 12V⎓3A (Datenblatt-Artikel, AU-/NZ-Produktseite) oder 12V⎓1,5A (Produktbeschreibung im Anker-Service). Gerechnet wird vorsichtig mit 1,5 A – für 12-V-Geräte über 1,5 A (z. B. 2 A) andere Bank nehmen oder am Typenschild prüfen. 15 V/3 A ist überall gleich angegeben."),
   "USB-A": port(["5V 3A", "9V 2A", "12V 1,5A"], "https://www.anker.com/nz/products/a1695", max_w=33,
                 hinweis="Kein PD: 9/12 V nur über Quick-Charge-Auslöser.")
  },
  "gesamt_w": 165,
  "gleichzeitig_hinweis": "Drei USB-C-Ausgänge mit 12 V (sicher belegt nur bis 1,5 A) und 15 V: Mischpult, 12-V-Effekt und ein Synth gleichzeitig, USB-A fürs Handy. Leistung wird geteilt (2× USB-C zusammen 165 W, C + A 133 W) – für ~30 W Musik-Last reichlich. Die eingebauten Kabel haben Stecker: dafür braucht man Auslöse-Adapter mit USB-C-BUCHSE (nicht -Stecker).",
  "pass_through": "nicht belegt – selbst testen",
  "luefter": "kein Lüfter bekannt (passiv)",
  "messwert": "techtest: bis 90 W, sinkt bei Dauerlast schnell auf etwa 50 W (für Musik-Setup unkritisch)",
  "preis_ca_eur": "80–100 (UVP 99,99; Angebote ab 79,99; Händler bis 135,99)",
  "link": amz("Anker Powerbank 25000mAh 165W integrierte Kabel A1695"),
  "quellen": [
   "https://service.anker.com/de/article-description/Spezifikation-der-Anker-Power-Bank-25K-165-W-integrierte-und-einziehbare-Kabel",
   "https://www.anker.com/products/a1695-anker-power-bank-25000mah-165w",
   "https://preisvergleich.heise.de/anker-powerbank-25k-a1695g11-a3382546.html",
   "https://techtest.org/anker-zolo-power-bank-25-000-mah-165-w-im-test-leistungsstarke-powerbank-mit-dual-usb-c-kabel/",
   "https://www.smartzone.de/anker-powerbank-mit-165w-25-000-mah-und-zwei-integrierten-kabeln-im-test/"
  ],
  "sicherheit": "Eingebaute Kabel nicht knicken/ziehen (Kabelbruch = ganze Bank betroffen). " + FLUG
 },
 {
  "id": "anker-prime-26k-300w",
  "name": "Anker Prime Power Bank 26K 300 W (A110A)",
  "eignung": "empfohlen_beste",
  "kapazitaet_wh": 99.75, "kapazitaet_mah": 26250, "gewicht_g": 600,
  "ports": ["USB-C1 (140 W)", "USB-C2 (140 W)", "USB-A (22,5 W)"],
  "pd_stufen": {
   "USB-C1 / USB-C2": port(["5V 3A", "9V 3A", "12V 3A", "15V 3A", "20V 5A", "28V 5A"], "https://www.anker.com/uk/products/a110a-anker-prime-26k-300w-power-bank", max_w=140),
   "USB-A": port(["5V 3A", "9V 2A", "10V 2,25A", "12V 1,5A"], "https://www.anker.com/uk/products/b110a-anker-prime-power-bank-26k-300w-with-charging-base", max_w=22.5,
                 hinweis="Werte von der Bundle-Seite (mit Ladestation); kein PD, 12 V nur per QC-Auslöser.")
  },
  "gesamt_w": 300,
  "gleichzeitig_hinweis": "Beide USB-C liefern 12 V und 15 V – Mischpult + 12-V-Effekt sicher. Für Synth Nr. 1 und 2 fehlen Ausgänge (nur noch USB-A) → zweite Bank oder Powerstation. Die 300 W sind laut Tests nicht dauerhaft (konstant ca. 140 W) – für Musik egal.",
  "pass_through": "nicht belegt – selbst testen; Eingang bis 250 W (zwei USB-C) lädt in Pausen schnell nach",
  "luefter": "in den gefundenen Tests kein Lüfter erwähnt (nicht belegt)",
  "messwert": "techtest/smartzone: 300 W nicht konstant, Dauer ca. 140 W",
  "preis_ca_eur": "200 (Hersteller DE 199,99; Angebote darunter)",
  "link": amz("Anker Prime Powerbank 26250mAh 300W"),
  "quellen": [
   "https://www.anker.com/uk/products/a110a-anker-prime-26k-300w-power-bank",
   "https://service.anker.com/product-description/a08J1000000YsC7IAK",
   "https://www.anker.com/de/products/a110a-anker-prime-powerbank-26250mah-300w",
   "https://techtest.org/die-anker-prime-26k-300w-powerbank-im-test-der-neue-gold-standard/",
   "https://www.smartzone.de/anker-prime-300w-powerbank-test/"
  ],
  "sicherheit": "99,75 Wh = knapp unter der 100-Wh-Grenze: größte Bank ohne Genehmigung im Flugzeug. " + FLUG
 },
 {
  "id": "cuktech-20",
  "name": "CUKTECH 20 (P23) 25.000 mAh 210 W",
  "eignung": "geeignet_teilweise_belegt",
  "kapazitaet_wh": 90, "kapazitaet_mah": 25000, "gewicht_g": 633,
  "ports": ["USB-C1 (140 W)", "USB-C2 (60 W)", "USB-A (30 W)"],
  "pd_stufen": {
   "USB-C1": port(["5V 3A", "9V 3A", "12V 3A", "15V 3A", "20V 5A", "28V 5A"], "https://www.chargerlab.com/teardown-of-cuktech-no-20-pd3-1-power-bank-p23/", pps="2 PPS-Bereiche", max_w=140),
   "USB-C2": {"fest": [], "max_w": 60, "hinweis": "Stufen nicht belegt – 12 V/15 V vor dem Kauf prüfen", "beleg": "https://www.pbtech.co.nz/product/BAPCUK02000/CUKTECH-No20-25000mAh-Fast-Charging-Power-Bank-Max"}
  },
  "gesamt_w": 210,
  "gleichzeitig_hinweis": "C1 sicher für Mischpult oder 12-V-Gerät; C2 unbelegt. Neuverhandlung beim Anstecken möglich.",
  "pass_through": "nicht belegt", "luefter": "kein Lüfter bekannt (nicht belegt)",
  "preis_ca_eur": "100–130 (Testbericht, undatiert)",
  "link": amz("CUKTECH 20 Powerbank 25000mAh 210W"),
  "quellen": ["https://www.chargerlab.com/teardown-of-cuktech-no-20-pd3-1-power-bank-p23/",
              "https://www.pbtech.co.nz/product/BAPCUK02000/CUKTECH-No20-25000mAh-Fast-Charging-Power-Bank-Max",
              "https://www.smartzone.de/cuktech-20-powerbank-im-test-25000mah-mit-210w-leistung/"],
  "sicherheit": "Schwer (über 600 g). " + FLUG
 },
 {
  "id": "iniu-p63",
  "name": "INIU P63 (Cougar/Leopard) 25.000 mAh 100 W",
  "eignung": "geeignet_teilweise_belegt",
  "kapazitaet_wh": None, "kapazitaet_wh_hinweis": "nicht belegt (25.000 mAh)", "kapazitaet_mah": 25000,
  "ports": ["USB-C1 (100 W)", "USB-C2 (45 W)", "USB-A (18 W)"],
  "pd_stufen": {
   "USB-C1": port(["12V 3A", "15V 3A", "20V 5A"], "https://www.bhphotovideo.com/c/product/1875335-REG/iniu_p63_p1_leopard_power_100w_power.html", max_w=100,
                  hinweis="Belegt für Variante P63-P1; 5/9 V nicht ausdrücklich genannt."),
   "USB-C2": {"fest": [], "max_w": 45, "hinweis": "Stufen nicht belegt", "beleg": "https://www.bhphotovideo.com/c/product/1875335-REG/iniu_p63_p1_leopard_power_100w_power.html"}
  },
  "gesamt_w": 110, "gesamt_w_hinweis": "C1 + C2 = 65 + 45 W laut Händler",
  "gleichzeitig_hinweis": "Zwei Geräte gleichzeitig verringern C1 auf 65 W (reicht für Musik).",
  "pass_through": "nicht belegt", "luefter": "nicht belegt",
  "preis_ca_eur": "ca. 65–75 (nur UK/US-Preise gefunden, Euro-Preis nicht belegt)",
  "link": amz("INIU P63 Powerbank 25000mAh 100W"),
  "quellen": ["https://www.bhphotovideo.com/c/product/1875335-REG/iniu_p63_p1_leopard_power_100w_power.html",
              "https://www.androidauthority.com/iniu-cougar-p63-3664518/"],
  "sicherheit": "Modellbezeichnungen (P63, P63-E1, P63-P1, B63) unterscheiden sich – Datenblatt des konkreten Angebots prüfen. " + FLUG
 },
 {
  "id": "ecoflow-rapid-pro-27k",
  "name": "EcoFlow RAPID Pro 27.650 mAh 300 W (mit eingebautem 140-W-Kabel)",
  "eignung": "unbelegt_12V",
  "kapazitaet_wh": 99.54, "kapazitaet_mah": 27650, "gewicht_g": 699,
  "ports": ["USB-C-Kabel (140 W)", "weitere USB-C (Aufteilung je nach Variante unterschiedlich angegeben)"],
  "pd_stufen": {"alle": {"fest": [], "hinweis": "Feste Stufen (12 V!) nicht belegt", "beleg": "https://eu.ecoflow.com/collections/power-for-phones/products/rapid-pro-27k-power-bank"}},
  "gesamt_w": 300,
  "gleichzeitig_hinweis": "Tests: drosselt ab ca. 40 °C Zelltemperatur auf unter 100 W.",
  "pass_through": "nicht belegt", "luefter": "nicht belegt",
  "preis_ca_eur": "ca. 140 (Testberichte 2025/26)",
  "link": amz("EcoFlow RAPID Pro Powerbank 27650mAh 300W"),
  "quellen": ["https://eu.ecoflow.com/collections/power-for-phones/products/rapid-pro-27k-power-bank",
              "https://www.appgefahren.de/?p=382982",
              "https://techtest.org/ecoflow-rapid-pro-powerbank-im-test-27650-mah-und-300-w-im-duell-mit-der-anker-prime-27-650mah/"],
  "sicherheit": FLUG
 },
 {
  "id": "anker-737-24k",
  "name": "Anker 737 Power Bank (PowerCore 24K, A1289)",
  "eignung": "falle_kein_12V_an_usb_c",
  "kapazitaet_wh": None, "kapazitaet_mah": 24000,
  "ports": ["USB-C1", "USB-C2", "USB-A"],
  "pd_stufen": {
   "USB-C1 / USB-C2": port(["5V 3A", "9V 3A", "15V 3A", "20V 5A", "28V 5A"], "https://service.anker.com/au/product-description/a085g000004xGWmAAM", max_w=140,
                           hinweis="KEINE 12 V an USB-C: ein 12-V-Auslösekabel fällt auf 9 V oder 5 V zurück – 12-V-Gerät startet nicht oder läuft unsauber."),
   "USB-A": port(["5V 3A", "9V 2A", "12V 1,5A"], "https://service.anker.com/au/product-description/a085g000004xGWmAAM")
  },
  "gesamt_w": 140,
  "gleichzeitig_hinweis": "Gut fürs Mischpult (15 V), ungeeignet für 12-V-Geräte per USB-C.",
  "preis_ca_eur": None, "link": amz("Anker 737 Powerbank 24000mAh"),
  "quellen": ["https://service.anker.com/au/product-description/a085g000004xGWmAAM", "https://www.anker.com/products/a1289"],
  "sicherheit": "Beispiel dafür, dass „140 W“ nichts über 12 V aussagt."
 },
 {
  "id": "anker-prime-20k-220w",
  "name": "Anker Prime Power Bank 20K 220 W (A110B)",
  "eignung": "falle_kein_12V_an_usb_c",
  "kapazitaet_wh": 72.36, "kapazitaet_mah": 20100,
  "ports": ["USB-C1 (140 W)", "USB-C2 (140 W)", "USB-A (22,5 W)"],
  "pd_stufen": {
   "USB-C1 / USB-C2": port(["5V 3A", "9V 3A", "10V 2,25A", "15V 3A", "20V 5A", "28V 5A"], "https://www.anker.com/au/products/a110b-anker-prime-20k-220w-power-bank", max_w=140,
                           hinweis="Laut Datenblatt (AU, Sondermodell A110G) KEINE 12 V an USB-C – vor dem Kauf am konkreten Modell prüfen."),
   "USB-A": port(["5V 3A", "9V 2A", "10V 2,25A", "12V 1,5A"], "https://www.anker.com/au/products/a110b-anker-prime-20k-220w-power-bank", max_w=22.5)
  },
  "gesamt_w": 220,
  "gleichzeitig_hinweis": "Die große Schwester (26K 300 W) hat 12 V, diese laut Datenblatt nicht.",
  "preis_ca_eur": None, "link": amz("Anker Prime Powerbank 20000mAh 220W"),
  "quellen": ["https://www.anker.com/au/products/a110b-anker-prime-20k-220w-power-bank", "https://service.anker.com/product-description/a08J1000000YsCCIA0"],
  "sicherheit": "Gleicher Name „Prime“, andere Spannungen – immer die Tabelle lesen."
 }
]

powerstations = [
 {
  "id": "anker-solix-c300-dc",
  "name": "Anker SOLIX C300 DC (ohne 230-V-Steckdose)",
  "kapazitaet_wh": 288, "gewicht_g": 2800,
  "ports": ["2× USB-C 140 W (beidseitig)", "USB-A", "Kfz-Buchse 12 V / 10 A (max. 120 W)"],
  "pd_stufen": {"USB-C": {"fest": [], "hinweis": "Einzelstufen nicht belegt; 140 W bedeutet PD 3.1 – 12 V vor dem Kauf prüfen", "beleg": "https://www.anker.com/eu-en/products/a17260z1"},
                "Kfz-Buchse": {"fest": ["12V 10A"], "beleg": "https://the-gadgeteer.com/2024/11/26/anker-solix-c300-dc-portable-power-station-review/"}},
  "gesamt_w": 300,
  "gleichzeitig_hinweis": "Kfz-Buchse versorgt über Kfz-Stecker→Hohlstecker-Kabel 12-V-Geräte direkt (kein Auslösekabel nötig); mehrere 12-V-Geräte über Verteiler möglich, wenn alle 12 V wollen.",
  "luefter": "Lüfter vorhanden; „25 dB in 1 m“ ist eine Herstellerangabe (für die Variante mit Steckdose), unabhängig nicht gemessen",
  "preis_ca_eur": "170–300 (UVP 219,99; Startpreis 169,99; später meist 254–300 – schwankt stark)",
  "link": amz("Anker SOLIX C300 DC Powerstation"),
  "quellen": ["https://www.anker.com/eu-en/products/a17260z1", "https://service.ankersolix.com/product-description/a08J1000000Y7GcIAK",
              "https://the-gadgeteer.com/2024/11/26/anker-solix-c300-dc-portable-power-station-review/",
              "https://www.notebookcheck.com/Anker-Solix-C300-Kompakte-Powerstation-startet-mit-Rabatt-in-den-Verkauf-Solix-C300-DC-ist-ebenfalls-im-Angebot.894169.0.html"],
  "sicherheit": "Über 160 Wh: nicht ins Flugzeug. Ohne Wechselrichter = weniger Verlust und kein Netzbrummen-Risiko durch 230-V-Umwandlung."
 },
 {
  "id": "ecoflow-river-3",
  "name": "EcoFlow RIVER 3 (mit 230-V-Steckdose)",
  "kapazitaet_wh": 245, "kapazitaet_wh_gemessen": 210, "gewicht_g": 3550,
  "ports": ["230 V 300 W (X-Boost 600 W)", "1× USB-C 100 W", "2× USB-A 12 W", "Kfz-Buchse 12,6 V / 10 A (126 W)"],
  "pd_stufen": {"USB-C": port(["5V 3A", "9V 3A", "12V 3A", "15V 3A", "20V 5A"], "https://www.storagereview.com/review/ecoflow-river-3-review", max_w=100),
                "Kfz-Buchse": {"fest": ["12,6V 10A"], "hinweis": "12,6 V statt genau 12 V – die meisten 12-V-Geräte vertragen das, Toleranz im Handbuch prüfen", "beleg": "https://www.storagereview.com/review/ecoflow-river-3-review"}},
  "gesamt_w": 300,
  "gleichzeitig_hinweis": "Nur EIN USB-C – Mischpult dort, 12-V-Geräte an die Kfz-Buchse.",
  "luefter": "Lüfter vorhanden (Lautstärke nicht belegt)",
  "preis_ca_eur": "200–250 (UVP 249; zeitweise 199)",
  "link": amz("EcoFlow RIVER 3 Powerstation 245Wh"),
  "quellen": ["https://www.storagereview.com/review/ecoflow-river-3-review",
              "https://www.bhphotovideo.com/c/product/1857994-REG/ecoflow_efriver3_us_river_3_portable_power.html",
              "https://www.notebookcheck.com/EcoFlow-River-3-Kompakte-Powerstation-leistet-bis-zu-600-W-bei-nur-3-55-kg-Gewicht.918219.0.html"],
  "sicherheit": "Über 160 Wh: nicht ins Flugzeug. 230-V-Ausgang nur für Geräte mit eigenem Netzteil nutzen – DC-Wege sind sparsamer."
 }
]

# Verbrauch des Beispiel-Setups
geraete = [
 {"geraet": "Mischpult/Interface mit USB-C PD 15 V/2 A", "nenn_w": 30, "real_w": 10, "art": "Herstellerangabe",
  "beleg": "Beispiel RØDECaster Pro II: braucht ≥30 W PD (15 V/2 A), Hersteller rechnet ca. 1 Stunde je 10 Wh Powerbank ≈ 10 W Mittel (mehr mit Phantomspeisung, hellem Display)",
  "quellen": ["https://help.rode.com/hc/en-us/articles/8776245073679", "https://rode.com/user-guides/rodecaster-pro-ii/how-to-get-started-with-the-rodecaster-pro-ii"]},
 {"geraet": "Gesangs-Effektgerät 12 V/1 A", "nenn_w": 12, "real_w": 5, "art": "Schätzung",
  "beleg": "Beispiel: Original-Netzteil eines verbreiteten Gesangseffekts liefert 12 V/0,4 A (= max. 4,8 W); Händler nennen „unter 14 W“. 5 W angenommen.",
  "quellen": ["https://www.sweetwater.com/store/detail/PowerPlug12d1"]},
 {"geraet": "Synthesizer 1 (9 V)", "nenn_w": None, "real_w": 8, "art": "Herstellerangabe",
  "beleg": "Beispiel Korg minilogue xd: Leistungsaufnahme 8 W, DC 9 V", "quellen": ["https://www.korg.com/us/products/synthesizers/minilogue_xd/specifications.php"]},
 {"geraet": "Synthesizer 2 (12 V)", "nenn_w": None, "real_w": 6, "art": "Schätzung",
  "beleg": "kleiner 12-V-Synth, typischer Wert angenommen – Typenschild/Handbuch des eigenen Geräts eintragen", "quellen": []},
 {"geraet": "Handy einmal voll laden (optional)", "energie_wh": 18, "art": "Schätzung",
  "beleg": "Handy-Akku ca. 12–17 Wh plus Ladeverluste ≈ 18 Wh aus der Bank", "quellen": []}
]
BASIS = 10 + 5 + 8          # Mischpult + Effekt + 1 Synth
VOLL = BASIS + 6            # + Synth 2
HANDY = 18
NUTZ_PB = 0.80              # nutzbarer Anteil Powerbank (techtest-Messung UGREEN ~82 % im Mittel)
NUTZ_PS = 0.85              # Powerstation DC (RIVER 3 gemessen 210 von 245 Wh = 86 %)

def lauf(wh, f, last, handy=0):
    return round((wh * f - handy) / last, 1)

empf = [("guenstig_bis_60", "ugreen-130w-20k", 72, NUTZ_PB, "Nur 2 PD-Ausgänge mit 12 V: Mischpult + Effekt (+ Synth an USB-A per QC-Auslöser oder zweite Bank)."),
        ("mittel", "anker-165w-25k", 90, NUTZ_PB, "Drei USB-C mit 12 V und 15 V – Basis-Setup aus einer Bank."),
        ("beste", "anker-prime-26k-300w", 99.75, NUTZ_PB, "Größte flugtaugliche Kapazität, 12/15 V an beiden USB-C; für mehr als 2 PD-Geräte zweite Bank.")]
laufzeit = []
for stufe, mid, wh, f, hinweis in empf:
    laufzeit.append({"stufe": stufe, "modell": mid, "kapazitaet_wh": wh, "nutzbar_wh": round(wh * f, 1),
                     "basis_23w_h": lauf(wh, f, BASIS), "voll_29w_h": lauf(wh, f, VOLL),
                     "voll_29w_plus_handy_h": lauf(wh, f, VOLL, HANDY), "hinweis": hinweis})
ps_lauf = []
for mid, wh in [("anker-solix-c300-dc", 288), ("ecoflow-river-3", 245)]:
    ps_lauf.append({"modell": mid, "kapazitaet_wh": wh, "nutzbar_wh": round(wh * NUTZ_PS, 1),
                    "basis_23w_h": lauf(wh, NUTZ_PS, BASIS), "voll_29w_h": lauf(wh, NUTZ_PS, VOLL),
                    "voll_29w_plus_handy_h": lauf(wh, NUTZ_PS, VOLL, HANDY)})

daten = {
 "stand": "2026-11-29",
 "thema": "Powerbank für ein kleines Musik-Setup (Mischpult 15 V, Effekt 12 V, 1–2 Synths 9–12 V, Handy)",
 "ehrlich": [
  "Preise schwanken stark (Angebote, Aktionstage) – Werte sind Richtwerte aus Herstellerseiten und Tests, keine Live-Preise.",
  "Kaufen: Modellnamen im Shop suchen. Die genaue Artikelnummer (ASIN) wurde nicht geprüft – darum gibt es hier keine Produktlinks, nur Hersteller- und Testquellen.",
  "Anker 25K 165 W: Bei 12 V nennen Anker-Seiten mal 3 A, mal 1,5 A – der Rechner nimmt die kleinere Zahl.",
  "Ob eine Bank beim Anstecken eines zweiten Geräts kurz alle Ausgänge abschaltet, ist für keines dieser Modelle gemessen – nur allgemein belegt. Darum: vorher zu Hause testen.",
  "Feste Spannungsstufen sind nur dort als belegt markiert, wo ein Datenblatt oder Testbericht sie nennt."
 ],
 "regeln": [
  {"titel": "Feste Stufen zählen, nicht die Watt-Zahl", "text": "Auslösekabel (USB-C auf Hohlstecker) fragen eine FESTE Spannung ab (9, 12 oder 15 V). PPS allein hilft ihnen nicht. 12 V ist im PD-Standard freiwillig – fehlt die Stufe, fällt das Kabel auf 9 V oder 5 V zurück.",
   "quellen": ["https://hackaday.com/2023/01/09/all-about-usb-c-power-delivery", "https://www.tomshardware.com/peripherals/usb/the-usb-power-delivery-pd-specification-everything-you-need-to-know-about-usb-pd"]},
  {"titel": "Ein Ausgang je Gerät", "text": "Jedes Gerät mit eigener Spannung braucht einen eigenen USB-C-Ausgang mit dieser Stufe. USB-A kann kein PD – 9/12 V dort nur mit Quick-Charge-Auslöser."},
  {"titel": "Erst alles anstecken, dann spielen", "text": "Viele Banken handeln beim Anstecken eines weiteren Geräts die Ausgänge neu aus – das kann kurz den Strom unterbrechen (Mischpult startet neu). Alles vor dem Auftritt anschließen, währenddessen nichts an- oder abstecken, Handy lieber an eine zweite Bank.",
   "quellen": ["https://forum.gl-inet.com/t/slate-7-reboots-power-drop-when-anything-else-plugged-into-powerbank/66782",
               "https://lumentac.freshdesk.com/support/solutions/articles/5000892491-troubleshooting-charging-multiple-devices-with-the-nb20000-nb10000-gen3-power-bank"]},
  {"titel": "Pass-Through mit Vorsicht", "text": "Wird die Bank selbst geladen oder das Ladekabel gezogen, kann der Ausgang kurz aussetzen. Beim Live-Spielen die Bank nicht gleichzeitig laden.",
   "quellen": ["https://www.mikrocontroller.net/topic/555060"]},
  {"titel": "Kleinstlast-Abschaltung", "text": "Manche Banken schalten bei sehr kleiner Last ab. Effektgeräte ziehen meist genug; sonst Kleinstrom-Modus der Bank nutzen.",
   "quellen": ["https://www.anker.com/de/blogs/powerbanks/powerbank-abschaltautomatik-umgehen"]},
  {"titel": "Spannung und Polarität", "text": "Nie ein 9-V-Gerät an 12 V. Hohlstecker-Maß (5,5×2,1 oder 5,5×2,5) und Polarität am Symbol neben der Buchse prüfen (Effektpedale meist Mitte minus, viele Synths Mitte plus). Auslösekabel muss mindestens den Gerätestrom schaffen."},
  {"titel": "Flugzeug", "text": FLUG, "quellen": [FLUG_Q]},
  {"titel": "Brummen/Pfeifen", "text": "Hängen mehrere Audiogeräte an einer Bank, teilen sie die Masse. Bei Störgeräuschen Geräte auf zwei Banken verteilen (allgemeiner Praxis-Tipp, nicht modellspezifisch belegt)."}
 ],
 "modelle": modelle,
 "verbrauch_beispiel": {
  "geraete": geraete,
  "basis_w": BASIS, "basis_text": "Mischpult + Effekt + 1 Synth",
  "voll_w": VOLL, "voll_text": "Mischpult + Effekt + 2 Synths",
  "handy_wh": HANDY,
  "nutzbar_faktor_powerbank": NUTZ_PB, "nutzbar_faktor_beleg": "techtest: UGREEN 130 W im Mittel ~82 % der Nennkapazität nutzbar (Minimum 74 %) – 0,8 angesetzt",
  "nutzbar_faktor_powerstation": NUTZ_PS, "nutzbar_faktor_ps_beleg": "StorageReview: RIVER 3 lieferte 210 von 245 Wh (~86 %)",
  "formel": "Laufzeit (h) = (Wh × Faktor − Handy-Wh) ÷ Last (W)",
  "laufzeit_empfehlungen": laufzeit,
  "laufzeit_powerstations": ps_lauf,
  "faustregel": "Für 3 Stunden live mit ~30 W braucht man ca. 110 Wh Nennkapazität – also eine 100-Wh-Bank plus Puffer, zwei Banken oder eine Powerstation."
 },
 "alternative_powerstation": {
  "warum": "Mehr als 100 Wh, Kfz-Buchse 12 V für mehrere 12-V-Geräte ohne Auslösekabel, plus USB-C fürs Mischpult. Nachteil: 2,8–3,6 kg, Lüfter, nicht flugtauglich.",
  "kabel": "Kfz-Stecker → Hohlstecker 5,5×2,1 mm (Polarität passend zum Gerät); für 9-V-Geräte NICHT die 12-V-Buchse nehmen, sondern USB-C + 9-V-Auslösekabel.",
  "modelle": powerstations
 },
 "fallen": [
  "Anker 737 (24K, 140 W): USB-C ohne 12 V.",
  "Anker Prime 20K 220 W: USB-C laut Datenblatt ohne 12 V (die 26K-300-W-Version hat 12 V).",
  "UGREEN 130 W: zweiter USB-C ohne 15 V – Mischpult an C1.",
  "Hohe Watt-Zahl ≠ 12 V vorhanden. Immer die Spannungstabelle (Output) lesen – nicht die Input-Tabelle verwechseln."
 ]
}

with open(os.path.join(HIER, "powerbanks.json"), "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
print("ok", len(modelle), "modelle", len(powerstations), "powerstations")
for l in laufzeit + ps_lauf:
    print(l["modell"], l["basis_23w_h"], l["voll_29w_h"], l["voll_29w_plus_handy_h"])
