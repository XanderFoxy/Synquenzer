#!/usr/bin/env python3
"""Setzt bohlen-produktionen.json zusammen (Lieder + Alben + Alphaville-Prüfung + Meta)."""
import json, sys, collections
B = sys.argv[1] if len(sys.argv) > 1 else '.'
L = json.load(open(B + '/teil-lieder.json', encoding='utf-8'))
A = json.load(open(B + '/teil-alben-final.json', encoding='utf-8'))
REV = json.load(open(B + '/roh/revisionen.json', encoding='utf-8'))
WP = 'https://de.wikipedia.org/wiki/'; EN = 'https://en.wikipedia.org/wiki/'

ANZEIGE = {'Alexander': 'Alexander Klaws (als „Alexander“)', 'Elli': 'Elli Erl (als „Elli“)', 'Wirtz': 'Wirtz (Daniel Wirtz)'}
lieder = sorted(L['lieder'], key=lambda x: (x['jahr'] if isinstance(x['jahr'], int) else 0, x['interpret'], x['titel']))
for i, x in enumerate(lieder, 1):
    x['id'] = 'l%04d' % i
    if x['interpret'] in ANZEIGE:
        x['hinweis'] = '; '.join(filter(None, ['bekannt als ' + ANZEIGE[x['interpret']], x['hinweis']]))
alben = sorted(A, key=lambda x: (x['jahr'], x['interpret']))
for i, x in enumerate(alben, 1):
    x['id'] = 'a%03d' % i

# Einzelbelege aus Interpretenartikeln (Wikipedia), die die Liste nicht trennt
KORR = {('Thomas Forstner', 'Nur ein Lied / Song of Love'): dict(rolle=['Komponist', 'Produzent'], mitautoren=['Joachim Horn-Bernges (Text)'], q=WP + 'Thomas_Forstner'),
        ('Thomas Forstner', 'Nur ein Lied'): dict(rolle=['Komponist', 'Produzent'], mitautoren=['Joachim Horn-Bernges (Text)'], q=WP + 'Thomas_Forstner')}
for x in lieder:
    k = KORR.get((x['interpret'], x['titel']))
    if k:
        x['rolle'] = k['rolle']; x['mitautoren'] = k['mitautoren']
        if k['q'] not in x['quelle']: x['quelle'].append(k['q'])

ordnung = ['id', 'interpret', 'titel', 'jahr', 'art', 'albumtyp', 'umfang', 'album', 'typ', 'rolle', 'mitautoren', 'chart_de',
           'apple_music_suchlink', 'youtube_suchlink', 'songtext_link', 'quelle', 'sicherheit', 'hinweis']
def ordne(x): return {k: x[k] for k in ordnung if k in x}
lieder = [ordne(x) for x in lieder]; alben = [ordne(x) for x in alben]

proI = collections.Counter(x['interpret'] for x in lieder)
proJ = collections.Counter((x['jahr'] // 10) * 10 for x in lieder if isinstance(x['jahr'], int))
doc = {
 'meta': {
  'titel': 'Dieter Bohlen – Produktionen und Kompositionen für andere Interpreten',
  'stand': '2026-11-29',
  'umfang': 'Alle Titel aus der Wikipedia-Liste der Autorenbeteiligungen und Produktionen (ohne Bohlens eigene Acts) plus Chart-Singles aus der Wikipedia-Diskografie, dazu handverlesene Alben/Soundtracks mit Beleg.',
  'felder': {
   'art': 'Single = in der Chartübersicht als Single geführt; Album; Lied = Quelle unterscheidet nicht zwischen Single und Albumtitel',
   'typ': 'abgeleitet aus der Gruppierung der Wikipedia-Liste (erste Zeile je Lied = Erstveröffentlichung): Original | Neufassung/Neuaufnahme (von Bohlen produziert) | Coverversion (Bohlen nur als Autor) | Fremdes Lied, von Bohlen produziert | Duett/Kollaboration mit Bohlen',
   'rolle': 'Autor = Komponist und/oder Texter (die Wikipedia-Liste trennt das nicht); Komponist/Texter nur, wo ein Lied- oder Albumartikel es getrennt angibt; Produzent',
   'mitautoren': 'null = in den geprüften Quellen nicht angegeben (nicht: „keine“); [] = Quelle nennt Bohlen als alleinigen Autor',
   'chart_de': 'Platz/Wochen in den offiziellen deutschen Charts laut Wikipedia; null = dort kein Eintrag',
   'links': 'Apple-Music-, YouTube- und Songtext-Links sind Suchlinks (keine geratenen Direktlinks). Songtext-Suche bei Musixmatch (lizenzierter Anbieter); es werden keine Texte gespeichert.',
   'sicherheit': 'geprüft = aus den genannten Quellen übernommen; aus_wissen = nicht einzeln belegt, bitte vor Anzeige gegenprüfen'
  },
  'quellen': [
   {'titel': 'Liste der Autorenbeteiligungen und Produktionen von Dieter Bohlen', 'url': WP + 'Liste_der_Autorenbeteiligungen_und_Produktionen_von_Dieter_Bohlen', **REV.get('Liste der Autorenbeteiligungen und Produktionen von Dieter Bohlen', {})},
   {'titel': 'Dieter Bohlen/Diskografie (Abschnitt Autorenbeteiligungen und Produktionen in den Charts)', 'url': WP + 'Dieter_Bohlen/Diskografie', **REV.get('Dieter Bohlen/Diskografie', {})},
   {'titel': 'Dieter Bohlen (Artikel)', 'url': WP + 'Dieter_Bohlen', **REV.get('Dieter Bohlen', {})},
   {'titel': 'Einzelne Lied-, Album- und Interpretenartikel', 'url': 'siehe Feld quelle je Eintrag'}
  ],
  'grenzen': [
   'Discogs und MusicBrainz waren aus dieser Umgebung nicht erreichbar (Netzwerksperre); ein Abgleich mit Discogs-Credits steht noch aus. Für den Abgleich: https://www.discogs.com/artist/181523',
   'Die Wikipedia-Liste führt laut eigener Angabe keine Hitmedleys, Remixe, Liveaufnahmen und nur nennenswerte Coverversionen.',
   'Mitautoren sind nur für Titel mit eigenem Lied- oder Albumartikel erfasst; für die übrigen bitte GEMA-Repertoiresuche nutzen: https://portal.gema.de/app/repertoiresuche/werksuche',
   'Albumliste ist handverlesen (mit Beleg) und nicht vollständig: Liedgruppen in der Liste deuten auf weitere komplette Bohlen-Alben hin (z. B. Peter Alexander 1991, Errol Brown 1992, Severino 2015, Dúlamán 2017, Tommy Gold 1988, Daniel Küblböck 2003); deren Albumtitel sind hier nicht geprüft.'
  ],
  'ausgeschlossen_eigene_acts': {'erklaerung': 'Bohlens eigene Gruppen/Pseudonym-Acts gehören in die Bohlen-Diskografie (eigene Datei) und sind hier nicht enthalten.', 'anzahl_titel': L['ausgeschlossen']},
  'pseudonyme_als_autor_produzent': ['Steve Benson', 'Howard Houston', 'Joseph Cooley', 'Marcel Mardello', 'Fabricio/Fabrizio Bastino', 'Jennifer Blake', 'Dee Bass', 'Art of Music', 'Ryan Simmons', 'David Bernhardt'],
  'statistik': {'lieder': len(lieder), 'alben': len(alben), 'interpreten': len(proI),
                'mit_chart_de': sum(1 for x in lieder if x['chart_de']), 'nummer_eins_de': sum(1 for x in lieder if x['chart_de'] and x['chart_de']['platz'] == 1),
                'mit_mitautoren_angabe': sum(1 for x in lieder if x['mitautoren'] is not None),
                'coverversionen': sum(1 for x in lieder if x['typ'].startswith('Coverversion')),
                'nach_jahrzehnt': {str(k): v for k, v in sorted(proJ.items())},
                'top_interpreten': proI.most_common(25)}
 },
 'alphaville_marian_gold': {
  'ergebnis': 'nicht belegt',
  'aussage': 'Es wurde keine Zusammenarbeit zwischen Dieter Bohlen und Alphaville oder Marian Gold gefunden – weder als Komponist, Texter noch als Produzent, auch keine Bohlen-Produktion eines Alphaville-Liedes.',
  'geprueft': [
   {'quelle': 'Wikipedia-Liste der Bohlen-Autorenbeteiligungen/Produktionen (1313 Zeilen)', 'url': WP + 'Liste_der_Autorenbeteiligungen_und_Produktionen_von_Dieter_Bohlen', 'treffer': 0, 'auch_alphaville_titel_gesucht': 'Forever Young, Big in Japan, Sounds Like a Melody, Dance with Me, Jet Set, Romeos u. a. – keine Treffer (nur namensähnlich: „Come on Dance with Me“ von Love Collection, 1979 – kein Alphaville-Lied)'},
   {'quelle': 'Wikipedia: Alphaville (Band)', 'url': WP + 'Alphaville_(Band)', 'treffer_bohlen': 0},
   {'quelle': 'Wikipedia: Alphaville (Band)/Diskografie', 'url': WP + 'Alphaville_(Band)/Diskografie', 'treffer_bohlen': 0},
   {'quelle': 'Wikipedia: Marian Gold', 'url': WP + 'Marian_Gold', 'treffer_bohlen': 0},
   {'quelle': 'Wikipedia (en): Alphaville (band), Alphaville discography, Marian Gold', 'url': EN + 'Alphaville_discography', 'treffer_bohlen': 0},
   {'quelle': 'Wikipedia (de/en): Dieter Bohlen, Dieter Bohlen/Diskografie', 'url': WP + 'Dieter_Bohlen', 'treffer_alphaville': 0},
   {'quelle': 'Websuche (Bohlen + Marian Gold/Alphaville, Produzent/Credits)', 'treffer': 0}
  ],
  'zum_vergleich': 'Alphavilles frühe Produzenten waren laut Wikipedia Colin Pearson, Wolfgang Loos und Andreas Budde. Der Name „Gold“ in der Bohlen-Liste gehört zu Tommy Gold (anderer Sänger), nicht zu Marian Gold.',
  'nicht_geprueft': 'Discogs/MusicBrainz-Credits (Netzwerk gesperrt). Ein Discogs-Abgleich könnte Kleinstbeteiligungen (z. B. Remixe) noch zeigen.'
 },
 'alben': alben,
 'lieder': lieder
}
json.dump(doc, open(B + '/bohlen-produktionen.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('geschrieben:', len(lieder), 'Lieder,', len(alben), 'Alben')
