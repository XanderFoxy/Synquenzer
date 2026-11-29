import json, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import teil1, teil2, teil3, teil4

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "daten", "afrika.json")
ZIEL = os.path.normpath(ZIEL)

daten = {"region": "Afrika südlich der Sahara",
         "laender": sorted(teil1.LAENDER + teil2.LAENDER + teil3.LAENDER + teil4.LAENDER, key=lambda l: l["land"].translate(str.maketrans("ÄÖÜäöüéã","AOUaouea")))}

fehler, hinweise = [], []
KONT = {"Europa", "Asien", "Afrika", "Nordamerika", "Südamerika", "Ozeanien"}
SCHW = {"leicht", "mittel", "anspruchsvoll"}
PFLICHT = ["name", "original", "kurz", "herkunft", "urrezept", "heute", "echt_tipps", "beruehmte_versionen",
           "zutaten", "portionen", "schritte", "zeit_min", "schwierigkeit", "quellen"]
EMOJI = re.compile("[\U0001F000-\U0001FAFF☀-➿️]")

def saetze(t):
    t = re.sub(r"\b(z|d|u|v|bzw|ca|etc|Jh|St)\.\s", r"\1§ ", t)
    t = re.sub(r"(\d)\.\s", r"\1§ ", t)
    return len([s for s in re.split(r"(?<=[.!?])\s+(?=[A-ZÄÖÜ0-9‚„(])", t.strip()) if s])

isos, namen, originale = set(), {}, {}
for l in daten["laender"]:
    for k in ["land", "iso2", "kontinent", "gerichte"]:
        if k not in l: fehler.append(f"{l.get('land')}: fehlt {k}")
    if not re.fullmatch(r"[A-Z]{2}", l["iso2"]): fehler.append(f"{l['land']}: iso2")
    if l["iso2"] in isos: fehler.append(f"doppelt iso2 {l['iso2']}")
    isos.add(l["iso2"])
    if l["kontinent"] not in KONT: fehler.append(f"{l['land']}: kontinent")
    if not 1 <= len(l["gerichte"]) <= 2: fehler.append(f"{l['land']}: Anzahl Gerichte")
    for g in l["gerichte"]:
        wo = f"{l['iso2']}/{g.get('name')}"
        for k in PFLICHT:
            if k not in g: fehler.append(f"{wo}: fehlt {k}")
        if set(g) - set(PFLICHT): fehler.append(f"{wo}: Zusatzfelder {set(g)-set(PFLICHT)}")
        for k in ["name", "original", "kurz", "herkunft", "urrezept", "heute"]:
            if not isinstance(g[k], str) or len(g[k].strip()) < 3: fehler.append(f"{wo}: {k} leer")
        n = saetze(g["herkunft"])
        if not 3 <= n <= 6: hinweise.append(f"{wo}: herkunft {n} Sätze")
        if not 2 <= len(g["echt_tipps"]) <= 4: fehler.append(f"{wo}: echt_tipps {len(g['echt_tipps'])}")
        if not 5 <= len(g["schritte"]) <= 12: fehler.append(f"{wo}: schritte {len(g['schritte'])}")
        for zt in g["zutaten"]:
            if set(zt) != {"menge", "einheit", "zutat"}: fehler.append(f"{wo}: zutat-Felder {zt}")
            if not isinstance(zt["menge"], (int, float)) or zt["menge"] <= 0: fehler.append(f"{wo}: menge {zt}")
            if not zt["einheit"] or not zt["zutat"]: fehler.append(f"{wo}: einheit/zutat leer {zt}")
        if not isinstance(g["portionen"], int) or g["portionen"] < 1: fehler.append(f"{wo}: portionen")
        if not isinstance(g["zeit_min"], int) or g["zeit_min"] < 5: fehler.append(f"{wo}: zeit_min")
        if g["schwierigkeit"] not in SCHW: fehler.append(f"{wo}: schwierigkeit")
        if not g["quellen"]: fehler.append(f"{wo}: keine quellen")
        for q in g["quellen"]:
            if set(q) != {"titel", "url"} or not q["url"].startswith("https://"): fehler.append(f"{wo}: quelle {q}")
        for b in g["beruehmte_versionen"]:
            if not {"wer", "was"} <= set(b) or set(b) - {"wer", "was", "url"}: fehler.append(f"{wo}: version {b}")
            if "url" in b and not b["url"].startswith("https://"): fehler.append(f"{wo}: version-url")
        key = g["name"].lower()
        if key in namen: fehler.append(f"doppelt name {g['name']}")
        namen[key] = wo
        ok = g["original"].lower()
        if ok in originale: fehler.append(f"doppelt original {g['original']}")
        originale[ok] = wo
        blob = json.dumps(g, ensure_ascii=False)
        if EMOJI.search(blob): fehler.append(f"{wo}: Emoji gefunden")
        if '"' in "".join([g["kurz"], g["herkunft"], g["urrezept"], g["heute"]]): hinweise.append(f"{wo}: ASCII-Anführungszeichen")

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)

# Gegenprobe: Datei neu einlesen
with open(ZIEL, encoding="utf-8") as f:
    zurueck = json.load(f)
anz_g = sum(len(l["gerichte"]) for l in zurueck["laender"])
print("Datei:", ZIEL, os.path.getsize(ZIEL), "Bytes")
print("Länder:", len(zurueck["laender"]), "Gerichte:", anz_g)
print("FEHLER:", len(fehler)); [print("  ", x) for x in fehler]
print("HINWEISE:", len(hinweise)); [print("  ", x) for x in hinweise]

# Zusatzprüfungen Afrika
UN48 = set("AO BJ BW BF BI CV CM CF TD KM CG CD CI DJ GQ ER SZ ET GA GM GH GN GW KE LS LR MG MW ML MR MU MZ NA NE NG RW ST SN SC SL SO ZA SS TZ TG UG ZM ZW".split())
print("fehlende ISO:", sorted(UN48 - isos), "zusätzliche:", sorted(isos - UN48))
for l in zurueck["laender"]:
    print(f'{l["iso2"]} {l["land"]}: ' + " | ".join(f'{g["name"]} ({g["original"]})' for g in l["gerichte"]))
