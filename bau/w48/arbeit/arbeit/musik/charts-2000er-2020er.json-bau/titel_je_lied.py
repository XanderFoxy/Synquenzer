import json,re,glob,sys
sys.path.insert(0,'.'); import wtparse as W
# titel_je_lied.py -> de_titel_je_lied.json, en_titel_je_lied.json, kand_de.json/.txt, kand_en.json/.txt
L=json.load(open('lieder_basis_v1.json')); DE=json.load(open('de_art.json'))
idx={}
for fn in sorted(glob.glob('listen_en/en_nr1_*.txt')):
    y=int(re.search(r'(\d{4})',fn).group(1)); wt=open(fn).read()
    for m in re.finditer(r'"\s*\[\[([^\]|]+)(?:\|([^\]]+))?\]\]\s*"',wt):
        link=m.group(1).strip(); shown=(m.group(2) or link).strip()
        rest=wt[m.end():m.end()+400].split('||'); art=W.plain(rest[1]) if len(rest)>1 else ''
        for k in {W.norm(shown),W.norm(re.sub(r'\(.*?\)','',link))}: idx.setdefault(k,[]).append((link,art,y))
def artmatch(a,b):
    t=[x for x in W.norm(a).split() if x not in ('the','feat','and','vs','with','und') and len(x)>1]
    b=W.norm(b); 
    if not b: return False
    if W.norm(a).replace(' ','')[:4] in b.replace(' ',''): return True
    return any(x in b.split() or (len(x)>3 and x in b) for x in t[:2])
de_t={}; en_t={}; kd={}; ke={}
def base(t): return re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Version|Song)[^)]*)\)','',t).strip()
def ashort(a): return re.split(r'\s+(?:feat\.|featuring|&|und|vs\.|with|x|/|,)\s+|,\s*',a)[0].strip()
for l in L:
    nr=str(l['nr']); t=base(l['titel']); a=ashort(l['interpret'])
    p=DE.get(l['de_link']) if l['de_link'] else None
    if p and not p['fehlt']:
        de_t[nr]=l['de_link']
        if p.get('ll'): en_t[nr]=p['ll']
    if nr not in en_t:
        for link,art,y in idx.get(W.norm(l['titel']),[])+idx.get(W.norm(t),[]):
            if artmatch(l['interpret'],art) or artmatch(art,l['interpret']): en_t[nr]=link; break
    if nr not in de_t:
        tde=t.replace("'",'’')
        kd[nr]=list(dict.fromkeys([tde,f'{tde} (Lied)',f'{tde} ({a.replace(" ","-")}-Lied)',f'{tde} (Song)']))
    if nr not in en_t:
        ten=t.replace('’',"'"); aen=a.replace('’',"'")
        ke[nr]=list(dict.fromkeys([ten,f'{ten} (song)',f'{ten} ({aen} song)']))
json.dump(de_t,open('de_titel_je_lied.json','w'),ensure_ascii=False,indent=0)
json.dump(en_t,open('en_titel_je_lied.json','w'),ensure_ascii=False,indent=0)
json.dump(kd,open('kand_de.json','w'),ensure_ascii=False,indent=0); json.dump(ke,open('kand_en.json','w'),ensure_ascii=False,indent=0)
open('kand_de.txt','w').write('\n'.join(sorted(set(x for v in kd.values() for x in v))))
open('kand_en.txt','w').write('\n'.join(sorted(set(x for v in ke.values() for x in v)|set(en_t.values()))))
print('de',len(de_t),'en',len(en_t),'kand_de',len(kd),'kand_en',len(ke))
