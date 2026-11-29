# Garfield-Daten prüfen + aufstocken (29.11.2026). Läuft auf der Sicherung vorher/garfield.json, schreibt daten/garfield.json.
# Aufruf (im Ordner arbeit/fanseiten): python3 -I recherche-garfield/pruefung-2911/aufstocken.py .
import json, os, sys, urllib.parse
F = sys.argv[1]
H = os.path.join(F, 'recherche-garfield', 'pruefung-2911')
g = json.load(open(os.path.join(H, 'vorher', 'garfield.json')))

WL = 'https://en.wikipedia.org/wiki/List_of_Garfield_characters'
WDE = 'https://de.wikipedia.org/wiki/Garfield_(Comic)'
WM = 'https://en.wikipedia.org/wiki/Garfield_merchandise'
WG = 'https://en.wikipedia.org/wiki/Garfield'
CAST = 'https://www.gocomics.com/extras/garfield-characters-jon-odie-liz'
MEET = 'https://www.gocomics.com/garfield/characters-garfield'

# 1) Fehler: Stretch ist keine „Zierpuppe“, sondern ein Gummi-Gockel (de.wikipedia, Strip 19.06.1984)
sb = g['steckbrief']
assert 'Zierpuppe Stretch' in sb['deutsche_namen']
sb['deutsche_namen'] = sb['deutsche_namen'].replace('Garfields Zierpuppe Stretch „Schnippi“', 'sein Gummi-Gockel Stretch „Schnippi“')

# 2) Figuren: vollständig, gruppiert, jede mit Quelle; alte Texte bleiben erhalten (werden ergänzt, nicht verworfen)
alt = {f['name']: f for f in g['figuren']}
def A(name, **kw):
    f = dict(alt.pop(name)); f.update(kw); return f
def N(name, deutsch, art, gruppe, erster, text, quelle, **kw):
    f = {'name': name, 'deutsch': deutsch, 'art': art, 'gruppe': gruppe, 'erster_auftritt': erster, 'text': text, 'quelle': quelle}
    f.update(kw); return f
HF, HT, FA, GF, NS, TV = 'Hauptfiguren', 'Im Haus', 'Familie Arbuckle', 'Garfields Familie', 'Nachbarn & Stadt', 'Nur in TV & Film'
fig = [
    A('Garfield', gruppe=HF, figurenseite=MEET),
    A('Jon Arbuckle', gruppe=HF, figurenseite=CAST),
    A('Odie', gruppe=HF, figurenseite=CAST),
    A('Pooky', gruppe=HF, figurenseite=CAST,
      text2='Laut deutscher Wikipedia gehörte der Teddy früher Jon; im Januar 1983 verlor Pooky kurz einen Arm, der wieder angenäht wurde.',
      weitere_quellen=[WDE]),
    A('Dr. Liz Wilson', gruppe=HF, figurenseite=CAST),
    A('Nermal', gruppe=HF, figurenseite=CAST),
    A('Arlene', gruppe=HF, figurenseite=CAST),
    # Im Haus
    A('Squeak und die Mäuse', name_neu='Squeak', deutsch='Squeak', art='Maus', gruppe=HT,
      text='Eine der vielen Mäuse, die in Jons Haus wohnen – Garfield selbst hat ihm den Namen gegeben. Statt sie zu jagen, ist Garfield mit den Mäusen befreundet: Er schützt sie vor Jon und anderen Katzen, sie helfen ihm bei seinen Plänen. In „Garfield und seine Freunde“ übernimmt die Maus Floyd diese Rolle, im Realfilm 2004 die Maus Louis; in „The Garfield Show“ ist Squeak selbst dabei (Stimme: Gregg Berger) und fährt auch in „Garfield Kart“ mit.', weitere_quellen=['https://en.wikipedia.org/wiki/Garfield_Kart'],
      text_alt='Garfield jagt Mäuse nicht, sondern verbündet sich mit ihnen. In der Serie ersetzt durch die Maus Floyd, im Film 2004 durch Louis.'),
    N('Herman Vermin', 'Herman Vermin', 'Maus', HT, '1998-07-29',
      'Eine zweite Maus mit geringeltem Schwanz, die mit Squeak befreundet sein könnte, aber nie mit ihm zusammen auftaucht. Lädt Garfield zur Einweihungsfeier ihres Mauselochs ein und arbeitet angeblich als Modell für Plakate gegen Ungeziefer.', WL),
    N('Stretch', 'Schnippi', 'Spielzeug: Gummi-Gockel', HT, '1984-06-19',
      'Kein Lebewesen und keine Puppe, sondern ein Gummi-Gockel: Jon schenkte ihn Garfield zum sechsten Geburtstag (Strip vom 19. Juni 1984). Er ist in allen Strips vom 19. bis 23. Juni und vom 3. bis 8. September 1984 zu sehen, danach nur noch selten – zuletzt am 7. Juni 1998. In deutschen Ausgaben heißt er meist „Schnippi“.', WDE),
    N('Die Spinnen', 'die Spinnen', 'Spinnen', HT, None,
      'Garfields liebste Gegner: Spinnen tauchen immer wieder auf und enden meist unter einer zusammengerollten Zeitung. Eine besonders zähe Spinne heißt Frank.', WDE),
    N('Die Waage', 'die Waage', 'sprechende Badezimmerwaage', HT, None,
      'Jons Waage zieht Garfield gern mit seinem Gewicht auf – und wird dafür regelmäßig zerstört. In frühen Strips druckte sie noch Zettel aus, später spricht sie.', WDE),
    # Familie Arbuckle
    A('Jons Eltern', gruppe=FA),
    A('Doc Boy', gruppe=FA),
    N('Grandma Arbuckle', 'Oma Arbuckle', 'Mensch', FA, '1982-01-25',
      'Jons Großmutter. In den Fernseh-Specials „Garfield’s Thanksgiving“ und „A Garfield Christmas“ spricht sie Pat Carroll.', WL),
    N('Aunt Gussie', 'Tante Gussie', 'Mensch', FA, '1981-08-14',
      'Eine Verwandte, die Jon und Garfield ab und zu besuchen. Sieht aus wie eine brave alte Dame, verdient sich aber zum Beispiel mit Slamdance-Unterricht etwas dazu – und ist zu Garfield gern gemein.', WL),
    N('Drusilla und Minerva', 'Drusilla und Minerva', 'Menschen, Jons Nichten', FA, '„The Garfield Show“',
      'Jons Nichten gibt es nur in „The Garfield Show“ und einigen Comic-Heften. Sie wollen immer „mit dem Kätzchen spielen“ und Garfield und Odie verkleiden – zu deren Leid.', WL),
    # Garfields Familie
    A('Garfields Mutter', gruppe=GF,
      text='Taucht zuerst in den Fernseh-Specials „Garfield on the Town“ und „Garfield: His 9 Lives“ auf. Im Strip ist sie ab Dezember 1984 zu sehen, in einer Geschichte, die das Special lose nacherzählt; danach nur noch in kurzen Gastauftritten.',
      text_alt='Taucht zuerst in den TV-Specials auf; im Strip trifft Garfield sie in einer Weihnachtsgeschichte 1984 wieder.'),
    N('Garfields Großvater', 'Garfields Großvater', 'Kater', GF, '1980-11-10',
      'Erster Strip-Auftritt am 10. November 1980. Im Special „Garfield on the Town“ lebt ein anders aussehender, ruppigerer Großvater bei Garfields Mutter. Ob beide derselbe Kater sind, bleibt offen.', WL),
    A('Vic', gruppe=GF),
    N('Ràoul', 'Ràoul', 'Kater', GF, '„Garfield on the Town“ (TV)',
      'Garfields Bruder, nur im Fernseh-Special „Garfield on the Town“ zu sehen; gesprochen von George Wendt.', WL),
    N('Garfields Vorfahren', 'Garfields Vorfahren', 'Katzen aus Geschichte und Steinzeit', GF, '1979-08-07',
      'Running Gag: Garfield erzählt von Ahnen wie Org, der ersten adoptierten Katze (Strip 7. August 1979), Rolo Polo, der beinahe mit Marco Polo gesegelt wäre (9. August 1979), dem Urgroßvater Oslo oder dem Piratenkapitän Orange Beard aus „Garfield und seine Freunde“.', WL),
    # Nachbarn & Stadt
    A('Lyman', gruppe=NS),
    A('Herman Post', gruppe=NS),
    A('Irma', gruppe=NS),
    A('Binky der Clown', gruppe=NS),
    A('Honest Harry', gruppe=NS),
    N('Hubert und Reba', 'Hubert und Hulda (Reba manchmal „Erna“)', 'Menschen, Nachbarn', NS, None,
      'Ein älteres Ehepaar in Jons Nachbarschaft. Wegen Garfields Streichen halten sie Jon für verrückt. Im ersten Fernseh-Special „Here Comes Garfield“ ruft Hubert sogar den Tierfänger.', WL, weitere_quellen=[WDE]),
    N('Mrs. Feeny', 'Mrs. Feeny', 'Mensch, Nachbarin', NS, None,
      'Die Nachbarin, deren Blumenbeete und kleiner Chihuahua ständig Garfields Opfer werden. Sie beschwert sich oft – zu sehen ist sie im Strip aber nie.', WDE),
    A('Der große böse Hund', gruppe=NS),
    N('Kimmy', 'Kimmy', 'Mensch', NS, '1990-11-23',
      'Lernt Jon im Töpferkurs kennen und fragt ihn sogar selbst nach einem Date. Später kommt heraus, dass sie bei Wölfen aufgewachsen ist – sie kratzt sich mit dem Fuß am Rücken.', WL),
    A('Ellen', gruppe=NS),
    N('Janice', 'Janice', 'Pudel', NS, '2011-02-12',
      'Eine Pudeldame, die an Odie vorbeigeht und nur „Urf“ sagt – Odie ist sofort verliebt. Wird manchmal als Odies Freundin bezeichnet.', WL),
    N('Guido und Fluffy', 'Guido und Fluffy', 'Kater', NS, '1981-01-25',
      'Zwei Kater, die Garfield im Tierheim kennenlernt (Guido am 25., Fluffy am 26. Januar 1981). Guido benutzt Garfield als Rammbock, um mit ihm durch die Wand auszubrechen.', WL),
    N('Biff', 'Biff', 'Kater, Praktikant', NS, '1998-05-04',
      'Garfields Praktikant, der für ihn arbeiten soll – aber viel zu nett ist: Selbst sein „böser Blick“ endet in einem Lächeln.', WL),
    N('Xan', 'Xan', 'Mensch', NS, None,
      'Besitzer des Cafés, in dem Jon und Garfield in neueren Strips oft sitzen. Macht sich gern indirekt über Jon lustig.', WDE),
    # Nur in TV & Film
    N('Floyd', 'Floyd', 'Maus', TV, '„Garfield und seine Freunde“',
      'Garfields Maus-Freund in der Serie „Garfield und seine Freunde“ – er ersetzt dort Squeak. Gesprochen von Gregg Berger.', WL),
    N('Penelope', 'Penelope', 'Katze', TV, '„Garfield und seine Freunde“',
      'Garfields Freundin in der Serie „Garfield und seine Freunde“; sie nimmt dort den Platz von Arlene ein.', 'https://de.wikipedia.org/wiki/Garfield_und_seine_Freunde'),
    N('Die Buddy Bears', 'die Buddy Bears', 'Bären', TV, '„Garfield und seine Freunde“',
      'Billy, Bobby und Bertie Buddy Bear singen in einer eigenen Fernsehshow innerhalb der Serie über Freundschaft und Höflichkeit – meist eher verstörend als lehrreich.', WL),
    N('Vito und Nunzio', 'Vito und Nunzio', 'Menschen, Köche', TV, '„The Garfield Show“',
      'Vito Cappelletti führt in „The Garfield Show“ die Pizzeria, in der Garfield geboren wurde – darum liebt er italienisches Essen so. Nunzio ist Vitos Cousin, den alle für faul halten, der aber das Herz am rechten Fleck hat.', WL),
    N('Louis', 'Louis', 'Maus', TV, 'Film 2004',
      'Im Realfilm „Garfield – Der Film“ (2004) ist die Maus Louis Garfields Kumpel (Originalstimme: Nick Cannon).', WL),
    N('Die Comic-Welt aus „Garfield Gets Real“', 'u. a. Billy Bear, Randy Rabbit', 'Figuren aus dem Animationsfilm', TV, '2007 (Film)',
      'Im Animationsfilm „Garfield Gets Real“ (deutsch „Garfield – Fett im Leben“) leben Comicfiguren in einer eigenen Studio-Welt: Billy Bear und Randy Rabbit, das Ehepaar Wally und Bonita Stegman, der Regisseur Charles mit Assistentin Betty und der Kater Shecky.', WL),
]
for f in fig:
    if f.get('name_neu'):
        f['name'] = f.pop('name_neu')
    f.pop('text_alt', None)  # alter Text bewusst ersetzt (Squeak: zu knapp; Garfields Mutter: „Weihnachtsgeschichte“ nicht belegt)
if alt:
    raise SystemExit('Figuren nicht übernommen: %s' % list(alt))
g['figuren'] = fig
g['figuren_hinweis'] = ('Alle Figuren mit erstem Auftritt (Datum = Zeitungs-Strip) und Quelle. „So sieht … aus“ öffnet die offizielle Figurenseite '
                        'oder den Strip des ersten Auftritts im offiziellen Archiv – die Zeichnungen sind geschützt und werden hier nicht kopiert. '
                        'Ältere Strips zeigt das Archiv seit April 2025 nur mit Premium-Mitgliedschaft.')

# 3) Spiele: vollständig nach der Wikipedia-Liste (Garfield merchandise, Abschnitt Video games, Abruf 29.11.2026)
GEB = 'nur noch gebraucht/Archiv'
neu = [
    ('1985', 'Garfield, Eat Your Words', 'Apple II', 'Random House', 'Einer der allerersten Garfield-Titel für Heimcomputer, entwickelt und herausgegeben vom Verlag Random House.', GEB, WM),
    ('1985', 'Garfield Double Dares', 'Apple II, C64', 'Random House', 'Zweiter früher Random-House-Titel aus demselben Jahr.', GEB, WM),
    ('1989', 'Garfield Trivia Game', 'Apple II, PC', 'EIS, Inc. (Vertrieb Developmental Learning Materials)', 'Ein Quizspiel rund um den Kater.', GEB, WM),
    ('1991', 'Garfield (LCD-Handheld)', 'Tiger-Elektronik-Handheld', 'Konami', 'Eines der kleinen LCD-Taschenspiele mit fest eingebautem Spiel, wie sie Anfang der 90er überall verkauft wurden.', GEB, WM),
    ('1993', 'Garfield Labyrinth', 'Game Boy', 'Kemco', 'Erschien im September 1993 in Europa – ein Umbau eines Kemco-Spiels, das kurz vorher in Japan mit einer anderen Comicfigur herausgekommen war.', GEB, WM),
    ('1998', 'Comic Book Maker Featuring Garfield', 'PC, Mac', 'Paws (Verlag Brighter Child)', 'Ein Programm, mit dem man eigene Comics mit Garfield zusammenstellen kann.', GEB, WM),
    ('2003', 'Garfield’s Typing Pal', 'PC', 'De Marque', 'Ein Tipp-Lernprogramm mit Garfield.', GEB, WM),
    ('2004', 'Garfield (zum Film)', 'PlayStation 2, PC', 'The Code Monkeys (Verlag Hip Interactive)', 'Das Spiel zum ersten Realfilm; in Europa am 19. November 2004, in Nordamerika erst im Mai 2005.', GEB, WM),
    ('2004', 'Garfield: The Search for Pooky', 'Game Boy Advance', 'InterActive Vision (Verlag The Game Factory)', 'Wie der Titel sagt: Garfield ist auf der Suche nach seinem Teddy Pooky.', GEB, WM),
    ('2005', 'Garfield: Saving Arlene', 'PlayStation 2, PC', 'ECO Software (Verlag Titus / Hip Games)', 'Garfield muss Arlene retten; erschien in Japan im April 2006, in Europa 2006.', GEB, WM),
    ('2006', 'Garfield and His Nine Lives', 'Game Boy Advance', 'Lucky Jump Games (Verlag The Game Factory)', 'Angelehnt an die neun Leben einer Katze; erschien im Mai 2006.', GEB, WM),
    ('2008', 'Garfield’s Fun Fest', 'Nintendo DS', 'Black Lantern Studios (Verlag DSI Games)', 'Das Spiel zum gleichnamigen Animationsfilm von 2008.', GEB, WM),
    ('2008', 'Garfield Gets Real', 'Nintendo DS (Wii-Fassung abgesagt)', 'Gravity-i (Verlag Zoo Digital / DSI Games)', 'Das Spiel zum Animationsfilm „Garfield Gets Real“; die geplante Wii-Fassung erschien nie.', GEB, WM),
    ('2010', 'The Garfield Show: Threat of the Space Lasagna', 'Wii, PC', 'Eko (Verlag Zoo Games)', 'Das Spiel zur Fernsehserie „The Garfield Show“ – mit einer Lasagne aus dem All.', GEB, WM),
    ('2013', 'Garfield’s Wild Ride', 'iOS, Android, PC', 'Bandai Namco', 'Ein Handy- und PC-Spiel von Bandai Namco.', 'unbekannt – nicht geprüft, ob noch in den Stores', WM),
    ('2022', 'Nickelodeon Kart Racers 3: Slime Speedway', 'PC, Switch, PS4/PS5, Xbox', None, 'Kart-Rennen mit Figuren des Senders – Garfield fährt mit.', 'erhältlich (Crossover-Spiel; Store-Stand nicht einzeln geprüft)', WM),
    ('2023', 'Garfield Pinball', 'PC, Switch, PS4/PS5, Xbox', 'Zen Studios', 'Ein Garfield-Flippertisch als Zusatz für „Pinball FX“ (16. Februar 2023); vorher schon 2021 in „Zen Pinball Party“.', 'erhältlich (als Zusatztisch; Store-Stand nicht einzeln geprüft)', WM),
    ('2023', 'Nickelodeon All-Star Brawl 2', 'PC, Switch, PS4/PS5, Xbox', None, 'Die Fortsetzung des Prügelspiels – Garfield ist wieder spielbar.', 'erhältlich (Crossover-Spiel; Store-Stand nicht einzeln geprüft)', WG),
]
for jahr, titel, pl, ent, warum, st, q in neu:
    g['spiele'].append({'titel': titel, 'jahr': jahr, 'plattform': pl, 'entwickler': ent, 'warum_besonders': warum, 'status': st, 'quelle': q})
for s in g['spiele']:
    if s['titel'] == 'Nickelodeon All-Star Brawl' and not s.get('entwickler'):
        s['entwickler'] = None
    if s['titel'] == 'Garfield Kart 2 – All You Can Drift':
        s['neu'] = '10. September 2025'
    if s['titel'] == 'Garfield: Escape from Monday':
        s['neu'] = '24. September 2026'
def schluessel(s):
    import re
    m = re.search(r'(\d{4})', s['jahr']); return -int(m.group(1)) if m else 0
g['spiele'].sort(key=schluessel)
g['spiele_hinweis']['vollstaendig'] = ('Abgeglichen mit der Spieleliste der englischen Wikipedia (Artikel „Garfield merchandise“, Abschnitt Video games, Stand 29. November 2026) '
                                       'plus Handy-Spiele aus Store-Einträgen. 2025 erschien genau ein neues Garfield-Spiel: „Garfield Kart 2 – All You Can Drift“ (10. September 2025); '
                                       '2026 folgte „Garfield: Escape from Monday“ (24. September 2026). Viele kleine Handy- und Browserspiele sind nicht einzeln aufgeführt.')
g['spiele_hinweis'].setdefault('quellen', [])
for q in (WM, WG):
    if q not in g['spiele_hinweis']['quellen']:
        g['spiele_hinweis']['quellen'].append(q)

# 4) Strips & Bilder (neuer Bereich)
g['strips'] = {
    'strip': {
        'titel': 'Heute in der Zeitung', 'ueber': 'Strip des Tages',
        'text': 'Jeden Tag erscheint ein neuer Garfield-Strip. Öffne den von heute, lass den Zufall einen aus fast 50 Jahren ziehen oder such deinen Geburtstag heraus.',
        'hinweis': 'Die Strips öffnen sich im offiziellen Archiv (GoComics). Die letzten 14 Tage sind dort frei, mit kostenlosem Konto 30 Tage; ältere Strips seit April 2025 nur mit Premium-Mitgliedschaft.',
        'basis': 'https://www.gocomics.com/garfield/', 'start': '1978-06-19', 'quelle': 'https://en.wikipedia.org/wiki/GoComics'},
    'jon_text': ('Bevor Garfield 1978 in die großen Zeitungen kam, zeichnete Jim Davis ab dem 8. Januar 1976 einen Wochenstrip für die Lokalzeitung „Pendleton Times“ in Indiana – '
                 'zuerst „Jon“ genannt, ab September 1977 „Garfield“. Diese frühen Strips erschienen ohne Copyright-Vermerk und sind deshalb in den USA gemeinfrei. '
                 'Darum darf diese Seite sie zeigen: Hier siehst du Garfield, wie ihn kaum jemand kennt – noch dünner, noch auf vier Pfoten.'),
    'jon_quellen': ['https://en.wikipedia.org/wiki/Jim_Davis_(cartoonist)', 'https://en.wikipedia.org/wiki/Garfield_(character)'],
    'warum': ('Garfield-Zeichnungen, Filmbilder und Fotos von Garfield-Figuren sind urheberrechtlich geschützt. Diese Fanseite kopiert sie nicht, sondern zeigt nur, '
              'was frei verwendet werden darf (die gemeinfreien Strips von 1976–78 und freie Fotos), und verlinkt alles andere auf die offiziellen Seiten.'),
    'figurenseiten': [
        {'titel': 'Garfield – offizielle Figurenseite', 'url': MEET},
        {'titel': 'Jon, Odie, Liz und die anderen – offizielle Figurenseite', 'url': CAST},
        {'titel': 'Garfield im Wikipedia-Artikel (mit Bild)', 'url': 'https://en.wikipedia.org/wiki/Garfield_(character)'},
        {'titel': 'Alle Figuren in der Wikipedia-Liste', 'url': WL},
    ],
}
g['bilder_hinweis'] = ('Gezeigt werden nur frei verwendbare Bilder von Wikimedia Commons: Fotos von Menschen und Orten (mit Urheber und Lizenz) sowie die gemeinfreien '
                       'Strips „Jon“/„Garfield“ aus der Pendleton Times (1976–78, ohne Copyright-Vermerk veröffentlicht). Spätere Comic-Zeichnungen, Filmplakate und '
                       'Fotos von Garfield-Statuen oder -Ballons sind Abbildungen einer geschützten Figur – dafür gibt es Links zum offiziellen Archiv. '
                       'Die Bilder kommen beim ersten Ansehen von Wikimedia und sind danach auch offline da.')

# 5) Gemeinfreie Strips 1976–78 (Commons, „PD US no notice“) für den Blätterer + zwei Einzelbilder
import re
js = json.load(open(os.path.join(H, 'jon-strips.json')))
ein = []
for k, v in js.items():
    m = re.match(r'File:(Jon|Garfield) - (\d{4}-\d\d-\d\d)\.png$', k)
    pf = re.match(r'https://upload\.wikimedia\.org/wikipedia/commons/(\w/\w\w)/', v['url']).group(1)
    assert v['meta'].get('LicenseShortName') == 'Public domain', k
    ein.append([m.group(2), m.group(1)[0], pf, v['w'], v['h']])
ein.sort()
g['strips']['streifen'] = {
    'titel': 'Garfield vor Garfield: die Ur-Strips 1976–78',
    'intro': '%d gemeinfreie Wochenstrips aus der Pendleton Times – blättern, Zufall ziehen, antippen zum Vergrößern.' % len(ein),
    'quelle_text': 'Zeichnung: Jim Davis · gemeinfrei (in den USA ohne Copyright-Vermerk erschienen)',
    'eintraege': ein, 'liste_quelle': 'https://commons.wikimedia.org/wiki/Category:Jon_(comic_strip)'}
g['bilder'] += [
    {'id': 'garfield-1976', 'datei_url': 'https://upload.wikimedia.org/wikipedia/commons/8/8c/And_this_is_my_cat_Garfield%2C_first_panel_from_Jon_%281976-01-08%29.png',
     'seite_url': 'https://commons.wikimedia.org/wiki/File:And_this_is_my_cat_Garfield,_first_panel_from_Jon_(1976-01-08).png',
     'titel': 'Garfields allererster Auftritt: „And this is my cat Garfield“ – erstes Bild des Strips „Jon“ vom 8. Januar 1976',
     'urheber': 'Jim Davis (Pendleton Times)', 'lizenz': 'gemeinfrei (USA, ohne Copyright-Vermerk)', 'lizenz_url': None,
     'passt_zu': 'figur:Garfield', 'form': 'panel', 'wort': 'Zeichnung'},
    {'id': 'graffito-2018', 'datei_url': 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Sovereign_House_-_graffiti_-_geograph.org.uk_-_5854795.jpg',
     'seite_url': 'https://commons.wikimedia.org/wiki/File:Sovereign_House_-_graffiti_-_geograph.org.uk_-_5854795.jpg',
     'titel': 'Garfield als Graffito an einer Hauswand in England (2018) – Fan-Kunst, nicht offiziell',
     'urheber': 'Evelyn Simak (Geograph)', 'lizenz': 'CC BY-SA 2.0', 'lizenz_url': 'https://creativecommons.org/licenses/by-sa/2.0',
     'passt_zu': 'strips:welt'},
]
json.dump(g, open(os.path.join(F, 'daten', 'garfield.json'), 'w'), ensure_ascii=False, indent=1)
print('Figuren', len(g['figuren']), 'Spiele', len(g['spiele']))
