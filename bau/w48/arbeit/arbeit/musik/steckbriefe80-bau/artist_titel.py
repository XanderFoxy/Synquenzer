# artist_titel.py -> titel_kand.json : je Act Kandidaten fuer en/de-Artikeltitel aus den Song-Infoboxen (Cache)
import json, os, re, sys, urllib.parse
B=os.path.dirname(os.path.abspath(__file__)); M=os.path.join(B,'..'); D=os.path.join(M,'daten')
sys.path.insert(0,os.path.join(M,'charts80-bau')); from infobox import finde_vorlage, felder
acts=json.load(open(os.path.join(B,'interpreten.json')))
lied={}
for f in ['charts-1980er.json','charts-1990er.json','charts-andere.json','charts-2000er-2020er.json']:
    for l in json.load(open(os.path.join(D,f)))['lieder']:
        lied[(f,l.get('id',l.get('nr')))]=l
cache={'en':{},'de':{}}
for lang in ['en','de']:
    for f in [f'charts80-bau/{lang}_art.json',f'charts-1990er.json-bau/{lang}_art.json',f'charts-2000er-2020er.json-bau/{lang}_art.json']:
        for k,v in json.load(open(os.path.join(M,f))).items():
            if v.get('wikitext'):
                cache[lang][v['titel']]=v['wikitext']; cache[lang][k]=v['wikitext']
def links(s):
    return [m.group(1).strip() for m in re.finditer(r'\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]',s or '')]
out={}
for a in acts:
    en=[];de=[]
    for x in a['auftritte']:
        l=lied.get((x['datei'],x['id']))
        if not l: continue
        for q in l.get('quellen',[]):
            m=re.match(r'https://(en|de)\.wikipedia\.org/wiki/(.+)',q)
            if not m: continue
            lang=m.group(1); t=urllib.parse.unquote(m.group(2)).replace('_',' ')
            w=cache[lang].get(t)
            if not w: continue
            if lang=='en':
                f=felder(finde_vorlage(w,['Infobox song','Infobox single']))
                en+=links(f.get('artist',''))
            else:
                f=felder(finde_vorlage(w,['Infobox Song','Infobox Single']))
                de+=links(f.get('interpret','')+' '+f.get('musiker',''))
    def uniq(L):
        r=[]
        for t in L:
            if t not in r: r.append(t)
        return r
    out[a['name']]={'en':uniq(en),'de':uniq(de)}
json.dump(out,open(os.path.join(B,'titel_kand.json'),'w'),ensure_ascii=False,indent=1)
print('ohne en:',[k for k,v in out.items() if not v['en']])
print('ohne de:',len([k for k,v in out.items() if not v['de']]))
