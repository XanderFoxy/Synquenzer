import json, random, sys
d=json.load(open('daten/app/index.json'))
quota={'europa':7,'asien':7,'afrika':6,'nordamerika':4,'suedamerika':3,'ozeanien':3}
random.seed(2911)
tot=sum(len(L['g']) for L in d['laender'])
print('GESAMT', tot)
out=[]
for k,n in quota.items():
    ds=[(L['i'],g) for L in d['laender'] if L['k']==k for g in L['g'] if not g.get('v')]
    ref=[x for x in ds if x[1].get('r')]; w=[x for x in ds if x[1].get('w') and not x[1].get('r')]; rest=[x for x in ds if not x[1].get('r') and not x[1].get('w')]
    nr=max(1,n//3); nw=max(1,n//4)
    pick=random.sample(ref,nr)+random.sample(w,min(nw,len(w)))
    pick+=random.sample([x for x in rest if x not in pick], n-len(pick))
    out+= [(k,)+p for p in pick]
for k,i,g in out: print(k,i,g['id'],'|',g['n'],'|',g.get('o'),'| r' if g.get('r') else '','w' if g.get('w') else '')
json.dump([g['id'] for k,i,g in out],open('werkzeug-wk7/pruef7/stichprobe_ids.json','w'))
