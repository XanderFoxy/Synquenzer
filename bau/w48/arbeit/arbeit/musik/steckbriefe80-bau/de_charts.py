# de_charts.py: DE-Singleplatzierungen aus de.wikipedia (Infobox Chartplatzierungen / Charttabelle)
import re, sys, os
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','charts80-bau'))
from infobox import finde_vorlage, felder
def vorlagen(w, name):
    out=[]; i=0
    rx=re.compile(r'\{\{\s*'+name+r'\s*[|\n]',re.I)
    while True:
        m=rx.search(w,i)
        if not m: break
        s=m.start(); t=0; j=s
        while j<len(w):
            if w.startswith('{{',j): t+=1; j+=2; continue
            if w.startswith('}}',j):
                t-=1; j+=2
                if t==0: break
                continue
            j+=1
        out.append(w[s:j]); i=j
    return out
def teile(v):
    inner=v[2:-2]; r=[]; t=0; cur=''; k=0
    while k<len(inner):
        if inner.startswith('{{',k) or inner.startswith('[[',k): t+=1; cur+=inner[k:k+2]; k+=2; continue
        if inner.startswith('}}',k) or inner.startswith(']]',k): t-=1; cur+=inner[k:k+2]; k+=2; continue
        if inner[k]=='|' and t==0: r.append(cur); cur=''; k+=1; continue
        cur+=inner[k]; k+=1
    r.append(cur); return r
def sauber(s):
    s=re.sub(r'<ref[^>/]*/>','',s); s=re.sub(r'<ref[^>]*>.*?</ref>','',s,flags=re.S); s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    s=re.sub(r'<small>.*?</small>','',s,flags=re.S)
    s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+",'',s); s=re.sub(r'<br\s*/?>',' / ',s); s=re.sub(r'<[^>]+>','',s)
    return re.sub(r'\s+',' ',s).strip(' /|')
def datum(s):
    s=s.strip()
    m=re.match(r'(\d{1,2})\.(\d{1,2})\.(\d{4})',s)
    if m: return f"{m.group(3)}-{int(m.group(2)):02d}-{int(m.group(1)):02d}"
    m=re.match(r'(\d{4})-(\d{2})-(\d{2})',s)
    if m: return m.group(0)
    return None
def infobox_singles(w):
    res=[]
    ib=finde_vorlage(w,['Infobox Chartplatzierungen'])
    if not ib: return res
    # nur Abschnitt "Singles =" bis zum nächsten Parameter auf oberster Ebene
    p=teile(ib); sing=''
    for x in p:
        m=re.match(r'\s*([^=\n]+?)\s*=(.*)$',x,re.S)
        if m and m.group(1).strip().lower()=='singles': sing=m.group(2)
    for s in vorlagen(sing,'Single'):
        t=teile(s)
        if len(t)<2: continue
        titel=sauber(t[1])
        for c in t[2:]:
            m=re.match(r'\s*\{\{\s*Charts\s*\|\s*DE\s*\|([^}]*)\}\}',c)
            if m:
                q=[x.strip() for x in m.group(1).split('|')]
                pm=re.match(r'(\d+)',q[0]) if q else None
                d=datum(q[1]) if len(q)>1 else None
                wo=int(q[2]) if len(q)>2 and q[2].isdigit() else None
                if pm: res.append({'titel':titel,'platz':int(pm.group(1)),'einstieg':d,'wochen':wo,'jahr':int(d[:4]) if d else None,'q':'infobox'})
    return res
def charttabelle_singles(w):
    res=[]
    for tb in vorlagen(w,'Charttabelle'):
        pos=w.find(tb)
        hs=re.findall(r'\n=+\s*([^=\n]+?)\s*=+',w[:pos])
        hd=hs[-1] if hs else ''
        if re.search(r'Autor|Produktion|Produzent|Kompos|Gast|Beteilig|Remix|Songwriter|andere|Coverversion|Mitwirk|Kooperation|Benefiz',hd,re.I): continue
        if re.search(r'TitelErg\s*=\s*Interpret',tb): continue
        art=re.search(r'\|\s*Art\s*=\s*([^\n|]*)',tb)
        if not art or 'single' not in art.group(1).lower(): continue
        if re.search(r'gast|beitr|promo',art.group(1),re.I): continue
        for e in vorlagen(tb,'Charteintrag'):
            f={}
            for x in teile(e):
                m=re.match(r'\s*([^=\n]+?)\s*=(.*)$',x,re.S)
                if m: f[m.group(1).strip()]=m.group(2).strip()
            jahr=re.search(r'\d{4}',f.get('Jahr','')); jahr=int(jahr.group(0)) if jahr else None
            for suf in ['','1','2','3','4','5','6','7','8']:
                t=f.get('Titel'+suf)
                if not t: continue
                pos=re.match(r'(\d+)',f.get('POS_DE'+suf,''))
                if not pos: continue
                an=f.get('Anmerkung'+suf,'')
                ev=re.search(r'Erstveröffentlichung:\s*([^\n<]*)',an)
                cj=None
                m2=re.search(r'(?:Wiederveröffentlichung|Charteinst\w*|Chartplatzierung\w*|chartete|platzierte sich|Neuauflage|Re-Release)[^<\n]*?(\d{4})',an)
                if m2 and jahr and int(m2.group(1))>jahr: cj=int(m2.group(1))
                res.append({'titel':sauber(t),'platz':int(pos.group(1)),'einstieg':None,'chartjahr':cj,'fn':'FN' in f.get('POS_DE'+suf,''),'wochen':int(f['WO_DE'+suf]) if f.get('WO_DE'+suf,'').isdigit() else None,
                            'jahr':jahr,'erstveroeff':sauber(ev.group(1)) if ev else None,'q':'charttabelle'})
    return res
MON={'januar':1,'februar':2,'märz':3,'april':4,'mai':5,'juni':6,'juli':7,'august':8,'september':9,'oktober':10,'november':11,'dezember':12}
def ev_datum(s):
    if not s: return None
    m=re.search(r'(\d{1,2})\.\s*([A-Za-zä]+)\s+(\d{4})',s)
    if m and m.group(2).lower() in MON: return f"{m.group(3)}-{MON[m.group(2).lower()]:02d}-{int(m.group(1)):02d}"
    m=re.search(r'([A-Za-zä]+)\s+(\d{4})',s)
    if m and m.group(1).lower() in MON: return f"{m.group(2)}-{MON[m.group(1).lower()]:02d}-15"
    return None
def alle(w):
    r=infobox_singles(w)+charttabelle_singles(w)
    return r
