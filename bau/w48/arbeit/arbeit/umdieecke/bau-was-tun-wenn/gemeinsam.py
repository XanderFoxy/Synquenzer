# Gemeinsame Helfer für den Bau von was-tun-wenn.json
import json, os

HIER = os.path.dirname(os.path.abspath(__file__))
DATEN = os.path.join(HIER, '..', 'daten')

_cache = {}
def _lade(datei):
    if datei not in _cache:
        with open(os.path.join(DATEN, datei), encoding='utf-8') as f:
            _cache[datei] = json.load(f)
    return _cache[datei]

def quellen_von(datei, kid):
    """Quellen eines schon geprüften Kniffs aus einem anderen Kapitel übernehmen."""
    for k in _lade(datei)['kniffe']:
        if k['id'] == kid:
            return [dict(q) for q in k.get('quellen', [])]
    raise KeyError(f'{datei}:{kid} nicht gefunden')

W = {
    'notruf': {"titel": "Wikipedia: Notruf (Deutschland – Kosten, SIM-Pflicht seit 2009, fremde Netze, Standort, W-Fragen)", "url": "https://de.wikipedia.org/wiki/Notruf"},
    'nora': {"titel": "Wikipedia: nora (Notruf-App der Bundesländer)", "url": "https://de.wikipedia.org/wiki/Nora_(App)"},
    'nora_offiziell': {"titel": "nora – offizielle Seite der Notruf-App", "url": "https://www.nora-notruf.de/"},
    'verbrennung': {"titel": "Wikipedia: Verbrennung (Medizin) – Erste Hilfe", "url": "https://de.wikipedia.org/wiki/Verbrennung_(Medizin)"},
    'seelsorge': {"titel": "Wikipedia: Telefonseelsorge", "url": "https://de.wikipedia.org/wiki/Telefonseelsorge"},
    'seelsorge_offiziell': {"titel": "TelefonSeelsorge – offizielle Seite", "url": "https://www.telefonseelsorge.de/"},
    'giz': {"titel": "Wikipedia: Giftinformationszentrum (Zentren und Zuständigkeit)", "url": "https://de.wikipedia.org/wiki/Giftinformationszentrum"},
    'vergiftung': {"titel": "Wikipedia: Vergiftung (Erbrechen auslösen ist riskant)", "url": "https://de.wikipedia.org/wiki/Vergiftung"},
    'bereitschaft': {"titel": "Wikipedia: Ärztlicher Bereitschaftsdienst (116 117)", "url": "https://de.wikipedia.org/wiki/%C3%84rztlicher_Bereitschaftsdienst"},
    'bereitschaft_offiziell': {"titel": "116117 – Patientenservice (offizielle Seite)", "url": "https://www.116117.de/"},
    'schluesseldienst': {"titel": "Wikipedia: Schlüsseldienst (Maschen, Richtpreis, Rechtslage)", "url": "https://de.wikipedia.org/wiki/Schl%C3%BCsseldienst"},
    'sperr': {"titel": "Wikipedia: Sperr-Notruf 116 116", "url": "https://de.wikipedia.org/wiki/Sperr-Notruf"},
    'bienenstich': {"titel": "Wikipedia (en): Bee sting – Stachel entfernen, Studie Visscher u. a. 1996", "url": "https://en.wikipedia.org/wiki/Bee_sting"},
    'insektenstich': {"titel": "Wikipedia: Insektenstich (Behandlung, Allergiezeichen)", "url": "https://de.wikipedia.org/wiki/Insektenstich"},
    'blase': {"titel": "Wikipedia (en): Blister – Reibungsblasen, Vorbeugung", "url": "https://en.wikipedia.org/wiki/Blister"},
    'unterkuehlung': {"titel": "Wikipedia: Hypothermie (Erste Hilfe bei Unterkühlung)", "url": "https://de.wikipedia.org/wiki/Hypothermie"},
    'hitzschlag': {"titel": "Wikipedia: Hitzschlag bei Menschen", "url": "https://de.wikipedia.org/wiki/Hitzschlag_bei_Menschen"},
    'wunde': {"titel": "Wikipedia: Wunde (Versorgung, Tetanus)", "url": "https://de.wikipedia.org/wiki/Wunde"},
    'nasenbluten': {"titel": "Wikipedia (en): Nosebleed – Erste Hilfe", "url": "https://en.wikipedia.org/wiki/Nosebleed"},
    'hlw': {"titel": "Wikipedia: Herz-Lungen-Wiederbelebung (Laien: Prüfen – Rufen – Drücken)", "url": "https://de.wikipedia.org/wiki/Herz-Lungen-Wiederbelebung"},
    'juice': {"titel": "Wikipedia (en): Juice jacking – Risiko und Schutz", "url": "https://en.wikipedia.org/wiki/Juice_jacking"},
    'antifog': {"titel": "Wikipedia (en): Anti-fog – Tenside gegen Beschlag", "url": "https://en.wikipedia.org/wiki/Anti-fog"},
    'knoten': {"titel": "Raymer & Smith (2007): Spontaneous knotting of an agitated string (PNAS)", "url": "https://doi.org/10.1073/pnas.0611320104"},
    'botulismus': {"titel": "BfR: Fragen und Antworten zum Botulismus (aufgeblähte Konserven)", "url": "https://www.bfr.bund.de/fragen-und-antworten/thema/selten-aber-vermeidbar-fragen-und-antworten-zum-botulismus"},
    'bbk_strom': {"titel": "BBK: Vorsorge für einen Stromausfall", "url": "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Stromausfall/stromausfall_node.html"},
}

def suche(was):
    from urllib.parse import quote_plus
    return "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=" + quote_plus(was)

def K(id, unterthema, titel, wenn, ziel, ueblicher_weg, kniff, schritte, warum, grenzen,
      gefahr='keine', sicherheitshinweis=None, mythos=False, was_stimmt=None,
      sichere_alternative=None, quellen=None, beleg='aus_wissen', beleg_hinweis=None,
      kaufen=None, kniff_min=None, kosten_hinweis=None, beste_wahl=False):
    assert gefahr in ('keine', 'vorsicht', 'finger_weg')
    assert beleg in ('geprüft', 'aus_wissen')
    if mythos: assert was_stimmt, id
    if gefahr == 'finger_weg':
        assert sichere_alternative and not schritte, id
    d = {
        "id": id, "unterthema": unterthema, "titel": titel, "wenn": wenn, "ziel": ziel,
        "ueblicher_weg": ueblicher_weg, "kniff": kniff, "schritte": schritte, "warum": warum,
        "kosten": {"ueblich_eur": None, "kniff_eur": None, "hinweis": kosten_hinweis},
        "zeit": {"ueblich_min": None, "kniff_min": kniff_min},
        "kaufen": kaufen or [], "grenzen": grenzen, "gefahr": gefahr,
        "sicherheitshinweis": sicherheitshinweis, "mythos": mythos,
    }
    if mythos: d["was_stimmt"] = was_stimmt
    if gefahr == 'finger_weg': d["sichere_alternative"] = sichere_alternative
    d.update({"bild": None, "quellen": quellen or [], "beleg": beleg,
              "beleg_hinweis": beleg_hinweis, "beste_wahl": beste_wahl})
    return d

def schreibe(name, kniffe):
    p = os.path.join(HIER, name)
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(kniffe, f, ensure_ascii=False, indent=1)
    print(name, len(kniffe), 'Kniffe')
