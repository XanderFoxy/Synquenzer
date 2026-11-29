import json,glob,re,sys
felder=["artist","album","from album","B-side","A-side","released","recorded","label","writer","writers","composer","composers","lyricist","lyricists","format"]
def clean(v):
    v=re.sub(r'<ref[^>]*/>','',v); v=re.sub(r'<ref.*?</ref>','',v,flags=re.S)
    v=re.sub(r'\{\{(?:Start date|start date|Film date)\|([^}]*)\}\}',lambda m:'-'.join(x for x in m.group(1).split('|') if x and '=' not in x),v)
    v=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',v); v=re.sub(r"'''?","",v); v=re.sub(r'<br ?/?>',' / ',v)
    v=re.sub(r'\{\{(?:hlist|flatlist|plainlist|ubl|unbulleted list)\|?','',v,flags=re.I); v=re.sub(r'\{\{nowrap\|([^}]*)\}\}',r'\1',v)
    return re.sub(r'\s+',' ',v).strip()[:220]
for f in sorted(glob.glob(sys.argv[1]+"/*.json")):
    d=json.load(open(f)); wt=d["wikitext0"]
    print("=====",d["titel"],"|",d["url"])
    for fe in felder:
        m=re.search(r'^\s*\|\s*'+re.escape(fe)+r'\s*=\s*(.*?)(?=^\s*\||^\}\})',wt,flags=re.M|re.S)
        if m and m.group(1).strip(): print("  ",fe,":",clean(m.group(1)))
    print("  INTRO:",d["extract"][:int(sys.argv[2]) if len(sys.argv)>2 else 700].replace("\n"," "))
