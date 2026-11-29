# Bilder-Suche, zweite Fassung: nutzt den Cache aus bilder.py, 50 Titel je Anfrage,
# schreibt roh/bilder.json nach jeder Runde (Abbruch kostet nichts).
# Aufruf: python3 -I bilder2.py <roh-ordner>
import json, os, re, sys, time, urllib.parse, urllib.request, urllib.error, html

ROH = sys.argv[1]
CACHE = os.path.join(ROH, "wiki_cache.json")
OUT = os.path.join(ROH, "bilder.json")
API = "https://en.wikipedia.org/w/api.php"
UA = "MusikStromDatenbank/1.0 (research script; contact via project)"
cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}
PLAN = json.load(open(os.path.join(ROH, "bilder_plan.json")))

def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)

def api(params, versuche=14):
    params = dict(params, format="json", formatversion="2")
    key = json.dumps(params, sort_keys=True)
    if key in cache:
        return cache[key]
    url = API + "?" + urllib.parse.urlencode(params)
    for v in range(versuche):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = json.load(r)
            cache[key] = data
            json.dump(cache, open(CACHE, "w"))
            log("  ok", len(cache))
            time.sleep(4.0)
            return data
        except urllib.error.HTTPError as e:
            warte = int(e.headers.get("retry-after") or 30) + 8 if e.code == 429 else 8
            log("  HTTP", e.code, "warte", warte)
            time.sleep(warte)
        except Exception as e:
            log("  Fehler", repr(e)[:120]); time.sleep(8)
    return None

def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())

def seiten_aus_cache():
    """alle schon geladenen Artikel -> Dateiliste (Seitenbild zuerst)"""
    seiten = {}
    for k, v in cache.items():
        kk = json.loads(k)
        if kk.get("prop") != "pageimages|images":
            continue
        q = v.get("query") or {}
        rueck = {}
        for n in q.get("normalized", []) + q.get("redirects", []):
            rueck[n["to"]] = rueck.get(n["from"], n["from"])
        for p in q.get("pages", []):
            if p.get("missing"):
                continue
            liste = seiten.setdefault(p["title"], [])
            if p.get("pageimage"):
                f = "File:" + p["pageimage"].replace("_", " ")
                if f not in liste:
                    liste.insert(0, f)
            for im in p.get("images") or []:
                if im["title"] not in liste:
                    liste.append(im["title"])
            alt = p["title"]
            while alt in rueck:
                alt = rueck[alt]
                seiten[alt] = liste
    return seiten

def artikel_laden(titel):
    titel = list(dict.fromkeys(titel))
    for i in range(0, len(titel), 50):
        teil = titel[i:i + 50]
        params = {"action": "query", "titles": "|".join(teil), "redirects": 1,
                  "prop": "pageimages|images", "piprop": "name", "pilicense": "free", "imlimit": "max"}
        weiter = {}
        while True:
            d = api(dict(params, **weiter))
            if not d:
                break
            if "continue" in d:
                weiter = dict(d["continue"])
            else:
                break

FREI = re.compile(r"(?i)(^cc[ -]?by|cc0|cc-zero|public domain|^pd\b|gfdl|attribution|copyrighted free use)")

def infos(dateien):
    erg = {}
    dateien = list(dict.fromkeys(dateien))
    for i in range(0, len(dateien), 50):
        d = api({"action": "query", "titles": "|".join(dateien[i:i + 50]), "prop": "imageinfo",
                 "iiprop": "url|extmetadata", "iiurlwidth": 480})
        if not d:
            continue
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
            info = {"frei": frei, "datei": p["title"].replace("File:", ""),
                    "vorschau_url": ii.get("thumburl") or ii.get("url"),
                    "beschreibung_url": ii.get("descriptionurl"),
                    "urheber": re.sub(r"\s+", " ", g("Artist") or g("Credit") or "") or None,
                    "lizenz": lizenz or None, "lizenz_url": g("LicenseUrl") or None}
            erg[p["title"]] = info
            if p["title"] in rueck:
                erg[rueck[p["title"]]] = info
    return erg

def kandidaten(gid, seiten, titel):
    p = PLAN[gid]
    kws = [norm(k) for k in p["kw"]]
    neg = [norm(k) for k in p.get("neg", [])]
    out = []
    for t in titel:
        for f in seiten.get(t, []):
            n = norm(f)
            if not n.endswith(("jpg", "jpeg", "png", "webp")):
                continue
            if any(k in n for k in kws) and not any(k in n for k in neg) and f not in out:
                out.append(f)
    return out

def such_titel(gid):
    key = json.dumps(dict({"action": "query", "list": "search", "srsearch": PLAN[gid]["suche"], "srlimit": 3,
                           "srnamespace": 0}, format="json", formatversion="2"), sort_keys=True)
    d = cache.get(key) or {}
    return [s["title"] for s in ((d.get("query") or {}).get("search") or [])]

def auswerten():
    seiten = seiten_aus_cache()
    kand = {gid: kandidaten(gid, seiten, p["artikel"] + such_titel(gid)) for gid, p in PLAN.items()}
    dateien = [f for k in kand.values() for f in k[:3]]
    inf = infos(dateien)
    ergebnis = {}
    for gid, k in kand.items():
        wahl = None
        for f in k[:3]:
            i = inf.get(f)
            if i and i["frei"] and i.get("vorschau_url"):
                wahl = dict(i); wahl.pop("frei"); break
        ergebnis[gid] = wahl
    json.dump(ergebnis, open(OUT, "w"), ensure_ascii=False, indent=1)
    log("bilder.json:", sum(1 for v in ergebnis.values() if v), "von", len(ergebnis))
    return seiten

# Runde A: was schon im Cache liegt, sofort auswerten (Lizenzabfrage nur für Kandidaten)
seiten = auswerten()
# Runde B: Artikel aus den gespeicherten Suchergebnissen nachladen
fehlend = [t for gid in PLAN for t in such_titel(gid) if t not in seiten]
log("Artikel nachladen:", len(fehlend))
artikel_laden(fehlend)
auswerten()
log("fertig")
