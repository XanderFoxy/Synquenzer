import json, random
random.seed(20261129)
B='hits/daten/'
alle={}
proben=[]
for jz in (1960,1970,1980,1990,2000,2010,2020):
    L=json.load(open(B+'%d.json'%jz))['lieder']
    n=6 if jz!=2020 else 4
    proben += [(jz,x) for x in random.sample(L,n)]
out=[]
for jz,d in proben:
    out.append(d)
    print('====',jz,d['id'],'|',d['t'],'|',d['a'],'|',d['j'],d['jj'],'si=',d['si'],'cov=',d['cov'])
    print('  c:',json.dumps(d['c'],ensure_ascii=False))
    print('  e:',json.dumps(d['e'],ensure_ascii=False),' alb:',d.get('alb'),' vo:',d.get('vo'))
    for k in d['k']:
        print('  k%d:'%k['s'],k['u'],'|',(k.get('h') or '')[:160])
    print('  v:',d['v'])
json.dump(out,open('hits-pruef/stichprobe.json','w'),ensure_ascii=False,indent=0)
print(len(out))
