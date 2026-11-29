
  // =====================================================================
  // NOTENBLATT „Original / Heute üblich“: sauberer Notensatz mit OpenSheetMusicDisplay (OSMD 1.8.9, BSD-3-Lizenz).
  // OSMD (gut 1 MB, gezippt ca. 300 KB) lädt erst, wenn ein Notenblatt geöffnet wird; der Service Worker hebt es danach auf.
  // Klang: der vorhandene Spieler (lesen + neuerSpieler); der OSMD-Cursor läuft mit und färbt die klingenden Noten.
  // Daten: daten/noten-fassungen.json (gebaut von _bau/originalnoten/fassungen-bauen.py).
  // =====================================================================
  var OSMD_QUELLEN = [
    'https://cdn.jsdelivr.net/npm/opensheetmusicdisplay@1.8.9/build/opensheetmusicdisplay.min.js',
    'https://unpkg.com/opensheetmusicdisplay@1.8.9/build/opensheetmusicdisplay.min.js'
  ];
  var OSMD_SRI = 'sha384-fg0GMOE+ryaeFG8a+kaykJwFk/KI5rLyPkxfxxHjlfBbC8HkEuNcl44thRQD6MzE';
  var ZOOMS = [0.55, 0.65, 0.75, 0.85, 0.95, 1.1, 1.25];
  var osmdVersprechen = null;
  function osmdLaden() {
    if (window.opensheetmusicdisplay) return Promise.resolve(window.opensheetmusicdisplay);
    if (osmdVersprechen) return osmdVersprechen;
    osmdVersprechen = new Promise(function (ok, nein) {
      var i = 0;
      function versuch() {
        if (i >= OSMD_QUELLEN.length) { osmdVersprechen = null; nein(new Error('osmd')); return; }
        var s = document.createElement('script');
        s.src = OSMD_QUELLEN[i++]; s.async = true; s.crossOrigin = 'anonymous'; s.integrity = OSMD_SRI;
        s.onload = function () { if (window.opensheetmusicdisplay) ok(window.opensheetmusicdisplay); else versuch(); };
        s.onerror = function () { if (s.parentNode) s.parentNode.removeChild(s); versuch(); };
        document.head.appendChild(s);
      }
      versuch();
    });
    return osmdVersprechen;
  }

  var LUPE = function (plus) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.6" fill="none" stroke="currentColor" stroke-width="2.1"/>' +
      '<path d="M15.4 15.4L20.6 20.6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M7.6 10.5h5.8' + (plus ? 'M10.5 7.6v5.8' : '') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  };
  var QUER = '<svg viewBox="0 0 32 24" aria-hidden="true"><rect x="9" y="2.5" width="11" height="19" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8" opacity=".45"/>' +
    '<rect x="4.5" y="8" width="23" height="12" rx="2.4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M23.5 3.6a6.5 6.5 0 0 1 4.6 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M28.9 5.6l-.6 2.8-2.7-.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BLAETTER = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="12" height="16" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.8" opacity=".55"/>' +
    '<rect x="8.5" y="2.5" width="12" height="16" rx="1.8" fill="currentColor" opacity=".18"/><rect x="8.5" y="2.5" width="12" height="16" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
    '<path d="M11 7h7M11 9.5h7M11 12h7M11 14.5h7" stroke="currentColor" stroke-width=".9"/><ellipse cx="13.2" cy="14.4" rx="1.6" ry="1.15" fill="currentColor"/><path d="M14.7 14.2V8.6" stroke="currentColor" stroke-width="1.1"/></svg>';

  function naechsterZoom(z) {
    var j = 0;
    ZOOMS.forEach(function (x, i) { if (Math.abs(x - z) < Math.abs(ZOOMS[j] - z)) j = i; });
    return j;
  }
  function hatNoten(e, w) { return !!(e[w] && e[w].datei); }
  function startFassung(e) { return hatNoten(e, 'original') && e.original.art !== 'keine_erstfassung' ? 'original' : 'heute'; }
  function knopfName(e) { var o = e.original; return o.knopf + (o.jahr ? ' (' + o.jahr + ')' : ''); }
  function knopfUnter(e, w) {
    var f = e[w] || {}, teile = [];
    if (w === 'original') {
      if (!f.datei) return 'keine Noten – warum?';
      teile.push(f.echt ? 'Erstfassung belegt' : f.art === 'urtext_mit_ueberlieferter_melodie' ? 'Text wie im Erstdruck' : 'keine Erstfassung');
    }
    if (f.tonart) teile.push(f.tonart.replace(/\s*\(.*$/, ''));
    if (f.takt) teile.push(f.takt);
    return teile.join(' · ') || (f.datei ? 'Noten' : 'keine Noten');
  }
  function fassungsHref(e, w) { return '#lieder/noten/blatt/' + encodeURIComponent(e.id) + (w ? '/' + w : ''); }

  // ---------- Karte in der Übersicht ----------
  function karteFassung(e, i) {
    var o = e.original;
    return '<a class="karte nt-karte bl-karte" href="' + fassungsHref(e) + '" style="--k:' + H.FARBEN[i % H.FARBEN.length] + '">' +
      '<span class="nt-symbol">' + BLAETTER + '</span><span class="nt-inhalt">' +
      (e.jahr ? '<span class="lk-jahr">' + esc(e.jahr) + '</span>' : '') + '<h3>' + esc(e.titel) + '</h3><p>' + esc(e.von || '') + '</p>' +
      '<span class="zeile-klein"><span class="bl-marke' + (o.echt ? ' echt' : o.datei ? '' : ' ohne') + '">' + esc(knopfName(e)) + '</span>' +
      (hatNoten(e, 'heute') ? '<span class="bl-marke heute">Heute üblich</span>' : '') + '</span></span>' + ico('i-pfeil', 'nt-pfeil') + '</a>';
  }
  function fassungenFiltern(f, q, stufe) {
    return ((f && f.lieder) || []).filter(function (e) {
      if (stufe !== 'alle') {
        var s = [e.original.stufe, e.heute.stufe].map(filterStufe);
        if (s.indexOf(stufe) < 0) return false;
      }
      return !q || H.norm([e.titel, e.von, e.text].join(' ')).indexOf(q) >= 0;
    });
  }

  // ---------- Detailseite ----------
  function detailBlatt(ziel, id, wahl) {
    H.mitLaden(ziel, ['noten-fassungen'], function (d) {
      var l = d.lieder || [], e = l.filter(function (y) { return y.id === id; })[0], i = l.indexOf(e);
      if (!e) { ziel.innerHTML = leer('Dieses Notenblatt gibt es hier nicht.', '#lieder/noten'); return; }
      var w = wahl === 'original' || wahl === 'heute' ? wahl : startFassung(e);
      var lied = H.liedFuer('frei/' + e.id);
      var tempo = Math.max(40, Math.min(120, +W.filter.blattTempo || 100));
      var hand = ['beide', 'rechts', 'links'].indexOf(W.filter.notenHand) >= 0 ? W.filter.notenHand : 'beide';
      function wahlKnopf(f, name) {
        var ohne = !hatNoten(e, f);
        return '<button type="button" role="tab" class="bl-wahl' + (f === 'original' && e.original.echt ? ' echt' : '') + (ohne ? ' ohne' : '') + '" data-fassung="' + f + '" aria-selected="' + (f === w) + '">' +
          '<strong>' + esc(name) + '</strong><small>' + esc(knopfUnter(e, f)) + '</small></button>';
      }
      ziel.innerHTML = '<article class="detail nt-detail bl-detail">' +
        '<div class="detail-kopf">' + H.zurueck('#lieder/noten', 'Alle Klaviernoten') + '<div><span class="marke">Notenblatt · Original und heute</span><h2>' + esc(e.titel) + '</h2></div></div>' +
        '<p class="nt-von">' + esc(e.von || '') + (e.text && e.text !== e.von ? '<small>Text: ' + esc(e.text) + '</small>' : '') + '</p>' +
        '<div class="bl-umschalter" role="tablist" aria-label="Fassung wählen">' + wahlKnopf('original', knopfName(e)) + wahlKnopf('heute', 'Heute üblich') + '</div>' +
        '<div id="bl-info"></div>' +
        '<section class="nt-spieler bl-spieler" id="bl-spieler">' +
        '<div class="nt-leiste" id="nt-leiste">' +
        '<button class="nt-play" type="button" id="nt-play" aria-label="Abspielen" disabled>' + ico('i-spielen') + '</button>' +
        '<div class="nt-stand"><strong id="nt-takt">Takt 1</strong><span class="nt-fort"><i id="nt-fort"></i></span></div>' +
        '<div class="bl-zoom" role="group" aria-label="Notengröße"><button type="button" data-zoom="-1" aria-label="Noten kleiner">' + LUPE(false) + '</button><button type="button" data-zoom="1" aria-label="Noten größer">' + LUPE(true) + '</button></div>' +
        '</div>' +
        '<div class="bl-regler"><label for="bl-tempo">Tempo</label><input type="range" id="bl-tempo" min="40" max="120" step="5" value="' + tempo + '"><output id="bl-tempo-wert" for="bl-tempo">' + tempo + ' %</output></div>' +
        H.chipReihe('hand', [['beide', 'Beide Hände'], ['rechts', 'Rechte Hand'], ['links', 'Linke Hand']], hand, 'Welche Hand erklingt') +
        '<p class="bl-quer">' + QUER + '<span>Tipp: Handy quer halten – dann passen mehr Takte in eine Zeile.</span></p>' +
        '<div class="nt-blatt bl-blatt"><div class="bl-osmd" id="bl-osmd"><div class="laden">Noten werden gesetzt …</div></div></div>' +
        '<p class="hinweis-links">Einen Takt antippen: ab dort spielen. Die klingenden Noten werden rot. Kein Ton? Am Handy den Lautlos-Schalter prüfen.</p>' +
        '<div class="knopf-reihe nt-laden" id="bl-laden"></div>' +
        '</section>' +
        '<div id="bl-ohne" hidden></div>' +
        (e.original.anders ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Was ist anders als heute?</div><p style="margin:0">' + esc(e.original.anders) + '</p></section>' : '') +
        '<div id="bl-quelle"></div>' +
        (e.unsicher ? '<div class="box-mythos"><strong>Noch nicht sicher</strong>' + esc(e.unsicher) + '</div>' : '') +
        '<div class="knopf-reihe">' + (e.frei ? '<a class="knopf leise" href="#lieder/noten/frei/' + esc(e.frei) + '">' + ico('i-lied') + '<span>Leichter Klaviersatz</span></a>' : '') +
        (lied ? '<a class="knopf leise" href="#lieder/' + esc(lied) + '">' + ico('i-buch') + '<span>Zum Lied: Geschichte</span></a>' : '') + '</div>' +
        W.quellenHtml(e.weiter) +
        H.nachbarn(l, i, function (y) { return fassungsHref(y); }, function (y) { return y.titel; }) + '</article>';

      var A = aktuell = blattA = { e: e, w: w, osmd: null, st: null, sp: null, schritte: [], k: 0, start: 0, koepfe: {}, farbig: {}, breite: 0, nr: 0,
        zoom: ZOOMS[naechsterZoom(+W.filter.blattZoom || (window.innerWidth < 600 ? 0.75 : 0.95))] };
      var play = $('#nt-play', ziel);
      play.addEventListener('click', function () {
        if (!A.sp) return;
        if (A.sp.laeuft()) { A.sp.stopp(); A.start = taktAnfang(A, A.sp.position()); knopfStand(A); blattZeit(A, A.start); }
        else if (A.sp.spielen(A.start)) { knopfStand(A); blattZeit(A, A.start); if (A.schritte[A.k]) sichtbar(A, A.schritte[A.k]); }
      });
      var regler = $('#bl-tempo', ziel), wert = $('#bl-tempo-wert', ziel);
      regler.addEventListener('input', function () { wert.textContent = regler.value + ' %'; });
      regler.addEventListener('change', function () {
        var t = +regler.value; W.filterSetzen('blattTempo', t);
        if (A.sp) A.sp.tempo(t / 100);
      });
      $$('[data-hand]', ziel).forEach(function (c) {
        c.addEventListener('click', function () {
          W.filterSetzen('notenHand', c.dataset.hand);
          $$('[data-hand]', ziel).forEach(function (k) { k.setAttribute('aria-pressed', k === c); });
          if (A.sp) A.sp.hand = c.dataset.hand;
          if (A.sp && A.sp.laeuft()) markieren(A, true);
        });
      });
      $$('[data-zoom]', ziel).forEach(function (b) {
        b.addEventListener('click', function () {
          var j = naechsterZoom(A.zoom);
          j = Math.max(0, Math.min(ZOOMS.length - 1, j + (+b.dataset.zoom)));
          if (ZOOMS[j] === A.zoom) return;
          A.zoom = ZOOMS[j]; W.filterSetzen('blattZoom', A.zoom);
          neuSetzen(A);
        });
      });
      $$('[data-fassung]', ziel).forEach(function (b) {
        b.addEventListener('click', function () {
          var f = b.dataset.fassung;
          if (f === A.w) return;
          A.w = f;
          $$('[data-fassung]', ziel).forEach(function (k) { k.setAttribute('aria-selected', k === b); });
          try { history.replaceState(null, '', fassungsHref(e, f)); } catch (x) { /* ohne Verlauf */ }
          fassungLaden(A);
        });
      });
      $('#bl-osmd', ziel).addEventListener('click', function (ev) { blattAntippen(A, ev); });
      fassungLaden(A);
    });
  }

  function infoHtml(e, w) {
    var f = e[w] || {}, fakten = [];
    if (f.tonart) fakten.push(['Tonart', f.tonart]);
    if (f.takt) fakten.push(['Takt', f.takt]);
    if (f.begleitung) fakten.push(['Klaviersatz', f.begleitung]);
    var titel = w === 'original' ? (f.etikett || knopfName(e)) : (f.etikett || 'Heute übliche Fassung');
    return '<section class="karte bl-info"><div class="bl-info-kopf"><strong>' + esc(titel) + '</strong>' + (f.stufe ? stufePille(f.stufe) : '') + '</div>' +
      (f.fassung && f.fassung !== f.etikett ? '<p>' + esc(f.fassung) + '</p>' : '') +
      (fakten.length ? '<dl class="fakten">' + liste(fakten, function (k) { return '<div><dt>' + esc(k[0]) + '</dt><dd>' + esc(k[1]) + '</dd></div>'; }) + '</dl>' : '') + '</section>';
  }
  function linkText(s) {
    // URLs im Quellentext anklickbar machen, Rest als Text
    return String(s || '').split(/(https?:\/\/[^\s)]+)/).map(function (t, j) {
      return j % 2 ? '<a href="' + esc(t) + '" target="_blank" rel="noopener">' + esc(W.host(t)) + '</a>' : esc(t);
    }).join('');
  }
  function quelleHtml(e, w) {
    var f = e[w] || {};
    return '<section class="karte bl-quelle"><div class="abschnitt-titel" style="margin-top:0">Quelle und Lizenz</div>' +
      (f.quelle ? '<p><strong>Quelle dieser Fassung:</strong> ' + linkText(f.quelle) + '</p>' : '') +
      (e.lizenz ? '<p class="bl-lizenz"><strong>Lizenz:</strong> ' + linkText(e.lizenz) + '</p>' : '') + '</section>';
  }
  function ohneHtml(e, w) {
    var f = e[w] || {}, anders = w === 'original' ? 'heute' : 'original';
    return '<div class="box-hinweis bl-ohne"><strong>Für diese Fassung zeigt die App keine Noten</strong>' + esc(f.grund || 'Es gab keine verlässliche Vorlage.') +
      ' Lieber keine Noten als erfundene.' + (hatNoten(e, anders) ? '<div class="knopf-reihe"><button type="button" class="knopf" data-fassung-wechsel="' + anders + '">' + ico('i-lied') + '<span>' +
      (anders === 'heute' ? 'Heute übliche Fassung ansehen' : esc(knopfName(e)) + ' ansehen') + '</span></button></div>' : '') + '</div>';
  }

  function fassungLaden(A) {
    var e = A.e, w = A.w, f = e[w] || {}, nr = ++A.nr;
    if (A.sp) A.sp.stopp();
    A.sp = null; A.st = null; A.start = 0; A.k = 0; A.schritte = []; A.farbig = {};
    var info = $('#bl-info'), q = $('#bl-quelle'), sp = $('#bl-spieler'), ohne = $('#bl-ohne'), play = $('#nt-play');
    if (info) info.innerHTML = infoHtml(e, w);
    if (q) q.innerHTML = quelleHtml(e, w);
    if (!f.datei) {
      if (sp) sp.hidden = true;
      if (ohne) {
        ohne.hidden = false; ohne.innerHTML = ohneHtml(e, w);
        var b = $('[data-fassung-wechsel]', ohne);
        if (b) b.addEventListener('click', function () { var k = $('[data-fassung="' + b.dataset.fassungWechsel + '"]'); if (k) k.click(); });
      }
      return;
    }
    if (sp) sp.hidden = false;
    if (ohne) { ohne.hidden = true; ohne.innerHTML = ''; }
    if (play) { play.disabled = true; knopfStand(A); }
    var box = $('#bl-osmd'), name = String(f.datei).split('/').pop();
    var laden = $('#bl-laden');
    if (laden) laden.innerHTML = '<a class="knopf leise" href="daten/' + esc(f.datei) + '" download="' + esc(name) + '">' + ico('b-laden') + '<span>Notendatei laden (MusicXML)</span></a>';
    if (box && !A.osmd) box.innerHTML = '<div class="laden">Noten werden gesetzt …</div>';
    var xmlV = fetch('daten/' + f.datei).then(function (r) { if (!r.ok) throw new Error('noten'); return r.text(); });
    Promise.all([osmdLaden(), xmlV]).then(function (x) {
      if (A.nr !== nr || aktuell !== A) return;
      var O = x[0], xml = x[1];
      box = $('#bl-osmd');
      if (!box) return;
      if (!A.osmd) {
        box.innerHTML = '';
        A.osmd = new O.OpenSheetMusicDisplay(box, {
          autoResize: false, backend: 'svg', drawingParameters: 'compact',
          drawTitle: false, drawSubtitle: false, drawComposer: false, drawLyricist: false, drawCredits: false,
          drawPartNames: false, drawPartAbbreviations: false, followCursor: false,
          cursorsOptions: [{ type: 0, color: '#c8393a', alpha: 0.22, follow: false }]
        });
      }
      return A.osmd.load(xml).then(function () {
        if (A.nr !== nr || aktuell !== A) return;
        A.st = lesen(xml);
        A.sp = neuerSpieler(A.st, {
          zeit: function (pos) { blattZeit(A, pos); },
          ende: function () { A.start = 0; knopfStand(A); blattZeit(A, 0); markieren(A, false); }
        });
        A.sp.faktor = Math.max(40, Math.min(120, +W.filter.blattTempo || 100)) / 100;
        A.sp.hand = ['beide', 'rechts', 'links'].indexOf(W.filter.notenHand) >= 0 ? W.filter.notenHand : 'beide';
        neuSetzen(A);
        var p = $('#nt-play'); if (p) p.disabled = false;
      });
    }).catch(function (err) {
      if (A.nr !== nr || aktuell !== A) return;
      var b = $('#bl-osmd');
      if (!b) return;
      var osmdFehlt = !window.opensheetmusicdisplay;
      b.innerHTML = '<div class="leer bl-fehler"><strong>' + (osmdFehlt ? 'Der Notensatz konnte nicht geladen werden.' : 'Diese Notendatei ließ sich nicht öffnen.') + '</strong>' +
        (osmdFehlt ? 'Beim ersten Öffnen braucht er Internet (einmalig ca. 300 KB), danach geht er auch offline.' : '') +
        '<button type="button" class="knopf" id="bl-nochmal">Nochmal versuchen</button></div>';
      if (window.console) console.warn('Notenblatt:', err && err.message);
      var n = $('#bl-nochmal');
      if (n) n.addEventListener('click', function () { if (A.osmd) { try { A.osmd.clear(); } catch (x) { /* leer */ } } A.osmd = null; fassungLaden(A); });
    });
  }

  // Setzt die Noten in der aktuellen Breite/Größe und misst die Cursor-Schritte (Zeit → Position)
  function neuSetzen(A) {
    var box = $('#bl-osmd');
    if (!box || !A.osmd || !A.st) return;
    var pos = A.sp && A.sp.laeuft() ? A.sp.position() : A.start;
    A.farbig = {};
    A.osmd.zoom = A.zoom;
    A.osmd.render();
    A.breite = box.clientWidth;
    var c = A.osmd.cursor, s = [], n = 0;
    c.show(); c.reset();
    while (!c.iterator.EndReached && n++ < 6000) {
      var el = c.cursorElement;
      s.push({ t: c.iterator.currentTimeStamp.RealValue * 4, m: c.iterator.CurrentMeasureIndex, x: parseFloat(el.style.left) || 0, y: parseFloat(el.style.top) || 0, h: el.height || parseFloat(el.style.height) || 40 });
      c.next();
    }
    c.reset();
    A.schritte = s; A.k = 0;
    var svg = box.querySelector('svg');
    if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Notenblatt ' + A.e.titel + ' – Takt antippen zum Abspielen'); }
    blattZeit(A, pos, true);
  }
  function zuSchritt(A, k) {
    var c = A.osmd.cursor;
    if (k === A.k) return;
    if (k < A.k || k - A.k > 48) { c.reset(); A.k = 0; }
    while (A.k < k && !c.iterator.EndReached) { c.next(); A.k++; }
  }
  // Färbt die Noten unter dem Cursor rot – je System (0 = rechte, 1 = linke Hand). Gehaltene Noten bleiben rot,
  // bis in derselben Hand eine neue Note oder Pause beginnt. Nur die Hand, die gerade erklingt.
  function markieren(A, an) {
    if (!A.farbig || A.farbig.length !== undefined) A.farbig = A.farbig && A.farbig.length !== undefined ? { alle: A.farbig } : {};
    function weg(k) { (A.farbig[k] || []).forEach(function (g) { g.classList.remove('bl-an'); }); delete A.farbig[k]; }
    if (!an || !A.osmd) { Object.keys(A.farbig).forEach(weg); return; }
    weg('alle');
    var hand = A.sp ? A.sp.hand : 'beide', neu = {}, noten = [];
    try { noten = A.osmd.cursor.GNotesUnderCursor() || []; } catch (x) { noten = []; }
    noten.forEach(function (gn) {
      var n = gn.sourceNote;
      if (!n) return;
      var st = n.ParentStaff, idx = st && st.ParentInstrument ? Math.max(0, st.ParentInstrument.Staves.indexOf(st)) : 0;
      if (!neu[idx]) neu[idx] = [];
      if (n.isRest()) return;
      var g = gn.getSVGGElement ? gn.getSVGGElement() : null;
      if (g && neu[idx].indexOf(g) < 0) neu[idx].push(g);
    });
    Object.keys(neu).forEach(function (k) {
      weg(k);
      if (hand === 'beide' || (hand === 'rechts') === (k === '0')) { neu[k].forEach(function (g) { g.classList.add('bl-an'); }); A.farbig[k] = neu[k]; }
    });
    Object.keys(A.farbig).forEach(function (k) { if (hand !== 'beide' && (hand === 'rechts') !== (k === '0')) weg(k); });
  }
  function blattZeit(A, q, ohneScroll) {
    var s = A.schritte;
    if (!s.length) return;
    var lo = 0, hi = s.length - 1, k = 0;
    while (lo <= hi) { var m = (lo + hi) >> 1; if (s[m].t <= q + 1e-6) { k = m; lo = m + 1; } else hi = m - 1; }
    var laeuft = !!(A.sp && A.sp.laeuft());
    if (k !== A.k || laeuft !== A.farbAn || A.farbK !== k) {
      var alt = s[A.k] ? s[A.k].y : -1;
      zuSchritt(A, k);
      markieren(A, laeuft);
      A.farbAn = laeuft; A.farbK = k;
      if (laeuft && !ohneScroll && s[k].y !== alt) sichtbar(A, s[k]);
    }
    if (!A.st) return;
    var takte = A.st.takte, t = takte[0];
    for (var i = 0; i < takte.length; i++) if (takte[i].start <= q + 1e-6) t = takte[i]; else break;
    var el = $('#nt-takt'); if (el) el.textContent = 'Takt ' + t.nr + ' von ' + takte[takte.length - 1].nr;
    var f = $('#nt-fort'); if (f) f.style.transform = 'scaleX(' + Math.max(0, Math.min(1, q / A.st.ende)).toFixed(4) + ')';
  }
  function sichtbar(A, schritt) {
    var box = $('#bl-osmd'); if (!box) return;
    var r = box.getBoundingClientRect(), leiste = $('#nt-leiste');
    var lr = leiste ? leiste.getBoundingClientRect() : null, oben = lr ? Math.min(lr.bottom, lr.height + 16) + 8 : 70;
    var tabs = document.querySelector('.tabs'), unten = tabs ? tabs.getBoundingClientRect().top - 8 : window.innerHeight;
    var a = r.top + schritt.y - 14, b = r.top + schritt.y + schritt.h + 14;
    if (a < oben || b > unten) {
      var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollBy({ top: a - oben, behavior: ruhig ? 'auto' : 'smooth' });
    }
  }
  function blattAntippen(A, ev) {
    if (!A.sp || !A.schritte.length) return;
    var box = $('#bl-osmd'), r = box.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
    if (y < 0 || y > r.height) return;
    var abst = function (s) { return y < s.y ? s.y - y : y > s.y + s.h ? y - s.y - s.h : 0; }, best = Infinity;
    A.schritte.forEach(function (s) { best = Math.min(best, abst(s)); });
    var zeile = A.schritte.filter(function (s) { return abst(s) === best; });
    if (!zeile.length) return;
    var z = zeile[0];
    zeile.forEach(function (s) { if (s.x <= x + 6) z = s; });
    var erster = A.schritte.filter(function (s) { return s.m === z.m; })[0] || z;
    A.start = erster.t;
    if (A.sp.spielen(A.start)) knopfStand(A);
    blattZeit(A, A.start, true);
  }
  var blattA = null, blattResize = 0;
  window.addEventListener('resize', function () {
    clearTimeout(blattResize);
    blattResize = setTimeout(function () {
      var A = blattA, b = $('#bl-osmd');
      if (A && A === aktuell && A.osmd && b && Math.abs(b.clientWidth - A.breite) > 8) neuSetzen(A);
    }, 180);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && blattA && blattA === aktuell) setTimeout(function () { markieren(blattA, false); blattA.farbAn = false; }, 0);
  });
