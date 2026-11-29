# Baut aus den Kurz-Bausteinen XX.txt (Python-Literal, Zutaten als "menge|einheit|zutat") je Land XX.json und daraus ../nord-ost.json
import json, os, re, ast, glob, sys
B=os.path.dirname(os.path.abspath(__file__)); D=os.path.dirname(os.path.dirname(B))
ORD="DK NO SE FI IS EE LV LT PL CZ SK HU RU UA BY MD SI HR BA RS ME MK AL RO BG GE AM AZ TR".split()
FELDER=['name','original','kurz','herkunft','urrezept','heute','echt_tipps','beruehmte_versionen','zutaten','portionen','schritte','zeit_min','schwierigkeit','quellen']
EINH={'g','TL','Stück','EL','ml','Zehe','kg','Bund','l','Prise','Blatt','Zweige','Scheiben','Dose','Stange','Handvoll','Zweig','Becher'}
alt={}
for f in glob.glob(os.path.join(D,'*.json')):
    for l in json.load(open(f))['laender']:
        if l['iso2'] in ORD:
            for g in l['gerichte']: alt.setdefault(l['iso2'],[]).append(g)
def zut(s):
    m,e,z=[x.strip() for x in s.split('|',2)]
    m=float(m.replace(',','.')); m=int(m) if m==int(m) else m
    return {'menge':m,'einheit':e,'zutat':z}
def que(s):
    t,u=[x.strip() for x in s.rsplit('|',1)]; return {'titel':t,'url':u}
def ver(s):
    w,v=[x.strip() for x in s.split('|',1)]; return {'wer':w,'was':v}
fehler=[]; out={'laender':[]}; nurda=[i for i in ORD if os.path.exists(os.path.join(B,i+'.txt'))]
for iso in nurda:
    d=ast.literal_eval(open(os.path.join(B,iso+'.txt')).read())
    assert d['iso2']==iso, iso
    for g in d['neue_gerichte']:
        g['zutaten']=[zut(z) if isinstance(z,str) else z for z in g['zutaten']]
        g['quellen']=[que(q) if isinstance(q,str) else q for q in g['quellen']]
        g['beruehmte_versionen']=[ver(v) if isinstance(v,str) else v for v in g.get('beruehmte_versionen',[])]
        d2={k:g[k] for k in FELDER if k in g}; d2['weltberuehmt']=g.get('weltberuehmt'); d2['weltberuehmt_grund']=g.get('weltberuehmt_grund')
        g.clear(); g.update(d2)
    for k in ['land','iso2','referenz','korrekturen','neue_gerichte','weltberuehmt_vorhandene']:
        if k not in d: fehler.append(f'{iso}: fehlt {k}')
    for k in ['name_des_gerichts','schon_vorhanden','warum','quelle']:
        if k not in d['referenz']: fehler.append(f'{iso}: referenz fehlt {k}')
    altnamen={g['name'] for g in alt.get(iso,[])}; altorig={g['original'] for g in alt.get(iso,[])}
    neunamen={g['name'] for g in d['neue_gerichte']}
    r=d['referenz']
    if r['schon_vorhanden'] and r['name_des_gerichts'] not in altnamen: fehler.append(f'{iso}: Referenz nicht unter vorhandenen Namen: {r["name_des_gerichts"]}')
    if not r['schon_vorhanden'] and r['name_des_gerichts'] not in neunamen: fehler.append(f'{iso}: Referenz nicht unter neuen Namen: {r["name_des_gerichts"]}')
    for k in d['korrekturen']:
        if k['gericht'] not in altnamen: fehler.append(f'{iso}: Korrektur-Gericht unbekannt {k["gericht"]}')
        for x in ['gericht','feld','alt','neu','grund','quelle']:
            if not k.get(x): fehler.append(f'{iso}: Korrektur fehlt {x}')
    for w in d['weltberuehmt_vorhandene']:
        if w['gericht'] not in altnamen: fehler.append(f'{iso}: weltberuehmt_vorhandene unbekannt {w["gericht"]}')
    for g in d['neue_gerichte']:
        n=g.get('name')
        for k in FELDER+['weltberuehmt','weltberuehmt_grund']:
            if k not in g or g[k] is None: fehler.append(f'{iso}/{n}: fehlt {k}')
        if g['original'] in altorig or n in altnamen: fehler.append(f'{iso}/{n}: Dublette zu vorhandenem')
        if g['schwierigkeit'] not in ('leicht','mittel','anspruchsvoll'): fehler.append(f'{iso}/{n}: schwierigkeit')
        if not isinstance(g['weltberuehmt'],bool): fehler.append(f'{iso}/{n}: weltberuehmt kein bool')
        for z in g['zutaten']:
            if z['einheit'] not in EINH: fehler.append(f'{iso}/{n}: Einheit {z["einheit"]}')
            if not isinstance(z['menge'],(int,float)) or z['menge']<=0: fehler.append(f'{iso}/{n}: Menge {z}')
        if not (isinstance(g['portionen'],int) and isinstance(g['zeit_min'],int)): fehler.append(f'{iso}/{n}: portionen/zeit')
        if len(g['schritte'])<4: fehler.append(f'{iso}/{n}: wenige Schritte')
        if len(g['echt_tipps'])<3: fehler.append(f'{iso}/{n}: wenige Tipps')
        for q in g['quellen']:
            if not q['url'].startswith('https://'): fehler.append(f'{iso}/{n}: url {q["url"]}')
        if len(g['quellen'])<2: fehler.append(f'{iso}/{n}: nur {len(g["quellen"])} Quelle(n)')
    s=json.dumps(d,ensure_ascii=False)
    if re.search(r'xander',s,re.I): fehler.append(f'{iso}: Xander im Text')
    json.dump(d,open(os.path.join(B,iso+'.json'),'w'),ensure_ascii=False,indent=1)
    out['laender'].append(d)
for f in fehler: print('FEHLER',f)
if '--final' in sys.argv:
    fehlend=[i for i in ORD if i not in nurda]
    if fehlend: print('FEHLEN LAENDER',fehlend)
    ziel=os.path.join(os.path.dirname(B),'nord-ost.json')
    json.dump(out,open(ziel,'w'),ensure_ascii=False,indent=1); print('geschrieben',ziel)
tn=tk=0
for d in out['laender']:
    iso=d['iso2']; vor=len(alt.get(iso,[])); neu=len(d['neue_gerichte']); tn+=neu; tk+=len(d['korrekturen'])
    print(f"{iso} {d['land']}: vorh {vor} + neu {neu} = {vor+neu}; Korr {len(d['korrekturen'])}; wb neu {sum(g['weltberuehmt'] for g in d['neue_gerichte'])}, vorh {len(d['weltberuehmt_vorhandene'])}; Ref vorh={d['referenz']['schon_vorhanden']}")
print('SUMME Laender',len(out['laender']),'neu',tn,'Korrekturen',tk)
