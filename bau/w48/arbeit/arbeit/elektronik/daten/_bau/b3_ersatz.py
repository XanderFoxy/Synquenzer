#!/usr/bin/env python3
# Baustein 3: Ersatzteile beschaffen und selbst herstellen.
import json, os

ablauf = {
 "titel": "Reihenfolge bei fehlenden Teilen",
 "schritte": [
  "Teilenummer bestimmen: Aufdruck auf dem Bauteil, Typschild des Moduls, Teileliste im Service-Handbuch.",
  "Original suchen: Schlachtgerät, Kleinanzeigen, Ersatzteilhändler, Hersteller.",
  "Gleichwertigen Ersatz suchen: Datenblätter vergleichen (Werte, Anschlüsse, Spannungen, Maße).",
  "Erst dann nachbauen: drucken, abformen, Adapter, Platine oder Chip-Nachbildung."
 ],
 "quellen": ["mc-lcd-ersatz", "sos-restore", "dm-lcd"]
}

beschaffen = [
 {"id": "schlachtgeraet", "titel": "Schlachtgerät",
  "was": "Ein defektes Gerät gleichen Typs oder ein Schwestermodell derselben Baureihe als Teilespender kaufen.",
  "vorteile": ["Originalteile, die sicher passen (Display, Tastatur, Laufwerk, Knöpfe)", "Ermöglicht Gegentests: Baugruppe tauschen und sehen, ob der Fehler mitwandert"],
  "tipps": ["Angebote mit „defekt“ oder „für Bastler“ gezielt suchen.", "Schwestermodelle teilen oft Baugruppen; Teilenummern im Service-Handbuch vergleichen.", "Vor dem Kauf nach Fotos des benötigten Teils fragen."],
  "quellen": ["mc-backlight", "sos-restore"]},
 {"id": "kleinanzeigen", "titel": "Kleinanzeigen und Online-Auktionen",
  "was": "Einzelteile und Restbestände von privat oder von kleinen Händlern.",
  "vorteile": ["Oft günstig", "Auch alte Lagerbestände"],
  "tipps": ["Nach der Typnummer des Teils suchen, nicht nur nach dem Gerätenamen.", "Suchauftrag anlegen, seltene Teile tauchen unregelmäßig auf.", "Bei angeblich neuen Originalteilen auf Fotos des Aufdrucks bestehen."],
  "quellen": ["mc-lcd-ersatz"]},
 {"id": "haendler", "titel": "Ersatzteilhändler und Bauteil-Distributoren",
  "was": "Spezialisierte Händler für Keyboard- und Synthesizer-Teile (Kontaktleisten, Tasten, Displays) sowie Distributoren für Standardbauteile (Elkos, Chips, Buchsen, Regler).",
  "vorteile": ["Neu- oder geprüfte Gebrauchtteile", "Datenblätter für Standardbauteile"],
  "tipps": ["Spezialhändler sitzen oft im Ausland: Versand, Zoll und Rückgaberegeln vorher prüfen.", "Mit genauer Modell- und Teilenummer anfragen.", "Standardbauteile lassen sich über die Werte im Datenblatt gleichwertig ersetzen."],
  "quellen": ["syntaur-co", "ifixit-synth", "mc-lcd-ersatz"]},
 {"id": "hersteller", "titel": "Herstellerservice",
  "was": "Kundendienst oder autorisierte Servicepartner des Herstellers anfragen.",
  "vorteile": ["Einzige Quelle für manche Spezialteile und offizielle Unterlagen", "Bedienungsanleitungen sind oft in einer Handbuchbibliothek des Herstellers frei abrufbar"],
  "tipps": ["Modell, Seriennummer und Teilenummer angeben.", "Für 30 Jahre alte Geräte gibt es oft keine Teile mehr; nach Restbeständen und Service-Unterlagen fragen.", "Das EU-Recht auf Reparatur hilft hier meist nicht: Es gilt nur für bestimmte Produktgruppen."],
  "quellen": ["ym-manuals", "eu-r2r"]},
 {"id": "repair-cafe", "titel": "Repair-Cafés",
  "was": "Ehrenamtliche Reparaturtreffen, bei denen man mit Hilfe selbst repariert. Termine und Orte stehen auf Karten im Netz; die Verbraucherzentrale rät, beide großen Verzeichnisse zu prüfen.",
  "vorteile": ["Erfahrene Helfer und Messgeräte vor Ort", "Gut für den ersten Blick und für Sicherheitsfragen"],
  "tipps": ["Vorher im Verzeichnis nachsehen, welche Gerätearten das Repair-Café annimmt.", "Mitbringen: Gerät, Netzteil, Fehlerbeschreibung mit Notizen, Service-Handbuch falls vorhanden.", "Ersatzteile meist selbst besorgen."],
  "quellen": ["rep-ini", "rc-int", "vz-rc"]},
 {"id": "foren", "titel": "Foren und Nutzergruppen",
  "was": "Deutschsprachige Elektronik-Foren, internationale Reparatur-Foren sowie Nutzerforen und Mailinglisten zu einzelnen Herstellern und Modellen.",
  "vorteile": ["Fallberichte zu genau diesem Modell", "Hinweise auf passende Ersatzteile und Umbauten"],
  "tipps": ["Erst suchen, dann fragen.", "Beim Fragen angeben: Modell, Fehlerbild, was schon geprüft wurde, Messwerte, scharfe Fotos.", "Foren-Ratschläge sind Erfahrungsberichte, keine geprüften Anleitungen."],
  "quellen": ["mc-forum", "eev-repair", "sos-restore"]}
]

nachbau = [
 {"id": "druck-knoepfe", "titel": "Tasten, Knöpfe und Kleinteile per 3D-Druck oder Abguss",
  "wann_sinnvoll": ["Rein mechanische Teile: Drehknöpfe, Kappen, Abdeckungen, Halter, Batteriefach-Deckel", "Original nicht mehr zu bekommen"],
  "wann_nicht": ["Leitende Teile (Kontakte, Leitgummi)", "Teile, die genaue Gewichte oder Federkräfte brauchen, ohne passende Vorlage"],
  "schritte": ["Original mit Messschieber vermessen; Achsenform notieren (rund, D-förmig, gerändelt; Durchmesser z. B. 6 mm oder 6,35 mm).", "Vorhandene freie Modelle suchen oder selbst konstruieren; Lizenz des Modells beachten.", "Harzdruck für feine, sichtbare Oberflächen, Filamentdruck für robuste Funktionsteile.", "Für dauerhaften Halt einen Metalleinsatz für die Achse einkleben.", "Für sichtbare Teile, die zum Rest passen sollen: Original in Silikon abformen und mit Gießharz nachgießen.", "Ohne eigenen Drucker: Druckdienst oder Repair-Café/Makerspace fragen."],
  "quellen": ["print-knob", "had-knobs", "sonic-knobs"]},
 {"id": "display-nachruestung", "titel": "Display mit modernem Modul nachrüsten",
  "wann_sinnvoll": ["Gleiche Typnummer nicht mehr erhältlich", "Modernes Modul mit gleichem Controller, gleicher Auflösung und gleicher Schnittstelle ist zu bekommen; abweichende Pinbelegung lässt sich mit Adapterplatine oder Kabel lösen"],
  "wann_nicht": ["Anderer Controller oder andere Auflösung: dann bräuchte es einen Umsetzer (Mikrocontroller oder FPGA, der das alte Signal liest und das neue Display ansteuert). Das ist ein eigenes Entwicklungsprojekt.", "Display ist im Glas fest mit der Platine verbunden und es gibt keine Unterlagen"],
  "pruefliste": ["Typnummer und Datenblatt des alten Moduls", "Controller-Typ und Befehlssatz", "Auflösung und Seiten-/Spaltenaufteilung", "Schnittstelle und Pinbelegung", "Versorgungsspannung und Kontrastspannung (eine negative Spannung des alten Moduls kann ein neues Modul zerstören)", "Einbaumaße, Lage der sichtbaren Fläche, Steckverbinder", "Art der Hintergrundbeleuchtung"],
  "schritte": ["Altes Modul als Referenz behalten (Anzeige, Stromaufnahme).", "Alle Signale am alten Stecker messen und mit dem Datenblatt des neuen Moduls vergleichen, bevor es angeschlossen wird.", "Adapter bauen, neues Modul zuerst mit Labornetzteil und Strombegrenzung testen.", "Kontrast und Helligkeit einstellen."],
  "hinweis": "Pin-kompatibel heißt nicht automatisch passend: Module können andere Startbefehle brauchen, auch wenn sie in denselben Stecker passen.",
  "quellen": ["eda-lcd", "focus-lcd", "cfz-lcd", "dm-lcd", "mc-lcd-ersatz"]},
 {"id": "chips-nachbilden", "titel": "Alte Chips mit Mikrocontroller oder FPGA nachbilden",
  "wann_sinnvoll": ["Ein Spezialchip (z. B. Klang- oder Custom-Chip) ist nicht mehr zu bekommen und Schlachtgeräte sind selten", "Seine Funktion ist digital und gut dokumentiert", "Es gibt schon ein offenes Projekt für genau diesen Chip"],
  "wann_nicht": ["Der Chip ist ein Standardbaustein, der noch neu oder aus Lagerbeständen erhältlich ist", "Der Chip hat starke analoge Anteile (z. B. Filter); die sind digital schwer exakt nachzubilden", "Undokumentierte Custom-Chips: Nachbau setzt aufwendiges Reverse Engineering voraus"],
  "wege": [{"name": "Mikrocontroller", "fuer": "Langsame Schnittstellen und einfache Logik; Ein- und Ausgänge brauchen oft Pegelwandler"}, {"name": "FPGA", "fuer": "Zeitgenaue Digitallogik; auf einer kleinen Adapterplatine im Format des alten Chips, teils mit zusätzlichen Drähten"}],
  "quellen": ["redip-sid", "fm-fpga", "midibox-fpgasid"]},
 {"id": "platine-nachfertigen", "titel": "Platinen nachfertigen lassen",
  "wann_sinnvoll": ["Platine durch Korrosion oder Bruch nicht mehr zu retten", "Ein- oder zweilagige Platinen, z. B. Tasten-, Bedien- oder Anschlussplatinen"],
  "wann_nicht": ["Mehrlagige Platinen mit innenliegenden Lagen ohne Unterlagen", "Wenn eine Reparatur mit Draht-Brücken schneller zum Ziel führt"],
  "schritte": ["Platine beidseitig hochauflösend fotografieren oder scannen, Bauteile vorher notieren.", "Schaltplan aus dem Service-Handbuch nutzen oder Verbindungen selbst durchmessen.", "In freier Platinen-Software nachzeichnen (Scan als Hintergrund), Bauteil-Footprints zuordnen, Regelprüfung laufen lassen.", "Fertigungsdaten (Gerber) erzeugen und im Gerber-Viewer kontrollieren.", "Bei einem Platinenfertiger bestellen; Kleinmengen sind heute erschwinglich, Anbieter vergleichen."],
  "hinweis": "Gerber-Dateien enthalten nur die Bilder der Lagen, keine Verbindungsliste. Wer nur Gerber hat, muss die Verbindungen selbst wieder zuordnen.",
  "quellen": ["kicad", "kicad-re", "cadence-old"]}
]

d = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
json.dump({"ablauf": ablauf, "beschaffen": beschaffen, "nachbau": nachbau}, open(os.path.join(d, "_teil3_ersatz.json"), "w"), ensure_ascii=False, indent=1)
print(len(beschaffen), "Beschaffungswege,", len(nachbau), "Nachbau-Wege")
