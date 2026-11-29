
  /* ================= Künstler A–Z und Steckbriefe ================= */
  var AZ = { b: 'A', q: '' };
  var BUCHST = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  function buchstabe(x) { var c = (x.s || '').charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : '#'; }

  function zeigeAZ(such) {
    H.setzeLook(0);
    var p = null;
    try { p = new URLSearchParams(such || ''); } catch (e) { p = null; }
    var b = p && p.get('b');
    if (b && BUCHST.indexOf(b) >= 0) AZ.b = b;
    AZ.q = (p && p.get('q')) || '';
    laden('Künstler A–Z', '#/');
    H.ladeRegister().then(function (R) {
      if (H.basis() !== '/kuenstler') return;
      var zahl = {};
      R.k.forEach(function (x) { var c = buchstabe(x); zahl[c] = (zahl[c] || 0) + 1; });
      var h = '<section class="wrap jb-hero"><h2 class="kopf-schrift">Künstler A–Z</h2><p>' + R.k.length + ' Steckbriefe: erster Hit, was vorher war, Stil und alle Lieder im Archiv.</p>' +
        '<label class="suchfeld">' + icon('suche') + '<span class="vh">Interpreten filtern</span><input id="az-q" type="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Name filtern" value="' + esc(AZ.q) + '"></label></section>' +
        '<div class="filter"><div class="chips" role="group" aria-label="Anfangsbuchstabe">' + BUCHST.map(function (c) {
          return '<button type="button" class="chip" data-az="' + c + '" aria-pressed="' + (!AZ.q && AZ.b === c) + '"' + (zahl[c] ? '' : ' disabled') + '>' + (c === '#' ? '0–9' : c) + '</button>';
        }).join('') + '</div></div><div class="wrap"><div class="ergebnis-zeile" id="az-zahl"></div><div class="treffer" id="az-liste"></div></div>';
      main.innerHTML = seite('Künstler A–Z', '#/', h, true);
      azListe();
      var inp = document.getElementById('az-q');
      inp.addEventListener('input', function () { AZ.q = inp.value; azListe(); });
      var akt = main.querySelector('.chips [aria-pressed="true"]');
      if (akt) { var c = akt.parentNode; c.scrollLeft = akt.offsetLeft - c.clientWidth / 2; }
    }).catch(function () { fehler('Künstler A–Z', '#/', 'Das Künstler-Register ist'); });
  }
  function azListe() {
    var R = H.reg();
    var liste = document.getElementById('az-liste');
    if (!R || !liste) return;
    var toks = norm(AZ.q).split(' ').filter(Boolean);
    var L = R.k.filter(function (x) {
      if (toks.length) { for (var i = 0; i < toks.length; i++) { if (x.h.indexOf(toks[i]) < 0) return false; } return true; }
      return buchstabe(x) === AZ.b;
    }).sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : 0; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-az]'), function (c) { c.setAttribute('aria-pressed', String(!toks.length && c.getAttribute('data-az') === AZ.b)); });
    document.getElementById('az-zahl').innerHTML = '<span>' + L.length + (L.length === 1 ? ' Interpret' : ' Interpreten') + (toks.length ? ' zu „' + esc(AZ.q) + '“' : ' unter ' + (AZ.b === '#' ? '0–9' : AZ.b)) + '</span>';
    liste.innerHTML = L.length ? L.slice(0, 400).map(function (x) {
      return '<a class="treffer-z" href="#/k/' + x.id + '"><span class="farbe f' + Math.max(1960, Math.min(2020, jzVon(x.j || 1960))) + '"></span><span><b>' + esc(x.n) + '</b><span>' +
        esc([ART[x.art], x.j ? 'erster Hit ' + x.j : ''].filter(Boolean).join(' · ')) + '</span></span><span class="rechts"><strong>' + x.z + '</strong>' + (x.z === 1 ? 'Lied' : 'Lieder') + '</span></a>';
    }).join('') : '<div class="leer"><b>Niemand gefunden</b>Andere Schreibweise oder nur einen Teil des Namens versuchen.</div>';
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-az]');
    if (!b) return;
    AZ.b = b.getAttribute('data-az'); AZ.q = '';
    var inp = document.getElementById('az-q');
    if (inp) inp.value = '';
    try { history.replaceState(null, '', '#/kuenstler?b=' + encodeURIComponent(AZ.b)); } catch (e) { /* egal */ }
    azListe();
  });

  function zeigeSteckbrief(kid) {
    laden('Steckbrief', '#/kuenstler', true);
    H.ladeRegister().then(function (R) {
      var x = R.kId[kid];
      if (!x) throw new Error('fehlt');
      return ladeTeil(x.teil).then(function (T) {
        if (H.basis() !== '/k/' + kid) return;
        var k = null;
        for (var i = 0; i < T.k.length; i++) { if (T.k[i].id === kid) { k = T.k[i]; break; } }
        if (!k) throw new Error('fehlt');
        steckbrief(k);
      });
    }).catch(function (e) {
      if (H.basis() !== '/k/' + kid) return;
      if (e && e.message === 'fehlt') {
        main.innerHTML = seite('Steckbrief', '#/kuenstler', '<div class="wrap"><div class="leer"><b>Steckbrief nicht gefunden</b>Vielleicht ist der Link veraltet.<br><a class="voll-knopf" href="#/kuenstler">Künstler A–Z</a></div></div>', true);
      } else fehler('Steckbrief', '#/kuenstler', 'Dieser Steckbrief ist');
    });
  }
  function steckbrief(k) {
    H.setzeLook(lookJz(k.j1 || (k.h[0] && k.h[0][2]) || 1960));
    var hs = k.h || [];
    var I = H.idx();
    var p = [];
    if (k.art) p.push('<span class="pille jahr">' + esc(k.artg || k.art) + '</span>');
    if (k.as) p.push('<span class="pille">' + (k.asx ? 'aktiv seit etwa ' : 'aktiv seit ') + k.as + '</span>');
    if (k.geb) p.push('<span class="pille">geboren ' + esc(k.geb) + '</span>');
    if (k.gest) p.push('<span class="pille">gestorben ' + esc(k.gest) + '</span>');
    p.push('<span class="pille">' + hs.length + (hs.length === 1 ? ' Lied' : ' Lieder') + ' im Archiv</span>');
    var h = '<section class="wrap sb-kopf"><h2 class="kopf-schrift sb-name">' + esc(k.n) + '</h2>' + (k.hk ? '<p class="sb-herkunft">' + icon('ort') + esc(k.hk) + '</p>' : '') +
      '<div class="zahlen">' + p.join('') + '</div></section><div class="wrap sb-raster">';
    // Erster Hit
    var e = k.eh;
    var passend = e ? hs.filter(function (x) { return norm(x[1]) === norm(e.t); })[0] : null;
    h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('platte') + 'Erster Hit in Deutschland</h3>';
    if (e) {
      var z = [];
      if (e.j) z.push(e.j);
      if (e.p) z.push('Platz ' + e.p);
      if (e.d) z.push('Einstieg ' + kurz(e.d));
      if (e.d1) z.push('Platz 1 ab ' + kurz(e.d1));
      h += '<p class="sb-hit kopf-schrift">„' + esc(e.t) + '“</p><p class="sb-meta">' + esc(z.join(' · ')) + (e.u ? ' <span class="plak-si w">' + icon('wissen') + 'unsicher</span>' : '') + '</p>' +
        (e.h ? '<p class="hinweis-klein">' + esc(e.h) + '</p>' : '') +
        (e.b ? '<p class="hinweis-klein">Beleg: ' + esc(e.b) + (e.ja ? ' · Jahr: ' + esc(e.ja) : '') + '</p>' : '');
      if (passend) h += '<a class="zweit-knopf" href="#/lied/' + passend[0] + '">' + icon('korb') + 'Liedkarte mit Kaufweg</a>';
    } else {
      h += '<p class="sb-hit kopf-schrift">Kein deutscher Chartplatz belegt</p>' + (hs[0] ? '<p class="sb-meta">Erster Hit im Archiv: „' + esc(hs[0][1]) + '“ (' + hs[0][2] + ')</p>' : '');
    }
    h += '</article>';
    // Vorher
    h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('zurueck') + 'Gab es sie schon vorher?</h3><p class="sb-antwort">' + esc(k.va || 'Nicht belegt.') + '</p>' +
      (k.vh && k.vh.length ? '<ul class="sb-liste">' + k.vh.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul>' : '') + '</article>';
    if (k.db) h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('pfeil') + 'Durchbruch</h3><p>' + esc(k.db) + '</p></article>';
    if (k.st && k.st.length) {
      h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('baum') + 'Stil</h3><div class="sb-stile">' + k.st.map(function (s) {
        return s[1] ? '<a class="stil-chip" href="#/stil/' + esc(s[1]) + '">' + esc(s[0]) + icon('pfeil') + '</a>' : '<span class="stil-chip aus">' + esc(s[0]) + '</span>';
      }).join('') + '</div><p class="hinweis-klein">Pfeil = im Stil-Stammbaum erklärt.</p></article>';
    }
    h += '</div><div class="wrap">';
    var v = k.v || {};
    var vurl = v.o || v.s;
    if (sicher(vurl)) h += aussen(vurl, icon('play') + (v.o ? 'Offizielles Video' : 'Video suchen') + (v.zt ? ': „' + esc(v.zt) + '“' : ''), 'voll-knopf sb-video');
    // Lieder
    h += '<h3 class="jb-titel">' + icon('korb') + 'Alle Lieder im Archiv</h3><div class="treffer">' + hs.map(function (x) {
      var r = I && I[x[0]];
      var rechts = r && r.bp ? 'Platz ' + r.bp + ' · ' + esc(r.ld.join('/')) : 'im Archiv';
      return liedZeile(x[1], k.n, x[2], x[0], rechts);
    }).join('') + '</div>';
    h += '<h3 class="jb-titel">' + icon('pruef') + 'Wie sicher?</h3><p>' + plakSi(k.si) + ' ' + (k.si === 'g' ? 'Angaben aus den verlinkten Quellen.' : 'Mindestens eine Angabe stammt nur aus allgemeinem Wissen – bitte als unsicher behandeln.') + '</p>' +
      (k.nb && k.nb.length ? '<p class="hinweis-klein">Nicht belegt: ' + esc(k.nb.join(', ')) + '.</p>' : '') +
      (k.hw ? '<p class="hinweis-klein">' + esc(k.hw) + '</p>' : '') +
      '<p class="hinweis-klein">Die Texte sind eigene kurze Zusammenfassungen. Fotos gibt es hier bewusst nicht (Bildrechte).</p>';
    if (k.q && k.q.length) h += '<h3 class="jb-titel">Quellen</h3>' + quellenHtml(k.q);
    h += '</div>';
    main.innerHTML = seite(k.n, '#/kuenstler', h, true);
    if (!I) H.ladeIndex().then(function () {
      if (H.basis() !== '/k/' + k.id) return;
      var J = H.idx();
      Array.prototype.forEach.call(main.querySelectorAll('.treffer a[href^="#/lied/"]'), function (a) {
        var r = J[a.getAttribute('href').slice(7)];
        var re = a.querySelector('.rechts');
        if (r && r.bp && re) re.innerHTML = '<strong>' + esc(r.j) + '</strong>Platz ' + r.bp + ' · ' + esc(r.ld.join('/'));
      });
    }).catch(function () { /* ohne Platz weiter */ });
  }
