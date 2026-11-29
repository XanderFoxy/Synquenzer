/* Fotoschule – Übungen. Aus werkzeug/ue/*.js zusammengesetzt (werkzeug/baue-uebungen.sh). Nicht direkt bearbeiten.
   8 Grundformen: vergleich, regler, ziehen, tippen (wahl/punkte), timing, zeichnen, sortieren, assistent.
   Alle Szenen sind gezeichnetes SVG; Bewegung nur über transform/opacity. */
(function () {
  'use strict';
  var FS = window.FS, esc = FS.esc, B = FS.bilder;
  var U = {};           // Übung je Lektions-ID
  var nid = 0;
  function uid(p) { return (p || 'g') + (++nid); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function klemm(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rnd(seed) { var s = seed >>> 0; return function () { s += 0x6D2B79F5; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function svg(inhalt, w, h, extra) { return '<svg viewBox="0 0 ' + (w || 360) + ' ' + (h || 240) + '" xmlns="http://www.w3.org/2000/svg" ' + (extra || '') + '>' + inhalt + '</svg>'; }
  function f(n) { return Math.round(n * 10) / 10; }
  function knoten(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function pt(svgEl, ev) { // Bildschirm-Koordinaten -> SVG-Koordinaten
    var r = svgEl.getBoundingClientRect(), vb = svgEl.viewBox.baseVal;
    return { x: (ev.clientX - r.left) / r.width * vb.width + vb.x, y: (ev.clientY - r.top) / r.height * vb.height + vb.y };
  }
  function rueck(el, art, text) { el.className = 'rueck ' + (art || ''); el.innerHTML = text; }
  // Gemeinsame Hülle: Auftrag, Szene, Steuerung, Rückmeldung, Erfolg
  function huelle(platz, auftrag) {
    platz.innerHTML = '<p class="auftrag">' + auftrag + '</p><div class="szene"></div><div class="steuer"></div><div class="rueck" aria-live="polite"></div><div class="erfolg-platz"></div>';
    return { szene: $('.szene', platz), steuer: $('.steuer', platz), rueck: $('.rueck', platz), erfolg: $('.erfolg-platz', platz) };
  }
  function erfolgZeigen(h, api, text) {
    if (h.erfolg.firstChild) return;
    h.erfolg.innerHTML = '<div class="erfolg">' + B.STEMPEL + '<div><b>Geschafft!</b><br><span class="leise">' + text + '</span></div></div>';
    api.erfolg();
  }
  function reglerHtml(r) {
    var id = uid('r');
    return '<div class="regler"><label for="' + id + '">' + esc(r.label) + '</label><input type="range" id="' + id + '" data-k="' + r.id + '" min="' + r.min + '" max="' + r.max + '" step="' + (r.step || 1) + '" value="' + r.wert + '"><output for="' + id + '"></output></div>';
  }
  function schalterHtml(s) {
    return '<div class="regler" style="grid-template-columns:minmax(88px,auto) 1fr"><span style="font-size:14px;color:var(--text2)">' + esc(s.label) + '</span><div class="chips" data-s="' + s.id + '">' +
      s.optionen.map(function (o, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === s.wert) + '">' + esc(o) + '</button>'; }).join('') + '</div></div>';
  }
  function rafDrossel(fn) { var an = false, arg; return function (a) { arg = a; if (an) return; an = true; requestAnimationFrame(function () { an = false; fn(arg); }); }; }

  // ---------- Grundform REGLER: Szene hängt von Reglern/Schaltern ab ----------
  // cfg: auftrag, regler[{id,label,min,max,step,wert,fmt}], schalter[{id,label,optionen,wert}], szene(w)->svg, bewerte(w)->{art,text,ok}, ok-Text, hoch
  function reglerUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), w = {}, bewegt = false;
    (cfg.regler || []).forEach(function (r) { w[r.id] = r.wert; });
    (cfg.schalter || []).forEach(function (s) { w[s.id] = s.wert; });
    h.steuer.innerHTML = (cfg.regler || []).map(reglerHtml).join('') + (cfg.schalter || []).map(schalterHtml).join('') + (cfg.extra || '');
    if (cfg.hoch) h.szene.classList.add('hoch');
    var erst = true;
    var zeichne = rafDrossel(function () {
      if (!cfg.aktualisiere || erst) h.szene.innerHTML = cfg.szene(w);
      if (cfg.aktualisiere) cfg.aktualisiere(h.szene, w);
      erst = false;
      (cfg.regler || []).forEach(function (r) { var o = $('input[data-k="' + r.id + '"]', h.steuer).nextElementSibling; o.textContent = r.fmt ? r.fmt(w[r.id], w) : w[r.id]; });
      var b = cfg.bewerte(w);
      rueck(h.rueck, b.art, b.text);
      if (b.ok && bewegt) erfolgZeigen(h, api, cfg.okText || b.text);
    });
    h.steuer.addEventListener('input', function (e) { var k = e.target.dataset.k; if (!k) return; w[k] = parseFloat(e.target.value); bewegt = true; zeichne(); });
    h.steuer.addEventListener('click', function (e) {
      var b = e.target.closest('.chips[data-s] .chip'); if (!b) return;
      var grp = b.parentNode; w[grp.dataset.s] = parseInt(b.dataset.i, 10); bewegt = true;
      $$('.chip', grp).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      zeichne();
    });
    if (cfg.nachAufbau) cfg.nachAufbau(h, w, zeichne, function () { bewegt = true; });
    zeichne();
    return {};
  }

  // ---------- Grundform WAHL: Quiz/Auswahl in Schritten, Szene zeigt die gewählte Variante ----------
  // cfg: auftrag, schritte[{frage, szene(v)->svg, optionen[{t, ok, warum, v}] , gitter}], mindestens, ende(text)
  function wahlUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), i = 0, punkte = 0, ergebnisse = [];
    function zeigeSchritt() {
      var s = cfg.schritte[i];
      h.szene.innerHTML = s.szene(null);
      h.steuer.innerHTML = '<p style="margin:0;font-weight:600">' + (cfg.schritte.length > 1 ? '<span class="leise klein">' + (i + 1) + '/' + cfg.schritte.length + ' · </span>' : '') + esc(s.frage) + '</p><div class="chips">' +
        s.optionen.map(function (o, k) { return '<button type="button" class="chip" data-k="' + k + '">' + esc(o.t) + '</button>'; }).join('') + '</div>' + punkteLeiste();
      rueck(h.rueck, '', s.hinweis || 'Tippe auf eine Antwort.');
    }
    function punkteLeiste() {
      if (cfg.schritte.length < 2) return '';
      return '<div class="fortschritt-punkte" aria-hidden="true">' + cfg.schritte.map(function (_, k) { return '<i class="' + (k < ergebnisse.length ? (ergebnisse[k] ? 'ok' : 'no') : k === i ? 'an' : '') + '"></i>'; }).join('') + '</div>';
    }
    h.steuer.addEventListener('click', function (e) {
      var b = e.target.closest('.chip[data-k]');
      if (b && ergebnisse.length === i) {
        var s = cfg.schritte[i], o = s.optionen[+b.dataset.k];
        if (o.v !== undefined) h.szene.innerHTML = s.szene(o.v);
        var ok = !!o.ok; ergebnisse.push(ok); if (ok) punkte++;
        $$('.chip[data-k]', h.steuer).forEach(function (x) { var oo = s.optionen[+x.dataset.k]; if (oo.ok) x.classList.add('ok'); if (x === b && !ok) x.classList.add('falsch'); x.disabled = true; });
        b.disabled = false;
        rueck(h.rueck, ok ? 'gut' : 'schlecht', (ok ? '<b>Richtig.</b> ' : '<b>Nicht ganz.</b> ') + esc(o.warum || ''));
        var fp = $('.fortschritt-punkte', h.steuer); if (fp) fp.outerHTML = punkteLeiste();
        var weiter = document.createElement('button'); weiter.type = 'button'; weiter.className = 'knopf haupt'; weiter.dataset.weiter = '1';
        weiter.textContent = i + 1 < cfg.schritte.length ? 'Weiter' : 'Auswerten';
        h.steuer.appendChild(weiter);
        return;
      }
      if (e.target.closest('[data-weiter]')) {
        i++;
        if (i < cfg.schritte.length) { zeigeSchritt(); return; }
        var mind = cfg.mindestens || Math.ceil(cfg.schritte.length * 0.6);
        h.steuer.innerHTML = punkteLeiste() + '<div class="zeile" style="justify-content:center"><button type="button" class="knopf" data-neu="1">Noch einmal</button></div>';
        if (punkte >= mind) { rueck(h.rueck, 'gut', punkte + ' von ' + cfg.schritte.length + ' richtig. ' + (cfg.ende || '')); erfolgZeigen(h, api, cfg.okText || 'Du liest Bilder wie ein Profi.'); }
        else rueck(h.rueck, 'warn', punkte + ' von ' + cfg.schritte.length + ' richtig – für das Abzeichen brauchst du ' + mind + '. Lies die Erklärungen und probier es noch einmal.');
        return;
      }
      if (e.target.closest('[data-neu]')) { i = 0; punkte = 0; ergebnisse = []; zeigeSchritt(); }
    });
    zeigeSchritt();
    return {};
  }

  // ---------- Grundform ZIEHEN: Teile in einer Szene verschieben ----------
  // cfg: auftrag, start{id:{x,y}}, szene(pos)->svg (Teile tragen data-zieh="id"), bewerte(pos)->{art,text,ok}, einrasten(id,p)->p, grenzen{id:[x0,y0,x1,y1]}
  function ziehUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), pos = JSON.parse(JSON.stringify(cfg.start)), aktiv = null, ab = null, bewegt = false;
    h.szene.classList.add('greif');
    if (cfg.hoch) h.szene.classList.add('hoch');
    if (cfg.extra) h.steuer.innerHTML = cfg.extra;
    function zeichne() {
      h.szene.innerHTML = cfg.szene(pos);
      var b = cfg.bewerte(pos); rueck(h.rueck, b.art, b.text);
      if (b.ok && bewegt && !aktiv) erfolgZeigen(h, api, cfg.okText || b.text);
    }
    var neu = rafDrossel(zeichne);
    h.szene.addEventListener('pointerdown', function (e) {
      var t = e.target.closest('[data-zieh]'); if (!t) return;
      var s = $('svg', h.szene); aktiv = t.dataset.zieh; var p = pt(s, e); ab = { x: p.x - pos[aktiv].x, y: p.y - pos[aktiv].y };
      try { h.szene.setPointerCapture(e.pointerId); } catch (x) {}
      e.preventDefault();
    });
    h.szene.addEventListener('pointermove', function (e) {
      if (!aktiv) return; var s = $('svg', h.szene), p = pt(s, e), g = (cfg.grenzen && cfg.grenzen[aktiv]) || [0, 0, 360, 240];
      pos[aktiv] = { x: klemm(p.x - ab.x, g[0], g[2]), y: klemm(p.y - ab.y, g[1], g[3]) }; bewegt = true; neu();
    });
    function los() {
      if (!aktiv) return;
      if (cfg.einrasten) pos[aktiv] = cfg.einrasten(aktiv, pos[aktiv], pos);
      aktiv = null; zeichne();
    }
    h.szene.addEventListener('pointerup', los); h.szene.addEventListener('pointercancel', los);
    if (cfg.nachAufbau) cfg.nachAufbau(h, pos, zeichne, function () { bewegt = true; });
    zeichne();
    return {};
  }

  // ---------- Grundform VERGLEICH: Trennschieber zwischen zwei Zuständen (nur transform) ----------
  function vergleichHtml(a, b, la, lb) {
    return '<div class="vgl" style="position:relative;overflow:hidden">' + a +
      '<div class="vgl-maske" style="position:absolute;inset:0;overflow:hidden;will-change:transform"><div class="vgl-innen" style="position:absolute;inset:0;will-change:transform">' + b + '</div></div>' +
      '<span class="marke-t" style="left:8px">' + esc(la) + '</span><span class="marke-t" style="right:8px">' + esc(lb) + '</span>' +
      '<div class="trenn" role="slider" tabindex="0" aria-label="Vergleich verschieben" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6 3 12l6 6M15 6l6 6-6 6"/></svg></i></div></div>';
  }
  function vergleichVerdrahten(wurzel, start, beiBewegung) {
    var box = $('.vgl', wurzel), maske = $('.vgl-maske', box), innen = $('.vgl-innen', box), tr = $('.trenn', box), anteil = start == null ? 0.5 : start, zieht = false;
    function setze(a) {
      anteil = klemm(a, 0, 1); var w = box.getBoundingClientRect().width;
      maske.style.transform = 'translateX(' + (anteil * w) + 'px)'; innen.style.transform = 'translateX(' + (-anteil * w) + 'px)';
      tr.style.transform = 'translateX(' + (anteil * w) + 'px)'; tr.setAttribute('aria-valuenow', Math.round(anteil * 100));
      if (beiBewegung) beiBewegung(anteil);
    }
    box.addEventListener('pointerdown', function (e) { zieht = true; try { box.setPointerCapture(e.pointerId); } catch (x) {} var r = box.getBoundingClientRect(); setze((e.clientX - r.left) / r.width); e.preventDefault(); });
    box.addEventListener('pointermove', function (e) { if (!zieht) return; var r = box.getBoundingClientRect(); setze((e.clientX - r.left) / r.width); });
    box.addEventListener('pointerup', function () { zieht = false; }); box.addEventListener('pointercancel', function () { zieht = false; });
    tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') setze(anteil - 0.05); if (e.key === 'ArrowRight') setze(anteil + 0.05); });
    box.style.touchAction = 'none';
    var ro = window.ResizeObserver ? new ResizeObserver(function () { setze(anteil); }) : null; if (ro) ro.observe(box);
    requestAnimationFrame(function () { setze(anteil); });
    return { setze: setze };
  }

  // ---------- Grundform PUNKTE: Stellen in einer Szene finden ----------
  // cfg: auftrag, szene svg, punkte[{x,y,r,text}], daneben-Text
  function punkteUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), gef = {};
    h.szene.innerHTML = cfg.szene;
    h.steuer.innerHTML = '<div class="fortschritt-punkte">' + cfg.punkte.map(function () { return '<i></i>'; }).join('') + '</div>';
    rueck(h.rueck, '', 'Noch ' + cfg.punkte.length + ' Stellen zu finden. Tippe direkt ins Bild.');
    h.szene.addEventListener('click', function (e) {
      var s = $('svg', h.szene), p = pt(s, e), treffer = -1;
      cfg.punkte.forEach(function (q, k) { if (!gef[k] && Math.hypot(p.x - q.x, p.y - q.y) < (q.r || 26)) treffer = k; });
      if (treffer < 0) { rueck(h.rueck, 'warn', cfg.daneben || 'Da ist alles in Ordnung. Schau genauer hin – an Kanten und Rändern.'); return; }
      gef[treffer] = 1; var q = cfg.punkte[treffer];
      s.insertAdjacentHTML('beforeend', '<circle cx="' + q.x + '" cy="' + q.y + '" r="' + (q.r || 26) + '" fill="rgba(232,85,63,.12)" stroke="#e8553f" stroke-width="3" stroke-dasharray="6 4"/>');
      var n = Object.keys(gef).length;
      $$('.fortschritt-punkte i', h.steuer).forEach(function (x, k) { x.className = k < n ? 'ok' : ''; });
      rueck(h.rueck, 'gut', '<b>Gefunden:</b> ' + esc(q.text) + (n < cfg.punkte.length ? ' – noch ' + (cfg.punkte.length - n) + '.' : ''));
      if (n === cfg.punkte.length) erfolgZeigen(h, api, cfg.okText || 'Alle Stellen gefunden.');
    });
    return {};
  }

  // ---------- Grundform TIMING: bewegte Szene, im richtigen Moment auslösen ----------
  // cfg: auftrag, szene svg (Element mit id aus cfg.bewegt), dauer ms, bahn(t 0..1)->{x,y,r,s,o}, treffer(t)->bool|Güte, knopf, serie
  function timingUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), t0 = performance.now(), lauf = true, raf = 0, ergebnisse = [], dauer = cfg.dauer * (FS.ruhig() ? 1.8 : 1);
    h.szene.innerHTML = cfg.szene;
    h.steuer.innerHTML = '<div class="zeile" style="justify-content:center">' + (cfg.vorKnopf || '') + '<button type="button" class="knopf haupt" data-aus style="min-width:150px;min-height:56px">' + (cfg.knopf || 'Auslösen') + '</button>' +
      (cfg.serie ? '<button type="button" class="knopf" data-serie style="min-height:56px">Serie (10 Bilder)</button>' : '') + '</div><div class="kontakt" style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px"></div>';
    var el = $('#' + cfg.bewegt, h.szene);
    function phase() { return ((performance.now() - t0) % dauer) / dauer; }
    function schleife() {
      if (!lauf) return;
      var t = phase(), b = cfg.bahn(t);
      el.setAttribute('transform', 'translate(' + f(b.x || 0) + ' ' + f(b.y || 0) + ')' + (b.r ? ' rotate(' + f(b.r) + ' ' + (b.rx || 0) + ' ' + (b.ry || 0) + ')' : '') + (b.s ? ' scale(' + b.s + ')' : ''));
      if (cfg.jeBild) cfg.jeBild(h, t);
      raf = requestAnimationFrame(schleife);
    }
    function bild(t) {
      var g = cfg.treffer(t), k = $('.kontakt', h.steuer);
      var kl = cfg.miniatur ? cfg.miniatur(t) : '';
      k.insertAdjacentHTML('beforeend', '<div style="border-radius:4px;overflow:hidden;outline:2px solid ' + (g ? '#92cc9c' : '#4a443d') + '">' + kl + '</div>');
      while (k.children.length > 10) k.removeChild(k.firstChild);
      return g;
    }
    h.steuer.addEventListener('click', function (e) {
      if (e.target.closest('[data-aus]')) {
        var t = phase(), g = bild(t); ergebnisse.push(g);
        rueck(h.rueck, g ? 'gut' : 'warn', g ? cfg.gut : cfg.schlecht(t));
        if (g && (!cfg.mindestTreffer || ergebnisse.filter(Boolean).length >= cfg.mindestTreffer)) erfolgZeigen(h, api, cfg.okText || cfg.gut);
      } else if (e.target.closest('[data-serie]')) {
        var tStart = phase(), n = 0, tr = 0;
        var iv = setInterval(function () { var g = bild(phase()); if (g) tr++; if (++n >= 10) { clearInterval(iv); rueck(h.rueck, tr ? 'gut' : 'warn', cfg.serieText(tr)); if (tr) erfolgZeigen(h, api, cfg.okText || cfg.serieText(tr)); } }, dauer / 22);
      } else if (cfg.klick) cfg.klick(e, h);
    });
    rueck(h.rueck, '', cfg.start || 'Beobachte die Bewegung und löse im richtigen Moment aus.');
    raf = requestAnimationFrame(schleife);
    return { stopp: function () { lauf = false; cancelAnimationFrame(raf); } };
  }

  // ---------- Grundform SORTIEREN: Karten per Ziehen ordnen ----------
  function sortierUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), reihe = cfg.karten.map(function (_, i) { return i; });
    var r = rnd(7); for (var i = reihe.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = reihe[i]; reihe[i] = reihe[j]; reihe[j] = t; }
    h.szene.style.display = 'none';
    function zeichne() {
      h.steuer.innerHTML = '<div class="karten">' + reihe.map(function (k, pos) {
        var c = cfg.karten[k];
        return '<div class="sortkarte" data-k="' + k + '" tabindex="0" aria-label="' + esc(c.t) + ', Platz ' + (pos + 1) + '"><svg class="griffe" viewBox="0 0 18 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="6" r="2"/><circle cx="13" cy="6" r="2"/><circle cx="5" cy="12" r="2"/><circle cx="13" cy="12" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="13" cy="18" r="2"/></svg><span class="farbe" style="background:' + c.farbe + '"></span><span style="flex:1"><b>' + esc(c.t) + '</b><br><span class="klein leise">' + esc(c.k) + '</span></span>' +
          '<button type="button" class="knopf-rund" data-hoch aria-label="nach oben"' + (pos ? '' : ' disabled style="opacity:.3"') + '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg></button></div>';
      }).join('') + '</div><button type="button" class="knopf haupt" data-pruef>Reihenfolge prüfen</button>';
    }
    zeichne();
    rueck(h.rueck, '', 'Ziehe die Karten an den Griffpunkten – oder tippe auf den Pfeil, um eine Karte nach oben zu schieben.');
    var zug = null;
    h.steuer.addEventListener('pointerdown', function (e) {
      var k = e.target.closest('.sortkarte'); if (!k || e.target.closest('button')) return;
      var karten = $$('.sortkarte', h.steuer), hoehe = k.getBoundingClientRect().height + 8;
      zug = { el: k, start: e.clientY, idx: karten.indexOf(k), hoehe: hoehe, n: karten.length };
      k.classList.add('zieht'); try { k.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault();
    });
    h.steuer.addEventListener('pointermove', function (e) {
      if (!zug) return; var dy = e.clientY - zug.start; zug.el.style.transform = 'translateY(' + dy + 'px)';
      zug.ziel = klemm(zug.idx + Math.round(dy / zug.hoehe), 0, zug.n - 1);
    });
    function los() {
      if (!zug) return; var z = zug; zug = null;
      if (z.ziel != null && z.ziel !== z.idx) { var k = reihe.splice(z.idx, 1)[0]; reihe.splice(z.ziel, 0, k); }
      zeichne();
    }
    h.steuer.addEventListener('pointerup', los); h.steuer.addEventListener('pointercancel', los);
    h.steuer.addEventListener('click', function (e) {
      var hb = e.target.closest('[data-hoch]');
      if (hb) { var k = +hb.closest('.sortkarte').dataset.k, p = reihe.indexOf(k); if (p > 0) { reihe.splice(p, 1); reihe.splice(p - 1, 0, k); zeichne(); } return; }
      if (e.target.closest('[data-pruef]')) {
        var richtig = 0;
        $$('.sortkarte', h.steuer).forEach(function (el, pos) { var ok = +el.dataset.k === pos; if (ok) richtig++; el.classList.add(ok ? 'richtig' : 'falsch'); });
        if (richtig === reihe.length) { rueck(h.rueck, 'gut', cfg.gut); erfolgZeigen(h, api, cfg.okText || cfg.gut); }
        else rueck(h.rueck, 'warn', richtig + ' von ' + reihe.length + ' Karten stehen richtig (grün). ' + cfg.tipp);
      }
    });
    return {};
  }

  // ---------- KETTE: mehrere Runden nacheinander (Runde 2 erst nach Runde 1) ----------
  // teile: [{t:'Titel', f: function(box, api) -> ctrl}]
  function kette(platz, api, teile) {
    var i = 0, ctrl = null;
    function start() {
      if (ctrl && ctrl.stopp) { try { ctrl.stopp(); } catch (e) {} }
      platz.innerHTML = (teile.length > 1 ? '<div class="runden" aria-label="Runden">' + teile.map(function (t, k) {
        return '<span class="' + (k < i ? 'ok' : k === i ? 'an' : '') + '">' + (k + 1) + ' · ' + esc(t.t) + '</span>';
      }).join('') + '</div>' : '') + '<div class="runde"></div>';
      var box = $('.runde', platz);
      ctrl = teile[i].f(box, {
        erfolg: function () {
          if (i + 1 < teile.length) {
            if ($('[data-runde]', platz)) return;
            var b = document.createElement('button'); b.type = 'button'; b.className = 'knopf haupt breit'; b.dataset.runde = '1';
            b.style.marginTop = '12px'; b.textContent = 'Weiter: Runde ' + (i + 2) + ' – ' + teile[i + 1].t;
            b.addEventListener('click', function () { i++; start(); var k = $('.runden', platz); if (k) k.scrollIntoView({ block: 'nearest' }); });
            platz.appendChild(b);
          } else api.erfolg();
        }
      }) || {};
    }
    start();
    return { stopp: function () { if (ctrl && ctrl.stopp) ctrl.stopp(); } };
  }

  // ---------- Grundform ZEICHNEN: eine Linie mit dem Finger ziehen ----------
  // cfg: auftrag, szene(svg-Inhalt ohne <svg>), bewerte(punkte[]) -> {ok,art,text}, loesung (svg-Inhalt), w,h
  function zeichenUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), W = cfg.w || 360, H = cfg.h || 240, pkt = [], zieht = false;
    h.szene.classList.add('greif');
    h.szene.innerHTML = svg(cfg.szene + '<g class="loesung" style="opacity:0;transition:opacity .6s">' + (cfg.loesung || '') + '</g><polyline class="strich" fill="none" stroke="#ffd699" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" points=""/>', W, H);
    var s = $('svg', h.szene), pl = $('.strich', s);
    rueck(h.rueck, '', cfg.start || 'Zieh mit dem Finger eine Linie direkt ins Bild.');
    h.steuer.innerHTML = '<div class="zeile"><button type="button" class="knopf" data-neu>Linie löschen</button></div>';
    function setze() { pl.setAttribute('points', pkt.map(function (p) { return f(p.x) + ',' + f(p.y); }).join(' ')); }
    h.szene.addEventListener('pointerdown', function (e) { zieht = true; pkt = [pt(s, e)]; setze(); try { h.szene.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    h.szene.addEventListener('pointermove', function (e) {
      if (!zieht) return; var p = pt(s, e), l = pkt[pkt.length - 1];
      if (Math.hypot(p.x - l.x, p.y - l.y) > 3) { pkt.push(p); setze(); }
    });
    function los() {
      if (!zieht) return; zieht = false;
      if (pkt.length < 4) { rueck(h.rueck, 'warn', 'Etwas länger ziehen – folge mit dem Finger dem Weg, den dein Auge nimmt.'); return; }
      var b = cfg.bewerte(pkt);
      rueck(h.rueck, b.art || (b.ok ? 'gut' : 'warn'), b.text);
      if (b.ok) { $('.loesung', s).style.opacity = '1'; erfolgZeigen(h, api, cfg.okText || b.text); }
    }
    h.szene.addEventListener('pointerup', los); h.szene.addEventListener('pointercancel', los);
    h.steuer.addEventListener('click', function (e) { if (e.target.closest('[data-neu]')) { pkt = []; setze(); } });
    return {};
  }

  // ---------- Grundform HALTEN: Finger still halten, während „belichtet“ wird ----------
  // cfg: auftrag, dauer, szene(unruhe 0..1, fertig) -> svg, ziel{x,y}, grenze (SVG-Einheiten), gut, schlecht
  function halteUebung(platz, api, cfg) {
    var h = huelle(platz, cfg.auftrag), lauf = null, raf = 0;
    h.szene.classList.add('greif');
    function zeige(unruhe, fertig, rest) {
      h.szene.innerHTML = svg(cfg.szene(unruhe, fertig) +
        (fertig ? '' : '<g transform="translate(' + cfg.ziel.x + ' ' + cfg.ziel.y + ')"><circle r="30" fill="rgba(255,214,153,.12)" stroke="#ffd699" stroke-width="2.5" stroke-dasharray="5 5"/><circle r="6" fill="#ffd699"/>' +
          (rest != null ? '<text y="-40" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="18" font-weight="700" fill="#fff">' + rest.toFixed(1) + ' s</text>' : '<text y="52" text-anchor="middle" font-size="13" fill="#fff">hier halten</text>') + '</g>'), 360, 240);
    }
    zeige(0, false, null);
    rueck(h.rueck, '', cfg.start || 'Leg den Finger auf den Kreis und halte ihn ganz still, bis die Zeit abgelaufen ist.');
    h.szene.addEventListener('pointerdown', function (e) {
      var s = $('svg', h.szene), p = pt(s, e);
      if (Math.hypot(p.x - cfg.ziel.x, p.y - cfg.ziel.y) > 44) { rueck(h.rueck, 'warn', 'Tippe genau auf den Kreis.'); return; }
      lauf = { t0: performance.now(), p0: p, max: 0, weg: 0, letzt: p };
      try { h.szene.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault();
      (function tick() {
        if (!lauf) return; var t = (performance.now() - lauf.t0) / cfg.dauer;
        if (t >= 1) { ende(); return; }
        zeige(Math.min(1, lauf.weg / (cfg.grenze * 4)), false, (1 - t) * cfg.dauer / 1000);
        raf = requestAnimationFrame(tick);
      })();
    });
    h.szene.addEventListener('pointermove', function (e) {
      if (!lauf) return; var p = pt($('svg', h.szene), e);
      lauf.weg += Math.hypot(p.x - lauf.letzt.x, p.y - lauf.letzt.y); lauf.letzt = p;
    });
    function abbruch() { if (!lauf) return; cancelAnimationFrame(raf); lauf = null; zeige(0, false, null); rueck(h.rueck, 'warn', 'Zu früh losgelassen – das Handy hätte noch belichtet. Noch einmal.'); }
    function ende() {
      var u = Math.min(1, lauf.weg / (cfg.grenze * 4)), ok = lauf.weg <= cfg.grenze; lauf = null;
      zeige(u, true, null);
      rueck(h.rueck, ok ? 'gut' : 'warn', ok ? cfg.gut : cfg.schlecht);
      if (ok) erfolgZeigen(h, api, cfg.okText || cfg.gut);
    }
    h.szene.addEventListener('pointerup', abbruch); h.szene.addEventListener('pointercancel', abbruch);
    return { stopp: function () { lauf = null; cancelAnimationFrame(raf); } };
  }

  // ---------- Bildlabor (Canvas) – erst laden, wenn eine Lektion es braucht ----------
  function labor(platz, api, art) {
    platz.innerHTML = '<div class="lade">Bildlabor wird eingerichtet …</div>';
    var ctrl = { stopp: function () { ctrl.aus = true; if (ctrl.innen && ctrl.innen.stopp) ctrl.innen.stopp(); } };
    FS.ladeSkript('labor.js').then(function () { if (!ctrl.aus && document.body.contains(platz)) ctrl.innen = FS.labor.starte(platz, api, art); })
      .catch(function () { platz.innerHTML = '<p class="leise">Das Bildlabor konnte nicht geladen werden. Mit Netz einmal neu öffnen.</p>'; });
    return ctrl;
  }

  // ---------- Gezeichnete Bausteine für Szenen (viewBox 360×240) ----------
  var Z = {
    verlauf: function (id, farben, quer) {
      return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (quer ? 1 : 0) + '" y2="' + (quer ? 0 : 1) + '">' + farben.map(function (c, i) {
        return '<stop offset="' + (i / (farben.length - 1)) + '" stop-color="' + c + '"/>'; }).join('') + '</linearGradient>';
    },
    himmel: function (id, oben, unten, h) { return '<defs>' + Z.verlauf(id, [oben, unten]) + '</defs><rect width="360" height="' + (h || 240) + '" fill="url(#' + id + ')"/>'; },
    raster: function (op, farbe) {
      return '<g stroke="' + (farbe || '#fff') + '" stroke-width="1.2" opacity="' + (op == null ? 0.55 : op) + '" pointer-events="none"><path d="M120 0v240M240 0v240M0 80h360M0 160h360"/></g>';
    },
    sonne: function (x, y, r, farbe) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.9) + '" fill="' + (farbe || '#ffd699') + '" opacity=".18"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (farbe || '#ffe7b8') + '"/>'; },
    wolke: function (x, y, s, farbe) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + (farbe || '#fff') + '"><ellipse cx="0" cy="0" rx="26" ry="11"/><ellipse cx="-14" cy="3" rx="16" ry="9"/><ellipse cx="16" cy="2" rx="18" ry="10"/><ellipse cx="2" cy="-7" rx="14" ry="10"/></g>';
    },
    berge: function (farbe1, farbe2, y) {
      y = y || 150;
      return '<path d="M0 ' + (y + 10) + ' 50 ' + (y - 40) + ' 95 ' + (y - 5) + ' 150 ' + (y - 62) + ' 215 ' + (y - 8) + ' 262 ' + (y - 44) + ' 320 ' + (y - 4) + ' 360 ' + (y - 26) + 'V240H0Z" fill="' + farbe1 + '"/>' +
        '<path d="M0 ' + (y + 20) + ' 70 ' + (y - 6) + ' 140 ' + (y + 14) + ' 220 ' + (y - 14) + ' 300 ' + (y + 12) + ' 360 ' + (y - 2) + 'V240H0Z" fill="' + farbe2 + '"/>';
    },
    baum: function (x, y, s, farbe) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-3" y="-18" width="6" height="20" fill="#4a3424"/><circle cx="0" cy="-30" r="16" fill="' + (farbe || '#3f6b3a') + '"/><circle cx="-9" cy="-24" r="10" fill="' + (farbe || '#3f6b3a') + '"/><circle cx="10" cy="-23" r="11" fill="' + (farbe || '#3f6b3a') + '"/><circle cx="-4" cy="-36" r="6" fill="#fff" opacity=".09"/></g>';
    },
    person: function (x, y, s, farbe, haut) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-9 0v-22a9 9 0 0 1 18 0V0z" fill="' + (farbe || '#e8553f') + '"/><rect x="-7" y="-2" width="5" height="16" rx="2" fill="#2b2a33"/><rect x="2" y="-2" width="5" height="16" rx="2" fill="#2b2a33"/><circle cy="-38" r="7.5" fill="' + (haut || '#e9b48f') + '"/><path d="M-7.5 -40a7.5 7.5 0 0 1 15 0c-3-3-11-3-15 0z" fill="#3a2a20"/></g>';
    },
    leuchtturm: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-10 0-6.5-58h13L10 0z" fill="#f3ede4"/><path d="M-9.2-12h18.4l-.7-11H-8.5zM-7.6-35h15.2l-.6-10H-7z" fill="#e8553f"/><rect x="-8" y="-68" width="16" height="10" fill="#2b2a33"/><rect x="-5" y="-66" width="10" height="7" fill="#ffd699"/><path d="M-10-68h20l-10-9z" fill="#e8553f"/><rect x="-14" y="-1" width="28" height="5" rx="2" fill="#5c5750"/></g>';
    },
    haus: function (x, y, s, wand, dach, licht) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-20" y="-28" width="40" height="28" fill="' + (wand || '#d9cbb4') + '"/><path d="M-24-28 0-48l24 20z" fill="' + (dach || '#8e3b2e') + '"/><rect x="-13" y="-20" width="9" height="9" fill="' + (licht || '#5b6f86') + '"/><rect x="4" y="-20" width="9" height="9" fill="' + (licht || '#5b6f86') + '"/><rect x="-4" y="-12" width="8" height="12" fill="#5a3c2a"/></g>';
    },
    vogel: function (x, y, s, farbe) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" d="M-10 0q5-6 10 0q5-6 10 0" fill="none" stroke="' + (farbe || '#2b2a33') + '" stroke-width="2.4" stroke-linecap="round"/>'; },
    boot: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 0h44l-7 9h-30z" fill="#7a4f17"/><path d="M0 0V-34L20-3z" fill="#f3ede4"/><path d="M-2-2V-28L-17-2z" fill="#e9dccb"/></g>';
    },
    // Kugel mit Licht aus Winkel w (Grad, 0 = rechts, -90 = oben), weich 0..1
    kugel: function (id, cx, cy, r, w, weich, farbe) {
      var a = w * Math.PI / 180, lx = 0.5 + Math.cos(a) * 0.32, ly = 0.5 + Math.sin(a) * 0.32;
      var sx = cx - Math.cos(a) * r * 0.9, sy = cy + r * 0.95;
      return '<defs><radialGradient id="' + id + '" cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + (0.75 + weich * 0.25) + '"><stop offset="0" stop-color="#fff6e8"/><stop offset="' + (0.12 + weich * 0.25) + '" stop-color="' + (farbe || '#e2a35e') + '"/><stop offset="' + (0.75 + weich * 0.1) + '" stop-color="#5a3412"/><stop offset="1" stop-color="#2a170a"/></radialGradient>' +
        '<filter id="' + id + 'f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + f(1 + weich * 9) + '"/></filter></defs>' +
        '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="' + f(r * (1 + weich * 0.5)) + '" ry="' + f(r * 0.26) + '" fill="#000" opacity="' + f(0.55 - weich * 0.25) + '" filter="url(#' + id + 'f)"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + ')"/>';
    },
    // einfaches Gesicht, Licht von Winkel w (Grad, 0 = rechts im Bild), staerke 0..1, flach = gleichmäßig
    gesicht: function (id, cx, cy, s, w, staerke, opt) {
      opt = opt || {};
      var a = w * Math.PI / 180, lx = 0.5 + Math.cos(a) * 0.38, ly = 0.45 + Math.sin(a) * 0.3, st = staerke == null ? 1 : staerke;
      var haut = opt.haut || '#e3ac85', schatten = opt.schatten || '#6b3f2a';
      return '<defs><radialGradient id="' + id + '" cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + f(0.95 - st * 0.25) + '"><stop offset="0" stop-color="#ffe3cc"/><stop offset=".45" stop-color="' + haut + '"/><stop offset="1" stop-color="' + (st > 0.2 ? schatten : haut) + '"/></radialGradient></defs>' +
        '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' +
        '<path d="M-34 60c4-22 16-30 34-30s30 8 34 30z" fill="' + (opt.hemd || '#3c5a7a') + '"/><rect x="-9" y="16" width="18" height="18" fill="' + haut + '"/><rect x="-9" y="16" width="18" height="18" fill="url(#' + id + ')"/>' +
        '<ellipse cx="0" cy="0" rx="25" ry="31" fill="url(#' + id + ')"/>' +
        '<path d="M-26-6c-2-24 12-34 26-34s30 10 26 34c-3-12-10-20-26-20s-23 8-26 20z" fill="' + (opt.haar || '#3a2a20') + '"/>' +
        '<ellipse cx="-9" cy="-2" rx="3.4" ry="2.2" fill="#2b1d16"/><ellipse cx="9" cy="-2" rx="3.4" ry="2.2" fill="#2b1d16"/>' +
        '<path d="M0 0v10l-3 2" fill="none" stroke="#8a5238" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><path d="M-7 18q7 4 14 0" fill="none" stroke="#8a3c32" stroke-width="2" stroke-linecap="round"/>' +
        (opt.dreieck ? '<path d="M' + (opt.dreieck * -13) + ' 3l' + (opt.dreieck * 5) + ' 9-' + (opt.dreieck * 6) + ' 0z" fill="#ffe3cc" opacity=".55"/>' : '') + '</g>';
    },
    hund: function (x, y, s, kopf) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="34" ry="20" fill="#b9874f"/><rect x="-28" y="8" width="9" height="24" rx="4" fill="#9a6d3c"/><rect x="18" y="8" width="9" height="24" rx="4" fill="#9a6d3c"/><path d="M-32-4q-18-8-16-26" fill="none" stroke="#b9874f" stroke-width="7" stroke-linecap="round"/>' +
        '<g transform="translate(30 -16) rotate(' + (kopf || 0) + ')"><ellipse cx="6" cy="0" rx="18" ry="16" fill="#c9965c"/><ellipse cx="18" cy="6" rx="9" ry="7" fill="#e5c392"/><circle cx="25" cy="4" r="3.2" fill="#2b1d16"/><path d="M-4-10q-6 16 4 22" fill="#7a5530"/><circle cx="10" cy="-4" r="2.8" fill="#2b1d16"/><circle cx="10.8" cy="-4.8" r=".9" fill="#fff"/></g></g>';
    },
    streifen: function (id, farbe) { // Warnstreifen (z. B. für ausgebrannte Flächen)
      return '<pattern id="' + id + '" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="' + (farbe || '#e8553f') + '" opacity=".75"/></pattern>';
    },
    text: function (x, y, t, gr, farbe, anker) { return '<text x="' + x + '" y="' + y + '" font-size="' + (gr || 13) + '" font-weight="700" fill="' + (farbe || '#fff') + '" text-anchor="' + (anker || 'middle') + '" font-family="-apple-system,Segoe UI,Roboto,sans-serif">' + esc(t) + '</text>'; },
    griff: function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 26) + '" fill="#fff" fill-opacity="0"/>'; }
  };
  function mischF(a, b, t) { // Hex-Farben mischen
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), r = [16, 8, 0].map(function (s) { var x = (pa >> s) & 255, y = (pb >> s) & 255; return Math.round(x + (y - x) * t); });
    return '#' + r.map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  function hell(c, ev) { // Farbe um ev Blendenstufen heller/dunkler, an Weiß begrenzt
    var p = parseInt(c.slice(1), 16), k = Math.pow(2, ev);
    return '#' + [16, 8, 0].map(function (s) { var v = Math.min(255, Math.round(((p >> s) & 255) * k)); return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  function reihe(t, stufen) { for (var i = stufen.length - 1; i >= 0; i--) if (t >= stufen[i][0]) return stufen[i]; return stufen[0]; }

  // ================= Kapitel Grundlagen =================
  function nachtSzene(id, unschaerfe, geist) {
    var b = unschaerfe > 0.02 ? ' filter="url(#' + id + 'b)"' : '';
    var lampen = [60, 170, 290].map(function (x) { return '<rect x="' + (x - 1.5) + '" y="120" width="3" height="80" fill="#3a3530"/><circle cx="' + x + '" cy="118" r="16" fill="#ffd699" opacity=".25"/><circle cx="' + x + '" cy="118" r="5" fill="#fff2d6"/>'; }).join('');
    var fenster = ''; var r = rnd(4);
    for (var i = 0; i < 26; i++) { var x = 8 + Math.floor(r() * 30) * 12, y = 70 + Math.floor(r() * 8) * 12; fenster += '<rect x="' + x + '" y="' + y + '" width="6" height="7" fill="' + (r() > 0.5 ? '#ffcf7a' : '#f2b25a') + '" opacity="' + f(0.6 + r() * 0.4) + '"/>'; }
    var inhalt = '<rect width="360" height="240" fill="url(#' + id + 'h)"/><circle cx="300" cy="40" r="12" fill="#f6efe0"/>' +
      '<path d="M0 200V90h40V60h36v40h30V74h44v30h34V56h40v44h34V80h46v34h56v86z" fill="#16181f"/>' + fenster + lampen +
      '<rect y="200" width="360" height="40" fill="#121318"/><path d="M0 222h360" stroke="#3a3530" stroke-width="2" stroke-dasharray="18 14"/>';
    return '<defs>' + Z.verlauf(id + 'h', ['#0c1430', '#24335a', '#3d3550']) + '<filter id="' + id + 'b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + f(unschaerfe * 5) + '"/></filter></defs>' +
      '<g' + b + '>' + inhalt + (geist ? '<g opacity=".45" transform="translate(' + f(unschaerfe * 9) + ' ' + f(unschaerfe * 4) + ')">' + inhalt + '</g>' : '') + '</g>';
  }

  U['linse-und-halten'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Linse putzen', f: function (box, a) {
        var h = huelle(box, 'Auf der Linse liegt ein Fettfilm von den Fingern. <b>Wisch mit dem Finger über das Bild</b>, wie mit einem Brillentuch über die Linse.');
        var id = uid('n'), weg = 0, letzt = null;
        h.szene.classList.add('greif');
        h.szene.innerHTML = svg(nachtSzene(id, 0) + '<defs><filter id="' + id + 's"><feGaussianBlur stdDeviation="9"/></filter></defs><g class="schleier" style="transition:opacity .2s"><rect width="360" height="240" fill="#d9d2c6" opacity=".38"/>' +
          [60, 170, 290].map(function (x) { return '<circle cx="' + x + '" cy="118" r="44" fill="#ffe2a8" opacity=".55" filter="url(#' + id + 's)"/>'; }).join('') +
          '<path d="M40 60c60 20 120-10 190 14s90 40 110 30" stroke="#fff" stroke-width="18" opacity=".18" fill="none" filter="url(#' + id + 's)"/></g>');
        var schl = $('.schleier', h.szene);
        rueck(h.rueck, '', 'Siehst du die milchigen Lichthöfe um die Lampen? So sieht ein Foto mit schmieriger Linse aus.');
        h.szene.addEventListener('pointerdown', function (e) { letzt = { x: e.clientX, y: e.clientY }; try { h.szene.setPointerCapture(e.pointerId); } catch (x) {} });
        h.szene.addEventListener('pointermove', function (e) {
          if (!letzt) return; weg += Math.hypot(e.clientX - letzt.x, e.clientY - letzt.y); letzt = { x: e.clientX, y: e.clientY };
          var o = Math.max(0, 1 - weg / 1100); schl.style.opacity = f(o);
          if (o < 0.06) { rueck(h.rueck, 'gut', '<b>Klar!</b> Die Lichter sind jetzt knackig, ohne Schleier.'); erfolgZeigen(h, a, 'Linse sauber – das ist der billigste Schärfe-Gewinn überhaupt.'); }
          else if (o < 0.6) rueck(h.rueck, 'warn', 'Schon besser – weiter wischen.');
        });
        h.szene.addEventListener('pointerup', function () { letzt = null; }); h.szene.addEventListener('pointercancel', function () { letzt = null; });
        return {};
      } },
      { t: 'Ruhig halten', f: function (box, a) {
        var sensor = window.DeviceOrientationEvent && ('ontouchstart' in window);
        box.innerHTML = '<div class="teil-a"></div>' + (sensor ? '<details class="auf"><summary>Variante mit Bewegungssensor</summary><p class="klein leise" style="margin-top:0">Halte das Handy flach wie eine Wasserwaage. Die Blase soll 3 Sekunden in der Mitte bleiben. Der Sensor wird erst nach deinem Tippen gefragt; manche Geräte geben ihn im Browser nicht frei.</p><button type="button" class="knopf" data-sensor>Sensor-Variante starten</button><div class="sensor-platz"></div></details>' : '');
        var ctrl = halteUebung($('.teil-a', box), a, {
          auftrag: 'Nachts belichtet das Handy länger. <b>Leg den Finger auf den Kreis und halte ihn 3 Sekunden ganz still</b> – so ruhig, wie du das Handy halten würdest.',
          dauer: 3000, ziel: { x: 180, y: 160 }, grenze: 14,
          szene: function (u, fertig) { var id = uid('n'); return nachtSzene(id, fertig ? u : u * 0.6, fertig && u > 0.1); },
          gut: '<b>Gestochen scharf.</b> Ellbogen an den Körper, ausatmen, sanft auslösen – genau so.',
          schlecht: '<b>Verwackelt.</b> Der Finger hat sich bewegt, deshalb ist das Bild doppelt und weich. Noch einmal, ganz ruhig.'
        });
        var sb = $('[data-sensor]', box), sl = null;
        if (sb) sb.addEventListener('click', function () {
          var sp = $('.sensor-platz', box);
          function los() {
            var basis = null, t0 = 0;
            sp.innerHTML = '<div class="szene" style="margin-top:10px">' + svg('<rect width="360" height="160" fill="#1a1816"/><rect x="40" y="60" width="280" height="40" rx="20" fill="#2c3a24" stroke="#92cc9c" stroke-width="2"/><path d="M165 60v40M195 60v40" stroke="#92cc9c" stroke-width="2"/><circle class="blase" cx="180" cy="80" r="15" fill="#d7f5c0" opacity=".9"/>' + Z.text(180, 140, 'Blase in die Mitte', 13, '#bdb3a5'), 360, 160) + '</div><p class="rueck" aria-live="polite">Halte das Handy flach.</p>';
            var bl = $('.blase', sp), rk = $('.rueck', sp);
            sl = function (e) {
              if (e.gamma == null) return; if (!basis) basis = { g: e.gamma };
              var dx = klemm((e.gamma - basis.g) * 6 + (e.beta != null ? 0 : 0), -120, 120);
              bl.setAttribute('transform', 'translate(' + f(dx) + ' 0)');
              if (Math.abs(dx) < 12) { if (!t0) t0 = performance.now(); var s = (performance.now() - t0) / 1000; rk.textContent = s >= 3 ? 'Drei Sekunden ruhig – stark.' : 'Ruhig … ' + s.toFixed(1) + ' s'; if (s >= 3) { window.removeEventListener('deviceorientation', sl); erfolgZeigen(huelleFake(sp), a, 'Ruhige Hand – mit Sensor gemessen.'); } }
              else { t0 = 0; rk.textContent = 'Blase wandert – zurück zur Mitte.'; }
            };
            window.addEventListener('deviceorientation', sl);
          }
          var DOE = window.DeviceOrientationEvent;
          if (DOE && typeof DOE.requestPermission === 'function') DOE.requestPermission().then(function (r) { if (r === 'granted') los(); else sp.innerHTML = '<p class="leise">Ohne Erlaubnis geht es nur mit der Finger-Variante oben.</p>'; }).catch(function () { sp.innerHTML = '<p class="leise">Der Sensor ist hier nicht verfügbar – nimm die Finger-Variante oben.</p>'; });
          else los();
        });
        return { stopp: function () { if (ctrl.stopp) ctrl.stopp(); if (sl) window.removeEventListener('deviceorientation', sl); } };
      } }
    ]);
  };
  function huelleFake(el) { var e = document.createElement('div'); el.appendChild(e); return { erfolg: e }; }

  U['raster-und-wasserwaage'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Das Bild ist schief. <b>Dreh es mit dem Regler</b>, bis der Horizont genau auf der Rasterlinie liegt.',
      regler: [{ id: 'w', label: 'Drehen', min: -8, max: 8, step: 0.1, wert: 3.4, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ',') + '°'; } }],
      schalter: [{ id: 'r', label: 'Raster', optionen: ['an', 'aus'], wert: 0 }],
      szene: function (w) {
        var id = uid('m');
        return svg('<g transform="rotate(' + f(w.w) + ' 180 120) translate(180 120) scale(1.18) translate(-180 -120)">' + Z.himmel(id, '#7fb0d8', '#f4d7a8', 160) + Z.sonne(250, 70, 14) +
          '<rect y="160" width="360" height="80" fill="#2f5f7d"/><path d="M0 160h360" stroke="#d6e6ef" stroke-width="1.5"/>' + Z.boot(110, 166, 0.9) +
          '<rect x="286" y="96" width="5" height="90" fill="#3a2a20"/><rect x="276" y="92" width="25" height="6" fill="#3a2a20"/>' +
          '<path d="M0 185q90 6 180 0t180 0" stroke="#cfe3ee" stroke-width="1" opacity=".5" fill="none"/></g>' +
          (w.r === 0 ? Z.raster(0.7) : '') + '<g transform="translate(180 24)"><rect x="-40" y="-14" width="80" height="26" rx="13" fill="rgba(0,0,0,.6)"/>' +
          Z.text(0, 4, (Math.abs(w.w) < 0.5 ? 'gerade' : Math.abs(w.w).toFixed(1).replace('.', ',') + '°'), 13, Math.abs(w.w) < 0.5 ? '#ffd699' : '#fff') + '</g>');
      },
      bewerte: function (w) {
        var a = Math.abs(w.w);
        if (a < 0.5) return { ok: true, art: 'gut', text: '<b>Kerzengerade.</b> Unter einem halben Grad sieht niemand mehr eine Neigung.' };
        if (w.r === 1) return { art: 'warn', text: 'Ohne Raster ist das viel schwerer – schalte es wieder an.' };
        return { art: a < 1.5 ? 'warn' : 'schlecht', text: 'Noch ' + a.toFixed(1).replace('.', ',') + '° ' + (w.w > 0 ? 'im Uhrzeigersinn' : 'gegen den Uhrzeigersinn') + ' gekippt.' };
      },
      okText: 'Horizont gerade. In der Kamera-App hilft dir dabei die Wasserwaage.'
    });
  };

  U['fokus-belichtung-sperren'] = function (platz, api) {
    var LUM = { fenster: 0.6, gesicht: 0.2, wand: 0.13, boden: 0.09 };
    return reglerUebung(platz, api, {
      auftrag: 'Die Person steht vor einem hellen Fenster. <b>Tippe ins Bild</b>, wohin die Kamera scharfstellen und messen soll. Danach regelst du mit der Sonne nach.',
      regler: [{ id: 'k', label: 'Sonne (Helligkeit)', min: -2, max: 2, step: 0.1, wert: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ','); } }],
      szene: function (w) {
        var basis = w.ziel ? Math.log(0.45 / LUM[w.ziel]) / Math.LN2 : 0, ev = basis + w.k, id = uid('f');
        var hf = LUM.fenster * Math.pow(2, ev), hg = LUM.gesicht * Math.pow(2, ev), weichF = w.ziel === 'gesicht' ? 2.2 : 0, weichP = w.ziel === 'fenster' ? 2.5 : (w.ziel ? 0 : 0.8);
        w._ev = ev; w._hf = hf; w._hg = hg;
        return svg('<defs>' + Z.streifen(id + 's') + '<filter id="' + id + 'a"><feGaussianBlur stdDeviation="' + weichF + '"/></filter><filter id="' + id + 'b"><feGaussianBlur stdDeviation="' + weichP + '"/></filter></defs>' +
          '<rect width="360" height="240" fill="' + hell('#5a4a3c', ev) + '"/><rect y="200" width="360" height="40" fill="' + hell('#3d3127', ev) + '"/>' +
          '<g filter="url(#' + id + 'a)"><rect x="150" y="30" width="180" height="150" fill="' + hell('#9cc2dc', ev) + '"/>' + '<path d="M150 150q40-30 80-10t100-20V180H150z" fill="' + hell('#7aa25c', ev) + '"/>' + '<circle cx="290" cy="80" r="26" fill="' + hell('#6f9a52', ev) + '"/>' +
          (hf > 0.98 ? '<rect x="150" y="30" width="180" height="150" fill="url(#' + id + 's)"/>' : '') + '</g>' +
          '<path d="M150 30h180v150H150z M240 30v150 M150 105h180" fill="none" stroke="' + hell('#e9dccb', ev) + '" stroke-width="6"/>' +
          '<g filter="url(#' + id + 'b)"><path d="M120 240c2-48 22-66 58-66s56 18 58 66z" fill="' + hell('#33465c', ev) + '"/><rect x="168" y="150" width="20" height="26" fill="' + hell('#b98260', ev) + '"/><ellipse cx="178" cy="128" rx="27" ry="33" fill="' + hell('#c48a66', ev) + '"/>' +
          '<path d="M151 124c-2-26 12-38 27-38s31 10 27 38c-4-12-12-20-27-20s-23 8-27 20z" fill="' + hell('#2a1e16', ev) + '"/><ellipse cx="168" cy="128" rx="3.5" ry="2.2" fill="#201510"/><ellipse cx="188" cy="128" rx="3.5" ry="2.2" fill="#201510"/>' +
          (hg > 0.98 ? '<ellipse cx="178" cy="128" rx="27" ry="33" fill="url(#' + id + 's)"/>' : '') + '</g>' +
          (w.ziel ? '<g transform="translate(' + w.px + ' ' + w.py + ')"><rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#ffd24a" stroke-width="2.5"/><rect x="-40" y="-48" width="80" height="17" rx="4" fill="#ffd24a"/>' + Z.text(0, -35, 'AE/AF-SPERRE', 10, '#2a1a05') +
            '<g transform="translate(36 -4)"><path d="M0-22v44" stroke="#ffd24a" stroke-width="1.5"/><circle cy="' + f(-klemm(w.k, -2, 2) * 10) + '" r="6" fill="#ffd24a"/></g></g>' : ''));
      },
      bewerte: function (w) {
        if (!w.ziel) return { art: '', text: 'Tippe auf eine Stelle im Bild – zum Beispiel aufs Fenster, aufs Gesicht oder auf die Wand.' };
        if (w.ziel === 'fenster') return { art: 'schlecht', text: 'Fenster scharf und richtig belichtet – aber die Person ist fast schwarz, eine Silhouette. Tippe aufs Gesicht.' };
        if (w.ziel !== 'gesicht') return { art: 'warn', text: 'Gemessen auf die ' + (w.ziel === 'wand' ? 'Wand' : 'Ecke') + ' – das Gesicht ist nicht scharf. Tippe genau aufs Gesicht.' };
        if (w._hf > 0.98) return { art: 'warn', text: 'Gesicht scharf und hell – aber das Fenster brennt aus (rote Streifen). Zieh die Sonne etwas nach unten.' };
        if (w._hg < 0.26) return { art: 'warn', text: 'Fenster gerettet, aber jetzt ist das Gesicht zu dunkel. Sonne ein kleines Stück wieder hoch.' };
        return { ok: true, art: 'gut', text: '<b>Perfekt:</b> Gesicht scharf und hell, das Fenster behält Zeichnung.' };
      },
      okText: 'Erst Fokus und Belichtung sperren, dann mit der Sonne nachregeln – das ist der wichtigste Handgriff in der Kamera-App.',
      nachAufbau: function (h, w, zeichne, bewegt) {
        h.szene.addEventListener('click', function (e) {
          var p = pt($('svg', h.szene), e), x = p.x, y = p.y;
          var ziel = Math.hypot((x - 178) / 34, (y - 128) / 40) < 1 ? 'gesicht' : (x > 150 && x < 330 && y > 30 && y < 180) ? 'fenster' : y > 200 ? 'boden' : 'wand';
          w.ziel = ziel; w.px = klemm(x, 44, 316); w.py = klemm(y, 56, 214); w.k = 0;
          var r = $('input[data-k="k"]', h.steuer); r.value = 0; bewegt(); zeichne();
        });
      }
    });
  };

  U['belichtungskorrektur'] = function (platz, api) { return labor(platz, api, 'belichtung'); };

  function zoomSzene(id) {
    var steine = '';
    for (var y = 70; y < 200; y += 8) for (var x = 132 + ((y / 8) % 2) * 6; x < 228; x += 12) steine += '<rect x="' + x + '" y="' + y + '" width="11" height="7" fill="none" stroke="#7a5b45" stroke-width=".7"/>';
    return '<defs>' + Z.verlauf(id + 'h', ['#8fb9dc', '#e9e1cf']) + '</defs><rect width="360" height="240" fill="url(#' + id + 'h)"/>' +
      '<rect x="130" y="60" width="100" height="180" fill="#c9a27e"/>' + steine + '<path d="M122 62 180 14l58 48z" fill="#7a3328"/>' +
      '<circle cx="180" cy="96" r="22" fill="#f3ede4" stroke="#3a2a20" stroke-width="2.5"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var a = i * Math.PI / 6; return '<path d="M' + f(180 + Math.cos(a) * 17) + ' ' + f(96 + Math.sin(a) * 17) + 'L' + f(180 + Math.cos(a) * 20) + ' ' + f(96 + Math.sin(a) * 20) + '" stroke="#3a2a20" stroke-width="1.2"/>'; }).join('') +
      '<path d="M180 96V82M180 96l10 5" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="160" y="150" width="40" height="50" rx="20" fill="#3b2c22"/><path d="M180 150v50M160 175h40" stroke="#c9a27e" stroke-width="1"/>' +
      Z.vogel(70, 50, 1.1) + Z.vogel(96, 38, 0.8) + Z.vogel(290, 60, 1) + '<path d="M0 200h360v40H0z" fill="#5d6b4a"/>' +
      '<rect x="262" y="150" width="60" height="26" fill="#2b4a6a"/>' + Z.text(292, 168, 'MARKT', 12, '#f3ede4') + '<path d="M270 176v24M314 176v24" stroke="#3a3530" stroke-width="3"/>';
  }
  U['objektiv-statt-digitalzoom'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Vergleich', f: function (box, a) {
        var h = huelle(box, 'Beide Bilder zeigen denselben Ausschnitt. <b>Zieh den Schieber</b> hin und her: links echtes Tele-Objektiv, rechts Digitalzoom aus der Hauptkamera.');
        var ia = uid('z'), ib = uid('z');
        var A = svg(zoomSzene(ia)), Bd = svg('<defs><filter id="' + ib + 'd" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="1.5"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 .2 .4 .6 .8 1"/><feFuncG type="discrete" tableValues="0 .2 .4 .6 .8 1"/><feFuncB type="discrete" tableValues="0 .2 .4 .6 .8 1"/></feComponentTransfer></filter>' +
          '<filter id="' + ib + 'r"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3"/><feColorMatrix type="saturate" values="0"/></filter></defs><g filter="url(#' + ib + 'd)">' + zoomSzene(ib) + '</g><rect width="360" height="240" filter="url(#' + ib + 'r)" opacity=".16"/>');
        h.szene.innerHTML = vergleichHtml(A, Bd, 'OPTIK 3×', 'DIGITAL 3×');
        var min = 1, max = 0;
        rueck(h.rueck, '', 'Achte auf die Ziegel, die Uhr und die Schrift.');
        vergleichVerdrahten(h.szene, 0.5, function (an) {
          min = Math.min(min, an); max = Math.max(max, an);
          if (min < 0.3 && max > 0.7) { rueck(h.rueck, 'gut', 'Digitalzoom schneidet nur aus und rechnet hoch: Fugen verschwimmen, Kanten werden stufig, Rauschen wird sichtbar.'); erfolgZeigen(h, a, 'Echte Objektive schlagen Digitalzoom.'); }
        });
        return {};
      } },
      { t: 'Welche Stufe?', f: function (box, a) {
        function bildchen(t) { return function () { return svg('<rect width="360" height="240" fill="#1a1816"/>' + t); }; }
        return wahlUebung(box, a, {
          auftrag: 'Welche Objektiv-Stufe passt? (0,5× = Ultraweitwinkel, 1× = Hauptkamera, 2–5× = Tele, falls dein Handy eins hat.)',
          schritte: [
            { frage: 'Porträt einer Freundin, Kopf und Schultern', szene: bildchen('<defs>' + Z.verlauf('pq', ['#6a5a4a', '#2c2520']) + '</defs><rect width="360" height="240" fill="url(#pq)"/>' + Z.gesicht(uid('g'), 180, 110, 2.2, -40, 0.6)),
              optionen: [{ t: '0,5×' , warum: 'Ultraweit verzerrt Gesichter – die Nase wird groß, die Ohren klein.' }, { t: '2× bis 3×', ok: true, warum: 'Leichtes Tele zeigt Gesichter natürlich und den Hintergrund ruhiger. Ohne Tele: 1× und lieber etwas näher heran.' }, { t: '10× digital', warum: 'So weit hochgerechnet wird die Haut matschig.' }] },
            { frage: 'Kleines Wohnzimmer, alles soll drauf', szene: bildchen('<rect x="20" y="40" width="320" height="160" fill="#4a3d32"/><rect x="40" y="130" width="120" height="50" rx="8" fill="#7a4f17"/><rect x="210" y="70" width="90" height="70" fill="#9cc2dc"/><rect x="190" y="150" width="120" height="8" fill="#5a3c2a"/>'),
              optionen: [{ t: '0,5×', ok: true, warum: 'Ultraweit bringt enge Räume ganz ins Bild. Handy gerade halten, sonst kippen die Wände.' }, { t: '1×', warum: 'Das klappt nur mit Abstand – den hast du in engen Räumen nicht.' }, { t: '3×', warum: 'Tele zeigt nur einen kleinen Ausschnitt.' }] },
            { frage: 'Bergkette am Horizont, Gipfel hintereinander', szene: bildchen(Z.himmel('pb', '#86b6dc', '#f4d7a8') + Z.berge('#6d7f96', '#4a5a6e', 150)),
              optionen: [{ t: '1×', ok: true, warum: 'Die Hauptkamera ist die beste Kamera im Handy – für weite Landschaften ideal.' }, { t: '3× (Tele)', ok: true, warum: 'Tele staucht die Gipfel zusammen – sie wirken mächtiger und rücken aneinander.' }, { t: '10× digital', warum: 'Viel Zoom, wenig Detail – das Bild zerfällt.' }] },
            { frage: 'Konzert, du stehst weit hinten', szene: bildchen('<rect width="360" height="240" fill="#120f1a"/><path d="M90 40 60 200M180 30v170M270 40l30 160" stroke="#b9a2e0" stroke-width="16" opacity=".25"/><rect x="40" y="170" width="280" height="10" fill="#2b2a33"/>' + Z.person(180, 168, 1.2, '#e8553f')),
              optionen: [{ t: 'Größte echte Tele-Stufe', ok: true, warum: 'Die echte Tele-Optik holt am meisten heran, ohne dass das Bild zerfällt. Lieber etwas zuschneiden als weiter digital zoomen.' }, { t: 'Maximaler Digitalzoom', warum: 'Bei wenig Licht und viel Digitalzoom kommen nur Matsch und Rauschen heraus.' }, { t: '0,5×', warum: 'Dann ist die Bühne winzig.' }] }
          ],
          mindestens: 3, okText: 'Du wählst das Objektiv nach dem Motiv – nicht den Zoom-Regler bis zum Anschlag.'
        });
      } }
    ]);
  };

  // ================= Kapitel Bildaufbau =================
  var DRITTEL = [[120, 80], [240, 80], [120, 160], [240, 160]];
  U['drittelregel'] = function (platz, api) {
    return ziehUebung(platz, api, {
      auftrag: '<b>Zieh den Leuchtturm</b> auf einen Schnittpunkt des Rasters und <b>den Horizont</b> (Griff rechts) auf eine der Linien.',
      start: { t: { x: 180, y: 120 }, hz: { x: 336, y: 120 } },
      grenzen: { t: [40, 50, 320, 200], hz: [336, 40, 336, 200] },
      einrasten: function (id, p) {
        if (id === 't') { for (var i = 0; i < 4; i++) if (Math.hypot(p.x - DRITTEL[i][0], p.y - DRITTEL[i][1]) < 24) return { x: DRITTEL[i][0], y: DRITTEL[i][1] }; }
        if (id === 'hz') { if (Math.abs(p.y - 80) < 12) return { x: p.x, y: 80 }; if (Math.abs(p.y - 160) < 12) return { x: p.x, y: 160 }; }
        return p;
      },
      szene: function (pos) {
        var id = uid('d'), hy = pos.hz.y, t = pos.t;
        return svg('<defs>' + Z.verlauf(id, ['#f6c28b', '#f4a26b', '#c76b5a']) + Z.verlauf(id + 'm', ['#2f5f7d', '#173246']) + '</defs><rect width="360" height="' + hy + '" fill="url(#' + id + ')"/>' + Z.sonne(70, hy - 22, 12, '#fff0c8') +
          '<rect y="' + hy + '" width="360" height="' + (240 - hy) + '" fill="url(#' + id + 'm)"/><path d="M0 ' + hy + 'h360" stroke="#ffe2b8" stroke-width="1.4"/>' +
          '<g data-zieh="t" class="zieh"><path d="M' + (t.x - 30) + ' ' + (t.y + 36) + 'q30-14 60 0z" fill="#3a3530"/>' + Z.leuchtturm(t.x, t.y + 34, 0.95) + Z.griff(t.x, t.y, 34) + '</g>' +
          Z.raster(0.75) + DRITTEL.map(function (d) { var an = d[0] === t.x && d[1] === t.y; return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + (an ? 9 : 5) + '" fill="' + (an ? '#ffd699' : 'none') + '" stroke="#ffd699" stroke-width="2" opacity="' + (an ? 1 : 0.7) + '"/>'; }).join('') +
          '<g data-zieh="hz" class="zieh"><rect x="' + (pos.hz.x - 18) + '" y="' + (hy - 15) + '" width="36" height="30" rx="10" fill="#ffd699"/><path d="M' + (pos.hz.x) + ' ' + (hy - 9) + 'v18M' + (pos.hz.x - 5) + ' ' + (hy - 5) + 'l5-5 5 5M' + (pos.hz.x - 5) + ' ' + (hy + 5) + 'l5 5 5-5" stroke="#2a1a05" stroke-width="2" fill="none" stroke-linecap="round"/>' + Z.griff(pos.hz.x, hy, 26) + '</g>');
      },
      bewerte: function (pos) {
        var auf = DRITTEL.some(function (d) { return d[0] === pos.t.x && d[1] === pos.t.y; }), hz = pos.hz.y === 80 || pos.hz.y === 160;
        if (auf && hz) return { ok: true, art: 'gut', text: '<b>Spannung pur.</b> Motiv auf dem Schnittpunkt, Horizont auf der Drittellinie – ' + (pos.hz.y === 80 ? 'viel Meer, der Vordergrund zählt.' : 'viel Himmel, der Sonnenuntergang zählt.') };
        if (auf) return { art: 'warn', text: 'Leuchtturm sitzt. Jetzt den Horizont (gelber Griff rechts) auf eine Linie ziehen – nicht in die Mitte.' };
        if (hz) return { art: 'warn', text: 'Horizont sitzt. Jetzt den Leuchtturm auf einen der vier Punkte ziehen.' };
        return { art: '', text: 'In der Mitte wirkt alles ruhig, aber langweilig. Die vier Schnittpunkte sind die starken Stellen.' };
      },
      okText: 'Drittelregel sitzt – in der Kamera-App hilft das eingeblendete Raster.'
    });
  };

  function spirale() {
    var x = 0, y = 0, w = 360, hh = 360 / 1.618, d = 'M0 ' + f(hh), r;
    for (var i = 0; i < 9; i++) {
      var k = i % 4;
      if (k === 0) { r = hh; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r) + ' ' + f(y); x += r; w -= r; }
      else if (k === 1) { r = w; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + w) + ' ' + f(y + r); y += r; hh -= r; }
      else if (k === 2) { r = hh; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + w - r) + ' ' + f(y + hh); w -= r; }
      else { r = w; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x) + ' ' + f(y + hh - r); hh -= r; }
    }
    return '<path d="' + d + '" fill="none" stroke="#ffd699" stroke-width="2" transform="scale(1 ' + f(240 / (360 / 1.618)) + ')" vector-effect="non-scaling-stroke"/>';
  }
  var GOLD = [[137.5, 91.7], [222.5, 91.7], [137.5, 148.3], [222.5, 148.3]];
  U['goldener-schnitt'] = function (platz, api) {
    var ov = 2, gesehen = { 2: 1 };
    var linien = {
      0: '<path d="M180 0v240M0 120h360" stroke="#fff" stroke-width="1.4"/>',
      1: '<path d="M120 0v240M240 0v240M0 80h360M0 160h360" stroke="#fff" stroke-width="1.4"/>',
      2: '<path d="M137.5 0v240M222.5 0v240M0 91.7h360M0 148.3h360" stroke="#ffd699" stroke-width="1.6"/>',
      3: spirale()
    };
    return ziehUebung(platz, api, {
      auftrag: 'Schalte die Hilfslinien um und <b>zieh das Segelboot</b> auf einen Punkt des goldenen Schnitts.',
      start: { b: { x: 180, y: 120 } }, grenzen: { b: [30, 40, 330, 210] },
      extra: '<div class="chips" data-ov>' + ['Mitte', 'Drittel', 'Goldener Schnitt', 'Spirale'].map(function (t, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === ov) + '">' + t + '</button>'; }).join('') + '</div>',
      einrasten: function (id, p) {
        var alle = GOLD.concat(DRITTEL, [[180, 120]]);
        for (var i = 0; i < alle.length; i++) if (Math.hypot(p.x - alle[i][0], p.y - alle[i][1]) < 9) return { x: alle[i][0], y: alle[i][1] };
        return p;
      },
      szene: function (pos) {
        var id = uid('g'), b = pos.b;
        return svg('<defs>' + Z.verlauf(id, ['#9cc8e6', '#e9eef0']) + Z.verlauf(id + 'w', ['#3f7f9f', '#1f4a63']) + '</defs><rect width="360" height="150" fill="url(#' + id + ')"/><rect y="150" width="360" height="90" fill="url(#' + id + 'w)"/>' +
          Z.wolke(60, 40, 0.8) + Z.wolke(300, 60, 0.6) + '<path d="M0 150h360" stroke="#d6e6ef"/>' +
          '<g data-zieh="b" class="zieh">' + Z.boot(b.x, b.y + 14, 1.15) + '<path d="M' + (b.x - 30) + ' ' + (b.y + 26) + 'q30 6 60 0" stroke="#d6e6ef" fill="none" opacity=".6"/>' + Z.griff(b.x, b.y, 32) + '</g>' +
          '<g pointer-events="none">' + [0, 1, 2, 3].map(function (i) { return '<g style="transition:opacity .45s" opacity="' + (i === ov ? 0.85 : 0) + '">' + linien[i] + '</g>'; }).join('') + '</g>');
      },
      bewerte: function (pos) {
        var p = pos.b, auf = function (l) { return l.some(function (d) { return Math.abs(d[0] - p.x) < 0.5 && Math.abs(d[1] - p.y) < 0.5; }); };
        if (auf(GOLD)) return { ok: Object.keys(gesehen).length >= 2, art: 'gut', text: '<b>Goldener Schnitt.</b> Etwa 62 : 38 – etwas näher an der Mitte als die Drittel.' + (Object.keys(gesehen).length < 2 ? ' Schau dir zum Vergleich noch die Drittel oder die Spirale an.' : '') };
        if (auf(DRITTEL)) return { art: 'warn', text: 'Das ist ein Drittel-Punkt. Fast gleich stark – der goldene Schnitt liegt ein kleines Stück weiter innen.' };
        if (Math.hypot(p.x - 180, p.y - 120) < 1) return { art: '', text: 'Genau in der Mitte: ruhig, aber statisch.' };
        return { art: '', text: 'Frei platziert. Schalte die Hilfslinien um und such die Kreuzungspunkte.' };
      },
      okText: 'Drittel oder goldener Schnitt: Beide sind Hilfen, keine Gesetze. Hauptsache, das Motiv sitzt bewusst.',
      nachAufbau: function (h, pos, zeichne, bewegt) {
        h.steuer.addEventListener('click', function (e) {
          var c = e.target.closest('[data-ov] .chip'); if (!c) return; ov = +c.dataset.i; gesehen[ov] = 1;
          $$('[data-ov] .chip', h.steuer).forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
          var gs = $$('svg > g[pointer-events] > g', h.szene); gs.forEach(function (g, i) { g.setAttribute('opacity', i === ov ? 0.85 : 0); });
          var b = h.rueck; if (b.className.indexOf('gut') >= 0 || Object.keys(gesehen).length >= 2) zeichne();
        });
      }
    });
  };

  function schiefSzene(art, winkel, raster) {
    var id = uid('s'), innen;
    if (art === 'meer') innen = Z.himmel(id, '#8fb9dc', '#f2dcc0', 140) + '<rect y="140" width="360" height="100" fill="#2f5f7d"/><path d="M0 140h360" stroke="#e7f0f5" stroke-width="1.5"/>' + Z.boot(250, 146, 0.8) + Z.vogel(90, 60);
    else if (art === 'haus') innen = Z.himmel(id, '#a9c9e2', '#e8e4da') + '<rect y="200" width="360" height="40" fill="#6f6a60"/>' +
      (winkel === 'kipp' ? '<path d="M110 200 135 40h90l25 160z" fill="#c9b39a"/>' + [0, 1, 2, 3].map(function (i) { var y = 60 + i * 34, s = (y - 40) / 160 * 25; return '<rect x="' + f(140 + s * 0.2 - 2) + '" y="' + y + '" width="22" height="20" fill="#5b6f86"/><rect x="' + f(198 - s * 0.2 + 2) + '" y="' + y + '" width="22" height="20" fill="#5b6f86"/>'; }).join('') + '<path d="M128 200 141 40M232 200 219 40" stroke="#e8553f" stroke-width="2" stroke-dasharray="6 5" opacity="' + (raster ? 1 : 0) + '"/>'
        : '<rect x="120" y="40" width="120" height="160" fill="#c9b39a"/>' + [0, 1, 2, 3].map(function (i) { var y = 60 + i * 34; return '<rect x="140" y="' + y + '" width="22" height="20" fill="#5b6f86"/><rect x="198" y="' + y + '" width="22" height="20" fill="#5b6f86"/>'; }).join(''));
    else innen = Z.himmel(id, '#cfe0ec', '#f3ead9', 170) + '<rect y="170" width="360" height="70" fill="#7aa25c"/>' + Z.baum(80, 172, 1.2) + Z.haus(240, 172, 1.3);
    var rot = typeof winkel === 'number' ? winkel : 0;
    return svg('<g transform="rotate(' + rot + ' 180 120) translate(180 120) scale(1.12) translate(-180 -120)">' + innen + '</g>' + (raster ? Z.raster(0.6, '#ffd699') : ''));
  }
  U['horizont-gerade'] = function (platz, api) {
    var A = [{ t: 'Gerade', w: 'g' }, { t: 'Schief', w: 's' }, { t: 'Stürzende Linien', w: 'k' }];
    function schritt(art, w, loes, warum) {
      return { frage: 'Ist dieses Bild gerade?', szene: function (v) { return schiefSzene(art, w, v != null); },
        optionen: A.map(function (o) { return { t: o.t, ok: o.w === loes, warum: warum, v: 1 }; }) };
    }
    return wahlUebung(platz, api, {
      auftrag: 'Schau genau hin: <b>gerade, schief oder kippen die Linien?</b> Nach jeder Antwort erscheint das Raster zur Kontrolle.',
      schritte: [
        schritt('meer', 2, 's', 'Der Horizont fällt um 2° nach rechts ab – auf dem Wasser sieht man das sofort.'),
        schritt('haus', 0, 'g', 'Alle Kanten senkrecht – so wirkt ein Gebäude stabil.'),
        schritt('haus', 'kipp', 'k', 'Das Handy war nach oben gekippt: Die Wände laufen oben zusammen. Gerade halten, zurücktreten oder später mit der Perspektiv-Korrektur ausgleichen.'),
        schritt('land', -1, 's', 'Nur 1° – schwer zu sehen, aber das Raster verrät es. Genau dafür gibt es die Wasserwaage.'),
        schritt('meer', 0, 'g', 'Kerzengerade.')
      ],
      mindestens: 4, okText: 'Du siehst schon kleine Neigungen. Im Zweifel: Raster an und Wasserwaage nutzen.'
    });
  };

  var WEG = 'M30 240C90 200 60 170 130 150S210 128 228 120';
  function linienSzene(id) {
    return '<defs>' + Z.verlauf(id, ['#a8cbe6', '#f1e3c8']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + Z.berge('#8aa0b4', '#6d8a66', 118) +
      '<path d="M0 132q90-14 180-6t180 10V240H0z" fill="#7aa25c"/>' + Z.haus(232, 122, 0.55) +
      '<path d="M10 240C80 200 50 168 124 148S206 126 226 121L232 121C214 128 158 140 150 158S120 210 90 240z" fill="#d6c19a"/>' +
      '<path d="M360 200C300 180 280 150 240 132" stroke="#5f9fcf" stroke-width="14" fill="none" stroke-linecap="round"/>' +
      [0, 1, 2, 3, 4, 5, 6].map(function (i) { var t = i / 6, x = 150 + t * 70, y = 238 - t * 108, hh = 22 - t * 16; return '<rect x="' + f(x) + '" y="' + f(y - hh) + '" width="' + f(3 - t * 2) + '" height="' + f(hh) + '" fill="#6b4a30"/>'; }).join('') +
      '<path d="M150 230 220 128" stroke="#6b4a30" stroke-width="1.6"/>' + Z.baum(40, 150, 0.8) + Z.baum(320, 140, 0.7);
  }
  U['fuehrende-linien'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Linie nachziehen', f: function (box, a) {
        return zeichenUebung(box, a, {
          auftrag: 'Wohin wandert dein Blick? <b>Zieh mit dem Finger die Linie nach</b>, der dein Auge folgt – von unten nach oben.',
          szene: linienSzene(uid('l')),
          loesung: '<path d="' + WEG + '" stroke="#ffd699" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/><path d="M360 200C300 180 280 150 240 132" stroke="#ffd699" stroke-width="3" fill="none" stroke-dasharray="2 8"/><path d="M150 230 220 128" stroke="#ffd699" stroke-width="3" stroke-dasharray="2 8"/><circle cx="230" cy="120" r="18" fill="none" stroke="#ffd699" stroke-width="3"/>',
          bewerte: function (p) {
            var s = p[0], e = p[p.length - 1];
            if (s.y < e.y) { var t = s; s = e; e = t; }
            var d = Math.hypot(e.x - 230, e.y - 120);
            if (d < 42 && s.y > 160) return { ok: true, text: '<b>Genau.</b> Weg, Zaun und Fluss laufen alle zum Haus – die Linien führen das Auge dorthin.' };
            if (d < 42) return { text: 'Das Ziel stimmt. Beginne unten am Bildrand, dort, wo die Linien ins Bild kommen.' };
            return { text: 'Folge dem Weg weiter nach hinten – wo laufen Weg, Zaun und Fluss zusammen?' };
          },
          okText: 'Führende Linien gefunden.'
        });
      } },
      { t: 'Motiv ans Ende', f: function (box, a) {
        return ziehUebung(box, a, {
          auftrag: 'Jetzt fehlt am Ende der Linie ein Motiv. <b>Zieh die Wanderin</b> dorthin, wo alle Linien hinführen.',
          start: { p: { x: 70, y: 200 } }, grenzen: { p: [20, 100, 340, 230] },
          einrasten: function (id, p) { return Math.hypot(p.x - 214, p.y - 128) < 22 ? { x: 214, y: 128 } : p; },
          szene: function (pos) { var p = pos.p, s = 0.35 + (p.y - 100) / 130 * 0.75; return svg(linienSzene(uid('l')) + '<g data-zieh="p" class="zieh">' + Z.person(p.x, p.y, s, '#e8553f') + Z.griff(p.x, p.y - 20 * s, 30) + '</g>'); },
          bewerte: function (pos) {
            if (pos.p.x === 214) return { ok: true, art: 'gut', text: '<b>Volltreffer.</b> Das Auge läuft den Weg entlang und landet genau bei ihr.' };
            return { art: '', text: 'Zieh die Figur den Weg hinauf bis kurz vor das Haus.' };
          },
          okText: 'Linie plus Ziel – so wird aus einem Weg eine Geschichte.'
        });
      } }
    ]);
  };

  U['rahmen-im-bild'] = function (platz, api) {
    var probiert = {};
    return reglerUebung(platz, api, {
      auftrag: 'Wähle einen <b>Rahmen aus dem Vordergrund</b> und dunkle ihn ab, bis das Motiv in der Mitte am stärksten wirkt.',
      schalter: [{ id: 'r', label: 'Rahmen', optionen: ['Ohne', 'Fenster', 'Torbogen', 'Blätter'], wert: 0 }],
      regler: [{ id: 'd', label: 'Rahmen dunkler', min: 0, max: 80, wert: 0, fmt: function (v) { return v + ' %'; } }, { id: 'u', label: 'Rahmen weicher', min: 0, max: 6, step: 0.5, wert: 0, fmt: function (v) { return v ? v.toString().replace('.', ',') : 'aus'; } }],
      szene: function (w) {
        var id = uid('r'), rahmen = '';
        probiert[w.r] = 1;
        if (w.r === 1) rahmen = '<path fill-rule="evenodd" d="M0 0h360v240H0z M70 30h220v180H70z" fill="#4b3a2c"/><path d="M180 30v180M70 120h220" stroke="#4b3a2c" stroke-width="8"/><rect x="40" y="200" width="280" height="40" fill="#3a2c20"/>';
        else if (w.r === 2) rahmen = '<path fill-rule="evenodd" d="M0 0h360v240H0z M80 240V110a100 100 0 0 1 200 0V240z" fill="#7a6a58"/><path d="M80 240V110a100 100 0 0 1 200 0V240" fill="none" stroke="#5a4c3e" stroke-width="10"/>';
        else if (w.r === 3) { var r = rnd(5); for (var i = 0; i < 36; i++) { var a = r() * Math.PI * 2, rr = 150 + r() * 60, x = 180 + Math.cos(a) * rr * 1.3, y = 120 + Math.sin(a) * rr * 0.8; rahmen += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(30 + r() * 26) + '" ry="' + f(14 + r() * 10) + '" transform="rotate(' + f(r() * 180) + ' ' + f(x) + ' ' + f(y) + ')" fill="' + (r() > 0.5 ? '#3f6b3a' : '#52803f') + '"/>'; } }
        return svg('<defs>' + Z.verlauf(id, ['#f6c28b', '#f7e4c3']) + '<filter id="' + id + 'u" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + w.u + '"/></filter></defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + Z.berge('#c79a7a', '#8f7a5e', 170) +
          Z.leuchtturm(180, 168, 1.1) + Z.vogel(150, 70, 0.8) +
          (w.r ? '<g filter="' + (w.u ? 'url(#' + id + 'u)' : 'none') + '">' + rahmen + '<g opacity="' + (w.d / 100) + '">' + rahmen.replace(/fill="#[0-9a-f]{6}"/g, 'fill="#000"').replace(/stroke="#[0-9a-f]{6}"/g, 'stroke="#000"') + '</g></g>' : ''));
      },
      bewerte: function (w) {
        if (!w.r) return { art: '', text: 'Ohne Rahmen steht der Leuchtturm einfach in der Landschaft. Wähle einen Rahmen.' };
        if (w.d < 30) return { art: 'warn', text: 'Der Rahmen ist so hell wie das Motiv und lenkt ab. Dunkle ihn ab – das Auge geht dann von selbst zur hellen Mitte.' };
        return { ok: true, art: 'gut', text: '<b>Stark.</b> Der dunkle Rahmen schließt das Bild ein, der helle Leuchtturm zieht den Blick.' + (w.u ? ' Weich gezeichnet wirkt der Rahmen wie echte Tiefenunschärfe.' : '') + (Object.keys(probiert).length < 3 ? ' Probier auch die anderen Rahmen.' : '') };
      },
      okText: 'Rahmen im Bild: Fenster, Bögen, Äste – alles, was das Motiv einfasst und verdunkelt ist, hilft.'
    });
  };

  U['symmetrie'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Du stehst etwas neben der Mitte. <b>Verschieb deinen Standpunkt</b>, bis das Gebäude und sein Spiegelbild genau symmetrisch sind.',
      regler: [{ id: 's', label: 'Standpunkt', min: -10, max: 10, step: 0.5, wert: 6.5, fmt: function (v) { return v === 0 ? 'Mitte' : (v < 0 ? '← ' : '→ ') + Math.abs(v).toString().replace('.', ','); } }],
      schalter: [{ id: 'p', label: 'Prüfhilfe', optionen: ['an', 'aus'], wert: 0 }],
      szene: function (w) {
        var id = uid('y'), dx = w.s * 5, seite = w.s * 3;
        function bau(spiegel) {
          return '<g transform="' + (spiegel ? 'translate(0 296) scale(1 -1)' : '') + '"><rect x="' + (100 + dx) + '" y="60" width="160" height="88" fill="#e3d2b6"/>' +
            (seite ? '<path d="M' + (seite > 0 ? 100 + dx : 260 + dx) + ' 60l' + (-seite * 3) + ' 8v80l' + (seite * 3) + '0z" fill="#b39a7c"/>' : '') +
            '<path d="M' + (90 + dx) + ' 60h180l-90-44z" fill="#9a4434"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + (112 + dx + i * 30) + '" y="78" width="16" height="70" fill="#f3ede4"/>'; }).join('') +
            '<circle cx="' + (180 + dx) + '" cy="44" r="7" fill="#f3ede4"/></g>';
        }
        return svg('<defs>' + Z.verlauf(id, ['#9fc6e2', '#e8e0cf']) + Z.verlauf(id + 'w', ['#5d8fae', '#2b4a63']) + '</defs><rect width="360" height="148" fill="url(#' + id + ')"/><rect y="148" width="360" height="92" fill="url(#' + id + 'w)"/>' +
          bau(false) + '<g opacity=".55">' + bau(true) + '</g><path d="M0 148h360" stroke="#e8eef2"/>' +
          (w.p === 0 ? '<path d="M180 0v240" stroke="#ffd699" stroke-width="1.5" stroke-dasharray="5 4"/>' + '<g transform="translate(360 0) scale(-1 1)" opacity=".85"><path d="M' + (100 + dx) + ' 60h80M' + (90 + dx) + ' 60l90-44M' + (100 + dx) + ' 60v88" stroke="' + (Math.abs(w.s) < 0.5 ? '#92cc9c' : '#e8553f') + '" stroke-width="2.5" fill="none"/></g>' : ''));
      },
      bewerte: function (w) {
        if (Math.abs(w.s) < 0.5) return { ok: true, art: 'gut', text: '<b>Perfekte Symmetrie.</b> Mitte des Gebäudes, Bildmitte und Spiegelachse liegen übereinander.' };
        return { art: Math.abs(w.s) < 3 ? 'warn' : '', text: (w.p === 0 ? 'Die rote Linie ist die gespiegelte linke Kante – sie muss auf der rechten liegen. ' : '') + 'Noch ' + Math.abs(w.s).toString().replace('.', ',') + ' Schritte ' + (w.s > 0 ? 'nach links' : 'nach rechts') + '.' };
      },
      okText: 'Symmetrie verträgt keine halben Sachen: ganz oder gar nicht.'
    });
  };

  U['vordergrund-tiefe'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Schalte den <b>Vordergrund</b> ein und geh mit der Kamera <b>tiefer</b>. Sieh, wie das Bild Tiefe bekommt.',
      regler: [{ id: 'k', label: 'Kamerahöhe', min: 0, max: 100, wert: 100, fmt: function (v) { return v < 25 ? 'bodennah' : v < 70 ? 'Hüfte' : 'Augenhöhe'; } }],
      schalter: [{ id: 'v', label: 'Vordergrund', optionen: ['aus', 'an'], wert: 0 }, { id: 'm', label: 'Mittelgrund', optionen: ['aus', 'an'], wert: 1 }],
      szene: function (w) {
        var id = uid('t'), t = 1 - w.k / 100, blumen = '', r = rnd(9);
        for (var i = 0; i < 18; i++) { var x = r() * 360, y = 205 + r() * 40, c = ['#f2b25a', '#e8553f', '#f3ede4', '#b9a2e0'][i % 4]; blumen += '<path d="M' + f(x) + ' ' + f(y + 30) + 'v-30" stroke="#3f6b3a" stroke-width="2"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(5 + r() * 4) + '" fill="' + c + '"/>'; }
        return svg('<defs>' + Z.verlauf(id, ['#8fb9dc', '#f1e3c8']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' +
          '<g transform="translate(0 ' + f(-t * 12) + ')">' + Z.berge('#8fa3b8', '#768da3', 140) + '</g>' +
          (w.m ? '<g transform="translate(0 ' + f(-t * 30) + ')"><path d="M0 170q180-20 360 0v70H0z" fill="#6d9a58"/><ellipse cx="200" cy="182" rx="90" ry="10" fill="#7fb0d8"/>' + Z.baum(80, 172, 0.9) + Z.haus(290, 176, 0.7) + '</g>' : '<path d="M0 170q180-20 360 0v70H0z" fill="#6d9a58"/>') +
          (w.v ? '<g transform="translate(180 240) scale(' + f(1 + t * 1.1) + ') translate(-180 ' + f(-240 + 30 - t * 40) + ')">' + blumen + '<path d="M-10 240q60-40 110-12q30 16 0 30z" fill="#5b5248"/></g>' : ''));
      },
      bewerte: function (w) {
        if (!w.v) return { art: '', text: 'Ohne Vordergrund wirkt die Landschaft flach wie eine Postkarte. Schalte den Vordergrund an.' };
        if (w.k > 30) return { art: 'warn', text: 'Gut – jetzt tiefer mit der Kamera. Je näher am Boden, desto größer und wirkungsvoller wird der Vordergrund.' };
        if (!w.m) return { art: 'warn', text: 'Fast! Ohne Mittelgrund fehlt die Brücke zwischen vorne und hinten. Schalte ihn wieder an.' };
        return { ok: true, art: 'gut', text: '<b>Tiefe!</b> Vorne – Mitte – hinten: Das Auge wandert durch drei Ebenen ins Bild hinein.' };
      },
      okText: 'Vordergrund plus tiefe Kamera = Tiefe. Das kostet nichts außer einer Kniebeuge.'
    });
  };

  U['negativraum'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Ein Baum im Nebel. <b>Mach das Motiv kleiner</b> und <b>nimm Störendes weg</b> – bis die Leere das Bild trägt. (Das ist ein Hinweis, keine Note.)',
      regler: [{ id: 'g', label: 'Motivgröße', min: 10, max: 90, wert: 78, fmt: function (v) { return v + ' %'; } }, { id: 'u', label: 'Störendes', min: 0, max: 4, wert: 3, fmt: function (v) { return v ? v + '×' : 'nichts'; } }],
      szene: function (w) {
        var id = uid('n'), s = w.g / 100 * 3.2, x = 240, st = '';
        if (w.u > 0) st += '<path d="M0 60q180 30 360 10" stroke="#3a3530" stroke-width="1.5" fill="none"/>';
        if (w.u > 1) st += '<rect x="40" y="150" width="6" height="60" fill="#5a5249"/><rect x="28" y="140" width="30" height="18" fill="#e8553f"/>';
        if (w.u > 2) st += '<rect x="80" y="196" width="60" height="18" rx="5" fill="#2b4a6a"/><circle cx="92" cy="214" r="5" fill="#222"/><circle cx="128" cy="214" r="5" fill="#222"/>';
        if (w.u > 3) st += '<rect x="300" y="190" width="14" height="22" fill="#4a7a3a"/><rect x="160" y="30" width="3" height="190" fill="#4a443d"/>';
        return svg('<defs>' + Z.verlauf(id, ['#d9dcd8', '#eceae4']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/><rect y="200" width="360" height="40" fill="#cfd2cb"/>' + st +
          '<g transform="translate(' + x + ' 204) scale(' + f(s) + ')"><path d="M0 0V-34" stroke="#2b2722" stroke-width="4"/><path d="M0-22l-14-14M0-28l12-12M0-16l10-6" stroke="#2b2722" stroke-width="2.2" stroke-linecap="round"/><circle cy="-46" r="20" fill="#2f3a2c"/><circle cx="-12" cy="-38" r="12" fill="#2f3a2c"/><circle cx="12" cy="-40" r="13" fill="#2f3a2c"/></g>');
      },
      bewerte: function (w) {
        var t = [];
        if (w.g > 50) t.push('Das Motiv füllt fast alles – kein Raum zum Atmen.');
        else if (w.g < 15) t.push('Sehr klein – kann gewollt sein, dann muss die Fläche selbst etwas erzählen.');
        if (w.u) t.push('Störende Dinge (' + w.u + ') ziehen den Blick weg.');
        if (!t.length) return { ok: true, art: 'gut', text: '<b>Ruhe.</b> Ein kleines Motiv, viel leerer Raum, nichts lenkt ab – die Leere macht den Baum stark.' };
        return { art: w.g <= 50 && !w.u ? 'gut' : 'warn', text: t.join(' ') };
      },
      okText: 'Negativraum ist kein verschenkter Platz – er gibt dem Motiv Gewicht.'
    });
  };

  U['blickrichtung'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Raum geben', f: function (box, a) {
        var richtung = 1;
        return ziehUebung(box, a, {
          auftrag: '<b>Zieh den Läufer</b> so, dass vor ihm genug Raum ist. Mit dem Knopf drehst du seine Richtung.',
          start: { l: { x: 270, y: 170 } }, grenzen: { l: [40, 170, 320, 170] },
          extra: '<button type="button" class="knopf" data-dreh>Richtung wechseln</button>',
          szene: function (pos) {
            var x = pos.l.x, vorn = richtung > 0 ? 360 - x : x, ok = vorn / 360 >= 0.6, id = uid('b');
            return svg('<defs>' + Z.verlauf(id, ['#f2b25a', '#f6dcb0']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/><rect y="196" width="360" height="44" fill="#4a3d32"/>' +
              '<g data-zieh="l" class="zieh"><g transform="translate(' + x + ' 196) scale(' + richtung + ' 1)"><circle cx="4" cy="-74" r="10" fill="#1d1b19"/><path d="M0-62 6-30M6-30-10 0M6-30 20-6l8 6M2-56l-16 12 -6 10M2-56l18 10 10-8" stroke="#1d1b19" stroke-width="9" stroke-linecap="round" fill="none"/></g>' + Z.griff(x, 150, 40) + '</g>' +
              '<path d="M' + (x + richtung * 30) + ' 110h' + (richtung * 60) + '" stroke="' + (ok ? '#2f8f46' : '#e8553f') + '" stroke-width="6" stroke-linecap="round"/><path d="M' + (x + richtung * 90) + ' 110l' + (-richtung * 14) + ' -10v20z" fill="' + (ok ? '#2f8f46' : '#e8553f') + '"/>');
          },
          bewerte: function (pos) {
            var vorn = richtung > 0 ? 360 - pos.l.x : pos.l.x, q = Math.round(vorn / 360 * 100);
            if (q >= 60) return { ok: true, art: 'gut', text: '<b>Luft zum Laufen.</b> ' + q + ' % des Bildes liegen vor ihm – das Bild hat Richtung und Ziel.' };
            return { art: 'warn', text: 'Vor ihm sind nur ' + q + ' % Platz – er rennt gleich aus dem Bild. Gib ihm mehr Raum in Laufrichtung.' };
          },
          okText: 'Raum in Blick- und Bewegungsrichtung lassen.',
          nachAufbau: function (h, pos, zeichne, bewegt) { h.steuer.addEventListener('click', function (e) { if (e.target.closest('[data-dreh]')) { richtung = -richtung; bewegt(); zeichne(); } }); }
        });
      } },
      { t: 'Quiz', f: function (box, a) {
        function paar(xa, da, xb, db) {
          return function () {
            function k(x, d, ox) { return '<g transform="translate(' + ox + ' 0)"><rect x="6" y="20" width="168" height="200" rx="6" fill="#e9dccb"/><g transform="translate(' + (ox ? 0 : 0) + ' 0)"><circle cx="' + x + '" cy="110" r="26" fill="#3a2a20"/><path d="M' + x + ' 92l' + (d * 34) + ' 20-' + (d * 34) + ' 10z" fill="#3a2a20"/><circle cx="' + (x + d * 12) + '" cy="104" r="3" fill="#e9dccb"/></g>' + Z.text(90, 212, ox ? 'B' : 'A', 16, '#3a2a20') + '</g>'; }
            return svg('<rect width="360" height="240" fill="#1a1816"/>' + k(xa, da, 0) + k(xb, db, 180));
          };
        }
        return wahlUebung(box, a, {
          auftrag: 'Zwei Profile, zwei Wirkungen. <b>Welches Bild wirkt beengt?</b>',
          schritte: [
            { frage: 'Welches wirkt beengt?', szene: paar(130, 1, 60, 1), optionen: [{ t: 'A', ok: true, warum: 'In A schaut das Gesicht direkt gegen den Bildrand.' }, { t: 'B', warum: 'B lässt Raum vor dem Blick – das wirkt offen.' }] },
            { frage: 'Und hier?', szene: paar(60, -1, 120, -1), optionen: [{ t: 'A', ok: true, warum: 'In A blickt die Person nach links aus dem Bild hinaus.' }, { t: 'B', warum: 'B gibt dem Blick nach links genug Raum.' }] }
          ],
          mindestens: 2, okText: 'Blickraum erkannt.'
        });
      } }
    ]);
  };

  U['perspektive-wechseln'] = function (platz, api) {
    var NOTIZ = ['Froschperspektive: Der Hund wirkt groß und mächtig, der Himmel wird zur ruhigen Fläche.', 'Auf Augenhöhe des Hundes: Am nächsten dran, persönlich und lebendig – oft die stärkste Wahl.', 'Stehend von oben: So sieht jeder die Welt. Der Hund wirkt klein, das Bild alltäglich.', 'Arm hoch über dem Kopf: Mehr Boden, mehr Überblick, der Hund wird Teil der Umgebung.', 'Vogelperspektive: Muster und Formen werden wichtig, der Ort wird zur Landkarte.'];
    var gesehen = {};
    function ansicht(i) {
      var id = 'pv' + i;
      if (i === 0) return Z.himmel(id, '#6fa3d0', '#c8def0') + '<path d="M0 220q180-30 360 0v20H0z" fill="#4e7d3a"/>' + Z.baum(300, 230, 3.2) + Z.hund(150, 170, 2.4, -14);
      if (i === 1) return Z.himmel(id, '#8fb9dc', '#e7eef2', 150) + '<rect y="146" width="360" height="94" fill="#6d9a58"/>' + Z.baum(290, 150, 1.6) + '<rect x="30" y="118" width="90" height="8" fill="#7a4f17"/><path d="M38 126v24M112 126v24" stroke="#5a3c2a" stroke-width="4"/>' + Z.hund(170, 168, 1.9, 0);
      if (i === 2) return Z.himmel(id, '#a9c9e2', '#e7eef2', 70) + '<rect y="66" width="360" height="174" fill="#6d9a58"/>' + Z.baum(300, 84, 0.9) + '<rect x="40" y="96" width="80" height="18" fill="#7a4f17"/>' + Z.hund(180, 170, 1.3, 20);
      if (i === 3) return '<rect width="360" height="240" fill="#6d9a58"/><rect y="0" width="360" height="22" fill="#b9d4e8"/>' + Z.baum(300, 50, 0.6) + '<rect x="50" y="70" width="70" height="26" fill="#7a4f17"/><path d="M50 83h70" stroke="#5a3c2a"/>' + Z.hund(190, 160, 0.95, 30);
      return '<rect width="360" height="240" fill="#6d9a58"/><path d="M0 200q120-30 200 10t160-10" stroke="#d6c19a" stroke-width="26" fill="none"/><circle cx="290" cy="70" r="44" fill="#3f6b3a"/><circle cx="276" cy="58" r="20" fill="#52803f"/><rect x="40" y="50" width="90" height="30" fill="#7a4f17"/><path d="M40 60h90M40 70h90" stroke="#5a3c2a"/>' +
        '<g transform="translate(180 130)"><ellipse rx="30" ry="15" fill="#b9874f"/><circle cx="32" cy="0" r="12" fill="#c9965c"/><ellipse cx="34" cy="-11" rx="5" ry="7" fill="#7a5530"/><ellipse cx="34" cy="11" rx="5" ry="7" fill="#7a5530"/><path d="M-30 0q-14 4-20-6" stroke="#b9874f" stroke-width="6" stroke-linecap="round" fill="none"/></g>';
    }
    return reglerUebung(platz, api, {
      auftrag: 'Derselbe Hund, fünf Kamerahöhen. <b>Schieb den Regler</b> durch alle Höhen und lies, wie das Bild jeweils wirkt.',
      regler: [{ id: 'p', label: 'Kamerahöhe', min: 0, max: 4, step: 1, wert: 2, fmt: function (v) { return ['Boden', 'Knie', 'Augen', 'Arm hoch', 'von oben'][v]; } }],
      szene: function () { return svg([0, 1, 2, 3, 4].map(function (i) { return '<g class="pv" style="transition:opacity .4s" opacity="0">' + ansicht(i) + '</g>'; }).join('')); },
      aktualisiere: function (el, w) { $$('.pv', el).forEach(function (g, i) { g.setAttribute('opacity', i === w.p ? 1 : 0); }); gesehen[w.p] = 1; },
      bewerte: function (w) {
        var n = Object.keys(gesehen).length;
        return { ok: n >= 5, art: n >= 5 ? 'gut' : '', text: NOTIZ[w.p] + (n < 5 ? ' <span class="leise">(' + n + ' von 5 Höhen angesehen)</span>' : '') };
      },
      okText: 'Erst bewegen, dann auslösen: Eine andere Höhe verändert mehr als jeder Filter.'
    });
  };

  // ================= Kapitel Licht =================
  function sonnenHoehe(h) { return Math.max(-8, Math.sin(Math.PI * (h - 7) / 12) * 58); }
  function tagSzene(h, wetter) {
    var id = uid('t'), e = sonnenHoehe(h), tief = klemm(1 - e / 40, 0, 1), sx = 30 + (h - 7) / 12 * 300, sy = 200 - e * 3;
    var himmelO = wetter ? '#9aa1a6' : e < 0 ? '#2b3558' : mischF('#5f9fd8', '#e98a52', tief * 0.8), himmelU = wetter ? '#c9cccc' : e < 0 ? '#c0705a' : mischF('#cfe3f2', '#ffd39a', tief);
    var licht = wetter ? '#d8d8d4' : mischF('#ffffff', '#ffa04a', tief * 0.9), schattenL = wetter ? 0 : klemm(50 / Math.tan(Math.max(4, e) * Math.PI / 180), 6, 260), richt = h < 13 ? 1 : -1;
    return svg('<defs>' + Z.verlauf(id, [himmelO, himmelU]) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' +
      (wetter ? Z.wolke(90, 50, 1.6, '#b4b8ba') + Z.wolke(260, 70, 1.8, '#aeb2b4') : (e > -2 ? Z.sonne(f(sx), f(sy), 13, mischF('#fffbe8', '#ffc078', tief)) : '')) +
      '<rect y="180" width="360" height="60" fill="' + mischF('#6d9a58', licht, 0.18) + '"/>' +
      (schattenL ? '<path d="M150 182l' + f(richt * schattenL) + ' 10l0 8-' + f(richt * schattenL) + '-10z" fill="#000" opacity="' + f(0.2 + (1 - tief) * 0.25) + '"/><path d="M262 182l' + f(richt * schattenL * 1.2) + ' 6v10l' + f(-richt * schattenL * 1.2) + '-8z" fill="#000" opacity="' + f(0.2 + (1 - tief) * 0.25) + '"/>' : '<ellipse cx="150" cy="184" rx="26" ry="5" fill="#000" opacity=".14"/><ellipse cx="262" cy="184" rx="32" ry="5" fill="#000" opacity=".14"/>') +
      Z.baum(150, 184, 1.5) + Z.haus(262, 184, 1.4) +
      '<rect width="360" height="240" fill="' + licht + '" opacity="' + f(wetter ? 0.08 : tief * 0.16) + '"/>');
  }
  U['licht-ueber-den-tag'] = function (platz, api) {
    var OPT = ['Mittag, sonnig', 'Später Nachmittag, tiefe Sonne', 'Bewölkt – Uhrzeit egal'];
    function s(h, w, k, warum) { return { frage: 'Wann und bei welchem Wetter?', szene: function () { return tagSzene(h, w); }, optionen: OPT.map(function (t, i) { return { t: t, ok: i === k, warum: warum }; }) }; }
    return kette(platz, api, [
      { t: 'Licht lesen', f: function (box, a) {
        return wahlUebung(box, a, { auftrag: 'Lies das Licht an den <b>Schatten und Farben</b>.', mindestens: 2, okText: 'Schattenlänge und Farbe verraten die Tageszeit.',
          schritte: [s(13, false, 0, 'Kurze, harte Schatten direkt unter den Dingen und neutrale Farben: Die Sonne steht hoch.'), s(17.6, false, 1, 'Lange Schatten und warmes, goldenes Licht: Die Sonne steht tief.'), s(12, true, 2, 'Keine klaren Schatten, alles gleichmäßig: Die Wolken streuen das Licht wie eine riesige Softbox.')] });
      } },
      { t: 'Sonne schieben', f: function (box, a) {
        return reglerUebung(box, a, {
          auftrag: '<b>Schieb die Sonne</b> durch den Tag und such das schönste Licht für dieses Motiv.',
          regler: [{ id: 'h', label: 'Uhrzeit', min: 7, max: 19, step: 0.25, wert: 12, fmt: function (v) { var m = Math.round((v % 1) * 60); return Math.floor(v) + ':' + (m < 10 ? '0' : '') + m; } }],
          szene: function (w) { return tagSzene(w.h, false); },
          bewerte: function (w) {
            var e = sonnenHoehe(w.h);
            if (e < 1) return { art: 'warn', text: 'Die Sonne ist (fast) weg – jetzt beginnt die blaue Stunde.' };
            if (e < 14) return { ok: true, art: 'gut', text: '<b>Goldene Stunde:</b> warmes, weiches Licht, lange Schatten, die Formen und Strukturen zeigen.' };
            if (e > 45) return { art: 'schlecht', text: 'Mittagslicht: hart, von oben, kurze Schatten – Augen liegen im Dunkeln. Für Porträts ungünstig.' };
            return { art: '', text: 'Ordentliches Licht, aber noch etwas flach. Wird es später noch besser?' };
          },
          okText: 'Die beste Zeit für draußen: kurz nach Sonnenaufgang und vor Sonnenuntergang.'
        });
      } }
    ]);
  };

  U['goldene-blaue-stunde'] = function (platz, api) {
    var schuesse = [];
    function zeit(m) { var h = Math.floor(m / 60), mm = m % 60; return h + ':' + (mm < 10 ? '0' : '') + mm; }
    function phase(m) { return m >= 1110 && m <= 1170 ? 'gold' : m >= 1185 && m <= 1235 ? 'blau' : m > 1235 ? 'nacht' : 'tag'; }
    function stadt(m, klein) {
      var id = uid('c'), t = (m - 960) / 360, ph = phase(m);
      var ob = m < 1110 ? mischF('#5f9fd8', '#7a9fc8', t * 1.5) : m < 1170 ? mischF('#7a9fc8', '#d9845a', (m - 1110) / 60) : m < 1235 ? mischF('#3d4f8a', '#1c2a5c', (m - 1170) / 65) : mischF('#1c2a5c', '#0a0e1c', Math.min(1, (m - 1235) / 60));
      var ub = m < 1110 ? '#d8e6ef' : m < 1170 ? mischF('#f6c58b', '#ff9a5a', (m - 1110) / 60) : m < 1235 ? mischF('#8a6aa8', '#3d4f8a', (m - 1170) / 65) : mischF('#2a3560', '#121626', Math.min(1, (m - 1235) / 60));
      var fenster = klemm((m - 1140) / 60, 0, 1), lampen = m > 1165, r = rnd(12), fs = '';
      for (var i = 0; i < 40; i++) { var x = 10 + Math.floor(r() * 34) * 10, y = 100 + Math.floor(r() * 9) * 11; if (r() < 0.75) fs += '<rect x="' + x + '" y="' + y + '" width="5" height="6" fill="#ffcf7a" opacity="' + f(fenster * (0.5 + r() * 0.5)) + '"/>'; }
      var sonne = m < 1175 ? Z.sonne(260, f(60 + (m - 960) / 215 * 130), 14, m > 1110 ? '#ffb070' : '#fff6dc') : '';
      return svg('<defs>' + Z.verlauf(id, [ob, ub]) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + sonne +
        '<path d="M0 210V120h30V96h24v30h30V84h40v40h24V70h30v50h30V100h36v28h22V92h40v40h34v78z" fill="' + mischF('#3a3d48', '#0e1018', klemm((m - 1100) / 120, 0, 1)) + '"/>' + fs +
        (lampen ? [40, 130, 220, 310].map(function (x) { return '<circle cx="' + x + '" cy="200" r="10" fill="#ffd699" opacity=".3"/><circle cx="' + x + '" cy="200" r="3.5" fill="#fff2d6"/>'; }).join('') : '') +
        '<rect y="210" width="360" height="30" fill="' + mischF('#4a4a4a', '#101114', klemm((m - 1100) / 120, 0, 1)) + '"/>' +
        (ph === 'gold' ? '<rect width="360" height="240" fill="#ff9a3c" opacity=".1"/>' : ''), klein ? 360 : 360, 240);
    }
    return reglerUebung(platz, api, {
      auftrag: 'Schieb die Uhr vom Nachmittag in die Nacht und <b>löse in der goldenen und in der blauen Stunde aus</b>.',
      regler: [{ id: 'm', label: 'Uhrzeit', min: 960, max: 1320, step: 5, wert: 1020, fmt: zeit }],
      extra: '<div class="zeitband" aria-hidden="true"><i class="g" style="left:' + f((1110 - 960) / 360 * 100) + '%;width:' + f(60 / 360 * 100) + '%"></i><i class="b" style="left:' + f((1185 - 960) / 360 * 100) + '%;width:' + f(50 / 360 * 100) + '%"></i></div><button type="button" class="knopf haupt" data-schuss style="min-height:52px">Hier auslösen</button><div class="kontakt"></div>',
      szene: function (w) { return stadt(w.m); },
      bewerte: function (w) {
        var g = schuesse.indexOf('gold') >= 0, b = schuesse.indexOf('blau') >= 0, ph = phase(w.m);
        var jetzt = { gold: 'Goldene Stunde: warmes, flaches Licht.', blau: 'Blaue Stunde: tiefblauer Himmel, Fensterlichter, Lampen an – Himmel und Stadt gleich hell.', nacht: 'Nacht: Der Himmel ist schwarz und die Lichter brennen aus.', tag: 'Normales Tageslicht.' }[ph];
        if (g && b) return { ok: true, art: 'gut', text: '<b>Beide Stunden im Kasten.</b> ' + jetzt };
        return { art: ph === 'gold' || ph === 'blau' ? 'gut' : '', text: jetzt + ' <span class="leise">Noch fehlt: ' + [g ? '' : 'goldene Stunde', b ? '' : 'blaue Stunde'].filter(Boolean).join(' und ') + '.</span>' };
      },
      okText: 'Goldene Stunde vor Sonnenuntergang, blaue Stunde kurz danach – nur jeweils etwa eine halbe bis ganze Stunde.',
      nachAufbau: function (h, w, zeichne, bewegt) {
        h.steuer.addEventListener('click', function (e) {
          if (!e.target.closest('[data-schuss]')) return;
          var ph = phase(w.m); schuesse.push(ph); bewegt();
          var k = $('.kontakt', h.steuer);
          k.insertAdjacentHTML('beforeend', '<figure><div style="outline:2px solid ' + (ph === 'gold' ? '#f2b25a' : ph === 'blau' ? '#86b6dc' : '#4a443d') + '">' + stadt(w.m, true) + '</div><figcaption>' + zeit(w.m) + '</figcaption></figure>');
          while (k.children.length > 6) k.removeChild(k.firstChild);
          zeichne();
        });
      }
    });
  };

  function lichtWinkelText(w) {
    var a = ((w % 360) + 360) % 360; // 0 rechts, 90 unten, 180 links, 270 oben
    if (a > 60 && a < 120) return { t: 'unten', ok: false, text: 'Licht von unten: unheimlich, wie eine Taschenlampe am Lagerfeuer. Selten gewollt.' };
    if (a >= 250 && a <= 290) return { t: 'oben', ok: false, text: 'Licht direkt von oben: dunkle Augenhöhlen, wie zur Mittagszeit.' };
    if ((a >= 200 && a < 250) || (a > 290 && a <= 340)) return { t: 'schräg oben', ok: true, text: '<b>Seitlich von oben, etwa 45°:</b> Die Formen werden plastisch, eine Wange liegt sanft im Schatten. Das klassische Porträtlicht.' };
    if (a > 340 || a <= 20 || (a >= 160 && a < 200)) return { t: 'seitlich', ok: false, text: 'Licht genau von der Seite: eine Gesichtshälfte hell, eine dunkel. Dramatisch – für manche Motive genau richtig.' };
    return { t: 'schräg unten', ok: false, text: 'Licht schräg von unten wirkt unnatürlich. Höher mit der Lampe.' };
  }
  U['lichtrichtung'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Lampe führen', f: function (box, a) {
        return ziehUebung(box, a, {
          auftrag: '<b>Zieh die Lampe</b> um Kugel und Gesicht herum. Schatten und Glanz wandern mit. Finde das plastischste Licht.',
          start: { l: { x: 330, y: 120 } }, grenzen: { l: [16, 16, 344, 224] },
          szene: function (pos) {
            var l = pos.l, wk = Math.atan2(l.y - 140, l.x - 110) * 180 / Math.PI, wg = Math.atan2(l.y - 120, l.x - 255) * 180 / Math.PI;
            return svg('<rect width="360" height="240" fill="#2a2724"/><rect y="186" width="360" height="54" fill="#3a342e"/>' + Z.kugel(uid('k'), 110, 140, 42, wk, 0.25) + Z.gesicht(uid('g'), 255, 120, 1.25, wg, 1) +
              '<g data-zieh="l" class="zieh"><circle cx="' + l.x + '" cy="' + l.y + '" r="26" fill="#ffd699" opacity=".25"/><circle cx="' + l.x + '" cy="' + l.y + '" r="13" fill="#fff6dc" stroke="#f2b25a" stroke-width="3"/>' + Z.griff(l.x, l.y, 30) + '</g>');
          },
          bewerte: function (pos) { var r = lichtWinkelText(Math.atan2(pos.l.y - 130, pos.l.x - 182) * 180 / Math.PI); return { ok: r.ok, art: r.ok ? 'gut' : '', text: r.text }; },
          okText: 'Licht von schräg oben seitlich formt Gesichter und Dinge am schönsten.'
        });
      } },
      { t: 'Richtung erkennen', f: function (box, a) {
        var OPT = ['Von links', 'Von rechts', 'Von oben', 'Von hinten'];
        function s(w, k, gesicht, warum) {
          return { frage: 'Woher kommt das Licht?', optionen: OPT.map(function (t, i) { return { t: t, ok: i === k, warum: warum }; }),
            szene: function () {
              var id = uid('q');
              if (k === 3) return svg('<rect width="360" height="240" fill="#f6dcb0"/><circle cx="180" cy="120" r="62" fill="#3a2a20"/><circle cx="180" cy="120" r="62" fill="none" stroke="#fff4dc" stroke-width="5" opacity=".9"/><ellipse cx="180" cy="196" rx="70" ry="10" fill="#000" opacity=".2"/>');
              return svg('<rect width="360" height="240" fill="#2a2724"/>' + (gesicht ? Z.gesicht(id, 180, 110, 2, w, 1) : Z.kugel(id, 180, 120, 62, w, 0.2)));
            } };
        }
        return wahlUebung(box, a, { auftrag: 'Fünf Bilder, fünf Lichtrichtungen. <b>Woher kommt das Licht?</b> Achte darauf, wo es am hellsten ist und wohin der Schatten fällt.', mindestens: 4, okText: 'Du liest Licht – die wichtigste Fähigkeit beim Fotografieren.',
          schritte: [s(180, 0, false, 'Hell links, Schatten rechts.'), s(-90, 2, false, 'Der hellste Punkt ist oben, der Schatten liegt darunter.'), s(-20, 1, true, 'Die rechte Gesichtshälfte ist hell.'), s(0, 3, false, 'Nur der Rand leuchtet, die Vorderseite ist dunkel: Gegenlicht.'), s(200, 0, true, 'Die linke Gesichtshälfte ist hell.')] });
      } }
    ]);
  };

  U['weiches-hartes-licht'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Licht formen', f: function (box, a) {
        var hart = false, weich = false;
        return reglerUebung(box, a, {
          auftrag: 'Ändere <b>Größe</b> und <b>Abstand</b> der Lampe. Erzeuge einmal hartes und einmal weiches Licht.',
          regler: [{ id: 'g', label: 'Lampengröße', min: 1, max: 10, wert: 2, fmt: function (v) { return v < 3 ? 'klein' : v < 7 ? 'mittel' : 'groß'; } }, { id: 'a', label: 'Abstand', min: 1, max: 10, wert: 7, fmt: function (v) { return v < 4 ? 'nah' : v < 7 ? 'mittel' : 'weit'; } }],
          szene: function (w) {
            var q = w.g / w.a, wv = klemm((q - 0.25) / 2.2, 0, 1); w._w = wv;
            if (wv < 0.12) hart = true; if (wv > 0.8) weich = true;
            var lx = 300 - (10 - w.a) * 14, ly = 40 + (10 - w.a) * 6, r = 4 + w.g * 4;
            return svg('<rect width="360" height="240" fill="#2a2724"/><rect y="176" width="360" height="64" fill="#4a3d32"/>' + Z.kugel(uid('w'), 150, 136, 40, Math.atan2(ly - 136, lx - 150) * 180 / Math.PI, wv) +
              '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + f(r * 1.8) + '" fill="#ffd699" opacity=".18"/><rect x="' + f(lx - r) + '" y="' + f(ly - r) + '" width="' + f(r * 2) + '" height="' + f(r * 2) + '" rx="3" fill="#fff6dc"/>' +
              '<g transform="translate(20 20)"><rect width="120" height="22" rx="11" fill="rgba(0,0,0,.5)"/><rect x="3" y="3" width="' + f(114 * wv) + '" height="16" rx="8" fill="#ffd699"/></g>' + Z.text(80, 58, wv < 0.2 ? 'hart' : wv > 0.75 ? 'weich' : 'mittel', 13, '#ffd699'));
          },
          bewerte: function (w) {
            var t = w._w < 0.2 ? 'Hartes Licht: scharfe Schattenkante, starker Kontrast, Glanzpunkt klein.' : w._w > 0.75 ? 'Weiches Licht: Der Schatten läuft sanft aus, die Kugel wirkt rund und ruhig.' : 'Dazwischen – die Kante wird langsam weicher.';
            if (hart && weich) return { ok: true, art: 'gut', text: t + ' <b>Merke:</b> Groß und nah = weich, klein und weit = hart.' };
            return { art: '', text: t + ' <span class="leise">Noch erzeugen: ' + [hart ? '' : 'hartes', weich ? '' : 'weiches'].filter(Boolean).join(' und ') + ' Licht.</span>' };
          },
          okText: 'Die Sonne ist riesig, aber weit weg – deshalb ist ihr Licht hart. Wolken machen sie groß und weich.'
        });
      } },
      { t: 'Was passt?', f: function (box, a) {
        function s(frage, ok, warum, bild) { return { frage: frage, szene: function () { return svg('<rect width="360" height="240" fill="#1a1816"/>' + bild); }, optionen: [{ t: 'Weiches Licht', ok: ok === 0, warum: warum }, { t: 'Hartes Licht', ok: ok === 1, warum: warum }] }; }
        return wahlUebung(box, a, { auftrag: 'Welches Licht passt zum Motiv?', mindestens: 2,
          schritte: [s('Porträt, Haut soll schön aussehen', 0, 'Weiches Licht schmeichelt: Poren und Falten treten zurück.', '<rect width="360" height="240" fill="#4a3d32"/>' + Z.gesicht(uid('g'), 180, 110, 2, -30, 0.5)),
            s('Alte Mauer mit Struktur', 1, 'Hartes Streiflicht zeichnet jede Fuge und jeden Stein.', '<rect x="40" y="30" width="280" height="180" fill="#b28c6a"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M40 ' + (60 + i * 28) + 'h280" stroke="#6b4a30" stroke-width="3"/>'; }).join('')),
            s('Glänzende Tasse fürs Produktfoto', 0, 'Große, weiche Lichtflächen ergeben schöne, ruhige Reflexe statt harter Punkte.', '<path d="M140 90h80v80a20 20 0 0 1-20 20h-40a20 20 0 0 1-20-20z" fill="#e9e4dc"/><path d="M220 110q30 0 30 25t-30 25" stroke="#e9e4dc" stroke-width="10" fill="none"/>')] });
      } }
    ]);
  };

  function gegenSzene(mode, refl) {
    var id = uid('gl'), himmel, person, gesicht = '#1a120d', strahl = 1;
    if (mode === 0) { himmel = ['#f1ddc6', '#fff4e6']; person = '#3d3430'; gesicht = '#5a4a40'; strahl = 0.5; }
    else if (mode === 1) { himmel = ['#e86a3a', '#ffc46b']; person = '#120c0a'; gesicht = refl ? '#2a1d16' : '#120c0a'; }
    else { himmel = refl ? ['#f6c58b', '#fff1d6'] : ['#fffdf8', '#ffffff']; person = refl ? '#3c5a7a' : '#4f6f90'; gesicht = refl ? '#d9a27c' : '#c48a66'; strahl = refl ? 0.7 : 0.2; }
    return svg('<defs>' + Z.verlauf(id, himmel) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + (strahl > 0.3 ? Z.sonne(250, 150, 22, '#fff6dc') : '') +
      '<path d="M0 190q180-14 360 0v50H0z" fill="' + (mode === 1 ? '#1a1210' : mode === 0 ? '#7b6a5a' : refl ? '#8a7258' : '#a99680') + '"/>' +
      '<path d="M120 240c2-50 24-70 60-70s58 20 60 70z" fill="' + person + '"/><rect x="170" y="140" width="20" height="34" fill="' + gesicht + '"/><ellipse cx="180" cy="118" rx="28" ry="34" fill="' + gesicht + '"/>' +
      '<path d="M152 114c-2-26 12-38 28-38s32 10 28 38c-4-12-12-20-28-20s-24 8-28 20z" fill="' + (mode === 2 ? '#3a2a20' : '#0d0807') + '"/>' +
      '<path d="M152 114c-2-26 12-38 28-38s32 10 28 38" fill="none" stroke="#ffe3b8" stroke-width="' + (mode === 1 ? 3 : 2) + '" opacity=".8"/>' +
      (refl ? '<g transform="translate(286 150) rotate(-14)"><rect x="-6" y="-56" width="12" height="112" rx="4" fill="#f3ede4"/></g>' : ''));
  }
  U['gegenlicht'] = function (platz, api) {
    var h = huelle(platz, 'Die Sonne steht hinter der Person. <b>Wähle die Messstelle</b> und schalte bei Bedarf einen Reflektor (weißes Papier) dazu. Der Schieber vergleicht mit der Automatik.');
    var w = { m: 0, r: 0 }, hatS = false, hatR = false;
    h.steuer.innerHTML = schalterHtml({ id: 'm', label: 'Messen auf', optionen: ['Automatik', 'Himmel', 'Gesicht'], wert: 0 }) + schalterHtml({ id: 'r', label: 'Reflektor', optionen: ['aus', 'an'], wert: 0 });
    function zeige() {
      h.szene.innerHTML = vergleichHtml(gegenSzene(0, false), gegenSzene(w.m, !!w.r), 'AUTOMATIK', 'DEINE WAHL');
      vergleichVerdrahten(h.szene, 0.35);
      var t;
      if (w.m === 0) t = { art: '', text: 'Die Automatik mittelt alles: Himmel blass, Person grau – weder Fisch noch Fleisch.' };
      else if (w.m === 1) { hatS = true; t = { art: 'gut', text: '<b>Silhouette:</b> Auf den Himmel gemessen, wird die Person zur schwarzen Form vor kräftigen Farben. Dafür braucht es eine klare Umrisslinie.' }; }
      else if (!w.r) t = { art: 'warn', text: 'Gesicht richtig belichtet – aber der Himmel brennt weiß aus. Schalte den Reflektor dazu.' };
      else { hatR = true; t = { art: 'gut', text: '<b>Aufgehellt:</b> Der Reflektor wirft Licht zurück ins Gesicht. Jetzt passen Gesicht und Himmel fast zusammen, und das Haar hat einen Lichtsaum.' }; }
      rueck(h.rueck, t.art, t.text + (hatS && hatR ? '' : ' <span class="leise">Probier beide Lösungen: Silhouette und aufgehellt.</span>'));
      if (hatS && hatR) erfolgZeigen(h, api, 'Gegenlicht ist kein Fehler – du entscheidest: Silhouette oder aufgehellt.');
    }
    h.steuer.addEventListener('click', function (e) {
      var b = e.target.closest('.chips[data-s] .chip'); if (!b) return;
      w[b.parentNode.dataset.s] = +b.dataset.i; $$('.chip', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); zeige();
    });
    zeige();
    return {};
  };

  U['fensterlicht-portraet'] = function (platz, api) {
    var FEN = { x: 14, y: 80 };
    return ziehUebung(platz, api, {
      auftrag: 'Grundriss von oben: links das Fenster. <b>Verschieb Person und Kamera</b>, bis auf der Schattenwange das kleine Lichtdreieck erscheint (rechts die Vorschau).',
      start: { p: { x: 110, y: 80 }, k: { x: 40, y: 82 } }, grenzen: { p: [36, 24, 186, 216], k: [36, 24, 186, 216] },
      szene: function (pos) {
        var p = pos.p, k = pos.k, wl = Math.atan2(FEN.y - p.y, FEN.x - p.x), wk = Math.atan2(k.y - p.y, k.x - p.x);
        var d = Math.abs(((wl - wk) * 180 / Math.PI + 540) % 360 - 180), seite = Math.sin(wl - wk) > 0 ? 1 : -1, dist = Math.hypot(p.x - FEN.x, p.y - FEN.y);
        pos._d = d; pos._dist = dist;
        var gw = seite > 0 ? 180 + (d > 60 ? 0 : 25) : (d > 60 ? 0 : -25), st = klemm(d / 70, 0.15, 1), gid = uid('fp');
        var gesicht = d > 130 ? '<g opacity=".35">' + Z.gesicht(gid, 286, 110, 1.3, gw, 1) + '</g><path d="M253 104c0-30 15-40 33-40s33 10 33 40" fill="none" stroke="#ffe3b8" stroke-width="3"/>' : Z.gesicht(gid, 286, 110, 1.3, gw, st, { dreieck: d >= 30 && d <= 60 ? -seite : 0 });
        return svg('<rect width="360" height="240" fill="#1d1b19"/><rect x="8" y="8" width="190" height="224" rx="6" fill="#3a332c" stroke="#5a5249"/><rect x="4" y="44" width="10" height="72" fill="#9cc2dc"/>' +
          '<path d="M14 44 ' + f(p.x) + ' ' + f(p.y - 10) + 'M14 116 ' + f(p.x) + ' ' + f(p.y + 10) + '" stroke="#ffd699" stroke-width="1" opacity="' + f(klemm(1 - dist / 220, 0.2, 0.8)) + '"/>' +
          '<g data-zieh="p" class="zieh"><circle cx="' + p.x + '" cy="' + p.y + '" r="15" fill="#e3ac85"/><circle cx="' + p.x + '" cy="' + p.y + '" r="15" fill="none" stroke="#3c5a7a" stroke-width="5"/>' + Z.griff(p.x, p.y, 26) + '</g>' +
          '<g data-zieh="k" class="zieh"><g transform="translate(' + k.x + ' ' + k.y + ') rotate(' + f(wk * 180 / Math.PI + 180) + ')"><rect x="-12" y="-9" width="24" height="18" rx="3" fill="#86b6dc"/><path d="M-12-5-22-9v18l10-4" fill="#86b6dc"/></g>' + Z.griff(k.x, k.y, 26) + '</g>' +
          Z.text(103, 228, 'Person · Kamera', 10, '#8d8478') + '<rect x="208" y="8" width="144" height="224" rx="6" fill="#141210"/>' + gesicht +
          Z.text(280, 222, d < 25 ? 'frontal, flach' : d <= 60 ? 'Lichtdreieck' : d <= 110 ? 'Seitenlicht' : d <= 130 ? 'fast von hinten' : 'Gegenlicht', 12, d >= 30 && d <= 60 ? '#ffd699' : '#bdb3a5'));
      },
      bewerte: function (pos) {
        var d = pos._d, dist = pos._dist;
        if (d >= 30 && d <= 60 && dist <= 130) return { ok: true, art: 'gut', text: '<b>Lichtdreieck!</b> Das Fenster leuchtet schräg von vorn (etwa 45°): eine Wange hell, auf der anderen ein kleines Dreieck aus Licht.' };
        if (d >= 30 && d <= 60) return { art: 'warn', text: 'Richtung stimmt, aber die Person steht weit vom Fenster – das Licht wird schwach. Näher heran.' };
        if (d < 30) return { art: '', text: 'Das Fenster ist hinter der Kamera: Licht frontal, das Gesicht wirkt flach. Dreh das Ganze etwas.' };
        if (d <= 110) return { art: '', text: 'Seitenlicht: halbes Gesicht im Dunkeln. Kamera etwas weiter Richtung Fenster.' };
        return { art: 'warn', text: 'Gegenlicht: Das Gesicht liegt im Schatten. Kamera auf die Fensterseite bringen.' };
      },
      okText: 'Etwa 45° zum Fenster, nah dran – das beste Porträtlicht kostet nichts.'
    });
  };

  U['reflektor-alltag'] = function (platz, api) {
    var probiert = {};
    var M = [null, { n: 'Weißes Papier', c: '#ffffff', o: 0.3, t: 'Hellt die Schattenseite sanft und neutral auf – die sichere Wahl.' }, { n: 'Alufolie', c: '#f4f7fa', o: 0.48, t: 'Viel heller und etwas härter, zerknittert glitzert es. Gut auf Abstand.' },
      { n: 'Rettungsdecke (gold)', c: '#f2a540', o: 0.34, t: 'Hellt auf und wärmt – wie Abendsonne. Sparsam, sonst wirkt die Haut orange.' }, { n: 'Schwarzes Tuch', c: '#000000', o: 0.35, t: 'Schluckt Licht: Die Schattenseite wird dunkler, das Gesicht dramatischer. Nennt man negatives Aufhellen.' }];
    return reglerUebung(platz, api, {
      auftrag: 'Fensterlicht von links, die rechte Gesichtshälfte liegt im Schatten. <b>Probier alle vier Alltagsdinge</b> als Reflektor rechts neben dem Gesicht.',
      schalter: [{ id: 'm', label: 'Reflektor', optionen: ['Nichts', 'Papier', 'Alufolie', 'Gold', 'Schwarz'], wert: 0 }],
      szene: function (w) {
        var id = uid('rf'), m = M[w.m]; if (w.m) probiert[w.m] = 1;
        var farbeR = ['', '#f3ede4', '#d9dee3', '#e0a23a', '#151413'][w.m];
        return svg('<defs><clipPath id="' + id + 'c"><ellipse cx="180" cy="112" rx="50" ry="62"/><rect x="162" y="140" width="36" height="40"/></clipPath><linearGradient id="' + id + 'v" x1="0" x2="1"><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="' + id + 'm"><rect width="360" height="240" fill="url(#' + id + 'v)"/></mask></defs>' +
          '<rect width="360" height="240" fill="#2a2420"/><rect x="0" y="20" width="40" height="200" fill="#9cc2dc" opacity=".75"/>' + Z.gesicht(id + 'g', 180, 112, 2, 180, 1) +
          (m ? '<g clip-path="url(#' + id + 'c)" mask="url(#' + id + 'm)"><rect width="360" height="240" fill="' + m.c + '" opacity="' + m.o + '"/></g>' : '') +
          (m ? '<g transform="translate(300 120) rotate(-10)"><rect x="-10" y="-80" width="20" height="160" rx="3" fill="' + farbeR + '" stroke="#5a5249"/>' + (w.m === 2 ? '<path d="M-6-60l8 10-6 14 8 18-6 20 6 22" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/>' : '') + '</g>' : ''));
      },
      bewerte: function (w) {
        var n = Object.keys(probiert).length;
        var t = w.m ? '<b>' + M[w.m].n + ':</b> ' + M[w.m].t : 'Ohne Reflektor: deutlicher Schatten auf der rechten Wange.';
        return { ok: n >= 4, art: n >= 4 ? 'gut' : '', text: t + (n < 4 ? ' <span class="leise">(' + n + ' von 4 ausprobiert)</span>' : '') };
      },
      okText: 'Für den Anfang reicht ein weißes Blatt Papier. Je näher am Gesicht, desto stärker die Wirkung.'
    });
  };

  // ================= Kapitel Kamera ausreizen =================
  function portraetUnschaerfe(id, staerke, fehler) {
    var r = rnd(21), bokeh = '';
    for (var i = 0; i < 26; i++) bokeh += '<circle cx="' + f(r() * 360) + '" cy="' + f(r() * 200) + '" r="' + f(6 + r() * 14) + '" fill="' + (r() > 0.5 ? '#ffd699' : '#9fd1a8') + '" opacity="' + f(0.25 + r() * 0.35) + '"/>';
    var hg = '<rect width="360" height="240" fill="#41553a"/><path d="M0 140q60-30 120 0t120-10 120 10V240H0z" fill="#2f4229"/>' + bokeh + '<path d="M40 0v240M300 0v240" stroke="#2b2420" stroke-width="16"/>';
    return '<defs><filter id="' + id + 'b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + f(staerke) + '"/></filter><filter id="' + id + 'k"><feGaussianBlur stdDeviation="2.5"/></filter></defs>' +
      '<g filter="url(#' + id + 'b)">' + hg + '</g>' +
      (fehler ? '<clipPath id="' + id + 'i"><path d="M150 46q4 18 14 22q-2-16-6-26z"/></clipPath><g clip-path="url(#' + id + 'i)">' + hg + '</g>' : '') +
      '<path d="M110 240c4-52 28-74 70-74s66 22 70 74z" fill="#7a3328"/><rect x="168" y="138" width="24" height="32" fill="#d9a27c"/><ellipse cx="180" cy="108" rx="34" ry="42" fill="#e3ac85"/>' +
      '<path d="M144 104c-6-40 14-62 36-62s44 18 38 62c-4-18-14-30-38-30s-32 12-36 30z" fill="#4a2e1e"/><path d="M146 92q-6-30 8-48M150 70q2-20 14-28M210 90q8-26-6-44" stroke="#4a2e1e" stroke-width="4" fill="none"/>' +
      '<g fill="none" stroke="#1d1b19" stroke-width="3"><circle cx="166" cy="106" r="11"/><circle cx="196" cy="106" r="11"/><path d="M177 106h8"/><path d="M155 104 144 100"/></g>' +
      (fehler ? '<path d="M207 104 222 98" stroke="#1d1b19" stroke-width="3" filter="url(#' + id + 'k)"/>' : '<path d="M207 104 222 98" stroke="#1d1b19" stroke-width="3"/>') +
      '<ellipse cx="166" cy="106" rx="3" ry="2" fill="#2b1d16"/><ellipse cx="196" cy="106" rx="3" ry="2" fill="#2b1d16"/><path d="M172 130q8 5 16 0" stroke="#8a3c32" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<g' + (fehler ? '' : '') + '><path d="M96 240v-34q0-12 10-12h10q8 0 8 12v34z" fill="#e3ac85"/>' + (fehler ? '<g filter="url(#' + id + 'k)"><path d="M98 196v-26M106 194v-32M114 194v-30M122 198v-22" stroke="#e3ac85" stroke-width="7" stroke-linecap="round"/></g>' : '<path d="M98 196v-26M106 194v-32M114 194v-30M122 198v-22" stroke="#e3ac85" stroke-width="7" stroke-linecap="round"/>') + '</g>';
  }
  U['portraetmodus-grenzen'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Fehler finden', f: function (box, a) {
        return punkteUebung(box, a, {
          auftrag: 'Der Porträtmodus rechnet die Unschärfe nur nach. <b>Finde die drei Stellen</b>, an denen die Software sich verrechnet hat. Tippe sie an.',
          szene: svg(portraetUnschaerfe(uid('p'), 5, true)),
          punkte: [{ x: 156, y: 56, r: 24, text: 'Zwischen den Haarsträhnen ist ein Stück Hintergrund gestochen scharf geblieben.' }, { x: 216, y: 101, r: 22, text: 'Der Brillenbügel ist weichgezeichnet, obwohl er zum Gesicht gehört.' }, { x: 110, y: 182, r: 28, text: 'Die Finger sind halb unscharf – die Hand wurde als Hintergrund erkannt.' }],
          daneben: 'Da stimmt alles. Schau an die Ränder: Haare, Brille, Hände.', okText: 'Du erkennst die typischen Porträtmodus-Fehler.'
        });
      } },
      { t: 'Stärke wählen', f: function (box, a) {
        return reglerUebung(box, a, {
          auftrag: 'Viele Handys lassen die Unschärfe nachträglich ändern. <b>Stell sie so ein, dass sie echt wirkt.</b>',
          regler: [{ id: 's', label: 'Unschärfe', min: 0, max: 10, step: 0.5, wert: 10, fmt: function (v) { return v.toString().replace('.', ','); } }],
          szene: function (w) { return svg(portraetUnschaerfe(uid('p'), w.s * 1.1, w.s > 7)); },
          bewerte: function (w) {
            if (w.s > 7) return { art: 'schlecht', text: 'Zu stark: Der Hintergrund wirkt wie Brei und die Kanten verraten die Software.' };
            if (w.s < 2) return { art: 'warn', text: 'Kaum Unschärfe – der Hintergrund lenkt noch ab.' };
            return { ok: true, art: 'gut', text: '<b>Glaubwürdig.</b> Hintergrund ruhig, Kanten sauber – so sähe es auch mit großer Kamera aus.' };
          },
          okText: 'Weniger ist mehr: Mittlere Stärke wirkt echt, volle Stärke künstlich.'
        });
      } }
    ]);
  };

  U['nachtmodus'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Still halten', f: function (box, a) {
        return halteUebung(box, a, {
          auftrag: 'Der Nachtmodus belichtet mehrere Sekunden. <b>Halte den Finger 3 Sekunden ganz still</b> auf dem Kreis – so wie das Handy beim Auslösen.',
          dauer: 3000, ziel: { x: 180, y: 150 }, grenze: 12,
          szene: function (u, fertig) { return nachtSzene(uid('n'), fertig ? u : u * 0.5, fertig && u > 0.08); },
          gut: '<b>Scharf trotz Nacht.</b> Abstützen, ausatmen und warten, bis der Countdown fertig ist.',
          schlecht: '<b>Verwischt.</b> Bewegung während der Belichtung macht Lichter zu Strichen. Abstützen hilft – Mauer, Laterne, Tasche.'
        });
      } },
      { t: 'Wie hell?', f: function (box, a) {
        return reglerUebung(box, a, {
          auftrag: 'Viele Handys lassen die Nachtmodus-Helligkeit einstellen. <b>Finde den Punkt, an dem die Nacht noch nach Nacht aussieht.</b>',
          regler: [{ id: 'n', label: 'Helligkeit', min: 0, max: 100, wert: 95, fmt: function (v) { return v + ' %'; } }],
          szene: function (w) {
            var id = uid('h'), t = w.n / 100;
            return svg(nachtSzene(id, 0, false) + '<rect width="360" height="240" fill="#9fb3c8" opacity="' + f(Math.max(0, t - 0.55) * 1.2) + '" style="mix-blend-mode:screen"/><rect width="360" height="240" fill="#000" opacity="' + f(Math.max(0, 0.3 - t) * 2) + '"/>' +
              (t > 0.75 ? '<filter id="' + id + 'r"><feTurbulence baseFrequency="1.1" seed="2"/><feColorMatrix type="saturate" values="0"/></filter><rect width="360" height="240" filter="url(#' + id + 'r)" opacity="' + f((t - 0.75) * 0.6) + '"/>' : ''));
          },
          bewerte: function (w) {
            if (w.n > 70) return { art: 'warn', text: 'Taghell gerechnet: Der Himmel wird grau, Farben flach, Rauschen sichtbar. Die Stimmung ist weg.' };
            if (w.n < 25) return { art: 'warn', text: 'Zu dunkel – Details in den Häusern verschwinden.' };
            return { ok: true, art: 'gut', text: '<b>Nachtstimmung.</b> Dunkler Himmel, leuchtende Fenster, Details sichtbar – so erinnert man sich an den Abend.' };
          },
          okText: 'Nacht darf dunkel sein. Lieber etwas weniger Helligkeit als ein künstlicher Tag.'
        });
      } }
    ]);
  };

  U['hdr'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Dunkles Zimmer, helles Fenster. <b>Schieb den HDR-Regler</b> und finde den natürlichen Bereich.',
      regler: [{ id: 'h', label: 'HDR-Stärke', min: 0, max: 100, wert: 0, fmt: function (v) { return v; } }],
      szene: function (w) {
        var t = w.h / 100, id = uid('hd'), aus = klemm(1 - t * 2.2, 0, 1), grau = klemm((t - 0.6) / 0.4, 0, 1);
        var wand = mischF('#5a4a3c', '#8a8178', grau * 0.8 + t * 0.15), boden = mischF('#3d3127', '#7a746c', grau * 0.7 + t * 0.15);
        return svg('<defs>' + Z.streifen(id + 's') + '<filter id="' + id + 'g"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="360" height="240" fill="' + wand + '"/><rect y="190" width="360" height="50" fill="' + boden + '"/>' +
          '<rect x="190" y="40" width="130" height="120" fill="' + mischF(mischF('#8ec0e6', '#a0b0b8', grau), '#ffffff', aus) + '"/><path d="M190 130q30-24 60-8t70-14v52H190z" fill="' + mischF(mischF('#5f9a4a', '#8a958a', grau), '#ffffff', aus) + '"/>' + Z.wolke(240, 70, 0.7, mischF('#ffffff', '#ffffff', aus)) +
          (aus > 0.6 ? '<rect x="190" y="40" width="130" height="120" fill="url(#' + id + 's)"/>' : '') +
          '<rect x="186" y="36" width="138" height="128" fill="none" stroke="' + mischF('#e9dccb', '#b0a89c', grau) + '" stroke-width="8"/>' +
          (grau > 0.2 ? '<rect x="180" y="30" width="150" height="140" fill="none" stroke="#fff" stroke-width="12" opacity="' + f(grau * 0.5) + '" filter="url(#' + id + 'g)"/>' : '') +
          '<rect x="40" y="130" width="110" height="60" rx="8" fill="' + mischF(mischF('#7a3328', '#8a6a64', grau), '#2a1410', klemm(0.5 - t, 0, 0.5)) + '"/><rect x="60" y="90" width="20" height="40" fill="' + mischF('#b08a50', '#a09080', grau) + '"/>');
      },
      bewerte: function (w) {
        if (w.h < 30) return { art: 'schlecht', text: 'Das Fenster brennt weiß aus (rote Streifen) – draußen ist nichts mehr zu sehen.' };
        if (w.h > 70) return { art: 'warn', text: 'Überzogen: Alles wird grau und flach, um das Fenster entsteht ein heller Saum. Typischer HDR-Look.' };
        return { ok: true, art: 'gut', text: '<b>Natürlich.</b> Draußen sind Himmel und Garten zu sehen, drinnen bleibt das Zimmer schön, Schatten dürfen dunkel sein.' };
      },
      okText: 'HDR soll Kontrast bändigen, nicht wegbügeln.'
    });
  };

  U['raw-formate'] = function (platz, api) { return labor(platz, api, 'raw'); };

  U['serienbild'] = function (platz, api) {
    var id = uid('sp');
    function figur(gid) { return '<g id="' + gid + '"><g transform="translate(180 196)"><circle cy="-70" r="11" fill="#1d1b19"/><path d="M0-58v30M0-28-14 0M0-28 14 0M0-52l-20-18M0-52l20-18" stroke="#1d1b19" stroke-width="8" stroke-linecap="round" fill="none"/></g></g>'; }
    function szene(extra) { return svg('<defs>' + Z.verlauf(id + 'h', ['#86b6dc', '#f2dcc0']) + '</defs><rect width="360" height="240" fill="url(#' + id + 'h)"/><rect y="196" width="360" height="44" fill="#d6c19a"/><path d="M0 196h360" stroke="#b39a7c"/>' + Z.sonne(300, 50, 16) + (extra || '')); }
    function y(t) { return -Math.sin(Math.PI * t) * 92; }
    return timingUebung(platz, api, {
      auftrag: 'Die Figur springt immer wieder. <b>Erwisch sie am höchsten Punkt</b> – erst einzeln, dann mit Serienbild.',
      szene: szene(figur(id)), bewegt: id, dauer: 1500, serie: true, mindestTreffer: 1,
      bahn: function (t) { return { x: 0, y: y(t) }; },
      treffer: function (t) { return Math.abs(t - 0.5) < 0.06; },
      miniatur: function (t) { return '<svg viewBox="0 0 360 240"><rect width="360" height="240" fill="#bcd3e4"/><rect y="196" width="360" height="44" fill="#d6c19a"/><g transform="translate(0 ' + f(y(t)) + ')"><g transform="translate(180 196)"><circle cy="-70" r="13" fill="#1d1b19"/><path d="M0-58v30M0-28-14 0M0-28 14 0M0-52l-20-18M0-52l20-18" stroke="#1d1b19" stroke-width="10" stroke-linecap="round" fill="none"/></g></g></svg>'; },
      gut: '<b>Ganz oben erwischt!</b> Der Moment, in dem die Figur in der Luft steht.',
      schlecht: function (t) { return t < 0.5 ? 'Zu früh – sie steigt noch. Der Gipfel dauert nur einen Wimpernschlag.' : 'Zu spät – sie fällt schon. Probier die Serie.'; },
      serieText: function (n) { return n ? '<b>' + n + ' von 10</b> Bildern zeigen den höchsten Punkt (grün umrandet). Danach suchst du das beste aus und löschst den Rest.' : 'Keins am Gipfel – starte die Serie kurz bevor sie abspringt.'; },
      okText: 'Bei schnellen Momenten: Serienbild halten und hinterher aussortieren.'
    });
  };

  // ================= Kapitel Motive =================
  U['genre-portraet'] = function (platz, api) {
    var S5 = [{ id: 'l', label: 'Licht', optionen: ['Mittagssonne', 'Weicher Schatten'] }, { id: 'o', label: 'Objektiv', optionen: ['0,5× nah', '2× Abstand'] }, { id: 'h', label: 'Höhe', optionen: ['von unten', 'Augenhöhe'] }, { id: 'g', label: 'Hintergrund', optionen: ['unruhig', 'ruhig'] }, { id: 'p', label: 'Haltung', optionen: ['steif frontal', 'locker gedreht'] }];
    return reglerUebung(platz, api, {
      auftrag: 'Fünf Stellschrauben für ein gutes Porträt. <b>Stell alle fünf richtig ein</b> – der Kreis oben rechts füllt sich.',
      schalter: S5.map(function (s) { return { id: s.id, label: s.label, optionen: s.optionen, wert: 0 }; }),
      szene: function (w) {
        var id = uid('po'), n = w.l + w.o + w.h + w.g + w.p, u = 2 * Math.PI * 16;
        var hg = w.g ? '<defs>' + Z.verlauf(id + 'h', ['#6a5a4a', '#3a3029']) + '</defs><rect width="360" height="240" fill="url(#' + id + 'h)"/>'
          : '<rect width="360" height="240" fill="#7a8a6a"/><path d="M20 0v240M70 30h60v90H70zM250 20l40 80M300 0v240M0 160h360" stroke="#e8553f" stroke-width="7"/><circle cx="120" cy="60" r="20" fill="#f2b25a"/><rect x="230" y="120" width="70" height="40" fill="#86b6dc"/>';
        var sx = w.o ? 1 : 0.86, sy = w.o ? 1 : 1.08, ty = w.h ? 0 : 18, rot = w.p ? -6 : 0;
        var gesicht = Z.gesicht(id + 'g', 0, 0, 1.9, w.l ? -40 : -88, w.l ? 0.45 : 1, { hemd: '#2f4a66' });
        return svg(hg + '<g transform="translate(180 ' + (120 + ty) + ') rotate(' + rot + ') scale(' + sx + ' ' + sy + ')">' + (w.p ? '' : '<rect x="-64" y="70" width="128" height="60" fill="#2f4a66"/>') + gesicht +
          (w.o ? '' : '<ellipse cx="0" cy="12" rx="10" ry="8" fill="#d9976e"/>') + (w.l ? '' : '<ellipse cx="-17" cy="-4" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="17" cy="-4" rx="9" ry="6" fill="#000" opacity=".35"/>') + '</g>' +
          (w.h ? '' : '<path d="M0 0h360" stroke="none"/>') +
          '<g transform="translate(324 36)"><circle r="16" fill="none" stroke="#3d3832" stroke-width="6"/><circle r="16" fill="none" stroke="#92cc9c" stroke-width="6" stroke-dasharray="' + f(u) + '" stroke-dashoffset="' + f(u * (1 - n / 5)) + '" transform="rotate(-90)"/>' + Z.text(0, 5, n + '/5', 11, '#fff') + '</g>');
      },
      bewerte: function (w) {
        var fehlt = [];
        if (!w.l) fehlt.push('Mittagssonne macht dunkle Augenhöhlen – such Schatten oder weiches Licht.');
        if (!w.o) fehlt.push('0,5× aus der Nähe verzerrt: große Nase, schmales Gesicht. Lieber 2× mit etwas Abstand.');
        if (!w.h) fehlt.push('Von unten wirkt das Kinn schwer. Kamera auf Augenhöhe.');
        if (!w.g) fehlt.push('Der bunte Hintergrund kämpft mit dem Gesicht. Einen Schritt zur Seite, ruhige Fläche suchen.');
        if (!w.p) fehlt.push('Frontal und steif wirkt wie ein Passfoto. Schultern leicht drehen, Gewicht auf ein Bein.');
        if (!fehlt.length) return { ok: true, art: 'gut', text: '<b>Alles sitzt.</b> Weiches Licht, natürliche Proportionen, Augenhöhe, ruhiger Hintergrund, lockere Haltung.' };
        return { art: fehlt.length < 3 ? 'warn' : '', text: fehlt[0] + (fehlt.length > 1 ? ' <span class="leise">(noch ' + fehlt.length + ' Stellschrauben)</span>' : '') };
      },
      okText: 'Ein gutes Porträt ist zu 90 % Vorbereitung: Licht, Abstand, Höhe, Hintergrund, Haltung.'
    });
  };

  U['genre-gruppenfoto'] = function (platz, api) {
    var H = [1.25, 1.05, 0.85, 1.35, 0.95], FARBE = ['#e8553f', '#86b6dc', '#f2b25a', '#92cc9c', '#b9a2e0'], HINTEN = 178, VORN = 210;
    var start = {}; [60, 120, 180, 240, 300].forEach(function (x, i) { start['p' + i] = { x: x, y: VORN }; });
    function analyse(pos) {
      var ids = Object.keys(pos).filter(function (k) { return k[0] === 'p'; }), verdeckt = {}, rand = {}, hinten = 0;
      ids.forEach(function (a) {
        var A = pos[a], sa = H[+a[1]] * (A.y === HINTEN ? 0.9 : 1); if (A.y === HINTEN) hinten++;
        if (A.x < 52 || A.x > 308) rand[a] = 1;
        var gesichtY = A.y - 14 * sa - 38 * sa;
        ids.forEach(function (b) {
          if (a === b) return; var Bp = pos[b], sb = H[+b[1]] * (Bp.y === HINTEN ? 0.9 : 1);
          var vorne = Bp.y > A.y || (Bp.y === A.y && false);
          if (vorne && Math.abs(Bp.x - A.x) < 12 * sb + 6 && (Bp.y - 14 * sb - 46 * sb) < gesichtY + 6) verdeckt[a] = 1;
          if (Bp.y === A.y && Math.abs(Bp.x - A.x) < 14) verdeckt[Math.min(+a[1], +b[1]) === +a[1] ? b : a] = 1;
        });
      });
      return { verdeckt: verdeckt, rand: rand, hinten: hinten };
    }
    return ziehUebung(platz, api, {
      auftrag: 'Fünf Personen, eine Kamera mit Weitwinkel. <b>Stell die Gruppe auf:</b> alle Gesichter frei, niemand am verzerrten Rand, Größere nach hinten in die Lücken.',
      start: start, grenzen: { p0: [30, 160, 330, 220], p1: [30, 160, 330, 220], p2: [30, 160, 330, 220], p3: [30, 160, 330, 220], p4: [30, 160, 330, 220] },
      einrasten: function (id, p) { return { x: p.x, y: p.y < 194 ? HINTEN : VORN }; },
      szene: function (pos) {
        var an = analyse(pos), id = uid('gr'), ids = Object.keys(start).sort(function (a, b) { return pos[a].y - pos[b].y; });
        return svg('<defs>' + Z.verlauf(id, ['#9fc6e2', '#e8efe0']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/><rect y="150" width="360" height="90" fill="#7aa25c"/>' + Z.baum(40, 150, 1) + Z.baum(330, 148, 0.9) +
          '<rect x="0" y="0" width="46" height="240" fill="#e8553f" opacity=".12"/><rect x="314" y="0" width="46" height="240" fill="#e8553f" opacity=".12"/>' +
          ids.map(function (k) {
            var p = pos[k], i = +k[1], s = H[i] * (p.y === HINTEN ? 0.9 : 1), fy = p.y - 14 * s - 38 * s;
            return '<g data-zieh="' + k + '" class="zieh">' + Z.person(p.x, p.y - 14 * s, s, FARBE[i]) + (an.verdeckt[k] ? '<circle cx="' + p.x + '" cy="' + f(fy) + '" r="' + f(11 * s) + '" fill="none" stroke="#e8553f" stroke-width="3"/>' : '') +
              (an.rand[k] ? '<path d="M' + (p.x - 10) + ' ' + f(fy - 16 * s) + 'l20 0" stroke="#e8553f" stroke-width="3"/>' : '') + Z.griff(p.x, p.y - 30 * s, 24) + '</g>';
          }).join('') + Z.text(23, 232, 'Rand', 10, '#8a2a1a') + Z.text(337, 232, 'Rand', 10, '#8a2a1a'));
      },
      bewerte: function (pos) {
        var an = analyse(pos), v = Object.keys(an.verdeckt).length, r = Object.keys(an.rand).length;
        if (v) return { art: 'warn', text: v + (v > 1 ? ' Gesichter sind' : ' Gesicht ist') + ' verdeckt (roter Kreis). Versetzt stellen – hinten in die Lücken.' };
        if (r) return { art: 'warn', text: 'Am Rand verzerrt der Weitwinkel Gesichter (rote Zone). Rück die Gruppe zusammen.' };
        if (an.hinten < 2) return { art: '', text: 'Eine lange Reihe wird breit und klein. Stell mindestens zwei Größere nach hinten (nach oben ziehen).' };
        return { ok: true, art: 'gut', text: '<b>Schöne Gruppe.</b> Zwei Reihen, versetzt, alle Gesichter frei, niemand am Rand.' };
      },
      okText: 'Gruppenfoto: eng zusammen, versetzt, Mitte statt Rand – und Serienbild gegen geschlossene Augen.'
    });
  };

  U['genre-landschaft'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Bau dir eine Landschaft zusammen. <b>Was braucht das Bild</b>, damit es mehr ist als eine Urlaubspostkarte?',
      schalter: [{ id: 'v', label: 'Vordergrund', optionen: ['aus', 'Felsen'], wert: 0 }, { id: 'p', label: 'Größenmaß', optionen: ['aus', 'Wanderer'], wert: 0 }, { id: 'h', label: 'Himmel', optionen: ['blau', 'dramatisch', 'Nebel'], wert: 0 }, { id: 'o', label: 'Objektiv', optionen: ['0,5×', '1×', '3×'], wert: 1 }],
      szene: function (w) {
        var id = uid('la'), sk = [['#5f9fd8', '#cfe3f2'], ['#3b3f58', '#e98a52'], ['#c9ccc8', '#e9e9e4']][w.h], z = [0.8, 1, 1.6][w.o];
        return svg('<defs>' + Z.verlauf(id, sk) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + (w.h === 1 ? Z.wolke(90, 60, 2, '#4a4560') + Z.wolke(260, 46, 1.8, '#5a4a60') + '<path d="M0 120h360" stroke="#ffb070" stroke-width="10" opacity=".35"/>' : '') +
          '<g transform="translate(180 150) scale(' + z + ') translate(-180 -150)">' + Z.berge(w.h === 2 ? '#a9b0b4' : '#6d7f96', w.h === 2 ? '#bfc4c4' : '#4a5a6e', 150) + '<path d="M0 170q180-26 360 0v70H0z" fill="#5f8a4c"/>' +
          (w.p ? Z.person(232, 166, 0.5, '#e8553f') : '') + '</g>' + (w.h === 2 ? '<rect y="120" width="360" height="70" fill="#fff" opacity=".35"/>' : '') +
          (w.v ? '<path d="M0 240V196q30-20 70-10 26-22 60 4 20 10 10 50z" fill="#4a443d"/><path d="M300 240q10-40 60-44v44z" fill="#3a3530"/>' : ''));
      },
      bewerte: function (w) {
        var fehlt = [];
        if (!w.v) fehlt.push('ein Vordergrund (Tiefe)');
        if (!w.p) fehlt.push('ein Größenmaß (wie groß sind die Berge?)');
        if (w.h === 0) fehlt.push('Himmel mit Stimmung statt leerem Blau');
        var obj = ['0,5× betont den Vordergrund und macht die Berge klein.', '1× ist der natürliche Blick.', '3× staucht die Ebenen – die Berge wirken riesig.'][w.o];
        if (!fehlt.length) return { ok: true, art: 'gut', text: '<b>Ein Bild mit Geschichte.</b> Vorne, Mitte, hinten, ein Mensch als Maßstab, Licht mit Stimmung. ' + obj };
        return { art: fehlt.length === 1 ? 'warn' : '', text: 'Es fehlt noch: ' + fehlt.join(', ') + '. ' + obj };
      },
      okText: 'Landschaft = Ebenen + Maßstab + Licht.'
    });
  };

  U['genre-strasse'] = function (platz, api) {
    var id = uid('st');
    function strasse(extra, mini) {
      return '<rect width="360" height="240" fill="#2a2724"/><path d="M0 0h120v200H0zM250 0h110v200H250z" fill="#3a3430"/>' + [0, 1, 2, 3].map(function (i) { return '<rect x="20" y="' + (20 + i * 44) + '" width="30" height="26" fill="#4a4038"/><rect x="290" y="' + (20 + i * 44) + '" width="30" height="26" fill="#4a4038"/>'; }).join('') +
        '<rect y="200" width="360" height="40" fill="#1f1c1a"/><path d="M196 0 230 0 250 240 186 240z" fill="#ffd699" opacity=".33"/>' + (extra || '');
    }
    function figur(gid) { return '<g id="' + gid + '"><g transform="translate(0 200)"><circle cy="-62" r="9" fill="#111"/><path d="M0-52v28M0-24-10 0M0-24 10 0M0-46l-10 18M0-46l10 18" stroke="#111" stroke-width="7" stroke-linecap="round" fill="none"/></g></g>'; }
    function x(t) { return -30 + t * 420; }
    return kette(platz, api, [
      { t: 'Auf den Moment warten', f: function (box, a) {
        return timingUebung(box, a, {
          auftrag: 'Deine Bühne: ein Lichtstreifen zwischen zwei Häusern. <b>Löse aus, wenn die Person genau im Licht steht.</b>',
          szene: svg(strasse(figur(id))), bewegt: id, dauer: 3600, mindestTreffer: 2,
          bahn: function (t) { return { x: x(t), y: 0 }; },
          treffer: function (t) { var p = x(t); return p > 202 && p < 236; },
          miniatur: function (t) { var p = x(t), im = p > 202 && p < 236; return '<svg viewBox="0 0 360 240">' + strasse('<g transform="translate(' + f(p) + ' 200)"><circle cy="-62" r="11" fill="' + (im ? '#f3ede4' : '#111') + '"/><path d="M0-52v28M0-24-10 0M0-24 10 0" stroke="' + (im ? '#f3ede4' : '#111') + '" stroke-width="9" stroke-linecap="round"/></g>') + '</svg>'; },
          gut: '<b>Im Licht!</b> Die Person leuchtet aus dem dunklen Rest heraus.',
          schlecht: function (t) { return x(t) < 202 ? 'Zu früh – sie ist noch im Schatten.' : 'Zu spät – sie hat das Licht schon verlassen.'; },
          start: 'Warte, bis die Person ins Licht läuft. Zwei Treffer brauchst du.', okText: 'Bühne suchen, warten, auslösen – so entstehen Straßenfotos.'
        });
      } },
      { t: 'Fair Play', f: function (box, a) {
        function bild() { return svg(strasse('<g transform="translate(212 200)"><circle cy="-62" r="9" fill="#f3ede4"/><path d="M0-52v28M0-24-10 0M0-24 10 0" stroke="#f3ede4" stroke-width="7" stroke-linecap="round"/></g>')); }
        return wahlUebung(box, a, {
          auftrag: 'Straßenfotografie lebt von Respekt. <b>Was ist fair?</b> (Allgemeiner Hinweis, keine Rechtsberatung.)', mindestens: 3,
          schritte: [
            { frage: 'Auf deinem Foto ist ein fremdes Gesicht groß und klar erkennbar. Du willst es online zeigen.', szene: bild, optionen: [{ t: 'Einfach posten – war ja öffentlich', warum: 'In Deutschland und vielen Ländern braucht die Veröffentlichung erkennbarer Personen meist eine Einwilligung. Es gibt Ausnahmen, im Zweifel fragen.' }, { t: 'Vorher fragen oder unkenntlich lassen', ok: true, warum: 'Genau. Fragen ist meist unkompliziert – und oft entsteht dabei sogar ein besseres Bild.' }] },
            { frage: 'Jemand bemerkt dich und schüttelt den Kopf.', szene: bild, optionen: [{ t: 'Bild zeigen und auf Wunsch löschen', ok: true, warum: 'Freundlich bleiben, Bild zeigen, löschen. Kein Foto ist einen Streit wert.' }, { t: 'Schnell weitergehen', warum: 'Das wirkt heimlich und schadet dem Ruf aller, die auf der Straße fotografieren.' }] },
            { frage: 'Kinder spielen auf dem Spielplatz im schönsten Licht.', szene: bild, optionen: [{ t: 'Nur mit Erlaubnis der Eltern – sonst nicht', ok: true, warum: 'Kinder sind besonders geschützt. Ohne Erlaubnis: Kamera runter.' }, { t: 'Aus der Ferne ist das okay', warum: 'Auch aus der Ferne: Kinder ohne Erlaubnis der Eltern nicht fotografieren.' }] }
          ], okText: 'Respekt gehört zur Straßenfotografie wie gutes Licht.'
        });
      } }
    ]);
  };

  function gericht(art, ansicht) {
    var sy = [1, 0.55, 0.14][ansicht], sh = [0, 0.6, 1][ansicht], c = '<rect width="360" height="240" fill="#3a2f26"/><rect y="' + (ansicht === 2 ? 150 : 0) + '" width="360" height="240" fill="#6b5442"/>';
    var cx = 180, cy = ansicht === 2 ? 150 : 120;
    if (art === 'pizza') {
      var bel = ''; var r = rnd(3); for (var i = 0; i < 14; i++) { var a = r() * 6.283, d = r() * 62; bel += '<ellipse cx="' + f(cx + Math.cos(a) * d) + '" cy="' + f(cy + Math.sin(a) * d * sy) + '" rx="9" ry="' + f(9 * sy + 0.5) + '" fill="' + (i % 3 ? '#b8322a' : '#4f7a3a') + '"/>'; }
      return svg(c + '<ellipse cx="' + cx + '" cy="' + (cy + 6 * sh) + '" rx="92" ry="' + f(92 * sy + 4) + '" fill="#b98a4a"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="88" ry="' + f(88 * sy + 1) + '" fill="#d99a4a"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="76" ry="' + f(76 * sy + 0.5) + '" fill="#e9c26a"/>' + bel);
    }
    if (art === 'burger') {
      var b = cy - 30 * sh, lagen = [['#c98a4a', 18], ['#4f7a3a', 6], ['#7a3a22', 16], ['#f2c14a', 5], ['#c98a4a', 14]], y = cy + 40 * sh, s = '';
      lagen.forEach(function (l) { s += '<rect x="' + (cx - 70) + '" y="' + f(y - l[1] * sh * 1.6) + '" width="140" height="' + f(l[1] * sh * 1.6 + 1) + '" rx="' + f(6 * sh) + '" fill="' + l[0] + '"/>'; y -= l[1] * sh * 1.6; });
      return svg(c + s + '<ellipse cx="' + cx + '" cy="' + f(y) + '" rx="72" ry="' + f(Math.max(4, 72 * sy * (ansicht === 2 ? 0.5 : 1))) + '" fill="#d9a05a"/>' + (ansicht === 0 ? '<g fill="#f3e2b8">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="' + (cx - 30 + i * 12) + '" cy="' + (cy - 10 + (i % 2) * 14) + '" rx="3" ry="1.6"/>'; }).join('') + '</g>' : ''));
    }
    if (art === 'glas') {
      var top = cy - 70 * sh;
      return svg(c + (sh ? '<path d="M' + (cx - 40) + ' ' + f(top) + 'L' + (cx - 32) + ' ' + f(cy + 60 * sh) + 'h64L' + (cx + 40) + ' ' + f(top) + 'z" fill="#e98a3a" opacity=".85"/><path d="M' + (cx - 38) + ' ' + f(top + 20 * sh) + 'h76" stroke="#f6c58b" stroke-width="' + f(10 * sh) + '"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (cx - 20 + i * 10) + '" cy="' + f(cy + 30 * sh - i * 8 * sh) + '" r="2.5" fill="#fff" opacity=".7"/>'; }).join('') : '') +
        '<ellipse cx="' + cx + '" cy="' + f(top) + '" rx="40" ry="' + f(40 * sy + 1) + '" fill="#f2a45a" stroke="#fff" stroke-width="2" opacity=".95"/><circle cx="' + (cx + 22) + '" cy="' + f(top - (ansicht ? 6 : 0)) + '" r="9" fill="#e8d14a"/>');
    }
    return svg(c + '<ellipse cx="' + cx + '" cy="' + f(cy + 30 * sh) + '" rx="84" ry="' + f(84 * sy + 10 * sh) + '" fill="#e9e4dc"/>' + (sh < 1 ? '<ellipse cx="' + cx + '" cy="' + cy + '" rx="70" ry="' + f(70 * sy) + '" fill="#d9772e"/><path d="M' + (cx - 40) + ' ' + cy + 'q40 ' + f(-30 * sy) + ' 80 0" stroke="#f3ede4" stroke-width="5" fill="none"/><circle cx="' + (cx + 10) + '" cy="' + f(cy + 10 * sy) + '" r="6" fill="#4f7a3a"/><circle cx="' + (cx - 20) + '" cy="' + f(cy - 8 * sy) + '" r="5" fill="#4f7a3a"/>' : '<path d="M' + (cx - 84) + ' ' + cy + 'q84 90 168 0z" fill="#e9e4dc"/>'));
  }
  U['genre-essen'] = function (platz, api) {
    var OPT = ['Von oben', 'Schräg (45°)', 'Auf Augenhöhe'];
    function s(art, name, ok, warum) { return { frage: name + ': Welcher Blickwinkel?', szene: function (v) { return gericht(art, v == null ? 1 : v); }, optionen: OPT.map(function (t, i) { return { t: t, v: i, ok: ok.indexOf(i) >= 0, warum: warum }; }) }; }
    return wahlUebung(platz, api, {
      auftrag: 'Jedes Gericht hat seine Schokoladenseite. <b>Wähle den Blickwinkel</b> – das Bild zeigt sofort, wie es aussieht. Licht dazu am besten seitlich vom Fenster.', mindestens: 3,
      schritte: [s('pizza', 'Pizza', [0], 'Flache Gerichte sehen von oben am besten aus: Belag und Form sind gut zu sehen.'), s('burger', 'Burger', [2], 'Hohe Gerichte zeigen ihre Schichten auf Augenhöhe. Von oben sieht man nur das Brötchen.'),
        s('glas', 'Getränk im Glas', [2, 1], 'Bei Gläsern zählen Farbe, Schichten und Perlen – also von der Seite oder leicht schräg.'), s('suppe', 'Suppe in der Schale', [0, 1], 'In tiefen Schalen sieht man den Inhalt nur von oben oder schräg. Von der Seite nur Porzellan.')],
      okText: 'Flach von oben, hoch von der Seite, dazwischen 45°.'
    });
  };

  U['genre-produkt'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Baukasten für ein Produktfoto einer Tasse. <b>Wähle Hintergrund, Licht und Objektiv</b>, bis alles abgehakt ist.',
      schalter: [{ id: 'g', label: 'Hintergrund', optionen: ['Teppich', 'Wand mit Kante', 'Hohlkehle'], wert: 0 }, { id: 'l', label: 'Licht', optionen: ['Blitz', 'Fenster', 'Fenster + Aufheller'], wert: 0 }, { id: 'o', label: 'Objektiv', optionen: ['0,5× nah', '2× Abstand'], wert: 0 }],
      szene: function (w) {
        var id = uid('pr'), hg;
        if (w.g === 0) { hg = '<rect width="360" height="240" fill="#7a3a2a"/>'; var r = rnd(8); for (var i = 0; i < 40; i++) hg += '<circle cx="' + f(r() * 360) + '" cy="' + f(r() * 240) + '" r="' + f(4 + r() * 8) + '" fill="' + (i % 2 ? '#c98a4a' : '#3a2a5a') + '" opacity=".7"/>'; }
        else if (w.g === 1) hg = '<rect width="360" height="170" fill="#d9d2c6"/><rect y="170" width="360" height="70" fill="#a8937a"/><path d="M0 170h360" stroke="#6b5a48" stroke-width="2"/>';
        else hg = '<defs><radialGradient id="' + id + 'h" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="#f6f2ea"/><stop offset="1" stop-color="#bfb6a8"/></radialGradient></defs><rect width="360" height="240" fill="url(#' + id + 'h)"/>';
        var hx = w.o ? 1 : 1.18, oy = w.o ? 1 : 1.35;
        var schatten = w.l === 0 ? '<ellipse cx="214" cy="196" rx="50" ry="10" fill="#000" opacity=".55"/><path d="M220 90h40v100h-40z" fill="#000" opacity=".35"/>' : '<ellipse cx="' + (w.l === 2 ? 186 : 196) + '" cy="196" rx="70" ry="12" fill="#000" opacity="' + (w.l === 2 ? 0.18 : 0.3) + '"/>';
        return svg(hg + '<defs><linearGradient id="' + id + 'k" x1="0" x2="1"><stop offset="0" stop-color="' + (w.l === 0 ? '#ffffff' : '#fbf8f2') + '"/><stop offset=".55" stop-color="' + (w.l === 0 ? '#ece8e0' : '#e6dfd3') + '"/><stop offset="1" stop-color="' + (w.l === 0 ? '#e0dbd2' : w.l === 2 ? '#cfc6b8' : '#8a8274') + '"/></linearGradient></defs>' + schatten +
          '<g transform="translate(180 196) scale(' + hx + ' 1) translate(-180 -196)"><path d="M136 ' + (196 - 100) + 'h88v86a14 14 0 0 1-14 14h-60a14 14 0 0 1-14-14z" fill="url(#' + id + 'k)"/><path d="M224 120q34 0 34 26t-34 26" stroke="url(#' + id + 'k)" stroke-width="12" fill="none"/>' +
          '<ellipse cx="180" cy="' + (196 - 100) + '" rx="44" ry="' + f(9 * oy) + '" fill="#c9bfae"/><ellipse cx="180" cy="' + (196 - 98) + '" rx="38" ry="' + f(6.5 * oy) + '" fill="#5a3826"/>' +
          (w.l === 0 ? '<ellipse cx="170" cy="140" rx="8" ry="16" fill="#fff"/>' : '<rect x="146" y="104" width="10" height="70" rx="5" fill="#fff" opacity=".55"/>') + '</g>' +
          '<g transform="translate(12 12)"><rect width="132" height="70" rx="8" fill="rgba(0,0,0,.55)"/>' + [['Ruhiger Hintergrund', w.g === 2], ['Weiches Licht + Aufheller', w.l === 2], ['Keine Verzerrung', w.o === 1]].map(function (x, i) {
            return '<g transform="translate(10 ' + (16 + i * 20) + ')"><rect x="0" y="-9" width="12" height="12" rx="3" fill="' + (x[1] ? '#92cc9c' : 'none') + '" stroke="#92cc9c" stroke-width="1.5"/>' + Z.text(18, 1, x[0], 10, '#f3ede4', 'start') + '</g>'; }).join('') + '</g>');
      },
      bewerte: function (w) {
        if (w.g !== 2) return { art: '', text: w.g === 0 ? 'Der Teppich stiehlt der Tasse die Show.' : 'Die Kante zwischen Tisch und Wand zerschneidet das Bild. Ein gebogener Karton (Hohlkehle) verbirgt sie.' };
        if (w.l !== 2) return { art: 'warn', text: w.l === 0 ? 'Der Blitz macht harte Glanzpunkte und einen schwarzen Schatten.' : 'Fensterlicht ist schön weich, aber die Schattenseite säuft ab. Ein weißer Karton gegenüber hilft.' };
        if (w.o !== 1) return { art: 'warn', text: 'Aus der Nähe mit 0,5× wird die Tasse verzerrt. Etwas zurück und 2× nehmen.' };
        return { ok: true, art: 'gut', text: '<b>Wie im Katalog.</b> Nahtloser Hintergrund, weiches Licht mit Aufheller, unverzerrte Form.' };
      },
      okText: 'Ein Karton, ein Fenster, ein weißes Blatt – mehr braucht ein gutes Produktfoto nicht.'
    });
  };

  U['genre-nacht'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Nachtstraße mit Autos. <b>Schalte zwischen kurzer und langer Belichtung</b> und stell die Helligkeit so ein, dass die Lichter nicht ausbrennen.',
      schalter: [{ id: 'b', label: 'Belichtung', optionen: ['kurz (1/60 s)', 'lang (2 s, Stativ)'], wert: 0 }],
      regler: [{ id: 'e', label: 'Helligkeit', min: -2, max: 2, step: 0.1, wert: 1.2, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ','); } }],
      szene: function (w) {
        var id = uid('nt'), ev = w.e, aus = ev > 0.6, ds = klemm(0.4 + ev * 0.2, 0.1, 1);
        var spuren = '<g filter="url(#' + id + 'b)"><path d="M-10 196C120 190 240 186 370 192" stroke="#fff4dc" stroke-width="' + f(5 + ev * 2) + '" fill="none" opacity=".95"/><path d="M-10 212C120 206 240 204 370 208" stroke="#ff4a3a" stroke-width="' + f(5 + ev * 2) + '" fill="none" opacity=".9"/></g>';
        var autos = [70, 230].map(function (x, i) { return '<g transform="translate(' + x + ' ' + (198 + i * 10) + ')"><rect x="-34" y="-14" width="68" height="18" rx="6" fill="#2b3a52"/><rect x="-22" y="-26" width="40" height="14" rx="5" fill="#2b3a52"/><circle cx="' + (i ? -32 : 32) + '" cy="-6" r="4" fill="' + (i ? '#ff4a3a' : '#fff4dc') + '"/></g>'; }).join('');
        return svg('<defs><filter id="' + id + 'b"><feGaussianBlur stdDeviation="' + (aus ? 3 : 1) + '"/></filter></defs>' + nachtSzene(id, 0, false) + '<rect width="360" height="240" fill="#000" opacity="' + f(klemm(-ev * 0.25, 0, 0.5)) + '"/><rect width="360" height="240" fill="#8aa0c8" opacity="' + f(klemm(ev * 0.12, 0, 0.3)) + '"/>' +
          (w.b ? spuren : autos) + (aus ? '<g opacity="' + f(klemm((ev - 0.6) * 0.8, 0, 0.8)) + '">' + [60, 170, 290].map(function (x) { return '<circle cx="' + x + '" cy="118" r="26" fill="#fff"/>'; }).join('') + '</g>' : ''));
      },
      bewerte: function (w) {
        if (w.e > 0.6) return { art: 'schlecht', text: 'Zu hell: Lampen und Lichter werden zu weißen Flecken ohne Zeichnung. Dunkler stellen.' };
        if (w.e < -1.2) return { art: 'warn', text: 'Jetzt ist alles zu dunkel. Etwas heller.' };
        if (!w.b) return { art: 'warn', text: 'Kurz belichtet: Autos scharf, Lichter als Punkte. Schalte auf lange Belichtung für Lichtspuren.' };
        return { ok: true, art: 'gut', text: '<b>Lichtspuren!</b> Lange Belichtung vom Stativ, Helligkeit leicht zurückgenommen – die Lichter behalten ihre Farbe.' };
      },
      okText: 'Nachts gilt: lieber etwas dunkler belichten. Lichter, die einmal weiß sind, bleiben weiß.'
    });
  };

  U['genre-bewegung'] = function (platz, api) {
    var ZEIT = ['1/2000 s', '1/500 s', '1/125 s', '1/30 s', '1/8 s', '1/2 s', '1 s'], seide = false, mit = false;
    return reglerUebung(platz, api, {
      auftrag: 'Wasserfall und Radfahrer. <b>Ändere die Belichtungszeit</b> und probier das <b>Mitziehen</b>: einmal seidiges Wasser, einmal scharfer Radfahrer vor verwischtem Hintergrund.',
      regler: [{ id: 'z', label: 'Belichtungszeit', min: 0, max: 6, step: 1, wert: 1, fmt: function (v) { return ZEIT[v]; } }],
      schalter: [{ id: 'm', label: 'Mitziehen', optionen: ['aus', 'an'], wert: 0 }],
      szene: function (w) {
        var id = uid('bw'), z = w.z, bw = w.m ? 0 : [0, 0, 1, 4, 9, 14, 18][z], hgw = w.m ? [0, 1, 3, 7, 12, 16, 20][z] : 0, wasser = '';
        if (z <= 1) { var r = rnd(6); for (var i = 0; i < 60; i++) wasser += '<circle cx="' + f(40 + r() * 70) + '" cy="' + f(30 + r() * 180) + '" r="' + f(1 + r() * 2) + '" fill="#e9f4fb"/>'; }
        else if (z <= 3) { var r2 = rnd(6); for (var j = 0; j < 40; j++) { var y = 30 + r2() * 170; wasser += '<path d="M' + f(40 + r2() * 70) + ' ' + f(y) + 'v' + (z * 8) + '" stroke="#e9f4fb" stroke-width="2" opacity=".8"/>'; } }
        else wasser = '<rect x="40" y="30" width="70" height="190" fill="url(#' + id + 'w)" opacity="' + f(0.5 + z * 0.08) + '"/>';
        if (!w.m && z >= 5) seide = true; if (w.m && z >= 2 && z <= 4) mit = true;
        return svg('<defs>' + Z.verlauf(id + 'w', ['#ffffff', '#cfe6f4', '#ffffff']) + '<filter id="' + id + 'r" x="-30%" width="160%"><feGaussianBlur stdDeviation="' + bw + ' 0"/></filter><filter id="' + id + 'h" x="-10%" width="120%"><feGaussianBlur stdDeviation="' + hgw + ' 0"/></filter></defs>' +
          '<g filter="url(#' + id + 'h)"><rect width="360" height="240" fill="#4a5a44"/><path d="M0 0h40v240H0zM110 0h40v240h-40z" fill="#5a5249"/><rect x="40" y="30" width="70" height="190" fill="#5f8fae"/>' + wasser + '<path d="M150 0v240M200 0v240M260 0v240M320 0v240" stroke="#3a4a34" stroke-width="10"/><rect y="200" width="360" height="40" fill="#5a5249"/></g>' +
          '<g filter="url(#' + id + 'r)"><g transform="translate(250 196)"><circle cx="-26" cy="-8" r="16" fill="none" stroke="#1d1b19" stroke-width="4"/><circle cx="26" cy="-8" r="16" fill="none" stroke="#1d1b19" stroke-width="4"/><path d="M-26-8 0-30 26-8M0-30-6-50M-10-50h12" stroke="#1d1b19" stroke-width="4" fill="none"/><circle cx="-2" cy="-66" r="8" fill="#e8553f"/><path d="M-4-58 0-34" stroke="#e8553f" stroke-width="8"/></g></g>');
      },
      bewerte: function (w) {
        var t = '';
        if (w.m) t = w.z >= 2 && w.z <= 4 ? '<b>Mitgezogen:</b> Der Radfahrer bleibt scharf, der Hintergrund verwischt zu Streifen – pures Tempo.' : w.z < 2 ? 'Zu kurz für das Mitziehen – der Hintergrund bleibt scharf.' : 'Zu lang – selbst beim Mitziehen verwackelt alles.';
        else t = w.z <= 1 ? 'Eingefroren: Jeder Tropfen und das Rad stehen still.' : w.z >= 5 ? '<b>Seidiges Wasser</b> – dafür verwischt der Radfahrer. Das braucht ein Stativ.' : 'Leichtes Verwischen: Bewegung wird sichtbar.';
        if (seide && mit) return { ok: true, art: 'gut', text: t };
        return { art: '', text: t + ' <span class="leise">Noch zu probieren: ' + [seide ? '' : 'seidiges Wasser (lange Zeit)', mit ? '' : 'Mitziehen (1/125 bis 1/8 s)'].filter(Boolean).join(' und ') + '.</span>' };
      },
      okText: 'Kurze Zeit friert ein, lange Zeit lässt fließen. Am Handy hilft dafür der Langzeit-Modus oder Live-Foto-Effekt.'
    });
  };

  U['genre-haustiere'] = function (platz, api) {
    var id = uid('ht'), q = 0.12, LOCK = [['Ohne', 0.1], ['Spielzeug', 0.22], ['Geräusch', 0.3], ['Leckerli', 0.4]];
    function winkel(t) { var s = Math.sin(2 * Math.PI * t); return 38 * Math.sign(s) * Math.max(0, Math.abs(s) - q) / (1 - q); }
    function kopf(gid, w) { return '<g transform="translate(232 112)"><g' + (gid ? ' id="' + gid + '"' : ' transform="rotate(' + f(w || 0) + ')"') + '><ellipse cx="0" cy="0" rx="38" ry="34" fill="#c9965c"/><path d="M-30-20q-22 10-14 40l12-8zM30-20q22 10 14 40l-12-8z" fill="#7a5530"/><ellipse cx="0" cy="16" rx="18" ry="13" fill="#e5c392"/><ellipse cx="0" cy="8" rx="7" ry="5" fill="#2b1d16"/>' +
      '<g' + (gid ? ' id="' + gid + 'a"' : '') + '><circle cx="-14" cy="-6" r="6" fill="#2b1d16"/><circle cx="14" cy="-6" r="6" fill="#2b1d16"/><circle cx="-12" cy="-8" r="2" fill="#fff"/><circle cx="16" cy="-8" r="2" fill="#fff"/></g></g></g>'; }
    function szene(gid, w) { return '<rect width="360" height="240" fill="#6b5a48"/><rect y="170" width="360" height="70" fill="#8a7258"/><ellipse cx="200" cy="176" rx="70" ry="30" fill="#b9874f"/>' + kopf(gid, w); }
    return timingUebung(platz, api, {
      auftrag: 'Der Hund schaut überall hin, nur nicht in die Kamera. <b>Wähle einen Lockreiz</b> und löse aus, wenn er dich ansieht. Drei Treffer.',
      szene: svg(szene(id)), bewegt: id, dauer: 2600, mindestTreffer: 3,
      vorKnopf: '<div class="chips" data-lock style="width:100%;justify-content:center">' + LOCK.map(function (l, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + l[0] + '</button>'; }).join('') + '</div>',
      bahn: function (t) { return { x: 0, y: 0, r: winkel(t) }; },
      jeBild: function (h, t) { var a = $('#' + id + 'a', h.szene); if (a) a.setAttribute('transform', 'translate(' + f(winkel(t) * 0.3) + ' 0)'); },
      treffer: function (t) { return Math.abs(winkel(t)) < 0.5; },
      miniatur: function (t) { return '<svg viewBox="0 0 360 240">' + szene(null, winkel(t)) + '</svg>'; },
      gut: '<b>Blickkontakt!</b> Die Augen schauen direkt in die Kamera.',
      schlecht: function () { return 'Er schaut weg. Mit einem Lockreiz direkt über dem Objektiv bleibt sein Blick länger bei dir.'; },
      serieText: function (n) { return n + ' Treffer.'; },
      klick: function (e, h) { var c = e.target.closest('[data-lock] .chip'); if (!c) return; q = LOCK[+c.dataset.i][1]; $$('[data-lock] .chip', h.steuer).forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); rueck(h.rueck, '', LOCK[+c.dataset.i][0] === 'Ohne' ? 'Ohne Lockreiz ist der Blick nur kurz bei dir.' : LOCK[+c.dataset.i][0] + ' direkt über dem Handy: Der Blick bleibt länger.'); },
      okText: 'Auf Augenhöhe des Tiers, Lockreiz über dem Objektiv, Serienbild – so klappt es.'
    });
  };

  // ================= Kapitel Bearbeitung =================
  U['bearbeitung-reihenfolge'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Reihenfolge', f: function (box, a) {
        return sortierUebung(box, a, {
          auftrag: 'Neun Bearbeitungsschritte liegen durcheinander. <b>Bring sie in die Reihenfolge, in der Profis arbeiten.</b>',
          karten: [{ t: 'Auswählen', k: 'nur das beste Bild der Serie', farbe: '#b9a2e0' }, { t: 'Gerade richten', k: 'Horizont, senkrechte Kanten', farbe: '#86b6dc' }, { t: 'Zuschneiden', k: 'Ausschnitt und Seitenverhältnis', farbe: '#86b6dc' },
            { t: 'Licht', k: 'Belichtung, Kontrast, Lichter, Tiefen', farbe: '#f2b25a' }, { t: 'Farbe', k: 'Weißabgleich, Sättigung', farbe: '#f2b25a' }, { t: 'Lokale Korrekturen', k: 'Himmel, Gesicht, einzelne Bereiche', farbe: '#92cc9c' },
            { t: 'Dodge and Burn', k: 'Licht und Schatten fein malen', farbe: '#92cc9c' }, { t: 'Schärfe', k: 'hängt von der Ausgabegröße ab', farbe: '#e8553f' }, { t: 'Export', k: 'Format, Größe, Standort', farbe: '#e8553f' }],
          gut: '<b>Profi-Reihenfolge.</b> Jeder Schritt baut auf dem vorigen auf – Schärfe und Export kommen zuletzt.',
          tipp: 'Erst die Form (auswählen, gerade, Ausschnitt), dann Licht vor Farbe, dann die Details.'
        });
      } },
      { t: 'Gerade und zuschneiden', f: function (box, a) {
        var V = [[3, 2], [4, 5], [1, 1], [16, 9]];
        return reglerUebung(box, a, {
          auftrag: 'Jetzt praktisch: <b>Richte das Bild gerade</b> und wähle einen <b>Ausschnitt</b>, der zum Ziel passt (z. B. 4:5 hochkant für ein soziales Netzwerk).',
          regler: [{ id: 'w', label: 'Gerade richten', min: -6, max: 6, step: 0.1, wert: 2.6, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ',') + '°'; } }, { id: 'z', label: 'Enger', min: 0, max: 40, wert: 0, fmt: function (v) { return v + ' %'; } }],
          schalter: [{ id: 'v', label: 'Format', optionen: ['3:2', '4:5', '1:1', '16:9'], wert: 0 }],
          szene: function (w) {
            var id = uid('cr'), v = V[w.v], s = 1 - w.z / 100, bw, bh;
            if (v[0] / v[1] > 1.5) { bw = 340 * s; bh = bw * v[1] / v[0]; } else { bh = 220 * s; bw = bh * v[0] / v[1]; }
            var x = 180 - bw / 2 + (w.z ? 22 * w.z / 40 : 0), y = 120 - bh / 2;
            return svg('<g transform="rotate(' + f(w.w) + ' 180 120) translate(180 120) scale(1.12) translate(-180 -120)">' + Z.himmel(id, '#9fc6e2', '#f2e3c8', 150) + '<rect y="150" width="360" height="90" fill="#6d9a58"/><path d="M0 150h360" stroke="#e7efe0"/>' + Z.baum(250, 152, 1.6) + Z.person(214, 170, 0.8, '#e8553f') +
              '<rect x="10" y="10" width="40" height="30" fill="#e8553f"/><path d="M20 40v110" stroke="#5a5249" stroke-width="4"/></g>' +
              '<path fill-rule="evenodd" d="M0 0h360v240H0z M' + f(x) + ' ' + f(y) + 'h' + f(bw) + 'v' + f(bh) + 'h' + f(-bw) + 'z" fill="#000" opacity=".62"/><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(bw) + '" height="' + f(bh) + '" fill="none" stroke="#fff" stroke-width="2"/>' +
              '<path d="M' + f(x + bw / 3) + ' ' + f(y) + 'v' + f(bh) + 'M' + f(x + bw * 2 / 3) + ' ' + f(y) + 'v' + f(bh) + 'M' + f(x) + ' ' + f(y + bh / 3) + 'h' + f(bw) + 'M' + f(x) + ' ' + f(y + bh * 2 / 3) + 'h' + f(bw) + '" stroke="#fff" stroke-width=".8" opacity=".6"/>');
          },
          bewerte: function (w) {
            if (Math.abs(w.w) >= 0.5) return { art: 'warn', text: 'Zuerst gerade richten: Der Horizont kippt noch um ' + Math.abs(w.w).toFixed(1).replace('.', ',') + '°.' };
            if (w.v === 0 && w.z < 14) return { art: '', text: 'Gerade! Jetzt zuschneiden: Format wählen und etwas enger – das rote Schild oben links muss weg.' };
            if (w.z < 14) return { art: 'warn', text: 'Gutes Format. Noch etwas enger, damit das Schild am Rand verschwindet.' };
            return { ok: true, art: 'gut', text: '<b>Sauber.</b> Gerade, störender Rand weg, die Person steht nahe am Drittel.' };
          },
          okText: 'Erst gerade, dann Ausschnitt – danach erst Licht und Farbe.'
        });
      } }
    ]);
  };
  U['bearbeitung-licht'] = function (platz, api) { return labor(platz, api, 'licht'); };
  U['bearbeitung-farbe'] = function (platz, api) { return labor(platz, api, 'farbe'); };
  U['bearbeitung-lokal'] = function (platz, api) { return labor(platz, api, 'lokal'); };
  U['bearbeitung-dodge-burn'] = function (platz, api) { return labor(platz, api, 'dodge'); };
  U['bearbeitung-schaerfe'] = function (platz, api) { return labor(platz, api, 'schaerfe'); };

  U['bearbeitung-export'] = function (platz, api) {
    var ZIELE = [
      { t: 'Nachricht', f: 'JPEG', g: 'verkleinert, lange Seite etwa 2000 px', r: 'sRGB', q: 'hoch (etwa 80–90 %)', h: 'Messenger verkleinern oft selbst. Ein kleineres Bild geht schneller raus und spart Datenvolumen.' },
      { t: 'Soziales Netzwerk', f: 'JPEG', g: 'so, wie die Plattform in ihrer Hilfe empfiehlt (ändert sich öfter)', r: 'sRGB', q: 'hoch', h: 'Format vorher wählen, z. B. 4:5 hochkant oder 1:1. Größer hochladen bringt meist nichts – die Plattform rechnet ohnehin herunter.' },
      { t: 'Webseite', f: 'JPEG (oder WebP, wenn die Seite es kann)', g: 'passend zur Anzeigebreite, z. B. 1600–2400 px für bildschirmbreite Bilder', r: 'sRGB', q: 'mittel bis hoch', h: 'Kleine Dateien laden schneller. Mit Bildbeschreibung (Alt-Text) für alle, die das Bild nicht sehen.' },
      { t: 'Druck', f: 'JPEG in höchster Qualität (oder TIFF, wenn der Dienst es annimmt)', g: 'volle Auflösung; Faustregel 300 ppi bei Druckgröße – für 20 × 30 cm etwa 2362 × 3543 px', r: 'sRGB, außer der Druckdienst verlangt etwas anderes', q: 'höchste', h: 'Vorher auf einem hellen Bildschirm prüfen: Gedruckt wirkt ein Bild meist dunkler als am Handy.' },
      { t: 'Archiv', f: 'Original behalten (HEIF, JPEG oder RAW/DNG)', g: 'volle Größe', r: 'wie aufgenommen', q: 'unverändert', h: 'Nie nur die kleine Kopie aufheben. Bearbeitungen in guten Apps sind zerstörungsfrei – das Original bleibt.' }
    ];
    var h = huelle(platz, 'Klick-Assistent: <b>Wofür ist das Bild?</b> Du bekommst die passende Export-Einstellung. Es wird nichts hochgeladen.');
    var wahl = -1, ort = false;
    h.szene.style.display = 'none';
    function zeige() {
      var z = ZIELE[wahl];
      h.steuer.innerHTML = '<div class="chips" data-ziel>' + ZIELE.map(function (x, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === wahl) + '">' + x.t + '</button>'; }).join('') + '</div>' +
        (z ? '<div class="karte export-karte"><h3>' + esc(z.t) + '</h3><dl><dt>Format</dt><dd>' + esc(z.f) + '</dd><dt>Größe</dt><dd>' + esc(z.g) + '</dd><dt>Farbraum</dt><dd>' + esc(z.r) + '</dd><dt>Qualität</dt><dd>' + esc(z.q) + '</dd></dl><p class="klein leise" style="margin:6px 0 0">' + esc(z.h) + '</p></div>' +
          '<div class="schalter-zeile"><span>Standort beim Teilen entfernen</span><button type="button" class="schalter" role="switch" data-ort aria-checked="' + ort + '" aria-label="Standort entfernen"></button></div>' +
          '<button type="button" class="knopf haupt breit" data-export>Probe-Export</button>' : '');
      rueck(h.rueck, '', z ? 'In der Teilen-Ansicht der meisten Handys findest du „Optionen“ – dort lässt sich der Standort abschalten.' : 'Wähle oben ein Ziel.');
    }
    h.steuer.addEventListener('click', function (e) {
      var c = e.target.closest('[data-ziel] .chip'); if (c) { wahl = +c.dataset.i; zeige(); return; }
      var o = e.target.closest('[data-ort]'); if (o) { ort = !ort; o.setAttribute('aria-checked', ort); return; }
      if (e.target.closest('[data-export]')) {
        if (!ort) { rueck(h.rueck, 'warn', '<b>Halt:</b> Der Standort steckt noch in der Datei. Bei Fotos von zu Hause verrät er deine Adresse. Schalter oben an.'); return; }
        rueck(h.rueck, 'gut', '<b>Bereit:</b> ' + esc(ZIELE[wahl].t) + ' – ' + esc(ZIELE[wahl].f) + ', ' + esc(ZIELE[wahl].r) + ', ohne Standort. Das Original bleibt unverändert.');
        erfolgZeigen(h, api, 'Richtig exportiert: passendes Format, passende Größe, kein Standort.');
      }
    });
    zeige();
    return {};
  };

  // ================= Kapitel Ausrüstung und Abschluss =================
  U['ausruestung-stativ-ausloeser'] = function (platz, api) {
    var DINGE = ['Tasse', 'Reisbeutel', 'Gummiband', 'Bücherstapel', 'Mini-Stativ'];
    function s(frage, bild, ok, warum) { return { frage: frage, szene: function () { return svg(bild); }, optionen: DINGE.map(function (t, i) { return { t: t, ok: ok.indexOf(i) >= 0, warum: warum }; }) }; }
    return wahlUebung(platz, api, {
      auftrag: 'Drei Situationen, fünf Alltagsdinge. <b>Was hilft hier am besten?</b> (Mehrere Antworten können passen.)', mindestens: 2,
      schritte: [
        s('Nachtfoto, du stehst an einer rauen Mauer', nachtSzene(uid('n'), 0, false) + '<rect x="0" y="206" width="360" height="34" fill="#5a5249"/><path d="M0 214h360M60 206v34M150 206v34M250 206v34" stroke="#3a3530"/>', [1, 4], 'Ein Beutel mit Reis oder Linsen passt sich jeder Mauer an und hält das Handy schräg und still. Mit dem Selbstauslöser (3 s) verwackelt auch der Fingertipp nicht. Die Tasse ist rund und kippelig.'),
        s('Gruppenfoto im Park – du willst mit drauf', Z.himmel(uid('h'), '#9fc6e2', '#e8efe0', 160) + '<rect y="150" width="360" height="90" fill="#7aa25c"/>' + Z.baum(60, 156, 1.4) + [130, 170, 210, 250].map(function (x, i) { return Z.person(x, 186, 1, ['#e8553f', '#86b6dc', '#f2b25a', '#92cc9c'][i]); }).join(''), [4], 'Ein Mini-Stativ mit biegsamen Beinen hält das Handy auf Augenhöhe, z. B. an einem Ast oder Zaun. Dazu Selbstauslöser mit 10 s oder Fernauslöser per Uhr oder Kopfhörer.'),
        s('Produktfoto am Tisch, immer gleicher Winkel', '<rect width="360" height="240" fill="#6b5442"/><rect y="150" width="360" height="90" fill="#8a7258"/><path d="M150 150h60v-60h-60z" fill="#e9e4dc"/>', [3, 4], 'Ein Bücherstapel ist ein stufenlos verstellbares Stativ: Bücher dazu oder weg, fertig. Das Mini-Stativ geht natürlich auch. Ein Gummiband allein hält nichts fest.')
      ],
      okText: 'Stabil steht dein Handy fast überall – du musst nur hinschauen.'
    });
  };

  U['ausruestung-licht-guenstig'] = function (platz, api) {
    var O = { x: 115, y: 120 }, decke = 0;
    function analyse(pos) {
      var L = pos.l, D = pos.d, A = pos.a;
      var lv = { x: L.x - O.x, y: L.y - O.y }, ll = Math.hypot(lv.x, lv.y) || 1, wink = Math.acos(klemm(lv.y / ll, -1, 1)) * 180 / Math.PI; // 0 = von der Kamera (unten)
      var t = klemm(((D.x - O.x) * lv.x + (D.y - O.y) * lv.y) / (ll * ll), 0, 1), px = O.x + lv.x * t, py = O.y + lv.y * t;
      var dif = t > 0.2 && t < 0.85 && Math.hypot(D.x - px, D.y - py) < 22;
      var av = { x: A.x - O.x, y: A.y - O.y }, al = Math.hypot(av.x, av.y) || 1, gegen = Math.acos(klemm(-(av.x * lv.x + av.y * lv.y) / (al * ll), -1, 1)) * 180 / Math.PI;
      return { wink: wink, dif: dif, auf: gegen < 55 && al < 100, seite: lv.x < 0 ? -1 : 1 };
    }
    return ziehUebung(platz, api, {
      auftrag: 'Tisch von oben, die Kamera schaut von unten auf die Tasse. <b>Zieh Lampe, Backpapier und weißen Karton</b> an die richtigen Stellen. Rechts siehst du das Ergebnis.',
      start: { l: { x: 115, y: 210 }, d: { x: 30, y: 40 }, a: { x: 200, y: 40 } }, grenzen: { l: [20, 20, 214, 220], d: [20, 20, 214, 220], a: [20, 20, 214, 220] },
      extra: '<div class="regler" style="grid-template-columns:minmax(88px,auto) 1fr"><span style="font-size:14px;color:var(--text2)">Deckenlicht</span><div class="chips" data-decke><button type="button" class="chip" data-i="0" aria-pressed="true">aus</button><button type="button" class="chip" data-i="1" aria-pressed="false">an</button></div></div>',
      szene: function (pos) {
        var an = analyse(pos), L = pos.l, D = pos.d, A = pos.a, id = uid('lg');
        var hart = !an.dif, flach = an.wink < 30, gw = an.seite > 0 ? -30 : -150, st = flach ? 0.25 : an.auf ? 0.55 : 0.95;
        var dwink = Math.atan2(L.y - O.y, L.x - O.x) * 180 / Math.PI + 90;
        return svg('<rect width="360" height="240" fill="#1d1b19"/><rect x="10" y="10" width="214" height="220" rx="8" fill="#6b5442"/>' + Z.text(117, 226, 'Kamera', 10, '#e9dccb') + '<path d="M117 214v-10" stroke="#e9dccb" stroke-width="2"/>' +
          '<path d="M' + L.x + ' ' + L.y + 'L' + O.x + ' ' + O.y + '" stroke="#ffd699" stroke-width="' + (an.dif ? 14 : 2) + '" opacity="' + (an.dif ? 0.15 : 0.5) + '"/>' +
          '<circle cx="' + O.x + '" cy="' + O.y + '" r="16" fill="#e9e4dc"/><path d="M131 116h8a6 6 0 0 1 0 12h-8" stroke="#e9e4dc" stroke-width="4" fill="none"/>' +
          '<g data-zieh="d" class="zieh"><rect x="' + (D.x - 22) + '" y="' + (D.y - 5) + '" width="44" height="10" rx="2" fill="#f6efe0" opacity=".85" transform="rotate(' + f(dwink) + ' ' + D.x + ' ' + D.y + ')"/>' + Z.text(D.x, D.y + 22, 'Papier', 9, '#e9dccb') + Z.griff(D.x, D.y, 24) + '</g>' +
          '<g data-zieh="a" class="zieh"><rect x="' + (A.x - 20) + '" y="' + (A.y - 4) + '" width="40" height="8" fill="#fff" transform="rotate(' + f(Math.atan2(A.y - O.y, A.x - O.x) * 180 / Math.PI + 90) + ' ' + A.x + ' ' + A.y + ')"/>' + Z.text(A.x, A.y + 20, 'Karton', 9, '#e9dccb') + Z.griff(A.x, A.y, 24) + '</g>' +
          '<g data-zieh="l" class="zieh"><circle cx="' + L.x + '" cy="' + L.y + '" r="14" fill="#fff6dc" stroke="#f2b25a" stroke-width="3"/>' + Z.text(L.x, L.y + 26, 'Lampe', 9, '#ffd699') + Z.griff(L.x, L.y, 26) + '</g>' +
          '<rect x="234" y="10" width="116" height="220" rx="8" fill="#e9e4dc"/>' + Z.kugel(id, 292, 110, 34, gw, hart ? 0.05 : 0.8, '#d9cdb8') +
          (an.auf && !flach ? '<circle cx="' + (292 - an.seite * 18) + '" cy="110" r="26" fill="#fff" opacity=".22"/>' : '') + (decke ? '<rect x="234" y="10" width="116" height="220" rx="8" fill="#9fd16a" opacity=".22"/>' : '') +
          Z.text(292, 200, flach ? 'flach' : hart ? 'hart' : an.auf ? 'weich + plastisch' : 'weich', 12, '#3a2a20'));
      },
      bewerte: function (pos) {
        var an = analyse(pos);
        if (an.wink < 30) return { art: '', text: 'Die Lampe steht bei der Kamera: Licht von vorn macht die Tasse flach. Zieh sie zur Seite.' };
        if (an.wink > 120) return { art: 'warn', text: 'Die Lampe steht hinten – Gegenlicht. Für Glas schön, für die Tasse zu dunkel. Etwas weiter zur Seite.' };
        if (!an.dif) return { art: 'warn', text: 'Seitenlicht – gut. Aber hart: Schieb das Backpapier zwischen Lampe und Tasse.' };
        if (!an.auf) return { art: 'warn', text: 'Weich und plastisch! Die Schattenseite ist noch dunkel: Stell den weißen Karton gegenüber der Lampe auf.' };
        if (decke) return { art: 'warn', text: 'Das Deckenlicht mischt eine andere Lichtfarbe hinein – die Tasse bekommt einen Farbstich. Deckenlicht aus.' };
        return { ok: true, art: 'gut', text: '<b>Studio für ein paar Euro.</b> Lampe seitlich, Backpapier als Streuscheibe, weißer Karton als Aufheller, nur eine Lichtfarbe.' };
      },
      okText: 'Eine Lampe, Backpapier, ein Karton – und kein Mischlicht.',
      nachAufbau: function (h, pos, zeichne, bewegt) {
        h.steuer.addEventListener('click', function (e) { var c = e.target.closest('[data-decke] .chip'); if (!c) return; decke = +c.dataset.i; $$('[data-decke] .chip', h.steuer).forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); bewegt(); zeichne(); });
      }
    });
  };

  // 12 Varianten desselben Motivs: Hund fängt Ball
  function sprungBild(v, id) {
    var s = v.s || 1, ballX = v.bx == null ? 214 : v.bx, ballY = v.by == null ? 86 : v.by, hy = v.hy == null ? 120 : v.hy;
    var szene = '<rect width="360" height="240" fill="url(#' + id + 'h)"/><rect y="176" width="360" height="64" fill="#6d9a58"/>' + Z.baum(40, 178, 1.2) + (v.pfosten ? '<rect x="172" y="20" width="10" height="160" fill="#5a3c2a"/>' : '') +
      '<g transform="translate(180 ' + hy + ') scale(' + s + ') rotate(-18)"><ellipse rx="40" ry="18" fill="#b9874f"/><path d="M-30 6-46 30M-20 8-30 34M24 8 40 30M30 4 52 18" stroke="#9a6d3c" stroke-width="8" stroke-linecap="round"/><path d="M-38-4q-20-6-24-24" stroke="#b9874f" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<g transform="translate(40 -14)"><ellipse cx="6" cy="0" rx="18" ry="15" fill="#c9965c"/><ellipse cx="20" cy="5" rx="9" ry="7" fill="#e5c392"/><path d="M-4-10q-6 16 4 22" fill="#7a5530"/><circle cx="10" cy="-4" r="2.8" fill="#2b1d16"/></g></g>' +
      '<circle cx="' + ballX + '" cy="' + ballY + '" r="' + (7 * s) + '" fill="#e8d14a" stroke="#9a8a20" stroke-width="1.5"/>';
    return '<svg viewBox="0 0 360 240"><defs>' + Z.verlauf(id + 'h', ['#86b6dc', '#e8efe0']) + '<filter id="' + id + 'u"><feGaussianBlur stdDeviation="' + (v.blur || 0) + '"/></filter></defs>' +
      '<g transform="' + (v.rot ? 'rotate(' + v.rot + ' 180 120) translate(180 120) scale(1.15) translate(-180 -120)' : '') + (v.cut ? ' translate(0 -' + v.cut + ')' : '') + (v.weit ? ' translate(180 120) scale(.55) translate(-180 -120)' : '') + '"' + (v.blur ? ' filter="url(#' + id + 'u)"' : '') + '>' + szene + (v.geist ? '<g opacity=".4" transform="translate(10 4)">' + szene + '</g>' : '') + '</g>' +
      (v.weit ? '<rect width="360" height="240" fill="none" stroke="#6d9a58" stroke-width="0"/>' : '') +
      (v.ev ? '<rect width="360" height="240" fill="' + (v.ev > 0 ? '#fff' : '#000') + '" opacity="' + Math.abs(v.ev) + '"/>' : '') + (v.finger ? '<ellipse cx="350" cy="230" rx="70" ry="50" fill="#d9976e" opacity=".9"/>' : '') + '</svg>';
  }
  U['abschluss-auswahl-serie'] = function (platz, api) {
    var V = [
      { v: { blur: 3 }, g: 'Unscharf – der Fokus lag woanders.' }, { v: { rot: 7 }, g: 'Schief – der Horizont kippt.' }, { v: { ev: -0.55 }, g: 'Zu dunkel – das Fell säuft ab.' },
      { v: {}, ok: true, g: 'Das ist es: scharf, gerade, gut belichtet, der Ball direkt vor der Schnauze.' }, { v: { ev: 0.55 }, g: 'Zu hell – Himmel und Fell ausgebrannt.' }, { v: { cut: 70 }, g: 'Angeschnitten – der Kopf ist oben abgeschnitten.' },
      { v: { by: 40, bx: 120 }, g: 'Zu früh – der Ball ist noch weit weg.' }, { v: { hy: 160, by: 200, bx: 290 }, g: 'Zu spät – gelandet, der Ball ist vorbei.' }, { v: { geist: 1 }, g: 'Verwackelt – doppelte Kanten.' },
      { v: { weit: 1 }, g: 'Zu weit weg – der Hund ist winzig.' }, { v: { pfosten: 1 }, g: 'Ein Pfosten wächst aus dem Hund.' }, { v: { finger: 1 }, g: 'Finger vor der Linse.' }
    ];
    var h = huelle(platz, 'Zwölf Bilder aus einer Serie. <b>Tippe auf das eine, das du behalten würdest.</b> Zu jedem anderen siehst du, warum es raus fliegt.');
    h.szene.style.display = 'none';
    h.steuer.innerHTML = '<div class="variante-gitter">' + V.map(function (x, i) { return '<button type="button" class="variante" data-i="' + i + '" aria-label="Bild ' + (i + 1) + '">' + sprungBild(x.v, uid('sb')) + '</button>'; }).join('') + '</div>';
    rueck(h.rueck, '', 'Schau auf Schärfe, Gerade, Licht, Ausschnitt und Moment.');
    var gefunden = false;
    h.steuer.addEventListener('click', function (e) {
      if (e.target.closest('[data-marke]')) {
        h.steuer.insertAdjacentHTML('beforeend', '<div class="karte" style="margin-top:6px"><h3 style="margin-bottom:8px">Briefmarken-Ansicht</h3><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:3px">' + V.map(function (x) { return '<div style="border-radius:2px;overflow:hidden;outline:' + (x.ok ? '2px solid #92cc9c' : '1px solid #3d3832') + '">' + sprungBild(x.v, uid('sm')) + '</div>'; }).join('') + '</div><p class="klein leise" style="margin:8px 0 0">Ganz klein erkennt man das starke Bild trotzdem sofort. So sieht man Bilder auch in einer Galerie oder einem Profil – deshalb zeigt man nur die besten.</p></div>');
        e.target.closest('[data-marke]').remove(); return;
      }
      var b = e.target.closest('.variante'); if (!b || gefunden) return;
      var x = V[+b.dataset.i];
      if (x.ok) {
        gefunden = true; b.classList.add('ok');
        $$('.variante', h.steuer).forEach(function (y) { if (!V[+y.dataset.i].ok) { y.classList.add('no'); y.title = V[+y.dataset.i].g; } });
        rueck(h.rueck, 'gut', '<b>' + esc(x.g) + '</b><ul style="margin:8px 0 0;padding-left:18px">' + V.filter(function (y) { return !y.ok; }).map(function (y) { return '<li>' + esc(y.g) + '</li>'; }).join('') + '</ul>');
        h.steuer.insertAdjacentHTML('beforeend', '<button type="button" class="knopf breit" data-marke>Briefmarken-Ansicht zeigen</button>');
        erfolgZeigen(h, api, 'Aussortieren ist die halbe Kunst: Von zwölf Bildern bleibt eins.');
      } else { b.classList.add('no'); rueck(h.rueck, 'warn', '<b>Raus:</b> ' + esc(x.g) + ' Such weiter.'); }
    });
    return {};
  };

  // ---------- Start ----------
  FS.uebungen = {
    starte: function (platz, L, api) {
      var fn = U[L.id];
      if (!fn) { platz.innerHTML = '<p class="leise">Für diese Lektion gibt es noch keine Übung im Browser. Nutze die Aufgabe „Draußen üben“ unten.</p>'; return {}; }
      try { return fn(platz, api, L) || {}; }
      catch (e) { platz.innerHTML = '<p class="leise">Die Übung konnte nicht starten. Bitte die Seite neu laden.</p>'; return {}; }
    },
    anzahl: function () { return Object.keys(U).length; },
    hat: function (id) { return !!U[id]; }
  };
})();
