import json, sys, re, collections
B=sys.argv[1]; OUT=sys.argv[2]
K=[]
for f in ['teilA_1.json','teilA_2.json','teilA_3.json']: K+=json.load(open(B+'/'+f))
vb=json.load(open(B+'/teilB_vorbilder.json'))
U=[
 {"id":"notfall","titel":"Wenn nichts mehr geht","beschreibung":"Raumfahrt-Pannen und das MacGyver-Denken: Mit dem lösen, was gerade da ist.","bild_idee":"Klebebandrolle und Planet"},
 {"id":"eingesperrt","titel":"Erfinderisch hinter Mauern","beschreibung":"Zwei wahre Fluchtgeschichten – nur erzählt, keine Anleitung: Was Menschen aus Bettlatten, Seife und Regenmänteln machten.","bild_idee":"Schlüsselloch mit Flügel"},
 {"id":"mangelkueche","titel":"Küche aus der Not","beschreibung":"Ersatzkaffee, Rübenzucker, Margarine, Kochkiste – und ein Ersatz, der schiefging.","bild_idee":"Tasse mit Ähre"},
 {"id":"frugal","titel":"Viel aus wenig","beschreibung":"Frugale Erfindungen aus Indien, Nigeria, Brasilien, Kuba und einem Uni-Labor: billig, einfach, genial.","bild_idee":"Tontopf mit Tropfen"}
]
for u in U:
    ids=[k['id'] for k in K if k['unterthema']==u['id']]
    bw=[k['id'] for k in K if k['unterthema']==u['id'] and k['beste_wahl']]
    assert len(bw)==1,(u['id'],bw)
    u['kniffe']=ids; u['beste_wahl']=bw[0]
# Prüfungen
pflicht=['id','titel','ziel','ueblicher_weg','kniff','schritte','warum','kosten','zeit','kaufen','grenzen','gefahr','sicherheitshinweis','mythos','bild','quellen','beleg','beste_wahl']
for k in K:
    for p in pflicht: assert p in k,(k['id'],p)
    assert k['gefahr'] in ('keine','vorsicht','finger_weg')
    if k['gefahr']!='keine': assert k['sicherheitshinweis'],k['id']
    assert k['beleg'] in ('geprüft','aus_wissen')
    assert all(set(x)=={'titel','url'} and x['url'].startswith('https://') for x in k['quellen'])
    for x in k['kaufen']: assert set(x)=={'was','wo','link'} and 'tag=' not in x['link']
    assert set(k['kosten'])>={'ueblich_eur','kniff_eur','hinweis'}
    assert set(k['zeit'])>={'ueblich_min','kniff_min'}
    s=json.dumps(k,ensure_ascii=False)
    assert '"' not in ''.join(k['schritte'])
assert len({k['id'] for k in K})==len(K)
n=len(K); g=sum(k['beleg']=='geprüft' for k in K)
d={"bereich":"Erfindungsreichtum aus der Not – wahre Geschichten genialer Improvisation – und Xanders Vorbild-Bücher",
   "stand":"Nov 2026",
   "hinweis":"Teil A sind Geschichten, keine Bauanleitungen: titel = die Geschichte, kniff = die Idee, warum = das Prinzip, heute = wie man das Prinzip im Alltag nutzt. ‚schritte‘ erzählt den Ablauf der Geschichte. Keine Markennamen in Titeln und Texten; Bilder: keine frei lizenzierte Datei geprüft (Commons war aus dieser Sitzung nicht erreichbar), die App zeichnet eigene Illustrationen.",
   "felder_extra":{"art":"immer ‚geschichte‘","jahr":"wann es passierte","ort":"wo","heute":"Brücke in den Alltag","wusstest_du":"Zusatzwissen (optional)","siehe_auch":"Querverweis auf Kniffe anderer Bereiche (optional)","beleg_hinweis":"was genau ungeprüft ist (optional)"},
   "zaehlung":{"kniffe":n,"geprueft":g,"aus_wissen":n-g,"anteil_geprueft":round(g/n,2),"vorsicht":sum(k['gefahr']=='vorsicht' for k in K),"finger_weg":sum(k['gefahr']=='finger_weg' for k in K),"vorbilder":len(vb['vorbilder'])},
   "unterthemen":U,"kniffe":K}
d.update(vb)
json.dump(d,open(OUT,'w'),ensure_ascii=False,indent=1)
print(json.dumps(d['zaehlung'],ensure_ascii=False))
