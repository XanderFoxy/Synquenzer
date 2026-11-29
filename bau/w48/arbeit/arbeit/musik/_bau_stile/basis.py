# Bausteine fuer stile.json – gemeinsame Hilfsfunktion
from urllib.parse import quote

# Per Wikipedia-API (29.11.2026) geprüft: fehlende Artikel ersetzt, Weiterleitungen auf den Zielartikel gesetzt.
ERSATZ = {
    'de:Swing (Musik)': 'de:Swing (Musikrichtung)', 'de:Eurodisco': 'de:Euro Disco', 'de:Crooner': 'de:Crooning',
    'de:Philly Sound': 'de:Phillysound', 'de:Dub (Musik)': 'de:Dub', 'de:Folk Rock': 'de:Folk-Rock', 'de:Soft Rock': 'de:Softrock',
    'de:Folk-Revival': 'de:Folk', 'de:Beat (Musik)': 'de:Beatmusik', 'de:Surf (Musik)': 'de:Surfmusik', 'de:Bubblegum (Musik)': 'de:Bubblegum',
    'de:Ambient (Musik)': 'de:Ambient', 'de:Industrial (Musik)': 'de:Industrial', 'de:New Wave (Musik)': 'de:New Wave', 'de:2 Tone': None,
    'de:Electro (Musik)': 'de:Electro Funk', 'de:Ballermann-Hit': 'de:Partyschlager', 'de:House (Musik)': 'de:House',
    'de:Deutschsprachiger Hip-Hop': 'de:Deutscher Hip-Hop', 'de:Deutschpop': 'de:Neue Neue Deutsche Welle', 'de:Trap (Musik)': 'de:Trap (Musikstil)',
    'de:Electropop': 'de:Elektronische Popmusik', 'de:Synthpop': 'de:Synthiepop', 'de:Neo Soul': 'de:Neo-Soul',
    'de:Breakbeat Hardcore': 'de:Hardcore (Breakbeat)', 'de:Electronic Dance Music': 'de:Elektronische Tanzmusik', 'de:Teen Pop': 'de:Teen-Pop',
    'en:Motown Sound': 'en:Motown', 'en:Hip-hop music': 'en:Hip-hop', 'en:Merseybeat': 'en:Beat music', 'en:Euro disco': 'en:Eurodisco',
    'en:2 Tone (music genre)': 'en:Two-tone (music genre)', 'en:Grime (music genre)': 'en:Grime music', 'en:Retro soul': 'en:Retro-soul',
}

def W(spec):
    """'de:Krautrock' -> Quellen-Eintrag mit Wikipedia-Link."""
    spec = ERSATZ.get(spec, spec)
    if spec is None:
        return None
    sprache, titel = spec.split(':', 1)
    url = 'https://%s.wikipedia.org/wiki/%s' % (sprache, quote(titel.replace(' ', '_'), safe="()_,'-.!"))
    return {'titel': 'Wikipedia (%s): %s' % (sprache, titel), 'url': url}

def S(id, name, jahr, ort, wurzeln, neu, technik, wegbereiter, hits, quellen, hinweis=None):
    d = {
        'id': id,
        'name': name,
        'entstanden': {'jahr_von': jahr, 'ort': ort},
        'wurzeln': list(wurzeln),
        'was_neu_war': neu,
        'technik': list(technik),
        'wegbereiter': [{'interpret': i, 'lied': l, 'jahr': j} for (i, l, j) in wegbereiter],
        'typische_hits': [{'lied': l, 'interpret': i, 'jahr': j} for (l, i, j) in hits],
        'weiterentwicklung': [],
        'quellen': [w for w in (W(q) for q in quellen) if w],
    }
    if hinweis:
        d['hinweis'] = hinweis
    return d
