#!/usr/bin/env python3
"""Baut daten/neu/asien-sued-nahost.json aus den Kurzform-Bausteinen bau-asien-sued-nahost.json/<ISO2>.json.
Kurzform: zutaten als "menge|einheit|zutat", quellen als "titel|url" -> werden ins volle Schema erweitert."""
import json, glob, os, sys
B='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weltkueche/daten/neu'
BAU=B+'/bau-asien-sued-nahost.json'
REIHE=['AF','BD','BT','IN','KZ','KG','MV','MN','NP','PK','LK','TJ','TM','UZ','EG','DZ','BH','IQ','IR','IL','YE','JO','QA','KW','LB','LY','MA','OM','SA','SD','SY','TN','AE']
FELDER=['name','original','kurz','herkunft','urrezept','heute','echt_tipps','beruehmte_versionen','zutaten','portionen','schritte','zeit_min','schwierigkeit','quellen','weltberuehmt','weltberuehmt_grund']
def q(x):
    if isinstance(x,dict): return x
    t,u=x.rsplit('|',1); return {'titel':t.strip(),'url':u.strip()}
def z(x):
    if isinstance(x,dict): return x
    m,e,n=x.split('|',2); m=m.strip()
    try: mv=float(m.replace(',','.')); mv=int(mv) if mv==int(mv) else mv
    except ValueError: mv=m
    return {'menge':mv,'einheit':e.strip(),'zutat':n.strip()}
fehler=[]; laender=[]
for iso in REIHE:
    p=f'{BAU}/{iso}.json'
    if not os.path.exists(p): fehler.append('fehlt '+iso); continue
    d=json.load(open(p))
    d['referenz']['quelle']=[q(x) for x in d['referenz'].get('quelle',[])]
    for k in d.get('korrekturen',[]):
        for f in ['gericht','feld','alt','neu','grund','quelle']:
            if f not in k: fehler.append(f'{iso} korrektur ohne {f}')
    neu=[]
    for g in d.get('neue_gerichte',[]):
        g['zutaten']=[z(x) for x in g['zutaten']]
        g['quellen']=[q(x) for x in g['quellen']]
        g.setdefault('beruehmte_versionen',[])
        for f in FELDER:
            if f not in g: fehler.append(f'{iso} {g.get("name")} ohne {f}')
        if g.get('schwierigkeit') not in ('leicht','mittel','schwer'): fehler.append(f'{iso} {g["name"]} schwierigkeit {g.get("schwierigkeit")}')
        neu.append({f:g[f] for f in FELDER if f in g})
    d['neue_gerichte']=neu
    d.setdefault('weltberuehmt_vorhandene',[])
    laender.append({k:d[k] for k in ['land','iso2','referenz','korrekturen','neue_gerichte','weltberuehmt_vorhandene']})
aus={'region':'Süd- und Zentralasien, Naher Osten, Arabische Halbinsel und Nordafrika – Ergänzung (Referenzgerichte, neue Gerichte, Korrekturen)',
     'stand':'2026-11-29',
     'weltberuehmt_massstab':'weltberuehmt = true nur, wenn das Gericht unter seinem Namen (oder direkter Übersetzung) auf mehreren Kontinenten bekannt und außerhalb der Herkunftsregion verbreitet erhältlich ist (gewöhnliche Restaurants, Imbisse, Supermärkte), nicht nur in Lokalen der Landesküche oder der Diaspora.',
     'laender':laender}
json.dump(aus,open(B+'/asien-sued-nahost.json','w'),ensure_ascii=False,indent=1)
n=sum(len(l['neue_gerichte']) for l in laender); k=sum(len(l['korrekturen']) for l in laender)
print('Länder',len(laender),'neue Gerichte',n,'Korrekturen',k)
for l in laender: print(' ',l['iso2'],len(l['neue_gerichte']),'neu |',l['referenz']['name_des_gerichts'],'| vorhanden' if l['referenz']['schon_vorhanden'] else '| NEU')
print('FEHLER:' if fehler else 'ok', *fehler, sep='\n ')
