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
  function stil(km) { return '--c:' + km.f + ';--ct:' + km.ti; }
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
  function warn() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 22 20H2z"/><path d="M12 10v4M12 17.2v.1"/></svg>'; }
  function halt() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/></svg>'; }
  function pfeilL() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>'; }
  function lesez(voll) { return '<svg viewBox="0 0 24 24" fill="' + (voll ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>'; }
  function aussen() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'; }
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
      '<span class="band">' + MOTIV(km.ic) + esc(km.t) + '<em>Kniff des Kapitels</em></span>' +
      '<span class="inhalt">' + MOTIV(t.ic || km.ic) + '<span><h3>' + esc(t.t) + '</h3><p>' + esc(t.z || '') + '</p></span></span>' +
      '<span class="fuss">' + sparMarken(t, true) + belegMarke(t) + gefahrMarke(t) + '</span></a>';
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
      h += '<a href="#/k/' + km.id + '" data-k="' + km.id + '" style="' + stil(km) + '">' + MOTIV(km.ic) + esc(km.t) + '</a>';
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
    h += '<div class="abschnitt"><h2>Kniff des Kapitels</h2><span>der stärkste je Kapitel</span></div><div class="raster">';
    S.start.kap.forEach(function (km) { h += topKarte(km, km.top); });
    h += '</div><div class="abschnitt"><h2>Alle Kapitel</h2><span>' + z.kniffe + ' Kniffe</span></div><div class="kapliste">';
    S.start.kap.forEach(function (km) {
      h += '<a class="kap" style="' + stil(km) + '" href="#/k/' + km.id + '">' + MOTIV(km.ic) + '<span><b>' + esc(km.t) + '</b><small>' + esc(km.kurz) + '</small></span><span class="anz">' + km.n + '</span></a>';
    });
    h += '</div>' + fussnote() + '</div>';
    main.innerHTML = h;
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
      var fw = d.kn.filter(function (k) { return k.gf === 'finger_weg'; });
      var h = '<div class="seite" style="' + stil(km) + '">';
      h += '<header class="kapkopf"><div><h1>' + esc(km.t) + '</h1><p>' + esc(km.kurz) + '</p><p style="font-size:14px">' + d.kn.length + ' Kniffe' + (fw.length ? ' · ' + fw.length + '× Finger weg' : '') + '</p></div>' + MOTIV(km.ic) + '</header>';
      var uts = d.ut.filter(function (u) { return u.ids.some(function (i) { return d.map[i] && d.map[i].gf !== 'finger_weg'; }); });
      h += '<nav class="uts" aria-label="Unterthemen">';
      uts.forEach(function (u) { h += '<a href="#/k/' + id + '" data-ut="' + esc(u.id) + '">' + esc(u.t) + '</a>'; });
      if (fw.length) h += '<a href="#/k/' + id + '" data-ut="fingerweg" style="color:var(--rot)">Finger weg</a>';
      if (d.kb) h += '<a href="#/k/' + id + '" data-ut="kombinator">Was ist da?</a>';
      if (d.ff) h += '<a href="#/k/' + id + '" data-ut="finder">Ich brauche …</a>';
      h += '</nav>';
      h += '<div class="abschnitt" style="margin-top:12px"><h2>Kniff des Kapitels</h2></div>' + topKarte(km, d.map[d.top] || km.top);
      if (d.dw && d.dw.length) {
        h += '<section class="kasten"><h2>So denkt man um die Ecke</h2><ol class="denk">';
        d.dw.forEach(function (x, i) { h += '<li><i>' + (i + 1) + '</i><span><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></span></li>'; });
        h += '</ol></section>';
      }
      uts.forEach(function (u) {
        var ks = u.ids.map(function (i) { return d.map[i]; }).filter(function (k) { return k && k.gf !== 'finger_weg'; });
        h += '<section class="ut" id="ut-' + esc(u.id) + '"><h2>' + esc(u.t) + '</h2>' + (u.b ? '<p class="ub">' + esc(u.b) + '</p>' : '') + '<div class="zeilen">';
        ks.forEach(function (k) { h += zeile(km, k); });
        h += '</div></section>';
      });
      if (d.kb) h += kombinatorHTML(d, km);
      if (d.ff) h += finderHTML(d, km);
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
    return h + '</div></section>';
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
    var fw = k.gf === 'finger_weg', gemerkt = istGemerkt(k.id), s = spar(k);
    var h = '<article class="seite karte" style="' + stil(km) + '">';
    h += '<div class="band"><a href="#/k/' + km.id + '" data-zurueck="1">' + pfeilL() + esc(km.t) + '</a>' +
      '<button type="button" class="merk" data-merk="' + esc(k.id) + '" aria-pressed="' + gemerkt + '">' + lesez(gemerkt) + '<span>' + (gemerkt ? 'Gemerkt' : 'Merken') + '</span></button></div>';
    if (k.my) h += '<div class="stempel" aria-hidden="true">Mythos</div>';
    h += '<header class="k-kopf"><div><h1>' + esc(k.t) + '</h1>' + (k.z ? '<p class="ziel">' + esc(k.z) + '</p>' : '') + '</div>' + MOTIV(k.ic || km.ic, '', 'Zeichnung') + '</header>';
    h += '<div class="k-marken">' + belegMarke(k) + gefahrMarke(k) + (k.my ? '<span class="marke-m">Mythos</span>' : '') + (k.me ? '<span class="marke-e">nur mit Erwachsenen</span>' : '') + (k.bw ? '<span class="marke-g" style="background:var(--karte2);color:var(--tinte)">beste Wahl</span>' : '') + '</div>';
    if (k.bi) {
      h += '<figure class="foto"><img src="' + esc(k.bi.th) + '" alt="' + esc(k.t) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fb="1" width="480" height="360">' +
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
      h += '<div class="vergleich">' + (k.u ? '<div class="v-meist"><h3>Die meisten machen …</h3><p>' + esc(k.u) + '</p></div>' : '') +
        '<div class="v-kniff"><h3>' + MOTIV('pfeil') + 'Der Kniff</h3><p>' + esc(k.k) + '</p></div></div>';
      var zb = balken('Kosten', k.ea, k.eb, eur, 'mit dem Kniff; ein fairer Vergleichspreis fehlt') + balken('Zeit', k.ma, k.mb, min, 'mit dem Kniff');
      if (zb || k.eh || k.mh) {
        h += '<div class="zahlenblock">' + zb + '</div>';
        if (s.e > 0 || s.m > 0) h += '<p class="klein" style="font-weight:700;color:var(--tinte)">Ersparnis: ' + [s.e > 0 ? eur(s.e) : '', s.m > 0 ? min(s.m) : ''].filter(Boolean).join(' und ') + (k.ea && s.e > 0 ? ' (' + Math.round(s.e / k.ea * 100) + ' % weniger)' : '') + '</p>';
        if (k.eh) h += '<p class="klein"><b>So gerechnet:</b> ' + esc(k.eh) + '</p>';
        if (k.mh) h += '<p class="klein"><b>Zeit:</b> ' + esc(k.mh) + '</p>';
      }
      if (k.s && k.s.length) {
        h += '<section class="teil"><h2>So geht’s</h2><ol class="schritte">' + k.s.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ol></section>';
      }
      if (k.w) h += '<details class="warum"><summary>' + (k.my ? 'Warum der Mythos nicht stimmt' : 'Warum es dasselbe ist') + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div><p>' + absatz(k.w) + '</p></div></details>';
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
    t.innerHTML = '<div class="zeilen">' + zeig.map(function (o) {
      var x = o[0], km = S.km[x[1]];
      var k = { id: x[0], t: x[2], ic: x[10], gf: ['keine', 'vorsicht', 'finger_weg'][x[8]], my: x[9] };
      var extra = '<span>' + esc(km.t) + '</span>';
      if (x[4] > 0) k.ea = x[4], k.eb = 0;
      var hh = zeile(km, k, extra);
      if (x[4] > 0) hh = hh.replace('<span class="e">gratis</span>', '').replace('<span class="mini">', '<span class="mini"><span class="e">−' + eur(x[4]) + '</span>').replace(/<span class="e">−[^<]*<\/span>(?=<span class="e">−)/, '');
      if (x[6] > 0) hh = hh.replace('<span class="mini">', '<span class="mini"><span>−' + min(x[6]) + '</span>');
      else if (x[5] != null && x[8] < 2) hh = hh.replace('<span class="mini">', '<span class="mini"><span>' + min(x[5]) + '</span>');
      return hh;
    }).join('') + '</div>' + (r.length > S.zeig ? '<p class="mehr"><button type="button" class="knopf" data-mehr="1">' + (r.length - S.zeig) + ' weitere zeigen</button></p>' : '');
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
  function route() {
    var h = aktuell(), p = h.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    S.scroll[S.alt] = window.scrollY;
    zurueckZiel = S.scroll[h] || 0;
    S.alt = h;
    if (p[0] === 'k' && p[1]) { reiterAn(p[1]); seiteKapitel(p[1]); }
    else if (p[0] === 'n' && p[1] && p[2]) { reiterAn(p[1]); seiteKniff(p[1], p[2]); }
    else if (p[0] === 'suche') { reiterAn(null); seiteSuche(); setTimeout(function () { var e = document.getElementById('suchfeld'); if (e && !S.f.q && window.matchMedia('(hover:hover)').matches) e.focus(); }, 30); window.scrollTo(0, 0); }
    else if (p[0] === 'merk') { reiterAn(null); seiteMerk(); }
    else { reiterAn(''); seiteStart(); zurueckScroll(); }
    document.title = titelFuer(p);
  }
  function titelFuer(p) {
    var km = S.km[p[1]];
    if (p[0] === 'k' && km) return km.t + ' – Um die Ecke';
    if (p[0] === 'n' && km && S.kap[p[1]] && S.kap[p[1]].map[p[2]]) return S.kap[p[1]].map[p[2]].t + ' – Um die Ecke';
    if (p[0] === 'suche') return 'Suchen – Um die Ecke';
    if (p[0] === 'merk') return 'Merkliste – Um die Ecke';
    return 'Um die Ecke – das Handbuch der Abkürzungen';
  }

  /* ---------- Ereignisse ---------- */
  var tippZeit = 0;
  main.addEventListener('input', function (e) {
    if (e.target.id === 'suchfeld') {
      S.f.q = e.target.value; S.zeig = 40;
      clearTimeout(tippZeit); tippZeit = setTimeout(trefferZeig, 90);
    } else if (e.target.id === 'fffeld') {
      var q = norm(e.target.value);
      Array.prototype.forEach.call(document.querySelectorAll('#ffliste > div'), function (el) { el.hidden = !!q && el.getAttribute('data-s').indexOf(q) < 0; });
    }
  });
  main.addEventListener('click', function (e) {
    var b = e.target.closest('button,a');
    if (!b) return;
    if (b.hasAttribute('data-merk')) {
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
      var kp = aktuell().split('/')[1]; if (S.kap[kp]) kombinatorZeig(S.kap[kp], S.km[kp]);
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
    S.start = d; d.kap.forEach(function (km) { S.km[km.id] = km; });
    baueReiter(); merkZeig(); route();
    // Erst wenn alles steht: das Kapitel des ersten Kniffs leise vorladen (klein, beschleunigt den ersten Tipp)
    setTimeout(function () { if (aktuell() === '' && d.kap[0]) kapitel(d.kap[0].id).catch(function () {}); }, 1500);
  }).catch(function () {
    main.innerHTML = '<div class="seite fehler"><h2>Das Handbuch konnte nicht geladen werden</h2><p>Bitte Verbindung prüfen und neu laden.</p><p><button class="knopf" type="button" onclick="location.reload()">Neu laden</button></p></div>';
  });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
