/* speicher.js 1.0 – Cloud-Speicher für alle Apps: ein Speicher-Code, kein Konto, ohne Abhängigkeiten (Safari 15+).
   Einbau: EINBAU.md · Server: BACKEND.md. Als erstes Skript im <head> laden (liest #sync=… sofort aus der Adresse).
   Lokal bleibt alles, wie es ist; die Cloud ist die zweite, geräteübergreifende Kopie. */
(function (W) {
  'use strict';
  if (W.Speicher) return;
  var ADR = 'https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher?forceFunctionRegion=eu-central-1';
  var ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', TR = '\u0001', K_CODE = 'speicher-code', K_GER = 'speicher-geraet';
  var TYP = /^(audio\/(mpeg|mp4|aac|wav|x-wav|wave|webm|ogg|flac|x-flac|x-m4a|opus)|image\/(jpeg|png|webp|gif|heic|heif|avif)|video\/(mp4|quicktime|webm)|application\/(pdf|json|zip|gzip|octet-stream)|text\/(plain|csv))$/;
  var O = { app: null, entprellen: 2500, intervall: 45000, spiegel: [], verschluesseln: false, warten: null, abzeichen: false };
  var D = W.document, J = JSON.stringify, LS = null, ST = W.Storage && W.Storage.prototype, ORIG = ST && { set: ST.setItem, get: ST.getItem, rem: ST.removeItem };
  try { LS = W.localStorage; } catch (e) {}
  var code = null, codeFehler = null, geraet = null, fehler = null, netzWeg = false, zuletzt = 0, gestartet = null;
  var Q = {}, DQ = {}, hoerer = {}, laeuft = null, nochmal = false, planT = 0, planErst = 0, wiederT = 0, versuch = 0, ziehen = null, letzter = '';
  var noop = function () {};

  /* ---------- Code: 30 Zeichen, 2 Prüfzeichen (erkennt Tippfehler und Dreher) ---------- */
  function norm(x) {
    var s = String(x || '').toUpperCase().replace(/[\s\-_.‐-―]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
    if (!/^[0-9A-HJKMNP-TV-Z]{30}$/.test(s)) return null;
    for (var c = 0, i = 0; i < 28; i++) c = (c * 32 + ABC.indexOf(s[i])) % 1021;
    return ABC[c >> 5] + ABC[c & 31] === s.slice(28) ? s : null;
  }
  var zeige = function (s) { return s ? s.replace(/(.{5})(?=.)/g, '$1-') : ''; };
  function lsGet(k) { try { return LS ? ORIG.get.call(LS, k) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { if (LS) v == null ? ORIG.rem.call(LS, k) : ORIG.set.call(LS, k, v); } catch (e) {} }
  function merke(c) { code = c; lsSet(K_CODE, c); leg('meta', 'code', c); }
  // #sync=CODE sofort aus der Adresse nehmen (nur Fragment – geht nie an einen Server), Rest des Fragments bleibt
  (function () {
    var h = location.hash; if (h.indexOf('sync=') < 0) return;
    var rest = [], roh = '';
    h.slice(1).split('&').forEach(function (t) { if (t.indexOf('sync=') === 0) roh = t.slice(5); else if (t) rest.push(t); });
    try { history.replaceState(history.state, '', location.pathname + location.search + (rest.length ? '#' + rest.join('&') : '')); } catch (e) {}
    try { roh = decodeURIComponent(roh); } catch (e) {}
    var c = norm(roh);
    if (c) merke(c); else codeFehler = 'Der Code im Link ist unvollständig oder hat einen Tippfehler.';
  })();
  code = code || norm(lsGet(K_CODE));

  /* ---------- IndexedDB (fällt bei Problemen still auf Arbeitsspeicher zurück) ---------- */
  var MEM = { werte: {}, schlange: {}, dateien: {}, meta: {} }, dbP = null;
  function db() {
    return dbP || (dbP = new Promise(function (ok) {
      var aus = false, t = setTimeout(function () { aus = true; ok(null); }, 4000);
      try {
        var r = indexedDB.open('speicher-v1', 1);
        r.onupgradeneeded = function () { for (var s in MEM) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s); };
        r.onsuccess = function () { clearTimeout(t); if (aus) return r.result.close(); r.result.onversionchange = function () { this.close(); dbP = null; }; ok(r.result); };
        r.onerror = function () { clearTimeout(t); ok(null); };
      } catch (e) { clearTimeout(t); ok(null); }
    }));
  }
  function rq(d, s, m, f) {
    return new Promise(function (ok, nein) {
      var t = d.transaction(s, m), r = f(t.objectStore(s));
      t.oncomplete = function () { ok(r && r.result); };
      t.onerror = t.onabort = function () { nein(t.error || new Error('idb')); };
    });
  }
  function op(fi, fm) { return db().then(function (d) { return d ? fi(d) : fm(); }).catch(function () { dbP = Promise.resolve(null); return fm(); }); }
  function hol(s, k) { return op(function (d) { return rq(d, s, 'readonly', function (x) { return x.get(k); }); }, function () { return MEM[s][k]; }); }
  function leg(s, k, v) { return op(function (d) { return rq(d, s, 'readwrite', function (x) { x.put(v, k); }); }, function () { MEM[s][k] = v; }); }
  function weg(s, k, g) { // g gesetzt: nur löschen, wenn der Eintrag noch genau dieser Stand ist
    return op(function (d) {
      return rq(d, s, 'readwrite', function (x) { var r = x.get(k); r.onsuccess = function () { if (r.result && (g == null || r.result.g === g)) x.delete(k); }; });
    }, function () { if (MEM[s][k] && (g == null || MEM[s][k].g === g)) delete MEM[s][k]; });
  }
  function alle(s, p) {
    return op(function (d) {
      return new Promise(function (ok, nein) {
        var a = [], t = d.transaction(s), c = t.objectStore(s).openCursor(IDBKeyRange.bound(p, p + '￿'));
        c.onsuccess = function () { var z = c.result; if (z) { a.push(z.value); z.continue(); } };
        t.oncomplete = function () { ok(a); }; t.onerror = t.onabort = function () { nein(t.error); };
      });
    }, function () { return Object.keys(MEM[s]).filter(function (k) { return k.indexOf(p) === 0; }).map(function (k) { return MEM[s][k]; }); });
  }
  var schl = function (n) { return O.app + TR + n; };
  function kette(a, f) { return a.reduce(function (p, x) { return p.then(function () { return f(x); }); }, Promise.resolve()); }

  /* ---------- Netz: text/plain = kein CORS-Vorabruf (schneller), keepalive beim Verlassen ---------- */
  function F(j) { var e = new Error(j.text || 'Speichern fehlgeschlagen.'); e.fehler = j.fehler || 'server'; e.status = j.status || 0; e.warte = j.warte_s; e.eintrag = j.name; return e; }
  var ohneCode = function () { return F({ fehler: 'kein_code', text: 'Noch kein Speicher-Code auf diesem Gerät.' }); };
  var nochmalOk = function (e) { return e.fehler === 'netz' || e.status === 429 || (e.status >= 500 && e.fehler !== 'projekt_voll'); };
  function rufe(b, keep) {
    var c = W.AbortController && new AbortController(), t = c && setTimeout(function () { c.abort(); }, keep ? 10000 : 30000);
    return fetch(ADR, { method: 'POST', headers: { 'content-type': 'text/plain;charset=UTF-8' }, body: typeof b === 'string' ? b : J(b),
      keepalive: !!keep, credentials: 'omit', cache: 'no-store', signal: c && c.signal })
      .then(function (r) {
        return r.json().catch(function () { return { fehler: 'server', text: 'Der Speicher hat unlesbar geantwortet (' + r.status + ').' }; })
          .then(function (j) { clearTimeout(t); netzWeg = false; if (!j.ok) { j.status = r.status; throw F(j); } return j; });
      }, function () { clearTimeout(t); netzWeg = true; throw F({ fehler: 'netz', text: 'Keine Verbindung zum Speicher – wird nachgeholt.' }); });
  }

  /* ---------- Verschlüsselung im Browser (optional): Schlüssel aus dem Code, der Server sieht nur Zeichensalat ---------- */
  var KEY = {}, te = function (s) { return new TextEncoder().encode(s); };
  function schluessel(c) {
    return KEY[c] || (KEY[c] = crypto.subtle.importKey('raw', te(c), 'HKDF', false, ['deriveKey']).then(function (k) {
      return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: te('speicher-v1'), info: te('wert:' + O.app) }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    }));
  }
  function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function zu(t, c) { // JSON-Text -> Text für den Server
    if (!O.verschluesseln) return Promise.resolve(t);
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return schluessel(c).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, te(t)); })
      .then(function (x) { return J({ $sv: 1, iv: b64(iv), d: b64(new Uint8Array(x)) }); });
  }
  function aus(w, c) { // Wert vom Server -> JSON-Text
    if (!w || w.$sv !== 1) return Promise.resolve(J(w));
    return schluessel(c).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(w.iv) }, k, unb64(w.d)); })
      .then(function (x) { return new TextDecoder().decode(x); });
  }

  /* ---------- Ereignisse und Status ---------- */
  function an(typ, f) { (hoerer[typ] = hoerer[typ] || []).push(f); return function () { hoerer[typ] = hoerer[typ].filter(function (x) { return x !== f; }); }; }
  function sende(typ, d) {
    (hoerer[typ] || []).slice().forEach(function (f) { try { f(d); } catch (e) { setTimeout(function () { throw e; }); } });
    try { W.dispatchEvent(new CustomEvent('speicher-' + typ, { detail: d })); } catch (e) {}
  }
  var TEXT = { 'kein-code': 'kein Code', fehler: 'nicht gesichert', offline: 'offline – wird nachgeholt', sichert: 'wird gesichert', gesichert: 'gesichert' };
  function status() {
    var offen = Object.keys(Q).length + Object.keys(DQ).length, hart = fehler && !nochmalOk(fehler);
    var z = !code ? 'kein-code' : hart ? 'fehler' : offen ? (netzWeg || navigator.onLine === false ? 'offline' : 'sichert') : zuletzt ? 'gesichert' : netzWeg ? 'offline' : 'sichert';
    return { zustand: z, text: TEXT[z], offen: offen, zuletzt: zuletzt || null, fehler: fehler ? fehler.message : codeFehler, code: !!code, app: O.app };
  }
  function setze() { var s = status(), k = J(s); if (k !== letzter) { letzter = k; sende('status', s); } }

  /* ---------- Schreiben: lokal sofort in die Warteschlange, Cloud entprellt ---------- */
  var reihe = Promise.resolve();
  function inReihe(f) { var p = reihe.then(f); reihe = p.catch(noop); return p; }
  function bereitOk() { if (!O.app) throw new Error('Erst Speicher.start({ app: … }) aufrufen.'); }
  function pruefeName(n) { if (typeof n !== 'string' || !n || n.length > 200) throw new Error('Name muss 1–200 Zeichen haben.'); }
  function stelle(name, t, g0) { // t = JSON-Text oder undefined (= löschen)
    var k = schl(name);
    return hol('werte', k).then(function (alt) {
      var q = Q[name], g = g0 || Math.max(Date.now(), (alt ? alt.g : 0) + 1, (q ? q.g : 0) + 1); // nie älter als Bekanntes (Uhr-Versatz)
      var it = { app: O.app, name: name, t: t, g: g, c: code, weg: t === undefined ? 1 : 0 };
      Q[name] = it;
      return leg('schlange', k, it).then(function () { return leg('werte', k, { t: t, g: g, d: it.weg }); }).then(function () {
        try { BC && BC.postMessage({ app: O.app, name: name }); } catch (e) {}
        return { name: name, geaendert: g };
      });
    });
  }
  function speichere(name, wert, o) {
    try { bereitOk(); pruefeName(name); } catch (e) { return Promise.reject(e); }
    if (wert === undefined) return loesche(name);
    var t = J(wert);
    if (t === undefined) return Promise.reject(new Error('Dieser Wert lässt sich nicht speichern.'));
    var n = t.length * 3 < 2e6 ? 0 : te(t).length * (O.verschluesseln ? 1.34 : 1);
    if (n > 1999000) return Promise.reject(F({ fehler: 'eintrag_zu_gross', text: '„' + name + '“ ist zu groß für die Cloud (höchstens 2 MB je Eintrag). Auf dem Gerät bleibt es.' }));
    return inReihe(function () { return stelle(name, t); }).then(function (r) { plane(o && o.sofort ? 0 : O.entprellen); setze(); return r; });
  }
  function loesche(name) {
    try { bereitOk(); pruefeName(name); } catch (e) { return Promise.reject(e); }
    return inReihe(function () { return stelle(name); }).then(function (r) { plane(O.entprellen); setze(); return r; });
  }
  function plane(ms) {
    var j = Date.now(); planErst = planErst || j; clearTimeout(planT);
    planT = setTimeout(function () { senden(); }, Math.max(0, Math.min(ms, planErst + 10000 - j))); // spätestens 10 s nach der ersten Änderung
  }
  function sicherKopie(name, t) { // verlierenden Stand nie wegwerfen: ~alt/<gerät>/<name>
    if (t === undefined) return Promise.resolve();
    return inReihe(function () { return stelle(('~alt/' + geraet + '/' + name).slice(0, 200), t); });
  }
  function senden(keep) {
    clearTimeout(planT); planErst = 0; clearTimeout(wiederT);
    if (!O.app || !code) { setze(); return Promise.resolve(); }
    if (laeuft && !keep) { nochmal = true; return laeuft; }
    var items = Object.keys(Q).map(function (n) { return Q[n]; }), gruppen = {};
    items.forEach(function (it) { var c = it.c || code; (gruppen[c] = gruppen[c] || []).push(it); });
    var p = kette(Object.keys(gruppen), function (c) {
      var g = gruppen[c], dels = {}, sch = g.filter(function (it) { if (it.weg) (dels[it.g] = dels[it.g] || []).push(it); return !it.weg; });
      return Promise.all(sch.map(function (it) { return zu(it.t, c).then(function (t) { return '{"name":' + J(it.name) + ',"geaendert":' + it.g + ',"wert":' + t + '}'; }); }))
        .then(function (texte) {
          var teile = [], akt = [], n = 0;
          texte.forEach(function (t, i) { if (akt.length && (akt.length >= 500 || n + t.length > 6e6)) { teile.push(akt); akt = []; n = 0; } akt.push(i); n += t.length; });
          if (akt.length) teile.push(akt);
          return kette(teile, function (ix) {
            var body = '{"aktion":"schreiben","code":' + J(c) + ',"app":' + J(O.app) + ',"geraet":' + J(geraet) + ',"eintraege":[' + ix.map(function (i) { return texte[i]; }).join(',') + ']}';
            return rufe(body, keep && body.length < 60000).then(function (r) { return antwort(r, ix.map(function (i) { return sch[i]; }), c); });
          });
        })
        .then(function () {
          return kette(Object.keys(dels), function (gz) {
            var alleIts = dels[gz], teile = [];
            for (var i = 0; i < alleIts.length; i += 500) teile.push(alleIts.slice(i, i + 500));
            return kette(teile, function (its) {
              return rufe({ aktion: 'loeschen', code: c, app: O.app, namen: its.map(function (x) { return x.name; }), geaendert: +gz, geraet: geraet }, keep)
                .then(function () { return kette(its, fertig); });
            });
          });
        });
    }).then(function () { return dateienSenden(); })
      .then(function () { versuch = 0; fehler = null; zuletzt = Date.now(); }, function (e) {
        if (e.eintrag && Q[e.eintrag]) { sende('fehler', { name: e.eintrag, text: e.message }); return fertig(Q[e.eintrag]).then(function () { nochmal = true; }); }
        fehler = e;
        var ms = nochmalOk(e) ? (e.warte ? e.warte * 1000 : Math.min(300000, 2000 * Math.pow(2, versuch++)) * (0.8 + Math.random() * 0.4))
          : (e.fehler === 'voll' || e.fehler === 'projekt_voll') ? 600000 : 0;
        if (ms) wiederT = setTimeout(senden, ms);
        if (e.fehler !== 'netz') sende('fehler', { text: e.message, fehler: e.fehler });
      })
      .then(function () { if (p === laeuft) laeuft = null; setze(); if (nochmal) { nochmal = false; plane(0); } });
    if (!keep || !laeuft) laeuft = p;
    setze();
    return p;
  }
  function fertig(it) { if (Q[it.name] && Q[it.name].g === it.g) delete Q[it.name]; return weg('schlange', schl(it.name), it.g); }
  function antwort(r, its, c) {
    var je = {}; its.forEach(function (it) { je[it.name] = it; });
    var neuer = [];
    return kette(r.gespeichert || [], function (n) { return je[n] && fertig(je[n]); }).then(function () {
      return kette(r.abgelehnt || [], function (a) {
        var it = je[a.name]; if (!it) return;
        if (Date.parse(a.geaendert) === it.g) return fertig(it); // war schon unser Stand (z. B. Wiederholung)
        neuer.push(a.name);
      });
    }).then(function () { if (neuer.length) return lies(c, neuer).then(function (es) { return kette(es, uebernimm); }); });
  }

  /* ---------- Lesen und Abgleich ---------- */
  function lies(c, namen, seit) { // alle Seiten einer Antwort (mehr/ab)
    var es = [], weiter = null;
    function runde(ab) {
      var b = { aktion: 'lesen', code: c, app: O.app }; if (namen) b.namen = namen; if (seit) b.seit = seit; if (ab) b.ab = ab;
      return rufe(b).then(function (r) { weiter = weiter || r.weiter_seit; es = es.concat(r.eintraege); if (r.mehr) return runde(r.ab); });
    }
    return runde().then(function () { es.weiter = weiter; return es; });
  }
  function uebernimm(e) {
    var k = schl(e.name), g = Date.parse(e.geaendert), q = Q[e.name];
    return hol('werte', k).then(function (alt) {
      if (q && q.g >= g) return; // eigener, neuerer Stand wartet aufs Senden
      if (!q && alt && alt.g >= g) return; // schon bekannt
      return (e.geloescht ? Promise.resolve(undefined) : aus(e.wert, code)).then(function (t) {
        return leg('werte', k, { t: t, g: g, d: e.geloescht ? 1 : 0 }).then(function () {
          if (q) return fertig(q).then(function () { return sicherKopie(e.name, q.t); });
        }).then(function () {
          if (e.name.charAt(0) === '~') return;
          var w = t === undefined ? undefined : JSON.parse(t);
          if (spiegelt(e.name)) {
            var s = w === undefined ? null : typeof w === 'string' ? w : J(w), jetzt = lsGet(e.name);
            if (s === jetzt) return;
            lsSet(e.name, s);
          }
          var d = { name: e.name, wert: w, geaendert: g, geraet: e.geraet, geloescht: !!e.geloescht };
          if (q) { d.konflikt = true; d.lokal = q.t === undefined ? undefined : JSON.parse(q.t); }
          sende('aenderung', d); if (q) sende('konflikt', d);
        });
      });
    }).catch(function () { sende('fehler', { name: e.name, text: '„' + e.name + '“ ließ sich nicht lesen.' }); });
  }
  function abgleich() {
    if (!O.app || !code) return Promise.resolve();
    if (ziehen) return ziehen;
    var c = code, mk = 'seit' + TR + O.app + TR + c.slice(0, 6);
    return (ziehen = hol('meta', mk).then(function (seit) {
      return lies(c, null, seit).then(function (es) {
        return kette(es, uebernimm).then(function () { zuletzt = Date.now(); if (fehler && nochmalOk(fehler)) fehler = null; return leg('meta', mk, es.weiter); });
      });
    }).catch(function (e) { if (e.fehler !== 'netz') { fehler = e; sende('fehler', { text: e.message, fehler: e.fehler }); } })
      .then(function () { ziehen = null; setze(); }));
  }
  function lade(name, o) {
    try { bereitOk(); } catch (e) { return Promise.reject(e); }
    var lokal = function () { var q = Q[name]; return q ? q : hol('werte', schl(name)); };
    var p = !code || (o && o.lokal) ? Promise.resolve() : Promise.race([
      lies(code, [name]).then(function (es) { return kette(es, uebernimm); }, function (e) { if (e.fehler !== 'netz') fehler = e; setze(); }),
      new Promise(function (ok) { setTimeout(ok, o && o.warten != null ? o.warten : 2500); }) // langsames Netz: nicht hängen, lokale Kopie nehmen
    ]);
    return p.then(lokal).then(function (z) { return z && z.t !== undefined ? JSON.parse(z.t) : undefined; });
  }
  function ladeAlle() {
    return abgleich().then(function () {
      return op(function (d) {
        return new Promise(function (ok) {
          var a = {}, t = d.transaction('werte'), c = t.objectStore('werte').openCursor(IDBKeyRange.bound(schl(''), schl('￿')));
          c.onsuccess = function () { var z = c.result; if (z) { a[z.key.slice(O.app.length + 1)] = z.value; z.continue(); } };
          t.oncomplete = t.onerror = function () { ok(a); };
        });
      }, function () { var a = {}; for (var k in MEM.werte) if (k.indexOf(schl('')) === 0) a[k.slice(O.app.length + 1)] = MEM.werte[k]; return a; });
    }).then(function (a) {
      var r = {}; for (var n in Q) a[n] = Q[n];
      for (n in a) if (n.charAt(0) !== '~' && a[n].t !== undefined) r[n] = JSON.parse(a[n].t);
      return r;
    });
  }
  function loescheAlle(o) {
    try { bereitOk(); } catch (e) { return Promise.reject(e); }
    return ladeAlle().then(function (a) { return kette(Object.keys(a), function (n) { return inReihe(function () { return stelle(n); }); }); })
      .then(function () { return code && rufe({ aktion: 'loeschen', code: code, app: O.app, alle: true, dateien: !!(o && o.dateien) || undefined, geraet: geraet }).catch(noop); })
      .then(function () { return senden(); });
  }

  /* ---------- Dateien (Audio, Bilder …): direkt in den Datei-Speicher, offline in der Warteschlange ---------- */
  var DNAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}(\/[A-Za-z0-9][A-Za-z0-9._-]{0,99}){0,4}$/;
  function dateiSenden(it) {
    var c = it.c || code;
    if (!c) return Promise.reject(F({ fehler: 'netz', text: 'Noch kein Speicher-Code – die Datei wartet auf dem Gerät.' }));
    return rufe({ aktion: 'datei_hochladen', code: c, app: it.app, name: it.name, groesse: it.blob.size, typ: it.typ, geraet: geraet })
      .then(function (r) { return fetch(r.url, { method: 'PUT', headers: r.kopf, body: it.blob, credentials: 'omit' }); })
      .then(function (x) {
        if (!x.ok) throw F({ fehler: x.status >= 500 ? 'server' : 'datei', status: x.status, text: 'Hochladen von „' + it.name + '“ fehlgeschlagen (' + x.status + ').' });
        if (DQ[it.name] && DQ[it.name].g === it.g) delete DQ[it.name];
        return weg('dateien', schl(it.name), it.g);
      }, function (e) { throw e.fehler ? e : F({ fehler: 'netz', text: 'Keine Verbindung – die Datei wird nachgeholt.' }); });
  }
  function dateienSenden() {
    return kette(Object.keys(DQ), function (n) {
      var it = DQ[n]; if (!it) return;
      return dateiSenden(it).catch(function (e) { // nicht behebbar (Name/Typ): diese Datei melden, die anderen weiter senden
        if (nochmalOk(e) || e.fehler === 'voll' || e.fehler === 'projekt_voll') throw e;
        if (DQ[n] === it) delete DQ[n]; weg('dateien', schl(n), it.g); sende('fehler', { name: n, text: e.message, fehler: e.fehler });
      });
    });
  }
  var datei = {
    hoch: function (name, blob, o) {
      try { bereitOk(); if (!DNAME.test(name) || name.indexOf('..') >= 0) throw new Error('Dateiname: A–Z, a–z, 0–9, Punkt, Strich, Unterstrich; Ordner mit /.'); } catch (e) { return Promise.reject(e); }
      if (blob.size > 52428800) return Promise.reject(F({ fehler: 'datei_zu_gross', text: '„' + name + '“ ist zu groß für die Cloud (höchstens 50 MB je Datei).' }));
      var typ = ((o && o.typ) || blob.type || '').split(';')[0].trim().toLowerCase();
      var it = { app: O.app, name: name, blob: blob, typ: TYP.test(typ) ? typ : 'application/octet-stream', g: Date.now(), c: code };
      DQ[name] = it; setze();
      return leg('dateien', schl(name), it).then(function () { return dateiSenden(it); })
        .then(function () { zuletzt = Date.now(); setze(); return { name: name, groesse: blob.size, typ: it.typ, gesichert: true }; }, function (e) {
          setze(); if (!nochmalOk(e)) { delete DQ[name]; weg('dateien', schl(name), it.g); throw e; }
          clearTimeout(wiederT); wiederT = setTimeout(senden, 15000); return { name: name, groesse: blob.size, typ: it.typ, gesichert: false, wartet: true };
        });
    },
    hole: function (name) {
      if (DQ[name]) return Promise.resolve(DQ[name].blob); // noch nicht hochgeladen: die Kopie auf dem Gerät
      if (!code) return Promise.reject(ohneCode());
      return rufe({ aktion: 'datei_holen', code: code, app: O.app, name: name }).then(function (r) { return fetch(r.url, { credentials: 'omit' }); })
        .then(function (x) { if (!x.ok) throw F({ fehler: 'netz', text: 'Datei ließ sich nicht laden (' + x.status + ').' }); return x.blob(); })
        .catch(function (e) { if (e.fehler === 'netz' && /nachgeholt/.test(e.message)) e.message = 'Keine Verbindung – „' + name + '“ lässt sich gerade nicht aus der Cloud laden.'; throw e; });
    },
    liste: function () { return code ? rufe({ aktion: 'liste', code: code, app: O.app }).then(function (r) { return r.dateien; }) : Promise.reject(ohneCode()); },
    loesche: function (name) { delete DQ[name]; weg('dateien', schl(name)); setze(); return code ? rufe({ aktion: 'loeschen', code: code, app: O.app, dateien: [name], geraet: geraet }) : Promise.resolve({ ok: true, dateien_geloescht: [] }); }
  };

  /* ---------- Spiegel: localStorage-Schlüssel der App laufen automatisch mit (Wert = derselbe Text) ---------- */
  function spiegelt(k) { return O.spiegel.some(function (m) { return m.slice(-1) === '*' ? k.indexOf(m.slice(0, -1)) === 0 : k === m; }); }
  function haken() {
    if (!ST || !LS || ST.setItem !== ORIG.set) return;
    ST.setItem = function (k, v) {
      var f = null; try { ORIG.set.call(this, k, v); } catch (e) { f = e; } // Gerät voll? Die Cloud bekommt es trotzdem.
      if (this === LS && spiegelt(k = String(k))) speichere(k, String(v)).catch(function (e) { sende('fehler', { name: k, text: e.message, fehler: e.fehler }); });
      if (f) throw f;
    };
    ST.removeItem = function (k) { var war = this === LS && spiegelt(k = String(k)) && ORIG.get.call(this, k) !== null; ORIG.rem.call(this, k); if (war) loesche(k).catch(noop); };
  }

  /* ---------- Einmalige Übernahme vorhandener Daten: nur hoch, was in der Cloud fehlt oder älter ist ---------- */
  function seg(s) { s = 'x' + String(s).replace(/[^A-Za-z0-9-]/g, function (c) { return '_' + c.charCodeAt(0).toString(16); }); return s.length > 100 ? s.slice(0, 90) + '_' + hash(s) : s; }
  function hash(s) { for (var h = 5381, i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function roh(v, pfad, dat) { // IndexedDB-Inhalt -> JSON; Binäres wird eigene Datei
    if ((W.Blob && v instanceof Blob) || v instanceof ArrayBuffer || ArrayBuffer.isView(v)) {
      if (!DNAME.test(pfad)) pfad = 'idb/lang/' + hash(pfad) + hash(pfad + '#');
      var b = v instanceof Blob ? v : new Blob([v]); dat.push({ name: pfad, blob: b }); return { $datei: pfad, typ: b.type, groesse: b.size };
    }
    if (v instanceof Date) return { $datum: isNaN(v) ? null : v.toISOString() };
    if (v instanceof Map || v instanceof Set) return { $liste: roh(Array.from(v), pfad, dat), art: v instanceof Map ? 'Map' : 'Set' };
    if (Array.isArray(v)) return v.map(function (x, i) { return roh(x, pfad + '-' + i, dat); });
    if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { o[k] = roh(v[k], pfad + '-' + seg(k).slice(1), dat); }); return o; }
    return v;
  }
  function idbLesen(s, lokal, erg) {
    return new Promise(function (ok) {
      var r; try { r = indexedDB.open(s.db); } catch (e) { return ok(); }
      r.onupgradeneeded = function () { r.transaction.abort(); }; // gibt es nicht: nichts anlegen
      r.onerror = r.onblocked = function () { ok(); };
      r.onsuccess = function () {
        var d = r.result;
        if (!d.objectStoreNames.contains(s.store)) { d.close(); erg.uebersprungen.push(s.db + '/' + s.store); return ok(); }
        var t = d.transaction(s.store), c = t.objectStore(s.store).openCursor();
        c.onsuccess = function () {
          var z = c.result; if (!z) return;
          var key = typeof z.key === 'string' && z.key.charAt(0) !== '#' ? z.key : '#' + J(z.key), name = 'idb:' + s.db + '/' + s.store + '/' + key, dat = [];
          var w = roh(z.value, 'idb/' + seg(s.db) + '/' + seg(s.store) + '/' + seg(key), dat);
          if (name.length > 200) erg.uebersprungen.push(name.slice(0, 60) + '…'); else lokal.push({ name: name, t: J(w), dateien: dat });
          z.continue();
        };
        t.oncomplete = t.onerror = t.onabort = function () { d.close(); ok(); };
      };
    });
  }
  function uebernehmeLokal(q, o) {
    try { bereitOk(); } catch (e) { return Promise.reject(e); }
    q = q || {}; o = o || {};
    if (!code) return Promise.resolve({ ohneCode: true });
    var c = code, mk = 'uebernahme' + TR + O.app + TR + c.slice(0, 6) + TR + hash(J([q.localStorage || [], q.indexedDB || []])), erg = { hochgeladen: 0, gleich: 0, behalten: 0, dateien: 0, uebersprungen: [] };
    return hol('meta', mk).then(function (schon) {
      if (schon && !o.nochmal) return { schon: schon };
      var lokal = [], muster = q.localStorage || [];
      if (LS && muster.length) for (var i = 0; i < LS.length; i++) {
        var k = LS.key(i);
        if (k && muster.some(function (m) { return m.slice(-1) === '*' ? k.indexOf(m.slice(0, -1)) === 0 : k === m; })) lokal.push({ name: k, t: J(lsGet(k)), dateien: [] });
      }
      return kette(q.indexedDB || [], function (s) { return idbLesen(s, lokal, erg); }).then(function () {
        if (!lokal.length) return;
        return rufe({ aktion: 'liste', code: c, app: O.app }).then(function (li) {
          var wolke = {}, da = {}, pruef = [], hoch = [];
          li.eintraege.forEach(function (e) { wolke[e.name] = e; }); li.dateien.forEach(function (d) { da[d.name] = 1; });
          lokal.forEach(function (x) {
            var w = wolke[x.name], tl = 0;
            try { tl = o.zeitVon ? +o.zeitVon(x.name, JSON.parse(x.t)) || 0 : 0; } catch (e) {}
            if (!w || (tl && tl > Date.parse(w.geaendert))) hoch.push([x, tl]); else pruef.push(x);
            x.dateien.forEach(function (d) { if (!da[d.name]) { erg.dateien++; DQ[d.name] = { app: O.app, name: d.name, blob: d.blob, typ: TYP.test(d.blob.type) ? d.blob.type : 'application/octet-stream', g: Date.now(), c: c }; leg('dateien', schl(d.name), DQ[d.name]); } });
          });
          var namen = pruef.map(function (x) { return x.name; }), teile = [];
          while (namen.length) teile.push(namen.splice(0, 1000));
          return kette(teile, function (t) { return lies(c, t).then(function (es) { return kette(es, function (e) { return (e.geloescht ? Promise.resolve(undefined) : aus(e.wert, c)).then(function (t2) { if (wolke[e.name]) wolke[e.name].t = t2; }); }); }); })
            .then(function () {
              return kette(pruef, function (x) {
                var w = wolke[x.name];
                if (w.t === x.t) { erg.gleich++; return; }
                erg.behalten++; // Cloud bleibt, die Gerät-Fassung kommt daneben – nichts geht verloren
                sende('konflikt', { name: x.name, wert: w.t === undefined ? undefined : JSON.parse(w.t), lokal: JSON.parse(x.t), uebernahme: true });
                return sicherKopie(x.name, x.t);
              });
            })
            .then(function () { return kette(hoch, function (h) { erg.hochgeladen++; return inReihe(function () { return stelle(h[0].name, h[0].t, h[1] || 0); }); }); });
        });
      }).then(function () { return leg('meta', mk, Date.now()); }).then(function () { return senden(); }).then(function () { erg.wartet = status().offen; return erg; });
    });
  }

  function zurueck(v) { // Gegenstück zu roh(): Datum, Map/Set und Dateien wiederherstellen
    if (Array.isArray(v)) return Promise.all(v.map(zurueck));
    if (!v || typeof v !== 'object') return Promise.resolve(v);
    var ks = Object.keys(v);
    if (typeof v.$datei === 'string') return datei.hole(v.$datei);
    if (ks.length === 1 && '$datum' in v) return Promise.resolve(new Date(v.$datum == null ? NaN : v.$datum));
    if (v.$liste && (v.art === 'Map' || v.art === 'Set') && ks.length === 2) return zurueck(v.$liste).then(function (a) { return v.art === 'Map' ? new Map(a) : new Set(a); });
    return Promise.all(ks.map(function (k) { return zurueck(v[k]); })).then(function (w) { var o = {}; ks.forEach(function (k, i) { o[k] = w[i]; }); return o; });
  }
  function idbAusCloud(s) { // -> [{ schluessel, wert }] aus einer früheren Übernahme dieses Stores; die App schreibt sie selbst in ihre DB
    var vor = 'idb:' + s.db + '/' + s.store + '/';
    return ladeAlle().then(function (a) {
      return Promise.all(Object.keys(a).filter(function (n) { return n.indexOf(vor) === 0; }).sort().map(function (n) {
        var k = n.slice(vor.length);
        return zurueck(a[n]).then(function (w) { return { schluessel: k.charAt(0) === '#' ? JSON.parse(k.slice(1)) : k, wert: w }; });
      }));
    });
  }

  /* ---------- Kleines Status-Abzeichen (gezeichnet, eigener Stil im Shadow DOM) ---------- */
  var GL = { gesichert: '<path d="M9.2 13.8l2 2 3.8-3.9"/>', sichert: '<path class="puls" d="M12 16.6v-5M9.8 13.6 12 11.4l2.2 2.2"/>', offline: '<path d="M4 4.5l16 15"/>',
    'kein-code': '<path d="M10.4 12.4a1.7 1.7 0 1 1 2.3 1.6c-.5.2-.7.5-.7 1M12 17.2h0"/>', fehler: '<path d="M12 11v3.2M12 17h0"/>' };
  var FARBE = { gesichert: '#8ff0b4', sichert: '#a9cdff', offline: '#ffd37e', 'kein-code': '#d3cee2', fehler: '#ffa3a3' };
  var CSS = ':host{all:initial}*{box-sizing:border-box}.b{font:600 15px/1.25 -apple-system,system-ui,sans-serif;color:#fff;z-index:2147483000}'
    + '.fest{position:fixed}.unten-links{left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom))}.unten-rechts{right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom))}'
    + '.oben-rechts{right:max(10px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top))}.oben-links{left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top))}'
    + 'button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.k{display:flex;align-items:center;gap:7px;min-height:44px;min-width:44px;padding:0 13px 0 10px;border:0;border-radius:22px;background:rgba(26,23,38,.86);box-shadow:0 2px 12px rgba(0,0,0,.28);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:transform .12s}'
    + '.k:active{transform:scale(.94)}.fest .k.zu{padding:0;justify-content:center}svg{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
    + '.t{white-space:nowrap;transition:opacity .25s,transform .25s}.t.weg{opacity:0;transform:translateX(-6px)}.puls{animation:p 1.1s ease-in-out infinite alternate}@keyframes p{to{opacity:.25}}'
    + '.h{position:fixed;inset:0;background:rgba(10,8,20,.35)}.p{position:fixed;left:10px;right:10px;bottom:max(10px,env(safe-area-inset-bottom));max-width:380px;margin:0 auto;padding:16px;border-radius:20px;background:#1f1b2e;color:#f3f0fb;box-shadow:0 10px 40px rgba(0,0,0,.4);animation:r .2s ease-out}'
    + '@keyframes r{from{opacity:0;transform:translateY(16px)}}.p h3{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:17px}.p p{margin:6px 0;font-weight:400;color:#cfc9de;overflow-wrap:anywhere}'
    + 'input{width:100%;min-height:48px;margin:8px 0 4px;padding:0 12px;border-radius:12px;border:1px solid #4a4363;background:#13101d;color:#fff;font:600 17px ui-monospace,Menlo,monospace;letter-spacing:.04em}'
    + '.r{display:flex;gap:8px;margin-top:10px}.r button{flex:1;min-height:48px;border-radius:14px;border:0;background:#3a3354}.r .a{background:#7c5cf0}small{display:block;color:#a9a3bb;font-weight:400}'
    + '@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}';
  function abzeichen(o) {
    o = o || {};
    var host = D.createElement('div'), sr = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host, fest = !o.ziel, still = 0;
    sr.innerHTML = '<style>' + CSS + '</style><div class="b' + (fest ? ' fest ' + (o.ort || 'unten-links') : '') + '"><button class="k" type="button"><svg viewBox="0 0 24 24" aria-hidden="true">'
      + '<path d="M7.4 19h9.8a4.4 4.4 0 0 0 .7-8.75A6 6 0 0 0 6.4 9.3 4.9 4.9 0 0 0 7.4 19z"/><g></g></svg><span class="t"></span></button></div>';
    var b = sr.querySelector('.b'), k = sr.querySelector('.k'), g = sr.querySelector('g'), t = sr.querySelector('.t'), p = null;
    function zeichne(s) {
      k.style.color = FARBE[s.zustand]; g.innerHTML = GL[s.zustand]; t.textContent = s.text; t.style.color = '#fff';
      k.setAttribute('aria-label', 'Cloud-Speicher: ' + s.text);
      if (fest) { k.classList.remove('zu'); t.hidden = false; t.classList.remove('weg'); clearTimeout(still); still = setTimeout(function () { t.classList.add('weg'); setTimeout(function () { t.hidden = true; k.classList.add('zu'); }, 250); }, 5000); }
      if (p) fuelle(s);
    }
    function fuelle(s) {
      var z = s.zuletzt ? new Date(s.zuletzt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : '';
      var d = s.zustand === 'kein-code' ? 'Ohne Code bleibt alles nur auf diesem Gerät.' : s.zustand === 'fehler' ? s.fehler : s.offen ? s.offen + ' Änderung' + (s.offen > 1 ? 'en warten' : ' wartet') + ' aufs Senden.' : z ? 'Zuletzt abgeglichen um ' + z + ' Uhr.' : '';
      p.querySelector('h3 span').textContent = 'Cloud-Speicher · ' + s.text;
      p.querySelector('.d').textContent = d + (s.code && s.zustand !== 'fehler' ? ' Eine Kopie bleibt auf dem Gerät.' : '');
      p.querySelector('form').hidden = s.code; p.querySelector('.j').hidden = !s.code;
    }
    function zu() { if (p) { p.remove(); p = null; } }
    k.addEventListener('click', function () {
      if (p) return zu();
      p = D.createElement('div');
      p.innerHTML = '<div class="h"></div><div class="p" role="dialog" aria-label="Cloud-Speicher"><h3>' + k.querySelector('svg').outerHTML + '<span></span></h3><p class="d"></p>'
        + '<form hidden><input name="c" placeholder="XXXXX-XXXXX-…" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" aria-label="Speicher-Code">'
        + '<small>Den Code findest du in der Übersicht unter „Speicher“.</small><div class="r"><button class="a" type="submit">Verbinden</button></div></form>'
        + '<div class="r"><button class="j a" type="button">Jetzt sichern</button><button class="x" type="button">Schließen</button></div></div>';
      b.appendChild(p); fuelle(status());
      p.querySelector('.h').onclick = p.querySelector('.x').onclick = zu;
      p.querySelector('.j').onclick = function () { senden(); abgleich(); };
      p.querySelector('form').onsubmit = function (e) {
        e.preventDefault(); var f = p.querySelector('.d');
        setzeCode(this.c.value).then(function () { fuelle(status()); }, function (x) { f.textContent = x.message; });
      };
    });
    (o.ziel || D.body || D.documentElement).appendChild(host);
    zeichne(status()); an('status', zeichne);
    return host;
  }

  /* ---------- Code verwalten (auch ohne start, z. B. in der Übersicht) ---------- */
  function setzeCode(x) {
    var c = norm(x);
    if (!c) return Promise.reject(F({ fehler: 'code_form', text: 'Der Code ist unvollständig oder hat einen Tippfehler.' }));
    return rufe({ aktion: 'pruefen', code: c }).then(function (r) {
      merke(c); fehler = null; codeFehler = null; setze(); neuVerbunden(); return r;
    });
  }
  function neuVerbunden() { if (gestartet && O.app) (O.spiegel.length ? uebernehmeLokal({ localStorage: O.spiegel }).catch(noop) : Promise.resolve()).then(abgleich).then(function () { return senden(); }); }
  function neuerCode() { return rufe({ aktion: 'neuer_code' }).then(function (r) { merke(norm(r.code)); setze(); neuVerbunden(); return { code: r.code, hinweis: r.hinweis }; }); }
  function vergiss() { code = null; lsSet(K_CODE, null); leg('meta', 'code', null); setze(); }
  function link(url) { if (!code) return url; return url + (url.indexOf('#') < 0 ? '#' : '&') + 'sync=' + code; }
  function codeLaden() {
    return code ? (leg('meta', 'code', code), Promise.resolve()) : hol('meta', 'code').then(function (c) { c = norm(c); if (c) { code = c; lsSet(K_CODE, c); } });
  }

  /* ---------- Start ---------- */
  var BC = null;
  function start(o) {
    for (var x in o || {}) O[x] = o[x];
    if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(O.app || '')) return Promise.reject(new Error('Speicher.start: app-Name fehlt (a–z, 0–9, Bindestrich).'));
    if (gestartet) return gestartet;
    geraet = lsGet(K_GER);
    if (!geraet) {
      var u = navigator.userAgent;
      geraet = (/iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Mac/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Win/.test(u) ? 'Windows' : 'Gerät') + '-' + Math.random().toString(36).slice(2, 8);
      lsSet(K_GER, geraet);
    }
    if (O.spiegel.length) haken();
    try { BC = new BroadcastChannel('speicher-v1'); BC.onmessage = function (m) {
      var d = m.data; if (!d || d.app !== O.app) return;
      hol('werte', schl(d.name)).then(function (z) { if (z && d.name.charAt(0) !== '~') sende('aenderung', { name: d.name, wert: z.t === undefined ? undefined : JSON.parse(z.t), geaendert: z.g, geloescht: !!z.d, andererTab: true }); });
    }; } catch (e) {}
    addEventListener('pagehide', function () { senden(true); });
    D.addEventListener('visibilitychange', function () { if (D.visibilityState === 'hidden') senden(true); else abgleich(); });
    addEventListener('online', function () { netzWeg = false; senden(); abgleich(); });
    addEventListener('offline', function () { netzWeg = true; setze(); });
    addEventListener('storage', function (e) { if (e.key === K_CODE) { code = norm(e.newValue); setze(); abgleich(); } });
    setInterval(function () { if (D.visibilityState !== 'hidden') abgleich(); }, O.intervall);
    if (O.abzeichen) { var mach = function () { abzeichen(O.abzeichen === true ? {} : O.abzeichen); }; D.body ? mach() : D.addEventListener('DOMContentLoaded', mach); }
    var leer = O.spiegel.length && !lsHat(), voll = codeLaden()
      .then(function () { return alle('schlange', schl('')); }).then(function (a) { a.forEach(function (it) { if (!Q[it.name] || Q[it.name].g < it.g) Q[it.name] = it; }); })
      .then(function () { return alle('dateien', schl('')); }).then(function (a) { a.forEach(function (it) { DQ[it.name] = it; }); setze(); })
      .then(function () { return code && O.spiegel.length ? uebernehmeLokal({ localStorage: O.spiegel }).catch(noop) : 0; })
      .then(abgleich).then(function () { senden(); return status(); });
    var ms = O.warten != null ? O.warten : leer ? 4000 : 0; // leeres Gerät: kurz auf die Cloud warten, sonst sofort mit den lokalen Daten los
    gestartet = Promise.race([voll, new Promise(function (ok) { setTimeout(function () { ok(status()); }, ms); })]);
    return gestartet;
  }
  function lsHat() { try { for (var i = 0; i < LS.length; i++) if (spiegelt(LS.key(i))) return true; } catch (e) {} return false; }

  W.Speicher = {
    version: '1.0', start: start, lade: lade, ladeAlle: ladeAlle, speichere: speichere, loesche: loesche, loescheAlle: loescheAlle,
    abgleich: abgleich, senden: function () { return senden(); }, datei: datei, uebernehmeLokal: uebernehmeLokal, idbAusCloud: idbAusCloud, status: status, an: an,
    abzeichen: abzeichen, code: function () { return code ? zeige(code) : null; }, setzeCode: setzeCode, neuerCode: neuerCode, vergiss: vergiss,
    link: link, pruefeCode: function (x) { return !!norm(x); }, formatiere: function (x) { return zeige(norm(x)); },
    uebersicht: function () { return code ? rufe({ aktion: 'liste', code: code }) : Promise.reject(ohneCode()); }
  };
})(window);
