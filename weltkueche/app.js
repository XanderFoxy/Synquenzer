// Weltküche – eine statische Web-App ohne Bibliotheken.
// Start lädt nur daten/app/index.json (Länder + Gerichtnamen); die Kurztexte für Suche und Karten
// (daten/app/kurz.json) kommen gleich danach, die Rezepte eines Landes (daten/app/l-<land>.json) erst,
// wenn man das Land oder ein Gericht öffnet – schon beim Antippen vorgeholt.
'use strict';
(() => {
  const FASSUNG = '7';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const falten = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/đ/g, 'd')
    .replace(/ł/g, 'l').replace(/ı/g, 'i').replace(/[’ʼʻ`´]/g, "'");
  const reduziert = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Speicher (nur Bequemlichkeit auf diesem Gerät; darf fehlen) ----------
  const sp = {
    lesen(k, d) { try { const v = localStorage.getItem('wk.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    schreiben(k, v) { try { localStorage.setItem('wk.' + k, JSON.stringify(v)); } catch (e) { /* privat/voll: egal */ } },
    weg(k) { try { localStorage.removeItem('wk.' + k); } catch (e) { /* egal */ } },
  };
  const alsListe = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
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
  };

  // ---------- Hilfen ----------
  const symbol = (y, kl = '') => `<span class="sym ${kl}"><svg aria-hidden="true"><use href="#s-${esc(y)}"/></svg></span>`;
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
  function kurzSetzen(g, u) { g.u = u; g.uf = falten(u); g.bf = beinoten(u); }
  function teile(name) { const m = /^(.*?)\s*\((.+)\)\s*$/.exec(name); return m ? [m[1], m[2]] : [name, '']; }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  const sicher = (u) => typeof u === 'string' && /^https:\/\//.test(u);
  function text(s) { // Text mit markierten Jahreszahlen und Vorsichtswörtern
    return esc(s)
      .replace(/(^|[^\d,.])(1[1-9]\d\d|20[0-2]\d)(er)?(?![\d,])/g, '$1<mark class="jahr">$2$3</mark>')
      .replace(/\b(angeblich|Legende|Legenden|umstritten)\b/g, '<em class="vorsicht">$1</em>');
  }
  let meldungZeit = 0;
  function meldung(t, ms = 2600) {
    const m = $('#meldung'); m.textContent = t; m.classList.add('zeigen');
    clearTimeout(meldungZeit); meldungZeit = setTimeout(() => m.classList.remove('zeigen'), ms);
  }

  // ---------- Daten ----------
  async function ladeIndex() {
    const r = await fetch('daten/app/index.json');
    if (!r.ok) throw new Error('index ' + r.status);
    const d = await r.json();
    S.index = d;
    S.kontName = Object.fromEntries(d.kontinente.map((k) => [k.id, k.name]));
    d.laender.forEach((l, i) => { l.idx = i; });   // Länder kommen schon alphabetisch – die Suche sortiert danach ohne localeCompare
    for (const l of d.laender) {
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
  }

  // ---------- Ansichten umschalten ----------
  function zeige(ansicht, titel = '') {
    if (!$('#start').hidden && ansicht !== 'start') S.startScroll = window.scrollY;
    if (!$('#land').hidden && ansicht !== 'land') S.landScroll = window.scrollY;
    for (const id of ['start', 'seite', 'merk', 'land']) $('#' + id).hidden = id !== ansicht;
    $('#kopf').classList.toggle('auf-start', ansicht === 'start');
    $('#aktionsleiste').hidden = ansicht !== 'seite';
    $('#zurueck').hidden = ansicht === 'start';
    $('#marke').hidden = ansicht !== 'start';
    $('#seitentitel').textContent = titel;
    $('#seitentitel').hidden = ansicht === 'start';
    $('#merkliste-knopf').classList.toggle('aktiv', ansicht === 'merk');
  }

  // Verlauf in der App: „Zurück“ führt dorthin, wo man herkam (z. B. zur Merkliste), nicht immer zum Start.
  const VERLAUF_KEY = 'wk.verlauf';
  const verlauf = (() => {   // nach Neuladen derselben Seite weiterverwenden (nur wenn sie zur Adresse passt)
    try {
      const v = JSON.parse(sessionStorage.getItem(VERLAUF_KEY));
      return Array.isArray(v) && v.length && v.every((x) => typeof x === 'string') && v[v.length - 1] === (location.hash || '#/') ? v.slice(-50) : [];
    } catch (e) { return []; }
  })();
  let ersetzen = false;
  function ersetzeHash(h) { ersetzen = true; location.replace(h); }
  function merkeVerlauf() {
    const h = location.hash || '#/';
    S.zurueckNav = false;
    if (ersetzen && verlauf.length) verlauf[verlauf.length - 1] = h;
    else if (verlauf.length >= 2 && verlauf[verlauf.length - 2] === h) { verlauf.pop(); S.zurueckNav = true; }
    else if (verlauf[verlauf.length - 1] !== h) verlauf.push(h);
    ersetzen = false;
    try { sessionStorage.setItem(VERLAUF_KEY, JSON.stringify(verlauf.slice(-50))); } catch (e) { /* egal */ }
  }
  function route() {
    if (!S.index) return;
    merkeVerlauf();
    const h = decodeURIComponent(location.hash || '#/');
    const m = /^#\/g\/([^/]+)(\/kochen)?$/.exec(h);
    const ml = /^#\/l\/([a-z]{2})$/i.exec(h);
    if (!(m && m[2])) kochenAus();
    if (m) zeigeGericht(m[1]);
    else if (ml) zeigeLand(ml[1].toUpperCase());
    else if (h === '#/favoriten' || h === '#/merkliste') zeigeMerk();
    else zeigeStart();
  }

  // ---------- Start ----------
  function imFilter(l) { return S.filter === 'alle' || l.k === S.filter || (l.a && l.a.includes(S.filter)); }
  const passt = (g) => imFilter(g.land) && (!S.welt || g.w);

  function renderChips() {
    const k = S.index.kontinente;
    const welt = S.gerichte.filter((g) => g.w).length;
    $('#chips').innerHTML =
      `<button type="button" class="chip welt-chip" data-welt aria-pressed="${S.welt}"><svg aria-hidden="true"><use href="#i-plakette"/></svg>Weltberühmt <small>${welt}</small></button>` +
      `<button type="button" class="chip" data-f="alle" aria-pressed="${S.filter === 'alle'}"><svg aria-hidden="true" style="width:18px;height:18px"><use href="#i-welt"/></svg>Alle <small>${S.laender.length}</small></button>` +
      k.map((x) => `<button type="button" class="chip" data-f="${x.id}" data-k="${x.id}" aria-pressed="${S.filter === x.id}"><i></i>${esc(x.name)} <small>${x.laender}</small></button>`).join('');
  }

  // Länderkarte: das Gericht des Landes, darunter wie viele es noch gibt – führt zur Länderseite
  function karte(l) {
    const g = l.ref;
    const weitere = l.g.length - (g.land === l ? 1 : 0);
    const mehr = weitere > 0 ? `+ ${weitere} ${weitere === 1 ? 'weiteres Gericht' : 'weitere Gerichte'}` : '';
    return `<a class="karte" href="#/l/${l.i.toLowerCase()}" data-k="${l.k}">${symbol(g.y)}<span class="karte-land">${esc(l.l)}</span><span class="karte-gericht">${esc(teile(l.rn || g.n)[0])}</span>${mehr ? `<span class="karte-mehr">${mehr}</span>` : ''}</a>`;
  }

  // Gerichtkarte (Länderseite, weltberühmt-Ansicht): Herz zum Merken, Plakette, Zeit und Schwierigkeit
  function gkarte(g, mitLandZeile = false, gross = false) {
    const [t, u] = teile(g.n);
    const unter = u || (falten(g.o) !== falten(t) ? g.o : '');
    const stufe = ['', 'leicht', 'mittel', 'anspruchsvoll'][g.s] || 'mittel';
    return `<div class="gk${gross ? ' gross' : ''}" data-k="${g.land.k}"><a class="gk-link" href="#/g/${esc(g.id)}">${symbol(g.y, gross ? 'gross' : '')}<span class="gk-text">${mitLandZeile ? `<span class="gk-land">${esc(g.land.l)}</span>` : ''}<b>${esc(t)}</b>${unter ? `<small class="gk-unter">${esc(unter)}</small>` : ''}<span class="gk-kurz" data-kurz="${esc(g.id)}">${esc(g.u || '')}</span><span class="gk-meta"><span class="gk-zeit"><svg aria-hidden="true"><use href="#i-uhr"/></svg>${dauer(g.t)}</span><span class="gk-stufe">${punkteHtml(g.s)}${stufe}</span>${g.w ? plakette() : ''}</span>${gross ? '<span class="gk-los">Zum Rezept<svg aria-hidden="true"><use href="#i-weiter"/></svg></span>' : ''}</span></a>${herz(g)}</div>`;
  }

  function highlights() {
    const out = (S.index.hl || []).map((id) => S.byId[id]).filter(Boolean);
    if (!out.length) return '';
    return `<div class="abschnitt-kopf"><h2>Unbedingt probieren</h2></div><div class="highlights">${out.map((g) =>
      `<div class="hl-wrap"><a class="highlight" href="#/g/${esc(g.id)}" data-k="${g.land.k}">${g.w ? plakette('welt-band') : ''}${symbol(g.y)}<span class="land-zeile">${esc(g.land.l)}</span><b>${esc(teile(g.n)[0])}</b><small data-kurz="${esc(g.id)}">${esc(g.u || '')}</small></a>${herz(g, 'herz hl-herz')}</div>`).join('')}</div>`;
  }

  // Filter „weltberühmt“: die Gerichte selbst statt der Länder, nach Kontinenten
  function weltUebersicht() {
    const gruppen = S.filter === 'alle' ? S.index.kontinente : S.index.kontinente.filter((k) => k.id === S.filter);
    let h = `<p class="welt-info"><svg aria-hidden="true"><use href="#i-plakette"/></svg><span>Weltberühmt heißt hier: unter diesem Namen auf mehreren Kontinenten bekannt und auch außerhalb von Lokalen der Landesküche zu haben.</span></p>`;
    for (const k of gruppen) {
      const gs = S.gerichte.filter((g) => g.w && (g.land.k === k.id || (S.filter === k.id && g.land.a && g.land.a.includes(k.id))));
      if (!gs.length) continue;
      h += `<section class="kontinent-block welt-block" aria-labelledby="kw-${k.id}"><div class="abschnitt-kopf"><h2 id="kw-${k.id}">${esc(k.name)}</h2><span>${gs.length} ${gs.length === 1 ? 'Gericht' : 'Gerichte'}</span></div><div class="gk-raster">${gs.map((g) => gkarte(g, true)).join('')}</div></section>`;
    }
    return h;
  }

  function uebersicht() {
    if (S.welt) return weltUebersicht();
    let h = S.filter === 'alle' ? highlights() : '';
    const gruppen = S.filter === 'alle' ? S.index.kontinente : S.index.kontinente.filter((k) => k.id === S.filter);
    for (const k of gruppen) {
      const ls = S.laender.filter((l) => l.k === k.id || (S.filter === k.id && l.a && l.a.includes(k.id)));
      h += `<section class="kontinent-block" aria-labelledby="k-${k.id}"><div class="abschnitt-kopf"><h2 id="k-${k.id}">${esc(k.name)}</h2><span>${ls.length} Länder</span></div><div class="raster">${ls.map(karte).join('')}</div></section>`;
    }
    return h;
  }

  function zeile(g, zusatz = '', kl = 'merk-zeile', beinote = '') {
    const [t, u] = teile(g.n);
    if (g.ou == null) g.ou = u || (falten(g.o) !== falten(t) ? g.o : '');   // einmal rechnen, nicht bei jedem Tastendruck
    const unter = [g.land.l, g.ou, beinote ? `auch „${beinote}“` : ''].filter(Boolean).join(' · ');
    return `<li class="${zusatz ? kl : ''}"><a class="zeile" href="#/g/${esc(g.id)}" data-k="${g.land.k}">${symbol(g.y, 'klein')}<span class="zeile-text"><b>${esc(t)}</b><small>${esc(unter)}${g.w ? ' · weltberühmt' : ''}</small></span><svg aria-hidden="true"><use href="#i-weiter"/></svg></a>${zusatz}</li>`;
  }

  function suchErgebnis(q) {
    const woerter = q.split(/\s+/).filter(Boolean);
    const bewerte = (g) => {
      let p = 0;
      for (const w of woerter) {
        let s = 0;
        if (g.land.lf.startsWith(w) || g.tf.startsWith(w)) s = 6;
        else if (g.land.lf.includes(' ' + w) || g.tf.includes(' ' + w) || g.tf.includes('(' + w)) s = 5;
        else if (g.land.lf.includes(w) || g.tf.includes(w)) s = 4;
        else if (g.bf.some(([, b]) => b.startsWith(w) || b.includes(' ' + w))) s = 4;   // Beinote: „Dumplings“, „Swedish meatballs“
        else if (g.uf.includes(w)) s = 1;
        if (!s) return 0;
        p += s;
      }
      return p;
    };
    const drin = [], draussen = [];
    for (const g of S.gerichte) {
      const p = bewerte(g);
      if (p) (passt(g) ? drin : draussen).push([p, g]);
    }
    drin.sort((a, b) => b[0] - a[0] || a[1].land.idx - b[1].land.idx || a[1].nr - b[1].nr);
    // Traf nur eine Beinote, steht sie in der Zeile (sonst wüsste man nicht, warum „Dumplings“ Jiaozi findet)
    const notiz = (g) => { if (woerter.every((w) => g.tf.includes(w) || g.land.lf.includes(w))) return ''; const b = g.bf.find(([, f]) => woerter.some((w) => f.includes(w))); return b ? b[0] : ''; };
    const z = ([, g]) => zeile(g, herz(g, 'herz zeile-herz'), 'mit-herz', notiz(g));
    const wo = [S.welt ? 'weltberühmt' : '', S.filter !== 'alle' ? `in ${esc(S.kontName[S.filter])}` : ''].filter(Boolean).join(', ');
    let h = `<p class="treffer-info">${drin.length ? `${drin.length} Treffer` : 'Nichts gefunden'}${wo ? ` ${wo}` : ''}</p>`;
    // Erst die ersten Zeilen (mehr als ein Bildschirm), den Rest gleich danach in kleinen Stücken – so stockt das Tippen nicht
    if (drin.length) { h += `<ul class="zeilen">${drin.slice(0, 24).map(z).join('')}</ul>`; S.suchRest = drin.slice(24, 120); S.suchZeile = z; }
    if (S.welt && draussen.length) {
      h += `<div class="leer"><p>${draussen.length} weitere Treffer, die nicht als weltberühmt markiert sind.</p><button type="button" class="knopf zweit" data-welt-aus>Alle Gerichte durchsuchen</button></div>`;
    } else if (S.filter !== 'alle' && draussen.length) {
      h += `<div class="leer"><p>${draussen.length} weitere Treffer in anderen Kontinenten.</p><button type="button" class="knopf zweit" data-f="alle">In allen Ländern suchen</button></div>`;
    } else if (!drin.length) {
      h += `<div class="leer"><svg aria-hidden="true"><use href="#i-suche"/></svg><b>Kein Gericht gefunden</b><p>Versuch es mit dem Land, z. B. „Peru“, oder mit einer Zutat wie „Kokos“.</p></div>`;
    }
    return h;
  }

  let restTakt = 0;
  function zeigeStartInhalt() {
    const q = falten(S.suche.trim());
    clearTimeout(restTakt); S.suchRest = [];
    const box = $('#start-inhalt');
    box.innerHTML = q ? suchErgebnis(q) : uebersicht();
    const stueck = () => {
      const ul = $('.zeilen', box); if (!ul || !S.suchRest.length) return;
      ul.insertAdjacentHTML('beforeend', S.suchRest.splice(0, 24).map(S.suchZeile).join(''));
      if (S.suchRest.length) restTakt = setTimeout(stueck, 40);
    };
    if (S.suchRest.length) restTakt = setTimeout(stueck, 40);
  }

  function zeigeStart() {
    const warVersteckt = $('#start').hidden;
    zeige('start');
    document.title = 'Weltküche – ein Gericht aus jedem Land';
    if (warVersteckt) requestAnimationFrame(() => window.scrollTo(0, S.startScroll));
  }

  function setzeWelt(an) {
    S.welt = an; sp.schreiben('welt', an);
    renderChips(); zeigeStartInhalt();
    const w = $('#werkzeug');
    const ziel = w.getBoundingClientRect().top + window.scrollY - $('#kopf').offsetHeight;
    if (window.scrollY > ziel) window.scrollTo(0, ziel);
  }

  function setzeFilter(f) {
    if (!S.kontName[f] && f !== 'alle') return;
    if (f !== S.filter || S.suche.trim()) {   // schon gewählt und keine Suche: nicht alles neu zeichnen, nur hinscrollen
      S.filter = f; sp.schreiben('filter', f);
      renderChips(); zeigeStartInhalt();
    }
    const w = $('#werkzeug');
    const ziel = w.getBoundingClientRect().top + window.scrollY - $('#kopf').offsetHeight;
    if (window.scrollY > ziel) window.scrollTo(0, ziel);
    const aktiv = $(`.chip[data-f="${f}"]`);
    if (aktiv && aktiv.scrollIntoView) aktiv.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  // ---------- Favoriten (früher Merkliste) ----------
  function merkZahl() {
    const z = $('#merk-zahl'); z.textContent = String(S.fav.length); z.hidden = !S.fav.length;
  }
  let favSperre = {};
  function favUmschalten(id) {
    const t = performance.now(); if (t < (favSperre[id] || 0)) return; favSperre = { [id]: t + 350 };   // Doppeltipp zählt einmal
    const an = !istFav(id);
    S.fav = an ? [id, ...S.fav.filter((x) => x !== id)] : S.fav.filter((x) => x !== id);
    favSchreiben();
    meldung(an ? 'Bei den Favoriten – oben beim Herz' : 'Aus den Favoriten genommen');
    if (an) { const g = S.byId[id]; if (g) ladeLand(g.land.i).catch(() => {}); }   // Rezept gleich holen: geht dann auch offline
    merkZahl(); favKnoepfe();
  }
  function favKnoepfe() {
    $$('[data-fav]').forEach((b) => { const an = String(istFav(b.dataset.fav)); if (b.getAttribute('aria-pressed') !== an) b.setAttribute('aria-pressed', an); });
    merkKnopf();
  }
  function merkKnopf() {
    const a = S.aktuell; if (!a) return;
    const an = istFav(a.id);
    const b = $('#aktion-merken');
    b.setAttribute('aria-pressed', String(an));
    b.querySelector('span').textContent = an ? 'Favorit' : 'Zu Favoriten';
  }
  function zeigeMerk() {
    zeige('merk', 'Meine Favoriten');
    document.title = 'Meine Favoriten – Weltküche';
    const box = $('#merk');
    const liste = S.fav.map((id) => S.byId[id]).filter(Boolean);
    let h = `<div class="merk-kopf"><h1 tabindex="-1">Meine Favoriten</h1><p>${liste.length ? `${liste.length} ${liste.length === 1 ? 'Gericht' : 'Gerichte'} – nur auf diesem Gerät gespeichert. Einmal geladene Rezepte gehen auch offline.` : 'Noch leer.'}</p></div>`;
    if (liste.length) {
      h += `<ul class="zeilen" style="margin-top:12px">${liste.map((g) => zeile(g, `<button type="button" class="zeile-weg herz-weg" data-weg="${esc(g.id)}" aria-label="${esc(teile(g.n)[0])} aus den Favoriten nehmen"><svg aria-hidden="true"><use href="#i-herz"/></svg></button>`)).join('')}</ul>`;
    } else {
      h += `<div class="leer"><svg aria-hidden="true"><use href="#i-herz"/></svg><b>Noch keine Favoriten</b><p>Tippe bei einem Gericht auf das Herz – dann findest du es hier wieder.</p><a class="knopf erst" href="#/">Gerichte entdecken</a></div>`;
    }
    box.innerHTML = h;
    window.scrollTo(0, 0);
  }

  // ---------- Länderseite ----------
  function quellenListe(q) {
    const l = (q || []).filter((x) => sicher(x.url));
    return l.length ? `<ul class="quellen">${l.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span><b>${esc(x.titel)}</b><small>${esc(host(x.url))}</small></span><svg aria-hidden="true"><use href="#i-link"/></svg></a></li>`).join('')}</ul>` : '';
  }
  function landSeite(l) {
    const ref = l.ref, fremd = ref.land !== l;
    const rest = l.g.filter((g) => g !== ref);
    const welt = l.g.filter((g) => g.w).length;
    return `<article class="land-seite" data-k="${l.k}">
      <header class="l-held" data-k="${l.k}">
        <p class="l-kontinent">${esc(S.kontName[l.k] || '')}</p>
        <h1 tabindex="-1">${esc(l.l)}</h1>
        <p class="l-zahl">${l.g.length} ${l.g.length === 1 ? 'Gericht' : 'Gerichte'}${welt ? ` · ${welt} weltberühmt` : ''}</p>
      </header>
      <section class="l-block" aria-labelledby="h-ref">
        <h2 class="l-titel" id="h-ref">Das Gericht des Landes</h2>
        ${gkarte(ref, fremd, true)}
        ${fremd ? `<p class="l-verweis">Das Rezept steht ${esc(mitLand('bei', ref.land))} – dort ist es ebenso zu Hause. <a class="knopf zweit" href="#/l/${ref.land.i.toLowerCase()}">${esc(ref.land.l)} ansehen</a></p>` : ''}
        <details class="warum" id="l-warum" hidden><summary><svg aria-hidden="true"><use href="#i-buch"/></svg>Warum dieses Gericht?</summary><div id="l-warum-text"></div></details>
      </section>
      ${rest.length ? `<section class="l-block" aria-labelledby="h-mehr"><h2 class="l-titel" id="h-mehr">Mehr ${esc(mitLand('aus', l))}</h2><div class="gk-raster">${rest.map((g) => gkarte(g)).join('')}</div></section>` : ''}
    </article>`;
  }
  function landFuellen(iso, d) {
    if (S.landIso !== iso || !d) return;
    const box = $('#l-warum');
    const info = d.land || {};
    if (box && info.warum) {
      $('#l-warum-text').innerHTML = `<p>${text(info.warum)}</p>${quellenListe(info.quelle)}`;
      box.hidden = false;
    }
    // Kurztexte stehen auch in der Landesdatei – falls kurz.json noch unterwegs ist
    $$('#land [data-kurz]').forEach((el) => { if (!el.textContent && d.g[el.dataset.kurz]) el.textContent = d.g[el.dataset.kurz].kurz; });
  }
  function zeigeLand(iso) {
    const l = S.byIso[iso];
    if (!l) { ersetzeHash('#/'); return; }
    const gleich = S.landIso === iso && $('#land').firstElementChild;
    zeige('land', l.l);
    document.title = `${l.l} – Weltküche`;
    if (gleich) {   // vom Gericht zurück: dieselbe Seite an derselben Stelle (Herzen ggf. auffrischen)
      favKnoepfe();
      requestAnimationFrame(() => window.scrollTo(0, S.zurueckNav ? S.landScroll : 0));
      return;
    }
    S.landIso = iso;
    $('#land').innerHTML = landSeite(l);
    window.scrollTo(0, 0);
    const h1 = $('#land h1'); if (h1) h1.focus({ preventScroll: true });
    ladeLand(iso).then((d) => landFuellen(iso, d)).catch(() => {});
    if (!S.kurzDa) ladeKurz().catch(() => {});
  }

  // ---------- Gericht ----------
  function gerichtKopf(g) {
    const [t, u] = teile(g.n);
    const zeigOriginal = falten(g.o) !== falten(t) && falten(g.o) !== falten(g.n);
    const land = g.land;
    // Reiter: zuerst die Länderseite, dann alle Gerichte des Landes (das Gericht des Landes vorn)
    const tabs = `<nav class="g-tabs" aria-label="Gerichte ${esc(mitLand('aus', land))}"><a class="g-tab alle" href="#/l/${land.i.toLowerCase()}"><svg aria-hidden="true"><use href="#i-raster"/></svg><span>${esc(land.l)}</span></a>${land.g.length > 1 ? land.g.map((x) =>
      `<a class="g-tab" href="#/g/${esc(x.id)}" ${x.id === g.id ? 'aria-current="page"' : ''}>${x.w ? '<svg class="stern" aria-hidden="true"><use href="#i-plakette"/></svg>' : ''}<span>${esc(teile(x.n)[0])}</span></a>`).join('') : ''}</nav>`;
    const stufe = ['', 'leicht', 'mittel', 'anspruchsvoll'][g.s] || 'mittel';
    return `<article class="gericht" data-k="${land.k}">
      <header class="g-held" data-k="${land.k}">
        <div class="g-oben"><div class="g-sym"><svg aria-hidden="true"><use href="#s-${esc(g.y)}"/></svg></div>
          <p class="g-ueber"><span class="land">${esc(land.l)}</span><span class="abz-reihe"><span class="abzeichen">${g.r ? 'Das Gericht des Landes' : 'Auch typisch'}</span>${g.w ? plakette('abzeichen welt') : ''}</span></p></div>
        <h1 tabindex="-1">${esc(t)}</h1>
        ${u ? `<p class="g-unter">${esc(u)}</p>` : ''}
        ${zeigOriginal ? `<p class="g-original">${esc(g.o)}</p>` : ''}
        <p class="g-kurz">${esc(g.u)}</p>
        <ul class="g-meta">
          <li><svg aria-hidden="true"><use href="#i-uhr"/></svg>${dauer(g.t)}</li>
          <li>${punkteHtml(g.s)}${stufe}</li>
          <li id="meta-portionen"><svg aria-hidden="true"><use href="#i-personen"/></svg><span>…</span></li>
        </ul>
      </header>
      ${tabs}
      <div class="sprungmarken" aria-label="Springen zu">
        <a href="#" data-ziel="b-geschichte">Geschichte</a><a href="#" data-ziel="b-echt">Echt vs. Abwandlung</a><a href="#" data-ziel="b-zutaten">Zutaten</a><a href="#" data-ziel="b-schritte">Zubereitung</a><a href="#" data-ziel="b-quellen">Quellen</a>
      </div>
      <div class="g-spalten" id="g-spalten"><div class="lade-block" style="margin-top:18px"></div><div class="lade-block"></div></div>
    </article>`;
  }

  function zeitleiste(d) {
    const punkte = [
      ['i-ort', 'Ursprung', `<p>${text(d.herkunft)}</p>`],
      ['i-buch', 'Das Ur-Rezept', `<p>${text(d.urrezept)}</p>`],
    ];
    const v = d.beruehmte_versionen || [];
    if (v.length) {
      punkte.push(['i-stern', v.length > 1 ? 'Wer es berühmt machte' : 'Wer es berühmt machte', v.map((x) =>
        `<div class="zl-version"><b>${esc(x.wer)}</b><p>${text(x.was)}</p>${sicher(x.url) ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Dort ansehen (${esc(host(x.url))})<svg aria-hidden="true"><use href="#i-link"/></svg></a>` : ''}</div>`).join('')]);
    }
    punkte.push(['i-heute', 'Heute', `<p>${text(d.heute)}</p>${d.weltberuehmt && d.weltberuehmt_grund ? `<p class="welt-grund"><svg aria-hidden="true"><use href="#i-plakette"/></svg><span><b>Weltberühmt:</b> ${text(d.weltberuehmt_grund)}</span></p>` : ''}`]);
    return `<ol class="zeitleiste">${punkte.map(([i, t, h]) => `<li class="zl-punkt"><span class="zl-marke"><svg aria-hidden="true"><use href="#${i}"/></svg></span><div class="zl-titel">${t}</div>${h}</li>`).join('')}</ol>`;
  }

  function echtListe(d) {
    let mitStatt = false;
    const zeilen = d.echt_tipps.map((t) => {
      const m = /^(.*?)\s+statt\s+(.+)$/.exec(t);
      if (!m) return `<li><div class="echt-ja"><svg aria-hidden="true"><use href="#i-haken"/></svg><span>${esc(t)}</span></div></li>`;
      mitStatt = true;
      let ja = m[1], nein = m[2];
      const strich = nein.indexOf(' – ');
      if (strich > 0) { ja += ' – ' + nein.slice(strich + 3); nein = nein.slice(0, strich); }
      return `<li class="mit-statt"><div class="echt-ja"><svg aria-hidden="true"><use href="#i-haken"/></svg><span>${esc(ja)}</span></div><div class="echt-nein"><svg aria-hidden="true"><use href="#i-x"/></svg><div><small>statt </small><span>${esc(nein)}</span></div></div></li>`;
    });
    return (mitStatt ? '<div class="echt-kopf"><span>Echt</span><span>Abwandlung</span></div>' : '') + `<ul class="echt-liste">${zeilen.join('')}</ul>`;
  }

  // Mengen schön runden und auf Deutsch schreiben
  const rund = (v, s) => Number((Math.round(v / s) * s).toFixed(3));
  const de = (n) => n.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  function gRund(v) { if (v < 1) return Math.max(0.1, rund(v, 0.1)); if (v < 10) return rund(v, 0.5); if (v < 50) return Math.round(v); if (v < 250) return rund(v, 5); return rund(v, 10); }
  function bruch(v, schritt) {
    let r = rund(v, schritt); if (r <= 0) r = schritt;
    const ganz = Math.floor(r + 1e-9), rest = r - ganz;
    const b = rest < 0.01 ? '' : rest < 0.3 ? '¼' : rest < 0.6 ? '½' : '¾';
    return (ganz ? String(ganz) : '') + b;
  }
  const MEHRZAHL = { Zehe: 'Zehen', Zehen: 'Zehen', Zweig: 'Zweige', Zweige: 'Zweige', Scheiben: 'Scheiben', Dose: 'Dosen', Stange: 'Stangen', 'Stängel': 'Stängel' };
  const EINZAHL = { Zehe: 'Zehe', Zehen: 'Zehe', Zweig: 'Zweig', Zweige: 'Zweig', Scheiben: 'Scheibe', Dose: 'Dose', Stange: 'Stange', 'Stängel': 'Stängel' };
  function menge(v, e) {
    switch (e) {
      case 'g': return v >= 1000 ? `${de(rund(v / 1000, 0.05))} kg` : `${de(gRund(v))} g`;
      case 'kg': return v < 1 ? `${de(gRund(v * 1000))} g` : `${de(rund(v, 0.05))} kg`;
      case 'ml': return v >= 1000 ? `${de(rund(v / 1000, 0.05))} l` : `${de(gRund(v))} ml`;
      case 'l': return v < 1 ? `${de(gRund(v * 1000))} ml` : `${de(rund(v, 0.05))} l`;
      case 'm': return `${de(Math.max(0.1, rund(v, 0.1)))} m`;
      case 'Prise': { const n = Math.max(1, Math.round(v)); return n === 1 ? '1 Prise' : `${n} Prisen`; }
      case 'Stk': case 'Stück': return bruch(v, 0.5);
      case 'TL': case 'EL': return `${bruch(v, 0.25)} ${e}`;
      default: {
        const z = bruch(v, 0.5);
        if (MEHRZAHL[e]) return `${z} ${rund(v, 0.5) > 1 ? MEHRZAHL[e] : EINZAHL[e]}`;
        return `${z} ${e}`;
      }
    }
  }

  function zutatenZeilen(d) {
    const f = S.portionen / d.portionen;
    return d.zutaten.map((z, i) => `<li><button type="button" class="zutat" data-zi="${i}" aria-pressed="${!!S.zutatHaken[i]}"><span class="kasten"><svg aria-hidden="true"><use href="#i-haken"/></svg></span><span class="menge">${esc(menge(z.menge * f, z.einheit))}</span><span class="name">${esc(z.zutat)}</span></button></li>`).join('');
  }

  function gerichtInhalt(d) {
    const n = d.schritte.length;
    return `<div class="g-links">
        <section class="block b-geschichte" id="b-geschichte" aria-labelledby="h-geschichte"><h2 id="h-geschichte"><svg aria-hidden="true"><use href="#i-buch"/></svg>Geschichte</h2>
          <p class="unterzeile">Vom Ur-Rezept bis heute</p>${zeitleiste(d)}</section>
        <section class="block b-echt" id="b-echt" aria-labelledby="h-echt"><h2 id="h-echt"><svg aria-hidden="true"><use href="#i-haken"/></svg>Echt vs. Abwandlung</h2>
          <p class="unterzeile">Woran du die echte Version erkennst</p>${echtListe(d)}</section>
        <section class="block b-quellen" id="b-quellen" aria-labelledby="h-quellen"><h2 id="h-quellen"><svg aria-hidden="true"><use href="#i-link"/></svg>Quellen</h2>
          <p class="unterzeile">Zum Nachlesen – öffnet die Seite außerhalb der App</p>
          <ul class="quellen">${d.quellen.filter((q) => sicher(q.url)).map((q) => `<li><a href="${esc(q.url)}" target="_blank" rel="noopener noreferrer"><span><b>${esc(q.titel)}</b><small>${esc(host(q.url))}</small></span><svg aria-hidden="true"><use href="#i-link"/></svg></a></li>`).join('')}</ul></section>
      </div>
      <div class="g-rechts">
        <section class="block b-zutaten" id="b-zutaten" aria-labelledby="h-zutaten"><h2 id="h-zutaten"><svg aria-hidden="true"><use href="#i-liste"/></svg>Zutaten</h2>
          <div class="portionen" role="group" aria-label="Portionen">
            <button type="button" data-p="-1" aria-label="Eine Portion weniger"><svg><use href="#i-minus"/></svg></button>
            <output id="portionen-zahl" aria-live="polite"><b>${S.portionen}</b>Portionen</output>
            <button type="button" data-p="1" aria-label="Eine Portion mehr"><svg><use href="#i-plus"/></svg></button>
          </div>
          <ul class="zutaten" id="zutaten-liste">${zutatenZeilen(d)}</ul>
          <p class="hinweis-klein">Tippen hakt ab. Mengen sind für ${d.portionen} Portionen geschrieben und werden umgerechnet – Gewürze nach Geschmack anpassen.</p>
        </section>
        <section class="block b-schritte" id="b-schritte" aria-labelledby="h-schritte"><h2 id="h-schritte"><svg aria-hidden="true"><use href="#i-topf"/></svg>Zubereitung</h2>
          <div class="fortschritt"><div class="fortschritt-balken"><i id="schritt-balken"></i></div><span id="schritt-zahl">0 von ${n}</span></div>
          <ol class="schritte">${d.schritte.map((s, i) => `<li><button type="button" class="schritt" data-si="${i}" aria-pressed="${!!S.erledigt[i]}"><span class="nr">${i + 1}</span><span class="text">${esc(s)}</span></button></li>`).join('')}</ol>
          <button type="button" class="klein-knopf" id="schritte-weg">Alle Haken entfernen</button>
        </section>
      </div>`;
  }

  async function zeigeGericht(id) {
    const g = S.byId[id];
    if (!g) { ersetzeHash('#/'); return; }
    const [t] = teile(g.n);
    zeige('seite', g.land.l);
    document.title = `${t} – ${g.land.l} | Weltküche`;
    if (!S.aktuell || S.aktuell.id !== id) {
      S.aktuell = { id, g, d: null };
      S.zutatHaken = {};
      $('#seite').innerHTML = gerichtKopf(g);
      window.scrollTo(0, 0);
      const h1 = $('#seite h1'); if (h1) h1.focus({ preventScroll: true });
      merkKnopf();
      await fuelleGericht(id);
    }
    if (/\/kochen$/.test(location.hash)) oeffneKochen();
  }

  async function fuelleGericht(id) {
    const g = S.byId[id];
    try {
      const daten = await ladeLand(g.land.i);
      if (!S.aktuell || S.aktuell.id !== id) return;
      const d = daten.g[id];
      if (!d) throw new Error('Gericht fehlt in den Daten');
      S.aktuell.d = d;
      const p = sp.lesen('portionen.' + id, null);
      S.portionen = Number.isInteger(p) && p > 0 && p <= 40 ? p : d.portionen;
      const e = sp.lesen('schritte.' + id, []);
      S.erledigt = Array.isArray(e) ? d.schritte.map((_, i) => !!e[i]) : [];
      const zh = sp.lesen('zutaten.' + id, []);
      S.zutatHaken = {};
      if (Array.isArray(zh)) zh.forEach((i) => { if (Number.isInteger(i) && i >= 0 && i < d.zutaten.length) S.zutatHaken[i] = true; });
      $('#g-spalten').innerHTML = gerichtInhalt(d);
      $('#meta-portionen span').textContent = `für ${d.portionen}`;
      schrittFortschritt();
      portionenKnoepfe();
    } catch (err) {
      if (!S.aktuell || S.aktuell.id !== id) return;
      $('#g-spalten').innerHTML = `<div class="fehler-box"><p><b>Das Rezept konnte gerade nicht geladen werden.</b></p><p>${navigator.onLine === false ? 'Du bist offline, und dieses Gericht wurde noch nie geöffnet.' : 'Die Verbindung hat nicht geklappt.'}</p><button type="button" class="knopf erst" id="nochmal-laden">Noch mal versuchen</button></div>`;
    }
  }

  function portionenAendern(delta) {
    const a = S.aktuell; if (!a || !a.d) return;
    const neu = Math.min(40, Math.max(1, S.portionen + delta));
    if (neu === S.portionen) return;
    S.portionen = neu;
    if (neu === a.d.portionen) sp.weg('portionen.' + a.id); else sp.schreiben('portionen.' + a.id, neu);
    const f = neu / a.d.portionen;
    $$('#zutaten-liste .zutat').forEach((b) => {
      const z = a.d.zutaten[+b.dataset.zi];
      b.querySelector('.menge').textContent = menge(z.menge * f, z.einheit);
    });
    const o = $('#portionen-zahl');
    o.innerHTML = `<b>${neu}</b>${neu === 1 ? 'Portion' : 'Portionen'}`;
    o.classList.remove('zuckt'); void o.offsetWidth; o.classList.add('zuckt');
    portionenKnoepfe();
    if (!$('#kochen').hidden) kochenZutaten();
  }
  function portionenKnoepfe() {
    const m = $('[data-p="-1"]'), p = $('[data-p="1"]');
    if (m) m.disabled = S.portionen <= 1;
    if (p) p.disabled = S.portionen >= 40;
  }

  function schrittFortschritt() {
    const a = S.aktuell; if (!a || !a.d) return;
    const n = a.d.schritte.length, fertig = S.erledigt.filter(Boolean).length;
    const balken = $('#schritt-balken'); if (balken) balken.style.transform = `scaleX(${n ? fertig / n : 0})`;
    const z = $('#schritt-zahl'); if (z) z.textContent = fertig === n ? 'Alles erledigt – guten Appetit!' : `${fertig} von ${n} erledigt`;
  }
  function schrittSetzen(i, an) {
    const a = S.aktuell; if (!a || !a.d) return;
    S.erledigt[i] = an;
    if (S.erledigt.some(Boolean)) sp.schreiben('schritte.' + a.id, S.erledigt); else sp.weg('schritte.' + a.id);
    const b = $(`.schritt[data-si="${i}"]`); if (b) b.setAttribute('aria-pressed', String(an));
    schrittFortschritt();
  }

  // ---------- Zufall ----------
  function zufallOeffnen() {
    if (!S.index) return;
    $('#zufall').hidden = false;
    wuerfeln();
    $('#zufall-ansehen').focus({ preventScroll: true });
  }
  function zufallZu() { $('#zufall').hidden = true; }
  function wuerfeln() {
    const pool = S.gerichte.filter(passt);
    if (!pool.length) return;
    let g;
    do { g = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && g === S.letzterZufall);
    S.letzterZufall = g;
    const w = $('#zufall-wuerfel');
    w.classList.remove('rollt'); void w.offsetWidth; w.classList.add('rollt');
    const k = $('#zufall-karte');
    const [t, u] = teile(g.n);
    k.dataset.k = g.land.k;
    k.innerHTML = `${symbol(g.y)}<span class="land-zeile">${esc(g.land.l)}</span><b id="zufall-titel">${esc(t)}</b>${u ? `<small>${esc(u)}</small>` : ''}${g.w ? plakette() : ''}<p data-kurz="${esc(g.id)}">${esc(g.u || '')}</p>${herz(g)}`;
    if (!g.u) ladeKurz().catch(() => {});
    k.classList.remove('neu'); void k.offsetWidth; k.classList.add('neu');
    $('#zufall-aus').textContent = (S.welt ? `Aus ${pool.length} weltberühmten Gerichten` : S.filter === 'alle' ? `Aus ${S.gerichte.length} Gerichten der ganzen Welt` : `Aus ${S.kontName[S.filter]} (${pool.length} Gerichte)`) + (S.welt && S.filter !== 'alle' ? ` – ${S.kontName[S.filter]}` : '');
    $('#zufall-ansehen').href = '#/g/' + g.id;
    ladeLand(g.land.i).catch(() => {});
  }

  // ---------- Kochmodus ----------
  const K = { offen: false, i: 0, lock: null, gepusht: false, sperrBis: 0, wachAnfrage: null };
  // Doppeltipp/Wischen + Tipp zählt nur einmal: kurz nach einem Schrittwechsel wird nicht weitergeschaltet
  const kochenFrei = () => { const t = performance.now(); if (t < K.sperrBis) return false; K.sperrBis = t + 300; return true; };
  function oeffneKochen() {
    const a = S.aktuell;
    if (!a || !a.d || K.offen) return;
    K.offen = true;
    const n = a.d.schritte.length;
    K.i = S.erledigt.findIndex((x) => !x); if (K.i < 0 || K.i >= n) K.i = 0;
    $('#kochen').hidden = false;
    document.documentElement.style.overflow = 'hidden';
    $('#kochen-titel').textContent = teile(a.g.n)[0];
    $('#kochen-land').textContent = a.g.land.l;
    kochenZeigen(0);
    kochenZutaten();
    wachHalten();
    timerAnzeige();
    $('#kochen-weiter').focus({ preventScroll: true });
  }
  function kochenAus() {
    if (!K.offen) return;
    K.offen = false; K.gepusht = false;
    $('#kochen').hidden = true; $('#kochen-zutaten').hidden = true;
    $('#kochen-zutaten-knopf').setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    loslassen();
    timerAnzeige();
  }
  function kochenSchliessen() {
    if (/\/kochen$/.test(location.hash)) {
      // auch nach Neuladen im Kochmodus: liegt das Gericht im Verlauf davor, dorthin zurück (sonst doppelter Eintrag, Zurück stockt)
      if (K.gepusht || verlauf[verlauf.length - 2] === '#/g/' + S.aktuell.id) history.back();
      else ersetzeHash('#/g/' + S.aktuell.id);
    } else kochenAus();
  }
  function kochenZeigen(richtung) {
    const d = S.aktuell.d, n = d.schritte.length, el = $('#kochen-schritt');
    const setze = () => {
      const fertig = K.i >= n;
      if (fertig) {
        el.textContent = 'Fertig – guten Appetit!'; el.classList.add('fertig');
        $('#kochen-zaehler').textContent = 'Alle Schritte erledigt';
        $('#kochen-timer').innerHTML = '';
      } else {
        el.textContent = d.schritte[K.i]; el.classList.remove('fertig');
        $('#kochen-zaehler').textContent = `Schritt ${K.i + 1} von ${n}`;
        timerKnoepfe();
      }
      $('#kochen-fortschritt').style.transform = `scaleX(${Math.min(K.i, n) / n})`;
      $('#kochen-zurueck').disabled = K.i === 0;
      $('#kochen-weiter span').textContent = fertig ? 'Schließen' : K.i === n - 1 ? 'Fertig' : 'Weiter';
      $('#kochen-buehne').scrollTop = 0;
    };
    if (!richtung || reduziert()) { setze(); return; }
    el.classList.add(richtung > 0 ? 'raus-links' : 'raus-rechts');
    setTimeout(() => {
      el.style.transition = 'none';
      el.classList.remove('raus-links', 'raus-rechts');
      el.classList.add(richtung > 0 ? 'raus-rechts' : 'raus-links');
      setze();
      void el.offsetWidth;
      el.style.transition = '';
      el.classList.remove('raus-links', 'raus-rechts');
    }, 170);
  }
  function kochenWeiter() {
    if (!kochenFrei()) return;
    const n = S.aktuell.d.schritte.length;
    if (K.i >= n) { kochenSchliessen(); return; }
    schrittSetzen(K.i, true);
    K.i += 1;
    kochenZeigen(1);
  }
  function kochenZurueck() { if (K.i > 0 && kochenFrei()) { K.i -= 1; kochenZeigen(-1); } }
  function kochenZutaten() {
    const a = S.aktuell; if (!a || !a.d) return;
    const f = S.portionen / a.d.portionen;
    $('#kochen-zutaten-portionen').textContent = `für ${S.portionen} ${S.portionen === 1 ? 'Portion' : 'Portionen'}`;
    $('#kochen-zutaten-liste').innerHTML = a.d.zutaten.map((z) => `<li><b>${esc(menge(z.menge * f, z.einheit))}</b><span>${esc(z.zutat)}</span></li>`).join('');
  }

  // Bildschirm wach halten – nur wenn der Browser es kann und erlaubt; sonst ehrlich sagen.
  function wachText(zustand, t) { const b = $('#wach'); b.dataset.zustand = zustand; $('#wach-text').textContent = t; }
  async function wachHalten() {
    if (!('wakeLock' in navigator)) { wachText('nein', 'Bildschirm geht evtl. aus'); return; }
    if (K.wachAnfrage || document.visibilityState !== 'visible') return;   // läuft schon / im Hintergrund geht es nicht
    try {
      K.wachAnfrage = navigator.wakeLock.request('screen');
      const lock = await K.wachAnfrage;
      K.wachAnfrage = null;
      if (K.lock && !K.lock.released) { try { K.lock.release(); } catch (e) { /* egal */ } }
      K.lock = lock;
      if (!K.offen) { loslassen(); return; }
      wachText('an', 'Bildschirm bleibt an');
      K.lock.addEventListener('release', () => { if (K.offen) wachText('aus', 'Bildschirm-Sperre wieder aktiv'); });
    } catch (e) {
      K.wachAnfrage = null;
      wachText('nein', 'Bildschirm geht evtl. aus');
    }
  }
  function loslassen() { try { if (K.lock) K.lock.release(); } catch (e) { /* egal */ } K.lock = null; }
  function wachInfo() {
    const z = $('#wach').dataset.zustand;
    if (z === 'an') meldung('Der Bildschirm bleibt an, solange der Kochmodus offen ist.', 3200);
    else if (z === 'aus') wachHalten();
    else meldung('Dein Browser lässt die App den Bildschirm nicht wach halten. Tipp: die automatische Sperre in den Einstellungen solange verlängern.', 5200);
  }

  // Timer aus dem Schritt-Text („10 Minuten“, „1½ Stunden“, „20–25 Minuten“ → kleinere Zahl)
  const T = { ende: 0, min: 0, gid: null, takt: 0, klingelt: false, audio: null, piepTakt: 0 };
  // Der Timer steht im Gerätespeicher: wirft das iPhone die Seite im Hintergrund weg (Anruf, App-Wechsel), läuft er danach weiter.
  function timerMerken(endeZeit) {
    if (T.ende || T.klingelt) sp.schreiben('timer', { ende: T.ende || endeZeit || Date.now(), min: T.min, gid: T.gid, klingelt: T.klingelt });
    else sp.weg('timer');
  }
  function timerHolen() {
    const t = sp.lesen('timer', null);
    if (!t || typeof t.ende !== 'number' || !S.byId[t.gid] || !(t.min > 0)) { sp.weg('timer'); return; }
    const jetzt = Date.now();
    T.min = t.min; T.gid = t.gid;
    if (!t.klingelt && jetzt < t.ende) { T.ende = t.ende; clearInterval(T.takt); T.takt = setInterval(timerTick, 500); }
    else if (jetzt - t.ende < 3 * 3600e3) { T.ende = 0; T.klingelt = true; meldung(`Timer ${dauerText(t.min)} ist abgelaufen`, 4000); }
    else { sp.weg('timer'); return; }
    timerAnzeige();
  }
  // Ton: iOS hält den Klang nach Anruf/App-Wechsel an („interrupted“/„suspended“) – bei der nächsten Berührung wieder an.
  function tonBereit() {
    try {
      if (!T.audio) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) T.audio = new AC(); }
      if (T.audio && T.audio.state !== 'running' && T.audio.state !== 'closed') T.audio.resume().catch(() => {});
    } catch (e) { T.audio = null; }
  }
  function zeitenAus(s) {
    const rx = /(\d+(?:[,.]\d+)?½?|½)\s*(?:(?:–|-|bis)\s*\d+(?:[,.]\d+)?½?\s*)?(Minuten|Minute|Min\.?|Stunden|Stunde|Std\.?)(?![A-Za-zäöüÄÖÜß])/g;
    const out = []; let m;
    while ((m = rx.exec(s)) && out.length < 3) {
      let z = m[1];
      let v = z === '½' ? 0.5 : parseFloat(z.replace(',', '.').replace('½', '')) + (z.endsWith('½') && z !== '½' ? 0.5 : 0);
      if (/^St/i.test(m[2])) v *= 60;
      if (v >= 0.5 && v <= 720 && !out.some((x) => x === v)) out.push(v);
    }
    return out;
  }
  const dauerText = (min) => (min >= 60 ? `${de(min / 60)} Std` : `${de(min)} Min`);
  const uhr = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(x).padStart(2, '0'); };
  function timerKnoepfe() {
    const box = $('#kochen-timer');
    const a = S.aktuell; if (!a || !a.d || K.i >= a.d.schritte.length) { box.innerHTML = ''; return; }
    const zeiten = zeitenAus(a.d.schritte[K.i]);
    let h = '';
    if (T.ende || T.klingelt) h += `<button type="button" class="timer-knopf laeuft${T.klingelt ? ' klingelt' : ''}" data-timer="stopp"><svg aria-hidden="true"><use href="#i-wecker"/></svg><span class="timer-rest">${T.klingelt ? 'Abgelaufen – stoppen' : uhr(T.ende - Date.now()) + ' · stoppen'}</span></button>`;
    h += zeiten.filter((z) => !(T.ende && z === T.min && T.gid === a.id)).map((z) => `<button type="button" class="timer-knopf" data-timer="${z}"><svg aria-hidden="true"><use href="#i-wecker"/></svg>Timer ${dauerText(z)}</button>`).join('');
    if (h) h += '<p class="timer-hinweis">Der Timer zählt weiter, auch wenn du kurz die App wechselst. Klingeln kann er nur bei offener App und wenn das Telefon nicht stumm ist.</p>';
    box.innerHTML = h;
  }
  function timerStart(min) {
    tonBereit();
    const ersetzt = T.ende && !T.klingelt;
    clearInterval(T.piepTakt);
    T.ende = Date.now() + min * 60000; T.min = min; T.gid = S.aktuell ? S.aktuell.id : null; T.klingelt = false;
    clearInterval(T.takt); T.takt = setInterval(timerTick, 500);
    timerMerken();
    meldung(ersetzt ? `Timer ${dauerText(min)} läuft – der vorige ist gestoppt` : `Timer ${dauerText(min)} läuft`);
    timerAnzeige();
  }
  function timerStopp() {
    T.ende = 0; T.klingelt = false; clearInterval(T.takt); clearInterval(T.piepTakt);
    timerMerken();
    timerAnzeige();
  }
  function timerTick() {
    if (!T.ende) return;
    if (Date.now() >= T.ende) {
      const war = T.ende;
      T.ende = 0; T.klingelt = true; clearInterval(T.takt);
      timerMerken(war);
      piep(); let n = 0; clearInterval(T.piepTakt);
      T.piepTakt = setInterval(() => { if (!T.klingelt || ++n > 15) { clearInterval(T.piepTakt); return; } piep(); }, 1400);
      try { if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) { /* egal */ }
      meldung('Timer abgelaufen!', 4000);
    }
    timerAnzeige();
  }
  function timerAnzeige() {
    const laeuft = T.ende || T.klingelt;
    const pille = $('#timer-pille');
    pille.hidden = !laeuft || K.offen;
    pille.classList.toggle('klingelt', T.klingelt);
    $('#timer-pille-text').textContent = T.klingelt ? 'Timer abgelaufen' : laeuft ? uhr(T.ende - Date.now()) : '';
    if (K.offen) {
      const r = $('#kochen-timer .timer-rest');
      if (r && T.ende && !T.klingelt) r.textContent = uhr(T.ende - Date.now()) + ' · stoppen';
      else timerKnoepfeWennNoetig();
    }
  }
  let timerZustand = '';
  function timerKnoepfeWennNoetig() {
    const z = `${T.ende ? 1 : 0}${T.klingelt ? 1 : 0}${K.i}`;
    if (z !== timerZustand) { timerZustand = z; timerKnoepfe(); }
  }
  function piep() {
    const a = T.audio; if (!a) return;
    if (a.state !== 'running') { a.resume().then(() => { if (a.state === 'running') piepTon(a); }).catch(() => {}); return; }
    piepTon(a);
  }
  function piepTon(a) {
    try {
      const t = a.currentTime;
      for (let i = 0; i < 3; i++) {
        const o = a.createOscillator(), g = a.createGain();
        o.type = 'sine'; o.frequency.value = i === 2 ? 1046 : 880;
        g.gain.setValueAtTime(0.0001, t + i * 0.28);
        g.gain.exponentialRampToValueAtTime(0.35, t + i * 0.28 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.28 + 0.22);
        o.connect(g); g.connect(a.destination);
        o.start(t + i * 0.28); o.stop(t + i * 0.28 + 0.25);
      }
    } catch (e) { /* kein Ton möglich */ }
  }

  // ---------- Fuß ----------
  function fuss() {
    $('#fuss').innerHTML = `<details><summary>Über diese Sammlung</summary>
      <p>Von jedem Land das Gericht des Landes und dazu, was man dort sonst gern isst – bei großen Küchen bis zu zehn Gerichte. Warum gerade dieses Gericht für das Land steht, sagt die Länderseite unter „Warum dieses Gericht?“, mit Quellen. Alle Texte und Rezepte sind für diese App selbst geschrieben. Rezepte bekannter Köche stehen nur als Link drin.</p>
      <p>„Weltberühmt“ heißt: unter diesem Namen auf mehreren Kontinenten bekannt und auch außerhalb von Lokalen der Landesküche zu haben. Das ist eine Einschätzung nach den genannten Quellen, keine Messung.</p>
      <p>Die Geschichte ist nach bestem Wissen erzählt. Legenden und Unsicheres stehen als solche im Text („angeblich“, „Legende“). Hat ein Land kein festes Nationalgericht, sagt der Text das und nennt ein typisches Gericht. Streiten sich mehrere Länder um ein Gericht, steht es bei einem Land, und der Streit steht unter „Ursprung“.</p>
      <p>Nicht jede Angabe ließ sich online gegenprüfen – im Zweifel gilt die verlinkte Quelle.</p>
      <p>Die Länder sind die Mitglieder der Vereinten Nationen, dazu Taiwan. Länder auf zwei Kontinenten (Türkei, Russland, Zypern, Georgien, Armenien, Aserbaidschan) findest du unter beiden.</p>
      <p>Kochmodus: Den Bildschirm wach halten kann die App nur, wenn der Browser es erlaubt. Der Timer zählt weiter, auch wenn du kurz die App wechselst; klingeln kann er nur bei offener App. Favoriten, Haken und Portionen bleiben nur auf diesem Gerät.</p>
      </details><p class="fassung">Fassung ${FASSUNG} · Stand ${esc(S.index.stand || '')}</p>`;
  }

  // ---------- Ereignisse ----------
  function verdrahten() {
    let suchTakt = 0;
    const suche = $('#suche');
    suche.addEventListener('input', () => {
      S.suche = suche.value;
      $('#suche-x').hidden = !suche.value;
      clearTimeout(suchTakt); suchTakt = setTimeout(zeigeStartInhalt, 70);
    });
    suche.addEventListener('keydown', (e) => { if (e.key === 'Enter') suche.blur(); });
    $('#suche-x').addEventListener('click', () => { suche.value = ''; S.suche = ''; $('#suche-x').hidden = true; zeigeStartInhalt(); suche.focus(); });
    $('#chips').addEventListener('click', (e) => {
      if (e.target.closest('[data-welt]')) { setzeWelt(!S.welt); return; }
      const b = e.target.closest('[data-f]'); if (b) setzeFilter(b.dataset.f);
    });
    $('#start-inhalt').addEventListener('click', (e) => {
      if (e.target.closest('[data-welt-aus]')) { setzeWelt(false); return; }
      const b = e.target.closest('button[data-f]'); if (b) setzeFilter(b.dataset.f);
    });
    if (!('requestIdleCallback' in window)) window.requestIdleCallback = (f) => setTimeout(f, 200);
    $('#suche').addEventListener('focus', () => { ladeKurz().catch(() => {}); }, { once: true });
    // Herz auf jeder Gerichtkarte (Länderseite, weltberühmt, Suche, Highlights, Zufall)
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-fav]'); if (!b) return;
      e.preventDefault(); favUmschalten(b.dataset.fav);
    });
    // Daten schon beim Antippen holen (spart die Zeit bis zum Loslassen)
    document.addEventListener('pointerdown', (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#/g/"], a[href^="#/l/"]'); if (!a) return;
      const h = a.getAttribute('href');
      if (h.startsWith('#/l/')) { if (S.byIso[h.slice(4).toUpperCase()]) ladeLand(h.slice(4).toUpperCase()).catch(() => {}); return; }
      const g = S.byId[decodeURIComponent(h.slice(4))];
      if (g) ladeLand(g.land.i).catch(() => {});
    }, { passive: true });

    $('#zufall-knopf').addEventListener('click', zufallOeffnen);
    $('#zufall-nochmal').addEventListener('click', wuerfeln);
    $('#zufall-ansehen').addEventListener('click', zufallZu);
    $$('#zufall [data-zu]').forEach((b) => b.addEventListener('click', zufallZu));

    $('#seite').addEventListener('click', (e) => {
      const z = e.target.closest('.zutat');
      if (z) {
        const i = +z.dataset.zi; S.zutatHaken[i] = !S.zutatHaken[i]; z.setAttribute('aria-pressed', String(S.zutatHaken[i]));
        const an = Object.keys(S.zutatHaken).filter((k) => S.zutatHaken[k]).map(Number);
        if (an.length) sp.schreiben('zutaten.' + S.aktuell.id, an); else sp.weg('zutaten.' + S.aktuell.id);
        return;
      }
      const s = e.target.closest('.schritt');
      if (s) { const i = +s.dataset.si; schrittSetzen(i, !S.erledigt[i]); return; }
      const p = e.target.closest('[data-p]');
      if (p) { portionenAendern(+p.dataset.p); return; }
      const sm = e.target.closest('[data-ziel]');
      if (sm) { e.preventDefault(); const ziel = document.getElementById(sm.dataset.ziel); if (ziel) ziel.scrollIntoView({ behavior: reduziert() ? 'auto' : 'smooth', block: 'start' }); return; }
      if (e.target.closest('#schritte-weg')) {
        S.erledigt = S.erledigt.map(() => false); sp.weg('schritte.' + S.aktuell.id); $$('.schritt').forEach((b) => b.setAttribute('aria-pressed', 'false'));
        S.zutatHaken = {}; sp.weg('zutaten.' + S.aktuell.id); $$('.zutat').forEach((b) => b.setAttribute('aria-pressed', 'false'));
        schrittFortschritt(); return;
      }
      if (e.target.closest('#nochmal-laden')) { $('#g-spalten').innerHTML = '<div class="lade-block" style="margin-top:18px"></div>'; fuelleGericht(S.aktuell.id); }
    });
    let wegSperre = 0;
    $('#merk').addEventListener('click', (e) => {
      const b = e.target.closest('[data-weg]'); if (!b) return;
      const t = performance.now(); if (t < wegSperre) return; wegSperre = t + 400;
      S.fav = S.fav.filter((x) => x !== b.dataset.weg); favSchreiben(); merkZahl(); zeigeMerk();
      meldung('Aus den Favoriten genommen');
    });
    $('#aktion-merken').addEventListener('click', () => { if (S.aktuell) favUmschalten(S.aktuell.id); });
    $('#aktion-kochen').addEventListener('click', () => {
      const a = S.aktuell; if (!a) return;
      if (!a.d) { meldung('Rezept lädt noch …'); return; }
      K.gepusht = true; location.hash = '#/g/' + a.id + '/kochen';
    });

    $('#kochen-zu').addEventListener('click', kochenSchliessen);
    $('#kochen-weiter').addEventListener('click', kochenWeiter);
    $('#kochen-zurueck').addEventListener('click', kochenZurueck);
    $('#wach').addEventListener('click', wachInfo);
    const zutatenSchalter = (auf) => { $('#kochen-zutaten').hidden = !auf; $('#kochen-zutaten-knopf').setAttribute('aria-expanded', String(auf)); };
    $('#kochen-zutaten-knopf').addEventListener('click', () => zutatenSchalter($('#kochen-zutaten').hidden));
    $('#kochen-zutaten-zu').addEventListener('click', () => zutatenSchalter(false));
    $('#kochen-timer').addEventListener('click', (e) => {
      const b = e.target.closest('[data-timer]'); if (!b) return;
      if (b.dataset.timer === 'stopp') timerStopp(); else timerStart(+b.dataset.timer);
    });
    const pille = () => {
      if (T.klingelt) { timerStopp(); return; }
      if (T.gid) { K.gepusht = true; location.hash = '#/g/' + T.gid + '/kochen'; }
    };
    $('#timer-pille').addEventListener('click', pille);
    $('#timer-pille').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pille(); } });
    // Sprunglink „Zum Inhalt“ (Tastatur): nur den Fokus setzen – als Adresse #ansicht hätte er das Gericht geschlossen
    $('.sprung').addEventListener('click', (e) => { e.preventDefault(); $('#ansicht').focus(); });
    // Zurück: dorthin, wo man herkam
    $('#zurueck').addEventListener('click', (e) => {
      e.preventDefault();
      if (verlauf.length >= 2) history.back(); else location.hash = '#/';
    });
    // Läuft ein Timer, macht die nächste Berührung den Ton wieder bereit (nach Anruf/Neuladen)
    document.addEventListener('pointerup', () => { if (T.ende || T.klingelt) tonBereit(); }, { capture: true, passive: true });
    // Wischen im Kochmodus
    let start = null;
    const buehne = $('#kochen-buehne');
    buehne.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY }; });
    buehne.addEventListener('pointerup', (e) => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y; start = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0) kochenWeiter(); else kochenZurueck(); }
    });
    buehne.addEventListener('pointercancel', () => { start = null; });

    document.addEventListener('keydown', (e) => {
      if (K.offen) {
        if (e.key === 'Escape') { if (!$('#kochen-zutaten').hidden) zutatenSchalter(false); else kochenSchliessen(); }
        else if (e.key === 'ArrowRight') kochenWeiter();
        else if (e.key === 'ArrowLeft') kochenZurueck();
      } else if (!$('#zufall').hidden && e.key === 'Escape') zufallZu();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        if (K.offen && (!K.lock || K.lock.released)) wachHalten();
        if (T.audio && (T.ende || T.klingelt)) tonBereit();
        timerTick();
      }
    });
    window.addEventListener('hashchange', () => { zufallZu(); route(); });
    let tick = false;
    window.addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { tick = false; $('#kopf').classList.toggle('mit-linie', window.scrollY > 4); });
    }, { passive: true });
    const netz = () => { $('#offline').hidden = navigator.onLine !== false; };
    window.addEventListener('online', netz); window.addEventListener('offline', netz); netz();
  }

  async function los() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    verdrahten();
    merkZahl();
    try {
      await ladeIndex();
    } catch (e) {
      $('#start-inhalt').innerHTML = `<div class="fehler-box"><p><b>Die Länderliste konnte nicht geladen werden.</b></p><p>Bitte Verbindung prüfen.</p><button type="button" class="knopf erst" onclick="location.reload()">Neu laden</button></div>`;
      return;
    }
    const gerichte = S.gerichte.length;
    $('#zahlen').textContent = `${S.laender.length} Länder · ${gerichte} Gerichte · 6 Kontinente`;
    merkZahl();
    renderChips();
    zeigeStartInhalt();
    fuss();
    timerHolen();
    route();
    requestIdleCallback(() => ladeKurz().catch(() => {}), { timeout: 1500 });
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      const anmelden = () => navigator.serviceWorker.register('sw.js').catch(() => {});
      if (document.readyState === 'complete') anmelden(); else window.addEventListener('load', anmelden);
    }
  }
  los();
})();
