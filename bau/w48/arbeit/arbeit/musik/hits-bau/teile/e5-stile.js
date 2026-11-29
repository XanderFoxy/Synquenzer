
  /* ================= Stil-Stammbaum (gezeichnet als SVG, antippbar) ================= */
  var MESS = null;
  function textBreite(t, px, gew) {
    if (MESS === null) { try { MESS = document.createElement('canvas').getContext('2d') || false; } catch (e) { MESS = false; } }
    if (!MESS) return t.length * px * 0.58;
    MESS.font = (gew || 600) + ' ' + px + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
    return MESS.measureText(t).width;
  }
  function kurzName(s) { return s.n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim(); }
  function xJahr(j) { return j < 1950 ? 16 + (j - 1890) * 5 : 316 + (j - 1950) * 21; }
  var PITCH = 46, PH = 30, ACHSE = 34;

  function baumLayout(D) {
    var K = {};
    D.s.forEach(function (s) {
      var n = kurzName(s);
      K[s.id] = { s: s, name: n, x: xJahr(s.j), w: Math.max(48, Math.ceil(textBreite(n, 12.5, 650)) + 24) };
    });
    var y = ACHSE, spuren = [];
    D.spuren.forEach(function (sp) {
      var lane = D.s.filter(function (s) { return s.sp === sp[0]; }).map(function (s) { return K[s.id]; })
        .sort(function (a, b) { return a.s.j - b.s.j || (a.name < b.name ? -1 : 1); });
      var reihen = [];
      lane.forEach(function (n) {
        var r = 0;
        while (r < reihen.length && reihen[r] + 10 > n.x) r++;
        reihen[r] = n.x + n.w;
        n.r = r;
      });
      var top = y + 24;
      lane.forEach(function (n) { n.y = top + n.r * PITCH + 7; });
      var hoehe = 24 + Math.max(1, reihen.length) * PITCH + 6;
      spuren.push({ id: sp[0], name: sp[1], farbe: sp[2], top: y, h: hoehe });
      y += hoehe;
    });
    var W = 0;
    Object.keys(K).forEach(function (id) { W = Math.max(W, K[id].x + K[id].w); });
    return { K: K, spuren: spuren, W: W + 24, H: y + 8 };
  }
  function kante(P, C) {
    var x1 = P.x + P.w, y1 = P.y + PH / 2, x2 = C.x, y2 = C.y + PH / 2;
    if (x2 < x1 + 14) {
      x1 = P.x + Math.min(P.w / 2, 40); y1 = C.y > P.y ? P.y + PH : P.y;
      return 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + ((y1 + y2) / 2) + ' ' + (x2 - 24) + ' ' + y2 + ' ' + x2 + ' ' + y2;
    }
    var dx = Math.min(120, (x2 - x1) / 2);
    return 'M' + x1 + ' ' + y1 + 'C' + (x1 + dx) + ' ' + y1 + ' ' + (x2 - dx) + ' ' + y2 + ' ' + x2 + ' ' + y2;
  }
  function baumSvg(D, L) {
    var h = '<svg class="baum" width="' + L.W + '" height="' + L.H + '" style="width:' + L.W + 'px;height:' + L.H + 'px" viewBox="0 0 ' + L.W + ' ' + L.H + '" role="group" aria-label="Stammbaum der Stile, von links (alt) nach rechts (neu)">';
    L.spuren.forEach(function (sp, i) {
      h += '<rect x="0" y="' + sp.top + '" width="' + L.W + '" height="' + sp.h + '" fill="' + sp.farbe + '" opacity="' + (i % 2 ? '.05' : '.09') + '"/>';
      for (var x = 8; x < L.W - 200; x += 760) h += '<text class="b-spur" x="' + x + '" y="' + (sp.top + 17) + '" fill="' + sp.farbe + '">' + esc(sp.name) + '</text>';
    });
    for (var j = 1890; j <= 2020; j += 10) {
      if (j < 1950 && j % 20) continue;
      var x0 = xJahr(j);
      h += '<line class="b-linie" x1="' + x0 + '" y1="' + (ACHSE - 8) + '" x2="' + x0 + '" y2="' + L.H + '"/><text class="b-jahr" x="' + (x0 + 4) + '" y="20">' + j + '</text>';
    }
    h += '<g class="b-kanten">';
    D.s.forEach(function (s) {
      var C = L.K[s.id];
      s.w.forEach(function (r) {
        var P = L.K[r];
        if (!P) return;
        h += '<path d="' + kante(P, C) + '" stroke="' + D._spur[s.sp].farbe + '" data-a="' + r + '" data-b="' + s.id + '"/>';
      });
    });
    h += '</g><g class="b-knoten">';
    D.s.forEach(function (s) {
      var n = L.K[s.id], f = D._spur[s.sp].farbe;
      h += '<a href="#/stil/' + s.id + '" class="b-k" data-id="' + s.id + '" aria-label="' + esc(s.n + ', um ' + s.j) + '">' +
        '<rect class="b-hit" x="' + n.x + '" y="' + (n.y - 7) + '" width="' + n.w + '" height="44" fill="transparent"/>' +
        '<rect class="b-pille" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + PH + '" rx="15" fill="' + f + '" stroke="' + f + '"/>' +
        '<text x="' + (n.x + 12) + '" y="' + (n.y + 19.5) + '">' + esc(n.name) + '</text></a>';
    });
    return h + '</g></svg>';
  }

  function zeigeStile(such) {
    H.setzeLook(0);
    var fokus = null;
    try { fokus = new URLSearchParams(such || '').get('s'); } catch (e) { fokus = null; }
    laden('Stil-Stammbaum', '#/');
    ladeStile().then(function (D) {
      if (H.basis() !== '/stile') return;
      var L = baumLayout(D);
      var h = '<section class="wrap jb-hero"><h2 class="kopf-schrift">Stil-Stammbaum</h2><p>' + D.s.length + ' Stile von ' + D.s[0].j + ' bis heute: Links liegen die Wurzeln, nach rechts geht die Zeit. Linien zeigen, woraus ein Stil entstand. Tippe auf einen Stil für Erklärung, Technik und Hits.</p>' +
        '<div class="b-legende">' + D.spuren.map(function (sp) { return '<span><i style="background:' + sp[2] + '"></i>' + esc(sp[1]) + '</span>'; }).join('') + '</div></section>' +
        '<div class="baum-rahmen" id="baum-rahmen" tabindex="0" aria-label="Stammbaum, seitlich verschiebbar">' + baumSvg(D, L) + '</div>' +
        '<p class="wrap hinweis-klein baum-tipp">Seitlich wischen, um durch die Zeit zu gehen. Stile haben fließende Grenzen – die Jahre sind Näherungen.</p>' +
        '<div class="wrap"><h3 class="jb-titel">Alle Stile nach Familie</h3>' + D.spuren.map(function (sp) {
          var l = D.s.filter(function (s) { return s.sp === sp[0]; }).sort(function (a, b) { return a.j - b.j; });
          return '<h4 class="b-fam"><i style="background:' + sp[2] + '"></i>' + esc(sp[1]) + '</h4><div class="sb-stile">' + l.map(function (s) {
            return '<a class="stil-chip" href="#/stil/' + s.id + '">' + esc(kurzName(s)) + '<small>' + s.j + '</small></a>';
          }).join('') + '</div>';
        }).join('') + '</div>';
      main.innerHTML = seite('Stil-Stammbaum', '#/', h, true);
      var rahmen = document.getElementById('baum-rahmen');
      if (fokus && L.K[fokus]) {
        baumFokus(fokus);
        var n = L.K[fokus];
        rahmen.scrollLeft = Math.max(0, n.x - rahmen.clientWidth / 2 + n.w / 2);
        var oben = rahmen.getBoundingClientRect().top + window.pageYOffset + n.y - window.innerHeight / 2;
        window.scrollTo(0, Math.max(0, oben));
      } else {
        rahmen.scrollLeft = Math.max(0, xJahr(1946) - 8);
      }
    }).catch(function () { fehler('Stil-Stammbaum', '#/', 'Der Stammbaum ist'); });
  }
  function baumFokus(id) {
    var svg = main.querySelector('svg.baum');
    if (!svg) return;
    svg.classList.add('fokus');
    Array.prototype.forEach.call(svg.querySelectorAll('.an'), function (e) { e.classList.remove('an'); });
    var k = svg.querySelector('.b-k[data-id="' + id + '"]');
    if (k) k.classList.add('an');
    Array.prototype.forEach.call(svg.querySelectorAll('path[data-a="' + id + '"], path[data-b="' + id + '"]'), function (p) {
      p.classList.add('an');
      var other = p.getAttribute('data-a') === id ? p.getAttribute('data-b') : p.getAttribute('data-a');
      var o = svg.querySelector('.b-k[data-id="' + other + '"]');
      if (o) o.classList.add('an', 'nah');
    });
  }

  /* ----- Ein Stil: Mini-Stammbaum (Wurzeln oben, Weiterentwicklung unten) ----- */
  var STIL_AKT = null;
  function chipBreite(s) { return Math.max(56, Math.ceil(textBreite(kurzName(s) + '  ' + s.j, 13, 650)) + 28); }
  function packe(liste, breite) {
    var reihen = [], akt = [], b = 0;
    liste.forEach(function (s) {
      var w = Math.min(chipBreite(s), breite);
      if (akt.length && b + 8 + w > breite) { reihen.push({ l: akt, b: b }); akt = []; b = 0; }
      akt.push({ s: s, w: w });
      b += (akt.length > 1 ? 8 : 0) + w;
    });
    if (akt.length) reihen.push({ l: akt, b: b });
    return reihen;
  }
  function miniBaum(D, s, breite) {
    breite = Math.max(260, breite);
    var oben = s.w.map(function (id) { return D._id[id]; }).filter(Boolean).sort(function (a, b) { return a.j - b.j; });
    var unten = s.e.map(function (id) { return D._id[id]; }).filter(Boolean).sort(function (a, b) { return a.j - b.j; });
    var RO = packe(oben, breite), RU = packe(unten, breite);
    var HIT = 44, VIS = 36, RG = 8, TITEL = 22, LUFT = 46;
    var y = 0, chips = [], linien = [];
    var h = '';
    function reihe(R, y0, wo) {
      R.forEach(function (r, ri) {
        var x = (breite - r.b) / 2;
        r.l.forEach(function (c) {
          chips.push({ s: c.s, x: x, y: y0 + ri * (HIT + RG), w: c.w, wo: wo });
          x += c.w + 8;
        });
      });
      return y0 + R.length * (HIT + RG) - RG;
    }
    y = TITEL;
    var obenEnde = oben.length ? reihe(RO, y, 'o') : y + 30;
    var mw = Math.min(breite, Math.ceil(textBreite(kurzName(s), 16, 800)) + 40);
    var mx = (breite - mw) / 2, my = obenEnde + LUFT;
    var mitteEnde = my + 48;
    var untenStart = mitteEnde + LUFT + TITEL;
    var untenEnde = unten.length ? reihe(RU, untenStart, 'u') : untenStart + 30;
    var H2 = untenEnde + 6;
    var farbe = D._spur[s.sp].farbe;
    h += '<svg class="mini-baum" width="' + breite + '" height="' + H2 + '" style="width:' + breite + 'px;height:' + H2 + 'px" viewBox="0 0 ' + breite + ' ' + H2 + '" role="group" aria-label="Wurzeln und Weiterentwicklung von ' + esc(s.n) + '">';
    h += '<text class="mb-titel" x="0" y="15">Wurzeln</text><text class="mb-titel" x="0" y="' + (mitteEnde + LUFT + 15) + '">Daraus entstand</text>';
    chips.forEach(function (c) {
      var cx = c.x + c.w / 2;
      if (c.wo === 'o') linien.push('<path d="M' + cx + ' ' + (c.y + HIT - 4) + 'C' + cx + ' ' + (my - 10) + ' ' + (breite / 2) + ' ' + (c.y + HIT + 10) + ' ' + (breite / 2) + ' ' + my + '" stroke="' + D._spur[c.s.sp].farbe + '"/>');
      else linien.push('<path d="M' + (breite / 2) + ' ' + mitteEnde + 'C' + (breite / 2) + ' ' + (c.y - 10) + ' ' + cx + ' ' + (mitteEnde + 10) + ' ' + cx + ' ' + (c.y + 4) + '" stroke="' + D._spur[c.s.sp].farbe + '"/>');
    });
    h += '<g class="mb-linien">' + linien.join('') + '</g>';
    if (!oben.length) h += '<text class="mb-leer" x="' + (breite / 2) + '" y="' + (TITEL + 20) + '" text-anchor="middle">Keine Vorstufe im Stammbaum</text>';
    if (!unten.length) h += '<text class="mb-leer" x="' + (breite / 2) + '" y="' + (untenStart + 20) + '" text-anchor="middle">Noch keine Weiterentwicklung im Stammbaum</text>';
    chips.forEach(function (c) {
      var f = D._spur[c.s.sp].farbe;
      h += '<a href="#/stil/' + c.s.id + '" class="mb-k" aria-label="' + esc(c.s.n + ', um ' + c.s.j) + '"><rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + HIT + '" fill="transparent"/>' +
        '<rect class="b-pille" x="' + c.x + '" y="' + (c.y + 4) + '" width="' + c.w + '" height="' + VIS + '" rx="18" fill="' + f + '" stroke="' + f + '"/>' +
        '<text x="' + (c.x + c.w / 2) + '" y="' + (c.y + 27) + '" text-anchor="middle">' + esc(kurzName(c.s)) + '<tspan class="mb-j" dx="6">' + c.s.j + '</tspan></text></a>';
    });
    h += '<rect class="mb-mitte" x="' + mx + '" y="' + my + '" width="' + mw + '" height="48" rx="24" fill="' + farbe + '"/>' +
      '<text class="mb-mitte-t" x="' + (breite / 2) + '" y="' + (my + 30) + '" text-anchor="middle">' + esc(kurzName(s)) + '</text>';
    return h + '</svg>';
  }
  function zeigeStil(id) {
    H.setzeLook(0);
    laden('Stil', '#/stile');
    ladeStile().then(function (D) {
      if (H.basis() !== '/stil/' + id) return;
      var s = D._id[id];
      if (!s) {
        main.innerHTML = seite('Stil', '#/stile', '<div class="wrap"><div class="leer"><b>Stil nicht gefunden</b><a class="voll-knopf" href="#/stile">Zum Stammbaum</a></div></div>');
        return;
      }
      STIL_AKT = s.id;
      var sp = D._spur[s.sp];
      var h = '<section class="wrap sb-kopf"><span class="pille b-pill"><i style="background:' + sp.farbe + '"></i>' + esc(sp.name) + '</span><h2 class="kopf-schrift sb-name">' + esc(s.n) + '</h2>' +
        '<p class="sb-herkunft">' + icon('ort') + 'entstanden um ' + s.j + (s.o ? ' · ' + esc(s.o) : '') + '</p></section>' +
        '<div class="wrap"><div class="mini-rahmen" id="mini-baum"></div>' +
        '<a class="zweit-knopf" href="#/stile?s=' + s.id + '">' + icon('baum') + 'Im ganzen Stammbaum zeigen</a></div><div class="wrap sb-raster">';
      h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('info') + 'Was war neu?</h3><p>' + esc(s.nw) + '</p>' + (s.h ? '<p class="hinweis-klein">' + esc(s.h) + '</p>' : '') + '</article>';
      if (s.te && s.te.length) h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('platte') + 'Technik</h3><ul class="sb-liste">' + s.te.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></article>';
      h += '</div><div class="wrap">';
      function lieder(titel, L) {
        if (!L || !L.length) return '';
        return '<h3 class="jb-titel">' + icon('play') + titel + '</h3><div class="treffer">' + L.map(function (x) { return liedZeile(x[0], x[1], x[2], x[3] || null); }).join('') + '</div>';
      }
      h += lieder('Wegbereiter', s.wb) + lieder('Typische Hits', s.th);
      h += '<p class="hinweis-klein">Mit „im Archiv“ markierte Lieder führen zur Liedkarte mit Kaufweg; die übrigen öffnen eine Videosuche.</p>';
      if (s.k && s.k.length) {
        h += '<h3 class="jb-titel">' + icon('person') + 'Interpreten im Archiv</h3><div class="sb-stile">' + s.k.map(function (k) {
          return '<a class="stil-chip" href="#/k/' + esc(k[0]) + '">' + esc(k[1]) + '</a>';
        }).join('') + '</div>' + (s.kn > s.k.length ? '<p class="hinweis-klein">und ' + (s.kn - s.k.length) + ' weitere – in der Suche den Stil eingeben oder die Steckbriefe öffnen.</p>' : '');
      }
      if (s.q && s.q.length) h += '<h3 class="jb-titel">Zum Weiterlesen</h3>' + quellenHtml(s.q);
      h += '<p class="hinweis-klein">Eigene Kurzbeschreibung. Stile haben fließende Grenzen; Jahr und Ort sind Näherungen.</p></div>';
      main.innerHTML = seite(s.n, '#/stile', h);
      miniZeichnen(D);
    }).catch(function () { fehler('Stil', '#/stile', 'Der Stammbaum ist'); });
  }
  function miniZeichnen(D) {
    var el = document.getElementById('mini-baum');
    if (!el || !STIL_AKT) return;
    el.innerHTML = miniBaum(D, D._id[STIL_AKT], el.clientWidth || 360);
  }
  var miniTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(miniTimer);
    miniTimer = setTimeout(function () {
      if (/^\/stil\//.test(H.basis() || '')) ladeStile().then(miniZeichnen).catch(function () { /* egal */ });
    }, 150);
  });
