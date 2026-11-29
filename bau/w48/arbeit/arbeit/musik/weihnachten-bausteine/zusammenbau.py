#!/usr/bin/env python3
import json, os, sys, glob
basis = sys.argv[1]  # .../arbeit/musik
bst = os.path.join(basis, 'weihnachten-bausteine')
artikel = []
for f in sorted(glob.glob(os.path.join(bst, '[0-9][0-9]-*.json'))):
    a = json.load(open(f, encoding='utf-8'))
    if a['id'] == 'stille-nacht':
        a['noten_dateien'] = [
            {"datei": "noten/stille-nacht.musicxml", "inhalt": "Melodie, heute übliche Fassung, D-Dur 6/8 (Grubers Originaltonart), 12 Takte, mit 1. Strophe", "rechte": "gemeinfrei (Gruber † 1863, Mohr † 1848), eigener Satz"},
            {"datei": "noten/stille-nacht-original.musicxml", "inhalt": "Originalmelodie für zwei gleichwertige Stimmen (wie 1818 gedacht), D-Dur 6/8, 12 Takte, ohne Text", "rechte": "gemeinfrei, eigener Satz nach dem Notenbeispiel „Originalmelodie“ in Wikipedia (de)"}]
    for n in a['noten_dateien']:
        p = os.path.join(basis, n['datei'])
        if not os.path.isfile(p):
            raise SystemExit('fehlt: ' + p)
    artikel.append(a)
daten = {
    "bereich": "Weihnachten – Geschichte der Lieder (Lexikon)",
    "stand": "Nov 2026",
    "hinweis": "Lexikon statt Kaufliste: Entstehung, Zeitleiste, freie Bilder und Quellen. Texte in eigenen Worten, keine Songtexte geschützter Lieder. Notendateien nur für gemeinfreie Melodien, selbst gesetzt (Pfade relativ zu arbeit/musik/). Bilder sind Links auf Wikimedia Commons mit Urheber und Lizenz; bei CC BY-SA Namensnennung anzeigen.",
    "felder": {"sicherheit": "geprüft = mit Quelle abgeglichen; Einzelheiten, die nur aus Wissen stammen, stehen in „offen“", "bekannte_aufnahme": "nur bei Liedern, die durch eine Aufnahme berühmt wurden (Original-Finder)"},
    "artikel": artikel,
}
ziel = os.path.join(basis, 'daten', 'weihnachten-geschichte.json')
os.makedirs(os.path.dirname(ziel), exist_ok=True)
with open(ziel, 'w', encoding='utf-8') as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
    f.write('\n')
print(ziel, len(artikel), 'Artikel', os.path.getsize(ziel), 'Bytes')
