# Foto & Video – Teil 1: Hilfsfunktionen und Kategorien 1–8 (Kameras, Objektive, Drohnen)
from urllib.parse import quote_plus

def L(shop, url):
    return {"shop": shop, "url": url}

def AMZ(suche):
    return L("Amazon.de (Suche, ohne Affiliate)", "https://www.amazon.de/s?k=" + quote_plus(suche))

def Q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}

def E(was, gegen, beleg):
    return {"was_nur_er_kann": was, "gegenueber": gegen, "beleg": beleg}

def A(produkt, wofuer, preis=None):
    return {"produkt": produkt, "wofuer": wofuer, "preis_ca_eur": preis}

MPB = L("MPB (Gebrauchtware mit Garantie)", "https://www.mpb.com/de-de")
CALUMET = L("Calumet (auch Gebraucht/Rückläufer)", "https://www.calumet.de/")

K = []

# 1 ---------------------------------------------------------------------------
K.append({
 "id": "kamera-einsteiger",
 "name": "Systemkamera für Einsteiger",
 "warum_wichtig": "Mit der ersten Kamera wählt man ein Objektiv-System, bei dem man oft viele Jahre bleibt – deshalb zählt nicht nur das Gehäuse, sondern auch, welche Objektive es dafür gibt.",
 "gral": {
  "produkt": "Canon EOS R50 (Kit mit RF-S 18-45 mm)",
  "hersteller": "Canon",
  "preis_ca_eur": 650,
  "preis_hinweis": "Kit ca. 650–800 €, Stand Nov 2026; in Aktionen schon um 400 € gesehen (Notebookcheck-Deal 13.04.2026).",
  "warum": "24-MP-APS-C-Sensor, Dual-Pixel-AF II, der Menschen, Tiere und Fahrzeuge erkennt, 4K/30 ohne Beschnitt aus 6K herunterskaliert, OLED-Sucher und seitlich schwenkbares Display bei rund 375 g. Auf Wunsch erklären die Menüs, was Blende und Belichtungszeit bewirken. Computer Bild führte das Kit als Preis-Leistungs-Sieger (83/100, Heft 12/2025), mehrere Kaufberater 2026 nennen sie die beste Einsteigerkamera.",
  "einzigartig": E(
    "Sucher, seitlich ausklappbares Selfie-Display und Motiverkennungs-AF in einem Gehäuse von nur rund 375 g – mit Sucher ist in dieser Klasse kaum etwas leichter.",
    "Nikon Z50 II (rund 550 g), Fujifilm X-T30 III (Display nur nach oben/unten klappbar), Sony ZV-E10 II und Fujifilm X-M5 (gar kein Sucher).",
    "Gewichte nach Herstellerangaben (aus Wissen); Einstufung als beste Einsteigerkamera: Obsbot-Ratgeber Juli 2026, Computer Bild 12/2025."),
  "links": [L("Canon Deutschland", "https://www.canon.de/cameras/eos-r50/"), AMZ("Canon EOS R50 Kit RF-S 18-45")]
 },
 "preis_leistung": {
  "produkt": "Canon EOS R100 (Kit mit RF-S 18-45 mm)",
  "preis_ca_eur": 450,
  "preis_hinweis": "ca. 400–500 € (aus Wissen, Stand Nov 2026 nicht einzeln geprüft).",
  "warum": "Günstigster Einstieg ins Canon-RF-System mit gleich großem APS-C-Sensor und denselben Objektiven. Abstriche: kein Touchscreen, festes Display, 4K nur mit starkem Beschnitt. Lohnt nur, wenn die R50 nicht gerade im Angebot ist.",
  "links": [L("Canon Deutschland", "https://www.canon.de/cameras/eos-r100/"), AMZ("Canon EOS R100 Kit")]
 },
 "geheimtipp": {
  "produkt": "Fujifilm X-M5 (Kit mit XC 15-45 mm)",
  "preis_ca_eur": 900,
  "preis_hinweis": "ca. 850–950 € mit Kitobjektiv (aus Wissen, bitte im Shop prüfen).",
  "warum": "Mehr fertige Bildgestaltung ab Werk: eigenes Wahlrad für Fujis Filmsimulationen, 26-MP-X-Trans-Sensor, starke Videofunktionen, nur rund 355 g. Wer JPEGs ohne Nachbearbeitung will, bekommt hier fürs gleiche Geld mehr Bildcharakter als bei Canon oder Sony dieser Klasse. Schwächen: kein Sucher, kleiner Akku.",
  "worauf_die_leute_schwoeren": "In der Fuji-Gemeinde schwören viele auf Filmsimulationen und geteilte „Rezepte“ (Einstellungs-Sets, die analoge Filme nachahmen): fotografieren und fertig, statt am Rechner zu entwickeln. Häufigste Kritik: fehlender Sucher (sinngemäß, aus Wissen).",
  "einzigartig": E(
    "Ein eigenes Wahlrad nur für Bildlooks (Filmsimulationen wie Classic Chrome, Reala Ace, Nostalgic Neg) – der Look wechselt so schnell wie die Belichtung.",
    "Canon R50/R100, Nikon Z50 II, Sony ZV-E10 II: Bildstile stecken dort im Menü, und keiner hat eine vergleichbar gepflegte Film-Bibliothek. (Innerhalb von Fujifilm haben auch X-T30 III und X-T50 das Rad.)",
    "TechRadar-Test X-M5 (Filmsimulations-Rad wie bei der X-T50); PetaPixel-Test X-T30 III."),
  "links": [L("Fujifilm X Deutschland", "https://www.fujifilm-x.com/de-de/products/cameras/x-m5/"), AMZ("Fujifilm X-M5 Kit")]
 },
 "alternativen": [
  A("Nikon Z50 II", "Wer einen kräftigen Griff, 4K/60 und später Nikon-Vollformat will; PetaPixel nennt sie die beste Einsteigerkamera."),
  A("Sony ZV-E10 II", "Video und Vlog zuerst, großes E-Mount-Objektivangebot; kein Sucher."),
  A("Fujifilm X-T30 III", "Fuji-Look mit Sucher und eingebautem Blitz (2025)."),
  A("OM System OM-D E-M10 Mark IV", "Klein, mit Bildstabilisator im Gehäuse – den haben R50, R100 und Z50 II nicht.")
 ],
 "worauf_achten": [
  "Objektivangebot des Systems: Sony E und Fujifilm X haben die meisten günstigen Fremdobjektive, Canon RF öffnet sich erst langsam.",
  "Sucher ja oder nein – in praller Sonne ist ein Display allein schwer abzulesen.",
  "Bildstabilisator im Gehäuse fehlt bei den meisten Einsteigern – dann stabilisierte Objektive (IS/VR/OSS) wählen.",
  "Akkulaufzeit (CIPA-Wert): kleine Gehäuse schaffen oft nur 300–450 Bilder – Ersatzakku einplanen.",
  "Statt zweitem Zoom lieber eine lichtstarke Festbrennweite dazukaufen."
 ],
 "vermeiden": [
  "Alte Spiegelreflex-Einsteiger (z. B. Canon EOS 2000D, Nikon D3500) neu kaufen – diese Systeme werden nicht weiterentwickelt.",
  "Bundles mit Billig-Zubehör (No-Name-Karte, Plastikstativ) – Lieferumfang und Preis einzeln vergleichen.",
  "Die R100 nur wegen des Preises nehmen und sich dann über fehlenden Touchscreen ärgern – lieber R50 im Angebot abwarten."
 ],
 "quellen": [
  Q("Fstoppers: The Best Cameras for Beginners in 2026", "https://fstoppers.com/best-cameras-beginners-2026", "presse"),
  Q("Stiftung Warentest: Digitalkameras im Test", "https://www.test.de/Digitalkameras-im-Test-1538975-detail/310000028560!IC20007-0712-00/", "test"),
  Q("billiger.de: Canon EOS R50 Kit Preisvergleich", "https://www.billiger.de/products/4355441628-canon-eos-r50-schwarz-rf-s-18-45-mm", "presse"),
  Q("Notebookcheck: Canon EOS R50 mit Objektiv für 399 € (Deal, 13.04.2026)", "https://www.notebookcheck.com/Deal-Canon-EOS-R50-mit-OLED-Sucher-und-Objektiv-gibts-jetzt-fuer-nur-399-Euro.1272877.0.html", "presse"),
  Q("TechRadar: Fujifilm X-M5 review", "https://www.techradar.com/cameras/mirrorless-cameras/fujifilm-x-m5-review", "test"),
  Q("Digital Camera World: Beginner camera for content creators 2026 (X-M5)", "https://www.digitalcameraworld.com/cameras/mirrorless-cameras/im-a-nikon-fanboy-but-this-tiny-fujifilm-is-the-beginner-camera-id-recommend-for-content-creators-in-2026", "presse"),
  Q("PetaPixel: Fujifilm X-T30 III Review", "https://petapixel.com/2025/10/22/fujifilm-x-t30-iii-review-same-price-nearly-the-same-camera", "test"),
  Q("RTINGS: Fujifilm X-M5 vs X-T30 III", "https://www.rtings.com/camera/tools/compare/fujifilm-x-m5-fujifilm-x-t30-iii/79128/118610", "test")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (R50-Nachfolger und Fujifilm-Neuheiten möglich)"
})

# 2 ---------------------------------------------------------------------------
K.append({
 "id": "kamera-mittelklasse",
 "name": "Vollformat-Allrounder (Mittelklasse)",
 "warum_wichtig": "Hier entscheidet sich, ob eine Kamera zehn Jahre für Familie, Reisen, Hochzeiten und Video reicht – Sensorqualität und Autofokus zählen mehr als jede Zusatzfunktion.",
 "gral": {
  "produkt": "Sony Alpha 7 V (Gehäuse)",
  "hersteller": "Sony",
  "preis_ca_eur": 2850,
  "preis_hinweis": "UVP 2.999 € (seit 02.12.2025), im Handel ab ca. 2.799 €, Stand Nov 2026.",
  "warum": "33-MP-Sensor mit teilweise gestapeltem Aufbau (schnelleres Auslesen) und in PetaPixel-Messungen dem größten Dynamikumfang der drei Mittelklasse-Rivalen. Auch im lautlosen elektronischen Serienmodus bleiben die RAWs bei voller 14-Bit-Qualität; 4K/60 ohne Überhitzung. Schwächen: kein RAW-Video, vergleichsweise schwer.",
  "einzigartig": E(
    "Elektronische Serien in voller 14-Bit-RAW-Qualität und RAW-Dateien ohne eingebrannte Rauschunterdrückung – das sauberste Ausgangsmaterial der Klasse.",
    "Canon EOS R6 Mark III (RAW mit eingebauter Rauschunterdrückung), Nikon Z6 III (deutlich weniger Dynamikumfang).",
    "PetaPixel: Mid-Range Showdown (03.12.2025) und Sensor-Vergleich (07.02.2026)."),
  "links": [L("Sony Europa (Pressemitteilung mit Preis)", "https://www.sony.eu/presscentre/sony-launches-alpha-7-v-and-fe-28-70mm-f35-56-oss-ii"), AMZ("Sony Alpha 7 V Gehäuse ILCE-7M5")]
 },
 "preis_leistung": {
  "produkt": "Nikon Z5 II (Gehäuse)",
  "preis_ca_eur": 1475,
  "preis_hinweis": "Gehäuse ca. 1.450–1.500 €, gebraucht ab ca. 1.390 € (Calumet), Stand Nov 2026.",
  "warum": "Vollformat mit 24,5 MP, Fünf-Achsen-Stabilisator, EXPEED-7-Prozessor der großen Nikon-Modelle und Autofokus bis −10 LW (fast Dunkelheit). Tom's Guide nennt sie „unschlagbar fürs Geld“. Abstriche: langsames Sensor-Auslesen (Verzerrung bei schnellen Schwenks), 4K/60 nur mit 1,5-fach-Beschnitt, mäßiger Akku.",
  "links": [L("Calumet (Händler)", "https://www.calumet.de/product/nikon-z5-ii"), AMZ("Nikon Z5 II Gehäuse")]
 },
 "geheimtipp": {
  "produkt": "Nikon Z6 III (Gehäuse)",
  "preis_ca_eur": 2000,
  "preis_hinweis": "In den USA auf ca. 2.000 $ gefallen; deutscher Straßenpreis ca. 1.900–2.100 € (aus Wissen geschätzt).",
  "warum": "Rund 800–900 € unter a7 V und R6 III gibt es einen teilweise gestapelten Sensor, interne 6K-RAW-Videos und laut Fstoppers einen Puffer für über 1.000 RAW-Bilder am Stück. Der Sensor hat weniger Dynamik als bei Sony und Canon – bei Sport, Familie und Video fällt das selten auf.",
  "worauf_die_leute_schwoeren": "Nach den Preissenkungen gilt die Z6 III als „Hybrid-Schnäppchen“: gelobt werden Sucher, Griff und Puffer; kritisiert Dynamikumfang und Auflösung (sinngemäß aus Fachpresse und Foren).",
  "einzigartig": E(
    "Sehr heller Sucher (laut Nikon bei Einführung bis 4.000 Nits, damals der hellste aller Kamerasucher) und über 1.000 RAW-Bilder Serie ohne Pause.",
    "Sony a7 V und Canon R6 Mark III (teurer, Sucher mit geringerer Spitzenhelligkeit – aus Wissen).",
    "Fstoppers „Nikon Z6 III in 2026“ (Puffer, Preis); Sucherhelligkeit: Nikon-Angabe 2024 (aus Wissen)."),
  "links": [L("Nikon Deutschland", "https://www.nikon.de/"), AMZ("Nikon Z6 III Gehäuse")]
 },
 "alternativen": [
  A("Canon EOS R6 Mark III", "Wer viel filmt: 7K-RAW intern; kann bei langen Aufnahmen thermisch begrenzen.", 2900),
  A("Panasonic Lumix S5 II", "Video-Hilfen und Stabilisator, Phasen-AF; laut Videomaker beste Video-Assistenz der Klasse."),
  A("Sony Alpha 7 IV (Abverkauf)", "Bewährt, großes Zubehörangebot, wenn deutlich unter 2.000 €.")
 ],
 "worauf_achten": [
  "Auslesezeit des Sensors (Rolling Shutter) für Video und elektronischen Verschluss.",
  "Dynamikumfang, wenn viel im Gegenlicht oder auf Hochzeiten fotografiert wird.",
  "RAW-Video und Überhitzungsverhalten, wenn lange Clips geplant sind.",
  "Zwei Kartenfächer für bezahlte Aufträge.",
  "Objektivpreise des Systems: Sony E hat die meisten Fremdhersteller, Nikon Z holt auf, Canon RF hat kaum Vollformat-AF-Fremdobjektive."
 ],
 "vermeiden": [
  "Die R6 Mark III für sehr lange 4K-Aufnahmen ohne Kühlung einplanen – Tests sehen dort thermische Grenzen.",
  "Die Z5 II für schnelle Action mit elektronischem Verschluss – das langsame Auslesen verzerrt Bewegungen.",
  "Grauimporte ohne EU-Garantie bei Gehäusen um 3.000 €."
 ],
 "quellen": [
  Q("PetaPixel: Mid-Range Showdown a7 V vs R6 III vs Z6 III", "https://petapixel.com/2025/12/03/mid-range-showdown-sony-a7-v-vs-canon-eos-r6-iii-vs-nikon-z6-iii", "test"),
  Q("PetaPixel: Which Mid-Range Camera Has the Best Image Sensor?", "https://petapixel.com/2026/02/07/which-mid-range-camera-has-the-best-image-sensor/", "test"),
  Q("DPReview: Sony a7 V review", "https://dpreview.com/reviews/sony-a7-v-review", "test"),
  Q("Notebookcheck: Sony A7 V startet (UVP 2.999 €)", "https://www.notebookcheck.com/Sony-A7-V-startet-als-Vollformat-Allrounder-mit-drastischen-Performance-Upgrades.1175428.0.html", "presse"),
  Q("Sony Europa: Alpha 7 V Pressemitteilung", "https://www.sony.eu/presscentre/sony-launches-alpha-7-v-and-fe-28-70mm-f35-56-oss-ii", "hersteller"),
  Q("Tom's Guide: Nikon Z5II review", "https://www.tomsguide.com/cameras-photography/mirrorless-cameras/nikon-z5ii-review", "test"),
  Q("Videomaker: Nikon Z5II review", "https://www.videomaker.com/reviews/cameras/nikon-z5ii-review-a-budget-camera-that-knows-exactly-what-it-is/", "test"),
  Q("Fstoppers: Nikon Z6 III in 2026 – still worth buying?", "https://fstoppers.com/reviews/nikon-z6-iii-2026-still-worth-buying-or-outclassed-sony-and-canon-901661", "presse"),
  Q("heise Preisvergleich: Nikon Z 5II Body", "https://preisvergleich.heise.de/nikon-z-5ii-body-voa170ae-a3462143.html?va=b", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (weitere Preissenkungen bzw. Z6-III-Nachfolger)"
})

# 3 ---------------------------------------------------------------------------
K.append({
 "id": "kamera-profi",
 "name": "Profi-Kamera (Sport, Natur, Aufträge)",
 "warum_wichtig": "Bei Profis kostet ein verpasster Moment Geld – hier zählen Geschwindigkeit, Autofokus-Treffsicherheit und Zuverlässigkeit mehr als der Preis.",
 "gral": {
  "produkt": "Canon EOS R5 Mark II (Gehäuse)",
  "hersteller": "Canon",
  "preis_ca_eur": 4600,
  "preis_hinweis": "UVP 4.799 €, im Handel meist ca. 4.600 €; einzelne Angebote deutlich darunter (Stand Nov 2026).",
  "warum": "45-MP-Sensor mit gestapeltem Aufbau, 30 Bilder/s mit Vorab-Aufnahme, 8K-RAW-Video und die Motiverkennung aus Canons Top-Modell R1. Digital Camera World und Amateur Photographer nennen sie die beste Profikamera; DPReview sieht sie wegen Sport-Einstellungen und Augensteuerung knapp vor der Nikon Z8. Firmware 1.3.0 (Mai 2026) brachte „Action Priority“ für Ballsportarten.",
  "einzigartig": E(
    "Augensteuerungs-Autofokus (Eye Control AF): Man blickt im Sucher auf ein Motiv, und die Kamera setzt den Fokus genau dorthin.",
    "Sony A1 II, Nikon Z8/Z9, Sony A7R VI – keine davon kann den Fokuspunkt per Blick steuern.",
    "Canon Europa (Eye Control AF beim R5 II), DPReview-Test (gleiche Version wie R1); Nutzer im Canon-Forum berichten aber von schwankender Zuverlässigkeit."),
  "links": [L("Canon Deutschland", "https://www.canon.de/cameras/eos-r5-mark-ii/index.html"), L("Canon Store", "https://www.canon.de/store/canon-eos-r5-mark-ii-gehause/6536C004/"), AMZ("Canon EOS R5 Mark II Gehäuse")]
 },
 "preis_leistung": {
  "produkt": "Nikon Z8 (Gehäuse)",
  "preis_ca_eur": 3800,
  "preis_hinweis": "US-Preis ca. 3.999 $; Euro-Straßenpreis ca. 3.600–4.000 € (aus Wissen geschätzt).",
  "warum": "Technik von Nikons Top-Modell Z9 (45,7 MP gestapelt, 8K intern, Motiverkennung inkl. Vögel) im kleineren Gehäuse. Digital Camera World sieht sie fast auf Augenhöhe mit der Sony A1 II zum gut halben Preis; Tierfotografen schätzen sie besonders. Sie hat gar keinen mechanischen Verschluss mehr, der verschleißen könnte.",
  "links": [L("Nikon Deutschland", "https://www.nikon.de/"), AMZ("Nikon Z8 Gehäuse")]
 },
 "geheimtipp": {
  "produkt": "Sony Alpha 1 (erste Generation, gebraucht)",
  "preis_ca_eur": 3200,
  "preis_hinweis": "Gebraucht bei Amazon USA ab 2.999 $ (YMCinema, 28.09.2026); in Deutschland gebraucht ca. 3.000–3.500 € (aus Wissen geschätzt).",
  "warum": "50 MP, 30 Bilder/s ohne Sucher-Unterbrechung und 8K-Video – das Flaggschiff von 2021 kostet gebraucht so viel wie eine neue Mittelklasse. Gegenüber einer neuen a7 V gibt es rund 50 % mehr Auflösung und echte Profi-Geschwindigkeit.",
  "worauf_die_leute_schwoeren": "Viele Sony-Nutzer halten die A1 II für Besitzer der A1 für kein Pflicht-Upgrade (TechRadar findet sie neben Z8 und R5 II überteuert) – deshalb landen gute A1 auf dem Gebrauchtmarkt.",
  "einzigartig": E(
    "50 MP und 30 Bilder/s ohne Blackout zum Gebrauchtpreis einer neuen Mittelklasse-Kamera.",
    "Neue Canon R5 II und Nikon Z8 (beide teurer und 45 MP), jede neue Kamera um 3.000 € (nur 24–33 MP).",
    "YMCinema 28.09.2026 (gebrauchte Alpha 1 ab 2.999 $); TechRadar-Test A1 II."),
  "links": [MPB, AMZ("Sony Alpha 1 ILCE-1")]
 },
 "alternativen": [
  A("Sony Alpha 1 II", "Das Maximum im Sony-System; laut TechRadar teuer im Vergleich."),
  A("Sony Alpha 7R VI", "Neu 2026: höchste Auflösung bei Sony für Landschaft und Studio."),
  A("Nikon Z9", "Mit eingebautem Hochformatgriff und großem Akku für lange Sporttage."),
  A("Canon EOS R1", "Canons Sport-Flaggschiff, wenn Geschwindigkeit wichtiger ist als Auflösung.")
 ],
 "worauf_achten": [
  "Gestapelter Sensor (schnelles Auslesen) für Sport und Vögel.",
  "CFexpress-Karten einplanen – sie kosten oft mehrere hundert Euro.",
  "Wetterschutz und Profi-Service des Herstellers (Canon CPS, Nikon NPS, Sony PRO Support).",
  "Akkulaufzeit bei 8K und Dauerserien – Ersatzakkus einplanen.",
  "Vorab-Aufnahme (Pre-Capture) für unvorhersehbare Momente."
 ],
 "vermeiden": [
  "Ein 5.000-€-Gehäuse mit Kitzoom betreiben – das meiste Potenzial bleibt liegen.",
  "Eye Control AF als Kaufgrund Nr. 1, ohne es vorher selbst zu testen – es funktioniert nicht bei allen Augen und Brillen gleich gut.",
  "Graumarktgeräte: Profi-Service gibt es meist nur mit EU-Garantie."
 ],
 "quellen": [
  Q("Digital Camera World: The best professional camera in 2026", "https://www.digitalcameraworld.com/buying-guides/the-best-cameras-for-professionals", "presse"),
  Q("DPReview: The best high-end cameras for 2026", "https://www.dpreview.com/?p=183047", "test"),
  Q("TechRadar: Sony A1 II review", "https://techradar.com/cameras/mirrorless-cameras/sony-a1-ii-review-a-refined-flagship", "test"),
  Q("Canon Europa: EOS R5 Mark II", "https://www.canon-europe.com/cameras/eos-r5-mark-ii/", "hersteller"),
  Q("Digital Camera World: Canon Eye Control AF", "https://www.digitalcameraworld.com/news/move-your-focus-point-with-your-eyeball-canons-eye-control-af-is-amazing", "presse"),
  Q("YMCinema: Used Sony full-frame cameras on Amazon (28.09.2026)", "https://ymcinema.com/2026/09/28/used-sony-full-frame-cameras-amazon/", "presse"),
  Q("heise Preisvergleich: Canon EOS R5 Mark II Body", "https://preisvergleich.heise.de/canon-eos-r5-mark-ii-body-6536c004-a3234190.html?va=b", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-02 (Nikon Z9 II und weitere Flaggschiffe erwartet)"
})

# 4 ---------------------------------------------------------------------------
K.append({
 "id": "kamera-gebraucht",
 "name": "Gebraucht-Tipp (bester Kauf aus zweiter Hand)",
 "warum_wichtig": "Kameras verlieren schnell an Preis, aber nur langsam an Können – gebraucht bekommt man oft eine ganze Klasse mehr fürs gleiche Geld.",
 "gral": {
  "produkt": "Sony Alpha 7 III (gebraucht)",
  "hersteller": "Sony",
  "preis_ca_eur": 900,
  "preis_hinweis": "US-Gebrauchtpreise 2026 ca. 850–1.300 $, bei Amazon USA im Sept. 2026 unter 1.000 $; in Deutschland ähnlich (aus Wissen geschätzt), Stand Nov 2026.",
  "warum": "24 MP Vollformat mit rückseitig belichtetem Sensor, verlässlichem Augen-AF, zwei SD-Fächern und für ihre Zeit großem Akku. Mehrere Gebraucht-Ratgeber 2026 nennen sie den besten Wert; das E-Bajonett bietet die größte Auswahl günstiger Fremdobjektive.",
  "einzigartig": E(
    "Vollformat unter 1.000 € mit Zugang zum größten Angebot an günstigen Autofokus-Objektiven (Sigma, Tamron, Viltrox, Samyang).",
    "Canon EOS RP/R (RF-Bajonett: kaum Vollformat-AF-Objektive von Fremdherstellern), Nikon Z6 (Fremdangebot erst im Aufbau).",
    "KEH-Ratgeber 2026, PhotographyTalk-Gebrauchtratgeber 2026, YMCinema 28.09.2026; Objektivlage aus Wissen."),
  "links": [MPB, CALUMET, AMZ("Sony Alpha 7 III gebraucht")]
 },
 "preis_leistung": {
  "produkt": "Canon EOS RP (gebraucht)",
  "preis_ca_eur": 500,
  "preis_hinweis": "ca. 450–600 € (aus Wissen).",
  "warum": "Der günstigste Weg ins Vollformat: 26 MP, nur rund 485 g, Dual-Pixel-AF. Akku schwach, 4K stark beschnitten – als reine Fotokamera kaum zu schlagen.",
  "links": [MPB, AMZ("Canon EOS RP gebraucht")]
 },
 "geheimtipp": {
  "produkt": "Sony Alpha 6700 (gebraucht)",
  "preis_ca_eur": 850,
  "preis_hinweis": "In den USA gebraucht ca. 900 $ (PhotographyTalk 2026); in Deutschland ähnlich (aus Wissen).",
  "warum": "KI-Autofokus der großen Sony-Modelle, 4K mit 120 B/s, 26 MP und Bildstabilisator in einem kleinen APS-C-Gehäuse. Wer mehr filmt als fotografiert, bekommt hier für ähnliches Geld modernere Technik als in einer A7 III.",
  "worauf_die_leute_schwoeren": "Der häufigste Einwand lautet sinngemäß: „Für etwas mehr bekommst du eine A7 III.“ Wer Video, Tier- und Vogel-AF und leichtes Gepäck will, nimmt trotzdem die a6700.",
  "einzigartig": E(
    "Eigener KI-Prozessor für die Motiverkennung (Menschen über die Körperhaltung, Tiere, Vögel, Insekten, Fahrzeuge) im APS-C-Gehäuse mit Stabilisator – zum Gebrauchtpreis.",
    "Sony A7 III, Canon EOS RP, Nikon Z6 (ältere AF-Generation ohne KI-Motiverkennung).",
    "Sony-Angaben (aus Wissen); Preisvergleich A7 III vs. a6700: PhotographyTalk 2026."),
  "links": [MPB, AMZ("Sony Alpha 6700 gebraucht")]
 },
 "alternativen": [
  A("Canon EOS R6 (1. Generation, gebraucht)", "Besserer AF und Stabilisator als die A7 III, 20 MP."),
  A("Nikon Z6 II (gebraucht)", "Nikon-Griff, zwei Kartenfächer, solide für Foto und Video."),
  A("Fujifilm X-T4 (gebraucht)", "Fuji-Look mit Stabilisator und Klappdisplay.")
 ],
 "worauf_achten": [
  "Auslösungen (Shutter Count) im Verhältnis zum Preis prüfen.",
  "Händler mit Garantie (MPB, Calumet, Foto Erhardt, Kundenretouren) vor Privatkauf.",
  "Sensor prüfen: bei Blende 16 gegen eine helle Wand fotografieren – Flecken und Kratzer sichtbar.",
  "Bajonett, Kartenfach und Display-Scharnier auf Abnutzung prüfen.",
  "Originalakkus altern – einen neuen Ersatzakku einplanen."
 ],
 "vermeiden": [
  "Angebote weit unter Marktpreis (Betrug oder Diebesgut).",
  "Kameras über 1.000 € ohne Rechnung.",
  "Objektive mit Pilz oder Schleier (gegen Licht durchschauen)."
 ],
 "quellen": [
  Q("PhotographyTalk: Sony A7 III Used Buying Guide 2026", "https://www.photographytalk.com/sony-a7-iii-used-buying-guide-is-it-still-worth-it-in-2026/", "presse"),
  Q("KEH: Best Digital Cameras to Buy Used in 2026", "https://www.keh.com/expert-advice/camera-gear/best-digital-cameras-to-buy-used-in-2026-buyers-guide/", "presse"),
  Q("YMCinema: a7 III unter 1.000 $, Alpha 1 ab 2.999 $ (28.09.2026)", "https://ymcinema.com/2026/09/28/used-sony-full-frame-cameras-amazon/", "presse"),
  Q("GearFocus: Best Used Mirrorless Camera Under $1000 in 2026", "https://gearfocus.com/blog/best-used-mirrorless-camera-under-1000", "presse"),
  Q("Fstoppers: The Best Used Cameras for Photographers in 2026", "https://fstoppers.com/best-used-cameras-photographers-2026", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (Gebrauchtpreise fallen meist nach neuen Modellen)"
})

# 5 ---------------------------------------------------------------------------
K.append({
 "id": "objektiv-zoom",
 "name": "Zoom-Objektive mit Kultstatus",
 "warum_wichtig": "Das Objektiv prägt das Bild stärker als das Gehäuse und überlebt mehrere Kameras – ein gutes Standardzoom ist die langlebigste Investition.",
 "gral": {
  "produkt": "Sigma 28-45 mm F1.8 DG DN | Art",
  "hersteller": "Sigma",
  "preis_ca_eur": 1200,
  "preis_hinweis": "Einführung 1.349 $ / 1.299 £; Euro-Straßenpreis ca. 1.100–1.300 € (aus Wissen); nur für Sony E und L-Mount.",
  "warum": "Das erste Vollformat-Zoom mit durchgehender Blende f/1,8 – so lichtstark wie gute Festbrennweiten, aber zoombar von 28 bis 45 mm. Tests loben Schärfe und geringe Verzeichnung; Naheinstellgrenze 30 cm über den ganzen Bereich. Nachteile: kleiner Zoombereich, groß und schwer.",
  "einzigartig": E(
    "Durchgehend f/1,8 als Zoom an Vollformat – ersetzt eine 28-, 35- und 40-mm-Festbrennweite.",
    "Sony FE 24-70 mm GM II und Tamron 28-75 G2 (f/2,8, also 1⅓ Blenden dunkler), Canon RF 28-70 mm f/2L (f/2, nur Canon).",
    "Digital Camera World: „world’s first constant-aperture f/1.8 zoom lens for full-frame“; Amateur Photographer, PetaPixel."),
  "links": [L("Sigma (Objektivübersicht)", "https://www.sigma-global.com/en/lenses/"), AMZ("Sigma 28-45mm F1.8 DG DN Art")]
 },
 "preis_leistung": {
  "produkt": "Tamron 28-75 mm F/2.8 Di III VXD G2",
  "preis_ca_eur": 700,
  "preis_hinweis": "Nikon Z ab ca. 699 €, Sony E ca. 680–850 €, Stand Nov 2026.",
  "warum": "f/2,8-Standardzoom für etwa die Hälfte eines Hersteller-Originals: testbericht.de-Schnitt 94/100 aus sechs Tests, Photoscala „Zoom-Preistipp für Nikon Z“, Opticallimits „fast geschenkt“. Kein Blendenring, kein Wetterschutz, Kunststoff-Tubus.",
  "links": [L("Tamron", "https://www.tamron.com/"), AMZ("Tamron 28-75mm F2.8 G2")]
 },
 "geheimtipp": {
  "produkt": "Sigma 18-50 mm F2.8 DC DN | Contemporary (APS-C)",
  "preis_ca_eur": 500,
  "preis_hinweis": "Sony E, Fuji X, L ca. 500–550 €; Canon RF in Aktionen ca. 480 €, Stand Nov 2026.",
  "warum": "Für APS-C-Kameras (R50, a6700, X-M5) der Ersatz fürs Kitobjektiv: durchgehend f/2,8 (wie ca. 27–75 mm), dabei kaum größer als ein Kitzoom. Foto Hits gab 99 % (Fuji-Version), eine Fachzeitschrift 10/10 Punkte für Preis/Leistung.",
  "worauf_die_leute_schwoeren": "Gilt in APS-C-Foren als „das erste Objektiv nach dem Kit“ – klein genug, um immer dabei zu sein. Kritik: kein Stabilisator.",
  "einzigartig": E(
    "Durchgehend f/2,8 bei nur rund 290 g – ein lichtstarkes Standardzoom in Kitzoom-Größe, für fast alle APS-C-Systeme inklusive Canon RF.",
    "Sony E 16-55 mm f/2,8 G und Fujifilm XF 16-55 mm f/2,8 (größer, teurer); Canon bietet für RF-S kein eigenes f/2,8-Zoom.",
    "testberichte.de (Foto Hits 99 %), Digital Camera World-Test; Gewicht aus Herstellerangabe (aus Wissen)."),
  "links": [L("Sigma (Objektivübersicht)", "https://www.sigma-global.com/en/lenses/"), AMZ("Sigma 18-50mm F2.8 DC DN Contemporary")]
 },
 "alternativen": [
  A("Sigma 18-35 mm F1.8 DC HSM Art", "Der APS-C-Kult aus der Spiegelreflex-Zeit: f/1,8 als Zoom, heute adaptiert."),
  A("Sony FE 24-70 mm F2.8 GM II", "Profi-Standard, sehr leicht für seine Klasse."),
  A("Canon RF 28-70 mm F2L", "Canons Pendant mit f/2, sehr schwer und teuer."),
  A("Sigma 24-70 mm F2.8 DG DN II Art", "Vollformat-Standardzoom, laut Tests ca. 1.199 $.")
 ],
 "worauf_achten": [
  "Anschluss und Sensorgröße: APS-C-Objektive an Vollformat bedeuten Beschnitt.",
  "Ob Fremdhersteller für das eigene System freigegeben sind (Canon RF nur ausgewählte).",
  "Bildstabilisator fehlt den meisten Fremd-Zooms – Gehäuse mit IBIS gleicht aus.",
  "Gewicht und Filtergewinde (67 mm bei Tamron/Sigma spart Filterkosten)."
 ],
 "vermeiden": [
  "Ein schweres Vollformat-Zoom an eine kleine APS-C-Kamera hängen, nur weil es „besser“ ist.",
  "Alte Spiegelreflex-Zooms adaptieren, wenn es eine spiegellose Version gibt (Autofokus langsamer).",
  "Billige Adapter ohne Firmware-Updates."
 ],
 "quellen": [
  Q("Digital Camera World: Sigma 28-45mm F1.8 DG DN Art review", "https://www.digitalcameraworld.com/reviews/sigma-28-45mm-f18-dg-dn-art-review", "test"),
  Q("PetaPixel: Sigma 28-45mm f/1.8 Review", "https://petapixel.com/2024/06/03/sigma-28-45mm-f-1-8-dg-dn-art-review-limited-zoom-maximum-light", "test"),
  Q("Amateur Photographer: Sigma 28-45mm F1.8 review", "https://amateurphotographer.com/review/sigma-28-45mm-f1-8-dg-dn-art-a-trailblazing-constant-aperture-zoom/", "test"),
  Q("testbericht.de: Tamron 28-75mm G2 (Sony E)", "https://www.testbericht.de/produkte/tamron-28-75-mm-f2-8-di-iii-vxd-g2-sony-e", "test"),
  Q("Opticallimits: Tamron 28-75mm G2 review", "https://opticallimits.com/sony/tamron-28-75mm-f-2-8-di-iii-vxd-g2-review", "test"),
  Q("testberichte.de: Sigma 18-50mm F2,8 DC DN", "https://www.testberichte.de/p/sigma-tests/18-50mm-f2-8-dc-dn-contemporary-testbericht.html", "test"),
  Q("Digital Camera World: Sigma 18-50mm F2.8 DC DN review", "https://www.digitalcameraworld.com/reviews/sigma-18-50mm-f28-dc-dn-or-c-review", "test"),
  Q("Fstoppers: Best Budget and Third-Party Lenses 2026", "https://fstoppers.com/best-budget-and-third-party-lenses-2026", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (Neuheiten zur CP+ 2027)"
})

# 6 ---------------------------------------------------------------------------
K.append({
 "id": "objektiv-festbrennweite",
 "name": "Festbrennweiten mit Kultstatus",
 "warum_wichtig": "Eine lichtstarke Festbrennweite ist der günstigste Weg zu unscharfem Hintergrund und guten Bildern bei wenig Licht – oft wichtiger als eine neue Kamera.",
 "gral": {
  "produkt": "Sigma 35 mm F1.4 DG II | Art",
  "hersteller": "Sigma",
  "preis_ca_eur": 1000,
  "preis_hinweis": "1.059 $ / 849 £ (Start 2026); Euro ca. 950–1.050 € (aus Wissen); für Sony E und L-Mount.",
  "warum": "Nachfolger der Linse, die 2012 den Kult um Sigmas Art-Reihe begründet hat: jetzt rund 525 g (etwa 20 % leichter), mit zwei Linearmotoren (HLA) für schnellen, leisen Fokus und schon bei f/1,4 bis zum Rand scharf. PetaPixel überschreibt den Test mit „Return of the King“, Dustin Abbott nennt sie „fast perfekt“.",
  "einzigartig": E(
    "Keine Funktion, die es sonst nirgends gibt – aber die Kombination aus Top-Schärfe bei Offenblende, gleichem Gewicht wie Sonys 35/1,4 GM und deutlich niedrigerem Preis hat derzeit kein anderes 35 mm.",
    "Sony FE 35 mm F1.4 GM (ca. 524 g, teurer), Sigma 35 mm F1.2 DG II (ca. 750 g).",
    "PetaPixel-Test 07.03.2026 und Meldung 23.02.2026, Dustin Abbott 02/2026; Gewichtsvergleich cameradecision.com."),
  "links": [L("Sigma (Produktseite)", "https://www.sigma-global.com/en/lenses/a026_35_14/"), AMZ("Sigma 35mm F1.4 DG II Art")]
 },
 "preis_leistung": {
  "produkt": "Sigma 56 mm F1.4 DC DN | Contemporary (APS-C)",
  "preis_ca_eur": 400,
  "preis_hinweis": "ca. 380–450 €, gebraucht ab ca. 380 €; für Sony E, Fuji X, Canon RF, Nikon Z, L und MFT.",
  "warum": "Das Porträtobjektiv für APS-C: entspricht etwa 85 mm, f/1,4 für weichen Hintergrund, klein und leicht. Tester nennen es eines der besten Porträtobjektive für Sony APS-C. Schwächen: grober manueller Fokus, kein Stabilisator.",
  "links": [L("Sigma (Produktseite USA)", "https://www.sigmaphoto.com/lenses/56mm-f1-4-dc-dn-c"), AMZ("Sigma 56mm F1.4 DC DN")]
 },
 "geheimtipp": {
  "produkt": "Viltrox AF 75 mm F1.8 EVO (APS-C)",
  "preis_ca_eur": 330,
  "preis_hinweis": "US-Preis 329 $; Euro ca. 300–350 € (aus Wissen), Stand Nov 2026.",
  "warum": "Für rund 330 € eines der schärfsten APS-C-Porträtobjektive (PhotoWorkout), sehr kompakt; Fstoppers: „liefert wirklich“. Mit ca. 112 mm Kleinbild-Entsprechung enger als das 56er – besser für Kopfporträts und Abstand zum Motiv.",
  "worauf_die_leute_schwoeren": "Viltrox gilt inzwischen als „das neue Sigma“: günstige, scharfe Linsen, Firmware per USB-C. Bedenken: Service und Langzeit-Ersatzteile in Europa (sinngemäß, Fstoppers „Viltrox Is Following the Sigma Playbook“).",
  "einzigartig": E(
    "Apochromatisch korrigiertes Porträt-Tele (APO) mit Autofokus für rund 330 € – kaum Farbsäume im Gegenlicht in dieser Preisklasse.",
    "Fujifilm XF 90 mm F2 und Sony E 70-350 (deutlich teurer bzw. lichtschwächer), Sigma 56 mm (anderer Bildwinkel).",
    "Fstoppers-Test, Dustin Abbott 06/2026, PhotoWorkout; APO-Bezeichnung laut Datenblatt (camerareviews.com)."),
  "links": [L("Viltrox", "https://viltrox.com/"), AMZ("Viltrox AF 75mm F1.8 EVO")]
 },
 "alternativen": [
  A("Canon RF 50 mm F1.8 STM", "Das klassische „Nifty Fifty“ – günstigster Einstieg in lichtstarke Festbrennweiten."),
  A("Sony FE 50 mm F1.4 GM", "Top-50-mm für Sony, mit 516 g leichter als Sigmas 50/1,4."),
  A("Sigma 35 mm F1.2 DG II Art", "Maximale Lichtstärke, dafür ca. 750 g."),
  A("Fujifilm XF 56 mm F1.2 R WR", "Fuji-Kult-Porträtobjektiv.")
 ],
 "worauf_achten": [
  "Brennweite nach Sensor umrechnen (APS-C ×1,5, Canon ×1,6).",
  "Autofokus-Motor (Linear/HLA/STM) – für Video leise und ohne Pumpen.",
  "Gewicht: f/1,2 ist meist deutlich schwerer als f/1,4.",
  "Blendenring mit abschaltbarer Rastung, wenn gefilmt wird."
 ],
 "vermeiden": [
  "Manuelle Billig-Objektive für bewegte Motive (Kinder, Haustiere).",
  "Nicht lizenzierte Fremdobjektive für Canon RF/Nikon Z – Firmware-Updates der Kamera können den AF stören (aus Wissen).",
  "f/1,2 kaufen und dann immer abblenden – Geld und Gewicht verschenkt."
 ],
 "quellen": [
  Q("PetaPixel: Sigma 35mm f/1.4 II Art Review – Return of the King", "https://petapixel.com/2026/03/07/sigma-35mm-f-1-4-ii-art-review-return-of-the-king/", "test"),
  Q("PetaPixel: Sigma 35mm f/1.4 DG II Art is 20% lighter", "https://petapixel.com/2026/02/23/sigmas-new-35mm-f-1-4-dg-ii-art-is-20-lighter-than-its-predecessor/", "presse"),
  Q("Dustin Abbott: Sigma 35mm F1.4 DG II Art review", "https://dustinabbott.net/2026/02/sigma-35mm-f1-4-dg-ii-art-review/", "test"),
  Q("Photozone: Sigma 56mm f/1.4 DC DN review", "https://photozone.de/sony-alpha-aps-c-lens-tests/1092-sigma56f14", "test"),
  Q("Kamerastore: Sigma 56mm f1.4 DC DN (Preis)", "https://kamerastore.com/products/sigma-56mm-f1-4-dc-dn-contemporary-canon-rf-s", "presse"),
  Q("Fstoppers: Viltrox AF 75mm f/1.8 review", "https://fstoppers.com/gear/viltrox-af-75mm-f18-review-329-portrait-lens-actually-delivers-902829", "test"),
  Q("Dustin Abbott: Viltrox EVO 75mm F1.8 E-mount review", "https://dustinabbott.net/2026/06/viltrox-evo-75mm-f1-8-e-mount-review/", "test"),
  Q("Fstoppers: Viltrox Is Following the Sigma Playbook", "https://fstoppers.com/gear/viltrox-following-sigma-playbook-and-why-should-pay-attention-719303", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (CP+ 2027)"
})

# 7 ---------------------------------------------------------------------------
K.append({
 "id": "drohne-c0",
 "name": "Drohne unter 250 g (EU-Klasse C0)",
 "warum_wichtig": "Mit C0-Kennzeichnung braucht man in der EU keinen Drohnenführerschein – nur Betreiber-Registrierung und Haftpflicht; darum zählt hier die beste Kamera bei kleinstem Gewicht.",
 "gral": {
  "produkt": "DJI Mini 5 Pro",
  "hersteller": "DJI",
  "preis_ca_eur": 720,
  "preis_hinweis": "UVP 799 €, Handel meist ca. 680–780 €; Fly More Combo mit RC-N3 999 €, mit RC 2 1.129 € (Stand Nov 2026).",
  "warum": "Erstmals ein 1-Zoll-Sensor (50 MP) in einer Mini-Drohne, 4K bis 120 B/s, drehbarer Gimbal für echtes Hochformat, LiDAR nach vorn für Hindernisse auch in der Dämmerung, bis 36 min Flugzeit mit Standardakku. drohnen.de 97 %, netzwelt Note 1,9; TechRadar: beste Drohne ohne Auflagen unter 250 g. EU-Klasse C0 mit Baumusterprüfbescheinigung.",
  "einzigartig": E(
    "1-Zoll-Kamerasensor bei C0-Einstufung – Bildqualität nahe der Air-Klasse, aber ohne Kompetenznachweis.",
    "DJI Mini 4 Pro und DJI Flip (kleinere Sensoren), DJI Mini 4K, DJI Neo 2 und alle Nicht-DJI-Minidrohnen.",
    "CineD (Vorstellung: 250 g mit 1-Zoll-Sensor), DJI-Datenblatt, TechRadar-Test."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/mini-5-pro"), AMZ("DJI Mini 5 Pro")]
 },
 "preis_leistung": {
  "produkt": "DJI Mini 4K",
  "preis_ca_eur": 270,
  "preis_hinweis": "ca. 250–300 € (aus Wissen, Stand Nov 2026 nicht einzeln geprüft).",
  "warum": "4K/30 mit Drei-Achsen-Gimbal, GPS-Rückkehr und rund 30 min Flugzeit zu einem Bruchteil der Mini 5 Pro. Keine Hinderniserkennung – Bäume bleiben das größte Risiko. Kaufberater 2026 empfehlen sie weiter für Einsteiger.",
  "links": [L("DJI Deutschland", "https://www.dji.com/de/mini-4k"), AMZ("DJI Mini 4K")]
 },
 "geheimtipp": {
  "produkt": "DJI Neo 2",
  "preis_ca_eur": 239,
  "preis_hinweis": "Drohne allein 239 € (vorher 199 €), Kombis teurer; Stand Nov 2026.",
  "warum": "Nur 151 g, startet aus der Hand, folgt per Gesten ohne Fernsteuerung und macht automatische Kamerafahrten – ideal für Wandern, Radfahren und Sport. Gegenüber der Neo 1 schärfer, mit Hinderniserkennung und Mini-Display. Schwächen: ca. 19 min Flugzeit, kein microSD-Fach.",
  "worauf_die_leute_schwoeren": "Für viele die Drohne, die man wirklich mitnimmt: Jackentasche, keine Fernsteuerung, in Sekunden in der Luft. Engadget nennt sie „die beste günstige Drohne“.",
  "einzigartig": E(
    "Fliegt ohne Handy und Fernsteuerung los (Handstart, Gestensteuerung) und filmt einen dabei selbst – unter 250 € und C0.",
    "DJI Mini 5 Pro und Mini 4K (brauchen Fernsteuerung oder App); Ähnliches kann sonst nur die teurere HoverAir X1.",
    "Notebookcheck-Test, Engadget-Test, Tom's Guide-Test (Gewicht 151 g, Preis 239 €)."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/neo-2"), AMZ("DJI Neo 2")]
 },
 "alternativen": [
  A("DJI Flip", "Faltbarer Propellerschutz-Rahmen, gut für Vlogs in der Nähe von Menschen."),
  A("DJI Mini 4 Pro (Restposten)", "Rundum-Hinderniserkennung zum gesunkenen Preis."),
  A("HoverAir X1 Pro", "Selfie-Drohne ohne Fernsteuerung, kein DJI.")
 ],
 "worauf_achten": [
  "C0-Klassenkennzeichnung auf der Drohne – nicht nur „unter 250 g“.",
  "Betreiber-Registrierung beim Luftfahrt-Bundesamt (Pflicht, sobald eine Kamera an Bord ist) und e-ID-Aufkleber.",
  "Drohnen-Haftpflichtversicherung (in Deutschland Pflicht).",
  "Hinderniserkennung: Mini 5 Pro rundum mit LiDAR, Mini 4K gar keine.",
  "Größere Akkus machen aus C0 schnell C1 – dann braucht man den Kompetenznachweis A1/A3."
 ],
 "vermeiden": [
  "„Plus“-Akkus an einer C0-Drohne betreiben – dann gilt sie nicht mehr als C0.",
  "No-Name-Drohnen ohne Klassenkennzeichnung aus Fernost-Shops.",
  "Ohne Blick in die amtliche Karte (dipul.de) fliegen – Flughäfen, Naturschutzgebiete, Menschenansammlungen sind tabu."
 ],
 "quellen": [
  Q("TechRadar: DJI Mini 5 Pro review", "https://www.techradar.com/cameras/drones/dji-mini-5-pro-review", "test"),
  Q("CineD: DJI Mini 5 Pro released – 1-inch sensor", "https://www.cined.com/dji-mini-5-pro-released-250g-drone-with-1-inch-type-50mp-sensor-4k-up-to-120fps-and-rotatable-gimbal/", "presse"),
  Q("drohnen.de: DJI Mini 5 Pro Test", "https://www.drohnen.de/66066/dji-mini-5-pro-test/", "test"),
  Q("drohnen.de: Mini 5 Pro Preisvergleich", "https://www.drohnen.de/88433/mini-5-pro-preis-crash/", "presse"),
  Q("netzwelt: DJI Mini 5 Pro Testbericht", "https://www.netzwelt.de/dji-mini-5-pro/testbericht.html", "test"),
  Q("T3: Mini 5 Pro – no longer truly sub-250 g", "https://www.t3.com/tech/drones/dji-mini-5-pro-review", "test"),
  Q("Notebookcheck: DJI Neo 2 im Test", "https://www.notebookcheck.com/Kamera-Drohne-DJI-Neo-2-mit-Mini-Display-im-Test-Was-die-Neo-1-haette-sein-sollen.1155772.0.html", "test"),
  Q("Engadget: DJI Neo 2 review", "https://www.engadget.com/cameras/dji-neo-2-review-the-best-budget-drone-is-now-even-better-120026045.html", "test"),
  Q("DJI: Mini 5 Pro Specs (EU-Klasse)", "https://www.dji.com/se/mini-5-pro/specs?set_region=SE", "hersteller")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-09 (DJI bringt neue Minis meist im Herbst)"
})

# 8 ---------------------------------------------------------------------------
K.append({
 "id": "drohne-c1-c2",
 "name": "Kameradrohne mit Führerschein (EU-Klasse C1/C2)",
 "warum_wichtig": "Wer professionell oder mit Tele filmen will, braucht mehr Kamera – dafür gelten Kompetenznachweis, Abstandsregeln und Remote-ID, die man vor dem Kauf kennen muss.",
 "gral": {
  "produkt": "DJI Mavic 4 Pro",
  "hersteller": "DJI",
  "preis_ca_eur": 1780,
  "preis_hinweis": "UVP 2.099 €, Handel ca. 1.740–1.790 €; Creator Combo mit RC Pro 2 ca. 3.539 € (Stand Nov 2026).",
  "warum": "Drei Kameras: 28 mm von Hasselblad mit 100 MP und 4/3-Sensor plus 70 mm und 168 mm Tele, 6K-Video, bis rund 51 min Flugzeit. Der Gimbal dreht 360° und erlaubt Hochformat und Rollbewegungen. Mehrere Kaufberater 2026 nennen sie die beste Drohne insgesamt. Mit 1.063 g Klasse C2 – das verlangt das A2-Fernpilotenzeugnis.",
  "einzigartig": E(
    "360°-Endlos-Gimbal plus drei Brennweiten in einer faltbaren Drohne – Rollen-Fahrten und echtes Hochformat ohne Bildverlust.",
    "DJI Air 3S (zwei Kameras, kein 360°-Gimbal), Autel EVO-Reihe, ältere Mavic 3 Pro.",
    "winfuture (Vorstellung: 360°-Gimbal, 3 Kameras), gsmarena (100+48+50 MP)."),
  "links": [L("DJI Deutschland", "https://www.dji.com/de/mavic-4-pro"), AMZ("DJI Mavic 4 Pro")]
 },
 "preis_leistung": {
  "produkt": "DJI Air 3S",
  "preis_ca_eur": 1000,
  "preis_hinweis": "Einführung 1.099 € (Okt. 2024), heute meist darunter – ca. 900–1.050 € (aus Wissen).",
  "warum": "1-Zoll-Hauptkamera plus 70-mm-Tele, LiDAR nach vorn, 724 g – Klasse C1: Der Online-Kompetenznachweis A1/A3 reicht, und man darf näher an Wohngebiete als mit C2. Etwa halb so teuer wie die Mavic 4 Pro.",
  "links": [L("DJI (Datenblatt)", "https://www.dji.com/air-3s/specs"), AMZ("DJI Air 3S")]
 },
 "geheimtipp": {
  "produkt": "DJI Mini 5 Pro Fly More Combo Plus (C1-Version)",
  "preis_ca_eur": None,
  "preis_hinweis": "Preis im DJI Store prüfen; liegt über dem Combo mit RC 2 (1.129 €). Die Plus-Akkus werden in Europa nicht einzeln verkauft.",
  "warum": "Dieselbe 1-Zoll-Mini, aber mit großen Plus-Akkus für deutlich längere Flüge – ab Werk als C1 zertifiziert. Wer ohnehin den A1/A3-Nachweis macht, bekommt fast Air-Bildqualität bei Mini-Gewicht, leiser und unauffälliger.",
  "worauf_die_leute_schwoeren": "In Foren raten viele sinngemäß: Wer fast nur mit Weitwinkel filmt, nimmt die Mini mit großen Akkus statt der Air – leichter, leiser, weniger auffällig (aus Wissen).",
  "einzigartig": E(
    "1-Zoll-Kamera plus die längste Flugzeit der Mini-Klasse, im Paket ab Werk als C1 zertifiziert.",
    "Mini 5 Pro mit Standardakku (36 min, C0), Air 3S (deutlich schwerer).",
    "Hinweise zur C0/C1-Einstufung je nach Kombi: DJI-Store-Seiten und Testberichte (TechRadar, T3)."),
  "links": [L("DJI Store Deutschland", "https://store.dji.com/de"), AMZ("DJI Mini 5 Pro Fly More Combo Plus")]
 },
 "alternativen": [
  A("DJI Avata 2", "FPV-Flugerlebnis mit Brille, eher Spaß als Fotografie."),
  A("DJI Mavic 3 Pro (gebraucht)", "Drei Kameras zum Gebrauchtpreis.")
 ],
 "worauf_achten": [
  "C1 (unter 900 g): EU-Kompetenznachweis A1/A3 online beim LBA; C2 (unter 4 kg): zusätzlich A2-Fernpilotenzeugnis mit Prüfung.",
  "Abstände: C2 im Betrieb A3 mindestens 150 m zu Wohn-, Gewerbe- und Erholungsgebieten.",
  "Direkte Fernidentifizierung (Remote ID) ist bei C1/C2 Pflicht und muss mit der Betreibernummer eingerichtet sein.",
  "Tele-Kameras (70/168 mm) bringen mehr Bildsprache als nur mehr Auflösung."
 ],
 "vermeiden": [
  "Eine C2-Drohne kaufen und vor allem in der Stadt fliegen wollen – die Auflagen sind streng.",
  "US- oder Fernost-Importe ohne EU-Klassenkennzeichnung – gelten als Bestandsdrohnen mit strengeren Regeln.",
  "Sich auf US-Testberichte zur Verfügbarkeit verlassen: In den USA bekommen neue DJI-Modelle keine Zulassung, in der EU sind sie normal erhältlich."
 ],
 "quellen": [
  Q("DroneXL: Mavic 4 Pro vs Air 3S", "https://dronexl.co/2025/06/26/dji-mavic-4-pro-vs-air-3s-drone", "test"),
  Q("Heliguy: DJI Mavic 4 Pro vs DJI Air 3S", "https://www.heliguy.com/blogs/posts/dji-mavic-4-pro-vs-dji-air-3s/", "test"),
  Q("dronelicense.eu: Mavic 4 Pro oder Air 3S (Zertifikate)", "https://www.dronelicense.eu/blogs/popular/dji-mavic-4-pro-or-dji-air-3s", "presse"),
  Q("winfuture: DJI Mavic 4 Pro vorgestellt", "https://winfuture.de/news,150898.html", "presse"),
  Q("drohnen.de: DJI Mavic 4 Pro Preise", "https://www.drohnen.de/60004/dji-mavic-4-pro-preise/", "presse"),
  Q("DJI: Air 3S Specs (C1)", "https://www.dji.com/air-3s/specs", "hersteller"),
  Q("Engadget: The best drone for 2026", "https://www.engadget.com/cameras/best-drone-120046775.html", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-05 (Mavic-/Air-Nachfolger erscheinen meist im Frühjahr)"
})
