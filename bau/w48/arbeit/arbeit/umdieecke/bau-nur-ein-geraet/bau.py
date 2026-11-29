# Setzt daten/nur-ein-geraet.json aus teil1 + teil2 zusammen und prüft das Ergebnis.
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
from teil1 import TEIL1
from teil2 import TEIL2

ZIEL = os.path.join(HIER, "..", "daten", "nur-ein-geraet.json")
kniffe = TEIL1 + TEIL2

UNTER = [
    ("wasserkocher", "Nur ein Wasserkocher", "Quellen lassen statt kochen – und was den Kocher kaputt macht."),
    ("warmhalten", "Thermoskanne & Kochkiste", "Einmal heiß machen, dann die gespeicherte Wärme arbeiten lassen."),
    ("mikrowelle", "Nur eine Mikrowelle", "Popcorn, Kartoffeln und heißes Wasser – sicher."),
    ("pfanne_topf", "Nur ein Topf oder eine Pfanne", "Weniger Wasser, Herd früher aus, Deckel als Ofen."),
    ("toaster", "Nur ein Toaster", "Was geht – und drei Tricks, die Brände auslösen."),
    ("kontaktgrill", "Sandwichmaker & Kontaktgrill", "Fladen, Quesadilla, Käsetoast – und was nicht zwischen die Platten gehört."),
    ("heissluft", "Nur eine Heißluftfritteuse", "Der kleine Umluftofen – mit einer wichtigen Papier-Regel."),
    ("reiskocher", "Nur ein Reiskocher", "Getreide, Linsen und Dampfgaren in einem Gerät."),
    ("buegeleisen", "Nur ein Bügeleisen", "Die echte Notlösung für ein warmes Sandwich."),
    ("spuelmaschine", "Spülmaschine", "Ein Internet-Trick, den man lassen sollte."),
]

DENKWEISE = [
    {"id": "d1", "titel": "Wärme leihen, nicht hineinkippen",
     "text": "Ein Gerät, das nur Wasser kann, macht das Wasser heiß – gegart wird in einem eigenen Gefäß daneben. So bleibt das Gerät heil und man ist trotzdem satt."},
    {"id": "d2", "titel": "Deckel drauf ist halbe Energie",
     "text": "Die meiste Wärme geht über die offene Oberfläche verloren. Deckel, Teller oder eine Decke um den Topf halten sie fest – dann gart Restwärme fertig, was sonst die Platte erledigen müsste."},
    {"id": "d3", "titel": "Vorwärmen, bevor es zählt",
     "text": "Ein kaltes Gefäß klaut dem heißen Wasser zuerst Wärme. Einmal mit heißem Wasser ausspülen – und Thermobehälter, Schüssel oder Becher halten die Hitze deutlich länger."},
    {"id": "d4", "titel": "Was quellen kann, muss nicht kochen",
     "text": "Vorgegarte und dünne Zutaten – Couscous, feiner Bulgur, Haferflocken, Glas- und Instant-Nudeln – brauchen nur heißes Wasser und Zeit."},
    {"id": "d5", "titel": "Heizdrähte und Heizplatten sind keine Pfanne",
     "text": "Was auf glühende Drähte oder eine trocken laufende Heizplatte tropft, brennt. Toaster, Wasserkocher und Kontaktgrill nur so benutzen, wie sie gebaut sind – die anderen Geräte haben dafür sichere Wege."},
]

# --- Prüfungen ---
PFLICHT = ["id", "titel", "ziel", "ueblicher_weg", "kniff", "schritte", "warum", "kosten", "zeit",
           "kaufen", "grenzen", "gefahr", "sicherheitshinweis", "mythos", "bild", "quellen", "beleg", "beste_wahl"]
fehler = []
ids = [k["id"] for k in kniffe]
if len(ids) != len(set(ids)):
    fehler.append("doppelte IDs")
ut_ids = {u[0] for u in UNTER}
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
    if k["gefahr"] == "vorsicht" and not k["sicherheitshinweis"]:
        fehler.append(f"{k['id']}: vorsicht ohne sicherheitshinweis")
    if k["beleg"] == "geprüft" and not k["quellen"]:
        fehler.append(f"{k['id']}: geprüft ohne Quellen")
    for q in k["quellen"]:
        if not q["url"].startswith("https://"):
            fehler.append(f"{k['id']}: Quelle ohne https")
    for l in k["kaufen"]:
        if not l["link"].startswith("https://"):
            fehler.append(f"{k['id']}: Kauflink ohne https")
    # keine Emoji
    txt = json.dumps(k, ensure_ascii=False)
    if re.search(r"[\U0001F300-\U0001FAFF☀-➿]", txt):
        fehler.append(f"{k['id']}: Emoji gefunden")
    # keine Marken in sichtbaren Texten (Quellenlinks ausgenommen)
    sichtbar = " ".join(str(k[f]) for f in ("titel", "ziel", "ueblicher_weg", "kniff", "schritte", "warum", "grenzen", "sicherheitshinweis"))
    for marke in ["Tchibo", "Zwilling", "Severin", "Bosch", "Philips", "Cosori", "Barilla", "Lidl", "Gastroback", "Blockhütte", "De'Longhi", "Thermos", "Toastabag", "Nescaf", "Xander"]:
        if re.search(r"(?<![A-Za-zÄÖÜäöüß])" + re.escape(marke.lower()) + r"(?![A-Za-zÄÖÜäöüß])", sichtbar.lower()):
            fehler.append(f"{k['id']}: Marke/Name im Text: {marke}")
    for q in k["quellen"]:
        for marke in ["Tchibo", "Zwilling", "Severin", "Bosch", "Philips", "Barilla", "Gastroback", "Blockhütte", "De'Longhi"]:
            if marke.lower() in q["titel"].lower():
                fehler.append(f"{k['id']}: Marke im Quellentitel: {marke}")

unterthemen = []
for uid, titel, beschr in UNTER:
    liste = [k["id"] for k in kniffe if k["unterthema"] == uid]
    if not liste:
        fehler.append(f"Unterthema {uid} leer")
    bw = [k["id"] for k in kniffe if k["unterthema"] == uid and k["beste_wahl"]]
    if len(bw) > 1:
        fehler.append(f"Unterthema {uid}: mehrere beste_wahl {bw}")
    unterthemen.append({"id": uid, "titel": titel, "beschreibung": beschr, "kniffe": liste,
                        "beste_wahl": bw[0] if bw else None})

finger_weg_ids = [k["id"] for k in kniffe if k["gefahr"] == "finger_weg"]
zaehlung = {
    "kniffe": len(kniffe),
    "geprueft": sum(k["beleg"] == "geprüft" for k in kniffe),
    "aus_wissen": sum(k["beleg"] == "aus_wissen" for k in kniffe),
    "vorsicht": sum(k["gefahr"] == "vorsicht" for k in kniffe),
    "finger_weg": len(finger_weg_ids),
    "mythen": sum(bool(k["mythos"]) for k in kniffe),
    "mit_bild": sum(k["bild"] is not None for k in kniffe),
}

daten = {
    "bereich": "Nur ein Gerät da",
    "stand": "Nov 2026",
    "hinweis": ("Was man sicher mit einem einzigen Gerät machen kann – und was Geräte kaputt macht oder gefährlich ist. "
                "gefahr \"finger_weg\" = bewusst ohne Schritte: nur warum es gefährlich ist und die sichere Alternative. "
                "beleg \"geprüft\" = Kernaussage mit Quelle abgeglichen; \"aus_wissen\" = allgemeines Fachwissen oder eigene Richtwerte, "
                "beleg_hinweis nennt, welche Teile geschätzt sind. Zeiten sind Richtwerte – Geräteleistung und Packungsangabe gehen vor; "
                "bei Widerspruch gilt immer die Bedienungsanleitung des eigenen Geräts. Herstelleranleitungen sind als Quelle ohne Markennamen betitelt; "
                "der Link führt zum Original. Die Texte sind eigene Formulierungen. Bilder: keine – Motive bei Bedarf selbst als SVG zeichnen."),
    "felder": {
        "gefahr": ["keine", "vorsicht", "finger_weg"],
        "beleg": ["geprüft", "aus_wissen"],
        "was_stimmt": "nur bei mythos=true",
        "beleg_hinweis": "optional",
        "zeit.hinweis": "optional",
        "denkweise": "kurze Grundregeln für das ganze Kapitel",
        "finger_weg_ids": "alle Kniffe mit gefahr=finger_weg, zum Sammeln in einer eigenen Ansicht",
    },
    "zaehlung": zaehlung,
    "denkweise": DENKWEISE,
    "unterthemen": unterthemen,
    "finger_weg_ids": finger_weg_ids,
    "kniffe": kniffe,
}

if fehler:
    print("FEHLER:")
    for f in fehler:
        print(" -", f)
    sys.exit(1)

with open(ZIEL, "w", encoding="utf-8") as fh:
    json.dump(daten, fh, ensure_ascii=False, indent=1)
    fh.write("\n")

# Rücklese-Prüfung
d2 = json.load(open(ZIEL, encoding="utf-8"))
assert len(d2["kniffe"]) == zaehlung["kniffe"]
print("OK", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes")
print(json.dumps(zaehlung, ensure_ascii=False))
print("finger_weg:", finger_weg_ids)
print("beste_wahl:", {u["id"]: u["beste_wahl"] for u in unterthemen})
