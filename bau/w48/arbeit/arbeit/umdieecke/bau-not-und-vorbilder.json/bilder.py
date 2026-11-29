import json, subprocess, urllib.parse, re, time, sys
arts = ["Apollo 13","Colditz Cock","Alfredo Moser","Liter of Light","Pot-in-pot refrigerator","Foldscope","Yank tank","Organopónico","Jugaad","MacGyver (1985 TV series)","June 1962 Alcatraz escape attempt","Lunar Roving Vehicle"]
def get(url):
    r=subprocess.run(["curl","-s","-m","20","-A","LernRecherche/1.0 (privat; einmalig)",url],capture_output=True,text=True)
    return json.loads(r.stdout)
out={}
for a in arts:
    u="https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles="+urllib.parse.quote(a)
    try:
        d=get(u); p=list(d['query']['pages'].values())[0]; f=p.get('pageimage')
    except Exception as e: f=None
    if not f: print(a,'-> kein Bild'); continue
    u2="https://en.wikipedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=LicenseShortName|Artist|ImageDescription&titles="+urllib.parse.quote("File:"+f)
    try:
        d2=get(u2); p2=list(d2['query']['pages'].values())[0]; m=p2['imageinfo'][0]['extmetadata']
        lic=m.get('LicenseShortName',{}).get('value'); art=re.sub('<[^>]+>','',m.get('Artist',{}).get('value',''))[:80]; desc=re.sub('<[^>]+>','',m.get('ImageDescription',{}).get('value',''))[:160]
    except Exception as e: lic=art=desc=None
    out[a]={'datei':f,'lizenz':lic,'urheber':art,'beschreibung':desc,'repo':p2.get('imagerepository') if 'p2' in dir() else None}
    print(a,'->',f,'|',lic,'|',art,'|',desc)
    time.sleep(1)
json.dump(out,open('bilder.json','w'),ensure_ascii=False,indent=1)
