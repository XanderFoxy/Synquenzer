import json,re,sys
# kandidaten.py lang -> kand_<lang>.txt (Titelvarianten für fehlende Artikel)
lang=sys.argv[1]
L=json.load(open('lieder_basis.json'))
such=json.load(open('such_de.json')) if lang=='de' else {}
def base(t):
    t=t.replace("'", '’') if lang=='de' else t.replace('’',"'")
    return re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Version)[^)]*)\)','',t).strip()
def artist_short(a):
    a=re.split(r'\s+(?:feat\.|featuring|&|und|vs\.|with|/|,)\s+',a)[0]
    return a.replace("'", '’') if lang=='de' else a.replace('’',"'")
out={}
for l in L:
    k=str(l['nr'])
    t=base(l['titel']); a=artist_short(l['interpret'])
    if lang=='de':
        if l['de_link'] or such.get(k): continue
        c=[t, f'{t} (Lied)', f'{t} ({a}-Lied)'.replace(' ','-',0), f'{t} ({a.replace(" ","-")}-Lied)', f'{t} (Song)']
    else:
        c=[t, f'{t} (song)', f'{t} ({a} song)', f'{t} (single)']
    out[k]=list(dict.fromkeys(c))
json.dump(out,open(f'kand_{lang}.json','w'),ensure_ascii=False,indent=0)
open(f'kand_{lang}.txt','w').write('\n'.join(sorted(set(x for v in out.values() for x in v))))
print(len(out), sum(len(v) for v in out.values()))
