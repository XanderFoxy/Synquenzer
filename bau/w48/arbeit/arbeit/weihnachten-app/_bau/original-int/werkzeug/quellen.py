#!/usr/bin/env python3
"""Zieht Stimmen (LilyPond) woertlich aus den geholten Wikipedia-Rohtexten bzw. Mutopia-Dateien."""
import os
import re

HIER = os.path.dirname(os.path.abspath(__file__))
ROH_NACHBAR = os.path.normpath(os.path.join(HIER, '..', '..', 'klavier', 'roh-wiki'))
ROH = os.path.normpath(os.path.join(HIER, '..', 'roh'))


def lesen(datei):
    for ordner in (ROH_NACHBAR, os.path.join(ROH, 'wiki'), os.path.join(ROH, 'mutopia')):
        p = os.path.join(ordner, datei)
        if os.path.exists(p):
            return open(p, encoding='utf-8').read()
    raise FileNotFoundError(datei)


def score(datei, nr=0):
    t = lesen(datei)
    bl = re.findall(r'<score[^>]*>(.*?)</score>', t, re.S)
    return bl[nr]


def block(text, name):
    """Inhalt von 'name = ... { ... }' (ohne aeussere Klammern) und ggf. \\relative-Bezug."""
    m = re.search(r'(?m)^\s*' + re.escape(name) + r'\s*=\s*', text)
    if not m:
        raise KeyError(name)
    i = text.index('{', m.end())
    kopf = text[m.end():i]
    tiefe = 0
    for j in range(i, len(text)):
        if text[j] == '{':
            tiefe += 1
        elif text[j] == '}':
            tiefe -= 1
            if tiefe == 0:
                break
    inhalt = text[i + 1:j]
    r = re.search(r"\\relative\s+([a-h][a-z]*[',]*)", kopf)
    return inhalt, (r.group(1) if r else None)
