# baue.py: charts-1990er.json aus lieder_basis + wahl.json + Alben + overrides + Texten bauen
import json, re, os, glob, urllib.parse, datetime
from wtparse import find_templates, split_params, plain, first_link, year, norm
import overrides as OV

ZIEL = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-1990er.json'
L = json.load(open('kopie/lieder_basis.json'))
WA = {str(w['nr']): w for w in json.load(open('wahl.json'))}
H = json.load(open('texte/hg_A.json')); H.update(json.load(open('texte/hg_B.json')))
HC = json.load(open('texte/hg_C.json'))
EXTRA = [l.rstrip('\n').split('|') for l in open('ergaenzung_uk_us.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]

# ---- Alben (en Infobox album) ----
ALB = {}
for f in glob.glob('alben/*.json'):
    for k, v in json.load(open(f)).items():
        if v.get('fehlt') or not v.get('wikitext'): continue
        for s, b in find_templates(v['wikitext'], r'Infobox album'):
            h, n, p = split_params(b)
            ALB[k] = dict(titel=v['titel'], url=v['url'], released=plain(n.get('released', '')), label=plain(n.get('label', '')), typ=plain(n.get('type', '')).lower(),
                          artist=plain(n.get('artist', '')).lower())
            break

MON = {m: i + 1 for i, m in enumerate(['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'])}
MON.update({m: i + 1 for i, m in enumerate(['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'])})
def datum(s):
    """erstes Datum im Text -> (jahr, monat, tag) mit None, wo unbekannt"""
    s = (s or '').strip()
    m = re.search(r'\b(19\d\d|20\d\d)-(\d{1,2})(?:-(\d{1,2}))?\b', s)
    if m: return (int(m.group(1)), int(m.group(2)), int(m.group(3)) if m.group(3) else None)
    m = re.search(r'(\d{1,2})\.?\s+([A-Za-zäÄ]+)\.?\s+(19\d\d|20\d\d)', s)
    if m and m.group(2).lower() in MON: return (int(m.group(3)), MON[m.group(2).lower()], int(m.group(1)))
    m = re.search(r'([A-Za-zäÄ]+)\s+(\d{1,2}),\s+(19\d\d|20\d\d)', s)
    if m and m.group(1).lower() in MON: return (int(m.group(3)), MON[m.group(1).lower()], int(m.group(2)))
    m = re.search(r'([A-Za-zäÄ]+)\s+(19\d\d|20\d\d)', s)
    if m and m.group(1).lower() in MON: return (int(m.group(2)), MON[m.group(1).lower()], None)
    y = year(s)
    return (y, None, None) if y else None
def dstr(d):
    if not d: return None
    return '-'.join([f'{d[0]:04d}'] + [f'{x:02d}' for x in d[1:] if x])
def frueher(a, b):
    """True, wenn Datum a sicher vor b liegt"""
    if not a or not b: return False
    for x, y in zip(a, b):
        if x is None or y is None: return False
        if x != y: return x < y
    return False
def label_kurz(s):
    s = (s or '').split('(')[0] if re.search(r'\(\s*(?:19|20)\d\d', s or '') else s
    s = re.sub(r'\s*\((?:UK|US|U\.S\.|Europe|international|worldwide|Germany)[^)]*\)', '', s or '')
    s = s.replace('|', ' / ')
    parts = [p.strip() for p in re.split(r'\s*/\s*|\s*,\s*', s) if p.strip()]
    return ' / '.join(dict.fromkeys(parts[:3])) or None
def erstes_album(s):
    s = (s or '').strip()
    s = re.split(r'\s+(?:and|und)\s+(?=[A-Z])', s)[0]
    return s.strip(' ,;/') or None

def suchlink(*teile):
    q = ' '.join(t for t in teile if t)
    q = re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Version|Radio)[^)]*)\)', '', q)
    q = re.sub(r'\s+(?:feat\.|featuring|ft\.)\s+.*$', '', q) if len(q) > 60 else q
    return 'https://music.apple.com/de/search?term=' + urllib.parse.quote(q.replace('’', "'"))
def yt_such(*teile):
    return 'https://www.youtube.com/results?search_query=' + urllib.parse.quote(' '.join(t for t in teile if t).replace('’', "'"))
def haupt(interpret):
    return re.split(r'\s+(?:feat\.|featuring|ft\.|with)\s+', interpret)[0]

def wochen_platz1(laeufe):
    seen = {}; tot = 0
    for a, b in laeufe:
        if a in seen: seen[a] = max(seen[a], b); continue
        seen[a] = b
    for a, b in seen.items():
        d = (datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days + 1
        tot += round(d / 7)
    return tot or None

def de_chart_wahl(w, nr1, jahr=None):
    alle = w.get('de_charts', [])
    # Jahr je Eintrag: eigenes Jahr= oder das des folgenden Jahrescharts-Eintrags
    for i, x in enumerate(alle):
        if x['jahrescharts'] or x.get('ej'): continue
        x['ej'] = x.get('jahr') or next((y.get('jahr') for y in alle[i + 1:] if y['jahrescharts'] and y.get('jahr')), None)
    c = [x for x in alle if not x['jahrescharts'] and x['platz'] and re.match(r'^\d+$', x['platz'] or '')]
    if jahr:
        nah = [x for x in c if x.get('ej') and abs(x['ej'] - jahr) <= 1]
        fern = [x for x in c if x.get('ej') and abs(x['ej'] - jahr) > 1]
        if nah: c = nah
        elif fern and len(fern) == len(c): return None
    if not c: return None
    pas = [x for x in c if x['passt']]
    if nr1:
        p1 = [x for x in pas if x['platz'] == '1'] or [x for x in c if x['platz'] == '1']
        return p1[0] if p1 else None
    if pas: return pas[0]
    if w.get('de_box'): return c[0]
    return None

def baue(nr, titel, interpret, w, chart, jahr, hg, auswahl, quellen0):
    eb = w.get('en_box'); db = w.get('de_box')
    q = 'geprüft' if (eb or db) else 'aus_wissen'
    # Erstveröffentlichung (Single) aus der Infobox der Hit-Fassung
    rel = (eb or {}).get('released') or (db or {}).get('released') or ''
    d_single = datum(rel)
    de_rel = (db or {}).get('released', '')
    ms = re.search(r'([^/]*?)\s*\(Single', de_rel)
    if ms and datum(ms.group(1)): d_single = datum(ms.group(1)) if not eb or not datum(eb.get('released')) else datum(eb.get('released'))
    elif db and '(Album' in de_rel and eb:  # de-Infobox nennt nur Album-Datum -> Single-Datum aus en
        d_single = datum(eb.get('released')) or d_single
    elif db and '(Album' in de_rel and not eb:
        d_single = None
    label = label_kurz((eb or {}).get('label') or (db or {}).get('label'))
    typ = ((eb or {}).get('typ') or '').lower()
    art = 'Single' if (not typ or 'single' in typ) else ('EP' if 'ep' == typ else 'Single')
    erst = dict(art=art, titel=titel, jahr=d_single[0] if d_single else None, label=label, datum=dstr(d_single) if d_single and d_single[1] else None)
    # Album
    at = (eb or {}).get('album_text')
    if at and not at[:1].isupper() and not at[:1].isdigit(): at = None
    alb_name = at or erstes_album((eb or {}).get('album') or (db or {}).get('album'))
    alb_link = (eb or {}).get('album_link')
    ainfo = ALB.get(alb_link) if alb_link else None
    album = None; kompil = None
    if alb_name and alb_name not in ('–', '-'):
        aj = datum(ainfo['released']) if ainfo else None
        m = re.search(r'([^/]*?)\s*\(Album', (db or {}).get('released', ''))
        if m and datum(m.group(1)) and datum(m.group(1))[1] and not (aj and aj[1]): aj = datum(m.group(1))
        album = dict(titel=alb_name, jahr=aj[0] if aj else None)
        if ainfo:
            album['quelle'] = ainfo['url']
            if 'various' in ainfo['artist'] and 'soundtrack' not in ainfo['typ']:
                kompil = album; album = None
                alt = erstes_album((db or {}).get('album'))
                if alt and alt != kompil['titel'] and alt not in ('–', '-'): album = dict(titel=alt, jahr=None)
            elif 'compilation' in ainfo['typ'] or 'greatest' in ainfo['typ']: album['art'] = 'Sammlung des Künstlers'
            elif 'soundtrack' in ainfo['typ']: album['art'] = 'Soundtrack'
            # erschien das Album sicher vor der Single? -> Album ist die Erstveröffentlichung
        if album and not ainfo and aj and frueher(aj, d_single):
            erst = dict(art='Album', titel=album['titel'], jahr=aj[0], label=label, datum=dstr(aj) if aj[1] else None, hinweis=f'Die Single folgte {d_single[0]}.')
        if ainfo:
            if album and frueher(aj, d_single):
                eigen = album['titel'] == alb_name
                if not eigen: album['jahr'] = aj[0]
                erst = dict(art='Album', titel=album['titel'], jahr=aj[0], label=label or (label_kurz(ainfo['label']) if eigen else None), datum=dstr(aj) if aj[1] else None,
                            hinweis=f'Die Single „{re.sub(r" [(][^)]*(?:Remix|Mix)[^)]*[)]", "", titel)}“ folgte {d_single[0] if d_single else "später"}.')
    if album and not album.get('jahr'):
        for k, v in OV.AJ.items():
            if album['titel'].startswith(k): album['jahr'] = v; album['jahr_quelle'] = 'aus_wissen'; break
    hinweis_album = None
    # Overrides
    o = OV.O.get(nr) or OV.W.get(nr) or {}
    if 'erst' in o: erst = {k: v for k, v in o['erst'].items()}
    if 'album' in o:
        album = o['album']
    if 'kompilation' in o: kompil = o['kompilation']
    if o.get('hinweis_album'): hinweis_album = o['hinweis_album']
    if o.get('hinweis'): erst['hinweis'] = o['hinweis']
    if 'q' in o: q = o['q']
    elif nr in OV.W: q = 'aus_wissen'
    if o.get('chart'):
        for k, v in o['chart'].items():
            if v is not None and chart.get(k) is None: chart[k] = v
    erst = {k: v for k, v in erst.items() if v is not None or k in ('label', 'jahr')}
    # Vorlage (Urfassung)
    vor = OV.V.get(nr)
    if not vor and w.get('ur_box'):
        u = w['ur_box']; ud = datum(u['released'])
        vor = dict(interpret=u['artist'], titel=titel if not u['name'] else u['name'], jahr=ud[0] if ud else None, art='Single')
    # Kaufen
    hi = haupt(interpret)
    kaufen = []
    if erst['art'] == 'Album':
        kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=suchlink(hi, erst['titel']),
                           hinweis=f'Erschien zuerst auf dem Album „{erst["titel"]}“' + (f' ({erst["jahr"]})' if erst.get('jahr') else '') + '. Suchlink – Originalalbum wählen, keine Sammlung.'))
    else:
        txt = f'Original-{erst["art"]}' + (f' ({erst["jahr"]}' + (f', {erst["label"]}' if erst.get('label') else '') + ')' if erst.get('jahr') else '')
        kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=suchlink(hi, titel),
                           hinweis=txt + '. Suchlink – im Shop die Ausgabe des Hit-Interpreten aus dem Erscheinungsjahr wählen (Single/Maxi), keine Sampler.'))
    if album and album.get('titel') and album['titel'] != erst.get('titel'):
        kaufen.append(dict(shop='iTunes/Apple Music', art='naechstes_original', link=suchlink(hi, album['titel']),
                           hinweis=(f'Hit-Sammlung des Künstlers „{album["titel"]}“' + (f' ({album["jahr"]})' if album.get('jahr') else '') + ', auf der das Lied zuerst auf Album erschien (kein Sampler fremder Interpreten): nächster Original-Weg, falls die Single digital fehlt.') if album.get('art') == 'Sammlung des Künstlers' else
                                   (f'Ursprüngliches Album „{album["titel"]}“' + (f' ({album["jahr"]})' if album.get('jahr') else '') + (' – Soundtrack' if album.get('art') == 'Soundtrack' else '') + ': nächster Original-Weg, falls die Single digital fehlt.')))
    if kompil:
        kaufen.append(dict(shop='iTunes/Apple Music', art='compilation', link=suchlink(hi, kompil['titel']),
                           hinweis=f'Sammlung „{kompil["titel"]}“' + (f' ({kompil["jahr"]})' if kompil.get('jahr') else '') + ' – nur als letzter Ausweg (keine Originalveröffentlichung).'))
    if not album and not kompil:
        kaufen[0]['hinweis'] += ' Kein reguläres Studioalbum bekannt: Fehlt die Single digital, bleibt nur eine Sammlung – die dann als Notlösung ansehen.'
    if vor:
        gleich = norm(vor['interpret']).replace(' ', '') in norm(interpret).replace(' ', '')
        if gleich:
            kaufen[0]['hinweis'] += ' ' + (vor.get('hinweis') or f'Die Hit-Fassung ist eine spätere Fassung; die Urfassung stammt von {vor.get("jahr")}.')
        else:
            kaufen[0]['hinweis'] += f' Achtung: Es gibt eine ältere Urfassung von {vor["interpret"]}' + (f' ({vor["jahr"]})' if vor.get('jahr') else '') + ' – gemeint ist hier die Hit-Fassung.'
    # Video
    if w.get('yt'):
        video = dict(offiziell_url=f'https://www.youtube.com/watch?v={w["yt"]}', suchlink=yt_such(hi, titel, 'official video'),
                     hinweis='Musikvideo laut Wikipedia-Artikel (Infobox „External music video“); ob der Kanal offiziell ist, im Zweifel prüfen.')
    else:
        video = dict(suchlink=yt_such(hi, titel, 'official video'), hinweis='Suchlink – Kanal des Künstlers oder der Plattenfirma bevorzugen.')
    quellen = list(quellen0)
    for u in [w.get('de_url'), w.get('en_url'), (album or {}).get('quelle'), o.get('quelle')]:
        if u and u not in quellen: quellen.append(u)
    if chart.get('quelle') and chart['quelle'] not in quellen: quellen.append(chart['quelle'])
    rec = dict(id=f'h{jahr}-{nr if isinstance(nr, int) else "x"}', titel=titel, interpret=interpret, jahr=jahr, chart=chart, erstveroeffentlichung=erst)
    if album: rec['original_album'] = {k: v for k, v in album.items() if k in ('titel', 'jahr', 'art', 'jahr_quelle')}
    else: rec['original_album'] = None
    if hinweis_album: rec['album_hinweis'] = hinweis_album
    if vor: rec['vorlage'] = vor
    rec.update(kaufen=kaufen, video=video, hintergrund=hg, quellen=quellen, sicherheit=q, auswahl=auswahl)
    return rec

LIST = 'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({})'
JAHR = 'https://www.offiziellecharts.de/charts/single-jahr/for-date-{}'
lieder = []
for l in L:
    nr = l['nr']; w = WA[str(nr)]
    nr1 = bool(l['nr1_ab'])
    jc = sorted(l['jahrescharts'], key=lambda x: x['jahr'])
    jahr = jc[0]['jahr'] if jc else int(l['nr1_ab'][:4])
    if nr1 and jahr < 1990: jahr = 1990
    if nr1 and not jc: jahr = max(1990, int(l['nr1_ab'][:4]))
    chart = dict(land='DE', platz=1 if nr1 else None, wochen=None, liste='Media Control (offizielle deutsche Single-Charts)')
    dc = de_chart_wahl(w, nr1, jahr)
    if dc:
        if not nr1 and dc['platz']: chart['platz'] = int(dc['platz'])
        if dc['wochen'] and re.match(r'^\d+$', dc['wochen']): chart['wochen'] = int(dc['wochen'])
        if dc.get('url') and 'offiziellecharts' in dc['url']: chart['quelle'] = dc['url']
    if nr1:
        chart['wochen_platz_1'] = wochen_platz1(l['laeufe'])
        chart['erstmals_platz_1'] = l['nr1_ab']
    if jc: chart['jahrescharts'] = [dict(jahr=x['jahr'], platz=x['platz']) for x in jc]
    if chart['platz'] is None and w.get('en_de_platz'):
        chart['platz'] = w['en_de_platz']; chart['platz_quelle'] = 'Charttabelle der englischen Wikipedia (Germany)'
    if chart['platz'] is None:
        chart['hinweis'] = 'Höchstplatz nicht geprüft; belegt ist der Platz in der Jahreshitparade.'
    if chart['wochen'] is None:
        chart['hinweis'] = (chart.get('hinweis', '') + ' Wochenzahl in den Charts nicht geprüft.').strip()
    chart['wochen_bedeutung'] = 'wochen = Wochen in den Top 100 insgesamt; wochen_platz_1 = Wochen auf Platz 1'
    quellen0 = []
    if nr1:
        for y in sorted({int(l['nr1_ab'][:4])} | {int(b[:4]) for a, b in l['laeufe']}): quellen0.append(LIST.format(y))
    for x in jc:
        u = LIST.format(x['jahr']) if x['platz'] <= 10 else JAHR.format(x['jahr'])
        if u not in quellen0: quellen0.append(u)
    auswahl = 'DE Nr. 1' + (' + Jahres-Top-20' if jc else '') if nr1 else 'DE Jahres-Top-20'
    rec = baue(nr, l['titel'], l['interpret'], w, chart, jahr, H.get(str(nr), ''), auswahl, quellen0)
    rec['id'] = f'h{jahr}-{nr:03d}'
    lieder.append(rec)

for t, a, ch, y, ek in EXTRA:
    w = WA['X:' + t]
    laender = [c.split(':') for c in ch.split(',')]
    chart = dict(land=laender[0][0], platz=int(laender[0][1]), wochen=None, liste='UK Singles Chart' if laender[0][0] == 'UK' else 'Billboard Hot 100',
                 weitere=[dict(land=c[0], platz=int(c[1])) for c in laender[1:]] or None, hinweis='Ergänzung: Nummer 1 in UK/USA; deutsche Platzierung hier nicht erfasst.')
    chart = {k: v for k, v in chart.items() if v is not None or k == 'wochen'}
    q0 = [f'https://en.wikipedia.org/wiki/List_of_UK_Singles_Chart_number_ones_of_the_{"1990s"}' if laender[0][0] == 'UK' else f'https://en.wikipedia.org/wiki/List_of_Billboard_Hot_100_number_ones_of_{y}']
    rec = baue('X:' + t, t, a, w, chart, int(y), HC.get(t, ''), 'UK/US Nr. 1 (Ergänzung)', q0)
    rec['id'] = f'h{y}-x{len(lieder):03d}'
    lieder.append(rec)

# Eurodance-Ergänzungen aus der Parallel-Recherche (gleiche Methode, Wikipedia-Infoboxen) übernehmen
if os.path.exists('kopie/fremd_charts-1990er.json'):
    for f in json.load(open('kopie/fremd_charts-1990er.json'))['lieder']:
        if f.get('kategorie') != 'eurodance_ergaenzung': continue
        c = dict(land='DE', platz=f['chart'].get('platz'), wochen=f['chart'].get('wochen'), liste='Media Control (offizielle deutsche Single-Charts)',
                 hinweis='Ergänzung: bekannter Eurodance-Hit, nicht unter den Jahres-Top-20.' + ('' if f['chart'].get('platz') else ' Höchstplatz nicht geprüft.'),
                 wochen_bedeutung='wochen = Wochen in den Top 100 insgesamt')
        k = []
        for i, x in enumerate(f['kaufen']):
            x = dict(x)
            if i > 0 and x['art'] == 'original': x['art'] = 'naechstes_original'
            k.append(x)
        v = {kk: vv for kk, vv in f['video'].items() if vv}
        oa = f.get('original_album')
        rec = dict(id=f'h{f["jahr"]}-e{len(lieder):03d}', titel=f['titel'], interpret=f['interpret'], jahr=f['jahr'], chart=c,
                   erstveroeffentlichung=f['erstveroeffentlichung'], original_album=({'titel': oa['titel'], 'jahr': oa.get('jahr')} if oa else None),
                   kaufen=k, video=v, hintergrund=f['hintergrund'], quellen=f['quellen'], sicherheit=f['sicherheit'], auswahl='DE Ergänzung (Eurodance)')
        if f.get('vorlage'): rec['vorlage'] = f['vorlage'] if isinstance(f['vorlage'], dict) else dict(hinweis=f['vorlage'])
        lieder.append(rec)
gepr = sum(1 for x in lieder if x['sicherheit'] == 'geprüft')
out = dict(
    bereich='Chart-Hits 1990–1999: alle deutschen Nummer-eins-Singles (Media Control) und die Jahres-Top-20 Deutschland je Jahr, ergänzt um sehr bekannte Nummer-eins-Hits aus Großbritannien und den USA.',
    stand='Nov 2026',
    hinweise=[
        '„interpret“ ist die Fassung, die das Lied in Deutschland (bzw. bei Ergänzungen in UK/USA) bekannt gemacht hat. Ältere Urfassungen stehen bei Coverversionen und Remix-Hits unter „vorlage“.',
        'Kauf-Reihenfolge: Original-Single bzw. Album, auf dem das Lied zuerst erschien → ursprüngliches Album → Sammlung nur als letzter Ausweg (art = compilation).',
        'Alle Kauf-Links sind Suchlinks im Apple-Music-Webshop: Die Shop-Schnittstelle war während der Recherche gesperrt, daher ist nicht geprüft, ob die Originalausgabe digital angeboten wird. Bitte im Shop auf Erscheinungsjahr und Interpret achten.',
        'Ist erstveroeffentlichung.art = „Album“, erschien das Album nachweislich vor der Single.',
        'sicherheit „geprüft“: Erscheinungsjahr/Label/Album aus der Infobox des Wikipedia-Artikels zur Hit-Fassung bzw. aus der Künstler-Diskografie. „aus_wissen“: nicht in einer gelesenen Quelle bestätigt.',
        'Jahres-Top-20: Plätze 1–10 aus den Wikipedia-Listen, Plätze 11–20 aus den offiziellen Jahrescharts (offiziellecharts.de, per Websuche gelesen) – dort kleine Unsicherheiten möglich (u. a. 1996 Platz 14, Reihenfolge 1999).',
        'Video-Links stammen aus den Wikipedia-Artikeln (Infobox „External music video“) und wurden nicht abgerufen; Hintergrundtexte sind eigene Zusammenfassungen, keine Songtexte.',
        'chart.platz bei Jahres-Top-20-Titeln: aus der deutschen Wikipedia (offizielle Charts als Beleg) oder, wo dort nichts steht, aus der Charttabelle der englischen Wikipedia (platz_quelle).',
        'Sieben Eurodance-Ergänzungen (Scooter, Vengaboys, Corona, Real McCoy, 2 Unlimited) stammen aus einer parallelen Recherche nach derselben Methode.'],
    zahlen=dict(lieder=len(lieder), geprueft=gepr, aus_wissen=len(lieder) - gepr,
                de_nr1=sum(1 for x in lieder if x['auswahl'].startswith('DE Nr. 1')), nur_top20=sum(1 for x in lieder if x['auswahl'] == 'DE Jahres-Top-20'),
                uk_us=sum(1 for x in lieder if x['auswahl'].startswith('UK/US')), eurodance=sum(1 for x in lieder if 'Eurodance' in x['auswahl'])),
    lieder=lieder)
os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
json.dump(out, open('charts-1990er.mo.json', 'w'), ensure_ascii=False, indent=1)
import sys
if '--ziel' in sys.argv: json.dump(out, open(ZIEL, 'w'), ensure_ascii=False, indent=1); print('geschrieben', ZIEL)
print(out['zahlen'])
