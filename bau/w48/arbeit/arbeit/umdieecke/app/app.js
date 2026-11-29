/* Um die Ecke – das Handbuch der Abkürzungen. Ohne Bibliotheken; Kapitel werden erst beim Öffnen geladen. */
'use strict';
(function () {
  var S = { start: null, km: {}, kap: {}, laden: {}, suche: null, sucheLaden: null, scroll: {}, alt: '', f: { q: '', kap: '', spar: false, fuenf: false, ohne: false }, zeig: 40, kb: {} };
  var main = document.getElementById('inhalt');
  var reiter = document.getElementById('reiter');
  var merkZahl = document.getElementById('merkzahl');
  var MOTIV = window.MOTIV;

  /* ---------- Hilfen ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function zahlDE(n, st) { return n.toLocaleString('de-DE', { minimumFractionDigits: st, maximumFractionDigits: st }); }
  function eur(n) {
    if (n == null) return '';
    if (n === 0) return '0 €';
    if (n < 1) { var ct = n * 100; return zahlDE(ct, ct < 10 && ct % 1 ? 1 : 0) + ' ct'; }
    return zahlDE(n, n % 1 ? 2 : 0) + ' €';
  }
  function min(n) {
    if (n == null) return '';
    if (n >= 120) return zahlDE(n / 60, n % 60 ? 1 : 0) + ' Std';
    return Math.round(n) + ' Min';
  }
  function spar(k) {
    var e = (k.ea != null && k.eb != null && k.ea > k.eb) ? k.ea - k.eb : 0;
    var m = (k.ma != null && k.mb != null && k.ma > k.mb) ? k.ma - k.mb : 0;
    return { e: Math.round(e * 100) / 100, m: Math.round(m) };
  }
  function norm(s) {
    s = String(s || '').toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
    if (s.normalize) s = s.normalize('NFKD').replace(/[̀-ͯ]/g, '');
    return s.replace(/[^a-z0-9 %€]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  // Buchlook: Kapitel-Töne wie Register-Reiter – Signalgelb, Orange, Schwarz im Wechsel; dazu die Kapitelnummer
  var TON = [['#FFC400', '#1A1A1A'], ['#FF7A00', '#1A1A1A'], ['#1A1A1A', '#FFC400']];
  function stil(km) { var t = TON[((km.nr || 1) - 1) % TON.length]; return '--c:' + t[0] + ';--ct:' + t[1]; }
  function nr2(km) { return (km.nr < 10 ? '0' : '') + (km.nr || ''); }
  function schrittBild(t, ic, i, n, titel, extra) { return window.SCHRITTBILD ? window.SCHRITTBILD(t, ic, i, n, titel, extra) : ''; }
  function lade(text) { return '<div class="lade" role="status">' + MOTIV('kompass') + '<p>' + esc(text || 'Wird aufgeschlagen …') + '</p></div>'; }
  function holeJSON(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function kapitel(id) {
    if (S.kap[id]) return Promise.resolve(S.kap[id]);
    if (!S.laden[id]) {
      S.laden[id] = holeJSON('daten/k-' + id + '.json').then(function (d) {
        d.map = {}; d.kn.forEach(function (k) { d.map[k.id] = k; }); S.kap[id] = d; return d;
      }).catch(function (e) { delete S.laden[id]; throw e; });
    }
    return S.laden[id];
  }
  function sucheLaden() {
    if (S.suche) return Promise.resolve(S.suche);
    if (!S.sucheLaden) {
      S.sucheLaden = holeJSON('daten/suche.json').then(function (d) { S.suche = d; return d; })
        .catch(function (e) { S.sucheLaden = null; throw e; });
    }
    return S.sucheLaden;
  }

  function werkzeugLaden() {
    if (S.wz) return Promise.resolve(S.wz);
    if (!S.wzLaden) {
      S.wzLaden = holeJSON('daten/werkzeug.json').then(function (d) {
        // x: [ich brauche, nimm, weil, kapitel, kniff-id, vorsicht, zusatzwörter, kniff-titel]
        d.ffw = d.ff.map(function (x) { return [norm(x[0]).split(' '), norm(x[1]).split(' '), norm(x[2] + ' ' + x[6]).split(' ')]; });
        d.map = {}; d.re.forEach(function (x) { d.map[x[1]] = x; });
        S.wz = d; return d;
      }).catch(function (e) { S.wzLaden = null; throw e; });
    }
    return S.wzLaden;
  }
  function ixLaden() {
    if (S.ix) return Promise.resolve(S.ix);
    return holeJSON('daten/ix.json').then(function (d) {
      var m = {}; Object.keys(d).forEach(function (kap) { d[kap].split(' ').forEach(function (id) { m[id] = kap; }); });
      S.ix = m; return m;
    });
  }

  /* ---------- Teilen (Teilen-Menü des Geräts, sonst Link kopieren) ---------- */
  var toastEl = null, toastZeit = 0;
  function toast(text, dauer) {
    if (!toastEl) {
      toastEl = document.createElement('div'); toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); document.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    toastEl.classList.remove('an'); void toastEl.offsetWidth; toastEl.classList.add('an');
    clearTimeout(toastZeit); toastZeit = setTimeout(function () { toastEl.classList.remove('an'); }, dauer || 2600);
  }
  function kniffURL(id) { return location.href.split('#')[0] + '#' + encodeURIComponent(id); }
  function altKopie(t) {
    try {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length);
      var ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
    } catch (e) { return false; }
  }
  function kopieren(url) {
    var ok = function () { toast('Link kopiert – einfach einfügen und verschicken.'); };
    var nein = function () { toast('Kopieren ging hier nicht. Der Link: ' + url, 8000); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(ok, function () { if (altKopie(url)) ok(); else nein(); });
    else if (altKopie(url)) ok(); else nein();
  }
  function teilen(id, titel) {
    var url = kniffURL(id);
    if (navigator.share) {
      navigator.share({ title: titel, text: '„' + titel + '“ – ein Kniff aus „Um die Ecke“', url: url })
        .catch(function (e) { if (!e || e.name !== 'AbortError') kopieren(url); });
    } else kopieren(url);
  }

  /* ---------- Merkliste (nur auf diesem Gerät) ---------- */
  var MERK = 'ude-merkliste-1';
  function merkHol() { try { var v = JSON.parse(localStorage.getItem(MERK) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function merkSetz(l) { try { localStorage.setItem(MERK, JSON.stringify(l)); } catch (e) { /* privat-Modus: Merkliste gilt nur bis zum Schließen */ S.merkFluechtig = l; } }
  function merkListe() { return S.merkFluechtig || merkHol(); }
  function istGemerkt(id) { return merkListe().some(function (x) { return x[0] === id; }); }
  function merkUmschalten(kap, id, titel) {
    var l = merkListe().filter(function (x) { return x[0] !== id; });
    var an = l.length === merkListe().length;
    if (an) l.unshift([id, kap, titel]);
    merkSetz(l); merkZeig(); return an;
  }
  function merkZeig() { var n = merkListe().length; merkZahl.textContent = n; merkZahl.hidden = !n; }

  /* ---------- Bausteine ---------- */
  function sparMarken(k, gross) {
    var s = spar(k), h = '';
    if (s.e > 0) h += '<span class="spar geld">' + (gross ? 'spart ' : '−') + eur(s.e) + (gross && k.ea ? ' <small style="font-weight:600;opacity:.85">statt ' + eur(k.ea) + '</small>' : '') + '</span>';
    else if (k.eb === 0) h += '<span class="spar geld">kostet nichts</span>';
    if (s.m > 0) h += '<span class="spar">' + uhr() + (gross ? 'spart ' : '−') + min(s.m) + '</span>';
    else if (k.mb != null) h += '<span class="spar">' + uhr() + 'in ' + min(k.mb) + '</span>';
    return h;
  }
  function uhr() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'; }
  function siegel() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>'; }
  function warn() { return '<svg class="schild" viewBox="0 0 48 44" aria-hidden="true"><path d="M24 3 45 40H3z" fill="#FFC400" stroke="#1A1A1A" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 16v11" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="33.5" r="2.8" fill="#1A1A1A"/></svg>'; }
  function halt() { return '<svg class="schild" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19.5" fill="#fff" stroke="#D7261E" stroke-width="6"/><path d="M10.5 10.5l27 27" stroke="#D7261E" stroke-width="6"/></svg>'; }
  function stern() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.7l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" fill="currentColor"/></svg>'; }
  function pfeilL() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>'; }
  function lesez(voll) { return '<svg viewBox="0 0 24 24" fill="' + (voll ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>'; }
  function aussen() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'; }
  function pfeilR() { return '<svg class="pr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>'; }
  function kalender() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'; }
  function teilZeichen() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2"/></svg>'; }
  function lupe() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/></svg>'; }
  function chev() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'; }
  function plusMinus(plus) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="' + (plus ? 'M12 5v14M5 12h14' : 'M5 12h14') + '"/></svg>'; }
  function kuerzen(t, n) {
    t = String(t || ''); if (t.length <= n) return t;
    var c = t.slice(0, n), i = c.lastIndexOf(' ');
    return (i > n * 0.6 ? c.slice(0, i) : c).replace(/[,;:–\-\s]+$/, '') + ' …';
  }
  function querLink(href, motiv, titel, text) {
    return '<a class="quer" href="' + href + '" target="_blank" rel="noopener">' + MOTIV(motiv) + '<span><b>' + titel + '</b><small>' + text + '</small></span>' + aussen() + '</a>';
  }
  function belegMarke(k) {
    return k.be === 'g' ? '<span class="marke-g">' + siegel() + 'geprüft</span>' : '<span class="marke-w">aus Wissen</span>';
  }
  function gefahrMarke(k) {
    if (k.gf === 'finger_weg' || k.gf === 2) return '<span class="marke-f">Finger weg</span>';
    if (k.gf === 'vorsicht' || k.gf === 1) return '<span class="marke-v">Vorsicht</span>';
    return '';
  }
  function kniffLink(kap, id) { return '#/n/' + encodeURIComponent(kap) + '/' + encodeURIComponent(id); }

  function topKarte(km, t) {
    return '<a class="top" style="' + stil(km) + '" href="' + kniffLink(km.id, t.id) + '">' +
      '<span class="band"><i class="nr">' + nr2(km) + '</i>' + esc(km.t) + '<em>' + stern() + 'Kniff des Kapitels</em></span>' +
      '<div class="inhalt">' + MOTIV(t.ic || km.ic) + '<div><h3>' + esc(t.t) + '</h3><p>' + esc(t.z || '') + '</p></div></div>' +
      '<div class="fuss">' + (km.id === 'not' ? '' : sparMarken(t, true)) + belegMarke(t) + gefahrMarke(t) + '</div></a>';
  }
  function zeile(km, k, extra) {
    var s = spar(k), mini = [];
    if (k.bw) mini.push('<span class="e">beste Wahl</span>');
    if (s.e > 0) mini.push('<span class="e">−' + eur(s.e) + '</span>');
    else if (k.eb === 0) mini.push('<span class="e">gratis</span>');
    if (s.m > 0) mini.push('−' + min(s.m));
    else if (k.mb != null && k.gf !== 'finger_weg') mini.push(min(k.mb));
    var gm = gefahrMarke(k); if (gm) mini.push(gm);
    if (k.my) mini.push('<span class="marke-m">Mythos</span>');
    if (extra) mini.push(extra);
    var cls = 'zeile' + (k.bw ? ' bw' : '') + (k.gf === 'finger_weg' ? ' fw' : '') + (k.my ? ' my' : '');
    return '<a class="' + cls + '" style="' + stil(km) + '" href="' + kniffLink(km.id, k.id) + '">' + MOTIV(k.ic || km.ic) +
      '<span><b>' + esc(k.t) + '</b><span class="mini">' + mini.join('') + '</span></span></a>';
  }

  /* ---------- Reiter ---------- */
  function baueReiter() {
    var h = '<a class="start" href="#/" data-k="">' + MOTIV('pfeil') + 'Übersicht</a>';
    S.start.kap.forEach(function (km) {
      h += '<a href="#/k/' + km.id + '" data-k="' + km.id + '" style="' + stil(km) + '"><i>' + nr2(km) + '</i>' + esc(km.t) + '</a>';
    });
    reiter.innerHTML = h;
  }
  function reiterAn(kap) {
    var an = null;
    Array.prototype.forEach.call(reiter.children, function (a) {
      var ja = a.getAttribute('data-k') === (kap || '');
      a.classList.toggle('an', ja); if (ja) { an = a; a.setAttribute('aria-current', 'page'); } else a.removeAttribute('aria-current');
    });
    if (an) {
      var l = an.offsetLeft - 16, r = an.offsetLeft + an.offsetWidth - reiter.clientWidth + 16;
      if (reiter.scrollLeft > l) reiter.scrollTo({ left: Math.max(0, l), behavior: 'smooth' });
      else if (reiter.scrollLeft < r) reiter.scrollTo({ left: r, behavior: 'smooth' });
    }
  }

  /* ---------- Seiten ---------- */
  function seiteStart() {
    var z = S.start.z, h = '<div class="seite">';
    h += '<section class="titelblatt"><div><h1>Um die Ecke</h1><div class="unter">Das Handbuch der Abkürzungen</div>' +
      '<div class="zahlen"><span><b>' + z.kniffe + '</b> Kniffe</span><span><b>' + S.start.kap.length + '</b> Kapitel</span><span><b>' +
      Math.round(z.geprueft / z.kniffe * 100) + ' %</b> mit Quelle geprüft</span></div>' +
      '<p class="leit">Die meisten gehen den langen Weg. Hier steht die Abkürzung – dasselbe Ergebnis, weniger Geld, weniger Zeit. Und ehrlich dazu, wo sie aufhört.</p></div>' +
      window.MOTIV_ECKE + '</section>';
    var heute = kniffDesTages();
    if (heute) h += heuteKarte(heute);
    h += werkzeugLeiste();
    h += '<div class="abschnitt"><h2>Kniff des Kapitels</h2><span>der stärkste je Kapitel</span></div><div class="raster">';
    S.start.kap.forEach(function (km) { h += topKarte(km, km.top); });
    h += '</div><div class="abschnitt"><h2>Alle Kapitel</h2><span>' + z.kniffe + ' Kniffe</span></div><div class="kapliste">';
    S.start.kap.forEach(function (km) {
      h += '<a class="kap" style="' + stil(km) + '" href="#/k/' + km.id + '"><i class="nr">' + nr2(km) + '</i>' + MOTIV(km.ic) + '<span><b>' + esc(km.t) + '</b><small>' + esc(km.kurz) + '</small></span><span class="anz">' + km.n + '</span></a>';
    });
    h += '</div>' + querLink('https://heiliger-gral.pages.dev/', 'kristall', 'Das Beste in jeder Kategorie', 'Wenn es nicht der günstigste, sondern der beste Weg sein soll – dafür gibt es eine eigene Seite.') + fussnote() + '</div>';
    main.innerHTML = h;
  }
  function kniffDesTages() {
    // Wechselt täglich um Mitternacht (Ortszeit), für alle gleich: Tageszahl seit 1970 modulo Länge der Liste
    var t = S.start.tag; if (!t || !t.length) return null;
    var d = new Date(), nr = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    var x = t[nr % t.length], km = S.km[x[0]]; if (!km) return null;
    return { km: km, d: d, k: { id: x[1], t: x[2], ic: x[3], ea: x[4], eb: x[5], ma: x[6], mb: x[7], gf: x[8], be: x[9] } };
  }
  function heuteKarte(o) {
    var km = o.km, k = o.k, tag = '';
    try { tag = o.d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { tag = ''; }
    return '<a class="heute" id="heute" style="' + stil(km) + '" href="' + kniffLink(km.id, k.id) + '">' +
      '<span class="heute-band">' + kalender() + '<b>Kniff des Tages</b><em>' + esc(tag) + '</em></span>' +
      '<span class="heute-inhalt">' + MOTIV(k.ic || km.ic) + '<span><strong>' + esc(k.t) + '</strong><small>' + esc(km.t) + '</small></span></span>' +
      '<span class="heute-fuss">' + sparMarken(k, true) + belegMarke(k) + gefahrMarke(k) + '<i>Ansehen' + pfeilR() + '</i></span></a>';
  }
  function werkzeugLeiste() {
    var not = S.km.not;
    return '<div class="wzleiste">' +
      '<a class="wzsuche" href="#/finder">' + lupe() + '<span>Ich brauche …</span><small>Finder</small></a>' +
      '<div class="wzkacheln">' +
      '<a class="wzk" href="#/rechner" style="--c:#1A1A1A;--ct:#FFC400">' + MOTIV('rechner') + '<span><b>Spar-Rechner</b><small>Was ein Kniff im Jahr spart</small></span></a>' +
      (not ? '<a class="wzk" href="#/k/not" style="' + stil(not) + '">' + MOTIV('buch') + '<span><b>' + esc(not.t) + '</b><small>Wahre Geschichten und Bücher</small></span></a>' : '') +
      '</div></div>';
  }
  function fussnote() {
    var z = S.start.z;
    return '<section class="fussnote"><h2>Ehrlich gesagt</h2>' +
      '<p><b>Preise</b> sind Momentaufnahmen (Stand Nov 2026) und schwanken je Laden und Region. Geschätzte Werte stehen unter jedem Kniff bei „So gerechnet“. Fehlt eine verlässliche Zahl, steht keine da.</p>' +
      '<p><b>geprüft</b> heißt: Die Kernaussage wurde mit einer Quelle abgeglichen (' + z.geprueft + ' von ' + z.kniffe + '). <b>aus Wissen</b> heißt: allgemeines Fachwissen ohne eigene Quellenprüfung – lieber selbst nachlesen.</p>' +
      '<p><b>Vorsicht</b> (' + z.vorsicht + ') und <b>Finger weg</b> (' + z.finger_weg + ') sind deutlich markiert. Bei Finger weg gibt es keine Anleitung, nur das Warum und eine sichere Alternative.</p>' +
      '<p><b>Fotos</b> nur, wo ein freies Bild vorliegt (Urheber und Lizenz stehen darunter); sonst eigene Zeichnungen. „Preise vergleichen“ öffnet eine neutrale Suche – kein Partnerlink.</p>' +
      '<p><b>Merkliste</b> liegt nur auf diesem Gerät im Browser. Wer die Website-Daten löscht, löscht auch sie.</p></section>';
  }

  function seiteKapitel(id) {
    var km = S.km[id];
    if (!km) return seiteFehlt();
    main.innerHTML = lade('Kapitel wird aufgeschlagen …');
    return kapitel(id).then(function (d) {
      if (aktuell() !== 'k/' + id) return;
      var fw = d.kn.filter(function (k) { return k.gf === 'finger_weg'; }), gesch = d.kn.some(function (k) { return k.ex; });
      var h = '<div class="seite" style="' + stil(km) + '">';
      h += '<header class="kapkopf"><div><span class="kapnr">Kapitel ' + nr2(km) + '</span><h1>' + esc(km.t) + '</h1><p>' + esc(km.kurz) + '</p><p style="font-size:14px">' + d.kn.length + (gesch ? ' wahre Geschichten' : ' Kniffe') + (d.vb && d.vb.length ? ' · ' + d.vb.length + ' Bücher' : '') + (fw.length ? ' · ' + fw.length + '× Finger weg' : '') + '</p></div>' + MOTIV(km.ic) + '</header>';
      var uts = d.ut.filter(function (u) { return u.ids.some(function (i) { return d.map[i] && d.map[i].gf !== 'finger_weg'; }); });
      h += '<nav class="uts" aria-label="Unterthemen">';
      uts.forEach(function (u) { h += '<a href="#/k/' + id + '" data-ut="' + esc(u.id) + '">' + esc(u.t) + '</a>'; });
      if (fw.length) h += '<a href="#/k/' + id + '" data-ut="fingerweg" style="color:var(--rot)">Finger weg</a>';
      if (d.kb) h += '<a href="#/k/' + id + '" data-ut="kombinator">Was ist da?</a>';
      if (d.ff) h += '<a href="#/k/' + id + '" data-ut="finder">Ich brauche …</a>';
      if (d.vb && d.vb.length) h += '<a href="#/k/' + id + '" data-ut="buecher">Die Bücher</a>';
      h += '</nav>';
      h += '<div class="abschnitt" style="margin-top:12px"><h2>' + (gesch ? 'Die stärkste Geschichte' : 'Kniff des Kapitels') + '</h2></div>' + topKarte(km, d.map[d.top] || km.top);
      if (id === 'weihnachten') h += querLink('https://weihnachts-app.pages.dev/', 'geschenk', 'Noch mehr Weihnachten', 'Die Weihnachts-App – eine eigene Seite rund ums Fest.');
      if (d.dw && d.dw.length) {
        h += '<section class="kasten"><h2>So denkt man um die Ecke</h2><ol class="denk">';
        d.dw.forEach(function (x, i) { h += '<li><i>' + (i + 1) + '</i><span><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></span></li>'; });
        h += '</ol></section>';
      }
      uts.forEach(function (u) {
        var ks = u.ids.map(function (i) { return d.map[i]; }).filter(function (k) { return k && k.gf !== 'finger_weg'; });
        h += '<section class="ut" id="ut-' + esc(u.id) + '"><h2>' + esc(u.t) + '</h2>' + (u.b ? '<p class="ub">' + esc(u.b) + '</p>' : '');
        if (ks.some(function (k) { return k.ex; })) h += '<div class="erzaehl">' + ks.map(function (k) { return erzKarte(km, k); }).join('') + '</div>';
        else h += '<div class="zeilen">' + ks.map(function (k) { return zeile(km, k); }).join('') + '</div>';
        h += '</section>';
      });
      if (d.kb) h += kombinatorHTML(d, km);
      if (d.ff) h += finderHTML(d, km);
      if (d.vb && d.vb.length) h += buecherHTML(d);
      if (fw.length) {
        h += '<section class="fwbereich ut" id="ut-fingerweg"><h2>' + halt() + 'Finger weg – warum</h2><p>Diese „Tricks“ kursieren, sind aber gefährlich oder verboten. Hier steht nur, warum – und was stattdessen sicher funktioniert.</p><div class="zeilen">';
        fw.forEach(function (k) { h += zeile(km, k); });
        h += '</div></section>';
      }
      if (d.hw) h += '<section class="fussnote"><h2>Zu diesem Kapitel</h2><p>' + esc(d.hw) + '</p></section>';
      h += '</div>';
      main.innerHTML = h;
      if (d.kb) kombinatorZeig(d, km);
      zurueckScroll();
    }).catch(function () { if (aktuell() === 'k/' + id) seiteNetzfehler(); });
  }

  function erzKarte(km, k) {
    var ex = k.ex || {};
    return '<a class="erz" style="' + stil(km) + '" href="' + kniffLink(km.id, k.id) + '">' +
      '<span class="erz-kopf">' + (ex.jahr ? '<b>' + esc(ex.jahr) + '</b>' : '') + (ex.ort ? '<span>' + esc(ex.ort) + '</span>' : '') + '</span>' +
      '<span class="erz-titel">' + esc(k.t) + '</span>' +
      (k.z ? '<span class="erz-z">' + esc(k.z) + '</span>' : '') +
      (k.k ? '<span class="erz-idee"><b>Die Idee</b>' + esc(kuerzen(k.k, 160)) + '</span>' : '') +
      '<span class="erz-fuss">' + belegMarke(k) + gefahrMarke(k) + '<i>Die ganze Geschichte' + pfeilR() + '</i></span></a>';
  }
  var BUCHFARBEN = ['#8e3b2f', '#2f5d7c', '#6b4f8a', '#3f6b3a', '#a2662a', '#33585d', '#7a2f4f'];
  var SICHER = { belegt: ['marke-g', 'gut belegt'], teilweise: ['marke-v', 'teilweise belegt'], unsicher: ['marke-f', 'unsicher'] };
  function buchUmschlag(b, i) {
    var f = BUCHFARBEN[i % BUCHFARBEN.length];
    return '<svg class="buch-umschlag" viewBox="0 0 60 80" aria-hidden="true"><rect x="5" y="3" width="51" height="74" rx="3" fill="' + f + '"/>' +
      '<rect x="5" y="3" width="8" height="74" rx="2" fill="rgba(0,0,0,.22)"/><path d="M19 15h29M19 21h20" stroke="rgba(255,255,255,.78)" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="34" cy="48" r="12" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>' +
      '<text x="34" y="53" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Georgia,serif">' + (b.r || i + 1) + '</text>' +
      '<path d="M19 66h29" stroke="rgba(255,255,255,.4)" stroke-width="2" stroke-linecap="round"/></svg>';
  }
  function buecherHTML(d) {
    var h = '<section class="ut buecher" id="ut-buecher"><h2>Die Bücher, die das vorgemacht haben</h2>' +
      '<p class="ub">Lange vor Apps standen solche Abkürzungen in Büchern und Sammelheften. Viele gibt es gebraucht noch zu kaufen.</p><div class="buchliste">';
    d.vb.forEach(function (b, i) {
      var s = SICHER[b.s] || ['marke-w', 'ungeprüft'];
      h += '<article class="buch">' + buchUmschlag(b, i) + '<div class="buch-text"><h3>' + esc(b.t) + '</h3>' +
        '<p class="buch-meta">' + esc([b.v, b.j].filter(Boolean).join(' · ')) + '</p>' +
        (b.w ? '<p>' + esc(b.w) + '</p>' : '') +
        (b.p && b.p.length ? '<div class="buch-tags">' + b.p.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
        '<p class="klein"><span class="' + s[0] + '">' + s[1] + '</span> ' + esc(b.sh || '') + '</p>' +
        (b.l && b.l.length ? '<div class="buch-links">' + b.l.map(function (x, j) {
          return '<a class="' + (j ? 'pv' : 'knopf') + '" href="' + esc(x[1]) + '" target="_blank" rel="noopener nofollow">' + esc(x[0]) + aussen() + '</a>';
        }).join('') + '</div>' : '') +
        ((b.i && b.i.length) || (b.q && b.q.length) ? '<details class="buch-mehr"><summary>ISBN und Belege' + chev() + '</summary>' +
          (b.i && b.i.length ? '<p class="klein">ISBN: ' + b.i.map(esc).join(', ') + '</p>' : '') +
          (b.q && b.q.length ? '<ol class="quellen">' + b.q.map(function (x) { return '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>'; }).join('') + '</ol>' : '') +
          '</details>' : '') + '</div></article>';
    });
    h += '</div>';
    if (d.vbn && d.vbn.length) {
      h += '<details class="warum"><summary>Gesucht, aber nicht gefunden' + chev() + '</summary><div>' +
        d.vbn.map(function (x) { return '<p><b>' + esc(x[0]) + '</b> – ' + esc(x[1]) + '</p>'; }).join('') + '</div></details>';
    }
    return h + '<p class="klein">Die Kauf-Links sind Suchanfragen bei Gebraucht-Händlern – keine geprüften Angebote und keine Partnerlinks. Die Umschläge sind eigene Zeichnungen, nicht die echten.</p></section>';
  }
  function kombinatorHTML(d, km) {
    var alle = {};
    d.kb.forEach(function (x) { x[0].forEach(function (z) { alle[z] = (alle[z] || 0) + 1; }); });
    var liste = Object.keys(alle).sort(function (a, b) { return alle[b] - alle[a] || a.localeCompare(b, 'de'); });
    var h = '<section class="kasten ut" id="ut-kombinator"><h2>Was ist da? Der Kombinator</h2><p class="ub">Tippe an, was du im Haus hast – darunter steht, was daraus wird.</p><div class="chips" id="kbchips">';
    liste.forEach(function (z) { h += '<button type="button" class="chip kc" aria-pressed="' + (S.kb[z] ? 'true' : 'false') + '" data-z="' + esc(z) + '">' + esc(z) + '</button>'; });
    return h + '</div><div class="treffer" id="kbtreffer"></div></section>';
  }
  function kombinatorZeig(d, km) {
    var ziel = document.getElementById('kbtreffer'); if (!ziel) return;
    var hab = Object.keys(S.kb).filter(function (z) { return S.kb[z]; });
    if (!hab.length) { ziel.innerHTML = '<p class="leer">Noch nichts ausgewählt.</p>'; return; }
    var r = d.kb.map(function (x) { var fehlt = x[0].filter(function (z) { return !S.kb[z]; }); return { x: x, fehlt: fehlt }; })
      .filter(function (o) { return o.fehlt.length <= 1 && o.fehlt.length < o.x[0].length; })
      .sort(function (a, b) { return a.fehlt.length - b.fehlt.length || b.x[0].length - a.x[0].length; }).slice(0, 24);
    if (!r.length) { ziel.innerHTML = '<p class="leer">Damit allein wird es noch nichts – tippe noch eine Zutat an.</p>'; return; }
    ziel.innerHTML = r.map(function (o) {
      var k = o.x[3] && d.map[o.x[3]];
      var inner = '<span><b>' + esc(o.x[1]) + '</b><span class="mini">' + esc(o.x[2]) + (o.fehlt.length ? ' <span class="marke-v">fehlt: ' + esc(o.fehlt[0]) + '</span>' : ' <span class="marke-g">alles da</span>') + '</span></span>';
      return k ? '<a class="zeile" style="' + stil(km) + '" href="' + kniffLink(km.id, k.id) + '">' + MOTIV(k.ic || km.ic) + inner + '</a>'
        : '<div class="zeile" style="' + stil(km) + '">' + MOTIV(km.ic) + inner + '</div>';
    }).join('');
  }
  function finderHTML(d, km) {
    var h = '<section class="kasten ut" id="ut-finder"><h2>Ich brauche … – nimm …</h2><p class="ub">Gleiche Form, gleiche Aufgabe: was aus der Schublade passt.</p>' +
      '<input class="feld" id="fffeld" type="search" placeholder="z. B. Trichter, Klemme, Stift" aria-label="Im Finder suchen" autocomplete="off"><div class="ff" id="ffliste">';
    d.ff.forEach(function (x, i) {
      h += '<div data-i="' + i + '" data-s="' + esc(norm(x[0] + ' ' + x[1] + ' ' + x[2])) + '"><span>' + esc(x[0]) + '</span>' + MOTIV('pfeil') + '<b>' + esc(x[1]) + '</b>' +
        (x[2] ? '<small>' + esc(x[2]) + (x[4] ? ' <span class="marke-v">Vorsicht</span>' : '') + '</small>' : '') +
        (x[3] && d.map[x[3]] ? '<a href="' + kniffLink(km.id, x[3]) + '">Zum Kniff: ' + esc(d.map[x[3]].t) + '</a>' : '') + '</div>';
    });
    return h + '</div><p class="mehr"><a class="pv" href="#/finder">Großer Finder mit allen Kniffen' + pfeilR() + '</a></p></section>';
  }

  function seiteKniff(kap, id) {
    var km = S.km[kap];
    if (!km) return seiteFehlt();
    main.innerHTML = lade('Kniff wird aufgeschlagen …');
    return kapitel(kap).then(function (d) {
      if (aktuell() !== 'n/' + kap + '/' + id) return;
      var k = d.map[id];
      if (!k) return seiteFehlt();
      main.innerHTML = kniffHTML(km, d, k);
      zurueckScroll();
    }).catch(function () { if (aktuell() === 'n/' + kap + '/' + id) seiteNetzfehler(); });
  }

  function absatz(t) { return esc(t).replace(/\n+/g, '</p><p>'); }
  function balken(titel, a, b, fmt, keinText) {
    if (a == null && b == null) return '';
    var h = '<div><h3>' + titel + '</h3>';
    if (a != null && b != null) {
      var mx = Math.max(a, b) || 1;
      h += '<div class="balken"><span>üblich</span><span class="zeile2"><i class="vor" style="width:' + Math.max(3, a / mx * 78) + '%"><em>' + fmt(a) + '</em></i></span>' +
        '<span>Kniff</span><span class="zeile2"><i class="nach" style="width:' + Math.max(3, b / mx * 78) + '%"><em>' + fmt(b) + '</em></i></span></div>';
    } else {
      h += '<div class="gross">' + fmt(b != null ? b : a) + '</div><p class="klein">' + (b != null ? keinText : 'üblicher Weg; für den Kniff gibt es keine verlässliche Zahl') + '</p>';
    }
    return h + '</div>';
  }
  function kniffHTML(km, d, k) {
    var fw = k.gf === 'finger_weg', gemerkt = istGemerkt(k.id), s = spar(k), gs = !!k.ex;
    var h = '<article class="seite karte" style="' + stil(km) + '">';
    h += '<div class="band"><a href="#/k/' + km.id + '" data-zurueck="1">' + pfeilL() + '<span class="bt">' + esc(km.t) + '</span></a>' +
      '<button type="button" class="teilen" data-teilen="' + esc(k.id) + '" aria-label="Diesen Kniff teilen">' + teilZeichen() + '</button>' +
      '<button type="button" class="merk" data-merk="' + esc(k.id) + '" aria-pressed="' + gemerkt + '">' + lesez(gemerkt) + '<span>' + (gemerkt ? 'Gemerkt' : 'Merken') + '</span></button></div>';
    if (k.my) h += '<div class="stempel" aria-hidden="true">Mythos</div>';
    h += '<header class="k-kopf"><div><h1>' + esc(k.t) + '</h1>' + (k.z ? '<p class="ziel">' + esc(k.z) + '</p>' : '') + '</div>' + (fw ? window.WARNSCHILD ? window.WARNSCHILD(k.ic || km.ic, 'kopfbild') : '' : schrittBild(k.k || k.z || k.t, k.ic || km.ic, -1, 0, 'Zeichnung zum Kniff', 'kopfbild')) + '</header>';
    h += '<div class="k-marken">' + belegMarke(k) + gefahrMarke(k) + (k.my ? '<span class="marke-m">Mythos</span>' : '') + (k.me ? '<span class="marke-e">nur mit Erwachsenen</span>' : '') + (k.bw ? '<span class="marke-g" style="background:var(--karte2);color:var(--tinte)">beste Wahl</span>' : '') + '</div>';
    if (k.bi) {
      h += '<figure class="foto"><img src="' + esc(k.bi.th) + '" alt="' + esc(k.t) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fb="1" width="500" height="375">' +
        '<figcaption>Foto: ' + esc(k.bi.u) + ' · Lizenz ' + esc(k.bi.l) + ' · <a href="' + esc(k.bi.p) + '" target="_blank" rel="noopener">Bildseite auf Wikimedia Commons</a></figcaption></figure>';
    }
    if (!fw && k.gf === 'vorsicht' && (k.sh || k.gfo === 'hoch')) {
      h += '<div class="hinweisbalken" role="note">' + warn() + '<div><b>' + (k.gfo === 'hoch' ? 'Vorsicht – hier kann man sich ernsthaft verletzen' : 'Vorsicht') + '</b>' + esc(k.sh || 'Bitte die Schritte genau einhalten.') + '</div></div>';
    }
    if (fw) {
      h += '<section class="fw-karte"><div class="fw-kopf">' + halt() + 'Finger weg – warum</div>';
      if (k.u) h += '<div><p style="margin:0"><b>Was kursiert:</b> ' + esc(k.u) + '</p></div>';
      h += '<div><p style="margin:0">' + absatz(k.w || '') + '</p>' + (k.g ? '<p class="klein">' + esc(k.g) + '</p>' : '') + '</div>';
      var alt = k.alt || k.k;
      if (alt) h += '<div class="alt"><b>' + siegel() + 'Sichere Alternative</b><p style="margin:4px 0 0">' + esc(alt) + '</p></div>';
      if (k.sh) h += '<div class="notfall"><b>Wenn es doch passiert ist:</b> ' + esc(k.sh) + '</div>';
      h += '</section><div class="k-inhalt">';
    } else {
      h += '<div class="k-inhalt">';
      h += '<div class="vergleich">' + (k.u ? '<div class="v-meist"><h3>' + (gs ? 'Der naheliegende Weg' : 'Die meisten machen …') + '</h3><p>' + esc(k.u) + '</p></div>' : '') +
        '<div class="v-kniff"><h3>' + MOTIV('pfeil') + (gs ? 'Die Idee' : 'Der Kniff') + '</h3><p>' + esc(k.k) + '</p></div></div>';
      var zb = balken('Kosten', k.ea, k.eb, eur, 'mit dem Kniff; ein fairer Vergleichspreis fehlt') + balken('Zeit', k.ma, k.mb, min, 'mit dem Kniff');
      if (zb || k.eh || k.mh) {
        h += '<div class="zahlenblock">' + zb + '</div>';
        if (s.e > 0 || s.m > 0) h += '<p class="klein" style="font-weight:700;color:var(--tinte)">Ersparnis: ' + [s.e > 0 ? eur(s.e) : '', s.m > 0 ? min(s.m) : ''].filter(Boolean).join(' und ') + (k.ea && s.e > 0 ? ' (' + Math.round(s.e / k.ea * 100) + ' % weniger)' : '') + '</p>';
        if (k.eh) h += '<p class="klein"><b>So gerechnet:</b> ' + esc(k.eh) + '</p>';
        if (k.mh) h += '<p class="klein"><b>Zeit:</b> ' + esc(k.mh) + '</p>';
      }
      if (S.start.rid && S.start.rid.indexOf(k.id) >= 0) {
        h += '<a class="hoch" href="#/rechner/' + encodeURIComponent(k.id) + '">' + MOTIV('rechner') + '<span>Was spart das im Jahr?<b>Im Spar-Rechner hochrechnen</b></span>' + pfeilR() + '</a>';
      }
      if (k.s && k.s.length) {
        h += '<section class="teil"><h2>' + (gs ? 'So lief es ab' : 'So geht’s') + '</h2><ol class="schritte">' + k.s.map(function (x, i) { return '<li>' + schrittBild(x, k.ic || km.ic, i, k.s.length) + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ol></section>';
      }
      if (k.w) h += '<details class="warum"><summary>' + (k.my ? 'Warum der Mythos nicht stimmt' : gs ? 'Das Prinzip dahinter' : 'Warum es dasselbe ist') + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div><p>' + absatz(k.w) + '</p></div></details>';
    }
    if (k.ws) h += '<div class="stimmt"><b>Was wirklich stimmt</b>' + esc(k.ws) + '</div>';
    if (k.mt) h += '<div class="irrtum"><b>Verbreiteter Irrtum</b>' + esc(k.mt) + '</div>';
    if (k.ex) {
      h += '<dl class="extra">' + (k.ex.jahr ? '<dt>Wann</dt><dd>' + esc(k.ex.jahr) + '</dd>' : '') + (k.ex.ort ? '<dt>Wo</dt><dd>' + esc(k.ex.ort) + '</dd>' : '') + '</dl>';
      if (k.ex.heute) h += '<div class="stimmt" style="border-color:var(--c);background:var(--karte2)"><b style="color:var(--tinte)">Was wir heute daraus machen</b>' + esc(k.ex.heute) + '</div>';
    }
    if (k.wd) h += '<div class="ehrlich" style="border-color:var(--c)"><b>Schon gewusst?</b>' + esc(k.wd) + '</div>';
    if (!fw && k.g) h += '<div class="ehrlich"><b>Ehrlich gesagt – die Grenzen</b>' + esc(k.g) + '</div>';
    if (!fw && k.sh && k.gf !== 'vorsicht') h += '<div class="ehrlich" style="border-color:var(--gelb)"><b>Sicher bleiben</b>' + esc(k.sh) + '</div>';
    if (k.ka && k.ka.length) {
      h += '<section class="teil"><h2>Was man braucht</h2><div class="kaufen">' + k.ka.map(function (x) {
        return '<div><span>' + esc(x[0]) + (x[1] ? '<small>' + esc(x[1]) + '</small>' : '') + '</span>' +
          (x[2] ? '<a class="pv" href="' + esc(x[2]) + '" target="_blank" rel="noopener nofollow">Preise vergleichen' + aussen() + '</a>' : '') + '</div>';
      }).join('') + '</div></section>';
    }
    if (k.sa && k.sa.length) {
      var sa = k.sa.filter(function (i) { return d.map[i]; });
      if (sa.length) h += '<section class="teil"><h2>Siehe auch</h2><div class="zeilen">' + sa.map(function (i) { return zeile(km, d.map[i]); }).join('') + '</div></section>';
    }
    h += '<div class="teilzeile"><span>Kennst du jemanden, der noch den langen Weg geht?</span><button type="button" class="knopf" data-teilen="' + esc(k.id) + '">' + teilZeichen() + 'Teilen</button></div>';
    h += '<section class="teil"><h2>Belege</h2><div class="beleg">' +
      '<svg class="siegel" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="' + (k.be === 'g' ? '#2c6e47' : '#857761') + '" stroke-width="3" stroke-dasharray="' + (k.be === 'g' ? '0' : '4 4') + '"/>' +
      (k.be === 'g' ? '<path d="m20 33 8 8 16-17" fill="none" stroke="#2c6e47" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M24 26a8 8 0 1 1 11 7c-2 1-3 2-3 5M32 45v1" fill="none" stroke="#857761" stroke-width="4" stroke-linecap="round"/>') + '</svg>' +
      '<p style="margin:0">' + (k.be === 'g' ? '<b>Geprüft:</b> Die Kernaussage ist mit Quellen abgeglichen' + (k.bk ? ' (' + esc(k.bk) + ')' : '') + '.' : '<b>Aus Wissen:</b> allgemeines Fachwissen, ohne eigene Quellenprüfung.') +
      (k.bh ? ' ' + esc(k.bh) : '') + '</p></div>';
    if (k.q && k.q.length) h += '<ol class="quellen">' + k.q.map(function (x) { return '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>'; }).join('') + '</ol>';
    h += '</section></div></article>';
    return h;
  }

  function seiteSuche() {
    var f = S.f, h = '<div class="seite"><div class="abschnitt"><h2>Suchen &amp; filtern</h2><span id="sz"></span></div>' +
      '<input class="feld" id="suchfeld" type="search" enterkeyhint="search" placeholder="Was suchst du? z. B. Espresso, Eis, Strom" aria-label="Alle Kniffe durchsuchen" autocomplete="off" value="' + esc(f.q) + '">' +
      '<div class="chips"><button type="button" class="chip" data-f="spar" aria-pressed="' + f.spar + '">Spart am meisten</button>' +
      '<button type="button" class="chip" data-f="fuenf" aria-pressed="' + f.fuenf + '">' + uhr() + 'Geht in 5 Minuten</button>' +
      '<button type="button" class="chip" data-f="ohne" aria-pressed="' + f.ohne + '">Ohne Einkauf</button></div>' +
      '<div class="chips roll" aria-label="Kapitel">';
    S.start.kap.forEach(function (km) { h += '<button type="button" class="chip kc" style="' + stil(km) + '" data-kap="' + km.id + '" aria-pressed="' + (f.kap === km.id) + '">' + MOTIV(km.ic) + esc(km.t) + '</button>'; });
    h += '</div><div class="treffer" id="treffer">' + lade('Suchverzeichnis wird geladen …') + '</div></div>';
    main.innerHTML = h;
    sucheLaden().then(function () { if (aktuell() === 'suche') trefferZeig(); })
      .catch(function () { var t = document.getElementById('treffer'); if (t) t.innerHTML = '<div class="fehler">Das Suchverzeichnis konnte nicht geladen werden. Bitte Verbindung prüfen. <button class="knopf" type="button" data-neu="1">Nochmal</button></div>'; });
  }
  function trefferZeig() {
    var t = document.getElementById('treffer'); if (!t || !S.suche) return;
    var f = S.f, q = norm(f.q), teile = q ? q.split(' ').filter(function (w) { return w.length > 1; }) : [];
    var r = [];
    S.suche.forEach(function (x) {
      // x: [id, kap, titel, wörter, spar€, minKniff, minGespart, einkauf, gefahr, mythos, motiv]
      if (f.kap && x[1] !== f.kap) return;
      if (f.fuenf && !(x[5] != null && x[5] <= 5 && x[8] < 2)) return;
      if (f.ohne && (x[7] || x[8] === 2)) return;
      if (f.spar && !(x[4] > 0)) return;
      var p = 0;
      if (teile.length) {
        var tn = norm(x[2]), ok = true;
        for (var i = 0; i < teile.length; i++) {
          var w = teile[i];
          if (tn.indexOf(w) >= 0) p += 5;
          else if (x[3].indexOf(w) >= 0) p += (x[3].indexOf(' ' + w) >= 0 || x[3].indexOf(w) === 0) ? 2 : 1;
          else { ok = false; break; }
        }
        if (!ok) return;
      }
      r.push([x, p]);
    });
    var sz = document.getElementById('sz');
    if (!teile.length && !f.kap && !f.spar && !f.fuenf && !f.ohne) {
      if (sz) sz.textContent = S.suche.length + ' Kniffe';
      t.innerHTML = '<p class="leer">Tippe ein Wort oder wähle einen Filter. Ideen:</p><div class="chips">' +
        ['Espresso', 'Eis', 'Glühwein', 'Abo', 'Strom', 'Reiniger', 'Silber', 'Handy'].map(function (w) { return '<button type="button" class="chip" data-q="' + w + '">' + w + '</button>'; }).join('') + '</div>';
      return;
    }
    r.sort(function (a, b) {
      if (f.spar) return b[0][4] - a[0][4] || b[1] - a[1];
      return b[1] - a[1] || (b[0][4] + b[0][6] * 0.15) - (a[0][4] + a[0][6] * 0.15);
    });
    if (sz) sz.textContent = r.length + ' Treffer';
    if (!r.length) { t.innerHTML = '<p class="leer">Nichts gefunden. Anderes Wort oder weniger Filter probieren.</p>'; return; }
    var zeig = r.slice(0, S.zeig);
    t.innerHTML = '<div class="zeilen">' + zeig.map(function (o) { return sucheZeile(o[0]); }).join('') + '</div>' + (r.length > S.zeig ? '<p class="mehr"><button type="button" class="knopf" data-mehr="1">' + (r.length - S.zeig) + ' weitere zeigen</button></p>' : '');
  }

  function sucheZeile(x) {
    var km = S.km[x[1]];
    var k = { id: x[0], t: x[2], ic: x[10], gf: ['keine', 'vorsicht', 'finger_weg'][x[8]], my: x[9],
      ea: x[4] > 0 ? x[4] : null, eb: x[4] > 0 ? 0 : null, ma: x[6] > 0 ? x[6] + (x[5] || 0) : null, mb: x[8] < 2 ? x[5] : null };
    return zeile(km, k, '<span>' + esc(km.t) + '</span>');
  }

  /* ---------- Formfaktor-Finder: „Ich brauche …“ ---------- */
  var STOPP_FF = {};
  'ich brauche brauch brauchst ein eine einen einem einer etwas was zum zur fuer um zu der die das den dem mit und oder mir mal so wie bitte'.split(' ').forEach(function (w) { STOPP_FF[w] = 1; });
  function stamm(w) {
    if (w.length > 5) return w.replace(/(ern|en|er|es|em|e|n|s)$/, '');
    if (w.length > 4) return w.replace(/(en|e|n|s)$/, '');
    return w;
  }
  function suchWoerter(q) { return norm(q).split(' ').filter(function (w) { return w.length > 1 && !STOPP_FF[w]; }).map(stamm); }
  function trifftListe(w, liste) {
    var best = 0;
    for (var i = 0; i < liste.length; i++) {
      var x = liste[i];
      if (x.indexOf(w) === 0) return 2;
      if (w.length >= 4 && x.indexOf(w) > 0) best = 1; // Wortteil: „klammer“ findet „Büroklammer“
    }
    return best;
  }
  var IDEEN = ['Draht biegen', 'Trichter', 'Klemme', 'Handyständer', 'Wasserwaage', 'Schmiermittel', 'Pipette', 'Lupe', 'Kabelhalter'];
  function seiteFinder() {
    var kz = S.km.zweck;
    main.innerHTML = '<div class="seite werkzeug"><header class="wzkopf"' + (kz ? ' style="' + stil(kz) + '"' : '') + '>' + MOTIV('klammer') +
      '<div><h1>Ich brauche …</h1><p>Gleiche Form, gleiche Aufgabe: was aus der Schublade passt – und welche Kniffe dazu.</p></div></header>' +
      '<label class="ichfeld"><span>Ich brauche</span><input id="ffq" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="z. B. Draht biegen" aria-label="Was brauchst du?" value="' + esc(S.ffq || '') + '"></label>' +
      '<div class="chips roll" id="ffideen">' + IDEEN.map(function (w) { return '<button type="button" class="chip" data-ffq="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') + '</div>' +
      '<div id="fferg">' + lade('Ideen werden geholt …') + '</div></div>';
    werkzeugLaden().then(function () { if (aktuell() === 'finder') finderZeig(); })
      .catch(function () { var z = document.getElementById('fferg'); if (z) z.innerHTML = '<div class="fehler">Die Ideen konnten nicht geladen werden. Bitte Verbindung prüfen. <button class="knopf" type="button" data-neu="1">Nochmal</button></div>'; });
    sucheLaden().then(function () { if (aktuell() === 'finder' && S.wz) finderZeig(); }).catch(function () {});
  }
  function paarHTML(x) {
    var km = S.km[x[3]] || S.start.kap[0];
    return '<div class="paar" style="' + stil(km) + '"><div class="paar-a"><small>Ich brauche</small><b>' + esc(x[0]) + '</b></div>' + pfeilR() +
      '<div class="paar-b"><small>Nimm</small><b>' + esc(x[1]) + '</b></div>' +
      (x[2] || x[5] ? '<p>' + esc(x[2]) + (x[5] ? ' <span class="marke-v">Vorsicht</span>' : '') + '</p>' : '') +
      (x[4] ? '<a href="' + kniffLink(x[3], x[4]) + '">Zum Kniff: ' + esc(x[7] || 'Anleitung') + pfeilR() + '</a>' : '') + '</div>';
  }
  function finderZeig() {
    var z = document.getElementById('fferg'); if (!z || !S.wz) return;
    var wz = S.wz, ws = suchWoerter(S.ffq || '');
    if (!ws.length) {
      z.innerHTML = '<div class="abschnitt"><h2>Alle Ideen aus der Schublade</h2><span>' + wz.ff.length + '</span></div><div class="paare">' + wz.ff.map(paarHTML).join('') + '</div>';
      return;
    }
    var r = [];
    wz.ff.forEach(function (x, i) {
      var f = wz.ffw[i], n = 0, p = 0;
      ws.forEach(function (w) {
        var a = trifftListe(w, f[0]), b = a ? 0 : trifftListe(w, f[1]), c = (a || b) ? 0 : trifftListe(w, f[2]);
        if (a || b || c) { n++; p += a * 3 + b * 2 + c; }
      });
      if (n) r.push([x, n, p]);
    });
    r.sort(function (a, b) { return b[1] - a[1] || b[2] - a[2]; });
    var kn = [];
    if (S.suche) {
      if (!S.sucheT) S.sucheT = S.suche.map(function (x) { return ' ' + norm(x[2]) + ' '; });
      S.suche.forEach(function (x, i) {
        if (x[8] === 2) return; // Finger weg gehört nicht in den Finder
        var t = S.sucheT[i], wt = ' ' + x[3] + ' ', n = 0, p = 0;
        ws.forEach(function (w) {
          if (t.indexOf(' ' + w) >= 0) { n++; p += 3; }
          else if (wt.indexOf(' ' + w) >= 0) { n++; p += 2; }
          else if (w.length >= 4 && (t.indexOf(w) >= 0 || wt.indexOf(w) >= 0)) { n++; p += 1; }
        });
        if (n && n >= Math.ceil(ws.length / 2)) kn.push([x, n, p]);
      });
      kn.sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[0][4] - a[0][4]; });
    }
    var h = '';
    if (r.length) h += '<div class="abschnitt"><h2>Nimm …</h2><span>' + r.length + (r.length === 1 ? ' Idee' : ' Ideen') + '</span></div><div class="paare">' + r.slice(0, 12).map(function (o) { return paarHTML(o[0]); }).join('') + '</div>';
    else h += '<p class="leer">Dafür liegt noch nichts in der Schublade. Vielleicht hilft ein Kniff weiter unten – oder ein anderes Wort.</p>';
    if (!S.suche) h += '<p class="leer">Passende Kniffe werden geladen …</p>';
    else if (kn.length) h += '<div class="abschnitt"><h2>Passende Kniffe</h2><span>' + kn.length + ' Treffer</span></div><div class="zeilen">' + kn.slice(0, 10).map(function (o) { return sucheZeile(o[0]); }).join('') + '</div>';
    z.innerHTML = h;
  }

  /* ---------- Spar-Rechner ---------- */
  var TAKT = { w: [52, 'pro Woche', 'Wochen'], m: [12, 'pro Monat', 'Monate'], j: [1, 'pro Jahr', ''] };
  function seiteRechner(id) {
    main.innerHTML = '<div class="seite werkzeug">' + lade('Rechner wird geholt …') + '</div>';
    werkzeugLaden().then(function (wz) {
      if (aktuell().split('/')[0] !== 'rechner') return;
      var x = wz.map[id] || (S.re && wz.map[S.re.id]) || wz.re[0];
      if (!S.re || S.re.id !== x[1]) S.re = { id: x[1], n: x[9], takt: x[8], ea: null, eb: null };
      var gruppen = { w: 'Was man oft macht', m: 'Jeden Monat', j: 'Einmal im Jahr' }, opt = '';
      ['w', 'm', 'j'].forEach(function (t) {
        var l = wz.re.filter(function (y) { return y[8] === t; }); if (!l.length) return;
        opt += '<optgroup label="' + gruppen[t] + '">' + l.map(function (y) { return '<option value="' + esc(y[1]) + '"' + (y[1] === x[1] ? ' selected' : '') + '>' + esc(y[2]) + '</option>'; }).join('') + '</optgroup>';
      });
      main.innerHTML = '<div class="seite werkzeug"><header class="wzkopf" style="--c:#1A1A1A;--ct:#FFC400">' + MOTIV('rechner') +
        '<div><h1>Spar-Rechner</h1><p>Kniff wählen, sagen wie oft – und sehen, was im Jahr zusammenkommt.</p></div></header>' +
        '<label class="wahl"><span>Welcher Kniff?</span><select id="reid">' + opt + '</select>' + chev() + '</label><div id="rekarte" class="re-karte"></div></div>';
      rechnerKarte();
      zurueckScroll();
    }).catch(function () { if (aktuell().split('/')[0] === 'rechner') seiteNetzfehler(); });
  }
  function zahlFeld(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }
  function zahlLies(t) {
    t = String(t || '').replace(/\s|€/g, '');
    if (t.indexOf(',') >= 0) t = t.replace(/\./g, '').replace(',', '.');
    var n = parseFloat(t); return isFinite(n) && n >= 0 ? n : null;
  }
  function eurJahr(n) { return n >= 100 ? zahlDE(Math.round(n), 0) + ' €' : eur(Math.round(n * 100) / 100); }
  function rechnerKarte() {
    var z = document.getElementById('rekarte'); if (!z || !S.wz) return;
    var x = S.wz.map[S.re.id], km = S.km[x[0]];
    z.setAttribute('style', stil(km));
    z.innerHTML = '<div class="re-kopf">' + MOTIV(x[10] || km.ic) + '<div><h2>' + esc(x[2]) + '</h2><p>üblich <b>' + eur(x[3]) + '</b> · mit dem Kniff <b>' + eur(x[4]) + '</b><br>je ' + esc(x[7]) + '</p></div></div>' +
      '<div class="re-wieoft"><span class="re-frage">Wie oft?</span>' +
      '<div class="stepper"><button type="button" data-re="-1" aria-label="einmal weniger">' + plusMinus(false) + '</button><output id="ren">' + S.re.n + '</output><button type="button" data-re="1" aria-label="einmal mehr">' + plusMinus(true) + '</button></div>' +
      '<div class="seg" role="group" aria-label="Zeitraum">' + ['w', 'm', 'j'].map(function (t) { return '<button type="button" data-takt="' + t + '" aria-pressed="' + (S.re.takt === t) + '">' + TAKT[t][1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="re-ergebnis" id="reerg" aria-live="polite"></div><p class="klein" id="reformel"></p>' +
      '<details class="warum re-eigen"><summary>Eigene Preise eintragen' + chev() + '</summary><div><p class="klein">Bei dir kostet es anders? Trag deine Preise ein, der Rest rechnet sich neu.</p><div class="re-felder">' +
      '<label>Üblich, je Mal (€)<input class="feld" id="reea" type="text" inputmode="decimal" autocomplete="off" value="' + zahlFeld(S.re.ea != null ? S.re.ea : x[3]) + '"></label>' +
      '<label>Mit Kniff, je Mal (€)<input class="feld" id="reeb" type="text" inputmode="decimal" autocomplete="off" value="' + zahlFeld(S.re.eb != null ? S.re.eb : x[4]) + '"></label></div></div></details>' +
      '<p class="re-los"><a class="knopf" href="' + kniffLink(x[0], x[1]) + '">Zur Kniff-Karte' + pfeilR() + '</a></p>';
    rechnerRechnen();
  }
  function rechnerRechnen() {
    var x = S.wz.map[S.re.id], ea = S.re.ea != null ? S.re.ea : x[3], eb = S.re.eb != null ? S.re.eb : x[4];
    var t = TAKT[S.re.takt], mal = S.re.n * t[0], jahr = Math.max(0, ea - eb) * mal;
    var zeit = (x[5] != null && x[6] != null) ? (x[5] - x[6]) * mal : 0;
    var e = document.getElementById('reerg'), f = document.getElementById('reformel'), n = document.getElementById('ren');
    if (n) n.textContent = S.re.n;
    if (e) {
      e.innerHTML = '<small>Das spart im Jahr</small><strong>' + (jahr > 0 ? '≈ ' + eurJahr(jahr) : '0 €') + '</strong>' +
        (zeit > 0 ? '<span>' + uhr() + 'und ' + min(zeit) + ' Zeit</span>' : '') +
        '<em>' + (jahr > 0 ? 'in 5 Jahren ≈ ' + eurJahr(jahr * 5) : ea <= eb ? 'Mit diesen Preisen ist der Kniff nicht billiger.' : 'Tippe auf Plus, wie oft du es machst.') + '</em>';
      e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop');
    }
    if (f) f.innerHTML = '<b>So gerechnet:</b> (' + eur(ea) + ' − ' + eur(eb) + ') × ' + S.re.n + ' ' + t[1] + (t[0] > 1 ? ' × ' + t[0] + ' ' + t[2] : '') +
      '. Die Preise sind Momentaufnahmen (Stand Nov 2026) – bei dir können sie anders sein.';
  }

  function seiteKombinator() {
    var km = S.km.daheim;
    if (!km) return seiteFehlt();
    main.innerHTML = '<div class="seite werkzeug">' + lade('Kombinator wird geholt …') + '</div>';
    kapitel('daheim').then(function (d) {
      if (aktuell() !== 'kombinator') return;
      if (!d.kb) return seiteFehlt();
      main.innerHTML = '<div class="seite werkzeug"><header class="wzkopf" style="' + stil(km) + '">' + MOTIV('kuehl') +
        '<div><h1>Was ist da?</h1><p>Ein Werkzeug aus dem Kapitel „' + esc(km.t) + '“.</p></div></header>' +
        kombinatorHTML(d, km) + '<p class="mehr"><a class="pv" href="#/k/daheim">Zum Kapitel' + pfeilR() + '</a></p></div>';
      kombinatorZeig(d, km);
      zurueckScroll();
    }).catch(function () { if (aktuell() === 'kombinator') seiteNetzfehler(); });
  }
  function seiteMerk() {
    var l = merkListe(), h = '<div class="seite"><div class="abschnitt"><h2>Meine Merkliste</h2><span>' + l.length + ' gemerkt</span></div>';
    if (!l.length) h += '<p class="leer">Noch leer. Auf jeder Kniff-Karte gibt es oben rechts „Merken“.</p>';
    else {
      h += '<div class="zeilen">' + l.map(function (x) {
        var km = S.km[x[1]]; if (!km) return '';
        return zeile(km, { id: x[0], t: x[2], ic: km.ic, gf: 'keine' }, '<span>' + esc(km.t) + '</span>');
      }).join('') + '</div>';
    }
    h += '<p class="klein" style="margin-top:16px">Die Merkliste liegt nur auf diesem Gerät, im Speicher des Browsers.' + (S.merkFluechtig ? ' Gerade lässt der Browser kein Speichern zu (privates Fenster?) – die Liste hält nur bis zum Schließen.' : '') + '</p></div>';
    main.innerHTML = h;
    zurueckScroll();
  }
  function seiteFehlt() { main.innerHTML = '<div class="seite fehler"><h2>Diese Seite gibt es nicht (mehr).</h2><p><a class="knopf" href="#/">Zur Übersicht</a></p></div>'; }
  function seiteNetzfehler() { main.innerHTML = '<div class="seite fehler"><h2>Konnte nicht geladen werden</h2><p>Keine Verbindung? Einmal geöffnete Kapitel gehen auch ohne Netz.</p><p><button class="knopf" type="button" data-neu="1">Nochmal versuchen</button></p></div>'; }

  /* ---------- Router ---------- */
  function aktuell() { return (location.hash || '#/').replace(/^#\/?/, ''); }
  var zurueckZiel = 0;
  function zurueckScroll() {
    var y = zurueckZiel; zurueckZiel = 0;
    window.scrollTo(0, y);
  }
  function direktLink(roh) {
    var id; try { id = decodeURIComponent(roh); } catch (e) { id = roh; }
    id = id.replace(/^kniff-/, '');
    main.innerHTML = lade('Kniff wird gesucht …');
    ixLaden().then(function (ix) {
      if ((location.hash || '').replace(/^#/, '') !== roh) return;
      if (ix[id]) history.replaceState(null, '', '#/n/' + encodeURIComponent(ix[id]) + '/' + encodeURIComponent(id));
      else history.replaceState(null, '', '#/');
      route();
      if (!ix[id]) toast('Diesen Kniff gibt es hier nicht (mehr).');
    }).catch(function () { seiteNetzfehler(); });
  }
  function route() {
    var roh = (location.hash || '').replace(/^#/, '');
    if (toastEl) toastEl.classList.remove('an');
    if (roh && roh.charAt(0) !== '/') return direktLink(roh); // geteilter Link: …/#k01 oder …/#kniff-k01
    var h = aktuell(), p = h.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    if (p[0] === 'heute') { var hd = kniffDesTages(); history.replaceState(null, '', hd ? kniffLink(hd.km.id, hd.k.id) : '#/'); return route(); }
    S.scroll[S.alt] = window.scrollY;
    zurueckZiel = S.scroll[h] || 0;
    S.alt = h;
    if (p[0] === 'k' && p[1]) { reiterAn(p[1]); seiteKapitel(p[1]); }
    else if (p[0] === 'n' && p[1] && p[2]) { reiterAn(p[1]); seiteKniff(p[1], p[2]); }
    else if (p[0] === 'suche') { reiterAn(null); seiteSuche(); setTimeout(function () { var e = document.getElementById('suchfeld'); if (e && !S.f.q && window.matchMedia('(hover:hover)').matches) e.focus(); }, 30); window.scrollTo(0, 0); }
    else if (p[0] === 'merk') { reiterAn(null); seiteMerk(); }
    else if (p[0] === 'finder') { reiterAn(null); seiteFinder(); window.scrollTo(0, 0); }
    else if (p[0] === 'rechner') { reiterAn(null); seiteRechner(p[1]); }
    else if (p[0] === 'kombinator') { reiterAn(null); seiteKombinator(); window.scrollTo(0, 0); }
    else { reiterAn(''); seiteStart(); zurueckScroll(); }
    document.title = titelFuer(p);
    messerAn(p[0]);
  }
  var messer = document.getElementById('messer');
  function messerAn(wz) {
    if (!messer) return;
    Array.prototype.forEach.call(messer.querySelectorAll('a[data-wz]'), function (x) {
      var ja = x.getAttribute('data-wz') === wz; x.classList.toggle('an', ja);
      if (ja) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
    });
  }
  function titelFuer(p) {
    var km = S.km[p[1]];
    if (p[0] === 'k' && km) return km.t + ' – Um die Ecke';
    if (p[0] === 'n' && km && S.kap[p[1]] && S.kap[p[1]].map[p[2]]) return S.kap[p[1]].map[p[2]].t + ' – Um die Ecke';
    if (p[0] === 'suche') return 'Suchen – Um die Ecke';
    if (p[0] === 'merk') return 'Merkliste – Um die Ecke';
    if (p[0] === 'finder') return 'Ich brauche … – Um die Ecke';
    if (p[0] === 'rechner') return 'Spar-Rechner – Um die Ecke';
    if (p[0] === 'kombinator') return 'Was ist da? – Um die Ecke';
    return 'Um die Ecke – das Handbuch der Abkürzungen';
  }

  /* ---------- Ereignisse ---------- */
  var tippZeit = 0;
  main.addEventListener('input', function (e) {
    if (e.target.id === 'suchfeld') {
      S.f.q = e.target.value; S.zeig = 40;
      clearTimeout(tippZeit); tippZeit = setTimeout(trefferZeig, 90);
    } else if (e.target.id === 'ffq') {
      S.ffq = e.target.value;
      clearTimeout(tippZeit); tippZeit = setTimeout(finderZeig, 40);
    } else if (e.target.id === 'reea' || e.target.id === 'reeb') {
      S.re[e.target.id === 'reea' ? 'ea' : 'eb'] = zahlLies(e.target.value); rechnerRechnen();
    } else if (e.target.id === 'fffeld') {
      var q = norm(e.target.value);
      Array.prototype.forEach.call(document.querySelectorAll('#ffliste > div'), function (el) { el.hidden = !!q && el.getAttribute('data-s').indexOf(q) < 0; });
    }
  });
  main.addEventListener('click', function (e) {
    var b = e.target.closest('button,a');
    if (!b) return;
    if (b.hasAttribute('data-teilen')) {
      var tid = b.getAttribute('data-teilen'), tp = aktuell().split('/'), tk = S.kap[decodeURIComponent(tp[1] || '')];
      teilen(tid, tk && tk.map[tid] ? tk.map[tid].t : 'Um die Ecke');
    } else if (b.hasAttribute('data-ffq')) {
      S.ffq = b.getAttribute('data-ffq'); var fq = document.getElementById('ffq'); if (fq) fq.value = S.ffq; finderZeig();
    } else if (b.hasAttribute('data-re')) {
      S.re.n = Math.max(0, Math.min(99, S.re.n + Number(b.getAttribute('data-re')))); rechnerRechnen();
    } else if (b.hasAttribute('data-takt')) {
      S.re.takt = b.getAttribute('data-takt');
      Array.prototype.forEach.call(document.querySelectorAll('[data-takt]'), function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-takt') === S.re.takt); });
      rechnerRechnen();
    } else if (b.hasAttribute('data-merk')) {
      var p = aktuell().split('/'), kap = decodeURIComponent(p[1]), id = b.getAttribute('data-merk');
      var k = S.kap[kap] && S.kap[kap].map[id];
      var an = merkUmschalten(kap, id, k ? k.t : id);
      b.setAttribute('aria-pressed', an); b.innerHTML = lesez(an) + '<span>' + (an ? 'Gemerkt' : 'Merken') + '</span>';
    } else if (b.hasAttribute('data-f')) {
      var n = b.getAttribute('data-f'); S.f[n] = !S.f[n]; b.setAttribute('aria-pressed', S.f[n]); S.zeig = 40; trefferZeig();
    } else if (b.hasAttribute('data-kap')) {
      var kid = b.getAttribute('data-kap'); S.f.kap = S.f.kap === kid ? '' : kid; S.zeig = 40;
      Array.prototype.forEach.call(document.querySelectorAll('[data-kap]'), function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-kap') === S.f.kap); });
      trefferZeig();
    } else if (b.hasAttribute('data-q')) {
      S.f.q = b.getAttribute('data-q'); var fe = document.getElementById('suchfeld'); if (fe) fe.value = S.f.q; trefferZeig();
    } else if (b.hasAttribute('data-mehr')) {
      S.zeig += 60; trefferZeig();
    } else if (b.hasAttribute('data-z')) {
      var z = b.getAttribute('data-z'); S.kb[z] = !S.kb[z]; b.setAttribute('aria-pressed', !!S.kb[z]);
      var kp = aktuell() === 'kombinator' ? 'daheim' : aktuell().split('/')[1]; if (S.kap[kp]) kombinatorZeig(S.kap[kp], S.km[kp]);
    } else if (b.hasAttribute('data-ut')) {
      e.preventDefault();
      var ziel = document.getElementById('ut-' + b.getAttribute('data-ut'));
      if (ziel) ziel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (b.hasAttribute('data-zurueck')) {
      // Zurück wie im Browser, wenn wir aus dem Kapitel kamen – so bleibt die Stelle erhalten
      if (S.vonKapitel && history.length > 1) { e.preventDefault(); history.back(); }
    } else if (b.hasAttribute('data-neu')) {
      route();
    }
  });
  main.addEventListener('change', function (e) {
    if (e.target.id === 'reid' && S.wz && S.wz.map[e.target.value]) {
      var x = S.wz.map[e.target.value];
      S.re = { id: x[1], n: x[9], takt: x[8], ea: null, eb: null };
      history.replaceState(null, '', '#/rechner/' + encodeURIComponent(x[1])); S.alt = aktuell();
      rechnerKarte();
    }
  });
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.getAttribute('data-fb')) {
      var fig = t.closest('figure'); if (fig) fig.outerHTML = '<p class="klein" style="margin:10px 16px 0">Das Foto ließ sich gerade nicht laden.</p>';
    }
  }, true);
  window.addEventListener('hashchange', function () {
    var vorher = S.alt;
    S.vonKapitel = /^k\//.test(vorher) && /^n\//.test(aktuell());
    route();
  });

  /* ---------- Start ---------- */
  holeJSON('daten/start.json').then(function (d) {
    S.start = d; d.kap.forEach(function (km, i) { km.nr = i + 1; S.km[km.id] = km; });
    baueReiter(); merkZeig(); route();
    // Erst wenn alles steht: das Kapitel des ersten Kniffs leise vorladen (klein, beschleunigt den ersten Tipp)
    setTimeout(function () {
      if (aktuell() !== '') return;
      var hd = kniffDesTages(), kid = hd ? hd.km.id : (d.kap[0] && d.kap[0].id);
      if (kid) kapitel(kid).catch(function () {});
    }, 1500);
  }).catch(function () {
    main.innerHTML = '<div class="seite fehler"><h2>Das Handbuch konnte nicht geladen werden</h2><p>Bitte Verbindung prüfen und neu laden.</p><p><button class="knopf" type="button" onclick="location.reload()">Neu laden</button></p></div>';
  });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
