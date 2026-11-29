import json,subprocess,time,urllib.parse,re
def api(lang,params):
    params=dict(params,format='json')
    url=f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode(params)
    for i in range(4):
        r=subprocess.run(['curl','-s','-m','30','-A','fanlexikon-recherche/1.0 (research script)',url],capture_output=True,text=True).stdout
        try: return json.loads(r)
        except Exception: time.sleep(4)
    return {}
skip=re.compile(r'(?i)(icon|logo|symbol|wiki|flag|edit|question|ambox|portal|disambig|\.svg$|\.ogg|\.flac|Camera-photo)')
pers=['Paul Fusco','Max Wright','Andrea Elson','Benji Gregory','Liz Sheridan','John LaMotta','Michu Meszaros','Jim J. Bullock','ALF (TV series)']
res={}
for t in pers:
    d=api('en',{'action':'query','titles':t,'prop':'langlinks','lllimit':'100','redirects':'1'})
    ll=[]
    for p in d.get('query',{}).get('pages',{}).values(): ll=p.get('langlinks',[])
    time.sleep(1)
    found=set()
    for l in ll:
        if l['lang'] not in ('de','fr','es','it','nl','pt','pl','ru','hu','sv','cs','tr','ja','he','fi','uk','ca','id'): continue
        d2=api(l['lang'],{'action':'query','titles':l['*'],'prop':'images','imlimit':'50'})
        for p in d2.get('query',{}).get('pages',{}).values():
            for im in p.get('images',[]):
                if not skip.search(im['title']): found.add((l['lang'],im['title']))
        time.sleep(1)
    res[t]=sorted(found)
    print(t,res[t])
json.dump(res,open('bilder_sprachen.json','w'),ensure_ascii=False,indent=1)
