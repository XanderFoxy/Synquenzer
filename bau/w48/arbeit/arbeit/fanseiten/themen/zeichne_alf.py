# ALF-Welt als eigene Zeichnungen (29.11.2026): Bühne, App-Icon und drei Motive.
# Die Figur ALF ist urheberrechtlich geschützt und wird NICHT gezeichnet – nur seine Welt:
# zerberstender Planet Melmac, ein Raumschiff, das in eine Garage kracht, Vorstadthaus, Katze im Fenster, 80er-Fernseher.
# Aufruf: python3 -I themen/zeichne_alf.py   (schreibt alf-buehne.svg = kompakter Kopf, alf-icon.svg, alf-motiv-*.svg inkl. alf-motiv-fernseher.svg)
import os, random, math
D = os.path.dirname(os.path.abspath(__file__))

# ---------- eigene Strich-Schrift (frei, selbst entworfen) ----------
BUCHST = {  # Raster 8 breit x 10 hoch
    'M': 'M0 10V0L4 6L8 0V10', 'E': 'M8 0H0V10H8M0 5H6', 'L': 'M0 0V10H8', 'A': 'M0 10L4 0L8 10M1.7 6.2H6.3',
    'C': 'M8 1.6Q4 -1.4 1.2 1.8Q-1 5 1.2 8.2Q4 11.4 8 8.4', 'N': 'M0 10V0L8 10V0', 'U': 'M0 0V6.5Q0 10 4 10Q8 10 8 6.5V0',
    'O': 'M4 0Q0 0 0 5Q0 10 4 10Q8 10 8 5Q8 0 4 0Z', 'P': 'M0 10V0H5Q8 0 8 2.7Q8 5.4 5 5.4H0', 'R': 'M0 10V0H5Q8 0 8 2.7Q8 5.4 5 5.4H0M4.5 5.4L8 10',
    'B': 'M0 0H5Q7.6 0 7.6 2.5Q7.6 5 5 5H0M5 5Q8 5 8 7.5Q8 10 5 10H0V0', 'I': 'M4 0V10M1.5 0H6.5M1.5 10H6.5', '!': 'M4 0V6.5M4 9.6V10',
    'Z': 'M0 0H8L0 10H8', 'T': 'M0 0H8M4 0V10', 'K': 'M0 0V10M8 0L0 6M2.6 4.4L8 10', 'H': 'M0 0V10M8 0V10M0 5H8',
    'G': 'M8 1.6Q4 -1.4 1.2 1.8Q-1 5 1.2 8.2Q4 11.4 8 8.4V5.4H4.6', ' ': '',
}

def schrift(text, x, y, h, farbe, sw=1.6, abstand=3.4, cls=''):
    s = h / 10.0
    out, cx = [], x
    for ch in text.upper():
        d = BUCHST.get(ch, '')
        if d:
            out.append('<path transform="translate(%.1f %.1f) scale(%.3f)" stroke-width="%.2f" d="%s"/>' % (cx, y, s, sw / s, d))
        cx += (8 + abstand) * s
    return ('<g%s fill="none" stroke="%s" stroke-linecap="round" stroke-linejoin="round">%s</g>'
            % (' class="%s"' % cls if cls else '', farbe, ''.join(out)))

def breite(text, h, abstand=3.4):
    return len(text) * (8 + abstand) * h / 10.0 - abstand * h / 10.0

def sterne(n, w, h, seed, maxr=1.5, gruppen=3):
    r = random.Random(seed)
    g = [[] for _ in range(gruppen + 1)]
    for _ in range(n):
        x, y, rad = r.uniform(0, w), r.uniform(0, h), r.uniform(.4, maxr)
        g[r.randrange(gruppen + 1)].append('<circle cx="%.1f" cy="%.1f" r="%.2f"/>' % (x, y, rad))
    out = '<g fill="#FFF4E0" opacity=".85">' + ''.join(g[0]) + '</g>'
    for i in range(1, gruppen + 1):
        out += '<g class="fu fu%d" fill="#FFF4E0">%s</g>' % (i, ''.join(g[i]))
    return out

def planet_melmac(cx, cy, r, pre, ring=True, splitter=True):
    """Zerberstender Planet: Kern mit glühenden Rissen, abgesprengte Brocken, Druckwelle."""
    R = random.Random(42)
    d = ('<defs><radialGradient id="%sglut"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".95"/><stop offset=".45" stop-color="#FF9B3D" stop-opacity=".45"/>'
         '<stop offset="1" stop-color="#FF6B2D" stop-opacity="0"/></radialGradient>'
         '<radialGradient id="%skern" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#E7AE6B"/><stop offset=".6" stop-color="#C9853F"/>'
         '<stop offset="1" stop-color="#7A4A26"/></radialGradient><clipPath id="%sclip"><circle cx="%.1f" cy="%.1f" r="%.1f"/></clipPath></defs>'
         % (pre, pre, pre, cx, cy, r))
    glut = '<circle class="glut" cx="%.1f" cy="%.1f" r="%.1f" fill="url(#%sglut)"/>' % (cx, cy, r * 2.3, pre)
    welle = '<circle class="welle" cx="%.1f" cy="%.1f" r="%.1f" fill="none" stroke="#FFD27A" stroke-width="%.1f" opacity=".5"/>' % (cx, cy, r * 1.55, r * .05)
    ringe = ''
    if ring:
        ringe = ('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="none" stroke="#7FD1C1" stroke-width="%.1f" opacity=".5" '
                 'stroke-dasharray="%.1f %.1f" transform="rotate(-18 %.1f %.1f)"/>' % (cx, cy, r * 1.8, r * .45, r * .09, r * 1.1, r * .35, cx, cy))
    kern = ('<g clip-path="url(#%sclip)"><circle cx="%.1f" cy="%.1f" r="%.1f" fill="url(#%skern)"/>'
            '<path d="M%.1f %.1f h%.1f v%.1f h-%.1f z" fill="#9A6235" opacity=".55" transform="rotate(-18 %.1f %.1f)"/>'
            '<path d="M%.1f %.1f h%.1f v%.1f h-%.1f z" fill="#B5523B" opacity=".5" transform="rotate(-18 %.1f %.1f)"/></g>') % (
        pre, cx, cy, r, pre, cx - r, cy - r * .25, r * 2, r * .26, r * 2, cx, cy, cx - r, cy + r * .32, r * 2, r * .15, r * 2, cx, cy)
    # glühende Risse (vom Zentrum nach außen)
    risse = []
    for a in (15, 95, 160, 230, 300):
        pts, rr = [(cx + R.uniform(-.1, .1) * r, cy + R.uniform(-.1, .1) * r)], 0
        while rr < r * .98:
            rr = min(r * .98, rr + r * R.uniform(.22, .34))
            w = math.radians(a + R.uniform(-22, 22))
            pts.append((cx + math.cos(w) * rr, cy + math.sin(w) * rr))
        risse.append('M' + ' L'.join('%.1f %.1f' % p for p in pts))
    riss = ('<path class="riss" d="%s" fill="none" stroke="#FFE08A" stroke-width="%.1f" stroke-linecap="round" stroke-linejoin="round"/>'
            '<path d="%s" fill="none" stroke="#FFF7D6" stroke-width="%.1f" stroke-linecap="round" opacity=".9"/>') % (
        ' '.join(risse), r * .09, ' '.join(risse), r * .03)
    brocken = ''
    if splitter:
        teile = []
        for i, (a, dist, gr) in enumerate([(-40, 1.35, .26), (10, 1.6, .18), (60, 1.4, .22), (125, 1.55, .2), (185, 1.45, .24),
                                           (240, 1.7, .15), (290, 1.5, .19), (330, 1.85, .12), (95, 1.95, .1), (205, 2.05, .09)]):
            w = math.radians(a)
            bx, by, g = cx + math.cos(w) * r * dist, cy + math.sin(w) * r * dist, r * gr
            ecken = []
            for k in range(5):
                ww = math.radians(k * 72 + R.uniform(-20, 20) + a)
                rr = g * R.uniform(.6, 1.1)
                ecken.append('%.1f %.1f' % (bx + math.cos(ww) * rr, by + math.sin(ww) * rr))
            farbe = ['#C9853F', '#9A6235', '#B5523B', '#E0A766'][i % 4]
            teile.append('<g class="brocken b%d" style="--dx:%.1fpx;--dy:%.1fpx"><path d="M%sZ" fill="%s"/><path d="M%s" fill="none" stroke="#FFD27A" stroke-width="%.1f" opacity=".7"/></g>' % (
                i % 3, math.cos(w) * r * .16, math.sin(w) * r * .16, ' L'.join(ecken), farbe, ' L'.join(ecken[:3]), max(.6, g * .12)))
        brocken = ''.join(teile)
    return d + glut + welle + ringe + kern + riss + brocken

def raumschiff(x, y, s, winkel, pre):
    """Eigenes Retro-Raumschiff (keine Serien-Vorlage): Kapsel mit Kuppel, Flossen, Feuerschweif."""
    return ('<g transform="translate(%.1f %.1f) rotate(%.1f) scale(%.2f)"><g class="schiff">'
            '<path class="feuer" d="M26 0 Q44 -9 64 -2 Q50 0 64 3 Q44 9 26 0Z" fill="#FF9B3D"/>'
            '<path class="feuer2" d="M26 0 Q38 -4 50 -1 Q40 0 50 1.5 Q38 4 26 0Z" fill="#FFE08A"/>'
            '<path d="M14 -6 L28 -13 L24 -3Z M14 6 L28 13 L24 3Z" fill="#B5523B"/>'
            '<path d="M-26 0 Q-24 -11 0 -11 Q22 -11 28 0 Q22 11 0 11 Q-24 11 -26 0Z" fill="#D9C7A8"/>'
            '<path d="M-26 0 Q-24 11 0 11 Q22 11 28 0Z" fill="#A99472"/>'
            '<path d="M-14 -6 Q-12 -17 2 -16 Q12 -15 12 -7Z" fill="#7FD1C1" opacity=".9"/><path d="M-9 -9 Q-7 -14 0 -14" stroke="#E9FFFA" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
            '<circle cx="-14" cy="3" r="2" fill="#FFC857"/><circle cx="-4" cy="4" r="2" fill="#FFC857"/><circle cx="6" cy="4" r="2" fill="#FFC857"/>'
            '</g></g>') % (x, y, winkel, s)

def katze(x, y, s, farbe):
    """Allgemeine sitzende Katze als Schattenriss (keine Serienfigur)."""
    return ('<g transform="translate(%.1f %.1f) scale(%.2f)" fill="%s"><path d="M-8 12 Q-11 -2 -4 -8 Q-2 -10 2 -10 Q9 -9 9 0 L9 12Z"/>'
            '<circle cx="1.5" cy="-14" r="6.2"/><path d="M-3.8 -17 L-3 -24.5 L1 -19Z M2.5 -19.5 L6.6 -24.8 L7.4 -16.6Z"/>'
            '<path d="M8 10 Q17 10 16 2 Q15.5 -3 12 -2" fill="none" stroke="%s" stroke-width="3" stroke-linecap="round"/></g>') % (x, y, s, farbe, farbe)

def haus(pre):
    """Vorstadthaus mit Garage (Einschlag im Garagendach), Antenne, erleuchtete Fenster, Katze im Fenster."""
    return (
        # Garage
        '<path d="M92 236 L148 210 L204 236 V292 H92Z" fill="#3B2C52"/><path d="M86 239 L148 207 L210 239" fill="none" stroke="#5A3B22" stroke-width="7" stroke-linejoin="round"/>'
        '<rect x="106" y="248" width="84" height="44" rx="3" fill="#2A2040"/>'
        '<path d="M106 258H190M106 268H190M106 278H190" stroke="#463763" stroke-width="2"/>'
        # Einschlag: Loch im Dach, Funken, Rauch
        '<path d="M128 222 L136 214 L143 220 L151 211 L158 219 L166 216 L160 230 L148 233 L136 231Z" fill="#120D22"/>'
        '<g class="einschlag"><path d="M148 222 L148 196 M148 222 L170 204 M148 222 L126 204 M148 222 L176 222 M148 222 L120 222 M148 222 L163 193 M148 222 L133 193" '
        'stroke="#FFD27A" stroke-width="2.6" stroke-linecap="round"/><circle cx="148" cy="222" r="9" fill="#FFE7A3"/><circle cx="148" cy="222" r="15" fill="#FF9B3D" opacity=".35"/></g>'
        '<g class="rauch" fill="#B9A9C9" opacity=".5"><circle cx="140" cy="190" r="7"/><circle cx="152" cy="181" r="9"/><circle cx="166" cy="172" r="7"/></g>'
        # Haus
        '<path d="M204 226 L276 180 L348 226 V292 H204Z" fill="#4A3768"/><path d="M196 230 L276 176 L356 230" fill="none" stroke="#6B4423" stroke-width="8" stroke-linejoin="round"/>'
        '<rect x="312" y="186" width="14" height="26" fill="#5A3B22"/>'
        '<path d="M262 178 V150 M248 160 H276 M252 152 H272 M256 145 H268" stroke="#9C8BB8" stroke-width="2.2" stroke-linecap="round"/>'
        '<rect x="220" y="238" width="38" height="30" rx="3" fill="#FFD27A"/><rect x="292" y="238" width="38" height="30" rx="3" fill="#FFC35A"/>'
        '<path d="M239 238 V268 M220 253 H258 M311 238 V268 M292 253 H330" stroke="#6B4423" stroke-width="2.4"/>'
        '<rect x="268" y="252" width="18" height="40" rx="2" fill="#6B4423"/><circle cx="282" cy="273" r="1.6" fill="#FFC857"/>'
        + katze(322, 262, .62, '#2A1A3A') +
        # Rasen, Einfahrt, Zaun
        '<path d="M0 290 Q120 282 220 290 T420 288 V320 H0Z" fill="#2E3F2A"/><path d="M98 292 L192 292 L214 320 L70 320Z" fill="#4C4160"/>'
        '<g fill="#8C6A4A">' + ''.join('<path d="M%d 300 V276 L%d 271 L%d 276 V300Z"/>' % (8 + i * 14, 12 + i * 14, 16 + i * 14) for i in range(5)) +
        '<rect x="4" y="282" width="70" height="4"/><rect x="4" y="292" width="70" height="4"/></g>'
        '<g fill="#8C6A4A">' + ''.join('<path d="M%d 300 V278 L%d 273 L%d 278 V300Z"/>' % (360 + i * 14, 364 + i * 14, 368 + i * 14) for i in range(4)) + '</g>')

def szene(pre):
    """Die Melmac-Szene (420 x 320): Planet zerbricht, Raumschiff fliegt dem Funksignal nach und kracht in die Garage."""
    W = 420
    funk = ('<g fill="none" stroke="#7FD1C1" stroke-width="2.2" stroke-linecap="round">' +
            ''.join('<path class="fu fu%d" d="M%.1f %.1f A%d %d 0 0 1 %.1f %.1f"/>' % (i, 262 - r * .94, 146 - r * .34, r, r, 262 - r * .34, 146 - r * .94)
                    for i, r in ((1, 9), (2, 16), (3, 23))) + '</g>')
    return (sterne(70, W, 230, 7) +
            # Flugbahn vom Planeten zur Garage (gestrichelter Kondensstreifen)
            '<path d="M300 132 Q262 150 236 176 T164 214" fill="none" stroke="#FFE7C2" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".55"/>'
            + planet_melmac(318, 118, 34, pre) +
            schrift('MELMAC', 318 - breite('MELMAC', 9) / 2, 172, 9, '#F3B27A', 1.7, cls='melmac-schrift') +
            raumschiff(200, 192, .9, 32, pre) + haus(pre) + funk)

# ---------- Kopfbild (seit 29.11. wieder das kompakte Motiv von vorher: Sterne, Melmac mit Ring, Ufo, Hügel) ----------
def _alt_sterne(n, w, h, seed, maxr=1.6, farbe='#fff'):
    r = random.Random(seed)
    return ''.join('<circle cx="%.1f" cy="%.1f" r="%.2f" fill="%s" opacity="%.2f"/>' % (r.uniform(0, w), r.uniform(0, h), r.uniform(.4, maxr), farbe, r.uniform(.35, .95)) for _ in range(n))

def _alt_planet(cx, cy, r):
    return ('<g><ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="none" stroke="#7FD1C1" stroke-width="%.1f" opacity=".55" transform="rotate(-18 %.1f %.1f)"/>'
            '<clipPath id="pl%d"><circle cx="%.1f" cy="%.1f" r="%.1f"/></clipPath><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#C9853F"/>'
            '<g clip-path="url(#pl%d)" fill="#9A6235"><rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" transform="rotate(-18 %.1f %.1f)"/>'
            '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" transform="rotate(-18 %.1f %.1f)" fill="#B5523B"/>'
            '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#E0A766"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#000" opacity=".22"/></g>'
            '<path d="M%.1f %.1f A%.1f %.1f 0 0 0 %.1f %.1f" fill="none" stroke="#7FD1C1" stroke-width="%.1f" transform="rotate(-18 %.1f %.1f)"/></g>') % (
        cx, cy, r * 1.75, r * .42, r * .1, cx, cy,
        int(r), cx, cy, r, cx, cy, r,
        int(r), cx - r, cy - r * .2, r * 2, r * .28, cx, cy,
        cx - r, cy + r * .35, r * 2, r * .16, cx, cy,
        cx - r * .35, cy - r * .45, r * .18, cx + r * .9, cy + r * .5, r * 1.0,
        cx - r * 1.75, cy, r * 1.75, r * .42, cx + r * 1.75, cy, r * .1, cx, cy)

def _alt_ufo(x, y, s):
    return ('<g transform="translate(%.1f %.1f) scale(%.2f) rotate(-12)"><ellipse cx="0" cy="-6" rx="14" ry="11" fill="#7FD1C1" opacity=".8"/>'
            '<ellipse cx="0" cy="0" rx="34" ry="9" fill="#D9B98C"/><ellipse cx="0" cy="2" rx="34" ry="5" fill="#9A6235"/>'
            '<circle cx="-18" cy="1" r="2.2" fill="#FFC857"/><circle cx="0" cy="3" r="2.2" fill="#FFC857"/><circle cx="18" cy="1" r="2.2" fill="#FFC857"/>'
            '<path d="M38 2 l40 10 M36 8 l30 14" stroke="#FFC857" stroke-width="2" stroke-linecap="round" opacity=".5"/></g>') % (x, y, s)

def buehne():
    # Kompakter Kopf wie vor dem 29.11. (Xander: Kopfbild war zu groß geworden). Die Fernseher-Szene ist jetzt eine Motiv-Karte.
    return ('<svg class="hero" viewBox="0 0 800 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' + _alt_sterne(140, 800, 220, 7) +
            _alt_planet(720, 70, 44) + _alt_ufo(605, 58, .9) +
            '<path d="M0 200 Q200 176 420 196 T630 192 T800 178 V220 H0Z" fill="#5A3B22"/><path d="M0 210 Q240 192 460 206 T800 196 V220 H0Z" fill="#3A2A1C"/>'
            '<g fill="#FFC857" opacity=".9"><circle cx="652" cy="120" r="2.4"/><circle cx="668" cy="132" r="1.6"/><circle cx="642" cy="138" r="1.3"/></g></svg>')

def fernseher():
    """Motiv-Karte: 80er-Röhrenfernseher (Holzgehäuse, Knöpfe, Lautsprecher), im Bild die Melmac-Szene. Alles in einer SVG."""
    W, H = 480, 340
    sx, sy, sw, sh = 26, 24, 352, 268          # Bildschirm
    k = sw / 420.0                              # Szene 420 x 320 -> 352 x 268
    knoepfe = ''.join('<circle cx="428" cy="%d" r="17" fill="#2A1A0E"/><circle cx="428" cy="%d" r="13" fill="url(#fknopf)"/>'
                      '<path d="M428 %d V%d" stroke="#2A1A0E" stroke-width="3" stroke-linecap="round" transform="rotate(%d 428 %d)"/>' % (y, y, y - 11, y - 4, w, y)
                      for y, w in ((66, -35), (116, 50)))
    gitter = ''.join('<path d="M410 %d H446" stroke="#2A1A0E" stroke-width="3.4" stroke-linecap="round"/>' % y for y in range(156, 268, 8))
    return ('<svg class="alf-szene alf-tv" viewBox="0 0 %d %d" role="img" aria-label="Gezeichneter 80er-Röhrenfernseher. Im Bild zerbricht der Planet Melmac, '
            'ein Raumschiff folgt einem Funksignal zur Erde und kracht in die Garage eines Vorstadthauses, im Fenster sitzt eine Katze.">' % (W, H) +
            '<defs><linearGradient id="fholz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A86E3C"/><stop offset=".55" stop-color="#8C5A30"/>'
            '<stop offset="1" stop-color="#6B4423"/></linearGradient>'
            '<radialGradient id="fschirm" cx=".74" cy=".34" r=".9"><stop offset="0" stop-color="#43337F"/><stop offset=".5" stop-color="#241A49"/>'
            '<stop offset="1" stop-color="#17122B"/></radialGradient>'
            '<radialGradient id="fvign" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>'
            '<radialGradient id="fknopf" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#F3B27A"/><stop offset=".85" stop-color="#B5523B"/><stop offset="1" stop-color="#5A2A18"/></radialGradient>'
            '<pattern id="fzeilen" width="6" height="3" patternUnits="userSpaceOnUse"><rect width="6" height="1" fill="#FFFFFF" opacity=".05"/></pattern>'
            '<clipPath id="fclip"><rect x="%d" y="%d" width="%d" height="%d" rx="30"/></clipPath></defs>' % (sx, sy, sw, sh) +
            # Füße, Gehäuse, Maserung
            '<rect x="62" y="314" width="46" height="20" rx="6" fill="#3A2A1C"/><rect x="372" y="314" width="46" height="20" rx="6" fill="#3A2A1C"/>'
            '<rect x="4" y="4" width="472" height="318" rx="32" fill="#4A301B"/><rect x="8" y="8" width="464" height="310" rx="29" fill="url(#fholz)"/>'
            '<path d="M22 12 Q240 4 458 14" stroke="#C9853F" stroke-width="2" opacity=".45" fill="none"/>'
            '<path d="M14 120 Q30 200 14 290 M466 40 Q456 160 466 300" stroke="#6B4423" stroke-width="1.6" opacity=".45" fill="none"/>'
            # Bildschirm mit Szene, Zeilen, Vignette, Spiegelung
            '<rect x="%d" y="%d" width="%d" height="%d" rx="36" fill="#2A1A0E"/>' % (sx - 7, sy - 7, sw + 14, sh + 14) +
            '<g clip-path="url(#fclip)"><rect x="%d" y="%d" width="%d" height="%d" fill="url(#fschirm)"/>' % (sx, sy, sw, sh) +
            '<g transform="translate(%d %d) scale(%.4f)">' % (sx, sy, k) + szene('f') + '</g>'
            '<rect x="%d" y="%d" width="%d" height="%d" fill="url(#fzeilen)"/><rect x="%d" y="%d" width="%d" height="%d" fill="url(#fvign)"/>' % (sx, sy, sw, sh, sx, sy, sw, sh) +
            '<path d="M%d %d Q%d %d %d %d Q%d %d %d %dZ" fill="#FFFFFF" opacity=".06"/></g>' % (sx + 10, sy + 14, sx + 110, sy + 2, sx + 200, sy + 8, sx + 90, sy + 30, sx + 12, sy + 110) +
            '<rect x="%d" y="%d" width="%d" height="%d" rx="30" fill="none" stroke="#120B06" stroke-width="3"/>' % (sx, sy, sw, sh) +
            # Bedienfeld: zwei Drehknöpfe, Lautsprecher, Betriebslampe
            '<rect x="396" y="26" width="64" height="266" rx="16" fill="#5A3B22"/><rect x="396" y="26" width="64" height="266" rx="16" fill="none" stroke="#3A2A1C" stroke-width="2"/>'
            + knoepfe + gitter +
            '<circle class="lampe" cx="428" cy="278" r="4" fill="#9BE597"/><circle cx="428" cy="278" r="8" fill="#9BE597" opacity=".18"/></svg>')

def icon():
    # 80er-Fernseher mit Antenne, im Bild der zerberstende Planet
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><radialGradient id="g" cx=".7" cy=".3" r=".9"><stop offset="0" stop-color="#3B2E73"/>'
            '<stop offset="1" stop-color="#17122B"/></radialGradient><clipPath id="sc"><rect x="96" y="176" width="248" height="220" rx="34"/></clipPath></defs>'
            '<rect width="512" height="512" fill="url(#g)"/>'
            '<path d="M196 150 L150 70 M316 150 L372 64" stroke="#D9B98C" stroke-width="12" stroke-linecap="round"/><circle cx="150" cy="70" r="12" fill="#FFC857"/><circle cx="372" cy="64" r="12" fill="#FFC857"/>'
            '<rect x="56" y="140" width="400" height="296" rx="56" fill="#8C5A30"/><rect x="66" y="150" width="380" height="276" rx="48" fill="#A86E3C"/>'
            '<rect x="96" y="176" width="248" height="220" rx="34" fill="#17122B"/>'
            '<g clip-path="url(#sc)">' + sterne(26, 512, 512, 3, 2.4, 0).replace('opacity=".85"', 'opacity=".7"') +
            planet_melmac(222, 284, 56, 'i', ring=False) + '</g>'
            '<rect x="96" y="176" width="248" height="220" rx="34" fill="none" stroke="#2A1A0E" stroke-width="8"/>'
            '<circle cx="400" cy="226" r="24" fill="#2A1A0E"/><circle cx="400" cy="226" r="15" fill="#E08A45"/><path d="M400 212 V226" stroke="#2A1A0E" stroke-width="5" stroke-linecap="round"/>'
            '<circle cx="400" cy="298" r="20" fill="#2A1A0E"/><circle cx="400" cy="298" r="12" fill="#7FD1C1"/>'
            '<path d="M378 344 H422 M378 360 H422 M378 376 H422" stroke="#2A1A0E" stroke-width="6" stroke-linecap="round"/>'
            '<rect x="120" y="436" width="40" height="30" rx="8" fill="#5A3B22"/><rect x="352" y="436" width="40" height="30" rx="8" fill="#5A3B22"/></svg>')

def wohnzimmer():
    W, H = 360, 200
    return ('<svg viewBox="0 0 %d %d" role="img" aria-label="Gezeichnetes 80er-Wohnzimmer: Sofa, Stehlampe, Röhrenfernseher, Telefon, Katze auf der Sofalehne, im Fenster ein Raumschiff">' % (W, H) +
            '<defs><pattern id="tap" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#3E2E58"/>'
            '<path d="M0 18 L18 0" stroke="#4A3868" stroke-width="5"/></pattern></defs>'
            '<rect width="360" height="200" fill="url(#tap)"/><rect y="150" width="360" height="50" fill="#5A3B22"/>'
            '<path d="M0 150 H360" stroke="#7A5232" stroke-width="4"/><path d="M0 170 H360 M0 186 H360" stroke="#4A301B" stroke-width="1.5"/>'
            # Fenster mit Nachthimmel
            '<rect x="138" y="22" width="84" height="64" rx="4" fill="#17122B"/>' + '<g>' + sterne(16, 84, 64, 11, 1.1, 1).replace('<circle cx="', '<circle transform="translate(138 22)" cx="') + '</g>'
            '<g transform="translate(196 44) rotate(28) scale(.28)"><path d="M26 0 Q44 -9 64 -2 Q50 0 64 3 Q44 9 26 0Z" fill="#FF9B3D"/>'
            '<path d="M-26 0 Q-24 -11 0 -11 Q22 -11 28 0 Q22 11 0 11 Q-24 11 -26 0Z" fill="#D9C7A8"/></g>'
            '<path d="M180 22 V86 M138 54 H222" stroke="#6B4423" stroke-width="4"/><rect x="134" y="18" width="92" height="72" rx="6" fill="none" stroke="#8C5A30" stroke-width="6"/>'
            '<path d="M128 14 Q140 60 132 98 L126 98 Q130 56 118 14Z M232 14 Q220 60 228 98 L234 98 Q230 56 242 14Z" fill="#B5523B" opacity=".9"/>'
            # Stehlampe
            '<path d="M38 152 V70" stroke="#D9B98C" stroke-width="3"/><path d="M24 70 L52 70 L46 46 L30 46Z" fill="#FFC857"/><ellipse cx="38" cy="152" rx="12" ry="3" fill="#2A1A0E"/>'
            '<circle class="lampe" cx="38" cy="72" r="26" fill="#FFD27A" opacity=".18"/>'
            # Sofa
            '<path d="M70 112 Q70 98 84 98 H220 Q234 98 234 112 V128 H70Z" fill="#C9853F"/>'
            '<path d="M60 122 Q60 112 72 112 Q82 112 82 124 V150 H60Z M222 124 Q222 112 232 112 Q244 112 244 122 V150 H222Z" fill="#9A6235"/>'
            '<rect x="80" y="126" width="144" height="18" rx="6" fill="#E0A766"/><path d="M128 126 V144 M176 126 V144" stroke="#C9853F" stroke-width="2"/>'
            '<path d="M70 150 v6 M234 150 v6" stroke="#2A1A0E" stroke-width="4"/>'
            + katze(236, 104, .7, '#1A1228') +
            # Beistelltisch mit Telefon
            '<rect x="252" y="122" width="34" height="5" fill="#6B4423"/><path d="M256 127 V152 M282 127 V152" stroke="#6B4423" stroke-width="3"/>'
            '<path d="M258 122 Q258 112 269 112 Q280 112 280 122Z" fill="#B5523B"/><path d="M257 111 Q269 104 281 111" stroke="#2A1A0E" stroke-width="4" fill="none" stroke-linecap="round"/>'
            '<circle cx="269" cy="117" r="3" fill="#F7EFE4"/>'
            # Röhrenfernseher mit Antenne
            '<rect x="298" y="104" width="54" height="46" rx="8" fill="#8C5A30"/><rect x="304" y="110" width="34" height="32" rx="5" fill="#17122B"/>'
            '<g class="tv-bild">' + ''.join('<rect x="%.1f" y="112" width="4.4" height="28" fill="%s"/>' % (305 + i * 4.6, c)
                                          for i, c in enumerate(['#FFC857', '#7FD1C1', '#9BE597', '#E08A45', '#B5523B', '#7B6BD6', '#F7EFE4'])) + '</g>'
            '<circle cx="345" cy="118" r="2.4" fill="#2A1A0E"/><circle cx="345" cy="128" r="2.4" fill="#2A1A0E"/>'
            '<path d="M316 104 L306 86 M324 104 L338 84" stroke="#D9B98C" stroke-width="2" stroke-linecap="round"/>'
            '<rect x="302" y="150" width="46" height="4" fill="#4A301B"/>'
            # Teppich
            '<ellipse cx="160" cy="176" rx="96" ry="12" fill="#7FD1C1" opacity=".25"/></svg>')

def mikrofon():
    W, H = 360, 170
    return ('<svg viewBox="0 0 %d %d" role="img" aria-label="Gezeichnetes Synchronstudio: Mikrofon mit Poppschutz, Kopfhörer, Dialogbuch und Sprechblase Null Problemo">' % (W, H) +
            '<rect width="360" height="170" fill="#231B3E"/>'
            '<g fill="#2E2550">' + ''.join('<path d="M%d 0 h22 v170 h-22z"/>' % (i * 44) for i in range(9)) + '</g>'
            '<rect x="0" y="146" width="360" height="24" fill="#3A2A1C"/>'
            # Mikrofon
            '<path d="M120 146 V112" stroke="#9C8BB8" stroke-width="5"/><ellipse cx="120" cy="148" rx="26" ry="5" fill="#120D22"/>'
            '<path d="M104 112 Q120 120 136 112" stroke="#9C8BB8" stroke-width="4" fill="none"/>'
            '<rect x="104" y="40" width="32" height="64" rx="16" fill="#D9C7A8"/><path d="M106 56 H134 M106 66 H134 M106 76 H134 M106 86 H134" stroke="#A99472" stroke-width="2"/>'
            '<path d="M140 66 H142" stroke="#9C8BB8" stroke-width="3"/><circle cx="164" cy="66" r="22" fill="#17122B" opacity=".55" stroke="#9C8BB8" stroke-width="2.4"/>'
            '<path d="M150 56 H178 M146 64 H182 M146 72 H182 M150 80 H178 M156 46 V86 M164 44 V88 M172 46 V86" stroke="#4A3868" stroke-width="1"/>'
            # Schallwellen
            '<g class="wellen" fill="none" stroke="#7FD1C1" stroke-linecap="round" stroke-width="3"><path d="M196 52 Q206 66 196 80"/><path d="M208 44 Q224 66 208 88" opacity=".7"/>'
            '<path d="M220 36 Q242 66 220 96" opacity=".45"/></g>'
            # Kopfhörer + Dialogbuch
            '<path d="M36 120 Q36 92 62 92 Q88 92 88 120" fill="none" stroke="#E08A45" stroke-width="5"/><rect x="28" y="114" width="14" height="22" rx="5" fill="#B5523B"/>'
            '<rect x="82" y="114" width="14" height="22" rx="5" fill="#B5523B"/>'
            '<g transform="translate(270 112) rotate(-6)"><rect x="-34" y="-12" width="68" height="44" rx="3" fill="#F7EFE4"/>'
            '<path d="M-26 0 H26 M-26 8 H18 M-26 16 H24 M-26 24 H10" stroke="#C4B6A6" stroke-width="2"/></g>'
            # Sprechblase
            '<path d="M238 8 H348 Q356 8 356 16 V64 Q356 72 348 72 H270 L252 86 L256 72 H238 Q230 72 230 64 V16 Q230 8 238 8Z" fill="#F09A55"/>'
            + schrift('NULL', 293 - breite('NULL', 13, 2.6) / 2, 18, 13, '#1B1209', 2.2, 2.6)
            + schrift('PROBLEMO!', 293 - breite('PROBLEMO!', 13, 2.6) / 2, 44, 13, '#1B1209', 2.2, 2.6) + '</svg>')

def truemmer():
    W, H = 360, 170
    return ('<svg viewBox="0 0 %d %d" role="img" aria-label="Gezeichneter zerberstender Planet Melmac mit zwei Erklärungen: Atomkrieg laut Serie, Haartrockner unsicher">' % (W, H) +
            '<rect width="360" height="170" fill="#17122B"/>' + sterne(40, 360, 170, 21, 1.2, 1) +
            planet_melmac(180, 86, 34, 't') +
            '<path d="M120 54 L72 36" stroke="#9BE597" stroke-width="2" stroke-dasharray="3 4"/><path d="M240 118 L288 136" stroke="#FFD27A" stroke-width="2" stroke-dasharray="3 4"/>'
            '<rect x="8" y="18" width="118" height="34" rx="10" fill="rgba(110,200,100,.18)" stroke="#9BE597"/>'
            + schrift('ATOMKRIEG', 18, 30, 10, '#9BE597', 1.8, 2.6) +
            '<rect x="226" y="124" width="128" height="34" rx="10" fill="rgba(255,200,90,.15)" stroke="#FFD27A"/>'
            + schrift('HAARTROCKNER', 234, 136, 9, '#FFD27A', 1.7, 2.2) + '</svg>')

if __name__ == '__main__':
    for name, inhalt in [('alf-buehne.svg', buehne()), ('alf-motiv-fernseher.svg', fernseher()), ('alf-icon.svg', icon()), ('alf-motiv-wohnzimmer.svg', wohnzimmer()),
                         ('alf-motiv-mikrofon.svg', mikrofon()), ('alf-motiv-truemmer.svg', truemmer())]:
        open(os.path.join(D, name), 'w').write(inhalt)
        print(name, len(inhalt))
