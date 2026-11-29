import re
# wikitab.py: einfache Wikitabellen mit rowspan/colspan in Zeilenlisten umwandeln
def zellen_der_zeile(z):
    # z: Text einer Tabellenzeile (ohne |-), liefert [(attrs, inhalt, kopf)]
    out = []
    for line in z.split('\n'):
        if not line.strip(): continue
        if line.startswith('|+') or line.startswith('{|') or line.startswith('|}'): continue
        if line[0] in '|!':
            kopf = line[0] == '!'
            sep = '!!' if kopf else '||'
            teile = split_top(line[1:], sep)
            if kopf and len(teile) == 1: teile = split_top(line[1:], '||')
            for t in teile: out.append(trenne_attr(t) + (kopf,))
        elif out:
            a, c, k = out[-1]; out[-1] = (a, c + '\n' + line, k)
    return out
def split_top(s, sep):
    # an sep trennen, aber nicht innerhalb [[ ]] oder {{ }}
    teile = []; tiefe = 0; i = 0; start = 0
    while i < len(s):
        if s.startswith('[[', i) or s.startswith('{{', i): tiefe += 1; i += 2; continue
        if s.startswith(']]', i) or s.startswith('}}', i): tiefe = max(0, tiefe - 1); i += 2; continue
        if tiefe == 0 and s.startswith(sep, i): teile.append(s[start:i]); i += len(sep); start = i; continue
        i += 1
    teile.append(s[start:]); return teile
def trenne_attr(t):
    m0 = re.match(r'^\s*((?:(?:rowspan|colspan)\s*=\s*"?\d+"?\s*)+)(\{\{.*)$', t, re.S)
    if m0: return (m0.group(1), m0.group(2))
    tiefe = 0; i = 0
    while i < len(t):
        if t.startswith('[[', i) or t.startswith('{{', i): tiefe += 1; i += 2; continue
        if t.startswith(']]', i) or t.startswith('}}', i): tiefe -= 1; i += 2; continue
        if t[i] == '|' and tiefe == 0:
            a = t[:i]
            if re.search(r'(rowspan|colspan|style|align|bgcolor|class|scope|width|data-sort-value)\s*=', a) and '[[' not in a and '"' not in a.replace('="', '').replace('";', '') or re.fullmatch(r'\s*(?:(?:rowspan|colspan|style|align|bgcolor|class|scope|width|data-sort-value)\s*=\s*("[^"]*"|\S+)\s*)+', a):
                return (a, t[i+1:])
            return ('', t)
        i += 1
    return ('', t)
def span(attrs, art):
    m = re.search(art + r'\s*=\s*"?(\d+)', attrs); return int(m.group(1)) if m else 1
def tabelle(wt):
    # wt: Text von {| bis |}. Ergebnis: (kopfzeilen, datenzeilen als Listen)
    rows = re.split(r'\n\|-[^\n]*', wt)
    kopf = None; daten = []; belegt = {}  # spalte -> (rest, inhalt)
    for r in rows[1:] if rows and rows[0].lstrip().startswith('{|') and '\n!' not in rows[0] else rows:
        cells = zellen_der_zeile(r)
        if not cells: continue
        if all(c[2] for c in cells) and kopf is None:
            kopf = [re.sub(r'\{\{abbr\|([^|}]*)\|[^}]*\}\}', r'\1', c[1]).strip() for c in cells]; continue
        zeile = []; col = 0; ci = 0
        n = len(kopf) if kopf else 99
        while ci < len(cells) or (col in belegt):
            if col in belegt:
                rest, inh = belegt[col]; zeile.append(inh)
                if rest - 1 > 0: belegt[col] = (rest - 1, inh)
                else: del belegt[col]
                col += 1; continue
            a, c, k = cells[ci]; ci += 1
            rs = span(a, 'rowspan'); cs = span(a, 'colspan')
            for x in range(cs):
                zeile.append(c.strip())
                if rs > 1: belegt[col] = (rs - 1, c.strip())
                col += 1
        daten.append(zeile)
    return kopf, daten
