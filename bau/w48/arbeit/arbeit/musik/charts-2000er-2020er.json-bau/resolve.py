import json,re,sys,os
sys.path.insert(0,'.'); import wtparse as W
# resolve.py -> roh.json (je Lied: basis, de-Infobox, en-Infobox) + kand_treffer.json
L=json.load(open('lieder_basis_v1.json'))
def lade(*fs):
    D={}
    for f in fs:
        if os.path.exists(f): D.update(json.load(open(f)))
    for k,v in list(D.items()):
        if v and v.get('titel') and v['titel'] not in D: D[v['titel']]=v
    return D
DE=lade('de_kand.json','de_art.json','de_erg.json'); EN=lade('en_art.json','en_erg.json')
de_t=json.load(open('de_titel_je_lied.json')); en_t=json.load(open('en_titel_je_lied.json'))
kd=json.load(open('kand_de.json')); ke=json.load(open('kand_en.json'))
MAN_T=json.load(open('titel_manuell.json')) if os.path.exists('titel_manuell.json') else {}
def artmatch(a_ours, a_box):
    a_ours=a_ours.replace('P!nk','Pink').replace('Ke$ha','Kesha'); a_box=(a_box or '').replace('P!nk','Pink')
    a_ours=re.split(r'\s+(?:feat\.|featuring|ft\.|vs\.|with|x|presents)\s+',a_ours)[0]
    t=[x for x in W.norm(a_ours).split() if x not in ('the','feat','and','vs','with','und','x') and len(x)>1]
    b=W.norm(a_box)
    if not b: return False
    if W.norm(a_ours).replace(' ','')[:4] and W.norm(a_ours).replace(' ','')[:4] in b.replace(' ',''): return True
    return any(x in b.split() or (len(x)>3 and x in b) for x in t[:2])
def chart_jahr(l):
    if l.get('nr1_ab'): return int(l['nr1_ab'][:4])
    if l.get('jahrescharts'): return l['jahrescharts'][0]['jahr']
def hat_box(p, interp, lang):
    if not p or p.get('fehlt') or not p.get('wikitext'): return False
    nm='Infobox Song|Infobox Single' if lang=='de' else 'Infobox song|Infobox single'
    for s,b in W.find_templates(p['wikitext'],nm):
        n,named,pos=W.split_params(b)
        if artmatch(interp, (named.get('interpret') or named.get('musiker','')) if lang=='de' else named.get('artist','')): return True
    return False
treffer={}
for l in L:
    nr=str(l['nr'])
    if nr in kd and nr not in de_t:
        for c in kd[nr]:
            if hat_box(DE.get(c), l['interpret'], 'de'): de_t[nr]=DE[c]['titel']; treffer['de'+nr]=c; break
    if nr not in en_t and nr in de_t and DE.get(de_t[nr],{}).get('ll'): en_t[nr]=DE[de_t[nr]]['ll']
    if nr in ke and (nr not in en_t or not hat_box(EN.get(en_t[nr]), l['interpret'],'en')):
        for c in ke[nr]:
            if hat_box(EN.get(c), l['interpret'], 'en'): en_t[nr]=EN[c]['titel']; treffer['en'+nr]=c; break
for k,v in MAN_T.items():
    if v.get('de'): de_t[k]=v['de']
    if v.get('en'): en_t[k]=v['en']
json.dump(treffer,open('kand_treffer.json','w'),ensure_ascii=False,indent=0)
def de_info(nr, l):
    t=de_t.get(nr); p=DE.get(t) if t else None
    if not p or p.get('fehlt') or not p.get('wikitext'): return None
    wt=p['wikitext']; r={'titel':p['titel'],'url':p['url']}
    boxes=[]
    for s,b in W.find_templates(wt,'Infobox Song|Infobox Single'):
        n,named,pos=W.split_params(b); boxes.append(named)
    box=None; y=chart_jahr(l)
    for nb in boxes:
        if artmatch(l['interpret'], nb.get('interpret') or nb.get('musiker','')):
            ry=W.year(W.plain(nb.get('veröffentlichung','')))
            if box is None or (y and ry and ry>=y-3): box=nb
            if y and ry and ry>=y-3: break
    if box:
        r['box']={k:W.plain(box.get(k,'')) for k in ('interpret','veröffentlichung','album','label','autor','musik','text')}
        if not r['box']['interpret']: r['box']['interpret']=W.plain(box.get('musiker',''))
        r['box']['album_link']=W.first_link(box.get('album',''))
    else:
        r['box_andere']=[W.plain(nb.get('interpret','')) for nb in boxes]
    charts=[]
    for s,b in W.find_templates(wt,'Charts'):
        n,named,pos=W.split_params(b)
        if not pos or pos[0].strip() not in ('DEU-S','DEU'): continue
        nums=[x for x in pos[1:] if re.match(r'^\d+$',x.strip())]
        hs=re.findall(r'\n=+\s*([^=\n]+?)\s*=+',wt[:s])
        charts.append({'jahr':named.get('jahr'),'nums':[int(x) for x in nums],'ctx':W.plain(wt[max(0,s-1500):s])[-200:],'sec':' / '.join(hs[-2:])})
    r['charts']=charts
    m=re.search(r"^'''.*?(?:\n|$)",wt,re.M); r['einleitung']=W.plain(m.group(0))[:600] if m else ''
    return r
def en_info(nr, l):
    t=en_t.get(nr); p=EN.get(t) if t else None
    if not p or p.get('fehlt') or not p.get('wikitext'): return None
    wt=p['wikitext']; r={'titel':p['titel'],'url':p['url']}
    best=None; others=[]; cand=[]; y=chart_jahr(l)
    for s,b in W.find_templates(wt,'Infobox song|Infobox single'):
        n,named,pos=W.split_params(b)
        a=W.plain(named.get('artist','')); others.append(a)
        if artmatch(l['interpret'], a): cand.append((s,named,b))
    for c in cand:
        ry=W.year(W.plain(c[1].get('released','')))
        if y and ry and abs(ry-y)<=1: best=c; break
    if best is None:
        for c in cand:
            ry=W.year(W.plain(c[1].get('released','')))
            if y and ry and ry>=y-3: best=c; break
    if best is None and cand: best=cand[0]
    if best is not None and y:
        ry=W.year(W.plain(best[1].get('released','')))
        r['jahr_abweichung']= (ry is not None and ry < y-3)
    if best:
        s,named,b=best
        r['box']={k:W.plain(named.get(k,'')) for k in ('type','artist','album','ep','released','label','b-side','writer','recorded')}
        r['box']['album_link']=W.first_link(named.get('album','')) or W.first_link(named.get('ep',''))
        r['box']['album_roh']=W.strip_refs(named.get('album',''))[:200]
        r['youtube']=re.findall(r'\{\{\s*YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})',b)
    else:
        r['box_andere']=others
    ger=[]
    starts=sorted(s0 for s0,b0 in W.find_templates(wt,'Infobox song|Infobox single'))
    if best is not None:
        a0=best[0]; nxt=[x for x in starts if x>a0]; e0=nxt[0] if nxt else len(wt)
        for m in re.finditer(r'\{\{\s*[Ss]ingle ?chart\s*\|\s*(?:Germany|Germany2)\s*\|\s*(\d+)',wt):
            if len(starts)<=1 or a0<=m.start()<e0: ger.append(int(m.group(1)))
    r['de_peak_en']=ger
    return r
roh={}
for l in L:
    nr=str(l['nr']); roh[nr]={'basis':l,'de':de_info(nr,l),'en':en_info(nr,l)}
json.dump(roh,open('roh.json','w'),ensure_ascii=False,indent=1)
print('Lieder',len(roh),'de-Box',sum(1 for v in roh.values() if v['de'] and v['de'].get('box')),'en-Box',sum(1 for v in roh.values() if v['en'] and v['en'].get('box')),
      'gar nichts',sum(1 for v in roh.values() if not ((v['de'] and v['de'].get('box')) or (v['en'] and v['en'].get('box')))))
with open('ohne_box.txt','w') as f:
    for k,v in roh.items():
        if not ((v['de'] and v['de'].get('box')) or (v['en'] and v['en'].get('box'))):
            f.write(f"{k}\t{v['basis']['titel']}\t{v['basis']['interpret']}\tde:{v['de'] and (v['de']['titel'],v['de'].get('box_andere'))}\ten:{v['en'] and (v['en']['titel'],v['en'].get('box_andere'))}\n")
