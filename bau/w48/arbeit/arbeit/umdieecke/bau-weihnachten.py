import json, glob, os, sys
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bau-weihnachten.json")
kniffe, unter = [], []
for f in sorted(glob.glob(B + "/b*.json")):
    d = json.load(open(f))
    u = dict(d["unterthema"]); u["kniffe"] = [k["id"] for k in d["kniffe"]]
    bw = [k["id"] for k in d["kniffe"] if k["beste_wahl"]]
    assert len(bw) == 1, (f, bw); u["beste_wahl"] = bw[0]
    unter.append(u); kniffe += d["kniffe"]
fehler = []
ids = [k["id"] for k in kniffe]
if len(ids) != len(set(ids)): fehler.append("doppelte ids")
PFL = ["id","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl"]
for k in kniffe:
    for p in PFL:
        if p not in k: fehler.append(f"{k['id']}: fehlt {p}")
    if k["gefahr"] not in ("keine","vorsicht","finger_weg"): fehler.append(k["id"]+" gefahr")
    if k["gefahr"] in ("vorsicht","finger_weg") and not k["sicherheitshinweis"].strip(): fehler.append(k["id"]+" sicherheitshinweis fehlt")
    if k["gefahr"] == "finger_weg" and (k["schritte"] or not k.get("sichere_alternative")): fehler.append(k["id"]+" finger_weg mit Schritten/ohne Alternative")
    if k["mythos"] and not k.get("was_stimmt"): fehler.append(k["id"]+" mythos ohne was_stimmt")
    if k["beleg"] not in ("geprüft","aus_wissen"): fehler.append(k["id"]+" beleg")
    if set(k["kosten"]) != {"ueblich_eur","kniff_eur","hinweis"}: fehler.append(k["id"]+" kosten-keys")
    if set(k["zeit"]) != {"ueblich_min","kniff_min"}: fehler.append(k["id"]+" zeit-keys")
    if not k["quellen"]: fehler.append(k["id"]+" ohne quellen")
    for q in k["quellen"]:
        if not q["url"].startswith("https://"): fehler.append(k["id"]+" url "+q["url"])
    for c in k["kaufen"]:
        if set(c) != {"was","wo","link"} or not c["link"].startswith("https://"): fehler.append(k["id"]+" kaufen")
        if "tag=" in c["link"] or "ref=" in c["link"]: fehler.append(k["id"]+" affiliate?")
    if len(k["titel"]) > 60: fehler.append(k["id"]+" titel lang")
out = {"bereich": "Weihnachten schnell und günstig", "stand": "Nov 2026",
       "hinweis": "Preise: gekennzeichnete Richtwerte (Discounter, Nov 2026) – wo nicht anders vermerkt geschätzt. Keine Affiliate-Links. Eigene Texte; Quellen verlinkt.",
       "kniffe": kniffe, "unterthemen": unter}
if fehler: print("FEHLER:", *fehler, sep="\n  "); sys.exit(1)
ziel = os.path.join(os.path.dirname(B), "daten", "weihnachten.json")
json.dump(out, open(ziel, "w"), ensure_ascii=False, indent=1)
json.load(open(ziel))
g = sum(k["beleg"] == "geprüft" for k in kniffe)
print(f"OK {len(kniffe)} Kniffe, {len(unter)} Unterthemen, geprüft {g}/{len(kniffe)}, Größe {os.path.getsize(ziel)} B")
from collections import Counter
print(Counter(k["gefahr"] for k in kniffe), "mythen:", sum(k["mythos"] for k in kniffe))
