/* Fotoschule – App-Kern: Router, Lernpfad, Lektion, Aufgaben, Spickzettel, Ausrüstung, Sucher, Einstellungen.
   Übungen (uebungen.js), Bildlabor (labor.js) und Sucher (kamera.js) werden erst geladen, wenn sie gebraucht werden. */
(function () {
  'use strict';
  var VERSION = '1.0.0';
  var BILDWERK = 'https://bildwerk-app.pages.dev/';
  var FS = window.FS, S = FS.speicher, B = FS.bilder;
  var inhalt = document.getElementById('inhalt');
  var cache = {}, skripte = {}, scrollStand = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lade(n) {
    if (!cache[n]) {
      cache[n] = fetch('daten/' + n).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
      cache[n].catch(function () { delete cache[n]; });
    }
    return cache[n];
  }
  function ladeSkript(src) {
    if (!skripte[src]) {
      skripte[src] = new Promise(function (ok, nein) {
        var s = document.createElement('script'); s.src = src; s.async = true;
        s.onload = ok; s.onerror = function () { delete skripte[src]; nein(new Error('Skript ' + src)); };
        document.head.appendChild(s);
      });
    }
    return skripte[src];
  }
  FS.ladeSkript = ladeSkript; FS.esc = esc;
  function geraet() {
    var g = S.einst().geraet; if (g) return g;
    return /android/i.test(navigator.userAgent) ? 'android' : 'ios';
  }
  function ruhig() { return S.einst().ruhig || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  FS.ruhig = ruhig;
  function fehlerAnsicht(e) {
    inhalt.innerHTML = '<div class="karte"><h2>Das hat nicht geklappt</h2><p class="leise">Die Inhalte konnten nicht geladen werden (' + esc(e && e.message) + '). Ist das Handy offline und die App noch nie geöffnet worden? Dann einmal mit Netz öffnen – danach läuft sie auch ohne.</p><button class="knopf haupt" type="button" onclick="location.reload()">Neu laden</button></div>';
  }

  // ---------- Lernpfad ----------
  function zaehle(pfad) {
    var l = S.lektionen(), alle = 0, fertig = 0, naechste = null;
    pfad.kapitel.forEach(function (k) {
      k.lektionen.forEach(function (x) { alle++; if (l[x.id] && l[x.id].fertig) fertig++; else if (!naechste) naechste = x; });
    });
    return { alle: alle, fertig: fertig, naechste: naechste };
  }
  function ring(anteil) {
    var u = 2 * Math.PI * 30, v = u * (1 - anteil);
    return '<svg class="ring" viewBox="0 0 74 74" aria-hidden="true"><circle cx="37" cy="37" r="30" fill="none" stroke="#3d3832" stroke-width="7"/>' +
      '<circle cx="37" cy="37" r="30" fill="none" stroke="#f2b25a" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + u.toFixed(1) + '" stroke-dashoffset="' + v.toFixed(1) + '" transform="rotate(-90 37 37)"/>' +
      '<text x="37" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="#f3ede4" font-family="ui-monospace,Menlo,monospace">' + Math.round(anteil * 100) + '%</text></svg>';
  }
  function zeigePfad() {
    return lade('pfad.json').then(function (pfad) {
      var z = zaehle(pfad), l = S.lektionen(), h = '';
      h += '<section class="buehne">' + ring(z.alle ? z.fertig / z.alle : 0) +
        '<h1 class="mit-ring">Nicht die Technik macht das Bild, sondern das Können.</h1>' +
        '<p class="mit-ring">' + z.alle + ' Lektionen mit Übungen zum Anfassen – für jedes Smartphone. ' + z.fertig + ' davon geschafft.</p>';
      if (z.naechste) {
        h += '<a class="weiter" href="#/l/' + z.naechste.id + '"><span class="bildchen">' + B.pikto(B.LEKTION[z.naechste.id]) + '</span><span><small>' + (z.fertig ? 'Weiter mit' : 'Los geht’s mit') + ' Lektion ' + z.naechste.nr + '</small><b>' + esc(z.naechste.titel) + '</b></span>' + B.pfeilR + '</a>';
      } else {
        h += '<a class="weiter" href="#/aufgaben"><span class="bildchen">' + B.pikto('stern') + '</span><span><small>Alle Lektionen geschafft</small><b>Jetzt draußen üben: Foto-Aufgaben</b></span>' + B.pfeilR + '</a>';
      }
      h += '</section>';
      pfad.kapitel.forEach(function (k, ki) {
        var f = k.lektionen.filter(function (x) { return l[x.id] && l[x.id].fertig; }).length, voll = f === k.lektionen.length;
        h += '<section class="bogen" id="k-' + k.id + '" aria-labelledby="kt-' + k.id + '"><div class="bogen-kopf">' + B.abzeichen(B.KAPITEL[k.id], voll) +
          '<div><span class="film">FILM ' + String(ki + 1).padStart(2, '0') + '</span><h2 id="kt-' + k.id + '">' + esc(k.titel) + '</h2><small>' + esc(k.kurz) + '</small></div>' +
          '<span class="stand" aria-label="' + f + ' von ' + k.lektionen.length + ' geschafft">' + f + '/' + k.lektionen.length + '</span></div><div class="perfo"></div><div class="bilder">';
        k.lektionen.forEach(function (x, i) {
          var fertig = l[x.id] && l[x.id].fertig, naechste = z.naechste && z.naechste.id === x.id;
          h += '<a class="bild' + (fertig ? ' fertig' : '') + (naechste ? ' naechste' : '') + '" href="#/l/' + x.id + '"><span class="rahmen">' + B.pikto(B.LEKTION[x.id], fertig ? '#c98a5a' : null) +
            '<span class="nr">' + x.nr + 'A</span>' + (fertig ? B.STIFT : '') + '</span><b>' + esc(x.titel) + '</b><span class="vh">' + (fertig ? ' – geschafft' : '') + '</span></a>';
        });
        h += '</div><div class="perfo"></div>';
        if (k.id === 'bearbeitung') h += '<div class="bogen-fuss" style="padding-top:12px">' + bildwerkSprung() + '</div>';
        h += '</section>';
      });
      h += '<p class="fuss">Alle Bilder in dieser App sind gezeichnet – keine fremden Fotos. Quellen stehen in jeder Lektion.<br>Stand der Inhalte: ' + esc(pfad.stand.split('-').reverse().join('.')) + ' · Version ' + VERSION + '</p>';
      return h;
    });
  }
  function bildwerkSprung() {
    return '<a class="sprung" href="' + BILDWERK + '" target="_blank" rel="noopener">' + B.bildwerk + '<span><b>Mit eigenen Fotos weitermachen</b><small>In der Foto-App Bildwerk wendest du die Bearbeitung direkt an – öffnet sich in einem neuen Fenster.</small></span>' + B.pfeilR + '</a>';
  }

  // ---------- Lektion ----------
  var aktuelleUebung = null;
  function zeigeLektion(id) {
    return lade('pfad.json').then(function (pfad) {
      var kap = null, idx = -1, kapNr = 0, flach = [];
      pfad.kapitel.forEach(function (k, ki) { k.lektionen.forEach(function (x, i) { flach.push(x); if (x.id === id) { kap = k; idx = i; kapNr = ki + 1; } }); });
      if (!kap) throw new Error('Lektion nicht gefunden');
      return lade('l-' + kap.id + '.json').then(function (d) {
        var L = d.lektionen.filter(function (x) { return x.id === id; })[0];
        var pos = flach.findIndex(function (x) { return x.id === id; }), nach = flach[pos + 1], vor = flach[pos - 1];
        var st = S.lektion(id), g = geraet(), h = '';
        h += '<a class="zurueck" href="#/" data-zurueck>' + B.pfeilL + 'Lernpfad</a>';
        h += '<header class="lk-kopf"><span class="film">FILM ' + String(kapNr).padStart(2, '0') + ' · BILD ' + L.nr + 'A · ' + esc(kap.titel.toUpperCase()) + '</span><h1>' + esc(L.titel) + '</h1><p>' + esc(L.ziel) + '</p></header>';
        h += '<section class="uebung" aria-labelledby="ue-t"><div class="uebung-kopf"><span class="marke-b">ÜBUNG</span><h2 id="ue-t">Ausprobieren</h2></div><div id="ue-platz"><div class="lade">Übung wird aufgebaut …</div></div></section>';
        h += '<section class="karte"><h2>So geht’s</h2><ol class="schritte">' + L.so_gehts.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>';
        h += '<div class="paar"><div class="tipp">' + B.tipp + '<div><b>Profi-Trick</b>' + esc(L.profi_trick) + '</div></div><div class="fehler">' + B.fehler + '<div><b>Typischer Fehler</b>' + esc(L.typischer_fehler) + '</div></div></div>';
        h += '<section class="karte"><h2>Draußen üben</h2><p style="margin:4px 0 0">' + esc(L.uebung) + '</p>' +
          '<details class="auf"><summary>Warum das so ist</summary><p style="margin-top:0">' + esc(L.erklaerung) + '</p></details></section>';
        h += '<section class="karte" id="geraet-karte"><div class="zeile" style="justify-content:space-between"><h2>Auf deinem Handy</h2><div class="segment" role="group" aria-label="System wählen">' +
          '<button type="button" data-os="ios" aria-pressed="' + (g === 'ios') + '">iOS</button><button type="button" data-os="android" aria-pressed="' + (g === 'android') + '">Android</button></div></div>' +
          '<p id="geraet-text" style="margin:10px 0 0">' + esc(L.geraete_hinweise[g] || '') + '</p><p class="klein leise" style="margin:8px 0 0">Menüs heißen je nach Gerät und Version etwas anders. <a href="#/spick">Zum Kamera-Spickzettel</a></p></section>';
        if (kap.id === 'bearbeitung') h += bildwerkSprung();
        h += '<section class="karte"><h2>Quellen zum Weiterlesen</h2><ul class="quellen">' + L.quellen.map(function (q) { return '<li><a href="' + esc(q.url) + '" target="_blank" rel="noopener">' + esc(q.titel) + '</a></li>'; }).join('') + '</ul></section>';
        h += '<div class="lk-fuss"><button type="button" class="knopf breit abschluss-knopf' + (st.fertig ? ' fertig' : '') + '" id="abschluss">' + (st.fertig ? 'Geschafft – abgehakt' : 'Gelernt – Lektion abhaken') + '</button>' +
          (nach ? '<a class="knopf haupt breit" href="#/l/' + nach.id + '">Nächste: ' + esc(nach.titel) + '</a>' : '<a class="knopf haupt breit" href="#/aufgaben">Zu den Foto-Aufgaben</a>') + '</div>';
        if (vor) h += '<p class="fuss"><a href="#/l/' + vor.id + '">Zurück zu Lektion ' + vor.nr + ': ' + esc(vor.titel) + '</a></p>';
        return { html: h, nach: function () { verdrahteLektion(L, kap, pfad); } };
      });
    });
  }
  function verdrahteLektion(L, kap, pfad) {
    var seg = document.querySelector('#geraet-karte .segment');
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-os]'); if (!b) return;
      S.setzeEinst({ geraet: b.dataset.os });
      seg.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.getElementById('geraet-text').textContent = L.geraete_hinweise[b.dataset.os] || '';
    });
    var ab = document.getElementById('abschluss');
    function abhaken() {
      var vorher = S.lektion(L.id).fertig;
      S.markiere(L.id, { fertig: vorher || Date.now() });
      ab.classList.add('fertig'); ab.textContent = 'Geschafft – abgehakt';
      if (!vorher) pruefeAbzeichen(kap);
    }
    ab.addEventListener('click', function () {
      if (S.lektion(L.id).fertig) { S.markiere(L.id, { fertig: 0 }); ab.classList.remove('fertig'); ab.textContent = 'Gelernt – Lektion abhaken'; }
      else abhaken();
    });
    var platz = document.getElementById('ue-platz');
    ladeSkript('uebungen.js').then(function () {
      if (!document.body.contains(platz)) return;
      aktuelleUebung = FS.uebungen.starte(platz, L, {
        erfolg: function () { S.markiere(L.id, { geuebt: Date.now() }); abhaken(); }
      });
    }).catch(function () { platz.innerHTML = '<p class="leise">Die Übung konnte nicht geladen werden. Mit Netz einmal neu öffnen.</p>'; });
  }
  function pruefeAbzeichen(kap) {
    var l = S.lektionen();
    var voll = kap.lektionen.every(function (x) { return l[x.id] && l[x.id].fertig; });
    if (voll) toast(B.abzeichen(B.KAPITEL[kap.id], true), 'Abzeichen verdient', 'Kapitel „' + kap.titel + '“ komplett geschafft.');
  }
  function toast(svg, titel, text) {
    var t = document.createElement('div');
    t.setAttribute('role', 'status');
    t.style.cssText = 'position:fixed;left:50%;bottom:calc(var(--navh) + var(--unten) + 16px);z-index:60;display:flex;gap:12px;align-items:center;max-width:min(420px,92vw);padding:12px 16px;border-radius:16px;background:#2b2622;border:1px solid #f2b25a;box-shadow:0 12px 40px rgba(0,0,0,.6);transform:translate(-50%,20px);opacity:0;transition:transform .35s cubic-bezier(.2,1.4,.4,1),opacity .3s';
    t.innerHTML = '<span style="width:56px;height:56px;flex:none">' + svg + '</span><span><b style="display:block">' + esc(titel) + '</b><span class="leise">' + esc(text) + '</span></span>';
    document.body.appendChild(t);
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.style.transform = 'translate(-50%,0)'; t.style.opacity = '1'; }); });
    setTimeout(function () { t.style.opacity = '0'; t.style.transform = 'translate(-50%,20px)'; setTimeout(function () { t.remove(); }, 400); }, 4200);
  }
  FS.toast = toast;

  // ---------- Foto-Aufgaben ----------
  function zeigeAufgaben() {
    return Promise.all([lade('aufgaben.json'), lade('pfad.json')]).then(function (r) {
      var A = r[0], pfad = r[1], erl = S.aufgaben(), nach = {}, titel = {};
      A.aufgaben.forEach(function (a) { nach[a.id] = a; });
      pfad.kapitel.forEach(function (k) { k.lektionen.forEach(function (x) { titel[x.id] = x.titel; }); });
      var tage = Math.floor((Date.now() - S.start()) / 864e5), heute = null;
      for (var i = 0; i < A.aufgaben.length; i++) { var c = A.aufgaben[(tage + i) % A.aufgaben.length]; if (!erl[c.id]) { heute = c; break; } }
      var gesamt = Object.keys(erl).filter(function (k) { return nach[k]; }).length;
      var h = '<section class="buehne"><svg class="ring" viewBox="0 0 74 74" aria-hidden="true">' + ring(gesamt / A.aufgaben.length).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>' +
        '<h1 class="mit-ring">Foto-Aufgaben</h1><p class="mit-ring">' + esc(A.meta.spielidee.split('.')[0]) + '. Jede klappt mit jedem Smartphone. ' + gesamt + ' von ' + A.aufgaben.length + ' erledigt.</p></section>';
      if (heute) h += '<h2 style="font-size:16px;margin:0 0 8px;color:var(--text2)">Heute dran</h2><div class="aufgaben" style="margin-bottom:18px">' + aufgabeKarte(heute, erl, titel, A, true) + '</div>';
      A.meta.stufen.forEach(function (s) {
        var ids = s.aufgaben, f = ids.filter(function (x) { return erl[x]; }).length;
        h += '<section class="rolle"><div class="rolle-kopf">' + B.abzeichen('serie', f === ids.length, 'STUFE ' + s.stufe) + '<div style="flex:1"><h2>Stufe ' + s.stufe + ': ' + esc(s.name) + '</h2><small>' + f + ' von ' + ids.length + ' erledigt</small>' +
          '<div class="leiste"><i style="transform:scaleX(' + (f / ids.length) + ')"></i></div></div></div><div class="aufgaben">';
        ids.forEach(function (x) { if (nach[x]) h += aufgabeKarte(nach[x], erl, titel, A, false); });
        h += '</div></section>';
      });
      h += '<div class="hinweis-ehrlich">' + B.info + '<div>' + esc(A.meta.respekt || '') + '</div></div>';
      return { html: h, nach: function () { verdrahteAufgaben(); } };
    });
  }
  function aufgabeKarte(a, erl, titel, A, heute) {
    var nr = parseInt(a.id.slice(1), 10), done = !!erl[a.id];
    var punkte = '<span class="punkte" aria-label="Schwierigkeit ' + a.schwierigkeit + ' von 3">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= a.schwierigkeit ? 'an' : '') + '"></i>'; }).join('') + '</span>';
    return '<article class="aufgabe' + (done ? ' erledigt' : '') + (heute ? ' heute' : '') + '" data-id="' + a.id + '">' + (done ? '<span class="haken">' + B.HAKEN + '</span>' : '') +
      '<button type="button" aria-expanded="' + (heute ? 'true' : 'false') + '"><span class="tag">' + (heute ? 'HEUTE' : 'TAG ' + nr) + '</span><b>' + esc(a.titel) + '</b>' + (done ? '' : punkte) + '</button>' +
      '<div class="inhalt"' + (heute ? '' : ' hidden') + '><p style="margin:0">' + esc(a.aufgabe) + '</p><ul>' + a.worauf_achten.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
      '<p class="klein leise" style="margin:0 0 10px">' + esc((A.meta.schwierigkeit || {})[a.schwierigkeit] || '') + '</p>' +
      '<div class="zeile"><button type="button" class="knopf ' + (done ? '' : 'haupt') + '" data-erledigt>' + (done ? 'Doch noch nicht' : 'Foto gemacht – erledigt') + '</button>' +
      (titel[a.lektion_id] ? '<a class="knopf" href="#/l/' + a.lektion_id + '">Lektion: ' + esc(titel[a.lektion_id]) + '</a>' : '') + '</div></div></article>';
  }
  function verdrahteAufgaben() {
    inhalt.addEventListener('click', aufgabenKlick);
  }
  function aufgabenKlick(e) {
    if (!location.hash.startsWith('#/aufgaben')) { inhalt.removeEventListener('click', aufgabenKlick); return; }
    var karte = e.target.closest('.aufgabe'); if (!karte) return;
    if (e.target.closest('[data-erledigt]')) {
      var id = karte.dataset.id, an = !S.aufgaben()[id];
      S.setzeAufgabe(id, an);
      if (an) toast(B.HAKEN, 'Erledigt', 'Stark – das Foto zählt. Schau es dir morgen noch einmal kritisch an.');
      var y = window.scrollY; route().then(function () { window.scrollTo(0, y); });
      return;
    }
    var b = e.target.closest('.aufgabe > button');
    if (b) { var inn = karte.querySelector('.inhalt'), auf = inn.hidden; inn.hidden = !auf; b.setAttribute('aria-expanded', auf); }
  }

  // ---------- Kamera-Spickzettel ----------
  var spickOS = null;
  function zeigeSpick() {
    return lade('kamera.json').then(function (K) {
      var os = spickOS || geraet(), d = K[os], h = '';
      h += '<section class="buehne"><h1>Kamera-Spickzettel</h1><p>Wo die Profi-Funktionen in der eingebauten Kamera-App stecken – kurz, mit Weg und Praxis-Tipp.</p>' +
        '<div class="segment" role="group" aria-label="System wählen"><button type="button" data-os="ios" aria-pressed="' + (os === 'ios') + '">iOS</button><button type="button" data-os="android" aria-pressed="' + (os === 'android') + '">Android</button></div></section>';
      var intro = os === 'ios' ? (d.bedienung_ios26 && d.bedienung_ios26.kurz + ' ' + (d.bedienung_ios26.aeltere_ios || '')) : d.hinweis;
      h += '<div class="hinweis-ehrlich">' + B.info + '<div>' + esc(intro) + '<br><span class="klein leise">' + esc(os === 'ios' ? K.meta.geltung_ios : K.meta.geltung_android) + '</span></div></div>';
      h += '<input class="suche" type="search" id="spick-suche" placeholder="Suchen, z. B. Belichtung, Raster, RAW …" aria-label="Funktionen durchsuchen" autocomplete="off"><div style="height:12px"></div><div class="gitter" id="spick-liste">';
      d.funktionen.forEach(function (f) {
        h += '<article class="funk" data-text="' + esc((f.name + ' ' + f.wozu + ' ' + f.wo).toLowerCase()) + '"><h3>' + B.pikto(spickBild(f.id)) + '<span>' + esc(f.name) + (f.pruefen ? '<span class="pruefen" title="Vor Gebrauch am Gerät prüfen">prüfen</span>' : '') + '</span></h3>' +
          '<p class="leise" style="margin:6px 0 0">' + esc(f.wozu) + '</p><div class="wo"><b>SO FINDEST DU ES</b>' + esc(f.wo) + '</div>' +
          '<p style="margin:0"><b style="color:var(--warm2)">Tipp:</b> ' + esc(f.profi_tipp) + '</p>' +
          '<details class="auf"><summary>Geräte und Quellen</summary><p class="klein" style="margin-top:0">' + esc(f.modelle) + '</p><ul class="quellen klein">' +
          (f.quellen || []).map(function (u) { return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a></li>'; }).join('') + '</ul>' +
          (f.lektion_id ? '<a class="knopf" href="#/l/' + esc(f.lektion_id) + '">Passende Lektion</a>' : '') + '</details></article>';
      });
      h += '</div><p class="leise" id="spick-leer" hidden>Nichts gefunden. Anderes Wort probieren.</p>';
      h += '<section class="karte" style="margin-top:16px"><h2>Ehrlich gesagt</h2><ul>' + K.ehrlich_gesagt.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
        '<details class="auf"><summary>Kostenlose Kamera-Apps mit manuellen Reglern</summary><p class="klein leise" style="margin-top:0">' + esc(K.apps_kostenlos.hinweis) + '</p>' +
        K.apps_kostenlos.liste.map(function (a) {
          return '<div class="funk" style="margin-bottom:10px"><h3>' + esc(a.name) + (a.pruefen ? '<span class="pruefen">prüfen</span>' : '') + '</h3><p class="klein leise" style="margin:4px 0">' + esc(a.plattform) + ' · ' + esc(a.kosten) + '</p><p style="margin:4px 0">' + esc(a.kann) + '</p><p class="klein leise" style="margin:4px 0">' + esc(a.hinweis) + '</p>' +
            '<ul class="quellen klein">' + (a.quellen || []).map(function (u) { return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a></li>'; }).join('') + '</ul></div>';
        }).join('') + '</details><p class="klein leise">' + esc(K.meta.quellenlage) + '</p></section>';
      return { html: h, nach: function () {
        document.querySelector('.buehne .segment').addEventListener('click', function (e) {
          var b = e.target.closest('button[data-os]'); if (!b) return; spickOS = b.dataset.os; route();
        });
        var su = document.getElementById('spick-suche');
        su.addEventListener('input', function () {
          var q = su.value.trim().toLowerCase(), n = 0;
          document.querySelectorAll('#spick-liste .funk').forEach(function (k) { var an = !q || k.dataset.text.indexOf(q) >= 0; k.hidden = !an; if (an) n++; });
          document.getElementById('spick-leer').hidden = n > 0;
        });
      } };
    });
  }
  function spickBild(id) {
    var m = [['raster', 'raster'], ['wasserwaage', 'horizont'], ['fokus', 'fokus'], ['ae-af', 'fokus'], ['belichtung', 'belichtung'], ['helligkeit', 'belichtung'], ['raw', 'raw'], ['format', 'raw'], ['aufloesung', 'raw'],
      ['nacht', 'mond'], ['makro', 'linse'], ['stile', 'farbe'], ['weiss', 'farbe'], ['spiegeln', 'symmetrie'], ['serie', 'serie'], ['laut', 'export'], ['kamerasteuerung', 'export'], ['aktion', 'export'], ['zoom', 'zoom'], ['objektiv', 'zoom'],
      ['portraet', 'bokeh'], ['langzeit', 'nacht'], ['panorama', 'berg'], ['timer', 'stativ'], ['fernaus', 'stativ'], ['beibehalten', 'karten'], ['pro-modus', 'histo'], ['iso', 'histo'], ['verschluss', 'wasser'], ['manueller', 'fokus'], ['selfie', 'portraet']];
    for (var i = 0; i < m.length; i++) if (id.indexOf(m[i][0]) >= 0) return m[i][1];
    return 'linse';
  }

  // ---------- Ausrüstung ----------
  function zeigeAusruestung() {
    return lade('ausruestung.json').then(function (A) {
      var gruppen = { 1: 'Zuerst – größte Wirkung pro Euro', 2: 'Wenn du an eine Grenze stößt', 3: 'Nur bei Bedarf' };
      var max = Math.max.apply(null, A.hilfen.map(function (x) { return x.preis_eur.bis; }));
      var start = A.hilfen.filter(function (x) { return x.prioritaet === 1; });
      var sv = start.reduce(function (s, x) { return s + x.preis_eur.von; }, 0), sb = start.reduce(function (s, x) { return s + x.preis_eur.bis; }, 0);
      var h = '<section class="buehne"><h1>Ausrüstung für wenig Geld</h1><p>' + esc(A.meta.grundsatz) + '</p>' +
        '<div class="weiter" style="cursor:default"><span class="bildchen">' + B.pikto('stativ') + '</span><span><small>Starter-Set aus der ersten Gruppe</small><b>' + start.length + ' Helfer für etwa ' + sv + '–' + sb + ' €</b></span></div></section>';
      [1, 2, 3].forEach(function (p) {
        var liste = A.hilfen.filter(function (x) { return x.prioritaet === p; }); if (!liste.length) return;
        h += '<h2 style="font-size:17px;margin:18px 0 10px">' + gruppen[p] + '</h2><div class="gitter">';
        liste.forEach(function (x) {
          var von = x.preis_eur.von, bis = x.preis_eur.bis;
          h += '<article class="funk"><h3>' + B.pikto(ausrBild(x.id)) + '<span>' + esc(x.name) + '</span></h3>' +
            '<div class="preis"><span class="skala" aria-hidden="true"><i style="transform:scaleX(' + Math.max(0.04, bis / max).toFixed(3) + ')"></i></span><b>' + (von === 0 ? 'ab 0' : von) + '–' + bis + ' €</b></div>' +
            '<p style="margin:4px 0">' + esc(x.wirkung) + '</p><p class="klein leise" style="margin:4px 0"><b>Wann:</b> ' + esc(x.wann_sinnvoll) + '</p>' +
            '<div class="gratis"><b>Kostenlos:</b> ' + esc(x.kostenlose_alternative) + '</div>' +
            '<details class="auf"><summary>Worauf achten</summary><p style="margin-top:0">' + esc(x.worauf_achten) + '</p>' + (x.lektion_id ? '<a class="knopf" href="#/l/' + esc(x.lektion_id) + '">Passende Lektion</a>' : '') + '</details></article>';
        });
        h += '</div>';
      });
      h += '<section class="karte" style="margin-top:18px"><h2>Lieber nicht</h2><ul>' + A.lieber_nicht.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><p class="klein leise">' + esc(A.meta.preise) + '</p></section>';
      return h;
    });
  }
  function ausrBild(id) {
    return ({ tuch: 'linse', aufheller: 'reflektor', 'stativ-mini': 'stativ', fernausloeser: 'export', 'stativ-reise': 'stativ', diffusor: 'weich', 'led-leuchte': 'lampe', hintergrund: 'produkt', spruehflasche: 'wasser', 'makro-vorsatz': 'zoom', polfilter: 'farbe', 'nd-filter': 'wasser', powerbank: 'export', speicher: 'raw', handschlaufe: 'linien', gimbal: 'horizont', glaskugel: 'kugel' })[id] || 'linse';
  }

  // ---------- Sucher (Kamera-Übung) ----------
  function zeigeKamera() {
    var h = '<section class="buehne"><h1>Sucher-Übung</h1><p>Raster und Wasserwaage über dem Live-Bild – zum Üben von Bildaufbau und geradem Horizont. Die Kamera startet erst, wenn du tippst.</p></section>' +
      '<div class="hinweis-ehrlich">' + B.info + '<div><b>Ehrlich:</b> Die Kamera-App deines Handys kann viel mehr (Belichtung, Objektive, Nachtmodus, RAW). Diese Übung zeigt nur Raster und Wasserwaage. Es wird nichts gespeichert und nichts gesendet; das Bild bleibt auf deinem Gerät.</div></div>' +
      '<div id="kamera-platz"><button type="button" class="knopf haupt breit" id="kamera-start" style="min-height:56px">Kamera starten</button></div>';
    return Promise.resolve({ html: h, nach: function () {
      document.getElementById('kamera-start').addEventListener('click', function () {
        var platz = document.getElementById('kamera-platz'); platz.innerHTML = '<div class="lade">Kamera wird geöffnet …</div>';
        ladeSkript('kamera.js').then(function () { aktuelleUebung = FS.kamera.starte(platz); })
          .catch(function () { platz.innerHTML = '<p class="leise">Die Sucher-Übung konnte nicht geladen werden.</p>'; });
      });
    } });
  }

  // ---------- Einstellungen ----------
  function zeigeEinstellungen() {
    var e = S.einst();
    var hg = document.createElement('div'); hg.className = 'blatt-hg';
    var b = document.createElement('div'); b.className = 'blatt'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-modal', 'true'); b.setAttribute('aria-label', 'Einstellungen');
    b.innerHTML = '<div class="griff"></div><h2 style="font-size:20px;margin-bottom:6px">Einstellungen</h2>' +
      '<div class="schalter-zeile"><span>Mein Handy-System</span><div class="segment" role="group" aria-label="System"><button type="button" data-os="ios" aria-pressed="' + (geraet() === 'ios') + '">iOS</button><button type="button" data-os="android" aria-pressed="' + (geraet() === 'android') + '">Android</button></div></div>' +
      '<div class="schalter-zeile"><span>Bewegung reduzieren</span><button type="button" class="schalter" role="switch" id="sch-ruhig" aria-checked="' + !!e.ruhig + '" aria-label="Bewegung reduzieren"></button></div>' +
      '<div class="schalter-zeile"><span>Offline nutzbar</span><span class="leise klein" id="offline-stand">wird geprüft …</span></div>' +
      '<p class="klein leise">Dein Fortschritt wird nur auf diesem Gerät gespeichert. Alle Bilder sind gezeichnet; es werden keine Fotos hochgeladen.</p>' +
      '<div class="zeile"><button type="button" class="knopf rot" id="loeschen">Fortschritt löschen</button><button type="button" class="knopf haupt" id="zu">Fertig</button></div>' +
      '<p class="fuss">Fotoschule · Version ' + VERSION + '</p>';
    document.body.appendChild(hg); document.body.appendChild(b);
    var zu = function () { hg.remove(); b.remove(); document.getElementById('einst-knopf').focus(); };
    hg.addEventListener('click', zu); b.querySelector('#zu').addEventListener('click', zu);
    b.querySelector('#zu').focus();
    b.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') zu(); });
    b.querySelector('.segment').addEventListener('click', function (ev) {
      var x = ev.target.closest('button[data-os]'); if (!x) return; S.setzeEinst({ geraet: x.dataset.os }); spickOS = null;
      b.querySelectorAll('.segment button').forEach(function (y) { y.setAttribute('aria-pressed', y === x); });
    });
    var sr = b.querySelector('#sch-ruhig');
    sr.addEventListener('click', function () { var an = sr.getAttribute('aria-checked') !== 'true'; sr.setAttribute('aria-checked', an); S.setzeEinst({ ruhig: an }); document.documentElement.classList.toggle('ruhig', an); });
    b.querySelector('#loeschen').addEventListener('click', function () {
      if (confirm('Wirklich allen Fortschritt (Lektionen und Aufgaben) auf diesem Gerät löschen?')) { S.allesLoeschen(); zu(); route(); }
    });
    var os = b.querySelector('#offline-stand');
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) os.textContent = 'ja';
    else os.textContent = 'nach dem nächsten Öffnen';
  }
  document.getElementById('einst-knopf').addEventListener('click', zeigeEinstellungen);

  // ---------- Router ----------
  var letzte = '';
  function route() {
    var r = (location.hash || '#/').slice(1) || '/';
    if (letzte) scrollStand[letzte] = window.scrollY;
    if (aktuelleUebung && aktuelleUebung.stopp) { try { aktuelleUebung.stopp(); } catch (e) {} }
    aktuelleUebung = null;
    var teile = r.split('/').filter(Boolean), p, bereich = teile[0] || 'pfad';
    if (bereich === 'l' && teile[1]) p = zeigeLektion(teile[1]);
    else if (bereich === 'aufgaben') p = zeigeAufgaben();
    else if (bereich === 'spick') p = zeigeSpick();
    else if (bereich === 'ausruestung') p = zeigeAusruestung();
    else if (bereich === 'kamera') p = zeigeKamera();
    else { bereich = 'pfad'; p = zeigePfad(); }
    document.querySelectorAll('#nav a').forEach(function (a) {
      var an = a.dataset.r === (bereich === 'l' ? 'pfad' : bereich);
      if (an) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var ziel = r;
    return p.then(function (erg) {
      var html = typeof erg === 'string' ? erg : erg.html;
      inhalt.innerHTML = '<div class="ansicht">' + html + '</div>';
      if (erg && erg.nach) erg.nach();
      var titelEl = inhalt.querySelector('h1');
      document.title = (titelEl && bereich !== 'pfad' ? titelEl.textContent + ' – ' : '') + 'Fotoschule – Profi-Fotos mit dem Handy';
      if (bereich === 'pfad' && scrollStand[ziel] != null) window.scrollTo(0, scrollStand[ziel]);
      else if (letzte !== ziel) window.scrollTo(0, 0);
      letzte = ziel;
    }).catch(function (e) { fehlerAnsicht(e); letzte = ziel; });
  }
  FS.route = route;
  window.addEventListener('hashchange', route);
  if (S.einst().ruhig) document.documentElement.classList.add('ruhig');
  S.start();
  route();
  // Vorausladen im Leerlauf: Übungs-Code, damit die erste Lektion sofort startet
  var leer = window.requestIdleCallback || function (f) { return setTimeout(f, 1500); };
  leer(function () { ladeSkript('uebungen.js').catch(function () {}); });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
