
  // =====================================================================
  // REZEPTE: Karten, Portionen-Regler, Schritt-für-Schritt-Modus
  // =====================================================================
  var KATEGORIEN = { plaetzchen: 'Plätzchen', gebaeck: 'Gebäck', kuchen: 'Kuchen', dessert: 'Desserts', getraenk: 'Getränke', hauptgericht: 'Festessen' };
  var KAT_ICO = { plaetzchen: 'i-rezept', gebaeck: 'b-schnecke', kuchen: 'b-kuchen', dessert: 'b-pudding', getraenk: 'b-tasse', hauptgericht: 'b-teller' };
  var KAT_FARBE = { plaetzchen: '#c99a3e', gebaeck: '#c9682f', kuchen: '#c8393a', dessert: '#8e4fc0', getraenk: '#2f8f99', hauptgericht: '#1f7a52' };
  var STUFE = { leicht: 1, mittel: 2, schwer: 3 };
  var MEHRZAHL = { Prise: 'Prisen', Bund: 'Bund', 'Päckchen': 'Päckchen' };
  function zeitText(min) { if (!min) return ''; if (min < 60) return min + ' Min.'; var h = Math.floor(min / 60), m = min % 60; return h + ' Std.' + (m ? ' ' + m + ' Min.' : ''); }
  function stufeHtml(s) {
    var n = STUFE[s] || 2;
    return '<span class="stufe" title="Schwierigkeit"><span class="stufe-punkte" aria-hidden="true">' + [1, 2, 3].map(function (i) { return '<i' + (i <= n ? ' class="an"' : '') + '></i>'; }).join('') + '</span>' + esc(s) + '</span>';
  }
  function herkunftKurz(land) { var t = String(land || '').replace(/\s*\(.*?\)/g, '').split(/\s*\/\s*/); return t.slice(0, 2).join(' / '); }
  function zeigeRezepte(rest) {
    var ziel = $('#rezepte-inhalt');
    mitLaden(ziel, ['rezepte'], function (rz) {
      if (rest[0]) return rezeptDetail(ziel, rz, rest[0]);
      var kats = []; rz.forEach(function (r) { if (kats.indexOf(r.kategorie) < 0) kats.push(r.kategorie); });
      var zahl = {}; rz.forEach(function (r) { zahl[r.kategorie] = (zahl[r.kategorie] || 0) + 1; });
      var akt = filter.kat && kats.indexOf(filter.kat) >= 0 ? filter.kat : 'alle';
      ziel.innerHTML = chipReihe('k', [['alle', 'Alle', rz.length]].concat(kats.map(function (k) { return [k, KATEGORIEN[k] || k, zahl[k]]; })), akt, 'Art') + '<div class="raster raster-rezepte"></div>';
      function zeichne() {
        $('.raster', ziel).innerHTML = liste(rz.filter(function (r) { return akt === 'alle' || r.kategorie === akt; }), rezeptKarte);
        $$('.chip', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.k === akt); });
      }
      $$('.chip', ziel).forEach(function (c) { c.addEventListener('click', function () { akt = c.dataset.k; W.filterSetzen('kat', akt); zeichne(); }); });
      zeichne();
    });
  }
  function rezeptKarte(r) {
    return '<a class="karte rezept-karte" href="#rezepte/' + esc(r.id) + '" style="--k:' + (KAT_FARBE[r.kategorie] || '#c99a3e') + '"><span class="rk-symbol">' + ico(KAT_ICO[r.kategorie] || 'i-loeffel') + '</span>' +
      '<span class="rk-inhalt"><h3>' + esc(r.name) + '</h3><p>' + esc(r.kurz) + '</p><span class="zeile-klein"><span>' + ico('i-uhr') + esc(zeitText(r.zeit_min)) + '</span>' + stufeHtml(r.schwierigkeit) +
      '<span>' + ico('i-welt') + esc(herkunftKurz(r.land)) + '</span>' + (r.nur_erwachsene ? '<span class="pille alkohol">mit Alkohol</span>' : '') + '</span></span></a>';
  }

  // ---------- Mengen umrechnen ----------
  function portionenLesen(txt) {
    var m = String(txt || '').match(/(\d+(?:,\d+)?)(?:\s*[–-]\s*(\d+(?:,\d+)?))?\s*([A-Za-zÄÖÜäöüß]+)?/);
    if (!m) return { n: 1, bis: null, wort: 'Rezept' };
    return { n: parseFloat(m[1].replace(',', '.')), bis: m[2] ? parseFloat(m[2].replace(',', '.')) : null, wort: m[3] || 'Portionen' };
  }
  function reglerWerte(n) {
    if (n <= 12) { var a = [], min = Math.max(1, Math.round(n / 4)), max = Math.max(4, n * 3); for (var i = min; i <= max; i++) a.push(i); return a; }
    return [0.5, 1, 1.5, 2, 2.5, 3, 4].map(function (f) { return Math.round(n * f); });
  }
  function zahlLesen(s) { s = String(s).trim(); if (/^\d+\/\d+$/.test(s)) { var p = s.split('/'); return p[0] / p[1]; } return parseFloat(s.replace(',', '.')); }
  function zahlSchoen(w, e) {
    if (e === 'g' || e === 'ml') { if (w >= 100) return String(Math.round(w / 5) * 5); if (w >= 10) return String(Math.round(w)); return String(Math.round(w * 10) / 10).replace('.', ','); }
    if (e === 'kg' || e === 'l') return String(Math.round(w * 100) / 100).replace('.', ',');
    var v = Math.round(w * 4) / 4; if (v === 0) v = 0.25;
    var ganz = Math.floor(v), rest = v - ganz;
    var b = rest === 0.25 ? '¼' : rest === 0.5 ? '½' : rest === 0.75 ? '¾' : '';
    return (ganz ? String(ganz) : '') + b;
  }
  function mengeSkalieren(menge, einheit, f) {
    var e = einheit || '';
    if (!menge || f === 1) return [menge || '', e].filter(Boolean).join(' ');
    var werte = String(menge).split(/\s*[–-]\s*/).map(zahlLesen);
    if (werte.some(isNaN)) return [menge, e].filter(Boolean).join(' ');
    var neu = werte.map(function (w) { return w * f; });
    if (e === 'g' && neu[0] >= 1000) { neu = neu.map(function (w) { return w / 1000; }); e = 'kg'; }
    else if (e === 'ml' && neu[0] >= 1000) { neu = neu.map(function (w) { return w / 1000; }); e = 'l'; }
    else if (e === 'kg' && neu[neu.length - 1] < 1) { neu = neu.map(function (w) { return w * 1000; }); e = 'g'; }
    else if (e === 'l' && neu[neu.length - 1] < 1) { neu = neu.map(function (w) { return w * 1000; }); e = 'ml'; }
    if (MEHRZAHL[e] && neu[neu.length - 1] > 1) e = MEHRZAHL[e];
    return [neu.map(function (w) { return zahlSchoen(w, e); }).join('–'), e].filter(Boolean).join(' ');
  }
  function zutatenHtml(r, f) {
    return '<ul class="zutaten">' + liste(r.zutaten || [], function (z) {
      return '<li><span class="menge">' + esc(mengeSkalieren(z.menge, z.einheit, f)) + '</span><span>' + esc(z.zutat) + '</span></li>';
    }) + '</ul>';
  }
  function portionText(p, wert) {
    var f = wert / p.n;
    var t = String(Math.round(wert * 10) / 10).replace('.', ',');
    if (p.bis) t += '–' + String(Math.round(p.bis * f * 10) / 10).replace('.', ',');
    return t + ' ' + p.wort;
  }

  var rezeptFaktor = {};
  function rezeptDetail(ziel, rz, id) {
    var i = -1; rz.forEach(function (x, j) { if (x.id === id) i = j; });
    var r = rz[i];
    if (!r) { ziel.innerHTML = '<div class="leer">Rezept nicht gefunden.</div>'; return; }
    var p = portionenLesen(r.portionen), werte = reglerWerte(p.n);
    var pos = werte.indexOf(rezeptFaktor[r.id] ? Math.round(p.n * rezeptFaktor[r.id]) : p.n); if (pos < 0) pos = werte.indexOf(p.n);
    var farbe = KAT_FARBE[r.kategorie] || '#c99a3e';
    ziel.innerHTML = '<article class="detail rezept-detail">' +
      '<div class="detail-kopf">' + zurueck('#rezepte', 'Alle Rezepte') + '<div><span class="marke">' + esc(KATEGORIEN[r.kategorie] || r.kategorie) + '</span><h2>' + esc(r.name) + '</h2></div></div>' +
      '<div class="held" style="--k:' + farbe + '"><span class="held-symbol">' + ico(KAT_ICO[r.kategorie] || 'i-loeffel') + '</span><p class="held-text">' + esc(r.kurz) + '</p></div>' +
      '<div class="kacheln-3"><div class="meta-kachel">' + ico('i-uhr') + '<strong>' + esc(zeitText(r.zeit_min)) + '</strong><span>Zeit</span></div>' +
      '<div class="meta-kachel">' + stufeHtml(r.schwierigkeit) + '<span>Schwierigkeit</span></div>' +
      '<div class="meta-kachel">' + ico('i-welt') + '<strong>' + esc(herkunftKurz(r.land)) + '</strong><span>Herkunft</span></div></div>' +
      (r.nur_erwachsene ? '<div class="box-mythos"><strong>Nur für Erwachsene</strong>Dieses Getränk enthält Alkohol.</div>' : '') +
      '<section class="karte"><div class="regler-zeile"><div class="abschnitt-titel" style="margin:0">Zutaten</div>' +
      '<div class="regler" role="group" aria-label="Menge"><button class="rund-knopf" type="button" data-p="-1" aria-label="Weniger">' + ico('b-minus') + '</button>' +
      '<output class="regler-wert" id="portionen" aria-live="polite"></output><button class="rund-knopf" type="button" data-p="1" aria-label="Mehr">' + ico('b-plus') + '</button></div></div>' +
      '<p class="regler-basis" id="regler-basis"></p><div id="zutaten-box"></div></section>' +
      '<button class="knopf gross-knopf" type="button" id="schritt-start">' + ico('b-schritte') + '<span>Schritt für Schritt kochen</span></button>' +
      '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Zubereitung</div><ol class="schritte">' + liste(r.schritte || [], function (s) { return '<li>' + esc(s) + '</li>'; }) + '</ol></section>' +
      (r.hinweis ? '<div class="box-hinweis"><strong>Hinweis</strong>' + esc(r.hinweis) + '</div>' : '') +
      (r.herkunft ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Herkunft · ' + esc(r.land) + '</div><p style="margin:0">' + esc(r.herkunft) + '</p></section>' : '') +
      W.quellenHtml(r.quellen) +
      nachbarn(rz, i, function (x) { return '#rezepte/' + x.id; }, function (x) { return x.name; }) + '</article>';
    function zeichne() {
      var wert = werte[pos], f = wert / p.n;
      rezeptFaktor[r.id] = f;
      $('#portionen', ziel).textContent = portionText(p, wert);
      $('#regler-basis', ziel).textContent = f === 1 ? 'Grundrezept: ' + r.portionen : 'Umgerechnet auf das ' + String(Math.round(f * 100) / 100).replace('.', ',') + '-Fache · Grundrezept: ' + r.portionen;
      $('#zutaten-box', ziel).innerHTML = zutatenHtml(r, f);
      $$('[data-p]', ziel).forEach(function (b) { b.disabled = (+b.dataset.p < 0 && pos === 0) || (+b.dataset.p > 0 && pos === werte.length - 1); });
    }
    $$('[data-p]', ziel).forEach(function (b) { b.addEventListener('click', function () { pos = Math.max(0, Math.min(werte.length - 1, pos + (+b.dataset.p))); zeichne(); }); });
    $('#schritt-start', ziel).addEventListener('click', function () { schrittModus(r, werte[pos] / p.n); });
    zeichne();
  }

  // ---------- Schritt-für-Schritt: große Schritte, Bildschirm bleibt an (Wake Lock, wo vorhanden) ----------
  var sm = null;
  function wachHalten() {
    if (!sm) return;
    var info = $('#sm-wach', sm.box);
    if (!('wakeLock' in navigator)) { info.textContent = 'Hinweis: Dieser Browser kann den Bildschirm nicht wachhalten – bitte ab und zu antippen.'; return; }
    navigator.wakeLock.request('screen').then(function (l) {
      if (!sm) { l.release().catch(function () {}); return; }
      sm.lock = l; info.textContent = 'Der Bildschirm bleibt an, solange die Schritte offen sind.'; info.classList.add('an');
      l.addEventListener('release', function () { if (sm && sm.lock === l) { sm.lock = null; info.classList.remove('an'); } });
    }).catch(function () { info.textContent = 'Der Bildschirm konnte nicht wachgehalten werden (z. B. im Stromsparmodus) – bitte ab und zu antippen.'; info.classList.remove('an'); });
  }
  function schrittModus(r, f) {
    schrittEnde();
    var n = (r.schritte || []).length; if (!n) return;
    var box = document.createElement('div');
    box.className = 'schritt-modus'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Schritt für Schritt: ' + r.name);
    box.innerHTML = '<div class="sm-oben"><button class="rund-knopf" type="button" data-sm="zu" aria-label="Schließen">' + ico('i-zu') + '</button>' +
      '<div class="sm-titel"><strong>' + esc(r.name) + '</strong><span id="sm-zahl"></span></div>' +
      '<button class="rund-knopf" type="button" data-sm="zutaten" aria-label="Zutaten zeigen" aria-expanded="false">' + ico('b-liste') + '</button></div>' +
      '<div class="sm-balken"><i id="sm-balken"></i></div>' +
      '<div class="sm-zutaten" id="sm-zutaten" hidden><div class="abschnitt-titel" style="margin-top:0">Zutaten</div>' + zutatenHtml(r, f) + '</div>' +
      '<div class="sm-buehne" id="sm-buehne"></div>' +
      '<p class="sm-wach" id="sm-wach">…</p>' +
      '<div class="sm-unten"><button class="knopf leise" type="button" data-sm="zurueck">' + ico('i-zurueck') + '<span>Zurück</span></button><button class="knopf" type="button" data-sm="weiter"><span>Weiter</span>' + ico('i-pfeil') + '</button></div>';
    document.body.appendChild(box);
    document.body.classList.add('sm-offen');
    sm = { box: box, r: r, i: 0, lock: null };
    function zeige(i, richtung) {
      sm.i = i;
      var b = $('#sm-buehne', box);
      var neu = document.createElement('div');
      neu.className = 'sm-schritt' + (richtung && !ruhig() ? (richtung > 0 ? ' von-rechts' : ' von-links') : '');
      neu.innerHTML = '<span class="sm-nr">' + (i + 1) + '</span><p>' + esc(r.schritte[i]) + '</p>';
      b.innerHTML = ''; b.appendChild(neu);
      $('#sm-zahl', box).textContent = 'Schritt ' + (i + 1) + ' von ' + n;
      $('#sm-balken', box).style.transform = 'scaleX(' + ((i + 1) / n).toFixed(3) + ')';
      $('[data-sm="zurueck"]', box).disabled = i === 0;
      $('[data-sm="weiter"] span', box).textContent = i === n - 1 ? 'Fertig' : 'Weiter';
    }
    function weiter(d) {
      var z = sm.i + d;
      if (z >= n) { schrittEnde(); hinweis('Fertig – guten Appetit!'); return; }
      if (z < 0) return;
      zeige(z, d);
    }
    box.addEventListener('click', function (e) {
      var k = e.target.closest('[data-sm]'); if (!k) return;
      var was = k.dataset.sm;
      if (was === 'zu') schrittEnde();
      else if (was === 'weiter') weiter(1);
      else if (was === 'zurueck') weiter(-1);
      else if (was === 'zutaten') { var z = $('#sm-zutaten', box); z.hidden = !z.hidden; k.setAttribute('aria-expanded', String(!z.hidden)); }
    });
    // Wischen: links = weiter, rechts = zurück
    var x0 = null, y0 = 0;
    var buehne = $('#sm-buehne', box);
    buehne.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    buehne.addEventListener('pointerup', function (e) {
      if (x0 == null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) weiter(dx < 0 ? 1 : -1);
    });
    sm.taste = function (e) { if (e.key === 'ArrowRight') weiter(1); else if (e.key === 'ArrowLeft') weiter(-1); else if (e.key === 'Escape') schrittEnde(); };
    document.addEventListener('keydown', sm.taste);
    zeige(0, 0);
    wachHalten();
    setTimeout(function () { var w = $('[data-sm="weiter"]', box); if (w) w.focus({ preventScroll: true }); }, 40);
  }
  function schrittEnde() {
    if (!sm) return;
    var s = sm; sm = null;
    if (s.lock) s.lock.release().catch(function () {});
    document.removeEventListener('keydown', s.taste);
    s.box.remove();
    document.body.classList.remove('sm-offen');
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && sm && !sm.lock) wachHalten(); });
