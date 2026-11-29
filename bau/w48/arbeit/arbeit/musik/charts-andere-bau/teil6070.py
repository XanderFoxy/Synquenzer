import json,collections,copy
# Zuschnitt aus charts-1960er-1970er.json (nur lesen): DE-Nr.1 (max. 10/Jahr nach Wochen auf 1) + 5 US-Jahres-Hits/Jahr
d=json.load(open('../daten/charts-1960er-1970er.json'))
L=d['lieder']
pj=collections.defaultdict(list); us=collections.defaultdict(list)
for x in L:
    if x['auswahl']=='DE Nr. 1': pj[x['jahr']].append(x)
    elif x['auswahl']=='US Jahres-Top-10': us[x['jahr']].append(x)
aus=[]; weg=[]
for y in range(1960,1980):
    k=sorted(pj[y],key=lambda x:(-(x['chart'].get('wochen') or 0), x['chart'].get('erstmals_platz_1') or ''))
    for i,x in enumerate(k):
        e=copy.deepcopy(x); e['auswahl']='DE Nr. 1'+('' if len(k)<=10 else f' (Rang {i+1} von {len(k)} nach Wochen auf Platz 1)')
        (aus if i<10 else weg).append(e)
    u=sorted(us[y],key=lambda x:x['chart'].get('jahresplatz') or 99)
    for x in u[:5]:
        e=copy.deepcopy(x); e['auswahl']='International: US-Jahresliste Platz %s'%x['chart'].get('jahresplatz'); aus.append(e)
json.dump(aus,open('teil6070.json','w'),ensure_ascii=False,indent=0)
print(len(aus),'weg',len(weg),collections.Counter(e['sicherheit'] for e in aus))
print([ (w['jahr'],w['titel']) for w in weg])
print(collections.Counter((e['jahr'],e['auswahl'][:5]) for e in aus if e['auswahl'].startswith('Inter')).most_common(3))
