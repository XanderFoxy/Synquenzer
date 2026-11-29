import json,glob,re,sys
sys.path.insert(0,'.')
from infobox import en_info,finde_vorlage
EN={}
for p in sorted(glob.glob('art/en*.json')): EN.update(json.load(open(p)))
b={x['nr']:x for x in json.load(open('lieder_basis.json'))}
raten=json.load(open('listen/raten.json'))
hand=json.load(open('hand_artikel.json')) if __import__('os').path.exists('hand_artikel.json') else {}
def w(s): return set(re.findall(r'[a-z0-9äöü]{3,}',s.lower().replace('’',"'")))
gef=0; fehl=[]
for nr,kand in raten:
    x=b[nr]; key=x['titel']+'|'+x['interpret']
    if key in hand: continue
    for k in kand:
        a=EN.get(k)
        if not a or a.get('fehlt') or not a.get('wikitext'): continue
        i=en_info(a['wikitext'])
        if not i: continue
        if w(i.get('artist',''))&w(x['interpret']):
            hand[key]={'en':k,'auto':True}; gef+=1; break
    else: fehl.append((nr,x['jahr'],x['titel'],x['interpret']))
json.dump(hand,open('hand_artikel.json','w'),ensure_ascii=False,indent=0)
print('gefunden',gef,'fehlt',len(fehl)); 
for f in fehl: print(f)
