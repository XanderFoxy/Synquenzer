#!/usr/bin/env python3
"""Handverlesene Alben/Soundtracks, die Bohlen für andere produziert (ganz oder teilweise) hat -> teil-alben-final.json
Jeder Eintrag mit Beleg (Wikipedia-Artikel). DE-Albumchart automatisch aus den geladenen Wikitexten."""
import json, re, sys, urllib.parse, unicodedata
B = sys.argv[1] if len(sys.argv) > 1 else '.'
WP = 'https://de.wikipedia.org/wiki/'
ENWP = 'https://en.wikipedia.org/wiki/'
texte = {}
for f in ('roh/alben-artikel.json', 'roh/interpreten-artikel.json', 'roh/interpreten-artikel-2.json'):
    texte.update(json.load(open(B + '/' + f, encoding='utf-8')))
mit = json.load(open(B + '/teil-mitautoren.json', encoding='utf-8'))
liste = json.load(open(B + '/teil-liste.json', encoding='utf-8'))
def listen_anteil(ip, j):
    ip0 = ip.split(' (')[0].split(' & ')[0]
    rows = [r for r in liste if r['interpret'] == ip0 and r['jahr'] == j]
    return len(rows), sum(1 for r in rows if r['autor']), sum(1 for r in rows if r['produzent'])

def norm(s):
    s = unicodedata.normalize('NFKD', (s or '').lower()); s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]', '', s)

def chart_aus_artikel(art):
    t = texte.get(art)
    if not t: return None
    for blk in re.findall(r'\{\{Chartplatzierungen(.*?)\n\}\}', t, flags=re.S):
        if re.search(r'\|\s*Jahr\s*=', blk.split('{{Charts')[0]) or 'Jahrescharts' in blk.split('{{Charts')[0]:
            continue
        m = re.search(r'\{\{Charts\|DEU-A\|(?:Jahr=\d+\|)?(\d+)(?:\|(\d+))?', blk)
        if m: return {'platz': int(m.group(1)), 'wochen': int(m.group(2)) if m.group(2) else None}
    return None

def chart_aus_disko(titel, jahr):
    for k, t in texte.items():
        for blk in re.findall(r'\{\{Charteintrag(.*?)\n\}\}', t, flags=re.S):
            if not re.search(r'Jahr\s*=\s*%d' % jahr, blk): continue
            kv = {}
            for line in blk.split('\n'):
                for part in re.split(r'\s\|\s(?=[A-Za-z_]+\d*\s*=)', line.lstrip('| ')):
                    m = re.match(r'\s*([A-Za-z_]+?)(\d*)\s*=\s*(.*)', part)
                    if m: kv[(m.group(1), m.group(2) or '1')] = m.group(3).strip()
            for (f, i), v in kv.items():
                if f == 'Titel' and norm(re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', v)).startswith(norm(titel)):
                    p = kv.get(('POS_DE', i)); w = kv.get(('WO_DE', i))
                    if p and p.isdigit(): return {'platz': int(p), 'wochen': int(w) if w and w.isdigit() else None}, k
    return None, None

def mitautoren_album(art):
    s = set()
    for v in mit.values():
        for e in v:
            if e['album'] == art: s.update(e['mitautoren'])
    return sorted(x for x in s if not x.startswith('feat'))

# (interpret, titel, jahr, typ, umfang, rolle, wp-artikel oder None, beleg-quelle(n), sicherheit, hinweis)
A = [
 ('C. C. Catch', 'Catch the Catch', 1986, 'Studioalbum', 'komplett', ['Komponist', 'Texter', 'Produzent'], None, [ENWP + 'C._C._Catch', WP + 'C._C._Catch'], 'geprüft', 'en-WP: zwölf Singles und vier Alben mit Bohlen bis 1989'),
 ('C. C. Catch', 'Welcome to the Heartbreak Hotel', 1986, 'Studioalbum', 'komplett', ['Komponist', 'Texter', 'Produzent'], None, [ENWP + 'C._C._Catch', WP + 'C._C._Catch'], 'geprüft', None),
 ('C. C. Catch', 'Like a Hurricane', 1987, 'Studioalbum', 'komplett', ['Komponist', 'Texter', 'Produzent'], None, [ENWP + 'C._C._Catch', WP + 'C._C._Catch'], 'geprüft', None),
 ('C. C. Catch', 'Big Fun', 1988, 'Studioalbum', 'komplett', ['Komponist', 'Texter', 'Produzent'], None, [ENWP + 'C._C._Catch', WP + 'C._C._Catch'], 'geprüft', None),
 ('Chris Norman', 'Some Hearts Are Diamonds', 1986, 'Studioalbum', 'überwiegend', ['Autor', 'Produzent'], None, [WP + 'Midnight_Lady', WP + 'Chris_Norman'], 'aus_wissen', 'Liedartikel „Midnight Lady“ nennt das Album; 10 Bohlen-Produktionen 1986 in der Wikipedia-Liste; Albumproduzent nicht einzeln belegt'),
 ('Engelbert', 'Ich denk an Dich – Ein Abend voller Zärtlichkeit', 1989, 'Studioalbum', 'überwiegend', ['Autor', 'Produzent'], None, [WP + 'Engelbert_(Sänger)', ENWP + 'Engelbert_Humperdinck_(singer)'], 'geprüft', 'international als „Step into My Life“; enthält auch Lieder anderer Autoren'),
 ('Verschiedene (u. a. Les McKeown)', 'Rivalen der Rennbahn (Soundtrack)', 1989, 'Soundtrack', 'komplett', ['Komponist', 'Produzent'], None, [WP + 'Rivalen_der_Rennbahn', WP + 'Dieter_Bohlen'], 'geprüft', 'Soundtrack zur ZDF-Serie; erschien unter „Soundtrack / Dieter Bohlen“'),
 ('Roy Black', 'Rosenzeit', 1991, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], None, [WP + 'Roy_Black'], 'geprüft', 'letztes Album von Roy Black'),
 ('Bonnie Tyler', 'Bitterblue', 1991, 'Studioalbum', 'teilweise (5 Titel)', ['Autor', 'Produzent'], 'Bitterblue', [WP + 'Bitterblue', WP + 'Bonnie_Tyler'], 'geprüft', 'weitere Produzenten u. a. Giorgio Moroder, Nik Kershaw'),
 ('Bonnie Tyler', 'Angel Heart', 1992, 'Studioalbum', 'nahezu komplett', ['Autor', 'Produzent'], None, [WP + 'Bitterblue', WP + 'Bonnie_Tyler'], 'geprüft', None),
 ('Bonnie Tyler', 'Silhouette in Red', 1993, 'Studioalbum', 'nahezu komplett', ['Autor', 'Produzent'], None, [WP + 'Bitterblue', WP + 'Bonnie_Tyler'], 'geprüft', None),
 ('Al Martino', 'The Voice to Your Heart', 1993, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], None, [WP + 'Al_Martino', ENWP + 'Al_Martino'], 'geprüft', None),
 ('Verschiedene (u. a. Chris Norman, Bonnie Tyler, Marianne Rosenberg)', 'Die Stadtindianer (Soundtrack)', 1994, 'Soundtrack', 'komplett', ['Komponist', 'Produzent'], None, [WP + 'Die_Stadtindianer', WP + 'Dieter_Bohlen'], 'geprüft', 'Soundtrack zur ZDF-Krimiserie'),
 ('Wildecker Herzbuben', 'Kuschelzeit', 1995, 'Studioalbum', 'komplett', ['Komponist', 'Produzent'], None, [WP + 'Wildecker_Herzbuben'], 'geprüft', None),
 ('Touché', 'Part One', 1997, 'Studioalbum', 'überwiegend', ['Autor', 'Produzent'], None, [WP + 'Touché_(Band)'], 'aus_wissen', 'Bandartikel: Gruppe von Bohlen produziert; Album-Credits nicht einzeln geprüft'),
 ('Deutschland sucht den Superstar (Finalisten)', 'United', 2003, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'United (Album)', [WP + 'United_(Album)'], 'geprüft', None),
 ('Alexander', 'Take Your Chance', 2003, 'Studioalbum', 'komplett', ['Komponist', 'Texter', 'Produzent'], 'Take Your Chance', [WP + 'Take_Your_Chance'], 'geprüft', 'alle Titel von Bohlen'),
 ('Yvonne Catterfeld', 'Meine Welt', 2003, 'Studioalbum', 'teilweise', ['Autor', 'Produzent'], 'Meine Welt (Yvonne-Catterfeld-Album)', [WP + 'Meine_Welt_(Yvonne-Catterfeld-Album)'], 'geprüft', 'weitere Produzenten u. a. Mighty K.K., Oliver Pinelli'),
 ('Yvonne Catterfeld', 'Farben meiner Welt', 2004, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Farben meiner Welt', [WP + 'Farben_meiner_Welt'], 'geprüft', None),
 ('Elli', 'Shout It Out', 2004, 'Studioalbum', '1 Titel (This Is My Life)', ['Autor', 'Produzent'], 'Shout It Out', [WP + 'Shout_It_Out'], 'geprüft', 'übrige Titel von Frabo produziert'),
 ('Mark Medlock', 'Mr. Lonely', 2007, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Mr. Lonely', [WP + 'Mr._Lonely'], 'geprüft', None),
 ('Mark Medlock & Dieter Bohlen', 'Dreamcatcher', 2007, 'Studioalbum (Duett-Album)', 'komplett', ['Autor', 'Produzent', 'Mitinterpret'], 'Dreamcatcher (Album)', [WP + 'Dreamcatcher_(Album)'], 'geprüft', 'gemeinsames Album, Bohlen singt mit'),
 ('Mark Medlock', 'Cloud Dancer', 2008, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Cloud Dancer (Album)', [WP + 'Cloud_Dancer_(Album)'], 'geprüft', None),
 ('Mark Medlock', 'Club Tropicana', 2009, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Club Tropicana (Mark-Medlock-Album)', [WP + 'Club_Tropicana_(Mark-Medlock-Album)'], 'geprüft', None),
 ('Daniel Schuhmacher', 'The Album', 2009, 'Studioalbum', 'überwiegend (alle bis auf 2 Coverversionen)', ['Autor', 'Produzent'], None, [WP + 'Daniel_Schuhmacher'], 'geprüft', 'Bohlen trennte sich im September 2009 als Produzent'),
 ('Mark Medlock', 'Rainbow’s End', 2010, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Rainbow’s End (Album)', [WP + 'Rainbow’s_End_(Album)'], 'geprüft', None),
 ('Mehrzad Marashi', 'New Life', 2010, 'Studioalbum', 'überwiegend', ['Komponist', 'Produzent'], 'New Life (Album)', [WP + 'New_Life_(Album)'], 'geprüft', 'Koproduzent Volker Neumüller; alle Titel außer „Sweat“ von Bohlen komponiert'),
 ('Andrea Berg', 'Schwerelos', 2010, 'Studioalbum', 'nahezu komplett', ['Autor', 'Produzent'], 'Schwerelos (Album)', [WP + 'Schwerelos_(Album)'], 'geprüft', None),
 ('Pietro Lombardi', 'Jackpot', 2011, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Jackpot (Album)', [WP + 'Jackpot_(Album)'], 'geprüft', None),
 ('Sarah Engels', 'Heartbeat', 2011, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Heartbeat (Album)', [WP + 'Heartbeat_(Album)'], 'geprüft', None),
 ('Andrea Berg', 'Abenteuer', 2011, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Abenteuer (Album)', [WP + 'Abenteuer_(Album)'], 'geprüft', None),
 ('Luca Hänni', 'My Name Is Luca', 2012, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'My Name Is Luca', [WP + 'My_Name_Is_Luca'], 'geprüft', None),
 ('Daniele Negroni', 'Crazy', 2012, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], None, [WP + 'Daniele_Negroni'], 'geprüft', 'in fünf Tagen aufgenommen'),
 ('Andrea Berg', 'Atlantis', 2013, 'Studioalbum', 'teilweise', ['Autor', 'Produzent'], 'Atlantis (Andrea-Berg-Album)', [WP + 'Atlantis_(Andrea-Berg-Album)'], 'geprüft', 'weitere Produzenten u. a. DJ BoBo'),
 ('Beatrice Egli', 'Glücksgefühle', 2013, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Glücksgefühle (Album)', [WP + 'Glücksgefühle_(Album)'], 'geprüft', None),
 ('Beatrice Egli', 'Pure Lebensfreude', 2013, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Pure Lebensfreude', [WP + 'Pure_Lebensfreude'], 'geprüft', None),
 ('Semino Rossi', 'Symphonie des Lebens', 2013, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], None, [WP + 'Semino_Rossi'], 'geprüft', 'Doppelplatin in Österreich'),
 ('Andrea Berg', 'Seelenbeben', 2016, 'Studioalbum', 'teilweise', ['Autor', 'Produzent'], 'Seelenbeben', [WP + 'Seelenbeben'], 'geprüft', None),
 ('Vanessa Mai', 'Für Dich', 2016, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Für Dich (Album)', [WP + 'Für_Dich_(Album)'], 'geprüft', 'Koproduzent Joachim Mezei (Jeo)'),
 ('Prince Damien', 'Glücksmomente', 2016, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], None, [WP + 'Prince_Damien'], 'geprüft', None),
 ('Fantasy', 'Freudensprünge', 2016, 'Studioalbum', 'komplett', ['Produzent'], None, [WP + 'Fantasy_(Schlagerband)'], 'geprüft', 'erste Zusammenarbeit mit Bohlen als Produzent'),
 ('Vanessa Mai', 'Regenbogen', 2017, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Regenbogen (Album)', [WP + 'Regenbogen_(Album)'], 'geprüft', None),
 ('Marie Wegener', 'Königlich', 2018, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Königlich (Album)', [WP + 'Königlich_(Album)'], 'geprüft', None),
 ('Ramon Roselly', 'Herzenssache', 2020, 'Studioalbum', 'komplett', ['Autor', 'Produzent'], 'Herzenssache (Album)', [WP + 'Herzenssache_(Album)'], 'geprüft', None),
]
out = []
for ip, ti, j, typ, umfang, rolle, art, q, s, hw in A:
    ch = chart_aus_artikel(art) if art else None
    qq = list(q)
    if not ch:
        ch, k = chart_aus_disko(ti, j)
        if k and (WP + k.replace(' ', '_')) not in qq: qq.append(WP + k.replace(' ', '_'))
    n, na, np_ = listen_anteil(ip, j)
    if n:
        hw = ((hw + '; ') if hw else '') + f'Wikipedia-Liste: {n} Titel {j}, davon {na} mit Bohlen als Autor, {np_} als Produzent'
    suche = (ip.split(' (')[0] + ' ' + ti.split(' (')[0]).strip()
    out.append(dict(interpret=ip, titel=ti, jahr=j, art='Album', albumtyp=typ, umfang=umfang, rolle=rolle,
                    mitautoren=(mitautoren_album(art) or None) if art else None, chart_de=ch,
                    apple_music_suchlink='https://music.apple.com/de/search?term=' + urllib.parse.quote(suche),
                    youtube_suchlink='https://www.youtube.com/results?search_query=' + urllib.parse.quote_plus(suche),
                    songtext_link=None, quelle=qq, sicherheit=s, hinweis=hw))
json.dump(out, open(B + '/teil-alben-final.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for x in out: print(x['jahr'], x['interpret'], '|', x['titel'], '| DE', x['chart_de'], '| M', x['mitautoren'])
