import json, re, sys
from h import FELDER
K = []
for i in range(1, 6): K += json.load(open(f"teil{i}.json"))
d = {"bereich": "Lieblinge in Minuten", "stand": "2026-11-29", "kniffe": K}
ziel = "../daten/lieblinge.json"
open(ziel, "w").write(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
# Prüfungen
d = json.load(open(ziel))
ids = [k["id"] for k in d["kniffe"]]
assert len(ids) == len(set(ids)), "doppelte id"
fehler = []
for k in d["kniffe"]:
    if list(k.keys()) != FELDER: fehler.append((k["id"], "Felder"))
    for f in ["titel","ziel","ueblicher_weg","kniff","warum","grenzen","sicherheitshinweis","bild"]:
        if not isinstance(k[f], str) or len(k[f]) < 10: fehler.append((k["id"], f))
    if not (isinstance(k["schritte"], list) and len(k["schritte"]) >= 3): fehler.append((k["id"], "schritte"))
    if k["gefahr"] not in ("keine","gering","mittel","hoch"): fehler.append((k["id"], "gefahr"))
    if k["beleg"] not in ("studie","fachquelle","praxis","aus_wissen"): fehler.append((k["id"], "beleg"))
    for q in k["quellen"]:
        if not q["url"].startswith("https://"): fehler.append((k["id"], "url"))
    for c in k["kaufen"]:
        if "tag=" in c["link"] or "affiliate" in c["link"].lower(): fehler.append((k["id"], "affiliate"))
    ko = k["kosten"]
    for v in (ko["ueblich_eur"], ko["kniff_eur"]):
        if v is not None and not isinstance(v, (int, float)): fehler.append((k["id"], "kosten"))
# Markennamen und Emoji in Oberflächen-Texten (nicht in URLs)
marken = re.compile(r"McDonald|Big Mac|Burger King|Nescaf|Nestl|Flavacol|Oreo|Knack ?& ?Back|Pillsbury|Starbucks|Nutella|Kellogg|Dr\.? Oetker|Philadelphia|Maggi|Milchmädchen|Bärenmarke|McFlurry|KFC|Subway|Ovomaltine|Thermomix|Tupper|Airfryer", re.I)
emoji = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
def texte(o):
    if isinstance(o, dict):
        for kk, v in o.items():
            if kk in ("url", "link"): continue
            yield from texte(v)
    elif isinstance(o, list):
        for v in o: yield from texte(v)
    elif isinstance(o, str): yield o
for k in d["kniffe"]:
    for t in texte(k):
        if marken.search(t): fehler.append((k["id"], "Marke: " + marken.search(t).group(0)))
        if emoji.search(t): fehler.append((k["id"], "Emoji"))
print("Kniffe:", len(ids), "beste_wahl:", [k["id"] for k in d["kniffe"] if k["beste_wahl"]])
print("ohne Quellen:", [k["id"] for k in d["kniffe"] if not k["quellen"]])
print("Fehler:", fehler or "keine")
import os; print("Bytes:", os.path.getsize(ziel))
