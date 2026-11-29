import json, datetime, urllib.parse, re
B='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/weihnachten-welt-bausteine/'
ZIEL='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/weihnachten-welt.json'
canon={}
for line in open(B+'canon.tsv'):
    a,b=line.rstrip('\n').split('\t')
    if b: canon[a]=b
ersetzen={
 'https://en.wikipedia.org/wiki/Christmas_spider':'https://en.wikipedia.org/wiki/Legend_of_the_Christmas_Spider',
 'https://en.wikipedia.org/wiki/Christkindl':'https://de.wikipedia.org/wiki/Christkindl',
 'https://de.wikipedia.org/wiki/Weihnachtsstern':'https://de.wikipedia.org/wiki/Weihnachtsstern_(Pflanze)',
}
weg={'https://en.wikipedia.org/wiki/Natilla','https://en.wikipedia.org/wiki/Christopsomo'}
def fix(lst):
    out=[]
    for u in lst:
        if u in weg: continue
        if u in ersetzen: u=ersetzen[u]
        elif u in canon:
            c=canon[u]
            # Anker der Originaladresse behalten, wenn die Weiterleitung keinen hat
            if '#' in u and '#' not in c: c=c+'#'+u.split('#',1)[1]
            u=c
        if u not in out: out.append(u)
    return out
def lade(f):
    d=json.load(open(B+f))
    for e in d: e['quelle']=fix(e['quelle'])
    return d
ursprung=lade('ursprung.json')
laender=lade('laender-1.json')+lade('laender-2.json')+lade('laender-3.json')
dazu=lade('dazu.json')
# Markenname aus sichtbarem Text heraus
for e in ursprung:
    if e['id']=='nikolaus-santa':
        e['mythos']="Mythos: 'Eine große Limonadenfirma hat den roten Weihnachtsmann erfunden.' Das stimmt nicht. Santa Claus trug schon vorher oft Rot, etwa bei Thomas Nast und in anderer Werbung der 1920er-Jahre. Richtig ist: Die Werbebilder des Malers Haddon Sundblom ab 1931 machten den freundlichen, rundlichen, rot-weißen Weihnachtsmann weltweit zum Standardbild. Die Firma sagt selbst, dass sie ihn nicht erfunden hat."
        e['nur_intern']="Gemeint ist Coca-Cola (Quelle: Firmenseite). Markenname nicht in der Oberfläche zeigen."
# Quellenliste mit lesbarem Namen
def name(u):
    p=urllib.parse.urlparse(u); host=p.netloc.replace('www.','')
    if host.endswith('wikipedia.org'):
        t=urllib.parse.unquote(p.path.split('/wiki/',1)[1]).replace('_',' ')
        if p.fragment: t+=' – '+urllib.parse.unquote(p.fragment).replace('_',' ')
        return f"Wikipedia ({host.split('.')[0]}): {t}"
    return host
alle=[]
for grp in (ursprung,laender,dazu):
    for e in grp:
        for u in e['quelle']:
            if u not in alle: alle.append(u)
quellen=[{'url':u,'name':name(u)} for u in sorted(alle)]
# Adventssonntage (zum Anzünden der Kerzen in der App)
def advent(j):
    w=datetime.date(j,12,25); vierter=w-datetime.timedelta(days=(w.weekday()+1)%7 or 7)
    return [(vierter-datetime.timedelta(weeks=3-i)).isoformat() for i in range(4)]
out={
 'titel':'Weihnachten in der Welt',
 'stand':'2026-11-29',
 'hinweise':{
   'texte':'Alle Texte sind eigene Zusammenfassungen; keine Texte abgeschrieben. Jede Angabe hat Quellen-Links.',
   'sicherheit':"Feld 'sicherheit' bei ursprung: belegt | umstritten | legende. Felder 'mythos' und 'hinweis' kennzeichnen Mythen und Unsicheres ehrlich.",
   'marken':"Feld 'nur_intern' nicht in der Oberfläche zeigen (enthält Markennamen).",
   'gruss_umschrift':'Grobe Aussprachehilfe für deutsche Leser, keine wissenschaftliche Umschrift.'
 },
 'adventssonntage':{str(j):advent(j) for j in (2026,2027,2028)},
 'ursprung':ursprung,
 'laender':laender,
 'was_dazugehoert':dazu,
 'quellen':quellen
}
json.dump(out,open(ZIEL,'w'),ensure_ascii=False,indent=1)
print('geschrieben',ZIEL)
