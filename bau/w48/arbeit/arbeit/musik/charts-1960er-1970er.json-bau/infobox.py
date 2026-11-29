import re
def finde_vorlage(w, namen):
    for nm in namen:
        m=re.search(r'\{\{\s*'+nm+r'\b',w,re.I)
        if m:
            i=m.start(); tiefe=0; j=i
            while j<len(w):
                if w.startswith('{{',j): tiefe+=1; j+=2; continue
                if w.startswith('}}',j):
                    tiefe-=1; j+=2
                    if tiefe==0: return w[i:j]
                    continue
                j+=1
    return None
def felder(v):
    if not v: return {}
    inner=v[2:-2]; teile=[]; tiefe=0; cur=''
    k=0
    while k<len(inner):
        if inner.startswith('{{',k) or inner.startswith('[[',k): tiefe+=1; cur+=inner[k:k+2]; k+=2; continue
        if inner.startswith('}}',k) or inner.startswith(']]',k): tiefe-=1; cur+=inner[k:k+2]; k+=2; continue
        if inner[k]=='|' and tiefe==0: teile.append(cur); cur=''; k+=1; continue
        cur+=inner[k]; k+=1
    teile.append(cur); f={}
    for t in teile[1:]:
        if '=' in t:
            a,b=t.split('=',1); f[a.strip().lower()]=b.strip()
    return f
def klar(s):
    if not s: return ''
    s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref.*?</ref>','',s,flags=re.S); s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    s=re.sub(r'\{\{\s*(?:start date|release date|film date|dts)[^|}]*\|(?:df=\w+\|)?(?:mf=\w+\|)?\s*(\d{4})\s*(?:\|\s*(\d{1,2}))?\s*(?:\|\s*(\d{1,2}))?[^}]*\}\}', lambda m:'-'.join(x for x in m.groups() if x), s, flags=re.I)
    s=re.sub(r'\{\{\s*(?:hlist|flatlist|plainlist|ubl|unbulleted list)\s*\|',' ',s,flags=re.I)
    s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+",'',s); s=re.sub(r'<br\s*/?>',' / ',s); s=re.sub(r'<[^>]+>','',s)
    s=s.replace('}}','').replace('{{','')
    s=re.sub(r'\n\s*\*\s*',' / ',s); s=re.sub(r'\s+',' ',s).strip(' /|')
    return s
def en_info(w):
    v=finde_vorlage(w,['Infobox song','Infobox single','Infobox Song'])
    f=felder(v)
    return {k:klar(f.get(k,'')) for k in ['name','type','artist','album','from album','ep','released','label','b-side','format','recorded']} if f else {}
def de_info(w):
    v=finde_vorlage(w,['Infobox Song','Infobox Single'])
    f=felder(v)
    return {k:klar(f.get(k,'')) for k in ['titel','interpret','musiker','veröffentlichung','label','album','ep','vorlage','original']} if f else {}
def de_charts(w):
    # Höchstplatz/Wochen DE
    m=re.search(r'\{\{\s*Charts\s*\|\s*DEU-S\s*\|([^{}\n]*?)(?:\|\s*Q\s*=|\}\})',w)
    if not m: return None
    teile=[t.strip() for t in m.group(1).split('|') if t.strip()]
    jahr=None; zahlen=[]
    for t in teile:
        if t.lower().startswith('jahr='): jahr=t.split('=')[1]
        elif re.fullmatch(r'\d+',t): zahlen.append(int(t))
    return {"platz":zahlen[0] if zahlen else None,"wochen":zahlen[1] if len(zahlen)>1 else None,"jahr":jahr}
