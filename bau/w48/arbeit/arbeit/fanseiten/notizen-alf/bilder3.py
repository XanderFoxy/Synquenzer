import json,subprocess,time,urllib.parse,sys
def api(lang,params):
    params=dict(params,format='json')
    url=f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode(params)
    for i in range(5):
        r=subprocess.run(['curl','-s','-m','30','-A','fanlexikon-recherche/1.0 (research script)',url],capture_output=True,text=True).stdout
        try: return json.loads(r)
        except Exception: time.sleep(6)
    return {}
titles='Paul Fusco|Max Wright|Andrea Elson|Liz Sheridan|John LaMotta|Michu Meszaros|Jim J. Bullock|Benji Gregory|Tom Patchett|Josh Blake (actor)'
d=api('en',{'action':'query','titles':titles,'prop':'langlinks|pageimages','piprop':'original|name','pilicense':'free','lllimit':'500'})
res={}
bylang={}
for p in d.get('query',{}).get('pages',{}).values():
    res[p['title']]={'en':p.get('pageimage')}
    for l in p.get('langlinks',[]):
        if l['lang'] in ('de','fr','es','it','nl','hu','pt','pl','ru','sv','cs','fi','tr','uk','he','ca','ja'):
            bylang.setdefault(l['lang'],[]).append((l['*'],p['title']))
print('langs',{k:len(v) for k,v in bylang.items()},flush=True)
for lang,lst in bylang.items():
    time.sleep(3)
    d2=api(lang,{'action':'query','titles':'|'.join(t for t,_ in lst),'prop':'pageimages','piprop':'original|name','pilicense':'free','redirects':'1'})
    m={t:e for t,e in lst}
    for p in d2.get('query',{}).get('pages',{}).values():
        en=m.get(p['title'])
        if en and p.get('pageimage'): res[en][lang]=p['pageimage']
    print(lang,'ok',flush=True)
json.dump(res,open('bilder_lead.json','w'),ensure_ascii=False,indent=1)
print(json.dumps(res,ensure_ascii=False,indent=1))
