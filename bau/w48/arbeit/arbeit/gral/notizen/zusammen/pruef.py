# Prüft alle buecher-*.json und buecher-index.json (falls vorhanden).
import json, glob, os, re, sys
DATEN = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'daten'))
KAT_PFLICHT = ['id', 'name', 'warum_wichtig', 'gral', 'preis_leistung', 'geheimtipp', 'alternativen', 'fuer_wen',
               'lesezeit_ca_h', 'gemeinfrei', 'quellen', 'sicherheit', 'neu_pruefen']
SLOT_PFLICHT = ['produkt', 'hersteller', 'preis_ca_eur', 'warum', 'links']
EMOJI = re.compile('[\U0001F000-\U0001FAFF☀-➿⬀-⯿️]')
AFF = re.compile(r'[?&](tag|affid|aff|partner|ref|camp|linkCode)=', re.I)
fehler = []
D = {}
for f in sorted(glob.glob(os.path.join(DATEN, 'buecher-*.json'))):
    name = os.path.basename(f)
    if name == 'buecher-index.json':
        continue
    roh = open(f, encoding='utf-8').read()
    try:
        d = json.loads(roh)
    except Exception as e:
        fehler.append(f"{name}: JSON kaputt {e}"); continue
    D[name] = d
    if EMOJI.search(roh): fehler.append(f"{name}: Emoji gefunden")
    if re.search(r'\bxander', roh, re.I): fehler.append(f"{name}: 'Xander' gefunden")
    for u in re.findall(r'"(?:url|seite|kostenlos_url|kostenlos_lesen_url|kostenlos_legal_url)": "([^"]*)"', roh):
        if not u.startswith('https://') and u not in ('http://www.withouthotair.com/',): fehler.append(f"{name}: kein https: {u}")
        if AFF.search(u): fehler.append(f"{name}: Affiliate? {u}")
    ids = set()
    for k in d['kategorien']:
        for p in KAT_PFLICHT:
            if p not in k: fehler.append(f"{name}/{k.get('id')}: fehlt {p}")
        if k['id'] in ids: fehler.append(f"{name}: id doppelt {k['id']}")
        ids.add(k['id'])
        if k.get('sicherheit') not in ('belegt', 'teilweise'): fehler.append(f"{name}/{k['id']}: sicherheit={k.get('sicherheit')}")
        if 'streitpunkt' in k and (not isinstance(k['streitpunkt'], str) or len(k['streitpunkt']) < 20):
            fehler.append(f"{name}/{k['id']}: streitpunkt leer")
        if k.get('sicherheit') == 'belegt' and 'streitpunkt' in k:
            fehler.append(f"{name}/{k['id']}: belegt trotz streitpunkt")
        for s in ['gral', 'fach_standardwerk', 'preis_leistung', 'geheimtipp']:
            b = k.get(s)
            if b is None: continue
            for p in SLOT_PFLICHT:
                if p == 'preis_ca_eur' and p in b: continue  # null = Preis unbekannt, erlaubt
                if p not in b or b[p] in (None, '', []): fehler.append(f"{name}/{k['id']}/{s}: fehlt {p}")
            if b.get('preis_ca_eur') is not None and not isinstance(b.get('preis_ca_eur'), (int, float)): fehler.append(f"{name}/{k['id']}/{s}: preis kein Zahl")
        for a in k['alternativen']:
            if not a.get('produkt') or not a.get('wofuer'): fehler.append(f"{name}/{k['id']}: Alternative unvollständig {a}")
for name, d in D.items():
    for k in d['kategorien']:
        for a in k['alternativen']:
            s = a.get('siehe')
            if s:
                z = D.get(s['datei'])
                ziel = [x for x in z['kategorien'] if x['id'] == s['kategorie']] if z else []
                if not ziel or s['platz'] not in ziel[0]: fehler.append(f"{name}/{k['id']}: siehe ins Leere {s}")
idx = os.path.join(DATEN, 'buecher-index.json')
if os.path.exists(idx):
    I = json.load(open(idx, encoding='utf-8'))
    roh = open(idx, encoding='utf-8').read()
    if EMOJI.search(roh) or re.search(r'\bxander', roh, re.I): fehler.append("index: Emoji/Xander")
    for b in I['bereiche']:
        if b['datei'] not in D: fehler.append(f"index: Datei fehlt {b['datei']}")
        elif b['kategorien_anzahl'] != len(D[b['datei']]['kategorien']): fehler.append(f"index: Anzahl falsch {b['datei']}")
    if len(I['start_auswahl']) != 12: fehler.append(f"index: start_auswahl hat {len(I['start_auswahl'])}")
    for e in I['start_auswahl'] + I['gemeinfrei_kostenlos']:
        z = D.get(e['datei'])
        ziel = [x for x in z['kategorien'] if x['id'] == e['kategorie']] if z else []
        if not ziel: fehler.append(f"index: Ziel fehlt {e}")
        elif e.get('platz') and e['platz'] not in ziel[0]: fehler.append(f"index: Platz fehlt {e}")
    for e in I['gemeinfrei_kostenlos']:
        if not e['url'].startswith('https://'): fehler.append(f"index: kein https {e['url']}")
print('FEHLER:', len(fehler))
print('\n'.join(fehler[:80]))
sys.exit(1 if fehler else 0)
