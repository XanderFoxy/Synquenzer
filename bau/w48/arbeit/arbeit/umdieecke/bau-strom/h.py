# Hilfsfunktionen für den Bau von strom-usb-reparieren.json
import json, os
HIER = os.path.dirname(os.path.abspath(__file__))

def such(q):
    return 'https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=' + q.replace(' ', '+')

def Q(titel, url):
    return {'titel': titel, 'url': url}

def K(id, unterthema, titel, ziel, ueblicher_weg, kniff, schritte, warum, grenzen, quellen,
      gefahr='keine', sicherheitshinweis=None, kosten=None, zeit=None, kaufen=None,
      mythos=False, was_stimmt=None, beleg='geprüft', beleg_hinweis=None, beste_wahl=False):
    d = {
        'id': id, 'unterthema': unterthema, 'titel': titel, 'ziel': ziel,
        'ueblicher_weg': ueblicher_weg, 'kniff': kniff, 'schritte': schritte, 'warum': warum,
        'kosten': kosten or {'ueblich_eur': None, 'kniff_eur': None, 'hinweis': None},
        'zeit': zeit or {'ueblich_min': None, 'kniff_min': None},
        'kaufen': kaufen or [], 'grenzen': grenzen, 'gefahr': gefahr,
        'sicherheitshinweis': sicherheitshinweis, 'mythos': mythos,
    }
    if mythos:
        d['was_stimmt'] = was_stimmt
    d['bild'] = None
    d['quellen'] = quellen
    d['beleg'] = beleg
    if beleg_hinweis:
        d['beleg_hinweis'] = beleg_hinweis
    d['beste_wahl'] = beste_wahl
    return d

def speichern(name, liste):
    p = os.path.join(HIER, name)
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(liste, f, ensure_ascii=False, indent=1)
    print(p, len(liste))
