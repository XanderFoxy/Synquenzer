# Übungs-Konfiguration Modul B (eigene Texte).
CFG_B = {
 "widerstand-farbcode": [
  {"e": "farbcode", "titel": "Farbring-Knacker"}
 ],
 "smd-codes": [
  {"e": "karten", "titel": "Lupen-Spiel", "aufgabe": "Lies den Aufdruck unter der Lupe. Welcher Wert ist gemeint?",
   "karten": [
    {"bild": {"typ": "smd", "code": "472"}, "text": "Widerstand mit Aufdruck 472", "optionen": ["4,7 kΩ", "472 Ω", "47 kΩ", "4,72 Ω"], "richtig": 0, "warum": "Zwei Ziffern plus Anzahl der Nullen: 47 und 2 Nullen = 4700 Ω = 4,7 kΩ."},
    {"bild": {"typ": "smd", "code": "103"}, "text": "Widerstand mit Aufdruck 103", "optionen": ["103 Ω", "10 kΩ", "1 kΩ", "100 kΩ"], "richtig": 1, "warum": "10 und 3 Nullen = 10 000 Ω = 10 kΩ."},
    {"bild": {"typ": "smd", "code": "221"}, "text": "Widerstand mit Aufdruck 221", "optionen": ["22 Ω", "2,2 kΩ", "220 Ω", "221 Ω"], "richtig": 2, "warum": "22 und 1 Null = 220 Ω."},
    {"bild": {"typ": "smd", "code": "1002"}, "text": "Präzisionswiderstand mit Aufdruck 1002", "optionen": ["10 kΩ", "1 kΩ", "100 Ω", "1002 Ω"], "richtig": 0, "warum": "Vier Ziffern: drei Ziffern plus Nullen. 100 und 2 Nullen = 10 kΩ."},
    {"bild": {"typ": "smd", "code": "4R7"}, "text": "Widerstand mit Aufdruck 4R7", "optionen": ["47 Ω", "4,7 Ω", "4,7 kΩ", "470 Ω"], "richtig": 1, "warum": "Das R steht für das Komma: 4R7 = 4,7 Ω."},
    {"bild": {"typ": "smd", "code": "000"}, "text": "Bauteil mit Aufdruck 000", "optionen": ["Defekt", "0 Ω (Brücke)", "1 kΩ", "Nicht lesbar"], "richtig": 1, "warum": "000 ist eine Drahtbrücke im Widerstandsgehäuse: 0 Ω."},
    {"bild": {"typ": "smd", "code": "01C"}, "text": "Kleiner Präzisionswiderstand mit Aufdruck 01C", "optionen": ["10 kΩ (EIA-96)", "1 Ω", "100 Ω", "Nicht lesbar"], "richtig": 0, "warum": "EIA-96-Code: 01 steht für 100, C für mal 100. Das ergibt 10 kΩ. Im Zweifel Tabelle nachschlagen."},
    {"bild": {"typ": "smd", "code": ""}, "text": "Kleiner beiger Kondensator ohne Aufdruck", "optionen": ["100 nF", "10 µF", "Nicht ablesbar, Schaltplan nutzen", "0 Ω"], "richtig": 2, "warum": "Keramik-Kondensatoren in SMD sind meist unbeschriftet. Den Wert verrät nur der Schaltplan oder ein Kapazitätsmessgerät."},
    {"bild": {"typ": "smd", "code": "1A", "form": "sot"}, "text": "Dreibeiniges Bauteil mit Aufdruck 1A", "optionen": ["1 Ampere", "10 Ω", "Im Kurzcode-Verzeichnis nachschlagen", "Defekter Widerstand"], "richtig": 2, "warum": "Bei Transistoren ist der Aufdruck ein Kurzcode. Welcher Typ dahinter steckt, steht in einem SMD-Code-Verzeichnis."}
   ]}
 ],
 "kondensator": [
  {"e": "labor", "preset": "rc", "titel": "Ladungs-Tank"},
  {"e": "karten", "titel": "Code-Leser für Keramik-Kondensatoren", "aufgabe": "Der Code funktioniert wie bei Widerständen, aber in Pikofarad (pF).",
   "karten": [
    {"bild": {"typ": "kerko", "code": "104"}, "text": "Aufdruck 104", "optionen": ["100 nF", "104 pF", "10 nF", "1 µF"], "richtig": 0, "warum": "10 und 4 Nullen = 100 000 pF = 100 nF. Der häufigste Wert auf Platinen."},
    {"bild": {"typ": "kerko", "code": "103"}, "text": "Aufdruck 103", "optionen": ["1 nF", "10 nF", "100 nF", "103 pF"], "richtig": 1, "warum": "10 und 3 Nullen = 10 000 pF = 10 nF."},
    {"bild": {"typ": "kerko", "code": "222"}, "text": "Aufdruck 222", "optionen": ["222 pF", "22 nF", "2,2 nF", "2,2 µF"], "richtig": 2, "warum": "22 und 2 Nullen = 2200 pF = 2,2 nF."},
    {"bild": {"typ": "kerko", "code": "22"}, "text": "Aufdruck 22", "optionen": ["22 pF", "22 nF", "2,2 pF", "220 pF"], "richtig": 0, "warum": "Nur zwei Ziffern: Der Wert steht direkt in pF, also 22 pF."}
   ]}
 ],
 "elko-polung": [
  {"e": "labor", "preset": "elko", "titel": "Richtig herum?"},
  {"e": "karten", "titel": "Ersatz-Elko wählen", "aufgabe": "Original: 470 µF, 16 V, 105 °C, stehend, Raster 5 mm. Welcher Ersatz passt?",
   "karten": [
    {"bild": {"typ": "elko", "uf": 470, "v": 16, "t": 105}, "text": "Angebot A: 470 µF, 25 V, 105 °C, stehend, Raster 5 mm", "optionen": ["Passt", "Passt nicht"], "richtig": 0, "warum": "Gleiche Kapazität, gleiche Bauform, höhere Spannungsfestigkeit ist erlaubt. Nur die Höhe kurz prüfen."},
    {"bild": {"typ": "elko", "uf": 470, "v": 10, "t": 105}, "text": "Angebot B: 470 µF, 10 V, 105 °C", "optionen": ["Passt", "Passt nicht"], "richtig": 1, "warum": "Die Spannung ist zu niedrig. Der Ersatz muss mindestens die Spannung des Originals aushalten."},
    {"bild": {"typ": "elko", "uf": 47, "v": 16, "t": 105}, "text": "Angebot C: 47 µF, 16 V, 105 °C", "optionen": ["Passt", "Passt nicht"], "richtig": 1, "warum": "Ein Zehntel der Kapazität. Das Netzteil würde brummen oder die Spannung schwanken."},
    {"bild": {"typ": "elko", "uf": 470, "v": 16, "t": 85}, "text": "Angebot D: 470 µF, 16 V, 85 °C", "optionen": ["Passt", "Passt nicht"], "richtig": 1, "warum": "Gleiche Werte, aber nur für 85 °C. An warmen Stellen altert er viel schneller. Besser 105 °C nehmen."}
   ]}
 ],
 "diode": [
  {"e": "multimeter", "titel": "Ventil-Test", "aufgaben": [
    {"text": "Stelle den Drehschalter auf Diodentest, rote Leitung in VΩ. Miss die Diode in beiden Richtungen.", "obj": {"typ": "diode", "zustand": "gut"}, "ziel": "diode", "beide": True},
    {"text": "Diode 2 prüfen: Miss in beiden Richtungen und entscheide.", "obj": {"typ": "diode", "zustand": "kurz"}, "ziel": "diode", "beide": True,
     "frage": {"text": "Ist Diode 2 gut oder defekt?", "optionen": ["Gut", "Defekt: Kurzschluss", "Defekt: Unterbrechung"], "richtig": 1, "warum": "In beiden Richtungen fast 0 V: Die Diode ist durchgeschlagen."}},
    {"text": "Diode 3 prüfen: Miss in beiden Richtungen und entscheide.", "obj": {"typ": "diode", "zustand": "offen"}, "ziel": "diode", "beide": True,
     "frage": {"text": "Ist Diode 3 gut oder defekt?", "optionen": ["Gut", "Defekt: Kurzschluss", "Defekt: Unterbrechung"], "richtig": 2, "warum": "In beiden Richtungen OL: Im Inneren ist die Verbindung unterbrochen."}}
  ]}
 ],
 "led": [
  {"e": "labor", "preset": "led", "titel": "LED-Rechner"}
 ],
 "transistor": [
  {"e": "labor", "preset": "transistor", "titel": "Wasserhahn-Transistor"},
  {"e": "karten", "titel": "Prüf-Runde im Diodentest", "aufgabe": "Ein NPN-Transistor wirkt beim Messen wie zwei Dioden von der Basis zu Kollektor und Emitter. Was zeigen die Werte?",
   "karten": [
    {"bild": {"typ": "transistor-test", "be": "0,65 V", "bc": "0,63 V", "ce": "OL"}, "text": "B→E 0,65 V, B→C 0,63 V, C↔E OL", "optionen": ["Gut", "Durchgeschlagen", "Unterbrochen"], "richtig": 0, "warum": "Beide Dioden um 0,6 V, zwischen C und E keine Verbindung: So soll es sein."},
    {"bild": {"typ": "transistor-test", "be": "0,01 V", "bc": "0,64 V", "ce": "0,01 V"}, "text": "B→E 0,01 V, B→C 0,64 V, C↔E 0,01 V", "optionen": ["Gut", "Durchgeschlagen", "Unterbrochen"], "richtig": 1, "warum": "Fast 0 V heißt Kurzschluss. Der Transistor ist durchgeschlagen und muss getauscht werden."},
    {"bild": {"typ": "transistor-test", "be": "OL", "bc": "0,63 V", "ce": "OL"}, "text": "B→E OL, B→C 0,63 V, C↔E OL", "optionen": ["Gut", "Durchgeschlagen", "Unterbrochen"], "richtig": 2, "warum": "Die Basis-Emitter-Diode zeigt OL: Im Inneren ist eine Verbindung unterbrochen."}
   ]}
 ],
 "spannungsregler": [
  {"e": "labor", "preset": "linreg", "titel": "Hitze-Rechner am Regler"}
 ],
 "ic": [
  {"e": "chip", "titel": "Pin-Zähler", "aufgabe": "Finde zuerst Pin 1 (Kerbe oder Punkt), dann den genannten Pin. Gezählt wird gegen den Uhrzeigersinn, von oben gesehen.",
   "runden": [
    {"pins": 8, "form": "dip", "drehung": 0, "ziel": 5},
    {"pins": 16, "form": "dip", "drehung": 180, "ziel": 9},
    {"pins": 14, "form": "soic", "drehung": 90, "ziel": 3},
    {"pins": 16, "form": "dip", "drehung": 270, "ziel": 12}
   ]},
  {"e": "karten", "titel": "Aufdruck-Leser", "aufgabe": "Auf einem ausgedachten Chip steht: XQ4051B, darunter 9234.",
   "karten": [
    {"bild": {"typ": "chip-aufdruck", "z1": "XQ4051B", "z2": "9234"}, "text": "Welche Zeile ist die Typbezeichnung?", "optionen": ["XQ4051B", "9234"], "richtig": 0, "warum": "Die Typbezeichnung enthält meist Buchstaben und die Typnummer. Danach sucht man das Datenblatt."},
    {"bild": {"typ": "chip-aufdruck", "z1": "XQ4051B", "z2": "9234"}, "text": "Was bedeutet 9234 meistens?", "optionen": ["Seriennummer", "Datumscode: 1992, Woche 34", "Spannung 9,2 V", "Pinzahl"], "richtig": 1, "warum": "Vier Ziffern unter dem Typ sind oft ein Datumscode: Jahr und Kalenderwoche. Für die Suche ist er unwichtig."}
   ]}
 ],
 "quarz": [
  {"e": "labor", "preset": "quarz", "titel": "Herzschlag-Monitor"}
 ],
 "spule": [
  {"e": "labor", "preset": "spule", "titel": "Schwungrad"}
 ],
 "trafo": [
  {"e": "labor", "preset": "trafo", "titel": "Windungs-Regler"}
 ],
 "sicherung": [
  {"e": "karten", "titel": "Sicherungs-Detektiv", "aufgabe": "Sieh dir die Sicherung an. Was ist wahrscheinlich passiert?",
   "karten": [
    {"bild": {"typ": "sicherung", "zustand": "gut"}, "text": "Draht durchgehend, Glas klar", "optionen": ["Intakt, Fehler liegt woanders", "Leichte Überlast", "Harter Kurzschluss"], "richtig": 0, "warum": "Die Sicherung sieht gut aus. Zur Sicherheit mit dem Durchgangsprüfer messen."},
    {"bild": {"typ": "sicherung", "zustand": "geschmolzen"}, "text": "Draht in der Mitte sauber getrennt, Glas klar", "optionen": ["Intakt, Fehler liegt woanders", "Überlast oder Alterung", "Harter Kurzschluss"], "richtig": 1, "warum": "Ein sauber getrennter Draht deutet auf eine längere Überlast oder Alterung. Einmal gleichwertig ersetzen und beobachten."},
    {"bild": {"typ": "sicherung", "zustand": "russ"}, "text": "Glas innen schwarz verrußt", "optionen": ["Intakt, Fehler liegt woanders", "Leichte Überlast", "Harter Kurzschluss"], "richtig": 2, "warum": "Schwarzer Ruß heißt: Ein sehr großer Strom ist geflossen. Erst die Ursache finden, bei Netzgeräten in der Fachwerkstatt."}
   ]},
  {"e": "karten", "titel": "Kappen-Aufdruck lesen", "aufgabe": "Auf der Kappe der alten Sicherung steht: T 500 mA L 250 V. Welche Ersatzsicherung passt?",
   "karten": [
    {"bild": {"typ": "sicherung", "zustand": "gut", "aufdruck": "T500mAL250V"}, "text": "Wähle den richtigen Ersatz.", "optionen": ["T 500 mA L 250 V", "F 500 mA 250 V", "T 2 A 250 V", "Draht drumwickeln"], "richtig": 0, "warum": "T heißt träge, F heißt flink, L steht für das Schaltvermögen. Strom, Charakteristik, Spannung und Bauform müssen gleich sein. Nie überbrücken."}
   ]}
 ],
 "relais": [
  {"e": "labor", "preset": "relais", "titel": "Klick-Simulator"}
 ],
 "schalter-taster-poti": [
  {"e": "labor", "preset": "taste", "titel": "Taste zerlegen"},
  {"e": "karten", "titel": "Symptom und Abhilfe", "aufgabe": "Welche Abhilfe passt zum Symptom?",
   "karten": [
    {"text": "Eine Gummitaste reagiert nur bei starkem Druck.", "optionen": ["Leitende Pille und Kontaktfläche vorsichtig mit Isopropanol reinigen", "Taste mit Öl einsprühen", "Taste festkleben"], "richtig": 0, "warum": "Schmutz und Oxid auf Pille oder Kontaktfläche erhöhen den Widerstand. Sanft reinigen hilft oft."},
    {"text": "Ein Drehregler kratzt beim Drehen im Ton.", "optionen": ["Kontaktreiniger für Potis in die Öffnung und mehrmals durchdrehen", "Fest zudrehen und so lassen", "Wasser hineingeben"], "richtig": 0, "warum": "Oxid auf der Schleifbahn verursacht das Kratzen. Passender Reiniger und Bewegen löst es oft."},
    {"text": "Eine Taste löst doppelt aus (prellt).", "optionen": ["Kontakt reinigen, sonst Taster tauschen", "Lautstärke erhöhen", "Batterie wechseln"], "richtig": 0, "warum": "Abgenutzte oder verschmutzte Kontakte federn mehrmals. Reinigen oder Tausch des Tasters hilft."}
   ]}
 ]
}
