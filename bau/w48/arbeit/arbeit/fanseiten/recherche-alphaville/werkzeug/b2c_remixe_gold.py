# Baustein 2c: offizielle Remixe/Sonderfassungen + Marian Gold solo -> teil-remixe.json, teil-gold-solo.json
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
FYA = wp('en', 'Forever Young (Alphaville album)'); AUA = wp('en', 'Afternoons in Utopia'); BBA = wp('en', 'The Breathtaking Blue')
PRA = wp('en', 'Prostitute (Alphaville album)'); S80 = wp('en', 'So80s presents Alphaville'); SAA = wp('en', 'Salvation (Alphaville album)')
R = []
def r(titel, jahr, erschienen_auf, remixer=None, *q, hinweis=None):
    e = {'titel': titel, 'jahr': jahr, 'erschienen_auf': erschienen_auf, 'remixer': remixer,
         'apple_music_suchlink': apple(titel), 'youtube': {'offiziell_url': None, 'suchlink': yt_suche(titel)}, 'quellen': list(q)}
    if hinweis: e['hinweis'] = hinweis
    R.append(e)
r('Big in Japan (Extended Remix)', 1984, 'Maxi-Single; später Forever Young (2019, CD 2), So80s (2014)', None, FYA, S80)
r('Big in Japan (Extended Instrumental)', 1984, 'Maxi-Single; Forever Young Super Deluxe (2019)', None, FYA, S80)
r('Sounds Like a Melody (Special Long Version)', 1984, 'Maxi-Single', None, FYA, S80, wp('de', 'Sounds Like a Melody'))
r('The Nelson Highrise (Sector 1: The Elevator) (12" Version)', 1984, 'Maxi-Single', None, FYA)
r('Forever Young (Special Dance Version)', 1984, 'Maxi-Single', None, FYA, S80, wp('de', 'Forever Young (Alphaville-Lied)'), hinweis='Schnellere Fassung, weil die Plattenfirma eine tanzbare Version wollte (de-Wikipedia).')
r('Jet Set (Jellybean Mix)', 1985, 'Maxi-Single', 'Jellybean (John Benitez)', FYA, S80, wp('de', 'Jet Set (Lied)'))
r('Jet Set (Dub Mix)', 1985, 'Maxi-Single', None, FYA, S80)
r('Dance with Me (Empire Remix)', 1986, 'Maxi-Single; Afternoons in Utopia (2021, CD 2)', None, AUA, S80)
r('Universal Daddy (Aquarian Dance Mix)', 1986, 'Maxi-Single', None, AUA, S80)
r('Jerusalem (The Palace Version)', 1986, 'Maxi-Single', None, AUA, S80)
r('Sensations (Club Mix)', 1986, 'Maxi-Single', None, AUA, S80)
r('Red Rose (The Remix / 12" Remix)', 1987, 'Maxi-Single', None, AUA, S80)
r("Big in Japan (Remix '88)", 1988, 'So80s presents Alphaville (2014)', None, S80, wp('de', 'Klaus Schulze'), hinweis='Klaus Schulzes Diskografie (de-Wikipedia) führt eine Arbeit „Big In Japan (Alphaville)“ von 1988 – ob das dieser Remix ist, ist nicht belegt.')
r('Romeos (Extended Mix)', 1989, 'Maxi-Single; The Breathtaking Blue (2021, CD 2)', None, BBA, S80)
r('Romeos (Tribal Mix / Balcony Mix / Teknopella)', 1989, 'US-Single', None, BBA, S80)
r('Summer Rain (Extended Version)', 1989, 'Maxi-Single', None, BBA, S80)
r('Mysteries of Love (Remix)', 1990, 'Maxi-Single', None, BBA, S80)
r('Big in Japan (Torsten Fenslau Remix)', 1992, 'So80s presents Alphaville (2014)', 'Torsten Fenslau', S80, hinweis='Jahr aus dem Umfeld „Big in Japan 1992 A.D.“ abgeleitet – nicht ausdrücklich belegt.')
r('Fools (Seven Seals / Faithful and True / Twelve Inch / Twelve Inch Berlin / Bruce Mix / Revenge Big Club Mix)', 1994, 'Singles; Prostitute (2023, CD 2)', None, PRA)
r('The Impossible Dream (Projection Mix)', 1994, 'Single; Prostitute (2023, CD 2)', None, PRA)
r('Faith (Portobello Remix)', 1994, 'Prostitute (2023, CD 2)', None, PRA)
r('Wishful Thinking (Physical Mix)', 1997, 'Salvation (US-Bonustitel)', None, SAA)
r('Dance with Me 2001', 2001, 'Forever Pop', 'Paul van Dyk', WP_DISKO_EN)
r('Sounds Like a Melody (Staggman Remix)', 2001, 'Forever Pop', 'Staggman', wp('de', 'Sounds Like a Melody'))
r('And As 4 Love (Klaus Schulze)', 2001, 'laut Diskografie Klaus Schulze (de-Wikipedia)', 'Klaus Schulze', wp('de', 'Klaus Schulze'), hinweis='Art der Veröffentlichung nicht geprüft.')
r('Forever Young (Bill Hamel Remix)', 2006, 'Single (nur Australien)', 'Bill Hamel', WP_DISKO_EN)
r('Forever Young (Factory Mix)', 2010, 'Catching Rays on Giant (Deluxe-Ausgabe)', None, wp('en', 'Catching Rays on Giant'))
r('Sounds Like a Melody (Blank & Jones Remix)', 2020, 'Record Store Day 2020 (exklusiv)', 'Blank & Jones mit Bernhard Lloyd', wp('de', 'Bernhard Lloyd'))
r('Big in Japan (BassRoque Version) / Sounds Like a Melody (Chamber Version) / Forever Young („Petite“)', 2022, 'Eternally Yours', 'Orchesterfassungen (Gold, Lohr, Knoth)', wp('de', 'Eternally Yours (Alphaville-Album)'))
speichere('teil-remixe.json', R)

G = {'alben': [], 'singles': []}
FAN1 = web('Fan-Archiv „Cosmic Meadows“ (michaelowencarroll.com) – So Long Celeste (nicht offiziell)', 'https://www.michaelowencarroll.com/av/albslc.htm')
FAN2 = web('Fan-Archiv „Cosmic Meadows“ (michaelowencarroll.com) – United (nicht offiziell)', 'https://www.michaelowencarroll.com/av/albuni.htm')
G['alben'].append({'titel': 'So Long Celeste', 'art': 'Soloalbum', 'jahr': 1992, 'datum': '1992-08-14 oder 1992-09-11 (widersprüchlich)', 'label': 'WEA',
  'produzenten': '„Kid & Jon“ (nur laut Fan-Archiv)', 'chart_de': None,
  'titelliste': [{'titel': 'And I Wonder'}, {'titel': 'The Shape of Things to Come', 'anmerkung': 'Cover, Original: The Headboys'}, {'titel': 'Heart of the Flower'},
                 {'titel': 'One Step Behind You', 'anmerkung': 'Cover, Original: Furniture'}, {'titel': 'Sirens (excerpt from Elegy)'}, {'titel': 'What Is Love?'}, {'titel': 'Today'},
                 {'titel': 'Peace on Earth'}, {'titel': 'Sweet Needles of Success'}, {'titel': 'Roll Away the Stone', 'anmerkung': 'Cover, Original: Mott the Hoople (nur laut Fan-Archiv)'}],
  'titelliste_beleg': 'Fan-Archiv; die beiden ersten Cover-Angaben auch in en-Wikipedia',
  'apple_music_suchlink': apple('So Long Celeste', 'Marian Gold'), 'youtube': {'offiziell_url': None, 'suchlink': yt_suche('So Long Celeste', 'Marian Gold')},
  'quellen': [WP_GOLD_DE, WP_GOLD_EN, FAN1, web('Kassetten-Listung WEA 4509-90132 (rarevinyl.com)', 'https://us.rarevinyl.com/products/marian-gold-so-long-celeste-german-cassette-album-tape-450990132-10085')]})
G['alben'].append({'titel': 'United', 'art': 'Soloalbum', 'jahr': 1996, 'datum': '1996-12-05 (Südafrika), USA Mai 1999 – laut Fan-Archiv', 'label': 'Tusk (Südafrika), Navigator (USA) – laut Fan-Archiv',
  'produzenten': 'Rupert Hine (de-Wikipedia); laut Fan-Archiv mit Marian Gold', 'chart_de': None,
  'titelliste': [{'titel': x} for x in ['Danger in Your Paradise', 'Caroline', 'Feathers and Tar', 'Missionary', 'For the Sake of Love', "Say It Ain't So, Joe", 'Five Years', 'Change the World', 'Cosmopolitician', 'Soulman']],
  'titelliste_beleg': 'Fan-Archiv (nicht offiziell)', 'hinweis': 'Laut de-Wikipedia „mäßiger kommerzieller Erfolg“.',
  'apple_music_suchlink': apple('United', 'Marian Gold'), 'youtube': {'offiziell_url': None, 'suchlink': yt_suche('United', 'Marian Gold')},
  'quellen': [WP_GOLD_DE, WP_GOLD_EN, FAN2]})
for t, j, h in [('Tschernobyl (Das letzte Signal)', 1986, 'Als Teil von „Wolf Maahn & Unterstützung“ (Begleitgesang); DE Platz 24; Autor/Produzent Wolf Maahn; VÖ 26.06.1986, Chlodwig/EMI.'),
                ('And I Wonder', 1992, 'Aus „So Long Celeste“.'), ('Today', 1992, 'Promo.'), ('One Step Behind You', 1993, 'Cover (Original: Furniture).'),
                ('Danger in Your Paradise', 1996, 'Aus „United“.'), ('Feathers and Tar', 1996, 'Promo.')]:
    e = {'titel': t, 'jahr': j, 'hinweis': h, 'apple_music_suchlink': apple(t, 'Marian Gold'), 'youtube': {'offiziell_url': None, 'suchlink': yt_suche(t, 'Marian Gold')},
         'songtext_link': songtext(t, 'Marian Gold'), 'quellen': [WP_GOLD_DE]}
    if j == 1986: e['chart_de'] = 24; e['quellen'] = [wp('de', 'Tschernobyl (Das letzte Signal)'), WP_GOLD_DE]; e['apple_music_suchlink'] = apple(t, 'Wolf Maahn')
    G['singles'].append(e)
speichere('teil-gold-solo.json', G)
print(len(R), 'Remixe;', len(G['alben']), 'Gold-Alben,', len(G['singles']), 'Gold-Singles')
