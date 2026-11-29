# Baut religion/v2/dossiers-neu/wissen_der_antike.json aus den Bausteinen und prueft das Ergebnis.
import json, re, sys, os, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import teil1, teil2, teil3, teil4

S = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/religion/v2"
ZIEL = S + "/dossiers-neu/wissen_der_antike.json"

d = dict(teil4.KOPF)
d["abschnitte"] = teil1.ABSCHNITTE + teil2.ABSCHNITTE + teil3.ABSCHNITTE
d["thesen_xander"] = teil4.THESEN
d["tabellen"] = teil4.TABELLEN
d["korrekturen"] = teil4.KORREKTUREN

fehler = []
# Feldreihenfolge wie die vorhandenen Dossiers
ref = json.load(open(S + "/dossiers/wissenschaft.json"))
if list(d.keys()) != list(ref.keys()):
    fehler.append("Schluessel: %s statt %s" % (list(d.keys()), list(ref.keys())))
suren = {s["nr"]: s["verse"] for s in json.load(open(S + "/basis/suren.json"))}
for a in d["abschnitte"]:
    if list(a.keys()) != list(ref["abschnitte"][0].keys()):
        fehler.append("Abschnittsfelder: " + a["titel"])
    for v in a["verse"]:
        m = re.fullmatch(r"(\d+):(\d+)", v)
        if not m or int(m.group(1)) not in suren or not (1 <= int(m.group(2)) <= suren[int(m.group(1))]):
            fehler.append("Vers ungueltig: %s in %s" % (v, a["titel"]))
    if len(set(a["verse"])) != len(a["verse"]):
        fehler.append("Vers doppelt in " + a["titel"])
    for q in a["quellen"]:
        if set(q) - {"titel", "url"} or not q.get("titel"):
            fehler.append("Quelle: %r" % q)
    if not a["frage"].endswith("?"):
        fehler.append("Frage ohne ?: " + a["titel"])
for t in d["tabellen"]:
    for z in t["zeilen"]:
        if len(z) != len(t["spalten"]):
            fehler.append("Tabellenzeile falsch lang in %s: %s" % (t["titel"], z[0]))
for t in d["thesen_xander"]:
    if t["status"] not in ("gestützt", "teilweise", "nicht gestützt", "offen"):
        fehler.append("Thesenstatus: " + t["status"])
# Doppelte Titel gegenueber vorhandenen Dossiers
alt = set()
for f in os.listdir(S + "/dossiers"):
    if f.endswith(".json"):
        for a in json.load(open(S + "/dossiers/" + f))["abschnitte"]:
            alt.add(a["titel"])
for a in d["abschnitte"]:
    if a["titel"] in alt:
        fehler.append("Titel schon vorhanden: " + a["titel"])
# Verbotene Zeichen (Emoji) grob pruefen
txt = json.dumps(d, ensure_ascii=False)
if re.search("[\U0001F300-\U0001FAFF☀-➿]", txt):
    fehler.append("Emoji gefunden")

if fehler:
    print("FEHLER:"); [print(" -", f) for f in fehler]; sys.exit(1)

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(d, f, ensure_ascii=False, indent=1)
    f.write("\n")
json.load(open(ZIEL))  # Gegenprobe
st = collections.Counter(a["status"] for a in d["abschnitte"])
nq = sum(len(a["quellen"]) for a in d["abschnitte"])
print("OK", ZIEL, os.path.getsize(ZIEL), "Bytes |", len(d["abschnitte"]), "Abschnitte", dict(st), "|",
      len(d["tabellen"]), "Tabellen |", len(d["thesen_xander"]), "Thesen |", len(d["korrekturen"]), "Korrekturen |", nq, "Quellen")
urls = sorted({q["url"] for a in d["abschnitte"] for q in a["quellen"] if "url" in q})
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "urls_final.txt"), "w").write("\n".join(urls) + "\n")
