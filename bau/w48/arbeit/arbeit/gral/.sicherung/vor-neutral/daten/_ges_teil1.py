# Teil 1 der Gesundheits-Daten (Kategorien 1-7). Wird von _ges_teil2.py importiert.
from urllib.parse import quote_plus

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q)}

def her(name, url):
    return {"shop": "Hersteller (" + name + ")", "url": url}

def rsuche(sub, q):
    return "https://www.reddit.com/r/" + sub + "/search/?q=" + quote_plus(q)

def pm(q):
    return "https://pubmed.ncbi.nlm.nih.gov/?term=" + quote_plus(q)

NP = "ca., Stand Nov 2026"

K = []

# 1 ---------------------------------------------------------------- Schlafmaske
K.append({
 "id": "schlafmaske",
 "name": "Schlafmaske (Dunkelheit)",
 "warum_wichtig": "Licht ist der stärkste Taktgeber der inneren Uhr; schon Straßenlaterne, Standby-LEDs oder früher Sonnenaufgang können den Schlaf flacher machen – eine gute Maske ist der billigste Hebel.",
 "gral": {
  "produkt": "Manta Sleep Mask",
  "hersteller": "Manta Sleep (USA)",
  "preis_ca_eur": 40,
  "preis_hinweis": "Grundmodell; Varianten mit Kühleinsätzen oder tieferen Schalen teurer (" + NP + ")",
  "warum": "Zwei gewölbte Augenschalen aus Schaum sitzen rund um die Augen statt darauf: kein Druck auf Lider und Wimpern, Augen können sich frei bewegen (REM-Phase). Laut Hersteller lässt sie praktisch kein Licht durch, weil die Schalen am Knochen rund ums Auge abschließen. In Schlaf-Foren ist sie die am häufigsten genannte Maske, wenn jemand nach „der einen, die wirklich dunkel ist“ fragt.",
  "einzigartig": {
   "was_nur_er_kann": "Die beiden Augenschalen sind einzeln auf dem Kopfband verschiebbar (Klett) – Abstand und Höhe lassen sich an jedes Gesicht anpassen, auch an breite oder schmale Augenpartien und Nasenrücken.",
   "gegenueber": "Mzoo, Tempur Sleep Mask, Alaska Bear und die meisten 3D-Masken: feste Schalen bzw. flacher Stoff, nicht verstellbar.",
   "beleg": "Herstellerbeschreibung und Foren-Erfahrungsberichte (aus Wissen, in diesem Lauf nicht online geprüft)."
  },
  "links": [her("Manta Sleep", "https://mantasleep.com/"), amz("Manta Sleep Mask")]
 },
 "preis_leistung": {
  "produkt": "Mzoo 3D-Schlafmaske (Memory-Schaum, gewölbte Augenmulden)",
  "preis_ca_eur": 15,
  "preis_hinweis": NP,
  "warum": "Gleiches Grundprinzip wie die Manta – Mulden statt Stoff auf dem Auge – zum Drittel des Preises. Für die meisten Gesichter dunkel genug; Schalen sind aber fest, an der Nase kann je nach Form etwas Licht durchkommen.",
  "links": [amz("Mzoo Schlafmaske")]
 },
 "geheimtipp": {
  "produkt": "Saugnapf-Verdunkelung für Fenster (z. B. Gro Anywhere Blind)",
  "preis_ca_eur": 30,
  "preis_hinweis": NP,
  "warum": "Statt nur die eigenen Augen abzudecken, wird das ganze Zimmer dunkel: nichts im Gesicht, nichts verrutscht nachts, und Partner oder Partnerin profitieren mit. Die Stoffbahn haftet mit Saugnäpfen an der Scheibe, ohne Bohren – ideal für Mietwohnung, Hotel und Sommer mit Sonnenaufgang um 5 Uhr.",
  "einzigartig": {
   "was_nur_er_kann": "Raumdunkelheit ohne Montage und ohne etwas am Kopf – mitnehmbar auf Reisen.",
   "gegenueber": "Jede Schlafmaske (wirkt nur, solange sie sitzt) und Verdunkelungsrollos (Montage, nicht mobil).",
   "beleg": "Produktprinzip aus Herstellerangaben; in Eltern-Foren seit Jahren der Standardtipp (aus Wissen)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß aus Schlaf- und Eltern-Foren: „Erst das Zimmer richtig dunkel machen, dann braucht man die Maske oft gar nicht mehr.“ Wer Masken nicht verträgt, landet hier.",
  "links": [amz("Gro Anywhere Blind Verdunkelung Saugnapf")]
 },
 "alternativen": [
  {"produkt": "Alaska Bear Seidenmaske", "wofuer": "Seitenschläfer, die flache, weiche Masken mögen", "preis_ca_eur": 12},
  {"produkt": "Tempur Sleep Mask", "wofuer": "weich gepolstert, schließt gut ab", "preis_ca_eur": 35},
  {"produkt": "Manta Sleep Mask Cool", "wofuer": "Kühleinsätze für warme Nächte oder Kopfschmerz-Neigung", "preis_ca_eur": 55}
 ],
 "worauf_achten": [
  "Augenmulden statt flachem Stoff, wenn Druck auf den Augen stört",
  "Dichtigkeit an der Nase – dort kommt bei den meisten Masken Licht herein",
  "flaches, verstellbares Band (Seitenschlaf, keine Schnalle am Hinterkopf)",
  "waschbar oder austauschbarer Bezug"
 ],
 "vermeiden": [
  "Masken mit eingebauten Kopfhörern als erste Wahl – meist dick, für Seitenschläfer unbequem",
  "zu straffes Band (Kopfdruck, Abdrücke am Morgen)",
  "Schlaf-Gadgets mit Lichtpuls-Versprechen ohne Studien"
 ],
 "quellen": [
  {"titel": "Cochrane Review: Nicht-medikamentöse Maßnahmen für besseren Schlaf auf der Intensivstation (Ohrstöpsel/Augenmasken, Evidenz niedrig, aber positiv)", "url": "https://doi.org/10.1002/14651858.CD008808.pub2", "art": "test"},
  {"titel": "Locihová u. a. 2018, Übersicht: Ohrstöpsel und Augenmaske verbessern Schlafqualität (PubMed-Suche)", "url": pm("Locihova earplugs eye mask sleep quality intensive care"), "art": "test"},
  {"titel": "r/sleep – Suche „eye mask“", "url": rsuche("sleep", "eye mask"), "art": "reddit"},
  {"titel": "Manta Sleep – Herstellerseite", "url": "https://mantasleep.com/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-06 (vor dem Sommer: Modelle und Preise)"
})

# 2 ---------------------------------------------------------------- Ohrstöpsel
K.append({
 "id": "ohrstoepsel-schlaf",
 "name": "Ohrstöpsel zum Schlafen",
 "warum_wichtig": "Nächtlicher Lärm weckt auch dann kurz auf, wenn man es nicht merkt; Ohrstöpsel sind neben der Maske das am besten untersuchte Schlaf-Hilfsmittel überhaupt.",
 "gral": {
  "produkt": "Ohropax Classic (Wachs-Watte)",
  "hersteller": "Ohropax GmbH (Deutschland)",
  "preis_ca_eur": 5,
  "preis_hinweis": "Packung mit 12 Paar, ca. 0,40 € pro Paar (" + NP + ")",
  "warum": "Kugeln aus Wachs und Watte, die man in der Hand anwärmt und flach auf den Gehörgang drückt. Sie dichten den Eingang ab, statt im Gehörgang zu drücken – darum für viele, denen Schaumstöpsel weh tun, die einzige Lösung. Sie stehen kaum heraus und sind deshalb seitenschläfertauglich. In Deutschland seit Generationen der Klassiker, auf den Seitenschläfer schwören.",
  "einzigartig": {
   "was_nur_er_kann": "Wachs-Watte-Mischung: formt sich durch Körperwärme exakt an die Ohrmuschel-Öffnung an und erzeugt keinen Druck im Gehörgang.",
   "gegenueber": "Schaumstoff-Stöpsel (Moldex, Howard Leight, 3M) drücken von innen; Silikon-Knete (Mack's Pillow Soft) dichtet ähnlich, ist aber klebriger und ohne Watte.",
   "beleg": "Herstellerangaben, Dämmwert laut Packung (aus Wissen, Wert auf der Packung prüfen)."
  },
  "links": [her("Ohropax", "https://www.ohropax.de/"), amz("Ohropax Classic")]
 },
 "preis_leistung": {
  "produkt": "Moldex Pura-Fit (Schaumstoff, Spenderbox)",
  "preis_ca_eur": 35,
  "preis_hinweis": "Box mit 200 Paar, ca. 0,15–0,20 € pro Paar (" + NP + ")",
  "warum": "Weicher, langsam aufgehender Schaumstoff mit sehr hohem Dämmwert (laut Hersteller SNR 36 dB, aus Wissen) – deutlich mehr als Wachs. In der Großpackung kostet das Paar nur Cent-Beträge, man kann also jede Nacht frische nehmen (hygienischer). In Reddit-Schlafthreads zusammen mit Howard Leight MAX der Standard für „ich wohne an einer Hauptstraße“.",
  "links": [her("Moldex", "https://www.moldex-europe.com/"), amz("Moldex Pura-Fit Spenderbox")]
 },
 "geheimtipp": {
  "produkt": "Schlaf-Otoplastik vom Hörakustiker (maßgefertigt, weiches Silikon)",
  "preis_ca_eur": 100,
  "preis_hinweis": "je nach Akustiker ca. 70–150 € pro Paar, hält mehrere Jahre (" + NP + ")",
  "warum": "Ein Abdruck vom eigenen Ohr, daraus wird ein weicher Stöpsel, der bündig in der Ohrmuschel liegt. Kein Drücken, kein Herausrutschen, wiederverwendbar – nach zwei bis drei Jahren billiger als jede Nacht neue Einweg-Stöpsel. Für Menschen, die Ohrstöpsel brauchen, aber keinen von der Stange vertragen.",
  "einzigartig": {
   "was_nur_er_kann": "Passt nur in genau dieses eine Ohr – exakte Form, liegt beim Seitenschlaf flach, auf Wunsch mit Filter für gewünschte Restlautstärke (z. B. Wecker hören).",
   "gegenueber": "Alle Fertig-Stöpsel (Schaum, Wachs, Silikon, Loop & Co.) haben Einheitsformen in wenigen Größen.",
   "beleg": "Angebot vieler Hörakustik-Ketten und Gehörschutz-Hersteller (aus Wissen)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Wer jahrelang mit Schaumstöpseln kämpft, schwört nach dem Wechsel auf die Maßanfertigung – „hätte ich das zehn Jahre früher gemacht“.",
  "links": [amz("Schlaf Otoplastik"), {"shop": "Info (Suche Hörakustiker)", "url": "https://www.google.com/search?q=" + quote_plus("Schlaf Otoplastik Hörakustiker")}]
 },
 "alternativen": [
  {"produkt": "Howard Leight MAX (Schaumstoff)", "wofuer": "sehr hoher Dämmwert, etwas fester", "preis_ca_eur": 30},
  {"produkt": "Mack's Pillow Soft (Silikon-Knete)", "wofuer": "Seitenschläfer, Wachs-Alternative", "preis_ca_eur": 8},
  {"produkt": "Mack's Slim Fit / Moldex Spark Plugs klein", "wofuer": "kleine Gehörgänge", "preis_ca_eur": 10},
  {"produkt": "Loop Dream", "wofuer": "wiederverwendbar, Seitenschlaf-Form, Design", "preis_ca_eur": 50}
 ],
 "worauf_achten": [
  "Dämmwert (SNR) – für Straßenlärm und Schnarchen eher 30+ dB",
  "Form zum Schlaftyp: Seitenschläfer brauchen flache Stöpsel (Wachs, Silikon, Maßanfertigung)",
  "Größe passend zum Gehörgang (es gibt Slim-/Small-Varianten)",
  "Einweg regelmäßig wechseln – Hygiene, sonst Gehörgangsentzündung möglich"
 ],
 "vermeiden": [
  "Schaumstöpsel ungerollt hineinschieben – erst dünn rollen, Ohr hochziehen, einsetzen",
  "„Schlaf-Earbuds“ mit Akku als Lärmschutz kaufen: dämmen oft weniger als Schaum für Cent-Beträge",
  "Stöpsel bei Ohrenschmerzen oder Ausfluss weiter benutzen – dann Ohrenarzt"
 ],
 "quellen": [
  {"titel": "WHO-Leitlinien Umgebungslärm für die Europäische Region (2018) – Nachtlärm und Schlaf", "url": "https://www.who.int/europe/publications/i/item/9789289053563", "art": "test"},
  {"titel": "Cochrane Review: Schlafförderung auf der Intensivstation (Ohrstöpsel)", "url": "https://doi.org/10.1002/14651858.CD008808.pub2", "art": "test"},
  {"titel": "r/sleep – Suche „earplugs“", "url": rsuche("sleep", "earplugs"), "art": "reddit"},
  {"titel": "Ohropax – Herstellerseite", "url": "https://www.ohropax.de/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-11"
})

# 3 ---------------------------------------------------------------- Tageslichtlampe
K.append({
 "id": "tageslichtlampe",
 "name": "Tageslichtlampe (Lichttherapie im Winter)",
 "warum_wichtig": "Helles Licht am Morgen ist eines der wenigen Wohlbefindens-Mittel mit soliden Studien gegen den Winter-Durchhänger; die Lampe muss dafür aber wirklich hell genug sein.",
 "gral": {
  "produkt": "Lumie Vitamin L",
  "hersteller": "Lumie (Großbritannien)",
  "preis_ca_eur": 130,
  "preis_hinweis": NP,
  "warum": "Spezialanbieter für Lichttherapie mit medizinischer Zulassung als Medizinprodukt. Laut Hersteller 10.000 Lux in kurzem Abstand (aus Wissen: ca. 25 cm), UV-gefiltert, flach genug für Schreibtisch oder Frühstückstisch. Studien arbeiten meist mit 10.000 Lux für etwa 30 Minuten am Morgen – genau dafür ist die Lampe gebaut.",
  "einzigartig": {
   "was_nur_er_kann": "Lumie ist einer der wenigen Hersteller, der ausschließlich Licht-Gesundheitsgeräte baut und Lux-Werte mit Abstand offen angibt; die Vitamin L kann stehen oder liegen, damit das Licht leicht von oben kommt.",
   "gegenueber": "Viele Billiglampen geben „10.000 Lux“ ohne Abstand an (gemessen direkt an der Scheibe) – auf Sitzabstand bleibt oft nur ein Bruchteil.",
   "beleg": "Herstellerangaben (aus Wissen, in diesem Lauf nicht online geprüft)."
  },
  "links": [her("Lumie", "https://www.lumie.com/"), amz("Lumie Vitamin L")]
 },
 "preis_leistung": {
  "produkt": "Beurer TL 50 (Tageslichtlampe, Medizinprodukt)",
  "preis_ca_eur": 65,
  "preis_hinweis": NP,
  "warum": "Deutscher Gesundheitsgeräte-Hersteller, als Medizinprodukt gekennzeichnet, UV-frei, 10.000 Lux laut Hersteller. Kleinere Leuchtfläche als Lumie, man muss also näher heran (Abstand in der Anleitung prüfen) – für den Preis aber eine seriöse Lösung.",
  "links": [her("Beurer", "https://www.beurer.com/"), amz("Beurer TL 50")]
 },
 "geheimtipp": {
  "produkt": "30 Minuten Tageslicht draußen am Vormittag",
  "preis_ca_eur": 0,
  "preis_hinweis": "kostenlos",
  "warum": "Selbst ein bewölkter Wintertag liefert draußen ein Vielfaches der Helligkeit eines beleuchteten Zimmers (Zimmer: einige hundert Lux, draußen oft mehrere tausend). Ein Spaziergang am Vormittag verbindet Licht mit Bewegung – beides hilft dem Tagesrhythmus. Die Lampe ist der Ersatz für Tage, an denen das nicht geht.",
  "einzigartig": {
   "was_nur_er_kann": "Natürliches Lichtspektrum plus Bewegung plus frische Luft, ohne Kosten und ohne Gerät.",
   "gegenueber": "Jede Tageslichtlampe (feste Fläche, man sitzt still davor).",
   "beleg": "Lux-Größenordnungen aus der Lichtmesstechnik; Wirkung von Morgenlicht auf die innere Uhr gut beschrieben (aus Wissen)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß aus Foren zur Winterdepression: „Lampe gleich nach dem Aufstehen, jeden Tag, nicht nur wenn es schlecht geht – und an hellen Tagen lieber raus.“",
  "links": [{"shop": "Info (PubMed: Lichttherapie)", "url": pm("bright light therapy seasonal affective disorder meta-analysis")}]
 },
 "alternativen": [
  {"produkt": "Lumie Bodyclock (Lichtwecker)", "wofuer": "sanftes Aufwachen mit Sonnenaufgangs-Licht – andere Wirkung als 10.000-Lux-Therapie", "preis_ca_eur": 120},
  {"produkt": "Philips Wake-up Light", "wofuer": "Lichtwecker mit Radio", "preis_ca_eur": 100},
  {"produkt": "Carex Day-Light Classic Plus", "wofuer": "große Fläche, Licht von oben – in Deutschland meist nur als Import", "preis_ca_eur": 150}
 ],
 "worauf_achten": [
  "10.000 Lux MIT Abstandsangabe (realistisch 25–50 cm)",
  "als Medizinprodukt gekennzeichnet, UV-gefiltert",
  "große Leuchtfläche – je größer, desto bequemer der Abstand",
  "Licht leicht von oben, nicht direkt in die Augen starren",
  "morgens nutzen; abends kann helles Licht den Schlaf verschieben"
 ],
 "vermeiden": [
  "kleine „10.000-Lux“-Lampen ohne Abstandsangabe",
  "farbige oder blaue Mini-Lampen mit Wellness-Versprechen",
  "bei bipolarer Erkrankung, Augenerkrankungen oder lichtempfindlich machenden Medikamenten ohne ärztliche Rücksprache anfangen"
 ],
 "quellen": [
  {"titel": "Golden u. a. 2005, Metaanalyse Lichttherapie bei Stimmungsstörungen (PubMed-Suche)", "url": pm("Golden 2005 light therapy mood disorders meta-analysis"), "art": "test"},
  {"titel": "r/depression – Suche „light box 10000 lux“", "url": rsuche("depression", "light box 10000 lux"), "art": "reddit"},
  {"titel": "Lumie – Herstellerseite", "url": "https://www.lumie.com/", "art": "hersteller"},
  {"titel": "Beurer – Herstellerseite", "url": "https://www.beurer.com/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-10 (vor der nächsten Wintersaison)"
})

# 4 ---------------------------------------------------------------- Bürostuhl
K.append({
 "id": "buerostuhl",
 "name": "Bürostuhl",
 "warum_wichtig": "Wer täglich acht Stunden sitzt, verbringt auf dem Stuhl mehr Zeit als im Bett; ein Stuhl, der sich an den Körper anpasst, entlastet Rücken, Nacken und Schultern.",
 "gral": {
  "produkt": "Steelcase Leap (V2)",
  "hersteller": "Steelcase (USA)",
  "preis_ca_eur": 1300,
  "preis_hinweis": "neu, je nach Ausstattung ca. 1.100–1.600 € (" + NP + ")",
  "warum": "In r/OfficeChairs seit Jahren der „Allrounder, mit dem man nichts falsch macht“: Sitztiefe, Lordosenstütze, Armlehnen in vier Richtungen und Rückenspannung einstellbar, passt sehr vielen Körpergrößen. Langlebig – gebrauchte Exemplare aus Büros laufen nach zehn Jahren noch, Ersatzteile sind erhältlich. Lange Herstellergarantie (aus Wissen: bis 12 Jahre, Bedingungen prüfen).",
  "einzigartig": {
   "was_nur_er_kann": "„LiveBack“-Rückenlehne, die ihre Form mit der Wirbelsäule verändert, plus „Natural Glide“: beim Zurücklehnen gleitet die Sitzfläche nach vorn, sodass Blick und Hände am Bildschirm bleiben.",
   "gegenueber": "Herman Miller Aeron (feste Netzschale, Sitz gleitet nicht), Herman Miller Embody, Steelcase Gesture, alle Gaming-Stühle.",
   "beleg": "Steelcase-Produktbeschreibung; Community-Konsens r/OfficeChairs (aus Wissen)."
  },
  "links": [her("Steelcase", "https://www.steelcase.com/"), amz("Steelcase Leap V2")]
 },
 "preis_leistung": {
  "produkt": "Sihoo Doro C300",
  "preis_ca_eur": 280,
  "preis_hinweis": NP,
  "warum": "Neuer Netzstuhl der unteren Mittelklasse mit dynamischer Lordosenstütze, die den Bewegungen folgt, verstellbaren Armlehnen und Wippmechanik. In Foren oft als bester Neukauf unter 300 € genannt – deutlich besser als Discounter-Stühle, aber nicht auf Steelcase-Niveau bei Haltbarkeit und Einstellbreite.",
  "links": [amz("Sihoo Doro C300")]
 },
 "geheimtipp": {
  "produkt": "Gebrauchter Steelcase Leap V2 vom Büromöbel-Händler (aufbereitet)",
  "preis_ca_eur": 450,
  "preis_hinweis": "ca. 350–600 € je nach Zustand, oft mit Händlergarantie (" + NP + ")",
  "warum": "Für wenig mehr als einen neuen Mittelklasse-Stuhl bekommt man den Stuhl, der neu über 1.000 € kostet. Büros tauschen Möbel bei Umzügen oft nach wenigen Jahren aus; spezialisierte Händler reinigen, ersetzen Polster und Gasfedern. Das ist der meistgegebene Rat in r/OfficeChairs: „Kauf gebraucht High-End statt neu Mittelklasse.“",
  "einzigartig": {
   "was_nur_er_kann": "Volle Leap-Mechanik (LiveBack, Natural Glide, 4D-Armlehnen) zum Preis eines neuen China-Netzstuhls – Ersatzteile vom Original-Hersteller bleiben erhältlich.",
   "gegenueber": "Sihoo, Flexispot, Hbada und andere Neu-Stühle bis 500 €: weniger Einstellmöglichkeiten, kürzere Lebensdauer, Ersatzteile oft schwer zu bekommen.",
   "beleg": "Community-Konsens r/OfficeChairs; Gebraucht-Preise aus Kleinanzeigen und Händlerangeboten (aus Wissen, schwankt)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: „Leap V2 oder Aeron gebraucht – und nie wieder einen Stuhl kaufen.“ Gaming-Stühle im Rennsitz-Look gelten dort als Fehlkauf.",
  "links": [amz("Steelcase Leap gebraucht"), {"shop": "Kleinanzeigen (Suche)", "url": "https://www.kleinanzeigen.de/s-steelcase-leap/k0"}]
 },
 "alternativen": [
  {"produkt": "Herman Miller Aeron", "wofuer": "Netzsitz, gut bei Wärme; Größe A/B/C passend wählen", "preis_ca_eur": 1500},
  {"produkt": "Steelcase Gesture", "wofuer": "beste Armlehnen (Tablet, Handy, Laptop auf dem Schoß)", "preis_ca_eur": 1400},
  {"produkt": "Steelcase Series 2", "wofuer": "Steelcase-Qualität günstiger, weniger Einstellungen", "preis_ca_eur": 600},
  {"produkt": "Herman Miller Embody", "wofuer": "viel Bewegung im Sitzen, lange Sessions", "preis_ca_eur": 1800}
 ],
 "worauf_achten": [
  "Sitztiefe verstellbar (zwei bis drei Finger zwischen Sitzkante und Kniekehle)",
  "Lordosenstütze in der Höhe einstellbar",
  "Armlehnen so tief, dass sie unter die Tischplatte passen",
  "Rückenspannung zum Körpergewicht einstellbar, Wippen möglich",
  "Garantie und Ersatzteile (Gasfeder, Rollen, Polster)"
 ],
 "vermeiden": [
  "Gaming-Stühle im Rennsitz-Stil (Schalensitz, Seitenwangen, Kissen statt Lordosen-Einstellung)",
  "Stühle ohne einstellbare Sitztiefe bei Körpergröße unter 1,65 m oder über 1,90 m",
  "Kauf ohne Probesitzen bzw. ohne Rückgaberecht",
  "Kopfstütze als Hauptargument – beim Arbeiten sitzt man nach vorn"
 ],
 "quellen": [
  {"titel": "r/OfficeChairs – Suche „Leap V2 used“", "url": rsuche("OfficeChairs", "Leap V2 used"), "art": "reddit"},
  {"titel": "Steelcase – Herstellerseite", "url": "https://www.steelcase.com/", "art": "hersteller"},
  {"titel": "BAuA – Bildschirmarbeit ergonomisch gestalten", "url": "https://www.baua.de/", "art": "presse"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-09 (Steelcase/Herman-Miller-Modellpflege, Gebrauchtpreise)"
})

# 5 ---------------------------------------------------------------- Stehschreibtisch
K.append({
 "id": "stehschreibtisch",
 "name": "Höhenverstellbarer Schreibtisch",
 "warum_wichtig": "Der Wechsel zwischen Sitzen und Stehen unterbricht langes Sitzen; Studien zeigen etwa eineinhalb bis zwei Stunden weniger Sitzzeit pro Tag – dass Stehen allein gesünder macht, ist dagegen nicht belegt.",
 "gral": {
  "produkt": "Flexispot E7 (Untergestell)",
  "hersteller": "Flexispot (China, EU-Vertrieb)",
  "preis_ca_eur": 400,
  "preis_hinweis": "nur Gestell; Tischplatte extra (" + NP + ")",
  "warum": "In Foren der meistempfohlene Elektro-Rahmen für zu Hause: zwei Motoren, dreistufige Säulen, laut Hersteller rund 125 kg Traglast und ein Höhenbereich von etwa 58 bis 123 cm (aus Wissen). Stabil genug für zwei Monitore, mit Speicherplätzen für Sitz- und Stehhöhe und Kollisionsschutz.",
  "einzigartig": {
   "was_nur_er_kann": "Dreistufige Säulen geben einen besonders großen Hubbereich – sehr kleine und sehr große Menschen kommen auf ihre ergonomische Höhe, auch im Stehen mit Schuhen.",
   "gegenueber": "Zweistufige Gestelle (viele Einsteiger-Rahmen, Kurbeltische): kleinerer Bereich, oft zu hoch für kleine Menschen im Sitzen.",
   "beleg": "Herstellerangaben (aus Wissen, Werte vor Kauf auf der Produktseite prüfen)."
  },
  "links": [her("Flexispot", "https://flexispot.de/"), amz("Flexispot E7")]
 },
 "preis_leistung": {
  "produkt": "IKEA TROTTEN mit Handkurbel",
  "preis_ca_eur": 230,
  "preis_hinweis": "komplett mit Platte, je nach Größe (" + NP + ")",
  "warum": "Komplett-Tisch mit Kurbel: kein Motor, der kaputtgehen kann, kein Stromkabel, robust. Ehrlicher Haken aus den Foren: Mit Kurbel wechselt man seltener – wer wirklich mehrmals am Tag wechseln will, ist mit Motor besser dran.",
  "links": [her("IKEA", "https://www.ikea.com/de/de/search/?q=trotten"), amz("Schreibtisch höhenverstellbar Kurbel")]
 },
 "geheimtipp": {
  "produkt": "Gebrauchter elektrischer Büro-Stehtisch aus Büroauflösung",
  "preis_ca_eur": 250,
  "preis_hinweis": "ca. 150–350 € mit Platte, je nach Größe und Zustand (" + NP + ")",
  "warum": "Firmen geben bei Umzügen ganze Etagen an Steh-Sitz-Tischen ab, oft mit großer Platte (160 × 80 cm) und Profi-Gestell. Man bekommt für den Preis eines Einsteiger-Gestells ohne Platte einen kompletten Bürotisch in Objektqualität.",
  "einzigartig": {
   "was_nur_er_kann": "Objekt-Qualität mit großer Platte für den Preis eines neuen Billig-Gestells.",
   "gegenueber": "Neue Einsteiger-Rahmen um 250 € (oft ein Motor, wackliger, Platte fehlt).",
   "beleg": "Angebote von Gebraucht-Büromöbelhändlern und Kleinanzeigen (aus Wissen, Angebot schwankt regional)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: „Zwei Motoren, und Hauptsache man wechselt wirklich – die beste Haltung ist die nächste.“",
  "links": [{"shop": "Kleinanzeigen (Suche)", "url": "https://www.kleinanzeigen.de/s-schreibtisch-elektrisch-hoehenverstellbar/k0"}, amz("Schreibtisch elektrisch höhenverstellbar")]
 },
 "alternativen": [
  {"produkt": "Flexispot E7 Pro", "wofuer": "noch stabiler bei hoher Stellung", "preis_ca_eur": 450},
  {"produkt": "Maidesite T2 Pro", "wofuer": "Komplett-Tisch, in Deutschland verbreitet", "preis_ca_eur": 400},
  {"produkt": "Anti-Ermüdungsmatte", "wofuer": "längeres Stehen angenehmer", "preis_ca_eur": 40}
 ],
 "worauf_achten": [
  "zwei Motoren und Traglast mit Reserve (Monitore, Arm, Rechner)",
  "Höhenbereich zur eigenen Größe (Sitzen: Unterarme waagerecht)",
  "Wackeln in der höchsten Stellung (Tests/Videos ansehen)",
  "Speichertasten für Sitz- und Stehhöhe",
  "Kollisionsschutz, Kabelkanal"
 ],
 "vermeiden": [
  "den ganzen Tag stehen – Ziel ist Wechseln, nicht Dauerstehen",
  "Tischaufsätze für den alten Tisch (kippelig, Tastatur zu hoch)",
  "Einmotor-Gestelle für schwere Doppel-Monitor-Setups"
 ],
 "quellen": [
  {"titel": "Cochrane Review: Maßnahmen gegen Sitzen am Arbeitsplatz (Shrestha u. a., PubMed-Suche)", "url": pm("Shrestha workplace interventions for reducing sitting at work Cochrane"), "art": "test"},
  {"titel": "r/StandingDesk – Suche „Flexispot E7“", "url": rsuche("StandingDesk", "Flexispot E7"), "art": "reddit"},
  {"titel": "Flexispot – Herstellerseite", "url": "https://flexispot.de/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-06"
})

# 6 ---------------------------------------------------------------- Monitorarm
K.append({
 "id": "monitorarm",
 "name": "Monitorarm",
 "warum_wichtig": "Die Bildschirm-Oberkante gehört etwa auf Augenhöhe und eine Armlänge weg – ein Arm macht das für jede Sitz- und Stehhöhe in Sekunden möglich und schafft Platz auf dem Tisch.",
 "gral": {
  "produkt": "Ergotron LX",
  "hersteller": "Ergotron (USA)",
  "preis_ca_eur": 170,
  "preis_hinweis": NP,
  "warum": "Der Referenz-Arm, mit dem andere verglichen werden: Gasfeder, die den Monitor in jeder Position hält, großer Schwenkbereich, solide Klemme. Laut Hersteller für Monitore bis etwa 34 Zoll und gut 11 kg, lange Garantie (aus Wissen: 10 Jahre).",
  "einzigartig": {
   "was_nur_er_kann": "Ergotrons patentierte „Constant Force“-Bewegung: Der Monitor lässt sich mit einem Finger bewegen und bleibt exakt stehen, ohne Nachsacken.",
   "gegenueber": "Billig-Arme (North Bayou, Huanuo): Feder muss nachgestellt werden, sacken mit der Zeit nach.",
   "beleg": "Herstellerangaben; Foren-Konsens (aus Wissen)."
  },
  "links": [her("Ergotron", "https://www.ergotron.com/"), amz("Ergotron LX Monitorarm")]
 },
 "preis_leistung": {
  "produkt": "North Bayou F80",
  "preis_ca_eur": 30,
  "preis_hinweis": NP,
  "warum": "Einfacher Gasfeder-Arm, der in Bastel- und PC-Foren als „funktioniert erstaunlich gut“ gilt – für leichtere Monitore. Für schwere oder große Ultrawide-Monitore zu schwach.",
  "links": [amz("North Bayou F80")]
 },
 "geheimtipp": {
  "produkt": "Amazon Basics Monitorarm (Premium, Einzelarm)",
  "preis_ca_eur": 120,
  "preis_hinweis": NP,
  "warum": "In Foren seit Jahren bekannt: Dieser Arm wird von Ergotron gefertigt und entspricht technisch dem LX – nur mit anderem Logo und meist günstiger. Gleiche Mechanik, gleiche Haltekraft, deutlich weniger Geld.",
  "einzigartig": {
   "was_nur_er_kann": "Ergotron-Mechanik zum Preis eines Mittelklasse-Arms.",
   "gegenueber": "Andere Arme in der 100-€-Klasse (eigene, einfachere Federn).",
   "beleg": "Häufig berichtete Herstellerkennzeichnung auf Verpackung/Arm (aus Wissen – beim Kauf auf Ergotron-Kennzeichnung achten, Lieferumfang kann sich ändern)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: „Kauf den Amazon-Basics-Arm, das ist ein Ergotron LX.“",
  "links": [amz("Amazon Basics Monitorarm Premium")]
 },
 "alternativen": [
  {"produkt": "Ergotron HX", "wofuer": "schwere Ultrawide-/Gaming-Monitore", "preis_ca_eur": 300},
  {"produkt": "Ergotron LX Dual", "wofuer": "zwei Monitore nebeneinander", "preis_ca_eur": 350},
  {"produkt": "Laptopständer + externe Tastatur und Maus", "wofuer": "Laptop-Arbeitsplatz ohne Monitor", "preis_ca_eur": 40}
 ],
 "worauf_achten": [
  "Gewicht und Größe des Monitors im Traglastbereich (nicht am oberen Ende)",
  "VESA-Halterung am Monitor (75 oder 100 mm)",
  "Tischplatte stark genug für die Klemme (Glas/dünne Platten nein)",
  "Kabelführung im Arm"
 ],
 "vermeiden": [
  "zu schwache Feder für schwere Monitore (sackt ab)",
  "Arme ohne Nachspann-Möglichkeit",
  "Bildschirm zu hoch – Oberkante höchstens auf Augenhöhe, bei Gleitsichtbrille tiefer"
 ],
 "quellen": [
  {"titel": "r/buildapc – Suche „amazon basics monitor arm ergotron“", "url": rsuche("buildapc", "amazon basics monitor arm ergotron"), "art": "reddit"},
  {"titel": "Ergotron – Herstellerseite", "url": "https://www.ergotron.com/", "art": "hersteller"},
  {"titel": "BAuA – Bildschirmarbeit", "url": "https://www.baua.de/", "art": "presse"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-11"
})

# 7 ---------------------------------------------------------------- Massagepistole
K.append({
 "id": "massagepistole",
 "name": "Massagepistole",
 "warum_wichtig": "Kurzfristig mehr Beweglichkeit und weniger empfundener Muskelkater sind in kleinen Studien belegt – mehr nicht: keine „Entgiftung“, keine Leistungssteigerung.",
 "gral": {
  "produkt": "Theragun Prime (aktuelle Generation)",
  "hersteller": "Therabody (USA)",
  "preis_ca_eur": 300,
  "preis_hinweis": NP,
  "warum": "Tiefer Hub von 16 mm (laut Hersteller), der auch große Muskeln wie Oberschenkel und Gesäß erreicht, App mit geführten Abläufen, solide Verarbeitung. In Foren gilt die Prime als das Theragun-Modell, das für die meisten reicht – Pro-Modelle bringen vor allem mehr Akku und Extras.",
  "einzigartig": {
   "was_nur_er_kann": "Der dreieckige Griff (Therabody-Patent): mehrere Haltepositionen, mit denen man auch den eigenen oberen Rücken erreicht, ohne das Handgelenk zu verdrehen.",
   "gegenueber": "Hypervolt, Renpho, Achedaway und fast alle anderen: klassischer Pistolengriff, Rücken schwer erreichbar.",
   "beleg": "Herstellerbeschreibung (aus Wissen)."
  },
  "links": [her("Therabody", "https://www.therabody.com/"), amz("Theragun Prime")]
 },
 "preis_leistung": {
  "produkt": "Renpho Massagepistole (z. B. R3)",
  "preis_ca_eur": 60,
  "preis_hinweis": NP,
  "warum": "Leise, leicht, mehrere Aufsätze, USB-C. Weniger Hub als die Theragun – für Waden, Nacken und lockeres Ausrollen nach dem Sport aber völlig ausreichend. Foren-Tenor: „80 Prozent der Wirkung zum Fünftel des Preises“.",
  "links": [her("Renpho", "https://renpho.com/"), amz("Renpho Massagepistole")]
 },
 "geheimtipp": {
  "produkt": "Achedaway Pro",
  "preis_ca_eur": 150,
  "preis_hinweis": "in Deutschland meist über Amazon/Import (" + NP + ")",
  "warum": "In Massagepistolen-Foren der Name, der fällt, wenn jemand Theragun-Tiefe ohne Theragun-Preis will: großer Hub (laut Hersteller 16 mm) und hohe Andruckkraft, bevor der Motor stoppt, zum halben Preis.",
  "einzigartig": {
   "was_nur_er_kann": "Kombination aus 16-mm-Hub und sehr hoher Blockierkraft in der 150-€-Klasse.",
   "gegenueber": "Andere Geräte in dieser Preisklasse (meist 10–12 mm Hub, stoppen bei festem Andrücken).",
   "beleg": "Herstellerangaben und Foren-Vergleiche (aus Wissen, nicht online geprüft)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: „Hub (Amplitude) ist wichtiger als Drehzahl und Aufsatz-Anzahl – unter 12 mm ist es eher ein Vibrator für Muskeln.“",
  "links": [her("Achedaway", "https://achedaway.com/"), amz("Achedaway Pro Massagepistole")]
 },
 "alternativen": [
  {"produkt": "Theragun Mini", "wofuer": "Reise, Sporttasche", "preis_ca_eur": 180},
  {"produkt": "Hypervolt 2", "wofuer": "leiser, klassischer Griff", "preis_ca_eur": 220},
  {"produkt": "Faszienrolle (z. B. Blackroll)", "wofuer": "gleiche Idee ohne Akku, sehr günstig", "preis_ca_eur": 30}
 ],
 "worauf_achten": [
  "Hub (Amplitude) in mm – ab etwa 12 mm spürbar tiefer",
  "Blockierkraft (stoppt das Gerät beim Andrücken?)",
  "Lautstärke und Gewicht",
  "Akku-Laufzeit, Laden per USB-C"
 ],
 "vermeiden": [
  "Gesundheitsversprechen wie „entgiftet“ oder „löst Verklebungen“",
  "nicht an Hals vorn, Knochen, Gelenken, frischen Verletzungen, Krampfadern oder bei Thrombose-Risiko massieren",
  "No-Name-Geräte ohne CE und mit unklarem Akku"
 ],
 "quellen": [
  {"titel": "Konrad u. a. 2020: Akute Effekte einer Perkussionsmassage auf Beweglichkeit und Leistung (PubMed-Suche)", "url": pm("Konrad 2020 percussive massage range of motion"), "art": "test"},
  {"titel": "r/MassageGun – Suche „Achedaway Pro“", "url": rsuche("MassageGun", "Achedaway Pro"), "art": "reddit"},
  {"titel": "Therabody – Herstellerseite", "url": "https://www.therabody.com/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-09 (neue Theragun-Generation üblich im Herbst)"
})
