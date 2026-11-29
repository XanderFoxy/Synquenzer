# ger.py: Single-Tabellen (en/de Wikipedia) -> [(jahr, titel, platz_DE)]
import re, sys, os
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','nr1-wochen-bau'))
from wikitab import zellen_der_zeile, span
def entref(w):
    w=re.sub(r'<ref[^>/]*/>','',w); w=re.sub(r'<ref[^>]*>.*?</ref>','',w,flags=re.S); w=re.sub(r'<!--.*?-->','',w,flags=re.S)
    return w
def text(s):
    s=re.sub(r'\{\{\s*(?:sort|sortname)\s*\|[^|}]*\|([^}]*)\}\}',r'\1',s,flags=re.I)
    s=re.sub(r'\{\{\s*(?:abbr|nowrap|small|nobr)\s*\|([^|}]*)(?:\|[^}]*)?\}\}',r'\1',s,flags=re.I)
    s=re.sub(r'\{\{\s*(?:Flagge|Flag|flagicon)\s*\|\s*([^|}]*)[^}]*\}\}',r' \1 ',s,flags=re.I)
    s=re.sub(r'\{\{[^{}]*\}\}','',s); s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+",'',s)
    s=re.sub(r'<br\s*/?>',' / ',s); s=re.sub(r'<[^>]+>','',s); s=re.sub(r'\s+',' ',s)
    return s.strip(' /|')
def grid(tab):
    rows=re.split(r'\n\|-[^\n]*',tab)
    out=[]; belegt={}
    for i,r in enumerate(rows):
        if i==0:
            r='\n'.join(l for l in r.split('\n') if not l.startswith('{|'))
        cells=zellen_der_zeile(r)
        if not cells: continue
        zeile=[]; col=0; ci=0
        while ci<len(cells) or col in belegt:
            if col in belegt:
                rest,inh,k=belegt[col]; zeile.append((inh,k))
                if rest-1>0: belegt[col]=(rest-1,inh,k)
                else: del belegt[col]
                col+=1; continue
            a,c,k=cells[ci]; ci+=1
            rs=span(a,'rowspan'); cs=min(span(a,'colspan'),30)
            for _ in range(cs):
                zeile.append((c,k))
                if rs>1: belegt[col]=(rs-1,c,k)
                col+=1
        out.append(zeile)
    return out
LAND=re.compile(r'^(GER|DE|DEU|Germany|West Germany|Deutschland)$',re.I)
def singles(w):
    w=entref(w); res=[]
    for mt in re.finditer(r'\{\|.*?\n\|\}',w,flags=re.S):
        tab=mt.group(0)
        hs=re.findall(r'\n(?:=+\s*([^=\n]+?)\s*=+|;\s*([^\n]+)|\|\+\s*([^\n]+))',w[:mt.start()]+'\n'+tab[:300])
        hd=''.join(hs[-1]).lower() if hs else ''
        if re.search(r'album|video|ep\b|tour|film|award|preis',hd) and 'single' not in hd: continue
        if re.search(r'featur|guest|gast|other|promotional|charity',hd): continue
        g=grid(tab)
        if not g: continue
        kopf=[]; daten=[]
        for z in g:
            if all(k for _,k in z) and not daten: kopf.append(z)
            else: daten.append(z)
        if not kopf: continue
        def spalte(rx):
            for z in kopf:
                for j,(c,_) in enumerate(z):
                    if re.search(rx,text(c),re.I): return j
            return None
        gi=None
        for z in kopf:
            for j,(c,_) in enumerate(z):
                if LAND.match(text(c).strip()): gi=j
        if gi is None: continue
        ji=spalte(r'^(Year|Jahr)\b'); ti=spalte(r'^(Title|Single|Song|Titel)')
        # Alben-Tabellen ausschliessen
        if ti is not None and re.search(r'album',text(kopf[0][ti][0]),re.I) and not re.search(r'single',text(kopf[0][ti][0]),re.I): continue
        kt=' '.join(text(c) for z in kopf for c,_ in z)
        if re.search(r'Album details|Details',kt) and not re.search(r'Single',kt): continue
        for z in daten:
            if len(z)<=gi: continue
            tx=[text(c) for c,_ in z]
            jahr=None
            if ji is not None and ji<len(tx):
                m=re.search(r'\b(19\d\d|20\d\d)\b',tx[ji]); jahr=int(m.group(1)) if m else None
            titel=tx[ti] if ti is not None and ti<len(tx) else None
            if not jahr or not titel: continue
            titel=re.split(r'\s/\s',titel)[0].strip('"“”„ ')
            m=re.match(r'^\s*(?:DE)?\s*(\d{1,3})\b',tx[gi])
            if m and 0<int(m.group(1))<=100: res.append((jahr,titel,int(m.group(1))))
    seen=set(); out=[]
    for x in res:
        if (x[0],x[1].lower()) in seen: continue
        seen.add((x[0],x[1].lower())); out.append(x)
    return sorted(out,key=lambda x:x[0])
