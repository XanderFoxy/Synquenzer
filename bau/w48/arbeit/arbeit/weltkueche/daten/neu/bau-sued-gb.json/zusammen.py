import json, os, re, sys, glob
B=os.path.dirname(os.path.abspath(__file__)); D=os.path.dirname(os.path.dirname(B))
ORD=['IT','SM','MT','ES','PT','GR','CY','GB','IE']
FELDER=['name','original','kurz','herkunft','urrezept','heute','echt_tipps','beruehmte_versionen','zutaten','portionen','schritte','zeit_min','schwierigkeit','quellen']
EINH={'g','TL','Stk','EL','Stück','ml','Zehen','kg','Bund','l','Prise','Blatt','Zehe','Zweige','Scheiben','Dose','Stängel','Stange','m','Zweig','Handvoll'}
alt={}
for f in glob.glob(os.path.join(D,'*.json')):
    for l in json.load(open(f))['laender']:
        if l['iso2'] in ORD:
            for g in l['gerichte']: alt.setdefault(l['iso2'],[]).append(g)
fehler=[]; out={'laender':[]}
for iso in ORD:
    d=json.load(open(os.path.join(B,iso+'.json')))
    assert d['iso2']==iso
    for k in ['land','iso2','referenz','korrekturen','neue_gerichte','weltberuehmt_vorhandene']:
        if k not in d: fehler.append(f'{iso}: fehlt {k}')
    r=d['referenz']
    for k in ['name_des_gerichts','schon_vorhanden','warum','quelle']:
        if k not in r: fehler.append(f'{iso}: referenz fehlt {k}')
    altnamen={g['name'] for g in alt.get(iso,[])}; altorig={g['original'] for g in alt.get(iso,[])}
    for k in d['korrekturen']:
        if k['gericht'] not in altnamen: fehler.append(f'{iso}: Korrektur-Gericht unbekannt {k["gericht"]}')
        for x in ['gericht','feld','alt','neu','grund','quelle']:
            if not k.get(x): fehler.append(f'{iso}: Korrektur fehlt {x}')
    for w in d['weltberuehmt_vorhandene']:
        if w['gericht'] not in altnamen: fehler.append(f'{iso}: weltberuehmt_vorhandene unbekannt {w["gericht"]}')
    for g in d['neue_gerichte']:
        n=g.get('name')
        for k in FELDER+['weltberuehmt','weltberuehmt_grund']:
            if k not in g: fehler.append(f'{iso}/{n}: fehlt {k}')
        if g['original'] in altorig or n in altnamen: fehler.append(f'{iso}/{n}: Dublette zu vorhandenem')
        if g['schwierigkeit'] not in ('leicht','mittel','anspruchsvoll'): fehler.append(f'{iso}/{n}: schwierigkeit')
        if not isinstance(g['weltberuehmt'],bool): fehler.append(f'{iso}/{n}: weltberuehmt kein bool')
        for z in g['zutaten']:
            if z['einheit'] not in EINH: fehler.append(f'{iso}/{n}: Einheit {z["einheit"]}')
            if not isinstance(z['menge'],(int,float)) or z['menge']<=0: fehler.append(f'{iso}/{n}: Menge {z}')
        if not (isinstance(g['portionen'],int) and isinstance(g['zeit_min'],int)): fehler.append(f'{iso}/{n}: portionen/zeit')
        if len(g['schritte'])<4: fehler.append(f'{iso}/{n}: wenige Schritte')
        for q in g['quellen']:
            if not q['url'].startswith('https://'): fehler.append(f'{iso}/{n}: url {q["url"]}')
        if len(g['quellen'])<2: fehler.append(f'{iso}/{n}: nur {len(g["quellen"])} Quelle(n)')
    s=json.dumps(d,ensure_ascii=False)
    if re.search(r'xander',s,re.I): fehler.append(f'{iso}: Xander im Text')
    out['laender'].append(d)
ziel=os.path.join(os.path.dirname(B),'sued-gb.json')
json.dump(out,open(ziel,'w'),ensure_ascii=False,indent=1)
print('geschrieben',ziel)
for iso,d in zip(ORD,out['laender']):
    vor=len(alt.get(iso,[])); neu=len(d['neue_gerichte'])
    print(f"{iso} {d['land']}: vorhanden {vor} + neu {neu} = {vor+neu}; Korrekturen {len(d['korrekturen'])}; weltberühmt neu {sum(g['weltberuehmt'] for g in d['neue_gerichte'])}, vorh. {len(d['weltberuehmt_vorhandene'])}; Referenz vorhanden={d['referenz']['schon_vorhanden']}")
print('Summe neu', sum(len(d['neue_gerichte']) for d in out['laender']), 'Korrekturen', sum(len(d['korrekturen']) for d in out['laender']))
print('FEHLER:' if fehler else 'keine Fehler', *fehler, sep='\n')
