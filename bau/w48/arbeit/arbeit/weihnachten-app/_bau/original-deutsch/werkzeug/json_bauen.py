#!/usr/bin/env python3
"""Schreibt daten/noten/original/deutsch.json aus den Satzdaten (lieder_deutsch.py) + Prüfbericht."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lieder_deutsch import LIEDER

ZIEL = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/weihnachten-app/daten/noten/original/deutsch.json'
BER = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'bau-bericht.json')))
REL = 'daten/noten/original/'
TON = {2: 'D-Dur', 1: 'G-Dur', 0: 'C-Dur', -1: 'F-Dur'}
by = {l['id']: l for l in LIEDER}

# Je Lied: was für eine "Original"-Datei es ist (ehrliche Einordnung für die Anzeige in der App)
META = {
    'stille-nacht': {
        'titel': 'Stille Nacht, heilige Nacht', 'komponist': 'Franz Xaver Gruber', 'texter': 'Joseph Mohr', 'jahr': 1818,
        'art': 'originalmelodie', 'belegt': True,
        'etikett': 'Originalmelodie (älteste erhaltene Handschrift, um 1820/25)',
        'links': ['https://de.wikipedia.org/wiki/Stille_Nacht,_heilige_Nacht', 'https://en.wikipedia.org/wiki/Silent_Night',
                  'https://www.stillenacht.at/en/text-and-music'],
    },
    'o-tannenbaum': {
        'titel': 'O Tannenbaum', 'komponist': 'Volksweise', 'texter': 'August Zarnack (1819), Ernst Anschütz (1824)', 'jahr': 1824,
        'art': 'urtext_mit_ueberlieferter_melodie', 'belegt': False,
        'etikett': 'Text wie im Erstdruck 1824 – Melodie in überlieferter Form',
        'links': ['https://de.wikipedia.org/wiki/O_Tannenbaum'],
    },
    'o-du-froehliche': {
        'titel': 'O du fröhliche', 'komponist': 'Melodie „O sanctissima“ (Druck 1792)', 'texter': 'Johannes Daniel Falk (Str. 1), Heinrich Holzschuher (Str. 2–3)', 'jahr': 1816,
        'art': 'urtext_mit_ueberlieferter_melodie', 'belegt': False,
        'etikett': 'Urtext 1816 (Falk, „Allerdreifeiertagslied“) – Melodie in überlieferter Form',
        'links': ['https://de.wikipedia.org/wiki/O_du_fr%C3%B6hliche', 'https://en.wikipedia.org/wiki/O_sanctissima'],
    },
    'leise-rieselt-der-schnee': {
        'titel': 'Leise rieselt der Schnee', 'komponist': 'Melodie überliefert (Eduard Ebel zugeschrieben, unbelegt)', 'texter': 'Eduard Ebel', 'jahr': 1895,
        'art': 'urtext_mit_ueberlieferter_melodie', 'belegt': False,
        'etikett': 'Urtext 1895 (Ebel) – Melodie in überlieferter Form',
        'links': ['https://de.wikipedia.org/wiki/Leise_rieselt_der_Schnee'],
    },
    'es-ist-ein-ros-entsprungen': {
        'titel': 'Es ist ein Ros entsprungen', 'komponist': 'Satz: Michael Praetorius; Melodie: Speyer 1599', 'texter': 'Speyerer Gebetbuch 1599 (Str. 1)', 'jahr': 1609,
        'art': 'originalsatz', 'belegt': True,
        'etikett': 'Originalsatz Praetorius 1609, vierstimmig (modern gesetzt)',
        'links': ['https://de.wikipedia.org/wiki/Es_ist_ein_Ros_entsprungen',
                  'https://imslp.org/wiki/Es_ist_ein_Ros_entsprungen_(Praetorius,_Michael)'],
    },
    'ihr-kinderlein-kommet': {
        'titel': 'Ihr Kinderlein, kommet', 'komponist': 'Johann Abraham Peter Schulz', 'texter': 'Christoph von Schmid', 'jahr': 1794,
        'art': 'keine_erstfassung', 'belegt': False,
        'etikett': 'Erstfassung nicht verfügbar – überlieferte Melodie im schlichten Satz',
        'links': ['https://de.wikipedia.org/wiki/Ihr_Kinderlein,_kommet',
                  'https://imslp.org/wiki/Ihr_Kinderlein_kommet_(Schulz,_Johann_Abraham_Peter)'],
    },
    'alle-jahre-wieder': {
        'titel': 'Alle Jahre wieder', 'komponist': 'Friedrich Silcher', 'texter': 'Wilhelm Hey', 'jahr': 1842,
        'art': 'keine_erstfassung', 'belegt': False,
        'etikett': 'Erstdruck 1842 nicht eingesehen – überlieferte Melodie im schlichten Satz',
        'links': ['https://de.wikipedia.org/wiki/Alle_Jahre_wieder', 'https://imslp.org/wiki/Alle_Jahre_wieder_(Silcher,_Friedrich)'],
    },
    'kling-gloeckchen': {
        'titel': 'Kling, Glöckchen, klingelingeling', 'komponist': 'Volksweise (Komponist unbekannt)', 'texter': 'Karl Enslin', 'jahr': 1854,
        'art': 'keine_erstfassung', 'belegt': False,
        'etikett': 'Erstfassung 1854 (andere Melodie) nicht verfügbar – überlieferte Melodie',
        'links': ['https://de.wikipedia.org/wiki/Kling,_Gl%C3%B6ckchen,_klingelingeling'],
    },
}

out = []
for sid, m in META.items():
    o, s = by[sid + '-original'], by[sid + '-standard']
    bo, bs = BER[sid + '-original'], BER[sid + '-standard']
    assert not bo['fehler'] and not bs['fehler'], sid
    out.append({
        'id': sid,
        'titel': m['titel'],
        'komponist': m['komponist'],
        'texter': m['texter'],
        'jahr': m['jahr'],
        'original': {
            'datei': REL + sid + '-original.musicxml',
            'etikett': m['etikett'],
            'art': m['art'],
            'als_erstfassung_belegt': m['belegt'],
            'fassung': o['felder']['fassung'],
            'tonart': TON[o['tonart']], 'takt': f"{o['takt'][0]}/{o['takt'][1]}", 'takte': bo['takte'],
            'begleitung': o['felder']['begleitung'],
            'quelle': o['quelle'],
            'was_anders_als_heute': o['felder']['unterschied-zu-heute'],
        },
        'standard': {
            'datei': REL + sid + '-standard.musicxml',
            'fassung': s['felder']['fassung'],
            'tonart': TON[s['tonart']], 'takt': f"{s['takt'][0]}/{s['takt'][1]}", 'takte': bs['takte'],
            'begleitung': s['felder']['begleitung'],
            'quelle': s['quelle'],
        },
        'liedtext': '1. Strophe als Liedtext unter der Melodie (gemeinfrei, Autoren seit über 70 Jahren verstorben)',
        'lizenz_hinweise': ('Lied gemeinfrei. Notentext der Melodie(n) nach dem Wikipedia-Notenbeispiel (CC BY-SA 4.0, Wikipedia-Mitwirkende) – '
                            'deshalb stehen beide Dateien unter CC BY-SA 4.0 (Namensnennung + Weitergabe unter gleichen Bedingungen); '
                            'Klavierbegleitung eigener Satz der Weihnachts-App. Lizenztext: https://creativecommons.org/licenses/by-sa/4.0/deed.de'),
        'unsicher': o['felder']['unsicher'] + (' Standardfassung: ' + s['felder']['unsicher'] if s['felder']['unsicher'] != 'Tempoangabe redaktionell.' else ''),
        'weiterlesen': m['links'],
        'geprueft': {'eigene_pruefung': 'Takte voll je Stimme, Takt-/Tonart, Bögen gepaart, Notenwerte passen – 0 Fehler',
                     'klavier_parser': 'einlesen.js der Klavier-App – liest beide Dateien fehlerfrei',
                     'music21': 'music21 10.5 – 0 Probleme'},
    })

json.dump(out, open(ZIEL, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.load(open(ZIEL, encoding='utf-8'))
print('ok', len(out), 'Lieder ->', ZIEL, os.path.getsize(ZIEL), 'Bytes')
