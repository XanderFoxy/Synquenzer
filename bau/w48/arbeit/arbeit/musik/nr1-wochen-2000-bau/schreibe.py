import json,datetime,re,unicodedata
M='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
B=M+'nr1-wochen-2000-bau/'; ZIEL=M+'daten/nr1-wochen-2000-2026.json'
def norm(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower(); s=s.replace('&','and'); s=re.sub(r'\(.*?\)','',s); return re.sub(r'[^a-z0-9]','',s)
def norm2(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower(); s=s.replace('&','and'); return re.sub(r'[^a-z0-9]','',s)
r=json.load(open(B+'roh_ergebnis.json')); W=r['wochen']; J=r['jahre']; ids=json.load(open(B+'lied_ids.json'))
form={}; out_w=[]
for w in W:
    k=norm2(w['titel'])+'|'+norm2(w['interpret'])[:5]
    form.setdefault(k,(w['titel'],w['interpret'])); t,i=form[k]
    e={'woche_ab':w['woche_ab'],'titel':t,'interpret':i,'erste_woche_auf_1':w['erste_woche_auf_1'],'wieder_auf_1':w['wieder_auf_1'],'quelle':w['quelle']}
    for x in ('quelle_woche','keine_neue_ausgabe','hinweis'):
        if x in w: e[x]=w[x]
    if k in ids: e['lied_id']=ids[k]
    out_w.append(e)
for j in J:
    jn=j.get('jahres_nr1')
    if not jn: continue
    for w in out_w:
        if norm(w['titel'])[:6]==norm(jn['titel'])[:6] and (norm(w['interpret'])[:4]==norm(jn['interpret'])[:4] or norm(jn['interpret'])[:5] in norm(w['interpret']) or norm(w['interpret'])[:5] in norm(jn['interpret'])):
            if (jn['titel'],jn['interpret'])!=(w['titel'],w['interpret']): jn['schreibweise_jahrescharts']=jn['titel']+' – '+jn['interpret']
            jn['titel'],jn['interpret']=w['titel'],w['interpret']
            if 'lied_id' in w: jn['lied_id']=w['lied_id']
            break
    else: print('Jahres-Nr.1 ohne Wochen-Treffer',j['jahr'],jn)
    del jn['war_wochen_nr1']
    jn.pop('schreibweise_jahrescharts',None)
D=datetime.date.fromisoformat
ds=[D(w['woche_ab']) for w in out_w]
luecken=[(a.isoformat(),b.isoformat()) for a,b in zip(ds,ds[1:]) if (b-a).days!=7 and not (a.isoformat()=='2005-10-31' and b.isoformat()=='2005-11-04')]
doppelt=len(ds)-len(set(ds))
res={
 'bereich':'Nummer eins der offiziellen deutschen Single-Charts (Media Control, ab 2014 GfK Entertainment) für jede Chartwoche von Januar 2000 bis zur letzten im November 2026 veröffentlichten Woche, dazu je Jahr die Nummer eins der Single-Jahrescharts',
 'stand':'2026-11-29',
 'letzte_woche':out_w[-1]['woche_ab'],
 'hinweis':'Nur die Nummer eins je Woche, keine vollständigen Wochenlisten. Grundlage: die deutschen Wikipedia-Listen der Nummer-eins-Hits je Jahr (Zeitraum je Titel), auf die einzelnen Chartwochen umgerechnet und Woche für Woche mit den englischen Wikipedia-Listen „List of number-one hits of … (Germany)“ abgeglichen; beide stimmen in allen 1405 Wochen überein (nur Schreibweisen weichen ab). Die Wochenlinks zu offiziellecharts.de sind die in der englischen Wikipedia angegebenen; Links, deren Datum nicht zur Woche passt, wurden weggelassen. offiziellecharts.de selbst war aus der Recherche-Umgebung nicht erreichbar. Zusätzlich abgeglichen mit charts-2000er-2020er.json (gleiche 429 Lieder, gleiche Wochenzahl auf Platz 1). Wochenrhythmus: bis Oktober 2005 beginnt die Chartwoche am Montag, ab 04.11.2005 am Freitag (die Woche ab Montag 31.10.2005 ist daher nur vier Tage vor der nächsten). In Wochen mit keine_neue_ausgabe erschien laut englischer Wikipedia keine neue Chartliste (zwischen den Jahren); es galt die Liste der Vorwoche. Die Single-Jahrescharts 2026 sind noch nicht erschienen.',
 'felder':{
  'woche_ab':'erster Tag der Chartwoche (JJJJ-MM-TT): bis 31.10.2005 ein Montag, ab 04.11.2005 ein Freitag; die Woche gehört zu dem Jahr, in dem dieser Tag liegt',
  'titel':'Titel wie in der deutschen Wikipedia-Liste',
  'interpret':'Interpret wie in der deutschen Wikipedia-Liste',
  'erste_woche_auf_1':'true = erste Woche überhaupt auf Platz 1 (neue Nummer eins); bei Rückkehr auf Platz 1 und bei „Maschen-Draht-Zaun“ (Nummer eins seit 29.11.1999) false',
  'wieder_auf_1':'true = Titel war schon früher Nummer eins und kehrt in dieser Woche an die Spitze zurück',
  'quelle':'deutsche Wikipedia-Liste des Jahres, aus der der Eintrag stammt',
  'quelle_woche':'nur wo vorhanden: Link auf die Wochenliste bei offiziellecharts.de, wie in der englischen Wikipedia-Liste angegeben',
  'keine_neue_ausgabe':'nur wenn true: laut englischer Wikipedia keine neue Chartliste in dieser Woche, es galt die Vorwoche',
  'hinweis':'Erläuterung, wo die Quellen im Datum voneinander abweichen',
  'lied_id':'Verweis auf den Eintrag in charts-2000er-2020er.json (dort Kauf- und Videolinks, Erstveröffentlichung)',
  'jahre[].jahres_nr1':'Platz 1 der Single-Jahrescharts: titel/interpret (Schreibweise wie in den Wochen), quelle = Jahrescharts bei offiziellecharts.de (wie in der Wikipedia zitiert), quelle_liste = Abschnitt Jahreshitparaden der deutschen Wikipedia-Liste, abgleich = welche Quellen übereinstimmen; 2026 null (noch nicht erschienen)'},
 'quellen':{'de':[f'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({y})' for y in range(2000,2027)],
            'en':[f'https://en.wikipedia.org/wiki/List_of_number-one_hits_of_{y}_(Germany)' for y in range(2000,2027)],
            'jahrescharts':[f'https://www.offiziellecharts.de/charts/single-jahr/for-date-{y}' for y in range(2000,2026)],
            'wochencharts':'https://www.offiziellecharts.de/charts'},
 'zusammenfassung':{'wochen':len(out_w),'erste_woche':out_w[0]['woche_ab'],'letzte_woche':out_w[-1]['woche_ab'],'luecken':len(luecken),'doppelte_wochen':doppelt,
   'neue_nummer_eins':sum(w['erste_woche_auf_1'] for w in out_w),'rueckkehr_auf_1':sum(w['wieder_auf_1'] for w in out_w),
   'verschiedene_lieder':len({(w['titel'],w['interpret']) for w in out_w}),
   'wochen_ohne_neue_ausgabe':sum(1 for w in out_w if w.get('keine_neue_ausgabe')),'unsichere_wochen':0,
   'wochen_mit_hinweis':sum(1 for w in out_w if w.get('hinweis')),
   'wochen_mit_link_offiziellecharts':sum(1 for w in out_w if w.get('quelle_woche')),
   'jahres_nr1':sum(1 for j in J if j.get('jahres_nr1')),
   'vor_2000_schon_nr1':'Maschen-Draht-Zaun – Stefan Raab & Truck Stop (Nummer eins seit 29.11.1999)',
   'wochenrhythmus':'Montag bis 31.10.2005, Freitag ab 04.11.2005'},
 'jahre':J,
 'wochen':out_w}
s=json.dumps(res,ensure_ascii=False,indent=1)
s=re.sub(r'\{\n\s+"woche_ab"(.*?)\n\s+\}',lambda m:'{"woche_ab"'+re.sub(r'\n\s+',' ',m.group(1))+'}',s,flags=re.S)
open(ZIEL,'w',encoding='utf-8').write(s+'\n')
print('geschrieben',ZIEL,len(s.encode()),'Bytes; Lücken',luecken,'doppelt',doppelt)
print(json.dumps(res['zusammenfassung'],ensure_ascii=False))
