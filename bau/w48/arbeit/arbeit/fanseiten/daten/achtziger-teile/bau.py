# Führt die Teil-Dateien zu achtziger.json zusammen und prüft sie.
import json,os,re,sys,subprocess,urllib.parse
H=os.path.dirname(os.path.abspath(__file__))
ZIEL=os.path.join(os.path.dirname(H),'achtziger.json')
TEILE=['a1','a2','d1','k1','k2','sf','z1','z2','de']
serien=[]
for t in TEILE:
    serien+=json.load(open(os.path.join(H,t+'.json')))
# Korrekturen nach Gegenlesen
FIX={
 'schrecklich-nette-familie':{'warum_kult':'Das Gegenbild zur heilen TV-Familie; Al Bundys „vier Touchdowns in einem Spiel“ sind bis heute ein Zitat.'},
 'v':{'warum_kult':'Die Szene, in der eine Besucherin ein lebendes Nagetier verschluckt, hat eine ganze Generation erschreckt; Parabel auf Propaganda und Widerstand.'},
 'gummibaeren':{'warum_kult':'Das Titellied kennt jedes 80er-Kind; eine der ersten großen Disney-Zeichentrickserien fürs Fernsehen.'},
 'fraggles':{'warum_kult':'Puppenserie aus der Muppet-Werkstatt mit Ohrwurm-Titellied.'},
 'loewenzahn':{'kurz':'Ein Tüftler in blauer Latzhose lebt in einem Bauwagen und erklärt Kindern Natur und Technik.'},
 'fall-fuer-zwei':{'jahre':'seit 1981 (Ende 2027 angekündigt)'},
}
for s in serien:
    s.update(FIX.get(s['id'],{}))
PFLICHT=['id','titel_de','titel_original','jahre','land','genre','kurz','warum_kult','deutsche_ausstrahlung','streaming_de','kaufen_de','status','status_warum','quelle_verfuegbarkeit','quellen']
STATUS={'komplett erhältlich','nur teilweise','nicht erhältlich'}
fehler=[]
ids=set()
for s in serien:
    for k in PFLICHT:
        if k not in s or s[k] in ('',[],None): fehler.append(f"{s.get('id')}: fehlt {k}")
    if s['id'] in ids: fehler.append('doppelt '+s['id'])
    ids.add(s['id'])
    if s['status'] not in STATUS: fehler.append(f"{s['id']}: status {s['status']}")
    for x in s['streaming_de']:
        if set(x)!={'dienst','stand'}: fehler.append(f"{s['id']}: streaming-feld {x}")
    for x in s['kaufen_de']:
        if set(x)!={'art','hinweis'}: fehler.append(f"{s['id']}: kaufen-feld {x}")
    for u in [s['quelle_verfuegbarkeit']]+s['quellen']:
        if not re.match(r'^https://[^\s]+$',u): fehler.append(f"{s['id']}: url {u}")
    if len(s['kurz'])>260: fehler.append(f"{s['id']}: kurz zu lang {len(s['kurz'])}")
# Wikipedia-Links gegen die API prüfen
if '--wiki' in sys.argv:
    for s in serien:
        for u in s['quellen']:
            if 'de.wikipedia.org/wiki/' in u:
                t=urllib.parse.unquote(u.split('/wiki/',1)[1]).replace('_',' ')
                url='https://de.wikipedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','titles':t,'format':'json'})
                r=subprocess.run(['curl','-s','-m','20','-A','fanlexikon-recherche/1.0 (research script)',url],capture_output=True,text=True).stdout
                try:
                    p=list(json.loads(r)['query']['pages'].values())[0]
                    if 'missing' in p: fehler.append(f"{s['id']}: Wiki fehlt {t}")
                except Exception as e: fehler.append(f"{s['id']}: Wiki-Prüfung ging nicht {t}")
GENRES=sorted({s['genre'] for s in serien})
out={
 'titel':'Serien der 80er',
 'stand':'Nov 2026',
 'hinweis':'Streaming-Angaben stammen aus einer Websuche am 29.11.2026; die Fundstellen sind oft undatiert und widersprechen sich. „unklar“ heißt: nicht sicher belegt. Vor einem Abo bitte beim Anbieter oder über den Link „Verfügbarkeit prüfen“ nachsehen. Sender- und DVD-Angaben vor allem nach der deutschen Wikipedia.',
 'genres':GENRES,
 'anzahl':len(serien),
 'serien':serien,
}
json.dump(out,open(ZIEL,'w'),ensure_ascii=False,indent=1)
unklar=sum(1 for s in serien for x in s['streaming_de'] if 'unklar' in (x['dienst']+x['stand']))
print('Serien:',len(serien),'| Genres:',GENRES)
print('Status:',{k:sum(1 for s in serien if s['status']==k) for k in STATUS})
print('Streaming-Einträge mit "unklar":',unklar)
print('Fehler:',len(fehler)); [print(' -',f) for f in fehler]
print('geschrieben:',ZIEL,os.path.getsize(ZIEL),'Bytes')
