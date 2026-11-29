# Faktenprüfung 29.11.2026: Berichtigungen + Überschriften für daten/alf.json
# Aufruf: python3 -I notizen-alf/korrektur-2911.py <fanseiten-ordner>   (idempotent, startet immer von alf-vor-2911.json)
import json, os, sys

F = os.path.abspath(sys.argv[1])
a = json.load(open(os.path.join(F, 'notizen-alf', 'alf-vor-2911.json')))

def ersetze(obj, alt, neu):
    """Ersetzt genau einen Text-Teil; bricht ab, wenn er fehlt (Schutz vor stillen Fehlern)."""
    treffer = []
    def lauf(x):
        if isinstance(x, dict):
            for k, v in x.items():
                if isinstance(v, str) and alt in v:
                    x[k] = v.replace(alt, neu); treffer.append(k)
                else:
                    lauf(v)
        elif isinstance(x, list):
            for i, v in enumerate(x):
                if isinstance(v, str) and alt in v:
                    x[i] = v.replace(alt, neu); treffer.append(i)
                else:
                    lauf(v)
    lauf(obj)
    if not treffer:
        raise SystemExit('nicht gefunden: ' + alt[:60])

# --- Berichtigungen (siehe pruefung-2911.md) ---
ersetze(a, 'Bei NBC-Chef Brandon Tartikoff niest die Puppe dem Manager auf den Ärmel – laut Brillstein „so haben wir die Serie verkauft“.',
        'Beim Verkaufsgespräch niest die Puppe NBC-Chef Brandon Tartikoff auf den Ärmel – laut Brillstein „so haben wir die Serie verkauft“ (die Anekdote stammt aus Brillsteins eigener Erzählung).')
ersetze(a, 'bis Frühjahr 1991, insgesamt 100 Folgen im Vorabendprogramm', 'bis Juni 1991, insgesamt 100 Folgen im Vorabendprogramm')
ersetze(a['steckbrief'], 'bis Frühjahr 1991', 'bis Juni 1991')
for z in a['zeitleiste']:
    if z['datum'] == 'Frühjahr 1991':
        z['datum'] = '1991'
        z['ereignis'] = 'Das ZDF zeigt bis Juni 1991 die letzten der insgesamt 100 deutschen Folgen (laut Folgenliste der deutschen Wikipedia zuletzt am 28. Juni 1991).'
ersetze(a, '„Hallo Alf, hier ist Rhonda“ zwölf Wochen in den deutschen Charts', '„Hallo Alf, hier ist Rhonda“ zwölf Wochen in den deutschen Charts (bis Platz 43)')
ersetze(a, '(Rhondas Stimme: Sopranistin Amélie Sandmann) war zwölf Wochen in den Charts', '(Rhondas Stimme: Sopranistin Amélie Sandmann) war zwölf Wochen in den Charts, bestenfalls auf Platz 43')
ersetze(a, "tauchte ALF in der Satire „Donald Trump's The Art of the Deal: The Movie“ als Hochzeitsgast auf",
        "tauchte ALF in der Satire „Donald Trump's The Art of the Deal: The Movie“ auf Trumps Hochzeit auf (Trump: Johnny Depp) – laut englischer Wikipedia sogar als Trauzeuge")
for x in a['besetzung']:
    if x['name'] == 'John LaMotta':
        x['lebensdaten'] = '8. Januar 1939 – 29. Januar 2014'
for x in a['fan_theorien_easter_eggs']:
    if x['titel'] == 'Warum explodierte Melmac?':
        x['titel'] = 'Wie wurde Melmac zerstört?'
        x['text'] = ('Melmac, ALFs Heimatplanet, ging in einem Atomkrieg unter – so erzählt es die Serie (laut englischer Wikipedia und Mental Floss). '
                     'ALF überlebte nur, weil er gerade mit der Orbit Guard, der Raumpatrouille seines Planeten, unterwegs war. '
                     'Darum ruft er in der Folge „Pennsylvania 6-5000“ sogar den US-Präsidenten an, damit es der Erde nicht genauso ergeht. '
                     'Unsicher ist eine zweite Version aus der deutschen Wikipedia: Alle Bewohner hätten gleichzeitig ihren Haartrockner eingeschaltet – '
                     'dort nur mit einem Blogartikel belegt, eine Folge wird nicht genannt.')
    if x['titel'] == 'Melmac heißt wie Plastikgeschirr':
        ersetze(x, 'In der Serie witzelt ALF, sein Planet sei auch daraus gemacht.',
                'Laut dem Magazin Looper witzelt ALF in der Serie, sein Planet sei daraus gemacht (in der Wikipedia nicht erwähnt, daher unsicher).')
a['meta']['grenzen_der_recherche'].append(
    'Faktenprüfung 29.11.2026: 30 zentrale Aussagen erneut gegen Wikipedia (de/en) und Presseberichte geprüft – 25 bestätigt, 4 berichtigt, 1 als unsicher markiert (Haartrockner-Version der Melmac-Explosion).')

a['bilder_hinweise'][0] = ('Von ALF selbst, Paul Fusco, Andrea Elson, Benji Gregory, Liz Sheridan, John LaMotta und Michu Meszaros gibt es auf Wikipedia/Commons '
    'kein frei lizenziertes Foto (nur „Fair use“ oder gar keins) – darum hier nicht eingebunden. Die Figur ALF wird weder gezeigt noch nachgezeichnet; '
    '„Bild ansehen“ führt zu Wikipedia-Artikeln mit Bild.')
a['bilder_hinweise'][3] = ('Alle 11 eingebundenen Fotos am 29.11.2026 über die Wikipedia-Schnittstelle geprüft: Datei vorhanden, Urheber und Lizenz stimmen. '
    'Sie werden beim Öffnen von Wikimedia geladen.')

# --- Überschriften für Zeitleiste und Kurioses (vorher ohne Titel) ---
ZL = {
    '1984': 'Die Idee mit der Handpuppe', 'vor 1986': 'Der Nieser, der die Serie verkaufte', '22.09.1986': 'Start bei NBC',
    '26.09.1987': 'ALF als Zeichentrickserie', '05.01.1988': 'Start im ZDF', '1988': 'Comics und Märchen-Zeichentrick',
    '1989': 'Konsolenspiel, Hitparade, Parade', '24.03.1990': 'Das Ende mit Cliffhanger', '1991': 'Die letzten Folgen im ZDF',
    '17.02.1996': 'Project: ALF – der Film zum Finale', '1996–2004': 'ALF im Freizeitpark', '21.06.1998': 'Der Film bei RTL',
    '2004': 'Talkshow und gekürzte DVDs', '2009–2010': 'Ungekürzt auf DVD', '2012': 'Kinofilm-Rechte, Haus abgerissen',
    '08/2018': 'Neuauflage angekündigt – und abgesagt', '26.06.2019': 'Abschied von Max Wright', '02/2022': 'Neuer Rechteinhaber',
    '07/2023': 'Neue Kurzclips', '17.10.2023': 'Die große Komplettbox', '03/2024': 'Dauer-Livestream und Podcast',
    '13.06.2024': 'Abschied von Benji Gregory', '14.06.2026': 'Abschied von Anne Schedeen', '22.09.2026': '40 Jahre ALF',
}
ZL1987 = ['Preise und Plüsch-Boom', 'Erstes Spiel, Besuch im Weißen Haus']
n87 = 0
for z in a['zeitleiste']:
    if z['datum'] == '1987':
        z['titel'] = ZL1987[n87]; n87 += 1
    else:
        z['titel'] = ZL[z['datum']]
KU = ['Geklaute Ortsschilder an der Mosel', 'Bands und Vereine mit Serien-Namen', 'Single: „Alf wird unser Bundeskanzler“',
      'ALF in einer Trump-Satire', 'Hat ALF Hatsune Miku erfunden?', 'Eine Statue für ALF?', 'Der Mann im ALF-Kostüm',
      'Ein deutscher Doppelgänger?']
assert len(KU) == len(a['kurioses'])
for x, t in zip(a['kurioses'], KU):
    x['titel'] = t

json.dump(a, open(os.path.join(F, 'daten', 'alf.json'), 'w'), ensure_ascii=False, indent=1)
print('alf.json berichtigt:', len(a['zeitleiste']), 'Zeitleisten-Titel,', len(KU), 'Kurioses-Titel')
