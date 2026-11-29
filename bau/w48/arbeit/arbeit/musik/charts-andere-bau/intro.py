import json,re,sys
sys.path.insert(0,'.')
from infobox import klar
def intro(w,n=600):
    w=re.sub(r'\{\{(?:[^{}]|\{\{[^{}]*\}\})*\}\}','',w or '')
    w=re.sub(r'<ref[^>]*/>','',w); w=re.sub(r'<ref.*?</ref>','',w,flags=re.S)
    w=w.strip()
    i=w.find('\n==')
    t=klar(w[:i] if i>0 else w)
    t=re.sub(r'\[\[(?:Datei|File|Bild):.*?\]\]','',t)
    return t[:n]
if __name__=='__main__':
    d=json.load(open(sys.argv[1]))
    for t in sys.argv[2:]:
        print('##',t,'::',intro(d.get(t,{}).get('wikitext',''))); print()
