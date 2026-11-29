# Gemeinsame Helfer für die Alphaville-Recherche (Links bauen, Quellen)
import json, os, urllib.parse as up
HIER = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def q(s): return up.quote(s, safe='')
def wp(lang, titel, name=None):
    return {'name': name or f'Wikipedia ({lang}): {titel}', 'url': f'https://{lang}.wikipedia.org/wiki/' + up.quote(titel.replace(' ', '_'), safe='()/,’\'')}
def web(name, url): return {'name': name, 'url': url}
def apple(titel, kuenstler='Alphaville'):
    return 'https://music.apple.com/de/search?term=' + q(f'{kuenstler} {titel}')
def yt_suche(titel, kuenstler='Alphaville'):
    return 'https://www.youtube.com/results?search_query=' + up.quote_plus(f'{kuenstler} {titel} official')
def yt(id_): return 'https://www.youtube.com/watch?v=' + id_
def songtext(titel, kuenstler='Alphaville'):
    return 'https://www.musixmatch.com/search?query=' + q(f'{kuenstler} {titel}')
def setlist(suche): return 'https://www.setlist.fm/search?query=' + q(suche)
def lade(name): return json.load(open(os.path.join(HIER, name), encoding='utf-8'))
def speichere(name, obj):
    json.dump(obj, open(os.path.join(HIER, name), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('geschrieben', name)
# Häufige Quellen
WP_BAND_DE = wp('de', 'Alphaville (Band)')
WP_BAND_EN = wp('en', 'Alphaville (band)')
WP_DISKO_DE = wp('de', 'Alphaville (Band)/Diskografie')
WP_DISKO_EN = wp('en', 'Alphaville discography')
WP_GOLD_DE = wp('de', 'Marian Gold')
WP_GOLD_EN = wp('en', 'Marian Gold')
OFFIZIELL = web('Offizielle Website (alphaville.earth)', 'https://www.alphaville.earth/')
