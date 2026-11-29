/* Fotoschule – Sucher-Übung: Live-Bild der Kamera mit Raster und Wasserwaage.
   Startet nur nach Tippen. Es wird nichts gespeichert oder gesendet. Ehrlich: Die Kamera-App des Handys kann viel mehr. */
(function () {
  'use strict';
  var FS = window.FS;
  function raster(art) {
    if (art === 2) return '';
    var a = art === 1 ? [38.2, 61.8] : [33.333, 66.667];
    return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><g stroke="#fff" stroke-width=".35" vector-effect="non-scaling-stroke" opacity=".8">' +
      '<path d="M' + a[0] + ' 0V100M' + a[1] + ' 0V100M0 ' + a[0] + 'H100M0 ' + a[1] + 'H100"/></g></svg>';
  }
  FS.kamera = {
    starte: function (platz) {
      var strom = null, aus = false, rasterArt = 0, hoerer = null;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.isSecureContext) {
        platz.innerHTML = '<div class="hinweis-ehrlich"><div>Dieser Browser gibt die Kamera hier nicht frei (sie braucht eine sichere Verbindung und einen aktuellen Browser). Nutze das Raster direkt in deiner Kamera-App – wie, steht im Spickzettel.</div></div>';
        return {};
      }
      platz.innerHTML = '<div class="sucher"><video playsinline muted autoplay></video><div class="ueber">' + raster(0) + '</div><div class="waage" hidden></div><div class="waage-mitte" hidden></div><span class="gradzahl" hidden></span></div>' +
        '<div class="steuer"><div class="regler" style="grid-template-columns:minmax(88px,auto) 1fr"><span style="font-size:14px;color:var(--text2)">Raster</span><div class="chips" data-raster><button type="button" class="chip" data-i="0" aria-pressed="true">Drittel</button><button type="button" class="chip" data-i="1" aria-pressed="false">Goldener Schnitt</button><button type="button" class="chip" data-i="2" aria-pressed="false">aus</button></div></div>' +
        '<div class="zeile"><button type="button" class="knopf" data-waage>Wasserwaage einschalten</button><button type="button" class="knopf" data-stopp>Kamera beenden</button></div></div><p class="rueck" aria-live="polite">Kamera wird gefragt …</p>';
      var video = platz.querySelector('video'), ueber = platz.querySelector('.ueber'), waage = platz.querySelector('.waage'), mitte = platz.querySelector('.waage-mitte'), grad = platz.querySelector('.gradzahl'), rk = platz.querySelector('.rueck');
      navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }).then(function (s) {
        if (aus) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        strom = s; video.srcObject = s; var p = video.play(); if (p && p.catch) p.catch(function () {});
        rk.textContent = 'Leg das Motiv auf einen Schnittpunkt. Für einen geraden Horizont: Wasserwaage einschalten.';
      }).catch(function (e) {
        var n = e && e.name;
        rk.className = 'rueck warn';
        rk.textContent = n === 'NotAllowedError' ? 'Der Kamerazugriff wurde nicht erlaubt. Du kannst ihn in den Browser-Einstellungen für diese Seite erlauben – oder einfach das Raster in deiner Kamera-App nutzen.' :
          n === 'NotFoundError' ? 'Keine Kamera gefunden.' : 'Die Kamera ließ sich nicht starten (' + (n || 'unbekannt') + ').';
      });
      function lage(e) {
        var g = e.accelerationIncludingGravity; if (!g || g.x == null) return;
        var a = Math.atan2(g.x, g.y) * 180 / Math.PI, roll = a - 90 * Math.round(a / 90);
        var gerade = Math.abs(roll) < 0.7;
        waage.style.transform = 'translate(-50%,0) rotate(' + roll.toFixed(1) + 'deg)';
        waage.classList.toggle('gerade', gerade);
        grad.textContent = gerade ? 'gerade' : Math.abs(roll).toFixed(1).replace('.', ',') + '°';
      }
      function waageAn() {
        waage.hidden = false; mitte.hidden = false; grad.hidden = false; grad.textContent = '…';
        hoerer = lage; window.addEventListener('devicemotion', hoerer);
        setTimeout(function () { if (grad.textContent === '…') grad.textContent = 'kein Sensor'; }, 1500);
      }
      platz.addEventListener('click', function (e) {
        var c = e.target.closest('[data-raster] .chip');
        if (c) { rasterArt = +c.dataset.i; ueber.innerHTML = raster(rasterArt); platz.querySelectorAll('[data-raster] .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); return; }
        if (e.target.closest('[data-waage]')) {
          if (hoerer) return;
          var DME = window.DeviceMotionEvent;
          if (DME && typeof DME.requestPermission === 'function') DME.requestPermission().then(function (r) { if (r === 'granted') waageAn(); else rk.textContent = 'Ohne Erlaubnis für Bewegungsdaten gibt es keine Wasserwaage. Die Kamera-App hat eine eingebaute.'; }).catch(function () { rk.textContent = 'Die Bewegungsdaten sind hier nicht verfügbar.'; });
          else if (DME) waageAn(); else rk.textContent = 'Dieses Gerät meldet keine Lage – die Wasserwaage geht hier nicht.';
          return;
        }
        if (e.target.closest('[data-stopp]')) { stopp(); if (FS.route) FS.route(); }
      });
      function stopp() { aus = true; if (strom) strom.getTracks().forEach(function (t) { t.stop(); }); strom = null; if (hoerer) window.removeEventListener('devicemotion', hoerer); hoerer = null; }
      return { stopp: stopp };
    }
  };
})();
