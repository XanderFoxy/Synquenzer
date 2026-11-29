import re, unicodedata
# tabellen.py: Länder-/Genre-Übersetzungen (aus steckbriefe-bau/s4_baue.py übernommen, für ab 2000 ergänzt)
LAND = {'United States': 'USA', 'U.S.': 'USA', 'US': 'USA', 'U.S': 'USA', 'USA': 'USA', 'United Kingdom': 'Großbritannien', 'UK': 'Großbritannien',
        'England': 'England', 'Scotland': 'Schottland', 'Wales': 'Wales', 'Northern Ireland': 'Nordirland', 'Ireland': 'Irland',
        'Sweden': 'Schweden', 'Netherlands': 'Niederlande', 'the Netherlands': 'Niederlande', 'Germany': 'Deutschland', 'West Germany': 'Deutschland',
        'France': 'Frankreich', 'Italy': 'Italien', 'Spain': 'Spanien', 'Canada': 'Kanada', 'Australia': 'Australien', 'Belgium': 'Belgien',
        'Austria': 'Österreich', 'Switzerland': 'Schweiz', 'Denmark': 'Dänemark', 'Norway': 'Norwegen', 'Greece': 'Griechenland', 'Egypt': 'Ägypten',
        'Japan': 'Japan', 'Jamaica': 'Jamaika', 'Yugoslavia': 'Jugoslawien', 'Croatia': 'Kroatien', 'South Africa': 'Südafrika',
        'New Zealand': 'Neuseeland', 'Mexico': 'Mexiko', 'Brazil': 'Brasilien', 'Czechoslovakia': 'Tschechoslowakei', 'Hungary': 'Ungarn',
        'Poland': 'Polen', 'Finland': 'Finnland', 'Portugal': 'Portugal', 'Trinidad and Tobago': 'Trinidad und Tobago', 'Serbia': 'Serbien',
        'Kingdom of Yugoslavia': 'Jugoslawien', 'Union of South Africa': 'Südafrika', 'British Jamaica': 'Jamaika', 'Colony of Jamaica': 'Jamaika',
        'Kingdom of Egypt': 'Ägypten', 'British Guiana': 'Britisch-Guayana', 'Guyana': 'Guyana', 'Montserrat': 'Montserrat', 'Grenada': 'Grenada',
        'French Third Republic': 'Frankreich', 'Weimar Republic': 'Deutschland', 'Nazi Germany': 'Deutschland', 'Kingdom of Italy': 'Italien',
        'Kingdom of Greece': 'Griechenland', 'Empire of Japan': 'Japan', 'Second Polish Republic': 'Polen', 'Federal Republic of Germany': 'Deutschland',
        'Allied-occupied Germany': 'Deutschland', 'Irish Free State': 'Irland', 'Socialist Federal Republic of Yugoslavia': 'Jugoslawien',
        'Francoist Spain': 'Spanien', 'Spanish State': 'Spanien', 'Second Spanish Republic': 'Spanien', 'Kingdom of Hungary': 'Ungarn',
        'Czechoslovak Republic': 'Tschechoslowakei', 'British Hong Kong': 'Hongkong', 'British India': 'Indien', 'Mandatory Palestine': 'Palästina (Mandatsgebiet)',
        'Kingdom of Romania': 'Rumänien', 'Romania': 'Rumänien', 'Bulgaria': 'Bulgarien', 'Kingdom of Bulgaria': 'Bulgarien', 'Belgian Congo': 'Belgisch-Kongo',
        'Dominion of Canada': 'Kanada', 'Territory of Hawaii': 'Hawaii', 'Free State of Prussia': 'Preußen', 'Danzig': 'Danzig', 'Free City of Danzig': 'Danzig',
        'British occupation zone in Germany': 'Deutschland (britische Besatzungszone)', 'American occupation zone in Germany': 'Deutschland (amerikanische Besatzungszone)',
        'Kingdom of Serbs, Croats and Slovenes': 'Jugoslawien', 'Kingdom of the Netherlands': 'Niederlande', 'Dutch East Indies': 'Niederländisch-Indien',
        'Austria-Hungary': 'Österreich-Ungarn', 'German Empire': 'Deutsches Reich', 'Soviet Union': 'Sowjetunion', 'Russia': 'Russland',
        'California': 'Kalifornien', 'U.S.A.': 'USA', 'United States of America': 'USA', 'Great Britain': 'Großbritannien',
        'Munich': 'München', 'Cologne': 'Köln', 'Vienna': 'Wien', 'Copenhagen': 'Kopenhagen', 'Rome': 'Rom', 'Milan': 'Mailand', 'Naples': 'Neapel',
        'Athens': 'Athen', 'Brussels': 'Brüssel', 'The Hague': 'Den Haag', 'Zurich': 'Zürich', 'Belgrade': 'Belgrad', 'Warsaw': 'Warschau', 'Prague': 'Prag',
        'Lisbon': 'Lissabon', 'Moscow': 'Moskau', 'Nuremberg': 'Nürnberg', 'Hanover': 'Hannover', 'Lucerne': 'Luzern', 'Geneva': 'Genf', 'Venice': 'Venedig',
        'Florence': 'Florenz', 'Gothenburg': 'Göteborg', 'Bavaria': 'Bayern', 'Lower Saxony': 'Niedersachsen', 'North Rhine-Westphalia': 'Nordrhein-Westfalen',
        'Hesse': 'Hessen', 'Rhineland-Palatinate': 'Rheinland-Pfalz', 'Saxony': 'Sachsen', 'Thuringia': 'Thüringen', 'Styria': 'Steiermark', 'Carinthia': 'Kärnten',
        'Tyrol': 'Tirol', 'Corfu': 'Korfu', 'Crete': 'Kreta', 'Sicily': 'Sizilien', 'Sardinia': 'Sardinien', 'Bucharest': 'Bukarest', 'Alexandria': 'Alexandria',
        'Cairo': 'Kairo', 'Hamburg': 'Hamburg', 'Berlin': 'Berlin', 'Frankfurt': 'Frankfurt am Main', 'Antwerp': 'Antwerpen', 'Flanders': 'Flandern',
        'Wallonia': 'Wallonien', 'Catalonia': 'Katalonien', 'Andalusia': 'Andalusien', 'Lombardy': 'Lombardei', 'Tuscany': 'Toskana', 'Piedmont': 'Piemont',
        'Bohemia': 'Böhmen', 'Silesia': 'Schlesien', 'Prussia': 'Preußen', 'East Prussia': 'Ostpreußen', 'Pomerania': 'Pommern', 'Szczecin': 'Stettin',
        'Gdańsk': 'Danzig', 'Wrocław': 'Breslau', 'Zagreb': 'Zagreb', 'Ljubljana': 'Ljubljana', 'Strasbourg': 'Straßburg', 'Brittany': 'Bretagne', 'Normandy': 'Normandie',
        'Cuba': 'Kuba', 'Argentina': 'Argentinien', 'Puerto Rico': 'Puerto Rico', 'Israel': 'Israel', 'Turkey': 'Türkei', 'India': 'Indien'}

GENRE = {'pop': 'Pop', 'rock': 'Rock', 'pop rock': 'Pop-Rock', 'soft rock': 'Soft Rock', 'hard rock': 'Hard Rock', 'glam rock': 'Glam Rock',
         'disco': 'Disco', 'soul': 'Soul', 'funk': 'Funk', 'r&b': 'Rhythm and Blues', 'rhythm and blues': 'Rhythm and Blues', 'country': 'Country',
         'folk': 'Folk', 'folk rock': 'Folk-Rock', 'schlager': 'Schlager', 'europop': 'Europop', 'euro disco': 'Eurodisco', 'eurodisco': 'Eurodisco',
         'rock and roll': 'Rock ’n’ Roll', "rock 'n' roll": 'Rock ’n’ Roll', 'rockabilly': 'Rockabilly', 'doo-wop': 'Doo-Wop', 'easy listening': 'Easy Listening',
         'jazz': 'Jazz', 'traditional pop': 'Traditional Pop', 'psychedelic rock': 'Psychedelic Rock', 'blues rock': 'Blues-Rock', 'blues': 'Blues',
         'heavy metal': 'Heavy Metal', 'progressive rock': 'Progressive Rock', 'bubblegum pop': 'Bubblegum-Pop', 'bubblegum': 'Bubblegum-Pop',
         'beat': 'Beat', 'beat music': 'Beat', 'merseybeat': 'Merseybeat', 'chanson': 'Chanson', 'gospel': 'Gospel', 'reggae': 'Reggae', 'ska': 'Ska',
         'new wave': 'New Wave', 'punk rock': 'Punk', 'power pop': 'Power Pop', 'garage rock': 'Garage Rock', 'surf rock': 'Surf-Rock', 'surf music': 'Surf-Rock',
         'baroque pop': 'Barock-Pop', 'sunshine pop': 'Sunshine Pop', 'electronic': 'Elektronische Musik', 'electronic music': 'Elektronische Musik',
         'synth-pop': 'Synthpop', 'synthpop': 'Synthpop', 'instrumental': 'Instrumental', 'film score': 'Filmmusik', 'adult contemporary': 'Adult Contemporary',
         'teen pop': 'Teen-Pop', 'novelty': 'Novelty-Song', "children's music": 'Kindermusik', 'philadelphia soul': 'Philly Soul', 'blue-eyed soul': 'Blue-Eyed Soul',
         'vocal': 'Vocal', 'big band': 'Big Band', 'latin': 'Latin', 'latin pop': 'Latin Pop', 'vocal jazz': 'Vocal Jazz', 'swing': 'Swing',
         'country pop': 'Country-Pop', 'country rock': 'Country-Rock', 'outlaw country': 'Outlaw Country', 'nashville sound': 'Nashville Sound',
         'southern rock': 'Southern Rock', 'boogie rock': 'Boogie Rock', 'jazz-funk': 'Jazz-Funk', 'post-disco': 'Post-Disco', 'dance': 'Dance',
         'dance-pop': 'Dance-Pop', 'motown': 'Motown', 'northern soul': 'Northern Soul', 'psychedelic soul': 'Psychedelic Soul', 'psychedelic pop': 'Psychedelic Pop',
         'art rock': 'Art Rock', 'blues-rock': 'Blues-Rock', 'acid rock': 'Acid Rock', 'garage punk': 'Garage Punk', 'proto-punk': 'Proto-Punk',
         'chamber pop': 'Kammerpop', 'singer-songwriter': 'Singer-Songwriter', 'yacht rock': 'Yacht Rock', 'arena rock': 'Arena Rock', 'symphonic rock': 'Symphonic Rock',
         'pop music': 'Pop', 'rock music': 'Rock', 'soul music': 'Soul', 'funk rock': 'Funk Rock', 'roots rock': 'Roots Rock', 'swamp rock': 'Swamp Rock',
         'mod': 'Mod', 'british rhythm and blues': 'British Rhythm and Blues', 'freakbeat': 'Freakbeat', 'chicano rock': 'Chicano Rock',
         'tejano': 'Tejano', 'tex-mex': 'Tex-Mex', 'cajun': 'Cajun', 'ska punk': 'Ska-Punk', 'rocksteady': 'Rocksteady', 'calypso': 'Calypso',
         'exotica': 'Exotica', 'lounge': 'Lounge', 'orchestral': 'Orchestermusik', 'orchestral pop': 'Orchester-Pop', 'classical': 'Klassik', 'opera': 'Oper',
         'operetta': 'Operette', 'musical theatre': 'Musical', 'show tunes': 'Musical', 'cabaret': 'Kabarett', 'comedy': 'Comedy', 'yé-yé': 'Yéyé',
         'french pop': 'französischer Pop', 'italo disco': 'Italo Disco', 'hi-nrg': 'Hi-NRG', 'boogie': 'Boogie', 'smooth soul': 'Smooth Soul',
         'quiet storm': 'Quiet Storm', 'jazz fusion': 'Jazz Fusion', 'smooth jazz': 'Smooth Jazz', 'gospel music': 'Gospel', 'r&b music': 'Rhythm and Blues',
         'contemporary r&b': 'Contemporary R&B', 'christmas music': 'Weihnachtsmusik', 'flamenco': 'Flamenco', 'rumba': 'Rumba', 'rumba catalana': 'Rumba Catalana',
         'ranchera': 'Ranchera', 'canzone': 'Canzone', 'italian pop': 'italienischer Pop', 'enka': 'Enka', 'kayōkyoku': 'Kayōkyoku', 'tango': 'Tango',
         'sophisti-pop': 'Sophisti-Pop', 'shock rock': 'Shock Rock', 'glam metal': 'Glam Metal', 'electropop': 'Electropop', 'new romantic': 'New Romantic',
         'space disco': 'Space Disco', 'electronica': 'Electronica', 'deutschrock': 'Deutschrock', 'volkstümliche musik': 'Volkstümliche Musik',
         'blue-eyed soul music': 'Blue-Eyed Soul', 'chicago soul': 'Chicago Soul', 'southern soul': 'Southern Soul', 'deep soul': 'Deep Soul',
         'brill building': 'Brill-Building-Pop', 'girl group': 'Girlgroup-Pop', 'vocal group': 'Vokalgruppe', 'pop-rock': 'Pop-Rock', 'pop soul': 'Pop-Soul',
         'rock & roll': 'Rock ’n’ Roll', 'disco-funk': 'Disco-Funk', 'nu-disco': 'Nu-Disco', 'dance music': 'Dance', 'hip hop': 'Hip-Hop', 'rap': 'Rap',
         'hip-hop': 'Hip-Hop', 'gospel soul': 'Gospel', 'ballad': 'Ballade', 'schlager music': 'Schlager', 'neue deutsche welle': 'Neue Deutsche Welle'}

def genre_de(g):
    g = g.strip().strip('.').replace('Rhythm-and-Blues', 'Rhythm and Blues')
    if not g: return None
    k = g.lower()
    k = {'popmusik': 'pop', 'rockmusik': 'rock', 'schlagermusik': 'schlager', 'folk-pop': 'folk pop', 'soulmusik': 'soul', 'beatmusik': 'beat',
         'discomusik': 'disco', 'countrymusik': 'country', 'rock ’n’ roll': "rock 'n' roll"}.get(k, k)
    if k == 'folk pop': return 'Folk-Pop'
    if k in GENRE: return GENRE[k]
    return g[0].upper() + g[1:]

def liste(s):
    s = re.sub(r'\[\d+\]', '', s or '')
    s = re.sub(r'(?i)rock (and|&|’n’|\'n\'|n) roll', 'Rock ’n’ Roll', s); s = re.sub(r'(?i)rhythm (and|&) blues', 'Rhythm and Blues', s)
    s = s.replace('Rhythm and Blues', 'Rhythm-and-Blues')
    teile = re.split(r'\s*(?:/|,|;|·|•|\||\n| and | und )\s*', s)
    return [t.strip() for t in teile if t.strip() and len(t.strip()) < 40]

def land_de(s):
    if not s: return s
    if ' / ' in s: return ' / '.join(land_de(t) for t in s.split(' / '))
    teile = [t.strip() for t in re.split(r',\s*', s)]
    teile = [LAND.get(t, t) for t in teile]
    # "Detroit, Michigan, USA" bleibt; doppelte Länderangaben weg
    out = []
    for t in teile:
        if t and t not in out: out.append(t)
    return ', '.join(out)

def land_schoen(h):
    if not h: return h
    h = h.replace('Vereinigte Staaten von Amerika', 'USA').replace('Vereinigte Staaten', 'USA')
    h = re.sub(r'\b(England|Schottland|Wales|Nordirland), (Vereinigtes Königreich|Großbritannien|UK)\b', r'\1', h)
    h = h.replace('Vereinigtes Königreich', 'Großbritannien')
    return h

def jahr(s):
    m = re.search(r'(1[89]\d\d|20[0-2]\d)', s or '')
    return int(m.group(1)) if m else None


GENRE.update({'trap': 'Trap', 'gangsta rap': 'Gangsta-Rap', 'german hip hop': 'Deutschrap', 'deutschrap': 'Deutschrap', 'cloud rap': 'Cloud Rap',
  'emo rap': 'Emo-Rap', 'drill': 'Drill', 'uk drill': 'UK Drill', 'pop rap': 'Pop-Rap', 'hip hop music': 'Hip-Hop', 'southern hip hop': 'Southern Hip-Hop',
  'west coast hip hop': 'West-Coast-Hip-Hop', 'east coast hip hop': 'East-Coast-Hip-Hop', 'crunk': 'Crunk', 'dirty south': 'Dirty South', 'alternative hip hop': 'Alternative Hip-Hop',
  'conscious hip hop': 'Conscious Hip-Hop', 'hardcore hip hop': 'Hardcore-Hip-Hop', 'horrorcore': 'Horrorcore', 'mumble rap': 'Mumble Rap', 'melodic rap': 'Melodic Rap',
  'edm': 'EDM', 'electronic dance music': 'EDM', 'house': 'House', 'house music': 'House', 'electro house': 'Electro House', 'progressive house': 'Progressive House',
  'deep house': 'Deep House', 'tropical house': 'Tropical House', 'big room house': 'Big Room House', 'future bass': 'Future Bass', 'dubstep': 'Dubstep',
  'trance': 'Trance', 'progressive trance': 'Progressive Trance', 'eurodance': 'Eurodance', 'euro house': 'Euro House', 'techno': 'Techno', 'hardstyle': 'Hardstyle',
  'drum and bass': 'Drum and Bass', 'trap music': 'Trap', 'moombahton': 'Moombahton', 'electro': 'Electro', 'electroclash': 'Electroclash', 'french house': 'French House',
  'nu-disco': 'Nu-Disco', 'nu disco': 'Nu-Disco', 'dance-punk': 'Dance-Punk', 'big beat': 'Big Beat', 'uk garage': 'UK Garage', 'baltimore club': 'Baltimore Club',
  'dancehall': 'Dancehall', 'reggaeton': 'Reggaeton', 'latin trap': 'Latin Trap', 'bachata': 'Bachata', 'merengue': 'Merengue', 'sertanejo': 'Sertanejo', 'cumbia': 'Cumbia',
  'k-pop': 'K-Pop', 'j-pop': 'J-Pop', 'afrobeats': 'Afrobeats', 'afro-fusion': 'Afro-Fusion', 'afropop': 'Afropop', 'amapiano': 'Amapiano', 'afroswing': 'Afroswing',
  'indie pop': 'Indie-Pop', 'indie rock': 'Indie-Rock', 'indie folk': 'Indie-Folk', 'indie': 'Indie', 'alternative rock': 'Alternative Rock', 'alternative': 'Alternative',
  'alternative pop': 'Alternative Pop', 'alternative metal': 'Alternative Metal', 'alternative r&b': 'Alternative R&B', 'post-grunge': 'Post-Grunge', 'grunge': 'Grunge',
  'nu metal': 'Nu Metal', 'rap rock': 'Rap-Rock', 'rap metal': 'Rap-Metal', 'pop punk': 'Pop-Punk', 'punk': 'Punk', 'emo': 'Emo', 'emo pop': 'Emo-Pop',
  'post-punk revival': 'Post-Punk-Revival', 'garage rock revival': 'Garage-Rock-Revival', 'britpop': 'Britpop', 'gothic rock': 'Gothic Rock', 'gothic metal': 'Gothic Metal',
  'love metal': 'Love Metal', 'neue deutsche härte': 'Neue Deutsche Härte', 'industrial metal': 'Industrial Metal', 'industrial rock': 'Industrial Rock', 'thrash metal': 'Thrash Metal',
  'metal': 'Metal', 'symphonic metal': 'Symphonic Metal', 'glam rock': 'Glam Rock', 'stadium rock': 'Stadionrock', 'neo soul': 'Neo-Soul', 'neo-soul': 'Neo-Soul',
  'hip hop soul': 'Hip-Hop-Soul', 'urban pop': 'Urban Pop', 'electropop': 'Electropop', 'electro-pop': 'Electropop', 'synthwave': 'Synthwave', 'dark pop': 'Dark Pop',
  'bedroom pop': 'Bedroom-Pop', 'art pop': 'Art-Pop', 'dream pop': 'Dream-Pop', 'hyperpop': 'Hyperpop', 'bubblegum pop': 'Bubblegum-Pop', 'power pop': 'Power Pop',
  'country pop': 'Country-Pop', 'bro-country': 'Bro-Country', 'country rap': 'Country-Rap', 'country rock': 'Country-Rock', 'americana': 'Americana', 'bluegrass': 'Bluegrass',
  'folk pop': 'Folk-Pop', 'folk-pop': 'Folk-Pop', 'acoustic': 'Akustik', 'soft rock': 'Soft Rock', 'piano rock': 'Piano Rock', 'pop soul': 'Pop-Soul', 'blue-eyed soul': 'Blue-Eyed Soul',
  'deutschpop': 'Deutschpop', 'german pop': 'Deutschpop', 'schlager': 'Schlager', 'pop-schlager': 'Pop-Schlager', 'volksmusik': 'Volksmusik', 'neue volksmusik': 'Neue Volksmusik',
  'ballermann': 'Ballermann-Party-Schlager', 'party-schlager': 'Party-Schlager', 'après-ski': 'Après-Ski-Hit', 'comedy': 'Comedy', 'comedy music': 'Comedy', 'parody': 'Parodie',
  'christmas': 'Weihnachtsmusik', 'soundtrack': 'Filmmusik', 'musical theatre': 'Musical', 'chanson': 'Chanson', 'arabic pop': 'Arabischer Pop', 'turkish pop': 'Türkischer Pop',
  'italo dance': 'Italo Dance', 'italo house': 'Italo House', 'latin house': 'Latin House', 'chillout': 'Chillout', 'downtempo': 'Downtempo', 'trip hop': 'Trip-Hop',
  'r&b': 'R&B', 'contemporary r&b': 'Contemporary R&B', 'rhythm and blues': 'R&B', 'soul': 'Soul', 'funk': 'Funk', 'pop-rap': 'Pop-Rap', 'hip-hop': 'Hip-Hop', 'hip hop': 'Hip-Hop',
  'rap': 'Rap', 'deutschrock': 'Deutschrock', 'pop rock': 'Pop-Rock', 'pop-rock': 'Pop-Rock', 'teen pop': 'Teen-Pop', 'dance-pop': 'Dance-Pop', 'dance pop': 'Dance-Pop',
  'electronic': 'Elektronische Musik', 'electronica': 'Electronica', 'synth-pop': 'Synthpop', 'synthpop': 'Synthpop', 'new wave': 'New Wave', 'hard rock': 'Hard Rock',
  'heavy metal': 'Heavy Metal', 'progressive rock': 'Progressive Rock', 'psychedelic pop': 'Psychedelic Pop', 'neo-psychedelia': 'Neo-Psychedelia', 'psychedelic rock': 'Psychedelic Rock',
  'reggae': 'Reggae', 'reggae fusion': 'Reggae-Fusion', 'ska': 'Ska', 'world music': 'Weltmusik', 'latin pop': 'Latin Pop', 'flamenco pop': 'Flamenco-Pop', 'pop': 'Pop', 'rock': 'Rock',
  'disco': 'Disco', 'dance': 'Dance', 'dance music': 'Dance', 'gospel': 'Gospel', 'jazz': 'Jazz', 'blues': 'Blues', 'country': 'Country', 'folk': 'Folk', 'singer-songwriter': 'Singer-Songwriter',
  'hip house': 'Hip House', 'jersey club': 'Jersey Club', 'phonk': 'Phonk', 'ambient': 'Ambient', 'classical crossover': 'Klassik-Crossover', 'opera': 'Oper', 'video game music': 'Videospielmusik'})
