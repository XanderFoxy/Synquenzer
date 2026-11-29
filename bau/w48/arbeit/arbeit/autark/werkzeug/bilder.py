# Sucht frei lizenzierte Bilder über en.wikipedia.org/w/api.php
# Sammelabfragen (viele Titel pro Anfrage), langsam, Cache, bei 429 Retry-After abwarten.
# Aufruf: python3 -I bilder.py <roh-ordner>
import json, os, re, sys, time, urllib.parse, urllib.request, urllib.error, html

ROH = sys.argv[1]
CACHE = os.path.join(ROH, "wiki_cache.json")
OUT = os.path.join(ROH, "bilder.json")
API = "https://en.wikipedia.org/w/api.php"
UA = "MusikStromDatenbank/1.0 (research script; contact via project)"
cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}

def log(*a):
    print(*a, flush=True)

def api(params):
    params = dict(params, format="json", formatversion="2")
    key = json.dumps(params, sort_keys=True)
    if key in cache:
        return cache[key]
    url = API + "?" + urllib.parse.urlencode(params)
    for versuch in range(8):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = json.load(r)
            cache[key] = data
            json.dump(cache, open(CACHE, "w"))
            time.sleep(2.0)
            return data
        except urllib.error.HTTPError as e:
            warte = int(e.headers.get("retry-after") or 30) + 2 if e.code == 429 else 5
            log("  HTTP", e.code, "warte", warte)
            time.sleep(warte)
        except Exception as e:
            log("  Fehler", repr(e)[:120]); time.sleep(5)
    return {}

def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())

def artikel_bilder(titel_liste):
    """titel -> [Dateien] (Seitenbild zuerst); Sammelabfrage je 15 Titel"""
    erg = {}
    titel_liste = [t for t in dict.fromkeys(titel_liste)]
    for i in range(0, len(titel_liste), 15):
        teil = titel_liste[i:i + 15]
        params = {"action": "query", "titles": "|".join(teil), "redirects": 1,
                  "prop": "pageimages|images", "piprop": "name", "pilicense": "free", "imlimit": "max"}
        weiter = {}
        umleitung = {}
        while True:
            d = api(dict(params, **weiter))
            q = d.get("query") or {}
            for n in q.get("normalized", []) + q.get("redirects", []):
                umleitung[n["to"]] = umleitung.get(n["from"], n["from"])
            for p in q.get("pages", []):
                if p.get("missing"):
                    continue
                ur = p["title"]
                while ur in umleitung:
                    ur = umleitung[ur]
                liste = erg.setdefault(ur, [])
                if p.get("pageimage"):
                    f = "File:" + p["pageimage"].replace("_", " ")
                    if f not in liste:
                        liste.insert(0, f)
                for im in p.get("images") or []:
                    if im["title"] not in liste:
                        liste.append(im["title"])
            if "continue" in d:
                weiter = {k: v for k, v in d["continue"].items()}
            else:
                break
    return erg

FREI = re.compile(r"(?i)(^cc[ -]?by|cc0|cc-zero|public domain|^pd\b|gfdl|attribution|copyrighted free use)")

def infos(dateien):
    erg = {}
    dateien = list(dict.fromkeys(dateien))
    for i in range(0, len(dateien), 20):
        d = api({"action": "query", "titles": "|".join(dateien[i:i + 20]), "prop": "imageinfo",
                 "iiprop": "url|extmetadata", "iiurlwidth": 480})
        q = d.get("query") or {}
        rueck = {n["to"]: n["from"] for n in q.get("normalized", [])}
        for p in q.get("pages", []):
            if not p.get("imageinfo"):
                continue
            ii = p["imageinfo"][0]
            em = ii.get("extmetadata") or {}
            g = lambda k: html.unescape(re.sub(r"<[^>]+>", "", (em.get(k) or {}).get("value", ""))).strip()
            lizenz = g("LicenseShortName")
            frei = g("NonFree").lower() != "true" and bool(FREI.search(lizenz or ""))
            name = rueck.get(p["title"], p["title"])
            erg[name] = {"frei": frei, "datei": p["title"].replace("File:", ""),
                         "vorschau_url": ii.get("thumburl") or ii.get("url"),
                         "beschreibung_url": ii.get("descriptionurl"),
                         "urheber": (g("Artist") or g("Credit") or None),
                         "lizenz": lizenz or None, "lizenz_url": g("LicenseUrl") or None}
    return erg

PLAN = json.load(open(os.path.join(ROH, "bilder_plan.json")))

def kandidaten(gid, bilder_je_artikel, titel):
    p = PLAN[gid]
    kws = [norm(k) for k in p["kw"]]
    neg = [norm(k) for k in p.get("neg", [])]
    out = []
    for t in titel:
        for f in bilder_je_artikel.get(t, []):
            n = norm(f)
            if not n.endswith(("jpg", "jpeg", "png", "webp")):
                continue
            if any(k in n for k in kws) and not any(k in n for k in neg):
                out.append((f, t))
    return out

# Runde 1: vorgegebene Artikel
alle_titel = [t for p in PLAN.values() for t in p["artikel"]]
bja = artikel_bilder(alle_titel)
log("Artikel gefunden:", len(bja), "von", len(set(alle_titel)))
kand = {gid: kandidaten(gid, bja, p["artikel"]) for gid, p in PLAN.items()}
# Runde 2: Suche für Geräte ohne Treffer
ohne = [gid for gid, k in kand.items() if not k]
log("ohne Treffer nach Runde 1:", len(ohne))
such_titel = {}
for gid in ohne:
    d = api({"action": "query", "list": "search", "srsearch": PLAN[gid]["suche"], "srlimit": 3, "srnamespace": 0})
    such_titel[gid] = [s["title"] for s in ((d.get("query") or {}).get("search") or [])]
bja2 = artikel_bilder([t for v in such_titel.values() for t in v])
for gid in ohne:
    kand[gid] = kandidaten(gid, bja2, such_titel[gid])
# Lizenz prüfen
alle_dateien = [f for k in kand.values() for f, _ in k[:4]]
inf = infos(alle_dateien)
ergebnis = {}
for gid, k in kand.items():
    wahl = None
    for f, t in k[:4]:
        i = inf.get(f)
        if i and i["frei"]:
            wahl = dict(i, artikel=t); wahl.pop("frei"); break
    ergebnis[gid] = wahl
    log(gid, "->", wahl["datei"] if wahl else None, "|", (wahl or {}).get("lizenz"))
json.dump(ergebnis, open(OUT, "w"), ensure_ascii=False, indent=1)
log("fertig", sum(1 for v in ergebnis.values() if v), "von", len(ergebnis))
