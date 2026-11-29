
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
