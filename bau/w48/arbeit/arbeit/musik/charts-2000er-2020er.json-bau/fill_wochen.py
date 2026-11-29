import json,re,sys
sys.path.insert(0,'.'); import wtparse as W
# fill_wochen.py -> manuell_wochen.json (Wochen/Platz aus de.wikipedia-Diskografien für Lieder ohne Wochenangabe)
from disko_manuell_hilfe import tn, art_ok, sec_rank
E=json.load(open('disko_eintraege.json')); S=json.load(open('stufe1.json'))
OUT={}; rep=[]
for o in S:
    ch=o['chart']
    if ch.get('wochen') is not None and ch.get('platz') is not None: continue
    nr=str(int(o['id'].split('-')[1])); t=tn(o['titel']); y=o['jahr']
    c=[e for e in E if tn(e['titel'])==t and art_ok(e,o['interpret']) and sec_rank(e['abschnitt'])<3 and e['pos_de']]
    if not c: continue
    c.sort(key=lambda e:(sec_rank(e['abschnitt']), abs((e['jahr'] or 0)-y)))
    e=c[0]
    if e['jahr'] and abs(e['jahr']-y)>30: continue
    pd=re.match(r'(\d+)',e['pos_de'] or ''); wd=re.match(r'(\d+)',e['wo_de'] or '')
    m={}
    if wd and ch.get('wochen') is None: m['wochen']=int(wd.group(1))
    if pd and ch.get('platz') is None and int(pd.group(1))<=10: m['platz']=int(pd.group(1))
    if pd and o['kategorie']=='nr1' and int(pd.group(1))!=1: rep.append(f"WIDERSPRUCH {nr} {o['titel']} Platz {pd.group(1)} in {e['seite']}"); continue
    if m:
        m['wochen_quelle']=f"de.wikipedia {e['seite']}"
        OUT[nr]={'chart':m,'quellen':[e['url']]}; rep.append(f"{nr} {o['titel']} | {o['interpret']} -> {e['seite']} [{e['abschnitt']}] {e['jahr']} {m}")
json.dump(OUT,open('manuell_wochen.json','w'),ensure_ascii=False,indent=1)
print(len(OUT)); print('\n'.join(rep))
