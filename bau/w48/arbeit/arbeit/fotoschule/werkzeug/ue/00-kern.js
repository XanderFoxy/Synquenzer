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
