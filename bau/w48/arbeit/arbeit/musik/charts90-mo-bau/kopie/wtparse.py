# Hilfsfunktionen: Vorlagen/Infoboxen aus Wikitext lesen
import re, unicodedata
def find_templates(wt, name_re):
    """liefert Liste (start, inhalt) aller Vorlagen, deren Name auf name_re passt"""
    out=[]
    for m in re.finditer(r'\{\{\s*('+name_re+r')\s*[\|\n}]', wt, re.I):
        s=m.start(); d=0; i=s
        while i < len(wt)-1:
            if wt[i:i+2]=='{{': d+=1; i+=2; continue
            if wt[i:i+2]=='}}':
                d-=1; i+=2
                if d==0: break
                continue
            i+=1
        out.append((s, wt[s+2:i-2]))
    return out
def split_params(body):
    parts=[]; d=0; cur=''; i=0; sq=0
    while i < len(body):
        c2=body[i:i+2]
        if c2=='{{': d+=1; cur+=c2; i+=2; continue
        if c2=='}}': d-=1; cur+=c2; i+=2; continue
        if c2=='[[': sq+=1; cur+=c2; i+=2; continue
        if c2==']]': sq-=1; cur+=c2; i+=2; continue
        if body[i]=='|' and d==0 and sq==0: parts.append(cur); cur=''; i+=1; continue
        cur+=body[i]; i+=1
    parts.append(cur)
    named={}; pos=[]
    for p in parts[1:]:
        m=re.match(r'\s*([^=\{\}\[\]]+?)\s*=(.*)$', p, re.S)
        if m: named[m.group(1).strip().lower()]=m.group(2).strip()
        else: pos.append(p.strip())
    return parts[0].strip(), named, pos
def strip_refs(s):
    s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref[^>]*>.*?</ref>','',s,flags=re.S)
    return s
def plain(s):
    s=strip_refs(s or '')
    s=re.sub(r'\{\{\s*(?:start date|release date|start date and age|dts|film date)\s*\|([^}]*)\}\}', lambda m: '-'.join(x for x in m.group(1).split('|') if re.match(r'^\d+$',x.strip())), s, flags=re.I)
    s=re.sub(r'\{\{\s*(?:flatlist|plainlist|hlist|unbulleted list|ubl|nowrap)\s*\|', '', s, flags=re.I)
    s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s)
    s=re.sub(r'\[https?://\S+ ([^\]]*)\]',r'\1',s)
    s=re.sub(r"''+",'',s); s=re.sub(r'<br\s*/?>',' / ',s); s=re.sub(r'<[^>]+>','',s)
    s=s.replace('}}','').replace('*',' / ')
    s=re.sub(r'\s+',' ',s).strip(' /')
    s=re.sub(r'(\s*/\s*)+',' / ',s)
    return s.strip()
def first_link(s):
    m=re.search(r'\[\[([^|\]#]*)',strip_refs(s or '')); return m.group(1).strip() if m else None
def year(s):
    m=re.search(r'(19[5-9]\d|20[0-2]\d)', s or ''); return int(m.group(1)) if m else None
def norm(s):
    s=(s or '').replace('’','').replace("'",'')
    s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    s=re.sub(r'\(.*?\)','',s); s=s.replace('&','and'); return re.sub(r'[^a-z0-9]+',' ',s).strip()
