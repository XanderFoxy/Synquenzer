# Prüfung 3: Widerspruchs-Netz – keine erfundenen Verknüpfungen: jede Verknüpfung muss sich aus dem Text der Quelle ergeben
import json, re, sys, glob, collections
from pathlib import Path
D = Path(sys.argv[1]) / 'daten'
idx = json.loads((D / 'index.json').read_text())
NV = {s['nr']: s['v'] for s in idx['suren']} if 'v' in idx['suren'][0] else None
notiz = {}; korpus = {}
for f in sorted(glob.glob(str(D / 's/*.json'))):
    s = json.loads(open(f).read())
    if NV is None: NV = {}
    NV[s['nr']] = s['n']
    for n in s['notizen']:
        notiz[n['id']] = n
        teile = [n.get('text', ''), n.get('frage', '') or '', ' '.join(n.get('qv', []) or [])]
        teile += [t.get('t', '') for t in (n.get('th') or [])]
        for k in ('psy', 'vgl', 'wiss'):
            v = n.get(k)
            if isinstance(v, str): teile.append(v)
            elif isinstance(v, list): teile += [x if isinstance(x, str) else json.dumps(x, ensure_ascii=False) for x in v]
            elif isinstance(v, dict): teile.append(json.dumps(v, ensure_ascii=False))
        korpus[n['id']] = '\n'.join(teile)
dossier = {}
for f in glob.glob(str(D / 'themen/*.json')):
    t = json.loads(open(f).read()); dossier[t['key']] = t
REF = re.compile(r'(?<![\d:])(\d{1,3}):(\d{1,3})(?:\s?[-–]\s?(\d{1,3}))?(?![\d:])')
def refs(text):
    out = []
    for m in REF.finditer(text):
        s, a = int(m.group(1)), int(m.group(2)); b = int(m.group(3)) if m.group(3) else a
        out.append((s, a, b))
    return out
def teil(z):
    z = z.split(',')[0].strip()
    s, r = z.split(':'); a, _, b = r.partition('-'); return int(s), int(a), int(b or a)
def teile(z):
    return [teil(x) for x in z.split(',')]
def nennt(text, s, a, b=None):
    b = b or a
    return any(x == s and not (y2 < a or y1 > b) for x, y1, y2 in refs(text))
def gueltig(z):
    s, a, b = teil(z); return 1 <= s <= 114 and 1 <= a <= b <= NV[s]
fehler = collections.Counter(); bsp = collections.defaultdict(list); n_all = collections.Counter()
for f in sorted(glob.glob(str(D / 'netz/*.json'))):
    N = json.loads(open(f).read()); sn = N['s']
    for a, liste in N['v'].items():
        a = int(a)
        for e in liste:
            t, z, qi = e[0], e[1], e[2]; satz = e[3] if len(e) > 3 else ''
            n_all[t] += 1
            q = N['q'][qi]
            def F(k, txt):
                fehler[k] += 1
                if len(bsp[k]) < 5: bsp[k].append(f'{sn}:{a} {t}→{z} [{q.get("n") or q.get("d")}] {txt}')
            if not gueltig(z): F('ziel_ungueltig', ''); continue
            zs, za, zb = teil(z)
            if zs == sn and za <= a <= zb: F('ziel_ist_eigener_vers', '')
            if 'n' in q:
                n = notiz.get(q['n'])
                if not n: F('notiz_fehlt', ''); continue
                if q['r'] != n['ref'] or q['t'] != n['titel'] or q['st'] != n['status']: F('quelle_stimmt_nicht', '')
                K = korpus[q['n']]
                hier = any(rs == sn and ra <= a <= rb for rs, ra, rb in teile(n['ref']))       # Notiz steht an diesem Vers
                dort = any(rs == zs and not (rb < za or ra > zb) for rs, ra, rb in teile(n['ref']))   # Notiz steht am Ziel
                if t == 'b':
                    if not dort: F('b_ziel_nicht_notizort', '')
                    if not nennt(K, sn, a): F('b_notiz_nennt_vers_nicht', '')
                else:
                    if hier and not nennt(K, zs, za, zb): F('notiz_nennt_ziel_nicht', '')
                    elif dort and not nennt(K, sn, a): F('notiz_nennt_vers_nicht', '')
                    elif not hier and not dort and not (nennt(K, sn, a) and nennt(K, zs, za, zb)): F('dritte_notiz_nennt_nicht_beide', '')
                if satz:
                    stuecke = [x.strip() for x in re.split(r'…|\.\.\.', satz) if len(x.strip()) > 8]
                    if not all(x in K for x in stuecke): F('satz_nicht_in_notiz', satz[:80])
                    elif not (nennt(satz, zs, za, zb) or (hier and False)):
                        # Satz soll die Zielstelle (oder bei dort-Notiz den Vers) nennen
                        if not (dort and nennt(satz, sn, a)) and not nennt(satz, zs, za, zb): F('satz_nennt_ziel_nicht', satz[:80])
            elif 'd' in q:
                ab = dossier[q['d']]['abschnitte'][q['i']]
                K = '\n'.join([ab.get('titel', ''), ab.get('text', ''), ' '.join(ab.get('verse', [])), ab.get('einwand', '') or '', ab.get('antwort', '') or '', ab.get('frage', '') or ''])
                if not (nennt(K, zs, za, zb)): F('dossier_nennt_ziel_nicht', '')
                if not nennt(K, sn, a): F('dossier_nennt_vers_nicht', '')
                if satz and not all(x.strip() in K for x in re.split(r'…', satz) if len(x.strip()) > 8): F('satz_nicht_im_dossier', satz[:80])
    # Gruppen
    for gi, g in enumerate(N['g']):
        for z in g['v']:
            if not gueltig(z): fehler['gruppe_ziel_ungueltig'] += 1
        if 'd' in g:
            ab = dossier[g['d']]['abschnitte'][g['i']]; K = '\n'.join([ab.get('titel', ''), ab.get('text', ''), ' '.join(ab.get('verse', []))])
            for z in g['v']:
                zs, za, zb = teil(z)
                if not nennt(K, zs, za, zb): fehler['gruppe_dossier_nennt_nicht'] += 1; bsp['gruppe_dossier_nennt_nicht'].append(f'{g["d"]}#{g["i"]} {z}') if len(bsp['gruppe_dossier_nennt_nicht']) < 5 else None
    for a, gis in N['vg'].items():
        a = int(a)
        for gi in gis:
            g = N['g'][gi]
            if not any((lambda s_, x, y: s_ == sn and x <= a <= y)(*teil(z)) for z in g['v']): fehler['vg_vers_nicht_in_gruppe'] += 1
# Symmetrie a/w: gibt es die Gegenrichtung?
gesamt = sum(n_all.values())
print('Verknüpfungen nach Art:', dict(n_all), 'gesamt', gesamt)
print('Befunde:', dict(fehler) or 'keine')
for k, v in bsp.items():
    print(' ', k); [print('    ', x) for x in v]
