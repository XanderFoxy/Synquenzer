
  // =====================================================================
  // SUCHE über alles: Lieder, Länder, Rezepte, Gedichte, Ursprung, Bräuche
  // =====================================================================
  var index = null;
  function baueIndex(welt, rz, gd, artikel, roh) {
    var e = [];
    function dazu(gruppe, titel, unter, href, symbol, felder, text) { e.push({ g: gruppe, t: titel, u: unter, h: href, s: symbol, nt: norm(titel), nf: norm(felder), roh: text || '' }); }
    var alle = grosseListe(roh), gesehen = {};
    artikel.forEach(function (a) {
      var p = partner(a.titel, a.id, alle); if (p) gesehen[p.id] = 1;
      dazu('Lieder', a.titel, 'Lied-Geschichte' + (liedJahr(a) ? ' · ' + liedJahr(a) : ''), '#lieder/' + a.id, LIED_ICO[a.id] || 'i-lied', a.kurz + ' ' + (p ? p.interpret || '' : '') + ' ' + liste(a.text, function (t) { return t.absatz + ' '; }), a.kurz);
    });
    alle.forEach(function (x) {
      if (gesehen[x.id]) return;
      dazu('Lieder', x.titel, [x.interpret || (x.typ === 'liedgut' ? 'traditionell' : ''), x.jahr].filter(Boolean).join(' · '), '#lieder/' + x.id, 'i-lied', (x.interpret || '') + ' ' + (x.von || '') + ' ' + (x.entstehung || '') + ' ' + (x.hintergrund || ''), x.entstehung || x.hintergrund);
    });
    welt.laender.forEach(function (l) {
      dazu('Länder', l.land, l.gruss, '#welt/land/' + l.iso2, null, [l.gruss, l.region, l.wie_man_feiert, (l.besonderheiten || []).join(' '), (l.typisches_essen || []).join(' ')].join(' '), l.wie_man_feiert);
      e[e.length - 1].iso = l.iso2;
    });
    rz.forEach(function (r) {
      dazu('Rezepte', r.name, (KATEGORIEN[r.kategorie] || '') + ' · ' + herkunftKurz(r.land), '#rezepte/' + r.id, KAT_ICO[r.kategorie] || 'i-loeffel', [r.kurz, r.land, liste(r.zutaten, function (z) { return z.zutat + ' '; }), r.herkunft].join(' '), r.kurz);
    });
    gd.forEach(function (g) {
      dazu('Gedichte', titelTeile(g.titel)[0], g.autor.replace(/\s*\(.*$/, '') + (g.lebensdaten ? ' · ' + g.lebensdaten : ''), '#gedichte/' + g.id, 'i-gedicht', g.autor + ' ' + g.titel + ' ' + g.text, g.text);
    });
    urSortiert(welt).forEach(function (u) {
      dazu('Ursprung und Bräuche', u.thema, urInfo(u).jahr + ' · ' + u.ort, '#welt/ursprung/' + u.id, urInfo(u).ico, u.text + ' ' + u.ort + ' ' + (u.hinweis || '') + ' ' + (u.mythos || ''), u.text);
    });
    welt.dazu.forEach(function (d) {
      dazu('Ursprung und Bräuche', d.thema, 'Was dazugehört', '#welt/dazu/' + d.id, DAZU_ICO[d.id] || 'i-stern', d.text + ' ' + (d.mythos || ''), d.text);
    });
    return e;
  }
  function ausschnitt(text, q) {
    var t = String(text || '').replace(/\s+/g, ' '), l = t.toLowerCase(), i = l.indexOf(q.toLowerCase());
    if (i < 0) return '';
    var a = Math.max(0, i - 40), b = Math.min(t.length, i + q.length + 70);
    return (a ? '… ' : '') + esc(t.slice(a, i)) + '<mark>' + esc(t.slice(i, i + q.length)) + '</mark>' + esc(t.slice(i + q.length, b)) + (b < t.length ? ' …' : '');
  }
  var suchWort = '';
  function zeigeSuche(rest) {
    var ziel = $('#suche-inhalt');
    if (rest[0] != null) suchWort = rest.join('/');
    var wurde = ziel.querySelector('#gross-suche');
    if (!wurde) {
      ziel.innerHTML = suchFeld('gross-suche', 'Lied, Land, Rezept, Gedicht …', suchWort) + '<div id="such-ergebnis" aria-live="polite"></div>';
    } else if (wurde.value !== suchWort) wurde.value = suchWort;
    var feld = $('#gross-suche', ziel), aus = $('#such-ergebnis', ziel);
    if (!index) aus.innerHTML = '<div class="laden">Alles wird für die Suche vorbereitet …</div>';
    Promise.all([lade('welt'), lade('rezepte'), lade('gedichte'), lade('lieder-artikel'), lade('lieder', true)]).then(function (d) {
      if (!index) index = baueIndex(d[0], d[1], d[2], d[3], d[4]);
      zeichne();
    }).catch(function () { W.ladeFehler(aus, function () { zeigeSuche(rest); }); });
    var zeit = 0;
    if (!feld.dataset.an) {
      feld.dataset.an = '1';
      feld.addEventListener('input', function () {
        suchWort = feld.value; clearTimeout(zeit);
        zeit = setTimeout(function () { history.replaceState(null, '', '#suche' + (suchWort ? '/' + encodeURIComponent(suchWort) : '')); zeichne(); }, 120);
      });
      feld.addEventListener('keydown', function (e) { if (e.key === 'Enter') feld.blur(); });
    }
    if (!suchWort) setTimeout(function () { try { feld.focus({ preventScroll: true }); } catch (e) { /* egal */ } }, 60);
    function zeichne() {
      if (!index) return;
      var q = norm(suchWort);
      if (q.length < 2) {
        aus.innerHTML = '<div class="such-start"><p>Tippe mindestens zwei Buchstaben – zum Beispiel:</p><div class="mini-reihe">' +
          liste(['Stille Nacht', 'Zimt', 'Mexiko', 'Rilke', 'Krippe', 'Last Christmas', 'Glühwein', 'Schweden'], function (b) { return '<a class="mini-link" href="#suche/' + encodeURIComponent(b) + '">' + ico('b-suche') + '<span>' + esc(b) + '</span></a>'; }) + '</div></div>';
        return;
      }
      var woerter = q.split(' ');
      var treffer = index.map(function (x) {
        var p = 0;
        for (var i = 0; i < woerter.length; i++) {
          var w = woerter[i];
          if (x.nt.indexOf(w) === 0) p += 30; else if (x.nt.indexOf(' ' + w) >= 0) p += 22; else if (x.nt.indexOf(w) >= 0) p += 14;
          else if (x.nf.indexOf(w) >= 0) p += 4; else return null;
        }
        return { x: x, p: p };
      }).filter(Boolean).sort(function (a, b) { return b.p - a.p; });
      if (!treffer.length) { aus.innerHTML = '<div class="leer">Nichts gefunden zu „' + esc(suchWort) + '“. Andere Schreibweise versuchen?</div>'; return; }
      var gruppen = ['Lieder', 'Länder', 'Rezepte', 'Gedichte', 'Ursprung und Bräuche'];
      var html = '<p class="treffer">' + treffer.length + (treffer.length === 1 ? ' Treffer' : ' Treffer') + '</p>';
      gruppen.forEach(function (gname) {
        var t = treffer.filter(function (r) { return r.x.g === gname; });
        if (!t.length) return;
        html += '<section class="such-gruppe"><div class="abschnitt-titel">' + esc(gname) + ' <span class="chip-zahl">' + t.length + '</span></div><ul class="such-liste">' + liste(t.slice(0, 12), function (r) {
          var x = r.x, s = x.p < 14 ? ausschnitt(x.roh, suchWort.trim().split(/\s+/)[0]) : '';
          return '<li><a class="such-zeile" href="' + esc(x.h) + '">' + (x.iso ? fahne(x.iso, 'fahne fahne-mini') : '<span class="sz-symbol">' + ico(x.s || 'i-stern') + '</span>') +
            '<span class="sz-text"><strong>' + esc(x.t) + '</strong><small>' + esc(x.u) + '</small>' + (s ? '<span class="sz-aus">' + s + '</span>' : '') + '</span>' + ico('i-pfeil', 'lz-pfeil') + '</a></li>';
        }) + '</ul>' + (t.length > 12 ? '<p class="hinweis-links">… und ' + (t.length - 12) + ' weitere – genauer suchen.</p>' : '') + '</section>';
      });
      aus.innerHTML = html;
    }
  }

  // ---------- Übergabe an app.js ----------
  window.WZB = {
    welt: zeigeWelt, lieder: zeigeLieder, rezepte: zeigeRezepte, gedichte: zeigeGedichte, suche: zeigeSuche,
    stoppe: function () { if (window.WZN) window.WZN.stoppe(); stoppeMelodie(); vorleserStopp(); schrittEnde(); try { if ('speechSynthesis' in window && speechSynthesis.speaking) speechSynthesis.cancel(); } catch (e) { /* egal */ } }
  };
})();
