import re,sys,glob
KW=re.compile(r"(million|Million|copies|sold|Auflage|verkauft|translat|Übersetz|übersetz|German|deutsch|Deutsch|award|Award|Preis|Standardwerk|standard|bestsell|Bestseller|James Beard|best|classic|Klassiker|editions|edition|Ausgabe|public domain|gemeinfrei|free)")
def clean(t):
    t=re.sub(r"<ref[^>]*/>","",t); t=re.sub(r"<ref.*?</ref>","",t,flags=re.S)
    for _ in range(3): t=re.sub(r"\{\{[^{}]*\}\}","",t)
    t=re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]",r"\1",t); t=re.sub(r"'''?","",t); t=re.sub(r"<[^>]+>","",t)
    return t
for f in sys.argv[1:]:
    t=clean(open(f,encoding='utf-8',errors='ignore').read())
    lines=[l.strip() for l in t.split("\n") if l.strip() and not l.startswith(("[[Kategorie","[[Category","|","{","}"))]
    lead=" ".join(lines)[:700]
    print("=====",f[3:],"\n",lead)
    hits=[]
    for l in lines[3:]:
        for s in re.split(r"(?<=[.!?])\s+",l):
            if KW.search(s) and len(s)<400: hits.append(s)
    print(" >>"," | ".join(hits[:8])[:1400])
