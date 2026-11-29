# Orte der Auftritte (Bohlen, Alphaville): Rohtext -> Ortsschlüssel; Schlüssel -> (Anzeige, Wikipedia-Artikel de).
# Koordinaten kommen aus orte-koordinaten.json (Wikipedia-Schnittstelle, prop=coordinates, Stand 29.11.2026).
# Mehrdeutige Orte (z. B. „Walbeck“) bekommen bewusst keinen Punkt.
import json, os, re
HIER = os.path.dirname(os.path.abspath(__file__))

ORTE = {
    'aarberg': ('Aarberg', 'Aarberg'), 'altenburg': ('Altenburg', 'Altenburg'), 'ankara': ('Ankara', 'Ankara'),
    'bad-blankenburg': ('Bad Blankenburg', 'Bad Blankenburg'), 'beirut': ('Beirut', 'Beirut'), 'berlin': ('Berlin', 'Berlin'),
    'bochum': ('Bochum', 'Bochum'), 'boeblingen': ('Böblingen', 'Böblingen'), 'bonn': ('Bonn', 'Bonn'), 'bremen': ('Bremen', 'Bremen'),
    'bruehl': ('Brühl', 'Brühl (Rheinland)'), 'burbank': ('Burbank (USA)', 'Burbank (Kalifornien)'),
    'burglengenfeld': ('Burglengenfeld', 'Burglengenfeld'), 'castrop-rauxel': ('Castrop-Rauxel', 'Castrop-Rauxel'),
    'chicago': ('Chicago (USA)', 'Chicago'), 'cottbus': ('Cottbus', 'Cottbus'), 'danzig': ('Danzig', 'Danzig'),
    'dornbirn': ('Dornbirn', 'Dornbirn'), 'dortmund': ('Dortmund', 'Dortmund'), 'dresden': ('Dresden', 'Dresden'),
    'duelmen': ('Dülmen', 'Dülmen'), 'duesseldorf': ('Düsseldorf', 'Düsseldorf'), 'duisburg': ('Duisburg', 'Duisburg'),
    'enger': ('Enger', 'Enger'), 'erfurt': ('Erfurt', 'Erfurt'), 'essen': ('Essen', 'Essen'),
    'frankfurt': ('Frankfurt am Main', 'Frankfurt am Main'), 'freiberg': ('Freiberg', 'Freiberg'),
    'geiselgasteig': ('Geiselgasteig (bei München)', 'Geiselgasteig'), 'gelsenkirchen': ('Gelsenkirchen', 'Gelsenkirchen'),
    'halle': ('Halle (Saale)', 'Halle (Saale)'), 'hamburg': ('Hamburg', 'Hamburg'), 'hannover': ('Hannover', 'Hannover'),
    'hockenheim': ('Hockenheim', 'Hockenheim'), 'houston': ('Houston (USA)', 'Houston'), 'istanbul': ('Istanbul', 'Istanbul'),
    'kaunas': ('Kaunas', 'Kaunas'), 'karlsruhe': ('Karlsruhe', 'Karlsruhe'), 'kiel': ('Kiel', 'Kiel'), 'kitzbuehel': ('Kitzbühel', 'Kitzbühel'),
    'koeln': ('Köln', 'Köln'), 'koenigstein': ('Königstein (Sächsische Schweiz)', 'Königstein (Sächsische Schweiz)'),
    'lauchhammer': ('Lauchhammer', 'Lauchhammer'), 'leipzig': ('Leipzig', 'Leipzig'), 'lodz': ('Łódź', 'Łódź'),
    'lohsa': ('Knappensee (Lohsa)', 'Lohsa'), 'los-angeles': ('Los Angeles (USA)', 'Los Angeles'), 'lublin': ('Lublin', 'Lublin'),
    'magdeburg': ('Magdeburg', 'Magdeburg'), 'mainz': ('Mainz', 'Mainz'), 'mannheim': ('Mannheim', 'Mannheim'),
    'monheim': ('Monheim am Rhein', 'Monheim am Rhein'), 'moskau': ('Moskau', 'Moskau'), 'muenchen': ('München', 'München'),
    'muenster': ('Münster', 'Münster'), 'new-york': ('New York (USA)', 'New York City'), 'norderstedt': ('Norderstedt', 'Norderstedt'),
    'nordhorn': ('Nordhorn', 'Nordhorn'), 'oberhausen': ('Oberhausen', 'Oberhausen'), 'opole': ('Opole', 'Opole'),
    'palma': ('Palma', 'Palma'), 'paris': ('Paris', 'Paris'), 'posen': ('Posen', 'Posen'), 'prag': ('Prag', 'Prag'),
    'regensburg': ('Regensburg', 'Regensburg'), 'rostock': ('Rostock', 'Rostock'), 'saarbruecken': ('Saarbrücken', 'Saarbrücken'),
    'salt-lake-city': ('Salt Lake City (USA)', 'Salt Lake City'), 'san-jose': ('San José (USA)', 'San José (Kalifornien)'),
    'sankt-petersburg': ('Sankt Petersburg', 'Sankt Petersburg'), 'sopot': ('Sopot', 'Sopot'), 'stockholm': ('Stockholm', 'Stockholm'),
    'strassburg': ('Straßburg', 'Straßburg'), 'tallinn': ('Tallinn', 'Tallinn'), 'toensberg': ('Tønsberg', 'Tønsberg'),
    'walddrehna': ('Walddrehna (bei Luckau)', 'Walddrehna'), 'warschau': ('Warschau', 'Warschau'), 'weimar': ('Weimar', 'Weimar'),
    'wien': ('Wien', 'Wien'), 'wiesmoor': ('Wiesmoor', 'Wiesmoor'), 'wismar': ('Wismar', 'Wismar'), 'zuerich': ('Zürich', 'Zürich'),
    'zwickau': ('Zwickau', 'Zwickau'), 'minsk': ('Minsk', 'Minsk'),
}
# Rohtext (Stadt bzw. Ortsangabe) -> Schlüssel; Erkennung über Wortanfang
ERKENNE = [(re.compile(r'\b' + re.escape(w)), k) for w, k in [
    ('Aarberg', 'aarberg'), ('Altenburg', 'altenburg'), ('Ankara', 'ankara'), ('Bad Blankenburg', 'bad-blankenburg'), ('Beirut', 'beirut'),
    ('Berlin', 'berlin'), ('Bochum', 'bochum'), ('Böblingen', 'boeblingen'), ('Bonn', 'bonn'), ('Bremen', 'bremen'), ('Brühl', 'bruehl'),
    ('Burbank', 'burbank'), ('Burglengenfeld', 'burglengenfeld'), ('Castrop-Rauxel', 'castrop-rauxel'), ('Chicago', 'chicago'),
    ('Cottbus', 'cottbus'), ('Danzig', 'danzig'), ('Dornbirn', 'dornbirn'), ('Dortmund', 'dortmund'), ('Dresden', 'dresden'),
    ('Dülmen', 'duelmen'), ('Düsseldorf', 'duesseldorf'), ('Duisburg', 'duisburg'), ('Enger', 'enger'), ('Erfurt', 'erfurt'),
    ('Essen', 'essen'), ('Frankfurt am Main', 'frankfurt'), ('Freiberg', 'freiberg'), ('Geiselgasteig', 'geiselgasteig'),
    ('Gelsenkirchen', 'gelsenkirchen'), ('Halle (Saale)', 'halle'), ('Hamburg', 'hamburg'), ('Hannover', 'hannover'),
    ('Hockenheim', 'hockenheim'), ('Houston', 'houston'), ('Istanbul', 'istanbul'), ('Kaunas', 'kaunas'), ('Karlsruhe', 'karlsruhe'),
    ('Kiel', 'kiel'), ('Kitzbühel', 'kitzbuehel'), ('Köln', 'koeln'), ('Königstein', 'koenigstein'), ('Lauchhammer', 'lauchhammer'),
    ('Leipzig', 'leipzig'), ('Łódź', 'lodz'), ('Lohsa', 'lohsa'), ('Los Angeles', 'los-angeles'), ('Lublin', 'lublin'),
    ('Magdeburg', 'magdeburg'), ('Mainz', 'mainz'), ('Mannheim', 'mannheim'), ('Monheim', 'monheim'), ('Moskau', 'moskau'),
    ('München', 'muenchen'), ('Münster', 'muenster'), ('New York', 'new-york'), ('Norderstedt', 'norderstedt'), ('Nordhorn', 'nordhorn'),
    ('Oberhausen', 'oberhausen'), ('Opole', 'opole'), ('Palma', 'palma'), ('Paris', 'paris'), ('Poznań', 'posen'), ('Prag', 'prag'),
    ('Regensburg', 'regensburg'), ('Rostock', 'rostock'), ('Saarbrücken', 'saarbruecken'), ('Salt Lake City', 'salt-lake-city'),
    ('San José', 'san-jose'), ('Leningrad', 'sankt-petersburg'), ('Sankt Petersburg', 'sankt-petersburg'), ('Sopot', 'sopot'),
    ('Stockholm', 'stockholm'), ('Straßburg', 'strassburg'), ('Tallinn', 'tallinn'), ('Tønsberg', 'toensberg'),
    ('Walddrehna', 'walddrehna'), ('Warschau', 'warschau'), ('Weimar', 'weimar'), ('Wien', 'wien'), ('Wiesmoor', 'wiesmoor'),
    ('Wismar', 'wismar'), ('Zürich', 'zuerich'), ('Zwickau', 'zwickau'), ('Hockenheimring', 'hockenheim')]]

def orte_aus(text):
    """Alle erkannten Orte eines Rohtexts, in Reihenfolge des Auftretens, ohne Doppelte."""
    if not text:
        return []
    treffer = []
    for rx, k in ERKENNE:
        m = rx.search(text)
        if m:
            treffer.append((m.start(), k))
    out = []
    for _, k in sorted(treffer):
        if k not in out:
            out.append(k)
    return out

def koordinaten():
    p = os.path.join(HIER, 'orte-koordinaten.json')
    return json.load(open(p)) if os.path.isfile(p) else {}

def karte_fuer(schluessel):
    """Kartengrundlage + Punkte (projiziert) für die genutzten Orte. Ohne Koordinaten: Punkt fehlt, Ort steht nur in der Liste."""
    k = json.load(open(os.path.join(HIER, 'karte-europa.json')))
    pr = k['proj']
    ko = koordinaten()
    orte = {}
    for s in sorted(set(schluessel)):
        t = ORTE[s][0]
        c = ko.get(ORTE[s][1])
        if c:
            x = round((c[1] - pr['lon0']) * pr['k'] * pr['S'], 1)
            y = round((pr['lat0'] - c[0]) * pr['S'], 1)
            orte[s] = [x, y, t]
        else:
            orte[s] = [None, None, t]
    # Ausschnitt Deutschland & Nachbarn (5,2–16 °O, 46,9–55,3 °N)
    x0 = round((5.2 - pr['lon0']) * pr['k'] * pr['S']); x1 = round((16 - pr['lon0']) * pr['k'] * pr['S'])
    y0 = round((pr['lat0'] - 55.3) * pr['S']); y1 = round((pr['lat0'] - 46.9) * pr['S'])
    de = '%d %d %d %d' % (x0, y0, x1 - x0, y1 - y0)
    return {'vb': k['vb'], 'land': k['land'], 'grenzen': k['grenzen'], 'orte': orte,
            'ausschnitte': [['europa', 'Europa', k['vb']], ['de', 'Deutschland', de]]}
