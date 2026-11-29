# Parser fuer Charteintrag-Bloecke der de-Wikipedia-Diskografien (Modern Talking, Blue System)
import re, json, sys

def strip_refs(t):
    t = re.sub(r'<ref[^>]*/>', '', t)
    t = re.sub(r'<ref[^>]*>.*?</ref>', '', t, flags=re.S)
    t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
    return t

def clean(v):
    v = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', v)
    v = v.replace("''", '').replace('&nbsp;', ' ')
    v = re.sub(r'<br\s*/?>', ' / ', v)
    v = re.sub(r'<[^>]+>', '', v)
    return v.strip()

def blocks(text):
    out = []; i = 0
    while True:
        j = text.find('{{Charteintrag', i)
        if j < 0: break
        depth = 0; k = j
        while k < len(text):
            if text.startswith('{{', k): depth += 1; k += 2; continue
            if text.startswith('}}', k):
                depth -= 1; k += 2
                if depth == 0: break
                continue
            k += 1
        out.append(text[j:k]); i = k
    return out

def parse_block(b):
    b = strip_refs(b)
    fields = {}
    for line in b.split('\n'):
        for part in re.split(r'\s\|\s|^\|\s*', line):
            m = re.match(r'\s*([A-Za-z_]+?)(\d*)\s*=\s*(.*)$', part)
            if m:
                fields.setdefault(m.group(2) or '1', {})[m.group(1)] = clean(m.group(3))
    jahr = fields.get('1', {}).get('Jahr')
    res = []
    for n in sorted(fields, key=int):
        f = fields[n]
        if 'Titel' not in f: continue
        res.append({'jahr': f.get('Jahr', jahr), 'titel': f['Titel'], 'label': f.get('TitelErg'),
                    'album': f.get('Album'), 'pos_de': f.get('POS_DE'), 'wo_de': f.get('WO_DE'),
                    'jahr_de': f.get('Jahr_DE'), 'anm': f.get('Anmerkung')})
    return res

def sections(text):
    # gibt (ueberschrift, inhalt) fuer === und == Abschnitte
    parts = re.split(r'\n(=+[^=\n]+=+)\s*\n', '\n' + text)
    res = []; head = 'start'
    for p in parts:
        if re.match(r'=+[^=\n]+=+$', p.strip()): head = p.strip('= \n')
        else: res.append((head, p))
    return res

if __name__ == '__main__':
    text = open(sys.argv[1], encoding='utf-8').read()
    out = {}
    for head, body in sections(text):
        es = [e for b in blocks(body) for e in parse_block(b)]
        if es: out[head] = es
    json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for h, es in out.items(): print(h, len(es))
