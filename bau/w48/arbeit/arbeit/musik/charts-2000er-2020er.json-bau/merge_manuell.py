import json
# merge_manuell.py: manuell_disko + manuell_wochen + manuell_hand (Hand hat Vorrang) -> manuell.json
Q=[json.load(open('manuell_disko.json')), json.load(open('manuell_wochen.json')), json.load(open('manuell_hand.json'))]
M={}
for src in Q:
    for k,v in src.items():
        m=M.setdefault(k,{})
        for a,b in v.items():
            if a=='quellen': m['quellen']=list(dict.fromkeys(m.get('quellen',[])+b))
            elif a=='chart' and 'chart' in m: m['chart']={**m['chart'],**b}
            else: m[a]=b
json.dump(M,open('manuell.json','w'),ensure_ascii=False,indent=1); print('manuell',len(M))
