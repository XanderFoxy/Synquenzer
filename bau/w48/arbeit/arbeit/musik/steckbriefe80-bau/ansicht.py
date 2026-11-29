import json,sys,re
d=json.load(open('en_info.json')); h=json.load(open('daten_hits.json')); acts=[x['name'] for x in json.load(open('interpreten.json'))]
a,b=int(sys.argv[1]),int(sys.argv[2])
for i,k in enumerate(acts[a:b],a):
    e=d[k]; hs=h[k]
    hit='; '.join(f"{x['titel']} {x['jahr']} {x['land']}{x['platz']}" for x in hs[:3])
    intro=re.sub(r'\s+',' ',e['intro'])[:260]
    print(f"#{i} {k} | {e['origin']} | {e['years']} | {','.join(e['genre'][:4])} | {e['background']} | GER:{e['ger'][:3]} | D:{hit}\n   {intro}")
