# Baustein B3a: app.js Fassung 6 -> 7 (Daten je Land, Kurztexte nachladen, Favoriten, Länderseite, weltberühmt)
# Aufruf: python3 werkzeug-wk7/patch_app_1.py  (wirkt auf app.js; Ausgang = app.js aus Fassung 6)
import os, sys
W = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
p = os.path.join(W, 'app.js')
s = open(p, encoding='utf-8').read()
if 'ladeLand(' in s:
    print('schon gepatcht'); sys.exit(0)


def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)


rep("""// Start lädt nur daten/app/index.json (Länder + Gerichtnamen); die ganzen Gerichte eines Kontinents
// (daten/app/k-<kontinent>.json) kommen erst, wenn man ein Gericht öffnet.""",
"""// Start lädt nur daten/app/index.json (Länder + Gerichtnamen); die Kurztexte für Suche und Karten
// (daten/app/kurz.json) kommen gleich danach, die Rezepte eines Landes (daten/app/l-<land>.json) erst,
// wenn man das Land oder ein Gericht öffnet – schon beim Antippen vorgeholt.""")

rep("""  const alsListe = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);

  const S = {
    index: null, gerichte: [], byId: {}, laender: [], kontName: {}, kont: {}, laden: {},
    filter: sp.lesen('filter', 'alle'), suche: '', merk: alsListe(sp.lesen('merkliste', [])),
    aktuell: null, portionen: 4, erledigt: [], zutatHaken: {}, startScroll: 0, letzterZufall: null,
  };""",
"""  const alsListe = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  // Favoriten (bis Fassung 6 „Merkliste“): die vorhandene Merkliste wird übernommen und weiter mitgeschrieben,
  // damit beim Wechsel zwischen Fassungen nichts verloren geht.
  function favLesen() {
    const f = sp.lesen('favoriten', null);
    return Array.isArray(f) ? alsListe(f) : alsListe(sp.lesen('merkliste', []));
  }
  function favSchreiben() { sp.schreiben('favoriten', S.fav); sp.schreiben('merkliste', S.fav); }

  const S = {
    index: null, gerichte: [], byId: {}, byIso: {}, laender: [], kontName: {}, land: {}, laden: {}, kurzDa: false, kurzLaden: null,
    filter: sp.lesen('filter', 'alle'), welt: sp.lesen('welt', false) === true, suche: '', fav: favLesen(),
    aktuell: null, portionen: 4, erledigt: [], zutatHaken: {}, startScroll: 0, landScroll: 0, landIso: null, zurueckNav: false,
    letzterZufall: null,
  };""")

# Hilfen: Plakette, Herz, Dauer, Dativ, Beinoten
rep("""  const symbol = (y, kl = '') => `<span class="sym ${kl}"><svg aria-hidden="true"><use href="#s-${esc(y)}"/></svg></span>`;""",
"""  const symbol = (y, kl = '') => `<span class="sym ${kl}"><svg aria-hidden="true"><use href="#s-${esc(y)}"/></svg></span>`;
  const plakette = (kl = 'plakette') => `<span class="${kl}"><svg aria-hidden="true"><use href="#i-plakette"/></svg>weltberühmt</span>`;
  const istFav = (id) => S.fav.includes(id);
  const herz = (g, kl = 'herz') => `<button type="button" class="${kl}" data-fav="${esc(g.id)}" aria-pressed="${istFav(g.id)}" aria-label="Favorit: ${esc(teile(g.n)[0])}"><svg aria-hidden="true"><use href="#i-herz"/></svg></button>`;
  const dauer = (t) => (t >= 60 ? `${Math.floor(t / 60)} Std${t % 60 ? ` ${t % 60} Min` : ''}` : `${t} Min`);
  const punkteHtml = (s) => `<span class="punkte" aria-hidden="true">${[1, 2, 3].map((i) => `<i class="${i <= s ? 'an' : ''}"></i>`).join('')}</span>`;
  // „aus …“ / „bei …“ – Länder mit Artikel richtig beugen
  const DATIV = {
    BS: 'den Bahamas', CD: 'der Demokratischen Republik Kongo', DO: 'der Dominikanischen Republik', CI: 'der Elfenbeinküste',
    IQ: 'dem Irak', IR: 'dem Iran', YE: 'dem Jemen', KM: 'den Komoren', LB: 'dem Libanon', MV: 'den Malediven',
    MH: 'den Marshallinseln', MN: 'der Mongolei', NL: 'den Niederlanden', PH: 'den Philippinen', CG: 'der Republik Kongo',
    SB: 'den Salomonen', CH: 'der Schweiz', SC: 'den Seychellen', SK: 'der Slowakei', SD: 'dem Sudan', SS: 'dem Südsudan',
    TD: 'dem Tschad', TR: 'der Türkei', UA: 'der Ukraine', AE: 'den Vereinigten Arabischen Emiraten', US: 'den Vereinigten Staaten',
    GB: 'dem Vereinigten Königreich', CF: 'der Zentralafrikanischen Republik', VC: 'St. Vincent und den Grenadinen', FM: 'Mikronesien',
  };
  function mitLand(praep, l) {
    const d = DATIV[l.i] || l.l;
    return praep === 'bei' && d.startsWith('dem ') ? 'beim ' + d.slice(4) : `${praep} ${d}`;
  }
  // Namens-Beinoten im Kurztext („International meist „Dumplings“ genannt“) – die Suche findet auch sie
  function beinoten(u) {
    const out = []; const rx = /[„"‚«]([^“”"‘’»„‚«]{2,48})[“”"‘’»]/g; let m;
    while ((m = rx.exec(u))) out.push([m[1], falten(m[1])]);
    return out;
  }
  function kurzSetzen(g, u) { g.u = u; g.uf = falten(u); g.bf = beinoten(u); }""")

# Daten laden
rep("""    for (const l of d.laender) {
      l.lf = falten(l.l);
      l.g.forEach((g, i) => {
        g.land = l; g.nr = i; g.tf = falten(g.n + ' ' + g.o); g.uf = falten(g.u);
        S.byId[g.id] = g; S.gerichte.push(g);
      });
    }
    S.laender = d.laender;
    if (S.filter !== 'alle' && !S.kontName[S.filter]) S.filter = 'alle';
    S.merk = S.merk.filter((id) => S.byId[id]);
  }
  function ladeKontinent(k) {
    if (S.kont[k]) return Promise.resolve(S.kont[k]);
    if (!S.laden[k]) {
      S.laden[k] = fetch(`daten/app/k-${k}.json`)
        .then((r) => { if (!r.ok) throw new Error('daten ' + r.status); return r.json(); })
        .then((d) => (S.kont[k] = d))
        .catch((e) => { delete S.laden[k]; throw e; });
    }
    return S.laden[k];
  }""",
"""    for (const l of d.laender) {
      l.lf = falten(l.l); S.byIso[l.i] = l;
      l.g.forEach((g, i) => {
        g.land = l; g.nr = i; g.tf = falten(g.n + ' ' + g.o);
        if (g.u) kurzSetzen(g, g.u); else { g.u = ''; g.uf = ''; g.bf = []; }
        S.byId[g.id] = g; S.gerichte.push(g);
      });
    }
    // Das Gericht des Landes: eigenes Referenzgericht, sonst Verweis aufs Nachbarland (Rezept steht dort)
    for (const l of d.laender) l.ref = l.g.find((g) => g.r) || S.byId[l.v] || l.g[0];
    S.laender = d.laender;
    if (S.filter !== 'alle' && !S.kontName[S.filter]) S.filter = 'alle';
    S.fav = S.fav.filter((id) => S.byId[id]);
  }
  function ladeLand(iso) {
    if (S.land[iso]) return Promise.resolve(S.land[iso]);
    if (!S.laden[iso]) {
      S.laden[iso] = fetch(`daten/app/l-${iso.toLowerCase()}.json`)
        .then((r) => { if (!r.ok) throw new Error('daten ' + r.status); return r.json(); })
        .then((d) => { if (!d || !d.g) throw new Error('daten'); return (S.land[iso] = d); })
        .catch((e) => { delete S.laden[iso]; throw e; });
    }
    return S.laden[iso];
  }
  // Kurztexte (mit Beinoten) für Suche und Karten – kommen kurz nach dem Start
  function ladeKurz() {
    if (S.kurzDa) return Promise.resolve();
    if (!S.kurzLaden) {
      S.kurzLaden = fetch('daten/app/kurz.json')
        .then((r) => { if (!r.ok) throw new Error('kurz ' + r.status); return r.json(); })
        .then((k) => {
          for (const id of Object.keys(k)) { const g = S.byId[id]; if (g && typeof k[id] === 'string') kurzSetzen(g, k[id]); }
          S.kurzDa = true;
          kurzFuellen(document);
          if (S.suche.trim() && !$('#start').hidden) zeigeStartInhalt();   // jetzt auch in Kurztexten und Beinoten suchen
        })
        .catch((e) => { S.kurzLaden = null; throw e; });
    }
    return S.kurzLaden;
  }
  function kurzFuellen(wo) {
    $$('[data-kurz]', wo).forEach((el) => { if (!el.textContent) { const g = S.byId[el.dataset.kurz]; if (g && g.u) el.textContent = g.u; } });
  }""")

# Ansichten
rep("""    if (!$('#start').hidden && ansicht !== 'start') S.startScroll = window.scrollY;
    for (const id of ['start', 'seite', 'merk']) $('#' + id).hidden = id !== ansicht;""",
"""    if (!$('#start').hidden && ansicht !== 'start') S.startScroll = window.scrollY;
    if (!$('#land').hidden && ansicht !== 'land') S.landScroll = window.scrollY;
    for (const id of ['start', 'seite', 'merk', 'land']) $('#' + id).hidden = id !== ansicht;
    $('#kopf').classList.toggle('auf-start', ansicht === 'start');""")
rep("""    else if (verlauf.length >= 2 && verlauf[verlauf.length - 2] === h) verlauf.pop();
    else if (verlauf[verlauf.length - 1] !== h) verlauf.push(h);
    ersetzen = false;""",
"""    S.zurueckNav = false;
    if (ersetzen && verlauf.length) verlauf[verlauf.length - 1] = h;
    else if (verlauf.length >= 2 && verlauf[verlauf.length - 2] === h) { verlauf.pop(); S.zurueckNav = true; }
    else if (verlauf[verlauf.length - 1] !== h) verlauf.push(h);
    ersetzen = false;""")
rep("""    if (ersetzen && verlauf.length) verlauf[verlauf.length - 1] = h;
    S.zurueckNav = false;
    if (ersetzen && verlauf.length) verlauf[verlauf.length - 1] = h;""", """    S.zurueckNav = false;
    if (ersetzen && verlauf.length) verlauf[verlauf.length - 1] = h;""")
rep("""    const m = /^#\\/g\\/([^/]+)(\\/kochen)?$/.exec(h);
    if (!(m && m[2])) kochenAus();
    if (m) zeigeGericht(m[1]);
    else if (h === '#/merkliste') zeigeMerk();
    else zeigeStart();""",
"""    const m = /^#\\/g\\/([^/]+)(\\/kochen)?$/.exec(h);
    const ml = /^#\\/l\\/([a-z]{2})$/i.exec(h);
    if (!(m && m[2])) kochenAus();
    if (m) zeigeGericht(m[1]);
    else if (ml) zeigeLand(ml[1].toUpperCase());
    else if (h === '#/favoriten' || h === '#/merkliste') zeigeMerk();
    else zeigeStart();""")

open(p, 'w', encoding='utf-8').write(s)
print('B3a ok')
