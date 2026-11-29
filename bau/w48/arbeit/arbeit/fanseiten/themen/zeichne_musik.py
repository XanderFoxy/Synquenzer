# Eigene Motive für die Musik-Fanseiten (keine Personen, keine Cover, keine Logos):
#  bohlen:     80er-Pastell im Memphis-Stil + Neon-Kassette + Equalizer
#  alphaville: dunkler Sternenhimmel, Sternbild, Mondsichel, Zukunftsstadt
import os, random
D = os.path.dirname(os.path.abspath(__file__))

def r(x):
    return ('%.1f' % x).rstrip('0').rstrip('.')

# ---------------- Bohlen ----------------
def kringel(x, y, l, farbe, w=6):
    d = 'M%s %s' % (r(x), r(y))
    for i in range(int(l)):
        d += ' q%s %s %s 0' % (r(9), r(-10 if i % 2 == 0 else 10), r(18))
    return '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (d, farbe, w)

def kassette(x, y, s, drehen=-8, cls=''):
    """Kompaktkassette (eigene Zeichnung)"""
    g = '<g class="%s" transform="translate(%s %s) rotate(%s) scale(%s)">' % (cls, r(x), r(y), drehen, r(s))
    g += '<rect x="-150" y="-95" width="300" height="190" rx="18" fill="#241042"/>'
    g += '<rect x="-142" y="-87" width="284" height="174" rx="13" fill="#FF4FA3"/>'
    g += '<rect x="-122" y="-74" width="244" height="104" rx="10" fill="#FFF7FB"/>'
    for i, f in enumerate(['#00C2D1', '#FFD166', '#B69CFF']):
        g += '<rect x="-122" y="%s" width="244" height="9" fill="%s"/>' % (-62 + i * 13, f)
    g += '<rect x="-74" y="-18" width="148" height="40" rx="20" fill="#241042"/>'
    for cx in (-48, 48):
        g += '<g class="spule"><circle cx="%s" cy="2" r="17" fill="#FFF7FB"/>' % cx
        for k in range(6):
            import math
            a = k * math.pi / 3
            g += '<rect x="%s" y="%s" width="4" height="9" rx="1" fill="#241042" transform="rotate(%s %s %s)"/>' % (r(cx - 2), r(2 - 17), r(k * 60), cx, 2)
        g += '<circle cx="%s" cy="2" r="6" fill="#241042"/></g>' % cx
    g += '<rect x="-24" y="-6" width="48" height="16" rx="3" fill="#3B2466"/>'
    g += '<path d="M-96 87 L-80 52 H80 L96 87Z" fill="#241042"/>'
    for cx in (-58, -20, 20, 58):
        g += '<circle cx="%s" cy="72" r="5" fill="#FF4FA3"/>' % cx
    return g + '</g>'

def bohlen():
    random.seed(7)
    bg = ('<defs><linearGradient id="bh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD6E8"/><stop offset=".5" stop-color="#EBD9FF"/>'
          '<stop offset="1" stop-color="#C9F4EE"/></linearGradient></defs><rect width="800" height="220" fill="url(#bh)"/>')
    deko = ''
    for i in range(46):  # Punkteraster rechts
        deko += '<circle cx="%s" cy="%s" r="2.4" fill="#241042" opacity=".18"/>' % (470 + (i % 9) * 16, 18 + (i // 9) * 16)
    deko += kringel(380, 196, 5, '#FF4FA3', 6) + kringel(610, 28, 6, '#00C2D1', 6)
    deko += '<path d="M455 150 l26 -44 l26 44z" fill="none" stroke="#241042" stroke-width="5" stroke-linejoin="round"/>'
    deko += '<path d="M742 172 l22 -38 l22 38z" fill="#FFD166" stroke="#241042" stroke-width="4" stroke-linejoin="round"/>'
    deko += '<circle cx="770" cy="40" r="18" fill="#00C2D1" stroke="#241042" stroke-width="4"/>'
    deko += '<rect x="520" y="168" width="36" height="36" rx="4" fill="#B69CFF" stroke="#241042" stroke-width="4" transform="rotate(18 538 186)"/>'
    eq = '<g class="eq">'
    for i in range(9):
        h = 18 + (i * 37) % 46
        eq += '<rect class="eq%d" x="%s" y="%s" width="12" height="%s" rx="3" fill="%s"/>' % (i % 3, 404 + i * 17, 214 - h, h, ['#FF4FA3', '#00C2D1', '#B69CFF'][i % 3])
    eq += '</g>'
    hero = ('<svg class="hero bohlen-szene" viewBox="0 0 800 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' + bg + deko + eq +
            kassette(650, 112, .52, -9, 'kassette') + '</svg>')
    icon = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="bi" x1="0" y1="0" x2="1" y2="1">'
            '<stop offset="0" stop-color="#FFD6E8"/><stop offset=".55" stop-color="#EBD9FF"/><stop offset="1" stop-color="#C9F4EE"/></linearGradient></defs>'
            '<rect width="512" height="512" fill="url(#bi)"/>' + kringel(60, 92, 6, '#FF4FA3', 14) +
            '<path d="M360 470 l44 -76 l44 76z" fill="#FFD166" stroke="#241042" stroke-width="10" stroke-linejoin="round"/>'
            '<circle cx="438" cy="84" r="34" fill="#00C2D1" stroke="#241042" stroke-width="10"/>' + kassette(256, 270, 1.28, -9) + '</svg>')
    return hero, icon

# ---------------- Alphaville ----------------
def sterne(n, w, h, seed, maxr=1.8, cls='st'):
    random.seed(seed)
    out = ''
    for i in range(n):
        x, y, rr = random.uniform(0, w), random.uniform(0, h), random.uniform(.5, maxr)
        out += '<circle class="%s%s" cx="%s" cy="%s" r="%s" fill="#FFFFFF" opacity="%s"/>' % (cls, i % 4, r(x), r(y), r(rr), r(random.uniform(.35, .95)))
    return out

def skyline(w, y0, h, seed, fenster=True):
    random.seed(seed)
    x, out = 0, ''
    while x < w:
        bw = random.choice([22, 28, 34, 40, 18])
        bh = random.uniform(.25, 1) * h
        top = y0 + h - bh
        form = random.random()
        if form < .18:  # Turm mit Spitze
            out += '<path d="M%s %s h%s v-%s l-%s -%s l-%s %s z" fill="#050817"/>' % (r(x), r(y0 + h), bw, r(bh), r(bw / 2), r(14), r(bw / 2), r(14))
        elif form < .3:  # Kuppel
            out += '<path d="M%s %s v-%s a%s %s 0 0 1 %s 0 v%s z" fill="#050817"/>' % (r(x), r(y0 + h), r(bh), r(bw / 2), r(bw / 2), bw, r(bh))
        else:
            out += '<rect x="%s" y="%s" width="%s" height="%s" fill="#050817"/>' % (r(x), r(top), bw, r(bh + 1))
        if fenster:
            for fx in range(int(x) + 4, int(x + bw) - 4, 7):
                for fy in range(int(top) + 8, int(y0 + h) - 4, 9):
                    if random.random() < .16:
                        out += '<rect class="fe" x="%d" y="%d" width="3" height="4" fill="#F2C14E" opacity="%s"/>' % (fx, fy, r(random.uniform(.5, .95)))
        x += bw + random.choice([0, 2, 4])
    return out

def mond(cx, cy, rr, mid):
    """Mondsichel über eine Maske (der Himmel bleibt sichtbar)"""
    return ('<mask id="%s"><rect x="%s" y="%s" width="%s" height="%s" fill="#fff"/><circle cx="%s" cy="%s" r="%s" fill="#000"/></mask>'
            '<radialGradient id="%sh"><stop offset=".55" stop-color="#F2C14E" stop-opacity=".22"/><stop offset="1" stop-color="#F2C14E" stop-opacity="0"/></radialGradient>'
            '<circle cx="%s" cy="%s" r="%s" fill="url(#%sh)"/>'
            '<circle class="mond" cx="%s" cy="%s" r="%s" fill="#F5D27A" mask="url(#%s)"/>' %
            (mid, cx - rr * 2, cy - rr * 2, rr * 4, rr * 4, r(cx + rr * .42), r(cy - rr * .22), r(rr * .9), mid, cx, cy, r(rr * 1.9), mid, cx, cy, rr, mid))

def sternbild(punkte, cls='sb'):
    d = 'M' + ' L'.join('%s %s' % p for p in punkte)
    out = '<path class="%s" d="%s" fill="none" stroke="#8FD3FF" stroke-width="1.2" stroke-dasharray="3 4" opacity=".55"/>' % (cls, d)
    for x, y in punkte:
        out += '<circle cx="%s" cy="%s" r="2.6" fill="#FFFFFF"/><circle cx="%s" cy="%s" r="6" fill="#8FD3FF" opacity=".18"/>' % (x, y, x, y)
    return out

def alphaville():
    bg = ('<defs><linearGradient id="ah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03061A"/><stop offset=".6" stop-color="#0E1B45"/>'
          '<stop offset="1" stop-color="#25336E"/></linearGradient><radialGradient id="ag" cx=".8" cy=".3" r=".5"><stop offset="0" stop-color="#F2C14E" stop-opacity=".22"/>'
          '<stop offset="1" stop-color="#F2C14E" stop-opacity="0"/></radialGradient></defs><rect width="800" height="220" fill="url(#ah)"/><rect width="800" height="220" fill="url(#ag)"/>')
    hero = ('<svg class="hero av-szene" viewBox="0 0 800 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' + bg + sterne(120, 800, 170, 3) +
            sternbild([(468, 40), (512, 62), (560, 52), (600, 84), (648, 70)]) + mond(712, 58, 30, 'avm') +
            '<path class="schnuppe" d="M300 30 l70 22" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
            skyline(800, 150, 70, 5) + '</svg>')
    icon = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="ai" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03061A"/>'
            '<stop offset=".65" stop-color="#0E1B45"/><stop offset="1" stop-color="#2A3A7A"/></linearGradient></defs><rect width="512" height="512" fill="url(#ai)"/>' +
            sterne(40, 512, 330, 9, 2.6, 'i') + sternbild([(90, 150), (150, 110), (214, 136), (260, 92)]) + mond(372, 156, 82, 'avmi') +
            skyline(512, 330, 182, 12) + '</svg>')
    return hero, icon

for name, fn in [('bohlen', bohlen), ('alphaville', alphaville)]:
    h, i = fn()
    open(os.path.join(D, name + '-buehne.svg'), 'w').write(h)
    open(os.path.join(D, name + '-icon.svg'), 'w').write(i)
    print(name, len(h), len(i))
