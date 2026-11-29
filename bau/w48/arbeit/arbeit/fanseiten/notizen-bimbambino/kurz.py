# kurz.py dateien: nur Kernfelder + Saetze mit Tele 5/Bino/DVD
import sys,re
F=('Deutscher Titel','Originaltitel','Produktionsland','Erstausstrahlungsjahre','Episoden','Staffeln','Produktionsunternehmen','Musik','Premiere_DE','Sender_DE','Premiere','Idee')
for fn in sys.argv[1:]:
    t=open(fn).read(); t=re.sub(r'<ref[^>]*/>|<ref.*?</ref>','',t,flags=re.S); t=re.sub(r'<!--.*?-->','',t,flags=re.S)
    out=[]
    for f in F:
        m=re.search(r'\|\s*'+re.escape(f)+r'\s*=\s*([^\n|]*(?:\[\[[^\]]*\]\][^\n|]*)*)',t)
        if m and m.group(1).strip(): out.append(f+'='+re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',m.group(1).strip())[:80])
    print("#####",fn.split('/')[-1].replace('s_',''),"|"," ; ".join(out))
    body=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',t)
    sents=re.split(r'(?<=[.!?])\s+',body)
    c=0
    for s in sents:
        if re.search(r'Tele.?5|Bino|DVD|Blu-ray|Kabel ?1|Kabel eins|Kabelkanal|Synchronisation (fand|entstand|erfolgte)|deutsche Synchron',s) and len(s)<400 and not s.startswith('[[Kat'):
            c+=1
            if c<=5: print("  *",re.sub(r'\s+',' ',s)[:280])
