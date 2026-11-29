# tabelle.py: aus kopie/ (lieder_basis, de_art, en_art) + eigene art/*.json eine Tabelle je Lied bauen -> tabelle.json
import json,re,os,glob
from wtparse import find_templates, split_params, plain, first_link, year, norm, strip_refs
L=json.load(open('kopie/lieder_basis.json'))
de=json.load(open('kopie/de_art.json')); en=json.load(open('kopie/en_art.json'))
for f in sorted(glob.glob('art/de_*.json')): de.update(json.load(open(f)))
for f in sorted(glob.glob('art/en_*.json')): en.update(json.load(open(f)))
zuord=json.load(open('zuordnung.json')) if os.path.exists('zuordnung.json') else {}
def en_info(wt):
    r={}
    for s,b in find_templates(wt, r'Infobox (?:song|single)'):
        h,n,p=split_params(b)
        r=dict(typ=plain(n.get('type','')), kuenstler=plain(n.get('artist','')), album=plain(n.get('album','')), album_link=first_link(n.get('album','')),
               released=plain(n.get('released','')), label=plain(n.get('label','')), bseite=plain(n.get('b-side','')))
        break
    yt=re.findall(r'\{\{\s*YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})',wt)
    r['yt']=yt[0] if yt else None
    return r
def de_info(wt):
    r={}
    for s,b in find_templates(wt, r'Infobox Song|Infobox Single'):
        h,n,p=split_params(b)
        r=dict(veroeff=plain(n.get('veröffentlichung','')), album=plain(n.get('album','')), label=plain(n.get('label','')), interpret=plain(n.get('interpret','') or n.get('künstler','')), coverv=plain(n.get('coverversionen','')))
        break
    ch=[]
    for s,b in find_templates(wt, r'Charts'):
        h,n,p=split_params(b)
        if p and p[0].strip().startswith('DEU-S'): ch.append(p[1:3])
    r['charts_de']=ch
    return r
out=[]
for l in L:
    k=str(l['nr']); z=zuord.get(k,{})
    dl=z.get('de',l['de_link']); 
    if dl: dl=dl.split('#')[0]
    d=de.get(dl) if dl else None
    el=z.get('en') or (d or {}).get('ll')
    e=en.get(el) if el else None
    row=dict(nr=l['nr'],titel=l['titel'],interpret=l['interpret'],nr1_ab=l['nr1_ab'],wochen_nr1=l['wochen_nr1'],jahrescharts=l['jahrescharts'],
             de=dl if d and not d.get('fehlt') else None, de_url=(d or {}).get('url'), en=el if e and not e.get('fehlt') else None, en_url=(e or {}).get('url'))
    if d and d.get('wikitext'): row['dei']=de_info(d['wikitext'])
    if e and e.get('wikitext'): row['eni']=en_info(e['wikitext'])
    out.append(row)
json.dump(out,open('tabelle.json','w'),ensure_ascii=False,indent=1)
print(len(out),'mit de',sum(1 for r in out if r['de']),'mit en',sum(1 for r in out if r['en']))
