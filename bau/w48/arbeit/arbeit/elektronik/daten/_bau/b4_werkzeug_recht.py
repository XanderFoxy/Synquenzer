#!/usr/bin/env python3
# Baustein 4: Sicherheitsregeln, Werkzeug-Grundausstattung (Preisrahmen = Schätzung), Rechtliches.
import json, os

sicherheit = [
 {"id": "netz-aus", "regel": "Vor dem Öffnen Netzstecker ziehen und einige Minuten warten.", "warum": "Die großen Elkos im Netzteil können auch ausgesteckt noch eine gefährliche Ladung halten.", "quellen": ["sam-safety"]},
 {"id": "elkos-entladen", "regel": "Netzteil-Elkos über einen Widerstand entladen und mit dem Multimeter nachmessen.", "warum": "Die Sicherheitsrichtlinie nennt einen Widerstand von etwa 100–500 Ω pro Volt Kondensatorspannung mit mindestens 2 W (z. B. 20–100 kΩ bei 200 V); nie mit einem Schraubendreher kurzschließen.", "quellen": ["sam-safety"]},
 {"id": "trenntrafo", "regel": "An netzführenden Teilen im Betrieb nur mit Trenntransformator arbeiten – oder gar nicht.", "warum": "Ein Stelltransformator ist kein Trenntransformator. Sicherungen und Leitungsschutzschalter sind zu langsam, um Menschen zu schützen.", "quellen": ["sam-safety"]},
 {"id": "eine-hand", "regel": "Im Betrieb mit einer Hand messen, Prüfspitzen und Klemmen vorher im ausgeschalteten Zustand anbringen.", "warum": "So fließt bei einem Fehler kein Strom quer durch den Oberkörper.", "quellen": ["sam-safety", "sam-tshoot"]},
 {"id": "cat", "regel": "Multimeter und Messleitungen mit Angabe der Messkategorie (CAT) und Spannung verwenden.", "warum": "Die Kategorie sagt, welche Spannungsspitzen das Gerät sicher aushält. Es gilt die niedrigste Angabe von Messgerät und Leitungen.", "quellen": ["fluke-cat", "en-cat"]},
 {"id": "hochspannung-licht", "regel": "Wandler für Röhren- und Leuchtfolien-Beleuchtung nur ausgeschaltet anfassen.", "warum": "Sie erzeugen hohe Wechselspannungen; eine Herstellerschaltung nennt im Leerlauf bis etwa 700 Veff.", "quellen": ["adi-dn1004", "ti-ccfl-led"]},
 {"id": "esd", "regel": "Beim Umgang mit Chips ein geerdetes Armband mit eingebautem 1-MΩ-Widerstand tragen und Bauteile in antistatischen Beuteln lagern.", "warum": "Statische Entladung kann Chips zerstören. Der Widerstand im Armband schützt den Menschen, falls er an Netzspannung gerät.", "quellen": ["desco-esd"]},
 {"id": "loeten", "regel": "Beim Löten lüften oder absaugen, Lötkolben in die Ablage, Hände waschen.", "warum": "Alte Geräte sind meist mit bleihaltigem Lot gelötet; Flussmitteldämpfe reizen die Atemwege.", "quellen": ["ada-solder", "ada-toolkit"]},
 {"id": "dokumentieren", "regel": "Vor jedem Schritt fotografieren, Schrauben und Kabel beschriften.", "warum": "Der Zusammenbau gelingt dann ohne Rätselraten; viele Folgeschäden entstehen beim Zusammenbau.", "quellen": ["sos-restore"]},
 {"id": "grenze", "regel": "Wenn du unsicher bist: aufhören und ein Repair-Café oder eine Fachwerkstatt fragen.", "warum": "Ein Netzteil-Fehler ist kein Lernprojekt für den ersten Tag.", "quellen": ["rep-ini", "vz-rc"]}
]

def W(id, name, wofuer, achten, preis_von, preis_bis, quellen):
    return {"id": id, "name": name, "wofuer": wofuer, "worauf_achten": achten,
            "preis_eur": {"von": preis_von, "bis": preis_bis, "schaetzung": True}, "quellen": quellen}

werkzeug = {
 "hinweis_preise": "Preisrahmen sind grobe Schätzungen für Neuware in Deutschland (Stand Ende 2026), keine Angebote. Preise schwanken stark; aktuell vergleichen. Markengeräte sind kein Muss: entscheidend sind die genannten Eigenschaften.",
 "stufen": [
  {"id": "grund", "titel": "Grundausstattung", "fuer": "Reinigen, Batterie tauschen, Lötstellen erneuern, einfache Messungen",
   "teile": [
    W("multimeter", "Digital-Multimeter", "Spannung, Widerstand, Durchgang, Diodentest", ["Durchgangsprüfer mit Piepton", "Diodentest", "Angabe der Messkategorie (mindestens CAT II, besser CAT III) auf Gerät und Leitungen", "Interne Sicherung im Strommessbereich"], 25, 80, ["fluke-cat", "ada-toolkit"]),
    W("loetstation", "Temperaturgeregelte Lötstation", "Löten und Entlöten", ["Einstellbare Temperatur", "Genug Leistung (ein Leitfaden rät zu mindestens 25 W; Stationen mit 40–80 W halten die Temperatur besser)", "Wechselspitzen: feine Meißelspitze", "Stabile Ablage"], 30, 100, ["ada-solder", "ifixit-solder", "vgl-loet"]),
    W("lot", "Lötzinn mit Flussmittelseele, 0,5–0,8 mm", "Lötstellen", ["Für Elektronik (kolophoniumhaltige Seele, keine Säure)"], 8, 25, ["ada-solder"]),
    W("flussmittel", "Flussmittel (Paste oder Stift)", "Altes Lot benetzt wieder, saubere Lötstellen", ["Für Elektronik, kolophoniumbasiert oder No-Clean"], 5, 15, ["ifixit-solder", "ada-solder"]),
    W("entloeten", "Entlötpumpe und Entlötlitze", "Altes Lot entfernen", ["Pumpe mit Kunststoffspitze; Litze mit Flussmittel"], 8, 20, ["ada-toolkit"]),
    W("schrauber", "Präzisions-Schraubendreher-Satz", "Gehäuse und Platinen öffnen", ["Passende Größen und Kreuzschlitz-Formen, gehärtete Spitzen"], 10, 30, ["ada-toolkit"]),
    W("hebel", "Kunststoff-Hebelwerkzeuge", "Clips und Rahmen lösen, ohne zu kratzen oder kurzzuschließen", ["Nicht leitend"], 5, 10, ["ada-toolkit"]),
    W("zangen", "Pinzette, Seitenschneider, Abisolierzange", "Bauteile halten, Drähte kürzen und abisolieren", ["Feine, gerade Pinzette; bündig schneidender Seitenschneider"], 15, 35, ["ada-toolkit"]),
    W("reinigung", "Isopropanol (mind. 99 %), Pinsel, fusselfreie Stäbchen", "Kontakte, Platinen und Flussmittelreste reinigen", ["Hoher Reinheitsgrad, wenig Wasser"], 8, 20, ["syntaur-vel", "had-pots"]),
    W("kontaktspray", "Kontaktreiniger und Gleitmittel für Regler", "Kratzende Regler und Schalter", ["Für Elektronik geeignet, kunststoffverträglich"], 10, 25, ["mr-pots", "sos-pots"]),
    W("esd-armband", "Erdungsarmband mit 1-MΩ-Widerstand und Unterlage", "Schutz der Chips vor statischer Entladung", ["Eingebauter Schutzwiderstand"], 10, 30, ["desco-esd"]),
    W("lupe", "Lupe oder Kopflupe und helles Licht", "Haarrisse an Lötstellen finden", ["Mindestens 3- bis 5-fache Vergrößerung; seitliches Licht"], 10, 40, ["ada-solder"]),
    W("klemmen", "Messleitungen mit Krokodilklemmen", "Freihändig messen", ["Isolierte Klemmen"], 5, 15, ["ada-toolkit"])
   ]},
  {"id": "aufbau", "titel": "Aufbau für Fortgeschrittene", "fuer": "Fehlersuche an Netzteil, Prozessor, Display und Signalen",
   "teile": [
    W("labornetzteil", "Regelbares Labornetzteil mit Strombegrenzung", "Baugruppen gefahrlos versorgen, Kurzschlüsse finden", ["Einstellbare Strombegrenzung", "etwa 0–30 V, 3–5 A"], 50, 150, ["sam-tshoot"]),
    W("bauteiltester", "Bauteiltester oder ESR-Messgerät", "Elkos, Dioden, Transistoren prüfen", ["ESR-Messung; zusätzlich Kurzschluss mit Ohmmeter prüfen"], 15, 60, ["wiki-esr", "mc-esr"]),
    W("oszilloskop", "Digitales Oszilloskop, 2 Kanäle", "Takt, Reset, Brummen, Audiosignale sehen", ["Mindestens zweikanalig, Bandbreite für Digitalsignale der Geräte ausreichend"], 250, 500, ["sam-tshoot"]),
    W("logik", "USB-Logikanalysator, 8 Kanäle", "Digitale Signale (Tastenmatrix, Display-Bus) mitschneiden", ["Freie Auswerte-Software verfügbar"], 10, 40, ["sam-tshoot"]),
    W("heissluft", "Heißluft-Lötstation", "Oberflächenbauteile und Stecker entlöten", ["Temperatur und Luftmenge einstellbar"], 50, 150, ["ifixit-solder"]),
    W("programmer", "Universal-Programmiergerät", "EPROMs und Flash auslesen und brennen", ["Unterstützt die benötigten Chiptypen; freie Software"], 40, 120, ["llama-eprom", "minipro"]),
    W("messschieber", "Messschieber", "Knöpfe, Achsen und Teile vermessen", ["Auflösung 0,1 mm oder feiner"], 10, 30, ["print-knob"]),
    W("absaugung", "Lötrauch-Absaugung mit Filter", "Lötdämpfe vom Gesicht weghalten", ["Aktivkohlefilter"], 30, 100, ["ada-toolkit"])
   ]},
  {"id": "spezial", "titel": "Spezial (nur bei Bedarf)", "fuer": "Netzteil-Arbeiten, viele Entlötarbeiten, eigene Nachbauten",
   "teile": [
    W("trenntrafo", "Trenntransformator", "Netzteile im Betrieb sicherer messen", ["Echte galvanische Trennung; ein Stelltrafo allein reicht nicht"], 100, 300, ["sam-safety"]),
    W("entloetstation", "Entlötstation mit Vakuumpumpe", "Viele Durchsteckbauteile schonend entlöten", ["Beheizte Saugspitze"], 100, 300, ["ifixit-solder"]),
    W("drucker", "3D-Drucker (oder Druckdienst)", "Knöpfe, Kappen, Halter nachbauen", ["Harzdruck für feine Teile, Filament für robuste Teile"], 200, 600, ["print-knob", "had-knobs"])
   ]}
 ],
 "quellen": ["ada-toolkit", "ifixit-solder", "sam-tshoot", "vgl-loet"]
}

recht = [
 {"id": "handbuecher", "titel": "Service-Handbücher nur aus legalen Quellen",
  "kern": "Die meisten Service-Handbücher und Schaltpläne sind noch urheberrechtlich geschützt. Eine Privatkopie ist nicht erlaubt, wenn die Vorlage offensichtlich rechtswidrig hergestellt oder ins Netz gestellt wurde (§ 53 UrhG).",
  "legal": ["Hersteller: Handbuchbibliothek, Kundendienst oder autorisierte Servicepartner fragen; Kopien werden dort teils verkauft.", "Gebrauchte Originalhefte kaufen: Ein rechtmäßig verkauftes Original darf weiterverkauft werden (§ 17 Abs. 2 UrhG).", "Archive, die mit Erlaubnis der Rechteinhaber anbieten oder gemeinfreie Unterlagen führen.", "Eigene Messnotizen und Skizzen am eigenen Gerät anfertigen."],
  "nicht": ["Downloads von Seiten, die erkennbar ohne Erlaubnis fremde Handbücher verbreiten.", "Gekaufte oder kopierte Originalpläne selbst ins Netz stellen."],
  "hinweis": "Allgemeine Information, keine Rechtsberatung.",
  "quellen": ["urhg-53", "urhg-17", "rtc-manual", "ym-manuals"]},
 {"id": "firmware", "titel": "Firmware sichern",
  "kern": "Wer ein Gerät rechtmäßig nutzt, darf eine Sicherungskopie der Software anfertigen, wenn sie für die künftige Benutzung nötig ist (§ 69d Abs. 2 UrhG). Weitergeben oder fremde Firmware-Dateien herunterladen ist davon nicht gedeckt, außer der Rechteinhaber erlaubt es.",
  "hinweis": "Allgemeine Information, keine Rechtsberatung.",
  "quellen": ["urhg-69d"]},
 {"id": "recht-auf-reparatur", "titel": "EU-Recht auf Reparatur",
  "kern": "Die Richtlinie (EU) 2024/1799 gilt seit dem 31. Juli 2026. Sie betrifft nur Produktgruppen, für die das EU-Recht schon Reparierbarkeits-Anforderungen festlegt (Anhang II der Richtlinie). Für alte Musikinstrumente und Unterhaltungselektronik der 80er und 90er bringt sie in der Regel keinen Anspruch auf Ersatzteile.",
  "hinweis": "Genaue Produktliste und deutsche Umsetzung bei Bedarf in den Quellen prüfen.",
  "quellen": ["eu-r2r", "ihk-r2r"]},
 {"id": "elektrosicherheit", "titel": "Sicherheit nach Eingriffen am Netzteil",
  "kern": "Reparaturen am eigenen Gerät sind erlaubt; für die Sicherheit ist dann aber, wer repariert, selbst verantwortlich. Nach Eingriffen an netzführenden Teilen sollte eine Elektrofachkraft eine Sicherheitsprüfung machen (Schutzleiter, Isolation; in Deutschland nach VDE 0701).",
  "hinweis": "Besonders wichtig, wenn das Gerät verkauft oder verliehen wird.",
  "quellen": ["sam-safety"]},
 {"id": "entsorgung", "titel": "Entsorgung",
  "kern": "Altbatterien und Akkus – auch beschädigte und Knopfzellen – gehören kostenlos in die Sammelboxen im Handel oder zum Wertstoffhof. Elektroaltgeräte und ausgebaute Leuchtstoffröhren nie in den Hausmüll.",
  "quellen": ["uba-batt", "uba-elektro"]}
]

d = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
json.dump({"sicherheit": sicherheit, "werkzeug": werkzeug, "recht": recht}, open(os.path.join(d, "_teil45.json"), "w"), ensure_ascii=False, indent=1)
print(len(sicherheit), "Regeln,", sum(len(s["teile"]) for s in werkzeug["stufen"]), "Werkzeuge,", len(recht), "Rechtsthemen")
