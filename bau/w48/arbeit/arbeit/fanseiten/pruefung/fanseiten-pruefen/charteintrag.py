# Parser fuer {{Charteintrag}}-Vorlagen (de-Wikipedia-Diskografien) -> Liste von Eintraegen
import re
def plain(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref[^>]*>.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s)
    s = re.sub(r"'''?", '', s); s = re.sub(r'<[^>]+>', ' ', s)
    return s.strip()
MON = {m: i for i, m in enumerate(['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'], 1)}
def datum(an):
    m = re.search(r'Erstveröffentlichung:\s*(\d{1,2})\.\s*([A-Za-zä]+)\s+(\d{4})', an)
    if m and m.group(2) in MON: return '%s-%02d-%02d' % (m.group(3), MON[m.group(2)], int(m.group(1)))
    m = re.search(r'Erstveröffentlichung:\s*([A-Za-zä]+)\s+(\d{4})', an)
    if m and m.group(1) in MON: return '%s-%02d' % (m.group(2), MON[m.group(1)])
    m = re.search(r'Erstveröffentlichung:\s*(\d{4})', an)
    return m.group(1) if m else None
def parse(text, abschnitt_marker=True):
    out = []
    # Abschnitt merken (== Singles == etc.)
    pos = 0; abschnitt = ''
    for m in re.finditer(r'(^==+\s*([^=\n]+?)\s*==+\s*$)|(\{\{Charteintrag(.*?)\n\}\})', text, re.S | re.M):
        if m.group(1):
            abschnitt = m.group(2); continue
        body = m.group(4)
        felder = {}
        for line in body.split('\n'):
            for part in re.split(r'\s\|\s', line.lstrip('| ')):
                if '=' in part:
                    k, v = part.split('=', 1); felder[k.strip()] = v.strip()
        jahr = felder.get('Jahr')
        idx = ['']
        for k in felder:
            mm = re.match(r'Titel(\d+)$', k)
            if mm: idx.append(mm.group(1))
        for i in idx:
            t = felder.get('Titel' + i)
            if not t: continue
            pos_de = felder.get('POS_DE' + i)
            wo = felder.get('WO_DE' + i)
            an = felder.get('Anmerkung' + i, '')
            out.append({'abschnitt': abschnitt, 'jahr': jahr, 'titel': plain(t), 'interpret': plain(felder.get('TitelErg' + i, '')),
                        'album': plain(felder.get('Album' + i, '')), 'pos_de': int(pos_de) if pos_de and pos_de.isdigit() else None,
                        'wo_de': wo, 'datum': datum(an), 'anm': plain(an)[:200]})
    return out
