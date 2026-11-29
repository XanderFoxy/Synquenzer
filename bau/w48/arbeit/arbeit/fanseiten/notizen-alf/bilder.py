import json,subprocess,sys,time,urllib.parse
def api(lang,params):
    params=dict(params,format='json')
    url=f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode(params)
    for i in range(4):
        r=subprocess.run(['curl','-s','-m','30','-A','fanlexikon-recherche/1.0 (research script)',url],capture_output=True,text=True).stdout
        try: return json.loads(r)
        except Exception: time.sleep(3)
    return {}
arts=[('en','ALF (TV series)'),('en','Paul Fusco'),('en','Max Wright'),('en','Anne Schedeen'),('en','Andrea Elson'),('en','Benji Gregory'),('de','Tommi Piper'),('en','Michu Meszaros'),('en','Liz Sheridan'),('en','John LaMotta'),('en','Bill Daily'),('en','Anne Meara'),('en','Jim J. Bullock'),('en','Paul Dooley'),('de','Alf (Mosel)'),('en','Bernie Brillstein'),('en','Tom Patchett'),('en','Josh Blake (actor)'),('en','ALF (character)'),('de','Movie Park Germany'),('en','Martin Sheen'),('en','Ed McMahon')]
out={}
for lang,t in arts:
    d=api(lang,{'action':'query','titles':t,'generator':'images','gimlimit':'50','prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':'640','redirects':'1'})
    pages=d.get('query',{}).get('pages',{})
    lst=[]
    for p in pages.values():
        ii=(p.get('imageinfo') or [{}])[0]
        em=ii.get('extmetadata',{})
        g=lambda k: (em.get(k,{}) or {}).get('value','')
        lst.append({'titel':p.get('title'),'url':ii.get('url'),'thumb':ii.get('thumburl'),'seite':ii.get('descriptionurl'),'lizenz':g('LicenseShortName'),'lizenzurl':g('LicenseUrl'),'urheber':g('Artist'),'datum':g('DateTimeOriginal'),'beschr':g('ImageDescription')[:300],'w':ii.get('width'),'h':ii.get('height'),'nfc':g('NonFree')})
    out[f'{lang}:{t}']=lst
    print(lang,t,len(lst)); time.sleep(1.5)
json.dump(out,open('bilder_roh.json','w'),ensure_ascii=False,indent=1)
