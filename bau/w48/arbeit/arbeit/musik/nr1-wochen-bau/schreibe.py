import json,datetime,re,unicodedata
M='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
B=M+'nr1-wochen-bau/'; ZIEL=M+'daten/nr1-wochen-1980-1999.json'
def norm(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=s.replace('&','and'); s=re.sub(r'\(.*?\)','',s); s=re.sub(r'[^a-z0-9]','',s); return s
r=json.load(open(B+'roh_ergebnis.json')); W=r['wochen']; J=r['jahre']
# einheitliche Schreibweise je Lied (erste Schreibweise)
form={}
for w in W:
    k=norm(w['titel'])+'|'+norm(w['interpret'])
    form.setdefault(k,(w['titel'],w['interpret']))
    w['titel'],w['interpret']=form[k]
    w['unsicher']=w.get('unsicher',False) or w['woche_ab']=='1980-04-07'
out_w=[]
for w in W:
    e={k:w[k] for k in ('woche_ab','titel','interpret','erste_woche_auf_1','wieder_auf_1','quelle')}
    for k in ('quelle_woche','keine_neue_ausgabe','hinweis'):
        if k in w: e[k]=w[k]
    if w['unsicher']: e['unsicher']=True
    out_w.append(e)
for j in J:
    jn=j['jahres_nr1']
    for w in out_w:
        if norm(w['titel'])[:8]==norm(jn['titel'])[:8] and (norm(w['interpret'])[:5]==norm(jn['interpret'])[:5] or norm(jn['interpret'])[:5] in norm(w['interpret']) or norm(w['interpret'])[:5] in norm(jn['interpret'])):
            jn['titel'],jn['interpret']=w['titel'],w['interpret']; break
    del j['jahres_nr1_war_wochen_nr1']
D=datetime.date.fromisoformat
daten=[D(w['woche_ab']) for w in out_w]
luecken=[(a.isoformat(),b.isoformat()) for a,b in zip(daten,daten[1:]) if (b-a).days!=7]
doppelt=len(daten)-len(set(daten))
res={
 'bereich':'Nummer eins der offiziellen deutschen Single-Charts (Media Control) für jede Chartwoche 1980–1999, dazu je Jahr die Nummer eins der Single-Jahrescharts',
 'stand':'2026-11-29',
 'hinweis':'Nur die Nummer eins je Woche, keine vollständigen Wochenlisten. Grundlage: die deutschen Wikipedia-Listen der Nummer-eins-Hits je Jahr (Zeitraum je Titel), auf Wochen mit Beginn Montag umgerechnet und Woche für Woche mit den englischen Wikipedia-Listen „List of number-one hits of … (Germany)“ abgeglichen (dort ab 1992 mit Verweis auf die jeweilige Wochenliste bei offiziellecharts.de). offiziellecharts.de selbst war aus der Recherche-Umgebung nicht erreichbar; die Wochenlinks sind die in der englischen Wikipedia angegebenen. Beide Listen stimmen in 1041 von 1043 Wochen überein (nur Schreibweisen weichen ab); die zwei abweichenden Wochen im Februar 1984 sind als unsicher markiert, ebenso die Woche ab 07.04.1980, für die die deutschen Wikipedia-Angaben untereinander nicht ganz zusammenpassen. In Wochen mit keine_neue_ausgabe erschien laut englischer Wikipedia keine neue Chartliste (meist zwischen den Jahren); es galt die Liste der Vorwoche.',
 'felder':{
  'woche_ab':'Montag, mit dem die Chartwoche beginnt (JJJJ-MM-TT); die Woche gehört zu dem Jahr, in dem dieser Montag liegt',
  'titel':'Titel wie in der deutschen Wikipedia-Liste',
  'interpret':'Interpret wie in der deutschen Wikipedia-Liste',
  'erste_woche_auf_1':'true = erste Woche überhaupt auf Platz 1 (neue Nummer eins); bei einer Rückkehr auf Platz 1 false',
  'wieder_auf_1':'true = Titel war schon früher Nummer eins und kehrt in dieser Woche an die Spitze zurück',
  'quelle':'Wikipedia-Liste, aus der der Eintrag stammt',
  'quelle_woche':'nur wo vorhanden (überwiegend 1992–1999): Link auf die Wochenliste bei offiziellecharts.de, wie in der englischen Wikipedia-Liste angegeben',
  'keine_neue_ausgabe':'nur wenn true: laut englischer Wikipedia keine neue Chartliste in dieser Woche, es galt die Vorwoche',
  'unsicher':'nur wenn true: die Quellen widersprechen sich für diese Woche, siehe hinweis',
  'hinweis':'Erläuterung bei unsicheren Wochen',
  'jahre[].jahres_nr1':'Platz 1 der Single-Jahrescharts; titel/interpret, quelle = Jahrescharts bei offiziellecharts.de (wie in der Wikipedia zitiert), quelle_liste = Abschnitt Jahreshitparaden der deutschen Wikipedia-Liste, abgleich = Ergebnis des Vergleichs mit der englischen Liste'},
 'quellen':{'de':[f'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({y})' for y in range(1980,2000)],
            'en':[f'https://en.wikipedia.org/wiki/List_of_number-one_hits_of_{y}_(Germany)' for y in range(1980,2000)],
            'jahrescharts':[f'https://www.offiziellecharts.de/charts/single-jahr/for-date-{y}' for y in range(1980,2000)]},
 'zusammenfassung':{'wochen':len(out_w),'erste_woche':out_w[0]['woche_ab'],'letzte_woche':out_w[-1]['woche_ab'],'luecken':len(luecken),'doppelte_wochen':doppelt,
   'neue_nummer_eins':sum(w['erste_woche_auf_1'] for w in out_w),'rueckkehr_auf_1':sum(w['wieder_auf_1'] for w in out_w),
   'wochen_ohne_neue_ausgabe':sum(1 for w in out_w if w.get('keine_neue_ausgabe')),'unsichere_wochen':sum(1 for w in out_w if w.get('unsicher')),
   'vor_1980_schon_nr1':'Maybe – Thom Pace (Nummer eins seit 19.11.1979)'},
 'jahre':J,
 'wochen':out_w}
s=json.dumps(res,ensure_ascii=False,indent=1)
# Wochen kompakt: ein Eintrag je Zeile
s=re.sub(r'\{\n\s+"woche_ab"(.*?)\n\s+\}',lambda m:'{"woche_ab"'+re.sub(r'\n\s+',' ',m.group(1))+'}',s,flags=re.S)
open(ZIEL,'w',encoding='utf-8').write(s+'\n')
print('geschrieben',ZIEL,len(s.encode()),'Bytes; Lücken',luecken,'doppelt',doppelt)
