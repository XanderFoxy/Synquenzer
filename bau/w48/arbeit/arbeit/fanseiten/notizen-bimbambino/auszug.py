# auszug.py datei... : Infobox-Felder + Einleitung + Schluesselzeilen
import sys,re
KEYS=re.compile(r"tele.?5|bino|kabel|dvd|synchronisation|titellied|blu-ray|stream|erstausstrahl|joyn|vhs|deutsche fassung|deutsch",re.I)
for fn in sys.argv[1:]:
    t=open(fn).read()
    print("#####",fn.split('/')[-1])
    m=re.search(r'\{\{Infobox.*?\n\}\}',t,re.S)
    if m:
        for l in m.group(0).split('\n'):
            l=l.strip()
            if re.match(r'\|\s*(Deutscher Titel|Originaltitel|Produktionsland|Erstausstrahlungsjahre|Länge|Episoden|Staffeln|Produktionsunternehmen|Musik|Titellied|Sender_DE|Premiere_DE|Premiere|Sender|Idee|Regie)\s*=\s*\S',l): print(" ",l[:200])
        t2=t[m.end():]
    else: t2=t
    lead=re.sub(r'<ref[^>]*/>|<ref.*?</ref>','',t2.strip().split('\n==')[0],flags=re.S)
    print("LEAD:",re.sub(r'\s+',' ',lead)[:450])
    c=0
    for l in t2.split('\n'):
        l2=re.sub(r'<ref[^>]*/>|<ref.*?</ref>','',l)
        if KEYS.search(l2) and not l2.startswith('[[Kategorie') and len(l2)>20:
            c+=1
            if c<=7: print(" *",l2.strip()[:300])
