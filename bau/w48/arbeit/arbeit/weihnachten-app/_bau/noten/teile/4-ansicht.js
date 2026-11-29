
  // =====================================================================
  // ANSICHTEN: Übersicht (Frei zum Spielen | Originale), freies Lied mit Notenblatt, Original-Karte
  // =====================================================================
  var H = null; // Hilfen aus bereiche.js (zurueck, suchFeld, chipReihe, norm, mitLaden, nachbarn, FARBEN, liedFuer)
  var suche = { frei: '', original: '' };
  var STUFEN = ['leicht', 'mittel', 'schwer'];
  var TEMPI = [0.6, 0.8, 1];
  var aktuell = null;
  function stufeNr(s) { return s === 'schwer' ? 3 : s === 'mittel' ? 2 : 1; }
  function filterStufe(s) { return s === 'sehr leicht' ? 'leicht' : s; }
  function stufePille(s, vor) {
    if (!s) return '';
    var n = stufeNr(s), b = '';
    for (var i = 1; i <= 3; i++) b += '<i' + (i <= n ? ' class="voll"' : '') + '></i>';
    return '<span class="nt-stufe st-' + n + '"><span class="nt-balken3" aria-hidden="true">' + b + '</span>' + esc((vor || '') + s) + '</span>';
  }
  function nachJahr(a, b) { return (a.jahr || 9999) - (b.jahr || 9999) || a.titel.localeCompare(b.titel, 'de'); }
  function leer(text, href) { return '<div class="detail"><div class="detail-kopf">' + H.zurueck(href, 'Zurück') + '<div><h2>Klaviernoten</h2></div></div><div class="leer">' + esc(text) + '</div></div>'; }
  var KLAVIATUR = (function () {
    var w = '', s = '', i;
    for (i = 0; i < 8; i++) w += '<rect x="' + (4 + i * 14) + '" y="26" width="13" height="34" rx="2.5" fill="url(#nt-weiss)" stroke="#b5843a" stroke-width=".8"/>';
    [0, 1, 3, 4, 5, 7].forEach(function (k) { if (k < 7) s += '<rect x="' + (13.5 + k * 14) + '" y="26" width="8" height="21" rx="1.6" fill="#141a33"/>'; });
    return '<svg class="nt-klaviatur" viewBox="0 0 120 64" aria-hidden="true"><defs><linearGradient id="nt-weiss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e6"/><stop offset="1" stop-color="#e9dcc0"/></linearGradient></defs>' +
      '<rect x="1" y="22" width="118" height="41" rx="5" fill="#7a1d23"/>' + w + s +
      '<g fill="#e6be6c"><ellipse cx="38" cy="18" rx="4.6" ry="3.4" transform="rotate(-20 38 18)"/><ellipse cx="58" cy="14" rx="4.6" ry="3.4" transform="rotate(-20 58 14)"/>' +
      '<path d="M42.4 17.4V5.4M62.4 13.4V1.6" stroke="#e6be6c" stroke-width="1.8"/><path d="M41.5 4.6L63.3 0.7V4.3L41.5 8.2z"/>' +
      '<ellipse cx="88" cy="19" rx="4" ry="3" transform="rotate(-20 88 19)"/><path d="M91.2 18.4V5" stroke="#e6be6c" stroke-width="1.6"/><path d="M92 5c.6 3 3.8 4 5 7.4-1.4-2-3-2.6-5-2.8z"/></g></svg>';
  })();
  var SCHLOSS = '<svg class="nt-schloss" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10.5" rx="2.4" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="15.4" r="1.6" fill="#1a1206"/></svg>';
  var OFFEN = '<svg class="nt-schloss" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10.5" rx="2.4" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 7.6-1.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="15.4" r="1.6" fill="#0b2a1c"/></svg>';

  // ---------- Übersicht ----------
  function kopf(teil) {
    function link(t, href, titel, sub, sym) {
      var an = t === teil;
      return '<a class="nt-teil' + (an ? ' aktiv' : '') + '" href="' + href + '" role="tab" aria-selected="' + an + '"><span class="nt-teil-sym">' + sym + '</span><span><strong>' + titel + '</strong><small>' + sub + '</small></span></a>';
    }
    return '<div class="nt-kopf">' + KLAVIATUR + '<p>Freie Weihnachtslieder sauber gesetzt – im Original und so, wie man sie heute spielt. Für geschützte Klassiker: welche Ausgabe genau das Original ist.</p></div>' +
      '<div class="nt-teile" role="tablist" aria-label="Klaviernoten">' +
      link('frei', '#lieder/noten', 'Frei zum Spielen', 'Original · heute · leicht', ico('i-spielen')) +
      link('original', '#lieder/noten/original', 'Originale', 'geschützt · nur verlinkt', SCHLOSS) + '</div>';
  }
  function karteFrei(x, i) {
    return '<a class="karte nt-karte" href="#lieder/noten/frei/' + esc(x.id) + '" style="--k:' + H.FARBEN[i % H.FARBEN.length] + '">' +
      '<span class="nt-symbol">' + ico(x.datei ? 'i-lied' : 'i-buch') + '</span><span class="nt-inhalt">' +
      (x.jahr ? '<span class="lk-jahr">' + x.jahr + '</span>' : '') + '<h3>' + esc(x.titel) + '</h3><p>' + esc(x.von || '') + '</p>' +
      '<span class="zeile-klein">' + stufePille(x.stufe) + (x.datei ? '<span class="nt-marke">' + ico('i-spielen') + 'Noten · Anhören</span>' : '<span class="nt-marke leise">' + ico('i-link') + 'Erstdruck</span>') + '</span></span>' +
      ico('i-pfeil', 'nt-pfeil') + '</a>';
  }
  function schutzPille(x) {
    return x.schutz ? '<span class="pille umstritten">geschützt' + (x.bis ? ' bis ca. ' + x.bis : '') + '</span>' : '<span class="pille belegt">in Deutschland frei</span>';
  }
  function karteOriginal(x, i) {
    return '<a class="karte nt-karte" href="#lieder/noten/original/' + esc(x.id) + '" style="--k:' + H.FARBEN[i % H.FARBEN.length] + '">' +
      '<span class="nt-symbol nt-jahr">' + esc(x.jahr || '?') + '</span><span class="nt-inhalt"><h3>' + esc(x.titel) + '</h3><p>' + esc(x.von || '') + '</p>' +
      '<span class="zeile-klein">' + stufePille(x.stufe) + schutzPille(x) + '</span></span>' + ico('i-pfeil', 'nt-pfeil') + '</a>';
  }
  function uebersicht(ziel, teil, d, fass) {
    var frei = teil === 'frei', alle = (d.lieder || []).slice().sort(nachJahr);
    var zahl = { leicht: 0, mittel: 0, schwer: 0 };
    alle.forEach(function (x) { var f = filterStufe(x.stufe); if (f in zahl) zahl[f]++; });
    var stufe = STUFEN.indexOf(W.filter.notenStufe) >= 0 ? W.filter.notenStufe : 'alle';
    ziel.innerHTML = kopf(teil) + '<div class="nt-werkzeug">' + H.suchFeld('nt-suche', frei ? 'Freies Lied suchen' : 'Lied, Komponist oder Verlag suchen', suche[teil]) +
      H.chipReihe('nst', [['alle', 'Alle', alle.length], ['leicht', 'Leicht', zahl.leicht], ['mittel', 'Mittel', zahl.mittel], ['schwer', 'Schwer', zahl.schwer]], stufe, 'Schwierigkeit') + '</div>' +
      '<p class="treffer" id="nt-treffer"></p><div class="nt-liste" id="nt-liste"></div>' +
      '<p class="hinweis-klein">' + (frei ? 'Gemeinfrei heißt: Komponist und Texter sind seit mehr als 70 Jahren tot. Die Klaviersätze hier sind eigene, einfache Fassungen.'
        : 'Schwierigkeit = grobe Einschätzung der Original-Ausgabe. Schutzfristen nach deutscher Regel (70 Jahre nach dem Tod des letzten Urhebers) – keine Rechtsberatung.') + '</p>';
    var box = $('#nt-liste', ziel), treffer = $('#nt-treffer', ziel), feld = $('#nt-suche', ziel);
    function zeichne() {
      var q = H.norm(suche[teil]);
      var l = alle.filter(function (x) {
        if (stufe !== 'alle' && filterStufe(x.stufe) !== stufe) return false;
        return !q || H.norm([x.titel, x.von, x.text, x.verlag].join(' ')).indexOf(q) >= 0;
      });
      var fl = frei ? fassungenFiltern(fass, q, stufe) : [];
      treffer.textContent = (l.length === 1 ? '1 Lied' : l.length + ' Lieder') + (fl.length ? ' · ' + fl.length + ' mit Original und heute' : '');
      if (!l.length && !fl.length) box.innerHTML = '<div class="leer">Kein Lied gefunden.</div>';
      else if (frei) {
        var mit = l.filter(function (x) { return x.datei; }), ohne = l.filter(function (x) { return !x.datei; });
        box.innerHTML = (fl.length ? '<div class="abschnitt-titel">Original und heute – sauberer Notensatz</div><p class="bl-abschnitt-text">Umschalten zwischen der ältesten belegten Fassung und der heute üblichen – mit Erklärung, was anders ist.</p><div class="raster nt-raster">' + liste(fl, karteFassung) + '</div>' : '') +
          (mit.length ? '<div class="abschnitt-titel">Leichter Klaviersatz zum Mitspielen</div><div class="raster nt-raster">' + liste(mit, function (x, i) { return karteFrei(x, i + fl.length); }) + '</div>' : '') +
          (ohne.length ? '<div class="abschnitt-titel">Freie Erstdrucke als Link</div><div class="raster nt-raster">' + liste(ohne, function (x, i) { return karteFrei(x, i + fl.length + mit.length); }) + '</div>' : '');
      } else box.innerHTML = '<div class="raster nt-raster">' + liste(l, karteOriginal) + '</div>';
      $$('[data-nst]', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.nst === stufe); });
    }
    $$('[data-nst]', ziel).forEach(function (c) { c.addEventListener('click', function () { stufe = c.dataset.nst; W.filterSetzen('notenStufe', stufe); zeichne(); }); });
    feld.addEventListener('input', function () { suche[teil] = feld.value; zeichne(); });
    zeichne();
  }

  // ---------- Freies Lied: Notenblatt, Wiedergabe, Erstdrucke ----------
  function druckeHtml(x) {
    if (!x.drucke || !x.drucke.length) return '';
    return '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Original-Erstdrucke und freie Ausgaben</div><ul class="nt-drucke">' + liste(x.drucke, function (q) {
      var geprueft = /Commons-API/i.test(q.beleg || '');
      return '<li><a class="nt-druck" href="' + esc(q.url) + '" target="_blank" rel="noopener"><span class="nt-druck-text"><strong>' + esc(q.titel) + '</strong><small>' + esc(W.host(q.url)) + '</small>' +
        '<span class="nt-lizenz' + (geprueft ? ' geprueft' : '') + '">' + (geprueft ? OFFEN : '') + esc(/^Lizenz/i.test(q.lizenz || '') ? q.lizenz : 'Lizenz: ' + (q.lizenz || 'steht auf der Seite')) + '</span></span>' + ico('i-link', 'nt-link') + '</a></li>';
    }) + '</ul><p class="hinweis-links">Grün = Lizenz direkt bei Wikimedia Commons nachgesehen. In den Notenbibliotheken steht die Lizenz bei jeder einzelnen Datei – bitte dort prüfen.</p></section>';
  }
  function spielerHtml(x) {
    var tempo = TEMPI.indexOf(W.filter.notenTempo) >= 0 ? W.filter.notenTempo : 1;
    var hand = ['beide', 'rechts', 'links'].indexOf(W.filter.notenHand) >= 0 ? W.filter.notenHand : 'beide';
    var name = String(x.datei).split('/').pop();
    return '<section class="nt-spieler">' +
      '<div class="nt-leiste" id="nt-leiste">' +
      '<button class="nt-play" type="button" id="nt-play" aria-label="Abspielen" disabled>' + ico('i-spielen') + '</button>' +
      '<div class="nt-stand"><strong id="nt-takt">Takt 1</strong><span class="nt-fort"><i id="nt-fort"></i></span></div>' +
      '<div class="nt-tempo" role="group" aria-label="Tempo">' + liste(TEMPI, function (t) { return '<button type="button" data-tempo="' + t + '" aria-pressed="' + (t === tempo) + '">' + Math.round(t * 100) + ' %</button>'; }) + '</div>' +
      '</div>' +
      H.chipReihe('hand', [['beide', 'Beide Hände'], ['rechts', 'Rechte Hand'], ['links', 'Linke Hand']], hand, 'Welche Hand erklingt') +
      '<div class="nt-blatt" id="nt-blatt"><div class="laden">Noten werden gesetzt …</div></div>' +
      '<p class="hinweis-links">Einen Takt antippen: ab dort spielen. Kein Ton? Am Handy den Lautlos-Schalter prüfen.</p>' +
      '<div class="knopf-reihe nt-laden"><a class="knopf leise" href="daten/' + esc(x.datei) + '" download="' + esc(name) + '">' + ico('b-laden') + '<span>Klaviersatz laden (MusicXML)</span></a>' +
      (x.extra ? '<a class="knopf leise" href="daten/' + esc(x.extra.datei) + '" download="' + esc(String(x.extra.datei).split('/').pop()) + '">' + ico('b-laden') + '<span>' + esc(x.extra.was.charAt(0).toUpperCase() + x.extra.was.slice(1)) + '</span></a>' : '') + '</div>' +
      '<p class="hinweis-links" id="nt-quelle"></p></section>';
  }
  function blattVerweis(fass, id) {
    var e = ((fass && fass.lieder) || []).filter(function (y) { return y.id === id.replace(/-original$/, ''); })[0];
    if (!e) return '';
    var w = /-original$/.test(id) && hatNoten(e, 'original') ? 'original' : '';
    return '<a class="karte-knopf breit bl-verweis" href="' + fassungsHref(e, w) + '"><span class="kk-symbol">' + BLAETTER + '</span><span class="kk-text"><strong>' + esc(knopfName(e)) + ' und heute üblich</strong>' +
      '<span>Sauberer Notensatz zum Umschalten – mit Erklärung, was anders ist</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>';
  }
  function detailFrei(ziel, id) {
    H.mitLaden(ziel, ['noten-frei', '?noten-fassungen'], function (d, fass) {
      var l = (d.lieder || []).slice().sort(nachJahr), x = l.filter(function (y) { return y.id === id; })[0];
      if (!x) { ziel.innerHTML = leer('Dieses Lied gibt es hier nicht.', '#lieder/noten'); return; }
      var gruppe = l.filter(function (y) { return !!y.datei === !!x.datei; }), lied = H.liedFuer('frei/' + x.id);
      ziel.innerHTML = '<article class="detail nt-detail">' +
        '<div class="detail-kopf">' + H.zurueck('#lieder/noten', 'Alle freien Klaviernoten') + '<div><span class="marke">Frei zum Spielen' + (x.jahr ? ' · ' + esc(x.jahr) : '') + '</span><h2>' + esc(x.titel) + '</h2></div></div>' +
        '<div class="nt-info"><span class="pille belegt">gemeinfrei</span>' + stufePille(x.stufe) + '</div>' +
        '<p class="nt-von">' + esc(x.von || '') + (x.bezug ? '<small>Schwierigkeit bezogen auf: ' + esc(x.bezug) + '</small>' : '') + '</p>' +
        blattVerweis(fass, x.id) +
        (x.datei ? spielerHtml(x) : '<div class="box-hinweis"><strong>Noch kein Klaviersatz</strong>Für dieses Lied gibt es in der App noch keine eigene Klavierfassung. Die freien Originaldrucke unten kann man ansehen und meist herunterladen.</div>') +
        (x.hinweis ? '<div class="box-mythos"><strong>Bitte beachten</strong>' + esc(x.hinweis) + '</div>' : '') +
        druckeHtml(x) +
        (x.grund ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Warum frei?</div><p style="margin:0">' + esc(x.grund) + '</p></section>' : '') +
        (lied ? '<div class="knopf-reihe"><a class="knopf leise" href="#lieder/' + esc(lied) + '">' + ico('i-buch') + '<span>Zum Lied: Geschichte und Aufnahmen</span></a></div>' : '') +
        W.quellenHtml(x.quellen) +
        H.nachbarn(gruppe, gruppe.indexOf(x), function (y) { return '#lieder/noten/frei/' + encodeURIComponent(y.id); }, function (y) { return y.titel; }) + '</article>';
      if (x.datei) blattStarten(ziel, x);
    });
  }
  function blattStarten(ziel, x) {
    var A = aktuell = { x: x, st: null, satz: null, sp: null, spalte: -1, zeile: -1, start: 0, koepfe: {}, breite: 0 };
    var play = $('#nt-play', ziel);
    play.addEventListener('click', function () {
      if (!A.sp) return;
      if (A.sp.laeuft()) { A.sp.stopp(); A.start = taktAnfang(A, A.sp.position()); knopfStand(A); zeitZeigen(A, A.start, true); }
      else if (A.sp.spielen(A.start)) { knopfStand(A); if (A.satz && A.zeile >= 0) sichtbarMachen(A, A.satz.zeilen[A.zeile]); }
    });
    $$('[data-tempo]', ziel).forEach(function (b) {
      b.addEventListener('click', function () {
        var t = +b.dataset.tempo; W.filterSetzen('notenTempo', t);
        $$('[data-tempo]', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
        if (A.sp) A.sp.tempo(t);
      });
    });
    $$('[data-hand]', ziel).forEach(function (c) {
      c.addEventListener('click', function () {
        W.filterSetzen('notenHand', c.dataset.hand);
        $$('[data-hand]', ziel).forEach(function (k) { k.setAttribute('aria-pressed', k === c); });
        if (A.sp) A.sp.hand = c.dataset.hand;
      });
    });
    fetch('daten/' + x.datei).then(function (r) { if (!r.ok) throw new Error('laden'); return r.text(); }).then(function (xml) {
      if (aktuell !== A) return;
      A.st = lesen(xml);
      A.sp = neuerSpieler(A.st, {
        zeit: function (q) { zeitZeigen(A, q); },
        ende: function () { A.start = 0; knopfStand(A); zeitZeigen(A, 0, true); }
      });
      A.sp.faktor = TEMPI.indexOf(W.filter.notenTempo) >= 0 ? W.filter.notenTempo : 1;
      A.sp.hand = ['beide', 'rechts', 'links'].indexOf(W.filter.notenHand) >= 0 ? W.filter.notenHand : 'beide';
      zeichnen(A);
      var q = $('#nt-quelle', ziel);
      if (q) q.textContent = [A.st.quelle, A.st.satz ? 'Klaviersatz: ' + A.st.satz.replace(/^Eigener /, 'eigener ') + '.' : ''].filter(Boolean).join(' ');
      play.disabled = false;
    }).catch(function () {
      if (aktuell !== A) return;
      var b = $('#nt-blatt', ziel);
      if (b) W.ladeFehler(b, function () { blattStarten(ziel, x); });
    });
  }
  function zeichnen(A) {
    var blatt = $('#nt-blatt');
    if (!blatt || !A.st) return;
    A.breite = blatt.clientWidth;
    A.satz = setzen(A.st, Math.max(280, Math.floor(A.breite - 8)));
    blatt.innerHTML = A.satz.svg;
    A.svg = blatt.firstChild; A.cursor = A.svg.querySelector('.nb-cursor');
    A.koepfe = {};
    $$('.nb-kopf', A.svg).forEach(function (g) { var k = g.getAttribute('data-s'); (A.koepfe[k] = A.koepfe[k] || []).push(g); });
    A.spalte = -1; A.zeile = -1;
    A.svg.setAttribute('aria-label', 'Notenblatt ' + A.x.titel + ' – Takt antippen zum Abspielen');
    A.svg.setAttribute('role', 'img');
    A.svg.addEventListener('click', function (e) { antippen(A, e); });
    zeitZeigen(A, A.sp && A.sp.laeuft() ? A.sp.position() : A.start, true);
  }
  function taktAnfang(A, q) {
    var t = A.st.takte[0];
    A.st.takte.forEach(function (k) { if (k.start <= q + 1e-6) t = k; });
    return q >= A.st.ende ? 0 : t.start;
  }
  function knopfStand(A) {
    var b = $('#nt-play'); if (!b) return;
    var l = A.sp && A.sp.laeuft();
    b.innerHTML = ico(l ? 'i-halt' : 'i-spielen'); b.setAttribute('aria-label', l ? 'Anhalten' : 'Abspielen');
    b.classList.toggle('laeuft', !!l);
    if (!l) Object.keys(A.koepfe).forEach(function (k) { A.koepfe[k].forEach(function (g) { g.classList.remove('an'); }); });
  }
  function zeitZeigen(A, q, ohneScroll) {
    if (!A.satz || !A.cursor) return;
    var s = A.satz.spalten, lo = 0, hi = s.length - 1, k = 0;
    while (lo <= hi) { var m = (lo + hi) >> 1; if (s[m].t <= q + 1e-6) { k = m; lo = m + 1; } else hi = m - 1; }
    var laeuft = A.sp && A.sp.laeuft();
    if (k !== A.spalte || !laeuft) {
      (A.koepfe[A.spalte] || []).forEach(function (g) { g.classList.remove('an'); });
      var sp = s[k], z = A.satz.zeilen[sp.zeile];
      if (sp.zeile !== A.zeile) A.cursor.setAttribute('height', z.unten - z.oben + 26);
      A.cursor.style.transform = 'translate(' + sp.x + 'px,' + (z.oben - 13) + 'px)';
      if (laeuft) (A.koepfe[k] || []).forEach(function (g) { g.classList.add('an'); });
      if (laeuft && !ohneScroll && sp.zeile !== A.zeile) sichtbarMachen(A, z);
      A.spalte = k; A.zeile = sp.zeile;
    }
    var takte = A.st.takte, t = takte[0];
    for (var i = 0; i < takte.length; i++) if (takte[i].start <= q + 1e-6) t = takte[i]; else break;
    var el = $('#nt-takt'); if (el) el.textContent = 'Takt ' + t.nr + ' von ' + takte[takte.length - 1].nr;
    var f = $('#nt-fort'); if (f) f.style.transform = 'scaleX(' + Math.max(0, Math.min(1, q / A.st.ende)).toFixed(4) + ')';
  }
  function sichtbarMachen(A, z) {
    var r = A.svg.getBoundingClientRect(), leiste = $('#nt-leiste');
    var lr = leiste ? leiste.getBoundingClientRect() : null, oben = lr ? Math.min(lr.bottom, lr.height + 16) + 6 : 70; // Leiste klebt beim Scrollen oben
    var tabs = document.querySelector('.tabs'), unten = tabs ? tabs.getBoundingClientRect().top - 8 : window.innerHeight;
    var f = r.height / (A.satz.hoehe || r.height), a = r.top + z.y * f, b = r.top + (z.y + z.h) * f;
    if (a < oben || b > unten) {
      var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollBy({ top: a - oben, behavior: ruhig ? 'auto' : 'smooth' });
    }
  }
  function antippen(A, e) {
    if (!A.satz || !A.sp) return;
    var r = A.svg.getBoundingClientRect(), f = (A.svg.viewBox && A.svg.viewBox.baseVal && A.svg.viewBox.baseVal.width || r.width) / r.width;
    var x = (e.clientX - r.left) * f, y = (e.clientY - r.top) * f, zi = -1;
    A.satz.zeilen.forEach(function (z, i) { if (y >= z.y - 6 && y <= z.y + z.h + 6) zi = i; });
    if (zi < 0) return;
    var tk = A.satz.takte.filter(function (t) { return t.zeile === zi; });
    if (!tk.length) return;
    var t = tk[0];
    tk.forEach(function (k) { if (x >= k.x0) t = k; });
    A.start = t.start;
    if (A.sp.spielen(t.start)) knopfStand(A);
    zeitZeigen(A, t.start, true);
  }
  var resizeZeit = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeZeit);
    resizeZeit = setTimeout(function () {
      var A = aktuell, b = $('#nt-blatt');
      if (A && A.satz && b && document.body.contains(A.svg) && Math.abs(b.clientWidth - A.breite) > 8) zeichnen(A);
    }, 160);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && aktuell && aktuell.sp && aktuell.sp.laeuft()) { aktuell.sp.stopp(); aktuell.start = taktAnfang(aktuell, aktuell.sp.position()); knopfStand(aktuell); }
  });

  // ---------- Original (geschützt): Karte mit Original-Ausgabe und Arrangements ----------
  function schutzBox(x) {
    if (!x.schutz) return '<div class="nt-schutz frei">' + OFFEN + '<div><strong>In Deutschland gemeinfrei</strong><p>' + esc(x.rechnung || '') + '</p></div></div>';
    var bis = x.bis ? 'bis ca. Ende ' + x.bis : 'solange die Urheber leben und 70 Jahre danach';
    return '<div class="nt-schutz">' + SCHLOSS + '<div><strong>Urheberrechtlich geschützt ' + esc(bis) + '</strong><p>Deshalb gibt es hier keine Noten zum Ansehen oder Anhören – nur den Weg zu den Originalen.</p>' +
      '<details class="nt-rechnung"><summary>Wie gerechnet?</summary><p>' + esc(x.rechnung || '') + (x.usa ? ' USA: geschützt bis Ende ' + esc(x.usa) + '.' : '') + ' Keine Rechtsberatung.</p></details></div></div>';
  }
  function originalHtml(x) {
    var o = x.original || {};
    var ausgabe = [o.titel, o.verlag].filter(Boolean).join(' · ');
    return '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Original-Noten</div>' + (o.was ? '<p style="margin:0">' + esc(o.was) + '</p>' : '') +
      '<dl class="fakten">' + (ausgabe ? '<div><dt>Offizielle Ausgabe</dt><dd>' + esc(ausgabe) + (o.nr ? '<small>' + esc(o.nr) + '</small>' : '') + '</dd></div>' : '') +
      '<div><dt>Tonart</dt><dd>' + (x.tonart ? esc(x.tonart) : 'hier nicht geprüft – steht in der Ausgabe') + '</dd></div>' +
      (x.stufe ? '<div><dt>Schwierigkeit</dt><dd>' + stufePille(x.stufe) + '</dd></div>' : '') + '</dl>' +
      (o.url ? '<div class="kauf-liste" style="margin-top:12px"><a class="kauf kauf-original" href="' + esc(o.url) + '" target="_blank" rel="noopener"><span class="kauf-rang">' + (x.schutz ? ico('b-korb') : ico('i-buch')) + '</span><span class="kauf-text"><strong>' +
        (x.schutz ? 'Original-Noten kaufen' : 'Original-Noten ansehen') + '</strong><small>' + (o.art === 'suchlink' ? 'Suche bei ' : '') + esc(W.host(o.url)) + '</small></span>' + ico('i-link', 'kauf-symbol') + '</a></div>' : '') + '</section>';
  }
  function arrHtml(x) {
    if (!x.arr || !x.arr.length) return '';
    return '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Berühmteste Arrangements</div><ul class="nt-arr">' + liste(x.arr, function (a) {
      var genau = /Note[- ]f(ü|u)r[- ]Note|Artist Transcriptions?/i.test(a.name || '');
      var inner = stufePille(a.stufe) + '<span class="nt-arr-text">' + (genau ? '<span class="bl-genau">exakt wie die Aufnahme</span>' : '') + '<strong>' + esc(a.name) + '</strong>' + (a.url ? '<small>' + (a.art === 'suchlink' ? 'Suche bei ' : '') + esc(W.host(a.url)) + '</small>' : '') + '</span>';
      return '<li>' + (a.url ? '<a class="nt-arr-zeile" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + inner + ico('i-link', 'nt-link') + '</a>' : '<div class="nt-arr-zeile">' + inner + '</div>') + '</li>';
    }) + '</ul><p class="hinweis-links">Arrangements sind eigene Werke und ebenfalls geschützt – deshalb nur verlinkt. „Suche bei …“ öffnet die Suche des Händlers; dort die passende Ausgabe wählen.</p></section>';
  }
  function detailOriginal(ziel, id) {
    H.mitLaden(ziel, ['noten-original'], function (d) {
      var l = (d.lieder || []).slice().sort(nachJahr), x = l.filter(function (y) { return y.id === id; })[0], i = l.indexOf(x);
      if (!x) { ziel.innerHTML = leer('Dieses Lied gibt es hier nicht.', '#lieder/noten/original'); return; }
      var lied = H.liedFuer('original/' + x.id);
      ziel.innerHTML = '<article class="detail nt-detail">' +
        '<div class="detail-kopf">' + H.zurueck('#lieder/noten/original', 'Alle Originale') + '<div><span class="marke">Original · Klaviernoten</span><h2>' + esc(x.titel) + '</h2></div></div>' +
        '<div class="held lied-kopf-karte" style="--k:' + H.FARBEN[i % H.FARBEN.length] + '"><span class="held-jahr-rund">' + esc(x.jahr || '?') + '</span><div><p class="held-wer">' + esc(x.von || '') + '</p>' +
        (x.text && x.text !== x.von && x.von.indexOf(x.text) < 0 ? '<p class="nt-texter">Text: ' + esc(x.text) + '</p>' : '') +
        '<span class="zeile-klein">' + stufePille(x.stufe, 'Original ') + '</span></div></div>' +
        schutzBox(x) + originalHtml(x) + arrHtml(x) +
        (x.verlag || x.heute ? '<dl class="fakten">' + (x.verlag ? '<div><dt>Erstverlag, Rechte</dt><dd>' + esc(x.verlag) + '</dd></div>' : '') + (x.heute ? '<div><dt>Heute</dt><dd>' + esc(x.heute) + '</dd></div>' : '') + '</dl>' : '') +
        (x.hinweis ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Gut zu wissen</div><p style="margin:0">' + esc(x.hinweis) + '</p></section>' : '') +
        (x.offen && x.offen.length ? '<div class="box-mythos"><strong>Noch nicht belegt</strong><ul style="margin:4px 0 0">' + liste(x.offen, function (o) { return '<li>' + esc(o) + '</li>'; }) + '</ul></div>' : '') +
        (lied ? '<div class="knopf-reihe"><a class="knopf leise" href="#lieder/' + esc(lied) + '">' + ico('i-buch') + '<span>Zum Lied: Geschichte und Original-Aufnahme</span></a></div>' : '') +
        W.quellenHtml(x.quellen) +
        H.nachbarn(l, i, function (y) { return '#lieder/noten/original/' + encodeURIComponent(y.id); }, function (y) { return y.titel; }) + '</article>';
    });
  }

  // ---------- Einstieg ----------
  function zeige(ziel, rest, hilfen) {
    H = hilfen; stoppe();
    if (rest[0] === 'blatt' && rest[1]) return detailBlatt(ziel, rest[1], rest[2]);
    var teil = rest[0] === 'original' ? 'original' : 'frei';
    if (rest[1]) return teil === 'original' ? detailOriginal(ziel, rest[1]) : detailFrei(ziel, rest[1]);
    if (teil === 'original') H.mitLaden(ziel, ['noten-original'], function (d) { uebersicht(ziel, teil, d); });
    else H.mitLaden(ziel, ['noten-frei', '?noten-fassungen'], function (d, f) { uebersicht(ziel, teil, d, f); });
  }
  function stoppe() {
    if (aktuell && aktuell.sp) aktuell.sp.stopp();
    aktuell = null; blattA = null;
  }
