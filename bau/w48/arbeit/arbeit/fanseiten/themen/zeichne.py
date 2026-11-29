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

for name, fn in [('garfield', garfield), ('alf', alf), ('achtziger', achtziger)]:
    h, i = fn()
    open(os.path.join(D, name + '-buehne.svg'), 'w').write(h)
    open(os.path.join(D, name + '-icon.svg'), 'w').write(i)
    print(name, len(h), len(i))
