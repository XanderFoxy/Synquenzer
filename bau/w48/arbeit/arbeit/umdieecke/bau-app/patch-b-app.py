#!/usr/bin/env python3
"""Schritt B: erweitert app/app.js (Ausgang: bau-app/vorher/app.js). Idempotent: arbeitet immer vom Schnappschuss aus."""
import os
BASIS = os.path.dirname(os.path.abspath(__file__))
QUELL = os.path.join(BASIS, 'vorher', 'app.js')
ZIEL = os.path.join(BASIS, '..', 'app', 'app.js')
s = open(QUELL, encoding='utf-8').read()


def ers(alt, neu, n=1):
    global s
    c = s.count(alt)
    assert c == n, (c, alt[:80])
    s = s.replace(alt, neu)


# 1) Lader für Werkzeuge und Link-Verzeichnis
ers("""  /* ---------- Merkliste (nur auf diesem Gerät) ---------- */""", r"""  function werkzeugLaden() {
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

  /* ---------- Merkliste (nur auf diesem Gerät) ---------- */""")

# 2) Zusätzliche Zeichen
ers("""  function belegMarke(k) {""", r"""  function pfeilR() { return '<svg class="pr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>'; }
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
  function belegMarke(k) {""")

# 3) Startseite: Kniff des Tages, Werkzeuge, Hinweis auf „Das Beste in jeder Kategorie“
ers("""      window.MOTIV_ECKE + '</section>';
    h += '<div class="abschnitt"><h2>Kniff des Kapitels</h2>""", """      window.MOTIV_ECKE + '</section>';
    var heute = kniffDesTages();
    if (heute) h += heuteKarte(heute);
    h += werkzeugLeiste();
    h += '<div class="abschnitt"><h2>Kniff des Kapitels</h2>""")
ers("""    h += '</div>' + fussnote() + '</div>';
    main.innerHTML = h;
  }""", """    h += '</div>' + querLink('https://heiliger-gral.pages.dev/', 'kristall', 'Das Beste in jeder Kategorie', 'Wenn es nicht der günstigste, sondern der beste Weg sein soll – dafür gibt es eine eigene Seite.') + fussnote() + '</div>';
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
      '<a class="wzk" href="#/rechner" style="--c:#2c6e47;--ct:#fff">' + MOTIV('rechner') + '<span><b>Spar-Rechner</b><small>Was ein Kniff im Jahr spart</small></span></a>' +
      (not ? '<a class="wzk" href="#/k/not" style="' + stil(not) + '">' + MOTIV('buch') + '<span><b>' + esc(not.t) + '</b><small>Wahre Geschichten und Bücher</small></span></a>' : '') +
      '</div></div>';
  }""")

# 4) Kapitel: Bücher-Reiter, Weihnachts-Hinweis, Erzählkarten, Bücher
ers("""      if (d.ff) h += '<a href="#/k/' + id + '" data-ut="finder">Ich brauche …</a>';
      h += '</nav>';""", """      if (d.ff) h += '<a href="#/k/' + id + '" data-ut="finder">Ich brauche …</a>';
      if (d.vb && d.vb.length) h += '<a href="#/k/' + id + '" data-ut="buecher">Die Bücher</a>';
      h += '</nav>';""")
ers("""topKarte(km, d.map[d.top] || km.top);
      if (d.dw && d.dw.length) {""", """topKarte(km, d.map[d.top] || km.top);
      if (id === 'weihnachten') h += querLink('https://weihnachts-app.pages.dev/', 'geschenk', 'Noch mehr Weihnachten', 'Die Weihnachts-App – eine eigene Seite rund ums Fest.');
      if (d.dw && d.dw.length) {""")
ers("""        h += '<section class="ut" id="ut-' + esc(u.id) + '"><h2>' + esc(u.t) + '</h2>' + (u.b ? '<p class="ub">' + esc(u.b) + '</p>' : '') + '<div class="zeilen">';
        ks.forEach(function (k) { h += zeile(km, k); });
        h += '</div></section>';""", """        h += '<section class="ut" id="ut-' + esc(u.id) + '"><h2>' + esc(u.t) + '</h2>' + (u.b ? '<p class="ub">' + esc(u.b) + '</p>' : '');
        if (ks.some(function (k) { return k.ex; })) h += '<div class="erzaehl">' + ks.map(function (k) { return erzKarte(km, k); }).join('') + '</div>';
        else h += '<div class="zeilen">' + ks.map(function (k) { return zeile(km, k); }).join('') + '</div>';
        h += '</section>';""")
ers("""      if (d.ff) h += finderHTML(d, km);
      if (fw.length) {""", """      if (d.ff) h += finderHTML(d, km);
      if (d.vb && d.vb.length) h += buecherHTML(d);
      if (fw.length) {""")
ers("""  function kombinatorHTML(d, km) {""", r"""  function erzKarte(km, k) {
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
  function kombinatorHTML(d, km) {""")
ers("""        (x[3] && d.map[x[3]] ? '<a href="' + kniffLink(km.id, x[3]) + '">Zum Kniff: ' + esc(d.map[x[3]].t) + '</a>' : '') + '</div>';
    });
    return h + '</div></section>';""", """        (x[3] && d.map[x[3]] ? '<a href="' + kniffLink(km.id, x[3]) + '">Zum Kniff: ' + esc(d.map[x[3]].t) + '</a>' : '') + '</div>';
    });
    return h + '</div><p class="mehr"><a class="pv" href="#/finder">Großer Finder mit allen Kniffen' + pfeilR() + '</a></p></section>';""")

# 5) Kniff-Karte: Teilen, Geschichten-Wörter, Hochrechnen
ers("""'<button type="button" class="merk" data-merk=\"""", """'<button type="button" class="teilen" data-teilen="' + esc(k.id) + '" aria-label="Diesen Kniff teilen">' + teilZeichen() + '</button>' +
      '<button type="button" class="merk" data-merk=\"""")
ers("""    var fw = k.gf === 'finger_weg', gemerkt = istGemerkt(k.id), s = spar(k);""",
    """    var fw = k.gf === 'finger_weg', gemerkt = istGemerkt(k.id), s = spar(k), gs = !!k.ex;""")
ers("""'<div class="v-meist"><h3>Die meisten machen …</h3>""", """'<div class="v-meist"><h3>' + (gs ? 'Der naheliegende Weg' : 'Die meisten machen …') + '</h3>""")
ers("""'<div class="v-kniff"><h3>' + MOTIV('pfeil') + 'Der Kniff</h3>""", """'<div class="v-kniff"><h3>' + MOTIV('pfeil') + (gs ? 'Die Idee' : 'Der Kniff') + '</h3>""")
ers("""<section class="teil"><h2>So geht’s</h2>""", """<section class="teil"><h2>' + (gs ? 'So lief es ab' : 'So geht’s') + '</h2>""")
ers("""(k.my ? 'Warum der Mythos nicht stimmt' : 'Warum es dasselbe ist')""", """(k.my ? 'Warum der Mythos nicht stimmt' : gs ? 'Das Prinzip dahinter' : 'Warum es dasselbe ist')""")
ers("""        if (k.mh) h += '<p class="klein"><b>Zeit:</b> ' + esc(k.mh) + '</p>';
      }""", """        if (k.mh) h += '<p class="klein"><b>Zeit:</b> ' + esc(k.mh) + '</p>';
      }
      if (S.start.rid && S.start.rid.indexOf(k.id) >= 0) {
        h += '<a class="hoch" href="#/rechner/' + encodeURIComponent(k.id) + '">' + MOTIV('rechner') + '<span>Was spart das im Jahr?<b>Im Spar-Rechner hochrechnen</b></span>' + pfeilR() + '</a>';
      }""")
ers("""    h += '<section class="teil"><h2>Belege</h2><div class="beleg">' +""", """    h += '<div class="teilzeile"><span>Kennst du jemanden, der noch den langen Weg geht?</span><button type="button" class="knopf" data-teilen="' + esc(k.id) + '">' + teilZeichen() + 'Teilen</button></div>';
    h += '<section class="teil"><h2>Belege</h2><div class="beleg">' +""")

ers("""data-zurueck="1">' + pfeilL() + esc(km.t) + '</a>'""", """data-zurueck="1">' + pfeilL() + '<span class="bt">' + esc(km.t) + '</span></a>'""")

# 5b) Geschichten-Kapitel: passende Wörter, keine Zeit-Marke an Geschichten; Meldung beim Seitenwechsel ausblenden
ers("""      '<div class="fuss">' + sparMarken(t, true) + belegMarke(t)""", """      '<div class="fuss">' + (km.id === 'not' ? '' : sparMarken(t, true)) + belegMarke(t)""")
ers("""      var fw = d.kn.filter(function (k) { return k.gf === 'finger_weg'; });""", """      var fw = d.kn.filter(function (k) { return k.gf === 'finger_weg'; }), gesch = d.kn.some(function (k) { return k.ex; });""")
ers("""<p style="font-size:14px">' + d.kn.length + ' Kniffe'""", """<p style="font-size:14px">' + d.kn.length + (gesch ? ' wahre Geschichten' : ' Kniffe') + (d.vb && d.vb.length ? ' · ' + d.vb.length + ' Bücher' : '')""")
ers("""<h2>Kniff des Kapitels</h2></div>' + topKarte(km, d.map[d.top] || km.top);""", """<h2>' + (gesch ? 'Die stärkste Geschichte' : 'Kniff des Kapitels') + '</h2></div>' + topKarte(km, d.map[d.top] || km.top);""")

# 6) Suchzeile als eigene Funktion (für Suche und Finder)
ers("""    var zeig = r.slice(0, S.zeig);
    t.innerHTML = '<div class="zeilen">' + zeig.map(function (o) {
      var x = o[0], km = S.km[x[1]];
      var k = { id: x[0], t: x[2], ic: x[10], gf: ['keine', 'vorsicht', 'finger_weg'][x[8]], my: x[9],
        ea: x[4] > 0 ? x[4] : null, eb: x[4] > 0 ? 0 : null, ma: x[6] > 0 ? x[6] + (x[5] || 0) : null, mb: x[8] < 2 ? x[5] : null };
      return zeile(km, k, '<span>' + esc(km.t) + '</span>');
    }).join('') + '</div>'""", """    var zeig = r.slice(0, S.zeig);
    t.innerHTML = '<div class="zeilen">' + zeig.map(function (o) { return sucheZeile(o[0]); }).join('') + '</div>'""")
ers("""  function seiteMerk() {""", r"""  function sucheZeile(x) {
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
      main.innerHTML = '<div class="seite werkzeug"><header class="wzkopf" style="--c:#2c6e47;--ct:#fff">' + MOTIV('rechner') +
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

  function seiteMerk() {""")

# 7) Router: Direktlinks #kniff-id / #id, Finder, Rechner
ers("""  function route() {
    var h = aktuell(),""", """  function direktLink(roh) {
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
    var h = aktuell(),""")
ers("""    else if (p[0] === 'merk') { reiterAn(null); seiteMerk(); }""", """    else if (p[0] === 'merk') { reiterAn(null); seiteMerk(); }
    else if (p[0] === 'finder') { reiterAn(null); seiteFinder(); window.scrollTo(0, 0); }
    else if (p[0] === 'rechner') { reiterAn(null); seiteRechner(p[1]); }""")
ers("""    if (p[0] === 'merk') return 'Merkliste – Um die Ecke';""", """    if (p[0] === 'merk') return 'Merkliste – Um die Ecke';
    if (p[0] === 'finder') return 'Ich brauche … – Um die Ecke';
    if (p[0] === 'rechner') return 'Spar-Rechner – Um die Ecke';""")

# 8) Ereignisse
ers("""    } else if (e.target.id === 'fffeld') {""", """    } else if (e.target.id === 'ffq') {
      S.ffq = e.target.value;
      clearTimeout(tippZeit); tippZeit = setTimeout(finderZeig, 40);
    } else if (e.target.id === 'reea' || e.target.id === 'reeb') {
      S.re[e.target.id === 'reea' ? 'ea' : 'eb'] = zahlLies(e.target.value); rechnerRechnen();
    } else if (e.target.id === 'fffeld') {""")
ers("""    if (b.hasAttribute('data-merk')) {""", """    if (b.hasAttribute('data-teilen')) {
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
    } else if (b.hasAttribute('data-merk')) {""")
ers("""  document.addEventListener('error', function (e) {""", """  main.addEventListener('change', function (e) {
    if (e.target.id === 'reid' && S.wz && S.wz.map[e.target.value]) {
      var x = S.wz.map[e.target.value];
      S.re = { id: x[1], n: x[9], takt: x[8], ea: null, eb: null };
      history.replaceState(null, '', '#/rechner/' + encodeURIComponent(x[1])); S.alt = aktuell();
      rechnerKarte();
    }
  });
  document.addEventListener('error', function (e) {""")

# 9) Vorladen: das Kapitel des Kniffs des Tages (wird am ehesten angetippt)
ers("""    setTimeout(function () { if (aktuell() === '' && d.kap[0]) kapitel(d.kap[0].id).catch(function () {}); }, 1500);""",
    """    setTimeout(function () {
      if (aktuell() !== '') return;
      var hd = kniffDesTages(), kid = hd ? hd.km.id : (d.kap[0] && d.kap[0].id);
      if (kid) kapitel(kid).catch(function () {});
    }, 1500);""")

open(ZIEL, 'w', encoding='utf-8').write(s)
print('app.js geschrieben', len(s))
