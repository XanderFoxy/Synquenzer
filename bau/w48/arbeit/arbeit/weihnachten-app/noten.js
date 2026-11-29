/* Weihnachtszeit – Klaviernoten: freie Lieder mit eigenem Klaviersatz (Notenbild + Wiedergabe) und die Originale geschützter Lieder (nur verlinkt).
   Lädt erst, wenn „Lieder → Klaviernoten“ geöffnet wird (bereiche.js → notenLaden). Ohne Bibliothek: Notensatz als eigenes SVG, Klang mit Web Audio.
   Gebaut aus _bau/noten/teile/*.js mit _bau/noten/bauen.sh – dort bearbeiten. */
(function () {
  'use strict';
  var W = window.WZ;
  var $ = W.$, $$ = W.$$, esc = W.esc, ico = W.ico;
  function liste(items, f) { return (items || []).map(f).join(''); }
  function n3(x) { return Math.round(x * 10) / 10; }

  // =====================================================================
  // NOTENSATZ: MusicXML lesen und als SVG setzen
  // (für einfache Klaviersätze: zwei Systeme, Akkorde, zwei Stimmen, Balken, Haltebögen, Liedtext)
  // =====================================================================
  var STUFE_NR = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  var HALB = [0, 2, 4, 5, 7, 9, 11];
  var KREUZ_FOLGE = [3, 0, 4, 1, 5, 2, 6]; // F C G D A E H
  var B_FOLGE = [6, 2, 5, 1, 4, 0, 3];     // H E A D G C F
  var TYP_STUFE = { eighth: 1, '16th': 2, '32nd': 3 };
  function kinder(el, name) { var r = []; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (!name || c.tagName === name) r.push(c); return r; }
  function kind(el, name) { for (var c = el && el.firstElementChild; c; c = c.nextElementSibling) if (c.tagName === name) return c; return null; }
  function wert(el, name, std) { var k = kind(el, name); return k ? k.textContent.trim() : std; }
  function typAus(d) { return d >= 4 ? 'whole' : d >= 2 ? 'half' : d >= 1 ? 'quarter' : d >= 0.5 ? 'eighth' : '16th'; }

  function lesen(xml) {
    var doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Error('Notendatei unlesbar');
    var teil = doc.getElementsByTagName('part')[0];
    if (!teil) throw new Error('Notendatei ohne Stimme');
    var st = { takte: [], tempo: 0, systeme: 1, schluessel: { 1: 'G', 2: 'F' }, text: false, quelle: '', satz: '' };
    Array.prototype.forEach.call(doc.getElementsByTagName('miscellaneous-field'), function (f) { if (f.getAttribute('name') === 'melodie-quelle') st.quelle = f.textContent.trim(); });
    Array.prototype.forEach.call(doc.getElementsByTagName('creator'), function (c) { if (c.getAttribute('type') === 'arranger') st.satz = c.textContent.trim(); });
    var div = 1, fifths = 0, beats = 4, beatType = 4, zeit = 0;
    kinder(teil, 'measure').forEach(function (m, mi) {
      var takt = { nr: m.getAttribute('number') || String(mi + 1), start: zeit, noten: [], fifths: fifths, beats: beats, beatType: beatType };
      var pos = 0, max = 0, letzter = 0;
      kinder(m).forEach(function (el) {
        var t = el.tagName;
        if (t === 'attributes') {
          div = +wert(el, 'divisions', div) || div;
          var k = kind(el, 'key'); if (k) fifths = +wert(k, 'fifths', 0) || 0;
          var z = kind(el, 'time'); if (z) { beats = +wert(z, 'beats', 4) || 4; beatType = +wert(z, 'beat-type', 4) || 4; }
          var s = kind(el, 'staves'); if (s) st.systeme = Math.min(2, +s.textContent || 1);
          kinder(el, 'clef').forEach(function (c) { st.schluessel[c.getAttribute('number') || '1'] = wert(c, 'sign', 'G'); });
          takt.fifths = fifths; takt.beats = beats; takt.beatType = beatType;
        } else if (t === 'direction' || t === 'sound') {
          var so = t === 'sound' ? el : el.getElementsByTagName('sound')[0];
          if (so && so.getAttribute('tempo') && !st.tempo) st.tempo = +so.getAttribute('tempo');
        } else if (t === 'backup') pos -= +wert(el, 'duration', 0);
        else if (t === 'forward') { pos += +wert(el, 'duration', 0); max = Math.max(max, pos); }
        else if (t === 'note') {
          if (kind(el, 'grace')) return;
          var akk = !!kind(el, 'chord'), dauer = +wert(el, 'duration', 0);
          var n = { start: (akk ? letzter : pos) / div, dauer: dauer / div, typ: wert(el, 'type', ''), punkte: kinder(el, 'dot').length,
            pause: !!kind(el, 'rest'), sys: Math.min(2, +wert(el, 'staff', 1) || 1), stimme: wert(el, 'voice', '1'), akkord: akk };
          var p = kind(el, 'pitch');
          if (p) {
            var s2 = STUFE_NR[wert(p, 'step', 'C')] || 0, o = +wert(p, 'octave', 4), a = +wert(p, 'alter', 0) || 0;
            n.stufe = s2; n.d = o * 7 + s2; n.alter = a; n.midi = 12 * (o + 1) + HALB[s2] + a;
          } else if (!n.pause) return;
          kinder(el, 'tie').forEach(function (b) { if (b.getAttribute('type') === 'start') n.bogenAn = true; else n.bogenAus = true; });
          var ly = kind(el, 'lyric');
          if (ly) { var tx = wert(ly, 'text', ''); if (tx && tx !== '_') { n.text = tx; n.silbe = wert(ly, 'syllabic', 'single'); st.text = true; } }
          if (!n.typ) n.typ = typAus(n.dauer);
          takt.noten.push(n);
          if (!akk) { letzter = pos; pos += dauer; max = Math.max(max, pos); }
        }
      });
      takt.laenge = max / div || takt.beats * 4 / takt.beatType;
      zeit += takt.laenge;
      st.takte.push(takt);
    });
    st.ende = zeit;
    if (!st.tempo) st.tempo = 96;
    return st;
  }

  // ---------- Glyphen (eigene Zeichnungen) ----------
  function violin(x, y) {
    return '<g transform="translate(' + n3(x) + ' ' + n3(y) + ')"><path class="nb-strich" stroke-width="1.9" d="M6 42.5C5.4 46.6 12.6 47 12.4 41L10.1 -2C9.7 -8.3 15.2 -12 15.7 -5.8C16.3 1.2 4.1 7.8 3.6 19.6C3.2 29 13.6 32.6 16.6 26C19.1 20.2 13 14.6 9.5 17.6C6.6 20.4 8.5 25.6 12 25.8"/><circle cx="6.2" cy="42.2" r="2.6"/></g>';
  }
  function bass(x, y) {
    return '<g transform="translate(' + n3(x) + ' ' + n3(y) + ')"><circle cx="4" cy="8" r="3.1"/><path class="nb-strich" stroke-width="2.3" d="M2.6 6.5C3.6 0.6 16.2 -0.8 17.2 8C17.8 16.2 10.2 23.2 1.6 28"/><circle cx="22" cy="4" r="1.6"/><circle cx="22" cy="12" r="1.6"/></g>';
  }
  function vorzeichen(art, x, y) {
    if (art === 1) return '<path class="nb-strich" stroke-width="1.1" d="M' + n3(x - 1.6) + ' ' + n3(y - 8) + 'v15.5M' + n3(x + 1.6) + ' ' + n3(y - 7.5) + 'v15.5"/><path class="nb-strich" stroke-width="2.3" stroke-linecap="butt" d="M' + n3(x - 4) + ' ' + n3(y - 1.4) + 'l8 -2.6M' + n3(x - 4) + ' ' + n3(y + 4.2) + 'l8 -2.6"/>';
    if (art === -1) return '<path class="nb-strich" stroke-width="1.4" d="M' + n3(x - 2.4) + ' ' + n3(y - 11) + 'V' + n3(y + 3.6) + 'C' + n3(x + 1.4) + ' ' + n3(y + 1.6) + ' ' + n3(x + 4.6) + ' ' + n3(y - 1) + ' ' + n3(x + 3.2) + ' ' + n3(y - 3.4) + 'C' + n3(x + 2) + ' ' + n3(y - 5.2) + ' ' + n3(x - 0.6) + ' ' + n3(y - 4.2) + ' ' + n3(x - 2.4) + ' ' + n3(y - 2)  + '"/>';
    return '<path class="nb-strich" stroke-width="1.1" d="M' + n3(x - 2) + ' ' + n3(y - 9) + 'V' + n3(y + 3.6) + 'M' + n3(x + 2) + ' ' + n3(y - 3.6) + 'V' + n3(y + 9) + '"/><path class="nb-strich" stroke-width="2.1" stroke-linecap="butt" d="M' + n3(x - 2) + ' ' + n3(y - 1.4) + 'L' + n3(x + 2) + ' ' + n3(y - 3.4) + 'M' + n3(x - 2) + ' ' + n3(y + 3.4) + 'L' + n3(x + 2) + ' ' + n3(y + 1.4) + '"/>';
  }
  function klammer(x, oben, unten) {
    var h = unten - oben, m = oben + h / 2;
    return '<path d="M' + n3(x) + ' ' + n3(oben) + 'C' + n3(x - 7) + ' ' + n3(oben + h * 0.1) + ' ' + n3(x - 1) + ' ' + n3(m - h * 0.28) + ' ' + n3(x - 8) + ' ' + n3(m) +
      'C' + n3(x - 1) + ' ' + n3(m + h * 0.28) + ' ' + n3(x - 7) + ' ' + n3(unten - h * 0.1) + ' ' + n3(x) + ' ' + n3(unten) +
      'C' + n3(x - 4.4) + ' ' + n3(unten - h * 0.12) + ' ' + n3(x + 1.6) + ' ' + n3(m + h * 0.24) + ' ' + n3(x - 6.4) + ' ' + n3(m) +
      'C' + n3(x + 1.6) + ' ' + n3(m - h * 0.24) + ' ' + n3(x - 4.4) + ' ' + n3(oben + h * 0.12) + ' ' + n3(x) + ' ' + n3(oben) + 'Z"/>';
  }
  function pauseGlyph(typ, x, y0) { // y0 = Oberkante des Systems
    if (typ === 'whole') return '<rect x="' + n3(x - 5.5) + '" y="' + n3(y0 + 8) + '" width="11" height="4.2"/>';
    if (typ === 'half') return '<rect x="' + n3(x - 5.5) + '" y="' + n3(y0 + 11.8) + '" width="11" height="4.2"/>';
    if (typ === 'quarter') return '<path class="nb-strich" stroke-width="2.2" d="M' + n3(x - 2.2) + ' ' + n3(y0 + 6) + 'l4.6 5.6l-4 4.4l4.6 5.6c-3.2 -1.2 -6.2 0.2 -2.8 4.6"/>';
    var r = '<circle cx="' + n3(x - 1.6) + '" cy="' + n3(y0 + 12.6) + '" r="2"/><path class="nb-strich" stroke-width="1.3" d="M' + n3(x - 1.6) + ' ' + n3(y0 + 14.2) + 'q3 0.8 5.2 -2.4l-4.4 ' + (typ === 'eighth' ? '12' : '17') + '"/>';
    if (typ !== 'eighth') r += '<circle cx="' + n3(x - 3.4) + '" cy="' + n3(y0 + 18.4) + '" r="2"/><path class="nb-strich" stroke-width="1.3" d="M' + n3(x - 3.4) + ' ' + n3(y0 + 20) + 'q3 0.8 4.2 -2"/>';
    return r;
  }
  function fahne(x, y, hoch, anzahl) {
    var r = '';
    for (var i = 0; i < anzahl; i++) {
      var yy = y + (hoch ? 1 : -1) * i * 6.5, s = hoch ? 1 : -1;
      r += '<path d="M' + n3(x) + ' ' + n3(yy) + 'c0.5 ' + n3(s * 4.6) + ' 3 ' + n3(s * 7) + ' 6 ' + n3(s * 9.5) + 'c3 ' + n3(s * 2.6) + ' 3 ' + n3(s * 6.6) + ' 1.4 ' + n3(s * 9.6) +
        'c1 ' + n3(s * -4) + ' -0.6 ' + n3(s * -6.4) + ' -4 ' + n3(s * -8.4) + 'c-1.6 ' + n3(s * -1) + ' -3 ' + n3(s * -2) + ' -3.4 ' + n3(s * -3.4) + 'z"/>';
    }
    return r;
  }

  // ---------- Satz: Takte in Zeilen verteilen und zeichnen ----------
  function setzen(st, breite) {
    var ZW = 8, HS = 4; // Linienabstand, halber Abstand
    var zwei = st.systeme > 1;
    var UNTEN = { 1: st.schluessel[1] === 'F' ? 18 : 30, 2: st.schluessel[2] === 'G' ? 30 : 18 };
    var MITTE = { 1: UNTEN[1] + 4, 2: UNTEN[2] + 4 };
    function yRel(s, d) { return 32 - (d - UNTEN[s]) * HS; }
    var alle = []; // alle Ereignisse in Reihenfolge
    // 1) Ereignisse (Akkorde zusammengefasst), Vorzeichen, Stimmen
    st.takte.forEach(function (t, ti) {
      var ev = [], schl = {};
      t.noten.forEach(function (n) {
        var k = n.sys + '|' + n.stimme + '|' + n.start, e = schl[k];
        if (!e) {
          e = schl[k] = { takt: ti, sys: n.sys, stimme: n.stimme, start: n.start, dauer: n.dauer, typ: n.typ, punkte: n.punkte, pause: n.pause, noten: [], text: n.text, silbe: n.silbe };
          ev.push(e);
        }
        if (!n.pause) e.noten.push(n);
        if (n.text && !e.text) { e.text = n.text; e.silbe = n.silbe; }
      });
      ev.forEach(function (e) { e.noten.sort(function (a, b) { return a.d - b.d; }); });
      // Vorzeichen je System: Tonart + Versetzungen im Takt
      var tonart = {};
      for (var i = 0; i < Math.min(7, Math.abs(t.fifths)); i++) tonart[(t.fifths > 0 ? KREUZ_FOLGE : B_FOLGE)[i]] = t.fifths > 0 ? 1 : -1;
      [1, 2].forEach(function (s) {
        var merk = {};
        ev.filter(function (e) { return e.sys === s; }).sort(function (a, b) { return a.start - b.start; }).forEach(function (e) {
          e.noten.forEach(function (n) {
            var soll = n.d in merk ? merk[n.d] : (tonart[n.stufe] || 0);
            if (n.bogenAus) { merk[n.d] = n.alter; return; }
            if (n.alter !== soll) { n.akz = n.alter > 0 ? 1 : n.alter < 0 ? -1 : 0; n.mitAkz = true; }
            merk[n.d] = n.alter;
          });
        });
        // Stimmen dieses Systems im Takt: mehr als eine → erste hoch, andere runter
        var st2 = []; ev.forEach(function (e) { if (e.sys === s && st2.indexOf(e.stimme) < 0) st2.push(e.stimme); });
        st2.sort();
        ev.forEach(function (e) { if (e.sys === s) e.rang = st2.length > 1 ? (e.stimme === st2[0] ? 1 : -1) : 0; });
      });
      // Ganztaktpausen
      ev.forEach(function (e) {
        if (e.pause && e.dauer >= t.laenge - 0.01) e.ganzTakt = true;
      });
      t.ev = ev.sort(function (a, b) { return a.start - b.start || a.sys - b.sys; });
      alle = alle.concat(t.ev);
    });
    // 2) Balkengruppen und Halsrichtung
    st.takte.forEach(function (t) {
      var einheit = (t.beatType === 8 && t.beats % 3 === 0) ? 1.5 : (t.beatType === 8 ? 0.5 : 1);
      var gruppen = {};
      t.ev.forEach(function (e) {
        if (e.pause || !TYP_STUFE[e.typ]) { delete gruppen[e.sys + '|' + e.stimme]; return; }
        var k = e.sys + '|' + e.stimme, schlag = Math.floor((e.start + 0.001) / einheit), g = gruppen[k];
        if (g && g.schlag === schlag) { g.ev.push(e); e.gruppe = g; }
        else { g = gruppen[k] = { schlag: schlag, ev: [e] }; e.gruppe = g; }
      });
      t.ev.forEach(function (e) {
        if (e.gruppe && e.gruppe.ev.length < 2) e.gruppe = null;
        if (e.pause || !e.noten.length) return;
        if (e.rang) { e.hoch = e.rang > 0; return; }
        if (e.gruppe) {
          if (e.gruppe.hoch == null) {
            var summe = 0, z = 0;
            e.gruppe.ev.forEach(function (x) { x.noten.forEach(function (n) { summe += n.d - MITTE[x.sys]; z++; }); });
            e.gruppe.hoch = e.gruppe.ev[0].rang ? e.gruppe.ev[0].rang > 0 : summe / z < 0;
          }
          e.hoch = e.gruppe.hoch; return;
        }
        var lo = e.noten[0].d - MITTE[e.sys], hi = e.noten[e.noten.length - 1].d - MITTE[e.sys];
        e.hoch = (hi + lo) < 0;
      });
      // Sekunden im Akkord: Notenkopf zur Seite
      t.ev.forEach(function (e) {
        var ns = e.hoch ? e.noten : e.noten.slice().reverse(), vor = null;
        ns.forEach(function (n) { n.seite = 0; if (vor && Math.abs(n.d - vor.d) === 1 && !vor.seite) n.seite = e.hoch ? 1 : -1; vor = n; });
      });
    });
    // 3) Spalten je Takt und natürliche Breiten
    function textBreite(s) { return s ? String(s).length * 6.4 + 2 : 0; }
    var eng = breite < 520;
    var vorSpalte = null, rechtsFrei = -1e9, vorBinde = false, x = 0, spalten = [];
    st.takte.forEach(function (t) {
      var starts = [];
      t.ev.forEach(function (e) { if (!e.ganzTakt && starts.indexOf(e.start) < 0) starts.push(e.start); });
      starts.sort(function (a, b) { return a - b; });
      t.spalten = starts.map(function (s, i) {
        var luecke = (i < starts.length - 1 ? starts[i + 1] : t.laenge) - s;
        var sp = { start: s, takt: t, ev: t.ev.filter(function (e) { return e.start === s && !e.ganzTakt; }) };
        sp.akz = sp.ev.some(function (e) { return e.noten.some(function (n) { return n.mitAkz; }); });
        sp.punkt = sp.ev.some(function (e) { return e.punkte > 0; });
        sp.seite = sp.ev.some(function (e) { return e.noten.some(function (n) { return n.seite; }); });
        sp.w = (eng ? 9 + 16 * Math.sqrt(Math.max(0.25, luecke)) : 12 + 20 * Math.sqrt(Math.max(0.25, luecke))) + (sp.akz ? 9 : 0) + (sp.punkt ? 4 : 0) + (sp.seite ? 8 : 0);
        var mitText = sp.ev.filter(function (e) { return e.sys === 1 && e.text; })[0];
        sp.text = mitText ? mitText.text : ''; sp.silbe = mitText ? mitText.silbe : '';
        sp.tw = textBreite(sp.text);
        return sp;
      });
      x += 12;
      t.spalten.forEach(function (sp) {
        var kx = x + (sp.akz ? 9 : 0) + 5;
        if (sp.tw) {
          var links = kx - sp.tw / 2, noetig = rechtsFrei + (vorBinde ? 13 : 6);
          if (links < noetig && vorSpalte) { var plus = noetig - links; vorSpalte.w += plus; x += plus; kx += plus; }
          rechtsFrei = kx + sp.tw / 2; vorBinde = sp.silbe === 'begin' || sp.silbe === 'middle';
        }
        x += sp.w; vorSpalte = sp; spalten.push(sp);
      });
      x += 6;
    });
    st.takte.forEach(function (t) {
      t.w = 18 + t.spalten.reduce(function (a, s) { return a + s.w; }, 0);
      if (!t.spalten.length) t.w = Math.max(t.w, 56);
    });
    // 4) Zeilen bilden
    var links = zwei ? 16 : 6, rechts = breite - 3;
    var fifths0 = st.takte.length ? st.takte[0].fifths : 0;
    var kopfB = 31 + Math.abs(fifths0) * 7.2 + (fifths0 ? 6 : 0);
    var zeilen = [], akt = null, i;
    for (i = 0; i < st.takte.length; i++) {
      var t = st.takte[i];
      var verf = rechts - links - kopfB - (zeilen.length === 0 && !akt ? 24 : 0);
      if (!akt) { akt = { takte: [], summe: 0, verf: verf }; zeilen.push(akt); }
      if (akt.takte.length && akt.summe + t.w > akt.verf * 1.1) { akt = { takte: [], summe: 0, verf: rechts - links - kopfB }; zeilen.push(akt); }
      akt.takte.push(t); akt.summe += t.w;
    }
    // 5) Lage: x je Spalte, y je Zeile
    var svg = '', y = 4, sysInfo = [], spaltenAus = [], taktAus = [], boegen = [];
    function halsEnde(e, s0) { // Halsende ohne Balken (relativ zum System)
      var ys = e.noten.map(function (n) { return yRel(e.sys, n.d); });
      var oben = Math.min.apply(null, ys), unten = Math.max.apply(null, ys);
      var mitte = 16;
      return e.hoch ? Math.min(oben - 28, mitte + (s0 || 0)) : Math.max(unten + 28, mitte);
    }
    zeilen.forEach(function (z, zi) {
      var f = z.takte.length ? Math.max(0.6, z.verf / z.summe) : 1;
      if (zi === zeilen.length - 1) f = Math.min(f, z.summe / z.verf > 0.72 ? f : 1.25);
      var x0 = links + kopfB + (zi === 0 ? 24 : 0), xx = x0;
      z.takte.forEach(function (t) {
        t.x0 = xx; t.x1 = xx + t.w * f;
        var cx = xx + 12 * f;
        t.spalten.forEach(function (sp) { sp.x = cx; sp.kx = cx + (sp.akz ? 9 : 0) + 5; cx += sp.w * f; });
        t.ev.forEach(function (e) {
          if (e.ganzTakt) { e.kx = (t.x0 + t.x1) / 2; return; }
          var sp = t.spalten.filter(function (s) { return s.start === e.start; })[0];
          e.kx = sp.kx;
        });
        xx = t.x1;
      });
      z.x1 = xx;
      // Spalten für Cursor und Antippen
      z.takte.forEach(function (t) {
        if (!t.spalten.length) spaltenAus.push({ t: t.start, x: (t.x0 + t.x1) / 2, zeile: zi });
        t.spalten.forEach(function (sp) { sp.i = spaltenAus.length; spaltenAus.push({ t: t.start + sp.start, x: sp.kx, zeile: zi }); });
      });
      // senkrechte Ausdehnung je System (relativ zur Oberkante)
      var aus = { 1: [0, 32], 2: [0, 32] };
      z.takte.forEach(function (t) {
        t.ev.forEach(function (e) {
          if (!e.noten.length) return;
          var ys = e.noten.map(function (n) { return yRel(e.sys, n.d); });
          var a = aus[e.sys];
          a[0] = Math.min(a[0], Math.min.apply(null, ys) - 5); a[1] = Math.max(a[1], Math.max.apply(null, ys) + 5);
          if (e.typ !== 'whole') { var h = halsEnde(e) + (e.hoch ? -4 : 4) * (TYP_STUFE[e.typ] || 0); a[0] = Math.min(a[0], h - 2); a[1] = Math.max(a[1], h + 2); }
        });
      });
      var oben1 = y + Math.max(16, -aus[1][0] + 6);
      var unter1 = oben1 + Math.max(aus[1][1], 34);
      var textY = st.text ? unter1 + 13 : 0;
      var oben2 = zwei ? (st.text ? textY + 8 : unter1 + 10) + Math.max(8, -aus[2][0] + 2) : 0;
      var ende = zwei ? oben2 + Math.max(aus[2][1], 34) + 8 : unter1 + (st.text ? 22 : 8);
      var OB = { 1: oben1, 2: oben2 };
      var sysUnten = zwei ? oben2 + 32 : oben1 + 32;
      sysInfo.push({ y: y, h: ende - y, oben: oben1, unten: sysUnten, x0: x0, x1: z.x1 });
      // Linien
      [1, 2].forEach(function (s) {
        if (s === 2 && !zwei) return;
        var o = OB[s], d = '';
        for (var k = 0; k < 5; k++) d += 'M' + links + ' ' + n3(o + k * ZW) + 'H' + n3(z.x1);
        svg += '<path class="nb-linie" d="' + d + '"/>';
        svg += (st.schluessel[s] === 'F' ? bass(links + 4, o) : violin(links + 3, o));
        // Tonart
        var fx = links + 31;
        for (var k2 = 0; k2 < Math.min(7, Math.abs(fifths0)); k2++) {
          var stufe = (fifths0 > 0 ? KREUZ_FOLGE : B_FOLGE)[k2];
          // Lage der Vorzeichen: Violin Kreuz F5 C5 G5 D5 A4 E5 H4 / B H4 E5 A4 D5 G4 C5 F4; Bass zwei Oktaven tiefer
          var dK = fifths0 > 0 ? [38, 35, 39, 36, 33, 37, 34][k2] : [34, 37, 33, 36, 32, 35, 31][k2];
          if (st.schluessel[s] === 'F') dK -= 14;
          svg += vorzeichen(fifths0 > 0 ? 1 : -1, fx + 3 + k2 * 7.2, o + yRel(s, dK));
          void stufe;
        }
        if (zi === 0) {
          var tx = links + kopfB + 9, t0 = st.takte[0];
          svg += '<text class="nb-takt" x="' + n3(tx) + '" y="' + n3(o + 15) + '">' + t0.beats + '</text><text class="nb-takt" x="' + n3(tx) + '" y="' + n3(o + 31) + '">' + t0.beatType + '</text>';
        }
      });
      // Klammer und Anfangsstrich
      if (zwei) svg += klammer(links - 3, oben1, oben2 + 32) + '<path class="nb-takt-strich" d="M' + links + ' ' + oben1 + 'V' + (oben2 + 32) + '"/>';
      if (zi > 0) svg += '<text class="nb-nr" x="' + (links + 1) + '" y="' + n3(oben1 - 9) + '">' + esc(z.takte[0].nr) + '</text>';
      // Taktstriche
      z.takte.forEach(function (t, ti) {
        var letzter = t === st.takte[st.takte.length - 1];
        var oS = oben1, uS = zwei ? oben2 + 32 : oben1 + 32;
        if (letzter) svg += '<path class="nb-takt-strich" d="M' + n3(t.x1 - 6) + ' ' + oS + 'V' + uS + '"/><rect x="' + n3(t.x1 - 3.5) + '" y="' + oS + '" width="3.5" height="' + (uS - oS) + '"/>';
        else svg += '<path class="nb-takt-strich" d="M' + n3(t.x1) + ' ' + oS + 'V' + uS + '"/>';
        taktAus.push({ nr: t.nr, start: t.start, zeile: zi, x0: t.x0, x1: t.x1 });
        void ti;
      });
      // Noten
      z.takte.forEach(function (t) {
        // Balken zuerst berechnen
        t.ev.forEach(function (e) {
          var g = e.gruppe;
          if (!g || g.fertig) return;
          g.fertig = true;
          var o = OB[e.sys], hoch = g.hoch;
          var pts = g.ev.map(function (x) {
            var ys = x.noten.map(function (n) { return yRel(x.sys, n.d); });
            return { x: x.kx + (hoch ? 4.6 : -4.6), ende: hoch ? Math.min.apply(null, ys) : Math.max.apply(null, ys) };
          });
          var a = pts[0], b = pts[pts.length - 1], laenge = 28;
          var ya = a.ende + (hoch ? -laenge : laenge), yb = b.ende + (hoch ? -laenge : laenge);
          var dy = Math.max(-6, Math.min(6, yb - ya)), dx = (b.x - a.x) || 1;
          var bei = function (xq) { return ya + dy * (xq - a.x) / dx; };
          var schub = 0;
          pts.forEach(function (p) { var v = hoch ? bei(p.x) - (p.ende - 24) : (p.ende + 24) - bei(p.x); if (v > schub) schub = v; });
          if (hoch) ya -= schub; else ya += schub;
          g.bei = function (xq) { return o + ya + dy * (xq - a.x) / dx; };
          var dick = 4, s = hoch ? 1 : -1;
          var lage = function (x1, x2, ebene) {
            var y1 = g.bei(x1) + s * ebene * 6.5, y2 = g.bei(x2) + s * ebene * 6.5;
            return '<path d="M' + n3(x1) + ' ' + n3(y1) + 'L' + n3(x2) + ' ' + n3(y2) + 'L' + n3(x2) + ' ' + n3(y2 + s * dick) + 'L' + n3(x1) + ' ' + n3(y1 + s * dick) + 'Z"/>';
          };
          svg += lage(a.x - (hoch ? 0.6 : 0), b.x + (hoch ? 0 : 0.6), 0);
          // zweite (und dritte) Balkenebene
          for (var ebene = 2; ebene <= 3; ebene++) {
            g.ev.forEach(function (x, i) {
              if ((TYP_STUFE[x.typ] || 0) < ebene) return;
              var nach = g.ev[i + 1], vor = g.ev[i - 1];
              if (nach && (TYP_STUFE[nach.typ] || 0) >= ebene) svg += lage(pts[i].x, pts[i + 1].x, ebene - 1);
              else if (!(vor && (TYP_STUFE[vor.typ] || 0) >= ebene)) svg += vor ? lage(pts[i].x - 8, pts[i].x, ebene - 1) : lage(pts[i].x, pts[i].x + 8, ebene - 1);
            });
          }
        });
        t.ev.forEach(function (e) {
          var o = OB[e.sys], kx = e.kx;
          if (e.pause) {
            var dy = e.rang > 0 ? -8 : e.rang < 0 ? 8 : 0;
            svg += pauseGlyph(e.ganzTakt ? 'whole' : e.typ, kx, o + dy);
            if (e.punkte && !e.ganzTakt) svg += '<circle cx="' + n3(kx + 8) + '" cy="' + n3(o + 13 + dy) + '" r="1.6"/>';
            return;
          }
          var hoch = e.hoch, ys = e.noten.map(function (n) { return o + yRel(e.sys, n.d); });
          var spI = e.spalte = spaltenIndex(t, e.start);
          // Hilfslinien
          var kmin = e.noten[0].d - UNTEN[e.sys], kmax = e.noten[e.noten.length - 1].d - UNTEN[e.sys], hl = '';
          var breitL = e.noten.some(function (n) { return n.seite < 0; }) ? 16 : 7.5, breitR = e.noten.some(function (n) { return n.seite > 0; }) ? 16 : 7.5;
          for (var L = -2; L >= kmin; L -= 2) hl += 'M' + n3(kx - breitL) + ' ' + n3(o + 32 - L * HS) + 'H' + n3(kx + breitR);
          for (L = 10; L <= kmax; L += 2) hl += 'M' + n3(kx - breitL) + ' ' + n3(o + 32 - L * HS) + 'H' + n3(kx + breitR);
          if (hl) svg += '<path class="nb-hilfs" d="' + hl + '"/>';
          // Hals
          if (e.typ !== 'whole') {
            var hx = kx + (hoch ? 4.6 : -4.6);
            var von = hoch ? Math.max.apply(null, ys) : Math.min.apply(null, ys);
            var bis = e.gruppe ? e.gruppe.bei(hx) : o + halsEnde(e);
            svg += '<path class="nb-hals" d="M' + n3(hx) + ' ' + n3(von) + 'V' + n3(bis) + '"/>';
            if (!e.gruppe && TYP_STUFE[e.typ]) svg += fahne(hx, bis, hoch, TYP_STUFE[e.typ]);
          }
          // Köpfe, Vorzeichen, Punkte
          e.noten.forEach(function (n, ni) {
            var ny = ys[ni], nx = kx + n.seite * 9.2;
            var offen = e.typ === 'half' || e.typ === 'whole';
            if (e.typ === 'whole') svg += '<g class="nb-kopf" data-s="' + spI + '"><ellipse cx="' + n3(nx) + '" cy="' + n3(ny) + '" rx="6.2" ry="4"/><ellipse class="nb-loch" cx="' + n3(nx) + '" cy="' + n3(ny) + '" rx="2.7" ry="2.3" transform="rotate(-50 ' + n3(nx) + ' ' + n3(ny) + ')"/></g>';
            else svg += '<g class="nb-kopf" data-s="' + spI + '"><ellipse cx="' + n3(nx) + '" cy="' + n3(ny) + '" rx="5" ry="3.6" transform="rotate(-22 ' + n3(nx) + ' ' + n3(ny) + ')"/>' +
              (offen ? '<ellipse class="nb-loch" cx="' + n3(nx) + '" cy="' + n3(ny) + '" rx="3.6" ry="1.75" transform="rotate(-32 ' + n3(nx) + ' ' + n3(ny) + ')"/>' : '') + '</g>';
            if (n.mitAkz) svg += vorzeichen(n.akz, kx - 11.5 - (n.seite < 0 ? 9 : 0), ny);
            if (e.punkte) {
              var aufLinie = (n.d - UNTEN[e.sys]) % 2 === 0;
              for (var p = 0; p < e.punkte; p++) svg += '<circle cx="' + n3(kx + 9 + (n.seite > 0 ? 9 : 0) + p * 4.5) + '" cy="' + n3(ny - (aufLinie ? 4 : 0)) + '" r="1.6"/>';
            }
            if (n.bogenAn) boegen.push({ e: e, n: n, x: nx, y: ny, zeile: zi });
            if (n.bogenAus) { for (var bI = boegen.length - 1; bI >= 0; bI--) { var bo = boegen[bI]; if (!bo.zu && bo.n.midi === n.midi && bo.e.sys === e.sys && bo.e.stimme === e.stimme) { bo.zu = { x: nx, y: ny, zeile: zi }; break; } } }
          });
        });
        // Liedtext
        if (st.text) t.spalten.forEach(function (sp) {
          if (sp.text) svg += '<text class="nb-silbe" x="' + n3(sp.kx) + '" y="' + n3(textY) + '">' + esc(sp.text) + '</text>';
          sp.textY = textY; sp.zeile = zi;
        });
      });
      y = ende + 14;
    });
    // Trennstriche im Liedtext
    if (st.text) {
      var silben = spalten.filter(function (s) { return s.text; });
      silben.forEach(function (s, i) {
        if (s.silbe !== 'begin' && s.silbe !== 'middle') return;
        var n = silben[i + 1], a = s.kx + s.tw / 2;
        var b = n && n.zeile === s.zeile ? n.kx - n.tw / 2 : a + 10;
        if (b - a < 5) return;
        var m = (a + b) / 2;
        svg += '<path class="nb-trenn" d="M' + n3(m - 2.6) + ' ' + n3(s.textY - 3.6) + 'h5.2"/>';
      });
    }
    // Haltebögen
    boegen.forEach(function (b) {
      if (!b.zu) return;
      var s = b.e.hoch === false ? -1 : 1; // Hals runter → Bogen oben
      if (b.e.typ === 'whole') s = 1;
      function bogen(x1, y1, x2, y2) {
        var m = (x1 + x2) / 2, h = Math.min(9, 4 + (x2 - x1) * 0.08);
        return '<path d="M' + n3(x1) + ' ' + n3(y1) + 'Q' + n3(m) + ' ' + n3((y1 + y2) / 2 + s * (h + 1.6)) + ' ' + n3(x2) + ' ' + n3(y2) + 'Q' + n3(m) + ' ' + n3((y1 + y2) / 2 + s * h) + ' ' + n3(x1) + ' ' + n3(y1) + 'Z"/>';
      }
      var y1 = b.y + s * 5, y2 = b.zu.y + s * 5;
      if (b.zu.zeile === b.zeile) svg += bogen(b.x + 4, y1, b.zu.x - 4, y2);
      else { svg += bogen(b.x + 4, y1, sysInfo[b.zeile].x1 - 2, y1); svg += bogen(sysInfo[b.zu.zeile].x0 - 10, y2, b.zu.x - 4, y2); }
    });
    var hoehe = Math.ceil(y);
    return {
      svg: '<svg class="nb-svg" viewBox="0 0 ' + breite + ' ' + hoehe + '" width="' + breite + '" height="' + hoehe + '" xmlns="http://www.w3.org/2000/svg">' +
        '<rect class="nb-cursor" x="-10" y="0" width="20" height="10" rx="7"/>' + '<g class="nb-tinte">' + svg + '</g></svg>',
      spalten: spaltenAus, zeilen: sysInfo, takte: taktAus, hoehe: hoehe
    };
  }
  function spaltenIndex(t, start) {
    for (var i = 0; i < t.spalten.length; i++) if (t.spalten[i].start === start) return t.spalten[i].i != null ? t.spalten[i].i : 'p' + i;
    return '';
  }

  // =====================================================================
  // WIEDERGABE: einfacher Klavierklang mit Web Audio, plant immer nur 0,3 s voraus
  // (so kann man sofort stoppen, Tempo und Hände wechseln, ab jedem Takt starten)
  // =====================================================================
  var ac = null, ausgang = null, welle = null;
  function audioBereit() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!ac) {
      ac = new Ctx();
      var komp = ac.createDynamicsCompressor();
      komp.threshold.value = -16; komp.knee.value = 12; komp.ratio.value = 4; komp.attack.value = 0.004; komp.release.value = 0.2;
      var filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 3400; filt.Q.value = 0.5;
      ausgang = ac.createGain(); ausgang.gain.value = 0.85;
      ausgang.connect(filt); filt.connect(komp); komp.connect(ac.destination);
      try {
        // Obertöne wie bei einer gezupften/angeschlagenen Saite: Grundton stark, darüber schnell leiser
        welle = ac.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, 0.45, 0.24, 0.14, 0.08, 0.05, 0.03, 0.018]));
      } catch (e) { welle = null; }
    }
    if (ac.state === 'suspended' && ac.resume) ac.resume();
    return ac;
  }
  function ton(midi, zeit, dauer, laut, aktiv) {
    var o = ac.createOscillator(), g = ac.createGain();
    if (welle) o.setPeriodicWave(welle); else o.type = 'triangle';
    o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    var tau = 0.3 + 0.9 * Math.max(0, Math.min(1, (96 - midi) / 50)); // tiefe Töne klingen länger
    var ende = zeit + Math.max(0.12, dauer);
    g.gain.setValueAtTime(0.0001, zeit);
    g.gain.exponentialRampToValueAtTime(laut, zeit + 0.006);
    g.gain.setTargetAtTime(laut * 0.4, zeit + 0.008, 0.09);
    g.gain.setTargetAtTime(0.0001, zeit + 0.12, tau);
    g.gain.setTargetAtTime(0, ende, 0.05);
    o.connect(g); g.connect(ausgang);
    o.start(zeit); o.stop(ende + 0.4);
    aktiv.push({ o: o, g: g, ende: ende + 0.4 });
  }
  // Notenliste (Haltebögen zusammengezogen) für die Wiedergabe
  function spielNoten(st) {
    var flach = [], schl = {};
    st.takte.forEach(function (t) {
      t.noten.forEach(function (n) {
        if (n.pause || n.midi == null) return;
        var x = { t: t.start + n.start, d: n.dauer, midi: n.midi, sys: n.sys, stimme: n.stimme, an: n.bogenAn, aus: n.bogenAus };
        flach.push(x); schl[x.sys + '|' + x.stimme + '|' + x.midi + '|' + Math.round(x.t * 96)] = x;
      });
    });
    var aus = [];
    flach.forEach(function (x) {
      if (x.aus && x.verbraucht) return;
      var d = x.d, y = x, schutz = 0;
      while (y.an && schutz++ < 16) {
        var z = schl[y.sys + '|' + y.stimme + '|' + y.midi + '|' + Math.round((y.t + y.d) * 96)];
        if (!z) break;
        z.verbraucht = true; d += z.d; y = z;
      }
      aus.push({ t: x.t, d: d, midi: x.midi, sys: x.sys });
    });
    return aus.filter(function (x) { return x; }).sort(function (a, b) { return a.t - b.t; });
  }
  function neuerSpieler(st, rueck) {
    var noten = spielNoten(st), aktiv = [], laeuft = false, q0 = 0, t0 = 0, spq = 0.6, i = 0, uhr = 0, bild = 0;
    var sp = { faktor: 1, hand: 'beide' };
    function sekProViertel() { return 60 / (st.tempo * sp.faktor); }
    function planen() {
      var jetzt = ac.currentTime, bis = jetzt + 0.3;
      while (i < noten.length) {
        var n = noten[i], z = t0 + (n.t - q0) * spq;
        if (z > bis) break;
        i++;
        if (z < jetzt - 0.04) continue;
        if ((sp.hand === 'rechts' && n.sys !== 1) || (sp.hand === 'links' && n.sys !== 2)) continue;
        ton(n.midi, Math.max(z, jetzt + 0.005), n.d * spq * 0.96, n.sys === 1 ? 0.26 : 0.13, aktiv);
      }
      if (aktiv.length > 40) aktiv = aktiv.filter(function (v) { return v.ende > jetzt; });
    }
    function schritt() {
      if (!laeuft) return;
      var q = sp.position();
      if (q >= st.ende + 0.15) { sp.stopp(); if (rueck.ende) rueck.ende(); return; }
      if (rueck.zeit) rueck.zeit(Math.max(q, q0));
      bild = requestAnimationFrame(schritt);
    }
    sp.position = function () { return laeuft ? q0 + Math.max(0, ac.currentTime - t0) / spq : q0; };
    sp.laeuft = function () { return laeuft; };
    sp.spielen = function (abQ) {
      if (!audioBereit()) { W.hinweis('Dieser Browser kann keine Töne erzeugen.'); return false; }
      sp.stopp();
      laeuft = true; q0 = Math.max(0, abQ || 0); spq = sekProViertel(); t0 = ac.currentTime + 0.08;
      i = 0; while (i < noten.length && noten[i].t < q0 - 0.001) i++;
      planen(); uhr = setInterval(planen, 40); bild = requestAnimationFrame(schritt);
      return true;
    };
    sp.stopp = function () {
      if (!laeuft) return;
      var q = sp.position();
      laeuft = false; q0 = q;
      clearInterval(uhr); cancelAnimationFrame(bild);
      var jetzt = ac.currentTime;
      aktiv.forEach(function (v) {
        try { v.g.gain.cancelScheduledValues(jetzt); v.g.gain.setTargetAtTime(0, jetzt, 0.03); v.o.stop(jetzt + 0.2); } catch (e) { /* schon zu Ende */ }
      });
      aktiv = [];
    };
    sp.tempo = function (f) { sp.faktor = f; if (laeuft) sp.spielen(sp.position()); };
    return sp;
  }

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
    var f = e[w] || {}, mehr = [];
    if (f.fassung && f.fassung !== f.etikett) mehr.push(['Fassung', f.fassung]);
    if (f.begleitung) mehr.push(['Klaviersatz', f.begleitung]);
    if (f.tonart) mehr.push(['Tonart', f.tonart + (f.takt ? ' · ' + f.takt + '-Takt' : '')]);
    var titel = w === 'original' ? (f.etikett || knopfName(e)) : (f.etikett || 'Heute übliche Fassung');
    return '<div class="bl-info"><div class="bl-info-kopf"><strong>' + esc(titel) + '</strong>' + (f.stufe ? stufePille(f.stufe) : '') + '</div>' +
      (mehr.length ? '<details class="bl-mehr"><summary>Fassung und Klaviersatz</summary><dl class="fakten">' +
        liste(mehr, function (k) { return '<div><dt>' + esc(k[0]) + '</dt><dd>' + esc(k[1]) + '</dd></div>'; }) + '</dl></details>' : '') + '</div>';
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
    if (!A.farbig) A.farbig = {};
    function weg(k) { (A.farbig[k] || []).forEach(function (g) { g.classList.remove('bl-an'); }); delete A.farbig[k]; }
    if (!an || !A.osmd) { Object.keys(A.farbig).forEach(weg); return; }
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

  // ---------- Übergabe an bereiche.js ----------
  window.WZN = { zeige: zeige, stoppe: stoppe, lesen: lesen, setzen: setzen };
})();
