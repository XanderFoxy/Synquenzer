  // ---------- Katalog (seit 29.11.): große Listen wie Diskografien oder Auftritte ----------
  // Suche + mehrere Filtergruppen (zählen mit), Sortierung, stückweise Anzeige, Aufklappen mit Details und Links,
  // optional Ansicht „Karte“ (eigene SVG-Karte, Punkte je Ort). Links zum Kaufen/Video/Songtext werden erst hier aus
  // Interpret + Titel gebaut (Suchlinks) – das spart viele Kilobyte Daten.
  var KAT = {}, KAT_SCHRITT = 40;
  function zahlDe(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function katSuchtext(e) {
    if (e._s == null) {
      var d = (e.d || []).map(function (z) { return Array.isArray(z[1]) ? z[1].join(' ') : z[1]; }).join(' ');
      e._s = norm([e.t, e.i, e.j, e.a, e.al, e.ot, e.x, d].filter(Boolean).join(' '));
    }
    return e._s;
  }
  function katHtml(b) {
    var st = KAT[b.id] = { b: b, w: {}, q: [], sort: b.sortierung && b.sortierung.length ? b.sortierung[0][0] : 'zeit', n: KAT_SCHRITT,
      ansicht: 'liste', ort: '', zoom: b.karte && b.karte.ausschnitte ? b.karte.ausschnitte[0][0] : '', idx: {}, treffer: [] };
    b.posten.forEach(function (e, i) { st.idx[e.id] = i; e._i = i; });
    var ph = b.platzhalter || 'In der Liste suchen';
    var h = '<section class="block kat" id="a-' + esc(b.id) + '" data-kat="' + esc(b.id) + '">' + titelHtml(b) +
      (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '');
    if (b.karte) h += '<div class="kat-schalter" role="group" aria-label="Ansicht"><button data-act="kansicht" data-w="liste" aria-pressed="true">' + sym('liste') + 'Liste</button>' +
      '<button data-act="kansicht" data-w="karte" aria-pressed="false">' + sym('karte') + 'Karte</button></div><div class="kat-karte" hidden></div>';
    h += '<div class="eingabe-wrap">' + sym('lupe') + '<input class="eingabe" type="search" data-act="ksuche" enterkeyhint="search" autocomplete="off" placeholder="' + esc(ph) + '" aria-label="' + esc(ph) + '"></div>';
    (b.gruppen || []).forEach(function (g) {
      h += '<div class="filter-titel">' + esc(g.t) + '</div><div class="filter" role="group" aria-label="' + esc(g.t) + '" data-kg="' + esc(g.k) + '">' +
        '<button data-act="kf" data-k="' + esc(g.k) + '" data-w="" aria-pressed="true">Alle <i></i></button>' + g.w.map(function (v) {
          return '<button data-act="kf" data-k="' + esc(g.k) + '" data-w="' + esc(v[0]) + '" aria-pressed="false">' + esc(v[1]) + ' <i></i></button>';
        }).join('') + '</div>';
    });
    if (b.sortierung && b.sortierung.length > 1) h += '<div class="kat-schalter kat-sort" role="group" aria-label="Sortieren">' + b.sortierung.map(function (s, i) {
      return '<button data-act="ksort" data-w="' + esc(s[0]) + '" aria-pressed="' + (i === 0) + '">' + esc(s[1]) + '</button>';
    }).join('') + '</div>';
    return h + '<div class="kat-ort" hidden></div><p class="treffer-zahl" data-kzahl aria-live="polite"></p><ol class="kat-liste"></ol><div class="kat-mehr"></div>' +
      '<div class="leer" data-kleer hidden>' + sym('lupe') + 'Nichts passt. Anders schreiben oder einen Filter auf „Alle“ stellen.<br><button class="knopf" style="margin-top:12px" data-act="kreset">Alle Filter zurücksetzen</button></div></section>';
  }
  function katPasst(st, e, ohne) {
    for (var k in st.w) if (k !== ohne && st.w[k] && e.f.indexOf(k + ':' + st.w[k]) < 0) return false;
    if (ohne !== 'ort' && st.ort && (e.o || []).indexOf(st.ort) < 0) return false; // e.o = Liste der Orte
    if (st.q.length) { var s = katSuchtext(e); for (var i = 0; i < st.q.length; i++) if (s.indexOf(st.q[i]) < 0) return false; }
    return true;
  }
  function katSortiere(liste, art) {
    var z = function (e) { return String(e.z || e.j || ''); };
    liste.sort(function (a, b) {
      if (art === 'chart') { var ca = a.c || 999, cb = b.c || 999; if (ca !== cb) return ca - cb; }
      if (art === 'abc') { var ta = norm(a.t), tb = norm(b.t); if (ta !== tb) return ta < tb ? -1 : 1; }
      var za = z(a), zb = z(b);
      if (za !== zb) return (art === 'neu' ? za < zb : za > zb) ? 1 : -1;
      return a._i - b._i;
    });
  }
  function katZeile(e) {
    var unter = [e.i, e.a, e.ot].filter(Boolean).join(' · ');
    return '<li id="a-' + esc(e.id) + '"' + (e.p && e.p.ton === 'gelb' ? ' class="kz-unsicher"' : '') + '><button class="kz" data-act="kz" aria-expanded="false">' +
      '<span class="kz-jahr">' + esc(e.j || '') + '</span><span class="kz-text"><b>' + esc(e.t) + '</b>' + (unter ? '<small>' + esc(unter) + '</small>' : '') + '</span>' +
      (e.c ? '<span class="kz-chart' + (e.c === 1 ? ' eins' : e.c <= 10 ? ' top' : '') + '" aria-label="Höchster Platz in Deutschland: ' + e.c + '"><small>DE</small>' + e.c + '</span>' : '') +
      sym('runter') + '</button></li>';
  }
  function katDetail(st, e) {
    var b = st.b, su = b.such || {}, h = '<div class="kz-mehr">';
    if (e.p) h += '<div class="chips">' + plakette(e.p) + '</div>';
    if (e.x) h += '<p>' + esc(e.x) + '</p>';
    if (e.d && e.d.length) h += '<dl>' + e.d.map(function (z) {
      return '<dt>' + esc(z[0]) + '</dt><dd>' + (Array.isArray(z[1]) ? '<ul>' + z[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : esc(z[1])) + '</dd>';
    }).join('') + '</dl>';
    var L = [], q = encodeURIComponent(e.s || [e.i, e.t].filter(Boolean).join(' ')), lk = e.lk || '';
    if (lk.indexOf('k') >= 0 && su.k) L.push([su.kt || 'Kaufen & hören', su.k + q, 'tasche']);
    if (e.v) L.push(['Offizielles Video', e.v, 'play']); else if (lk.indexOf('v') >= 0 && su.v) L.push(['Video suchen', su.v + q, 'play']);
    if (lk.indexOf('t') >= 0 && su.t) L.push([su.tt || 'Songtext (lizenziert)', su.t + q, 'notiz']);
    (e.l || []).forEach(function (x) { L.push([x[0], x[1], /^#/.test(x[1]) ? 'weiter' : 'extern']); });
    if (L.length) h += '<div class="links kz-links">' + L.map(function (x) {
      var intern = /^#/.test(x[1]);
      return '<a href="' + esc(x[1]) + '"' + (intern ? '' : ' target="_blank" rel="noopener noreferrer"') + '>' + sym(x[2]) + '<span>' + esc(x[0]) + '</span></a>';
    }).join('') + '</div>';
    return h + '<div class="kz-fuss"><div>' + quellenHtml(e.q) + '</div>' + merkKnopf(e.id, e.t + (e.i ? ' – ' + e.i : '')) + '</div></div>';
  }
  function katAuf(li, an) {
    var st = KAT[li.closest('[data-kat]').dataset.kat], e = st && st.b.posten[st.idx[li.id.slice(2)]], kn = $('.kz', li);
    if (!e || !kn) return;
    var offen = an == null ? kn.getAttribute('aria-expanded') !== 'true' : an;
    kn.setAttribute('aria-expanded', String(offen));
    var m = $('.kz-mehr', li);
    if (offen && !m) li.insertAdjacentHTML('beforeend', katDetail(st, e));
    else if (!offen && m) m.parentNode.removeChild(m);
    li.classList.toggle('offen', offen);
  }
  function katRender(el, neu) {
    var st = KAT[el.dataset.kat]; if (!st) return;
    var b = st.b;
    (b.gruppen || []).forEach(function (g) {
      var zahl = {}, basis = 0;
      b.posten.forEach(function (e) { if (!katPasst(st, e, g.k)) return; basis++; e.f.forEach(function (t) { zahl[t] = (zahl[t] || 0) + 1; }); });
      $$('[data-act="kf"][data-k="' + g.k + '"]', el).forEach(function (bt) {
        var w = bt.dataset.w, n = w ? zahl[g.k + ':' + w] || 0 : basis, an = (st.w[g.k] || '') === w;
        bt.setAttribute('aria-pressed', String(an)); bt.disabled = !n && !an; $('i', bt).textContent = zahlDe(n);
      });
    });
    $$('[data-act="ksort"]', el).forEach(function (bt) { bt.setAttribute('aria-pressed', String(bt.dataset.w === st.sort)); });
    var ortBox = $('.kat-ort', el);
    if (ortBox) {
      var on = st.ort && b.karte && b.karte.orte[st.ort];
      ortBox.hidden = !on;
      ortBox.innerHTML = on ? '<span>' + sym('karte') + 'Ort: <b>' + esc(on[2]) + '</b></span><button class="knopf" data-act="kortweg">' + sym('x') + 'Alle Orte</button>' : '';
    }
    var liste = b.posten.filter(function (e) { return katPasst(st, e); });
    katSortiere(liste, st.sort);
    st.treffer = liste;
    if (neu) st.n = KAT_SCHRITT;
    $('.kat-liste', el).innerHTML = liste.slice(0, st.n).map(katZeile).join('');
    var rest = liste.length - st.n;
    $('.kat-mehr', el).innerHTML = rest > 0 ? '<button class="knopf voll" data-act="kmehr">Weitere ' + Math.min(KAT_SCHRITT, rest) + ' zeigen<i>noch ' + zahlDe(rest) + '</i></button>' : '';
    $('[data-kzahl]', el).textContent = zahlDe(liste.length) + ' ' + (liste.length === 1 ? b.wort1 || 'Eintrag' : b.wort || 'Einträge') +
      (liste.length !== b.posten.length ? ' von ' + zahlDe(b.posten.length) : '');
    $('[data-kleer]', el).hidden = liste.length > 0;
    if (st.ansicht === 'karte') katKarte(el);
  }
  function katKarte(el) {
    var st = KAT[el.dataset.kat], k = st.b.karte, box = $('.kat-karte', el);
    if (!k || !box) return;
    var vb = k.vb, aus = k.ausschnitte || [];
    aus.forEach(function (a) { if (a[0] === st.zoom) vb = a[2]; });
    var v = vb.split(' ').map(Number), breite = box.clientWidth || 360, s = v[2] / breite; // Kartenpunkte je Bildschirmpunkt
    var zahl = {}, aussen = [];
    st.b.posten.forEach(function (e) { if (e.o && katPasst(st, e, 'ort')) e.o.forEach(function (o) { zahl[o] = (zahl[o] || 0) + 1; }); });
    var orte = Object.keys(zahl).sort(function (a, b) { return zahl[b] - zahl[a]; });
    var pkt = '', schrift = '';
    orte.slice().reverse().forEach(function (o) {
      var p = k.orte[o]; if (!p) return;
      var drin = p[0] != null && p[0] >= v[0] && p[0] <= v[0] + v[2] && p[1] >= v[1] && p[1] <= v[1] + v[3];
      if (!drin) { aussen.push(o); return; }
      var r = (4 + Math.sqrt(zahl[o]) * 2.6) * s, an = st.ort === o;
      pkt += '<circle class="kk-p' + (an ? ' an' : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r.toFixed(1) + '"/>';
      if (an || zahl[o] >= (k.label_ab || 3)) schrift += '<text class="kk-t' + (an ? ' an' : '') + '" x="' + (p[0] + r + 3 * s).toFixed(1) + '" y="' + (p[1] + 4 * s).toFixed(1) + '" font-size="' + (12 * s).toFixed(1) + '">' + esc(p[2]) + '</text>';
    });
    box.innerHTML = (aus.length > 1 ? '<div class="kat-schalter kk-zoom" role="group" aria-label="Kartenausschnitt">' + aus.map(function (a) {
      return '<button data-act="kzoom" data-w="' + esc(a[0]) + '" aria-pressed="' + (a[0] === st.zoom) + '">' + esc(a[1]) + '</button>';
    }).join('') + '</div>' : '') +
      '<div class="kk-rahmen"><svg class="kk" viewBox="' + esc(vb) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Karte der Orte">' +
      '<path class="kk-land" d="' + k.land + '"/>' + (k.grenzen ? '<path class="kk-grenze" d="' + k.grenzen + '"/>' : '') + pkt + schrift + '</svg></div>' +
      '<p class="kk-hilfe">' + sym('info') + 'Punkt antippen zeigt die Auftritte dort. Größere Punkte = mehr Einträge. ' + esc(k.hinweis || '') + '</p>' +
      '<div class="filter kk-orte" role="group" aria-label="Orte">' + orte.map(function (o) {
        var p = k.orte[o]; return p ? '<button data-act="kort" data-o="' + esc(o) + '" aria-pressed="' + (st.ort === o) + '">' + esc(p[2]) + (aussen.indexOf(o) >= 0 ? ' (außerhalb)' : '') + ' <i>' + zahl[o] + '</i></button>' : '';
      }).join('') + '</div>';
    var svg = $('svg', box);
    svg.addEventListener('click', function (ev) {
      var r = svg.getBoundingClientRect(), sk = Math.max(v[2] / r.width, v[3] / r.height);
      var mx = v[0] + (ev.clientX - r.left - (r.width - v[2] / sk) / 2) * sk, my = v[1] + (ev.clientY - r.top - (r.height - v[3] / sk) / 2) * sk;
      var best = '', bd = 1e9;
      orte.forEach(function (o) { var p = k.orte[o]; if (!p || p[0] == null) return; var d = Math.hypot(p[0] - mx, p[1] - my); if (d < bd) { bd = d; best = o; } });
      if (best && bd < 34 * sk) { st.ort = st.ort === best ? '' : best; katRender(el, true); var li = $('.kat-liste', el); if (li && st.ort) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    });
  }
  function katZeige(anker) {
    var els = $$('[data-kat]');
    for (var i = 0; i < els.length; i++) {
      var st = KAT[els[i].dataset.kat]; if (!st || st.idx[anker] == null) continue;
      st.w = {}; st.q = []; st.ort = ''; var f = $('[data-act="ksuche"]', els[i]); if (f) f.value = '';
      katRender(els[i], true);
      var pos = st.treffer.indexOf(st.b.posten[st.idx[anker]]);
      if (pos >= st.n) { st.n = pos + 10; katRender(els[i], false); }
      return document.getElementById('a-' + anker);
    }
    return null;
  }
  function katInit(r) {
    $$('[data-kat]').forEach(function (el) {
      var st = KAT[el.dataset.kat]; if (!st) return;
      (st.b.gruppen || []).forEach(function (g) { var w = r && r.p && r.p.get(g.k); if (w) st.w[g.k] = w; });
      var so = r && r.p && r.p.get('sort'); if (so) st.sort = so;
      katRender(el, true);
    });
  }
  function katKlick(b, act) {
    var el = b.closest('[data-kat]'), st = el && KAT[el.dataset.kat];
    if (act === 'kz') { katAuf(b.closest('li')); return; }
    if (!st) return;
    if (act === 'kf') { var k = b.dataset.k; st.w[k] = st.w[k] === b.dataset.w ? '' : b.dataset.w; katRender(el, true); }
    else if (act === 'ksort') { st.sort = b.dataset.w; katRender(el, true); }
    else if (act === 'kmehr') { st.n += KAT_SCHRITT; katRender(el, false); }
    else if (act === 'kreset') { st.w = {}; st.q = []; st.ort = ''; var f = $('[data-act="ksuche"]', el); if (f) f.value = ''; katRender(el, true); }
    else if (act === 'kortweg') { st.ort = ''; katRender(el, true); }
    else if (act === 'kort') { st.ort = st.ort === b.dataset.o ? '' : b.dataset.o; katRender(el, true); }
    else if (act === 'kzoom') { st.zoom = b.dataset.w; katKarte(el); }
    else if (act === 'kansicht') {
      st.ansicht = b.dataset.w;
      $$('[data-act="kansicht"]', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var kb = $('.kat-karte', el); kb.hidden = st.ansicht !== 'karte';
      if (st.ansicht !== 'karte' && st.ort) st.ort = '';
      katRender(el, true);
    }
  }

