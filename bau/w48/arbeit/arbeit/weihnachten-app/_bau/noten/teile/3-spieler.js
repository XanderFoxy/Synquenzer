
  // =====================================================================
  // WIEDERGABE: einfacher Klavierklang mit Web Audio, plant immer nur 0,3 s voraus
  // (so kann man sofort stoppen, Tempo und Hände wechseln, ab jedem Takt starten)
  // =====================================================================
  var ac = null, ausgang = null, welle = null;
  function audioBereit() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!ac) {
      ac = new Ctx();
      var komp = ac.createDynamicsCompressor();
      komp.threshold.value = -16; komp.knee.value = 12; komp.ratio.value = 4; komp.attack.value = 0.004; komp.release.value = 0.2;
      var filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 3400; filt.Q.value = 0.5;
      ausgang = ac.createGain(); ausgang.gain.value = 0.85;
      ausgang.connect(filt); filt.connect(komp); komp.connect(ac.destination);
      try {
        // Obertöne wie bei einer gezupften/angeschlagenen Saite: Grundton stark, darüber schnell leiser
        welle = ac.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, 0.45, 0.24, 0.14, 0.08, 0.05, 0.03, 0.018]));
      } catch (e) { welle = null; }
    }
    if (ac.state === 'suspended' && ac.resume) ac.resume();
    return ac;
  }
  function ton(midi, zeit, dauer, laut, aktiv) {
    var o = ac.createOscillator(), g = ac.createGain();
    if (welle) o.setPeriodicWave(welle); else o.type = 'triangle';
    o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    var tau = 0.3 + 0.9 * Math.max(0, Math.min(1, (96 - midi) / 50)); // tiefe Töne klingen länger
    var ende = zeit + Math.max(0.12, dauer);
    g.gain.setValueAtTime(0.0001, zeit);
    g.gain.exponentialRampToValueAtTime(laut, zeit + 0.006);
    g.gain.setTargetAtTime(laut * 0.4, zeit + 0.008, 0.09);
    g.gain.setTargetAtTime(0.0001, zeit + 0.12, tau);
    g.gain.setTargetAtTime(0, ende, 0.05);
    o.connect(g); g.connect(ausgang);
    o.start(zeit); o.stop(ende + 0.4);
    aktiv.push({ o: o, g: g, ende: ende + 0.4 });
  }
  // Notenliste (Haltebögen zusammengezogen) für die Wiedergabe
  function spielNoten(st) {
    var flach = [], schl = {};
    st.takte.forEach(function (t) {
      t.noten.forEach(function (n) {
        if (n.pause || n.midi == null) return;
        var x = { t: t.start + n.start, d: n.dauer, midi: n.midi, sys: n.sys, stimme: n.stimme, an: n.bogenAn, aus: n.bogenAus };
        flach.push(x); schl[x.sys + '|' + x.stimme + '|' + x.midi + '|' + Math.round(x.t * 96)] = x;
      });
    });
    var aus = [];
    flach.forEach(function (x) {
      if (x.aus && x.verbraucht) return;
      var d = x.d, y = x, schutz = 0;
      while (y.an && schutz++ < 16) {
        var z = schl[y.sys + '|' + y.stimme + '|' + y.midi + '|' + Math.round((y.t + y.d) * 96)];
        if (!z) break;
        z.verbraucht = true; d += z.d; y = z;
      }
      aus.push({ t: x.t, d: d, midi: x.midi, sys: x.sys });
    });
    return aus.filter(function (x) { return x; }).sort(function (a, b) { return a.t - b.t; });
  }
  function neuerSpieler(st, rueck) {
    var noten = spielNoten(st), aktiv = [], laeuft = false, q0 = 0, t0 = 0, spq = 0.6, i = 0, uhr = 0, bild = 0;
    var sp = { faktor: 1, hand: 'beide' };
    function sekProViertel() { return 60 / (st.tempo * sp.faktor); }
    function planen() {
      var jetzt = ac.currentTime, bis = jetzt + 0.3;
      while (i < noten.length) {
        var n = noten[i], z = t0 + (n.t - q0) * spq;
        if (z > bis) break;
        i++;
        if (z < jetzt - 0.04) continue;
        if ((sp.hand === 'rechts' && n.sys !== 1) || (sp.hand === 'links' && n.sys !== 2)) continue;
        ton(n.midi, Math.max(z, jetzt + 0.005), n.d * spq * 0.96, n.sys === 1 ? 0.26 : 0.13, aktiv);
      }
      if (aktiv.length > 40) aktiv = aktiv.filter(function (v) { return v.ende > jetzt; });
    }
    function schritt() {
      if (!laeuft) return;
      var q = sp.position();
      if (q >= st.ende + 0.15) { sp.stopp(); if (rueck.ende) rueck.ende(); return; }
      if (rueck.zeit) rueck.zeit(Math.max(q, q0));
      bild = requestAnimationFrame(schritt);
    }
    sp.position = function () { return laeuft ? q0 + Math.max(0, ac.currentTime - t0) / spq : q0; };
    sp.laeuft = function () { return laeuft; };
    sp.spielen = function (abQ) {
      if (!audioBereit()) { W.hinweis('Dieser Browser kann keine Töne erzeugen.'); return false; }
      sp.stopp();
      laeuft = true; q0 = Math.max(0, abQ || 0); spq = sekProViertel(); t0 = ac.currentTime + 0.08;
      i = 0; while (i < noten.length && noten[i].t < q0 - 0.001) i++;
      planen(); uhr = setInterval(planen, 40); bild = requestAnimationFrame(schritt);
      return true;
    };
    sp.stopp = function () {
      if (!laeuft) return;
      var q = sp.position();
      laeuft = false; q0 = q;
      clearInterval(uhr); cancelAnimationFrame(bild);
      var jetzt = ac.currentTime;
      aktiv.forEach(function (v) {
        try { v.g.gain.cancelScheduledValues(jetzt); v.g.gain.setTargetAtTime(0, jetzt, 0.03); v.o.stop(jetzt + 0.2); } catch (e) { /* schon zu Ende */ }
      });
      aktiv = [];
    };
    sp.tempo = function (f) { sp.faktor = f; if (laeuft) sp.spielen(sp.position()); };
    return sp;
  }
