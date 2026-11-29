# Weltküche – führt die Recherche zusammen und schreibt die App-Daten.
#
#   python3 skripte/bau_app.py
#
# Liest alle daten/*.json (Rohrecherche je Region), löst Dubletten auf (ein Land nur einmal,
# jedes Gericht nur bei einem Land), ordnet jedem Gericht ein gezeichnetes Symbol zu und schreibt:
#   daten/app/index.json        – klein: Länder, Gerichtnamen, Kurztext, Symbol (für Start, Suche, Filter, Zufall)
#   daten/app/k-<kontinent>.json – die ganzen Gerichte eines Kontinents (erst beim Öffnen geladen)
# Danach trägt es Version (Fassung + Prüfsumme) und Dateiliste in sw.js ein.
# Neue Fassung: FASSUNG unten hochzählen.
import glob
import hashlib
import json
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ergaenzen  # noqa: E402  (Fassung 7: Referenzgerichte, neue Gerichte, Korrekturen aus daten/neu/)

FASSUNG = 7
STAND = '29.11.2026'

WURZEL = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ROH = os.path.join(WURZEL, 'daten')
APP = os.path.join(ROH, 'app')

KONTINENTE = [  # id, Anzeige, Feldwert in der Recherche
    ('europa', 'Europa', 'Europa'),
    ('asien', 'Asien', 'Asien'),
    ('afrika', 'Afrika', 'Afrika'),
    ('nordamerika', 'Nord- & Mittelamerika', 'Nordamerika'),
    ('suedamerika', 'Südamerika', 'Südamerika'),
    ('ozeanien', 'Ozeanien', 'Ozeanien'),
]
K_ID = {feld: kid for kid, _, feld in KONTINENTE}

# Länder, die auf zwei Kontinenten liegen oder dort meist mitgezählt werden: erscheinen in beiden Filtern.
AUCH = {'TR': ['europa'], 'GE': ['europa'], 'AM': ['europa'], 'AZ': ['europa'], 'CY': ['asien'],
        'RU': ['asien']}

PFLICHT = ['name', 'original', 'kurz', 'herkunft', 'urrezept', 'heute', 'echt_tipps', 'beruehmte_versionen',
           'zutaten', 'portionen', 'schritte', 'zeit_min', 'schwierigkeit', 'quellen']


def falten(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    for a, b in (('ß', 'ss'), ('ø', 'o'), ('æ', 'ae'), ('œ', 'oe'), ('đ', 'd'), ('ł', 'l'), ('ı', 'i'), ('ð', 'd'),
                 ('þ', 'th'), ('’', "'"), ('ʼ', "'"), ('ʻ', "'")):
        s = s.replace(a, b)
    return s


def slug(s, n=26):
    s = re.sub(r'[^a-z0-9]+', '-', falten(s)).strip('-')
    return s[:n].rstrip('-')


def gericht_slug(g):
    """Adress-Teil eines Gerichts aus dem Originalnamen. Steht der in einer Schrift ohne lateinische Buchstaben
    (z. B. Äthiopisch „እንጀራ (Injera)“), wird die Umschrift in der Klammer genommen, sonst der deutsche Name –
    vorher entstanden Adressen wie „et-“ oder „et--3“. Bestehende Adressen ändern sich dadurch nicht."""
    s = slug(re.split(r'[(/]', g['original'])[0])
    if not s:
        m = re.search(r'\(([^)]*)\)', g['original'])
        if m:
            s = slug(re.split(r'[,;]', m.group(1))[0])
    return s or slug(g['name'])


def schluessel(g):
    """Vergleichsschlüssel für dasselbe Gericht in zwei Dateien: erstes Wort des Originalnamens."""
    o = re.split(r'[\s(/,]', falten(g['original']).strip())[0]
    return ALIAS.get(o, o)


ALIAS = {'dalmatinska': 'pasticada'}  # Kroatien: „Dalmatinska pašticada“ und „Pašticada“ sind dasselbe


def punkte(g):
    return (len(g['herkunft']) + len(g['urrezept']) + len(g['heute']) + 150 * len(g['quellen'])
            + 150 * len(g['beruehmte_versionen']) + 25 * len(g['schritte']))


def vereinen(a, b):
    """Zwei Fassungen desselben Gerichts: die ausführlichere nehmen, Quellen und berühmte Versionen ergänzen."""
    gut, rest = (a, b) if punkte(a) >= punkte(b) else (b, a)
    g = json.loads(json.dumps(gut))
    # Name: lieber die Form „Originalname (deutsche Erklärung)“, wenn eine der beiden Fassungen sie hat
    for kandidat in (gut['name'], rest['name']):
        if re.match(r'^[^(]+\(.+\)$', kandidat) and falten(kandidat).startswith(schluessel(gut)):
            g['name'] = kandidat
            break
    urls = {q['url'].rstrip('/') for q in g['quellen']}
    for q in rest['quellen']:
        if q['url'].rstrip('/') not in urls:
            g['quellen'].append(q)
            urls.add(q['url'].rstrip('/'))
    wer = {falten(v['wer'])[:8] for v in g['beruehmte_versionen']}
    for v in rest['beruehmte_versionen']:
        if falten(v['wer'])[:8] not in wer:
            g['beruehmte_versionen'].append(v)
            wer.add(falten(v['wer'])[:8])
    return g


# ---------- Symbole: welches gezeichnete Bild passt zum Gericht ----------
REGELN = [
    ('gebaeck', r'schichtkuchen|baniza|banitsa|gibanica|strukli|pastete|meat pie|\bpie\b|pastel de choclo|burek|borek|salten'),
    ('teigtasche', r'teigtasche|pierogi|pelmeni|\bmomo\b|buuz|jiaozi|chinkali|khinkali|ashak|empanada|pastizzi|pastilla|bastila|\bbrik\b|barbagiuan|piroggen|karjalanpiirakka|nacatamal|tamal|zeppeline|cepelinai|klosse|kloße'),
    ('nudeln', r'nudel|spaghetti|pad thai|phat thai|noodle|halusky|nocken|knopfle|spatzle|balaleet|naengmyeon|raengmyon|ramen|\bpho\b|mohinga|ashlyan'),
    ('suppe', r'suppe|soup|bruhe|borschtsch|borshch|schtschi|shchi|garudhiya|encebollado|fanesca|ajiaco|sancocho|callaloo|tom yum|tom yam|sharba|erwtensoep|kak.ik|kjotsupa|dograma|pepesup|fah-fah|nkwan|caldo|joumou|demok'),
    ('suess', r'kuchen|torte|pudding|baklava|halwa|luqaim|kleicha|kekse|nata\b|pavlova|lamington|potica|nussrolle|dattelreis|milchreis|kiribath|\btorta\b|\btarta\b|teigballchen|susse'),
    ('reis', r'\breis|rice|paella|biryani|\bplov|palov|palau|palaw|pilaw|jollof|kabsa|machboos|machbus|mandi\b|\bnasi\b|gallo pinto|moros|waakye|koshari|kushari|maqluba|madrouba|madruba|muhammar|bandera|pelau|skoudehkaris|chelow|mutabbaq|bibimbap|couscous|seksu|fonio|attieke|casado'),
    ('auflauf', r'auflauf|moussaka|mousakas|bobotie|tave kosi|joghurtkruste|uberbacken|ofengericht|tontopf|tonpfanne|tavce|lasagne|gratin|kleftiko|\bpom\b'),
    ('ei', r'omelett|tortilla de patatas|kartoffeltortilla|shakshuka|chakchouka|\beier\b|chipsi mayai'),
    ('fladen', r'pizza|chatschapuri|khachapuri|lavasch|lavash|arepa|pupusa|baleada|taco|dosa|kisra|injera|canjeero|laxoox|pfannkuchen|fladen|dholl puri|\broti\b|chapati|cou-cou'),
    ('brot', r'burger|banh mi|sandwich|chivito|smorrebrod|bunny chow|doubles|sabich|falafel|\bbrot\b|baguette|qurutob|tharid|chipa'),
    ('wurst', r'wurst|sausage|saucisse|klobasa'),
    ('fisch', r'fisch|fish|ceviche|cebiche|kokoda|ilish|hilsa|barsch|karpfen|bacalhau|muschel|moules|krabbe|crab|garnele|goong|kung\b|languste|oktopus|zourit|conch|meeresschnecke|caracol|sushi|saltfish|jackfisch|amok|masgouf|masguf|mukeke|chambo|thieb|ceebu|kajaik|mas huni'),
    ('grill', r'grill|gegrillt|spies|kebab|kabob|cevapi|pljeskavica|\bmici\b|souvlaki|asado|nyama choma|kapana|mishkaki|jerk|suya|shuwa|mechoui|seswaa|kuurdak|khorkhog|erdofen|hangi|mumu|kilishi|suqaar|griot|griyo|al pastor'),
    ('kaese', r'fondue|kase|halloumi|datshi|poutine|raclette|kajmak|kacamak|brimsen|bryndz'),
    ('blatt', r'blatter|blatt|maniok|taro|palusami|laplap|dolma|weinbl|sarmale|krautwickel|lu pulu|luwombo|bananenbl|maboke|pondu|matapa|ifisashi|\bkoko\b|gboma|cassava leaf|plasas|ndole|gnetum|romazava|calulu'),
    ('salat', r'salat|salad|taboul|larb|\blap\b|kimchi|gimchi|lahpet|schopska|shopska|ajvar|ratatouille|gemuse|ema datshi|tavce'),
    ('brei', r'brei|mamaliga|sadza|fufu|ugali|nsima|\bto\b|ambuyat|fungee|harissa|harisa|motoho|sidvudvu|polenta|jareesh|jarish|harees|bazin|bazeen|matooke|mangu|stamppot|stampf|puree|colcannon|ribel|tô|madrouba|kenkey|ful\b|fekei|poi\b'),
    ('fleisch', r'braten|schnitzel|\bente\b|hahnchen|huhn|\blamm|rind|schwein|fleisch|steak|adobo|rendang|kibbeh|kottbullar|beschbarmak|besbarmaq|mansaf|pasticada|svickova|kitfo|roast|nihari|chicken|galinha|poulet|yassa'),
    ('eintopf', r'eintopf|stew|schmor|gulasch|gulyas|tajine|tagine|topf|ragout|curry|mole|pepian|pepperpot|muamba|\bwat\b|zigni|shiro|bohnen|linsen|\bdal\b|chili|bigos|farikal|cachupa|domoda|mafe|maafe|daraba|agatogo|githeri|ibiharage|kedjenou|oil down|feijoada|moqueca|locro|pot-au-feu|stoofvlees|carbonade|sauerkraut|mulgikapsad|erbsen|ropa vieja|ghormeh|saltah|salta\b|stuffat|trinxat|judd'),
]
# Wo die Regeln danebenliegen würden: von Hand gesetzt (nach Durchsicht der Liste).
SYMBOL_FEST = {
    'Chili-Krabbe (Krabbe in scharf-süßer Tomatensauce)': 'fisch',
    'Chapli Kebab (paschtunische Hackfleischfladen)': 'grill',
    'Feijoada (schwarzer Bohneneintopf mit Schweinefleisch)': 'eintopf',
    'Pepperpot (Fleischeintopf mit Cassareep)': 'eintopf',
    'Irish Stew (irischer Lammeintopf)': 'eintopf',
    'Ghormeh Sabzi (Kräutereintopf mit Lamm)': 'eintopf',
    'Nihari (Gewürzeintopf mit Rinderhaxe)': 'eintopf',
    'Sonntagsbraten mit Yorkshire Pudding': 'fleisch',
    'Fish and Chips (Backfisch mit Pommes)': 'fisch',
    'Karelische Piroggen': 'teigtasche',
    'Schwedische Fleischbällchen': 'fleisch',
    'Gebratener Schweinebauch mit Petersiliensauce': 'fleisch',
    'Smørrebrød (belegtes Roggenbrot)': 'brot',
    'Kimchi (fermentierter Chinakohl)': 'salat',
    'Ajvar': 'salat',
    'Ratatouille': 'salat',
    'Rösti': 'fladen',
    'Draniki (Kartoffelpuffer)': 'fladen',
    'Kokoda (roher Fisch in Limette und Kokosmilch)': 'fisch',
    'Mas Huni (Thunfisch-Kokos-Frühstück)': 'fisch',
    'Muscheln mit Pommes frites': 'fisch',
    'Stockfisch nach Brás-Art': 'fisch',
    'Gebrannter Käsekuchen nach Art der Bar La Viña': 'suess',
    'Halloumi': 'kaese',
    'Käsefondue': 'kaese',
    'Ema Datshi (Chili-Käse-Eintopf)': 'kaese',
    'Poutine (Pommes mit Käsebruch und Bratensoße)': 'kaese',
    'Chili con Carne (Texas-Chili)': 'eintopf',
    'Mole poblano (Truthahn in Chili-Schokoladen-Soße)': 'eintopf',
    'Hamburger': 'brot',
    'Biryani': 'reis',
    'Sushi (Nigiri und Maki)': 'fisch',
    'Peking-Ente (knusprig gebratene Ente mit Pfannkuchen)': 'fleisch',
    'Lavasch (Fladenbrot)': 'fladen',
    'Muhammar (süßer Dattelreis mit Fisch)': 'reis',
    'Kiribath (Kokos-Milchreis)': 'reis',
    'Shuwa (Lamm aus der Erdgrube)': 'grill',
    'Méchoui': 'grill',
    'Im Ganzen gegartes Lamm': 'grill',
    'Kuru fasulye (weißer Bohneneintopf)': 'eintopf',
    'Ful Medames (geschmorte Ackerbohnen)': 'eintopf',
    'Graue Erbsen mit Speck': 'eintopf',
    'Mulgi-Sauerkraut mit Schweinefleisch und Graupen': 'eintopf',
    'Brimsennocken (Halušky mit Schafskäse)': 'nudeln',
    'Käsknöpfle': 'nudeln',
    'Käsknöpfle (Käsespätzle)': 'nudeln',
    'Ribel': 'brei',
    'Kačamak (Maisbrei mit Kartoffeln und Kajmak)': 'brei',
    'Maisbrei mit Kartoffeln und Kajmak': 'brei',
    'Harissa (Weizen-Fleisch-Brei)': 'brei',
    'Fekei (gedämpfter Pulaka-Kokos-Pudding)': 'brei',
    'Poi (Taro-Kokos-Pudding)': 'brei',
    'Babai-Kokos-Pudding (Riesensumpftaro mit Kokos und Kokosblütensirup)': 'brei',
    'Sadza ne nyama': 'brei',
    'Maisbrei mit Rindfleisch-Schmortopf': 'brei',
    'Fufu mit scharfer Tomatensuppe': 'brei',
    'Hirsebrei mit Okra-Sauce': 'brei',
    'Rote Maispaste mit Huhn': 'brei',
    'Kisra mit Okra-Eintopf': 'fladen',
    'Bazin (Gerstenteig mit Lamm-Eintopf)': 'brei',
    'Ambuyat (Sagostärke-Brei mit scharfen Dips)': 'brei',
    'Cou-Cou mit Fliegendem Fisch': 'brei',
    'Fungee und Pepperpot (Maisklöße mit Gemüse-Fleisch-Eintopf)': 'brei',
    'Geröstete Brotfrucht mit gebratenem Jackfisch': 'fisch',
    'Gestampfte Brotfrucht mit Kokosmilch': 'brei',
    'Oil Down (Brotfrucht-Kokos-Eintopf)': 'eintopf',
    'Chukuchuk (Reisbällchen in Kokosraspeln)': 'reis',
    'Pom (Ofengericht aus Tayer-Wurzel und Huhn)': 'auflauf',
    'Lū pulu (Corned Beef in Taroblättern mit Kokoscreme)': 'blatt',
    'Palusami (Kokoscreme in Taroblättern)': 'blatt',
    'Laplap (Wurzelgemüse-Kuchen mit Kokoscreme)': 'blatt',
    'Demok (Taroblätter-Kokos-Suppe mit Krabben)': 'suppe',
    'Callaloo-Suppe (Blattgemüse-Kokos-Suppe)': 'suppe',
    'Hāngī (im Erdofen gegartes Festessen der Māori)': 'grill',
    'Mumu (Schwein und Gemüse aus dem Erdofen)': 'grill',
    'Salteña (saftige Teigtasche)': 'teigtasche',
    'Empanada de pino (gebackene Teigtasche mit Rindfleisch)': 'teigtasche',
    'Chipa (Käse-Maniok-Kringel)': 'brot',
    'Sopa paraguaya (feste „Suppe“ aus Mais und Käse)': 'auflauf',
    'Pastel de choclo (Maisauflauf mit Fleischfüllung)': 'auflauf',
    'Bandeja paisa (Platte aus der Region Antioquia)': 'fleisch',
    'Asado (argentinisches Grillfest)': 'grill',
    'Chivito (Steak-Sandwich mit allem)': 'brot',
    'Pabellón criollo (Reis, gezupftes Rindfleisch, schwarze Bohnen)': 'reis',
    'Arepa reina pepiada (Maisfladen mit Hühner-Avocado-Füllung)': 'fladen',
    'Casado (Costa Ricas Mittagsteller)': 'reis',
    'La Bandera (Reis, Bohnen und Schmorhähnchen)': 'reis',
    'Mangú (Kochbananenpüree mit roten Zwiebeln)': 'brei',
    'Vigorón (Maniok mit Schweineschwarte und Krautsalat)': 'salat',
    'Ackee mit Salzfisch': 'fisch',
    'Salzfisch mit Kochbananen, Kokosklößen und Brotfrucht': 'fisch',
    'Green Fig and Saltfish (grüne Bananen mit Salzfisch)': 'fisch',
    'Cracked Conch mit Peas ’n’ Rice (ausgebackene Meeresschnecke mit Erbsenreis)': 'fisch',
    'Bohnen mit Kochbananen': 'eintopf',
    'Kochbananen in Kokosmilch': 'suess',
    'Kochbananen-Eintopf': 'eintopf',
    'Gedämpfter Kochbananenbrei': 'brei',
    'Kürbis-Maisbrei': 'brei',
    'Gesäuerter Sorghumbrei': 'brei',
    'Gegrillter Tanganjika-Barsch': 'fisch',
    'Maniok-Couscous mit gegrilltem Fisch': 'fisch',
    'Gewürztes Trockenfleisch': 'grill',
    'Gewürztes Rindertatar': 'fleisch',
    'Zerstampftes Rindfleisch': 'fleisch',
    'Pommes-Omelett': 'ei',
    'Curry im ausgehöhlten Brot': 'brot',
    'Gefülltes Erbsen-Fladenbrot': 'fladen',
    'Kreolische Tomatensauce mit Wurst': 'wurst',
    'Somalischer Sauerteig-Pfannkuchen': 'fladen',
    'Somalisches Pfannenfleisch': 'fleisch',
    'Fonio mit Rindfleisch-Okra-Sauce': 'reis',
    'Gewürzreis mit Lamm': 'reis',
    'Languste in Vanille-Kokos-Sauce': 'fisch',
    'Oktopus-Kokos-Curry': 'fisch',
    'Räucherfisch in Wildmangokern-Sauce': 'fisch',
    'Palmnuss-Eintopf mit Fisch': 'eintopf',
    'Fisch-Kräuter-Eintopf': 'fisch',
    'Fisch im Blattpäckchen': 'blatt',
    'Nil-Fischeintopf': 'fisch',
    'Im Bananenblatt gedämpftes Huhn': 'blatt',
    'Blattgemüse in Erdnusssauce': 'blatt',
    'Gnetum-Blätter in Erdnusssauce': 'blatt',
    'Bitterblatt-Erdnuss-Eintopf': 'blatt',
    'Gebratener Malawisee-Buntbarsch': 'fisch',
    'Senegalesischer Fischreis': 'reis',
    'Shorshe Ilish (Hilsa in Senfsauce)': 'fisch',
    'Garudhiya (Thunfischbrühe)': 'suppe',
    'Reis und Curry': 'reis',
    'Masgouf (am Feuer gegarter Karpfen)': 'fisch',
    'Mutabbaq Samak (Fisch auf Gewürzreis)': 'reis',
    'Safranreis mit Hackfleischspießen': 'grill',
    'Kibbeh (Bulgur-Fleisch-Klöße)': 'fleisch',
    'Hummus': 'salat',
    'Taboulé (Petersiliensalat)': 'salat',
    'Falafel': 'brot',
    'Brik mit Ei': 'teigtasche',
    'Dolma (gefüllte Weinblätter)': 'blatt',
    'Sarmale (Krautwickel)': 'blatt',
    'Tavë kosi (Lamm mit Joghurt überbacken)': 'auflauf',
    'Lamm mit Joghurtkruste': 'auflauf',
    'Paprika-Quark-Pfanne aus Tirana': 'auflauf',
    'Gebackene Bohnen im Tontopf': 'auflauf',
    'Tavče gravče (gebackene Bohnen in der Tonpfanne)': 'auflauf',
    'Bosnischer Topf': 'eintopf',
    'Kohl-Kartoffel-Pfanne mit Speck': 'fladen',
    'Geräucherter Schweinehals mit Dicken Bohnen': 'fleisch',
    'Grünkohl-Stampfkartoffeln mit Rauchwurst': 'brei',
    'Drei-Berge-Torte': 'suess',
    'Puddingtörtchen': 'suess',
    'Pastizzi': 'teigtasche',
    'Barbagiuan': 'teigtasche',
    'Neapolitanische Pizza': 'fladen',
    'Spaghetti Carbonara': 'nudeln',
    'Paella aus Valencia': 'reis',
    'Spanische Kartoffeltortilla': 'ei',
    'Pot-au-feu': 'eintopf',
    'Krainer Wurst': 'wurst',
    'Currywurst': 'wurst',
    'Mici (gegrillte Hackfleischröllchen)': 'grill',
    'Schopska-Salat': 'salat',
    'Chatschapuri (Käsebrot)': 'fladen',
    'Batar Da\'an (Mais-Bohnen-Kürbis-Eintopf)': 'eintopf',
    'Adobo (in Essig und Sojasauce geschmortes Huhn und Schwein)': 'eintopf',
    'Rendang (geschmortes Rindfleisch in Kokosmilch)': 'eintopf',
    'Hainan-Hühnerreis (pochiertes Huhn mit Brühreis)': 'reis',
    'Larb (Hackfleischsalat mit Kräutern und geröstetem Reis)': 'salat',
    'Lahpet Thoke (Salat aus fermentierten Teeblättern)': 'salat',
    'Fisch-Amok (gedämpftes Fischcurry im Bananenblatt)': 'fisch',
    'Bánh mì (vietnamesisches Baguette-Sandwich)': 'brot',
    'Kuurdak (gebratenes Hammelfleisch)': 'fleisch',
    'Khorkhog (Hammel mit heißen Steinen)': 'eintopf',
    'Beschbarmak (Fleisch mit Teigplatten)': 'nudeln',
    'Dal Bhat (Linsen mit Reis)': 'reis',
    'Masala Dosa (Reis-Linsen-Crêpe mit Kartoffelfüllung)': 'fladen',
    'Qurutob (Brot in Joghurtsoße)': 'brot',
    'Dograma (Brot-Fleisch-Suppe)': 'suppe',
    'Tharid (Brot in Lamm-Gemüse-Eintopf)': 'eintopf',
    'Luqaimat (Teigbällchen mit Dattelsirup)': 'suess',
    'Balaleet (süße Safrannudeln mit Omelett)': 'nudeln',
    'Madrouba (geschlagener Reis mit Huhn)': 'brei',
    'Jareesh (Weizenschrot mit Joghurt)': 'brei',
    'Saltah (Eintopf mit Bockshornklee-Schaum)': 'eintopf',
    'Mandi (Reis mit rauchigem Huhn)': 'reis',
    'Sabich (Pita mit Aubergine und Ei)': 'brot',
    'Couscous mit Lamm und Gemüse': 'reis',
    'Chakhchoukha (zerpflücktes Fladenbrot in Lammsoße)': 'fladen',
    'Hähnchen-Tajine mit Salzzitrone und Oliven': 'eintopf',
    'Pastilla (süß-salzige Hähnchenpastete)': 'gebaeck',
    'Omanische Halwa': 'suess',
    'Kleicha (Dattelkekse)': 'suess',
    'Libysche Suppe': 'suppe',
    'Shakshuka (Eier in Tomaten-Paprika-Sauce)': 'ei',
    'Pierogi (gefüllte Teigtaschen)': 'teigtasche',
    'Zeppeline (gefüllte Kartoffelklöße)': 'teigtasche',
    'Lendenbraten in Rahmsauce': 'fleisch',
    'Schweinebraten mit Knödeln und Kraut': 'fleisch',
    'Gulasch (Gulaschsuppe)': 'suppe',
    'Pelmeni (sibirische Teigtaschen)': 'teigtasche',
    'Mămăligă (Maisbrei)': 'brei',
    'Isländische Lammsuppe': 'suppe',
    'Fårikål (Lamm-Kohl-Eintopf)': 'eintopf',
    'Muamba-Hähnchen': 'eintopf',
    'Scharfer Hühnereintopf': 'eintopf',
    'Huhn im Tontopf': 'eintopf',
    'Hähnchen ‚Generaldirektor‘ mit Kochbananen': 'fleisch',
    'Hähnchen nach Sambesi-Art': 'grill',
    'Zitronen-Zwiebel-Hähnchen': 'fleisch',
    'Gegrilltes Ziegenfleisch': 'grill',
    'Rindfleisch vom Marktgrill': 'grill',
    'Marinierte Rindfleischspieße': 'grill',
    'Melonenkern-Suppe mit Yamsbrei': 'suppe',
    'Rindfleisch-Blattgemüse-Eintopf': 'blatt',
    'Maniokblätter-Eintopf': 'blatt',
    'Maniokblätter-Eintopf mit Fleisch und Fisch': 'blatt',
    'Maniokblätter in Kokos-Erdnuss-Sauce': 'blatt',
    'Blattgemüse-Eintopf mit Fleisch und Räucherfisch': 'blatt',
    'Gerichte mit Okra': 'eintopf',
    'Okra-Gemüse-Eintopf': 'eintopf',
    'Mais mit Bohnen nach Kikuyu-Art': 'eintopf',
    'Reis mit Bohnen': 'reis',
    'Jollof-Reis': 'reis',
    'Gewürzter Hackfleischauflauf mit Eierguss': 'auflauf',
    'Dschibutische Ziegenfleischsuppe': 'suppe',
    'Scharfe Fischsuppe': 'suppe',
    'Kichererbsen-Eintopf': 'eintopf',
    'Scharfer Rindfleischeintopf': 'eintopf',
    'Gambischer Erdnuss-Eintopf': 'eintopf',
    'Malischer Erdnuss-Schmortopf': 'eintopf',
    'Kapverdischer Mais-Bohnen-Eintopf': 'eintopf',
    'Palmbutter-Eintopf': 'eintopf',
}

# Fassung 7: neue Gerichte, bei denen die Regeln danebenlagen (nach Durchsicht der Liste)
SYMBOL_FEST.update({
    'Gebackene Bananen mit Kokos': 'suess', 'Lütticher Waffeln': 'gebaeck', 'Brigadeiro (Schokoladentrüffel aus Kondensmilch)': 'suess',
    'Completo italiano (Hot Dog mit Avocado, Tomate und Mayonnaise)': 'brot', 'Laugenbrezel': 'brot', 'Sprottenbrot': 'brot',
    'Finnische Zimtschnecken': 'gebaeck', 'Crème brûlée': 'suess', 'Skyr mit Sahne und Blaubeeren': 'suess', 'Tiramisu': 'suess',
    'Butter Tarts (Törtchen mit Butter-Sirup-Füllung)': 'gebaeck', 'Nanaimo Bars (Schichtschnitten ohne Backen)': 'suess',
    'Baursak (frittierte Teigstücke)': 'gebaeck', 'Swahili-Krapfen mit Kokos und Kardamom': 'gebaeck', 'Schwarzbrot-Schichtdessert': 'suess',
    'Geröstete Brotfrucht mit Kokoscreme (mā)': 'grill', 'Hokey Pokey (Vanilleeis mit Honigwaben-Karamell)': 'suess',
    'Holländischer Matjeshering': 'fisch', 'Stroopwafels': 'gebaeck', 'Apfelstrudel': 'gebaeck', 'Rumänische Quarkkrapfen': 'gebaeck',
    'Schwedische Zimtschnecken': 'gebaeck', 'Birchermüesli': 'brei', 'Skalitzer Baumstriezel': 'gebaeck', 'Buchweizensterz': 'brei',
    'Spanische Schinkenkroketten': 'gebaeck', 'Churros mit heißer Schokolade': 'gebaeck', 'Geflochtene Sirup-Krapfen': 'gebaeck',
    'Böhmische Obstknödel aus Hefeteig': 'teigtasche', 'Puleleti (Kokos-Konfekt mit Kokossirup)': 'suess',
    'Scones mit Clotted Cream und Marmelade': 'gebaeck', 'Albanischer Byrek': 'gebaeck', 'Fry Jacks (ausgebackene Frühstücksteigtaschen)': 'gebaeck',
    'Acarajé (Bohnenkrapfen aus Bahia)': 'gebaeck', 'Dänisches Plundergebäck': 'gebaeck', 'Blanquette de veau': 'eintopf', 'Croissant': 'gebaeck',
    'Banku mit gegrilltem Tilapia': 'fisch', 'Spinat-Feta-Pita': 'gebaeck',
    'Rellenitos de plátano (Kochbananenbällchen mit Bohnen-Schokoladen-Füllung)': 'suess',
    'Zereshk Polo ba Morgh (Berberitzenreis mit Safranhuhn)': 'reis', 'Kashk-e Bademjan (Auberginen-Creme mit Kashk)': 'salat',
    'Japanischer Curryreis': 'reis', 'Guacamole (Avocadocreme)': 'salat', 'Khuushuur (frittierte Fleischtaschen)': 'teigtasche',
    'Sel Roti (Reismehl-Kringel zum Fest)': 'gebaeck', 'Frittierte Bohnenbällchen': 'gebaeck', 'Marillenknödel': 'suess',
    'Arroz con pollo panameño (Hühnerreis)': 'reis', 'Aigir (Huhn mit Kochbananen und Grün in Kokosmilch)': 'eintopf',
    'Kare-Kare (Ochsenschwanz in Erdnusssauce)': 'eintopf', 'Polnische Kohlrouladen': 'blatt', 'Ukrainische Kohlrouladen': 'blatt',
    'Maisbrei mit kleinen Trockenfischen': 'brei', 'Hai-Chutney': 'fisch', 'Somalischer Gewürzreis mit Fleisch': 'reis',
    'Hoppers mit Ei (knusprige Reismehl-Schälchen)': 'fladen', 'Asida mit Mulah Ahmar (Teigkloß mit roter Hackfleischsoße)': 'brei',
    'Muhammara (Paprika-Walnuss-Creme aus Aleppo)': 'salat', 'Kebab Karaz (Lammbällchen in Sauerkirschsoße)': 'fleisch',
    'Sambusa aus dem Lehmofen (Fleisch- oder Kürbistaschen)': 'teigtasche', 'Somsa (Fleischtaschen aus dem Tandir)': 'teigtasche',
    'Döner Kebap': 'grill', 'Sommerrollen (frische Reispapierrollen)': 'salat', 'Vietnamesische Frühlingsrollen (frittiert)': 'teigtasche',
    'Tteokbokki (Reiskuchen in scharfer Sauce)': 'reis', 'Bánh xèo (knuspriger Reismehl-Pfannkuchen)': 'fladen',
    'Russische Pfannkuchen': 'fladen', 'Mungbohnen-Pfannkuchen': 'fladen', 'Irische Kartoffelpfannkuchen': 'fladen',
    'Okonomiyaki (japanischer Kohl-Pfannkuchen)': 'fladen', 'Saksak-Pfannkuchen (Sagofladen mit Kokos)': 'fladen',
    'Lumpiang Shanghai (philippinische Mini-Frühlingsrollen)': 'teigtasche', 'Graved Lachs mit Senf-Dill-Soße': 'fisch',
    'Saleeg (Milchreis mit Hähnchen aus dem Hedschas)': 'reis', 'Böhmische Knödel (Hefe-Semmelknödel)': 'brot',
    'Ishlekli (gefüllter Fleischkuchen)': 'gebaeck', 'Cachapa (süßer Maispfannkuchen mit Handkäse)': 'fladen',
    'Causa limeña (geschichtete Kartoffeltorte)': 'auflauf', 'Quiche lorraine': 'gebaeck', 'Crêpes': 'fladen',
    'Gedämpfter Bohnenkuchen in Palmöl': 'brei', 'Hackfleischauflauf mit Kartoffelpüree': 'auflauf',
    'Macaroni Pie (Makkaroni-Käse-Auflauf nach Bajan-Art)': 'auflauf', 'Hallaca (Weihnachts-Maispastete im Bananenblatt)': 'teigtasche',
})

# Gleicher Name, aber bewusst zweimal: verschiedene Gerichte (Harisa-Brei / Harissa-Paste, Mantı / Mänti)
# oder die eigene Landesfassung (Gallo pinto mit schwarzen Bohnen in Costa Rica, mit roten in Nicaragua).
# „Unbedingt probieren“ auf der Startseite (Kurztext steht dafür schon im Index)
HIGHLIGHTS = ['es-tarta-de-queso-de-la-vina', 'us-chili-con-carne', 'eg-kushari']

DOPPELT_ERLAUBT = {'harisa', 'manti', 'gallo pinto'}

SYMBOLE = ['suppe', 'eintopf', 'reis', 'nudeln', 'teigtasche', 'fladen', 'brot', 'grill', 'fisch', 'fleisch', 'wurst',
           'suess', 'gebaeck', 'auflauf', 'brei', 'salat', 'kaese', 'ei', 'blatt']


def symbol(g):
    for nm in (g['name'], g.get('_alt_name')):   # nach einer Namens-Korrektur gilt die Zuordnung des alten Namens weiter
        if nm in SYMBOL_FEST:
            return SYMBOL_FEST[nm]
    for text in (falten(g['name'] + ' ' + g['original']), falten(g['kurz'])):
        for s, rx in REGELN:
            if re.search(rx, text):
                return s
    return 'eintopf'


def pruefe_gericht(g, wo):
    fehler = []
    for k in PFLICHT:
        if k not in g:
            fehler.append(f'{wo}: Feld {k} fehlt')
    if fehler:
        return fehler
    if not (isinstance(g['portionen'], int) and g['portionen'] > 0):
        fehler.append(f'{wo}: portionen')
    for z in g['zutaten']:
        if not isinstance(z.get('menge'), (int, float)) or z['menge'] <= 0 or not z.get('zutat'):
            fehler.append(f'{wo}: Zutat {z}')
    for q in g['quellen']:
        if not q.get('url', '').startswith('https://'):
            fehler.append(f'{wo}: Quelle ohne https {q}')
    for v in g['beruehmte_versionen']:
        if v.get('url') and not v['url'].startswith('https://'):
            fehler.append(f'{wo}: Version ohne https {v}')
    if not g['schritte']:
        fehler.append(f'{wo}: keine Schritte')
    return fehler


def main():
    dateien = sorted(f for f in glob.glob(os.path.join(ROH, '*.json')))
    laender = {}
    herkunft_datei = {}
    for f in dateien:
        roh = json.load(open(f, encoding='utf-8'))
        for l in roh['laender']:
            iso = l['iso2'].upper()
            if iso not in laender:
                laender[iso] = json.loads(json.dumps(l))
                herkunft_datei[iso] = [os.path.basename(f)]
                continue
            # Land steht in zwei Dateien: Gerichte zusammenführen
            herkunft_datei[iso].append(os.path.basename(f))
            alt = laender[iso]
            for g in l['gerichte']:
                k = schluessel(g)
                treffer = next((i for i, a in enumerate(alt['gerichte']) if schluessel(a) == k or falten(a['name']) == falten(g['name'])), None)
                if treffer is None:
                    alt['gerichte'].append(g)
                else:
                    alt['gerichte'][treffer] = vereinen(alt['gerichte'][treffer], g)
            # Liechtenstein: Ribel ist laut Regierungsbroschüre das Nationalgericht – an den Anfang
            alt['gerichte'].sort(key=lambda g: (1 if g.get('extra') else 0, 0 if schluessel(g) == 'ribel' else 1))

    # Fassung 7: Ergänzungen aus daten/neu/ (Referenzgericht zuerst, neue Gerichte, Korrekturen, weltberühmt)
    bericht, fehler = ergaenzen.ergaenzen(laender, falten)
    # Ein Gericht nur bei einem Land
    gesehen = {}
    for iso, l in laender.items():
        for g in l['gerichte']:
            for k in {falten(g['name']), falten(re.split(r'[(/]', g['original'])[0]).strip()}:
                if k in gesehen and gesehen[k] != iso and len(k) > 3 and k not in DOPPELT_ERLAUBT:
                    fehler.append(f'Gericht doppelt: {g["name"]} ({iso} und {gesehen[k]})')
                gesehen[k] = iso
        if sum(1 for g in l['gerichte'] if g.get('referenz')) > 1:
            fehler.append(f'{iso}: mehr als ein Referenzgericht')
        if l['kontinent'] not in K_ID:
            fehler.append(f'{iso}: unbekannter Kontinent {l["kontinent"]}')

    index_laender = []
    pro_land = {}          # Fassung 7: je Land eine Datei (vorher je Kontinent, bis 770 KB)
    kurztexte = {}         # Kurztexte (mit Namens-Beinoten) für Suche und Karten – eigene Datei, lädt nach dem Start
    ids = set()
    zaehl_sym = {}
    for iso, l in sorted(laender.items(), key=lambda x: falten(x[1]['land'])):
        kid = K_ID[l['kontinent']]
        eintrag = {'i': iso, 'l': l['land'], 'k': kid}
        if iso in AUCH:
            eintrag['a'] = AUCH[iso]
        gl = []
        for g in l['gerichte']:
            wo = f'{iso} {g.get("name")}'
            fehler += pruefe_gericht(g, wo)
            basis = iso.lower() + '-' + gericht_slug(g)
            gid, n = basis, 2
            while gid in ids:
                gid, n = f'{basis}-{n}', n + 1
            ids.add(gid)
            sym = symbol(g)
            zaehl_sym[sym] = zaehl_sym.get(sym, 0) + 1
            kurztexte[gid] = g['kurz']
            kurz = {'id': gid, 'n': g['name'], 'o': g['original'], 'y': sym,
                    't': g['zeit_min'], 's': {'leicht': 1, 'mittel': 2, 'anspruchsvoll': 3, 'schwer': 3}.get(g['schwierigkeit'], 2)}
            if g.get('referenz'):
                kurz['r'] = 1
            if g.get('weltberuehmt'):
                kurz['w'] = 1
            if gid in HIGHLIGHTS:
                kurz['u'] = g['kurz']
            g['_id'] = gid
            gl.append(kurz)
            voll = {k: g[k] for k in PFLICHT}
            voll['id'] = gid
            voll['iso'] = iso
            voll['land'] = l['land']
            for k in ('referenz', 'weltberuehmt', 'weltberuehmt_grund'):
                if g.get(k):
                    voll[k] = g[k]
            pro_land.setdefault(iso, {})[gid] = voll
        eintrag['g'] = gl
        index_laender.append(eintrag)
    # Länder-Infos: warum dieses Referenzgericht (mit Quellen), ggf. Verweis aufs Nachbarland
    land_info = {}
    for iso, l in laender.items():
        info = {k: v for k, v in (l.get('ref') or {}).items() if v}
        if l.get('verweis'):
            ziel = l['verweis']['ziel']
            info['verweis'] = {'id': ziel['_id'], 'iso': l['verweis']['iso'], 'land': laender[l['verweis']['iso']]['land']}
            eintrag_v = next(e for e in index_laender if e['i'] == iso)
            eintrag_v['v'] = ziel['_id']
            eintrag_v['rn'] = l['ref']['name']     # wie das Gericht im Land selbst heißt (Länderkarte)
        land_info[iso] = info
    fehlend = [h for h in HIGHLIGHTS if h not in ids]
    if fehlend:
        fehler.append(f'Highlight fehlt: {fehlend}')

    if fehler:
        print('FEHLER:')
        for f in fehler:
            print('  ', f)
        sys.exit(1)

    os.makedirs(APP, exist_ok=True)
    for alt in glob.glob(os.path.join(APP, '*.json')):
        os.remove(alt)
    kont = []
    for kid, name, _ in KONTINENTE:
        anz_l = sum(1 for e in index_laender if e['k'] == kid or kid in e.get('a', []))
        kont.append({'id': kid, 'name': name, 'laender': anz_l})
    daten_l = []
    for iso in sorted(pro_land):
        d = f'daten/app/l-{iso.lower()}.json'
        daten_l.append(d)
        with open(os.path.join(WURZEL, d), 'w', encoding='utf-8') as f:
            json.dump({'land': land_info.get(iso, {}), 'g': pro_land[iso]}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(APP, 'kurz.json'), 'w', encoding='utf-8') as f:
        json.dump(kurztexte, f, ensure_ascii=False, separators=(',', ':'))
    index = {'fassung': FASSUNG, 'stand': STAND, 'kontinente': kont, 'hl': HIGHLIGHTS, 'laender': index_laender}
    with open(os.path.join(APP, 'index.json'), 'w', encoding='utf-8') as f:
        json.dump(index, f, ensure_ascii=False, separators=(',', ':'))

    # Service Worker: Version + Dateiliste
    schale = ['index.html', 'stil.css', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png',
              'icon-512.png', 'daten/app/index.json', 'daten/app/kurz.json']
    h = hashlib.sha256()
    for d in schale + daten_l:
        p = os.path.join(WURZEL, d)
        if os.path.exists(p):
            h.update(d.encode())
            h.update(open(p, 'rb').read())
    version = f'weltkueche-{FASSUNG}-{h.hexdigest()[:8]}'
    swp = os.path.join(WURZEL, 'sw.js')
    sw = open(swp, encoding='utf-8').read()
    sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{version}';", sw)
    sw = re.sub(r"const SCHALE = \[[^\]]*\];", 'const SCHALE = [' + ', '.join(["'./'"] + [f"'./{d}'" for d in schale]) + '];', sw)
    open(swp, 'w', encoding='utf-8').write(sw)
    # Fassung auch in der App anzeigen
    ap = os.path.join(WURZEL, 'app.js')
    if os.path.exists(ap):
        a = open(ap, encoding='utf-8').read()
        a = re.sub(r"const FASSUNG = '[^']*';", f"const FASSUNG = '{FASSUNG}';", a)
        open(ap, 'w', encoding='utf-8').write(a)

    gerichte = sum(len(e['g']) for e in index_laender)
    print(f'{len(index_laender)} Länder, {gerichte} Gerichte, Version {version}')
    print('doppelt geführte Länder zusammengeführt:', ', '.join(i for i, v in herkunft_datei.items() if len(v) > 1))
    print('Symbole:', dict(sorted(zaehl_sym.items(), key=lambda x: -x[1])))
    for d in ['daten/app/index.json', 'daten/app/kurz.json']:
        print(f'  {d}: {os.path.getsize(os.path.join(WURZEL, d)) // 1024} KB')
    gr = sorted((os.path.getsize(os.path.join(WURZEL, d)), d) for d in daten_l)
    print(f'  {len(daten_l)} Länder-Dateien daten/app/l-*.json: {gr[0][0] // 1024}–{gr[-1][0] // 1024} KB (größte {gr[-1][1]})')
    print('Ergänzungen:', {k: (len(v) if isinstance(v, list) else v) for k, v in bericht.items()})
    for w in bericht['weggelassen']:
        print('   bewusst nicht angewendet:', w)
    if '--liste' in sys.argv:
        for e in index_laender:
            for g in e['g']:
                print(f"{g['y']:<10} {e['i']} {g['n']}")


if __name__ == '__main__':
    main()
