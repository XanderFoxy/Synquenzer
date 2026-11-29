import json,re,glob,sys
sys.path.insert(0,'.'); import wtparse as W
# parse_en_listen.py -> en_nr1_links.json {norm(titel): [en_link, artist_plain, jahr]}
out={}
for fn in sorted(glob.glob('listen_en/en_nr1_*.txt')):
    y=int(re.search(r'(\d{4})',fn).group(1)); wt=open(fn).read()
    for m in re.finditer(r'"\s*\[\[([^\]|]+)(?:\|([^\]]+))?\]\]\s*"',wt):
        link=m.group(1).strip(); shown=(m.group(2) or link).strip()
        rest=wt[m.end():m.end()+400].split('||')
        art=W.plain(rest[1]) if len(rest)>1 else ''
        k=W.norm(shown)
        out.setdefault(k,[link,art,y])
        out.setdefault(W.norm(re.sub(r'\(.*?\)','',link)),[link,art,y])
json.dump(out,open('en_nr1_links.json','w'),ensure_ascii=False,indent=0)
print(len(out))
L=json.load(open('lieder_basis_v1.json'))
tr={}; fehl=[]
for l in L:
    k=W.norm(l['titel'])
    if k in out: tr[str(l['nr'])]=out[k][0]
    elif l['nr1_ab']: fehl.append((l['nr'],l['titel'],l['interpret']))
json.dump(tr,open('en_titel_aus_listen.json','w'),ensure_ascii=False,indent=0)
print('treffer',len(tr),'nr1 ohne',len(fehl)); print(fehl[:60])
