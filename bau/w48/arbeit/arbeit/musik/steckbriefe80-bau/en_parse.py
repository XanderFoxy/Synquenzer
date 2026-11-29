# en_parse.py -> en_info.json: Infobox musical artist + GER-Spalten (Single-Tabellen) je Act
import json, os, re, sys
B=os.path.dirname(os.path.abspath(__file__)); M=os.path.join(B,'..')
sys.path.insert(0,os.path.join(M,'charts80-bau')); from infobox import finde_vorlage, felder, klar
sys.path.insert(0,B); import ger
en_t=json.load(open(os.path.join(B,'en_titel.json')))
art=json.load(open(os.path.join(B,'en_art.json')))
extra=json.load(open(os.path.join(B,'en_disko.json'))) if os.path.exists(os.path.join(B,'en_disko.json')) else {}
def genres(s):
    s=re.sub(r'<ref[^>]*/>','',s or ''); s=re.sub(r'<ref.*?</ref>','',s,flags=re.S); s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    g=[m.group(2) or m.group(1) for m in re.finditer(r'\[\[([^\]|]+)(?:\|([^\]]+))?\]\]',s)]
    if not g: g=[x.strip() for x in re.split(r'[,\n*]|\{\{|\}\}|\|',klar(s)) if x.strip() and x.strip().lower() not in ('hlist','flatlist','plainlist','ubl')]
    return [x.strip() for x in g if x.strip()][:6]
def zellen(zeile):
    # Wikitable-Zeile -> Zellen (mit rowspan)
    out=[]
    for teil in re.split(r'\n\s*[|!]|\|\||!!',zeile):
        teil=teil.strip()
        if not teil: continue
        rs=1; m=re.match(r'^([^|\[\]{}]*?(?:rowspan|colspan|style|scope|align|class)[^|\[\]{}]*?)\|(?!\|)(.*)$',teil,re.S)
        attr=''
        if m: attr,teil=m.group(1),m.group(2)
        r=re.search(r'rowspan\s*=\s*"?(\d+)',attr); c=re.search(r'colspan\s*=\s*"?(\d+)',attr)
        out.append({'t':teil.strip(),'rs':int(r.group(1)) if r else 1,'cs':int(c.group(1)) if c else 1})
    return out
def ger_singles(w):
    """Sucht Wikitables mit Spalte GER; gibt [(jahr,titel,platz)] zurück"""
    res=[]
    for tab in re.findall(r'\{\|.*?\n\|\}',w,flags=re.S):
        if not re.search(r'\bGER\b|Germany|West Germany',tab): continue
        rows=re.split(r'\n\|-[^\n]*',tab)
        # Kopf: Spalten zählen bis GER
        kopf=[]; daten=[]
        for r in rows:
            if re.search(r'^\s*!',r.strip('\n').split('\n')[0] if r.strip() else '',re.M) and not daten: kopf.append(r)
            else: daten.append(r)
        txt='\n'.join(kopf)
        if 'GER' not in txt and 'Germany' not in txt: continue
        # Spalten der zweiten Kopfzeile (Länder) ermitteln
        lz=None
        for k in kopf:
            if re.search(r'\bGER\b|Germany',k): lz=k
        land=[klar(c['t']) for c in zellen(lz)]
        land=[re.sub(r'\[.*?\]','',x).strip() for x in land]
        gi=None
        for i,x in enumerate(land):
            if re.search(r'\bGER\b|Germany',x): gi=i; break
        if gi is None: continue
        # Kopf-Zellen in erster Kopfzeile, die vor den Länderspalten stehen (rowspan>1): Jahr, Titel
        erste=zellen(kopf[0].split('\n',1)[1] if kopf[0].startswith('{|') else kopf[0]) if kopf else []
        vor=sum(1 for c in erste if c['rs']>1 and not re.search(r'peak|chart',c['t'],re.I))
        if lz==kopf[0] if kopf else False: vor=0
        hang={}; 
        for r in daten:
            cs=zellen(r)
            if not cs: continue
            # rowspans auffüllen
            zeile=[]; ci=0; k=0
            ges=[]
            pos=0
            cells=list(cs)
            while cells or pos in hang:
                if pos in hang:
                    v,n=hang[pos]; ges.append(v); 
                    if n-1>0: hang[pos]=(v,n-1)
                    else: del hang[pos]
                    pos+=1; continue
                c=cells.pop(0)
                for _ in range(c['cs']):
                    ges.append(c['t'])
                    if c['rs']>1: hang[pos]=(c['t'],c['rs']-1)
                    pos+=1
            if len(ges)<vor+gi+1: continue
            txt=[klar(x) for x in ges]
            jahr=None; titel=None
            for x in txt[:vor]:
                m=re.search(r'\b(19\d\d|20\d\d)\b',x)
                if m and not jahr: jahr=int(m.group(1))
                elif x and not titel and not re.fullmatch(r'\d{4}',x): titel=x
            p=txt[vor+gi]
            m=re.match(r'^\s*(\d{1,3})\b',p)
            if jahr and titel and m: res.append((jahr,titel.strip('"“” '),int(m.group(1))))
    return res
out={}
for act,t in en_t.items():
    a=art.get(t) or {}
    w=a.get('wikitext','')
    redir=re.match(r'#REDIRECT',w,re.I)
    f={}
    for nm in ['Infobox person','Infobox musician','Infobox band','Infobox musical artist','Infobox Musical artist']:
        v=finde_vorlage(w,[nm])
        if v:
            for k2,v2 in felder(v).items():
                if v2 and not f.get(k2): f[k2]=v2
        mm=re.search(r'\|\s*module\s*=\s*(\{\{.*)',v or '',re.S)
        if mm:
            for k2,v2 in felder(finde_vorlage(mm.group(1),['Infobox musical artist'])).items():
                if v2 and not f.get(k2): f[k2]=v2
    singles=ger.singles(w)
    if act in extra: singles+=ger.singles(extra[act].get('wikitext',''))
    out[act]={'titel':a.get('titel'),'url':a.get('url'),'fehlt':a.get('fehlt',True) or not w,'de':a.get('ll'),
      'disambig':bool(re.search(r'\{\{\s*(disambiguation|dab|hndis|disambig)',w,re.I)),
      'origin':klar(f.get('origin','')) or klar(f.get('birth_place','')),'birth':klar(f.get('birth_date','')),
      'years':klar(f.get('years_active','')),'genre':genres(f.get('genre','')),'background':klar(f.get('background','')),
      'aka':klar(f.get('also_known_as','')),'label':klar(f.get('label','')),'website':klar(f.get('website','') or f.get('url','')),
      'ger':singles,'disko_titel':(re.findall(r'\{\{\s*(?:main|further|see also)\s*\|\s*([^}|]*discography[^}|]*)',w,re.I) or [None])[0],'hat_disko_link':bool(re.search(r'\{\{\s*(main|further|see also)\s*\|[^}]*discography',w,re.I)),
      'intro':klar(re.split(r'\n==',re.sub(r'\{\{[^{}]*(?:\{\{[^{}]*\}\}[^{}]*)*\}\}','',w),1)[0])[:700]}
json.dump(out,open(os.path.join(B,'en_info.json'),'w'),ensure_ascii=False,indent=1)
print('Acts',len(out),'fehlt',sum(v['fehlt'] for v in out.values()),'disambig',[k for k,v in out.items() if v['disambig']])
print('mit GER',sum(1 for v in out.values() if v['ger']))
