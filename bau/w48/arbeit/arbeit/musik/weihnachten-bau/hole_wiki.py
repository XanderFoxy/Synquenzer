import json, sys, os, re, time, urllib.request, urllib.parse
lang, liste, ziel = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(ziel, exist_ok=True)
def get(params):
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "musik-recherche/1.0 (research script)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)
for t in open(liste, encoding="utf-8").read().splitlines():
    t = t.strip()
    if not t: continue
    fn = os.path.join(ziel, re.sub(r'[^A-Za-z0-9äöüÄÖÜß]+', '_', t)[:80] + ".json")
    if os.path.exists(fn): continue
    a=None
    for versuch in range(5):
        try:
            a = get({"action":"query","format":"json","prop":"revisions|extracts|info","inprop":"url","rvprop":"content","rvslots":"main","rvsection":"0","exintro":"1","explaintext":"1","redirects":"1","titles":t}); break
        except Exception as e:
            print("warte", t, e); time.sleep(4*(versuch+1))
    try:
        pages = a["query"]["pages"]; p = list(pages.values())[0]
        wt = p.get("revisions",[{}])[0].get("slots",{}).get("main",{}).get("*","")
        out = {"angefragt":t, "titel":p.get("title"), "url":p.get("fullurl"), "extract":p.get("extract",""), "wikitext0":wt}
        json.dump(out, open(fn,"w",encoding="utf-8"), ensure_ascii=False)
        print("ok", t, len(wt))
    except Exception as e:
        print("FEHLER", t, e)
    time.sleep(1.2)
