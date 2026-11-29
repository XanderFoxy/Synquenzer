import json, sys, os, time, urllib.request, urllib.parse
# hole_mehr.py lang ziel.json "Titel1" "Titel2" ... -> {titel_angefragt: {titel,url,wikitext,fehlt}}; ergänzt vorhandene Datei
lang, fn, titel = sys.argv[1], sys.argv[2], sys.argv[3:]
erg = json.load(open(fn, encoding="utf-8")) if os.path.exists(fn) else {}
offen = [t for t in titel if t not in erg]
for i in range(0, len(offen), 5):
    teil = offen[i:i+5]
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","format":"json","prop":"revisions|info","inprop":"url","rvprop":"content","rvslots":"main","redirects":"1","titles":"|".join(teil)})
    a = None
    for v in range(8):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "musik-recherche/1.0 (research script)"})
            a = json.load(urllib.request.urlopen(req, timeout=40)); break
        except Exception as e:
            print("warte", e, flush=True); time.sleep(6*(v+1))
    if a is None: print("FEHLER", teil); continue
    q = a["query"]; um = {}
    for n in q.get("normalized", []): um[n["to"]] = n["from"]
    for r in q.get("redirects", []): um[r["to"]] = um.get(r["from"], r["from"])
    for p in q["pages"].values():
        t = p.get("title"); orig = um.get(t, t)
        wt = p.get("revisions",[{}])[0].get("slots",{}).get("main",{}).get("*","")
        erg[orig] = {"titel": t, "url": p.get("fullurl"), "wikitext": wt, "fehlt": "missing" in p}
        print("ok" if wt else "FEHLT", orig, "->", t, len(wt), flush=True)
    json.dump(erg, open(fn,"w",encoding="utf-8"), ensure_ascii=False)
    time.sleep(1.5)
