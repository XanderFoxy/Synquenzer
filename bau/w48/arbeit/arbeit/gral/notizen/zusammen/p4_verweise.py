# Teil 4: Verweise. Jede Alternative, die anderswo einen Hauptplatz hat, bekommt "siehe" (Datei, Kategorie, Platz).
# Danach Prüfung: Kein Buch darf in zwei verschiedenen Kategorien einen Hauptplatz haben.
import re

PLAETZE = ['gral', 'fach_standardwerk', 'geheimtipp', 'preis_leistung']  # Vorrang beim Verweis
KURZ = {'buecher-weltliteratur.json': 'Weltliteratur', 'buecher-deutsch.json': 'Deutschsprachige Literatur',
        'buecher-geist-gesellschaft.json': 'Geist und Gesellschaft', 'buecher-natur-technik.json': 'Naturwissenschaft und Technik',
        'buecher-praxis.json': 'Praxis', 'buecher-sachbuch-bestseller.json': 'Sachbuch-Bestseller'}
ALIAS = {'der process': 'der proceß'}


def ntitel(t):
    t = (t or '').lower()
    t = re.sub(r'\(.*?\)', ' ', t)
    t = t.replace('…', ' ')
    for a, b in ALIAS.items():
        if t.strip().startswith(a):
            t = b + t.strip()[len(a):]
    t = t.replace('ß', 'ss')
    t = re.sub(r'[^a-z0-9äöü ]+', ' ', t)
    t = re.sub(r'\b(der|die|das|ein|eine|the|a|an)\b', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


def nautor(h):
    h = re.sub(r'\(.*?\)', ' ', h or '')
    h = re.split(r',|/| und |;', h)[0]
    w = [x for x in re.split(r'\s+', h.strip()) if x]
    return w[-1].lower() if w else ''


def gleich(t1, a1, t2, a2):
    if not a1 or a1 != a2:
        return False
    if not t1 or not t2:
        return False
    if t1[:14] == t2[:14]:
        return True
    kurz, lang = sorted([t1, t2], key=len)
    return len(kurz) >= 6 and lang.startswith(kurz)


def haupt_liste(D):
    out = []
    for datei, d in D.items():
        for k in d['kategorien']:
            for p in PLAETZE:
                b = k.get(p)
                if isinstance(b, dict):
                    out.append((ntitel(b.get('produkt')), nautor(b.get('hersteller')), datei, k, p, b))
    return out


def anwenden(D):
    log = []
    H = haupt_liste(D)
    n = 0
    for datei, d in D.items():
        for k in d['kategorien']:
            for a in k['alternativen']:
                a.pop('siehe', None)
                ta, aa = ntitel(a.get('produkt')), nautor(a.get('hersteller'))
                treffer = [h for h in H if h[3] is not k and gleich(ta, aa, h[0], h[1])]
                if not treffer:
                    continue
                treffer.sort(key=lambda h: PLAETZE.index(h[4]))
                h = treffer[0]
                a['siehe'] = {"datei": h[2], "bereich": KURZ[h[2]], "kategorie": h[3]['id'],
                              "kategorie_name": h[3]['name'], "platz": h[4]}
                n += 1
    log.append(f"Verweise 'siehe' gesetzt: {n}")
    # Prüfung Hauptplatz-Doppelungen über Kategorien hinweg
    fehler = []
    for i in range(len(H)):
        for j in range(i + 1, len(H)):
            x, y = H[i], H[j]
            if x[3] is y[3]:
                continue
            if gleich(x[0], x[1], y[0], y[1]):
                fehler.append(f"{x[2]}/{x[3]['id']}/{x[4]} == {y[2]}/{y[3]['id']}/{y[4]}: {x[5]['produkt'][:50]}")
    log.append(f"Hauptplatz-Doppelungen über Kategorien: {len(fehler)}")
    log.extend('  DOPPELT ' + f for f in fehler)
    return log
