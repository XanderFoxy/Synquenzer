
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
