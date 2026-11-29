import json,re,sys,os
sys.path.insert(0,'.'); import wtparse as W
# disko_parse.py -> disko_eintraege.json (alle Charteintrag-Zeilen aus Diskografie-/Künstlerseiten), disko_treffer.json (je Lied ohne Infobox)
D=json.load(open('disko_de.json'))
if os.path.exists('disko_de2.json'): D.update(json.load(open('disko_de2.json')))
E=[]
for k,p in D.items():
    if p['fehlt'] or not p['wikitext']: continue
    wt=p['wikitext']
    # Abschnitt merken (Singles/Gastbeiträge/Alben)
    for s,b in W.find_templates(wt,'Charteintrag'):
        n,named,pos=W.split_params(b)
        sec=re.findall(r'\n=+\s*([^=\n]+?)\s*=+',wt[:s]); sec=sec[-1] if sec else ''
        jahr=named.get('jahr','')
        idx=set(re.sub(r'^titel','',x) for x in named if x.startswith('titel'))
        for i in idx:
            t=named.get('titel'+i,'')
            E.append({'seite':p['titel'],'url':p['url'],'abschnitt':sec,'jahr':W.year(jahr),'titel':W.plain(t),'titel_link':W.first_link(t),'album':W.plain(named.get('album'+i,'')),
                      'pos_de':named.get('pos_de'+i),'wo_de':named.get('wo_de'+i),'anm':W.plain(named.get('anmerkung'+i,'')),'erg':W.plain(named.get('titelerg'+i,''))})
json.dump(E,open('disko_eintraege.json','w'),ensure_ascii=False,indent=0)
print('Einträge',len(E))
L={str(l['nr']):l for l in json.load(open('lieder_basis_v1.json'))}
nrs=[z.split('\t')[0] for z in open('ohne_box.txt')]
def tn(s): return W.norm(re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Edit|Version)[^)]*)\)','',s))
res={}
for n in nrs:
    l=L[n]; t=tn(l['titel']); y=int(l['nr1_ab'][:4]) if l['nr1_ab'] else l['jahrescharts'][0]['jahr']
    c=[e for e in E if tn(e['titel'])==t and e['jahr'] and abs(e['jahr']-y)<=2]
    if not c: c=[e for e in E if tn(e['titel'])==t]
    # Single-Abschnitt bevorzugen, Platz-DE vorhanden bevorzugen
    c.sort(key=lambda e:(0 if 'album' not in e['abschnitt'].lower() else 1, 0 if e['pos_de'] else 1, abs((e['jahr'] or 0)-y)))
    res[n]={'titel':l['titel'],'interpret':l['interpret'],'jahr':y,'treffer':c[:3]}
json.dump(res,open('disko_treffer.json','w'),ensure_ascii=False,indent=1)
ok=[n for n in res if res[n]['treffer']]
print('mit Treffer',len(ok),'ohne',[(n,res[n]['titel'],res[n]['interpret']) for n in res if not res[n]['treffer']])
