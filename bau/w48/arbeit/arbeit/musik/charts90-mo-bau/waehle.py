# waehle.py: je Lied passenden Artikel + passende Infobox (Fassung des Hit-Interpreten) wählen -> wahl.json
import json,re,os,glob
from wtparse import find_templates, split_params, plain, first_link, year, norm, strip_refs
L=json.load(open('kopie/lieder_basis.json'))
de=json.load(open('kopie/de_art.json')); en=json.load(open('kopie/en_art.json'))
for f in sorted(glob.glob('art/de_*.json')): de.update(json.load(open(f)))
for f in sorted(glob.glob('art/en_*.json')): en.update(json.load(open(f)))
# Fremd-Zwischenstände (nur lesen), falls vorhanden
for f in ['kopie/de_kand.json']+sorted(glob.glob('art/de_*.json')):
    if os.path.exists(f): de.update(json.load(open(f)))
for f in ['kopie/en_kand.json']:
    if os.path.exists(f): en.update(json.load(open(f)))
EXTRA=[l.rstrip('\n').split('|') for l in open('ergaenzung_uk_us.txt',encoding='utf-8') if l.strip() and not l.startswith('#')]
STOP={'the','feat','featuring','and','und','with','vs','a','de','la','los','del','mc','dr','mr'}
def toks(s): return set(w for w in norm((s or '').replace('(',' ').replace(')',' ')).split() if w not in STOP and len(w)>1)
def artist_ok(box_artist, interpret):
    ca=norm(box_artist or '').replace(' ',''); cb=norm(interpret or '').replace(' ','')
    if len(ca)>=3 and len(cb)>=3 and (ca in cb or cb in ca): return 1
    a=toks(box_artist.replace('’',"'")); b=toks(interpret.replace('’',"'"))
    if not a or not b: return 0
    return len(a&b)/min(len(a),len(b))
def title_ok(name, titel):
    n=norm(name); t=norm(titel)
    if not n or not t: return 0
    if n==t: return 1
    k,g=(n,t) if len(n)<=len(t) else (t,n)
    if len(k)>=8 and len(k)>=0.6*len(g) and (g.startswith(k) or k in g): return 0.7
    return 0
def boxes(wt, typ):
    out=[]
    pat = r'Infobox (?:song|single)' if typ=='en' else r'Infobox (?:Song|Single)'
    for s,b in find_templates(wt, pat):
        h,n,p=split_params(b)
        if typ=='en':
            yt=re.findall(r'YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})', n.get('misc',''))
            ml=re.search(r'\[\[([^|\]]*)(?:\|([^\]]*))?\]\]', n.get('album',''))
            out.append(dict(pos=s,yt_box=yt[0] if yt else None,album_text=re.sub(r"''+","",(ml.group(2) or ml.group(1))).strip() if ml else None,name=plain(n.get('name','')),artist=plain(n.get('artist','')),album=plain(n.get('album','')),album_link=first_link(n.get('album','')),
                released=plain(n.get('released','')),label=plain(n.get('label','')),typ=plain(n.get('type','')),bseite=plain(n.get('b-side',''))))
        else:
            out.append(dict(pos=s,name=plain(n.get('titel','') or n.get('name','')),artist=plain(n.get('interpret','') or n.get('künstler','')),album=plain(n.get('album','')),album_link=first_link(n.get('album','')),
                released=plain(n.get('veröffentlichung','')),label=plain(n.get('label','')),typ=plain(n.get('typ','') or n.get('art',''))))
    return out
def yt_ids(wt, interpret):
    res=[]
    for m in re.finditer(r'[^\n]*\{\{\s*YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})[^\n]*',wt):
        line=m.group(0); res.append((m.group(1), artist_ok(plain(line),interpret)>0, 'official' in line.lower() or 'offiziell' in line.lower()))
    return res
def de_charts(wt, interpret):
    out=[]
    for s,b in find_templates(wt, r'Charts'):
        h,n,p=split_params(b)
        if not p or p[0].strip()!='DEU-S': continue
        q=n.get('q',''); jahr='single-jahr' in q or 'jahr' in q.lower() and 'for-date' in q
        url=re.search(r'url=\s*(https?://[^\s|}]+)',q); tt=re.search(r'titel=([^|}]*)',q)
        vals=[x.strip() for x in p[1:]]
        jy=re.search(r'(19\d\d|20\d\d)', (tt.group(1) if tt else '') + ' ' + (url.group(1) if url else '')) if 'single-jahr' in q else None
        jj=n.get('jahr')
        out.append(dict(jahr=int(jj) if jj and jj.isdigit() else (int(jy.group(1)) if jy else None), platz=vals[0] if vals else None, wochen=vals[1] if len(vals)>1 else None, jahrescharts='single-jahr' in q, url=url.group(1) if url else None, titel=tt.group(1).strip() if tt else '', passt=artist_ok(tt.group(1),interpret) if tt else None))
    return out
def kandidaten(titel, interpret, ersten):
    c=[]
    for k in ersten:
        if k in en and en[k].get('wikitext'): c.append(('en',k))
    for k,v in en.items():
        if (k,v) and ('en',k) not in c and v.get('wikitext') and not v.get('fehlt'):
            if title_ok(v['titel'].split(' (')[0], titel)>=0.7 and (k in RATEN or k in KAND): c.append(('en',k))
    return c
KAND=set(json.load(open('kopie/en_kand.json')).keys()) if os.path.exists('kopie/en_kand.json') else set()
RATEN=set(json.load(open('art/en_raten.json')).keys()) if os.path.exists('art/en_raten.json') else set()
def waehle(titel, interpret, de_link, en_hint):
    r=dict(de=None,en=None,en_box=None,de_box=None,en_vorlage=None,yt=None,de_charts=[],de_url=None,en_url=None)
    if de_link:
        d=de.get(de_link.split('#')[0])
        if d and not d.get('fehlt') and d.get('wikitext'):
            r['de']=d['titel']; r['de_url']=d['url']
            bx=boxes(d['wikitext'],'de')
            best=max(bx,key=lambda b: artist_ok(b['artist'],interpret),default=None)
            if best and artist_ok(best['artist'],interpret)>0: r['de_box']=best
            elif best: r['de_vorlage']=best
            r['de_charts']=de_charts(d['wikitext'],interpret)
            if not en_hint and d.get('ll'): en_hint=[d['ll']]
    cand=kandidaten(titel, interpret, en_hint or [])
    best=None; bs=0; vorl=None
    for _,k in cand:
        e=en[k]
        for b in boxes(e['wikitext'],'en'):
            ta=toks(b['artist']); tb=toks(interpret); jac=len(ta&tb)/max(1,len(ta|tb))
            s=artist_ok(b['artist'],interpret)*2+title_ok(b['name'] or e['titel'].split(' (')[0],titel)+0.5*jac
            if artist_ok(b['artist'],interpret)>0 and s>bs: best=(k,b); bs=s
            if vorl is None: vorl=(k,b)
    if best:
        k,b=best; r['en']=en[k]['titel']; r['en_url']=en[k]['url']; r['en_box']=b
        bb=boxes(en[k]['wikitext'],'en')
        if bb and bb[0]['pos']!=b['pos'] and artist_ok(bb[0]['artist'],interpret)==0: r['ur_box']=bb[0]
        ids=yt_ids(en[k]['wikitext'],interpret)
        nb=len(boxes(en[k]['wikitext'],'en'))
        ok=[i for i in ids if i[1]] or ([i for i in ids if i[2]] if nb==1 else []) or (ids if nb==1 else [])
        r['yt']=b.get('yt_box') or (ok[0][0] if ok and nb==1 else None)
        wt=en[k]['wikitext']; nxt=[x['pos'] for x in bb if x['pos']>b['pos']]
        seg=wt[b['pos']:(nxt[0] if nxt else len(wt))]
        m=re.search(r'\{\{\s*single ?chart\s*\|\s*(?:Germany|Germany2)\s*\|\s*(\d+)',seg,re.I)
        r['en_de_platz']=int(m.group(1)) if m else None
    elif vorl:
        k,b=vorl; r['en']=en[k]['titel']; r['en_url']=en[k]['url']; r['en_vorlage']=b
    return r
DEJ=json.load(open('kopie/de_titel_je_lied.json')) if os.path.exists('kopie/de_titel_je_lied.json') else {}
DEK=json.load(open('kopie/de_kand_treffer.json')) if os.path.exists('kopie/de_kand_treffer.json') else {}
ENK=json.load(open('kopie/en_kand_treffer.json')) if os.path.exists('kopie/en_kand_treffer.json') else {}
ENJ=json.load(open('kopie/en_titel_je_lied.json')) if os.path.exists('kopie/en_titel_je_lied.json') else {}
HINT={22:['I Will Always Love You (Whitney Houston recording)','I Will Always Love You (Whitney Houston song)'],73:['Candle in the Wind 1997'],65:['Con te partirò','Time to Say Goodbye'],75:["It's Like That (Run–D.M.C. song)","It's Like That (Run-D.M.C. song)"],
      169:['Seven Days and One Week (song)','Seven Days and One Week'],122:['Abba-esque (EP)','Abba-esque','ABBA-esque'],127:['How Do You Do!'],168:['Captain Jack (Captain Jack song)','Captain Jack (song)'],188:['The Boy Is Mine (Brandy and Monica song)','The Boy Is Mine (song)']}
DEHINT={2:'Pump ab das Bier',197:'MfG – Mit freundlichen Grüßen',183:'Stand by Me (Lied)',105:'Herzilein (Lied)',107:'Ich hab’ geträumt von dir',8:'Beinhart (Lied)',113:'Ich bin der Martin, ne',194:'Sie sieht mich nicht',69:'Sonic Empire',75:'It’s Like That (Run-D.M.C.-Lied)',180:'Rescue Me (Bell-Book-&-Candle-Lied)'}
out=[]
for l in L:
    k=str(l['nr'])
    dl=l['de_link'] or DEJ.get(k) or DEK.get(k) or DEHINT.get(l['nr'])
    eh=HINT.get(l['nr'],[])+[x for x in [ENK.get(k),ENJ.get(k)] if x]
    w=waehle(l['titel'],l['interpret'],dl,eh or None); w['nr']=l['nr']; out.append(w)
for t,a,ch,y,ek in EXTRA:
    w=waehle(t,a,None,[ek]); w['nr']='X:'+t; out.append(w)
json.dump(out,open('wahl.json','w'),ensure_ascii=False,indent=1)
def kurz(b): return f"{b['artist'][:22]} | {b['released'][:18]} | {b['label'][:22]} | {b['album'][:34]} | {b['typ']}" if b else '-'
with open('wahl_kurz.txt','w') as f:
    for w,l in zip(out, L+[dict(titel=e[0],interpret=e[1]) for e in EXTRA]):
        f.write(f"{w['nr']} {l['titel'][:26]} / {l['interpret'][:18]} || EN[{(w['en'] or '-')[:28]}] {kurz(w['en_box'])} || VORL {kurz(w.get('en_vorlage'))[:40] if w.get('en_vorlage') else ''} || DE {kurz(w['de_box'])[:60]} || yt {w['yt']} || ch {[ (c['platz'],c['wochen'],c['passt']) for c in w['de_charts'] if not c['jahrescharts']][:3]}\n")
print(len(out), 'en_box', sum(1 for w in out if w['en_box']), 'de_box', sum(1 for w in out if w['de_box']), 'nichts', sum(1 for w in out if not w['en_box'] and not w['de_box']))
