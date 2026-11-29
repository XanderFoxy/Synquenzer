import sys,re,json,hashlib,os
d=sys.argv[1]; s=open(os.path.join(d,'sw.js')).read()
D=json.loads(re.search(r'/\*DATEIEN\*/(.*?)/\*ENDE\*/',s,re.S).group(1)); P=json.loads(re.search(r'/\*PRUEF\*/(.*?)/\*ENDE\*/',s,re.S).group(1))
V=re.search(r"const V = '([^']+)'",s).group(1)
bad=[]
for f in D:
    p=os.path.join(d,'index.html' if f=='./' else f[2:])
    if not os.path.exists(p): bad.append(f+' FEHLT'); continue
    h=hashlib.sha256(open(p,'rb').read()).hexdigest()[:16]
    if h!=P.get(f): bad.append(f)
# Dateien, die nicht in der Liste stehen
alle=[]
for r,_,fs in os.walk(d):
    for x in fs:
        rel='./'+os.path.relpath(os.path.join(r,x),d)
        if rel not in D and rel!='./sw.js': alle.append(rel)
kv=re.search(r"VERSION\s*=\s*'([^']+)'",open(os.path.join(d,'kern.js')).read())
print(d.split('/')[-1], 'V',V,'kern',kv.group(1) if kv else None,'liste',len(D),'falsch',bad,'nicht gelistet',alle[:10])
