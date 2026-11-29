#!/usr/bin/env python3
"""Baut gerichte.json: alle Asien-Gerichte (Ost/Südost + Süd/Zentral; App-Bestand + neue) mit Wiki-Titeln aus den Quellen."""
import json, re, sys, unicodedata, urllib.parse, os

W = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(W, '..', 'daten')


def falten(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    for a, b in (('ß', 'ss'), ('ø', 'o'), ('æ', 'ae'), ('œ', 'oe'), ('đ', 'd'), ('ł', 'l'), ('ı', 'i'), ('ð', 'd'),
                 ('þ', 'th'), ('’', "'"), ('ʼ', "'"), ('ʻ', "'")):
        s = s.replace(a, b)
    return s


def slug(s, n=26):
    s = re.sub(r'[^a-z0-9]+', '-', falten(s)).strip('-')
    return s[:n].rstrip('-')


def wiki_titel(quellen):
    out = []
    for q in quellen or []:
        u = q.get('url', '')
        m = re.match(r'https?://(en|de)\.(?:m\.)?wikipedia\.org/wiki/([^#?]+)', u)
        if m:
            t = urllib.parse.unquote(m.group(2)).replace('_', ' ')
            if (m.group(1), t) not in out:
                out.append((m.group(1), t))
    return out


# Zusätzliche Artikel (eigene Gericht-Artikel, wo die Quellen nur Landesküche nennen); fehlende werden ignoriert
ZUSATZ = {
    'tm-dograma': [('en', 'Dograma')], 'bt-phaksha-paa': [('en', 'Phaksha paa'), ('en', 'Phaksha Paa')],
    'bt-jasha-maru': [('en', 'Jasha maru'), ('en', 'Jasha Maru')], 'kp-phyongyang-onban': [('en', 'Onban')],
    'tl-batar-da-an': [('en', 'Batar daan'), ('en', "Batar da'an")], 'uz-sho-rva': [('en', 'Shurpa')],
    'bd-alu-bhorta': [('en', 'Bhorta'), ('en', 'Aloo bhorta')], 'bd-kacchi-biriyani': [('en', 'Kacchi biryani')],
    'tm-gutap': [('en', 'Gutap')], 'uz-osh': [('en', 'Plov'), ('de', 'Plov')], 'kg-ashlyan-fu': [('en', 'Ashlan-fu'), ('en', 'Ashlyan-fu'), ('en', 'Ashlyamfu')],
    'in-dal-tadka': [('en', 'Dal tadka')], 'lk-appa': [('en', 'Hopper (food)')], 'kz-bauyrsaq': [('en', 'Baursak')],
    'tj-fatiri-ravghani': [('en', 'Fatir (bread)'), ('en', 'Fatiri')], 'tj-sambusa': [('en', 'Sambusa')],
    'tm-iclekli': [('en', 'Ishlekli')], 'in-palak-panir': [('de', 'Palak Paneer')], 'kh-lok-lak': [('en', 'Lok lak')],
    'mm-mont-hin-gar': [('de', 'Mohinga')], 'th-tom-yam-kung': [('de', 'Tom Yam')], 'vn-banh-mi-thit': [('de', 'Bánh mì')],
    'my-nasi-lemak': [('de', 'Nasi Lemak')], 'sg-hainan-jifan': [('de', 'Hainan-Hähnchenreis')],
    'ph-adobong-manok-at-baboy': [('de', 'Adobo')], 'in-masale-dose': [('de', 'Masala Dosa'), ('de', 'Dosa')],
    'np-momo': [('de', 'Momo (Gericht)')], 'np-dal-bhat-tarkari': [('de', 'Dal Bhat')], 'kz-besbarmaq': [('de', 'Beschbarmak')],
    'mn-buuz': [('de', 'Buuz')], 'af-qabili-palaw': [('de', 'Kabuli Palau')], 'in-murgh-makhani': [('de', 'Murgh Makhani')],
    'kg-lagman': [('de', 'Lagman')], 'kz-manti': [('de', 'Manti')], 'af-mantu': [('de', 'Manti')], 'lk-kottu-roti': [('de', 'Kottu')],
    'pk-halim': [('de', 'Haleem')], 'mn-khuushuur': [('de', 'Chuuschuur')], 'uz-somsa': [('de', 'Samsa')],
    'th-som-tam': [('de', 'Som Tam')], 'vn-goi-cuon': [('de', 'Gỏi cuốn')], 'th-khao-niao-mamuang': [('de', 'Mango Sticky Rice')],
}


def main():
    idx = json.load(open(os.path.join(D, 'app', 'index.json')))
    app = {l['i']: l for l in idx['laender']}
    ids = {g['id'] for l in idx['laender'] for g in l['g']}
    rows = []
    isos = []
    for f in ['asien_ost_suedost.json', 'asien_sued_zentral.json']:
        for l in json.load(open(os.path.join(D, f)))['laender']:
            isos.append(l['iso2'])
            namen = {g['n']: g['id'] for g in app[l['iso2']]['g']}
            for g in l['gerichte']:
                rows.append({'iso': l['iso2'], 'land': l['land'], 'gericht': g['name'], 'original': g['original'],
                             'gericht_id': namen.get(g['name']), 'neu': False, 'datei_quelle': f, 'kurz': g['kurz'],
                             'urrezept': g.get('urrezept', ''), 'wiki': wiki_titel(g.get('quellen'))})
    for f in ['asien-ost.json', 'asien-sued-nahost.json']:
        d = json.load(open(os.path.join(D, 'neu', f)))
        for l in d['laender']:
            if l['iso2'] not in isos:
                continue
            for g in l.get('neue_gerichte', []):
                basis = l['iso2'].lower() + '-' + slug(re.split(r'[(/]', g['original'])[0])
                gid, n = basis, 2
                while gid in ids:
                    gid, n = f'{basis}-{n}', n + 1
                ids.add(gid)
                rows.append({'iso': l['iso2'], 'land': l['land'], 'gericht': g['name'], 'original': g['original'],
                             'gericht_id': gid, 'neu': True, 'datei_quelle': 'neu/' + f, 'id_berechnet': True,
                             'kurz': g['kurz'], 'urrezept': g.get('urrezept', ''), 'wiki': wiki_titel(g.get('quellen'))})
    for r in rows:
        for e in ZUSATZ.get(r['gericht_id'], []):
            if list(e) not in [list(x) for x in r['wiki']]:
                r['wiki'].append(e)
    json.dump(rows, open(os.path.join(W, 'gerichte.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(rows), 'Gerichte;', sum(1 for r in rows if not r['wiki']), 'ohne Wiki-Quelle;',
          sum(1 for r in rows if not r['gericht_id']), 'ohne ID')
    for r in rows:
        if not r['wiki']:
            print('  ohne:', r['gericht_id'], r['original'])


main()
