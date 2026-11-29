# baut roh_ergebnis.json: eine Nr. 1 je Chartwoche 2000-01-03 .. 2026-11-27 + Jahres-Nr.-1
import json,datetime,re,unicodedata,sys
M='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
B=M+'nr1-wochen-2000-bau/'; sys.path.insert(0,B)
from raster import raster
D=datetime.date.fromisoformat; T=datetime.timedelta
z=json.load(open(B+'zeilen.json')); en=json.load(open(B+'en_wochen.json'))
def norm(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=s.replace('&','and'); s=re.sub(r'\(.*?\)','',s); s=re.sub(r'[^a-z0-9]','',s); return s
def clean(s):
    s=re.sub(r'<!--.*?-->','',s,flags=re.S); s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref.*?</ref>','',s,flags=re.S); s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); s=re.sub(r'</?nowiki>','',s); return re.sub(r'\s+',' ',s).strip()
DEURL=lambda y:f'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({y})'
ENURL=lambda y:f'https://en.wikipedia.org/wiki/List_of_number-one_hits_of_{y}_(Germany)'
JURL=lambda y:f'https://www.offiziellecharts.de/charts/single-jahr/for-date-{y}'
R=raster()
# 1) de-Zeilen auf Rasterwochen abbilden (Wochenbeginn liegt in [Chartein, Chartaus])
de={}
for r in z:
    a,b=D(r['ein']),D(r['aus'])
    for d in R:
        if a<=d<=b:
            k=d.isoformat()
            if k not in de or r['listjahr']==d.year: de[k]=r
enm={w['woche_ab']:w for y,v in en.items() for w in v['wochen']}
# 2) Lücke 2004-11-01: de-Liste nennt für „Call on Me“ den Mittwoch 03.11.2004 als Beginn (Tippfehler); en-Liste: ab 1. November, 6 Wochen
call=[r for r in z if r['titel']=='Call on Me'][0]
assert '2004-11-01' not in de; de['2004-11-01']=call
HIN={'2004-11-01':'Die deutsche Wikipedia-Liste gibt als Beginn Mittwoch, 03.11.2004 an; nach dem damaligen Wochenrhythmus (Montag) und der englischen Wikipedia-Liste (ab 1. November, sechs Wochen) gehört diese Woche bereits zu „Call on Me“.',
     '2005-11-04':'Umstellung des Wochenrhythmus: Die Chartwoche beginnt ab hier am Freitag statt am Montag (vorige Woche ab Montag, 31.10.2005). Die deutsche Wikipedia-Liste nennt als Beginn Mittwoch, 02.11.2005.'}
# 3) offiziellecharts-Wochenlinks nur übernehmen, wenn ihr Zeitstempel zur Woche passt (±3 Tage)
def oc_ok(k,u):
    m=re.search(r'for-date-(\d{10,13})',u or '')
    if not m: return False
    t=int(m.group(1)); t=t/1000 if t>1e11 else t
    dt=datetime.datetime.fromtimestamp(t,datetime.timezone.utc).date()
    return abs((dt-D(k)).days)<=3
# 4) Schon vor 2000 auf Platz 1 gewesene Lieder (frühere Dateien + de-Zeilen mit Beginn vor 2000)
gesehen=set(); alt={}
def norm2(s):  # wie norm, aber Klammerzusätze (Version/Remix) bleiben erhalten
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower(); s=s.replace('&','and'); return re.sub(r'[^a-z0-9]','',s)
for fn,feld in (('nr1-wochen-1950-1979.json','de'),('nr1-wochen-1980-1999.json','wochen')):
    try:
        for w in json.load(open(M+'daten/'+fn))[feld]:
            key=norm2(w['titel'])+'|'+norm(w['interpret'])[:5]; gesehen.add(key); alt.setdefault(key,w['woche_ab'])
    except Exception as e: print('Hinweis: frühere Datei nicht lesbar',fn,e)
for r in z:
    if D(r['ein'])<R[0]:
        key=norm2(r['titel'])+'|'+norm(r['interpret'])[:5]; gesehen.add(key); alt.setdefault(key,r['ein'])
key_of=lambda t,i: norm2(t)+'|'+norm(i)[:5]
wochen=[]; prev=None; oc_weg=[]
for d in R:
    k=d.isoformat(); r=de[k]
    titel,interp=r['titel'],r['interpret']; key=key_of(titel,interp)
    erste=key not in gesehen
    wieder=(not erste) and prev is not None and prev!=key
    if wieder and key in alt and not any(key_of(w['titel'],w['interpret'])==key for w in wochen): wieder_alt=alt[key]
    else: wieder_alt=None
    gesehen.add(key)
    e={'woche_ab':k,'titel':titel,'interpret':interp,'erste_woche_auf_1':erste,'wieder_auf_1':wieder,'quelle':DEURL(d.year)}
    ew=enm.get(k,{})
    if ew.get('oc'):
        if oc_ok(k,ew['oc']): e['quelle_woche']=ew['oc']
        else: oc_weg.append((k,ew['oc']))
    if ew.get('keine_ausgabe'): e['keine_neue_ausgabe']=True
    if k in HIN: e['hinweis']=HIN[k]
    if wieder_alt: e['schon_frueher_nr1_ab']=wieder_alt
    wochen.append(e); prev=key
print('oc-Links verworfen (Datum passt nicht):',oc_weg)
# 5) Jahres-Nr.-1 (Jahreshitparaden der de-Liste), Abgleich mit en-Dagger und charts-2000er-2020er.json
ch=json.load(open(M+'daten/charts-2000er-2020er.json'))['lieder']
def ch_jahr1(y):
    out=[]
    for l in ch:
        for j in l.get('chart',{}).get('jahrescharts',[]) or []:
            if isinstance(j,dict) and j.get('jahr')==y and j.get('platz')==1: out.append((l['titel'],l['interpret']))
    return out
jahre=[]
for y in range(2000,2027):
    ws=[x for x in wochen if x['woche_ab'][:4]==str(y)]
    st={'jahr':y,'wochen':len(ws),'neue_nr1':sum(1 for x in ws if x['erste_woche_auf_1']),'wochen_ohne_neue_ausgabe':sum(1 for x in ws if x.get('keine_neue_ausgabe'))}
    w=json.load(open(M+f'charts-2000er-2020er.json-bau/listen/de_nr1_{y}.json'))['wikitext']; i=w.find('== Jahreshitparaden')
    if i==-1:
        st['jahres_nr1']=None; st['jahres_nr1_hinweis']='Die Single-Jahrescharts '+str(y)+' sind noch nicht erschienen (sie erscheinen üblicherweise Anfang Dezember bzw. nach Jahresende); Stand 29.11.2026.'
        jahre.append(st); continue
    zz=re.search(r'\{\{Jahreshitparaden Zeile(.*?)\n\s*\}\}',w[i:],re.S).group(1)
    f=dict((a.strip(),b.strip()) for a,b in re.findall(r'\|\s*(\w+)\s*=([^\n]*)',zz))
    assert f['Position']=='1',y
    t=clean(f['Single']); it=clean(f['InterpretS'])
    dg=[x for x in en[str(y)]['wochen'] if x.get('dagger')]
    a_,b_=(norm(dg[0]['titel']) if dg else ''),norm(t)
    ok_en=bool(dg) and (a_[:6]==b_[:6] or (a_ and (a_ in b_ or b_ in a_)))
    c1=ch_jahr1(y); ok_ch=any(norm(a)[:6]==b_[:6] for a,b in c1)
    teile=['deutsche Wikipedia-Liste (Jahreshitparade)']
    if ok_en: teile.append('englische Wikipedia-Liste (Kennzeichnung bestplatzierte Single)')
    if ok_ch: teile.append('charts-2000er-2020er.json')
    st['jahres_nr1']={'titel':t,'interpret':it,'quelle':JURL(y),'quelle_liste':DEURL(y)+'#Jahreshitparaden','abgleich':'übereinstimmend: '+', '.join(teile),
        'war_wochen_nr1':any(norm(x['titel'])[:6]==b_[:6] for x in wochen)}
    if not ok_en: st['jahres_nr1']['abgleich_en']=('en-Kennzeichnung: '+dg[0]['titel']) if dg else 'en-Liste ohne Kennzeichnung'
    if not ok_ch: st['jahres_nr1']['abgleich_charts']=str(c1)
    jahre.append(st)
json.dump({'wochen':wochen,'jahre':jahre},open(B+'roh_ergebnis.json','w'),ensure_ascii=False,indent=1)
print(len(wochen))
for j in jahre: print(j['jahr'],j['wochen'],j['neue_nr1'],j['wochen_ohne_neue_ausgabe'],json.dumps(j.get('jahres_nr1'),ensure_ascii=False))
print('Rückkehr alter Lieder:',[(w['woche_ab'],w['titel'],w['schon_frueher_nr1_ab']) for w in wochen if 'schon_frueher_nr1_ab' in w])
