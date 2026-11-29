import json, re, sys, unicodedata
p = sys.argv[1]
d = json.load(open(p, encoding="utf-8"))
fehler = []
assert d["stand"] == "Nov 2026"
ids = [k["id"] for k in d["kategorien"]]
if len(ids) != len(set(ids)): fehler.append("doppelte ids")
if len(ids) < 10: fehler.append("zu wenige Kategorien")
pflicht = ["id","name","warum_wichtig","gral","preis_leistung","geheimtipp","alternativen","fuer_wen","lesezeit_ca_h","gemeinfrei","kostenlos_lesen_url","quellen","sicherheit"]
for k in d["kategorien"]:
    for f in pflicht:
        if f not in k: fehler.append(f"{k['id']}: fehlt {f}")
    g = k["gral"]
    for f in ["produkt","hersteller","jahr","sprache_original","deutsche_ausgabe","preis_ca_eur","warum","einzigartig","links"]:
        if f not in g: fehler.append(f"{k['id']}: gral fehlt {f}")
    for f in ["was_nur_er_kann","gegenueber","beleg"]:
        if f not in g["einzigartig"]: fehler.append(f"{k['id']}: einzigartig fehlt {f}")
    if "worauf_die_leute_schwoeren" not in k["geheimtipp"]: fehler.append(f"{k['id']}: GT ohne worauf_die_leute_schwoeren")
    for teil in ["gral","preis_leistung","geheimtipp"]:
        if not k[teil].get("links"): fehler.append(f"{k['id']}: {teil} ohne links")
    if k["sicherheit"] not in ("belegt","teilweise","aus_wissen"): fehler.append(f"{k['id']}: sicherheit {k['sicherheit']}")
    if k["gemeinfrei"] is False and k["kostenlos_lesen_url"]: fehler.append(f"{k['id']}: url trotz nicht gemeinfrei")
    n = len(re.findall(r"[.!?](\s|$)", g["warum"]))
    if not (2 <= n <= 4): fehler.append(f"{k['id']}: gral.warum {n} Sätze")
    for q in k["quellen"]:
        if not q["url"].startswith("http"): fehler.append(f"{k['id']}: quelle url")
    if "bild" in g:
        b = g["bild"]
        if not (b["url"].startswith("https://commons.wikimedia.org/") and b["lizenz"] and b["urheber"]): fehler.append(f"{k['id']}: bild")
s = json.dumps(d, ensure_ascii=False)
for u in re.findall(r'https?://[^"\s]+', s):
    if " " in u or "tag=" in u or "affiliate" in u.lower(): fehler.append("url: " + u)
if re.search(r"\bxander\b", s, re.I): fehler.append("Name Xander im Text")
emo = [c for c in s if unicodedata.category(c) == "So"]
if emo: fehler.append("Symbole/Emoji: " + "".join(sorted(set(emo))))
print("Kategorien:", len(ids), ids)
print("Bilder:", sum(1 for k in d["kategorien"] if "bild" in k["gral"]))
print("Sicherheit:", {x: sum(1 for k in d["kategorien"] if k["sicherheit"] == x) for x in ("belegt","teilweise","aus_wissen")})
print("FEHLER:" if fehler else "OK, keine Fehler", *fehler, sep="\n")
