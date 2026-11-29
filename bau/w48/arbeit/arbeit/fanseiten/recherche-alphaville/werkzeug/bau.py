# Zusammenbau: alle teil-*.json -> alphaville.json, danach Prüfung (gültiges JSON, Pflichtfelder, Links, keine Wiki-Reste)
import sys, os, re, json; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
E = lade('teil-entstehung.json')
D = {
 'format': 'recherche-alphaville-1', 'stand': '2026-11-29',
 'titel': 'Alphaville & Marian Gold – Entstehung, Veröffentlichungen, Mitwirkungen, Konzerte',
 'hinweise': {
  'quellenlage': 'Nur Wikipedia (de/en) und eine Websuche waren erreichbar. Offizielle Seite (alphaville.earth), setlist.fm, Discogs, MusicBrainz, Apple Music und YouTube ließen sich nicht direkt öffnen – daher Suchlinks statt geprüfter Direktlinks. Widersprüche zwischen Quellen sind im Feld „hinweis“ vermerkt.',
  'urheberrecht': 'Keine Liedtexte abgeschrieben. „songtext_link“ führt zur Suche bei Musixmatch (Anbieter mit Verlagslizenzen) – Treffer nicht einzeln geprüft.',
  'youtube': '„offiziell_url“ nur, wenn Wikipedia das Video als Musikvideo/offiziellen Kanal belegt; sonst null und ein Suchlink.',
  'apple_music': 'Suchlinks (music.apple.com/de/search). Künstlerseite laut en-Wikipedia: https://music.apple.com/de/artist/alphaville/4157274',
  'fan_quellen': 'Angaben aus Fan-Archiven (michaelowencarroll.com) sind als „nicht offiziell“ markiert.'},
 'entstehung': {'bandname': E['bandname'], 'herkunft': E['herkunft'], 'zeitleiste': E['zeitleiste'], 'mitglieder': E['mitglieder'], 'ehemalige_tourmusiker': E['ehemalige_tourmusiker']},
 'marian_gold': E['marian_gold'],
 'diskografie': {'singles': lade('teil-singles.json'), 'alben': lade('teil-alben.json'), 'offizielle_remixe': lade('teil-remixe.json'), 'marian_gold_solo': lade('teil-gold-solo.json')},
 'mitwirkungen': lade('teil-mitwirkungen.json'),
 'konzerte': lade('teil-konzerte.json'),
 'verbindung_dieter_bohlen': lade('teil-bohlen.json'),
 'weblinks': [OFFIZIELL, web('Alphaville Moonbase / alphaville.info (Band-Neuigkeiten)', 'https://www.alphaville.info/'), web('Alphaville Forum', 'https://www.alphaville.org/'),
              web('Apple Music – Alphaville', 'https://music.apple.com/de/artist/alphaville/4157274'), web('setlist.fm – Alphaville', 'https://www.setlist.fm/setlists/alphaville-53d6ffb1.html'),
              web('Offizielle Deutsche Charts – Suche Alphaville', 'https://www.offiziellecharts.de/suche?artist_search=Alphaville&do_search=do'),
              WP_BAND_DE, WP_DISKO_DE, WP_GOLD_DE]
}
speichere('alphaville.json', D)
# --- Prüfung ---
t = open(os.path.join(HIER, 'alphaville.json'), encoding='utf-8').read()
d = json.loads(t)
fehler = []
for pat in [r'\[\[', r'\]\]', r'\{\{', r'\}\}', r'<ref', r"''"]:
    if re.search(pat, t): fehler.append('Wiki-Rest gefunden: ' + pat)
urls = re.findall(r'https?://[^"\s]+', t)
for u in urls:
    if ' ' in u or not re.match(r'https?://[a-z0-9.-]+\.[a-z]{2,}', u): fehler.append('Komische URL: ' + u)
for s in d['diskografie']['singles']:
    for k in ['titel', 'jahr', 'apple_music_suchlink', 'youtube', 'songtext_link', 'quellen']:
        if k not in s: fehler.append(f'Single {s.get("titel")} ohne {k}')
    if not s['quellen']: fehler.append('Single ohne Quelle: ' + s['titel'])
for a in d['diskografie']['alben']:
    if not a['quellen']: fehler.append('Album ohne Quelle: ' + a['titel'])
for z in d['entstehung']['zeitleiste']:
    if not z['quellen']: fehler.append('Zeitleiste ohne Quelle: ' + z['ereignis'])
for x in d['konzerte']['kommende_termine']:
    if not x['quellen']: fehler.append('Termin ohne Quelle: ' + x['datum'])
    if x['datum'] < d['stand']: fehler.append('Termin liegt in der Vergangenheit: ' + x['datum'])
yt_ids = re.findall(r'watch\?v=([A-Za-z0-9_-]+)', t)
for i in yt_ids:
    if len(i) != 11: fehler.append('YouTube-ID falsch: ' + i)
print('Größe', len(t.encode()), 'Bytes;', len(urls), 'URLs;', len(set(urls)), 'verschieden')
print('Singles', len(d['diskografie']['singles']), '| Alben', len(d['diskografie']['alben']), '| Titel', sum(len(a.get('titelliste', [])) for a in d['diskografie']['alben']),
      '| Remixe', len(d['diskografie']['offizielle_remixe']), '| Gold solo', len(d['diskografie']['marian_gold_solo']['alben']), '+', len(d['diskografie']['marian_gold_solo']['singles']),
      '| Mitwirkungen', len(d['mitwirkungen']['eintraege']), '| Chronologie', len(d['konzerte']['chronologie']), '| Termine', len(d['konzerte']['kommende_termine']),
      '| Zeitleiste', len(d['entstehung']['zeitleiste']), '| Mitglieder', len(d['entstehung']['mitglieder']),
      '| offizielle Videos', sum(1 for s in d['diskografie']['singles'] if s['youtube']['offiziell_url']))
print('FEHLER:' if fehler else 'Prüfung OK', *fehler[:30], sep='\n  ')
sys.exit(1 if fehler else 0)
