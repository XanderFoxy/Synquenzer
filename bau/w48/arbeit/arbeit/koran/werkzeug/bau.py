#!/usr/bin/env python3
"""Koran im Faktencheck – Daten-Bau.

Liest alle Quelldaten frisch ein und erzeugt die App-Daten in ../daten/:
  index.json            Surenliste (Ort, Verse, Notizen je Kategorie, Kurz-Einleitung) + App-Einleitung
  s/001.json … 114.json je Sure: Verse [ar, de, en], Notizen, Sureneinleitung, Anker
  themen.json           Liste der Themen (alle Dossiers aus religion/v2/dossiers + Sammlungen aus der ersten Recherche)
  themen/<key>.json     ein Thema mit Abschnitten, Tabellen, Korrekturen, Thesen
  kategorien.json       für jede Kategorie alle Notiz-Verweise (Filter quer durch den Koran)
  suche-de.json         kompakter deutscher Text für die Volltextsuche (wird erst bei der Suche geladen) –
                        Verse, Notiz-Anfänge und ab 1.4 Themen (Titel/Kurztext, Abschnittstitel und -anfänge)
  thesen.json           Thesen Xander aus den Dossiers + Bewertungen an einzelnen Versen
  suche-themen.json     ab 1.5: Volltext aller Themen (Abschnitte, Tabellen, Korrekturen, Thesen, Diskussion) + Stichwörter –
                        erst bei der Suche geladen, parallel zu suche-de.json (die Themen stehen nicht mehr dort)
  stichworte.json       ab 1.5: Themen-Index A–Z (aus religion/v2/register/stichwortindex.json) – erst beim Öffnen geladen
  ueberschneidungen.json ab 1.5: Überschneidungen und Entdeckungen mit Urteil und Sprungziel (register/ueberschneidungen.json)
  u/001.json … 114.json Mushaf-Text (Tanzil Uthmani 1.1, unverändert) – aus religion/v2/arabisch/app (bau_arabisch.py)
  ar-meta.json          Juzʾ, Ḥizb/Rubʿ, Seiten (Medina-Mushaf), Sajda, arabische Surennamen, Zähl-/Lizenzhinweise
  netz/001.json … 114   Widerspruchs-Netz je Sure (ab 1.3): Aufhebung, Widerspruch, Gegenstimme, Bezug, Themen-Gruppen –
                        nur aus Versangaben, die in Notizen, Dossiers und Thesen-Prüfungen schon stehen (erst bei Bedarf geladen)
  dazu im App-Ordner:   orient.js, schrift/amiri-quran-arabic.woff2 + OFL.txt, lizenz-tanzil.txt (alle erst bei Bedarf geladen)

Leit-Art (ab 1.3): Jede Notiz, jeder Vers mit Notizen und jede Sure bekommt eine Leit-Art (Feld „l“) für Rahmen, Zeichen
und Kurz-Etikett in der App – Widerspruch, Wissenschaft, Psychologie, Geschichte/Überlieferung, Gewalt, Ethik & Recht, Sprache.

Danach: Prüfungen (6236 Verse mit ar+de, alle Notiz-Verweise gültig, JSON gültig),
Privatsphäre-Prüfung über alle Ausgabedaten und Eintrag von Fassung + Prüfsummen in ../sw.js.

Aufruf:  python3 bau.py [--quelle PFAD] [--streng]
  --quelle   Ordner religion/v2 (Standard: <scratchpad>/religion/v2 bzw. Umgebungsvariable KORAN_QUELLE)
  --streng   Privatsphäre-Warnungen brechen den Bau ab (Exit 3)

WICHTIG: bau.py IMMER als letzten Schritt laufen lassen – auch nach Änderungen an app.js/stil.css/index.html –,
denn es trägt die Prüfsummen der App-Dateien in sw.js ein. Sonst lehnt der Service Worker die neue Fassung ab.
"""
import hashlib
import json
import os
import re
import shutil
import sys
import unicodedata
from collections import Counter, OrderedDict, defaultdict
from pathlib import Path

FASSUNG = '1.5'        # neue Fassung der App: hier hochzählen (steht dann in sw.js und index.json)
STAND = '2026-11-29'
# 1.3.1: Lizenzhinweis auch in jeder Suren-Datei mit dem einfachen arabischen Text (Tanzil quran-simple) – die
# Tanzil-Bedingungen verlangen ihn in allen Dateien, die einen wesentlichen Teil des Textes enthalten (u/*.json hat ihn schon).
TANZIL_EINFACH = ('Arabischer Text: Tanzil Quran Text · Copyright (C) 2007-2021 Tanzil Project · License: Creative Commons '
                  'Attribution 3.0 · Text unverändert (CHANGING IT IS NOT ALLOWED) · Quelle: https://tanzil.net · '
                  'Updates: http://tanzil.net/updates/')

HIER = Path(__file__).resolve().parent
APP = HIER.parent
AUS = APP / 'daten'

# ---------------------------------------------------------------- Ausgabe-Helfer
WARNUNGEN = []
FEHLER = []


def warn(t):
    WARNUNGEN.append(t)


def fehler(t):
    FEHLER.append(t)


def quelle_finden():
    args = sys.argv[1:]
    if '--quelle' in args:
        i = args.index('--quelle')
        return Path(args[i + 1]).resolve()
    if os.environ.get('KORAN_QUELLE'):
        return Path(os.environ['KORAN_QUELLE']).resolve()
    # werkzeug -> koran -> arbeit -> scratchpad
    return (HIER.parents[2] / 'religion' / 'v2').resolve()


def lies(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def schreib(p, obj):
    p.parent.mkdir(parents=True, exist_ok=True)
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))


# Herkunfts-Hinweise auf private Gespräche neutral formulieren (öffentliche App).
# Absichtlich allgemein („…chat“), damit das Werkzeug selbst keine privaten Begriffe enthält.
CHAT = r'[A-ZÄÖÜ]\w+chat'
NEUTRAL = [
    (re.compile(r'\s*\(nicht aus dem ' + CHAT + r'\)'), ''),
    (re.compile(r'Im ' + CHAT + r' hieß es,?\s*„'), 'Manchmal heißt es: „'),
    (re.compile(r'Im ' + CHAT + r' hieß es,?\s*'), 'Manchmal heißt es, '),
    (re.compile(r'Im ' + CHAT + r' wurden\s+'), 'Manchmal werden '),
    (re.compile(r'Im ' + CHAT + r' wurde\s+'), 'Manchmal wird '),
    (re.compile(r'Im ' + CHAT + r' fiel\s+'), 'In Gesprächen fällt manchmal '),
    (re.compile(r'[Ii]m ' + CHAT + r'\b'), 'im Gespräch'),
    (re.compile(CHAT + r'\b'), 'Gespräch'),
]
NEUTRAL_RX = re.compile(CHAT + r'\b')
NEUTRAL_Z = Counter()

# Verszitate, die die ältere Recherche wörtlich (oder fast wörtlich) aus einer modernen, urheberrechtlich geschützten
# Übersetzung übernommen hat: durch die eigene Übersetzung der App ersetzen. Beim Bau wird geprüft, dass jeder Ersatz
# in der eigenen Übersetzung des Verses steht (Klammer-Erläuterungen ausgenommen) – sonst Hinweis.
FREMDZITATE = [
    ('33:36', 'Weder für einen gläubigen Mann noch für eine gläubige Frau gibt es, wenn Allah und Sein Gesandter eine '
              'Angelegenheit entschieden haben, die Möglichkeit, in ihrer Angelegenheit zu wählen',
     'Ein gläubiger Mann oder eine gläubige Frau hat, wenn Allah und Sein Gesandter eine Angelegenheit entschieden '
     'haben, keine Wahl [mehr] in dieser Angelegenheit'),
    ('30:21', 'Und es gehört zu Seinen Zeichen, dass Er euch aus euch selbst Gattinnen erschaffen hat, damit ihr bei '
              'ihnen Ruhe findet; und Er hat zwischen euch Zuneigung und Barmherzigkeit gesetzt.',
     'Und zu Seinen Zeichen gehört, dass Er euch aus euch selbst Gattinnen erschaffen hat, damit ihr bei ihnen Ruhe '
     'findet. Und Er hat zwischen euch Zuneigung und Barmherzigkeit gesetzt.'),
    ('4:56', 'Sooft ihre Haut verbrannt ist, tauschen Wir sie ihnen gegen eine andere Haut aus, damit sie die Strafe '
             'kosten.',
     'Sooft ihre Häute gar sind, tauschen Wir sie ihnen gegen andere Häute aus, damit sie die Strafe kosten.'),
    ('33:33', 'Haltet euch in euren Häusern auf und stellt euch nicht zur Schau wie in der Zeit der früheren '
              'Unwissenheit',
     'Bleibt in euren Häusern, und stellt euch nicht zur Schau, wie man sich in der früheren Zeit der Unwissenheit '
     'zur Schau stellte'),
    ('34:4', 'damit Er diejenigen belohne, die glauben und rechtschaffene Werke tun; für sie gibt es Vergebung und '
             'ehrenvolle Versorgung',
     'damit Er diejenigen belohnt, die glauben und gute Werke tun. Für sie gibt es Vergebung und edle Versorgung'),
    ('4:129', 'Ihr werdet zwischen den Frauen nicht gerecht handeln können, so sehr ihr es auch wünscht',
     'Ihr werdet es nicht schaffen, zwischen den Frauen gerecht zu sein, so sehr ihr es auch wünscht'),
    ('4:59', 'Gehorcht Allah und gehorcht dem Gesandten und den Befehlshabern unter euch',
     'Gehorcht Allah und gehorcht dem Gesandten und den Befehlsinhabern unter euch'),
    ('2:106', 'Was Wir an Versen aufheben oder in Vergessenheit geraten lassen, dafür bringen Wir bessere oder '
              'gleichwertige',
     'Was Wir an Versen aufheben oder in Vergessenheit geraten lassen – Wir bringen etwas Besseres als sie oder '
     'Gleichwertiges'),
    ('12:2', 'Wir haben ihn als arabischen Koran hinabgesandt, auf dass ihr begreifen möget.',
     'Wir haben es als arabischen Koran herabgesandt, damit ihr vielleicht versteht.'),
    ('33:32', 'Ihr Frauen des Propheten, ihr seid nicht wie irgendeine der (anderen) Frauen',
     'Ihr Frauen des Propheten, ihr seid nicht wie irgendeine der [anderen] Frauen'),
    ('16:103', 'Die Sprache dessen, auf den sie hinweisen, ist eine fremde, während dies hier deutliche arabische '
               'Sprache ist.',
     'Die Sprache dessen, auf den sie [damit] anspielen, ist fremd, und dies ist deutliche arabische Sprache.'),
]
FREMD_Z = Counter()


def s(x):
    """Text säubern: None -> '', Leerraum normalisieren, private Herkunftshinweise neutralisieren,
    fremde Übersetzungszitate durch die eigene Übersetzung ersetzen."""
    if x is None:
        return ''
    if not isinstance(x, str):
        x = str(x)
    if 'chat' in x and NEUTRAL_RX.search(x):
        for rx, ers in NEUTRAL:
            x, n = rx.subn(ers, x)
            NEUTRAL_Z[rx.pattern] += n
    for ref, alt, neu in FREMDZITATE:
        if alt in x:
            FREMD_Z[ref] += x.count(alt)
            x = x.replace(alt, neu)
    x = x.replace('\r', '').replace(' ', ' ')
    x = re.sub(r'[ \t]+', ' ', x)
    return x.strip()


def liste(x):
    if x is None:
        return []
    if isinstance(x, (list, tuple)):
        return list(x)
    return [x]


def norm(t):
    t = unicodedata.normalize('NFD', t.lower())
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'\s+', ' ', re.sub(r'[^\w\s]', ' ', t)).strip()


# ---------------------------------------------------------------- Stammdaten der App
KATEGORIEN = OrderedDict([
    ('widerspruch', ('Widersprüche', 'Spannungen zwischen Versen oder zwischen Text und Tradition')),
    ('gewalt', ('Gewalt & Krieg', 'Kampf, Krieg und Strafen – jeweils mit Kontext: wer griff an, was steht da')),
    ('wissenschaft', ('Wissenschaft', 'Aussagen über Natur, Körper und Kosmos – einzeln geprüft')),
    ('parallele', ('Parallelen', 'Gleiche Stoffe in Bibel, Talmud, Apokryphen und vorislamischen Quellen')),
    ('psychologie', ('Psychologie der Sprache', 'Wie der Text wirkt: Angst, Lohn, Druck, Zugehörigkeit')),
    ('ueberlieferung', ('Hadith & Sira', 'Überlieferung, Prophetenbiografie, Offenbarungsanlässe – und wie verlässlich sie sind')),
    ('sprache', ('Sprache & Übersetzung', 'Wortwahl, Mehrdeutigkeit, Lehnwörter, Übersetzungsfragen')),
    ('ethik', ('Ethik', 'Moralische Fragen und der Maßstab Menschenwürde')),
    ('andersglaeubige', ('Andersgläubige', 'Juden, Christen, Polytheisten und „Ungläubige“')),
    ('recht', ('Recht', 'Ehe, Erbe, Strafen, Rituale – die Rechtsverse')),
    ('frauen', ('Frauen', 'Stellung der Frau, Ehe, Kleidung, Zeugnis')),
    ('naht', ('Nahtstellen', 'Wo der Text zusammengesetzt wirkt: Brüche, Stimmenwechsel, Doppelfassungen')),
    ('wunder', ('Wunder', 'Wunderberichte und die Frage nach Zeugen')),
    ('abrogation', ('Aufhebung', 'Abrogation: erst erlaubt, dann verboten – oder umgekehrt')),
])
STATUS = ('belegt', 'umstritten', 'deutung')

SUREN_DE = [
    'Die Eröffnende', 'Die Kuh', 'Die Sippe Imrans', 'Die Frauen', 'Der Tisch', 'Das Vieh', 'Die Höhen', 'Die Beute',
    'Die Reue', 'Jonas', 'Hud', 'Josef', 'Der Donner', 'Abraham', 'Das Felsental', 'Die Biene', 'Die Nachtreise',
    'Die Höhle', 'Maria', 'Ta Ha', 'Die Propheten', 'Die Pilgerfahrt', 'Die Gläubigen', 'Das Licht',
    'Die Unterscheidung', 'Die Dichter', 'Die Ameisen', 'Die Geschichte', 'Die Spinne', 'Die Römer', 'Luqman',
    'Die Niederwerfung', 'Die Verbündeten', 'Saba', 'Der Erschaffer', 'Ya Sin', 'Die sich Reihenden', 'Sad',
    'Die Scharen', 'Der Vergebende', 'Ausführlich dargelegt', 'Die Beratung', 'Der Prunk', 'Der Rauch',
    'Die Kniende', 'Die Sanddünen', 'Muhammad', 'Der Sieg', 'Die Gemächer', 'Qaf', 'Die Aufwirbelnden', 'Der Berg',
    'Der Stern', 'Der Mond', 'Der Allerbarmer', 'Das eintreffende Ereignis', 'Das Eisen', 'Die Streitende',
    'Die Versammlung', 'Die Geprüfte', 'Die Reihe', 'Der Freitag', 'Die Heuchler', 'Die Übervorteilung',
    'Die Scheidung', 'Das Verbot', 'Die Herrschaft', 'Das Schreibrohr', 'Die fällige Stunde', 'Die Aufstiegswege',
    'Noah', 'Die Dschinn', 'Der Eingehüllte', 'Der Zugedeckte', 'Die Auferstehung', 'Der Mensch', 'Die Entsandten',
    'Die Kunde', 'Die Entreißenden', 'Er runzelte die Stirn', 'Das Zusammenrollen', 'Das Zerbrechen',
    'Die das Maß Verkürzenden', 'Das Zerreißen', 'Die Türme', 'Der Nachtstern', 'Der Höchste', 'Die Überdeckende',
    'Die Morgendämmerung', 'Die Stadt', 'Die Sonne', 'Die Nacht', 'Der Vormittag', 'Das Weiten', 'Die Feige',
    'Das Anhaftende', 'Die Bestimmung', 'Der klare Beweis', 'Das Beben', 'Die Rennenden', 'Das Verhängnis',
    'Die Vermehrung', 'Die Zeit', 'Der Stichler', 'Der Elefant', 'Quraisch', 'Die Hilfeleistung', 'Die Fülle',
    'Die Ungläubigen', 'Die Hilfe', 'Die Palmfaser', 'Die Aufrichtigkeit', 'Das Morgengrauen', 'Die Menschen',
]

EINLEITUNG = (
    'Der ganze Koran, Vers für Vers: arabischer Text, eine eigene wortnahe deutsche Übersetzung und auf Wunsch die '
    'englische Übersetzung von Pickthall (1930). Heikle und wichtige Stellen tragen kritische Notizen – zu '
    'Widersprüchen, zur Psychologie der Sprache, zu Wissenschaftsaussagen, zu Geschichte und Kontext, zu Parallelen '
    'in Bibel, Talmud und vorislamischen Quellen und zu dem, was Hadith und Sira erzählen. Jede Notiz sagt, wie sicher '
    'sie ist (belegt, umstritten, Deutung), und nennt Quellen. Die Kritik gilt Texten und Ideen, nicht Muslimen als '
    'Menschen.'
)

# Ältere Recherche (../daten): Themen, die ein Dossier schon ausführlich behandelt, werden nicht doppelt gezeigt.
# Ihr eigener Beitrag (Frage, Einwand, Antwort) erscheint im Dossier unter „Für Diskussionen“.
DUBLETTEN = {
    'text-kinderehe-65-4': 'frauen_trauma', 'text-gewaltverse': 'gewalt',
    'g-zeitzeugen': 'ueberlieferung', 'g-sira': 'ueberlieferung', 'g-hadith': 'ueberlieferung',
    'g-radiokarbon': 'entstehung', 'g-sanaa': 'entstehung', 'g-uthman': 'entstehung', 'g-codices': 'entstehung',
    'g-qiraat': 'entstehung', 'g-forschung-mainstream': 'entstehung', 'g-revisionisten': 'entstehung',
    'br-kaaba-goetzen': 'kaaba', 'br-nackter-umlauf': 'kaaba', 'br-goetter-daemonen': 'kaaba',
    'br-hajj-riten': 'vorlaeufer', 'br-fasten-ramadan': 'vorlaeufer', 'br-christentum-feste': 'vorlaeufer',
    'br-qibla': 'halal_haram', 'br-schweineverbot': 'schwein',
    'br-asma-abu-afak': 'ueberlieferung', 'br-kab-ibn-ashraf': 'ueberlieferung', 'br-nadr-uqba': 'ueberlieferung',
    'br-rushdie-anschlaege': 'ueberlieferung', 'br-blasphemie-heute': 'ueberlieferung',
    'br-banu-qurayza': 'gewalt',
}
SAMMLUNGEN = [
    # key, Titel, Kurztext, Quelldateien
    ('stellen', 'Schlüsselstellen genau gelesen',
     'Einzelne viel zitierte Verse – 4:34, 2:256, Ehe, Kleidung, Jenseits, Strafen – Wort für Wort, mit klassischer '
     'Auslegung, dem stärksten Einwand und einer Antwort darauf. Dazu der Vergleich mit Bibel und Tora.', ['text']),
    ('geschichte', 'Geschichte, Quellen und Vergleich',
     'Hat Mohammed gelebt? Was zeigen Münzen, Inschriften und frühe Fremdquellen – und was beweisen sie nicht? Dazu '
     'der Vergleich mit Jesus und Mose, Bräuche im Gebet und der Umgang mit Ketzern im Christentum.',
     ['geschichte', 'braeuche']),
]

# Privatsphäre: Namen nur als Prüfsumme (sha256, erste 16 Zeichen) – so stehen sie nicht im veröffentlichten Werkzeug.
PRIVAT_HASH = {
    'cb9f66bbc19511f4', '50ba8ce3b58c733c', '08e237aedadbafa8', 'e11354957a2c67af', 'ba456f5ea0a7ef47',
    '392073d5f0bd9bb6', '398205fb312b8793', '5579de4c514a6373', '106678f6144bd21b',
}
GESUNDHEIT = re.compile(r'depression|zwangsstörung|angststörung|diagnose|therapie|medikament|klinik|psychiat|'
                        r'erkrank|suizid|trauma', re.I)

# ---------------------------------------------------------------- Verweise
REF_TEIL = re.compile(r'^(?:Q\s*|Sure\s*)?(\d{1,3})\s*:\s*(\d{1,3})(?:\s*[-–]\s*(?:(\d{1,3})\s*:\s*)?(\d{1,3}))?$')


def refs_lesen(r, vz, wo=''):
    """'2:190-193' | '2:111-113, 2:120' | '4:34' | '2:1–3:5' -> [(s,a,b), …] (nur gültige)."""
    out = []
    for p in re.split(r'\s*[,;]\s*|\s+und\s+', s(r)):
        p = p.strip().rstrip('.')
        if not p:
            continue
        m = REF_TEIL.match(p)
        if not m:
            warn(f'Verweis nicht lesbar ({wo}): „{p}“')
            continue
        su, a = int(m[1]), int(m[2])
        b = int(m[4]) if m[4] else a
        if m[3] and int(m[3]) != su:           # Bereich über Surengrenze: bis Surenende abschneiden
            warn(f'Verweis über Surengrenze gekürzt ({wo}): „{p}“')
            b = vz.get(su, a)
        if su not in vz or a < 1 or a > vz[su]:
            warn(f'Verweis existiert nicht ({wo}): „{p}“')
            continue
        if b < a:
            a, b = b, a
        if b > vz[su]:
            warn(f'Verweis-Ende zu groß, gekürzt ({wo}): „{p}“')
            b = vz[su]
        out.append((su, a, b))
    return out


def ref_text(t):
    su, a, b = t
    return f'{su}:{a}' if a == b else f'{su}:{a}-{b}'


def quellen_lesen(q):
    out, seen = [], set()
    for x in liste(q):
        if isinstance(x, str):
            x = {'titel': x}
        if not isinstance(x, dict):
            continue
        t = s(x.get('titel') or x.get('title') or x.get('name'))
        u = s(x.get('url') or x.get('link'))
        if u and not re.match(r'^https?://', u):
            u = ''
        if not t and not u:
            continue
        k = (u or norm(t))
        if k in seen:
            continue
        seen.add(k)
        e = {'t': t or u}
        if u:
            e['u'] = u
        out.append(e)
    return out


# ---------------------------------------------------------------- Basmala
BASMALA_DE = re.compile(r'^\[?\s*Im Namen (?:Allahs|Gottes),? des [\wäöüÄÖÜ-]+,? (?:und )?des [\wäöüÄÖÜ-]+\.?\s*\]?'
                        r'\s*(?:[–—-]\s*)?')
BASMALA_EN = re.compile(r'^In the name of Allah, the Beneficent, the Merciful\.?\s*')
BASMALA_Z = Counter()


def basmala_trennen(k, va, vd, ve, bas_ar):
    if bas_ar and va.startswith(bas_ar + ' '):
        va = va[len(bas_ar) + 1:].strip()
        BASMALA_Z['ar'] += 1
    else:
        warn(f'Basmala nicht vor dem arabischen Vers {k} – Vers unverändert')
    m = BASMALA_DE.match(vd)
    if m and vd[m.end():].strip():
        vd = vd[m.end():].strip()
        vd = vd[:1].upper() + vd[1:]
        BASMALA_Z['de'] += 1
    m = BASMALA_EN.match(ve or '')
    if m and ve[m.end():].strip():
        ve = ve[m.end():].strip()
    return va, vd, ve


# ---------------------------------------------------------------- Bau
def main():
    Q = quelle_finden()
    print(f'Quelle: {Q}')
    print(f'Ziel:   {AUS}')
    if not (Q / 'basis' / 'suren.json').exists():
        print('FEHLER: Quelldaten nicht gefunden (basis/suren.json).')
        sys.exit(1)

    # --- Basis
    suren = sorted(lies(Q / 'basis' / 'suren.json'), key=lambda x: int(x['nr']))
    vz = {int(x['nr']): int(x['verse']) for x in suren}
    ar = lies(Q / 'basis' / 'koran-ar.json')
    en_p = Q / 'basis' / 'koran-en-pickthall.json'
    en = lies(en_p) if en_p.exists() else {}
    if not en:
        warn('Pickthall-Übersetzung fehlt – Englisch-Schalter bleibt leer.')
    de = {}
    for f in sorted((Q / 'ueb').glob('t*.json')):
        d = lies(f)
        if isinstance(d, dict) and 'verse' in d and isinstance(d['verse'], list):  # anderes Format abfangen
            d = {v.get('ref'): v.get('de') for v in d['verse']}
        for k, v in d.items():
            k = s(k)
            if k in de and s(de[k]) != s(v):
                warn(f'Übersetzung doppelt mit anderem Text: {k} ({f.name}) – spätere Datei gilt')
            de[k] = v

    # --- Notizen-Dateien
    intros = {}
    roh = []
    for f in sorted((Q / 'notizen').glob('t*.json')):
        d = lies(f)
        for su in liste(d.get('suren')):
            try:
                nr = int(su.get('nr'))
            except (TypeError, ValueError):
                warn(f'Sure ohne Nummer in {f.name}')
                continue
            alt = intros.get(nr, {})
            neu = {k: s(su.get(k)) for k in ('ort', 'zeit', 'inhalt', 'aufbau', 'kontext')}
            for k, v in neu.items():          # mehrere Teile beschreiben dieselbe Sure: zusammenführen
                if v and alt.get(k) and v != alt[k] and v not in alt[k]:
                    alt[k] = alt[k] + '\n\n' + v
                elif v and not alt.get(k):
                    alt[k] = v
            intros[nr] = alt
        for n in liste(d.get('notizen')):
            if isinstance(n, dict):
                roh.append((f.name, n))

    # --- Verse
    # Die Basmala gehört nur in Sure 1 zur Verszählung (1:1). Die Textquelle stellt sie in den anderen Suren (außer 9)
    # vor Vers 1 – das wird hier getrennt; die App zeigt sie als eigene Zeile über der Sure. Kein Zeichen geht verloren.
    bas_ar = s(ar.get('1:1'))
    bas_de = s(de.get('1:1'))
    sure_verse = {}
    for x in suren:
        nr = int(x['nr'])
        vv = []
        for a in range(1, vz[nr] + 1):
            k = f'{nr}:{a}'
            va, vd, ve = s(ar.get(k)), s(de.get(k)), s(en.get(k))
            if not va:
                fehler(f'Arabischer Text fehlt: {k}')
            if not vd:
                fehler(f'Deutsche Übersetzung fehlt: {k}')
            if en and not ve:
                warn(f'Pickthall fehlt: {k}')
            if a == 1 and nr not in (1, 9):
                va, vd, ve = basmala_trennen(k, va, vd, ve, bas_ar)
            vv.append([va, vd, ve])
        sure_verse[nr] = vv
    print(f'Basmala: in {BASMALA_Z["ar"]} Suren vom arabischen Vers 1 getrennt, in {BASMALA_Z["de"]} vom deutschen '
          f'(steht als eigene Zeile über der Sure)')
    ueberzaehlig = [k for k in de if not re.match(r'^\d+:\d+$', k) or int(k.split(':')[0]) not in vz
                    or int(k.split(':')[1]) > vz[int(k.split(':')[0])]]
    if ueberzaehlig:
        warn(f'Übersetzung mit Versen, die es nicht gibt: {ueberzaehlig[:10]}')

    # --- Notizen normalisieren
    notizen = []          # global, in Koran-Reihenfolge der Quelldateien
    unbekannte_kat = Counter()
    for i, (fn, n) in enumerate(roh):
        wo = f'{fn} #{i}'
        teile = refs_lesen(n.get('ref'), vz, wo)
        if not teile:
            fehler(f'Notiz ohne gültigen Verweis ({wo}): {n.get("ref")!r} – {s(n.get("titel"))[:60]}')
            continue
        kat = []
        for k in liste(n.get('kat')):
            k = s(k).lower()
            if k in KATEGORIEN and k not in kat:
                kat.append(k)
            elif k:
                unbekannte_kat[k] += 1
        st = s(n.get('status')).lower()
        if st not in STATUS:
            warn(f'Unbekannter Status „{st}“ ({wo}) – als „deutung“ gezeigt')
            st = 'deutung'
        qv = []
        for q in liste(n.get('querverweise')):
            for t in refs_lesen(q, vz, wo + ' Querverweis'):
                r = ref_text(t)
                if r not in qv:
                    qv.append(r)
        e = {
            'ref': ', '.join(ref_text(t) for t in teile), 'teile': teile, 'kat': kat,
            'titel': s(n.get('titel')) or '(ohne Titel)', 'text': s(n.get('text')),
            'psy': s(n.get('psychologie')), 'wiss': s(n.get('wissenschaft')), 'vgl': s(n.get('vergleich')),
            'status': st, 'quellen': quellen_lesen(n.get('quellen')), 'qv': qv, 'frage': s(n.get('frage')),
        }
        notizen.append(e)
    for k, c in unbekannte_kat.items():
        warn(f'Unbekannte Kategorie „{k}“ ({c}×) – ignoriert')

    # --- doppelte Verweise: echte Dubletten zusammenführen, sonst nebeneinander am selben Vers
    def aehnlich(a, b):
        wa, wb = set(norm(a).split()), set(norm(b).split())
        return len(wa & wb) / max(1, len(wa | wb))

    gemerged = 0
    nach_ref = defaultdict(list)
    for e in notizen:
        nach_ref[e['ref']].append(e)
    weg = set()
    for r, grp in nach_ref.items():
        for i, a in enumerate(grp):
            if id(a) in weg:
                continue
            for b in grp[i + 1:]:
                if id(b) in weg:
                    continue
                if norm(a['titel']) == norm(b['titel']) or aehnlich(a['text'], b['text']) > 0.8:
                    for k in ('text', 'psy', 'wiss', 'vgl', 'frage'):
                        if b[k] and b[k] not in a[k]:
                            a[k] = (a[k] + '\n\n' + b[k]).strip()
                    a['kat'] += [k for k in b['kat'] if k not in a['kat']]
                    a['qv'] += [q for q in b['qv'] if q not in a['qv']]
                    a['quellen'] = quellen_lesen([{'titel': q['t'], 'url': q.get('u')} for q in a['quellen'] + b['quellen']])
                    rang = {'umstritten': 0, 'deutung': 1, 'belegt': 2}
                    a['status'] = min(a['status'], b['status'], key=lambda x: rang[x])
                    weg.add(id(b))
                    gemerged += 1
    notizen = [e for e in notizen if id(e) not in weg]
    notizen.sort(key=lambda e: e['teile'][0])          # Koran-Reihenfolge (stabil: gleiche Verse behalten ihre Folge)
    for i, e in enumerate(notizen):
        e['id'] = f'n{i + 1:04d}'
    nach_id = {e['id']: e for e in notizen}
    print(f'Notizen: {len(notizen)} ({gemerged} Dubletten zusammengeführt)')

    # --- Thesen aus Notizen
    thesen_vers = thesen_aus_notizen(notizen)
    # --- Fokus auf den Koran: geprüfte Thesen aus dem Fließtext in einen eigenen Kasten am Ende der Notiz
    thesen_kasten(notizen)

    # --- Ausgabe vorbereiten
    if AUS.exists():
        for sub in ('s', 'themen', 'u', 'netz'):
            if (AUS / sub).exists():
                shutil.rmtree(AUS / sub)
        for f in AUS.glob('*.json'):
            f.unlink()
    AUS.mkdir(parents=True, exist_ok=True)

    # --- Arabische Leser (Fassung 1.2): Mushaf-Text, Orientierung, Schrift – unverändert übernehmen
    AR = arabisch_kopieren(Q, vz)

    # --- Leit-Arten (1.3): Notiz = meiste Kategorien; Sure = was im Verhältnis zum ganzen Koran hervortritt
    leit_basis = Counter()
    for e in notizen:
        e['l'] = leit_von_kat(e['kat'])
        for k in e['kat']:
            if LEIT_VON.get(k):
                leit_basis[LEIT_VON[k]] += 1
    vers_leit = {}                 # '2:62' -> Leit-Art (für Suchtreffer)

    # --- Suren-Dateien
    index_suren = []
    for x in suren:
        nr = int(x['nr'])
        drin = [e for e in notizen if any(t[0] == nr for t in e['teile'])]
        anker = defaultdict(list)
        bereich = {}
        ns = []
        for j, e in enumerate(drin):
            for (su, a, b) in e['teile']:
                if su != nr:
                    continue
                if j not in anker[a]:
                    anker[a].append(j)
                for v in range(a + 1, b + 1):
                    bereich.setdefault(v, j)
            ns.append({k: e[k] for k in ('id', 'ref', 'kat', 'l', 'titel', 'text', 'psy', 'wiss', 'vgl', 'status',
                                          'quellen', 'qv', 'frage', 'th') if e.get(k) or k in ('id', 'ref', 'titel', 'status')})
        vl = {}
        for a, js in sorted(anker.items()):
            lx = leit_von_kat([k for j in js for k in drin[j]['kat']])
            if lx:
                vl[str(a)] = lx
                vers_leit[f'{nr}:{a}'] = lx
        for v, j in sorted(bereich.items()):
            if f'{nr}:{v}' not in vers_leit and drin[j].get('l'):
                vers_leit[f'{nr}:{v}'] = drin[j]['l']
        ino = intros.get(nr)
        if not ino:
            warn(f'Keine Sureneinleitung für Sure {nr}')
            ino = {}
        ort_txt = ino.get('ort') or ('Medina' if x.get('ort', '').lower().startswith('mad') else 'Mekka')
        o = 'md' if ort_txt.lower().startswith('med') else ('mk' if ort_txt.lower().startswith('mek') else
                                                             ('md' if x.get('ort', '').lower().startswith('mad') else 'mk'))
        kz = Counter(k for e in drin for k in e['kat'])
        obj = {
            'nr': nr, 'name': s(x.get('name')), 'de': SUREN_DE[nr - 1], 'ar': s(x.get('name_ar')),
            'en': s(x.get('name_en')), 'ort': ort_txt, 'o': o, 'n': vz[nr],
            'intro': {k: v for k, v in ino.items() if v},
            'v': sure_verse[nr], 'notizen': ns,
            **({'bas': [bas_ar, bas_de]} if nr not in (1, 9) else {}),
            'q': TANZIL_EINFACH,
            'anker': {str(a): js for a, js in sorted(anker.items())},
            'bereich': {str(v): j for v, j in sorted(bereich.items())},
            'vl': vl,
        }
        schreib(AUS / 's' / f'{nr:03d}.json', obj)
        inhalt = ino.get('inhalt', '')
        m = re.match(r'(.{20,220}?[.!?])(\s|$)', inhalt)
        kurz = (m[1] if m else inhalt[:200]).strip()
        index_suren.append({
            'nr': nr, 'name': obj['name'], 'de': obj['de'], 'ar': obj['ar'], 'ort': ort_txt, 'o': o, 'v': vz[nr],
            'z': len(drin), 'k': {k: kz[k] for k in KATEGORIEN if kz.get(k)}, 'kurz': kurz,
            **({'l': leit_sure(kz, leit_basis)} if drin else {}),
            **({'arn': AR['suren'][nr - 1][0]} if AR else {}),
            # Ort umstritten: Forschung (App) und Medina-Mushaf/Tanzil sagen Verschiedenes (heute nur Sure 55)
            **({'ou': AR['suren'][nr - 1][3]} if AR and AR['suren'][nr - 1][3] != o else {}),
        })

    # --- Themen
    themen_liste, themen_obj = themen_bauen(Q, vz)
    for key, obj in themen_obj.items():
        schreib(AUS / 'themen' / f'{key}.json', obj)
    schreib(AUS / 'themen.json', themen_liste)

    # --- Kategorien
    kat_liste = OrderedDict((k, []) for k in KATEGORIEN)
    for e in notizen:
        for k in e['kat']:
            kat_liste[k].append(e['id'])
    schreib(AUS / 'kategorien.json', {
        'kat': [{'k': k, 'n': v[0], 't': v[1], 'z': len(kat_liste[k])} for k, v in KATEGORIEN.items()],
        'notiz': {e['id']: [e['ref'], e['titel'], e['status'], e.get('l', '')] for e in notizen},
        'liste': kat_liste,
    })

    # --- Suche: Verse + Notizen in suche-de.json; Themen ab 1.5 im Volltext in suche-themen.json (parallel geladen)
    schreib(AUS / 'suche-de.json', {
        'v': [[v[1] for v in sure_verse[int(x['nr'])]] for x in suren],
        'n': [[e['id'], e['ref'], e['titel'], kurztext(e['text'], 260), e.get('l', '')] for e in notizen],
        'l': vers_leit,
    })
    register_bauen(Q, themen_obj)

    # --- Thesen
    thesen = {'dossier': [], 'vers': thesen_vers, 'alt': []}
    for key, obj in themen_obj.items():
        for t in obj.get('thesen', []):
            thesen['dossier' if obj['art'] == 'dossier' else 'alt'].append(dict(t, thema=key, thema_titel=obj['titel']))
        for d in obj.get('diskussion', []):
            if d.get('these'):
                thesen['alt'].append({'these': d['these'], 'status': 'ohne', 'bewertung': '', 'thema': key,
                                      'thema_titel': obj['titel'], 'abschnitt': d.get('titel', '')})
    schreib(AUS / 'thesen.json', thesen)

    # --- Widerspruchs-Netz (1.3)
    netz_kanten, netz_gruppen = netz_bauen(notizen, themen_obj, thesen_vers, vz)

    # --- Fremdzitate: Ersatz muss in der eigenen Übersetzung stehen
    def ohne_klammern(t):
        return norm(re.sub(r'\s*[\(\[][^\)\]]*[\)\]]', '', t))
    for ref, alt, ers in FREMDZITATE:
        su, a = map(int, ref.split(':'))
        eigen = ohne_klammern(sure_verse[su][a - 1][1])
        if ohne_klammern(ers) not in eigen:
            warn(f'Ersatz-Zitat {ref} steht so nicht in der eigenen Übersetzung – bitte anpassen')
    if FREMD_Z:
        print(f'Fremde Übersetzungszitate durch eigene Übersetzung ersetzt: {sum(FREMD_Z.values())}× '
              f'({", ".join(sorted(FREMD_Z, key=lambda r: tuple(map(int, r.split(":")))))})')

    # --- Index
    index = {
        'fassung': FASSUNG, 'stand': STAND,
        'zahlen': {'verse': sum(vz.values()), 'suren': len(suren), 'notizen': len(notizen),
                   'themen': len(themen_liste), 'thesen': len(thesen['dossier']),
                   'thesen_vers': sum(len(g['eintraege']) for g in thesen_vers), 'thesen_alt': len(thesen['alt']),
                   # 1.5: Zahlen für die Start-Karten „Themen A–Z“ und „Überschneidungen“ (die Daten selbst erst bei Bedarf)
                   'stichworte': len(lies(AUS / 'stichworte.json')['w']),
                   'ueberschneidungen': len(lies(AUS / 'ueberschneidungen.json')['e'])},
        'status_z': dict(Counter(e['status'] for e in notizen)),
        'kat': [{'k': k, 'n': v[0], 't': v[1], 'z': len(kat_liste[k])} for k, v in KATEGORIEN.items()],
        'leit': [{'k': g, 'n': n, 'kat': ks, 'z': leit_basis[g]} for g, (n, ks) in LEIT.items()],
        'einleitung': EINLEITUNG,
        'suren': index_suren,
    }
    schreib(AUS / 'index.json', index)

    # --- Prüfungen
    pruefen(vz, notizen, nach_id, themen_obj)
    netz_pruefen(vz, nach_id, themen_obj)
    privat_pruefen(Q)
    sw_eintragen()

    # --- Bericht
    print()
    groesse = sum(f.stat().st_size for f in AUS.rglob('*.json'))
    print(f'Ausgabe: {len(list(AUS.rglob("*.json")))} Dateien, {groesse / 1e6:.1f} MB '
          f'(index.json {(AUS / "index.json").stat().st_size / 1e3:.0f} kB, '
          f'suche-de.json {(AUS / "suche-de.json").stat().st_size / 1e6:.2f} MB)')
    print(f'Themen: {len(themen_liste)}  Thesen: {len(thesen["dossier"])} aus Dossiers, '
          f'{sum(len(g["eintraege"]) for g in thesen_vers)} an Versen in {len(thesen_vers)} Gruppen, '
          f'{len(thesen["alt"])} aus der ersten Recherche')
    if WARNUNGEN:
        print(f'\n{len(WARNUNGEN)} Hinweis(e):')
        for w in WARNUNGEN[:80]:
            print('  -', w)
        if len(WARNUNGEN) > 80:
            print(f'  … und {len(WARNUNGEN) - 80} weitere')
    if FEHLER:
        print(f'\n{len(FEHLER)} FEHLER:')
        for w in FEHLER[:80]:
            print('  !', w)
        sys.exit(1)
    print('\nOK – alle Prüfungen bestanden.')
    if PRIVAT_HART and '--streng' in sys.argv:
        sys.exit(3)


# ---------------------------------------------------------------- Register (1.5): Volltext-Suche Themen, Index A–Z, Überschneidungen
def kurztitel(t):
    return re.split(r'[–:]', t)[0].strip()


def sortier_wort(w):
    w = re.sub(r'^[„"\'‚]+', '', w)
    w = re.sub(r'^(al|as|an|ar|at|ad)-', '', w)
    return norm(w)


def register_bauen(Q, themen_obj):
    reg = Q / 'register'
    tt = {k: kurztitel(o['titel']) for k, o in themen_obj.items()}
    # 1. Volltext der Themen: [key, anker, titel, text] – anker '' = ganzes Thema, abN, tabN, sek-…
    th, thx = [], []
    for key, o in themen_obj.items():
        th.append([key, '', o['titel'], o.get('kurz', '')])
        for i, a in enumerate(o['abschnitte']):
            teile = [a['text'], a.get('frage', ''), a.get('einwand', ''), a.get('antwort', '')]
            th.append([key, f'ab{i}', a['titel'], ' '.join(x for x in teile if x)])
        for i, tb in enumerate(o['tabellen']):
            th.append([key, f'tab{i}', tb['titel'] or 'Tabelle', ' · '.join(' | '.join(z) for z in tb['zeilen'])])
        if o['korrekturen']:
            th.append([key, 'sek-korrekturen', 'Korrekturen: Das stimmt so nicht',
                       ' '.join((k['behauptung'] + ' – ' + k['richtig']).strip(' –') for k in o['korrekturen'])])
        if o.get('diskussion'):
            th.append([key, 'sek-diskussion', 'Für Diskussionen: Einwand und Antwort',
                       ' '.join(' '.join([d['titel'], d.get('frage', ''), d['einwand'], d['antwort']]) for d in o['diskussion'])])
        for x in o['thesen']:      # Feld „these“: Wortlaut der These (die Privatsphäre-Prüfung kennt das Feld)
            thx.append({'k': key, 'these': x['these'], 'b': x.get('bewertung', '')})
    # 2. Stichwörter (Index A–Z): Ziele prüfen, Titel immer frisch aus dem Dossier
    sw = []
    p = reg / 'stichwortindex.json'
    if p.exists():
        roh = lies(p)
        for wort, ziele in roh.items():
            zs = []
            for z in liste(ziele):
                k, i = z.get('dossier'), z.get('abschnitt')
                if k not in themen_obj or not isinstance(i, int) or not (0 <= i < len(themen_obj[k]['abschnitte'])):
                    fehler(f'Stichwort „{wort}“: Ziel {k}/{i} fehlt')
                    continue
                if [k, i] not in zs:
                    zs.append([k, i])
            if zs:
                sw.append([s(wort), zs])
        sw.sort(key=lambda x: sortier_wort(x[0]))
    else:
        warn('register/stichwortindex.json fehlt – kein Index A–Z')
    schreib(AUS / 'suche-themen.json', {'t': th, 'th': thx, 'tt': tt, 'sw': sw})
    ab = {k: [a['titel'] for a in o['abschnitte']] for k, o in themen_obj.items() if o['art'] == 'dossier'}
    schreib(AUS / 'stichworte.json', {'w': sw, 'ab': ab, 'tt': tt})
    # 3. Überschneidungen und Entdeckungen
    p = reg / 'ueberschneidungen.json'
    ue = []
    if p.exists():
        for e in liste(lies(p).get('eintraege')):
            z = e.get('ziel') or {}
            k, i = z.get('dossier'), z.get('abschnitt')
            if k not in themen_obj or not isinstance(i, int) or not (0 <= i < len(themen_obj[k]['abschnitte'])):
                fehler(f'Überschneidung {e.get("id")}: Ziel {k}/{i} fehlt')
                continue
            urteil = s(e.get('urteil')).lower()
            if urteil not in ('belegt', 'umstritten', 'widerlegt', 'offen'):
                fehler(f'Überschneidung {e.get("id")}: Urteil „{urteil}“ unbekannt')
                continue
            ue.append({'id': s(e.get('id')), 'titel': s(e.get('titel')), 'satz': s(e.get('satz')), 'urteil': urteil,
                       'd': k, 'i': i, 'at': themen_obj[k]['abschnitte'][i]['titel'], 'dt': tt[k],
                       'sw': [s(x) for x in liste(e.get('stichworte'))],
                       'q': s(e.get('quelle')), **({'u': s(e['quelle_url'])} if s(e.get('quelle_url')) else {})})
    else:
        warn('register/ueberschneidungen.json fehlt')
    schreib(AUS / 'ueberschneidungen.json', {'e': ue})
    print(f'Register: {len(th)} Themen-Suchteile, {len(sw)} Stichwörter ({sum(len(z) for _, z in sw)} Ziele), '
          f'{len(ue)} Überschneidungen')


# ---------------------------------------------------------------- Thesen-Kasten in den Notizen
# Die App soll den Koran in den Mittelpunkt stellen, nicht die Thesen des Initiators. Darum wandern Passagen wie
# „These Xander („…“): teilweise gestützt – … Gegenposition: …“ aus Text/Psychologie/Wissenschaft/Vergleich in das
# Feld „th“ (Kasten „Geprüfte These“ am Ende der Notiz). Es wird nichts gelöscht und nichts umformuliert: Die Sätze
# werden nur verschoben (beim Abtrennen eines Satzteils schließt ein Punkt den verbleibenden Satz).
# Grenzen: Beginnt die These einen Satz, gehört der Rest des Absatzes dazu (Begründung, Gegenposition), außer ein
# Satz beginnt erkennbar ein neues Thema (STOPP). Steht sie mitten im Satz oder in Klammern, wandert nur dieser Teil.
NAME_RE = re.compile(r'(?<![A-Za-zÄÖÜäöüß])Xanders?\b')
ABK = {'z', 'b', 'u', 'a', 'v', 'd', 'h', 'bzw', 'vgl', 'ca', 'chr', 'jh', 'jhs', 'nr', 's', 'hg', 'kap', 'ff', 'f',
       'etc', 'usw', 'vs', 'evtl', 'ggf', 'sog', 'bspw', 'bd', 'dr', 'prof', 'st', 'ps', 'mt', 'mk', 'lk', 'joh', 'n',
       'hl', 'abs', 'anm', 'ebd', 'jahrhundert', 'jahrhunderts'}
STOPP = re.compile(r'(Schön|Positiv|Bemerkenswert|Auffällig|Wichtig:|Historisch|Die Kopfzeile|Auch die „|Die Gegner|'
                   r'Die spätere Überlieferung|Der Abschnitt|Das Berührungsgebot|Die Verbindung|Fragenketten|'
                   r'Sprachlich|Stilistisch|Unabhängig davon|Davon abgesehen|In \d{1,3}:\d|\(?\d{1,3}:\d{1,3})')
WEITER = re.compile(r'(Gegenposition|Gegenstimme|Bewertung|Einschränkung|Muslimische Gegenposition)\s*:')
WEITER2 = re.compile(r'(Andere|Manche|Viele|Muslime|Muslimische|Für Gläubige|Gläubige)\b')
KASTEN_Z = Counter()


def satz_grenzen(p):
    """Anfangsindizes aller Sätze außer dem ersten (Punkt/Fragezeichen + Leerraum + Großbuchstabe, „, ( oder Ziffer)."""
    out = []
    for m in re.finditer(r'[.!?…]["“”»‘’)]*\s+(?=[A-ZÄÖÜ„‚(\d])', p):
        wort = re.search(r'([\wÄÖÜäöüß]+)\.?["“”»‘’)]*$', p[:m.start() + 1])
        w = wort[1].lower() if wort else ''
        if p[m.start()] == '.' and (w in ABK or len(w) == 1 or (w.isdigit() and re.match(r'\s+(Jh|Jahrh)', p[m.end() - 1:]))):
            continue
        out.append(m.end())
    return out


def satz_schluss(t):
    t = t.strip()
    if t and not re.search(r'[.!?…]["“”»‘’)]*$', t):
        t += '.'
    return t[:1].upper() + t[1:]


def absatz_teilen(p):
    """Gibt (Absatz ohne Thesen, [Passagen]) zurück."""
    passagen = []
    pos = 0
    while True:
        mt = THESE_RE.search(p, pos)
        mn = NAME_RE.search(p, pos)
        if mt and mn and mn.start() < mt.start() and not (mt.start() <= mn.start() < mt.end()):
            m, art = mn, 'name'
        elif mt:
            m, art = mt, 'these'
        elif mn:
            m, art = mn, 'name'
        else:
            break
        a = m.start()
        grenzen = satz_grenzen(p)
        s0 = max([0] + [g for g in grenzen if g <= a])
        # in Klammern?  „… kein Beweis (These Xander zum Selbstbeweis: gestützt).“
        tief, kl = 0, None
        for i in range(a - 1, s0 - 1, -1):
            if p[i] == ')':
                tief += 1
            elif p[i] == '(':
                if tief == 0:
                    kl = i
                    break
                tief -= 1
        if kl is not None:
            tief, z = 0, None
            for i in range(kl + 1, len(p)):
                if p[i] == '(':
                    tief += 1
                elif p[i] == ')':
                    if tief == 0:
                        z = i
                        break
                    tief -= 1
            if z is not None:
                passagen.append(satz_schluss(p[kl + 1:z]))
                vor = p[:kl].rstrip()
                p = vor + p[z + 1:]
                pos = len(vor)
                continue
        # mitten im Satz nach „ – “ oder „; “?  Dann bleibt der erste Satzteil im Text (mit Punkt geschlossen).
        seg = p[s0:a]
        cut = max(seg.rfind(' – '), seg.rfind('; '))
        if cut >= 0 and not re.match(r'(was|wie|genau|womit|wobei|worauf)\b', seg[cut + 2:].lstrip()):
            kopf = p[:s0 + cut].rstrip()
            if not re.search(r'[.!?…]["“”»‘’)]*$', kopf):
                kopf += '.'
            start = s0 + cut + (3 if seg[cut:cut + 3] == ' – ' else 2)
            mitte = True
        else:
            kopf, start = p[:s0].rstrip(), s0
            mitte = cut >= 0 or a > s0          # „Für These Xander (…) ist das ein gutes Beispiel …“
        # Ende
        folgende = [g for g in satz_grenzen(p) if g > m.end()]
        if art == 'these' and not mitte:
            ende = len(p)
            for g in folgende:
                if STOPP.match(p, g):
                    ende = g
                    break
        else:
            ende = folgende[0] if folgende else len(p)
            gegen = False
            for g in folgende[1:] + [len(p)]:      # direkt folgende „Gegenposition: …“ (und „Andere …“) gehört dazu
                if ende < len(p) and (WEITER.match(p, ende) or (gegen and WEITER2.match(p, ende))):
                    gegen = True
                    ende = g
                else:
                    break
        passagen.append(satz_schluss(p[start:ende]))
        rest = p[ende:].lstrip()
        p = (kopf + ' ' + rest).strip() if kopf else rest
        pos = len(kopf) + (1 if kopf else 0)
    return p, passagen


def thesen_kasten(notizen):
    for e in notizen:
        th = []
        for fld in ('text', 'psy', 'wiss', 'vgl'):
            if not e[fld] or not (THESE_RE.search(e[fld]) or NAME_RE.search(e[fld])):
                continue
            vorher = re.sub(r'\s+', '', e[fld])
            absaetze, neu = [], []
            for p in e[fld].split('\n\n'):
                rest, ps = absatz_teilen(p)
                neu += ps
                if rest.strip():
                    absaetze.append(rest.strip())
            e[fld] = '\n\n'.join(absaetze)
            th += neu
            KASTEN_Z[fld] += len(neu)
            # nichts verloren? (nur Leerraum und eingefügte Satzpunkte dürfen sich ändern)
            nachher = re.sub(r'\s+', '', e[fld] + ''.join(neu))
            weg = Counter(vorher.lower()) - Counter(nachher.lower())
            dazu = Counter(nachher.lower()) - Counter(vorher.lower())
            if set(weg) - set('–;()') or set(dazu) - set('.'):
                fehler(f'Thesen-Kasten {e["id"]} ({fld}): Zeichen gingen verloren oder kamen dazu: '
                       f'weg {dict(weg)}, dazu {dict(dazu)}')
        if th:
            e['th'] = [{'t': x} for x in th]
            KASTEN_Z['notizen'] += 1
    leer = sum(1 for e in notizen if e.get('th') and not e['text'])
    print(f'Thesen-Kasten: {sum(len(e.get("th", [])) for e in notizen)} Passagen aus dem Fließtext von '
          f'{KASTEN_Z["notizen"]} Notizen verschoben (Text {KASTEN_Z["text"]}, Psychologie {KASTEN_Z["psy"]}, '
          f'Wissenschaft {KASTEN_Z["wiss"]}, Vergleich {KASTEN_Z["vgl"]}); {leer} Notizen ohne eigenen Text danach')
    rest = [e['id'] for e in notizen for f in ('text', 'psy', 'wiss', 'vgl') if NAME_RE.search(e[f])]
    if rest:
        warn(f'Xander noch im Fließtext: {rest[:20]}')


def kurztext(t, n):
    t = re.sub(r'\s+', ' ', t)
    return t if len(t) <= n else t[:n].rsplit(' ', 1)[0] + ' …'


# ---------------------------------------------------------------- Thesen an Versen
THESE_RE = re.compile(r'These(?: von)? Xanders?\s*(\((?:[^()]|\([^()]*\))*\))?\s*:?\s*')
GRUPPEN = [
    ('zwang', ['kein zwang']),
    ('arabisch', ['klares arabisch', 'klar', 'gelehrte']),
    ('selbstbeweis', ['beweist sich selbst', 'selbst beweist', 'zirkel', 'selbstbezeugung']),
    ('afrika', ['afrika', 'krone der schöpfung']),
    ('ausschmuecken', ['schmücken', 'ausgeschmückt', 'ego', 'aufmerksamkeit']),
    ('moral', ['moral', 'menschenverstand']),
    ('erlaubt', ['erst erlaubt', 'dann verboten', 'anders geregelt', 'stufenweise']),
    ('zeugen', ['ohne zeugen', 'zeitzeugen', 'wunder']),
    ('braeuche', ['kaaba', 'umlauf', 'schwarzer stein', 'hajj', 'bräuche', 'übernommen', 'übernahme', 'riten']),
    ('vergleichen', ['vergleichen', 'getrennt prüfen', 'nebeneinander']),
    ('wissenschaft', ['wissenschaft', 'beobachtet', 'embryo', 'blutklumpen']),
    ('tradition', ['tradition', 'heiratsdruck']),
    ('kritiker', ['kritiker']),
    ('terror', ['terror', 'reform', 'trainiert', 'indoktrin', 'konditioniert']),
    ('scheidung', ['scheidung', 'ehebruch']),
    ('wuerde', ['menschenwürde', 'anfassen']),
    ('schlagen', ['schubsen', 'schlagen']),
    ('zelle', ['zelle', 'gefängnis']),
    ('daemonen', ['dämon', 'alte götter', 'verteufel']),
    ('schwein', ['schwein']),
    ('rituale', ['ritual', 'zwänge', 'gebete', 'waschung']),
    ('masse', ['massenpsychose', 'masse']),
    ('schock', ['schock', 'naturphänomen', 'naturerlebnis', 'nahtod', 'gott spricht']),
    ('geklebt', ['zusammengeklebt', 'zusammengetragen', 'uthman', 'zusammengesetzt']),
    ('wer', ['wer erzählt', 'interesse', 'historizität']),
]


def ampel(b):
    """Kurzurteil aus dem ersten Satzteil der Bewertung (vor „–“, „.“, „;“, „:“)."""
    m = re.search(r'Bewertung:\s*', b[:200])
    if m:
        b = b[m.end():]
    head = re.split(r'\s[–—]\s|[.;:]\s|[.;:]$', b.strip())[0].lower()[:130]
    if re.search(r'nicht gestützt|nicht belegt|nicht haltbar|gegenbeispiel|steht dem entgegen|weder .{0,40}stützen'
                 r'|widerspricht', head):
        return 'nicht gestützt'
    if re.search(r'teilweise|teils|zum teil|eingeschränkt|bedingt', head):
        return 'teilweise'
    if re.search(r'gestützt|trifft (hier )?zu|bestätigt|stützt|passt', head):
        return 'gestützt'
    if re.search(r'\boffen\b', head):
        return 'offen'
    return 'ohne'


def satz_bis_ende(t, start, maxlen=420):
    rest = t[start:]
    m = re.search(r'(?<=[.!?])\s+(?=[A-ZÄÖÜ„])', rest[40:]) if len(rest) > 40 else None
    end = (m.start() + 40) if m else len(rest)
    out = rest[:end].strip()
    return out if len(out) <= maxlen else out[:maxlen].rsplit(' ', 1)[0] + ' …'


def thesen_aus_notizen(notizen):
    gruppen = defaultdict(list)
    for e in notizen:
        for fld in ('text', 'psy', 'wiss', 'vgl'):
            t = e[fld]
            for m in THESE_RE.finditer(t):
                label = m.group(1)[1:-1].strip() if m.group(1) else ''
                rest = t[m.end():]
                if not label:                     # „These Xander: „…“ – …“ oder „These Xander: Satz. Bewertung“
                    mm = re.match(r'„([^“]{3,140})“\s*[:–-]?\s*', rest) or re.match(r'([^.:]{3,140})[.:]\s*', rest)
                    if mm:
                        label, rest = mm[1].strip(), rest[mm.end():]
                bew = satz_bis_ende(rest, 0)
                if label.startswith('„') and label.endswith('“') and label[1:-1].count('„') == label[1:-1].count('“'):
                    label = label[1:-1].strip()
                hay = (label + ' ' + bew[:60]).lower()
                g = next((k for k, ws in GRUPPEN if any(w in hay for w in ws)), 'weitere')
                gruppen[g].append({'id': e['id'], 'ref': e['ref'], 'titel': e['titel'],
                                   'label': label, 'bewertung': bew, 'status': ampel(bew)})
    out = []
    for k, ws in GRUPPEN + [('weitere', [])]:
        if k not in gruppen:
            continue
        ein = gruppen[k]
        lab = Counter(x['label'] for x in ein if x['label']).most_common(1)
        label = lab[0][0] if lab else 'Weitere Thesen'
        if k == 'weitere':
            label = 'Weitere Thesen'
        label = label[:1].upper() + label[1:]
        out.append({'key': k, 'label': label, 'z': dict(Counter(x['status'] for x in ein)), 'eintraege': ein})
    out.sort(key=lambda g: -len(g['eintraege']))
    return out


# ---------------------------------------------------------------- Themen
def verse_liste(xs, vz, wo):
    out = []
    for v in liste(xs):
        for t in refs_lesen(v, vz, wo):
            r = ref_text(t)
            if r not in out:
                out.append(r)
    return out


def ampel_dossier(st):
    st = s(st).lower()
    if 'nicht' in st:
        return 'nicht gestützt'
    if 'teil' in st:
        return 'teilweise'
    if 'gestützt' in st or 'gestuetzt' in st:
        return 'gestützt'
    if 'offen' in st:
        return 'offen'
    return 'ohne'


def korrektur_alt(t):
    """Ältere Recherche: „Im Chat hieß es, …“ -> neutral formulieren und in Behauptung/Richtig teilen."""
    t = s(t)          # s() hat solche Hinweise schon neutral formuliert
    def richtig(r):        # „Das ist falsch:“ sagt schon die Karte – nur den Inhalt behalten
        r = re.sub(r'^(Das ist falsch|Falsch)\s*[:.]\s*', '', r.strip())
        return r[:1].upper() + r[1:]
    m = re.search(r'(?<=[.“])\s+(?=(Das ist|Richtig|Präziser|Belegt|Dafür|Tatsächlich|Falsch))', t)
    if m:
        return {'behauptung': t[:m.start()].strip(), 'richtig': richtig(t[m.end():])}
    m = re.search(r'(?<=[.!?“])\s+(?=[A-ZÄÖÜ])', t)
    if m:
        return {'behauptung': t[:m.start()].strip(), 'richtig': richtig(t[m.end():])}
    return {'behauptung': '', 'richtig': t}


# Kurznamen, mit denen Dossiers einander im Text nennen („siehe Dossier „Kaaba““) -> Schlüssel (1.5: werden in der App Links)
DOSSIER_NAMEN = {
    'Adam und Eva': 'adam_eva', 'Astrologie': 'astrologie', 'El, Elohim, Allah': 'elohim_allah', 'Entstehung': 'entstehung',
    'Frauen': 'frauen_trauma', 'Gewalt': 'gewalt', 'Halal und haram': 'halal_haram', 'Kaaba': 'kaaba',
    'Kaaba und Mekka': 'kaaba', 'Legenden': 'legenden', 'Psychologie': 'psychologie',
    'Religion vor den Religionen': 'vorgeschichte_weltbilder', 'Religionsvergleich': 'religionen_vergleich',
    'Schwein': 'schwein', 'Struktur': 'struktur', 'Überlieferung': 'ueberlieferung', 'Vorläufer': 'vorlaeufer',
    'Wissen der Antike': 'wissen_der_antike', 'Wissenschaftswunder': 'wissenschaft', 'Wunder': 'wunder',
    'Älteste Schriften': 'aelteste_schriften',
}
DOSSIER_NAME_RX = re.compile(r'Dossiers? „([^“]{2,40})“')


def themen_bauen(Q, vz):
    liste_out, objs = [], OrderedDict()
    for f in sorted((Q / 'dossiers').glob('*.json')):
        d = lies(f)
        key = s(d.get('key')) or f.stem
        key = re.sub(r'[^a-z0-9_-]', '', key.lower()) or f.stem
        obj = {
            'key': key, 'art': 'dossier', 'titel': s(d.get('titel')) or key, 'kurz': s(d.get('kurz')),
            'abschnitte': [], 'tabellen': [], 'korrekturen': [], 'thesen': [], 'diskussion': [],
        }
        for i, a in enumerate(liste(d.get('abschnitte'))):
            if not isinstance(a, dict):
                continue
            st = s(a.get('status')).lower()
            obj['abschnitte'].append({
                'titel': s(a.get('titel')) or f'Abschnitt {i + 1}', 'text': s(a.get('text')),
                'verse': verse_liste(a.get('verse'), vz, f'{f.name} Abschnitt {i + 1}'),
                'status': st if st in STATUS else '', 'quellen': quellen_lesen(a.get('quellen')),
                'frage': s(a.get('frage')),
            })
        for t in liste(d.get('tabellen')):
            if not isinstance(t, dict):
                continue
            sp = [s(x) for x in liste(t.get('spalten'))]
            zeilen = [[s(c) for c in liste(z)] for z in liste(t.get('zeilen')) if liste(z)]
            if sp and zeilen:
                zeilen = [z + [''] * (len(sp) - len(z)) if len(z) < len(sp) else z[:len(sp)] for z in zeilen]
                obj['tabellen'].append({'titel': s(t.get('titel')), 'spalten': sp, 'zeilen': zeilen})
        for k in liste(d.get('korrekturen')):
            if isinstance(k, dict) and (s(k.get('behauptung')) or s(k.get('richtig'))):
                obj['korrekturen'].append({'behauptung': s(k.get('behauptung')), 'richtig': s(k.get('richtig'))})
        for t in liste(d.get('thesen_xander')):
            if isinstance(t, dict) and s(t.get('these')):
                these = re.sub(r'^These(?: von)? Xanders?\s*[:–-]\s*', '', s(t.get('these')))
                obj['thesen'].append({'these': these[:1].upper() + these[1:], 'bewertung': s(t.get('bewertung')),
                                      'status': ampel_dossier(t.get('status'))})
        objs[key] = obj

    # ältere Recherche
    alt = {}
    for feld in ('text', 'geschichte', 'braeuche'):
        p = Q.parent / 'daten' / f'{feld}.json'
        if not p.exists():
            warn(f'Ältere Recherche fehlt: {p.name}')
            continue
        for t in liste(lies(p).get('themen')):
            if isinstance(t, dict) and t.get('id'):
                alt[t['id']] = (feld, t)

    def alt_abschnitt(t, wo):
        refs = []
        for st in liste(t.get('stellen')):
            r = s(st.get('ref') if isinstance(st, dict) else st)
            r = re.sub(r'\s*\(.*$', '', r)
            if re.match(r'^(Q\s*)?\d{1,3}:\d', r):
                refs += [x for x in verse_liste(r, vz, wo) if x not in refs]
        sich = s(t.get('sicherheit')).lower()
        sich = {'spekulativ': 'deutung'}.get(sich, sich)
        text = s(t.get('kurz'))
        if s(t.get('text')):
            text = (text + '\n\n' + s(t.get('text'))).strip()
        return {
            'titel': s(t.get('titel')), 'text': text, 'verse': refs,
            'status': sich if sich in STATUS else '', 'quellen': quellen_lesen(t.get('belege')),
            'frage': s(t.get('frage')),
            'einwand': s(t.get('gegenargument')), 'antwort': s(t.get('antwort')),
        }

    for tid, key in DUBLETTEN.items():
        if tid not in alt:
            continue
        if key not in objs:
            warn(f'Dubletten-Ziel fehlt: {key} (für {tid})')
            continue
        feld, t = alt.pop(tid)
        if s(t.get('gegenargument')) and s(t.get('antwort')):
            objs[key]['diskussion'].append({
                'titel': s(t.get('titel')), 'frage': s(t.get('frage')), 'einwand': s(t.get('gegenargument')),
                'antwort': s(t.get('antwort')), 'these': s(t.get('these_xander')),
                'quellen': quellen_lesen(t.get('belege')),
            })

    for key, titel, kurz, felder in SAMMLUNGEN:
        obj = {'key': key, 'art': 'sammlung', 'titel': titel, 'kurz': kurz, 'abschnitte': [], 'tabellen': [],
               'korrekturen': [], 'thesen': [], 'diskussion': []}
        for tid, (feld, t) in list(alt.items()):
            if feld not in felder:
                continue
            obj['abschnitte'].append(alt_abschnitt(t, f'{feld}/{tid}'))
            if s(t.get('korrektur')):
                obj['korrekturen'].append(korrektur_alt(t['korrektur']))
            if s(t.get('these_xander')):
                obj['thesen'].append({'these': s(t['these_xander']), 'bewertung': '', 'status': 'ohne',
                                      'abschnitt': s(t.get('titel'))})
        if obj['abschnitte']:
            objs[key] = obj

    # Dossier-Verweise im Text: Name -> Schlüssel (nur die, die in diesem Thema vorkommen und die es gibt)
    for key, obj in objs.items():
        dn = {}
        for _, txt in strings({k: v for k, v in obj.items() if k not in ('key', 'art')}):
            for m in DOSSIER_NAME_RX.finditer(txt):
                ziel = DOSSIER_NAMEN.get(m[1])
                if ziel in objs and ziel != key:
                    dn[m[1]] = ziel
                elif m[1] not in DOSSIER_NAMEN:
                    warn(f'{key}: Dossier-Verweis „{m[1]}“ unbekannt (kein Link)')
        if dn:
            obj['dn'] = dn

    for key, obj in objs.items():
        liste_out.append({
            'key': key, 'art': obj['art'], 'titel': obj['titel'], 'kurz': kurztext(obj['kurz'], 330),
            'z': {'abschnitte': len(obj['abschnitte']), 'tabellen': len(obj['tabellen']),
                  'korrekturen': len(obj['korrekturen']), 'thesen': len(obj['thesen'])},
            'verse': sum(len(a['verse']) for a in obj['abschnitte']),
        })
    return liste_out, objs


# ---------------------------------------------------------------- Prüfungen
def pruefen(vz, notizen, nach_id, themen_obj):
    # 1. JSON gültig + Verse vollständig
    gesamt = 0
    for nr in vz:
        p = AUS / 's' / f'{nr:03d}.json'
        try:
            d = lies(p)
        except Exception as ex:  # noqa: BLE001
            fehler(f'JSON ungültig: {p.name}: {ex}')
            continue
        if len(d['v']) != vz[nr]:
            fehler(f'Sure {nr}: {len(d["v"])} statt {vz[nr]} Verse')
        for i, v in enumerate(d['v']):
            if not v[0] or not v[1]:
                fehler(f'{nr}:{i + 1} ohne ar/de')
        gesamt += len(d['v'])
        for a, js in d['anker'].items():
            for j in js:
                if j >= len(d['notizen']):
                    fehler(f'Sure {nr}: Anker {a} zeigt ins Leere')
    if gesamt != 6236:
        fehler(f'Verszahl {gesamt} statt 6236')
    else:
        print('Prüfung: 6236 Verse mit Arabisch und Deutsch ✓')
    # 2. alle Notiz-Verweise existieren (Anker + Querverweise)
    for e in notizen:
        for (su, a, b) in e['teile']:
            if su not in vz or not (1 <= a <= b <= vz[su]):
                fehler(f'{e["id"]}: Verweis {su}:{a}-{b} existiert nicht')
        for q in e['qv']:
            su, rest = q.split(':')
            a = int(rest.split('-')[0])
            if int(su) not in vz or a > vz[int(su)]:
                fehler(f'{e["id"]}: Querverweis {q} existiert nicht')
    print(f'Prüfung: {len(notizen)} Notizen, alle Verweise gültig ✓' if not FEHLER else 'Prüfung: Verweise – siehe Fehler')
    # 3. alle Ausgabedateien lesbar
    n = 0
    for p in AUS.rglob('*.json'):
        try:
            lies(p)
            n += 1
        except Exception as ex:  # noqa: BLE001
            fehler(f'JSON ungültig: {p}: {ex}')
    print(f'Prüfung: {n} JSON-Dateien gültig ✓')
    # 4. Thesen-Verweise
    th = lies(AUS / 'thesen.json')
    for g in th['vers']:
        for x in g['eintraege']:
            if x['id'] not in nach_id:
                fehler(f'Thesen-Verweis ins Leere: {x["id"]}')
    for t in th['dossier'] + th['alt']:
        if t['thema'] not in themen_obj:
            fehler(f'Thesen-Thema fehlt: {t["thema"]}')


PRIVAT_HART = []


def strings(o, key=''):
    if isinstance(o, str):
        yield key, o
    elif isinstance(o, dict):
        for k, v in o.items():
            yield from strings(v, k)
    elif isinstance(o, list):
        for v in o:
            yield from strings(v, key)


def privat_pruefen(Q):
    """grep über alle Ausgabedaten: private Namen/Begriffe, Gesundheitsangaben zu Xander, Kopien aus der privaten Notiz."""
    print('Privatsphäre-Prüfung …')
    shingles = set()
    for privat_md in sorted((Q.parent / 'notiz').glob('*.md')):       # alles in notiz/ ist privat
        w = re.findall(r'\w+', privat_md.read_text(encoding='utf-8').lower())
        shingles |= {' '.join(w[i:i + 9]) for i in range(len(w) - 8)}
    hinweise = []
    app_dateien = [APP / d[2:] for d in SCHALE if d.startswith('./') and len(d) > 2 and not d.startswith('./daten/')]
    app_dateien += [APP / 'sw.js', APP / 'orient.js']
    for p in sorted(AUS.rglob('*.json')) + [p for p in app_dateien if p.exists()]:
        txt = p.read_text(encoding='utf-8')
        low = txt.lower()
        for tok in set(re.findall(r'[a-zäöüß]+(?:-[a-zäöüß]+)*', low)):
            for v in {tok, tok.rstrip('s'), tok.rstrip('n'), tok.replace('-', '')}:
                if hashlib.sha256(v.encode()).hexdigest()[:16] in PRIVAT_HASH:
                    i = low.find(tok)
                    PRIVAT_HART.append(f'{p.relative_to(APP)}: privater Begriff „{tok}“ … {txt[max(0, i - 50):i + 50]!r}')
        for m in re.finditer(r'zwangsstörung von xander|xanders? (depression|zwang|erkrankung|diagnose)', low):
            PRIVAT_HART.append(f'{p.relative_to(APP)}: Gesundheitsangabe? {txt[max(0, m.start() - 60):m.end() + 60]!r}')
        # weich: „Xander“ und ein Gesundheitswort im selben Satz (bei JSON je Textfeld, nicht über Feldgrenzen hinweg)
        teile = [w for _, w in strings(lies(p))] if p.suffix == '.json' else [txt]
        for wert in teile:
            for satz in re.split(r'(?<=[.!?])\s+', wert):
                if 'Xander' in satz and GESUNDHEIT.search(satz):
                    hinweise.append(f'{p.relative_to(APP)}: {satz[:160]!r}')
        if shingles and p.suffix == '.json':
            # Thesen (Feld „these“/„label“ oder Satz mit „Xander“/„These“) dürfen Xanders Wortlaut tragen – sonst nichts.
            treffer = []
            for key, wert in strings(lies(p)):
                if key in ('these', 'label'):
                    continue
                for satz in re.split(r'(?<=[.!?])\s+', wert):
                    if 'Xander' in satz or 'These' in satz:
                        continue
                    w = re.findall(r'\w+', satz.lower())
                    if any(' '.join(w[i:i + 9]) in shingles for i in range(len(w) - 8)):
                        treffer.append(satz[:140])
            if treffer:
                PRIVAT_HART.append(f'{p.relative_to(APP)}: {len(treffer)} Satz/Sätze wörtlich wie in der privaten '
                                   f'Notiz, ohne Kennzeichnung als These: {treffer[0]!r}')
    allg = Counter()
    for p in AUS.rglob('*.json'):
        low = p.read_text(encoding='utf-8').lower()
        for w in ('depression', 'zwangsstörung'):
            allg[w] += low.count(w)
    if sum(NEUTRAL_Z.values()):
        print(f'  {sum(NEUTRAL_Z.values())} Hinweis(e) auf private Gespräche in den Quelldaten neutral '
              f'umformuliert (Quelle bitte bei Gelegenheit selbst bereinigen)')
    if PRIVAT_HART:
        print(f'  WARNUNG Privatsphäre ({len(PRIVAT_HART)}):')
        for x in PRIVAT_HART[:30]:
            print('   !!', x)
    else:
        print('  keine privaten Namen, keine Gesundheitsangaben über Xander, keine Kopie der privaten Notiz ✓')
    if hinweise:
        print(f'  Hinweis: {len(hinweise)} Sätze nennen Xander und ein Gesundheitswort – bitte kurz ansehen '
              f'(meist Thesen über Rituale, nicht über ihn):')
        for x in hinweise[:12]:
            print('   ·', x)
    if any(allg.values()):
        print(f'  Info: allgemeine Fachbegriffe in den Texten (nicht auf Xander bezogen): '
              + ', '.join(f'„{k}“ {v}×' for k, v in allg.items() if v))


# ---------------------------------------------------------------- Arabische Leser (Fassung 1.2)
# Fertige Daten aus religion/v2/arabisch/app (gebaut und geprüft von bau_arabisch.py, siehe PLAN-ARABISCH.md).
# Der Mushaf-Text wird Byte für Byte kopiert (Tanzil-Lizenz: nur unverändert weitergeben).
AR_EXTRA = ['./orient.js', './schrift/amiri-quran-arabic.woff2', './schrift/OFL.txt', './lizenz-tanzil.txt']


def arabisch_kopieren(Q, vz):
    qa = Q / 'arabisch' / 'app'
    if not (qa / 'meta.json').exists():
        warn('arabisch/app fehlt – Mushaf-Schrift und arabische Orientierung nicht eingebaut')
        return None
    meta = lies(qa / 'meta.json')
    (AUS / 'u').mkdir(parents=True, exist_ok=True)
    gz = 0
    for nr in range(1, 115):
        q = qa / 'u' / f'{nr:03d}.json'
        d = lies(q)
        if d.get('s') != nr or len(d.get('v', [])) != vz[nr]:
            fehler(f'arabisch u/{nr:03d}.json: {len(d.get("v", []))} Verse statt {vz[nr]}')
        if 'Tanzil' not in d.get('q', '') or 'tanzil.net' not in d.get('q', ''):
            fehler(f'arabisch u/{nr:03d}.json: Tanzil-Hinweis (q) fehlt')
        shutil.copyfile(q, AUS / 'u' / f'{nr:03d}.json')
    shutil.copyfile(qa / 'meta.json', AUS / 'ar-meta.json')
    # 1.3.1: App-Fassung werkzeug/orient.js (Grundlage arabisch/app/orient.js + Juzʾ-Namen, Ordnungszahlen, Surennamen)
    shutil.copyfile(HIER / 'orient.js' if (HIER / 'orient.js').exists() else qa / 'orient.js', APP / 'orient.js')
    shutil.copyfile(qa / 'lizenz-tanzil.txt', APP / 'lizenz-tanzil.txt')
    (APP / 'schrift').mkdir(exist_ok=True)
    for f in ('amiri-quran-arabic.woff2', 'OFL.txt'):
        shutil.copyfile(qa / 'schrift' / f, APP / 'schrift' / f)
    if len(meta.get('suren', [])) != 114 or [x[2] for x in meta['suren']] != [vz[n] for n in range(1, 115)]:
        fehler('ar-meta.json: Verszahlen passen nicht zur App')
    for k, n in (('juz', 30), ('viertel', 240), ('seite', 604)):
        if len(meta.get(k, [])) != n:
            fehler(f'ar-meta.json: {k} hat {len(meta.get(k, []))} statt {n} Einträge')
    import gzip
    gz = sum(len(gzip.compress((AUS / 'u' / f'{n:03d}.json').read_bytes())) for n in range(1, 115))
    print(f'Arabisch: 114 Mushaf-Suren (gz {gz / 1e3:.0f} kB gesamt), ar-meta.json, orient.js, Schrift '
          f'{(APP / "schrift" / "amiri-quran-arabic.woff2").stat().st_size / 1e3:.1f} kB – alles erst bei Bedarf geladen')
    if not meta.get('text', {}).get('pausenzeichen'):
        print('  Hinweis: Mushaf-Text noch ohne Pausenzeichen (Tanzil-Fassung mit Pausenzeichen siehe PLAN-ARABISCH.md)')
    return meta


# ---------------------------------------------------------------- Widerspruchs-Netz + Leit-Arten (Fassung 1.3)
# Nichts wird erfunden: Das Netz verknüpft nur Versangaben, die in Notizen, Dossiers und Thesen-Gruppen schon stehen.
# Die Art einer Verknüpfung ergibt sich aus dem Satz, in dem die Versangabe steht:
#   a  Aufhebung  – der Satz spricht von Aufhebung/Abrogation („… sei durch 3:85 aufgehoben“)
#   w  Widerspruch – der Satz spricht von Spannung/Widerspruch („Das steht in Spannung zu 3:85 …“)
#   g  Gegenstimme – der Satz gibt eine Gegenposition wieder („Andere Gelehrte lehnen die Aufhebung ab … (vgl. 60:8)“)
#   b  Bezug       – sonst (Querverweis, Parallele, „fast gleich 5:69“)
# Dazu Themen-Gruppen: Verse, die ein Dossier-Abschnitt oder eine Thesen-Prüfung gemeinsam behandelt.
# Je Sure eine kleine Datei daten/netz/NNN.json – die App lädt sie erst, wenn die Sure offen ist.
# 1.3.1-Netz: nur ausdrückliche Aussagen („X sei durch Y aufgehoben“, „Y hob X auf“, „Aufhebung (X durch Y)“). Die Lehre
# selbst („Gott hebt Verse auf“, „Lehre von der Aufhebung“), Zitate („Was Wir an Versen aufheben …“) und „hebt sie auf den
# Thron“ sind keine Aufhebung zwischen zwei Stellen.
NETZ_A = re.compile(r'\baufgehoben\b|abrogiert|'      # 1.3.1c-Netz
                    r'\b(?:heb(?:t|e|en)|hob(?:en)?)\b(?=[^.;]{0,60}\d+:\d+)[^.;]{0,90}\bauf(?=\s*[.,;:)–—]|\s*$)|'
                    r'\d+:\d+[^.;]{0,6}\b(?:hebt|hob)\b[^.;]{0,60}\bauf(?=\s*[.,;:)–—]|\s*$)|\baufhob(?:en)?\b|'
                    r'\baufhebende[nrs]? Vers|\bAufhebung (?:in|durch) (?:\w+ )?\d+:\d+|'
                    r'Aufhebung[^.;]{0,14}\d+:\d+[^.;]{0,24}\bdurch\b|nāsi[ḫch]|mansū[ḫch]', re.I)
NETZ_W = re.compile(r'Spannung|(?<!ohne )Widerspruch|Widersprüch|widerspricht(?![^.;]{0,30}\bnur,? wenn\b)|widersprochen|'
                    r'widersprüchlich|\bsteh(?:t|en)\b[^.;]{0,30}\bim Gegensatz\b|Gegensatz zu \d|'
                    r'unvereinbar|\bsteh(?:t|en) gegen\b|im Konflikt|kollidier|passt nicht zu|passen nicht zusammen|'
                    r'nicht vereinbar|beißt sich|\bhingegen\b|\bim Gegenteil\b|'
                    r'^Andere (?:Verse|Stellen|Suren)\b[^.]*\b(?:aber|dagegen|anders)\b', re.I)
# Gegenstimme: ausdrücklich so genannt, oder Gelehrte/Ausleger/Muslime widersprechen, lehnen ab, lesen anders
NETZ_G = re.compile(r'Gegenposition|Gegenstimme|[Mm]uslimische Sicht|aus muslimischer Sicht|Apologet|Verteidiger des|'
                    r'\bnicht aufgehoben\b|\bkeinen? Widerspruch\b|'
                    r'\b(?:Gelehrte|Ausleger|Theologen|Muslime|Kommentatoren|Exegeten|Andere|andere|Manche|manche|Viele|viele)\b'
                    r'(?! (?:Verse|Stellen|Suren|Völker|Propheten)\b)[^.;]{0,70}?\b(?:widersprechen|lehnen\b[^.;]{0,60}\bab\b|'
                    r'bestreiten|halten dagegen|entgegnen|lesen\b[^.;]{0,40}\banders|deuten\b[^.;]{0,40}\banders|'
                    r'verstehen\b[^.;]{0,40}\banders|sehen (?:darin )?keinen)')
NETZ_AEHNLICH = re.compile(r'(?:ähnlich|ebenso|fast gleich|wortgleich|gleichlautend|fast wörtlich|vgl\.|parallel|auch in|\(wie|\bwie in|\bsiehe(?: Notiz| auch)?)'
                           r'[^;]{0,24}$', re.I)
NETZ_REF = re.compile(r'(?<![\w:/.#])(\d{1,3}):(\d{1,3})(?:\s?[-–]\s?(\d{1,3}))?(?![\d:])')
# Bibel, Apokryphen, Mischna/Talmud: „Genesis 2:7“, „1. Kor 15:22“, „Sanhedrin 4:5“ sind keine Koranstellen
NETZ_BIBEL = re.compile(
    r'(?<![\wÄÖÜäöüß])(?:Gen|Genesis|Ex|Exodus|Lev|Levitikus|Num|Numeri|Dtn|Deuteronomium|Jos|Josua|Ri|Richter|Rut|Ruth|'
    r'Sam|Samuel|Kön|Könige|Chr|Chronik|Esr|Esra|Neh|Nehemia|Est|Ester|Esther|Ijob|Hiob|Ps|Psalm|Psalmen|Spr|Sprüche|'
    r'Koh|Kohelet|Prediger|Hld|Hoheslied|Jes|Jesaja|Jer|Jeremia|Klgl|Klagelieder|Ez|Ezechiel|Hesekiel|Dan|Daniel|Hos|'
    r'Hosea|Joel|Am|Amos|Obd|Obadja|Jona|Mi|Micha|Nah|Nahum|Hab|Habakuk|Zef|Zefanja|Hag|Haggai|Sach|Sacharja|Mal|'
    r'Maleachi|Mt|Matthäus|Mk|Markus|Lk|Lukas|Joh|Johannes|Apg|Apostelgeschichte|Röm|Römer|Kor|Korinther|Gal|Galater|'
    r'Eph|Epheser|Phil|Philipper|Kol|Kolosser|Thess|Thessalonicher|Tim|Timotheus|Tit|Titus|Phlm|Philemon|Hebr|Hebräer|'
    r'Jak|Jakobus|Petr|Petrus|Jud|Judas|Offb|Offenbarung|Mose|Makk|Makkabäer|Tob|Tobit|Jdt|Judit|Sir|Sirach|Weish|'
    r'Weisheit|Bar|Baruch|Henoch|Jubiläen|Sanhedrin|Avot|Abot|Berachot|Brachot|Schabbat|Shabbat|Joma|Yoma|Pesachim|'
    r'Megilla|Sota|Gittin|Ketubbot|Kidduschin|Baba|Bava|Mischna|Tosefta|Midrasch|Rabba|Pirke|Pirqe)\.?\s*$')
NETZ_KETTE = re.compile(r'^\s*(?:[,;]|und|sowie|f\.|ff\.|bzw\.)?\s*$')
NETZ_DEIXIS_MITTE = re.compile(r'\b(?:die(?:se)? Stelle|der Vers|dieser Vers|die Verse hier|hier)\b')
NETZ_DEIXIS = re.compile(r'^\s*(?:Das|Dies|Diese[rs]?|Der Vers|Die Verse|Die Stelle|Hier|Er|Es|Sie|Damit|Dazu|Darin|'
                         r'(?:Die|Eine|Diese)(?: \w+)? Spannung|'
                         r'Spannung|Widerspruch|Gegenstimme|Abrogation|Aufhebung|Zahlenspannung|Innerkoranisch)\b'
                         r'|\b(?:die(?:se)? Stelle|der Vers|dieser Vers|die Verse hier|hier)\b')
NETZ_RANG = {'a': 0, 'w': 1, 'g': 2, 'b': 3}
NETZ_Z = Counter()

# Leit-Arten: Rahmen, Zeichen und Kurz-Etikett an Suren, Versen, Notizen und Suchtreffern (nicht nur Farbe)
LEIT = OrderedDict([
    ('w', ('Widerspruch', ['widerspruch', 'naht', 'abrogation'])),
    ('s', ('Wissenschaft', ['wissenschaft'])),
    ('p', ('Psychologie', ['psychologie'])),
    ('h', ('Geschichte/Überlieferung', ['ueberlieferung', 'parallele', 'wunder'])),
    ('g', ('Gewalt', ['gewalt'])),
    ('e', ('Ethik & Recht', ['ethik', 'recht', 'frauen', 'andersglaeubige'])),
    ('l', ('Sprache', ['sprache'])),
])
LEIT_VON = {k: g for g, (_, ks) in LEIT.items() for k in ks}


LEIT_RANG = {g: i for i, g in enumerate(LEIT)}


def leit_von_kat(kats):
    """Leit-Art einer Notiz bzw. eines Verses: die Gruppe mit den meisten Kategorien; bei Gleichstand gilt die
    Reihenfolge von LEIT (Widerspruch, Wissenschaft, Psychologie, Geschichte, Gewalt, Ethik & Recht, Sprache) –
    so wie Xander die kritischen Arten genannt hat."""
    z = Counter(LEIT_VON[k] for k in kats if LEIT_VON.get(k))
    if not z:
        return ''
    return min(z, key=lambda g: (-z[g], LEIT_RANG[g]))


def leit_sure(kz, basis):
    """Leit-Art einer Sure: was hier im Verhältnis zum ganzen Koran am stärksten hervortritt (geglätteter Anteil
    geteilt durch den Anteil im ganzen Koran). Kleine Zahlen werden zum Durchschnitt hin gezogen (Glättung 6)."""
    z = Counter()
    for k, c in kz.items():
        if LEIT_VON.get(k):
            z[LEIT_VON[k]] += c
    n = sum(z.values())
    if not n:
        return ''
    ges = sum(basis.values())
    best, wert = '', 0
    for g in LEIT:
        p = basis[g] / ges
        q = (z[g] + 6 * p) / (n + 6)
        if z[g] >= 2 or n <= 3 and z[g]:
            if q / p > wert:
                best, wert = g, q / p
    return best or max(z, key=lambda g: z[g])


NETZ_ORD = re.compile(r'\s+(?:Jh|Jahrh|Mose|Kor|Buch|Sure|Vers|Teil|Kapitel|Makk|Sam|Kön|Chr|Thess|Tim|Petr|Joh|Jahrhundert)')


def netz_saetze(t):
    """Text in Sätze teilen. Anders als satz_grenzen() endet ein Satz auch nach einer Versangabe („… wie 9:5. In …“);
    Abkürzungen („vgl.“, „z. B.“) und Ordnungszahlen („18. Jh.“, „1. Mose“) beenden keinen Satz."""
    out = []
    for p in re.split(r'\n{2,}', t or ''):
        a = 0
        for m in re.finditer(r'[.!?…]["“”»‘’)]*\s+(?=[A-ZÄÖÜ„‚(\d])', p):
            wort = re.search(r'([\wÄÖÜäöüß]+)\.?["“”»‘’)]*$', p[:m.start() + 1])
            w = wort[1] if wort else ''
            if p[m.start()] == '.':
                if w.lower() in ABK or (len(w) == 1 and w.isalpha()):
                    continue
                if w.isdigit() and (NETZ_ORD.match(p, m.end() - 1) or not re.search(r':\d+$', p[:m.start()]) and len(w) <= 2
                                    and re.match(r'\s+[A-ZÄÖÜ][a-zäöüß]+\s+\d', p[m.end() - 1:])):
                    continue
            x = p[a:m.end()].strip()
            if x:
                out.append(x)
            a = m.end()
        x = p[a:].strip()
        if x:
            out.append(x)
    return out


def netz_refs(satz, vz):
    out, bibel_ende = [], -1
    for m in NETZ_REF.finditer(satz):
        if NETZ_BIBEL.search(satz[max(0, m.start() - 24):m.start()]) or (
                bibel_ende >= 0 and NETZ_KETTE.match(satz[bibel_ende:m.start()])):
            bibel_ende = m.end()          # „Genesis 2:7; 3:19“ – die zweite Angabe gehört auch zur Bibel
            continue
        bibel_ende = -1
        su, a = int(m[1]), int(m[2])
        b = int(m[3]) if m[3] else a
        if su in vz and 1 <= a <= vz[su]:
            out.append((su, a, max(a, min(b, vz[su])), m.start()))
    return out


def netz_auszug(satz, n=230, ref=None):
    """Kurzfassung des Satzes; steht die Zielstelle (ref) hinter dem Schnitt, ein Ausschnitt um sie herum (1.3.1)."""
    satz = re.sub(r'\s+', ' ', satz).strip()
    if len(satz) <= n:
        return satz
    p = satz.find(ref) if ref else -1
    if p < 0 or p + len(ref) <= n - 12:
        return satz[:n].rsplit(' ', 1)[0] + ' …'
    a = max(0, p - n // 2)
    if a > 0:
        a = satz.find(' ', a) + 1
    s = satz[a:a + n]
    if a + n < len(satz):
        s = s.rsplit(' ', 1)[0] + ' …'
    return ('… ' if a > 0 else '') + s


NETZ_LISTE = re.compile(r'\s*[)“”]?\s*(?:[,;]|und|sowie|oder|bzw\.)\s*(?:(?:in|zu|auf|nach)\s+)?[(„]?\s*')
NETZ_PAARWORT = re.compile(r'\bdurch\b|\bhabe\b|\bhätten?\b|\bhob\b|\baufgehoben\b|\baufhob|überholt|\bdagegen\b|\baber\b|'
                           r'\bsondern\b|\bwährend\b|\bgegenüber\b|\bwiderspr')
NETZ_ZITAT = re.compile(r'„[^“”„]*[“”]|‚[^‘’‚]*[‘’]|"[^"]*"')
NETZ_BIBELWORT = re.compile(r'Bibel|\bTora\b|Evangeli|Talmud|Midrasch|Targum')


def netz_ref_text(satz, pos):
    m = NETZ_REF.match(satz, pos)
    return satz[pos:m.end()] if m else ''


def netz_satzanfang(satz, pos, nach_ende=None):
    """Beginnt die Versangabe einen Satzteil („Spannung: 4:12 gibt …, 4:176 …“)? Nicht bei „zu 17:15 und 17:31“,
    „(9:5, 9:29)“ oder „gestützt auf 7:157 und 29:48“ – das sind Aufzählungen, kein Gegeneinander."""
    v = satz[:pos].rstrip()
    if v == '' or v[-1] in ':;,–—':
        return True
    return nach_ende is not None and v.endswith(' und') and pos - nach_ende > 12


def netz_art(satz, pos):
    """Art einer Versangabe aus ihrem Satzteil (bis zum nächsten „;“), sonst aus dem ganzen Satz."""
    a = satz.rfind(';', 0, pos) + 1
    e = satz.find(';', pos)
    teil = satz[a:e if e >= 0 else len(satz)]
    if NETZ_G.search(teil):
        return 'g'
    if NETZ_AEHNLICH.search(satz[max(a, pos - 30):pos]):
        return 'b'
    oz = NETZ_ZITAT.sub('„“', satz)          # 1.3.1: Wörter in Zitaten („viel Widerspruch“) zählen nicht
    for t in ((teil, satz) if teil != satz else (teil,)):
        t = NETZ_ZITAT.sub('„“', t)
        if NETZ_A.search(t):
            return 'a'
        if NETZ_W.search(t):
            # Bibel gegen Koran („weil die Bibel … dem Koran widerspricht“) ist keine Spannung zwischen zwei Koranstellen
            if NETZ_BIBELWORT.search(oz) and 'Spannung' not in oz:
                return 'b'
            return 'w'
    return 'b'


def netz_gegen(e):
    """Erste Gegenstimme in der Notiz (Satz, der eine Gegenposition wiedergibt) – damit sie im Netz sichtbar bleibt."""
    for fld in ('text', 'vgl', 'psy', 'wiss'):
        for satz in netz_saetze(e.get(fld, '')):
            if NETZ_G.search(satz) and len(satz) > 25:
                satz = re.sub(r'^(?:Muslimische )?(?:Gegenstimme|Gegenposition)( im Koran selbst)?\s*:\s*',
                              lambda m: 'Im Koran selbst: ' if m[1] else '', satz)
                return netz_auszug(satz[:1].upper() + satz[1:], 260)
    return ''


def netz_bauen(notizen, themen_obj, thesen_vers, vz):
    kanten = defaultdict(dict)       # (su, a) -> {(ziel-ref, quelle): [art, satz]}
    quellen, q_index = [], {}

    def quelle(key, obj):
        if key not in q_index:
            q_index[key] = len(quellen)
            quellen.append(obj)
        return q_index[key]

    def kante(von, ziel, qi, art, satz):
        su, a, _ = von
        if ziel[0] == su and ziel[1] <= a <= ziel[2]:
            return
        zr = ref_text(ziel)
        alt = kanten[(su, a)].get((zr, qi))
        if alt is None or NETZ_RANG[art] < NETZ_RANG[alt[0]]:
            kanten[(su, a)][(zr, qi)] = [art, satz]

    # 1. Notizen: jede Versangabe im Text bekommt die Art ihres Satzes; Querverweise ohne Satz sind „Bezug“
    for e in notizen:
        qi = quelle(('n', e['id']), {'n': e['id'], 'r': e['ref'], 't': e['titel'], 'st': e['status'],
                                    **({'gg': netz_gegen(e)} if netz_gegen(e) else {})})
        gesehen = set()
        for fld in ('text', 'psy', 'wiss', 'vgl', 'frage'):
            for satz in netz_saetze(e.get(fld, '')):
                refs = netz_refs(satz, vz)
                if not refs:
                    continue
                im_anker = lambda z: any(z[0] == su and a0 <= z[1] <= b0 for (su, a0, b0) in e['teile'])
                fremd = []
                for z4 in refs:
                    if not im_anker(z4) and z4[:2] not in [f[:2] for f in fremd]:
                        fremd.append(z4)
                # Wer steht mit wem in Spannung? Nennt der Satz den Vers der Notiz selbst, zeigt er auf ihn
                # („Das …“, „Spannung: …“) oder nennt er nur eine Stelle, gilt die Beziehung zum Vers der Notiz.
                # Nennt er genau zwei andere Stellen, gilt sie zwischen diesen beiden. Bei mehr bleibt es beim „Bezug“.
                zum_anker = ((len(fremd) < len(refs) and any(im_anker(z) for z in refs)) or len(fremd) == 1
                             or NETZ_DEIXIS.match(satz) or NETZ_DEIXIS_MITTE.search(satz))
                paar_ok = True
                if not zum_anker and len(fremd) == 2:   # 1.3.1b-Netz: wer mit wem? – nach der Lücke zwischen den Stellen
                    e0 = fremd[0][3] + len(netz_ref_text(satz, fremd[0][3]))
                    luecke = satz[e0:fremd[1][3]]
                    if NETZ_LISTE.fullmatch(luecke):
                        zum_anker = True            # „zu 17:15 und 17:31“, „(9:5, 9:29)“: gleiche Rolle, Beziehung zum Vers der Notiz
                    elif not (NETZ_PAARWORT.search(luecke) or (netz_satzanfang(satz, fremd[0][3])
                                                                and netz_satzanfang(satz, fremd[1][3], e0))):
                        paar_ok = False             # unklar: nur „Bezug“, nichts behaupten
                for z4 in fremd:
                    z, art = z4[:3], netz_art(satz, z4[3])
                    gesehen.add(ref_text(z))
                    x = netz_auszug(satz, ref=netz_ref_text(satz, z4[3])) if art != 'b' else ''
                    if art != 'b' and not zum_anker:
                        if len(fremd) == 2 and paar_ok:
                            y = fremd[1] if z4 is fremd[0] else fremd[0]
                            kante((z[0], z[1], z[1]), y[:3], qi, art, x)
                        art = 'b'
                        x = ''
                    for teil in e['teile']:
                        if art != 'b':        # „Bezug“ vorwärts steht schon als Querverweis in der Notiz
                            kante((teil[0], teil[1], teil[1]), z, qi, art, x)
                        kante((z[0], z[1], z[1]), teil, qi, art, x)
                    NETZ_Z[art] += 1
        for q in e['qv']:
            if q in gesehen:
                continue
            for z in refs_lesen(q, vz, e['id'] + ' Netz'):
                for teil in e['teile']:
                    kante((z[0], z[1], z[1]), teil, qi, 'b', '')
                NETZ_Z['qv'] += 1
        if len(e['teile']) > 1:          # eine Notiz über zwei getrennte Stellen: die beiden gehören zusammen
            art = 'b'                    # 1.3.1: ohne Satz keine Art behaupten (die Kategorie der Notiz sagt nicht, wer mit wem)
            for x in e['teile']:
                for y in e['teile']:
                    if x != y:
                        kante((x[0], x[1], x[1]), y, qi, art, '')

    # 2. Dossiers: nur Sätze mit genau zwei Versangaben (dann ist klar, wer mit wem) – Art wie oben
    for key, obj in themen_obj.items():
        for i, ab in enumerate(obj['abschnitte']):
            for satz in netz_saetze(ab.get('text', '')):
                refs = netz_refs(satz, vz)
                if len({(x[0], x[1]) for x in refs}) != 2:
                    continue
                arten = {netz_art(satz, x[3]) for x in refs}
                art = min(arten, key=lambda k: NETZ_RANG[k])
                if art == 'b' or len(arten) > 1:
                    continue
                refs = [x[:3] for x in refs]
                qi = quelle(('d', key, i), {'d': key, 'i': i, 't': ab['titel'], 'tt': obj['titel'], 'st': ab.get('status', '')})
                x, y = refs[0], refs[1]
                rx = netz_ref_text(satz, [r for r in netz_refs(satz, vz)][1][3])
                kante((x[0], x[1], x[1]), y, qi, art, netz_auszug(satz, ref=rx))
                kante((y[0], y[1], y[1]), x, qi, art, netz_auszug(satz, ref=rx))
                NETZ_Z['dossier-' + art] += 1

    # 3. Themen-Gruppen: Dossier-Abschnitte und Thesen-Prüfungen mit mindestens zwei Stellen
    gruppen = []
    for key, obj in themen_obj.items():
        for i, ab in enumerate(obj['abschnitte']):
            vs = []
            for v in ab.get('verse', []):
                for t in refs_lesen(v, vz, f'{key} Netz-Gruppe'):
                    if t not in vs:
                        vs.append(t)
            if len({(t[0], t[1]) for t in vs}) >= 2:
                gruppen.append({'d': key, 'i': i, 't': ab['titel'], 'tt': obj['titel'], 'v': vs})
    for g in thesen_vers:
        vs = []
        for x in g['eintraege']:
            for t in refs_lesen(x['ref'], vz, 'Thesen-Gruppe Netz'):
                if t not in vs:
                    vs.append(t)
        if len({(t[0], t[1]) for t in vs}) >= 2 and g['key'] != 'weitere':
            gruppen.append({'th': g['key'], 'label': g['label'], 'v': vs})   # Wortlaut der These: nur als „label“ (Kennzeichnung)
    NETZ_Z['gruppen'] = len(gruppen)

    # 4. je Sure eine Datei
    (AUS / 'netz').mkdir(parents=True, exist_ok=True)
    groesse = 0
    vers_mit = 0
    for nr in range(1, 115):
        v_out, q_lok, q_map, g_lok, g_map, vg = {}, [], {}, [], {}, {}

        def lok_q(qi, art):
            if qi not in q_map:
                q_map[qi] = len(q_lok)
                q_lok.append({k: v for k, v in quellen[qi].items() if k != 'gg'})
            if art != 'b' and quellen[qi].get('gg'):
                q_lok[q_map[qi]]['gg'] = quellen[qi]['gg']
            return q_map[qi]
        for a in range(1, vz[nr] + 1):
            ks = kanten.get((nr, a))
            if ks:
                liste_k = sorted(([art, zr, lok_q(qi, art), satz] for (zr, qi), (art, satz) in ks.items()),
                                 key=lambda x: (NETZ_RANG[x[0]], tuple(int(p) for p in re.split('[:-]', x[1])[:2]), x[2]))
                v_out[str(a)] = [x if x[3] else x[:3] for x in liste_k]
            for gi, g in enumerate(gruppen):
                if any(t[0] == nr and t[1] <= a <= t[2] for t in g['v']):
                    if gi not in g_map:
                        g_map[gi] = len(g_lok)
                        g_lok.append(dict(g, v=[ref_text(t) for t in g['v']]))
                    vg.setdefault(str(a), []).append(g_map[gi])
            if str(a) in v_out or str(a) in vg:
                vers_mit += 1
        obj = {'s': nr, 'v': v_out, 'q': q_lok, 'g': g_lok, 'vg': vg}
        schreib(AUS / 'netz' / f'{nr:03d}.json', obj)
        groesse += (AUS / 'netz' / f'{nr:03d}.json').stat().st_size
    z = Counter(x[0] for ks in kanten.values() for x in ks.values())
    print(f'Netz: {sum(z.values())} Verknüpfungen an {vers_mit} Versen (Aufhebung {z["a"]}, Widerspruch {z["w"]}, '
          f'Gegenstimme {z["g"]}, Bezug {z["b"]}), {len(gruppen)} Themen-Gruppen, 114 Dateien {groesse / 1e3:.0f} kB')
    return kanten, gruppen


def netz_pruefen(vz, nach_id, themen_obj):
    n = 0
    for nr in range(1, 115):
        d = lies(AUS / 'netz' / f'{nr:03d}.json')
        for a, ks in d['v'].items():
            if not 1 <= int(a) <= vz[nr]:
                fehler(f'Netz {nr}: Vers {a} gibt es nicht')
            for k in ks:
                su, rest = k[1].split(':')
                v = int(rest.split('-')[0])
                if k[0] not in NETZ_RANG or int(su) not in vz or not 1 <= v <= vz[int(su)] or k[2] >= len(d['q']):
                    fehler(f'Netz {nr}:{a}: ungültige Verknüpfung {k[:3]}')
                n += 1
        for q in d['q']:
            if 'n' in q and q['n'] not in nach_id:
                fehler(f'Netz {nr}: Notiz {q["n"]} fehlt')
            if 'd' in q and q['d'] not in themen_obj:
                fehler(f'Netz {nr}: Thema {q["d"]} fehlt')
        for a, gs in d['vg'].items():
            if any(g >= len(d['g']) for g in gs):
                fehler(f'Netz {nr}:{a}: Gruppe fehlt')
    print(f'Prüfung: Netz – {n} Verknüpfungen, alle Ziele, Notizen und Themen gültig ✓')


# ---------------------------------------------------------------- Service Worker
# PNG-Symbole braucht nur „Zum Home-Bildschirm“ – nicht offline, darum nicht in der Schale (schnellere Einrichtung).
SCHALE = ['./', './index.html', './stil.css', './app.js', './manifest.webmanifest', './icon.svg', './daten/index.json']


def summe(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()[:16]


def sw_eintragen():
    sw = APP / 'sw.js'
    if not sw.exists():
        warn('sw.js fehlt – Fassung nicht eingetragen')
        return
    pruef = {}
    for d in SCHALE:
        p = APP / ('index.html' if d == './' else d[2:])
        if p.exists():
            pruef[d] = summe(p)
        else:
            warn(f'App-Datei fehlt: {d}')
    daten = {('./daten/' + str(p.relative_to(AUS)).replace(os.sep, '/')): summe(p)
             for p in sorted(AUS.rglob('*.json')) if p.name != 'index.json' or p.parent != AUS}
    for d in AR_EXTRA:                      # erst bei Bedarf geladen, offline nach dem ersten Öffnen
        if (APP / d[2:]).exists():
            daten[d] = summe(APP / d[2:])
    alles = hashlib.sha256(json.dumps([pruef, daten], sort_keys=True).encode()).hexdigest()[:8]
    version = f'koran-{FASSUNG}-{alles}'
    t = sw.read_text(encoding='utf-8')
    neu = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{version}';", t)
    neu = re.sub(r'const SCHALE = \[[^\]]*\];', 'const SCHALE = ' + json.dumps(list(pruef.keys())) + ';', neu)
    neu = re.sub(r'const PRUEF = \{[^}]*\};', 'const PRUEF = ' + json.dumps(pruef, separators=(',', ':')) + ';', neu)
    neu = re.sub(r'const DATEN = \{[^}]*\};', 'const DATEN = ' + json.dumps(daten, separators=(',', ':')) + ';', neu)
    if neu == t and version not in t:
        warn('sw.js: Platzhalter VERSION/PRUEF/DATEN nicht gefunden')
    sw.write_text(neu, encoding='utf-8')
    print(f'Service Worker: {version} ({len(pruef)} App-Dateien, {len(daten)} Datendateien mit Prüfsumme)')


if __name__ == '__main__':
    main()
