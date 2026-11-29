/* Hit-Archiv – Original-Finder für Chart-Hits. Ohne Bibliotheken. */
(function () {
  'use strict';

  var BASIS_URL = 'https://hit-archiv.pages.dev/';
  var JZ = [1960, 1970, 1980, 1990, 2000, 2010, 2020];
  var INFO = {
    1960: { k: '60er', name: 'Die 60er', von: '1960–1969', zeile: 'Beat, Schlager und Twist', theme: '#f4ead3' },
    1970: { k: '70er', name: 'Die 70er', von: '1970–1979', zeile: 'Disco, Glam-Rock und Schlager', theme: '#2f1c12' },
    1980: { k: '80er', name: 'Die 80er', von: '1980–1989', zeile: 'Neue Deutsche Welle, Synthpop und Rock', theme: '#140a2b', gross: true },
    1990: { k: '90er', name: 'Die 90er', von: '1990–1999', zeile: 'Eurodance, Pop und Rap', theme: '#fff4c7', gross: true },
    2000: { k: '00er', name: 'Die 2000er', von: '2000–2009', zeile: 'Pop, R&B und Castingshows', theme: '#d9e4f2' },
    2010: { k: '10er', name: 'Die 2010er', von: '2010–2019', zeile: 'EDM, Streaming und Deutschrap', theme: '#f3efe8' },
    2020: { k: '20er', name: 'Die 2020er', von: '2020–2026', zeile: 'Deutschrap, Pop und Viral-Hits', theme: '#0c0e13' }
  };
  var LAND = { DE: 'Deutschland', UK: 'Großbritannien', US: 'USA' };
  var STUFE = {
    1: { name: 'Original', unter: 'Erstveröffentlichung' },
    2: { name: 'Nächstes Original', unter: 'weitere Original-Ausgabe' },
    3: { name: 'Compilation', unter: 'nur letzter Ausweg' }
  };
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  /* ---------- Motive (gezeichnet, keine Bilder) ---------- */
  var MOTIV = {
    1960: '<svg class="bild" viewBox="0 0 200 160" aria-hidden="true"><circle cx="142" cy="58" r="52" fill="#e9b44c"/><g fill="#1f8a80"><circle cx="62" cy="26" r="14"/><circle cx="79" cy="38" r="14"/><circle cx="73" cy="59" r="14"/><circle cx="51" cy="59" r="14"/><circle cx="45" cy="38" r="14"/></g><circle cx="62" cy="44" r="9" fill="#fff4d6"/><circle cx="142" cy="62" r="40" fill="#2b1d12"/><circle cx="142" cy="62" r="32" fill="none" stroke="#5a4636" stroke-width="1.2"/><circle cx="142" cy="62" r="25" fill="none" stroke="#5a4636" stroke-width="1.2"/><circle cx="142" cy="62" r="16" fill="#e4572e"/><circle cx="142" cy="62" r="7" fill="#f4ead3"/><g fill="#e4572e"><circle cx="30" cy="112" r="4"/><circle cx="44" cy="112" r="4"/><circle cx="58" cy="112" r="4"/><circle cx="37" cy="124" r="4"/><circle cx="51" cy="124" r="4"/></g></svg>',
    1970: '<svg class="bild" viewBox="0 0 200 160" aria-hidden="true"><defs><clipPath id="c70"><path d="M64 104 A66 66 0 0 1 196 104 Z"/></clipPath></defs><g clip-path="url(#c70)"><rect x="60" y="36" width="140" height="15" fill="#f7c548"/><rect x="60" y="51" width="140" height="15" fill="#f5a733"/><rect x="60" y="66" width="140" height="13" fill="#f28c28"/><rect x="60" y="79" width="140" height="13" fill="#d96a33"/><rect x="60" y="92" width="140" height="12" fill="#c8553d"/></g><path d="M54 0v20" stroke="#d8b48c" stroke-width="2"/><circle cx="54" cy="44" r="24" fill="#cfc6b6"/><g fill="none" stroke="#7d7264" stroke-width="1.3"><ellipse cx="54" cy="44" rx="24" ry="8"/><ellipse cx="54" cy="44" rx="24" ry="17"/><ellipse cx="54" cy="44" rx="8" ry="24"/><ellipse cx="54" cy="44" rx="17" ry="24"/><path d="M30 44h48M54 20v48"/></g><path d="M44 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/><path d="M92 18l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#f7c548"/><path d="M24 86l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#f7c548"/></svg>',
    1980: '<svg class="bild" viewBox="0 0 200 160" aria-hidden="true"><defs><linearGradient id="g80" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset=".55" stop-color="#ff2e97"/><stop offset="1" stop-color="#b43dff"/></linearGradient></defs><circle cx="128" cy="68" r="52" fill="url(#g80)"/><g fill="#140a2b"><rect x="70" y="76" width="120" height="3"/><rect x="70" y="86" width="120" height="4"/><rect x="70" y="97" width="120" height="5"/><rect x="70" y="108" width="120" height="7"/></g><g stroke="#22e4ff" stroke-width="1.6" opacity=".9"><path d="M0 122h200"/><path d="M0 132h200M0 145h200" opacity=".7"/><path d="M128 122L40 160M128 122L84 160M128 122v38M128 122l44 38M128 122l88 38M128 122L0 150"/></g></svg>',
    1990: '<svg class="bild" viewBox="0 0 200 160" aria-hidden="true"><polygon points="114,18 168,104 60,104" fill="#6b2fd6"/><circle cx="160" cy="42" r="24" fill="#ffd400" stroke="#1d1033" stroke-width="4"/><path d="M34 134q14-20 28 0t28 0t28 0t28 0" fill="none" stroke="#00a99d" stroke-width="8" stroke-linecap="round"/><g fill="#ff4f9a"><circle cx="40" cy="36" r="5"/><circle cx="58" cy="50" r="5"/><circle cx="34" cy="62" r="5"/></g><rect x="150" y="100" width="32" height="32" fill="none" stroke="#1d1033" stroke-width="4" transform="rotate(18 166 116)"/><path d="M92 120l10 10M102 120l-10 10" stroke="#1d1033" stroke-width="4" stroke-linecap="round"/></svg>',
    2000: '<svg class="bild" viewBox="0 0 200 160" aria-hidden="true"><defs><linearGradient id="g00" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7faff"/><stop offset=".33" stop-color="#b8c6db"/><stop offset=".48" stop-color="#c9f0ff"/><stop offset=".6" stop-color="#ffd6f5"/><stop offset=".72" stop-color="#d7ffd0"/><stop offset="1" stop-color="#8fa3c2"/></linearGradient><radialGradient id="o00" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#7fb2ff"/><stop offset="1" stop-color="#1f6fff"/></radialGradient></defs><circle cx="134" cy="62" r="54" fill="url(#g00)" stroke="#8fa3c2" stroke-width="2"/><circle cx="134" cy="62" r="17" fill="#d9e4f2" stroke="#8fa3c2" stroke-width="2"/><circle cx="134" cy="62" r="6" fill="#fff" stroke="#8fa3c2"/><path d="M98 30a50 50 0 0 1 36-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/><circle cx="56" cy="112" r="28" fill="url(#o00)"/><ellipse cx="48" cy="100" rx="11" ry="6" fill="#fff" opacity=".75"/></svg>',
    2010: '<svg class="bild" viewBox="0 0 200 160" aria-hidden="true"><circle cx="140" cy="60" r="48" fill="#ff6f61"/><path d="M128 38l34 22-34 22z" fill="#fff"/><g fill="#233142"><rect x="34" y="102" width="12" height="40" rx="3"/><rect x="52" y="84" width="12" height="58" rx="3"/><rect x="70" y="110" width="12" height="32" rx="3"/><rect x="88" y="94" width="12" height="48" rx="3"/></g><path d="M150 116h32l-16 28z" fill="#2fbf94"/></svg>',
    2020: '<svg class="bild" viewBox="0 0 200 160" aria-hidden="true"><defs><radialGradient id="g20" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#c6ff3d"/><stop offset=".45" stop-color="#b18cff"/><stop offset="1" stop-color="#5b3df5"/></radialGradient></defs><path d="M122 12c40-6 76 26 68 66-6 38-42 52-72 44-32-8-46-36-38-66 6-24 20-40 42-44z" fill="url(#g20)"/><g fill="#c6ff3d"><rect x="112" y="136" width="6" height="16" rx="3"/><rect x="124" y="130" width="6" height="28" rx="3"/><rect x="136" y="124" width="6" height="36" rx="3"/><rect x="148" y="132" width="6" height="22" rx="3"/><rect x="160" y="126" width="6" height="32" rx="3"/><rect x="172" y="134" width="6" height="18" rx="3"/><rect x="184" y="130" width="6" height="26" rx="3"/></g></svg>'
  };
  var LOGO = '<svg class="marke-logo" viewBox="0 0 512 512" aria-hidden="true"><defs><linearGradient id="lg-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a2560"/><stop offset="1" stop-color="#140e1d"/></linearGradient><linearGradient id="lg-lb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".5" stop-color="#ff5e62"/><stop offset="1" stop-color="#ff2e97"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#lg-bg)"/><circle cx="236" cy="236" r="170" fill="#09090c"/><g fill="none" stroke="#2a2833" stroke-width="4"><circle cx="236" cy="236" r="150"/><circle cx="236" cy="236" r="128"/><circle cx="236" cy="236" r="106"/><circle cx="236" cy="236" r="86"/></g><circle cx="236" cy="236" r="62" fill="url(#lg-lb)"/><circle cx="236" cy="236" r="11" fill="#09090c"/><circle cx="352" cy="352" r="80" fill="#ffffff" fill-opacity=".14" stroke="#f7c548" stroke-width="24"/><path d="M410 410l52 52" stroke="#f7c548" stroke-width="36" stroke-linecap="round"/><path d="M316 354l26 26 50-54" fill="none" stroke="#4ee28a" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Hilfen ---------- */
  var main = document.getElementById('haupt');
  var sheet = document.getElementById('sheet');
  var sheetInhalt = sheet.querySelector('.sheet-inhalt');
  var toastEl = document.getElementById('toast');
  var themaMeta = document.querySelector('meta[name="theme-color"]');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function sicher(u) { return /^https:\/\/[^\s"'<>]+$/.test(String(u || '')) ? u : null; }
  function norm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { /* alte Browser */ }
    return s.replace(/ß/g, 'ss').replace(/[’‘`´']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function jzVon(j) { return Math.floor(j / 10) * 10; }
  function datum(s) {
    if (!s) return '';
    var m = String(s).match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
    if (!m) return esc(s);
    if (m[3]) return (+m[3]) + '.' + (+m[2]) + '.' + m[1];
    return MONATE[+m[2] - 1] + ' ' + m[1];
  }
  function icon(n) { return '<svg aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function warte(cb) { (window.requestIdleCallback || function (f) { return setTimeout(f, 60); })(cb); }

  var toastZeit = 0;
  function toast(text, knopf, fn) {
    toastEl.innerHTML = '<span>' + esc(text) + '</span>' + (knopf ? '<button type="button">' + esc(knopf) + '</button>' : '');
    if (knopf && fn) toastEl.querySelector('button').onclick = function () { toastEl.classList.remove('an'); fn(); };
    toastEl.classList.add('an');
    clearTimeout(toastZeit);
    toastZeit = setTimeout(function () { toastEl.classList.remove('an'); }, knopf ? 7000 : 2600);
  }

  /* ---------- Daten (erst bei Bedarf) ---------- */
  var speicher = {};
  function json(url) {
    if (!speicher[url]) {
      speicher[url] = fetch(url).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).catch(function (e) { delete speicher[url]; throw e; });
    }
    return speicher[url];
  }
  var META = null;
  function ladeMeta() { return json('daten/meta.json').then(function (m) { META = m; return m; }); }
  var JZDATEN = {};
  function ladeJz(jz) {
    return json('daten/' + jz + '.json').then(function (d) {
      if (!d._id) { d._id = {}; d.lieder.forEach(function (x) { d._id[x.id] = x; }); }
      JZDATEN[jz] = d;
      return d;
    });
  }
  var INDEX = null, IDX = {};
  function ladeIndex() {
    return json('daten/suche.json').then(function (arr) {
      if (!INDEX) {
        INDEX = arr.map(function (r) {
          return { id: r[0], t: r[1], a: r[2], j: r[3], jz: r[4], ld: r[5] ? r[5].split(',') : [], bp: r[6] || null, cov: r[7],
            h: ' ' + norm(r[1] + ' ' + r[2] + ' ' + r[3]), nt: ' ' + norm(r[1]), na: ' ' + norm(r[2]) };
        });
        INDEX.forEach(function (x) { IDX[x.id] = x; });
      }
      return INDEX;
    });
  }
  function liedAusGeladenen(id) {
    for (var k in JZDATEN) { if (JZDATEN[k]._id[id]) return JZDATEN[k]._id[id]; }
    return null;
  }

  /* ---------- Merkliste ---------- */
  var MERK = { v: 1, will: {}, habe: {}, z: 0 };
  var merkWarnung = false;
  function merkZahl(art) { return Object.keys(MERK[art]).length; }
  function merkZaehler() {
    var n = merkZahl('will');
    Array.prototype.forEach.call(document.querySelectorAll('[data-merkzahl]'), function (el) { el.textContent = n ? String(n) : ''; });
    var mk = document.querySelector('.merk-zahlen');
    if (mk) mk.innerHTML = '<span><b>' + n + '</b> Will ich kaufen</span><span><b>' + merkZahl('habe') + '</b> Habe ich</span>';
  }
  function merkKnoepfe(id) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-merk][data-id="' + id + '"]'), function (b) {
      b.setAttribute('aria-pressed', MERK[b.getAttribute('data-merk')][id] ? 'true' : 'false');
    });
  }
  function merkUmschalten(art, id) {
    var d = liedAusGeladenen(id) || IDX[id];
    if (!d) return;
    var andere = art === 'will' ? 'habe' : 'will';
    var text;
    if (MERK[art][id]) {
      delete MERK[art][id];
      text = art === 'will' ? 'Aus „Will ich kaufen“ entfernt' : 'Aus „Habe ich“ entfernt';
    } else {
      MERK[art][id] = { t: d.t, a: d.a, j: d.j, jz: jzVon(d.j), z: Date.now() };
      if (MERK[andere][id]) { delete MERK[andere][id]; }
      text = art === 'will' ? 'Gemerkt: Will ich kaufen' : 'Abgehakt: Habe ich';
    }
    merkKnoepfe(id);
    merkZaehler();
    Merk.speichern(MERK).then(function (ok) {
      if (!ok && !merkWarnung) {
        merkWarnung = true;
        toast('Dieser Browser erlaubt gerade keine Speicherung – die Merkliste gilt nur bis zum Schließen.');
      } else { toast(text); }
    });
    if (aktuelleBasis === '/merk') warte(zeichneMerk);
  }

  /* ---------- Karten ---------- */
  function hauptChart(d) {
    var mitP = (d.c || []).filter(function (e) { return e.p; });
    mitP.sort(function (a, b) { return a.p - b.p || (b.w1 || 0) - (a.w1 || 0); });
    return mitP[0] || (d.c || [])[0] || null;
  }
  function jahrIn(d, jz) {
    var js = (d.jj || [d.j]).filter(function (j) { return !jz || jzVon(j) === jz; });
    return js.length ? Math.min.apply(null, js) : d.j;
  }
  function kurzErkl(d) {
    var e = d.e || {};
    var teile = [esc(e.a || 'Veröffentlichung')];
    if (e.t && norm(e.t) !== norm(d.t)) teile[0] += ' „' + esc(e.t) + '“';
    if (e.j) teile.push(esc(e.j));
    if (e.lb) teile.push(esc(e.lb));
    return 'Erstveröffentlichung: ' + teile.join(' · ');
  }
  function stufeLabel(k, d) {
    if (k.s === 3) return 'nur letzter Ausweg';
    var m = (k.h || '').match(/„([^“]+)“/g) || [];
    for (var i = 0; i < m.length; i++) {
      var n = m[i].slice(1, -1);
      if (norm(n) !== norm(d.t)) return (/Album/.test(k.h) ? 'Album ' : '') + '„' + n + '“';
    }
    if (d.alb && d.alb.t) return 'Album „' + d.alb.t + '“';
    return 'weitere Ausgabe';
  }
  function plakette(s) { return '<span class="stufe s' + s + '"><i>' + s + '</i>' + STUFE[s].name + '</span>'; }
  function chartZeile(e) {
    var t = [];
    if (e.p) t.push('Platz ' + e.p);
    if (e.w1) t.push(e.w1 + (e.w1 === 1 ? ' Woche' : ' Wochen') + ' auf Platz 1');
    if (e.wc) t.push(e.wc + ' Wochen in den Charts');
    if (e.ab) t.push('erstmals Platz 1: ' + datum(e.ab));
    if (e.jp) t.push('Jahreswertung' + (e.jj ? ' ' + e.jj : '') + ': Platz ' + e.jp);
    var z = '<li><span class="land-kz" title="' + esc(LAND[e.l] || e.l) + '">' + esc(e.l) + '</span><span>' + esc(t.join(' · ') || 'in den Charts') + (e.n ? '<br><small class="hinweis-klein">' + esc(e.n) + '</small>' : '') + '</span></li>';
    return z;
  }
  function quelleText(u) {
    try {
      var url = new URL(u);
      var seg = decodeURIComponent(url.pathname.split('/').filter(Boolean).pop() || url.hostname);
      seg = seg.replace(/_/g, ' ');
      var sprache = url.hostname.split('.')[0];
      return { t: seg, s: /^(de|en|fr|it|es|nl)$/.test(sprache) ? sprache : url.hostname };
    } catch (e) { return { t: u, s: '' }; }
  }

  function karteHtml(d, jz, ort) {
    var id = d.id;
    var ks = (d.k || []).filter(function (k) { return sicher(k.u); });
    var k1 = ks.filter(function (k) { return k.s === 1; })[0] || ks[0];
    // Auf der Karte je Stufe nur ein Knopf (erste Stufe 2, erste Stufe 3); alle Wege stehen im Hintergrund
    var weitere = [2, 3].map(function (st) { return ks.filter(function (k) { return k !== k1 && k.s === st; })[0]; }).filter(Boolean);
    var hc = hauptChart(d);
    var jahr = jahrIn(d, jz);
    var andereJahre = (d.jj || []).filter(function (j) { return j !== jahr; });
    var did = 'd-' + ort + '-' + id;
    var h = '<article class="karte" data-id="' + id + '">';
    h += '<div class="k-oben"><span class="pille jahr">' + jahr + '</span>';
    if (hc) {
      if (hc.p) h += '<span class="pille land">Platz ' + hc.p + ' · <b>' + esc(hc.l) + '</b></span>';
      else if (hc.jp) h += '<span class="pille land">Jahres-Platz ' + hc.jp + ' · <b>' + esc(hc.l) + '</b></span>';
      if (hc.w1) h += '<span class="pille">' + hc.w1 + ' Wo. auf Platz 1</span>';
    }
    (d.ld || []).forEach(function (l) { if (!hc || l !== hc.l) h += '<span class="pille">auch ' + esc(l) + '</span>'; });
    h += d.si === 'g'
      ? '<span class="plak-si g" title="Erscheinungsdaten aus den verlinkten Quellen">' + icon('pruef') + 'geprüft</span>'
      : '<span class="plak-si w" title="Nicht in einer gelesenen Quelle bestätigt">' + icon('wissen') + 'aus Wissen</span>';
    h += '</div>';
    h += '<h3 class="k-titel kopf-schrift">' + esc(d.t) + '</h3><p class="k-int">' + esc(d.a) + (andereJahre.length ? ' <small>· auch ' + andereJahre.join(', ') + '</small>' : '') + '</p>';
    if (k1) {
      h += '<a class="kauf-gross" href="' + esc(k1.u) + '" target="_blank" rel="noopener noreferrer">' + plakette(k1.s) +
        '<span class="kauf-txt"><b>' + (k1.s === 3 ? 'Compilation suchen' : 'Original kaufen') + '</b><small>' + kurzErkl(d) + '</small></span>' + icon('pfeil') + '</a>';
    }
    if (weitere.length) {
      h += '<div class="leiter" aria-label="Wenn das Original fehlt">';
      weitere.forEach(function (k) {
        h += '<a class="s' + k.s + '" href="' + esc(k.u) + '" target="_blank" rel="noopener noreferrer"><span class="nr">' + k.s + '</span><span>' + STUFE[k.s].name + '<small>' + esc(stufeLabel(k, d)) + '</small></span></a>';
      });
      h += '</div>';
    }
    var vurl = sicher(d.v && (d.v.o || d.v.s));
    h += '<div class="aktionen">';
    if (vurl) h += '<a class="knopf video" href="' + esc(vurl) + '" target="_blank" rel="noopener noreferrer">' + icon('play') + '<span>' + (d.v.o ? 'Video<span class="off">offiziell</span>' : 'Video suchen') + '</span></a>';
    else h += '<span></span>';
    h += '<button type="button" class="knopf will" data-merk="will" data-id="' + id + '" aria-pressed="' + (MERK.will[id] ? 'true' : 'false') + '">' + icon('korb') + 'Will ich kaufen</button>';
    h += '<button type="button" class="knopf habe" data-merk="habe" data-id="' + id + '" aria-pressed="' + (MERK.habe[id] ? 'true' : 'false') + '">' + icon('haken') + 'Habe ich</button>';
    h += '</div>';
    var offen = ort === 'sheet';
    h += '<button type="button" class="mehr" data-mehr="' + did + '" aria-expanded="' + offen + '" aria-controls="' + did + '">Hintergrund &amp; Kaufweg ' + icon('auf') + '</button>';
    h += '<div class="details" id="' + did + '"' + (offen ? '' : ' hidden') + ' data-voll="' + (offen ? '1' : '') + '">' + (offen ? detailsHtml(d, jz) : '') + '</div>';
    h += '</article>';
    return h;
  }

  function detailsHtml(d, jz) {
    var h = '';
    if (d.hg) h += '<h4>Hintergrund</h4><p>' + esc(d.hg) + '</p>';
    if (d.vo) h += '<p class="cover-hinweis"><b>Neue Fassung eines älteren Lieds.</b> Ur-Fassung: ' + esc(d.vo) + '. Der Kauf-Knopf führt zur Hit-Fassung.</p>';
    h += '<h4>So kommst du zum Original</h4><ul class="stufen-liste">';
    (d.k || []).forEach(function (k) {
      var u = sicher(k.u);
      if (!u) return;
      h += '<li>' + plakette(k.s) + '<div>' + (k.h ? esc(k.h) : esc(STUFE[k.s].unter)) +
        '<br><a class="such" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">Im Shop suchen ' + icon('pfeil') + '</a></div></li>';
    });
    h += '</ul><p class="hinweis-klein">Die Knöpfe öffnen eine Suche im Musik-Shop. Ob die Original-Ausgabe dort digital angeboten wird, ist nicht geprüft – bitte im Shop auf Interpret und Erscheinungsjahr achten, keine Neuaufnahme und kein Sampler, solange es das Original gibt.</p>';
    var e = d.e || {};
    var ev = [];
    if (e.a) ev.push(esc(e.a) + (e.t ? ' „' + esc(e.t) + '“' : ''));
    if (e.d) ev.push(datum(e.d)); else if (e.j) ev.push(esc(e.j));
    if (e.lb) ev.push('Label: ' + esc(e.lb));
    if (e.bs) ev.push('B-Seite: „' + esc(e.bs) + '“');
    if (ev.length) h += '<h4>Erstveröffentlichung</h4><p>' + ev.join(' · ') + (d.alb ? '<br>Ursprüngliches Album: „' + esc(d.alb.t) + '“' + (d.alb.j ? ' (' + d.alb.j + ')' : '') : '') + '</p>';
    if (d.nt && d.nt.length) h += d.nt.map(function (n) { return '<p class="hinweis-klein">' + esc(n) + '</p>'; }).join('');
    if (d.c && d.c.length) h += '<h4>Charts</h4><ul class="chart-liste">' + d.c.map(chartZeile).join('') + '</ul>';
    h += mehrEntdecken(d, jz);
    if (d.aus) h += '<h4>Warum in der Liste</h4><p>' + esc(d.aus) + '</p>';
    h += '<h4>Video</h4><p class="hinweis-klein">' + (d.v && d.v.o
      ? 'Offizielles Musikvideo: Der Link stammt aus der Quelle und wurde nicht abgerufen.'
      : 'Kein geprüfter Video-Link – der Knopf öffnet eine Suche. Am besten den Kanal des Interpreten oder der Plattenfirma wählen.' + (jz && jz <= 1970 ? ' Aus dieser Zeit gibt es selten Musikvideos, oft aber Fernsehauftritte.' : '')) + '</p>';
    h += '<h4>Wie sicher?</h4><p>' + (d.si === 'g'
      ? '<span class="plak-si g">' + icon('pruef') + 'geprüft</span> Erscheinungsjahr und -art stehen in den Quellen unten.'
      : '<span class="plak-si w">' + icon('wissen') + 'aus Wissen</span> Nicht in einer gelesenen Quelle bestätigt – bitte als unsicher behandeln.') +
      (d.nb && d.nb.length ? ' Nicht belegt: ' + esc(d.nb.join(', ')) + '.' : '') + '</p>';
    var qs = (d.q || []).filter(sicher);
    if (qs.length) {
      h += '<h4>Quellen</h4><ul class="quellen">' + qs.map(function (u) {
        var q = quelleText(u);
        return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(q.t) + '</a><small>' + esc(q.s) + '</small></li>';
      }).join('') + '</ul>';
    }
    h += '<div class="teil-zeile"><button type="button" class="knopf" data-teilen="' + d.id + '">' + icon('teilen') + 'Teilen</button></div>';
    return h;
  }

  // Verweise von der Liedkarte: Steckbrief, Stil, Woche auf Platz 1, Jahrbuch
  function mehrEntdecken(d, jz) {
    var l = [];
    (d.ki || []).forEach(function (k) { l.push('<a class="knopf" href="#/k/' + esc(k[0]) + '">' + icon('person') + '<span>Steckbrief<small>' + esc(k[1]) + '</small></span></a>'); });
    (d.st || []).forEach(function (x) { l.push('<a class="knopf" href="#/stil/' + esc(x[0]) + '">' + icon('baum') + '<span>Stil<small>' + esc(x[1]) + '</small></span></a>'); });
    var de1 = (d.c || []).filter(function (e) { return e.l === 'DE' && /^\d{4}-\d{2}-\d{2}$/.test(e.ab || ''); })[0];
    if (de1) l.push('<a class="knopf" href="#/kalender?d=' + de1.ab + '">' + icon('kalender') + '<span>Woche auf Platz 1<small>ab ' + datum(de1.ab) + '</small></span></a>');
    var j = jahrIn(d, jz);
    if (j >= 1950) l.push('<a class="knopf" href="#/jahr/' + j + '">' + icon('buch') + '<span>Jahrbuch<small>' + j + '</small></span></a>');
    return l.length ? '<h4>Mehr entdecken</h4><div class="verweise">' + l.join('') + '</div>' : '';
  }

  /* ---------- Gemeinsame Teile ---------- */
  function leiste(titel, zurueck, klug) {
    return '<header class="leiste"><div class="wrap leiste-in">' +
      '<a class="rund" href="' + zurueck + '" aria-label="Zurück"' + (klug ? ' data-zurueck="1"' : '') + '>' + icon('zurueck') + '</a>' +
      '<div class="titelzeile kopf-schrift">' + titel + '</div>' +
      '<a class="rund" href="#/" data-suchsprung="1" aria-label="Suche über alle Jahrzehnte">' + icon('suche') + '</a>' +
      '<a class="rund" href="#/merk" aria-label="Merkliste">' + icon('korb') + '<span class="zahl" data-merkzahl></span></a>' +
      '</div></header>';
  }
  function setzeLook(jz) {
    document.body.setAttribute('data-jz', jz ? String(jz) : 'start');
    if (themaMeta) themaMeta.setAttribute('content', jz ? INFO[jz].theme : '#17121f');
  }
  function weg() {
    return '<div class="weg" aria-label="Reihenfolge beim Kaufen">' +
      '<div class="weg-schritt">' + plakette(1) + '<span class="txt">Single oder Album, auf dem der Hit zuerst erschien</span></div>' +
      '<div class="weg-schritt">' + plakette(2) + '<span class="txt">z. B. das ursprüngliche Album des Interpreten</span></div>' +
      '<div class="weg-schritt">' + plakette(3) + '<span class="txt">nur als letzter Ausweg, deutlich markiert</span></div></div>';
  }
  function offlineHtml(satz) {
    return '<div class="leer"><b>' + (navigator.onLine === false ? 'Gerade offline' : 'Laden fehlgeschlagen') + '</b>' +
      esc(satz) + ' auf diesem Gerät noch nicht gespeichert. Einmal mit Internet öffnen – danach geht es auch offline.' +
      '<br><button type="button" class="zweit-knopf" data-neu="1">Noch einmal versuchen</button></div>';
  }
  function ladeHtml() { return '<div class="lade" role="status"><svg class="platte" aria-hidden="true"><use href="#i-platte"/></svg><span class="vh">Lädt …</span></div>'; }

  /* ---------- Start & Suche ---------- */
  var SUCH = { q: '', jz: 0, land: '', orig: false, max: 60 };
  function zeigeStart(such) {
    setzeLook(0);
    var q = '';
    try { q = new URLSearchParams(such || '').get('q') || ''; } catch (e) { q = ''; }
    SUCH.q = q;
    var n = META ? META.gesamt : '';
    var h = '<header class="wrap start-kopf"><div class="marke">' + LOGO +
      '<div><h1 class="kopf-schrift">Hit-Archiv</h1><p>Original-Finder für Chart-Hits</p></div>' +
      '<a class="rund info-knopf" href="#/info" aria-label="So funktioniert es">' + icon('info') + '</a>' +
      '<a class="rund" href="#/merk" aria-label="Merkliste">' + icon('korb') + '<span class="zahl" data-merkzahl></span></a></div>' +
      '<label class="suchfeld">' + icon('suche') + '<span class="vh">Suche über alle Jahrzehnte</span>' +
      '<input id="q" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Lied, Interpret oder Jahr" value="' + esc(q) + '">' +
      '<button type="button" class="leeren" data-leeren="1" aria-label="Suche leeren"' + (q ? '' : ' hidden') + '>' + icon('zu') + '</button></label></header>' +
      '<div id="such-filter" class="filter" hidden></div>' +
      '<section class="wrap" id="such-erg" hidden></section>' +
      '<section class="wrap" id="start-inhalt">' + entdecken() + weg() + '<div class="kacheln">';
    JZ.forEach(function (jz) {
      var i = INFO[jz];
      var m = META && META.jahrzehnte[jz];
      h += '<a class="kachel' + (i.gross ? ' gross' : '') + '" data-jz="' + jz + '" href="#/jz/' + jz + '" aria-label="' + esc(i.name + ', ' + i.von + (m ? ', ' + m.n + ' Lieder' : '')) + '">' + MOTIV[jz] +
        '<span class="von">' + i.von + '</span><span class="unten"><span class="jz kopf-schrift">' + i.k + '</span><span class="unter">' + esc(i.zeile) + '</span>' +
        '<span class="zahl-l"><i>' + (m ? m.n + ' Lieder' : 'Lieder') + '</i>' + (i.gross ? '<em>mit Jahres-Top 20</em>' : '') + '</span></span></a>';
    });
    h += '<a class="kachel merk-kachel" href="#/merk"><span class="merk-symbol">' + icon('korb') + '</span><span class="unten"><span class="jz kopf-schrift">Merkliste</span><span class="merk-zahlen"></span></span></a>';
    h += '</div><div class="fuss">Stand ' + esc(META ? META.stand : 'Nov 2026') + (n ? ' · ' + n + ' Lieder' : '') +
      ' aus den deutschen Charts, ergänzt um große Hits aus Großbritannien und den USA. Die Kauf-Knöpfe öffnen eine Suche im Musik-Shop – ob die Original-Ausgabe digital angeboten wird, ist nicht geprüft.' +
      '<br><button type="button" data-geh="#/info">So funktioniert es</button></div></section>';
    main.innerHTML = h;
    merkZaehler();
    var inp = document.getElementById('q');
    inp.addEventListener('input', function () {
      SUCH.q = inp.value; SUCH.max = 60;
      document.querySelector('[data-leeren]').hidden = !inp.value;
      try { history.replaceState(null, '', inp.value ? '#/?q=' + encodeURIComponent(inp.value) : '#/'); } catch (e) { /* egal */ }
      planeSuche();
    });
    inp.addEventListener('focus', function () { ladeIndex().catch(function () {}); ladeRegister().catch(function () {}); }, { once: true });
    inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') inp.blur(); });
    if (q) planeSuche();
  }
  function entdecken() {
    var k = META && META.extra && META.extra.kuenstler;
    var E = [
      ['kalender', '#/kalender', 'Nummer eins an deinem Tag', 'Datum wählen – wer war vorn?', 'e-kal'],
      ['buch', '#/jahrbuch', 'Jahrbuch', 'Ein Kapitel je Jahr', 'e-buch'],
      ['baum', '#/stile', 'Stil-Stammbaum', 'Von Blues bis Techno', 'e-baum'],
      ['person', '#/kuenstler', 'Künstler A–Z', k ? k + ' Steckbriefe' : 'Steckbriefe', 'e-person']
    ];
    return '<nav class="entdecken" aria-label="Entdecken">' + E.map(function (e) {
      return '<a class="e-kachel ' + e[4] + '" href="' + e[1] + '"><span class="e-icon">' + icon(e[0]) + '</span><span class="e-txt"><b>' + e[2] + '</b><small>' + e[3] + '</small></span></a>';
    }).join('') + '<a class="e-zeile" href="#/charts">' + icon('info') + '<span>Chartgeschichte kurz erklärt: seit wann, wer zählt, warum wöchentlich</span>' + icon('pfeil') + '</a></nav>';
  }
  var suchTimer = 0;
  function planeSuche() { clearTimeout(suchTimer); suchTimer = setTimeout(zeichneSuche, 70); }
  function zeichneSuche() {
    var erg = document.getElementById('such-erg'), start = document.getElementById('start-inhalt'), fl = document.getElementById('such-filter');
    if (!erg) return;
    var toks = norm(SUCH.q).split(' ').filter(Boolean);
    if (!toks.length) { erg.hidden = true; fl.hidden = true; start.hidden = false; return; }
    start.hidden = true; erg.hidden = false; fl.hidden = false;
    if (!INDEX) {
      erg.innerHTML = ladeHtml();
      ladeIndex().then(zeichneSuche).catch(function () { erg.innerHTML = offlineHtml('Die Suche ist'); });
      return;
    }
    var proJz = {}, alle = [];
    INDEX.forEach(function (x) {
      for (var i = 0; i < toks.length; i++) { if (x.h.indexOf(toks[i]) < 0) return; }
      if (SUCH.land && x.ld.indexOf(SUCH.land) < 0) return;
      if (SUCH.orig && x.cov) return;
      x.jz.forEach(function (z) { proJz[z] = (proJz[z] || 0) + 1; });
      if (SUCH.jz && x.jz.indexOf(SUCH.jz) < 0) return;
      var t0 = ' ' + toks[0];
      var sc = x.nt.indexOf(t0) === 0 ? 0 : x.nt.indexOf(t0) > 0 ? 1 : x.na.indexOf(t0) === 0 ? 2 : x.na.indexOf(t0) > 0 ? 3 : 4;
      alle.push([sc, x]);
    });
    alle.sort(function (a, b) { return a[0] - b[0] || a[1].j - b[1].j; });
    var f = '<div class="chips" role="group" aria-label="Jahrzehnt">' + chip('sjz', 0, 'Alle', SUCH.jz === 0);
    JZ.forEach(function (z) { f += chip('sjz', z, INFO[z].k, SUCH.jz === z, proJz[z] || 0); });
    f += '</div><div class="chips" role="group" aria-label="Land und Art">' + chip('sland', '', 'Alle Länder', !SUCH.land);
    ['DE', 'UK', 'US'].forEach(function (l) { f += chip('sland', l, l, SUCH.land === l); });
    f += '<span class="chip-trenner"></span><button type="button" class="chip schalter" data-f="sorig" aria-pressed="' + SUCH.orig + '"><span class="knubbel"></span>Nur Originale</button></div>';
    fl.innerHTML = f;
    var gruppen = suchGruppen(toks);
    var h = gruppen + '<div class="ergebnis-zeile"><span>' + (alle.length ? alle.length + (alle.length === 1 ? ' Lied' : ' Lieder') : 'Kein Lied gefunden') + (SUCH.orig ? ' · ohne Coverversionen' : '') + '</span>' +
      ((SUCH.jz || SUCH.land || SUCH.orig) ? '<button type="button" data-f="sreset">Filter zurücksetzen</button>' : '') + '</div>';
    if (!alle.length) {
      if (!gruppen) h += '<div class="leer"><b>Nichts gefunden</b>Andere Schreibweise versuchen – oder nur einen Teil des Titels oder Namens eingeben.</div>';
    } else {
      h += '<div class="treffer">';
      alle.slice(0, SUCH.max).forEach(function (p) { h += trefferHtml(p[1], toks); });
      h += '</div>';
      if (alle.length > SUCH.max) h += '<button type="button" class="zweit-knopf mehr-treffer" data-f="smehr">Weitere ' + Math.min(60, alle.length - SUCH.max) + ' zeigen</button>';
    }
    erg.innerHTML = h;
  }
  // Interpreten und Stile in der Suche (Register wird beim ersten Suchen nachgeladen)
  var regAngefragt = false;
  function suchGruppen(toks) {
    if (!REG) {
      if (!regAngefragt) {
        regAngefragt = true;
        ladeRegister().then(function () { if (SUCH.q && document.getElementById('such-erg')) zeichneSuche(); }).catch(function () { regAngefragt = false; });
      }
      return '';
    }
    var t0 = ' ' + toks[0];
    function passt(x) { for (var i = 0; i < toks.length; i++) { if (x.h.indexOf(toks[i]) < 0) return false; } return true; }
    var ks = REG.k.filter(passt).map(function (x) { return [x.h.indexOf(t0) === 0 || (' ' + x.s).indexOf(t0) === 0 ? 0 : 1, x]; });
    ks.sort(function (a, b) { return a[0] - b[0] || b[1].z - a[1].z || a[1].n.localeCompare(b[1].n); });
    var ss = REG.s.filter(passt);
    if (!ks.length && !ss.length) return '';
    var ART = { s: 'Solo', b: 'Band', p: 'Projekt' };
    var h = '<div class="such-gruppen">';
    if (ks.length) {
      h += '<h3 class="such-titel">' + icon('person') + 'Interpreten <small>' + ks.length + '</small></h3><div class="treffer">';
      ks.slice(0, 6).forEach(function (p) {
        var x = p[1];
        h += '<a class="treffer-z" href="#/k/' + x.id + '"><span class="farbe f' + Math.max(1960, Math.min(2020, jzVon(x.j || 1960))) + '"></span><span><b>' + markiere(x.n, toks) + '</b><span>' +
          esc([ART[x.art], x.j ? 'erster Hit ' + x.j : '', x.z ? x.z + (x.z === 1 ? ' Lied' : ' Lieder') + ' im Archiv' : ''].filter(Boolean).join(' · ')) + '</span></span><span class="rechts"><strong>Steckbrief</strong></span></a>';
      });
      h += '</div>';
      if (ks.length > 6) h += '<a class="zweit-knopf such-mehr" href="#/kuenstler?q=' + encodeURIComponent(SUCH.q) + '">Alle ' + ks.length + ' Interpreten</a>';
    }
    if (ss.length) {
      h += '<h3 class="such-titel">' + icon('baum') + 'Stile <small>' + ss.length + '</small></h3><div class="treffer">';
      ss.slice(0, 4).forEach(function (x) {
        h += '<a class="treffer-z" href="#/stil/' + x.id + '"><span class="farbe f-stil"></span><span><b>' + markiere(x.n, toks) + '</b><span>Stil · entstanden um ' + x.j + '</span></span><span class="rechts"><strong>Stammbaum</strong></span></a>';
      });
      h += '</div>';
    }
    return h + '<h3 class="such-titel">' + icon('platte') + 'Lieder</h3></div>';
  }
  function markiere(text, toks) {
    var t = esc(text);
    var tok = toks.filter(function (x) { return x.length > 1; })[0];
    if (!tok) return t;
    var i = String(text).toLowerCase().indexOf(tok);
    if (i < 0) return t;
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + tok.length)) + '</mark>' + esc(text.slice(i + tok.length));
  }
  function trefferHtml(x, toks) {
    var jz = x.jz[0];
    return '<a class="treffer-z" href="#/lied/' + x.id + '"><span class="farbe f' + jz + '"></span><span><b>' + markiere(x.t, toks || []) + '</b><span>' + markiere(x.a, toks || []) + '</span></span>' +
      '<span class="rechts"><strong>' + x.j + '</strong>' + (x.bp ? 'Platz ' + x.bp + ' · ' : '') + esc(x.ld.join('/')) + '</span></a>';
  }
  function chip(f, v, text, an, n) {
    return '<button type="button" class="chip" data-f="' + f + '" data-v="' + esc(v) + '" aria-pressed="' + (an ? 'true' : 'false') + '">' + esc(text) +
      (n != null ? '<span class="n">' + n + '</span>' : '') + '</button>';
  }

  /* ---------- Jahrzehnt ---------- */
  var FILTER = {};
  var LISTE = { rest: [], beob: null, jz: 0 };
  function zeigeJz(jz) {
    setzeLook(jz);
    var i = INFO[jz];
    var m = META && META.jahrzehnte[jz];
    FILTER[jz] = FILTER[jz] || { jahr: 0, land: '', orig: false };
    var h = leiste(esc(i.name), '#/') +
      '<section class="wrap jz-hero">' + MOTIV[jz] + '<h2 class="kopf-schrift">' + i.k + '</h2><p>' + i.von + ' · ' + esc(i.zeile) + '</p>' +
      '<div class="zahlen">' + (m ? '<span class="pille">' + m.n + ' Lieder</span><span class="pille">' + m.nr1 + '× Platz 1</span><span class="pille">' + Math.round(m.gepr / m.n * 100) + ' % geprüft</span>' : '') +
      (i.gross ? '<span class="pille">mit Jahres-Top 20</span>' : '') + '</div></section>' +
      '<div class="filter" id="filter"></div><div class="wrap"><div class="ergebnis-zeile" id="erg"></div><div class="liste" id="liste">' + ladeHtml() + '</div></div>';
    main.innerHTML = h;
    merkZaehler();
    LISTE.jz = jz;
    ladeJz(jz).then(function () {
      if (LISTE.jz !== jz || aktuelleBasis !== '/jz/' + jz) return;
      zeichneFilter(jz); zeichneListe(jz);
    }).catch(function () {
      var l = document.getElementById('liste');
      if (l) l.innerHTML = offlineHtml(i.name + ' sind');
    });
  }
  function gefiltert(jz) {
    var f = FILTER[jz], d = JZDATEN[jz];
    return d.lieder.filter(function (x) {
      if (f.jahr && x.jj.indexOf(f.jahr) < 0) return false;
      if (f.land && x.ld.indexOf(f.land) < 0) return false;
      if (f.orig && x.cov) return false;
      return true;
    });
  }
  function zeichneFilter(jz) {
    var f = FILTER[jz], d = JZDATEN[jz];
    var proJahr = {}, laender = {};
    d.lieder.forEach(function (x) {
      if ((!f.land || x.ld.indexOf(f.land) >= 0) && (!f.orig || !x.cov)) {
        x.jj.forEach(function (j) { if (jzVon(j) === jz) proJahr[j] = (proJahr[j] || 0) + 1; });
      }
      x.ld.forEach(function (l) { laender[l] = 1; });
    });
    var jahre = Object.keys(proJahr).map(Number).sort();
    var h = '<div class="chips" role="group" aria-label="Jahr">' + chip('jahr', 0, 'Alle Jahre', !f.jahr);
    jahre.forEach(function (j) { h += chip('jahr', j, String(j), f.jahr === j, proJahr[j]); });
    h += '</div><div class="chips" role="group" aria-label="Land und Art">' + chip('land', '', 'Alle Länder', !f.land);
    Object.keys(laender).sort().forEach(function (l) { h += chip('land', l, l, f.land === l); });
    h += '<span class="chip-trenner"></span><button type="button" class="chip schalter" data-f="orig" aria-pressed="' + f.orig + '"><span class="knubbel"></span>Nur Originale</button></div>';
    var el = document.getElementById('filter');
    var sx = el.querySelector('.chips') ? el.querySelector('.chips').scrollLeft : 0;
    el.innerHTML = h;
    el.querySelector('.chips').scrollLeft = sx;
  }
  function zeichneListe(jz) {
    var f = FILTER[jz];
    var L = gefiltert(jz);
    var erg = document.getElementById('erg');
    erg.innerHTML = '<span>' + L.length + (L.length === 1 ? ' Lied' : ' Lieder') + (f.jahr ? ' aus ' + f.jahr : '') + (f.land ? ' · ' + esc(LAND[f.land] || f.land) : '') + (f.orig ? ' · ohne Coverversionen' : '') + '</span>' +
      ((f.jahr || f.land || f.orig) ? '<button type="button" data-f="reset">Filter zurücksetzen</button>' : '');
    var teile = [];
    var letztes = null;
    var proJahr = {};
    L.forEach(function (x) { var j = f.jahr || jahrIn(x, jz); proJahr[j] = (proJahr[j] || 0) + 1; });
    L.forEach(function (x) {
      var j = f.jahr || jahrIn(x, jz);
      if (j !== letztes) { teile.push({ jahr: j, n: proJahr[j] }); letztes = j; }
      teile.push({ d: x });
    });
    var liste = document.getElementById('liste');
    if (LISTE.beob) { LISTE.beob.disconnect(); LISTE.beob = null; }
    if (!L.length) {
      liste.innerHTML = '<div class="leer"><b>Keine Lieder für diese Auswahl</b>Filter lockern, um mehr zu sehen.<br><button type="button" class="zweit-knopf" data-f="reset">Filter zurücksetzen</button></div>';
      return;
    }
    liste.innerHTML = '<div class="mehr-laden" id="mehr-laden"></div>';
    LISTE.rest = teile;
    weiterZeichnen(jz, 18);
    var marke = document.getElementById('mehr-laden');
    if ('IntersectionObserver' in window) {
      LISTE.beob = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) weiterZeichnen(jz, 30);
      }, { rootMargin: '1400px 0px' });
      LISTE.beob.observe(marke);
    } else {
      weiterZeichnen(jz, 100000);
    }
  }
  function weiterZeichnen(jz, n) {
    var marke = document.getElementById('mehr-laden');
    if (!marke || !LISTE.rest.length) return;
    var html = '';
    var teil = LISTE.rest.splice(0, n);
    teil.forEach(function (t) {
      if (t.d) html += karteHtml(t.d, jz, 'l');
      else html += '<div class="jahr-trenner"><b>' + t.jahr + '</b><span>' + t.n + (t.n === 1 ? ' Lied' : ' Lieder') + '</span></div>';
    });
    marke.insertAdjacentHTML('beforebegin', html);
    if (!LISTE.rest.length && LISTE.beob) { LISTE.beob.disconnect(); LISTE.beob = null; }
    else if (LISTE.beob) { LISTE.beob.unobserve(marke); LISTE.beob.observe(marke); }
  }

  /* ---------- Merkliste ---------- */
  var MERK_TAB = 'will';
  function zeigeMerk() {
    setzeLook(0);
    main.innerHTML = leiste('Merkliste', '#/') + '<div class="wrap"><div class="tabs" role="tablist" id="merk-tabs"></div>' +
      '<p class="speicher-hinweis" id="merk-speicher"></p><div class="merk-werkzeug" id="merk-werkzeug"></div><div class="liste" id="merk-liste"></div></div>';
    merkZaehler();
    zeichneMerk();
  }
  function zeichneMerk() {
    var tabs = document.getElementById('merk-tabs');
    if (!tabs) return;
    tabs.innerHTML = ['will', 'habe'].map(function (a) {
      return '<button type="button" role="tab" class="tab" data-tab="' + a + '" aria-selected="' + (MERK_TAB === a) + '">' + icon(a === 'will' ? 'korb' : 'haken') +
        (a === 'will' ? 'Will ich kaufen' : 'Habe ich') + '<span class="n">' + merkZahl(a) + '</span></button>';
    }).join('');
    document.getElementById('merk-speicher').textContent = Merk.dauerhaft
      ? 'Die Liste liegt nur auf diesem Gerät, in diesem Browser.'
      : 'Achtung: Dieser Browser erlaubt gerade keine Speicherung – die Liste gilt nur bis zum Schließen.';
    var eintraege = Object.keys(MERK[MERK_TAB]).map(function (id) { return { id: id, m: MERK[MERK_TAB][id] }; });
    eintraege.sort(function (a, b) { return b.m.z - a.m.z; });
    document.getElementById('merk-werkzeug').innerHTML = eintraege.length
      ? '<button type="button" class="zweit-knopf" data-kopieren="1">' + icon('kopie') + 'Als Text kopieren</button>' : '';
    var liste = document.getElementById('merk-liste');
    if (!eintraege.length) {
      liste.innerHTML = '<div class="leer"><b>' + (MERK_TAB === 'will' ? 'Noch nichts gemerkt' : 'Noch nichts abgehakt') + '</b>' +
        (MERK_TAB === 'will' ? 'Tippe bei einem Lied auf „Will ich kaufen“ – es landet hier, mit Kauf-Knopf.' : 'Tippe bei einem Lied auf „Habe ich“, wenn du es gekauft hast.') +
        '<br><a class="voll-knopf" style="margin-top:14px" href="#/">Zu den Jahrzehnten</a></div>';
      return;
    }
    var noetig = {};
    eintraege.forEach(function (e) { noetig[e.m.jz || 0] = 1; });
    var fehl = Object.keys(noetig).map(Number).filter(function (z) { return z && !JZDATEN[z]; });
    if (fehl.length) {
      liste.innerHTML = ladeHtml();
      Promise.all(fehl.map(function (z) { return ladeJz(z).catch(function () { return null; }); })).then(function () {
        if (aktuelleBasis === '/merk') malMerk(eintraege);
      });
    } else malMerk(eintraege);
  }
  function malMerk(eintraege) {
    var liste = document.getElementById('merk-liste');
    if (!liste) return;
    var h = '';
    eintraege.forEach(function (e) {
      var d = liedAusGeladenen(e.id);
      if (d) h += karteHtml(d, e.m.jz, 'm');
      else h += '<div class="karte"><h3 class="k-titel kopf-schrift">' + esc(e.m.t) + '</h3><p class="k-int">' + esc(e.m.a) + ' · ' + esc(e.m.j) + '</p><p class="hinweis-klein">Die Details sind offline noch nicht gespeichert.</p>' +
        '<div class="aktionen"><span></span><button type="button" class="knopf will" data-merk="will" data-id="' + e.id + '" aria-pressed="' + !!MERK.will[e.id] + '">' + icon('korb') + 'Will ich kaufen</button>' +
        '<button type="button" class="knopf habe" data-merk="habe" data-id="' + e.id + '" aria-pressed="' + !!MERK.habe[e.id] + '">' + icon('haken') + 'Habe ich</button></div></div>';
    });
    liste.innerHTML = h;
  }
  function merkAlsText() {
    var zeilen = Object.keys(MERK[MERK_TAB]).map(function (id) { return MERK[MERK_TAB][id]; })
      .sort(function (a, b) { return a.j - b.j; })
      .map(function (m) { return m.a + ' – ' + m.t + ' (' + m.j + ')'; });
    var text = (MERK_TAB === 'will' ? 'Will ich kaufen' : 'Habe ich') + ':\n' + zeilen.join('\n');
    kopiere(text, 'Liste kopiert');
  }
  function kopiere(text, ok) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(ok); }, function () { toast('Kopieren hat nicht geklappt – der Browser hat es verweigert.'); });
    } else toast('Kopieren wird von diesem Browser nicht unterstützt.');
  }

  /* ---------- Info ---------- */
  function zeigeInfo() {
    setzeLook(0);
    var m = META;
    var h = leiste('So funktioniert es', '#/') + '<div class="wrap info-text">' +
      '<h2 class="kopf-schrift">Erst das Original.</h2>' +
      '<p>Wer einen alten Hit kaufen will, landet oft bei Sammel-Alben mit Neuaufnahmen. Das Hit-Archiv dreht die Reihenfolge um: Es führt zuerst zum Interpreten, der das Lied bekannt gemacht hat, und zu der Veröffentlichung, auf der es zuerst erschien.</p>' +
      weg() +
      '<h3>Die drei Stufen</h3><ul>' +
      '<li><b>Original</b> – die Erstveröffentlichung: Single oder ursprüngliches Album, je nachdem, was zuerst erschien.</li>' +
      '<li><b>Nächstes Original</b> – zum Beispiel das ursprüngliche Studioalbum, falls die Single digital fehlt. Bei Remix-Hits steht hier die Urfassung, weil sie anders klingt.</li>' +
      '<li><b>Compilation</b> – Sammlungen und Sampler. Nur als letzter Ausweg, deutlich markiert. Dann auf die Original-Aufnahme achten.</li></ul>' +
      '<h3>Was die Plaketten bedeuten</h3><ul>' +
      '<li><span class="plak-si g">' + icon('pruef') + 'geprüft</span> Erscheinungsjahr und -art stehen in einer verlinkten Quelle.</li>' +
      '<li><span class="plak-si w">' + icon('wissen') + 'aus Wissen</span> Keine passende Quelle gefunden – als unsicher behandeln.</li>' +
      '<li><b>Nur Originale</b> blendet Coverversionen und neue Fassungen älterer Lieder aus.</li></ul>' +
      '<h3>Ehrlich gesagt</h3><ul>' +
      '<li>Die Kauf-Knöpfe sind Suchen im Musik-Shop. Ob die Original-Ausgabe dort digital angeboten wird, konnte nicht geprüft werden. Darum: im Shop auf Interpret und Erscheinungsjahr achten.</li>' +
      '<li>Offizielle Video-Links stammen aus den Quellen und wurden nicht abgerufen; sonst öffnet der Knopf eine Suche.</li>' +
      '<li>Die Hintergrundtexte sind eigene kurze Zusammenfassungen – keine Songtexte.</li>' +
      '<li>Chartwochen der 60er sind aus Monats- und Halbmonatslisten umgerechnet und daher Näherungswerte. Angaben zu 2025 und 2026 können sich noch ändern.</li>' +
      '<li>Die Links enthalten keine Partner- oder Provisions-Kennungen.</li></ul>' +
      '<h3>Was drin ist</h3><p>' + (m ? m.gesamt + ' Lieder, Stand ' + esc(m.stand) + '. ' : '') +
      'Alle deutschen Nummer-eins-Hits seit 1960, dazu die Jahres-Hitparaden (in den 80ern und 90ern die Jahres-Top 20, sonst die Top 10) und sehr bekannte Hits aus Großbritannien und den USA. Doppelte Einträge aus verschiedenen Listen sind zusammengeführt.</p>' +
      '<h3>Entdecken</h3><ul>' +
      '<li><b>Nummer eins an deinem Tag</b> – Datum wählen und sehen, welches Lied in Deutschland vorn lag (seit März 1954; in den 50ern auch USA und Großbritannien). Vor 1971 gab es nur Monats- bzw. Halbmonatslisten – der Kalender zeigt dann die Liste, in die dein Tag fällt.</li>' +
      '<li><b>Jahrbuch</b> – ein Kapitel je Jahr: neue Nummer-eins-Hits, Jahreshit, Interpreten mit ihrem ersten Hit.</li>' +
      '<li><b>Künstler-Steckbriefe</b> – erster Hit, was vorher war, Stil und alle Lieder im Archiv.</li>' +
      '<li><b>Stil-Stammbaum</b> – wie die Stile auseinander hervorgingen, mit Technik, Wegbereitern und typischen Hits.</li>' +
      '<li>Nur die Nummer eins je Ausgabe – keine kompletten Wochenlisten (die gehören den Chart-Erstellern) und keine Songtexte. Der Link zum offiziellen Wochenarchiv folgt dem dort belegten Adressmuster (ab 1977) und wurde nicht live geprüft.</li></ul>' +
      '<h3>Offline</h3><p>Die App lädt ein Jahrzehnt, ein Jahrbuch-Kapitel oder einen Steckbrief erst, wenn du es öffnest, und hält es danach auch ohne Internet bereit.</p>' +
      '<p><button type="button" class="zweit-knopf" data-allesoffline="1">Alles für offline speichern</button></p>' +
      '<p class="hinweis-klein">Adresse: ' + esc(BASIS_URL) + '</p></div>';
    main.innerHTML = h;
    merkZaehler();
  }
  function allesOffline() {
    var fertig = 0;
    var teile = (META && META.extra && META.extra.kuenstler_teile) || 0;
    var urls = ['daten/register.json', 'daten/jahre.json', 'daten/stile.json', 'daten/geschichte.json'];
    for (var z = 1950; z <= 2020; z += 10) urls.push('daten/nr1-' + z + '.json');
    for (var i = 0; i < teile; i++) urls.push('daten/kuenstler-' + i + '.json');
    var gesamt = JZ.length + urls.length + 1;
    toast('Speichere 0 von ' + gesamt + ' …');
    function eins() { fertig++; toast('Speichere ' + fertig + ' von ' + gesamt + ' …'); }
    Promise.all(JZ.map(function (z) { return ladeJz(z).then(eins); })
      .concat(urls.map(function (u) { return json(u).then(eins); }))
      .concat([ladeIndex(), ladeExt().then(eins)])).then(function () {
      toast('Alles ist jetzt offline verfügbar.');
    }).catch(function () { toast('Nicht alles ließ sich laden – bitte mit Internet noch einmal versuchen.'); });
  }

  /* ---------- Liedkarte als Sheet ---------- */
  var sheetVonApp = false;
  var sheetAuf = false;
  var vorFokus = null;
  function oeffneSheet(id) {
    vorFokus = document.activeElement;
    sheetAuf = true;
    sheet.setAttribute('aria-hidden', 'false');
    sheetInhalt.innerHTML = ladeHtml();
    sheet.removeAttribute('data-jz');
    requestAnimationFrame(function () { sheet.classList.add('offen'); });
    var fertig = function (d, jz) {
      if (!sheetAuf) return;
      sheet.setAttribute('data-jz', String(jz));
      sheetInhalt.innerHTML = '<div class="sheet-jz"><span class="farbe f' + jz + '" style="width:10px;height:10px;border-radius:50%;display:inline-block"></span><a href="#/jz/' + jz + '">' + INFO[jz].name + ' öffnen</a></div>' + karteHtml(d, jz, 'sheet');
      var zu = sheet.querySelector('.sheet-zu');
      if (zu) zu.focus({ preventScroll: true });
    };
    var schonDa = liedAusGeladenen(id);
    if (schonDa) { fertig(schonDa, jzVon(jahrIn(schonDa, 0))); return; }
    ladeIndex().then(function () {
      var r = IDX[id];
      if (!r) { sheetInhalt.innerHTML = '<div class="leer"><b>Lied nicht gefunden</b>Vielleicht ist der Link veraltet.</div>'; return; }
      return ladeJz(r.jz[0]).then(function (d) { fertig(d._id[id], r.jz[0]); });
    }).catch(function () { sheetInhalt.innerHTML = offlineHtml('Dieses Lied ist'); });
  }
  function schliesseSheet() {
    if (!sheetAuf) return;
    sheetAuf = false;
    sheet.classList.remove('offen');
    sheet.setAttribute('aria-hidden', 'true');
    setTimeout(function () { if (!sheetAuf) sheetInhalt.innerHTML = ''; }, 320);
    if (vorFokus && vorFokus.focus && document.contains(vorFokus)) { try { vorFokus.focus({ preventScroll: true }); } catch (e) { /* egal */ } }
  }
  function sheetZu() {
    if (sheetVonApp) history.back();
    else location.replace('#' + (aktuelleBasis || '/'));
  }

  /* ---------- Router ---------- */
  var aktuelleBasis = null;
  function zeigeBasis(pfad, such) {
    var m;
    if ((m = pfad.match(/^\/jz\/(\d{4})$/)) && INFO[+m[1]]) {
      aktuelleBasis = pfad;
      var vj = 0;
      try { vj = +(new URLSearchParams(such || '').get('jahr') || 0); } catch (e) { vj = 0; }
      if (vj && jzVon(vj) === +m[1]) { FILTER[+m[1]] = FILTER[+m[1]] || { jahr: 0, land: '', orig: false }; FILTER[+m[1]].jahr = vj; }
      zeigeJz(+m[1]);
    }
    else if (pfad === '/merk') { aktuelleBasis = pfad; zeigeMerk(); }
    else if (pfad === '/info') { aktuelleBasis = pfad; zeigeInfo(); }
    else if (EXT_PFAD.test(pfad)) { aktuelleBasis = pfad; zeigeExt(pfad, such); }
    else { aktuelleBasis = '/'; zeigeStart(such); }
    window.scrollTo(0, 0);
  }
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    var qpos = h.indexOf('?');
    var pfad = qpos >= 0 ? h.slice(0, qpos) : h;
    var such = qpos >= 0 ? h.slice(qpos + 1) : '';
    var m = pfad.match(/^\/lied\/(h[0-9a-f]{8})$/);
    if (m) {
      if (!aktuelleBasis) {
        sheetVonApp = false;
        ladeIndex().then(function () {
          var r = IDX[m[1]];
          zeigeBasis(r ? '/jz/' + r.jz[0] : '/', '');
          oeffneSheet(m[1]);
        }).catch(function () { zeigeBasis('/', ''); oeffneSheet(m[1]); });
        return;
      }
      sheetVonApp = true;
      oeffneSheet(m[1]);
      return;
    }
    schliesseSheet();
    if (pfad === aktuelleBasis) { // Sheet geschlossen – Ansicht und Scrollstand bleiben
      if (EXT_PFAD.test(pfad) && window.HA_EXT && window.HA_EXT.gleicheBasis) window.HA_EXT.gleicheBasis(pfad, such);
      return;
    }
    zeigeBasis(pfad, such);
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('button, a');
    if (!t) return;
    if (t.hasAttribute('data-merk')) { merkUmschalten(t.getAttribute('data-merk'), t.getAttribute('data-id')); return; }
    if (t.hasAttribute('data-mehr')) {
      var det = document.getElementById(t.getAttribute('data-mehr'));
      if (!det) return;
      var auf = det.hidden;
      if (auf && !det.getAttribute('data-voll')) {
        var id = t.closest('.karte').getAttribute('data-id');
        var d = liedAusGeladenen(id);
        if (d) { det.innerHTML = detailsHtml(d, aktuelleJz()); det.setAttribute('data-voll', '1'); }
      }
      det.hidden = !auf;
      t.setAttribute('aria-expanded', String(auf));
      return;
    }
    if (t.hasAttribute('data-zu')) { sheetZu(); return; }
    if (t.hasAttribute('data-teilen')) { teilen(t.getAttribute('data-teilen')); return; }
    if (t.hasAttribute('data-kopieren')) { merkAlsText(); return; }
    if (t.hasAttribute('data-allesoffline')) { allesOffline(); return; }
    if (t.hasAttribute('data-neu')) { var b = aktuelleBasis; aktuelleBasis = null; zeigeBasis(b || '/', ''); return; }
    if (t.hasAttribute('data-geh')) { location.hash = t.getAttribute('data-geh'); return; }
    if (t.hasAttribute('data-leeren')) {
      var inp = document.getElementById('q');
      inp.value = ''; SUCH.q = ''; t.hidden = true;
      try { history.replaceState(null, '', '#/'); } catch (e) { /* egal */ }
      zeichneSuche(); inp.focus();
      return;
    }
    if (t.hasAttribute('data-suchsprung')) {
      ev.preventDefault();
      try { history.pushState(null, '', '#/'); } catch (e) { location.hash = '#/'; return; }
      schliesseSheet();
      zeigeBasis('/', '');
      var q = document.getElementById('q');
      if (q) q.focus();
      ladeIndex().catch(function () {});
      return;
    }
    if (t.hasAttribute('data-tab')) { MERK_TAB = t.getAttribute('data-tab'); zeichneMerk(); return; }
    var f = t.getAttribute('data-f');
    if (f) {
      var v = t.getAttribute('data-v');
      if (f === 'sjz') SUCH.jz = +v;
      else if (f === 'sland') SUCH.land = v;
      else if (f === 'sorig') SUCH.orig = !SUCH.orig;
      else if (f === 'sreset') { SUCH.jz = 0; SUCH.land = ''; SUCH.orig = false; }
      else if (f === 'smehr') { SUCH.max += 60; }
      if (f.charAt(0) === 's') { if (f !== 'smehr') SUCH.max = 60; zeichneSuche(); return; }
      var jz = LISTE.jz, fl = FILTER[jz];
      if (!fl || !JZDATEN[jz]) return;
      if (f === 'jahr') fl.jahr = +v;
      else if (f === 'land') fl.land = v;
      else if (f === 'orig') fl.orig = !fl.orig;
      else if (f === 'reset') { fl.jahr = 0; fl.land = ''; fl.orig = false; }
      zeichneFilter(jz); zeichneListe(jz);
      var fe = document.getElementById('filter');
      if (fe) {
        var lei = document.querySelector('.leiste');
        var oben = fe.getBoundingClientRect().top + window.pageYOffset - (lei ? lei.offsetHeight : 0);
        if (window.pageYOffset > oben) window.scrollTo(0, oben);
      }
    }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && sheetAuf) sheetZu(); });
  function aktuelleJz() {
    var m = (aktuelleBasis || '').match(/^\/jz\/(\d{4})$/);
    if (sheetAuf && sheet.getAttribute('data-jz')) return +sheet.getAttribute('data-jz');
    return m ? +m[1] : 0;
  }
  function teilen(id) {
    var d = liedAusGeladenen(id) || IDX[id];
    if (!d) return;
    var url = BASIS_URL + '#/lied/' + id;
    var text = d.a + ' – ' + d.t + ' (' + d.j + '): zuerst das Original';
    if (navigator.share) {
      navigator.share({ title: d.t, text: text, url: url }).catch(function () { /* abgebrochen */ });
    } else kopiere(url, 'Link kopiert');
  }

  window.addEventListener('hashchange', route);

  /* ---------- Entdecken: Kalender, Jahrbuch, Steckbriefe, Stammbaum (eigene Datei, erst bei Bedarf) ---------- */
  var EXT_PFAD = /^\/(kalender|jahrbuch|jahr\/\d{4}|kuenstler|k\/[a-z0-9-]+|stile|stil\/[a-z0-9_]+|charts)$/;
  var extLaden = null;
  function ladeExt() {
    if (window.HA_EXT) return Promise.resolve(window.HA_EXT);
    if (!extLaden) {
      extLaden = new Promise(function (ok, nein) {
        var s = document.createElement('script');
        s.src = 'entdecken.js';
        s.onload = function () { window.HA_EXT ? ok(window.HA_EXT) : nein(new Error('leer')); };
        s.onerror = function () { s.remove(); nein(new Error('Laden')); };
        document.head.appendChild(s);
      }).catch(function (e) { extLaden = null; throw e; });
    }
    return extLaden;
  }
  function zeigeExt(pfad, such) {
    main.innerHTML = leiste('', '#/') + '<div class="wrap">' + ladeHtml() + '</div>';
    ladeExt().then(function (E) {
      if (aktuelleBasis !== pfad) return;
      E.zeige(pfad, such);
    }).catch(function () {
      if (aktuelleBasis !== pfad) return;
      main.innerHTML = leiste('Entdecken', '#/') + '<div class="wrap">' + offlineHtml('Dieser Bereich ist') + '</div>';
    });
  }
  // Register: Interpreten [id, name, erstes Jahr, Teil, Art, Lieder] und Stile [id, name, Jahr, Schreibweisen]
  var REG = null;
  function ladeRegister() {
    return json('daten/register.json').then(function (r) {
      if (!REG) {
        REG = {
          k: r.k.map(function (x) {
            var n = norm(x[1]);
            return { id: x[0], n: x[1], j: x[2], teil: x[3], art: x[4], z: x[5], h: ' ' + n + ' ' + n.replace(/^the /, ''), s: n.replace(/^the /, '') };
          }),
          s: r.s.map(function (x) { return { id: x[0], n: x[1], j: x[2], h: ' ' + norm(x[1] + ' ' + x[3]) }; })
        };
        REG.kId = {}; REG.k.forEach(function (x) { REG.kId[x.id] = x; });
        REG.sId = {}; REG.s.forEach(function (x) { REG.sId[x.id] = x; });
      }
      return REG;
    });
  }
  // Rückweg: in der App zurück, sonst zur festen Seite
  var VERLAUF = [];
  function merkeWeg() {
    var h = location.hash || '#/';
    if (VERLAUF.length >= 2 && VERLAUF[VERLAUF.length - 2] === h) VERLAUF.pop();
    else if (VERLAUF[VERLAUF.length - 1] !== h) VERLAUF.push(h);
    if (VERLAUF.length > 60) VERLAUF.shift();
  }
  window.addEventListener('hashchange', merkeWeg);
  merkeWeg();
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-zurueck]');
    if (!a) return;
    if (VERLAUF.length >= 2) { ev.preventDefault(); history.back(); }
  });
  window.HA = {
    esc: esc, sicher: sicher, norm: norm, icon: icon, json: json, datum: datum, MONATE: MONATE, INFO: INFO, JZ: JZ, LAND: LAND,
    STUFE: STUFE, MOTIV: MOTIV, jzVon: jzVon, toast: toast, leiste: leiste, setzeLook: setzeLook, ladeHtml: ladeHtml,
    offlineHtml: offlineHtml, chip: chip, plakette: plakette, main: main, warte: warte, kopiere: kopiere,
    ladeIndex: ladeIndex, idx: function () { return IDX; }, ladeRegister: ladeRegister, reg: function () { return REG; },
    basis: function () { return aktuelleBasis; }, meta: function () { return META; }
  };

  /* ---------- Start ---------- */
  Merk.laden().then(function (s) { MERK = s; merkZaehler(); Array.prototype.forEach.call(document.querySelectorAll('[data-merk]'), function (b) { merkKnoepfe(b.getAttribute('data-id')); }); });
  Merk.beobachten(function (s) { MERK = s; merkZaehler(); if (aktuelleBasis === '/merk') zeichneMerk(); });
  ladeMeta().catch(function () { return null; }).then(function () { route(); });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var hatteSteuerung = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').catch(function () { /* ohne Offline weiter */ });
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (hatteSteuerung) toast('Neue Fassung geladen.', 'Neu laden', function () { location.reload(); });
      hatteSteuerung = true;
    });
  }
})();
