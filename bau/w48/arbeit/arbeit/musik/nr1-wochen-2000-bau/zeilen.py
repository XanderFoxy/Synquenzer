# de-Wikipedia-Listen 2000-2026: Nr.-1-Zeilen (Singles) mit Chartein/Chartaus
import json,re,datetime,collections,sys
M='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
B=M+'nr1-wochen-2000-bau/'
SRC=sys.argv[1] if len(sys.argv)>1 else M+'charts-2000er-2020er.json-bau/listen/'
def clean(s):
    s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref.*?</ref>','',s,flags=re.S)
    s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); s=re.sub(r'<br\s*/?>',' ',s)
    s=re.sub(r'</?nowiki>','',s); s=s.replace('&nbsp;',' ').replace('&amp;','&')
    return re.sub(r'\s+',' ',s).strip()
out=[]
for y in range(2000,2027):
    d=json.load(open(SRC+f'de_nr1_{y}.json')); w=d['wikitext']
    a=w.find('== Singles'); b=w.find('== Alben')
    assert a!=-1 and b>a,(y,a,b)
    zs=re.findall(r'\{\{Nummer-eins-Hits Zeile(.*?)\n\s*\}\}',w[a:b],re.S)
    for z in zs:
        f={}
        for k,v in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',z): f[k.strip()]=v.strip()
        ein=re.sub(r'<!--.*?-->','',f['Chartein']).strip(); aus=re.sub(r'<!--.*?-->','',f['Chartaus']).strip()
        out.append(dict(listjahr=y,ein=ein,aus=aus,titel=clean(f['Titel']),interpret=clean(f['Interpret']),roh_titel=f['Titel'],insges=clean(f.get('Insges','')),url=d.get('url') or f'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({y})'))
json.dump(out,open(B+'zeilen.json','w'),ensure_ascii=False,indent=1)
wd=collections.Counter()
for r in out:
    for k in ('ein','aus'):
        dt=datetime.date.fromisoformat(r[k]); wd[(r['listjahr'],k,dt.strftime('%a'))]+=1
print(len(out))
for y in range(2000,2027): print(y,{k[1:]:v for k,v in wd.items() if k[0]==y})
