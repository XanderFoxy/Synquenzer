import json, sys, time, urllib.request, urllib.parse, re
UA = {"User-Agent": "UmDieEcke-Recherche/1.0 (research script)"}
def get(url):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20) as r:
                return json.loads(r.read().decode())
        except Exception as e:
            time.sleep(4)
    return None
arts = sys.argv[2:]
out = {}
for a in arts:
    time.sleep(2.5)
    q = get("https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=name&redirects=1&format=json&titles=" + urllib.parse.quote(a))
    if not q: out[a] = "FEHLER"; continue
    p = list(q["query"]["pages"].values())[0]
    f = p.get("pageimage")
    if not f: out[a] = None; continue
    time.sleep(2.5)
    ii = get("https://en.wikipedia.org/w/api.php?action=query&prop=imageinfo&iiprop=extmetadata|url&format=json&titles=" + urllib.parse.quote("File:" + f))
    try:
        pg = list(ii["query"]["pages"].values())[0]
        info = pg["imageinfo"][0]; m = info["extmetadata"]
        artist = re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "")).strip()
        out[a] = {"datei": f, "lizenz": m.get("LicenseShortName", {}).get("value"), "urheber": artist[:120], "repo": pg.get("imagerepository"), "url": info.get("descriptionurl")}
    except Exception as e:
        out[a] = "FEHLER2"
    print(a, out[a], flush=True)
json.dump(out, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
