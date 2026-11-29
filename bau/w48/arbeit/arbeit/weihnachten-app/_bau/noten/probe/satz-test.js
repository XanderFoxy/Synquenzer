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
      if (akt.takte.length && akt.summe + t.w > akt.verf) { akt = { takte: [], summe: 0, verf: rechts - links - kopfB }; zeilen.push(akt); }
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
  window.SATZ_LESEN = lesen; window.SATZ_SETZEN = setzen;
  window.SATZ_TEST = function (dateien, breite) {
    return Promise.all(dateien.map(function (d) { return fetch('../../../daten/noten/' + d).then(function (r) { return r.text(); }); })).then(function (xs) {
      return xs.map(function (x, i) {
        var st = lesen(x), s = setzen(st, breite);
        return '<h3>' + dateien[i] + ' – Tempo ' + st.tempo + ', ' + st.takte.length + ' Takte</h3><div class="blatt-nb">' + s.svg + '</div>';
      }).join('');
    });
  };
})();
