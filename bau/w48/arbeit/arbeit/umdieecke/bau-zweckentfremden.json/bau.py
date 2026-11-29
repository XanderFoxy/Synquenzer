# Setzt daten/zweckentfremden.json aus teil1–3 + finder zusammen und prüft das Ergebnis.
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
from teil1 import TEIL1
from teil2 import TEIL2
from teil3 import TEIL3
from finder import FINDER

ZIEL = os.path.join(HIER, "..", "daten", "zweckentfremden.json")
kniffe = TEIL1 + TEIL2 + TEIL3

UNTER = [
    ("kleinteile", "Die Kramschublade", "Büroklammer, Klammern, Kabelbinder, Gummiband – kleine Teile mit genau der richtigen Form."),
    ("haushalt", "Haushalt umgedacht", "Zahnseide, PET-Flasche, Strohhalm, Papprolle, Tennisball und Silica-Tütchen."),
    ("alufolie_mythen", "Alufolie & Hausmittel-Mythen", "Was Alufolie wirklich kann – und drei Tipps, die nicht halten, was sie versprechen."),
    ("reparieren", "Reparieren mit Bordmitteln", "Holz, Reißverschluss, Kabel und Batteriefach wieder in Ordnung bringen."),
    ("handy_messen", "Das Handy als Messkoffer", "Wasserwaage, Maßband, Lupe, Schallpegel und Infrarot-Test – mit ehrlichen Grenzen."),
    ("basteln", "Ausschlachten & Basteln", "Motoren aus Batterie-Spielzeug, kleine Roboter, Halter aus Holz und dem Bibliotheks-Drucker."),
    ("finger_weg", "Finger weg", "Drei Basteleien, die lebensgefährlich sind – nur warum, und was man stattdessen tut."),
]

DENKWEISE = [
    {"id": "d1", "titel": "Erst fragen, was das Ding mechanisch tut",
     "text": "Klemmen, führen, bündeln, teilen, leiten, abdichten: Wer weiß, welche Aufgabe gebraucht wird, findet in der Schublade meist schon etwas mit genau dieser Form."},
    {"id": "d2", "titel": "Gleiches Prinzip, anderer Gegenstand",
     "text": "Zahnseide ist ein Tortendraht, eine Flaschenschulter ein Trichter, eine Foldback-Klammer ein Kabelhalter. Das Ergebnis ist gleich, weil das Prinzip gleich ist."},
    {"id": "d3", "titel": "Batterie ja, Steckdose nein",
     "text": "Gebastelt wird nur mit Einwegbatterien bis etwa 4,5 Volt. Was am Netz hing oder einen eingebauten Lithium-Akku hat, bleibt zu und geht zur Sammelstelle."},
    {"id": "d4", "titel": "Ehrlich messen",
     "text": "Das Handy misst gut genug für den Alltag – für Kaufentscheidungen auf den Millimeter oder einen Streit mit Nachbarn braucht es echtes Werkzeug."},
    {"id": "d5", "titel": "Erst fotografieren, dann schrauben",
     "text": "Jede Reparatur beginnt mit einem Foto und einem Platz für die Schrauben. Das kostet nichts und rettet den Zusammenbau."},
]

# --- Prüfungen ---
PFLICHT = ["id", "titel", "ziel", "ueblicher_weg", "kniff", "schritte", "warum", "kosten", "zeit",
           "kaufen", "grenzen", "gefahr", "sicherheitshinweis", "mythos", "bild", "quellen", "beleg", "beste_wahl"]
fehler = []
ids = [k["id"] for k in kniffe]
if len(ids) != len(set(ids)):
    fehler.append("doppelte IDs")
ut_ids = [u[0] for u in UNTER]
marken = re.compile(r"\b(iPhone|iPad|Android|Apple|Samsung|Xiaomi|Philips|Amazon|IKEA|Tesa|WD-40|Oral-B|Sonicare|phyphox|Thingiverse|Printables|Lego|Duracell|Varta|Energizer|Bluetooth|Torx|USB|Panzerglas|WhatsApp|Google)\b", re.I)
for k in kniffe:
    for f in PFLICHT:
        if f not in k:
            fehler.append(f"{k['id']}: Feld {f} fehlt")
    if k["unterthema"] not in ut_ids:
        fehler.append(f"{k['id']}: unbekanntes Unterthema {k['unterthema']}")
    if k["gefahr"] not in ("keine", "vorsicht", "finger_weg"):
        fehler.append(f"{k['id']}: gefahr {k['gefahr']}")
    if k["beleg"] not in ("geprüft", "aus_wissen"):
        fehler.append(f"{k['id']}: beleg {k['beleg']}")
    if k["gefahr"] in ("vorsicht", "finger_weg") and not k["sicherheitshinweis"]:
        fehler.append(f"{k['id']}: Sicherheitshinweis fehlt")
    if k["gefahr"] == "finger_weg":
        if k["schritte"]:
            fehler.append(f"{k['id']}: finger_weg mit Schritten")
        if "Finger weg" not in k["kniff"] or "Alternative" not in k["kniff"]:
            fehler.append(f"{k['id']}: finger_weg ohne klare Alternative im kniff")
        if k["beste_wahl"]:
            fehler.append(f"{k['id']}: finger_weg als beste_wahl")
    else:
        if not k["schritte"]:
            fehler.append(f"{k['id']}: keine Schritte")
    if k["mythos"] and not k.get("was_stimmt"):
        fehler.append(f"{k['id']}: mythos ohne was_stimmt")
    if k["beleg"] == "geprüft" and not k["quellen"]:
        fehler.append(f"{k['id']}: geprüft ohne Quelle")
    for kq in k["kaufen"]:
        if "tag=" in kq["link"] or "affiliate" in kq["link"].lower():
            fehler.append(f"{k['id']}: Affiliate-Link")
    # Markennamen nur in sichtbaren Texten prüfen (nicht in Quellen/URLs)
    sichtbar = " ".join([k["titel"], k["ziel"], k["ueblicher_weg"], k["kniff"], k["warum"], k["grenzen"],
                         k.get("sicherheitshinweis") or "", k.get("was_stimmt") or "", " ".join(k["schritte"]),
                         " ".join(x["was"] for x in k["kaufen"]), k["kosten"]["hinweis"] or ""])
    m = marken.findall(sichtbar)
    if m:
        fehler.append(f"{k['id']}: Markenname im Text {set(m)}")

unterthemen = []
for uid, titel, beschr in UNTER:
    ks = [k for k in kniffe if k["unterthema"] == uid]
    bw = [k["id"] for k in ks if k["beste_wahl"]]
    if len(bw) > 1:
        fehler.append(f"{uid}: mehrere beste_wahl {bw}")
    if uid != "finger_weg" and len(bw) != 1:
        fehler.append(f"{uid}: genau eine beste_wahl erwartet, hat {bw}")
    unterthemen.append({"id": uid, "titel": titel, "beschreibung": beschr,
                        "kniffe": [k["id"] for k in ks], "beste_wahl": bw[0] if bw else None})

# Finder prüfen und Beleg-Status vom verlinkten Kniff übernehmen
kmap = {k["id"]: k for k in kniffe}
fids = [f["id"] for f in FINDER]
if len(fids) != len(set(fids)):
    fehler.append("Finder: doppelte IDs")
if len(FINDER) < 40:
    fehler.append(f"Finder: nur {len(FINDER)} Paare")
for f in FINDER:
    if f["kniff"] and f["kniff"] not in kmap:
        fehler.append(f"Finder {f['id']}: unbekannter Kniff {f['kniff']}")
    f["beleg"] = kmap[f["kniff"]]["beleg"] if f["kniff"] else "aus_wissen"
    if f["kniff"] and kmap[f["kniff"]]["gefahr"] != "keine" and f["gefahr"] == "keine":
        fehler.append(f"Finder {f['id']}: Gefahr nicht übernommen ({kmap[f['kniff']]['gefahr']})")
    m = marken.findall(" ".join([f["ich_brauche"], f["nimm"], f["weil"]]))
    if m:
        fehler.append(f"Finder {f['id']}: Markenname {set(m)}")

if fehler:
    print("FEHLER:")
    for f in fehler:
        print("  ", f)
    sys.exit(1)

zaehl = {
    "kniffe": len(kniffe),
    "geprueft": sum(k["beleg"] == "geprüft" for k in kniffe),
    "aus_wissen": sum(k["beleg"] == "aus_wissen" for k in kniffe),
    "vorsicht": sum(k["gefahr"] == "vorsicht" for k in kniffe),
    "finger_weg": sum(k["gefahr"] == "finger_weg" for k in kniffe),
    "mythen": sum(bool(k["mythos"]) for k in kniffe),
    "mit_bild": sum(k["bild"] is not None for k in kniffe),
    "finder_paare": len(FINDER),
    "finder_mit_kniff": sum(1 for f in FINDER if f["kniff"]),
}

daten = {
    "bereich": "Zweckentfremden, Basteln, Reparieren",
    "stand": "Nov 2026",
    "hinweis": ("Dinge, die schon die richtige Form haben – und warum sie dasselbe leisten wie das Spezialteil. "
                "Gebastelt wird nur mit Einwegbatterien; alles mit Netzstrom oder eingebautem Lithium-Akku steht unter "
                "gefahr \"finger_weg\" und hat bewusst keine Schritte, nur die Begründung und eine sichere Alternative. "
                "beleg \"geprüft\" = Kernaussage mit Quelle abgeglichen; \"aus_wissen\" = allgemeines Fach- oder Werkstattwissen, "
                "beleg_hinweis nennt, was geschätzt ist. Preise sind Momentaufnahmen aus Shop- und Vergleichsseiten im Nov. 2026 "
                "oder als Richtwert gekennzeichnet; null = nicht geprüft. Hersteller- und Händlerseiten sind als Quelle ohne "
                "Markennamen betitelt; der Link führt zum Original. Texte sind eigene Formulierungen. Bilder: keine – Motive "
                "bei Bedarf selbst als SVG zeichnen (z. B. Büroklammer, Foldback-Klammer, Bürstenroboter, PET-Trichter)."),
    "felder": {
        "gefahr": ["keine", "vorsicht", "finger_weg"],
        "beleg": ["geprüft", "aus_wissen"],
        "was_stimmt": "nur bei mythos=true",
        "beleg_hinweis": "optional",
        "zeit.hinweis": "optional",
        "kosten": "Euro; ueblich_eur = typischer Kauf-/Standardweg, kniff_eur = Kosten des Kniffs; null = nicht geprüft",
        "denkweise": "kurze Grundregeln für das ganze Kapitel",
        "finger_weg_ids": "alle Kniffe mit gefahr=finger_weg, zum Sammeln in einer eigenen Ansicht",
        "formfaktor_finder": "Liste ‚ich brauche … → nimm …‘; kniff verweist auf die ausführliche Karte, beleg wird von dort übernommen",
    },
    "zaehlung": zaehl,
    "denkweise": DENKWEISE,
    "unterthemen": unterthemen,
    "finger_weg_ids": [k["id"] for k in kniffe if k["gefahr"] == "finger_weg"],
    "kniffe": kniffe,
    "formfaktor_finder": FINDER,
}

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as fh:
    json.dump(daten, fh, ensure_ascii=False, indent=1)
# Gegenprobe: neu einlesen
json.load(open(ZIEL, encoding="utf-8"))
print("OK", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes")
print(json.dumps(zaehl, ensure_ascii=False))
print("beste_wahl:", {u["id"]: u["beste_wahl"] for u in unterthemen})
