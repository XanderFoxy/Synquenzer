import json,re,sys
sys.path.insert(0,'.')
from infobox import *
d=json.load(open('lieder_basis.json')); de={**json.load(open('de_raten.json')),**json.load(open('de_art.json'))}; en=json.load(open('en_art.json'))
deT={v['titel']:v for v in de.values() if v['wikitext']}
def roh_album(w):
    v=finde_vorlage(w,['Infobox song','Infobox single','Infobox Song']); f=felder(v)
    a=f.get('album','') or f.get('from album','')
    m=re.search(r'\[\[([^|\]]+)',a); return m.group(1) if m else None
def en_ok(v,interpret):
    w=v.get('wikitext','') if v else ''
    if not w or v.get('fehlt') or re.search(r'\{\{\s*(disambiguation|dab|song disambiguation|hndis)',w,re.I): return False
    if not re.search(r'\{\{\s*infobox (song|single)',w,re.I): return False
    a=re.split(r' & | feat\. | with | and ',interpret.replace('’',"'"))[0].strip().lower()
    a=re.sub(r'^the ','',a)[:6]
    return a in w.replace('’',"'").lower()[:5000]
# Ergänzungen anhängen
nr=len(d)
for z in open('ergaenzung_uk_us.txt',encoding='utf-8'):
    if z.startswith('#') or not z.strip(): continue
    t,a,c,y,e=z.strip().split('|'); nr+=1
    d.append(dict(nr=nr,titel=t,interpret=a,de_link=None,en_link=e,ergaenzung=dict(charts=c,jahr=int(y)),jahrescharts=[],nr1_ab=None,wochen_nr1=0,laeufe=[],autor=''))
tab=[]
for l in d:
    dv=deT.get(l['de_link']) if l['de_link'] else None
    if dv is None and l['de_link']: dv=de.get(l['de_link'])
    ev=None; et=None
    kand=[l['en_link']] if l.get('en_link') else []
    t=l['titel'].replace('’',"'"); a=re.split(r' & | feat\. | with ',l['interpret'].replace('’',"'"))[0].strip()
    kand+=[f"{t} ({a} song)", f"{t} (song)", t]
    for k in kand:
        v=en.get(k)
        if v and en_ok(v,l['interpret']): ev=v; et=v['titel']; break
    if ev is None and l.get('en_link') and en.get(l['en_link'],{}).get('wikitext'): ev=en[l['en_link']]; et=ev['titel']
    row=dict(nr=l['nr'],titel=l['titel'],interpret=l['interpret'],nr1_ab=l['nr1_ab'],wochen_nr1=l['wochen_nr1'],jahrescharts=l['jahrescharts'],ergaenzung=l.get('ergaenzung'),
             de_titel=dv['titel'] if dv else None,de_url=dv['url'] if dv else None,de_info=de_info(dv['wikitext']) if dv else {},de_charts=de_charts(dv['wikitext']) if dv else None,
             en_titel=et,en_url=ev['url'] if ev else None,en_info=en_info(ev['wikitext']) if ev else {},en_album_link=roh_album(ev['wikitext']) if ev else None)
    tab.append(row)
json.dump(tab,open('tabelle.json','w'),ensure_ascii=False,indent=1)
print(len(tab),'mit de',sum(1 for r in tab if r['de_titel']),'mit en',sum(1 for r in tab if r['en_titel']),'ohne beides',[r['titel'] for r in tab if not r['de_titel'] and not r['en_titel']])
