import json
D=json.load(open('manuell_disko.json')); H=json.load(open('manuell_hand.json'))
M={}
for k in set(D)|set(H):
    m=dict(D.get(k,{}))
    for a,b in H.get(k,{}).items():
        if a=='quellen': m['quellen']=list(dict.fromkeys(m.get('quellen',[])+b))
        elif a=='chart' and 'chart' in m: m['chart']={**m['chart'],**b}
        else: m[a]=b
    M[k]=m
json.dump(M,open('manuell.json','w'),ensure_ascii=False,indent=1); print('manuell',len(M))
