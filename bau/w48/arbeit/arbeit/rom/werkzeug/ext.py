import json, urllib.request, urllib.parse, urllib.error, time, sys
lang=sys.argv[1]; titles=sys.argv[2].split("|"); n=int(sys.argv[3]) if len(sys.argv)>3 else 1500
url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","prop":"extracts","explaintext":1,"exintro":1,"exlimit":"max","titles":"|".join(titles),"format":"json","redirects":1})
req = urllib.request.Request(url, headers={"User-Agent":"research-client/1.0 (educational offline app data)"})
for a in range(8):
    try:
        d=json.load(urllib.request.urlopen(req, timeout=30)); break
    except urllib.error.HTTPError as e:
        if e.code!=429: raise
        time.sleep(6*(a+1))
for p in d["query"]["pages"].values():
    print("==", p.get("title")); print((p.get("extract") or "MISSING")[:n])
