import json,datetime,re,unicodedata
M='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
B=M+'nr1-wochen-bau/'; D=datetime.date.fromisoformat; T=datetime.timedelta
z=json.load(open(B+'zeilen.json')); en=json.load(open(B+'en_wochen.json'))
def norm(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=s.replace('&','and'); s=re.sub(r'\(.*?\)','',s); s=re.sub(r'[^a-z0-9]','',s); return s
def clean(s):
    s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref.*?</ref>','',s,flags=re.S); s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); return re.sub(r'\s+',' ',s).strip()
DEURL=lambda y:f'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({y})'
ENURL=lambda y:f'https://en.wikipedia.org/wiki/List_of_number-one_hits_of_{y}_(Germany)'
JURL=lambda y:f'https://www.offiziellecharts.de/charts/single-jahr/for-date-{y}'
# 1) de-Zeilen auf Montage abbilden
de={}
for r in z:
    a,b=D(r['ein']),D(r['aus']); d=a+T((7-a.weekday())%7)
    while d<=b:
        k=d.isoformat()
        if k not in de or r['listjahr']==d.year: de[k]=r
        d+=T(7)
enm={w['woche_ab']:w for y,v in en.items() for w in v['wochen']}
# 2) Korrektur 1984 (de-Liste weicht ab; en-Liste, de-Artikel "Relax (Lied)" und chartsurfer stützen die andere Folge)
fix={'1984-02-20':('Only You','The Flying Pickets'),'1984-02-27':('Relax','Frankie Goes to Hollywood')}
HIN={
 '1984-02-20':'Quellen widersprechen sich: Die deutsche Wikipedia-Liste führt in dieser Woche noch „Jenseits von Eden“ (Nino de Angelo) und „Only You“ erst ab 27.02.; die englische Wikipedia-Liste und der Artikel zu „Relax“ (sechs Wochen auf Platz 1 ab 24.02.1984) ergeben die hier verwendete Folge. Nicht mit offiziellecharts.de abgeglichen.',
 '1984-02-27':'Quellen widersprechen sich: Die deutsche Wikipedia-Liste führt hier „Only You“ (The Flying Pickets) und „Relax“ erst ab 05.03.; die englische Wikipedia-Liste und der Artikel zu „Relax“ (sechs Wochen auf Platz 1, 24.02.–05.04.1984) ergeben die hier verwendete Folge. Nicht mit offiziellecharts.de abgeglichen.',
 '1980-04-07':'Die deutsche Wikipedia-Liste nennt ungewöhnliche Daten (Sun of Jamaica bis Freitag 11.04., Peter Kent ab Samstag 12.04.1980); der Artikel zu „It’s a Real Good Feeling“ spricht von zwei Wochen auf Platz 1. Hier wie in der englischen Liste nach Wochenbeginn Montag eingeordnet.',
 '1980-04-14':'Siehe Woche ab 07.04.1980: Ob „It’s a Real Good Feeling“ eine oder zwei Wochen auf Platz 1 stand, ist zwischen den Wikipedia-Quellen uneinheitlich.'}
# Titel/Interpret-Schreibweise je Lied aus de-Liste
sp={}
for r in z: sp.setdefault(norm(r['titel']),(r['titel'],r['interpret']))
def de_form(t,i):
    return sp.get(norm(t),(t,i))
start=D('1980-01-07'); ende=D('1999-12-27')
wochen=[]; gesehen=set(); prev=None
# Lieder, die schon vor 1980 auf 1 standen
for r in z:
    if D(r['ein'])<start: gesehen.add(norm(r['titel'])+'|'+norm(r['interpret']))
d=start
while d<=ende:
    k=d.isoformat(); r=de[k]
    titel,interp=r['titel'],r['interpret']
    if k in fix: titel,interp=de_form(*fix[k])
    key=norm(titel)+'|'+norm(interp)
    erste=key not in gesehen
    wieder=(not erste) and prev is not None and prev!=key
    gesehen.add(key)
    e={'woche_ab':k,'titel':titel,'interpret':interp,'erste_woche_auf_1':erste,'wieder_auf_1':wieder,'quelle':DEURL(d.year)}
    ew=enm.get(k,{})
    if ew.get('oc'): e['quelle_woche']=ew['oc']
    if ew.get('keine_ausgabe'):
        e['keine_neue_ausgabe']=True
    if k in fix:
        e['unsicher']=True; e['quelle']=ENURL(d.year)
    if k in HIN: e['hinweis']=HIN[k]
    wochen.append(e); prev=key; d+=T(7)
# 3) Jahres-Nr.-1 aus de-Liste (Jahreshitparaden), mit en-Dagger und vorhandenen Jahrescharts abgeglichen
jahre=[]
for y in range(1980,2000):
    fn=M+('charts80-bau' if y<1990 else 'charts-1990er.json-bau')+f'/listen/de_nr1_{y}.json'
    w=json.load(open(fn))['wikitext']; i=w.find('Jahreshitparaden')
    zz=re.search(r'\{\{Jahreshitparaden Zeile(.*?)\n\s*\}\}',w[i:],re.S).group(1)
    f=dict((a.strip(),b.strip()) for a,b in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',zz))
    assert f['Position']=='1'
    t=clean(f['Single']); it=clean(f['InterpretS'])
    dg=[x for x in en[str(y)]['wochen'] if x.get('dagger')]
    a_,b_=norm(dg[0]['titel']) if dg else '',norm(t)
    ok_en=bool(dg) and (a_[:8]==b_[:8] or a_ in b_ or b_ in a_)
    ws=[x for x in wochen if x['woche_ab'][:4]==str(y)]
    nk=norm(t)
    war_nr1=any(norm(x['titel'])[:8]==nk[:8] for x in wochen)
    jahre.append({'jahr':y,'jahres_nr1':{'titel':t,'interpret':it,'quelle':JURL(y),'quelle_liste':DEURL(y)+'#Jahreshitparaden','abgleich':'deutsche und englische Wikipedia-Liste stimmen überein' if ok_en else 'nur deutsche Wikipedia-Liste'},
                  'wochen':len(ws),'neue_nr1':sum(1 for x in ws if x['erste_woche_auf_1']),'wochen_ohne_neue_ausgabe':sum(1 for x in ws if x.get('keine_neue_ausgabe')),'jahres_nr1_war_wochen_nr1':war_nr1})
json.dump({'wochen':wochen,'jahre':jahre},open(B+'roh_ergebnis.json','w'),ensure_ascii=False,indent=1)
print(len(wochen)); [print(j) for j in jahre]
