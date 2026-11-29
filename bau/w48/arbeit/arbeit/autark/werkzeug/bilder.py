# Sucht frei lizenzierte Bilder über en.wikipedia.org/w/api.php (langsam, Cache, 429 -> warten)
# Aufruf: python3 -I bilder.py <roh-ordner>
import json, os, re, sys, time, urllib.parse, urllib.request, html

ROH = sys.argv[1]
CACHE = os.path.join(ROH, "wiki_cache.json")
OUT = os.path.join(ROH, "bilder.json")
API = "https://en.wikipedia.org/w/api.php"
UA = "MusikStromDatenbank/1.0 (research script; contact via project)"

cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}

def api(params):
    params = dict(params, format="json", formatversion="2")
    key = json.dumps(params, sort_keys=True)
    if key in cache:
        return cache[key]
    url = API + "?" + urllib.parse.urlencode(params)
    for versuch in range(6):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                data = json.load(r)
            cache[key] = data
            json.dump(cache, open(CACHE, "w"))
            time.sleep(1.0)
            return data
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(20 * (versuch + 1)); continue
            time.sleep(3)
        except Exception:
            time.sleep(3)
    return {}

def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())

FREI = re.compile(r"(?i)^(cc[ -]?by|cc[ -]?zero|cc0|public domain|pd|gfdl|attribution|copyrighted free use)")

def artikel_bilder(titel):
    d = api({"action": "query", "titles": titel, "redirects": 1,
             "prop": "pageimages|images", "piprop": "name", "pilicense": "free", "imlimit": "max"})
    pages = (d.get("query") or {}).get("pages") or []
    erg = []
    for p in pages:
        if p.get("missing"):
            continue
        if p.get("pageimage"):
            erg.append("File:" + p["pageimage"].replace("_", " "))
        for im in p.get("images") or []:
            erg.append(im["title"])
    return erg

def suche_artikel(q):
    d = api({"action": "query", "list": "search", "srsearch": q, "srlimit": 3, "srnamespace": 0})
    return [s["title"] for s in ((d.get("query") or {}).get("search") or [])]

def info(datei):
    d = api({"action": "query", "titles": datei, "prop": "imageinfo",
             "iiprop": "url|extmetadata", "iiurlwidth": 480})
    pages = (d.get("query") or {}).get("pages") or []
    if not pages or not pages[0].get("imageinfo"):
        return None
    ii = pages[0]["imageinfo"][0]
    em = ii.get("extmetadata") or {}
    g = lambda k: html.unescape(re.sub(r"<[^>]+>", "", (em.get(k) or {}).get("value", ""))).strip()
    lizenz = g("LicenseShortName")
    if g("NonFree").lower() == "true" or not FREI.search(lizenz or ""):
        return None
    return {"datei": datei.replace("File:", ""), "vorschau_url": ii.get("thumburl") or ii.get("url"),
            "beschreibung_url": ii.get("descriptionurl"), "urheber": g("Artist") or g("Credit") or None,
            "lizenz": lizenz, "lizenz_url": g("LicenseUrl") or None}

PLAN = json.load(open(os.path.join(ROH, "bilder_plan.json")))
ergebnis = json.load(open(OUT)) if os.path.exists(OUT) else {}
for gid, p in PLAN.items():
    if gid in ergebnis:
        continue
    kws = [norm(k) for k in p["kw"]]
    neg = [norm(k) for k in p.get("neg", [])]
    titel = list(p.get("artikel", []))
    gefunden = None
    for runde in (0, 1):
        if runde == 1 and p.get("suche"):
            titel = suche_artikel(p["suche"])
        for t in titel:
            for f in artikel_bilder(t):
                n = norm(f)
                if not n.endswith(("jpg", "jpeg", "png", "webp")):
                    continue
                if any(k in n for k in kws) and not any(k in n for k in neg):
                    i = info(f)
                    if i:
                        i["artikel"] = t
                        gefunden = i; break
            if gefunden: break
        if gefunden: break
    ergebnis[gid] = gefunden
    json.dump(ergebnis, open(OUT, "w"), ensure_ascii=False, indent=1)
    print(gid, "->", gefunden["datei"] if gefunden else None, flush=True)
print("fertig", sum(1 for v in ergebnis.values() if v), "von", len(ergebnis))
