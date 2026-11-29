/* Nur das Beste – je Bereich die Beste Wahl, dazu Preis-Leistung und Geheimtipp. Ohne Abhängigkeiten, ohne Tracking. */
'use strict';
(() => {
  const D = document;
  const main = D.getElementById('inhalt');
  const VERSION = D.documentElement.dataset.v || 'dev';

  // ---------- Helfer ----------
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ESC[c]);
  const txt = (v) => (typeof v === 'string' ? v : typeof v === 'number' && isFinite(v) ? String(v) : '');
  const arr = (v) => (Array.isArray(v) ? v : []);
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
  const okUrl = (u) => (typeof u === 'string' && /^https?:\/\/[^\s"'<>\\]+$/i.test(u) ? u : '');
  const idOk = (v) => typeof v === 'string' && /^[a-z0-9-]{1,80}$/.test(v);
  const dateiOk = (v) => typeof v === 'string' && /^daten\/[ab]\/[a-z0-9-]+\.json(\?v=[\w-]+)?$/.test(v);
  const freiOk = (v) => typeof v === 'string' && /^daten\/buecher-frei\.json(\?v=[\w-]+)?$/.test(v);
  const ohneKlammer = (t) => txt(t).replace(/\s*\([^)]*\)\s*$/, '');
  const norm = (t) => txt(t).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const zahlOk = (n) => typeof n === 'number' && isFinite(n);
  function euro(n) {
    if (!zahlOk(n)) return '';
    if (n === 0) return 'kostenlos';
    const f = n % 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 };
    return 'ca. ' + n.toLocaleString('de-DE', f) + ' €';
  }
  const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function monat(ym) {
    const m = /^(\d{4})-(\d{2})$/.exec(txt(ym));
    return m && +m[2] >= 1 && +m[2] <= 12 ? MONATE[+m[2] - 1] + ' ' + m[1] : '';
  }
  function datum(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(txt(iso));
    return m ? `${+m[3]}.${+m[2]}.${m[1]}` : '';
  }

  const speicher = {
    lies(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    schreib(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    weg(k) { try { localStorage.removeItem(k); } catch (e) { /* egal */ } },
  };

  const jsonCache = new Map();
  function holeJson(url) {
    if (jsonCache.has(url)) return jsonCache.get(url);
    const p = fetch(url, { credentials: 'same-origin' }).then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
    jsonCache.set(url, p);
    p.catch(() => jsonCache.delete(url));
    return p;
  }

  // ---------- Symbole (selbst gezeichnet) ----------
  const PFAD = {
    musik: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 11h19M7 11v8M12 11v8M17 11v8"/><circle cx="6.5" cy="8" r=".9"/><circle cx="10" cy="8" r=".9"/><path d="M14 8h4.5"/>',
    regler: '<path d="M6 3v18M12 3v18M18 3v18"/><rect x="3.8" y="13" width="4.4" height="3" rx="1" fill="currentColor"/><rect x="9.8" y="6" width="4.4" height="3" rx="1" fill="currentColor"/><rect x="15.8" y="10" width="4.4" height="3" rx="1" fill="currentColor"/>',
    kamera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/>',
    brille: '<path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4l-2-2.5h-2L9 17H5a2 2 0 0 1-2-2z"/><path d="M3 11H1.5M22.5 11H21"/>',
    app: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/><rect x="8.5" y="6" width="2.6" height="2.6" rx=".6"/><rect x="12.9" y="6" width="2.6" height="2.6" rx=".6"/><rect x="8.5" y="10.4" width="2.6" height="2.6" rx=".6"/><rect x="12.9" y="10.4" width="2.6" height="2.6" rx=".6"/>',
    topf: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 10h20M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3"/>',
    werkzeug: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    kreuz: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M5.5 12h3l1.5-2.5 2 5 1.5-2.5h5"/>',
    hantel: '<path d="M6.5 7v10M17.5 7v10M4 9v6M20 9v6M6.5 12h11"/>',
    tasse: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10.5h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3.5c0 1.5 1 1.5 1 3M12 3.5c0 1.5 1 1.5 1 3"/>',
    buegel: '<path d="M10 5.5a2 2 0 1 1 2 2"/><path d="M12 7.5v1.5l-9 6.5a1 1 0 0 0 .6 1.8h16.8a1 1 0 0 0 .6-1.8L12 9"/>',
    buch: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H19v-3"/><path d="M8 7h7"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>',
    stern: '<path d="M12 3l2.4 5.6 6.1.7-4.6 4 1.4 6-5.3-3.2-5.3 3.2 1.4-6-4.6-4 6.1-.7z"/>',
    birne: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1v.1h5v-.1c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    muenze: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    stecker: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>',
    herz: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    lupe: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    kreuzchen: '<path d="M6 6l12 12M18 6L6 18"/>',
    merk: '<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    zurueck: '<path d="M15 5l-7 7 7 7"/>',
    extern: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    waage: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
    schluessel: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16.5 6.5l3 3"/>',
    funke: '<path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z" fill="currentColor"/>',
    q_reddit: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><circle cx="9" cy="10.5" r=".8" fill="currentColor"/><circle cx="15" cy="10.5" r=".8" fill="currentColor"/>',
    q_test: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 13l2.5 2.5 4.5-5"/>',
    q_hersteller: '<path d="M3 21V10l5 3v-3l5 3V7l5 3v11z"/><path d="M2 21h20"/>',
    q_presse: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 9h6M7 12h10M7 15h10"/>',
    q_info: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  };
  const KELCH = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#s-kelch"/></svg>';
  function svg(name, extra) {
    if (name === 'kelch' || !PFAD[name]) return KELCH;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra || ''}>${PFAD[name]}</svg>`;
  }
  const symbol = (name) => `<span class="sym-rahmen sym">${svg(name)}</span>`;
  const Q_TITEL = { reddit: 'Reddit / Community', test: 'Test', hersteller: 'Hersteller', presse: 'Presse', info: 'Weitere Quelle' };

  // ---------- Zustand ----------
  let INDEX = null;
  let SUCHE = null;
  let AB18 = null;
  let ab18Sitzung = false;
  let renderToken = 0;
  let aktBereich = null; // { meta, daten, ab18 }
  let letzterHash = '';
  let linkKlick = false;
  let startZ = null;
  const scrollStand = new Map();

  const PREISE = [
    { id: 'alle', t: 'Alle Preise' },
    { id: '50', t: 'bis 50 €', max: 50 },
    { id: '200', t: 'bis 200 €', max: 200 },
    { id: '1000', t: 'bis 1.000 €', max: 1000 },
    { id: 'mehr', t: 'über 1.000 €', min: 1000.01 },
  ];
  const preisVon = (id) => PREISE.find((p) => p.id === id) || PREISE[0];
  let preisFilter = preisVon(txt(speicher.lies('gral.preis', 'alle'))).id;
  let freiFilter = false;
  function passtPreis(preise, id) {
    const f = preisVon(id);
    if (f.id === 'alle') return true;
    return arr(preise).some((p) => zahlOk(p) && (f.max == null || p <= f.max) && (f.min == null || p >= f.min));
  }

  // ---------- Merkliste ----------
  const MERK = { normal: 'gral.merk', ab18: 'gral.merk18' };
  function merkListe(ab18) {
    return arr(speicher.lies(ab18 ? MERK.ab18 : MERK.normal, [])).filter((m) => obj(m) && idOk(m.b) && idOk(m.k));
  }
  function istGemerkt(ab18, b, k) { return merkListe(ab18).some((m) => m.b === b && m.k === k); }
  function merkUmschalten(ab18, eintrag) {
    let l = merkListe(ab18);
    const da = l.some((m) => m.b === eintrag.b && m.k === eintrag.k);
    l = da ? l.filter((m) => !(m.b === eintrag.b && m.k === eintrag.k)) : [eintrag].concat(l).slice(0, 300);
    if (!speicher.schreib(ab18 ? MERK.ab18 : MERK.normal, l)) zeigeHinweis('Die Merkliste kann auf diesem Gerät nicht gespeichert werden.');
    merkZahl();
    return !da;
  }
  function merkZahl() {
    const el = D.getElementById('merk-zahl');
    if (!el) return;
    const n = merkListe(false).length;
    el.textContent = String(n);
    el.hidden = n === 0;
  }

  // ---------- Hinweis-Leiste ----------
  let hinweisTimer = 0;
  function zeigeHinweis(text, knopfText, aktion) {
    const el = D.getElementById('hinweis');
    if (!el) return;
    el.innerHTML = `<span>${esc(text)}</span>` + (knopfText ? `<button type="button" class="knopf gold">${esc(knopfText)}</button>` : '');
    el.hidden = false;
    const b = el.querySelector('button');
    if (b && aktion) b.addEventListener('click', aktion, { once: true });
    clearTimeout(hinweisTimer);
    if (!knopfText) hinweisTimer = setTimeout(() => { el.hidden = true; }, 3500);
  }

  // ---------- Daten prüfen ----------
  function pruefeIndex(d) {
    const o = obj(d) || {};
    const bereiche = arr(o.bereiche).filter((b) => obj(b) && idOk(b.id) && txt(b.name) && dateiOk(b.datei)).map((b) => ({
      id: b.id, name: txt(b.name), titel: txt(b.titel) || txt(b.name), unter: txt(b.unter), stand: txt(b.stand),
      symbol: txt(b.symbol) || 'kelch', anzahl: zahlOk(b.anzahl) ? b.anzahl : 0, geprueft: txt(b.geprueft), datei: b.datei,
      e: obj(b.e) && txt(b.e.p) ? b.e : null,
    }));
    const zaehl = {};
    bereiche.forEach((b) => { zaehl[b.titel] = (zaehl[b.titel] || 0) + 1; });
    bereiche.forEach((b) => {
      const doppelt = zaehl[b.titel] > 1 && b.unter;
      b.kurz = doppelt ? b.titel + ' – ' + b.unter : b.titel;
      b.anzeige = doppelt ? b.unter : b.titel;
      b.ober = doppelt ? b.titel : '';
    });
    const ids = new Set(bereiche.map((b) => b.id));
    const gruppen = arr(o.gruppen).filter((g) => obj(g) && txt(g.t)).map((g) => ({ t: txt(g.t), ids: arr(g.ids).filter((i) => ids.has(i)) }))
      .filter((g) => g.ids.length);
    const drin = new Set(gruppen.flatMap((g) => g.ids));
    const rest = bereiche.filter((b) => !drin.has(b.id)).map((b) => b.id);
    if (rest.length) gruppen.push({ t: gruppen.length ? 'Weitere Bereiche' : 'Bereiche', ids: rest });
    const buecher = arr(o.buecher).filter((x) => obj(x) && txt(x.t)).slice(0, 20);
    const vr = obj(o.vr_frage);
    return {
      stand: txt(o.stand), gebaut: txt(o.gebaut), bereiche,
      neu: arr(o.neu).filter((n) => obj(n) && idOk(n.b) && idOk(n.k) && txt(n.n)),
      suche: /^daten\/suche\.json(\?v=[\w-]+)?$/.test(txt(o.suche)) ? o.suche : 'daten/suche.json',
      vr: vr && txt(vr.frage) ? vr : null,
      kategorien: zahlOk(o.kategorien) ? o.kategorien : bereiche.reduce((s, b) => s + b.anzahl, 0),
      gruppen, buecher, frei: freiOk(o.frei) ? o.frei : '', freiN: zahlOk(o.frei_n) ? o.frei_n : 0,
    };
  }
  function pruefeBereich(d, meta) {
    const o = obj(d) || {};
    const kategorien = arr(o.kategorien).filter((k) => obj(k) && idOk(k.id) && txt(k.name) && arr(k.plaketten).some((p) => obj(p) && txt(p.produkt)));
    return {
      id: meta.id, name: meta.name, titel: meta.titel, unter: meta.unter, stand: txt(o.stand) || meta.stand, symbol: meta.symbol,
      einzig: txt(o.einzig) || 'Das kann nur er', art: txt(o.art), hinweise: arr(o.hinweise).map(txt).filter(Boolean),
      beschreibung: txt(o.beschreibung), extras: arr(o.extras).filter(obj), kategorien, vr: o.vr_frage === true,
      essenz: obj(o.essenz) && txt(o.essenz.produkt) ? o.essenz : null, frei: o.frei === true,
    };
  }
  function bereichMeta(id, ab18) {
    const liste = ab18 ? (AB18 ? AB18.bereiche : []) : (INDEX ? INDEX.bereiche : []);
    return liste.find((b) => b.id === id) || null;
  }
  async function ladeBereich(meta) {
    return pruefeBereich(await holeJson(meta.datei), meta);
  }
  function suchEintraege(liste, bereiche) {
    const namen = new Map(bereiche.map((b) => [b.id, b]));
    return arr(liste).filter((e) => Array.isArray(e) && idOk(e[0]) && idOk(e[1]) && txt(e[2]) && namen.has(e[0])).map((e) => {
      const b = namen.get(e[0]);
      return {
        b: e[0], k: e[1], n: txt(e[2]), g: txt(e[3]), pl: txt(e[4]), gt: txt(e[5]), pr: arr(e[7]), bn: b.kurz, sym: b.symbol,
        nameN: ' ' + norm(e[2]), prodN: ' ' + norm([e[3], e[4], e[5]].map(txt).join(' ')), bereichN: ' ' + norm(b.name), x: ' ' + txt(e[6]),
      };
    });
  }
  async function ladeSuche() {
    if (SUCHE) return SUCHE;
    const d = await holeJson(INDEX.suche);
    SUCHE = suchEintraege(obj(d) ? d.e : [], INDEX.bereiche);
    return SUCHE;
  }
  async function ladeAb18() {
    if (AB18) return AB18;
    const d = obj(await holeJson('daten/ab18-index.json')) || {};
    const idx = pruefeIndex({ bereiche: d.bereiche });
    AB18 = { bereiche: idx.bereiche, suche: suchEintraege(d.suche, idx.bereiche) };
    return AB18;
  }

  // ---------- Suche ----------
  function wortVarianten(w) {
    const v = [w];
    if (w.length >= 5) {
      for (const end of ['en', 'er', 'es', 'n', 's', 'e']) {
        if (w.endsWith(end) && w.length - end.length >= 4) { v.push(w.slice(0, -end.length)); break; }
      }
    }
    return v;
  }
  function suchen(liste, q, bereich, preis) {
    const woerter = norm(q).split(' ').filter(Boolean).slice(0, 8);
    const aus = [];
    for (const e of liste) {
      if (bereich && e.b !== bereich) continue;
      if (!passtPreis(e.pr, preis)) continue;
      let punkte = 0;
      let ok = true;
      for (const w of woerter) {
        let p = 0;
        for (const v of wortVarianten(w)) {
          if (e.nameN.includes(' ' + v)) p = Math.max(p, 10);
          else if (e.nameN.includes(v)) p = Math.max(p, 7);
          else if (e.prodN.includes(v)) p = Math.max(p, e.prodN.includes(' ' + v) ? 6 : 4);
          else if (e.bereichN.includes(v)) p = Math.max(p, 3);
          else if (e.x.includes(v)) p = Math.max(p, 2);
          if (p) break;
        }
        if (!p) { ok = false; break; }
        punkte += p;
      }
      if (ok) aus.push({ e, punkte });
    }
    if (woerter.length) aus.sort((a, b) => b.punkte - a.punkte);
    return aus.map((x) => x.e);
  }
  function trefferHtml(e, ab18) {
    const preis = euro(arr(e.pr)[0]);
    const href = (ab18 ? '#/ab18/b/' : '#/b/') + e.b + '/' + e.k;
    return `<li><a class="treffer" href="${href}">${symbol(e.sym)}<span><span class="treffer-name">${esc(e.n)}</span>` +
      `<span class="treffer-unter">${esc(e.bn)}</span><span class="treffer-gral">Beste Wahl: ${esc(e.g)}</span></span>` +
      (preis ? `<span class="treffer-preis">${esc(preis)}</span>` : '') + '</a></li>';
  }

  // ---------- Bausteine ----------
  const ROLLE = {
    gral: 'Beste Wahl', pl: 'Preis-Leistung', gt: 'Geheimtipp', fach: 'Fach-Standardwerk', einsteiger: 'Einsteiger',
    profi: 'Profi', leise: 'Am leisesten', erbe: 'Heute kaufen', umdenker: 'Der Umdenker', pflicht: 'Pflicht', wissen: 'Wissen',
  };
  const ROLLE_UNTER = {
    gral: 'Für die meisten das Richtige', umdenker: 'Hat das Denken verändert', pl: 'Das meiste fürs Geld',
    gt: 'Weniger bekannt, aber stark', fach: 'Für Fachleute', einsteiger: 'Zum Einstieg', profi: 'Für Profis',
    leise: 'Wenn es leise sein muss', erbe: 'Das Erbe heute', pflicht: 'Gehört dazu', wissen: 'Gut zu wissen',
  };
  const ROLLE_SYM = { gral: 'kelch', umdenker: 'kelch', pl: 'waage', gt: 'schluessel' };
  function linkKnopf(l, gold) {
    const u = okUrl(obj(l) && l.u);
    if (!u) return '';
    const t = txt(l.t) || 'Link';
    const voll = txt(l.v);
    return `<a class="knopf${gold ? ' gold' : ''}" href="${esc(u)}" target="_blank" rel="noopener noreferrer nofollow"${voll && voll !== t ? ` title="${esc(voll)}"` : ''}>${esc(t)}${svg('extern')}</a>`;
  }
  function knoepfe(links) {
    const l = arr(links).filter((x) => obj(x) && okUrl(x.u));
    if (!l.length) return '';
    return '<div class="knoepfe">' + l.map((x, i) => linkKnopf(x, i === 0 && /hersteller|offizielle/i.test(txt(x.t) + ' ' + txt(x.v)))).join('') + '</div>';
  }
  function faktenHtml(f) {
    const l = arr(f).filter((p) => Array.isArray(p) && txt(p[0]) && txt(p[1]));
    if (!l.length) return '';
    const dl = (x) => '<dl class="fakten">' + x.map((p) => `<dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd>`).join('') + '</dl>';
    if (l.length <= 4) return dl(l);
    return `<details class="klapp"><summary>Daten <span class="anz">(${l.length})</span></summary><div class="klapp-inhalt">${dl(l)}</div></details>`;
  }
  function bildHtml(b) {
    const o = obj(b);
    const u = o && okUrl(o.u);
    if (!u) return '';
    const lizenz = txt(o.lizenz);
    if (!lizenz) return '';
    const seite = okUrl(o.seite);
    const wer = txt(o.urheber);
    return `<figure class="bild"><img src="${esc(u)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
      `<figcaption>Bild: ${esc(wer || 'Urheber unbekannt')} · ${esc(lizenz)}${seite ? ` · <a href="${esc(seite)}" target="_blank" rel="noopener noreferrer">Quelle</a>` : ''}</figcaption></figure>`;
  }
  function essenzBildHtml(e, symName) {
    const b = obj(e.bild);
    const u = b && okUrl(b.u);
    const fl = okUrl(e.foto_link);
    if (u && txt(b.lizenz)) {
      const lu = okUrl(b.lizenz_u);
      const seite = okUrl(b.seite);
      const lizenz = lu ? `<a href="${esc(lu)}" target="_blank" rel="noopener noreferrer">${esc(b.lizenz)}</a>` : esc(b.lizenz);
      return `<figure class="bild essenz-bild"><img src="${esc(u)}" alt="${esc(txt(b.zeigt) || e.produkt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
        `<figcaption><span class="urheber">Bild: ${esc(txt(b.urheber) || 'Urheber unbekannt')}</span> · <span class="lizenz">${lizenz}</span>` +
        `${seite ? ` · <a href="${esc(seite)}" target="_blank" rel="noopener noreferrer">Quelle</a>` : ''}` +
        `${txt(b.zeigt) ? `<span class="zeigt">Zu sehen: ${esc(b.zeigt)}</span>` : ''}` +
        `${fl ? `<a class="foto-link" href="${esc(fl)}" target="_blank" rel="noopener noreferrer nofollow">Fotos beim Hersteller${svg('extern')}</a>` : ''}</figcaption></figure>`;
    }
    return `<div class="essenz-ohne-bild"><span class="sym-rahmen sym gross">${svg(symName)}</span>` +
      (fl ? `<a class="knopf" href="${esc(fl)}" target="_blank" rel="noopener noreferrer nofollow">Foto beim Hersteller${svg('extern')}</a>` :
        '<span class="klein">Kein frei lizenziertes Foto vorhanden.</span>') + '</div>';
  }
  function essenzHtml(e, b, ab18) {
    if (!obj(e) || !txt(e.produkt)) return '';
    const preis = euro(e.preis);
    const katLink = idOk(e.k) && b.kategorien.some((k) => k.id === e.k) ? `${ab18 ? '#/ab18/b/' : '#/b/'}${b.id}/${e.k}` : '';
    let h = `<section class="essenz" aria-labelledby="ess-titel"><div class="essenz-band"><span class="nr1-abzeichen">` +
      `<span class="nr">Nr. 1</span>${svg('merk', ' fill="currentColor"')}Beste Wahl im Bereich</span></div>`;
    h += `<div class="essenz-koerper">${essenzBildHtml(e, b.symbol)}<div class="essenz-text">`;
    if (txt(e.kn)) h += `<p class="essenz-kat">${esc(e.kn)}</p>`;
    h += `<h2 id="ess-titel">${esc(e.produkt)}</h2>`;
    if (txt(e.hersteller)) h += `<p class="p-herst">${esc(e.hersteller)}</p>`;
    if (preis) h += `<p class="essenz-preis">${esc(preis)}</p>`;
    if (txt(e.warum)) h += `<p class="essenz-warum">${esc(e.warum)}</p>`;
    const links = arr(e.links).filter((x) => obj(x) && okUrl(x.u));
    h += '<div class="knoepfe">' + links.map((x, i) => linkKnopf(x, i === 0 && /hersteller|offizielle/i.test(txt(x.t) + ' ' + txt(x.v)))).join('') +
      (katLink ? `<a class="knopf" href="${katLink}">Vergleich in der Kategorie</a>` : '') + '</div>';
    h += '</div></div>';
    const q = obj(e.quelle);
    const sp = obj(e.spar);
    if (q || sp) {
      h += '<div class="essenz-spar">';
      if (q && txt(q.wo)) {
        const qp = euro(q.preis);
        h += `<div class="spar-box quelle"><h3>${svg('waage')}Günstigste Quelle</h3>${qp ? `<p class="spar-preis">${esc(qp)}</p>` : ''}` +
          `<p>${esc(q.wo)}</p>${txt(q.stand) ? `<p class="klein">${esc(q.stand)}</p>` : ''}` +
          (okUrl(q.u) ? `<a class="knopf" href="${esc(q.u)}" target="_blank" rel="noopener noreferrer nofollow">Preise ansehen${svg('extern')}</a>` : '') + '</div>';
      }
      if (sp && txt(sp.text)) {
        h += `<div class="spar-box umweg"><h3>${svg('schluessel')}Spar-Umweg</h3>${txt(sp.ersparnis) ? `<p class="ersparnis">Ersparnis: ${esc(sp.ersparnis)}</p>` : ''}` +
          `<p>${esc(sp.text)}</p>${txt(sp.belegt) ? `<p class="klein">Belegt: ${esc(sp.belegt)}</p>` : ''}` +
          (okUrl(sp.u) ? `<a class="knopf" href="${esc(sp.u)}" target="_blank" rel="noopener noreferrer nofollow">Quelle${svg('extern')}</a>` : '') + '</div>';
      }
      h += '</div>';
    }
    let mehr = '';
    if (txt(e.herkunft)) mehr += klapp('Wie es dazu kam', 0, `<p>${esc(e.herkunft)}</p>`);
    const ak = arr(e.aehnlich).filter((p) => Array.isArray(p) && txt(p[0]));
    if (ak.length) mehr += klapp('Ähnliche Konzepte', ak.length, '<dl class="paare">' + ak.map((p) => `<dt>${esc(p[0])}</dt><dd>${esc(txt(p[1]))}</dd>`).join('') + '</dl>');
    if (mehr) h += `<div class="mehr">${mehr}</div>`;
    return h + '</section>';
  }
  function plaketteHtml(p, einzigLabel, erste) {
    if (!obj(p) || !txt(p.produkt)) return '';
    const r = ROLLE[p.r] ? p.r : 'gral';
    const sym = ROLLE_SYM[r] ? svg(ROLLE_SYM[r]) : svg('stern');
    const nr1 = erste && (r === 'gral' || r === 'umdenker');
    let h = `<section class="plakette r-${r}${erste ? ' nr1' : ''}"><div class="baender">` +
      (nr1 ? '<span class="nr">Nr. 1</span>' : '') + `<span class="band">${sym}${esc(ROLLE[r])}</span>` +
      (ROLLE_UNTER[r] ? `<span class="band-unter">${esc(ROLLE_UNTER[r])}</span>` : '') + '</div>';
    h += `<h3 class="p-name">${esc(p.produkt)}</h3>`;
    if (txt(p.hersteller)) h += `<p class="p-herst">${esc(p.hersteller)}</p>`;
    const preis = euro(p.preis);
    if (preis || txt(p.preis_hinweis)) h += `<p class="p-preis">${esc(preis)}${txt(p.preis_hinweis) ? `<small>${esc(p.preis_hinweis)}</small>` : ''}</p>`;
    if (txt(p.warum)) h += `<p class="p-warum">${esc(p.warum)}</p>`;
    h += bildHtml(p.bild);
    const e = obj(p.einzig);
    if (e && txt(e.kann)) {
      h += `<div class="einzig"><div class="einzig-band">${svg('funke')}${esc(einzigLabel)}</div><p>${esc(e.kann)}</p>` +
        (txt(e.gegen) ? `<p class="gegen"><strong>Im Vergleich:</strong> ${esc(e.gegen)}</p>` : '') +
        (txt(e.beleg) ? `<p class="beleg">Beleg: ${esc(e.beleg)}</p>` : '') + '</div>';
    }
    if (txt(p.schwoeren)) h += `<blockquote class="schwoeren"><strong>Darauf schwören die Leute</strong>${esc(p.schwoeren)}</blockquote>`;
    h += faktenHtml(p.fakten);
    h += knoepfe(p.links);
    return h + '</section>';
  }
  function klapp(titel, anzahl, inhalt, offen) {
    if (!inhalt) return '';
    return `<details class="klapp"${offen ? ' open' : ''}><summary>${esc(titel)}${anzahl ? ` <span class="anz">(${anzahl})</span>` : ''}</summary><div class="klapp-inhalt">${inhalt}</div></details>`;
  }
  function punkteHtml(l, klasse) {
    const x = arr(l).map(txt).filter(Boolean);
    return x.length ? `<ul class="punkte ${klasse || ''}">` + x.map((t) => `<li>${esc(t)}</li>`).join('') + '</ul>' : '';
  }
  function paareHtml(l) {
    const x = arr(l).filter((p) => Array.isArray(p) && txt(p[0]) && txt(p[1]));
    return x.length ? '<dl class="paare">' + x.map((p) => `<dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd>`).join('') + '</dl>' : '';
  }
  function tabelleHtml(t) {
    const o = obj(t);
    if (!o) return '';
    const kopf = arr(o.kopf).map(txt);
    const zeilen = arr(o.zeilen).filter(Array.isArray);
    if (!kopf.length || !zeilen.length) return '';
    return '<div class="tabelle-huelle"><table><thead><tr>' + kopf.map((k) => `<th scope="col">${esc(k)}</th>`).join('') + '</tr></thead><tbody>' +
      zeilen.map((z) => '<tr>' + kopf.map((_, i) => `<td>${esc(txt(z[i]))}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
  }
  function quellenHtml(q) {
    const l = arr(q).filter((x) => obj(x) && (txt(x.t) || okUrl(x.u)));
    if (!l.length) return '';
    return '<ul class="quellen">' + l.map((x) => {
      const a = Q_TITEL[x.a] ? x.a : 'info';
      const u = okUrl(x.u);
      const t = esc(txt(x.t) || u);
      return `<li><span class="q-sym ${a}" title="${Q_TITEL[a]}">${svg('q_' + a)}<span class="vh">${Q_TITEL[a]}:</span></span>` +
        `<span>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer nofollow">${t}</a>` : t}</span></li>`;
    }).join('') + '</ul>';
  }
  function quellenZeile(q) {
    const z = {};
    arr(q).forEach((x) => { if (obj(x)) { const a = Q_TITEL[x.a] ? x.a : 'info'; z[a] = (z[a] || 0) + 1; } });
    const teile = ['reddit', 'test', 'hersteller', 'presse', 'info'].filter((a) => z[a]);
    if (!teile.length) return '';
    return '<span class="q-zeile" aria-label="Quellen">' + teile.map((a) => `<span class="q-sym ${a}" title="${Q_TITEL[a]}: ${z[a]}">${svg('q_' + a)}</span>`).join('') + '</span>';
  }
  function alternativenHtml(l) {
    const x = arr(l).filter((a) => obj(a) && txt(a.produkt));
    if (!x.length) return '';
    return '<ul class="alt-liste">' + x.map((a) => {
      const preis = euro(a.preis);
      const zus = [txt(a.hersteller), txt(a.jahr), txt(a.fsk) ? 'FSK ' + txt(a.fsk).replace(/^FSK\s*/i, '') : ''].filter(Boolean).join(', ');
      const si = obj(a.siehe);
      const siMeta = si && idOk(si.b) && idOk(si.k) ? bereichMeta(si.b, false) : null;
      return `<li><span class="alt-name">${esc(a.produkt)}</span>${zus ? ` <span class="alt-zus">(${esc(zus)})</span>` : ''}` +
        (preis ? `<span class="alt-preis">${esc(preis)}</span>` : '') + (txt(a.wofuer) ? `<span class="alt-wofuer">${esc(a.wofuer)}</span>` : '') +
        (siMeta ? `<a class="alt-siehe" href="#/b/${si.b}/${si.k}">Hauptplatz: ${esc(txt(si.n) || 'Kategorie')} (${esc(siMeta.kurz)})</a>` : '') +
        (arr(a.links).length ? knoepfe(a.links) : '') + '</li>';
    }).join('') + '</ul>';
  }
  function karteHtml(k, b, ab18, ziel) {
    const gemerkt = istGemerkt(ab18, b.id, k.id);
    let h = `<article class="karte${ziel ? ' ziel' : ''}" id="k-${esc(k.id)}" data-k="${esc(k.id)}">`;
    h += `<div class="karte-kopf"><div><h2>${esc(k.name)}</h2>${txt(k.warum) ? `<p class="warum">${esc(k.warum)}</p>` : ''}</div>` +
      `<button type="button" class="merk" data-aktion="merk" data-k="${esc(k.id)}" aria-pressed="${gemerkt}" aria-label="${gemerkt ? 'Von der Merkliste nehmen' : 'Auf die Merkliste'}: ${esc(k.name)}">${svg('merk', gemerkt ? ' fill="currentColor"' : '')}</button></div>`;
    h += faktenHtml(k.fakten);
    const pl = arr(k.plaketten);
    h += '<div class="plaketten">' + pl.map((p, i) => plaketteHtml(p, b.einzig, i === 0 && pl.length > 0)).join('') + '</div>';
    if (arr(k.links).length) h += knoepfe(k.links);
    const xw = obj(k.xw);
    if (xw && (arr(xw.produkte).length || txt(xw.vergleich))) {
      h += `<div class="xw-block"><h3>Im direkten Vergleich${arr(xw.produkte).length ? ': ' + esc(arr(xw.produkte).map(txt).join(' und ')) : ''}</h3>` +
        (txt(xw.vergleich) ? `<p><strong>Ehrlicher Vergleich:</strong> ${esc(xw.vergleich)}</p>` : '') + '</div>';
    }
    if (arr(k.umdenken).length) {
      const erg = ['erfolg', 'teilerfolg', 'misserfolg'].includes(k.ergebnis) ? k.ergebnis : '';
      h += `<div class="umdenken"><h3>Das Umdenken${erg ? ` <span class="ergebnis ${erg}">${esc(erg)}</span>` : ''}</h3>${paareHtml(k.umdenken)}</div>`;
    }
    if (txt(k.konsens)) h += `<p class="konsens">${esc(k.konsens)}</p>`;
    if (txt(k.reddit)) h += `<p class="reddit"><strong>Reddit-Konsens:</strong> ${esc(k.reddit)}</p>`;
    if (txt(k.streit)) h += `<p class="streit"><strong>Streitpunkt:</strong> ${esc(k.streit)}</p>`;
    if (txt(k.verweis)) h += `<p class="verweis">${esc(k.verweis)}</p>`;
    const bilder = arr(k.bilder).map(bildHtml).filter(Boolean);
    let mehr = '';
    if (bilder.length) mehr += klapp('Freie Bilder', bilder.length, bilder.join(''));
    mehr += klapp('Alternativen', arr(k.alternativen).length, alternativenHtml(k.alternativen));
    mehr += klapp('Worauf achten', arr(k.achten).length, punkteHtml(k.achten, 'achten'));
    mehr += klapp('Vermeiden', arr(k.vermeiden).length, punkteHtml(k.vermeiden, 'vermeiden'));
    mehr += klapp('Regeln', arr(k.regeln).length, punkteHtml(k.regeln, 'vermeiden'));
    mehr += klapp('Sicherheit', arr(k.tipps).length, punkteHtml(k.tipps, 'achten'));
    arr(k.tabellen).forEach((t) => { mehr += klapp(txt(obj(t) && t.titel) || 'Tabelle', 0, tabelleHtml(t)); });
    arr(k.listen).forEach((l) => { if (obj(l)) mehr += klapp(txt(l.titel) || 'Liste', arr(l.punkte).length, punkteHtml(l.punkte)); });
    mehr += klapp('Noch unsicher', arr(k.unsicher).length, punkteHtml(k.unsicher));
    mehr += klapp('Quellen', arr(k.quellen).length, quellenHtml(k.quellen));
    if (mehr) h += `<div class="mehr">${mehr}</div>`;
    const fuss = [];
    if (txt(b.stand)) fuss.push(`<span>Stand ${esc(b.stand)}</span>`);
    const ab = monat(k.neu_ab);
    if (ab) fuss.push(`<span class="neu-ab">Neu prüfen ab ${esc(ab)}</span>`);
    if (txt(k.datenlage)) fuss.push(`<span>Datenlage: ${esc(k.datenlage)}</span>`);
    const qz = quellenZeile(k.quellen);
    if (qz) fuss.push(qz);
    let grund = txt(k.neu);
    if (ab) grund = grund.replace(/^\d{4}-\d{2}\s*/, '').replace(/^\((.*)\)$/, '$1');
    if (grund) fuss.push(`<span>${ab ? 'Dann prüfen: ' : 'Neu prüfen: '}${esc(grund)}</span>`);
    if (fuss.length) h += `<div class="karte-fuss">${fuss.join('')}</div>`;
    return h + '</article>';
  }
  function extrasHtml(b) {
    let h = '';
    if (b.beschreibung) h += `<p class="bereich-beschreibung">${esc(b.beschreibung)}</p>`;
    if (b.hinweise.length) h += klapp('Hinweise zu diesem Bereich', b.hinweise.length, punkteHtml(b.hinweise));
    b.extras.forEach((x) => {
      let inhalt = '';
      if (arr(x.punkte).length) inhalt = punkteHtml(x.punkte);
      else if (arr(x.paare).length) inhalt = paareHtml(x.paare);
      else if (txt(x.text)) inhalt = `<p>${esc(x.text)}</p>`;
      else if (obj(x.tabelle)) inhalt = tabelleHtml(x.tabelle);
      h += klapp(txt(x.titel) || 'Mehr', 0, inhalt);
    });
    return h;
  }
  function vrHtml(vr, voll) {
    if (!vr) return '';
    let h = `<section class="vr-karte" aria-labelledby="vr-titel"><${voll ? 'h1' : 'h2'} id="vr-titel">Welche Brille war das?</${voll ? 'h1' : 'h2'}>` +
      `<p class="frage">„${esc(vr.frage)}“</p>`;
    const kurz = arr(vr.kurz).map(txt).filter(Boolean);
    if (kurz.length) h += punkteHtml(voll ? kurz : kurz.slice(0, 3), 'achten');
    if (voll) {
      const teile = [['Vermutetes Gerät', vr.vermutetes_geraet], ['Wie sicher', vr.sicherheit_der_vermutung], ['So funktioniert es', vr.konzept_erklaert],
        ['Heute kaufbar am nächsten dran', vr.heute_kaufbar_am_naechsten_dran], ['Das eine Ding', vr.das_eine_ding]];
      h += paareHtml(teile.filter((p) => txt(p[1])).map((p) => [p[0], txt(p[1])]));
      h += klapp('Quellen', arr(vr.quellen).length, quellenHtml(vr.quellen));
      if (idOk(vr.bereich)) h += `<div class="knoepfe"><a class="knopf gold" href="#/b/${vr.bereich}">Alle Brillen im Vergleich</a></div>`;
    } else {
      h += '<div class="knoepfe"><a class="knopf gold" href="#/vr-frage">Ganze Antwort lesen</a></div>';
    }
    return h + '</section>';
  }
  function chipsHtml(aktiv, name) {
    return `<div class="chips" role="group" aria-label="Preis">` + PREISE.map((p) =>
      `<button type="button" class="chip" data-aktion="${name}" data-p="${p.id}" aria-pressed="${p.id === aktiv}">${esc(p.t)}</button>`).join('') + '</div>';
  }
  function kachelHtml(b, ab18) {
    return `<a class="kachel" href="${ab18 ? '#/ab18/b/' : '#/b/'}${b.id}">${symbol(b.symbol)}<span><span class="kachel-titel">${esc(b.titel)}</span>` +
      (b.unter ? `<span class="kachel-unter">${esc(b.unter)}</span>` : '') + `<span class="kachel-zahl">${b.anzahl} Kategorien</span></span></a>`;
  }
  function essenzKachelHtml(b) {
    const e = b.e;
    const preis = e ? euro(e.pr) : '';
    return `<a class="kachel ek" href="#/b/${b.id}"><span class="ek-kopf">${symbol(b.symbol)}<span class="ek-bereich">` +
      `<span class="kachel-titel">${esc(b.anzeige)}</span><span class="kachel-unter">${b.ober ? esc(b.ober) + ' · ' : ''}${b.anzahl} Kategorien</span></span></span>` +
      (e ? `<span class="ek-abzeichen"><span class="nr">Nr. 1</span>Beste Wahl</span><span class="ek-produkt">${esc(e.p)}</span>` +
        (txt(e.w) ? `<span class="ek-warum">${esc(e.w)}</span>` : '') +
        ((preis || txt(e.sp)) ? `<span class="ek-fuss">${preis ? `<span class="ek-preis">${esc(preis)}</span>` : ''}` +
          (txt(e.sp) ? `<span class="ek-spar">Spar-Umweg: ${esc(e.sp)}</span>` : '') + '</span>' : '') :
        `<span class="ek-warum">${b.anzahl} Kategorien mit Beste Wahl, Preis-Leistung und Geheimtipp</span>`) + '</a>';
  }
  function buchEssenzHtml() {
    const l = INDEX.buecher;
    if (!l.length) return '';
    const items = l.map((x, i) => {
      const meta = idOk(x.b) ? bereichMeta(x.b, false) : null;
      const href = meta ? `#/b/${x.b}${idOk(x.k) ? '/' + x.k : ''}` : '';
      const kopf = `<span class="rl-titel">${esc(x.t)}</span><span class="rl-unter">${esc([ohneKlammer(x.a), ohneKlammer(x.j).split(';')[0]].filter(Boolean).join(' · '))}</span>` +
        (txt(x.w) ? `<span class="rl-warum">${esc(x.w)}</span>` : '');
      return `<li><span class="rang">${zahlOk(x.r) ? x.r : i + 1}</span>` + (href ? `<a class="rl-link" href="${href}">${kopf}</a>` : `<span class="rl-link">${kopf}</span>`) +
        (okUrl(x.u) ? `<a class="rl-frei" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">Kostenlos lesen${svg('extern')}</a>` : '') + '</li>';
    }).join('');
    return `<div class="buch-essenz"><div class="abschnitt-kopf klein"><h3>Bücher-Essenz: ${l.length} Werke für den Anfang</h3>` +
      (INDEX.frei ? `<a href="#/kostenlos-lesen">Kostenlos lesen (${INDEX.freiN})</a>` : '') + `</div><ol class="rangliste">${items}</ol></div>`;
  }
  const fehlerHtml = (t) => `<div class="fehler" role="alert"><p>${esc(t)}</p><button type="button" class="knopf" data-aktion="neu-laden">Noch einmal versuchen</button></div>`;
  const ladeHtml = () => `<div class="laden" role="status"><svg class="kelch gross" viewBox="0 0 64 64" aria-hidden="true"><use href="#s-kelch"/></svg><p>Lade …</p></div>`;

  // ---------- Ansichten ----------
  function setzeTitel(t) { D.title = t ? t + ' – Nur das Beste' : 'Nur das Beste – je Bereich die Beste Wahl'; }
  function navAktiv(name) {
    D.querySelectorAll('.kopf-nav a').forEach((a) => {
      if (a.getAttribute('href') === '#/' + name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function zeigeStart(params) {
    setzeTitel('');
    navAktiv('');
    const q = params.get('q') || '';
    const fb = idOk(params.get('b')) && bereichMeta(params.get('b'), false) ? params.get('b') : '';
    const fp = preisVon(params.get('p') || 'alle').id;
    const lupe = svg('lupe');
    let h = `<section class="held">${KELCH.replace('<svg', '<svg class="kelch"')}<h1>Nur das Beste</h1>` +
      `<p class="unterzeile">Je Bereich die eine Beste Wahl – dazu Preis-Leistung, Geheimtipp, der günstigste Weg und ehrliche Quellen.</p>` +
      `<form class="suche" role="search" data-form="suche"><label class="vh" for="q">Was willst du kaufen?</label>` +
      `<span class="lupe">${lupe}</span><input id="q" type="search" placeholder="Was willst du kaufen?" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" value="${esc(q)}">` +
      `<button type="button" class="leeren" data-aktion="leeren" aria-label="Suche leeren"${q ? '' : ' hidden'}>${svg('kreuzchen')}</button></form>` +
      `<div class="filter"><label class="vh" for="f-bereich">Bereich</label><select id="f-bereich"><option value="">Alle Bereiche</option>` +
      INDEX.bereiche.map((b) => `<option value="${b.id}"${b.id === fb ? ' selected' : ''}>${esc(b.kurz)}</option>`).join('') +
      `</select>${chipsHtml(fp, 'preis-suche')}</div><div id="treffer" aria-live="polite"></div></section>`;
    h += '<div id="start-rest">';
    h += `<section class="abschnitt bestenliste" aria-labelledby="h-bereiche"><div class="abschnitt-kopf"><h2 id="h-bereiche">Die Besten je Bereich</h2>` +
      `<span class="treffer-preis">${INDEX.bereiche.length} Bereiche · ${INDEX.kategorien} Kategorien</span></div>` +
      '<p class="abschnitt-info">Je Bereich die eine Beste Wahl. Tippen öffnet Preis-Leistung, Geheimtipp und alle Kategorien.</p>' +
      INDEX.gruppen.map((g) => {
        const liste = g.ids.map((id) => bereichMeta(id, false)).filter(Boolean);
        const buch = liste.some((b) => /^buecher-/.test(b.id));
        return `<div class="gruppe"><h3 class="gruppe-titel">${esc(g.t)}</h3><div class="kacheln ek-raster">${liste.map(essenzKachelHtml).join('')}</div>` +
          (buch ? buchEssenzHtml() : '') + '</div>';
      }).join('') + '</section>';
    if (INDEX.vr) h += `<div class="abschnitt">${vrHtml(INDEX.vr, false)}</div>`;
    const merk = merkListe(false);
    if (merk.length) {
      h += `<section class="abschnitt"><div class="abschnitt-kopf"><h2>Deine Merkliste</h2><a href="#/merkliste">Alle ${merk.length} ansehen</a></div>` +
        `<ul class="neu-liste">${merk.slice(0, 4).map((m) => `<li><a href="#/b/${m.b}/${m.k}">${esc(txt(m.n))}<span class="neu-unter">${esc(txt(m.g))}</span></a><span class="treffer-preis">${esc(txt(m.bn))}</span></li>`).join('')}</ul></section>`;
    }
    if (INDEX.neu.length) {
      h += `<section class="abschnitt" aria-labelledby="h-neu"><div class="abschnitt-kopf"><h2 id="h-neu">Was ist neu geprüft</h2><a href="#/neu">Alle ansehen</a></div>${neuListeHtml(INDEX.neu.slice(0, 6))}</section>`;
    }
    h += '</div>';
    main.innerHTML = h;
    const input = D.getElementById('q');
    const sel = D.getElementById('f-bereich');
    const zustand = { q, fb, fp };
    let t = 0;
    const aktualisiere = (sofort) => {
      clearTimeout(t);
      t = setTimeout(() => startTreffer(zustand), sofort ? 0 : 120);
    };
    input.addEventListener('input', () => {
      zustand.q = input.value;
      main.querySelector('[data-aktion="leeren"]').hidden = !input.value;
      aktualisiere(false);
    });
    input.addEventListener('focus', () => { ladeSuche().catch(() => {}); }, { once: true });
    sel.addEventListener('change', () => { zustand.fb = sel.value; aktualisiere(true); });
    main.querySelector('[data-form="suche"]').addEventListener('submit', (ev) => { ev.preventDefault(); input.blur(); aktualisiere(true); });
    startZ = { zustand, aktualisiere };
    if (q || fb || fp !== 'alle') return startTreffer(zustand);
    return Promise.resolve();
  }

  async function startTreffer(z) {
    const ziel = D.getElementById('treffer');
    const rest = D.getElementById('start-rest');
    if (!ziel) return;
    const p = new URLSearchParams();
    if (z.q.trim()) p.set('q', z.q.trim());
    if (z.fb) p.set('b', z.fb);
    if (z.fp !== 'alle') p.set('p', z.fp);
    const neu = '#/' + (p.toString() ? '?' + p.toString() : '');
    if (location.hash !== neu && !(neu === '#/' && !location.hash)) {
      try { history.replaceState(null, '', neu); } catch (e) { /* egal */ }
      letzterHash = location.hash;
    }
    const aktiv = !!(z.q.trim() || z.fb || z.fp !== 'alle');
    if (rest) rest.hidden = aktiv;
    if (!aktiv) { ziel.innerHTML = ''; return; }
    let liste;
    try {
      liste = await ladeSuche();
    } catch (e) {
      ziel.innerHTML = fehlerHtml('Die Suche konnte nicht geladen werden. Bist du offline?');
      return;
    }
    if (!D.getElementById('treffer')) return;
    const t = suchen(liste, z.q, z.fb, z.fp);
    const max = 60;
    ziel.innerHTML = (t.length ? `<p class="treffer-info">${t.length === 1 ? '1 Kategorie' : t.length + ' Kategorien'}${t.length > max ? ` – die ersten ${max}` : ''}</p>` +
      `<ul class="treffer-liste">${t.slice(0, max).map((e) => trefferHtml(e, false)).join('')}</ul>` :
      '<p class="treffer-info">Dazu gibt es noch keine Kategorie. Versuch ein anderes Wort, zum Beispiel „Kopfhörer“, „Kaffee“ oder „Roman“.</p>');
  }

  function neuListeHtml(l) {
    return '<ul class="neu-liste">' + l.map((n) => {
      const b = bereichMeta(n.b, false);
      return `<li><a href="#/b/${n.b}/${n.k}">${esc(n.n)}<span class="neu-unter">${b ? esc(b.kurz) + ' · ' : ''}Beste Wahl: ${esc(txt(n.g))}</span></a>` +
        (datum(n.d) ? `<time datetime="${esc(n.d)}">geprüft ${datum(n.d)}</time>` : '') + '</li>';
    }).join('') + '</ul>';
  }

  function zeigeNeu() {
    setzeTitel('Neu geprüft');
    navAktiv('neu');
    main.innerHTML = `<a class="zurueck" href="#/">${svg('zurueck', ' width="18" height="18"')}Startseite</a>` +
      `<div class="abschnitt-kopf"><h1 class="abschnitt-titel">Was ist neu geprüft</h1></div>` +
      (INDEX.neu.length ? neuListeHtml(INDEX.neu) : '<p class="leer">Noch nichts.</p>') +
      `<p class="treffer-info">Jede Karte nennt, ab wann sie neu geprüft werden sollte.</p>`;
  }

  function zeigeMerkliste() {
    setzeTitel('Merkliste');
    navAktiv('merkliste');
    const l = merkListe(false);
    main.innerHTML = `<a class="zurueck" href="#/">${svg('zurueck', ' width="18" height="18"')}Startseite</a>` +
      `<div class="abschnitt-kopf"><h1>Merkliste</h1><span class="treffer-preis">nur auf diesem Gerät</span></div>` +
      (l.length ? '<ul class="treffer-liste">' + l.map((m) => {
        const b = bereichMeta(m.b, false);
        return `<li style="display:flex;gap:8px;align-items:center"><a class="treffer" style="flex:1" href="#/b/${m.b}/${m.k}">${symbol(b ? b.symbol : 'kelch')}<span><span class="treffer-name">${esc(txt(m.n))}</span>` +
          `<span class="treffer-unter">${esc(b ? b.kurz : txt(m.bn))}</span><span class="treffer-gral">Beste Wahl: ${esc(txt(m.g))}</span></span></a>` +
          `<button type="button" class="treffer-weg" data-aktion="merk-weg" data-b="${m.b}" data-k="${m.k}" aria-label="Entfernen: ${esc(txt(m.n))}">${svg('kreuzchen', ' width="18" height="18"')}</button></li>`;
      }).join('') + '</ul>' : '<p class="leer">Noch leer. Tippe auf einer Karte auf den Stern, um sie hier zu sammeln.</p>');
  }

  async function zeigeFrei() {
    setzeTitel('Kostenlos lesen');
    navAktiv('');
    const token = ++renderToken;
    const kopf = `<a class="zurueck" href="#/">${svg('zurueck', ' width="18" height="18"')}Startseite</a>` +
      `<header class="bereich-kopf">${symbol('buch')}<div><h1>Kostenlos lesen</h1><p>Gemeinfreie Werke – legal und kostenlos online.</p></div></header>`;
    if (!INDEX.frei) { main.innerHTML = kopf + '<p class="leer">Diese Liste ist noch nicht da.</p>'; return; }
    main.innerHTML = kopf + ladeHtml();
    let d;
    try {
      d = obj(await holeJson(INDEX.frei)) || {};
    } catch (e) {
      if (token === renderToken) main.innerHTML = kopf + fehlerHtml('Die Liste konnte nicht geladen werden. Bist du offline?');
      return;
    }
    if (token !== renderToken) return;
    const l = arr(d.e).filter((x) => obj(x) && txt(x.t) && okUrl(x.u));
    const nachBereich = new Map();
    l.forEach((x) => {
      const id = idOk(x.b) && bereichMeta(x.b, false) ? x.b : '';
      if (!nachBereich.has(id)) nachBereich.set(id, []);
      nachBereich.get(id).push(x);
    });
    const ungeprueft = l.some((x) => x.g !== 1);
    let h = kopf + `<p class="abschnitt-info">${l.length} Werke, deren Text oder verlinkte Übersetzung gemeinfrei ist.` +
      (ungeprueft ? ' Die Links stammen aus Suchergebnissen und Wikipedia und wurden nicht alle einzeln angetippt – falls einer nicht mehr geht, hilft die Suche der jeweiligen Bibliothek.' : '') + '</p>';
    nachBereich.forEach((liste, id) => {
      const meta = id ? bereichMeta(id, false) : null;
      h += `<section class="abschnitt"><div class="abschnitt-kopf"><h2>${esc(meta ? meta.kurz : 'Weitere')}</h2><span class="treffer-preis">${liste.length}</span></div><ul class="frei-liste">` +
        liste.map((x) => `<li><span class="frei-titel">${esc(x.t)}</span><span class="frei-unter">${esc([txt(x.a), txt(x.s)].filter(Boolean).join(' · '))}</span>` +
          (txt(x.h) ? `<span class="frei-hinweis">${esc(x.h)}</span>` : '') +
          `<span class="knoepfe"><a class="knopf gold" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">Kostenlos lesen${svg('extern')}</a>` +
          (meta && idOk(x.k) ? `<a class="knopf" href="#/b/${id}/${x.k}">${esc(txt(x.kn) || 'Zur Kategorie')}</a>` : '') + '</span></li>').join('') + '</ul></section>';
    });
    main.innerHTML = h;
  }

  function zeigeVr() {
    setzeTitel('Welche Brille war das?');
    navAktiv('');
    main.innerHTML = `<a class="zurueck" href="#/">${svg('zurueck', ' width="18" height="18"')}Startseite</a>` +
      (INDEX.vr ? vrHtml(INDEX.vr, true) : '<p class="leer">Diese Antwort ist noch nicht da.</p>');
  }

  async function zeigeBereich(id, katId, ab18) {
    const token = ++renderToken;
    const meta = bereichMeta(id, ab18);
    navAktiv('');
    if (!meta) {
      setzeTitel('Nicht gefunden');
      main.innerHTML = `<a class="zurueck" href="${ab18 ? '#/ab18' : '#/'}">${svg('zurueck', ' width="18" height="18"')}Zurück</a><p class="leer">Diesen Bereich gibt es nicht (mehr).</p>`;
      return;
    }
    if (aktBereich && aktBereich.meta.id === id && aktBereich.ab18 === ab18 && D.querySelector('.karten[data-b="' + id + '"]')) {
      if (katId && !D.getElementById('k-' + katId) && aktBereich.daten.kategorien.some((k) => k.id === katId)) {
        renderBereich(aktBereich.daten, ab18, katId);
      } else if (katId) zuKarte(katId, true);
      return;
    }
    setzeTitel(meta.titel);
    main.innerHTML = ladeHtml();
    let b;
    try {
      b = await ladeBereich(meta);
    } catch (e) {
      if (token !== renderToken) return;
      main.innerHTML = `<a class="zurueck" href="${ab18 ? '#/ab18' : '#/'}">${svg('zurueck', ' width="18" height="18"')}Zurück</a>` +
        fehlerHtml('Dieser Bereich konnte nicht geladen werden. Bist du offline? Bereiche, die du schon einmal geöffnet hast, gehen auch ohne Netz.');
      return;
    }
    if (token !== renderToken) return;
    aktBereich = { meta, daten: b, ab18 };
    renderBereich(b, ab18, katId);
  }

  const istFrei = (l) => obj(l) && /kostenlos/i.test(txt(l.t));
  function hatFrei(k) {
    return arr(k.links).some(istFrei) || arr(k.plaketten).some((p) => obj(p) && arr(p.links).some(istFrei));
  }
  function renderBereich(b, ab18, katId) {
    const frei = freiFilter && b.frei;
    const passt = (k) => passtPreis(arr(k.plaketten).slice(0, 3).map((p) => p && p.preis), preisFilter) && (!frei || hatFrei(k));
    if (katId && b.kategorien.some((k) => k.id === katId && !passt(k))) { preisFilter = 'alle'; freiFilter = false; }
    const kats = b.kategorien.filter(passt);
    let h = `<a class="zurueck" href="${ab18 ? '#/ab18' : '#/'}">${svg('zurueck', ' width="18" height="18"')}${ab18 ? 'Ab-18-Bereich' : 'Alle Bereiche'}</a>` +
      `<header class="bereich-kopf">${symbol(b.symbol)}<div><h1>${esc(b.titel)}</h1>${b.unter ? `<p>${esc(b.unter)}</p>` : ''}` +
      `<p>${b.kategorien.length} Kategorien${b.stand ? ' · Stand ' + esc(b.stand) : ''}</p></div></header>`;
    h += essenzHtml(b.essenz, b, ab18);
    h += extrasHtml(b);
    if (b.vr && INDEX && INDEX.vr && !ab18) h += `<div class="abschnitt" style="margin-top:12px">${vrHtml(INDEX.vr, false)}</div>`;
    h += `<h2 class="kat-titel">Alle Kategorien im Vergleich</h2>`;
    h += `<div class="bereich-werkzeug">${chipsHtml(preisFilter, 'preis-bereich')}` +
      (b.frei ? `<button type="button" class="chip frei-chip" data-aktion="frei-bereich" aria-pressed="${!!(freiFilter && b.frei)}">${svg('buch')}Kostenlos lesen</button>` +
        (INDEX && INDEX.frei ? `<a class="chip-link" href="#/kostenlos-lesen">Alle ${INDEX.freiN} gemeinfreien Werke</a>` : '') : '') + '</div>';
    h += klapp('Alle Kategorien', kats.length, '<ul class="sprungliste">' + kats.map((k) =>
      `<li><a href="${ab18 ? '#/ab18/b/' : '#/b/'}${b.id}/${k.id}">${esc(k.name)}</a></li>`).join('') + '</ul>');
    h += `<div class="karten" data-b="${b.id}">` + (kats.length ? kats.map((k) => karteHtml(k, b, ab18, k.id === katId)).join('') :
      `<p class="leer">${frei ? 'Mit diesem Filter gibt es hier nichts. Tippe noch einmal auf „Kostenlos lesen“.' : 'In dieser Preisklasse gibt es hier nichts. Wähle „Alle Preise“.'}</p>`) + '</div>';
    main.innerHTML = h;
    if (katId) zuKarte(katId, false);
  }

  function zuKarte(katId, sanft) {
    const el = D.getElementById('k-' + katId);
    if (!el) return;
    D.querySelectorAll('.karte.ziel').forEach((x) => x.classList.remove('ziel'));
    el.classList.add('ziel');
    requestAnimationFrame(() => {
      el.scrollIntoView({ block: 'start', behavior: sanft && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
    });
  }

  function ab18Bestaetigt() { return ab18Sitzung || speicher.lies('gral.ab18', 0) === 1; }

  async function zeigeAb18(teile) {
    navAktiv('');
    setzeTitel('Ab 18');
    if (!ab18Bestaetigt()) {
      main.innerHTML = `<section class="tor" aria-labelledby="tor-titel"><h1 id="tor-titel">Nur für Erwachsene</h1>` +
        '<p>Dieser Bereich enthält sachliche Kaufberatung zu Erotik-Produkten. Keine Bilder, keine expliziten Inhalte.</p>' +
        '<p><strong>Bist du 18 Jahre oder älter?</strong></p>' +
        '<div class="knoepfe"><button type="button" class="knopf gold" data-aktion="ab18-ja">Ja, ich bin 18 oder älter</button>' +
        '<a class="knopf" href="#/">Nein, zurück</a></div><p class="treffer-info">Die Bestätigung wird nur auf diesem Gerät gespeichert.</p></section>';
      return;
    }
    const token = ++renderToken;
    main.innerHTML = ladeHtml();
    try {
      await ladeAb18();
    } catch (e) {
      if (token === renderToken) main.innerHTML = fehlerHtml('Der Bereich konnte nicht geladen werden. Bist du offline?');
      return;
    }
    if (token !== renderToken) return;
    if (teile[1] === 'b' && idOk(teile[2])) {
      renderToken--; // zeigeBereich zählt selbst hoch
      return zeigeBereich(teile[2], idOk(teile[3]) ? teile[3] : '', true);
    }
    const merk = merkListe(true);
    let h = `<a class="zurueck" href="#/">${svg('zurueck', ' width="18" height="18"')}Startseite</a>` +
      `<header class="bereich-kopf">${symbol('herz')}<div><h1>Ab 18</h1><p>Sachliche Kaufberatung für Erwachsene. Keine Bilder, keine Affiliate-Links.</p></div></header>` +
      `<form class="suche" role="search" data-form="suche18"><label class="vh" for="q18">In diesem Bereich suchen</label><span class="lupe">${svg('lupe')}</span>` +
      `<input id="q18" type="search" placeholder="In diesem Bereich suchen" autocomplete="off" enterkeyhint="search"></form><div id="treffer18" aria-live="polite"></div>` +
      `<section class="abschnitt"><div class="kacheln">${AB18.bereiche.map((b) => kachelHtml(b, true)).join('')}</div></section>`;
    if (merk.length) {
      h += `<section class="abschnitt"><div class="abschnitt-kopf"><h2>Gemerkt (nur hier sichtbar)</h2></div><ul class="treffer-liste">` +
        merk.map((m) => { const b = bereichMeta(m.b, true); return b ? trefferHtml({ b: m.b, k: m.k, n: txt(m.n), g: txt(m.g), bn: b.kurz, sym: b.symbol, pr: [] }, true) : ''; }).join('') + '</ul></section>';
    }
    h += '<p class="treffer-info"><button type="button" class="knopf" data-aktion="ab18-nein">Bestätigung auf diesem Gerät löschen</button></p>';
    main.innerHTML = h;
    const input = D.getElementById('q18');
    let t = 0;
    input.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const ziel = D.getElementById('treffer18');
        if (!ziel) return;
        const q = input.value.trim();
        if (!q) { ziel.innerHTML = ''; return; }
        const r = suchen(AB18.suche, q, '', 'alle');
        ziel.innerHTML = r.length ? `<ul class="treffer-liste">${r.slice(0, 40).map((e) => trefferHtml(e, true)).join('')}</ul>` : '<p class="treffer-info">Nichts gefunden.</p>';
      }, 120);
    });
    main.querySelector('[data-form="suche18"]').addEventListener('submit', (ev) => { ev.preventDefault(); input.blur(); });
  }

  // ---------- Klicks (Delegation) ----------
  main.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-aktion]');
    if (!el) return;
    const a = el.dataset.aktion;
    if (a === 'preis-suche' && startZ) {
      startZ.zustand.fp = preisVon(el.dataset.p).id;
      main.querySelectorAll('[data-aktion="preis-suche"]').forEach((x) => x.setAttribute('aria-pressed', String(x === el)));
      startZ.aktualisiere(true);
    } else if (a === 'leeren' && startZ) {
      const input = D.getElementById('q');
      if (input) { input.value = ''; input.focus(); }
      startZ.zustand.q = '';
      el.hidden = true;
      startZ.aktualisiere(true);
    } else if (a === 'merk' && aktBereich) {
      const k = aktBereich.daten.kategorien.find((x) => x.id === el.dataset.k);
      if (!k) return;
      const g = arr(k.plaketten)[0];
      const an = merkUmschalten(aktBereich.ab18, { b: aktBereich.daten.id, k: k.id, n: k.name, g: g ? txt(g.produkt) : '', bn: aktBereich.daten.titel });
      el.setAttribute('aria-pressed', String(an));
      el.setAttribute('aria-label', (an ? 'Von der Merkliste nehmen' : 'Auf die Merkliste') + ': ' + k.name);
      el.innerHTML = svg('merk', an ? ' fill="currentColor"' : '');
      zeigeHinweis(an ? 'Gemerkt.' : 'Von der Merkliste genommen.');
    } else if (a === 'merk-weg') {
      merkUmschalten(false, { b: el.dataset.b, k: el.dataset.k });
      zeigeMerkliste();
    } else if (a === 'preis-bereich' && aktBereich) {
      preisFilter = preisVon(el.dataset.p).id;
      speicher.schreib('gral.preis', preisFilter);
      const y = scrollY;
      renderBereich(aktBereich.daten, aktBereich.ab18, '');
      scrollTo(0, Math.min(y, D.documentElement.scrollHeight));
    } else if (a === 'frei-bereich' && aktBereich) {
      freiFilter = !freiFilter;
      const y = scrollY;
      renderBereich(aktBereich.daten, aktBereich.ab18, '');
      scrollTo(0, Math.min(y, D.documentElement.scrollHeight));
    } else if (a === 'ab18-ja') {
      ab18Sitzung = true;
      speicher.schreib('gral.ab18', 1);
      route();
    } else if (a === 'ab18-nein') {
      ab18Sitzung = false;
      speicher.weg('gral.ab18');
      location.hash = '#/';
    } else if (a === 'neu-laden') {
      jsonCache.clear();
      aktBereich = null;
      route();
    }
  });
  main.addEventListener('error', (ev) => {
    const t = ev.target;
    if (t && t.tagName === 'IMG') {
      const f = t.closest('figure');
      if (!f) return;
      // Startkarte: statt des Fotos den Knopf „Foto beim Hersteller“ zeigen, sonst das Bild still entfernen
      const fl = f.classList.contains('essenz-bild') && f.querySelector('.foto-link');
      if (fl) {
        const d = D.createElement('div');
        d.className = 'essenz-ohne-bild';
        fl.className = 'knopf';
        fl.firstChild.textContent = 'Foto beim Hersteller';
        d.appendChild(fl);
        f.replaceWith(d);
      } else f.remove();
    }
  }, true);

  // ---------- Router ----------
  function route() {
    if (!INDEX) return;
    scrollStand.set(letzterHash, scrollY);
    const roh = location.hash.replace(/^#\/?/, '');
    const [pfad, query] = roh.split('?');
    const teile = pfad.split('/').filter(Boolean);
    let params;
    try { params = new URLSearchParams(query || ''); } catch (e) { params = new URLSearchParams(); }
    const vorher = letzterHash;
    letzterHash = location.hash;
    const merkenScroll = linkKlick ? null : scrollStand.get(location.hash);
    linkKlick = false;
    startZ = null;
    const istBereich = teile[0] === 'b' || (teile[0] === 'ab18' && teile[1] === 'b');
    if (!istBereich) { aktBereich = null; renderToken++; }
    if (teile[0] === 'b' && idOk(teile[1])) {
      zeigeBereich(teile[1], idOk(teile[2]) ? teile[2] : '', false).then(() => {
        if (!teile[2] && merkenScroll != null) scrollTo(0, merkenScroll);
        else if (!teile[2] && vorher.split('/')[2] !== teile[1]) scrollTo(0, 0);
      });
      return;
    }
    if (teile[0] === 'ab18') {
      zeigeAb18(teile).then(() => { if (!(teile[1] === 'b' && teile[3])) scrollTo(0, 0); });
      return;
    }
    if (teile[0] === 'neu') zeigeNeu();
    else if (teile[0] === 'merkliste') zeigeMerkliste();
    else if (teile[0] === 'vr-frage') zeigeVr();
    else if (teile[0] === 'kostenlos-lesen') zeigeFrei();
    if (vorher) main.focus({ preventScroll: true });
    if (['neu', 'merkliste', 'vr-frage', 'kostenlos-lesen'].includes(teile[0])) { scrollTo(0, merkenScroll != null ? merkenScroll : 0); return; }
    scrollTo(0, 0);
    zeigeStart(params).then(() => { if (merkenScroll != null) scrollTo(0, merkenScroll); }, () => {});
  }
  addEventListener('hashchange', route);
  D.addEventListener('click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href^="#/"]');
    if (a && !ev.defaultPrevented && ev.button === 0 && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) linkKlick = true;
  }, true);

  // ---------- Start ----------
  async function start() {
    merkZahl();
    try {
      INDEX = pruefeIndex(await holeJson('daten/index.json'));
    } catch (e) {
      main.innerHTML = fehlerHtml('Die Daten konnten nicht geladen werden. Bitte prüfe die Verbindung.');
      main.addEventListener('click', (ev) => { if (ev.target.closest('[data-aktion="neu-laden"]')) location.reload(); }, { once: true });
      return;
    }
    const fs = D.getElementById('fuss-stand');
    if (fs) fs.textContent = `${INDEX.kategorien} Kategorien in ${INDEX.bereiche.length} Bereichen${INDEX.stand ? ' · Stand ' + INDEX.stand : ''} · Fassung ${VERSION}`;
    if (!INDEX.bereiche.length) {
      main.innerHTML = '<p class="leer">Noch keine Daten vorhanden.</p>';
      return;
    }
    route();
    vorladen();
  }

  // Offline: Service Worker; nach einer Ruhepause die übrigen Bereiche leise in den Speicher holen
  function vorladen() {
    if (!('serviceWorker' in navigator)) return;
    const c = navigator.connection;
    if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return;
    const ruhe = window.requestIdleCallback || ((f) => setTimeout(f, 1));
    setTimeout(() => ruhe(async () => {
      if (!navigator.serviceWorker.controller) return;
      const urls = [INDEX.suche].concat(INDEX.bereiche.map((b) => b.datei), INDEX.frei ? [INDEX.frei] : []);
      for (const u of urls) {
        try { await fetch(u, { credentials: 'same-origin' }); } catch (e) { return; }
        await new Promise((r) => setTimeout(r, 250));
      }
    }), 10000);
  }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    let hatteController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hatteController) zeigeHinweis('Eine neue Fassung ist da.', 'Neu laden', () => location.reload());
      hatteController = true;
    });
    addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }
  start();
})();
