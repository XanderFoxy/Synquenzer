# Zeichnet die eigenen Symbole (Bühne + App-Icon) der drei Themen als SVG. Keine Figuren, nur Motive.
import os, random
D = os.path.dirname(os.path.abspath(__file__))

def lasagne(x, y, s):
    """Lasagne-Stück (eigene Zeichnung), Ursprung oben links, Maßstab s (Grundgröße 200x150)."""
    def P(pts):
        return ' '.join('%.1f,%.1f' % (x + a * s, y + b * s) for a, b in pts)
    farben_v = ['#F7D58A', '#C8402A', '#FFF3D6', '#F2C46B', '#B8352A', '#F7D58A']
    farben_s = ['#E2B868', '#A8331F', '#EBD9B4', '#D9A955', '#962A20', '#E2B868']
    g = []
    g.append('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#000" opacity=".18"/>' % (x + 112 * s, y + 150 * s, 104 * s, 14 * s))
    n = len(farben_v)
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n
        g.append('<polygon fill="%s" points="%s"/>' % (farben_v[i], P([(70, 65 + 85 * t0), (200, 45 + 85 * t0), (200, 45 + 85 * t1), (70, 65 + 85 * t1)])))
        g.append('<polygon fill="%s" points="%s"/>' % (farben_s[i], P([(20, 40 + 85 * t0), (70, 65 + 85 * t0), (70, 65 + 85 * t1), (20, 40 + 85 * t1)])))
    g.append('<polygon fill="#F6C445" points="%s"/>' % P([(20, 40), (150, 20), (200, 45), (70, 65)]))
    for cx, cy, r in [(60, 42, 7), (100, 34, 5), (140, 38, 8), (118, 50, 4), (85, 52, 5)]:
        g.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#E0892B" opacity=".75"/>' % (x + cx * s, y + cy * s, r * s))
    # Käse läuft über die Kante
    g.append('<path fill="#F6C445" d="M%s L%s L%s Q%s %s Q%s %s Q%s %s Z"/>' % (
        P([(70, 63)]), P([(200, 43)]), P([(200, 52)]), P([(185, 72)]), P([(178, 55)]), P([(140, 70)]), P([(128, 62)]), P([(95, 80)]), P([(70, 70)])))
    # Basilikum
    g.append('<g transform="translate(%.1f %.1f) rotate(-24) scale(%.3f)"><ellipse rx="24" ry="10" fill="#4E7A28"/><path d="M-22 0 H20" stroke="#2F5216" stroke-width="2.5" stroke-linecap="round"/></g>' % (x + 112 * s, y + 34 * s, s))
    g.append('<g transform="translate(%.1f %.1f) rotate(30) scale(%.3f)"><ellipse rx="18" ry="8" fill="#5E8F32"/><path d="M-16 0 H15" stroke="#2F5216" stroke-width="2.5" stroke-linecap="round"/></g>' % (x + 134 * s, y + 28 * s, s))
    return ''.join(g)

def dampf(x, y, s):
    return ''.join('<path d="M%.1f %.1f q%.1f %.1f 0 %.1f t0 %.1f" fill="none" stroke="#fff" stroke-width="%.1f" stroke-linecap="round" opacity=".55"/>' % (
        x + dx * s, y, 10 * s, -10 * s, -20 * s, -20 * s, 5 * s) for dx in (0, 26, 52))

def streifen(farbe, op, xs=((40, 90), (92, 120), (146, 84)), y0=0, kipp=6):
    """Tigerstreifen als spitz zulaufende Keile vom oberen Rand."""
    out = []
    for x, L in xs:
        out.append('<path d="M%.1f %.1f Q%.1f %.1f %.1f %.1f Q%.1f %.1f %.1f %.1f Z"/>' % (
            x - 15, y0, x + kipp - 4, y0 + L * .55, x + kipp, y0 + L, x + kipp + 16, y0 + L * .45, x + 15, y0))
    return '<g fill="%s" opacity="%s">%s</g>' % (farbe, op, ''.join(out))

def garfield():
    hero = ('<svg class="hero" viewBox="0 0 800 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' +
            streifen('#3A2314', '.14', xs=((30, 70), (78, 96), (128, 64), (420, 60), (466, 84), (512, 56))) +
            '<circle cx="735" cy="40" r="74" fill="#FFD27A" opacity=".35"/>' + dampf(690, 70, 1) + lasagne(622, 82, 0.86) + '</svg>')
    icon = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB547"/>'
            '<stop offset="1" stop-color="#E9761A"/></linearGradient></defs><rect width="512" height="512" fill="url(#g)"/>' +
            streifen('#3A2314', '.85', xs=((150, 92), (226, 120), (302, 120), (378, 92)), kipp=0) + lasagne(116, 170, 1.45) + '</svg>')
    return hero, icon

def sterne(n, w, h, seed, maxr=1.6, farbe='#fff'):
    r = random.Random(seed)
    return ''.join('<circle cx="%.1f" cy="%.1f" r="%.2f" fill="%s" opacity="%.2f"/>' % (r.uniform(0, w), r.uniform(0, h), r.uniform(.4, maxr), farbe, r.uniform(.35, .95)) for _ in range(n))

def planet(cx, cy, r):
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

def ufo(x, y, s):
    return ('<g transform="translate(%.1f %.1f) scale(%.2f) rotate(-12)"><ellipse cx="0" cy="-6" rx="14" ry="11" fill="#7FD1C1" opacity=".8"/>'
            '<ellipse cx="0" cy="0" rx="34" ry="9" fill="#D9B98C"/><ellipse cx="0" cy="2" rx="34" ry="5" fill="#9A6235"/>'
            '<circle cx="-18" cy="1" r="2.2" fill="#FFC857"/><circle cx="0" cy="3" r="2.2" fill="#FFC857"/><circle cx="18" cy="1" r="2.2" fill="#FFC857"/>'
            '<path d="M38 2 l40 10 M36 8 l30 14" stroke="#FFC857" stroke-width="2" stroke-linecap="round" opacity=".5"/></g>') % (x, y, s)

def alf():
    hero = ('<svg class="hero" viewBox="0 0 800 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' + sterne(140, 800, 220, 7) +
            planet(720, 70, 44) + ufo(605, 58, .9) +
            '<path d="M0 200 Q200 176 420 196 T630 192 T800 178 V220 H0Z" fill="#5A3B22"/><path d="M0 210 Q240 192 460 206 T800 196 V220 H0Z" fill="#3A2A1C"/>'
            '<g fill="#FFC857" opacity=".9"><circle cx="652" cy="120" r="2.4"/><circle cx="668" cy="132" r="1.6"/><circle cx="642" cy="138" r="1.3"/></g></svg>')
    icon = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><radialGradient id="g" cx=".7" cy=".3" r=".9"><stop offset="0" stop-color="#3B2E73"/>'
            '<stop offset="1" stop-color="#17122B"/></radialGradient></defs><rect width="512" height="512" fill="url(#g)"/>' + sterne(60, 512, 512, 3, 2.6) +
            planet(256, 250, 110) + '</svg>')
    return hero, icon

def sonne(cx, cy, r, gid, bg):
    streifen_ = ''.join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (cx - r, cy + r * f, r * 2, r * h, bg)
                        for f, h in [(.12, .05), (.3, .07), (.48, .09), (.66, .11), (.84, .13)])
    return ('<defs><linearGradient id="%s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD319"/><stop offset=".55" stop-color="#FF8A3D"/>'
            '<stop offset="1" stop-color="#FF2E88"/></linearGradient></defs><circle cx="%.1f" cy="%.1f" r="%.1f" fill="url(#%s)"/>%s') % (gid, cx, cy, r, gid, streifen_)

def gitter(w, y0, h, farbe, n=9):
    out = []
    for i in range(n):
        t = (i / n) ** 1.8
        out.append('<path d="M0 %.1f H%d" stroke="%s" stroke-width="1.4" opacity="%.2f"/>' % (y0 + h * t, w, farbe, .35 + .6 * t))
    for k in range(-8, 9):
        out.append('<path d="M%.1f %.1f L%.1f %.1f" stroke="%s" stroke-width="1.4" opacity=".7"/>' % (w / 2 + k * 8, y0, w / 2 + k * w / 7, y0 + h, farbe))
    return ''.join(out)

def achtziger():
    hero = ('<svg class="hero" viewBox="0 0 800 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">'
            '<stop offset="0" stop-color="#0E0322"/><stop offset=".62" stop-color="#3A0C5E"/><stop offset="1" stop-color="#0E0322"/></linearGradient></defs>'
            '<rect width="800" height="220" fill="url(#hg)"/>' + sterne(80, 800, 120, 11) + sonne(690, 112, 62, 'sg', '#2A0A4C') +
            '<path d="M0 140 L70 112 L130 128 L200 100 L270 126 L330 108 L400 130 L460 102 L510 128 L570 96 L630 134 L700 110 L760 132 L800 118 V140Z" fill="#2A0A4C"/>'
            '<rect y="140" width="800" height="80" fill="#0E0322"/>' + gitter(800, 140, 80, '#19E3FF', 9) + '</svg>')
    icon = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0E0322"/>' + sterne(30, 512, 260, 5, 2.2) +
            sonne(256, 232, 128, 'si', '#0E0322') + '<rect y="300" width="512" height="212" fill="#0E0322"/>' + gitter(512, 300, 212, '#19E3FF', 8) + '</svg>')
    return hero, icon

# ALF: seit 29.11. eigene, größere Welt in zeichne_alf.py (Bühne, Icon, Motive) – alte alf() bleibt nur als Notfall
import subprocess, sys
subprocess.run([sys.executable, '-I', os.path.join(D, 'zeichne_alf.py')], check=True)
for name, fn in [('garfield', garfield), ('achtziger', achtziger)]:
    h, i = fn()
    open(os.path.join(D, name + '-buehne.svg'), 'w').write(h)
    open(os.path.join(D, name + '-icon.svg'), 'w').write(i)
    print(name, len(h), len(i))

# ---------- Bim Bam Bino: Fernseher mit Antenne, Holzschiff unter Glaskuppel (eigene Motive, keine Figuren) ----------
def glasschiff(x, y, s, pre):
    """Holzschiff unter einer Glaskuppel, Mitte des Decks bei (x, y), Grundbreite etwa 240 * s."""
    g = ['<g transform="translate(%.1f %.1f) scale(%.3f)">' % (x, y, s)]
    # Funkelspur hinter dem Schiff
    g.append('<g fill="#FFE9A8">' + ''.join('<circle cx="%d" cy="%d" r="%.1f" opacity="%.2f"/>' % (cx, cy, r, o)
             for cx, cy, r, o in [(-128, 30, 4, .9), (-150, 40, 3, .7), (-170, 46, 2.4, .55), (-192, 50, 1.8, .4), (-140, 18, 2, .6)]) + '</g>')
    # Masten und Segel (unter der Kuppel)
    g.append('<path d="M0 2V-80M-48 2V-56" stroke="#6B3E1F" stroke-width="5" stroke-linecap="round"/>')
    g.append('<path d="M-1 -72L46 -67Q57 -45 46 -22L-1 -20Z" fill="#FFF6E3" stroke="#E3C9A0" stroke-width="2"/>')
    g.append('<path d="M-49 -50L-13 -47Q-5 -32 -13 -16L-49 -15Z" fill="#FFF6E3" stroke="#E3C9A0" stroke-width="2"/>')
    g.append('<path d="M14 -60Q30 -46 16 -30" fill="none" stroke="#E8414A" stroke-width="3" stroke-linecap="round" opacity=".7"/>')
    g.append('<path d="M0 -80L24 -74L0 -68Z" fill="#E8414A"/>')
    # Kuppel aus Glas
    g.append('<defs><radialGradient id="%sk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/>'
             '<stop offset=".6" stop-color="#BFF3FF" stop-opacity=".18"/><stop offset="1" stop-color="#7FD8FF" stop-opacity=".35"/></radialGradient></defs>' % pre)
    g.append('<path d="M-104 0A104 96 0 0 1 104 0Z" fill="url(#%sk)" stroke="#D9FBFF" stroke-width="3.5"/>' % pre)
    g.append('<path d="M-70 -56A78 72 0 0 1 -22 -86" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".75"/>')
    g.append('<path d="M-84 -26A90 84 0 0 1 -78 -40" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".6"/>')
    # Metallring und Rumpf
    g.append('<rect x="-110" y="-5" width="220" height="11" rx="5.5" fill="#C9D6E8" stroke="#8EA2BF" stroke-width="2"/>')
    g.append('<path d="M-106 6H106L124 -12L116 12L92 46Q0 62 -92 46Z" fill="#A8642F" stroke="#5E3418" stroke-width="3" stroke-linejoin="round"/>')
    g.append('<path d="M-100 20H104M-94 34H96" stroke="#7A4421" stroke-width="2.5" opacity=".7"/>')
    g.append(''.join('<circle cx="%d" cy="27" r="5.5" fill="#FFD27A" stroke="#5E3418" stroke-width="2"/>' % cx for cx in (-54, -22, 10, 42)))
    g.append('</g>')
    return ''.join(g)

def fernseher(x, y, s, pre, inhalt=''):
    """Röhrenfernseher mit Antenne, Ecke oben links des Gehäuses bei (x, y), Grundmaß 160 x 136 (Antenne bis -58)."""
    g = ['<g transform="translate(%.1f %.1f) scale(%.3f)">' % (x, y, s)]
    g.append('<path d="M80 6L42 -48M80 6L122 -54" stroke="#1D2747" stroke-width="4.5" stroke-linecap="round"/>')
    g.append('<circle cx="42" cy="-48" r="7" fill="#FFC83D" stroke="#1D2747" stroke-width="3"/><circle cx="122" cy="-54" r="7" fill="#3DA5FF" stroke="#1D2747" stroke-width="3"/>')
    g.append('<path d="M62 8A18 16 0 0 1 98 8Z" fill="#1D2747"/>')
    g.append('<rect x="22" y="130" width="20" height="14" rx="4" fill="#1D2747"/><rect x="118" y="130" width="20" height="14" rx="4" fill="#1D2747"/>')
    g.append('<rect x="0" y="4" width="160" height="132" rx="24" fill="#E8414A" stroke="#1D2747" stroke-width="4"/>')
    g.append('<path d="M6 112Q80 128 154 112V112Q154 132 136 132H24Q6 132 6 112Z" fill="#B82E37" opacity=".55"/>')
    g.append('<rect x="12" y="16" width="112" height="106" rx="22" fill="#1D2747"/>')
    g.append('<defs><linearGradient id="%ss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2B3F86"/><stop offset="1" stop-color="#5A2E8C"/></linearGradient>'
             '<clipPath id="%sc"><rect x="19" y="23" width="98" height="92" rx="17"/></clipPath></defs>' % (pre, pre))
    g.append('<rect x="19" y="23" width="98" height="92" rx="17" fill="url(#%ss)"/>' % pre)
    g.append('<g clip-path="url(#%sc)">%s<path d="M19 23H80Q40 40 19 78Z" fill="#FFFFFF" opacity=".1"/></g>' % (pre, inhalt))
    g.append('<circle cx="141" cy="38" r="10" fill="#FFC83D" stroke="#1D2747" stroke-width="3"/><path d="M141 31V38" stroke="#1D2747" stroke-width="3" stroke-linecap="round"/>')
    g.append('<circle cx="141" cy="66" r="10" fill="#3DA5FF" stroke="#1D2747" stroke-width="3"/><path d="M135 63L141 66" stroke="#1D2747" stroke-width="3" stroke-linecap="round"/>')
    g.append('<path d="M132 90H150M132 99H150M132 108H150" stroke="#1D2747" stroke-width="3" stroke-linecap="round"/>')
    g.append('</g>')
    return ''.join(g)

def bildschirm_inhalt(pre):
    return '<g transform="translate(19 23)">' + sterne(22, 98, 92, 21, 1.5) + '</g>' + glasschiff(68, 78, .3, pre + 'm')

def sonnenstrahlen(cx, cy, n, r, farbe, op):
    import math
    out = []
    for i in range(n):
        a0 = 2 * math.pi * i / n
        a1 = a0 + math.pi / n
        out.append('M%.1f %.1fL%.1f %.1fL%.1f %.1fZ' % (cx, cy, cx + r * math.cos(a0), cy + r * math.sin(a0), cx + r * math.cos(a1), cy + r * math.sin(a1)))
    return '<path d="%s" fill="%s" opacity="%s"/>' % (''.join(out), farbe, op)

def wolke(x, y, s, op='.9'):
    return ('<g transform="translate(%.1f %.1f) scale(%.2f)" fill="#FFFFFF" opacity="%s"><circle cx="0" cy="0" r="16"/><circle cx="20" cy="-8" r="20"/>'
            '<circle cx="42" cy="0" r="15"/><rect x="-16" y="0" width="74" height="15" rx="7.5"/></g>') % (x, y, s, op)

FARBBALKEN = ['#FFC83D', '#3DA5FF', '#3FB96B', '#FF6FAE', '#E8414A', '#7B4FD6', '#FF8A2B']

def bimbambino():
    balken = ''.join('<rect x="%.1f" y="208" width="%.1f" height="12" fill="%s"/>' % (i * 800 / 14, 800 / 14 + .5, FARBBALKEN[i % 7]) for i in range(14))
    konfetti = ''.join('<rect x="%d" y="%d" width="9" height="9" rx="2" fill="%s" transform="rotate(%d %d %d)" opacity=".85"/>' % (
        x, y, FARBBALKEN[i % 7], 20 * i, x + 4, y + 4) for i, (x, y) in enumerate([(392, 140), (452, 96), (520, 150), (566, 70), (600, 176), (430, 186), (500, 40)]))
    hero = ('<svg class="hero" viewBox="0 0 800 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' +
            sonnenstrahlen(712, 112, 16, 520, '#FFFFFF', '.13') + '<circle cx="712" cy="112" r="96" fill="#FFE27A" opacity=".55"/>' +
            wolke(420, 40, 1.1) + wolke(540, 22, .8, '.75') + konfetti +
            fernseher(640, 64, .9, 'bbh', bildschirm_inhalt('bbh')) + balken + '</svg>')
    icon = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD54F"/>'
            '<stop offset="1" stop-color="#FFB020"/></linearGradient></defs><rect width="512" height="512" fill="url(#g)"/>' +
            sonnenstrahlen(256, 270, 14, 420, '#FFFFFF', '.22') +
            fernseher(96, 150, 2.0, 'bbi', bildschirm_inhalt('bbi')) +
            ''.join('<rect x="%.1f" y="486" width="%.1f" height="26" fill="%s"/>' % (i * 512 / 7, 512 / 7 + .5, FARBBALKEN[i]) for i in range(7)) + '</svg>')
    motiv = ('<svg viewBox="0 0 800 300" role="img" aria-label="Eigene Zeichnung: ein Holzschiff mit Segeln unter einer Glaskuppel fliegt durch den Sternenhimmel">'
             '<defs><linearGradient id="bmh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D2747"/><stop offset="1" stop-color="#4A2C7A"/></linearGradient></defs>'
             '<rect width="800" height="300" fill="url(#bmh)"/>' + sterne(110, 800, 300, 33, 1.9) +
             '<circle cx="660" cy="64" r="34" fill="#FFE27A"/><circle cx="676" cy="56" r="30" fill="#1D2747" opacity=".92"/>' +
             '<path d="M90 70l40 14" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".7"/><circle cx="132" cy="85" r="4" fill="#FFFFFF"/>' +
             glasschiff(430, 190, 1.1, 'bmo') + '</svg>')
    return hero, icon, motiv

h, i, m = bimbambino()
open(os.path.join(D, 'bimbambino-buehne.svg'), 'w').write(h)
open(os.path.join(D, 'bimbambino-icon.svg'), 'w').write(i)
open(os.path.join(D, 'bimbambino-motiv.svg'), 'w').write(m)
print('bimbambino', len(h), len(i), len(m))

# Musik-Fanseiten (Bohlen, Alphaville): eigene Motive in zeichne_musik.py – einzeln aufrufen: python3 -I themen/zeichne_musik.py (29.11.)
# ACHTUNG: zeichne.py überschreibt alf-buehne.svg mit einer älteren Fassung aus zeichne_alf.py – danach alf-buehne.svg zurückholen.
