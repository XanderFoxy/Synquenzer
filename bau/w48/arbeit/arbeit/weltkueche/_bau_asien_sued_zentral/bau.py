import json, sys, os, re, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import teil1, teil2, teil3

DATEN = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weltkueche/daten"
ZIEL = DATEN + "/asien_sued_zentral.json"
def sortkey(l):
    return l["land"].replace("Ä", "Ae").replace("Ö", "Oe").replace("Ü", "Ue")
laender = sorted(teil1.LAENDER + teil2.LAENDER + teil3.LAENDER, key=sortkey)
daten = {"region": "Süd- und Zentralasien (mit Afghanistan und Mongolei)", "laender": laender}

fehler = []
KONT = {"Europa", "Asien", "Afrika", "Nordamerika", "Südamerika", "Ozeanien"}
SCHW = {"leicht", "mittel", "anspruchsvoll"}
FELDER = ["name", "original", "kurz", "herkunft", "urrezept", "heute", "echt_tipps", "beruehmte_versionen",
          "zutaten", "portionen", "schritte", "zeit_min", "schwierigkeit", "quellen"]
SOLL = {"IN","PK","BD","LK","NP","BT","MV","AF","KZ","KG","TJ","TM","UZ","MN"}
def saetze(t):
    return len([x for x in re.split(r'(?<![0-9])[.!?](?:\s+(?=[A-ZÄÖÜ„])|$)', t.strip()) if x.strip()])

# Gerichte anderer Regionen
fremd = {}
for f in glob.glob(DATEN + "/*.json"):
    if f == ZIEL: continue
    for l in json.load(open(f, encoding="utf-8"))["laender"]:
        for g in l["gerichte"]:
            fremd[g["name"].split(" (")[0].lower()] = l["land"] + " in " + os.path.basename(f)
            fremd[g["original"].split(" (")[0].lower()] = l["land"] + " in " + os.path.basename(f)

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
        if set(g) - set(FELDER): fehler.append("extra Felder " + w)
        for k in (g["name"].split(" (")[0].lower(), g["original"].split(" (")[0].lower()):
            if k in fremd: fehler.append("Gericht schon in anderer Region: " + w + " -> " + fremd[k])
        k = g["name"].split(" (")[0].lower()
        if k in namen: fehler.append("Gericht doppelt " + w)
        namen.add(k)
        if not 2 <= len(g["echt_tipps"]) <= 4: fehler.append("echt_tipps " + w)
        if not 5 <= len(g["schritte"]) <= 12: fehler.append("schritte %d %s" % (len(g["schritte"]), w))
        if g["schwierigkeit"] not in SCHW: fehler.append("schwierigkeit " + w)
        if not isinstance(g["zeit_min"], int) or not isinstance(g["portionen"], int): fehler.append("int " + w)
        n = saetze(g["herkunft"])
        if not 3 <= n <= 6: fehler.append("herkunft Sätze %d %s" % (n, w))
        if saetze(g["kurz"]) != 1: fehler.append("kurz nicht 1 Satz " + w)
        for z in g["zutaten"]:
            if set(z) != {"menge", "einheit", "zutat"} or not isinstance(z["menge"], (int, float)) or z["menge"] <= 0 or not z["einheit"] or not z["zutat"]:
                fehler.append("zutat " + w + str(z))
        if not g["quellen"]: fehler.append("keine Quelle " + w)
        for q in g["quellen"]:
            if not q["url"].startswith("https://") or not q["titel"]: fehler.append("url " + w)
        for b in g["beruehmte_versionen"]:
            if set(b) - {"wer", "was", "url"} or "wer" not in b or "was" not in b: fehler.append("beruehmt " + w)
        for f in ["name", "original", "kurz", "herkunft", "urrezept", "heute"]:
            if '"' in g[f]: fehler.append("Anführungszeichen " + f + " " + w)
if isos != SOLL: fehler.append("Länder fehlen/zu viel: %s / %s" % (SOLL - isos, isos - SOLL))

if fehler:
    print("\n".join(fehler)); sys.exit(1)
with open(ZIEL, "w", encoding="utf-8") as fh:
    json.dump(daten, fh, ensure_ascii=False, indent=1)
print("ok", len(laender), "Länder,", sum(len(l["gerichte"]) for l in laender), "Gerichte")
