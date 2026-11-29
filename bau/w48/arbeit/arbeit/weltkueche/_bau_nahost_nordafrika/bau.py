import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import teil1, teil2, teil3

ZIEL = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weltkueche/daten/nahost_nordafrika.json"
laender = sorted(teil1.LAENDER + teil2.LAENDER + teil3.LAENDER, key=lambda l: l["land"].replace("Ä", "Ae").replace("Ö", "Oe").replace("Ü", "Ue"))
daten = {"region": "Naher Osten, Arabische Halbinsel, Iran und Nordafrika", "laender": laender}

fehler = []
KONT = {"Europa", "Asien", "Afrika", "Nordamerika", "Südamerika", "Ozeanien"}
SCHW = {"leicht", "mittel", "anspruchsvoll"}
FELDER = ["name", "original", "kurz", "herkunft", "urrezept", "heute", "echt_tipps", "beruehmte_versionen",
          "zutaten", "portionen", "schritte", "zeit_min", "schwierigkeit", "quellen"]
namen, isos = set(), set()
for l in laender:
    if l["iso2"] in isos: fehler.append("ISO doppelt " + l["iso2"])
    isos.add(l["iso2"])
    if l["kontinent"] not in KONT: fehler.append("Kontinent " + l["land"])
    if not 1 <= len(l["gerichte"]) <= 2: fehler.append("Anzahl Gerichte " + l["land"])
    for g in l["gerichte"]:
        w = l["land"] + "/" + g.get("name", "?")
        for f in FELDER:
            if f not in g: fehler.append("fehlt " + f + " " + w)
        if set(g) - set(FELDER): fehler.append("extra Felder " + w + str(set(g) - set(FELDER)))
        k = g["name"].split(" (")[0].lower()
        if k in namen: fehler.append("Gericht doppelt " + w)
        namen.add(k)
        if not 2 <= len(g["echt_tipps"]) <= 4: fehler.append("echt_tipps " + w)
        if not 5 <= len(g["schritte"]) <= 12: fehler.append("schritte " + w)
        if g["schwierigkeit"] not in SCHW: fehler.append("schwierigkeit " + w)
        if not isinstance(g["zeit_min"], int) or not isinstance(g["portionen"], int): fehler.append("int " + w)
        n = g["herkunft"].count(". ") + 1
        if not 3 <= n <= 7: fehler.append("herkunft Sätze %d %s" % (n, w))
        for z in g["zutaten"]:
            if not isinstance(z["menge"], (int, float)) or z["menge"] <= 0 or not z["einheit"] or not z["zutat"]:
                fehler.append("zutat " + w + str(z))
        for q in g["quellen"]:
            if not q["url"].startswith("https://"): fehler.append("url " + w)
        for b in g["beruehmte_versionen"]:
            if set(b) - {"wer", "was", "url"} or "wer" not in b or "was" not in b: fehler.append("beruehmt " + w)
        for f in ["name", "original", "kurz", "herkunft", "urrezept", "heute"]:
            if '"' in g[f]: fehler.append("Anführungszeichen " + f + " " + w)

if fehler:
    print("\n".join(fehler)); sys.exit(1)
with open(ZIEL, "w", encoding="utf-8") as fh:
    json.dump(daten, fh, ensure_ascii=False, indent=1)
print("ok", len(laender), "Länder,", sum(len(l["gerichte"]) for l in laender), "Gerichte")
