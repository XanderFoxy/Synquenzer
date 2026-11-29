import re,sys
sys.path.insert(0,'.')
from infobox import finde_vorlage, klar
def intro(w, n=420):
    if not w: return ''
    s=w
    # alle Vorlagen am Anfang entfernen (verschachtelt)
    for _ in range(6):
        s=s.lstrip()
        if s.startswith('{{'):
            v=finde_vorlage(s,[re.match(r'\{\{\s*([^|}\n]+)',s).group(1).strip()]) if re.match(r'\{\{\s*([^|}\n]+)',s) else None
            if v and s.startswith(v): s=s[len(v):]; continue
        if s.startswith('[[Datei:') or s.startswith('[[File:'):
            e=s.find('\n'); s=s[e:]; continue
        break
    s=s.split('\n==')[0]
    s=klar(s)
    return s[:n]
