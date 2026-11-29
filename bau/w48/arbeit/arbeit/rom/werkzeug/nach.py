import json, urllib.request, urllib.parse, urllib.error, time
def q(lang, titles):
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","prop":"coordinates|info","inprop":"url","colimit":"max","titles":"|".join(titles),"format":"json","redirects":1})
    req = urllib.request.Request(url, headers={"User-Agent":"research-client/1.0 (educational offline app data)"})
    for a in range(8):
        try:
            return json.load(urllib.request.urlopen(req, timeout=30))
        except urllib.error.HTTPError as e:
            if e.code!=429: raise
            time.sleep(6*(a+1))
for lang,titles in [("en",["Galleria Borghese","Borghese Gallery","Santa Maria della Vittoria, Rome","Santa Maria della Vittoria","Santa Maria del Priorato","Villa del Priorato di Malta","Galleria Sciarra","Parco Savello","Giardino degli Aranci","Villa d'Este"]),("de",["Santa Maria della Vittoria (Rom)","Santa Maria sopra Minerva (Rom)","Santa Maria del Priorato","Galleria Borghese","Palatin","Monti (Rione)","Testaccio (Rione)","Villa d’Este (Tivoli)"])]:
    time.sleep(3)
    d = q(lang,titles)
    print(lang, d["query"].get("redirects"))
    for p in d["query"]["pages"].values():
        print(" ", p.get("title"), p.get("coordinates"), p.get("fullurl"), "MISSING" if "missing" in p else "")
