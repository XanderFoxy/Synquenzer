# Foto & Video – Teil 2: Kategorien 9–16 (Action, 360, Gimbal, Ton, Licht, Handy)
# setzt voraus: exec(fv_teil1.py) -> L, AMZ, Q, E, A, K

# 9 ---------------------------------------------------------------------------
K.append({
 "id": "action-cam",
 "name": "Action-Cam",
 "warum_wichtig": "Action-Cams filmen dort, wo keine andere Kamera hin darf – Helm, Lenker, Wasser – und hier entscheiden Sensorgröße, Stabilisierung und Halterungen über das Ergebnis.",
 "gral": {
  "produkt": "GoPro Mission 1 Pro",
  "hersteller": "GoPro",
  "preis_ca_eur": 660,
  "preis_hinweis": "ca. 650–680 € (z. B. Amazon 649,90 €, Saturn 679,99 €), US-UVP 699 $; Stand Nov 2026.",
  "warum": "GoPros neue Profi-Reihe (Juni 2026): 1-Zoll-Sensor mit 50 MP – laut netzwelt fast siebenmal größer als bei der Hero 13 –, 8K mit 60 B/s und 8K-Open-Gate über die ganze Sensorfläche. Engadget: beste Videoqualität aller Action-Cams (8,7/10), dazu lange Akkulaufzeit. Hauptkritik: Preis und wenig Zubehör im Karton.",
  "einzigartig": E(
    "1-Zoll-Sensor mit 8K/60 in Action-Cam-Bauform – mehr Detail und Dynamik als jede andere Action-Cam.",
    "DJI Osmo Action 6 (1/1,1 Zoll), Insta360 Ace Pro 2 (kleinerer Sensor, 8K/30), GoPro Hero 13 Black (rund siebenmal kleinerer Sensor).",
    "netzwelt-Test, Engadget-Test, Notebookcheck (8K-Open-Gate)."),
  "links": [L("GoPro", "https://gopro.com/de/ch/shop/learn-cameras/mission-1"), AMZ("GoPro Mission 1 Pro")]
 },
 "preis_leistung": {
  "produkt": "DJI Osmo Action 6",
  "preis_ca_eur": 370,
  "preis_hinweis": "Standard-Combo UVP 379 €, Handel ab ca. 360 €; Adventure-Combo 479 €.",
  "warum": "Quadratischer 1/1,1-Zoll-Sensor (Hoch- und Querformat aus derselben Aufnahme) und als erste Action-Cam eine verstellbare Blende f/2,0–4,0; stark bei wenig Licht, ohne Gehäuse wasserdicht. Tom's Guide gab fünf Sterne, Fstoppers „Best Overall“ (bis zum Erscheinen der Mission 1 Pro).",
  "einzigartig": E(
    "Verstellbare Blende (f/2,0–4,0) in einer Action-Cam.",
    "GoPro Hero 13, GoPro Mission 1 Pro, Insta360 Ace Pro 2 (feste Blende).",
    "Engadget-Test, Notebookcheck-Test, bike-magazin („erste Action-Cam mit variabler Blende“)."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/osmo-action-6"), AMZ("DJI Osmo Action 6")]
 },
 "geheimtipp": {
  "produkt": "GoPro Hero 13 Black",
  "preis_ca_eur": 330,
  "preis_hinweis": "In Großbritannien um 300 £ (Expert Reviews 2026); in Deutschland ca. 300–350 € (aus Wissen).",
  "warum": "Für die Hälfte der Mission 1 Pro: 5,3K/60, die als beste geltende Bildstabilisierung, Magnet-Schnellhalterung und das größte Zubehör-Ökosystem. Mit den HB-Objektivaufsätzen (Makro, Anamorph, extremes Weitwinkel, ND-Filter) wird sie zur Spezialkamera.",
  "worauf_die_leute_schwoeren": "Für Helm, Lenker und Motorsport schwören viele weiter auf GoPro wegen Halterungen und Stabilisierung; Expert Reviews findet die Mission 1 Pro gerade deshalb zu teuer, weil die Hero 13 so günstig geworden ist.",
  "einzigartig": E(
    "Wechselbare Objektivaufsätze (HB-Serie), die die Kamera automatisch erkennt und passend einstellt.",
    "DJI Osmo Action 6 (laut Fstoppers kein Wechselobjektiv-System), Insta360 Ace Pro 2.",
    "Fstoppers-Ratgeber 2026, Finding the Universe (Stabilisierung, Lens Mods)."),
  "links": [L("GoPro (Modellvergleich)", "https://gopro.com/de/at/compare"), AMZ("GoPro HERO13 Black")]
 },
 "alternativen": [
  A("Insta360 Ace Pro 2", "Klappdisplay, Vlog und KI-Schnitt."),
  A("DJI Osmo Action 5 Pro", "Günstiger Vorgänger, laut Tom's Guide bester Preis-Leistungs-Kauf."),
  A("GoPro LIT HERO", "Taschen-GoPro mit eingebautem Licht, 4K/60."),
  A("GoPro Mission 1 (ohne Pro)", "Mit Wechselobjektiven über ein Micro-Four-Thirds-Bajonett.", None)
 ],
 "worauf_achten": [
  "Sensorgröße entscheidet bei Nacht mehr als „8K“.",
  "Wasserdicht ohne Gehäuse – bis wie viele Meter?",
  "Halterungssystem: Passt das Zubehör, das man schon hat (GoPro-Finger, DJI-Magnet)?",
  "Akkulaufzeit bei Kälte (Skifahren).",
  "App-Zwang: DJI-Kameras müssen per App aktiviert werden."
 ],
 "vermeiden": [
  "8K-Kameras mit langsamen microSD-Karten (Aufnahmeabbrüche).",
  "No-Name-Action-Cams für Wassersport – Stabilisierung und Dichtungen deutlich schwächer (aus Wissen).",
  "8K bei Hitze ohne Fahrtwind – vorher auf Überhitzung testen."
 ],
 "quellen": [
  Q("netzwelt: GoPro Mission 1 Pro Testbericht", "https://www.netzwelt.de/gopro-mission-1-pro/testbericht.html", "test"),
  Q("Engadget: GoPro Mission 1 Pro review", "https://engadget.com/2180965/gopro-mission-1-pro-review", "test"),
  Q("PetaPixel: GoPro Mission 1 Pro Review (23.06.2026)", "https://petapixel.com/2026/06/23/gopro-mission-1-pro-review-the-best-action-camera-yet-but-is-it-enough/", "test"),
  Q("Expert Reviews: GoPro Mission 1 review", "https://www.expertreviews.co.uk/technology/action-cameras/gopro-mission-1-review", "test"),
  Q("Notebookcheck: GoPro Mission 1 mit 1-Zoll-Sensor und Wechselobjektiven", "https://www.notebookcheck.com/GoPro-Mission-1-startet-mit-1-Zoll-Sensor-und-Wechselobjektiven.1273744.0.html", "presse"),
  Q("Tom's Guide: DJI Osmo Action 6 review", "https://www.tomsguide.com/cameras-photography/gopro-action-cameras/dji-osmo-action-6-review", "test"),
  Q("Engadget: DJI Osmo Action 6 review", "https://www.engadget.com/cameras/dji-osmo-action-6-review-an-action-camera-that-excels-in-low-light-143027343.html", "test"),
  Q("Notebookcheck: Test der DJI Osmo Action 6", "https://www.notebookcheck.com/Mehr-Sensor-mehr-Blende-mehr-Moeglichkeiten-Unser-Test-der-DJI-Osmo-Action-6.1168344.0.html", "test"),
  Q("RedShark News: Best action cameras summer 2026", "https://www.redsharknews.com/best-action-cameras-summer-2026-mission-1-pro-osmo-action-6-ace-pro-2", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-09 (neue Hero- und Osmo-Action-Modelle meist im Herbst)"
})

# 10 --------------------------------------------------------------------------
K.append({
 "id": "kamera-360",
 "name": "360-Grad-Kamera",
 "warum_wichtig": "Eine 360-Kamera filmt alles gleichzeitig – den Bildausschnitt wählt man erst hinterher; der Selfie-Stick verschwindet im Bild.",
 "gral": {
  "produkt": "Insta360 X6",
  "hersteller": "Insta360",
  "preis_ca_eur": 699,
  "preis_hinweis": "ca. 699 €, Stand Nov 2026.",
  "warum": "Größere Sensoren als beim Vorgänger, 8K-360°-Video, bis 140 min Akku, ohne Gehäuse bis 20 m wasserdicht, starke App mit KI-Bildausschnitt (erst filmen, später entscheiden, wohin die Kamera „schaut“). TechRadar: „immer noch der 360-König, aber knapp“.",
  "einzigartig": E(
    "Längste Akkulaufzeit und tiefste Wasserdichtigkeit unter den aktuellen 360-Kameras (bis 140 min, 20 m).",
    "DJI Osmo 360 II (ca. 100 min bei 8K/30, 10 m).",
    "TechRepublic- und drohnen.de-Vergleich 2026."),
  "links": [L("Insta360", "https://www.insta360.com/de/product/insta360-x6"), AMZ("Insta360 X6")]
 },
 "preis_leistung": {
  "produkt": "DJI Osmo 360 II",
  "preis_ca_eur": 589,
  "preis_hinweis": "ca. 589 € (Herbst 2026); in der EU erhältlich, in den USA nicht.",
  "warum": "110 € günstiger als die X6, 8K mit bis zu 60 B/s (X6: 50) und riesige 105 GB interner Speicher – praktisch für Vlogs ohne Kartenwechsel.",
  "links": [L("DJI Store Deutschland", "https://store.dji.com/de"), AMZ("DJI Osmo 360 II")]
 },
 "geheimtipp": {
  "produkt": "Insta360 X5 (Vorgänger im Abverkauf)",
  "preis_ca_eur": None,
  "preis_hinweis": "Abverkaufspreis prüfen; deutlich unter der X6 (aus Wissen).",
  "warum": "Gleiche App, gleicher unsichtbarer Selfie-Stick-Effekt, 8K – und selbst austauschbare Objektivgläser, falls sie zerkratzen. Für Urlaub und soziale Medien reicht der Bildunterschied zur X6 völlig.",
  "worauf_die_leute_schwoeren": "Sinngemäß häufig empfohlen: nicht das neueste Modell, sondern den Vorgänger im Abverkauf kaufen – auf dem Handybildschirm sieht man den Unterschied kaum (aus Wissen).",
  "einzigartig": E(
    "Zerkratzte Linsen selbst tauschen statt einschicken.",
    "Ältere Insta360 X3/X4 und DJI Osmo 360 der 1. Generation (Linsentausch nur über den Service) – aus Wissen.",
    "Herstellerangabe Insta360 zur X5 (aus Wissen)."),
  "links": [L("Insta360", "https://www.insta360.com/de/product/insta360-x5"), AMZ("Insta360 X5")]
 },
 "alternativen": [
  A("DJI Osmo 360 (1. Generation)", "Großer quadratischer 360-Sensor, im Abverkauf günstig.")
 ],
 "worauf_achten": [
  "Der unsichtbare Selfie-Stick funktioniert nur mit passendem, dünnem Stick direkt unter der Kamera.",
  "Die App (Bildausschnitt, Export) ist wichtiger als die Hardware.",
  "Linsenschutz: 360-Linsen stehen vor und verkratzen leicht.",
  "Interner Speicher oder microSD."
 ],
 "vermeiden": [
  "Eine 360-Kamera als einzige Kamera kaufen – bei normalem Video ist jede gute Action-Cam schärfer.",
  "Ohne Linsenschutz ins Gelände gehen."
 ],
 "quellen": [
  Q("TechRadar: DJI Osmo 360 II vs Insta360 X6", "https://techradar.com/cameras/360-cameras/dji-osmo-360-ii-vs-insta360-x6", "test"),
  Q("TechRepublic: DJI Osmo 360 II vs Insta360 X6", "https://www.techrepublic.com/article/news-dji-osmo-360-ii-vs-insta360-x6/", "test"),
  Q("drohnen.de: Osmo 360 II vs Insta360 X6 – der große Vergleich 2026", "https://www.drohnen.de/88371/dji-osmo-360-ii-vs-insta360-x6-der-grosse-vergleich-2026/", "test"),
  Q("Engadget: Insta360 X6 review", "https://www.engadget.com/2234775/insta360-x6-review/", "test"),
  Q("Notebookcheck: Insta360 X6 Review", "https://www.notebookcheck.net/Insta360-X6-Review-A-near-perfect-360-camera-with-a-wild-price-tag.1395004.0.html", "test")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-09"
})

# 11 --------------------------------------------------------------------------
K.append({
 "id": "gimbal-kamera",
 "name": "Gimbal für Systemkameras",
 "warum_wichtig": "Ein Gimbal macht aus wackeligem Gehen ruhige Kamerafahrten – aber nur, wenn er zur Kamera passt und nicht so schwer ist, dass er im Schrank bleibt.",
 "gral": {
  "produkt": "DJI RS 5",
  "hersteller": "DJI",
  "preis_ca_eur": 570,
  "preis_hinweis": "Gimbal allein ca. 569 €; Combo mit Tracking-Modul ca. 619 £ (in Euro etwas mehr), Stand Nov 2026.",
  "warum": "Trägt bis 3 kg (Spiegellose mit f/2,8-Zoom), überarbeitete Balancier-Knöpfe und Teflon-Platten für schnelles Austarieren, rund 13–14 h Akku. Fstoppers kürt ihn zum besten Kamera-Gimbal 2026; seit Januar 2026 ersetzt er den RS 4 Pro als Standardmodell.",
  "einzigartig": E(
    "Eigenes Tracking-Modul mit eigener Kamera, das Personen verfolgt – unabhängig von Handy-App und Kameramarke.",
    "Gimbals von Zhiyun und Feiyu, die Motive meist nur über Handy-App oder Zusatzgeräte verfolgen (aus Wissen, Stand nicht geprüft).",
    "Digital Camera World-Test RS 5 (Tracking-Modul mit eigener Kamera, Preise)."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/rs-5"), AMZ("DJI RS 5")]
 },
 "preis_leistung": {
  "produkt": "DJI RS 4 Mini",
  "preis_ca_eur": 389,
  "preis_hinweis": "Startpreis 389 €, Combo mit Tracking-Modul 479 €; Restbestände oft günstiger.",
  "warum": "890 g leicht, trägt bis 2 kg, automatische Achsensperren und Hochformat ohne Umbau. Digital Camera World: „nichts daran ist Einsteiger-Niveau“.",
  "links": [L("DJI Deutschland", "https://www.dji.com/de/rs-4-mini"), AMZ("DJI RS 4 Mini")]
 },
 "geheimtipp": {
  "produkt": "Gyroflow (kostenlose Software) statt Gimbal",
  "preis_ca_eur": 0,
  "preis_hinweis": "Kostenlos, Open Source; braucht eine Kamera, die Bewegungsdaten speichert (u. a. viele Sony-, GoPro-, DJI- und Insta360-Modelle).",
  "warum": "Viele Kameras speichern die Daten ihres Lagesensors. Gyroflow rechnet damit Wackler am Rechner heraus – oft ruhiger als ein Gimbal und ohne ein Kilo Zusatzgewicht. Preis dafür: etwas Bildbeschnitt und Rechenzeit.",
  "worauf_die_leute_schwoeren": "Sinngemäß in Video-Foren: „Gyroflow plus kurze Belichtungszeit ersetzt beim Gehen oft den Gimbal“ – besonders bei Sony-Kameras und FPV-Drohnen (aus Wissen).",
  "einzigartig": E(
    "Stabilisiert nachträglich mit den echten Sensordaten der Kamera statt nur mit Bildanalyse – kostenlos, ohne Zusatzgerät.",
    "Jeder Hardware-Gimbal (Gewicht, Akku, Austarieren); einfache Stabilisierung in Schnittprogrammen (rät nur aus dem Bild).",
    "Projektseite gyroflow.xyz (aus Wissen)."),
  "links": [L("Gyroflow (Projektseite)", "https://gyroflow.xyz/")]
 },
 "alternativen": [
  A("Zhiyun Weebill 3S", "Sling-Bauform, gut für tiefe Kamerafahrten."),
  A("DJI RS 4 Pro (Abverkauf)", "Für schwerere Kameras über 3 kg.")
 ],
 "worauf_achten": [
  "Zuladung mit Reserve: Kamera + Objektiv + Mikrofon höchstens ca. 70 % der Angabe.",
  "Hochformat ohne Umbau (für Reels und TikTok).",
  "Eigengewicht des Gimbals – über 1,5 kg ermüdet schnell.",
  "Kamerasteuerung per Kabel oder Bluetooth für die eigene Kameramarke prüfen."
 ],
 "vermeiden": [
  "Ein Zoomobjektiv benutzen, das beim Zoomen länger wird – die Balance kippt.",
  "Systemkameras auf Handy-Gimbals setzen (ein Ratgeber berichtet von einer a7 IV auf einem Osmo Mobile 8 – das geht nicht)."
 ],
 "quellen": [
  Q("Fstoppers: The Best Gimbals and Stabilizers in 2026", "https://fstoppers.com/best-gimbals-and-stabilizers-2026", "presse"),
  Q("Digital Camera World: DJI RS 5 review", "https://www.digitalcameraworld.com/au/cameras/gimbals/dji-rs-5-review", "test"),
  Q("SlashGear: DJI RS 5 Review", "https://www.slashgear.com/2103542/dji-rs-5-review-gimbal-testing/", "test"),
  Q("Notebookcheck: DJI RS 5 global (569 €)", "https://www.notebookcheck.net/DJI-releases-Ronin-5-camera-stabiliser-globally.1215503.0.html", "presse"),
  Q("Digital Camera World: DJI RS 4 Mini review", "https://www.digitalcameraworld.com/cameras/gimbals/dji-rs-4-mini-review", "test"),
  Q("Tom's Guide: DJI RS 4 Mini review", "https://www.tomsguide.com/cameras-photography/dji-rs-4-mini-review-the-hands-free-gimbal-youve-been-waiting-for", "test")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (DJI erneuert die RS-Reihe meist zum Jahresanfang)"
})

# 12 --------------------------------------------------------------------------
K.append({
 "id": "gimbal-smartphone",
 "name": "Smartphone-Gimbal",
 "warum_wichtig": "Moderne Handys stabilisieren schon gut – ein Gimbal lohnt sich vor allem für Schwenks, Motivverfolgung und lange Kamerafahrten.",
 "gral": {
  "produkt": "DJI Osmo Mobile 8",
  "hersteller": "DJI",
  "preis_ca_eur": 150,
  "preis_hinweis": "Startpreis 159 €, im Handel ab ca. 130 €; Stand Nov 2026. Nicht verwechseln mit dem Osmo Mobile 8P (mit Fernbedienung).",
  "warum": "Endlos drehbare 360°-Schwenkachse für Rundum-Schwenks, Apple-DockKit (Motivverfolgung auch in der normalen iPhone-Kamera-App und in Video-Apps), sehr gute Gewichtsverteilung, robuste Verarbeitung. Tom's Guide: DJIs bester Handy-Gimbal; TechRadar: so gut wie teurere Hohem- und Insta360-Modelle.",
  "einzigartig": E(
    "Endloser 360°-Schwenk plus DockKit plus Klappdesign zu einem Preis, für den die Konkurrenz meist weniger bietet – die Stärke liegt im Paket, nicht in einer einzelnen Funktion.",
    "Osmo Mobile 7P (kein 360°-Schwenk, kein DockKit), teurere Hohem- und Insta360-Gimbals (ähnliche Funktionen, höherer Preis).",
    "Notebookcheck (360°-Schwenk und DockKit neu), TechRadar-Test."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/osmo-mobile-8"), AMZ("DJI Osmo Mobile 8")]
 },
 "preis_leistung": {
  "produkt": "DJI Osmo Mobile 7 (ohne „P“)",
  "preis_ca_eur": 90,
  "preis_hinweis": "ca. 80–100 € (aus Wissen, nicht einzeln geprüft).",
  "warum": "Gleiche Grundstabilisierung und DJI-App, aber ohne Tracking-Modul und 360°-Schwenk – reicht, wenn nur das Wackeln weg soll.",
  "links": [L("DJI Deutschland", "https://www.dji.com/de/osmo-mobile-7"), AMZ("DJI Osmo Mobile 7")]
 },
 "geheimtipp": {
  "produkt": "DJI Osmo Pocket 3 (statt Handy plus Gimbal)",
  "preis_ca_eur": None,
  "preis_hinweis": "Aktuellen Preis prüfen – möglicherweise gibt es inzwischen einen Nachfolger (aus Wissen).",
  "warum": "Wer vor allem vlogt, bekommt statt Gimbal plus Handy eine Taschenkamera mit 1-Zoll-Sensor und eingebautem Drei-Achsen-Gimbal – bei Nacht deutlich besser als jedes Handy, und das Handy bleibt frei für Anrufe.",
  "worauf_die_leute_schwoeren": "In Vlog-Foren eine der meistgelobten Kameras: „einschalten und filmen“, sehr gute Gesichtsverfolgung (sinngemäß, aus Wissen).",
  "einzigartig": E(
    "1-Zoll-Sensor mit mechanischem Drei-Achsen-Gimbal im Taschenformat.",
    "Jeder Handy-Gimbal (Bildqualität bleibt die des Handys), Action-Cams (nur elektronische Stabilisierung).",
    "Herstellerangaben DJI (aus Wissen)."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/osmo-pocket-3"), AMZ("DJI Osmo Pocket 3")]
 },
 "alternativen": [
  A("Insta360 Flow 2 Pro", "DockKit-Gimbal mit Insta360-App."),
  A("Hohem iSteady-Reihe", "Günstige Alternativen mit KI-Tracking.")
 ],
 "worauf_achten": [
  "Handygewicht und -breite mit Hülle (große Pro-Max-Modelle sind am Limit).",
  "DockKit gibt es nur am iPhone; Android braucht die Hersteller-App.",
  "Passt die Klemme an den dicken Kamerabuckel?",
  "Eingebautes Stativ und Verlängerung."
 ],
 "vermeiden": [
  "Einen Gimbal nur wegen leichten Wackelns kaufen – der Action-Modus moderner Handys reicht beim Gehen oft.",
  "Systemkameras auf Handy-Gimbals setzen."
 ],
 "quellen": [
  Q("Tom's Guide: DJI Osmo Mobile 8 review", "https://www.tomsguide.com/cameras-photography/dji-osmo-mobile-8-review", "test"),
  Q("PetaPixel: DJI Osmo Mobile 8 Review", "https://petapixel.com/2025/11/28/dji-osmo-mobile-8-review-a-smart-well-rounded-smartphone-gimbal", "test"),
  Q("TechRadar: DJI Osmo Mobile 8 review", "https://www.techradar.com/phones/phone-accessories/dji-osmo-mobile-8-review", "test"),
  Q("Notebookcheck: Osmo Mobile 8 mit DockKit und 360°-Schwenk", "https://www.notebookcheck.net/Osmo-Mobile-8-DJI-adds-Apple-DockKit-and-360-panning-support-to-popular-smartphone-camera-gimbal-series.1155803.0.html", "presse"),
  Q("Digital Camera World: DJI Osmo Mobile 8 review", "https://www.digitalcameraworld.com/cameras/gimbals/dji-osmo-mobile-8-review", "test")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-09"
})

# 13 --------------------------------------------------------------------------
K.append({
 "id": "funkmikrofon",
 "name": "Funkmikrofon (Ansteckmikro)",
 "warum_wichtig": "Zuschauer verzeihen ein mittelmäßiges Bild, aber keinen schlechten Ton – ein Ansteckmikro ist das wirksamste Upgrade für jedes Video.",
 "gral": {
  "produkt": "DJI Mic 3 (2 Sender, 1 Empfänger, Ladeschale)",
  "hersteller": "DJI",
  "preis_ca_eur": 309,
  "preis_hinweis": "Startpreis 309 €; Stand Nov 2026 im DJI Store prüfen.",
  "warum": "Kleinere Sender als beim Vorgänger, interne Aufnahme in 32-Bit-Float (auch als Doppeldatei), 32 GB pro Sender, automatische Pegelanpassung. Tom's Guide: „Goldstandard für Creator“, drohnen.de 92 %.",
  "einzigartig": E(
    "Bis zu vier Sender gleichzeitig an einem Empfänger – vier Personen auf getrennten Spuren mit einem System.",
    "Rode Wireless Pro und Wireless GO (Gen 3), Hollyland Lark M2S (jeweils zwei Sender).",
    "Engadget („can record four subjects at once“), DJI-Ankündigung (4 Sender, 8 Empfänger), foto-erhardt-Test."),
  "links": [L("DJI Store Deutschland", "https://store.dji.com/de/product/dji-mic-3-tx-rx?set_region=DE"), AMZ("DJI Mic 3")]
 },
 "preis_leistung": {
  "produkt": "Hollyland Lark M2S (Combo)",
  "preis_ca_eur": 120,
  "preis_hinweis": "ca. 100–140 € je nach Paket (Ultimate Combo ca. 138 €), Stand 2026.",
  "warum": "Sender wiegen nur rund 7 g, der Titan-Clip ist ohne Logo fast unsichtbar, 300 m Reichweite, rund 30 h mit Ladeschale, Rauschunterdrückung; für Handy und Kamera. Nachteil: keine interne Aufnahme als Sicherung.",
  "links": [L("Hollyland", "https://www.hollyland.com/"), AMZ("Hollyland Lark M2S Combo")]
 },
 "geheimtipp": {
  "produkt": "RØDE Wireless PRO",
  "preis_ca_eur": 280,
  "preis_hinweis": "Tom's Guide sah zuletzt 255 $ / 215 £; Euro ca. 250–300 € (aus Wissen) – also oft nicht teurer als das DJI Mic 3.",
  "warum": "Bringt Timecode (Ton und mehrere Kameras synchron), 32-Bit-Float-Aufnahme in den Sendern, Ladeschale und zwei Lavalier-Mikros im Paket – der Film-Workflow zum Creator-Preis.",
  "worauf_die_leute_schwoeren": "Filmer bevorzugen Rode wegen der verriegelbaren Mikrofonbuchse und der festen Clips – beim Interview reißt nichts ab; Creator nehmen eher DJI wegen kleinerer Sender und Handy-Anschluss (sinngemäß, Tom's Guide und Foren).",
  "einzigartig": E(
    "Verriegelbare 3,5-mm-Buchsen für Lavalier-Mikros plus Timecode – ein angestecktes Mikro kann sich beim Dreh nicht lösen.",
    "DJI Mic 3 und Hollyland Lark M2S (keine verriegelbare Buchse), Rode Wireless GO (Gen 3) (kein Timecode).",
    "Tom's Guide (verriegelbare Ports, Preis), DIYPhotography („GO Gen 3 ist ein Wireless Pro ohne Timecode“)."),
  "links": [L("RØDE", "https://rode.com/de/products/wirelesspro"), AMZ("Rode Wireless PRO")]
 },
 "alternativen": [
  A("RØDE Wireless GO (Gen 3)", "Wie das Pro mit 32-Bit-Float, aber ohne Timecode; Ladeschale extra."),
  A("Insta360 Mic Pro", "Laut PetaPixel 2026 stark bei Klang und Funktionen."),
  A("DJI Mic Mini", "Sehr klein und günstig, für Handy-Vlogs.")
 ],
 "worauf_achten": [
  "Interne Aufnahme als Sicherung (32-Bit-Float verhindert übersteuerten Ton).",
  "Anschluss: USB-C- oder Lightning-Stecker fürs Handy, 3,5 mm für die Kamera.",
  "Anzahl Sender (Interviews mit mehreren Personen).",
  "Ladeschale im Lieferumfang?",
  "Reichweite in der Praxis: Ein Körper zwischen Sender und Empfänger halbiert sie."
 ],
 "vermeiden": [
  "No-Name-Funkmikros: Aussetzer im vollen 2,4-GHz-Band (Messen, Konzerte).",
  "Mikro an reibender Kleidung befestigen – Clip und Fell-Windschutz richtig setzen.",
  "Rauschunterdrückung immer eingeschaltet lassen – klingt schnell blechern."
 ],
 "quellen": [
  Q("Tom's Guide: DJI Mic 3 review – the gold standard", "https://www.tomsguide.com/audio/dji-mic-3-review-the-gold-standard-for-content-creation", "test"),
  Q("Engadget: DJI Mic 3 can record four subjects at once", "https://www.engadget.com/audio/djis-much-smaller-mic-3-can-record-four-subjects-at-once-120032192.html", "presse"),
  Q("drohnen.de: DJI Mic 3 Test", "https://www.drohnen.de/65411/dji-mic-3-test/", "test"),
  Q("foto-erhardt: DJI Mic 3 Test und Vergleich", "https://www.foto-erhardt.de/blog/dji-mic-3-test-und-vergleich.html", "test"),
  Q("PetaPixel: The Best Wireless Microphones in 2026", "https://petapixel.com/2026/07/27/the-best-wireless-microphones-in-2026/", "presse"),
  Q("TechRadar: Hollyland Lark M2S review", "https://www.techradar.com/cameras/camera-accessories/hollyland-lark-m2s-review", "test"),
  Q("DIYPhotography: Wireless GO Gen 3 is basically a Wireless Pro without timecode", "https://www.diyphotography.net/?p=288119", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-08 (DJI bringt neue Mics meist im Spätsommer)"
})

# 14 --------------------------------------------------------------------------
K.append({
 "id": "licht-video",
 "name": "Dauerlicht für Video und Foto (COB-Leuchte)",
 "warum_wichtig": "Eine große, weiche Lichtquelle verbessert Videos zu Hause stärker als eine teurere Kamera – entscheidend sind Leistung, Farbtreue und ein leiser Lüfter.",
 "gral": {
  "produkt": "amaran 200x S (von Aputure)",
  "hersteller": "Aputure / amaran",
  "preis_ca_eur": 270,
  "preis_hinweis": "249 $ (März 2026); Euro ca. 250–300 € (aus Wissen).",
  "warum": "200 W Zweifarb-COB (warm bis kalt einstellbar) mit Bowens-Anschluss für Softboxen, sehr gute Farbwiedergabe und App-Steuerung (Sidus Link). PhotoWorkout empfiehlt ihn für anspruchsvolle Studioarbeit; CineD nennt ihn die Wahl für reines Weißlicht.",
  "einzigartig": E(
    "Keine echte Einzel-Funktion: Die Stärke ist 200-W-Leistung mit Bowens und App für rund 250 € – eingebunden ins größte Creator-Licht-System (Aputure/amaran) mit gemeinsamer App-Steuerung.",
    "Godox SL60IIBi (60 W), typische LED-Panels (keine Bowens-Lichtformer).",
    "PhotoWorkout (Preis, Empfehlung), CineD; Ökosystem aus Wissen."),
  "links": [L("Aputure / amaran", "https://www.aputure.com/"), AMZ("amaran 200x S")]
 },
 "preis_leistung": {
  "produkt": "Godox SL60IIBi",
  "preis_ca_eur": 160,
  "preis_hinweis": "169 $ (März 2026, Kopf mit Reflektor); Euro ca. 130–170 € (aus Wissen).",
  "warum": "Zweifarbig, leise, genaue Farben und genug Licht für Interviews und Produktfotos. Ofzen & Computing nennt ihn die beste Wahl für die meisten Creator.",
  "links": [L("Godox", "https://www.godox.com/"), AMZ("Godox SL60IIBi")]
 },
 "geheimtipp": {
  "produkt": "amaran 150c",
  "preis_ca_eur": 330,
  "preis_hinweis": "Einführung 359 $; Euro ca. 300–380 € (aus Wissen).",
  "warum": "Vollfarbe statt nur Weiß: jede Farbe plus Effekte (Blaulicht, Feuer, Fernseher) – Hauptlicht und farbiges Hintergrundlicht in einem Gerät. Pro Moviemaker gab 9/10: die günstigste kräftige Vollfarb-COB. Nachteile: kein Akkubetrieb, Kunststoffgehäuse.",
  "worauf_die_leute_schwoeren": "Für YouTube-Sets oft genannt: ein weißes Hauptlicht plus eine farbige Leuchte im Hintergrund – die 150c kann beides (sinngemäß, aus Wissen).",
  "einzigartig": E(
    "Volle RGBWW-Farbe mit COB-Leistung zum Preis üblicher Zweifarb-Leuchten.",
    "Godox SL60IIBi, amaran 200x S und amaran 60D S (nur Weißlicht).",
    "Pro Moviemaker-Test (Nov./Dez. 2023), CineD (Preis)."),
  "links": [L("Aputure / amaran", "https://www.aputure.com/"), AMZ("amaran 150c")]
 },
 "alternativen": [
  A("amaran 60D S", "Günstiges Tageslicht; laut Ratgebern Kunststoff und App-Probleme."),
  A("Softbox oder Light Dome mit Bowens", "Macht aus jeder COB-Leuchte erst weiches Licht – Pflichtzubehör.")
 ],
 "worauf_achten": [
  "Farbwiedergabe (CRI/TLCI ab 95) für natürliche Hauttöne.",
  "Lüftergeräusch – für Tonaufnahmen einen leisen Modus.",
  "Bowens-Anschluss für Softboxen.",
  "Zweifarbig statt nur Tageslicht, wenn Raumlampen mitleuchten.",
  "Akku- oder V-Mount-Betrieb, falls mobil gearbeitet wird."
 ],
 "vermeiden": [
  "Eine nackte COB-Leuchte ohne Softbox direkt aufs Gesicht richten.",
  "Billige LED-Panels ohne Farbwiedergabe-Angabe (grünlicher Hautton).",
  "Zu kleine Lichtformer – je größer die Fläche, desto weicher das Licht."
 ],
 "quellen": [
  Q("PhotoWorkout: Best Continuous Lights for Photography and Video", "https://www.photoworkout.com/?p=6288", "presse"),
  Q("Ofzen & Computing: 10 Best LED Video Lights (Jan. 2026)", "https://www.ofzenandcomputing.com/best-led-video-lights-january-2026/", "presse"),
  Q("Pro Moviemaker Nov./Dez. 2023 (amaran 150c, 9/10)", "https://online.bright-publishing.com/view/388094045/83/", "test"),
  Q("CineD: amaran 150c", "https://cined.com/?p=288170", "presse"),
  Q("Thomann: amaran 150c Kundenbewertungen", "https://www.thomann.de/ie/amaran_150c_eu_grey_reviews.htm", "presse"),
  Q("Digital Camera World: Best video lights in 2026", "https://www.digitalcameraworld.com/uk/buying-guides/best-video-lights", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-04 (Euro-Preise prüfen; Suchbudget war bei dieser Recherche erschöpft)"
})

# 15 --------------------------------------------------------------------------
K.append({
 "id": "ringlicht-schreibtisch",
 "name": "Ringlicht und Schreibtisch-Licht (Calls, Streaming, Selfies)",
 "warum_wichtig": "Für Videocalls und Streams zählt ein gleichmäßig beleuchtetes Gesicht ohne Schatten und Spiegelungen – mit wenig Platz auf dem Schreibtisch.",
 "gral": {
  "produkt": "Elgato Key Light",
  "hersteller": "Elgato (Corsair)",
  "preis_ca_eur": 190,
  "preis_hinweis": "ca. 170–200 € (aus Wissen); es gibt mehrere Generationen und Größen (Key Light, Key Light Mini, Key Light Neo).",
  "warum": "Flaches Panel an Tischklemme mit Teleskopstange, bis 2.800 Lumen, Helligkeit und Farbtemperatur per App, PC oder Stream Deck. Gilt in Streaming-Ratgebern als „Goldstandard“; Windows Central: platzsparend, aber teuer.",
  "einzigartig": E(
    "Licht direkt aus dem Stream-Deck-/Elgato-Ökosystem am PC steuern – per Tastendruck während der Sendung.",
    "Ringlichter und Panels von Neewer oder Ulanzi (meist nur Fernbedienung oder Handy-App) – aus Wissen.",
    "Windows Central-Test, StreamTechReviews, Elgato-Funktionsvergleich."),
  "links": [L("Elgato", "https://www.elgato.com/de/de/"), AMZ("Elgato Key Light")]
 },
 "preis_leistung": {
  "produkt": "Neewer Ringlicht 18 Zoll mit Stativ",
  "preis_ca_eur": 80,
  "preis_hinweis": "ca. 60–100 € (aus Wissen).",
  "warum": "Große, gleichmäßige Lichtfläche direkt um die Kamera – schattenarmes Gesicht für Selfies, Make-up und Calls, mit Handyhalter und Stativ. Nachteil: der typische Ring-Reflex in Augen und Brillengläsern.",
  "links": [L("Neewer", "https://neewer.com/"), AMZ("Neewer Ringlicht 18 Zoll")]
 },
 "geheimtipp": {
  "produkt": "Ulanzi VL49 (Mini-LED mit Akku)",
  "preis_ca_eur": 20,
  "preis_hinweis": "ca. 15–25 € (aus Wissen).",
  "warum": "Würfelgroße LED mit Akku, USB-C-Ladung und Kaltschuh – auf Kamera, Handygriff oder hinter den Monitor gesetzt. Zwei Stück (eine fürs Gesicht, eine als Hintergrundlicht) bringen oft mehr Wirkung als ein großes Ringlicht.",
  "worauf_die_leute_schwoeren": "In Foto- und Vlog-Foren eine der meistempfohlenen Billig-Leuchten: „Kauf zwei, eine fürs Gesicht, eine für den Hintergrund“ (sinngemäß, aus Wissen).",
  "einzigartig": E(
    "Keine Hightech-Funktion – sondern eine eigenständige Akku-Leuchte zum Preis eines Kinotickets, die überall hinpasst.",
    "Ringlichter und Panels, die an Stativ und Steckdose gebunden sind.",
    "Aus Wissen (Suchbudget erschöpft)."),
  "links": [L("Ulanzi", "https://www.ulanzi.com/"), AMZ("Ulanzi VL49")]
 },
 "alternativen": [
  A("Elgato Key Light Neo", "Kleineres, kantenbeleuchtetes Panel; in einem Ratgeber vom Januar 2026 Top-Wahl."),
  A("Elgato Key Light Mini", "Mit Akku, rund 800 Lumen, für unterwegs."),
  A("Fensterlicht", "Kostenlos und das weichste Licht – Schreibtisch seitlich zum Fenster stellen.", 0)
 ],
 "worauf_achten": [
  "Licht leicht über Augenhöhe und seitlich – nicht frontal von unten.",
  "Brillenträger: großes Panel seitlich statt Ringlicht (keine Ring-Reflexe).",
  "Flimmerfrei, auch bei Handy-Zeitlupe.",
  "Farbtemperatur an das Raumlicht anpassen (abends wärmer)."
 ],
 "vermeiden": [
  "Ein Ringlicht als einzige Lichtquelle für Brillenträger.",
  "Billige Ringlichter ohne Angabe zur Farbwiedergabe.",
  "Licht ohne Diffusor direkt in die Augen."
 ],
 "quellen": [
  Q("Windows Central: Elgato Key Light review", "https://www.windowscentral.com/elgato-key-light-review", "test"),
  Q("StreamTechReviews: Elgato Ring Light vs Key Light", "https://streamtechreviews.com/blog/ringlight", "test"),
  Q("Elgato: Lighting Feature Comparison", "https://help.elgato.com/hc/en-us/articles/4425173481485-Elgato-Lighting-Feature-Comparison", "hersteller"),
  Q("Ofzen & Computing: Best Ring Lights (Jan. 2026)", "https://www.ofzenandcomputing.com/best-ring-lights-january-2026/", "presse")
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-06 (Preise und Modellgenerationen prüfen; Suchbudget war erschöpft)"
})

# 16 --------------------------------------------------------------------------
K.append({
 "id": "smartphone-zubehoer",
 "name": "Smartphone-Fotozubehör (Kameragriff & Co.)",
 "warum_wichtig": "Das Handy ist für die meisten die Hauptkamera – ein guter Griff mit echtem Auslöser macht es ruhiger in der Hand und schneller bedienbar.",
 "gral": {
  "produkt": "ShiftCam SnapGrip",
  "hersteller": "ShiftCam",
  "preis_ca_eur": 75,
  "preis_hinweis": "ca. 60–90 € (aus Wissen).",
  "warum": "MagSafe-Griff, mit dem man das Handy wie eine Kamera hält, mit Bluetooth-Auslöser und eingebautem Akku; modular erweiterbar (Licht, Stativ). Trusted Reviews: macht Handy-Fotografie „deutlich spaßiger“; PetaPixel kritisiert den schwachen Kugelkopf.",
  "einzigartig": E(
    "Griff, Auslöser und MagSafe-Akku in einem – das Handy wird beim Fotografieren gleichzeitig geladen.",
    "TELESIN-Magnetgriff und Manfrotto TwistGrip (ohne Akku) – aus Wissen.",
    "Android Authority, Trusted Reviews, PetaPixel (Tests); Akku-Details aus Wissen."),
  "links": [L("ShiftCam", "https://shiftcam.com/"), AMZ("ShiftCam SnapGrip")]
 },
 "preis_leistung": {
  "produkt": "TELESIN Magnet-Kameragriff (MagSafe)",
  "preis_ca_eur": 35,
  "preis_hinweis": "ca. 25–40 € (aus Wissen).",
  "warum": "Im Ratgeber von Thirsty Bear (Sept. 2026) Redaktionstipp: MagSafe-Magnet, abnehmbare Funk-Fernbedienung und zweistufiger Auslöser (halb drücken = scharfstellen).",
  "links": [AMZ("TELESIN Magnetic Phone Camera Grip MagSafe")]
 },
 "geheimtipp": {
  "produkt": "DJI Mic Mini (Ansteckmikro mit USB-C-Empfänger)",
  "preis_ca_eur": 90,
  "preis_hinweis": "ca. 70–100 € mit einem Sender (aus Wissen).",
  "warum": "Der größte Sprung bei Handy-Videos kommt nicht von Vorsatzlinsen, sondern vom Ton: ein winziges Funk-Ansteckmikro mit Empfänger am USB-C-Anschluss macht Sprache auch im Wind verständlich – und kostet weniger als viele Griffe oder Linsen.",
  "worauf_die_leute_schwoeren": "Sinngemäß in Video-Foren: „Erst Ton, dann Licht, dann Bild“ – das Mikro ist das erste Zubehör, nicht das letzte (aus Wissen).",
  "einzigartig": E(
    "Die einzige Zubehör-Art hier, die nicht das Bild, sondern den Ton verbessert – und damit den Teil, über den Zuschauer am ehesten abschalten.",
    "Handygriffe, Vorsatzlinsen, Stative (verbessern den Ton gar nicht).",
    "Aus Wissen (Suchbudget erschöpft)."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/mic-mini"), AMZ("DJI Mic Mini")]
 },
 "alternativen": [
  A("Manfrotto TwistGrip", "Handyklemme mit Stativgewinde und Kaltschuh."),
  A("Ulanzi U-Rig Pro", "Günstiger Video-Käfig mit Platz für Licht und Mikro."),
  A("Moment Mobile Filmmaker Cage", "Profi-Käfig für ernsthafte Handy-Filme."),
  A("Leica LUX Grip", "Edler Bluetooth-Griff fürs iPhone mit Rädchen (aus Wissen).")
 ],
 "worauf_achten": [
  "MagSafe-Haltekraft – dicke Hüllen schwächen den Magneten.",
  "Zweistufiger Auslöser und Funktion mit der gewünschten Kamera-App.",
  "Verdeckt der Griff die Kamera-Taste neuerer iPhones?",
  "Kaltschuh für Licht oder Mikro.",
  "Gewicht – sonst bleibt der Griff zu Hause."
 ],
 "vermeiden": [
  "Billige Aufsteck-Linsen (Fisheye-/Makro-Klammern) – unscharf an den Rändern, und moderne Handys haben diese Brennweiten schon.",
  "Griffe mit Auslöser ohne Halbdruck-Funktion.",
  "Magnethalter am Motorrad – starke Vibrationen können die Bildstabilisierung von Handykameras beschädigen (Apple-Hinweis, aus Wissen)."
 ],
 "quellen": [
  Q("Android Authority: ShiftCam SnapGrip review", "https://www.androidauthority.com/shiftcam-snapgrip-magsafe-grip-review-3285696", "test"),
  Q("Trusted Reviews: ShiftCam SnapGrip Review", "https://www.trustedreviews.com/reviews/shiftcam-snapgrip", "test"),
  Q("PetaPixel: ShiftCam SnapGrip Review", "https://petapixel.com/2022/07/14/shiftcam-snapgrip-review-magsafe-enriches-mobile-photography", "test"),
  Q("Thirsty Bear: 8 Best Phone Camera Grips (Sept. 2026)", "https://www.thirstybear.com/best-phone-camera-grips/", "presse"),
  Q("Wex Photo Video: Best Smartphone Photography Accessories 2026", "https://www.wexphotovideo.com/blog/buying-guides/accessories/best-smartphone-photography-accessories/", "presse"),
  Q("Moment: Best MagSafe accessories", "https://shopmoment.com/reviews/best-magsafe-accessories", "presse")
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-09 (neue iPhone-Generation; Preise prüfen, Suchbudget war erschöpft)"
})
