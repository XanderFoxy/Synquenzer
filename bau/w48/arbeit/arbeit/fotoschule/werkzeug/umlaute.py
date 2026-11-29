# Wandelt ae/oe/ue in String-Werten (nicht Schluessel, nicht ids/URLs) in Umlaute.
import json,re,sys
KEEP_FIELDS={'id','lektion_id','quellen'}
EXCL=re.compile(r'^(aktuell\w*|[Mm]anuell\w*|zuerst|Silhouetten?)$')
SPECIAL={'sinngemaess':'sinngemäß','gleichmaessig':'gleichmäßig','vergroessern':'vergrößern','vergroessert':'vergrößert','Groesse':'Größe','groesser':'größer','Masse':'Maße','Fuss':'Fuß','ae.':'ä.'}
def conv_word(w):
    if w in SPECIAL: return SPECIAL[w]
    if EXCL.match(w) or w.startswith('http'): return w
    def rep(m):
        i=m.start(); pre=w[i-1] if i>0 else ''
        a=m.group(0)
        if a.lower()=='ue' and pre.lower() in ('q','a','e','o'): return a
        return {'ae':'ä','oe':'ö','ue':'ü','Ae':'Ä','Oe':'Ö','Ue':'Ü'}[a]
    return re.sub(r'ae|oe|ue|Ae|Oe|Ue',rep,w)
def conv(s):
    s=s.replace('"pruefen": true','§P§')
    out=re.sub(r'https?://\S+|[A-Za-zÄÖÜäöüß]+\.?',lambda m: m.group(0) if m.group(0).startswith('http') else (SPECIAL[m.group(0)] if m.group(0) in SPECIAL else conv_word(m.group(0).rstrip('.'))+('.' if m.group(0).endswith('.') else '')),s)
    return out.replace('§P§','"pruefen": true')
def walk(o,key=None):
    if isinstance(o,dict): return {k:(v if k in KEEP_FIELDS else walk(v,k)) for k,v in o.items()}
    if isinstance(o,list): return [walk(x,key) for x in o]
    if isinstance(o,str): return conv(o)
    return o
p=sys.argv[1]; d=json.load(open(p,encoding='utf-8'))
d=walk(d); json.dump(d,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=2)
print('ok',p)
