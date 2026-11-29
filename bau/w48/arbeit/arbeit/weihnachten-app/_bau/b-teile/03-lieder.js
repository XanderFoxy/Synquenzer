
  // =====================================================================
  // LIEDER: 10 Lied-Geschichten + große Liederliste mit Original-Kauf-Logik
  // =====================================================================
  var LIED_ICO = { 'stille-nacht': 'i-stern', 'jingle-bells': 'b-glocke', 'o-tannenbaum': 'b-baum', 'leise-rieselt-der-schnee': 'i-flocke', 'o-du-froehliche': 'i-kerze',
    'white-christmas': 'i-flocke', rudolph: 'b-rentier', 'christmas-time-is-here': 'b-schlittschuh', 'last-christmas': 'b-herz', 'all-i-want-for-christmas-is-you': 'b-geschenk' };
  var KAUF = {
    original: ['Original kaufen', 'Original-Single oder Original-Album'],
    naechstes_original: ['Nächstes Original', 'wenn das Original nicht zu haben ist'],
    compilation: ['Sammelalbum – nur Notlösung', 'kein Original-Album']
  };
  var ZEIT = [['vor1900', 'vor 1900'], ['1900', '1900–1939'], ['1940', '1940er'], ['1950', '1950er'], ['1960', '1960er'], ['1970', '1970er'], ['1980', '1980er'], ['1990', '1990er'], ['2000', 'ab 2000']];
  function zeitKlasse(j) { if (!j || j < 1900) return 'vor1900'; if (j < 1940) return '1900'; if (j >= 2000) return '2000'; return String(Math.floor(j / 10) * 10); }
  function grosseListe(roh) { var l = roh && (Array.isArray(roh) ? roh : roh.lieder); return Array.isArray(l) ? l.filter(function (x) { return x && x.id && x.titel; }) : []; }
  function partner(titel, id, liste) {
    var z = norm(titel);
    return liste.filter(function (x) { return x.id === id; })[0] || liste.filter(function (x) { var n = norm(x.titel); return n === z || n.indexOf(z) === 0 || z.indexOf(n) === 0; })[0] || null;
  }
  function liedJahr(a) { for (var i = 0; i < (a.zeitleiste || []).length; i++) { var j = jahrAus(a.zeitleiste[i].jahr); if (j) return j; } return null; }
  function istFrei(a) { return /gemeinfrei/.test(a.rechte || '') && !/^Geschützt/.test(a.rechte || ''); }
  function notenSchutz(h) {
    h = String(h || '').trim();
    if (!h || /^Geschützt\.?$/.test(h)) return 'Noten und Text sind noch urheberrechtlich geschützt – deshalb gibt es hier keine Notendatei.';
    return h.replace(/^Geschützt/, 'Noch urheberrechtlich geschützt');
  }
  function notenName(datei) { return String(datei).split('/').pop(); }

  // ---------- Klaviernoten: eigener Teil (noten.js + noten.css), lädt erst beim Öffnen ----------
  // Lied-ID → „Route|Art“ (s = Notenblatt zum Spielen, f = nur freie Erstdrucke, o = Original, geschützt); gebaut von _bau/noten/daten-bauen.py
  var KLAVIER = {"stille-nacht":"frei/stille-nacht|s","jingle-bells":"frei/jingle-bells|s","o-tannenbaum":"frei/o-tannenbaum|s","leise-rieselt-der-schnee":"frei/leise-rieselt-der-schnee|s","o-du-froehliche":"frei/o-du-froehliche|s","white-christmas":"original/white-christmas|o","rudolph":"original/rudolph-the-red-nosed-reindeer|o","christmas-time-is-here":"original/christmas-time-is-here|o","last-christmas":"original/last-christmas|o","all-i-want-for-christmas-is-you":"original/all-i-want-for-christmas-is-you|o","santa-claus-is-comin-to-town":"original/santa-claus-is-comin-to-town|o","winter-wonderland":"original/winter-wonderland|o","ill-be-home-for-christmas":"original/ill-be-home-for-christmas|o","have-yourself-a-merry-little-christmas":"original/have-yourself-a-merry-little-christmas|o","let-it-snow":"original/let-it-snow|o","the-christmas-song":"original/the-christmas-song|o","rudolph-the-red-nosed-reindeer":"original/rudolph-the-red-nosed-reindeer|o","frosty-the-snowman":"original/frosty-the-snowman|o","silver-bells":"original/silver-bells|o","its-beginning-to-look-a-lot-like-christmas":"original/its-beginning-to-look-a-lot-like-christmas|o","blue-christmas":"original/blue-christmas|o","jingle-bell-rock":"original/jingle-bell-rock|o","rockin-around-the-christmas-tree":"original/rockin-around-the-christmas-tree|o","its-the-most-wonderful-time-of-the-year":"original/its-the-most-wonderful-time-of-the-year|o","sleigh-ride":"original/sleigh-ride|o","feliz-navidad":"original/feliz-navidad|o","happy-xmas-war-is-over":"original/happy-xmas-war-is-over|o","wonderful-christmastime":"original/wonderful-christmastime|o","do-they-know-its-christmas":"original/do-they-know-its-christmas|o","driving-home-for-christmas":"original/driving-home-for-christmas|o","vom-himmel-hoch":"frei/vom-himmel-hoch|f","es-ist-ein-ros-entsprungen":"frei/es-ist-ein-ros-entsprungen|f","macht-hoch-die-tuer":"frei/macht-hoch-die-tuer|f","ihr-kinderlein-kommet":"frei/ihr-kinderlein-kommet|s","tochter-zion":"frei/tochter-zion|f","morgen-kommt-der-weihnachtsmann":"frei/morgen-kommt-der-weihnachtsmann|s","alle-jahre-wieder":"frei/alle-jahre-wieder|s","lasst-uns-froh-und-munter-sein":"frei/lasst-uns-froh-und-munter-sein|s","kling-gloeckchen":"frei/kling-gloeckchen|s","suesser-die-glocken":"frei/suesser-die-glocken-nie-klingen|f","in-der-weihnachtsbaeckerei":"original/in-der-weihnachtsbaeckerei|o","hark-the-herald-angels-sing":"frei/hark-the-herald-angels-sing|s","o-come-all-ye-faithful":"frei/o-come-all-ye-faithful|s","o-holy-night":"frei/o-holy-night|f","deck-the-halls":"frei/deck-the-halls|f","carol-of-the-bells":"original/carol-of-the-bells|o","we-wish-you-a-merry-christmas":"frei/we-wish-you-a-merry-christmas|f"};
  var KLAVIER_ZURUECK = {};
  Object.keys(KLAVIER).forEach(function (k) { var r = KLAVIER[k].split('|')[0]; if (!(r in KLAVIER_ZURUECK)) KLAVIER_ZURUECK[r] = k; });
  var notenVersprechen = null;
  function notenLaden() {
    if (window.WZN) return Promise.resolve(window.WZN);
    if (!notenVersprechen) {
      notenVersprechen = new Promise(function (ok, nein) {
        var offen = 2, css = document.createElement('link'), js = document.createElement('script');
        function eins() { if (--offen === 0) { if (window.WZN) ok(window.WZN); else { notenVersprechen = null; nein(new Error('noten')); } } }
        css.rel = 'stylesheet'; css.href = 'noten.css?v=' + W.version; css.onload = eins; css.onerror = eins;
        js.src = 'noten.js?v=' + W.version; js.async = true; js.onload = eins;
        js.onerror = function () { notenVersprechen = null; if (js.parentNode) js.parentNode.removeChild(js); nein(new Error('noten.js')); };
        document.head.appendChild(css); document.head.appendChild(js);
      });
    }
    return notenVersprechen;
  }
  var NOTEN_HILFEN = { zurueck: zurueck, suchFeld: suchFeld, chipReihe: chipReihe, norm: norm, mitLaden: mitLaden, nachbarn: nachbarn, FARBEN: FARBEN,
    liedFuer: function (route) { return KLAVIER_ZURUECK[route] || null; } };
  function klaviernoten(ziel, rest) {
    if (window.WZN) return window.WZN.zeige(ziel, rest, NOTEN_HILFEN);
    var hash = location.hash;
    ziel.innerHTML = '<div class="laden">Einen Moment …</div>';
    notenLaden().then(function (N) { if (location.hash === hash) N.zeige(ziel, rest, NOTEN_HILFEN); })
      .catch(function () { W.ladeFehler(ziel, function () { klaviernoten(ziel, rest); }); });
  }
  function klavierKnopf(id) {
    var v = KLAVIER[id];
    if (!v) return '';
    var t = v.split('|'), text = { s: 'Notenblatt zum Mitspielen und Anhören', f: 'Freie Original-Erstdrucke als Link', o: 'Original-Noten und berühmte Arrangements' }[t[1]] || '';
    return '<a class="karte-knopf breit klavier-knopf" href="#lieder/noten/' + esc(t[0]) + '"><span class="kk-symbol">' + ico('i-lied') + '</span><span class="kk-text"><strong>Klaviernoten</strong><span>' + text + '</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>';
  }

  function zeigeLieder(rest) {
    var ziel = $('#lieder-inhalt');
    stoppeMelodie();
    var seg = rest[0] === 'alle' ? 'alle' : rest[0] === 'noten' ? 'noten' : 'geschichten';
    $$('#v-lieder .segmente a').forEach(function (a) { var an = a.dataset.seg === seg; a.classList.toggle('aktiv', an); a.setAttribute('aria-selected', an); });
    if (seg === 'noten') { var nsub = $('#lieder-sub'); if (nsub) nsub.textContent = 'Klaviernoten: frei zum Spielen und die Originale'; return klaviernoten(ziel, rest.slice(1)); }
    mitLaden(ziel, ['lieder-artikel', '?lieder'], function (artikel, roh) {
      var alle = grosseListe(roh);
      var sub = $('#lieder-sub'); if (sub) sub.textContent = artikel.length + ' Lied-Geschichten' + (alle.length ? ' · ' + alle.length + ' Lieder mit Original-Aufnahme' : '');
      var zahl = $('#lieder-zahl'); if (zahl) zahl.textContent = alle.length ? String(alle.length) : '';
      if (rest[0] === 'suche') return liederSuche(ziel, artikel, alle, rest.slice(1).join('/'));
      if (rest[0] === 'alle') return alleLieder(ziel, artikel, alle);
      if (rest[0]) {
        var a = artikel.filter(function (x) { return x.id === rest[0]; })[0];
        if (a) return liedDetail(ziel, a, partner(a.titel, a.id, alle), artikel.indexOf(a));
        var g = alle.filter(function (x) { return x.id === rest[0]; })[0];
        if (g) return liedKurz(ziel, g, partner(g.titel, g.id, artikel));
        ziel.innerHTML = '<div class="leer">Dieses Lied gibt es hier noch nicht.</div>'; return;
      }
      ziel.innerHTML = '<div class="raster lied-raster">' + liste(artikel, liedKarte) + '</div>' +
        (alle.length ? '<a class="karte-knopf breit" href="#lieder/alle"><span class="kk-symbol">' + ico('b-liste') + '</span><span class="kk-text"><strong>Alle ' + alle.length + ' Lieder</strong><span>mit Interpret, Jahr und Original zum Kaufen</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>'
          : '<p class="hinweis-klein">Die große Liederliste wird gerade zusammengestellt.</p>') +
        '<a class="karte-knopf breit" href="#lieder/noten"><span class="kk-symbol">' + ico('i-lied') + '</span><span class="kk-text"><strong>Klaviernoten</strong><span>Freie Lieder zum Mitspielen · Originale der Klassiker</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>';
    });
  }
  function liedKarte(a, i) {
    var j = liedJahr(a), frei = istFrei(a);
    return '<a class="karte lied-karte" href="#lieder/' + esc(a.id) + '" style="--k:' + FARBEN[i % FARBEN.length] + '"><span class="lk-symbol">' + ico(LIED_ICO[a.id] || 'i-lied') + '</span>' +
      '<span class="lk-inhalt">' + (j ? '<span class="lk-jahr">' + j + '</span>' : '') + '<h3>' + esc(a.titel) + '</h3><p>' + esc(a.kurz) + '</p>' +
      '<span class="zeile-klein"><span class="pille ' + (frei ? 'belegt' : 'umstritten') + '">' + (frei ? 'gemeinfrei' : 'geschützt') + '</span>' +
      (a.noten && a.noten.length ? '<span>' + ico('i-spielen') + 'Melodie · Noten</span>' : '') + '</span></span></a>';
  }

  // ---------- Kaufknöpfe: Original zuerst, dann Compilation ----------
  function kaufKnoepfe(g) {
    if (!g || !g.kaufen || !g.kaufen.length) return '';
    return '<section class="karte kauf-karte"><div class="abschnitt-titel" style="margin-top:0">Original-Aufnahme</div>' +
      (g.interpret ? '<p class="kauf-wer">' + esc(g.interpret) + (g.jahr ? ' · ' + esc(g.jahr) : '') + '</p>' : '') +
      '<div class="kauf-liste">' + liste(g.kaufen, function (k, i) {
        var t = KAUF[k.art] || KAUF.compilation;
        return '<a class="kauf kauf-' + esc(k.art) + '" href="' + esc(k.link) + '" target="_blank" rel="noopener"><span class="kauf-rang">' + (i + 1) + '</span>' +
          '<span class="kauf-text"><strong>' + esc(t[0]) + '</strong><small>' + esc(k.hinweis || t[1]) + '</small></span>' + ico('b-korb', 'kauf-symbol') + '</a>';
      }) + '</div><p class="hinweis-links">Die Knöpfe öffnen eine Suche im Musik-Laden. Dort die Aufnahme mit dem passenden Jahr und Album wählen – Sammelalben nur, wenn es nicht anders geht.</p></section>';
  }
  function fakten(g) {
    var z = [];
    function klein(t) { return t ? '<small>' + esc(t) + '</small>' : ''; }
    if (g.erst) z.push(['Erschienen', esc([g.erst.art, g.erst.titel && norm(g.erst.titel) !== norm(g.titel) ? '„' + g.erst.titel + '“' : '', g.erst.jahr].filter(Boolean).join(' · ')) + klein(g.erst.hinweis)]);
    if (g.album) z.push(['Original-Album', esc('„' + g.album.titel + '“' + (g.album.jahr ? ' · ' + g.album.jahr : ''))]);
    if (g.chart && g.chart.platz) {
      z.push(['Hitparade', esc('Platz ' + g.chart.platz + (g.chart.land ? ' in ' + g.chart.land : '') + (g.chart.wochen ? ' · ' + g.chart.wochen + (g.chart.wochen === 1 ? ' Woche' : ' Wochen') : '')) +
        klein(g.chart.hinweis) + liste(g.chart.weitere, function (w) { return klein(w.land + (w.platz ? ': Platz ' + w.platz : '') + (w.hinweis ? ' – ' + w.hinweis : '')); })]);
    } else if (g.chart && g.chart.hinweis) z.push(['Erfolg', esc(g.chart.hinweis)]);
    if (g.von) z.push(['Geschrieben von', esc(g.von)]);
    return z.length ? '<dl class="fakten">' + liste(z, function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }) + '</dl>' : '';
  }

  // ---------- Lied-Geschichte ----------
  function liedDetail(ziel, a, g, idx) {
    var b = a.bekannte_aufnahme, i = 0;
    var noten = a.noten && a.noten.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Melodie und Noten</div>' + liste(a.noten, function (n, j) {
      return '<div class="melodie"><button class="knopf" type="button" data-noten="' + esc(n.datei) + '">' + ico('i-spielen') + '<span>Anhören</span></button>' +
        '<a class="knopf leise" href="daten/' + esc(n.datei) + '" download="' + esc(notenName(n.datei)) + '">' + ico('b-laden') + '<span>Noten laden</span></a>' +
        '<span class="melodie-text">' + esc(n.inhalt) + '</span></div><p class="vers liedtext" data-text-fuer="' + esc(n.datei) + '" hidden></p>' + (j < a.noten.length - 1 ? '<hr class="trenner">' : '');
    }) + '<p class="hinweis-links">Spieluhr-Klang aus den Noten – kein Ton? Am Handy den Lautlos-Schalter prüfen. Die Notendatei (MusicXML) öffnet jedes Notenprogramm, auch die Klavier-Lernhilfe über „Notenblatt laden“.</p></section>' : '';
    ziel.innerHTML = '<article class="detail lied-detail">' +
      '<div class="detail-kopf">' + zurueck('#lieder', 'Alle Lied-Geschichten') + '<div><span class="marke">Lied-Geschichte' + (liedJahr(a) ? ' · ' + liedJahr(a) : '') + '</span><h2>' + esc(a.titel) + '</h2></div></div>' +
      '<div class="held" style="--k:' + FARBEN[(idx || 0) % FARBEN.length] + '"><span class="held-symbol">' + ico(LIED_ICO[a.id] || 'i-lied') + '</span><p class="held-text">' + esc(a.kurz) + '</p></div>' +
      noten + klavierKnopf(a.id) + kaufKnoepfe(g) +
      (a.zeitleiste && a.zeitleiste.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Zeitleiste</div><ol class="lied-zeit">' + liste(a.zeitleiste, function (z) { return '<li><span class="jahr">' + esc(z.jahr) + '</span><span>' + esc(z.ereignis) + '</span></li>'; }) + '</ol></section>' : '') +
      (a.text && a.text.length ? '<section class="aufklapp-gruppe"><div class="abschnitt-titel">Die Geschichte</div>' + liste(a.text, function (t) {
        return '<details class="aufklapp"' + (i++ === 0 ? ' open' : '') + '><summary><span>' + esc(t.abschnitt) + '</span>' + ico('i-pfeil', 'auf-pfeil') + '</summary><p>' + esc(t.absatz) + '</p></details>';
      }) + '</section>' : '') +
      (b ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Berühmte Aufnahme</div><p style="margin:0">' + esc(b.interpret) + ' (' + esc(b.jahr) + ')' + (b.chart && b.chart.platz ? ' – Platz ' + esc(b.chart.platz) + ' in ' + esc(b.chart.land) : '') + '</p>' + (b.hinweis ? '<p style="margin:6px 0 0;color:var(--text-leise)">' + esc(b.hinweis) + '</p>' : '') + '</section>' : '') +
      (g && g.fassungen && g.fassungen.length ? spaetere(g) : '') +
      (a.bilder && a.bilder.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Bilder</div><div class="bilder">' + liste(a.bilder, function (bi) {
        return '<figure><a href="' + esc(bi.seite) + '" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="' + esc(bi.datei_url) + '" alt="' + esc(bi.titel) + '"></a><figcaption>' + esc(bi.titel) + ' · ' + esc(bi.urheber) + ' · ' + esc(bi.lizenz) + '</figcaption></figure>';
      }) + '</div></section>' : '') +
      (a.rechte ? '<div class="box-hinweis"><strong>Rechte</strong>' + esc(a.rechte) + '</div>' : '') +
      (a.offen && a.offen.length ? '<div class="box-mythos"><strong>Noch nicht ganz geklärt</strong><ul style="margin:4px 0 0">' + liste(a.offen, function (o) { return '<li>' + esc(o) + '</li>'; }) + '</ul></div>' : '') +
      W.quellenHtml(a.quellen) + '</article>';
    $$('[data-noten]', ziel).forEach(function (k) { k.addEventListener('click', function () { spieleMelodie(k); }); });
    $$('.bilder img', ziel).forEach(function (im) {
      im.addEventListener('error', function () { var l = im.parentNode, d = document.createElement('div'); d.className = 'bild-fehlt'; d.textContent = 'Bild nur mit Internet'; l.parentNode.replaceChild(d, l); });
    });
  }
  function spaetere(g) {
    return '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Spätere bekannte Fassungen</div><p class="hinweis-links" style="margin:0 0 6px">Nicht das Original – aber berühmt.</p><ul class="fassungen">' +
      liste(g.fassungen, function (f) { return '<li><strong>' + esc(f.interpret) + '</strong>' + (f.jahr ? ' <span class="fz-jahr">' + esc(f.jahr) + '</span>' : '') + (f.auf ? '<small>' + esc(f.auf) + (f.hinweis ? ' – ' + esc(f.hinweis) : '') + '</small>' : ''); }) + '</ul></section>';
  }

  // ---------- Lied aus der großen Liste ----------
  function liedKurz(ziel, g, a) {
    var liedgut = g.typ === 'liedgut';
    var wer = g.interpret || (liedgut ? 'traditionell – kein Original-Interpret' : '');
    ziel.innerHTML = '<article class="detail lied-detail">' +
      '<div class="detail-kopf">' + zurueck('#lieder/alle', 'Alle Lieder') + '<div><span class="marke">' + esc(liedgut ? (g.gruppe === 'deutsch' ? 'Deutsches Weihnachtslied' : 'Weihnachtslied') : (g.gruppe === 'deutsch' ? 'Deutscher Hit' : 'Weihnachtshit')) + ' · ' + esc(g.jahr || '') + '</span><h2>' + esc(g.titel) + '</h2></div></div>' +
      '<div class="held lied-kopf-karte" style="--k:' + (g.gruppe === 'deutsch' ? '#c99a3e' : '#3d63b8') + '"><span class="held-jahr-rund">' + esc(g.jahr || '?') + '</span><div><p class="held-wer">' + esc(wer) + '</p>' +
      '<span class="zeile-klein"><span class="pille ' + (g.gruppe === 'deutsch' ? 'umstritten' : 'legende') + '">' + (g.gruppe === 'deutsch' ? 'deutsch' : 'international') + '</span>' +
      (g.geprueft ? '<span class="pille belegt">geprüft</span>' : '<span class="pille alkohol">aus dem Gedächtnis – nicht belegt</span>') + '</span></div></div>' +
      kaufKnoepfe(g) + fakten(g) + klavierKnopf(g.id) +
      (g.entstehung ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Entstehung</div><p style="margin:0">' + esc(g.entstehung) + '</p></section>' : '') +
      (g.hintergrund ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Hintergrund</div><p style="margin:0">' + esc(g.hintergrund) + '</p></section>' : '') +
      (g.fassungen && g.fassungen.length ? spaetere(g) : '') +
      (g.noten ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Noten</div><p style="margin:0">' + (g.noten.frei ? '<span class="pille belegt">gemeinfrei</span> ' + esc(g.noten.hinweis || '') : esc(notenSchutz(g.noten.hinweis))) + '</p>' +
        (g.noten.links ? '<div class="mini-reihe">' + liste(g.noten.links, function (l) { return '<a class="mini-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + ico('i-link') + '<span>' + esc(l.titel) + '</span></a>'; }) + '</div>' : '') +
        (a && a.noten && a.noten.length ? '<div class="knopf-reihe"><a class="knopf leise" href="#lieder/' + esc(a.id) + '">' + ico('i-spielen') + '<span>Melodie anhören und Noten laden</span></a></div>' : '') + '</section>' : '') +
      (a && a.id !== g.id ? '<div class="knopf-reihe"><a class="knopf" href="#lieder/' + esc(a.id) + '">' + ico('i-buch') + '<span>Die ganze Geschichte lesen</span></a></div>' : '') +
      (g.offen && g.offen.length ? '<div class="box-mythos"><strong>Nicht belegt</strong><ul style="margin:4px 0 0">' + liste(g.offen, function (o) { return '<li>' + esc(o) + '</li>'; }) + '</ul></div>' : '') +
      W.quellenHtml(g.quellen) + '</article>';
  }

  // ---------- Alle Lieder: Filter Jahrzehnt / deutsch / international + Suche ----------
  var liedSuche = '';
  function alleLieder(ziel, artikel, alle) {
    if (!alle.length) { ziel.innerHTML = '<div class="leer">Die große Liederliste fehlt noch – sie wird nachgeliefert.</div>'; return; }
    var sortiert = alle.slice().sort(function (a, b) { return (a.jahr || 0) - (b.jahr || 0) || a.titel.localeCompare(b.titel, 'de'); });
    var zahlZ = {}; sortiert.forEach(function (x) { var k = zeitKlasse(x.jahr); zahlZ[k] = (zahlZ[k] || 0) + 1; });
    var de = sortiert.filter(function (x) { return x.gruppe === 'deutsch'; }).length;
    var her = ['alle', 'de', 'int'].indexOf(filter.liedHer) >= 0 ? filter.liedHer : 'alle';
    var zeit = filter.liedZeit && zahlZ[filter.liedZeit] ? filter.liedZeit : 'alle';
    var mitG = {}; artikel.forEach(function (a) { var p = partner(a.titel, a.id, alle); if (p) mitG[p.id] = 1; });
    ziel.innerHTML = suchFeld('lied-suche', 'Titel oder Interpret suchen', liedSuche) +
      chipReihe('h', [['alle', 'Alle', alle.length], ['de', 'Deutsch', de], ['int', 'International', alle.length - de]], her, 'Herkunft') +
      chipReihe('z', [['alle', 'Alle Zeiten']].concat(ZEIT.filter(function (z) { return zahlZ[z[0]]; }).map(function (z) { return [z[0], z[1], zahlZ[z[0]]]; })), zeit, 'Jahrzehnt') +
      '<p class="treffer" id="lied-treffer"></p><ul class="lied-zeilen" id="lied-zeilen"></ul>' +
      '<p class="hinweis-klein">Interpret = wer das Lied zuerst zum Hit machte. Bei alten Volks- und Kirchenliedern gibt es keine Original-Aufnahme – dort steht das Jahr der Entstehung.</p>';
    var box = $('#lied-zeilen', ziel), treffer = $('#lied-treffer', ziel), feld = $('#lied-suche', ziel);
    function zeichne() {
      var q = norm(liedSuche);
      var l = sortiert.filter(function (x) {
        if (her === 'de' && x.gruppe !== 'deutsch') return false;
        if (her === 'int' && x.gruppe === 'deutsch') return false;
        if (zeit !== 'alle' && zeitKlasse(x.jahr) !== zeit) return false;
        return !q || norm(x.titel + ' ' + (x.interpret || '') + ' ' + (x.von || '')).indexOf(q) >= 0;
      });
      treffer.textContent = l.length === 1 ? '1 Lied' : l.length + ' Lieder';
      box.innerHTML = l.length ? liste(l, function (x) {
        return '<li><a class="lied-zeile" href="#lieder/' + esc(x.id) + '"><span class="lz-jahr">' + esc(x.jahr || '') + '</span><span class="lz-text"><strong>' + esc(x.titel) + '</strong><small>' +
          esc(x.interpret || (x.typ === 'liedgut' ? 'traditionell' : '')) + '</small></span>' + (mitG[x.id] ? '<span class="pille belegt">Geschichte</span>' : '') + ico('i-pfeil', 'lz-pfeil') + '</a></li>';
      }) : '<li class="leer">Kein Lied gefunden.</li>';
      $$('[data-h]', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.h === her); });
      $$('[data-z]', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.z === zeit); });
    }
    $$('[data-h]', ziel).forEach(function (c) { c.addEventListener('click', function () { her = c.dataset.h; W.filterSetzen('liedHer', her); zeichne(); }); });
    $$('[data-z]', ziel).forEach(function (c) { c.addEventListener('click', function () { zeit = c.dataset.z; W.filterSetzen('liedZeit', zeit); zeichne(); }); });
    feld.addEventListener('input', function () { liedSuche = feld.value; zeichne(); });
    zeichne();
  }
  function liederSuche(ziel, artikel, alle, q) {
    var z = norm(q);
    var tA = artikel.filter(function (a) { var n = norm(a.titel); return n.indexOf(z) >= 0 || z.indexOf(n) >= 0; });
    var tG = alle.filter(function (a) { var n = norm(a.titel); return (n.indexOf(z) >= 0 || z.indexOf(n) >= 0) && !tA.some(function (x) { return x.id === a.id; }); });
    if (tA.length + tG.length === 1) { location.replace('#lieder/' + encodeURIComponent((tA[0] || tG[0]).id)); return; }
    ziel.innerHTML = '<div class="detail"><div class="detail-kopf">' + zurueck('#lieder', 'Alle Lieder') + '<div><span class="marke">Lied gesucht</span><h2>' + esc(q) + '</h2></div></div>' +
      (tA.length || tG.length ? '<div class="raster lied-raster">' + liste(tA, liedKarte) + '</div><ul class="lied-zeilen">' + liste(tG, function (x) { return '<li><a class="lied-zeile" href="#lieder/' + esc(x.id) + '"><span class="lz-jahr">' + esc(x.jahr || '') + '</span><span class="lz-text"><strong>' + esc(x.titel) + '</strong><small>' + esc(x.interpret || '') + '</small></span>' + ico('i-pfeil', 'lz-pfeil') + '</a></li>'; }) + '</ul>'
        : '<div class="karte"><p style="margin:0">Zu „' + esc(q) + '“ gibt es hier noch keinen Eintrag.</p></div>') + '</div>';
  }

  // ---------- Spieluhr: liest die MusicXML-Melodie und spielt sie mit Web Audio (erst beim Antippen geladen) ----------
  var audio = null, melodie = null;
  function stoppeMelodie() {
    if (!melodie) return;
    try { melodie.quellen.forEach(function (o) { o.stop(); }); } catch (e) { /* schon zu Ende */ }
    clearTimeout(melodie.timer);
    if (melodie.knopf) { melodie.knopf.innerHTML = ico('i-spielen') + '<span>Anhören</span>'; }
    melodie = null;
  }
  function spieleMelodie(knopf) {
    var lief = melodie && melodie.knopf === knopf;
    stoppeMelodie();
    if (lief) return;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { hinweis('Dieser Browser kann keine Töne erzeugen.'); return; }
    if (!audio) audio = new Ctx();
    if (audio.state === 'suspended') audio.resume();
    var datei = knopf.dataset.noten;
    knopf.innerHTML = ico('i-halt') + '<span>Stopp</span>';
    var dieses = melodie = { knopf: knopf, quellen: [], timer: 0 };
    fetch('daten/' + datei).then(function (r) { if (!r.ok) throw new Error(); return r.text(); }).then(function (xml) {
      if (melodie !== dieses) return;
      var doc = new DOMParser().parseFromString(xml, 'application/xml');
      var tempo = 0, div = 1, t = audio.currentTime + 0.15, start = t, silben = [];
      var STUFE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
      var noten = doc.querySelectorAll('measure > note, measure > direction sound, measure > sound, measure > attributes divisions');
      Array.prototype.forEach.call(noten, function (el) {
        if (el.tagName === 'divisions') { div = +el.textContent || 1; return; }
        if (el.tagName === 'sound') { if (el.getAttribute('tempo')) tempo = +el.getAttribute('tempo'); return; }
        if (el.querySelector('chord') || el.querySelector('grace')) return;
        var dauer = (+((el.querySelector('duration') || {}).textContent || 0)) / div * 60 / (tempo || 96);
        var p = el.querySelector('pitch');
        var bindeEnde = !!el.querySelector('tie[type="stop"]');
        if (p && !bindeEnde) {
          var midi = 12 * (+p.querySelector('octave').textContent + 1) + STUFE[p.querySelector('step').textContent] + (+((p.querySelector('alter') || {}).textContent || 0));
          var f = 440 * Math.pow(2, (midi - 69) / 12);
          var halt = dauer;
          var nach = el.nextElementSibling;
          if (el.querySelector('tie[type="start"]') && nach && nach.querySelector && nach.querySelector('duration')) halt += (+nach.querySelector('duration').textContent) / div * 60 / (tempo || 96);
          [[1, 'triangle', 0.22], [2, 'sine', 0.05]].forEach(function (s) {
            var o = audio.createOscillator(), g = audio.createGain();
            o.type = s[1]; o.frequency.value = f * s[0];
            g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(s[2], t + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.25, halt * 1.1));
            o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + Math.max(0.3, halt * 1.1) + 0.05);
            dieses.quellen.push(o);
          });
        }
        var ly = el.querySelector('lyric[number="1"] text') || el.querySelector('lyric text');
        if (ly) { var sy = (el.querySelector('lyric syllabic') || {}).textContent || 'single'; silben.push({ t: ly.textContent, s: sy }); }
        t += dauer;
      });
      var tx = $('[data-text-fuer="' + datei.replace(/"/g, '') + '"]');
      if (tx && silben.length) {
        tx.textContent = silben.map(function (s) { return s.t + (s.s === 'begin' || s.s === 'middle' ? '-' : ' '); }).join('').replace(/- /g, '-').replace(/-(?=\S)/g, '').replace(/\s+/g, ' ').trim();
        tx.hidden = false;
      }
      dieses.timer = setTimeout(function () { if (melodie === dieses) stoppeMelodie(); }, (t - start + 0.6) * 1000);
    }).catch(function () { if (melodie === dieses) { stoppeMelodie(); hinweis('Die Noten konnten nicht geladen werden.'); } });
  }
