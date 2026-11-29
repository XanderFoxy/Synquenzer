import json, sys, time, urllib.parse, subprocess, re
for q in sys.argv[1:]:
    url = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=4&gsrsearch="
           + urllib.parse.quote(q) + "&prop=imageinfo&iiprop=extmetadata|size&iiextmetadatafilter=LicenseShortName|Artist")
    d=None
    for v in range(3):
        r = subprocess.run(["curl","-s","-A","LernRecherche/1.0 (privat; einmalig)",url],capture_output=True,text=True)
        try: d=json.loads(r.stdout); break
        except Exception: time.sleep(6*(v+1))
    print("##",q)
    if not d or 'query' not in d: print("  nichts"); time.sleep(2); continue
    for p in d['query']['pages'].values():
        ii=p.get('imageinfo',[{}])[0]; m=ii.get('extmetadata',{})
        art=re.sub('<[^>]+>','',m.get('Artist',{}).get('value',''))[:60]
        print("  ",p['title'],"|",m.get('LicenseShortName',{}).get('value'),"|",art,"|",ii.get('width'),"x",ii.get('height'))
    time.sleep(2.5)
