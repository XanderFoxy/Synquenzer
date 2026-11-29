# Prüft daten/geraete.json, produkte.json, wissen.json (Aufbau, Werte, Querverweise, Links)
# Aufruf: python3 -I pruefen.py <daten-ordner>
import json, os, re, sys
D = sys.argv[1]
f = []
lade = lambda n: json.load(open(os.path.join(D, n), encoding="utf-8"))
g = lade("geraete.json"); p = lade("produkte.json"); w = lade("wissen.json")

ids = [x["id"] for x in g["geraete"]]
if len(ids) != len(set(ids)): f.append("doppelte Geräte-ids")
if len(ids) < 60: f.append("weniger als 60 Geräte")
PFLICHT = ["id", "hersteller", "modell", "art", "spannung_v", "strom_a", "leistung_w", "polaritaet",
           "polaritaet_sicherheit", "polaritaet_beleg", "stecker", "usb_versorgbar", "usb_weg", "bild",
           "hersteller_link", "quellen"]
for x in g["geraete"]:
    for k in PFLICHT:
        if k not in x: f.append(x["id"] + " fehlt " + k)
    b = x["bild"]
    if b is not None:
        for k in ("datei", "vorschau_url", "urheber", "lizenz"):
            if k not in b: f.append(x["id"] + " bild ohne " + k)
        if not re.match(r"https://(upload|thumb)\.wikimedia\.org/[^?]+$", b["vorschau_url"]): f.append(x["id"] + " bild-url")
        if not re.search(r"(?i)cc|public domain|pd|gfdl|attribution", b["lizenz"] or ""): f.append(x["id"] + " lizenz?")
    if x["polaritaet"] is None and x["polaritaet_sicherheit"] != "unsicher": f.append(x["id"] + " geraten?")

muss = ["rodecaster-pro-2", "yamaha-ag06-mk1", "tc-helicon-perform-vk", "korg-microkorg-2002", "kodamo-essencefm",
        "yamaha-reface-dx", "roland-gaia-sh01", "korg-microarranger", "yamaha-psr-8000"]
for m in muss:
    if m not in ids: f.append("Pflichtgerät fehlt " + m)
psr = next(x for x in g["geraete"] if x["id"] == "yamaha-psr-8000")
if psr["usb_versorgbar"] != "nein" or psr["polaritaet"] != "intern": f.append("PSR-8000 falsch")

ASINS = ["B0GXBBQSCZ", "B0GX91K8FJ", "B09LCJPZ1P", "B0C58PXB4H", "B0GFFV3452", "B0CZ98XX7G", "B07HVQVPYS",
         "B0CLP18FDS", "B0GRPKZG9T", "B0F7M4BCVW", "B0F7M2WD6Z"]
have = [x["asin"] for x in p["produkte"]]
for a in ASINS:
    if a not in have: f.append("ASIN fehlt " + a)
ARTEN = {"pd_trigger", "step_up_usb_a", "kabel", "adapter", "ladegeraet", "netzteil"}
for x in p["produkte"]:
    if x["link"] != "https://www.amazon.de/dp/" + x["asin"]: f.append(x["asin"] + " link")
    if x["art"] not in ARTEN: f.append(x["asin"] + " art")
    for k in ("titel", "ausgang", "passt_zu", "passt_nicht", "bewertung_hinweis", "quelle"):
        if k not in x: f.append(x["asin"] + " fehlt " + k)
    for z in x["passt_zu"] + x["passt_nicht"]:
        if z["geraet"] not in ids: f.append(x["asin"] + " unbekanntes Gerät " + z["geraet"])
for t in p["typen"]:
    if not t["suche"].startswith("https://www.amazon.de/s?k=") or re.search(r"tag=|ref=|linkCode", t["suche"]):
        f.append("Suchlink " + t["typ"])
for x in w["wissen"]:
    if not (x["titel"] and x["kurz"] and x["punkte"]): f.append("wissen " + x["id"])
themen = {"pd_trigger", "step_up", "ampere_reserve", "polaritaet", "stecker", "ladegeraet_stufen", "mehrport", "brumm", "sicherheit"}
for t in themen - {x["id"] for x in w["wissen"]}:
    f.append("wissen fehlt " + t)
txt = json.dumps([g, p, w], ensure_ascii=False)
if "Xander" in txt: f.append("Name in Daten")
print("FEHLER" if f else "OK", len(ids), "Geräte,", sum(1 for x in g["geraete"] if x["bild"]), "Bilder,",
      len(p["produkte"]), "Produkte,", len(p["typen"]), "Typen,", len(w["wissen"]), "Wissen")
for e in f: print("  ", e)
sys.exit(1 if f else 0)
