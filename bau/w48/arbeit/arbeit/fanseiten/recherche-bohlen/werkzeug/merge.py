#!/usr/bin/env python3
"""Baut teil-lieder.json: Bohlen-Lieder für andere Interpreten.
Eingänge: teil-liste.json, teil-charts.json, teil-mitautoren.json, roh/lied-artikel.json"""
import json, re, sys, unicodedata, urllib.parse

B = sys.argv[1] if len(sys.argv) > 1 else '.'
liste = json.load(open(B + '/teil-liste.json', encoding='utf-8'))
charts = json.load(open(B + '/teil-charts.json', encoding='utf-8'))
mit = json.load(open(B + '/teil-mitautoren.json', encoding='utf-8'))
lied_art = json.load(open(B + '/roh/lied-artikel.json', encoding='utf-8'))

WP = 'https://de.wikipedia.org/wiki/'
Q_LISTE = WP + 'Liste_der_Autorenbeteiligungen_und_Produktionen_von_Dieter_Bohlen'
Q_DISKO = WP + 'Dieter_Bohlen/Diskografie'

# Eigene Projekte/Pseudonym-Acts von Bohlen -> gehören in die Bohlen-Diskografie, nicht hierher
EIGEN = {'Modern Talking', 'Blue System', 'Dieter Bohlen', 'Steve Benson', 'Ryan Simmons', 'René D’Angelo',
         'David Bernhardt', 'Sunday', 'Monza', 'Countdown G.T.O.', 'Major T.', 'Hit the Floor', 'Atisha'}
INSTRUMENTAL = {'Ricky King'}

def norm(s):
    s = (s or '').lower().replace('’', "'").replace("you're", 'you are')
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'\(.*?\)', '', s).replace('&', 'and')
    return re.sub(r'[^a-z0-9]', '', s)

ALIAS = {'Elli Erl': 'Elli', 'Alexander Klaws': 'Alexander', 'Lory Bianco': 'Bonnie Bianco', 'Daniel Wirtz': 'Wirtz',
         'Dieter Bohlen feat. Dionne Warwick': 'Dionne Warwick', 'Dieter Bohlen & Mark Medlock': 'Mark Medlock',
         'Vize, Dieter Bohlen & Imanbek feat. Leony': 'Vize'}
def inorm(s):
    s = ALIAS.get(s or '', s or '')
    s = norm(re.split(r'\s(?:/|&|x|×|feat\.?|und)\s', s)[0])
    return s

def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref[^>]*>.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"'''?", '', s)
    s = re.sub(r'<br\s*/?>', ', ', s); s = re.sub(r'<[^>]+>', '', s); s = re.sub(r'\{\{[^}]*\}\}', '', s)
    return re.sub(r'\s+', ' ', s).strip(' ,')

def namen(cell):
    return [p.strip() for p in re.split(r'\s*(?:,|•|/|;|\bund\b|&)\s*', cell) if p.strip()]

# Charts: Index nach (Titel, Interpret)
cidx = {}
for c in charts:
    cidx.setdefault((norm(c['titel']), inorm(c['interpret'])), []).append(c)
    cidx.setdefault((norm(c['titel']), ''), []).append(c)
benutzt = set()

# Lied-Artikel: Infobox Song
info = {}
for art, t in lied_art.items():
    m = re.search(r'\{\{Infobox Song(.*?)\n\}\}', t, flags=re.S)
    if not m: continue
    kv = {}
    for line in m.group(1).split('\n'):
        mm = re.match(r'\s*\|\s*([A-Za-zäöüÄÖÜ]+)\s*=\s*(.*)', line)
        if mm: kv[mm.group(1)] = clean(mm.group(2))
    titel = kv.get('Titel') or re.sub(r'\s*\(.*\)$', '', art)
    interp = kv.get('Interpret') or kv.get('Musiker') or ''
    info.setdefault(norm(titel), []).append(dict(artikel=art, interpret=interp, **{k: kv.get(k, '') for k in ('Autor', 'Text', 'Musik', 'Produzent', 'Album')}))

def suche(interp, titel):
    q = (interp + ' ' + titel).strip()
    e = urllib.parse.quote(q)
    return ('https://music.apple.com/de/search?term=' + e,
            'https://www.youtube.com/results?search_query=' + urllib.parse.quote_plus(q),
            'https://www.musixmatch.com/search?query=' + e)

out = []; ausgeschlossen = {}
for r in liste:
    ip = r['interpret']
    if ip in EIGEN or ip.startswith(('Modern Talking', 'Blue System')):
        ausgeschlossen[ip] = ausgeschlossen.get(ip, 0) + 1
        continue
    titel = r['titel']; nt = norm(titel)
    rolle = []
    if r['autor']: rolle.append('Autor')
    if r['produzent']: rolle.append('Produzent')
    ohne_rolle = not rolle
    # Typ
    if r['pos'] > 1 and not r['produzent']:
        typ = 'Coverversion (Bohlen nur als Autor)'
    elif r['pos'] > 1:
        typ = 'Neufassung/Neuaufnahme, von Bohlen produziert'
    elif not r['autor'] and r['produzent']:
        typ = 'Fremdes Lied, von Bohlen produziert'
    else:
        typ = 'Original'
    if 'Dieter Bohlen' in ip:
        typ = 'Duett/Kollaboration mit Bohlen'
    quellen = [Q_LISTE]; sicher = 'geprüft'; hinweis = []
    # Infobox-Details
    mitautoren = None; album = None
    for inf in info.get(nt, []):
        if inorm(inf['interpret']) and inorm(inf['interpret']) != inorm(ip):
            continue
        quellen.append(WP + inf['artikel'].replace(' ', '_'))
        aut = namen(inf['Autor']); tx = namen(inf['Text']); mu = namen(inf['Musik'])
        alle = aut + tx + mu
        if any('Bohlen' in a for a in alle):
            mitautoren = sorted({a for a in alle if 'Bohlen' not in a})
            rr = []
            if any('Bohlen' in a for a in aut) or (any('Bohlen' in a for a in mu) and any('Bohlen' in a for a in tx)):
                rr = ['Komponist', 'Texter'] if not mitautoren or any('Bohlen' in a for a in tx) else ['Komponist']
            elif any('Bohlen' in a for a in mu):
                rr = ['Komponist']
            elif any('Bohlen' in a for a in tx):
                rr = ['Texter']
            if aut and not tx and not mu and mitautoren:
                rr = ['Autor']  # Musik/Text nicht getrennt angegeben
            rolle = [x for x in rolle if x != 'Autor'] + rr
        if 'Bohlen' in inf['Produzent'] and 'Produzent' not in rolle:
            rolle.append('Produzent')
        if inf['Album'] and inf['Album'] not in ('–', '-'):
            album = inf['Album']
        break
    if mitautoren is None and nt in mit:
        for e in mit[nt]:
            if inorm(e['interpret']) == inorm(ip) or not e['interpret']:
                mitautoren = e['mitautoren']; album = album or re.sub(r'\s*\((?:Album|[^)]*-Album)\)$', '', e['album'])
                quellen.append(WP + e['album'].replace(' ', '_'))
                break
    # Charts
    cands = []
    for teil in [titel] + titel.split(' / '):
        cands += cidx.get((norm(teil), inorm(ip)), [])
    if not cands:
        cands = [c for c in cidx.get((nt, ''), []) if inorm(c['interpret'])[:5] == inorm(ip)[:5]]
    chart = None; art = 'Lied'
    for c in cands:
        if abs((c['jahr'] if isinstance(c['jahr'], int) else r['jahr']) - r['jahr']) <= 2:
            benutzt.add(id(c)); art = 'Single'
            if 'pos_de' in c:
                chart = {'platz': int(c['pos_de']), 'wochen': int(c['wochen_de']) if c.get('wochen_de', '').isdigit() else None}
            if Q_DISKO not in quellen: quellen.append(Q_DISKO)
            weitere = {k: c[k] for k in ('pos_at', 'pos_ch', 'pos_uk') if k in c}
            if weitere: hinweis.append('weitere Charts: ' + ', '.join(f"{k[4:].upper()} {v}" for k, v in weitere.items()))
            break
    if not rolle:
        rolle = ['nicht angegeben']; hinweis.append('Quelle führt den Titel ohne Rollenangabe (weder Autor noch Produzent markiert)')
    apple, yt, lyr = suche(ip, titel)
    if ip in INSTRUMENTAL:
        lyr = None; hinweis.append('Instrumental – kein Songtext')
    if r['werk'] != titel:
        hinweis.append(f"Fassung von „{r['werk']}“")
    if r['pseudonym']:
        hinweis.append('Pseudonym: ' + r['pseudonym'])
    out.append(dict(interpret=ip, titel=titel, jahr=r['jahr'], art=art, album=album, typ=typ,
                    rolle=rolle, mitautoren=mitautoren, chart_de=chart,
                    apple_music_suchlink=apple, youtube_suchlink=yt, songtext_link=lyr,
                    quelle=quellen, sicherheit=sicher, hinweis='; '.join(hinweis) or None))

# Chart-Einträge ohne Treffer in der Liste (nicht eigene Acts)
rest = []
for c in charts:
    if id(c) in benutzt: continue
    if any(e in c['interpret'] for e in ('Modern Talking', 'Blue System')) or c['interpret'] in EIGEN: continue
    rest.append(c)
ZUSATZ = {
  ('Heartbreak Hotel', 'C. C. Catch'): (['Autor', 'Produzent'], 'Original', 'Album Welcome to the Heartbreak Hotel'),
  ('C.C. Catch Megamix ’98', 'C. C. Catch feat. Krayzee'): (['Autor (der Originale)'], 'Remix/Megamix', 'Neuabmischung alter Bohlen-Titel'),
  ('I Can Lose My Heart Tonight ’99', 'C. C. Catch feat. Krayzee'): (['Autor'], 'Neufassung/Remix', None),
  ('Sunshine After the Rain', 'Alexander Klaws'): (['Autor oder Produzent (nicht unterschieden)'], 'unbekannt', 'Bohlens genaue Rolle laut Chartübersicht nicht angegeben'),
  ('Here I Am', 'Alexander Klaws'): (['Autor oder Produzent (nicht unterschieden)'], 'Original', None),
  ('Noch in 100.000 Jahren', 'DJ Ötzi'): (['Autor'], 'Coverversion (Bohlen nur als Autor)', 'deutsche Fassung von „In 100 Years …“ (Modern Talking) – aus Wissen, nicht geprüft'),
  ('Cherry Lady', 'Capital Bra'): (['Autor (Vorlage)'], 'Neuinterpretation auf Basis von „Cheri, Cheri Lady“', None),
}
neu = []
for c in rest:
    rolle, typ, hw = ZUSATZ.get((c['titel'], c['interpret']), (['Autor oder Produzent (nicht unterschieden)'], 'unbekannt', None))
    apple, yt, lyr = suche(c['interpret'], c['titel'])
    chart = {'platz': int(c['pos_de']), 'wochen': int(c['wochen_de']) if (c.get('wochen_de') or '').isdigit() else None} if c.get('pos_de') else None
    out.append(dict(interpret=c['interpret'], titel=c['titel'], jahr=c['jahr'], art='Single', album=None, typ=typ,
                    rolle=rolle, mitautoren=None, chart_de=chart, apple_music_suchlink=apple, youtube_suchlink=yt, songtext_link=lyr,
                    quelle=[Q_DISKO], sicherheit='geprüft' if (c['titel'], c['interpret']) not in (('Noch in 100.000 Jahren', 'DJ Ötzi'),) else 'aus_wissen',
                    hinweis=hw))
    neu.append(c['titel'])
rest = [c for c in rest if c['titel'] not in neu]
json.dump(dict(lieder=out, ausgeschlossen=ausgeschlossen, charts_ohne_listentreffer=rest),
          open(B + '/teil-lieder.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out), 'Lieder;', sum(1 for x in out if x['chart_de']), 'mit DE-Chart;',
      sum(1 for x in out if x['mitautoren']), 'mit Mitautoren;', sum(1 for x in out if x['mitautoren'] is not None), 'Autoren geprüft')
print('ausgeschlossen:', ausgeschlossen)
print('Charts ohne Treffer:', len(rest))
for c in rest: print('  ', c['jahr'], c['interpret'], '|', c['titel'], c.get('pos_de'))
