import json,re,sys
sys.path.insert(0,'.'); import wtparse as W
# disko_manuell.py -> manuell_disko.json (Overrides für Lieder ohne Infobox, belegt durch de.wikipedia-Diskografien)
E=json.load(open('disko_eintraege.json'))
L={str(l['nr']):l for l in json.load(open('lieder_basis_v1.json'))}
nrs=[z.split('\t')[0] for z in open('ohne_box.txt')]
MON={'januar':1,'februar':2,'märz':3,'april':4,'mai':5,'juni':6,'juli':7,'august':8,'september':9,'oktober':10,'november':11,'dezember':12}
def tn(s): return W.norm(re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Edit|Version)[^)]*)\)','',s))
def art_ok(e,interp):
    toks=[x for x in W.norm(interp).split() if len(x)>=2 and x not in ('feat','the','und','and')]
    hay=W.norm(e['seite']+' '+e['anm'])
    return any(t in hay for t in toks)
def sec_rank(s):
    s=s.lower()
    if any(x in s for x in ('kompil','sampler','album','alben','ep','mixtape','soundtrack')) and 'single' not in s: return 3
    if 'single' in s or 'leadmusik' in s or 'gastmusik' in s: return 0
    return 1
def alb_typ(page, album):
    for e in E:
        if e['seite']==page and W.norm(e['titel'])==W.norm(album) and sec_rank(e['abschnitt'])==3:
            m=re.search(r'Erstveröffentlichung:\s*(?:(\d{1,2})\.\s*([A-Za-zä]+)\s+)?(\d{4})',e['anm'])
            d=f"{int(m.group(3))}-{MON[m.group(2).lower()]:02d}-{int(m.group(1)):02d}" if m and m.group(1) and MON.get(m.group(2).lower()) else None
            lab=re.sub(r'\s*\(.*?\)\s*$','',e.get('erg') or '').strip() or None
            return e['abschnitt'], e['jahr'], d, lab
    return None, None, None, None
OUT={}; rep=[]
for n in nrs:
    l=L[n]; t=tn(l['titel']); y=int(l['nr1_ab'][:4]) if l['nr1_ab'] else l['jahrescharts'][0]['jahr']
    c=[e for e in E if tn(e['titel'])==t and art_ok(e,l['interpret'])]
    if not c: continue
    c.sort(key=lambda e:(sec_rank(e['abschnitt']), 0 if (e['pos_de'] or '').startswith('1') and l['nr1_ab'] else 1, abs((e['jahr'] or 0)-y)))
    e=c[0]
    if sec_rank(e['abschnitt'])==3: continue
    m=re.search(r'Erstveröffentlichung:\s*(?:(\d{1,2})\.\s*([A-Za-zä]+)\s+)?(\d{4})',e['anm'])
    datum=None; jahr=e['jahr']
    if m:
        jahr=int(m.group(3))
        if m.group(1) and MON.get(m.group(2).lower()): datum=f"{jahr}-{MON[m.group(2).lower()]:02d}-{int(m.group(1)):02d}"
    alb=e['album'] if e['album'] not in ('','–','-','—') else None
    M={'erstveroeffentlichung':{'art':'Single','titel':e['titel'],'jahr':jahr,'label':None,'datum':datum},'geprueft':True,'quellen':[e['url']]}
    if alb:
        sec,aj,ad,al=alb_typ(e['seite'],alb)
        oa={'titel':alb,'jahr':aj}
        if sec: oa['typ']=sec
        if al: oa['label']=al
        if (ad and datum and ad<datum) or (aj and not ad and aj<jahr):
            if not (sec and any(x in sec.lower() for x in ('kompil','sampler'))):
                M['erstveroeffentlichung']={'art':'EP' if sec and 'EP' in sec else 'Album','titel':alb,'jahr':aj,'label':al,'datum':ad}
                M['single_spaeter']={'jahr':jahr,'datum':datum}
        if sec and any(x in sec.lower() for x in ('kompil','sampler')): M['album_ist_compilation']=True
        M['original_album']=oa
    else: M['original_album']=None
    pd=re.match(r'(\d+)',e['pos_de'] or ''); wd=re.match(r'(\d+)',e['wo_de'] or '')
    ch={}
    if pd and not l['nr1_ab'] and int(pd.group(1))<=10: ch['platz']=int(pd.group(1))
    if wd: ch['wochen']=int(wd.group(1))
    if ch: M['chart']=ch
    orig=re.search(r'Original:\s*([^/;]+)',e['anm'])
    if orig: M['vorlage']=orig.group(1).strip()
    M['beleg']=f"de.wikipedia {e['seite']} ({e['abschnitt']})"
    OUT[n]=M; rep.append(f"{n} {l['titel']} | {l['interpret']} -> {e['seite']} [{e['abschnitt']}] {jahr} {datum} alb={alb} {M.get('original_album')} ch={ch} vorlage={M.get('vorlage')}")
json.dump(OUT,open('manuell_disko.json','w'),ensure_ascii=False,indent=1)
print(len(OUT)); print('\n'.join(rep))
print('ohne:',[ (n,L[n]['titel']) for n in nrs if n not in OUT])
