import json,re,sys
sys.path.insert(0,'.'); import wtparse as W
L=json.load(open('lieder_basis.json')); E=json.load(open('ergaenzungen.json'))
DE={**json.load(open('de_kand.json')),**json.load(open('de_art.json'))}
for _k,_v in list(DE.items()):
    if _v.get('titel') and _v['titel'] not in DE: DE[_v['titel']]=_v
EN={**json.load(open('en_kand.json')),**json.load(open('en_art.json'))}
for _k,_v in list(EN.items()):
    if _v.get('titel') and _v['titel'] not in EN: EN[_v['titel']]=_v
de_t=json.load(open('de_titel_je_lied.json')); en_t=json.load(open('en_titel_je_lied.json'))
en_t.update(json.load(open('en_kand_treffer.json')))
en_t.update({'116':"Gypsy Woman (She's Homeless)",'185':'Immortality (Celine Dion song)','191':'Cose della vita','122':'Abba-esque','146':'Open Sesame (Leila K song)','112':'Senza una donna'})
de_t.update({'191':'Cose della vita','197':'MfG – Mit freundlichen Grüßen','103':'In Private','157':'Have You Ever Really Loved a Woman?'})
de_t.update({'8':'Beinhart (Lied)','54':'Spaceman (Lied)'}); en_t.update({'54':'Spaceman (Babylon Zoo song)','73':'Candle in the Wind 1997'})
for e in E:
    de_t[str(e['nr'])]=e['de']; en_t[str(e['nr'])]=e['en']
def artmatch(a_ours, a_box):
    t=[x for x in W.norm(a_ours).split() if x not in ('the','feat','and','vs','with','und') and len(x)>1]
    b=W.norm(a_box)
    if not b: return False
    if W.norm(a_ours).replace(' ','')[:4] and W.norm(a_ours).replace(' ','')[:4] in b.replace(' ',''): return True
    return any(x in b.split() or (len(x)>3 and x in b) for x in t[:2])
def chart_jahr(l):
    if l.get('nr1_ab'): return int(l['nr1_ab'][:4])
    if l.get('jahrescharts'): return l['jahrescharts'][0]['jahr']
    return l.get('jahr')
def de_info(nr, l):
    t=de_t.get(nr); p=DE.get(t) if t else None
    if not p or p.get('fehlt') or not p.get('wikitext'): return None
    wt=p['wikitext']; r={'titel':p['titel'],'url':p['url']}
    boxes=[]
    for s,b in W.find_templates(wt,'Infobox Song|Infobox Single'):
        n,named,pos=W.split_params(b); boxes.append(named)
    box=None
    y=chart_jahr(l)
    for nb in boxes:
        if artmatch(l['interpret'], nb.get('interpret','')):
            ry=W.year(W.plain(nb.get('veröffentlichung','')))
            if box is None or (y and ry and ry>=y-3): box=nb
            if y and ry and ry>=y-3: break
    if box:
        r['box']={k:W.plain(box.get(k,'')) for k in ('interpret','veröffentlichung','album','label','autor','musik','text')}
        r['box']['album_link']=W.first_link(box.get('album',''))
    else:
        r['box_andere']=[W.plain(nb.get('interpret','')) for nb in boxes]
    # Chartzeilen DE
    charts=[]
    for s,b in W.find_templates(wt,'Charts'):
        n,named,pos=W.split_params(b)
        if not pos or pos[0].strip() not in ('DEU-S','DEU'): continue
        nums=[x for x in pos[1:] if re.match(r'^\d+$',x.strip())]
        charts.append({'jahr':named.get('jahr'),'nums':[int(x) for x in nums],'ctx':W.plain(wt[max(0,s-1500):s])[-200:]})
    r['charts']=charts
    return r
def en_info(nr, l):
    t=en_t.get(nr); p=EN.get(t) if t else None
    if not p or p.get('fehlt') or not p.get('wikitext'): return None
    wt=p['wikitext']; r={'titel':p['titel'],'url':p['url']}
    best=None; others=[]; cand=[]
    y=chart_jahr(l)
    for s,b in W.find_templates(wt,'Infobox song|Infobox single'):
        n,named,pos=W.split_params(b)
        a=W.plain(named.get('artist',''))
        others.append(a)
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
        yt=re.findall(r'\{\{\s*YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})',b)
        r['youtube']=yt
    else:
        r['box_andere']=others
    ger=[]
    starts=sorted(s0 for s0,b0 in W.find_templates(wt,'Infobox song|Infobox single'))
    if best is not None:
        a0=best[0]; nxt=[x for x in starts if x>a0]; e0=nxt[0] if nxt else len(wt)
        # Charttabellen stehen meist nach der Infobox des Abschnitts; bei nur einer Infobox gilt der ganze Artikel
        for m in re.finditer(r'\{\{\s*[Ss]ingle ?chart\s*\|\s*(?:Germany|Germany2)\s*\|\s*(\d+)',wt):
            if len(starts)<=1 or a0<=m.start()<e0: ger.append(int(m.group(1)))
    r['de_peak_en']=ger
    return r
roh={}
alle=[dict(l, gruppe='de') for l in L]+[dict(nr=e['nr'],titel=e['titel'],interpret=e['interpret'],gruppe=e['gruppe'],jahr=e['jahr'],land=e.get('land','DE'),nr1_ab=None,wochen_nr1=0,jahrescharts=[],de_link=e['de']) for e in E]
for l in alle:
    nr=str(l['nr'])
    roh[nr]={'basis':l,'de':de_info(nr,l),'en':en_info(nr,l)}
json.dump(roh,open('roh.json','w'),ensure_ascii=False,indent=1)
n=len(roh)
print('Lieder',n,'de-Box',sum(1 for v in roh.values() if v['de'] and v['de'].get('box')),'en-Box',sum(1 for v in roh.values() if v['en'] and v['en'].get('box')),
      'gar nichts',sum(1 for v in roh.values() if not ((v['de'] and v['de'].get('box')) or (v['en'] and v['en'].get('box')))))
for k,v in roh.items():
    if not ((v['de'] and v['de'].get('box')) or (v['en'] and v['en'].get('box'))):
        print(' kein Box:',k,v['basis']['titel'],'|',v['basis']['interpret'],'| de:',v['de'] and (v['de']['titel'],v['de'].get('box_andere')),'| en:',v['en'] and (v['en']['titel'],v['en'].get('box_andere')))
