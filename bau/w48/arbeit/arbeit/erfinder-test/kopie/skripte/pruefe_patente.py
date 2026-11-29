#!/usr/bin/env python3
"""Gegenprobe der Patentnummern (Feld bekannt_als.patent) gegen Wikipedia.

Für jede Nummer wird der Quelltext der in der Akte verlinkten Wikipedia-Artikel geholt; ist die Nummer dort
nicht zu finden, wird Wikipedia einmal nach der Nummer durchsucht. Als „gefunden“ zählt eine Nummer nur, wenn
sie in einem Artikel steht, der auch den Nachnamen der bekannten Person enthält, und – bei kurzen Nummern –
das Wort „Patent“ in der Nähe steht. Ergebnis: skripte/patent_pruefung.json (liest bau_app.py ein).

Das ist eine Gegenprobe gegen eine Sekundärquelle, keine Prüfung im Patentamt.
Aufruf: python3 skripte/pruefe_patente.py
"""
import glob
import json
import os
import re
import time
import urllib.parse
import urllib.request

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {'User-Agent': 'quellen-pruefung/1.0'}
NUMMER = re.compile(r'(?:Nr\.|US(?:-Patent)?(?:\s+Nr\.)?)\s*(\d[\d.,]*\d)')
_cache = {}


def hole(url):
    if url in _cache:
        return _cache[url]
    for versuch in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20) as r:
                t = r.read().decode('utf-8', 'replace')
                _cache[url] = t
                return t
        except Exception:
            time.sleep(1 + versuch)
    _cache[url] = ''
    return ''


def rohtext(wiki_url, tiefe=0):
    u = urllib.parse.urlparse(wiki_url)
    if not u.netloc.endswith('wikipedia.org') or not u.path.startswith('/wiki/'):
        return ''
    titel = urllib.parse.unquote(u.path[6:])
    t = hole(f'https://{u.netloc}/w/index.php?title={urllib.parse.quote(titel)}&action=raw')
    m = re.match(r'\s*#(?:REDIRECT|WEITERLEITUNG)\s*\[\[([^\]|#]+)', t, re.I)
    if m and tiefe < 2:
        return rohtext(f'https://{u.netloc}/wiki/{urllib.parse.quote(m.group(1).replace(" ", "_"))}', tiefe + 1)
    return t


def ohne_trenner(t):
    return re.sub(r'(?<=\d)[,.   ](?=\d{3}\b)', '', t)


def steht_drin(text, ziffern, nachname):
    if not text or nachname.lower() not in text.lower():
        return False
    t = ohne_trenner(text)
    for m in re.finditer(rf'(?<!\d){ziffern}(?!\d)', t):
        if len(ziffern) >= 6:
            return True
        umfeld = t[max(0, m.start() - 160): m.end() + 160].lower()
        if 'patent' in umfeld:
            return True
    return False


def nachname_von(person):
    name = re.sub(r'\s*\(.*?\)', '', person)
    return re.split(r'\s+(?:und|&)\s+|,\s*', name)[0].split()[-1]


def pruefe_nummer(nummer, nachname, quellen):
    ziffern = re.sub(r'\D', '', nummer)
    for q in quellen:
        if steht_drin(rohtext(q['url']), ziffern, nachname):
            return q['url']
    for sprache, anfrage in (('en', f'"{nummer}" patent {nachname}'), ('en', f'"{nummer}" patent'),
                             ('de', f'"{nummer}" Patent {nachname}'), ('de', f'"{nummer}" Patent')):
        such = hole(f'https://{sprache}.wikipedia.org/w/api.php?action=query&list=search&format=json&srlimit=5&srsearch='
                    + urllib.parse.quote(anfrage))
        try:
            treffer = [x['title'] for x in json.loads(such)['query']['search']]
        except Exception:
            treffer = []
        for titel in treffer:
            url = f'https://{sprache}.wikipedia.org/wiki/' + urllib.parse.quote(titel.replace(' ', '_'))
            if steht_drin(rohtext(url), ziffern, nachname):
                return url
    return ''


def main():
    pfad = os.path.join(WURZEL, 'skripte', 'patent_pruefung.json')
    alt = json.load(open(pfad, encoding='utf-8')) if os.path.exists(pfad) else {}
    ergebnis = {}
    for f in sorted(glob.glob(os.path.join(WURZEL, 'daten', '*.json'))):
        for e in json.load(open(f, encoding='utf-8'))['eintraege']:
            # (Schlüssel, Text mit Nummer, Person): bekannte Person + alle Beteiligten mit Nummer im Text
            faelle = [(e['id'], e['bekannt_als'].get('patent') or '', e['bekannt_als']['person'])]
            faelle += [(f'{e["id"]}@{b["person"]}', b['beitrag'], b['person']) for b in e['beteiligte']]
            for schluessel, text, person in faelle:
                m = NUMMER.search(text)
                if not m or schluessel in ergebnis:
                    continue
                nummer = m.group(1)
                if re.fullmatch(r'1[5-9]\d\d|20[0-3]\d', nummer) and not m.group(0).startswith('Nr'):
                    continue   # nur eine Jahreszahl, keine Patentnummer
                frueher = alt.get(schluessel)
                if frueher and frueher.get('gefunden') and frueher.get('nummer') == nummer:
                    ergebnis[schluessel] = frueher   # schon bestätigt (Netz war beim Prüfen manchmal wackelig)
                    continue
                wo = pruefe_nummer(nummer, nachname_von(person), e['quellen'])
                ergebnis[schluessel] = {'nummer': nummer, 'gefunden': bool(wo), 'wo': wo}
                print(f'{schluessel[:40]:40} {nummer:12} {"gefunden" if wo else "NICHT gefunden":15} {wo}')
    json.dump(ergebnis, open(pfad, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
