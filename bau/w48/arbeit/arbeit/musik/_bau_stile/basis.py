# Bausteine fuer stile.json – gemeinsame Hilfsfunktion
from urllib.parse import quote

def W(spec):
    """'de:Krautrock' -> Quellen-Eintrag mit Wikipedia-Link."""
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
        'quellen': [W(q) for q in quellen],
    }
    if hinweis:
        d['hinweis'] = hinweis
    return d
