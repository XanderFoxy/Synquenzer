# Erweitert kern/kern.js um: Karten-Details (dl), eigenen Knopftext, interne #-Links,
# Blocktypen 'liste' (Suche + Filter), 'programm' (Sendeplan-Raster), 'motiv' (eigene SVG-Zeichnung).
# Aufruf: python3 -I patch_kern_js.py <fanseiten-ordner>
import sys, os
p = os.path.join(sys.argv[1], 'kern', 'kern.js')
s = open(p).read()
if 'function listeHtml' in s:
    print('schon gepatcht'); sys.exit(0)

def rep(alt, neu):
    global s
    assert s.count(alt) == 1, (alt[:70], s.count(alt))
    s = s.replace(alt, neu)

# 1) Karten: details (dl) + eigener Knopftext
rep("""    if (c.mehr) h += '<div class="mehr"><p>' + esc(c.mehr) + '</p></div>';
    if (lang || c.mehr) h += '<button class="mehr-knopf" data-act="auf">' + (c.mehr && !lang ? 'Mehr' : 'Weiterlesen') + sym('runter') + '</button>';""",
"""    var det = c.details ? '<dl>' + c.details.map(function (d) { return '<dt>' + esc(d.k) + '</dt><dd>' + esc(d.v) + '</dd>'; }).join('') + '</dl>' : '';
    if (c.mehr || det) h += '<div class="mehr">' + (c.mehr ? '<p>' + esc(c.mehr) + '</p>' : '') + det + '</div>';
    if (lang || c.mehr || det) h += '<button class="mehr-knopf" data-act="auf"' + (c.knopf ? ' data-t="' + esc(c.knopf) + '"' : '') + '>' + (c.knopf || ((c.mehr || det) && !lang ? 'Mehr' : 'Weiterlesen')) + sym('runter') + '</button>';""")

# 2) interne Links (#/...) ohne neuen Tab
rep("""      var intern = /^\\.\\.\\//.test(l.u);""", """      var intern = /^(\\.\\.\\/|#)/.test(l.u);""")

# 3) neue Blocktypen
rep("""      case 'serien':
        return serienHtml(b);
    }""", """      case 'serien':
        return serienHtml(b);
      case 'liste':
        return listeHtml(b);
      case 'programm':
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '') +
          '<div class="programm">' + b.tage.map(function (t) {
            return '<article class="pg-tag" id="a-' + esc(t.id) + '"><header>' + sym(t.symbol || 'tv') + '<b>' + esc(t.titel) + '</b></header>' +
              (t.plakette || t.text ? '<div class="pg-info">' + (t.plakette ? plakette(t.plakette) : '') + (t.text ? '<p>' + esc(t.text) + '</p>' : '') + '</div>' : '') +
              '<ul>' + t.zeilen.map(function (z) {
                return '<li><span class="pg-uhr">' + esc(z.uhr) + '</span><span>' + esc(z.was) + (z.p ? ' ' + plakette(z.p, 'klein') : '') + '</span></li>';
              }).join('') + '</ul>' + (t.q && t.q.length ? '<div class="pg-q">' + quellenHtml(t.q) + '</div>' : '') + '</article>';
          }).join('') + '</div></section>';
      case 'motiv':
        return '<section class="block motiv" id="a-' + b.id + '"><figure>' + b.svg + (b.text ? '<figcaption>' + esc(b.text) + '</figcaption>' : '') + '</figure></section>';
    }""")

# listeHtml + listeFiltern vor filterHtml
rep("""  function filterHtml(b) {""", """  // ---------- Liste: viele kurze Eintraege mit Suche und Filter ----------
  function listeHtml(b) {
    var F = b.filter || [], E = b.eintraege, lbl = {};
    F.forEach(function (f) { lbl[f[0]] = f[2] || f[1]; });
    var ph = b.platzhalter || 'In der Liste suchen';
    var h = '<section class="block liste-block" id="a-' + b.id + '" data-liste data-w1="' + esc(b.wort1 || 'Eintrag') + '" data-wn="' + esc(b.wort || 'Einträge') + '">' + titelHtml(b) +
      (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '');
    h += '<div class="eingabe-wrap">' + sym('lupe') + '<input class="eingabe" type="search" data-act="lsuche" enterkeyhint="search" autocomplete="off" placeholder="' + esc(ph) + '" aria-label="' + esc(ph) + '"></div>';
    if (F.length) h += '<div class="filter" role="group" aria-label="Filtern"><button data-act="lf" data-w="" aria-pressed="true">Alle <i>' + E.length + '</i></button>' + F.map(function (f) {
      var n = 0; E.forEach(function (e) { if (e.f.indexOf(f[0]) >= 0) n++; });
      return '<button data-act="lf" data-w="' + esc(f[0]) + '" aria-pressed="false">' + esc(f[1]) + ' <i>' + n + '</i></button>';
    }).join('') + '</div>';
    h += '<p class="treffer-zahl" data-lzahl aria-live="polite">' + E.length + ' ' + esc(b.wort || 'Einträge') + '</p><ul class="liste">';
    E.forEach(function (e) {
      var inner = '<span class="lt-titel">' + esc(e.t) + '</span><span class="lt-tags">' + e.f.map(function (k) { return '<span class="lt lt-' + esc(k) + '">' + esc(lbl[k] || k) + '</span>'; }).join('') + '</span>' +
        (e.n ? '<small>' + esc(e.n) + '</small>' : '');
      h += '<li id="a-' + esc(e.id) + '" data-f="' + esc(e.f.join(' ')) + '" data-s="' + esc(norm(e.t + ' ' + (e.n || '') + ' ' + (e.s || ''))) + '">' +
        (e.z ? '<a href="#/b/' + esc(e.z) + '">' + inner + sym('weiter') + '</a>' : '<div>' + inner + '</div>') + '</li>';
    });
    return h + '</ul><div class="leer" data-lleer hidden>' + sym('lupe') + 'Kein Eintrag passt. Anders schreiben oder Filter auf „Alle“.</div></section>';
  }
  function listeFiltern(blk) {
    var w = blk.dataset.lw || '', feld = $('[data-act="lsuche"]', blk), q = norm(feld ? feld.value : '').split(/\\s+/).filter(Boolean), n = 0;
    $$('.liste li', blk).forEach(function (li) {
      var ok = (!w || li.dataset.f.split(' ').indexOf(w) >= 0) && q.every(function (x) { return li.dataset.s.indexOf(x) >= 0; });
      li.hidden = !ok; if (ok) n++;
    });
    $$('[data-act="lf"]', blk).forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.w === w)); });
    var z = $('[data-lzahl]', blk); if (z) z.textContent = n + ' ' + (n === 1 ? blk.dataset.w1 : blk.dataset.wn);
    var l = $('[data-lleer]', blk); if (l) l.hidden = n > 0;
  }

  function filterHtml(b) {""")

# markiere: versteckte Listeneintraege wieder zeigen
rep("""      if (el.classList.contains('serie')) { sf = { v: '', g: '', h: '', s: '' }; var e = $('[data-act="sfilter"]'); if (e) e.value = ''; serienFiltern(true); }""",
"""      if (el.classList.contains('serie')) { sf = { v: '', g: '', h: '', s: '' }; var e = $('[data-act="sfilter"]'); if (e) e.value = ''; serienFiltern(true); }
      else if (el.closest('[data-liste]')) { var lb = el.closest('[data-liste]'), lf = $('[data-act="lsuche"]', lb); lb.dataset.lw = ''; if (lf) lf.value = ''; listeFiltern(lb); }""")

# Suche: Details, Listen, Programm
rep("""              c.plakette && c.plakette.t, c.einordnung && c.einordnung.t, c.status].filter(Boolean).join(' · '));""",
"""              c.plakette && c.plakette.t, c.einordnung && c.einordnung.t, c.status].concat((c.details || []).map(function (d) { return d.v; })).filter(Boolean).join(' · '));""")
rep("""          else if (k.serien) k.serien.forEach(function (s) {""", """          else if (k.eintraege) k.eintraege.forEach(function (e) {
            var lb = {}; (k.filter || []).forEach(function (f) { lb[f[0]] = f[2] || f[1]; });
            eintrag(L, b, e.id, e.t, [tt, e.n].concat(e.f.map(function (x) { return lb[x] || x; })).filter(Boolean).join(' · '));
          });
          else if (k.tage) k.tage.forEach(function (t) { eintrag(L, b, t.id, t.titel, [t.text].concat(t.zeilen.map(function (z) { return z.uhr + ' ' + z.was; })).filter(Boolean).join(' · ')); });
          else if (k.serien) k.serien.forEach(function (s) {""")

# Klick: Knopftext, Listenfilter
rep("""      b.firstChild.textContent = offen ? 'Weniger' : (k.classList.contains('serie') ? 'Details' : ($('.klemm', k) ? 'Weiterlesen' : 'Mehr'));""",
"""      b.firstChild.textContent = offen ? 'Weniger' : (b.dataset.t || (k.classList.contains('serie') ? 'Details' : ($('.klemm', k) ? 'Weiterlesen' : 'Mehr')));""")
rep("""    } else if (act === 'sreset') {""", """    } else if (act === 'lf') {
      var lb = b.closest('[data-liste]'); lb.dataset.lw = lb.dataset.lw === b.dataset.w ? '' : b.dataset.w; listeFiltern(lb);
    } else if (act === 'sreset') {""")
rep("""    if (t.dataset.act === 'sfilter') { sf.s = t.value; serienFiltern(false); }""",
"""    if (t.dataset.act === 'sfilter') { sf.s = t.value; serienFiltern(false); }
    else if (t.dataset.act === 'lsuche') listeFiltern(t.closest('[data-liste]'));""")
open(p, 'w').write(s)
print('kern.js gepatcht', len(s))
