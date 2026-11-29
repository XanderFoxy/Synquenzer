/* Koran im Faktencheck – App (ohne Bibliotheken).
   Start lädt nur daten/index.json; Suren, Themen, Filter, Thesen und Suchindex erst, wenn man sie öffnet.
   Im Mittelpunkt steht der Koran: Geprüfte Thesen (gekennzeichnet „These Xander“) stehen am Ende einer Notiz in einem
   kleinen Kasten und gesammelt unter Themen → „Fragen und Thesen im Faktencheck“ (#/themen/thesen).
   1.3: Leit-Arten (Randstreifen + Zeichen + Etikett) an Suren, Versen, Notizen, Suchtreffern; Legende „Anteil der
   Anmerkungen je Art“; Widerspruchs-Netz je Vers (daten/netz/NNN.json, parallel zur Sure geladen) mit Weg-Leiste. */
'use strict';
(() => {
  const APP_URL = 'https://xanderfoxy.github.io/Synquenzer/koran/';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ESC[c]);
  const pad3 = (n) => String(n).padStart(3, '0');
  const ARZ = '٠١٢٣٤٥٦٧٨٩';
  const arabZahl = (n) => String(n).replace(/\d/g, (d) => ARZ[d]);
  const main = $('#ansicht');
  const kopf = $('#kopf');
  const blatt = $('#blatt');
  const blattInhalt = $('#blatt-inhalt');
  const blattGrund = $('#blatt-grund');

  // ------------------------------------------------------------ Speicher (nur dieses Gerät)
  let speicherOk = true;
  const Sp = {
    get(k, d) {
      try { const v = localStorage.getItem('koran.' + k); return v == null ? d : JSON.parse(v); } catch (e) { speicherOk = false; return d; }
    },
    set(k, v) {
      try { localStorage.setItem('koran.' + k, JSON.stringify(v)); return true; } catch (e) { speicherOk = false; return false; }
    },
  };
  // uth = Mushaf-Schrift (Rasm ʿUthmānī), arUI = Bedienung auf Arabisch (RTL), mk = Juzʾ-/Ḥizb-/Seitenmarken im Text.
  // Standard wie bisher: einfache Schrift, deutsche Bedienung.
  const einst = Object.assign({ ar: true, en: false, no: true, gr: 1, uth: false, arUI: false, mk: true }, Sp.get('einst', {}) || {});
  let FAHNEN = Sp.get('fahnen', {});
  if (!FAHNEN || typeof FAHNEN !== 'object') FAHNEN = {};
  document.documentElement.style.setProperty('--gr', einst.gr);

  // ------------------------------------------------------------ Arabische Leser (1.2)
  const T = (de, ar) => (einst.arUI ? ar : de);                 // Bedienung: deutsch oder arabisch
  const zl = (n) => (einst.arUI ? arabZahl(n) : String(n));      // Zahl in der Bedienung
  const west = (t) => String(t).replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x6F0);
  const ortZeigen = () => einst.uth || einst.arUI;               // Ortszeile, Reiter Juzʾ/Ḥizb/Seite, Randmarken
  const RTL = () => (einst.arUI ? ' dir="rtl" lang="ar"' : '');
  const warte = (ms) => new Promise((r) => setTimeout(r, ms));
  // orient.js + ar-meta.json (zusammen ≈ 13 KB gz) erst laden, wenn sie gebraucht werden
  let ORT = null; let META = null; let ortP = null;
  function ortBereit() {
    if (ORT) return Promise.resolve(ORT);
    if (!ortP) {
      const skript = window.KoranOrt ? Promise.resolve() : new Promise((ok, f) => {
        const s = document.createElement('script');
        s.src = 'orient.js'; s.onload = () => ok(); s.onerror = () => { s.remove(); f(new Error('orient.js: HTTP')); };
        document.head.appendChild(s);
      });
      ortP = Promise.all([skript, lade('ar-meta.json')]).then(([, m]) => { META = m; ORT = window.KoranOrt.init(m); return ORT; });
      ortP.catch(() => { ortP = null; });
    }
    return ortP;
  }
  // Mushaf-Schrift: ohne geladene Schrift wird ۝ zum Kästchen – darum bis dahin der bisherige Kreis
  let AMIRI = false;
  function schriftLaden() {
    if (AMIRI || !document.fonts || !document.fonts.load) return Promise.resolve(AMIRI);
    return document.fonts.load('1em "Amiri Quran"', '۝١').then((l) => { AMIRI = l.length > 0 && l.every((f) => f.status === 'loaded'); return AMIRI; }, () => false);
  }
  const arName = (s) => (SUREN[s] && SUREN[s].arn) || (META && META.suren[s - 1][0]) || '';
  const ortDe = (s) => (s.ou ? 'Mekka oder Medina – umstritten' : s.o === 'md' ? 'Medina' : 'Mekka');
  const ortAr = (s) => (s.ou ? 'مكية أو مدنية (مختلف فيها)' : s.o === 'md' ? 'مدنية' : 'مكية');
  const RUB_AR = ['', 'ربع', 'نصف', 'ثلاثة أرباع'];
  const RUB_DE = ['', '¼', '½', '¾'];
  const hizbText = (h, r) => T(`${r ? RUB_DE[r] + ' ' : ''}Ḥizb ${h}`, `${r ? RUB_AR[r] + ' ' : ''}الحزب ${arabZahl(h)}`);
  const STERN = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="5.5" width="13" height="13"/><rect x="5.5" y="5.5" width="13" height="13" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="2.4"/></svg>';
  // Sieht die Eingabe nach einem Ort im Mushaf aus? (dann orient.js nachladen) – „٢:٢٥٥“, „البقرة ٢٥٥“, „Juz 30“, „Seite 42“, „Baqara 255“
  const ORT_RX = /[؀-ۿ]|^\s*#|^\s*(?:juz|dschuz|teil|hizb|ḥizb|rub|viertel|seite|page|s\.)\b|^\s*\D{3,}\s*\d{1,3}(?:\s*[-–]\s*\d{1,3})?\s*$/i;
  let deNamen = null;
  function deuteZiel(q) {
    if (!deNamen) { deNamen = {}; IDX.suren.forEach((s) => { deNamen[s.nr] = [s.de, s.de.replace(/^(Die|Der|Das)\s+/, ''), s.name]; }); }
    const r = ORT.deute(q, deNamen);
    if (r.fehler) return { fehler: fehlerText(r) };
    const ort = ORT.lage(r.s, r.a);
    const bei = T(`${r.s}:${r.a}`, `${arName(r.s)} ${arabZahl(r.a)}`);
    const unter = T(`${SUREN[r.s].de} · Juzʾ ${ort.juz} · Seite ${ort.seite}`, `الجزء ${arabZahl(ort.juz)} · صفحة ${arabZahl(ort.seite)}`);
    const titel = {
      vers: T(`Sure ${r.s}, Vers ${r.a}${r.bis ? '–' + r.bis : ''}`, `${arName(r.s)} ${arabZahl(r.a)}${r.bis ? '–' + arabZahl(r.bis) : ''}`),
      sure: T(`Sure ${r.s} · ${SUREN[r.s].de}`, `سورة ${arName(r.s)}`),
      juz: T(`Juzʾ ${r.n} – beginnt bei ${bei}`, `الجزء ${arabZahl(r.n)} – يبدأ من ${bei}`),
      hizb: T(`Ḥizb ${r.n} – beginnt bei ${bei}`, `الحزب ${arabZahl(r.n)} – يبدأ من ${bei}`),
      viertel: T(`Rubʿ ${r.n} (${hizbText(((r.n - 1) >> 2) + 1, (r.n - 1) & 3)}) – beginnt bei ${bei}`, `${hizbText(((r.n - 1) >> 2) + 1, (r.n - 1) & 3)} – يبدأ من ${bei}`),
      seite: T(`Seite ${r.n} (Medina-Mushaf) – beginnt bei ${bei}`, `صفحة ${arabZahl(r.n)} (مصحف المدينة) – تبدأ من ${bei}`),
    }[r.art];
    return { hash: `#/s/${r.s}/${r.a}`, titel, unter, s: r.s, a: r.a, ref: `${r.s}:${r.a}` };
  }
  function fehlerText(r) {
    const ART = { juz: ['Juzʾ', 'الأجزاء'], hizb: ['Ḥizb', 'الأحزاب'], viertel: ['Rubʿ', 'الأرباع'], seite: ['Seiten', 'الصفحات'] };
    if (r.fehler === 'vers') return T(`Sure ${r.s} hat ${r.max} Verse`, `سورة ${arName(r.s)} آياتها ${arabZahl(r.max)}`);
    if (r.fehler === 'sure') return T('Suren gibt es von 1 bis 114', 'السور من ١ إلى ١١٤');
    if (r.fehler === 'bereich') return T(`${ART[r.art][0]}: 1 bis ${r.max}`, `${ART[r.art][1]}: من ١ إلى ${arabZahl(r.max)}`);
    if (r.fehler === 'leer') return '';
    return T('Nicht erkannt – zum Beispiel 2:255, Baqara 255, Juzʾ 30 oder Seite 42', 'لم أفهم – مثال: ٢:٢٥٥ أو البقرة ٢٥٥ أو جزء عم أو صفحة ٤٢');
  }

  // ------------------------------------------------------------ Daten
  const cache = new Map();
  function lade(pfad) {
    if (!cache.has(pfad)) {
      const p = fetch('daten/' + pfad).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
      p.catch(() => cache.delete(pfad));
      cache.set(pfad, p);
    }
    return cache.get(pfad);
  }
  let IDX = null;
  const SUREN = {};
  const KAT = {};
  let KATLISTE = [];

  const STATUS = {
    belegt: ['belegt', 'durch Wortlaut, Quellen oder Forschung gut gesichert'],
    umstritten: ['umstritten', 'in Forschung oder Überlieferung strittig'],
    deutung: ['Deutung', 'Auslegung oder Einschätzung – nicht beweisbar'],
  };
  const AMPEL = {
    'gestützt': ['gestuetzt', 'gestützt'], teilweise: ['teilweise', 'teilweise gestützt'],
    'nicht gestützt': ['nicht', 'nicht gestützt'], offen: ['offen', 'offen'], ohne: ['ohne', 'ohne Kurzurteil'],
  };
  const AMPEL_REIHE = ['gestützt', 'teilweise', 'nicht gestützt', 'offen', 'ohne'];
  const ampelKl = (s) => (AMPEL[s] || AMPEL.ohne)[0];
  const ampelTxt = (s) => (AMPEL[s] || AMPEL.ohne)[1];
  const statusHTML = (s) => s && STATUS[s] ? `<span class="st st-${s}" title="${esc(STATUS[s][1])}">${STATUS[s][0]}</span>` : '';
  const ampelHTML = (s) => `<span class="am am-${ampelKl(s)}">${ampelTxt(s)}</span>`;
  const dot = (k) => `<i class="d k-${esc(k)}" title="${esc(KAT[k] ? KAT[k].n : k)}"></i>`;

  // ------------------------------------------------------------ Text-Helfer
  const BIBEL = /(?:Gen|Ex|Lev|Num|Dtn|Jos|Ri|Rut|Sam|Kön|Chr|Esr|Neh|Est|Ijob|Hiob|Ps|Spr|Koh|Hld|Jes|Jer|Klgl|Ez|Dan|Hos|Joel|Am|Obd|Jona|Mi|Nah|Hab|Zef|Hag|Sach|Mal|Mt|Mk|Lk|Joh|Apg|Röm|Kor|Gal|Eph|Phil|Kol|Thess|Tim|Tit|Phlm|Hebr|Jak|Petr|Jud|Offb|Mose|Makk|Tob|Sir|Weish|Bar|Genesis|Exodus)\.?\s*$/;
  function verlinke(html) {
    return html.replace(/(^|[^\w:/.#&;])(\d{1,3}):(\d{1,3})(?:\s?([-–])\s?(\d{1,3}))?(?![\d:])/g, (m, vor, s, a, st, b, off, str) => {
      const S = +s; const A = +a; const su = SUREN[S];
      if (!su || A < 1 || A > su.v) return m;
      if (BIBEL.test(str.slice(Math.max(0, off - 14), off + vor.length))) return m;
      return `${vor}<a class="vref" href="#/s/${S}/${A}">${s}:${a}${b ? '–' + b : ''}</a>`;
    });
  }
  const absaetze = (t) => String(t || '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
    .map((p) => `<p>${verlinke(esc(p)).replace(/\n/g, '<br>')}</p>`).join('');
  const inline = (t) => verlinke(esc(t));
  function refTeile(ref) {
    const m = /^(\d+):(\d+)/.exec(String(ref || ''));
    return m ? [+m[1], +m[2]] : [0, 0];
  }
  const refHuebsch = (r) => String(r).replace(/-/g, '–');
  function norm(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss')
      .replace(/[ʿʾ'’`´]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ');
  }
  const VAR = { a: 'aäàáâāăą', o: 'oöòóôō', u: 'uüùúûū', e: 'eéèêē', i: 'iíìîī', s: 'sšṣś', h: 'hḥḫ', d: 'dḍḏ', t: 'tṭṯ', z: 'zẓž', g: 'gġǧ', c: 'cç', n: 'nñ' };
  function markRegex(terme) {
    const muster = (w) => w.split('').map((c) => VAR[c] ? `[${VAR[c]}]` : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[ʿʾ\'’]?');
    const teile = terme.filter((w) => w.length > 1).map((w) => [w, muster(w)]);
    if (!teile.length) return null;
    // kurze Wörter nur als ganzes Wort (wie bei der Suche) – ältere Browser ohne Lookbehind: einfach markieren
    try { return new RegExp('(' + teile.map(([w, m]) => (w.length <= 3 ? `(?<![\\p{L}\\p{N}])${m}[sn]?(?![\\p{L}\\p{N}])` : m)).join('|') + ')', 'giu'); } catch (e) { /* weiter */ }
    return new RegExp('(' + teile.map(([, m]) => m).join('|') + ')', 'giu');
  }
  const markiere = (t, rx) => rx ? esc(t).replace(rx, '<mark>$1</mark>') : esc(t);
  function auszug(t, rx, len) {
    if (!rx) return t.length > len ? t.slice(0, len) + ' …' : t;
    rx.lastIndex = 0;
    const m = rx.exec(t); rx.lastIndex = 0;
    if (!m || t.length <= len) return t.length > len ? t.slice(0, len) + ' …' : t;
    const start = Math.max(0, m.index - Math.floor(len / 3));
    return (start > 0 ? '… ' : '') + t.slice(start, start + len) + (start + len < t.length ? ' …' : '');
  }

  // ------------------------------------------------------------ Toast, Kopieren
  let toastT = 0;
  function toast(text, knopf, aktion) {
    const el = $('#toast');
    el.innerHTML = `<span>${esc(text)}</span>` + (knopf ? `<button type="button">${esc(knopf)}</button>` : '');
    if (knopf) el.querySelector('button').onclick = aktion;
    el.classList.add('an');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('an'), knopf ? 9000 : 2200);
  }
  async function kopiere(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* Fallback */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  // ------------------------------------------------------------ Verlauf (eigener Stapel für den Zurück-Knopf)
  // Die App stellt die Leseposition selbst wieder her (Scroll-Merker je Ort) – der Browser soll nicht dazwischenfunken.
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) { /* egal */ }
  let stapel = [];
  try { stapel = JSON.parse(sessionStorage.getItem('koran.stapel') || '[]'); } catch (e) { stapel = []; }
  let ersetzenNaechste = false;
  let ohneScrollNaechste = false;
  let istZurueck = false;
  function stapelMerken() { try { sessionStorage.setItem('koran.stapel', JSON.stringify(stapel.slice(-60))); } catch (e) { /* egal */ } }
  function stapelAktualisieren() {
    const h = location.hash || '#/';
    istZurueck = false;
    if (ersetzenNaechste) { stapel[Math.max(0, stapel.length - 1)] = h; ersetzenNaechste = false; } else if (stapel.length > 1 && stapel[stapel.length - 2] === h) { stapel.pop(); istZurueck = true; } else if (stapel[stapel.length - 1] !== h) stapel.push(h);
    stapelMerken();
  }
  function geh(hash, opt = {}) {
    if (opt.ohneScroll) ohneScrollNaechste = true;
    if (('#' + location.hash.replace(/^#/, '')) === hash) { route(); return; }
    if (opt.ersetzen) { ersetzenNaechste = true; location.replace(hash); } else location.hash = hash;
  }
  function zurueck(elternHash) {
    if (stapel.length > 1) history.back(); else geh(elternHash || '#/', { ersetzen: true });
  }
  $('#zurueck').addEventListener('click', () => zurueck(elternVon(location.hash)));
  function elternVon(h) {
    if (/^#\/s\//.test(h)) return '#/';
    if (/^#\/t\//.test(h) || /^#\/themen\//.test(h)) return '#/themen';
    if (/^#\/filter\//.test(h)) return '#/filter';
    return '#/';
  }
  // Kurzer Name eines Ortes (für „Zurück zu …“)
  const KURZ_T = {};
  function ortName(h) {
    const m = /^#\/([^/]*)\/?([^/]*)\/?([^/]*)/.exec(h || '#/') || [];
    const [, a, b, c] = m;
    if (!a) return T('Start', 'البداية');
    if (a === 's') return b ? T(`Sure ${b}${c ? ':' + c : ''}`, `سورة ${arName(+b)}`) : '';
    if (a === 't') return KURZ_T[b] || 'Thema';
    if (a === 'themen') return ({ thesen: 'Thesen', index: 'Themen A–Z', quer: 'Überschneidungen' })[b] || T('Themen', 'المواضيع');
    if (a === 'filter') return b && KAT[b] ? 'Filter: ' + KAT[b].n : T('Filter', 'التصفية');
    if (a === 'suche') return T('Suche', 'البحث');
    if (a === 'fahnen') return T('Fähnchen', 'علاماتي');
    return '';
  }

  // „Zurück zu 2:256“ nach einem Sprung (Notiz-Karte, Querverweis, Netz) – der Weg steht in wegSprung()/wegPruefen()
  const rueckEl = $('#rueck');
  $('#rueck-knopf').addEventListener('click', () => wegZurueck());
  $('#weg-zu').addEventListener('click', () => { weg = []; wegMerken(); rueckEl.hidden = true; });

  // ------------------------------------------------------------ Kopf, Leiste
  // ortZeile: zweite Zeile im Kopf (Pfadleiste) – in der Sure „Vers 12 von 286“ (Mushaf-Modus: Āya · Juzʾ · Ḥizb · Seite),
  // Tipp öffnet „Springen zu“; im Dossier „Abschnitt 4 von 24 · Titel“, Tipp öffnet das Inhaltsverzeichnis (act 'inhalt').
  function kopfSetzen(titel, tab, unterseite, ortZeile, ortAct) {
    const h1 = $('#seitentitel');
    kopfOrtA = 0; dosAkt = null;
    kopf.classList.remove('mit-fortschritt');
    if (ortZeile) {
      const act = ortAct || 'sprungblatt';
      h1.innerHTML = `<button type="button" class="kopf-ort-knopf" data-act="${act}" aria-label="${act === 'inhalt' ? 'Inhalt des Dossiers – wo bin ich?' : T('Springen zu …', 'انتقل إلى …')}"><span class="kt">${esc(titel)}</span><small id="kopf-ort"></small></button>`;
    } else h1.textContent = titel || '';
    kopf.classList.toggle('unterseite', !!unterseite);
    $('#zurueck').hidden = !unterseite;
    // Kopf-Zurück sagt, wohin es geht (Bildschirmleser, Tooltip)
    const ziel = stapel.length > 1 ? stapel[stapel.length - 2] : elternVon(location.hash);
    const zn = ortName(ziel);
    $('#zurueck').setAttribute('aria-label', T('Zurück', 'رجوع') + (zn && !einst.arUI ? ' zu ' + zn : ''));
    document.title = titel ? titel + ' – Koran im Faktencheck' : 'Koran im Faktencheck';
    $$('.leiste a').forEach((a) => a.classList.toggle('an', a.dataset.tab === tab));
    $('#knopf-suche').classList.toggle('an', tab === 'suche');
  }
  // Ortszeile im Kopf: folgt dem obersten sichtbaren Vers
  let kopfOrtA = 0;
  function kopfOrt(a) {
    const el = $('#kopf-ort');
    if (!el || !SD || !a || a === kopfOrtA) return;
    if (!ORT || !ortZeigen()) {   // einfache Ansicht: nur „Vers 12 von 286“ (orient.js wird dafür nicht geladen)
      kopfOrtA = a;
      el.textContent = T(`Vers ${a} von ${SD.n}`, `آية ${arabZahl(a)} من ${arabZahl(SD.n)}`);
      return;
    }
    const l = ORT.lage(SD.nr, a);
    if (!l) return;
    kopfOrtA = a;
    // kurz, damit auch die Seite auf 428 px noch hineinpasst (ص = صفحة, wie in Quellenangaben üblich)
    el.textContent = T(`V. ${a} · Juzʾ ${l.juz} · ${l.rub ? RUB_DE[l.rub] + ' ' : ''}Ḥizb ${l.hizb} · S. ${l.seite}`,
      `آية ${arabZahl(a)} · جزء ${arabZahl(l.juz)} · ${l.rub ? RUB_AR[l.rub] + ' ' : ''}حزب ${arabZahl(l.hizb)} · ص ${arabZahl(l.seite)}`);
  }
  function obersterVers() {
    for (const dy of [20, 44, 70]) {
      const el = document.elementFromPoint(Math.min(window.innerWidth - 30, window.innerWidth / 2), versOffset() + dy);
      const v = el && el.closest && el.closest('.v');
      if (v) return +v.dataset.a;
    }
    return 0;
  }
  // Bedienung umstellen: Kopf und Leiste sofort, Seiten beim Neuzeichnen
  function uiSprache() {
    const ar = einst.arUI;
    document.documentElement.dataset.ui = ar ? 'ar' : 'de';
    kopf.dir = ar ? 'rtl' : 'ltr';
    $('#leiste').dir = ar ? 'rtl' : 'ltr';
    $('#rueck').dir = ar ? 'rtl' : 'ltr';
    const L = ar ? ['القراءة', 'المواضيع', 'التصفية', 'علاماتي'] : ['Lesen', 'Themen', 'Filter', 'Fähnchen'];
    $$('.leiste a span').forEach((s, i) => { s.textContent = L[i]; s.lang = ar ? 'ar' : 'de'; });
    const k = $('#knopf-sprache');
    k.querySelector('span').textContent = ar ? 'DE' : 'العربية';
    k.querySelector('span').lang = ar ? 'de' : 'ar';
    k.setAttribute('aria-label', ar ? 'Bedienung auf Deutsch' : 'Bedienung auf Arabisch – العربية');
    k.setAttribute('aria-pressed', String(ar));
    $('.marke-text small').textContent = ar ? 'النص · السياق · النقد' : 'Text · Kontext · Kritik';
    $('#knopf-suche').setAttribute('aria-label', ar ? 'انتقال وبحث' : 'Suche');
    $('#knopf-ueber').setAttribute('aria-label', ar ? 'عن التطبيق' : 'Über diese App');
    $('#zurueck').setAttribute('aria-label', ar ? 'رجوع' : 'Zurück');
    $('#weg-zu').setAttribute('aria-label', ar ? 'إخفاء شريط الرجوع' : 'Weg ausblenden');
    if (!rueckEl.hidden) wegZeigen();
  }
  const scrollMerk = new Map();
  let aktuellerHash = '';
  function seite(html, cls = '') {
    // Arabische Bedienung: Themen, Filter und Thesen gibt es nur auf Deutsch – das steht oben, ehrlich und kurz
    const nurDe = einst.arUI && ['themen', 'thema', 'filter', 'thesen', 'index', 'quer'].includes(ansicht.typ)
      ? '<p class="nur-de" dir="rtl" lang="ar">هذا القسم متوفر باللغة الألمانية فقط.</p>' : '';
    main.innerHTML = `<div class="seite ${cls}">${nurDe}${html}</div>`;
  }
  function ladeAnzeige() { main.innerHTML = '<div class="lade" aria-busy="true"><div class="lade-zeile breit"></div><div class="lade-zeile"></div><div class="lade-zeile"></div></div>'; }
  function fehlerAnzeige(e) {
    // 503 kommt vom Service Worker, wenn keine Verbindung da ist; „Failed to fetch“/„Load failed“ ohne Service Worker
    const offline = !navigator.onLine || /HTTP 503|fetch|network|load failed/i.test(String(e && e.message));
    seite(`<div class="hinweis fehler"${RTL()}><b>${offline ? T('Keine Verbindung.', 'لا يوجد اتصال.') : T('Das ließ sich nicht laden.', 'تعذّر التحميل.')}</b><br>
      ${offline ? T('Dieser Teil wurde noch nicht geöffnet und ist darum nicht offline gespeichert.', 'لم يُفتح هذا الجزء من قبل، لذلك لم يُحفظ للاستخدام دون اتصال.') : esc(e && e.message || '')}
      <p><button class="knopf" type="button" data-act="neu">${T('Erneut versuchen', 'إعادة المحاولة')}</button></p></div>`);
  }

  // ------------------------------------------------------------ Router
  let ansicht = { typ: '' };
  let token = 0;
  async function route() {
    // Kurzlink zum Teilen: #2:255, #٢:٢٥٥, #2 → #/s/2/255 (ersetzt, damit „Zurück“ nicht hängen bleibt)
    let kurz = null;
    try { kurz = /^#\/?([0-9٠-٩]{1,3})(?:[:.,]([0-9٠-٩]{1,3}))?$/.exec(decodeURIComponent(location.hash)); } catch (e) { kurz = null; }
    if (kurz) { const s = +west(kurz[1]); const a = kurz[2] ? +west(kurz[2]) : 0; location.replace(`#/s/${s}${a ? '/' + a : ''}`); return; }
    histPosSetzen(ersetzenNaechste);
    stapelAktualisieren();
    if (aktuellerHash && ansicht.typ !== 'sure') scrollMerk.set(aktuellerHash, window.scrollY);
    const h = location.hash || '#/';
    const teile = decodeURIComponent(h.replace(/^#\/?/, '')).split('/').filter(Boolean);
    const ohneScroll = ohneScrollNaechste; ohneScrollNaechste = false;
    const t = ++token;
    if (!IDX) {
      try { await indexLaden(); } catch (e) { fehlerAnzeige(e); return; }
      if (t !== token) return;
    }
    const zurueckAuf = wegPruefen();
    const [a, b, c, d] = teile;
    if (a !== 's' || ansicht.typ !== 'sure' || +b !== ansicht.nr) blattZu(true);
    try {
      if (!a) await zeigeStart(t);
      else if (a === 's') await zeigeSure(t, +b, c ? parseInt(c, 10) : 0, d || '', ohneScroll);
      else if (a === 'themen' && b === 'thesen') await zeigeThesen(t);
      else if (a === 'themen' && b === 'index') await zeigeIndex(t);
      else if (a === 'themen' && b === 'quer') await zeigeQuer(t);
      else if (a === 'themen') await zeigeThemen(t);
      else if (a === 't') await zeigeThema(t, b, c);
      else if (a === 'filter') await zeigeFilter(t, b);
      else if (a === 'thesen') { geh('#/themen/thesen', { ersetzen: true }); return; }   // alte Direktlinks
      else if (a === 'suche') await zeigeSuche(t, teile.slice(1).join('/'));
      else if (a === 'fahnen') zeigeFahnen();
      else if (a === 'ueber') zeigeUeber();
      else { ansicht = { typ: 'x' }; kopfSetzen(T('Nicht gefunden', 'غير موجود'), '', true); seite(`<div class="hinweis"${RTL()}>${T('Diese Seite gibt es nicht.', 'هذه الصفحة غير موجودة.')} <a href="#/">${T('Zur Startseite', 'إلى البداية')}</a></div>`); }
    } catch (e) {
      if (t === token) { ansicht = { typ: 'fehler' }; fehlerAnzeige(e); }
      console.warn(e);
    }
    if (t !== token) return;
    if (ansicht.typ !== 'sure') {
      // zurück: genau an die gemerkte Stelle; sonst im Dossier an den Abschnitt aus dem Link (#/t/schwein/ab3), sonst oben
      const y = istZurueck ? scrollMerk.get(h) : null;
      if (y == null && ansicht.typ === 'thema' && ansicht.anker && document.getElementById(ansicht.anker)) sprungZu(ansicht.anker);
      else window.scrollTo(0, y || 0);
    }
    aktuellerHash = h;
    if (ansicht.typ === 'thema') { dosAkt = null; dossierOrt(); }
    // zurück an der Stelle, von der aus man aus dem Netz gesprungen ist: Netz-Blatt wieder auf
    if (zurueckAuf && zurueckAuf.blatt === 'netz' && ansicht.typ === 'sure' && SD && SD.nr === zurueckAuf.s && !/\/n\d+$/.test(h)) netzBlatt(zurueckAuf.a);
  }

  async function indexLaden() {
    IDX = await lade('index.json');
    IDX.suren.forEach((s) => { SUREN[s.nr] = s; });
    KATLISTE = IDX.kat;
    KATLISTE.forEach((k) => { KAT[k.k] = k; });
  }

  // ------------------------------------------------------------ Start (Lesen)
  let ortFilter = 'alle';
  function zeigeStart() {
    ansicht = { typ: 'start' };
    kopfSetzen('', 'lesen', false);
    const z = IDX.zahlen;
    const zu = Sp.get('zuletzt', null);
    const zuS = zu && SUREN[zu.s];
    const weiter = zuS ? `<a class="weiter-karte" href="#/s/${zu.s}/${zu.a}"${RTL()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v16l7-4 7 4V4z"/></svg>
        <span>${T(`<b>Weiterlesen: Sure ${zu.s}, Vers ${zu.a}</b><small>${esc(zuS.de)} · ${esc(zuS.name)}</small>`,
          `<b>تابع القراءة: ${esc(arName(zu.s))} ${arabZahl(zu.a)}</b><small lang="de">${esc(zuS.de)} · ${zu.s}:${zu.a}</small>`)}</span></a>` : '';
    // zuletzt gelesenes Dossier (Abschnitt) – ein Tipp zurück an die Stelle
    const zd = Sp.get('zuletzt-dossier', null);
    const weiterD = zd && zd.key && zd.t && !einst.arUI ? `<a class="weiter-karte dossier" href="#/t/${esc(zd.key)}${zd.id ? '/' + esc(zd.id) : ''}">
        ${WEG_IK.buch}<span><b>Weiterlesen im Dossier: ${esc(zd.t)}</b><small>${esc(zd.o || '')}</small></span></a>` : '';
    // zwei Wege zu den Themen, die man sonst nicht findet (Daten erst beim Öffnen geladen)
    const wege = startWegeHTML();
    const reiter = ortZeigen() ? `<div class="reiter" role="tablist"${RTL()}>${[['suren', 'Suren', 'السور'], ['juz', 'Juzʾ', 'الأجزاء'], ['hizb', 'Ḥizb', 'الأحزاب'], ['seite', 'Seiten', 'الصفحات']]
      .map(([r, de, ar]) => `<button type="button" role="tab" data-act="reiter" data-r="${r}" aria-selected="${startReiter === r}" class="${startReiter === r ? 'an' : ''}">${T(de, ar)}</button>`).join('')}</div>` : '';
    seite(`
      <section class="held"${RTL()}>
        ${T(`<h2>Der ganze Koran – Vers für Vers geprüft</h2>
        <p>Arabisch, eigene deutsche Übersetzung, auf Wunsch Englisch. Dazu kritische, ehrliche Notizen: Widersprüche, Psychologie der Sprache, Wissenschaft, Geschichte, Parallelen, Hadith und Sira.</p>`,
        `<h2>القرآن كاملًا – آيةً آية</h2>
        <p>النص العربي برواية حفص (بالرسم العثماني أو الإملائي)، مع ترجمة ألمانية وتعليقات نقدية تعرض التناقضات والسياق التاريخي والآراء المخالفة. الترجمة والتعليقات باللغة الألمانية فقط.</p>`)}
        <div class="zahlen">
          <div><b>${zl(z.suren)}</b><span>${T('Suren', 'سورة')}</span></div><div><b>${einst.arUI ? arabZahl(z.verse) : z.verse.toLocaleString('de-DE')}</b><span>${T('Verse', 'آية')}</span></div>
          ${einst.arUI ? `<div><b>${arabZahl(30)}</b><span>جزءًا</span></div><div><b>${arabZahl(604)}</b><span>صفحة</span></div>`
            : `<div><b>${z.notizen.toLocaleString('de-DE')}</b><span>Notizen</span></div><div><b>${z.themen}</b><span>Themen</span></div>`}
        </div>
        <div class="held-knoepfe">
          <a class="knopf hell" href="#/s/1">${T('Mit Sure 1 beginnen', 'ابدأ بسورة الفاتحة')}</a>
          ${T('<a class="knopf" href="#/filter">Stellen nach Kategorie</a>', '<button type="button" class="knopf" data-act="sprungblatt">انتقل إلى آية أو جزء أو صفحة</button>')}
        </div>
      </section>
      ${weiter}${weiterD}
      ${wege}
      <a class="suchfeld-falsch" href="#/suche"${RTL()}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>${T('Suchen: Wort, Sure oder „4:34“', 'انتقال: ٢:٢٥٥ · البقرة ٢٥٥ · جزء عم · صفحة ٤٢')}</a>
      ${reiter}
      <div id="reiter-inhalt">${startReiter === 'suren' || !ortZeigen() ? surenListeHTML() : '<div class="lade"><div class="lade-zeile breit"></div><div class="lade-zeile"></div></div>'}</div>`);
    if (startReiter !== 'suren' && ortZeigen()) reiterZeigen(startReiter);
    else ortAnwenden();
  }
  let startReiter = 'suren';
  const WEG_IK = {
    abc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 18.5L7.5 5.5h1l4 13M5 14h6"/><path d="M14.5 6h6M14.5 10.5h6M14.5 15h4M14.5 19.5h6"/></svg>',
    quer: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>',
    buch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10.5M9 8.5h6"/></svg>',
    inhalt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/></svg>',
  };
  // Zwei Karten: Themen A–Z und Überschneidungen (Start und Themen-Seite) – Zahlen aus index.json, Daten erst beim Öffnen
  function startWegeHTML() {
    const z = (IDX && IDX.zahlen) || {};
    return `<div class="wege"${einst.arUI ? ' lang="de" dir="ltr"' : ''}>
      <a class="weg-karte" href="#/themen/index">${WEG_IK.abc}<span><b>Themen A–Z</b><small>${z.stichworte ? z.stichworte + ' Stichwörter, ' : ''}direkt zur Stelle</small></span></a>
      <a class="weg-karte quer" href="#/themen/quer">${WEG_IK.quer}<span><b>Überschneidungen und Entdeckungen</b><small>${z.ueberschneidungen ? z.ueberschneidungen + ' Funde mit Urteil' : 'mit Urteil'}</small></span></a>
    </div>`;
  }
  function surenListeHTML() {
    return `<div class="ort-filter" role="group" aria-label="${T('Nach Ort filtern', 'تصفية حسب مكان النزول')}"${RTL()}>
        <button type="button" class="chip ${ortFilter === 'alle' ? 'an' : ''}" data-act="ort" data-o="alle">${T('Alle 114', 'الكل ١١٤')}</button>
        <button type="button" class="chip ${ortFilter === 'mk' ? 'an' : ''}" data-act="ort" data-o="mk"><i style="background:var(--mk)"></i>${T('Mekka', 'مكية')}</button>
        <button type="button" class="chip ${ortFilter === 'md' ? 'an' : ''}" data-act="ort" data-o="md"><i style="background:var(--md)"></i>${T('Medina', 'مدنية')}</button>
        ${legendeKnopf(T('Balken: Anteil der Anmerkungen je Art', 'الشريط: نسبة التعليقات حسب النوع'), 'lg-balken')}
      </div>
      <ul class="suren" id="surenliste">${IDX.suren.map((s) => sureZeile(s)).join('')}</ul>`;
  }
  function sureZeile(s) {
    const ges = Object.values(s.k).reduce((x, y) => x + y, 0) || 1;
    const bar = KATLISTE.filter((k) => s.k[k.k]).map((k) => `<i class="k-${k.k}" style="flex:${s.k[k.k]}"></i>`).join('');
    if (einst.arUI) {
      return `<li class="sure-zeile o-${s.o}${s.l ? ' l-' + s.l : ''}" data-o="${s.o}" dir="rtl" lang="ar"><a href="#/s/${s.nr}">
      <span class="nr">${arabZahl(s.nr)}</span>
      <span class="sure-name"><b>سورة ${esc(arName(s.nr))}</b><small>آياتها ${arabZahl(s.v)} · ${ortAr(s)}</small></span>
      <span class="sure-de" lang="de">${esc(s.de)}</span>
      <span class="sure-meta">${leitMarke(s.l, 'sure')}<span>تعليقات: ${arabZahl(s.z)}</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>
    </a></li>`;
    }
    return `<li class="sure-zeile o-${s.o}${s.l ? ' l-' + s.l : ''}" data-o="${s.o}"><a href="#/s/${s.nr}">
      <span class="nr">${s.nr}</span>
      <span class="sure-name"><b>${esc(s.de)}</b><small>${esc(s.name)} · ${ortDe(s)}</small></span>
      <span class="sure-ar" lang="ar">${esc(s.ar.replace(/^سُ?و?ْ?رَ?ةُ?\s*/, ''))}</span>
      <span class="sure-meta">${leitMarke(s.l, 'sure')}<span>${s.v} Verse · ${s.z} Notizen</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>
    </a></li>`;
  }
  // Reiter auf der Startseite: Suren | Juzʾ | Ḥizb (mit Vierteln) | Seiten (Medina-Mushaf)
  async function reiterZeigen(r) {
    startReiter = r;
    $$('[data-act="reiter"]').forEach((b) => { const an = b.dataset.r === r; b.classList.toggle('an', an); b.setAttribute('aria-selected', String(an)); });
    const box = $('#reiter-inhalt');
    if (!box) return;
    if (r === 'suren') { box.innerHTML = surenListeHTML(); ortAnwenden(); return; }
    try { await ortBereit(); } catch (e) { box.innerHTML = `<div class="hinweis fehler"${RTL()}>${T('Die Übersicht ließ sich nicht laden (offline?).', 'تعذّر تحميل الفهرس (لا يوجد اتصال؟).')}</div>`; return; }
    if (startReiter !== r || !$('#reiter-inhalt')) return;
    const wo = (s, a) => { const l = ORT.lage(s, a); return T(`${SUREN[s].de} ${s}:${a} · Seite ${l.seite}`, `${arName(s)} ${arabZahl(a)} · صفحة ${arabZahl(l.seite)}`); };
    if (r === 'juz') {
      box.innerHTML = `<ul class="ort-liste"${RTL()}>${META.juz.map(([s, a, w], i) => `<li><a class="ort-karte" href="#/s/${s}/${a}">
        <span class="nr">${zl(i + 1)}</span><b class="anfang" lang="ar" dir="rtl">${esc(w)}</b><small>${T(`Juzʾ ${i + 1} · `, `الجزء ${arabZahl(i + 1)} · `)}${wo(s, a)}</small></a></li>`).join('')}</ul>`;
    } else if (r === 'hizb') {
      const q = (i) => { const [s, a, w] = META.viertel[i]; const rr = i & 3;
        return `<li><a href="#/s/${s}/${a}"><span class="q">${rr ? STERN + T(RUB_DE[rr], RUB_AR[rr]) : T('Anfang', 'البداية')}</span><span class="mitte"><b class="anfang" lang="ar" dir="rtl">${esc(w)}</b><small>${wo(s, a)}</small></span></a></li>`; };
      const html = [];
      for (let h = 1; h <= 60; h++) {
        const [s, a] = META.viertel[(h - 1) * 4];
        html.push(`<details class="hizb"><summary><span class="nr">${zl(h)}</span><span class="mitte"><b>${hizbText(h, 0)}</b><small>${T(`Juzʾ ${Math.ceil(h / 2)} · `, `الجزء ${arabZahl(Math.ceil(h / 2))} · `)}${wo(s, a)}</small></span></summary>
          <ul class="viertel-liste">${[0, 1, 2, 3].map((k) => q((h - 1) * 4 + k)).join('')}</ul></details>`);
      }
      box.innerHTML = `<p class="such-info"${RTL()}>${T('Jeder Ḥizb hat vier Viertel (Rubʿ). Tippen öffnet die Viertel mit ihren ersten Wörtern.', 'لكل حزب أربعة أرباع. اضغط لعرض الأرباع بأوائل كلماتها.')}</p><div class="hizb-liste"${RTL()}>${html.join('')}</div>`;
    } else if (r === 'seite') {
      box.innerHTML = `<form class="seite-sprung" id="seite-form"${RTL()}><label for="seite-ein">${T('Seite', 'صفحة')}</label>
          <input id="seite-ein" inputmode="numeric" enterkeyhint="go" autocomplete="off" placeholder="${T('1–604', '١–٦٠٤')}" aria-label="${T('Seite im Medina-Mushaf', 'رقم الصفحة في مصحف المدينة')}">
          <button type="submit" class="knopf haupt">${T('Öffnen', 'افتح')}</button></form>
        <p class="sprung-vorschau" id="seite-vorschau"${RTL()}></p>
        <div class="chips seiten-chips"${RTL()}>${META.juz.map(([s, a], i) => { const p = ORT.lage(s, a).seite; return `<a class="chip" href="#/s/${s}/${a}">${T(`S. ${p}`, `ص ${arabZahl(p)}`)}<small>${T(`Juzʾ ${i + 1}`, `ج ${arabZahl(i + 1)}`)}</small></a>`; }).join('')}</div>
        <div class="hinweis klein"${RTL()}>${esc(T(META.seiten.de, META.seiten.ar + ' لا يوجد جدول مفتوح لأرقام صفحات المصحف المصري، لذلك نعرض صفحات مصحف المدينة فقط.'))}</div>`;
      const ein = $('#seite-ein');
      const vorschau = () => {
        const n = parseInt(west(ein.value), 10);
        const el = $('#seite-vorschau');
        if (!ein.value.trim()) { el.textContent = ''; return null; }
        const z = ORT.anfang('seite', n);
        el.classList.toggle('fehler', !z);
        el.textContent = z ? T(`Seite ${n} beginnt bei ${z.s}:${z.a} (${SUREN[z.s].de})`, `صفحة ${arabZahl(n)} تبدأ من ${arName(z.s)} ${arabZahl(z.a)}`) : T('Seiten 1 bis 604', 'الصفحات من ١ إلى ٦٠٤');
        return z;
      };
      ein.addEventListener('input', vorschau);
      $('#seite-form').addEventListener('submit', (e) => { e.preventDefault(); const z = vorschau(); if (z) { ein.blur(); geh(`#/s/${z.s}/${z.a}`); } });
    }
  }
  function ortAnwenden() {
    $$('#surenliste li').forEach((li) => { li.hidden = ortFilter !== 'alle' && li.dataset.o !== ortFilter; });
  }

  // ------------------------------------------------------------ Sure
  let SD = null;            // Daten der offenen Sure
  let sureRender = 0;
  async function zeigeSure(t, nr, vers, nid, ohneScroll) {
    const S = SUREN[nr];
    if (!S) { kopfSetzen('Nicht gefunden', 'lesen', true); seite('<div class="hinweis">Diese Sure gibt es nicht.</div>'); ansicht = { typ: 'x' }; return; }
    if (vers > S.v) vers = S.v;
    const titel = T(`${nr} · ${S.de}`, `سورة ${arName(nr)}`);
    if (ansicht.typ === 'sure' && ansicht.nr === nr && SD && SD.nr === nr && $('#verse')) {
      kopfSetzen(titel, 'lesen', true, true);
      if (vers && !ohneScroll && vers !== ansicht.vers) springe(vers, !nid, !istZurueck);
      if (!ohneScroll) ansicht.vers = vers;
      kopfOrt(obersterVers() || vers || 1);
      if (nid) notizOeffnen(nid); else if (blattArt === 'notiz' || blattArt === 'netz') blattZu();
      return;
    }
    kopfSetzen(titel, 'lesen', true, true);
    ansicht = { typ: 'sure', nr, vers };
    ladeAnzeige();
    // Netz parallel holen: ist es vor der Sure da, steht es gleich im ersten Bild, sonst wird es nachgetragen
    let netzDa = null;
    const netzP = lade('netz/' + pad3(nr) + '.json');
    netzP.then((n) => { netzDa = n; }, () => {});
    const [d, u] = await Promise.all([lade('s/' + pad3(nr) + '.json'), arabVorbereiten(nr)]);
    if (t !== token) return;
    SD = d;
    if (netzDa) SD.netz = netzDa;
    SD.u = u;
    SD.nachId = {};
    d.notizen.forEach((n, i) => { SD.nachId[n.id] = i; });
    if (einst.uth && !u) toast(T('Mushaf-Text gerade nicht erreichbar – einfache Schrift', 'تعذّر تحميل الرسم العثماني – يظهر الخط الإملائي'));
    kopfSetzen(T(`${nr} · ${S.de}`, `سورة ${arName(nr)}`), 'lesen', true, true);
    sureAufbauen(vers);
    if (vers) springe(vers, !nid, !istZurueck);
    else window.scrollTo(0, 0);
    kopfOrt(vers || 1);
    if (nid) notizOeffnen(nid);
    if (!d.netz) netzP.then((n) => { if (SD === d) { d.netz = n; netzEinsetzenAlle(); } }, () => { /* offline: ohne Netz */ });
  }
  // Was die Sure im Mushaf-/Arabisch-Modus zusätzlich braucht – alles erst jetzt geladen, danach im Cache
  async function arabVorbereiten(nr) {
    const sp = einst.uth && !AMIRI ? schriftLaden() : null;
    const [u] = await Promise.all([
      einst.uth ? lade('u/' + pad3(nr) + '.json').catch(() => null) : null,
      ortZeigen() ? ortBereit().catch(() => null) : null,
      sp ? Promise.race([sp, warte(1500)]) : null,
    ]);
    // Schrift kam erst nach 1,5 s (langsames Netz): dann einmal mit Mushaf-Versende-Zeichen neu zeichnen
    if (sp && !AMIRI) sp.then((ok) => { if (ok && einst.uth && ansicht.typ === 'sure' && SD && SD.nr === nr) neuZeichnenAmOrt(); });
    return u;
  }
  function sureAufbauen(bisVers) {
    const d = SD; const S = SUREN[d.nr];
    const intro = d.intro || {};
    const katZ = KATLISTE.filter((k) => S.k[k.k]);
    const felder = [['inhalt', 'Inhalt'], ['zeit', 'Zeit der Entstehung'], ['aufbau', 'Aufbau'], ['kontext', 'Kontext']]
      .filter(([k]) => intro[k])
      .map(([k, l], i) => `<details ${i === 0 ? 'open' : ''}><summary>${l}</summary><div class="txt">${absaetze(intro[k])}</div></details>`).join('');
    const vor = SUREN[d.nr - 1]; const nach = SUREN[d.nr + 1];
    const ar = einst.arUI;
    const l1 = ORT && ortZeigen() ? ORT.lage(d.nr, 1) : null;
    const ortChip = S.ou ? `<span class="chip ort-strittig" title="${T('Forschung: eher Mekka · Medina-Mushaf: Medina', 'مكية عند كثير من الباحثين، ومدنية في مصحف المدينة')}">${T(ortDe(S), ortAr(S))}</span>`
      : `<span class="chip ort-${d.o}">${T(esc(d.ort), ortAr(S))}</span>`;
    seite(`
      <div class="unterkopf"${RTL()}>
        <form class="vers-sprung" id="vers-sprung"><label for="vers-ein">${T('Vers', 'آية')}</label>
          <input id="vers-ein" inputmode="${ortZeigen() ? 'text' : 'numeric'}" enterkeyhint="go" autocomplete="off" placeholder="${T(`1–${d.n}`, `١–${arabZahl(d.n)}`)}" aria-label="${T('Zu Vers springen', 'انتقل إلى آية')}"></form>
        <button type="button" class="knopf" data-act="alle">${T('Notizen', 'تعليقات')} ${zl(d.notizen.length)}</button>
        <span class="rechts"><button type="button" class="ikon-knopf text" data-act="en" aria-pressed="${einst.en}" aria-label="${T('Englische Übersetzung (Pickthall) zeigen', 'إظهار الترجمة الإنجليزية (بكثال)')}">EN</button>
          <button type="button" class="ikon-knopf" data-act="einst" aria-label="${T('Ansicht einstellen', 'إعدادات العرض')}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><text x="2" y="17" style="font-size:13px">A</text><text x="11" y="17" style="font-size:9px">a</text><path d="M17 8h5M17 13h5M17 18h5"/></svg></button></span>
      </div>
      <header class="sure-kopf"${RTL()}>
        <div class="ar-name" lang="ar">${esc(d.ar)}</div>
        ${ar ? `<div class="sub">السورة ${arabZahl(d.nr)} · <span lang="de">${esc(d.de)} · ${esc(d.name)}</span></div>`
          : `<h2>${esc(d.de)}</h2><div class="sub">Sure ${d.nr} · ${esc(d.name)}${d.en ? ' · ' + esc(d.en) : ''}</div>`}
        <div class="chips">${ortChip}<span class="chip">${T(`${d.n} Verse`, `آياتها ${arabZahl(d.n)}`)}</span>${l1 ? `<span class="chip">${T(`Juzʾ ${l1.juz} · Seite ${l1.seite}`, `الجزء ${arabZahl(l1.juz)} · صفحة ${arabZahl(l1.seite)}`)}</span>` : ''}<span class="chip">${T(`${d.notizen.length} Notizen`, `تعليقات: ${arabZahl(d.notizen.length)}`)}</span></div>
      </header>
      <section class="einleitung" aria-label="Einleitung zur Sure" lang="de" dir="ltr">
        ${ar ? '<p class="nur-de" dir="rtl" lang="ar">المقدمة والتعليقات باللغة الألمانية فقط.</p>' : ''}
        ${felder}
        ${katZ.length ? `<div class="kat-uebersicht"><span class="bar" aria-hidden="true">${katZ.map((k) => `<i class="k-${k.k}" style="flex:${S.k[k.k]}"></i>`).join('')}</span>
          <div class="kat-erkl">${legendeKnopf('Balken: Anteil der Anmerkungen je Art', 'lg-balken')}${S.l ? leitMarke(S.l, 'sure') : ''}</div>
          <div class="chips">${katZ.map((k) => `<button type="button" class="chip" data-act="alle" data-k="${k.k}">${dot(k.k)}${esc(k.n)} ${S.k[k.k]}</button>`).join('')}</div></div>` : ''}
      </section>
      ${basmalaHTML()}
      <div class="verse ${einst.no ? '' : 'ohne-notizen'}" id="verse"></div>
      <div class="mehr-laden" id="mehr-laden"${RTL()}>${T('Verse werden geladen …', 'جارٍ تحميل الآيات …')}</div>
      <nav class="sure-nav" aria-label="${T('Nachbar-Suren', 'السورة السابقة والتالية')}"${RTL()}>
        ${vor ? `<a href="#/s/${vor.nr}">${T(`<small>‹ Sure ${vor.nr}</small><b>${esc(vor.de)}</b>`, `<small>السورة السابقة · ${arabZahl(vor.nr)}</small><b>${esc(arName(vor.nr))}</b>`)}</a>` : '<span style="flex:1"></span>'}
        ${nach ? `<a class="rechts" href="#/s/${nach.nr}">${T(`<small>Sure ${nach.nr} ›</small><b>${esc(nach.de)}</b>`, `<small>السورة التالية · ${arabZahl(nach.nr)}</small><b>${esc(arName(nach.nr))}</b>`)}</a>` : '<span style="flex:1"></span>'}
      </nav>`);
    $('#vers-sprung').addEventListener('submit', async (e) => {
      e.preventDefault();
      const roh = west($('#vers-ein').value).trim();
      if (/^\d{1,3}$/.test(roh)) {
        const v = +roh;
        if (v >= 1 && v <= d.n) { $('#vers-ein').blur(); ansicht.vers = 0; geh(`#/s/${d.nr}/${v}`); } else toast(T(`Vers 1 bis ${d.n}`, `الآيات من ١ إلى ${arabZahl(d.n)}`));
        return;
      }
      // sonst wie das Sprungfeld: „2:255“, „صفحة ٤٣“, „جزء عم“ …
      try { await ortBereit(); } catch (f) { toast(T(`Vers 1 bis ${d.n}`, `الآيات من ١ إلى ${arabZahl(d.n)}`)); return; }
      const z = deuteZiel(roh);
      if (z.hash) { $('#vers-ein').blur(); ansicht.vers = 0; geh(z.hash); } else if (z.fehler) toast(z.fehler);
    });
    // in Blöcken: bis zum Ziel sofort, den Rest stückweise anhängen (verschiebt nichts oberhalb)
    const box = $('#verse');
    const erst = Math.min(d.n, Math.max(30, (bisVers || 0) + 14));
    box.insertAdjacentHTML('beforeend', verseHTML(1, erst));
    const r = ++sureRender;
    const weiter = () => {          // zählt jedes Mal neu im DOM – springe() darf vorher schon Verse anhängen
      if (r !== sureRender || !document.body.contains(box)) return;
      const ab = box.children.length + 1;
      if (ab > d.n) { const m = $('#mehr-laden'); if (m) m.hidden = true; return; }
      box.insertAdjacentHTML('beforeend', verseHTML(ab, Math.min(d.n, ab + 39)));
      setTimeout(weiter, 16);
    };
    if (erst >= d.n) $('#mehr-laden').hidden = true; else setTimeout(weiter, 60);
  }
  // Basmala: in Sure 1 Vers 1, sonst Eingangsformel über der Sure (nicht mitgezählt), in Sure 9 fehlt sie.
  function basmalaHTML() {
    const b = SD && SD.bas;
    if (!b) return '';
    const uth = einst.uth && SD.u && SD.u.bas;
    return `<div class="basmala" id="basmala">
      ${einst.ar ? `<p class="ar${uth ? ' uth' : ''}" lang="ar" dir="rtl">${esc(uth ? SD.u.bas : b[0])}</p>` : ''}
      <p class="de" lang="de">${esc(b[1])}</p>
      <small${RTL()}>${T('Basmala · steht über der Sure, wird hier nicht als Vers gezählt', 'البسملة · في أول السورة، ولا تُعدّ آيةً منها في العدّ الكوفي')}</small>
    </div>`;
  }
  // Arabischer Vers: einfache Schrift wie bisher oder Mushaf (Uthmani, Tanzil 1.1 unverändert) mit Versende-Zeichen ۝ + Ziffer
  function arabHTML(a, einfach) {
    if (einst.uth && SD.u && SD.u.v[a - 1]) {
      const t = SD.u.v[a - 1];
      const sajda = AMIRI && ORT && ORT.lage(SD.nr, a).sajda ? ' <span class="sajda-z" title="سجدة">۩</span>' : '';
      const ende = AMIRI ? `<span class="aend-uth">۝${arabZahl(a)}</span>${sajda}` : `<span class="aend">${arabZahl(a)}</span>`;
      const i = t.lastIndexOf(' ');
      // letztes Wort + Versende-Zeichen nie getrennt: die Nummer steht nie allein in einer Zeile
      return `<p class="ar uth" lang="ar" dir="rtl">${i > 0 ? esc(t.slice(0, i)) + ' ' : ''}<span class="nw">${esc(t.slice(i + 1))} ${ende}</span></p>`;
    }
    return `<p class="ar" lang="ar" dir="rtl">${esc(einfach)}<span class="aend">${arabZahl(a)}</span></p>`;
  }
  // Randmarken wie im Mushaf: Seitenwechsel (Medina), Juzʾ-, Ḥizb- und Viertelanfang, Sajda
  function randHTML(a) {
    if (!ORT || !ortZeigen() || einst.mk === false) return '';
    const m = ORT.marken(SD.nr, a);
    const teile = [];
    if (m.juz) teile.push(`<span class="rm rm-juz">${T(`Juzʾ ${m.juz}`, `الجزء ${arabZahl(m.juz)}`)}</span>`);
    if (m.hizb) teile.push(`<span class="rm rm-hizb">${m.rub ? STERN : ''}${hizbText(m.hizb, m.rub)}</span>`);
    if (m.sajda) teile.push(`<span class="rm rm-sajda">${T('Sajda (Niederwerfung)', 'موضع سجدة')}</span>`);
    if (!teile.length && !m.seite) return '';
    return `<div class="rand"${einst.arUI ? ' dir="rtl" lang="ar"' : ''}>${m.seite ? `<div class="seitenlinie"><span>${T(`Seite ${m.seite}`, `صفحة ${arabZahl(m.seite)}`)}</span></div>` : ''}${teile.length ? `<div class="rmarken">${teile.join('')}</div>` : ''}</div>`;
  }
  function verseHTML(von, bis) {
    const out = [];
    for (let a = von; a <= bis; a++) out.push(versHTML(a));
    return out.join('');
  }
  function versHTML(a) {
    const d = SD; const [ar, de, en] = d.v[a - 1];
    const ank = d.anker[a] || [];
    const ber = d.bereich[a];
    let cls = 'v'; let st = '';
    const leitVon = (i) => (d.notizen[i] && d.notizen[i].l) || '';
    const vl = (d.vl && d.vl[a]) || (ank.length ? leitVon(ank[0]) : ber != null ? leitVon(ber) : '');
    if (ank.length) cls += ' ank'; else if (ber != null) cls += ' inb';
    if (vl && (ank.length || ber != null)) st = `--kb:var(--lc-${vl})`;
    const ref = `${d.nr}:${a}`;
    const fl = !!FAHNEN[ref];
    const kats = [];
    ank.forEach((i) => (d.notizen[i].kat || []).forEach((k) => { if (!kats.includes(k)) kats.push(k); }));
    const chips = ank.map((i) => ncHTML(d.notizen[i], i, 'notiz', '')).join('');
    const refZ = einst.arUI ? `${arabZahl(d.nr)}:${arabZahl(a)}` : ref;
    return `<article class="${cls}" id="v${a}" data-a="${a}" style="${st}">
      ${randHTML(a)}
      <div class="vk"${RTL()}><button type="button" class="vn" data-act="vers" aria-label="${T(`Vers ${ref} kopieren`, `نسخ الآية ${refZ} مع الرابط`)}">${refZ}</button>
        ${kats.length ? `<span class="dots" aria-hidden="true">${kats.slice(0, 8).map(dot).join('')}</span>` : ''}
        <button type="button" class="fa" data-act="fahne" aria-pressed="${fl}" aria-label="${T(`Fähnchen an ${ref}`, `علامة عند ${refZ}`)}">${FAHNE_SVG}</button></div>
      ${einst.ar ? arabHTML(a, ar) : ''}
      <p class="de">${esc(de)}</p>
      ${einst.en && en ? `<p class="en" lang="en">${esc(en)}</p>` : ''}
      ${chips ? `<div class="nl">${chips}</div>` : ''}
      ${netzZeile(a)}
    </article>`;
  }
  // Notiz-Chip: oben Zeichen + Leit-Art + Kategorie-Punkte, darunter der Titel (Randstreifen in der Leit-Farbe)
  function ncHTML(n, j, act, vorTitel) {
    const l = n.l || '';
    return `<button type="button" class="nc${l ? ' l-' + l : ''}" data-act="${act}" data-n="${j}">
        <span class="nc-mitte"><span class="nc-art">${l ? `${LEIT_IK[l]}<span>${esc(leitKurz(l))}</span>` : ''}<span class="dots">${(n.kat || []).slice(0, 5).map(dot).join('')}</span></span>
        <span class="nct">${vorTitel || ''}${esc(n.titel)}</span></span>${statusHTML(n.status)}<span class="pfeil"></span></button>`;
  }
  const FAHNE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4"/><path d="M6 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0z"/></svg>';
  function versOffset() {
    const uk = $('.unterkopf');
    const klebt = uk && getComputedStyle(uk).position === 'sticky';
    return kopf.offsetHeight + (klebt ? uk.offsetHeight : 0) + 6;
  }
  // kontext: Ankunft von außen (Dossier, Suche, Netz …) – hochkant bleibt der Schluss des Vorverses sichtbar, damit man
  // den Zusammenhang sieht (quer mit wenig Höhe steht der Zielvers oben); der Kopf nennt Sure und „Vers x von y“.
  function springe(a, blitz, kontext) {
    let el = document.getElementById('v' + a);
    if (!el && SD) { // noch nicht angehängt: bis dahin sofort einfügen
      const box = $('#verse');
      const da = box ? box.children.length : 0;
      if (box && a > da) box.insertAdjacentHTML('beforeend', verseHTML(da + 1, Math.min(SD.n, a + 14)));
      el = document.getElementById('v' + a);
    }
    if (!el) return;
    let y = el.getBoundingClientRect().top + window.scrollY - versOffset();
    const vor = kontext && a > 1 && window.innerHeight > 560 ? el.previousElementSibling : null;
    if (vor) { y -= Math.min(vor.offsetHeight * 0.45, window.innerHeight * 0.2); kontextBis = Date.now() + 700; }
    window.scrollTo(0, Math.max(0, y));
    if (blitz) { el.classList.remove('ziel'); void el.offsetWidth; el.classList.add('ziel'); }
    Sp.set('zuletzt', { s: SD.nr, a });
    kopfOrtA = 0; kopfOrt(a);
  }
  // Ortszeile beim Scrollen nachführen (gedrosselt, nur im Mushaf-/Arabisch-Modus)
  // nach einer Ankunft mit Zusammenhang (Vorvers sichtbar) nennt der Kopf den Zielvers, nicht den angeschnittenen Vorvers
  let kontextBis = 0;
  let ortT = 0;
  window.addEventListener('scroll', () => {
    if (ortT || ansicht.typ !== 'sure' || !SD || Date.now() < kontextBis) return;
    ortT = setTimeout(() => { ortT = 0; if (ansicht.typ === 'sure') kopfOrt(obersterVers()); }, 140);
  }, { passive: true });
  // Leseposition merken (für „Weiterlesen“)
  let merkT = 0;
  window.addEventListener('scroll', () => {
    if (ansicht.typ !== 'sure' || !SD || Date.now() < kontextBis) return;
    clearTimeout(merkT);
    merkT = setTimeout(() => {
      const el = document.elementFromPoint(Math.min(window.innerWidth - 30, window.innerWidth / 2), versOffset() + 20);
      const v = el && el.closest && el.closest('.v');
      if (v) Sp.set('zuletzt', { s: SD.nr, a: +v.dataset.a });
    }, 500);
  }, { passive: true });

  function neuZeichnenAmOrt() {
    if (ansicht.typ !== 'sure' || !SD) return;
    const el = document.elementFromPoint(window.innerWidth / 2, versOffset() + 20);
    const v = el && el.closest && el.closest('.v');
    const a = v ? +v.dataset.a : 0;
    const box = $('#verse');
    const enK = $('[data-act="en"]');
    if (enK) enK.setAttribute('aria-pressed', String(einst.en));
    const anzahl = box.children.length;
    box.className = 'verse' + (einst.no ? '' : ' ohne-notizen');
    const bas = $('#basmala');
    if (bas) bas.outerHTML = basmalaHTML();
    box.innerHTML = verseHTML(1, Math.max(anzahl, a + 10, 30) > SD.n ? SD.n : Math.max(anzahl, a + 10, 30));
    if (a) springe(a, false);
  }
  // Einstellung geändert: erst nachladen, was der neue Modus braucht (Mushaf-Text, Schrift, Orientierung), dann neu zeichnen
  async function ansichtWechsel() {
    if (ansicht.typ !== 'sure' || !SD) return;
    const nr = SD.nr;
    const u = await arabVorbereiten(nr);
    if (ansicht.typ !== 'sure' || !SD || SD.nr !== nr) return;
    if (u) SD.u = u; else if (einst.uth) toast(T('Mushaf-Text gerade nicht erreichbar – einfache Schrift', 'تعذّر تحميل الرسم العثماني – يظهر الخط الإملائي'));
    neuZeichnenAmOrt();
  }
  // Bedienungssprache gewechselt: Kopf/Leiste sofort, die offene Seite an derselben Stelle neu aufbauen
  async function spracheWechsel() {
    uiSprache();
    if (ansicht.typ === 'sure' && SD) {
      const a = obersterVers() || ansicht.vers || 0;
      await arabVorbereiten(SD.nr).then((u) => { if (u) SD.u = u; });
      if (ansicht.typ !== 'sure' || !SD) return;
      kopfSetzen(T(`${SD.nr} · ${SUREN[SD.nr].de}`, `سورة ${arName(SD.nr)}`), 'lesen', true, true);
      sureAufbauen(a);
      if (a) springe(a, false); else { window.scrollTo(0, 0); kopfOrt(1); }
      if (blattArt === 'einst') einstBlatt();
      return;
    }
    const y = window.scrollY;
    await route();
    window.scrollTo(0, y);
  }

  // ------------------------------------------------------------ Blatt (Notiz-Karte, Listen, Einstellungen)
  let blattArt = null;
  let blattGepusht = false;
  function blattAuf(html, art) {
    blattInhalt.innerHTML = html;
    blattArt = art;
    blatt.classList.toggle('kompakt', art === 'einst');
    if (blatt.hidden) {
      blatt.hidden = false; blattGrund.hidden = false;
      void blatt.offsetWidth;
      blatt.classList.add('auf'); blattGrund.classList.add('auf');
    }
    blattInhalt.scrollTop = 0;
    const zu = blattInhalt.querySelector('.zu');
    if (zu) zu.focus({ preventScroll: true });
  }
  function blattZu(sofort) {
    if (blatt.hidden) { blattArt = null; return; }
    blatt.classList.remove('auf'); blattGrund.classList.remove('auf');
    blattArt = null;
    const fertig = () => { if (!blatt.classList.contains('auf')) { blatt.hidden = true; blattGrund.hidden = true; } };
    if (sofort) fertig(); else setTimeout(fertig, 330);
  }
  function blattSchliessenNutzer() {
    if (blattArt === 'notiz' && /^#\/s\/\d+\/\d+\/n\d+/.test(location.hash)) {
      const ohne = location.hash.replace(/\/n\d+$/, '');
      if (blattGepusht && stapel.length > 1) { blattGepusht = false; ohneScrollNaechste = true; history.back(); } else geh(ohne, { ersetzen: true, ohneScroll: true });
      blattZu();
    } else blattZu();
  }
  blattGrund.addEventListener('click', blattSchliessenNutzer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !blatt.hidden) blattSchliessenNutzer(); });

  const IK = {
    psy: '<svg viewBox="0 0 24 24"><path d="M12 3a7 7 0 0 0-4 12.7V19h8v-3.3A7 7 0 0 0 12 3z"/><path d="M10 22h4"/></svg>',
    wiss: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/></svg>',
    vgl: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="8" height="16" rx="2"/><rect x="13" y="4" width="8" height="16" rx="2"/></svg>',
    frage: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6V14"/><path d="M12 17.2v.1"/></svg>',
    zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    these: '<svg viewBox="0 0 24 24"><path d="M12 4v15M8 19.5h8M4.5 7.5h15"/><path d="M4.5 7.5L2 13.5h5z M19.5 7.5L17 13.5h5z"/></svg>',
    kopie: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  };
  function notizOeffnen(nid) {
    if (!SD) return;
    const i = SD.nachId[nid];
    if (i == null) { toast('Notiz nicht gefunden'); return; }
    const n = SD.notizen[i];
    const [s, a] = refTeile(n.ref);
    const versTxt = SD.v[a - 1] ? SD.v[a - 1][1] : '';
    const andere = (SD.anker[a] || []).filter((j) => j !== i);
    const html = `
      <div class="bk">
        <button type="button" class="chip ref-knopf" data-act="zumvers" data-a="${a}" title="Zum Vers">${esc(refHuebsch(n.ref))}</button>
        ${statusHTML(n.status)}
        <button type="button" class="ikon-knopf zu" data-act="zu" aria-label="Schließen">${IK.zu}</button>
      </div>
      ${n.l ? `<div class="leit-band">${leitMarke(n.l, 'notiz')}<small>vorherrschende Art</small>${legendeKnopf('Legende', 'lg-rahmen')}</div>` : ''}
      <h3 id="blatt-titel">${esc(n.titel)}</h3>
      ${(n.kat || []).length ? `<div class="katz">${n.kat.map((k) => `<span>${dot(k)}${esc(KAT[k] ? KAT[k].n : k)}</span>`).join('')}</div>` : ''}
      ${versTxt ? `<blockquote class="verszitat"><small>Vers ${s}:${a} · eigene Übersetzung</small>${esc(versTxt)}</blockquote>` : ''}
      <div class="prosa">${absaetze(n.text)}</div>
      ${n.psy ? `<section class="feld psy"><h4>${IK.psy}Psychologie der Sprache</h4><div class="prosa">${absaetze(n.psy)}</div></section>` : ''}
      ${n.wiss ? `<section class="feld wiss"><h4>${IK.wiss}Wissenschaft</h4><div class="prosa">${absaetze(n.wiss)}</div></section>` : ''}
      ${n.vgl ? `<section class="feld vgl"><h4>${IK.vgl}Vergleich: Bibel, Talmud, vorislamisch</h4><div class="prosa">${absaetze(n.vgl)}</div></section>` : ''}
      ${n.frage ? `<section class="feld frage"><h4>${IK.frage}Zum Nachdenken</h4><div class="prosa"><p>${inline(n.frage)}</p></div></section>` : ''}
      ${theseKasten(n.th)}
      ${(n.qv || []).length ? `<h2 class="abschnitt-titel">Querverweise</h2><div class="qv">${n.qv.map((q) => { const t = netzArtFuer(a, n.id, q); return `<button type="button" class="chip${t ? ' nz-c nz-' + t : ''}" data-act="qv" data-ref="${esc(q)}"${t ? ` title="${esc(netzT(t, 0))}"` : ''}>${t ? NETZ_IK[t] + `<span class="unsichtbar">${esc(netzT(t, 0))} </span>` : ''}${esc(refHuebsch(q))}</button>`; }).join('')}</div>` : ''}
      ${(n.quellen || []).length ? `<h2 class="abschnitt-titel">Quellen</h2><ul class="quellen">${n.quellen.map((q) => `<li>${q.u ? `<a href="${esc(q.u)}" target="_blank" rel="noopener noreferrer">${esc(q.t)}</a>` : esc(q.t)}</li>`).join('')}</ul>` : ''}
      <div class="aktionen">
        <button type="button" class="knopf" data-act="kopie" data-id="${esc(n.id)}">${IK.kopie}Karte kopieren</button>
        <button type="button" class="knopf nz-knopf" data-act="netz" data-a="${a}">${NETZ_IK.t}Netz zu ${s}:${a}</button>
        <button type="button" class="knopf" data-act="fahne-blatt" data-ref="${s}:${a}">${FAHNE_SVG.replace('<svg', '<svg style="width:19px;height:19px"')}${FAHNEN[`${s}:${a}`] ? 'Fähnchen entfernen' : 'Fähnchen setzen'}</button>
      </div>
      ${andere.length ? `<div class="weitere"><h2 class="abschnitt-titel">Weitere Notizen zu ${s}:${a}</h2><ul class="liste-notizen">${andere.map((j) => notizZeile(SD.notizen[j], j)).join('')}</ul></div>` : ''}`;
    blattAuf(html, 'notiz');
    blattInhalt.dataset.id = nid;
  }
  // Geprüfte These(n) einer Notiz: klein, neutral, am Ende. Der Wortlaut bleibt unverändert; nur das vorangestellte
  // „These Xander (…):“ wird als Kopfzeile gezeigt, weil die Kennzeichnung schon im Kasten-Titel steht.
  const THESE_KOPF = /^These(?: von)? Xanders?\s*(\((?:[^()]|\([^()]*\))*\))?\s*:?\s*/;
  function theseKasten(th) {
    if (!th || !th.length) return '';
    const eins = (x) => {
      const m = THESE_KOPF.exec(x.t);
      const label = m && m[1] ? m[1].slice(1, -1).trim() : '';
      let rest = m ? x.t.slice(m[0].length) : x.t;
      if (m) rest = rest.charAt(0).toUpperCase() + rest.slice(1);
      return `<div class="th">${label ? `<div class="th-kopf">${esc(label)}</div>` : ''}<p>${inline(rest)}</p></div>`;
    };
    return `<section class="feld these" aria-label="${th.length > 1 ? 'Geprüfte Thesen' : 'Geprüfte These'}">
      <h4>${IK.these}${th.length > 1 ? 'Geprüfte Thesen' : 'Geprüfte These'}<span class="these-marke">These Xander</span></h4>
      ${th.map(eins).join('')}</section>`;
  }
  function notizZeile(n, j) {
    return `<li>${ncHTML(n, j, 'notiz-wechsel', `<small style="color:var(--ink3);font-weight:700">${esc(refHuebsch(n.ref))}</small> `)}</li>`;
  }
  function notizKarteText(n) {
    const [s, a] = refTeile(n.ref);
    const teile = String(n.ref).split(',')[0].split('-');
    const bis = Math.min(teile[1] ? +teile[1] : a, a + 2);
    const verse = [];
    for (let v = a; v <= bis; v++) if (SD.v[v - 1]) verse.push(`(${s}:${v}) ${SD.v[v - 1][1]}`);
    const L = [`„${n.titel}“ – Koran ${refHuebsch(n.ref)} [${STATUS[n.status] ? STATUS[n.status][0] : n.status}]`, ''];
    L.push('Vers (eigene Übersetzung): ' + verse.join(' ') + (bis < (teile[1] ? +teile[1] : a) ? ' …' : ''), '', n.text);
    if (n.psy) L.push('', 'Psychologie der Sprache: ' + n.psy);
    if (n.wiss) L.push('', 'Wissenschaft: ' + n.wiss);
    if (n.vgl) L.push('', 'Vergleich: ' + n.vgl);
    if (n.frage) L.push('', 'Frage: ' + n.frage);
    (n.th || []).forEach((x) => L.push('', 'Geprüfte These: ' + x.t));
    if ((n.quellen || []).length) { L.push('', 'Quellen:'); n.quellen.forEach((q) => L.push('- ' + q.t + (q.u ? ' – ' + q.u : ''))); }
    L.push('', 'Koran im Faktencheck: ' + APP_URL + `#/s/${s}/${a}`);
    return L.join('\n');
  }
  function alleNotizenBlatt(kFilter) {
    const d = SD; const S = SUREN[d.nr];
    const katZ = KATLISTE.filter((k) => S.k[k.k]);
    const liste = d.notizen.map((n, j) => [n, j]).filter(([n]) => !kFilter || (n.kat || []).includes(kFilter));
    blattAuf(`
      <div class="bk"><b style="font-size:17px">Notizen in Sure ${d.nr}</b><button type="button" class="ikon-knopf zu" data-act="zu" aria-label="Schließen">${IK.zu}</button></div>
      <div class="chips zeile" style="margin-bottom:12px">
        <button type="button" class="chip ${kFilter ? '' : 'an'}" data-act="alle">Alle ${d.notizen.length}</button>
        ${katZ.map((k) => `<button type="button" class="chip ${kFilter === k.k ? 'an' : ''}" data-act="alle" data-k="${k.k}">${dot(k.k)}${esc(k.n)} ${S.k[k.k]}</button>`).join('')}
      </div>
      <ul class="liste-notizen">${liste.map(([n, j]) => notizZeile(n, j)).join('') || '<li class="leer">Keine Notizen.</li>'}</ul>`, 'liste');
  }
  function einstBlatt() {
    const sch = (k, titel, unter, verborgen) => `<label class="zeile" data-zeile="${k}"${verborgen ? ' hidden' : ''}><span>${titel}<small>${unter}</small></span><span class="schalter"><input type="checkbox" data-einst="${k}" ${einst[k] ? 'checked' : ''}><i></i></span></label>`;
    blattAuf(`
      <div class="bk"${RTL()}><b style="font-size:17px">${T('Ansicht', 'إعدادات العرض')}</b><button type="button" class="ikon-knopf zu" data-act="zu" aria-label="${T('Schließen', 'إغلاق')}">${IK.zu}</button></div>
      <div class="einstellungen"${RTL()}>
        ${sch('ar', T('Arabischer Text', 'النص العربي'), T('Tanzil, unverändert, von rechts nach links', 'من مشروع تنزيل، دون أي تغيير'))}
        ${sch('uth', T('Mushaf-Schrift (Rasm ʿUthmānī)', 'الرسم العثماني (خط المصحف)'), T('wie im gedruckten Koran: Versnummer im Ring, arabische Ziffern – noch ohne Pausenzeichen', 'كما في المصحف المطبوع، برقم الآية داخل الزخرفة – بدون علامات الوقف حاليًا'))}
        ${sch('mk', T('Juzʾ, Ḥizb und Seiten im Text', 'الأجزاء والأحزاب والصفحات في النص'), T('Seiten nach dem Medina-Mushaf (604)', 'أرقام الصفحات حسب مصحف المدينة (٦٠٤)'), !ortZeigen())}
        ${sch('en', T('Englisch (Pickthall 1930)', 'الإنجليزية (بكثال ١٩٣٠)'), T('gemeinfreie Übersetzung zum Vergleich', 'ترجمة إنجليزية للمقارنة'))}
        ${sch('no', T('Notizen an den Versen', 'التعليقات عند الآيات'), T('farbige Punkte und Karten', 'نقاط ملونة وبطاقات – بالألمانية'))}
        ${sch('arUI', T('Bedienung auf Arabisch (العربية)', 'الواجهة بالعربية'), T('Navigation von rechts nach links; Übersetzung und Notizen bleiben deutsch', 'التنقل من اليمين إلى اليسار؛ الترجمة والتعليقات تبقى بالألمانية'))}
        <div class="zeile"><span>${T('Schriftgröße', 'حجم الخط')}</span><span class="groesse" dir="ltr">
          ${[[0.9, 'A−'], [1, 'A'], [1.15, 'A+'], [1.3, 'A++']].map(([g, l]) => `<button type="button" data-gr="${g}" class="${einst.gr === g ? 'an' : ''}" aria-label="${T('Schriftgröße', 'حجم الخط')} ${l}">${l}</button>`).join('')}
        </span></div>
      </div>
      <p class="such-info"${RTL()}>${speicherOk ? T('Einstellungen bleiben auf diesem Gerät gespeichert.', 'تُحفظ الإعدادات على هذا الجهاز.') : T('Dieser Browser-Modus erlaubt kein Speichern – die Einstellungen gelten nur bis zum Schließen.', 'هذا الوضع في المتصفح لا يسمح بالحفظ – تبقى الإعدادات حتى الإغلاق فقط.')}</p>`, 'einst');
  }
  blattInhalt.addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.einst;
    if (!k) return;
    einst[k] = e.target.checked;
    if (k === 'uth') einst.uthGesetzt = true;
    Sp.set('einst', einst);
    if (k === 'arUI') { spracheWechsel(); return; }
    const mk = $('[data-zeile="mk"]', blattInhalt);
    if (mk) mk.hidden = !ortZeigen();
    if (k === 'uth' || k === 'mk') {
      ansichtWechsel().then(() => {
        if (ansicht.typ !== 'sure' || !SD) return;
        kopfSetzen(T(`${SD.nr} · ${SUREN[SD.nr].de}`, `سورة ${arName(SD.nr)}`), 'lesen', true, true);
        kopfOrt(obersterVers());
      });
    } else neuZeichnenAmOrt();
  });

  // ------------------------------------------------------------ Springen zu (Sure:Āya, Name, Juzʾ, Ḥizb, Rubʿ, Seite)
  async function sprungBlatt() {
    const beispiele = einst.arUI ? ['٢:٢٥٥', 'البقرة ٢٥٥', 'يس', 'جزء عم', 'جزء تبارك', 'حزب ٦٠', 'صفحة ٤٢']
      : ['2:255', 'Baqara 255', 'Die Kuh 255', 'Juzʾ 30', 'Ḥizb 5', 'Seite 42', 'البقرة ٢٥٥'];
    blattAuf(`
      <div class="bk"${RTL()}><b style="font-size:17px" id="blatt-titel">${T('Springen zu', 'انتقل إلى')}</b><button type="button" class="ikon-knopf zu" data-act="zu" aria-label="${T('Schließen', 'إغلاق')}">${IK.zu}</button></div>
      <form class="sprung-form" id="sprung-form"${RTL()}>
        <input id="sprung-ein" type="text" dir="auto" enterkeyhint="go" autocomplete="off" autocapitalize="off" spellcheck="false"
          placeholder="${T('2:255 · Baqara 255 · Juzʾ 30 · Seite 42', '٢:٢٥٥ · البقرة ٢٥٥ · جزء عم · صفحة ٤٢')}" aria-label="${T('Ziel eingeben', 'اكتب الموضع')}">
        <button type="submit" class="knopf haupt">${T('Los', 'انتقل')}</button></form>
      <p class="sprung-vorschau" id="sprung-vorschau"${RTL()}></p>
      <div class="chips" style="margin-bottom:6px"${RTL()}>${beispiele.map((b) => `<button type="button" class="chip" data-act="sprung-tipp" data-q="${esc(b)}">${esc(b)}</button>`).join('')}</div>
      <div class="sprung-hinweise" id="sprung-hinweise"${RTL()}></div>`, 'sprung');
    const ein = $('#sprung-ein');
    try { ein.focus({ preventScroll: true }); } catch (e) { /* egal */ }
    const vorschau = () => {
      const el = $('#sprung-vorschau');
      if (!el || !ORT) return null;
      const q = ein.value.trim();
      if (!q) { el.textContent = ''; el.className = 'sprung-vorschau'; return null; }
      const z = deuteZiel(q);
      el.className = 'sprung-vorschau' + (z.fehler ? ' fehler' : '');
      el.innerHTML = z.fehler ? esc(z.fehler) : `${esc(z.titel)}<small>${esc(z.unter)}</small>`;
      return z;
    };
    ein.addEventListener('input', vorschau);
    $('#sprung-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const z = vorschau();
      if (z && z.hash) { ein.blur(); blattZu(); ansicht.vers = 0; geh(z.hash); }
    });
    try { await ortBereit(); } catch (e) { $('#sprung-vorschau').textContent = T('Offline: die Übersicht wurde noch nicht geladen.', 'لا يوجد اتصال: لم يُحمَّل الفهرس بعد.'); return; }
    const h = $('#sprung-hinweise');
    if (h) h.innerHTML = `<p>${esc(T(META.zaehlung.de + ' Das ist auch der ägyptische Standard.', META.zaehlung.ar + ' وهو المعتمد في مصر.'))}</p><p>${esc(T(META.seiten.de, META.seiten.ar))}</p>`;
    vorschau();
  }

  // ------------------------------------------------------------ Fähnchen
  function fahneUmschalten(ref) {
    const [s, a] = refTeile(ref);
    if (FAHNEN[ref]) delete FAHNEN[ref];
    else {
      let de = '';
      if (SD && SD.nr === s && SD.v[a - 1]) de = SD.v[a - 1][1];
      FAHNEN[ref] = { t: Date.now(), de: de.length > 180 ? de.slice(0, 180) + ' …' : de };
    }
    const ok = Sp.set('fahnen', FAHNEN);
    $$(`#v${a} .fa`).forEach((b) => { if (SD && SD.nr === s) b.setAttribute('aria-pressed', String(!!FAHNEN[ref])); });
    const rz = T(ref, `${arabZahl(s)}:${arabZahl(a)}`);
    toast(FAHNEN[ref] ? (ok ? T(`Fähnchen an ${ref} gesetzt`, `وُضعت علامة عند ${rz}`) : T(`Fähnchen an ${ref} – kann hier nicht dauerhaft gespeichert werden`, `علامة عند ${rz} – لا يمكن حفظها هنا بشكل دائم`)) : T(`Fähnchen an ${ref} entfernt`, `أُزيلت العلامة عند ${rz}`));
  }
  function zeigeFahnen() {
    ansicht = { typ: 'fahnen' };
    kopfSetzen(T('Meine Fähnchen', 'علاماتي'), 'fahnen', true);
    const sort = Sp.get('fahnen-sort', 'koran');
    const refs = Object.keys(FAHNEN);
    refs.sort(sort === 'zeit' ? (x, y) => FAHNEN[y].t - FAHNEN[x].t : (x, y) => { const [a, b] = refTeile(x); const [c, d] = refTeile(y); return a - c || b - d; });
    const liste = refs.map((r) => {
      const [s, a] = refTeile(r); const S = SUREN[s];
      return `<li style="display:flex;gap:6px;align-items:stretch"><a class="eintrag" href="#/s/${s}/${a}"><span class="ref">${einst.arUI ? `${arabZahl(s)}:${arabZahl(a)}` : esc(r)}</span>
        <span class="mitte"><b>${esc(S ? T(S.de, 'سورة ' + arName(s)) : '')}</b><small lang="de" dir="ltr">${esc(FAHNEN[r].de || '')}</small></span></a>
        <button type="button" class="ikon-knopf" style="height:auto;min-height:48px" data-act="fahne-weg" data-ref="${esc(r)}" aria-label="${T(`Fähnchen ${esc(r)} entfernen`, `إزالة العلامة ${esc(r)}`)}">${IK.zu}</button></li>`;
    }).join('');
    seite(`<div${RTL()}>
      <div class="seiten-kopf"><h2>${T('Meine Fähnchen', 'علاماتي')}</h2><p>${T('Verse, die du markiert hast – zum Wiederfinden und für Diskussionen.', 'الآيات التي علّمتها – للرجوع إليها لاحقًا.')}</p></div>
      ${refs.length ? `<div class="chips" style="margin:12px 0">
          <button type="button" class="chip ${sort === 'koran' ? 'an' : ''}" data-act="fsort" data-s="koran">${T('Koran-Reihenfolge', 'ترتيب المصحف')}</button>
          <button type="button" class="chip ${sort === 'zeit' ? 'an' : ''}" data-act="fsort" data-s="zeit">${T('Zuletzt gesetzt', 'الأحدث أولًا')}</button>
          <button type="button" class="chip" data-act="fkopie">${T('Liste kopieren', 'نسخ القائمة')}</button></div>
        <ul class="eintraege">${liste}</ul>` : `<div class="leer">${FAHNE_SVG.replace('<svg', '<svg width="54" height="54"')}
          <p>${T('<b>Noch keine Fähnchen.</b><br>Tippe beim Lesen auf das Fähnchen rechts neben der Versnummer.', '<b>لا توجد علامات بعد.</b><br>أثناء القراءة اضغط على العلامة بجانب رقم الآية.')}</p><a class="knopf haupt" href="#/s/1">${T('Lesen beginnen', 'ابدأ القراءة')}</a></div>`}
      <p class="such-info">${speicherOk ? T('Fähnchen liegen nur in diesem Browser auf diesem Gerät – ohne Konto, ohne Synchronisierung. Wer die Website-Daten löscht oder im privaten Modus surft, verliert sie.', 'تُحفظ العلامات في هذا المتصفح على هذا الجهاز فقط – بلا حساب ولا مزامنة. تضيع عند حذف بيانات الموقع أو في التصفح الخاص.') : T('Achtung: Dieser Browser-Modus erlaubt kein dauerhaftes Speichern. Fähnchen verschwinden beim Schließen.', 'تنبيه: هذا الوضع في المتصفح لا يسمح بالحفظ الدائم. تختفي العلامات عند الإغلاق.')}</p></div>`);
  }

  // ------------------------------------------------------------ Themen
  async function zeigeThemen(t) {
    kopfSetzen(T('Themen', 'المواضيع'), 'themen', true);
    ansicht = { typ: 'themen' };
    ladeAnzeige();
    const liste = await lade('themen.json');
    if (t !== token) return;
    liste.forEach((x) => { KURZ_T[x.key] = x.titel.split(/[–:]/)[0].trim(); });
    const karte = (x) => `<a class="thema-karte ${x.art}" href="#/t/${esc(x.key)}"><b>${esc(x.titel)}</b><p>${esc(x.kurz)}</p>
      <span class="mini"><span>${x.z.abschnitte} Abschnitte</span>${x.z.tabellen ? `<span>${x.z.tabellen} Tabellen</span>` : ''}${x.z.korrekturen ? `<span>${x.z.korrekturen} Korrekturen</span>` : ''}${x.z.thesen ? `<span>${x.z.thesen} Thesen</span>` : ''}</span></a>`;
    const dos = liste.filter((x) => x.art === 'dossier'); const sam = liste.filter((x) => x.art !== 'dossier');
    const zt = IDX.zahlen || {};
    seite(`
      <div class="seiten-kopf"><h2>Themen</h2><p>${dos.length} Dossiers zu den großen Fragen – mit Tabellen, Korrekturen verbreiteter Irrtümer und geprüften Thesen. Versangaben sind antippbar.</p></div>
      ${startWegeHTML()}
      <div class="thema-karten" style="margin-top:14px">${dos.map(karte).join('')}</div>
      ${sam.length ? `<h2 class="abschnitt-titel">Aus der ersten Recherche</h2><div class="thema-karten">${sam.map(karte).join('')}</div>` : ''}
      <h2 class="abschnitt-titel">Fragen und Thesen im Faktencheck</h2>
      <div class="thema-karten"><a class="thema-karte thesen-karte" href="#/themen/thesen">
        <span class="tk-kopf">${IK.these}<b>Alle geprüften Thesen</b></span>
        <p>Thesen des Initiators („These Xander“) – nicht übernommen, sondern geprüft: mit Ampel und Begründung.</p>
        <span class="mini"><span>${zt.thesen || 0} aus den Themen</span>${zt.thesen_vers ? `<span>${zt.thesen_vers} an Versen</span>` : ''}${zt.thesen_alt ? `<span>${zt.thesen_alt} aus der ersten Recherche</span>` : ''}</span></a></div>`);
  }
  // ---- Dossier: Kopf mit Pfadleiste („Abschnitt 4 von 24 · …“), Fortschrittslinie, Inhaltsverzeichnis als Blatt.
  // Beim Lesen zieht der Link (#/t/schwein/ab3) still mit – Zurück, Neuladen und geteilte Links landen am selben Abschnitt.
  let THEMA = null;
  let dosAnker = [];
  let dosAkt = null;
  async function zeigeThema(t, key, abschnitt) {
    // gleiches Dossier (Inhaltsverzeichnis, Zurück innerhalb): nicht neu aufbauen, nur an die Stelle
    if (ansicht.typ === 'thema' && ansicht.key === key && THEMA && THEMA.key === key && $('#sek-abschnitte')) {
      ansicht.anker = abschnitt || '';
      return;
    }
    kopfSetzen(KURZ_T[key] || 'Thema', 'themen', true);
    ansicht = { typ: 'thema', key, anker: abschnitt || '' };
    ladeAnzeige();
    const d = await lade('themen/' + encodeURIComponent(key) + '.json');
    if (t !== token) return;
    THEMA = d;
    const kurz = d.titel.split(/[–:]/)[0].trim();
    KURZ_T[key] = kurz;
    kopfSetzen(kurz, 'themen', true, true, 'inhalt');
    kopf.classList.add('mit-fortschritt');
    const dn = d.dn || {};
    // „Dossier „Kaaba““ im Text -> Link zum Dossier (nur Namen, die es gibt)
    const dosLinks = (html) => html.replace(/(Dossiers? )„([^“<]{2,40})“/g, (m, vor, name) => dn[name] ? `${vor}<a class="tref" href="#/t/${esc(dn[name])}">„${name}“</a>` : m);
    const verseChips = (vs) => vs.length ? `<div class="verse-chips">${vs.map((v) => { const s = +v.split(':')[0]; const S = SUREN[s]; return `<a class="chip" href="#/s/${s}/${parseInt(v.split(':')[1], 10)}"${S ? ` title="Sure ${s} · ${esc(S.de)}"` : ''}>${esc(refHuebsch(v))}</a>`; }).join('')}</div>` : '';
    const quellen = (qs) => qs && qs.length ? `<details class="q"><summary>Quellen (${qs.length})</summary><ul class="quellen">${qs.map((q) => `<li>${q.u ? `<a href="${esc(q.u)}" target="_blank" rel="noopener noreferrer">${esc(q.t)}</a>` : esc(q.t)}</li>`).join('')}</ul></details>` : '';
    const n = d.abschnitte.length;
    const abs = d.abschnitte.map((a, i) => `<section class="block" id="ab${i}">
        <h3><span class="ab-nr" aria-label="Abschnitt ${i + 1} von ${n}">${i + 1}</span>${esc(a.titel)}</h3>
        <div class="meta">${statusHTML(a.status)}</div>
        ${verseChips(a.verse)}
        <div class="prosa">${dosLinks(absaetze(a.text))}</div>
        ${a.einwand ? `<div class="diskussion"><div class="einwand"><b>Einwand</b>${inline(a.einwand)}</div>${a.antwort ? `<div class="antwort"><b>Antwort</b>${inline(a.antwort)}</div>` : ''}</div>` : ''}
        ${a.frage ? `<section class="feld frage"><h4>${IK.frage}Zum Nachdenken</h4><div class="prosa"><p>${inline(a.frage)}</p></div></section>` : ''}
        ${quellen(a.quellen)}
      </section>`).join('');
    const tabs = d.tabellen.map((tb, i) => `<section class="block" id="tab${i}"><h3>${esc(tb.titel)}</h3><div class="tabelle-huelle"><table class="tab">
        <thead><tr>${tb.spalten.map((s) => `<th>${esc(s)}</th>`).join('')}</tr></thead>
        <tbody>${tb.zeilen.map((z) => `<tr>${z.map((c, j) => `<td data-l="${esc(tb.spalten[j])}">${dosLinks(inline(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('');
    const X = '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>';
    const H = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const kor = d.korrekturen.map((k) => `<div class="korrektur">
        ${k.behauptung ? `<div class="falsch"><span class="ikon">${X}</span><span>${inline(k.behauptung)}</span></div>` : ''}
        <div class="richtig"><span class="ikon">${H}</span><span><b>Richtig ist:</b>${dosLinks(inline(k.richtig))}</span></div></div>`).join('');
    const th = d.thesen.map((x) => `<div class="these-karte klein ac-${ampelKl(x.status)}"><q>${esc(x.these)}</q>${ampelHTML(x.status)}${x.bewertung ? `<p>${inline(x.bewertung)}</p>` : '<p>Im Thema behandelt; ohne eigenes Kurzurteil.</p>'}</div>`).join('');
    const disk = (d.diskussion || []).map((x) => `<section class="block diskussion"><h3>${esc(x.titel)}</h3>
        ${x.frage ? `<p style="margin:0 0 6px;color:var(--ink2)"><b>Frage:</b> ${inline(x.frage)}</p>` : ''}
        <div class="einwand"><b>Einwand</b>${inline(x.einwand)}</div><div class="antwort"><b>Antwort</b>${inline(x.antwort)}</div>${quellen(x.quellen)}</section>`).join('');
    const toc = `<button type="button" class="chip inhalt-chip" data-act="inhalt">${WEG_IK.inhalt}Inhalt ${n}</button>` + [['abschnitte', 'Abschnitte', n], ['tabellen', 'Tabellen', d.tabellen.length], ['korrekturen', 'Korrekturen', d.korrekturen.length], ['diskussion', 'Für Diskussionen', (d.diskussion || []).length], ['thesen', 'Geprüfte Thesen', d.thesen.length]]
      .filter((x) => x[2]).map(([id, l, z]) => `<button type="button" class="chip" data-act="sprung" data-id="sek-${id}">${l} ${z}</button>`).join('');
    seite(`
      <header class="thema-kopf"><div class="art">${d.art === 'dossier' ? 'Dossier' : 'Aus der ersten Recherche'}</div><h2>${esc(d.titel)}</h2><p class="lead">${dosLinks(inline(d.kurz))}</p></header>
      <div class="chips zeile inhalt-chips">${toc}</div>
      <div id="sek-abschnitte">${abs}</div>
      ${tabs ? `<h2 class="abschnitt-titel" id="sek-tabellen">Tabellen</h2>${tabs}` : ''}
      ${kor ? `<h2 class="abschnitt-titel" id="sek-korrekturen">Korrekturen: Das stimmt so nicht – richtig ist …</h2>${kor}` : ''}
      ${disk ? `<h2 class="abschnitt-titel" id="sek-diskussion">Für Diskussionen: Einwand und Antwort</h2>${disk}` : ''}
      ${th ? `<h2 class="abschnitt-titel these-titel" id="sek-thesen">Geprüfte Thesen<span class="these-marke">These Xander</span></h2>${th}` : ''}
      <p class="thema-fuss"><button type="button" class="knopf" data-act="inhalt">${WEG_IK.inhalt}Inhalt</button><a class="knopf" href="#/themen">Alle Themen</a></p>`);
    dossierAnkerSammeln();
  }
  function dossierAnkerSammeln() {
    const d = THEMA; dosAnker = [];
    if (!d) return;
    const n = d.abschnitte.length;
    d.abschnitte.forEach((a, i) => dosAnker.push({ id: 'ab' + i, i, ort: `Abschnitt ${i + 1} von ${n} · ${a.titel}`, kurz: `Abschn. ${i + 1}` }));
    d.tabellen.forEach((tb, i) => dosAnker.push({ id: 'tab' + i, ort: `Tabelle ${i + 1} von ${d.tabellen.length} · ${tb.titel}`, kurz: `Tabelle ${i + 1}` }));
    if (d.korrekturen.length) dosAnker.push({ id: 'sek-korrekturen', ort: `Korrekturen (${d.korrekturen.length})`, kurz: 'Korrekturen' });
    if ((d.diskussion || []).length) dosAnker.push({ id: 'sek-diskussion', ort: 'Für Diskussionen: Einwand und Antwort', kurz: 'Diskussion' });
    if (d.thesen.length) dosAnker.push({ id: 'sek-thesen', ort: `Geprüfte Thesen (${d.thesen.length})`, kurz: 'Thesen' });
    dosAnker.forEach((x) => { x.el = document.getElementById(x.id); });
    dosAnker = dosAnker.filter((x) => x.el);
  }
  function dosAktEintrag() { return dosAnker.find((x) => x.id === dosAkt) || null; }
  // Wo bin ich im Dossier? Kopfzeile, Fortschritt, Link, „zuletzt gelesen“ – beim Scrollen gedrosselt
  function dossierOrt() {
    if (ansicht.typ !== 'thema' || !THEMA || !dosAnker.length) return;
    const grenze = kopf.offsetHeight + 72;
    let akt = null;
    for (const x of dosAnker) { if (x.el.getBoundingClientRect().top <= grenze) akt = x; else break; }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    kopf.style.setProperty('--fp', max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)).toFixed(3) : '0');
    const id = akt ? akt.id : '';
    const el = $('#kopf-ort');
    if (id === dosAkt && el && el.textContent) return;
    dosAkt = id;
    if (el) el.textContent = akt ? akt.ort : `Überblick · ${THEMA.abschnitte.length} Abschnitte – hier tippen für den Inhalt`;
    const h = `#/t/${THEMA.key}${id ? '/' + id : ''}`;
    if (location.hash !== h && /^#\/t\//.test(location.hash)) {
      try { history.replaceState(history.state, '', h); } catch (e) { /* egal */ }
      stapel[stapel.length - 1] = h; stapelMerken(); aktuellerHash = h;
    }
    if (THEMA.art === 'dossier') {
      if (akt && akt.i != null) {
        const gel = Sp.get('gelesen', {}) || {};           // angesehene Abschnitte je Dossier (Haken im Inhalt)
        const l = Array.isArray(gel[THEMA.key]) ? gel[THEMA.key] : [];
        if (!l.includes(akt.i)) { l.push(akt.i); gel[THEMA.key] = l; Sp.set('gelesen', gel); }
      }
      Sp.set('zuletzt-dossier', { key: THEMA.key, id, t: KURZ_T[THEMA.key] || '', o: akt ? akt.ort.split(' · ')[0] : 'Anfang' });
    }
  }
  let dosT = 0;
  window.addEventListener('scroll', () => {
    if (dosT || ansicht.typ !== 'thema') return;
    dosT = setTimeout(() => { dosT = 0; dossierOrt(); }, 90);
  }, { passive: true });
  // Inhaltsverzeichnis: alle Abschnitte, der aktuelle markiert und in der Mitte, gelesene mit Haken; oben der Pfad
  function inhaltBlatt() {
    const d = THEMA;
    if (!d || ansicht.typ !== 'thema') return;
    dossierOrt();
    const gel0 = (Sp.get('gelesen', {}) || {})[d.key];
    const gel = Array.isArray(gel0) ? gel0 : [];
    const akt = dosAktEintrag();
    const HAKEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const zeile = (x, nr, titel, extra) => `<li><a class="inhalt-zeile${x.id === dosAkt ? ' an' : ''}" href="#/t/${esc(d.key)}/${x.id}" data-act="inhalt-sprung" data-id="${x.id}"${x.id === dosAkt ? ' aria-current="location"' : ''}>
        <span class="nr">${nr}</span><span class="mitte"><b>${esc(titel)}</b>${extra || ''}</span>${x.i != null && gel.includes(x.i) && x.id !== dosAkt ? `<span class="gelesen" title="schon angesehen">${HAKEN}</span>` : ''}</a></li>`;
    const abs = dosAnker.filter((x) => x.i != null).map((x) => { const a = d.abschnitte[x.i]; return zeile(x, x.i + 1, a.titel, `<small>${statusHTML(a.status)}${a.verse.length ? `<span>${a.verse.length} Verse</span>` : ''}</small>`); }).join('');
    const rest = dosAnker.filter((x) => x.i == null).map((x) => zeile(x, x.id.startsWith('tab') ? 'T' + (+x.id.slice(3) + 1) : '·', x.ort.replace(/^Tabelle \d+ von \d+ · /, ''))).join('');
    blattAuf(`
      <div class="bk"><b style="font-size:17px" id="blatt-titel">Inhalt</b><button type="button" class="ikon-knopf zu" data-act="zu" aria-label="Schließen">${IK.zu}</button></div>
      <nav class="pfad" aria-label="Pfad"><a href="#/">Start</a><i aria-hidden="true">›</i><a href="#/themen">Themen</a><i aria-hidden="true">›</i><a href="#/t/${esc(d.key)}" data-act="inhalt-sprung" data-id="">${esc(KURZ_T[d.key] || d.titel)}</a></nav>
      <p class="inhalt-wo"><b>Du bist hier:</b> ${esc(akt ? akt.ort : 'Anfang des Dossiers')}</p>
      <ol class="inhalt-liste">${abs}</ol>
      ${rest ? `<h2 class="abschnitt-titel">Tabellen, Korrekturen, Thesen</h2><ol class="inhalt-liste">${rest}</ol>` : ''}
      <p class="such-info">Ein Tipp springt hin; „Zurück“ (oben links oder im Browser) bringt dich wieder an diese Stelle.</p>`, 'inhalt');
    const an = blattInhalt.querySelector('.inhalt-zeile.an');
    if (an) blattInhalt.scrollTop = Math.max(0, an.offsetTop - blattInhalt.clientHeight / 2 + an.offsetHeight / 2);
  }
  function sprungZu(id) {
    const el = document.getElementById(id);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - kopf.offsetHeight - 10);
  }


  // ------------------------------------------------------------ Filter / Kategorien
  let filterStatus = '';
  async function zeigeFilter(t, k) {
    kopfSetzen(k && KAT[k] ? KAT[k].n : T('Filter', 'التصفية'), 'filter', true);
    ansicht = { typ: 'filter', k };
    if (!k || !KAT[k]) {
      seite(`<div class="seiten-kopf"><h2>Quer durch den Koran</h2><p>Alle Stellen einer Kategorie auf einen Blick – etwa alle Widersprüche, alle Gewaltstellen mit Kontext oder alle Wissenschaftsaussagen.</p></div>
        <div class="karten" style="margin-top:14px">${KATLISTE.map((x) => `<a class="kat-karte k-${x.k}" href="#/filter/${x.k}"><b>${dot(x.k)}${esc(x.n)}</b><small>${esc(x.t)}</small><span class="z">${x.z}</span></a>`).join('')}</div>
        <h2 class="abschnitt-titel">Wie sicher?</h2>
        <div class="hinweis">${Object.keys(STATUS).map((s) => `<p style="margin:4px 0">${statusHTML(s)} ${esc(STATUS[s][1])} – ${(IDX.status_z || {})[s] || 0} Notizen</p>`).join('')}</div>`);
      return;
    }
    ladeAnzeige();
    const d = await lade('kategorien.json');
    if (t !== token) return;
    const ids = d.liste[k] || [];
    const zs = { belegt: 0, umstritten: 0, deutung: 0 };
    ids.forEach((id) => { const n = d.notiz[id]; if (n) zs[n[2]] = (zs[n[2]] || 0) + 1; });
    let html = ''; let letzte = 0; let anzahl = 0;
    ids.forEach((id) => {
      const n = d.notiz[id]; if (!n) return;
      if (filterStatus && n[2] !== filterStatus) return;
      const [s, a] = refTeile(n[0]);
      if (s !== letzte) {
        if (letzte) html += '</ul>';
        const S = SUREN[s];
        html += `<div class="gruppe-titel"><span class="nr o-${S.o}">${s}</span>${esc(S.de)} <small style="color:var(--ink3);font-weight:600">${esc(S.name)}</small></div><ul class="eintraege">`;
        letzte = s;
      }
      anzahl++;
      html += `<li><a class="eintrag${n[3] ? ' l-' + n[3] : ''}" href="#/s/${s}/${a}/${id}"><span class="ref">${esc(refHuebsch(n[0]))}</span><span class="mitte">${n[3] ? `<span class="leit-zeile">${leitMarke(n[3], 'notiz')}</span>` : ''}<b>${esc(n[1])}</b></span>${statusHTML(n[2])}</a></li>`;
    });
    if (letzte) html += '</ul>';
    seite(`<div class="seiten-kopf"><h2>${dot(k)} ${esc(KAT[k].n)}</h2><p>${esc(KAT[k].t)} · ${ids.length} Stellen</p>${legendeKnopf('Rahmen = vorherrschende Art der Notiz', 'lg-rahmen')}</div>
      <div class="chips zeile" style="margin:12px 0 4px">
        <button type="button" class="chip ${filterStatus ? '' : 'an'}" data-act="fstatus" data-s="">Alle ${ids.length}</button>
        ${Object.keys(STATUS).map((s) => `<button type="button" class="chip ${filterStatus === s ? 'an' : ''}" data-act="fstatus" data-s="${s}">${STATUS[s][0]} ${zs[s] || 0}</button>`).join('')}
      </div>
      <div class="chips zeile" style="margin:6px 0 2px">${KATLISTE.filter((x) => x.k !== k).map((x) => `<a class="chip" href="#/filter/${x.k}">${dot(x.k)}${esc(x.n)}</a>`).join('')}</div>
      ${anzahl ? html : '<div class="leer">Keine Stellen mit diesem Status.</div>'}`);
  }

  // ------------------------------------------------------------ Thesen
  let thesenFilter = '';
  async function zeigeThesen(t) {
    kopfSetzen(T('Fragen und Thesen', 'الأسئلة والفرضيات'), 'themen', true);
    ansicht = { typ: 'thesen' };
    ladeAnzeige();
    const d = await lade('thesen.json');
    if (t !== token) return;
    const z = {}; AMPEL_REIHE.forEach((a) => { z[a] = 0; });
    d.dossier.forEach((x) => { z[x.status] = (z[x.status] || 0) + 1; });
    const ges = d.dossier.length || 1;
    const vertKl = { 'gestützt': 'g', teilweise: 't', 'nicht gestützt': 'n', offen: 'o', ohne: 'x' };
    const vert = (zz, n) => `<div class="verteilung" aria-hidden="true">${AMPEL_REIHE.filter((a) => zz[a]).map((a) => `<i class="${vertKl[a]}" style="width:${(100 * zz[a] / n).toFixed(2)}%"></i>`).join('')}</div>`;
    const passt = (s) => !thesenFilter || s === thesenFilter;
    // 1. aus den Dossiers, nach Thema
    const nachThema = {};
    d.dossier.filter((x) => passt(x.status)).forEach((x) => { (nachThema[x.thema] = nachThema[x.thema] || { titel: x.thema_titel, l: [] }).l.push(x); });
    const teil1 = Object.entries(nachThema).map(([key, g]) => `<div class="gruppe-titel" style="position:static"><a href="#/t/${esc(key)}/sek-thesen" style="text-decoration:none">${esc(g.titel)}</a></div>
      ${g.l.map((x) => `<div class="these-karte ac-${ampelKl(x.status)}"><q>${esc(x.these)}</q>${ampelHTML(x.status)}<p>${inline(x.bewertung)}</p></div>`).join('')}`).join('');
    // 2. an Versen
    const teil2 = d.vers.map((g) => {
      const ein = g.eintraege.filter((x) => passt(x.status));
      if (!ein.length) return '';
      const zz = {}; ein.forEach((x) => { zz[x.status] = (zz[x.status] || 0) + 1; });
      return `<details class="gruppe"><summary><b>${esc(g.label)}</b><small>${ein.length} Stellen · ${AMPEL_REIHE.filter((a) => zz[a]).map((a) => `${zz[a]} ${ampelTxt(a)}`).join(' · ')}</small>${vert(zz, ein.length)}</summary>
        <ul class="eintraege">${ein.map((x) => { const [s, a] = refTeile(x.ref); return `<li><a class="eintrag" href="#/s/${s}/${a}/${esc(x.id)}"><span class="ref">${esc(refHuebsch(x.ref))}</span><span class="mitte"><b>${esc(x.titel)}</b>${ampelHTML(x.status)}<small>${esc(x.bewertung)}</small></span></a></li>`; }).join('')}</ul></details>`;
    }).join('');
    // 3. erste Recherche
    const teil3 = (!thesenFilter || thesenFilter === 'ohne') ? d.alt.map((x) => `<div class="these-karte ac-ohne"><q>${esc(x.these)}</q>
        <div class="fuss">${ampelHTML('ohne')}<a href="#/t/${esc(x.thema)}">${esc(x.thema_titel)}</a></div></div>`).join('') : '';
    seite(`
      <div class="seiten-kopf"><h2>Fragen und Thesen im Faktencheck</h2>
        <p>Thesen, die beim Lesen aufkommen, geprüft wie jede andere Behauptung: mit Ampel und Begründung – auch dort, wo sie nicht halten. Sie stammen vom Initiator dieser App und sind darum als „These Xander“ gekennzeichnet.</p></div>
      ${vert(z, ges)}
      <div class="chips zeile" style="margin:8px 0 4px">
        <button type="button" class="chip ${thesenFilter ? '' : 'an'}" data-act="tfilter" data-s="">Alle</button>
        ${['gestützt', 'teilweise', 'nicht gestützt', 'offen'].map((a) => `<button type="button" class="chip ${thesenFilter === a ? 'an' : ''}" data-act="tfilter" data-s="${a}"><span class="am am-${ampelKl(a)}" style="padding:0;background:none"></span>${ampelTxt(a)}</button>`).join('')}
      </div>
      <h2 class="abschnitt-titel">Aus den Themen-Dossiers (${d.dossier.length})</h2>
      ${teil1 || '<div class="leer">Keine Thesen mit dieser Ampel.</div>'}
      <h2 class="abschnitt-titel">An einzelnen Versen geprüft (${d.vers.reduce((x, g) => x + g.eintraege.length, 0)})</h2>
      ${teil2 || '<div class="leer">Keine Stellen mit dieser Ampel.</div>'}
      ${teil3 ? `<h2 class="abschnitt-titel">Aus der ersten Recherche – ohne eigenes Kurzurteil</h2>${teil3}` : ''}`);
  }

  // ------------------------------------------------------------ Themen A–Z (Stichwort-Index) und Überschneidungen (1.5)
  // Beide Dateien werden erst geladen, wenn man die Seite öffnet. Geöffnete Stichwörter und Filter bleiben erhalten,
  // damit „Zurück“ genau an dieselbe Stelle führt.
  const WEG_VON = {
    // Etikett nach dem Abschnitt, in dem der Link steht (nicht nach dem, der gerade oben am Kopf ist)
    thema: (el) => { let x = null; for (let n = el; n && n !== main && !x; n = n.parentElement) if (n.id) x = dosAnker.find((d) => d.id === n.id) || null; x = x || dosAktEintrag(); return (THEMA && KURZ_T[THEMA.key] || 'Thema') + (x ? ' · ' + x.kurz : ''); },
    suche: () => `Suche „${String(suchText).trim().slice(0, 22)}“`,
    thesen: () => 'Thesen',
    filter: () => (ansicht.k && KAT[ansicht.k] ? 'Filter: ' + KAT[ansicht.k].n : 'Filter'),
    index: () => 'Themen A–Z',
    quer: () => 'Überschneidungen',
  };
  let indexFilter = '';
  const indexOffen = new Set();
  const anfangsBuchstabe = (w) => { const n = norm(String(w).replace(/^[„"'‚]+/, '').replace(/^(al|as|an|ar|at|ad)-/i, '')).trim(); return (n[0] || '#').toUpperCase(); };
  async function zeigeIndex(t) {
    kopfSetzen('Themen A–Z', 'themen', true);
    ansicht = { typ: 'index' };
    if (!cache.has('stichworte.json')) ladeAnzeige();
    const d = await lade('stichworte.json');
    if (t !== token) return;
    Object.entries(d.tt || {}).forEach(([k, v]) => { KURZ_T[k] = v; });
    const gruppen = new Map();
    d.w.forEach(([w, zs], j) => { const b = anfangsBuchstabe(w); if (!gruppen.has(b)) gruppen.set(b, []); gruppen.get(b).push([w, zs, j]); });
    const dosZahl = (zs) => new Set(zs.map((z) => z[0])).size;
    const gr = [...gruppen.entries()].map(([b, ws]) => `<section class="abc-gruppe" data-b="${esc(b)}"><h2 class="abschnitt-titel abc-titel" id="abc-${esc(b)}">${esc(b)}</h2>
      <ul class="stichwort-liste">${ws.map(([w, zs, j]) => `<li data-n="${esc(norm(w))}"><details class="stichwort" data-j="${j}"${indexOffen.has(j) ? ' open' : ''}><summary><b>${esc(w)}</b><small>${zs.length} ${zs.length === 1 ? 'Stelle' : 'Stellen'}${dosZahl(zs) > 1 ? ` in ${dosZahl(zs)} Dossiers` : ''}</small></summary><ul class="eintraege"></ul></details></li>`).join('')}</ul></section>`).join('');
    seite(`
      <div class="seiten-kopf"><h2>Themen von A bis Z</h2><p>${d.w.length} Stichwörter aus allen Dossiers. Antippen zeigt die Abschnitte, ein zweiter Tipp springt hin – „Zurück“ bringt dich wieder hierher.</p></div>
      <form class="index-such" id="index-form" role="search"><div class="feld-such">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>
        <input id="index-ein" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Stichwort filtern, z. B. Schwein, Elohim, Hubal" value="${esc(indexFilter)}" aria-label="Stichwort filtern"></div></form>
      <nav class="abc-leiste chips zeile" aria-label="Anfangsbuchstaben">${[...gruppen.keys()].map((b) => `<button type="button" class="chip" data-act="abc" data-b="${esc(b)}">${esc(b)}</button>`).join('')}</nav>
      <div id="index-liste">${gr}</div>
      <p class="leer" id="index-leer" hidden>Kein Stichwort passt. Die <a href="#/suche">Volltextsuche</a> findet auch Wörter im Text.</p>`);
    const fuellen = (det) => {
      const ul = det.querySelector('ul');
      if (ul.childElementCount) return;
      const [w, zs] = d.w[+det.dataset.j];
      const wn = norm(w);
      // das Dossier, das das Stichwort im Namen trägt, zuerst (Schwein -> „Das Schwein“)
      const passt = (k) => (norm(d.tt[k] || '').includes(wn) ? 1 : 0);
      const sortiert = zs.slice().sort((x, y) => passt(y[0]) - passt(x[0]));
      ul.innerHTML = sortiert.map(([k, i]) => `<li><a class="eintrag" href="#/t/${esc(k)}/ab${i}"><span class="ref">${i + 1}</span><span class="mitte"><b>${esc((d.ab[k] || [])[i] || '')}</b><small>${esc(d.tt[k] || k)} · Abschnitt ${i + 1}</small></span></a></li>`).join('');
    };
    document.querySelectorAll('#index-liste details[open]').forEach(fuellen);
    $('#index-liste').addEventListener('toggle', (e) => {
      const det = e.target;
      if (!det.matches || !det.matches('details.stichwort')) return;
      const j = +det.dataset.j;
      if (det.open) { indexOffen.add(j); fuellen(det); } else indexOffen.delete(j);
    }, true);
    const filtern = () => {
      const q = norm($('#index-ein').value).trim();
      indexFilter = $('#index-ein').value;
      let sichtbar = 0;
      document.querySelectorAll('#index-liste .abc-gruppe').forEach((g) => {
        let n = 0;
        g.querySelectorAll('li[data-n]').forEach((li) => { const an = !q || (' ' + li.dataset.n).includes(' ' + q); li.hidden = !an; if (an) n++; });
        g.hidden = !n; sichtbar += n;
      });
      $('#index-leer').hidden = sichtbar > 0;
      // genau ein Treffer: gleich aufklappen
      const offen = [...document.querySelectorAll('#index-liste li[data-n]')].filter((li) => !li.hidden);
      if (q && offen.length === 1) { const det = offen[0].querySelector('details'); if (!det.open) det.open = true; }
    };
    $('#index-ein').addEventListener('input', filtern);
    $('#index-form').addEventListener('submit', (e) => { e.preventDefault(); $('#index-ein').blur(); });
    if (indexFilter) filtern();
  }

  let querFilter = '';
  const URTEIL = { belegt: ['belegt', 'gut gesichert'], umstritten: ['umstritten', 'in der Forschung strittig'], widerlegt: ['widerlegt', 'hält der Prüfung nicht stand'], offen: ['offen', 'nicht zu entscheiden'] };
  async function zeigeQuer(t) {
    kopfSetzen('Überschneidungen', 'themen', true);
    ansicht = { typ: 'quer' };
    if (!cache.has('ueberschneidungen.json')) ladeAnzeige();
    const d = await lade('ueberschneidungen.json');
    if (t !== token) return;
    const z = {}; d.e.forEach((x) => { z[x.urteil] = (z[x.urteil] || 0) + 1; });
    const liste = d.e.filter((x) => !querFilter || x.urteil === querFilter);
    const karte = (x) => `<li class="quer-karte u-${esc(x.urteil)}"><a class="quer-link" href="#/t/${esc(x.d)}/ab${x.i}">
        <span class="quer-kopf"><b>${esc(x.titel)}</b><span class="u-marke u-${esc(x.urteil)}" title="${esc((URTEIL[x.urteil] || [])[1] || '')}">${esc((URTEIL[x.urteil] || [x.urteil])[0])}</span></span>
        <span class="quer-satz">${esc(x.satz)}</span>
        <span class="quer-ziel">${WEG_IK.buch}<span>${esc(x.dt)} · Abschnitt ${x.i + 1}: ${esc(x.at)}</span></span></a>
        ${x.q ? `<p class="quer-quelle">Quelle: ${x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.q)}</a>` : esc(x.q)}</p>` : ''}</li>`;
    seite(`
      <div class="seiten-kopf"><h2>Überschneidungen und Entdeckungen</h2><p>Wo Koran, Bibel und ältere Überlieferung sich überschneiden – und was die Forschung dazu sagt. Das Urteil gilt der Aussage auf der Karte; ein Tipp führt in den Abschnitt mit allen Belegen.</p></div>
      <div class="chips zeile quer-filter" role="group" aria-label="Nach Urteil filtern">
        <button type="button" class="chip ${querFilter ? '' : 'an'}" data-act="qfilter" data-u="" aria-pressed="${!querFilter}">Alle ${d.e.length}</button>
        ${Object.keys(URTEIL).filter((u) => z[u]).map((u) => `<button type="button" class="chip ${querFilter === u ? 'an' : ''}" data-act="qfilter" data-u="${u}" aria-pressed="${querFilter === u}"><i class="u-punkt u-${u}"></i>${URTEIL[u][0]} ${z[u]}</button>`).join('')}
      </div>
      <ul class="quer-liste">${liste.map(karte).join('') || '<li class="leer">Keine Einträge mit diesem Urteil.</li>'}</ul>`);
  }

  // ------------------------------------------------------------ Suche
  let SUCHE = null;
  let suchText = '';
  let suchMehr = 100;
  async function ladeSuche() {
    if (SUCHE) return SUCHE;
    const d = await lade('suche-de.json');
    const vn = [];
    d.v.forEach((arr, i) => arr.forEach((t, j) => vn.push([i + 1, j + 1, ' ' + norm(t) + ' ', t])));
    const nn = d.n.map((x) => [x, ' ' + norm(x[2] + ' ' + x[3]) + ' ']);
    SUCHE = { vn, nn, l: d.l || {} };
    return SUCHE;
  }
  // Themen im Volltext (ab 1.5 eigene Datei, parallel zu suche-de.json geladen): Abschnitte, Tabellen, Korrekturen,
  // Diskussion, geprüfte Thesen – dazu die Stichwörter des Index A–Z, die ihre Abschnitte nach oben holen.
  let THSUCHE = null;
  async function ladeSucheThemen() {
    if (THSUCHE) return THSUCHE;
    const d = await lade('suche-themen.json');
    const tn = d.t.map((x) => ({ k: x[0], a: x[1], titel: x[2], text: x[3], hT: ' ' + norm(x[2]) + ' ', hX: ' ' + norm(x[3]) + ' ' }));
    const th = {};
    (d.th || []).forEach((x) => { (th[x.k] = th[x.k] || []).push(x.these + (x.b ? ' – ' + x.b : '')); });
    Object.entries(th).forEach(([k, l]) => { const text = l.join(' · '); tn.push({ k, a: 'sek-thesen', titel: 'Geprüfte Thesen', text, hT: ' geprufte thesen ', hX: ' ' + norm(text) + ' ' }); });
    Object.entries(d.tt || {}).forEach(([k, v]) => { KURZ_T[k] = v; });
    THSUCHE = { tn, sw: (d.sw || []).map(([w, zs]) => ({ w, n: ' ' + norm(w) + ' ', zs })), tt: d.tt || {} };
    return THSUCHE;
  }
  // Kurze Suchwörter (bis 3 Buchstaben) zählen nur als ganzes Wort – „Eva“ findet nicht „Evangelium“, „Ha-Adam“ nicht
  // jedes „ha“; längere auch im Wort („Schwein“ in „Schweinefleisch“). h ist mit Leerzeichen umrahmt.
  const passtWort = (h, w) => (w.length <= 3 ? h.includes(' ' + w + ' ') || h.includes(' ' + w + 's ') || h.includes(' ' + w + 'n ') : h.includes(w));
  function zaehle(h, w) { let n = 0; let i = h.indexOf(w); while (i >= 0 && n < 10) { n++; i = h.indexOf(w, i + w.length); } return n; }
  const REF_LABEL = (a) => (/^ab\d+$/.test(a) ? 'Abschn. ' + (+a.slice(2) + 1) : /^tab/.test(a) ? 'Tabelle' : { 'sek-korrekturen': 'Korrektur', 'sek-thesen': 'Thesen', 'sek-diskussion': 'Diskussion' }[a] || 'Thema');
  function themenTreffer(TH, terme, rx) {
    const phrase = terme.length > 1 ? ' ' + terme.join(' ') + ' ' : '';
    const swSet = new Set();
    TH.sw.forEach((s) => { if (terme.every((w) => passtWort(s.n, w))) s.zs.forEach(([k, i]) => swSet.add(k + '|ab' + i)); });
    const nachDos = new Map();
    for (const e of TH.tn) {
      const sw = swSet.has(e.k + '|' + e.a);
      const inTitel = terme.every((w) => passtWort(e.hT, w));
      if (!sw && !inTitel && !terme.every((w) => passtWort(e.hT, w) || passtWort(e.hX, w))) continue;
      let sc = (inTitel ? 60 : 0) + (sw ? 40 : 0) + (phrase && (e.hX.includes(phrase) || e.hT.includes(phrase)) ? 15 : 0) + zaehle(e.hX, terme[0]);
      if (e.a === '' && inTitel) sc += 1000;
      if (!nachDos.has(e.k)) nachDos.set(e.k, { k: e.k, max: 0, l: [], ganz: null });
      const g = nachDos.get(e.k);
      if (e.a === '') g.ganz = e; else g.l.push([sc, e]);
      g.max = Math.max(g.max, sc);
    }
    const gs = [...nachDos.values()].sort((x, y) => y.max - x.max || y.l.length - x.l.length);
    if (!gs.length) return { html: '', n: 0 };
    const stellen = gs.reduce((x, g) => x + g.l.length, 0);
    const zeile = ([, e]) => `<li><a class="eintrag such-thema" href="#/t/${esc(e.k)}/${e.a}"><span class="ref">${REF_LABEL(e.a)}</span><span class="mitte"><b>${markiere(e.titel, rx)}</b><small>${markiere(auszug(e.text, rx, 150), rx)}</small></span></a></li>`;
    const html = `<h2 class="abschnitt-titel">Themen (${gs.length} ${gs.length === 1 ? 'Dossier' : 'Dossiers'} · ${stellen} ${stellen === 1 ? 'Stelle' : 'Stellen'})</h2><ul class="such-dossiers">${gs.slice(0, 12).map((g) => {
      g.l.sort((x, y) => y[0] - x[0]);
      const tt = TH.tt[g.k] || g.k;
      const rest = g.l.slice(3, 40);
      return `<li class="such-dossier"><a class="eintrag such-thema such-dkopf" href="#/t/${esc(g.k)}"><span class="ref">Dossier</span><span class="mitte"><b>${markiere(tt, rx)}</b><small>${g.l.length ? `${g.l.length} ${g.l.length === 1 ? 'Stelle' : 'Stellen'} im Dossier` : 'im Überblick des Dossiers'}</small></span></a>
        ${g.l.length ? `<ul class="eintraege such-ab">${g.l.slice(0, 3).map(zeile).join('')}</ul>` : ''}
        ${rest.length ? `<details class="such-mehr"><summary>${rest.length}${g.l.length > 40 ? '+' : ''} weitere in „${esc(tt)}“</summary><ul class="eintraege such-ab">${rest.map(zeile).join('')}</ul></details>` : ''}</li>`;
    }).join('')}</ul>${gs.length > 12 ? `<p class="such-info">… und ${gs.length - 12} weitere Dossiers – Suche genauer eingrenzen.</p>` : ''}`;
    return { html, n: gs.length };
  }
  async function zeigeSuche(t, q) {
    kopfSetzen(T('Suche', 'انتقال وبحث'), 'suche', true);
    ansicht = { typ: 'suche' };
    if (q) suchText = q;
    seite(`
      <form class="suchleiste" id="suchform" role="search"${RTL()}><div class="feld-such">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>
        <input id="such-ein" type="search" dir="auto" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T('Wort, Sure oder 4:34', '٢:٢٥٥ · البقرة ٢٥٥ · جزء عم · صفحة ٤٢')}" value="${esc(suchText)}" aria-label="${T('Suchbegriff', 'الموضع أو كلمة البحث')}">
      </div></form>
      <div id="such-erg"></div>`);
    const ein = $('#such-ein');
    let st = 0;
    ein.addEventListener('input', () => { clearTimeout(st); suchMehr = 100; st = setTimeout(() => sucheAusfuehren(ein.value), 180); });
    $('#suchform').addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = ein.value;
      const r = direktRef(q);
      if (r) { ein.blur(); geh(r.hash); return; }
      if (ORT_RX.test(q)) {     // „٢:٢٥٥“, „البقرة ٢٥٥“, „جزء عم“, „صفحة ٤٢“, „Juz 30“ …
        try { await ortBereit(); const z = deuteZiel(q); if (z.hash) { ein.blur(); geh(z.hash); return; } } catch (f) { /* dann normale Suche */ }
      }
      sucheAusfuehren(q);
    });
    if (!suchText) setTimeout(() => ein.focus(), 60);
    const merk = istZurueck ? scrollMerk.get(location.hash) : 0;
    sucheAusfuehren(suchText).then(() => { if (merk && t === token) window.scrollTo(0, merk); });
    if (einst.arUI) ortBereit().catch(() => {});   // arabische Leser springen meist: nur die kleine Orientierung vorab
    else { ladeSucheThemen().catch(() => {}); ladeSuche().catch(() => {}); }      // Indizes schon holen, während getippt wird
  }
  function direktRef(q) {
    let m = /^\s*(?:sure\s*|q\s*)?(\d{1,3})\s*[:.,/ ]\s*(\d{1,3})\s*$/i.exec(q);
    if (m && SUREN[+m[1]] && +m[2] >= 1 && +m[2] <= SUREN[+m[1]].v) return { hash: `#/s/${+m[1]}/${+m[2]}`, label: `Vers ${+m[1]}:${+m[2]} öffnen`, s: +m[1], a: +m[2] };
    m = /^\s*(?:sure\s*)?(\d{1,3})\s*$/i.exec(q);
    if (m && SUREN[+m[1]]) return { hash: `#/s/${+m[1]}`, label: `Sure ${+m[1]} öffnen`, s: +m[1] };
    return null;
  }
  async function sucheAusfuehren(q) {
    suchText = q;
    const box = $('#such-erg'); if (!box) return;
    const n = norm(q).trim();
    if (!n && !(einst.arUI && q.trim())) {
      box.innerHTML = einst.arUI ? `<div class="such-tipps" dir="rtl" lang="ar"><p class="such-info">جرّب مثلًا:</p><div class="chips">
        ${['٢:٢٥٥', 'البقرة ٢٥٥', 'سورة يس', 'الكهف ١٠', 'جزء عم', 'جزء تبارك', 'حزب ٣٠', 'صفحة ٤٢'].map((x) => `<button type="button" class="chip" data-act="tipp" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>
        <p class="such-info">للانتقال: رقم السورة والآية، أو اسم السورة، أو الجزء أو الحزب أو الربع أو الصفحة (مصحف المدينة). الأرقام العربية والغربية كلاهما مقبول.</p>
        <p class="such-info">البحث بالكلمات يعمل حاليًا في الترجمة الألمانية والتعليقات فقط، وليس في النص العربي.</p></div>`
        : `<div class="such-tipps"><p class="such-info">Probier zum Beispiel:</p><div class="chips">
        ${['4:34', '2:256', '9:5', 'Sure 18', 'Embryo', 'kein Zwang', 'Schwein', 'Ha-Adam', 'Elohim', 'Hubal', 'Mose', 'Paradies'].map((x) => `<button type="button" class="chip" data-act="tipp" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>
        <p class="such-info">Die Suche durchsucht die deutsche Übersetzung, die Titel und Anfänge aller Notizen, den ganzen Text aller Themen-Dossiers mit ihren Stichwörtern (<a href="#/themen/index">Themen A–Z</a>) und die Surennamen. Eine Versangabe wie „4:34“ springt direkt hin – auch „Juzʾ 30“, „Seite 42“ (Medina-Mushaf) oder arabisch „البقرة ٢٥٥“.</p></div>`;
      return;
    }
    let dr = direktRef(q);
    if (dr) dr.titel = T(dr.label, dr.a ? `${arName(dr.s)} ${arabZahl(dr.a)}` : `سورة ${arName(dr.s)}`);
    if (!dr && ORT_RX.test(q)) {     // Ort im Mushaf: arabische Eingaben, Juzʾ, Ḥizb, Seite, „Baqara 255“
      try {
        await ortBereit();
        if (suchText !== q) return;
        const z = deuteZiel(q);
        if (z.hash) dr = { hash: z.hash, s: z.s, a: z.a, titel: z.titel, unter: z.unter };
        else if (z.fehler && einst.arUI) dr = { fehler: z.fehler };
      } catch (e) { /* offline: normale Suche */ }
    }
    let html = '';
    if (dr && dr.fehler) html += `<div class="hinweis klein" dir="rtl" lang="ar">${esc(dr.fehler)}</div>`;
    else if (dr) {
      const S = SUREN[dr.s];
      html += `<h2 class="abschnitt-titel"${RTL()}>${T('Direkt', 'انتقال مباشر')}</h2><ul class="eintraege"${RTL()}><li><a class="eintrag" href="${dr.hash}"><span class="ref">${dr.a ? zl(dr.s) + ':' + zl(dr.a) : zl(dr.s)}</span><span class="mitte"><b>${esc(dr.titel)}</b><small>${esc(dr.unter || T(`${S.de} · ${S.name}`, `سورة ${arName(dr.s)} · ${S.de}`))}</small></span></a></li></ul>`;
    }
    if (!n) { box.innerHTML = html; return; }
    const terme = n.split(' ').filter(Boolean);
    const rx = markRegex(terme);
    const sTreffer = IDX.suren.filter((s) => { const h = norm(s.de + ' ' + s.name + ' sure ' + s.nr); return terme.every((w) => h.includes(w)); }).slice(0, 12);
    if (sTreffer.length && !dr) html += `<h2 class="abschnitt-titel">Suren</h2><ul class="eintraege">${sTreffer.map((s) => `<li><a class="eintrag${s.l ? ' l-' + s.l : ''}" href="#/s/${s.nr}"><span class="ref">${s.nr}</span><span class="mitte">${s.l ? `<span class="leit-zeile">${leitMarke(s.l, 'sure')}</span>` : ''}<b>${markiere(s.de, rx)}</b><small>${markiere(s.name, rx)} · ${s.v} Verse</small></span></a></li>`).join('')}</ul>`;
    // Arabische Schrift: die Volltextsuche kennt nur den deutschen Text – den großen Index dafür gar nicht erst laden
    if (/[؀-ۿ]/.test(q) && !/[a-zäöüß]/i.test(q)) {
      box.innerHTML = html + (dr ? '' : `<div class="leer" dir="rtl" lang="ar"><p><b>لم يُعثر على موضع.</b><br>مثال: ٢:٢٥٥ أو البقرة ٢٥٥ أو جزء عم أو صفحة ٤٢. البحث بالكلمات يعمل حاليًا في النص الألماني فقط.</p></div>`);
      return;
    }
    box.innerHTML = html + (SUCHE ? '' : `<p class="such-info">${T('Suchindex wird geladen …', 'جارٍ تحميل فهرس البحث …')}</p>`);
    if (terme.join('').length < 2) return;
    const pS = ladeSuche();
    pS.catch(() => {});
    let TH = null;
    try { TH = await ladeSucheThemen(); } catch (e) { TH = null; }
    if (suchText !== q || !$('#such-erg')) return;
    const tT = TH ? themenTreffer(TH, terme, rx) : { html: '', n: 0 };
    if (!SUCHE) box.innerHTML = html + tT.html + `<p class="such-info">${T('Verse und Notizen werden geladen …', 'جارٍ تحميل الآيات …')}</p>`;
    let S;
    try { S = await pS; } catch (e) { box.innerHTML = html + tT.html + '<div class="hinweis fehler">Der Suchindex für Verse und Notizen ließ sich nicht laden (offline?).</div>'; return; }
    if (suchText !== q || !$('#such-erg')) return;
    const nT = S.nn.filter(([, h]) => terme.every((w) => passtWort(h, w)));
    const vT = [];
    for (const v of S.vn) if (terme.every((w) => passtWort(v[2], w))) vT.push(v);
    html += tT.html;
    if (nT.length || vT.length) html += `<p class="such-legende">${legendeKnopf('Rahmen und Zeichen = vorherrschende Art · Legende', 'lg-rahmen')}</p>`;
    if (nT.length) {
      html += `<h2 class="abschnitt-titel">Notizen (${nT.length})</h2><ul class="eintraege">${nT.slice(0, 40).map(([x]) => { const [s, a] = refTeile(x[1]); return `<li><a class="eintrag${x[4] ? ' l-' + x[4] : ''}" href="#/s/${s}/${a}/${esc(x[0])}"><span class="ref">${esc(refHuebsch(x[1]))}</span><span class="mitte">${x[4] ? `<span class="leit-zeile">${leitMarke(x[4], 'notiz')}</span>` : ''}<b>${markiere(x[2], rx)}</b><small>${markiere(auszug(x[3], rx, 150), rx)}</small></span></a></li>`; }).join('')}</ul>${nT.length > 40 ? `<p class="such-info">… und ${nT.length - 40} weitere – Suche genauer eingrenzen.</p>` : ''}`;
    }
    if (vT.length) {
      html += `<h2 class="abschnitt-titel">Verse (${vT.length})</h2><ul class="eintraege">${vT.slice(0, suchMehr).map((v) => { const l = S.l[`${v[0]}:${v[1]}`] || ''; return `<li><a class="eintrag${l ? ' l-' + l : ''}" href="#/s/${v[0]}/${v[1]}"><span class="ref">${v[0]}:${v[1]}</span><span class="mitte">${l ? `<span class="leit-zeile">${leitMarke(l, 'vers')}</span>` : ''}<small style="color:var(--ink);font-size:14.5px">${markiere(auszug(v[3], rx, 220), rx)}</small></span></a></li>`; }).join('')}</ul>
        ${vT.length > suchMehr ? `<p style="text-align:center"><button type="button" class="knopf" data-act="mehr">Weitere ${Math.min(100, vT.length - suchMehr)} Verse zeigen</button></p>` : ''}`;
    }
    if (!dr && !sTreffer.length && !tT.n && !nT.length && !vT.length) html += '<div class="leer"><p><b>Nichts gefunden.</b><br>Andere Schreibweise versuchen – die Übersetzung schreibt z. B. „Allah“, „Mose“, „Abraham“.</p></div>';
    box.innerHTML = html;
  }

  // ------------------------------------------------------------ Über
  function zeigeUeber() {
    ansicht = { typ: 'ueber' };
    kopfSetzen(T('Über diese App', 'عن التطبيق'), '', true);
    const arBox = einst.arUI ? `<section class="ar-box" dir="rtl" lang="ar">
        <h3>للقارئ العربي</h3>
        <ul>
          <li><b>النص:</b> رواية حفص عن عاصم، من مشروع تنزيل دون أي تغيير. يمكن اختيار الرسم العثماني (خط المصحف) أو الرسم الإملائي من إعدادات العرض. الرسم العثماني هنا ما زال بدون علامات الوقف.</li>
          <li><b>ترقيم الآيات:</b> العدّ الكوفي كما في مصحف القاهرة ١٩٢٤ ومصحف المدينة (٦٢٣٦ آية)، وهو المعتمد في مصر.</li>
          <li><b>الأجزاء والأحزاب والأرباع:</b> حسب بيانات تنزيل كما في مصحف المدينة. نظنّها مطابقة للمصاحف المصرية عادةً، لكننا لم نتحقق من ذلك موضعًا موضعًا.</li>
          <li><b>الصفحات:</b> حسب مصحف المدينة (٦٠٤ صفحات). الطبعات المصرية مثل مصحف الشمرلي مرقّمة بشكل مختلف، ولا يوجد جدول مفتوح لها، لذلك لا نعرض أرقامها.</li>
          <li><b>الانتقال:</b> اكتب مثلًا «٢:٢٥٥» أو «البقرة ٢٥٥» أو «جزء عم» أو «الجزء الثالث» أو «جزء لا يحب الله» أو «صفحة ٤٢».</li>
          <li><b>مكية أم مدنية:</b> يتبع التطبيق آراء الباحثين. حيث يختلف معها مصحف المدينة (سورة الرحمن: مدنية في المصحف، ومكية عند كثير من الباحثين) نكتب «مختلف فيها».</li>
          <li><b>اللغة:</b> الترجمة والتعليقات والمواضيع باللغة الألمانية فقط. التعليقات نقدية: تعرض التناقضات والسياق التاريخي والآراء المخالفة. النقد موجّه إلى النصوص والأفكار، لا إلى المسلمين كأشخاص.</li>
          <li><b>المصادر:</b> نص تنزيل (رخصة المشاع الإبداعي CC BY 3.0، دون تغيير) وخط «أميري قرآن» (رخصة الخطوط المفتوحة OFL).</li>
        </ul></section>` : '';
    seite(`<div class="text-seite">
      ${arBox}
      <div class="seiten-kopf"><h2>Über diese App</h2><p>${esc(IDX.einleitung)}</p></div>
      <h3>Methode</h3>
      <ul>
        <li><b>Arabischer Text:</b> unverändert aus dem Tanzil-Projekt (kufische Zählung, 6236 Verse) – wahlweise in einfacher Schrift oder in Mushaf-Schrift (Rasm ʿUthmānī).</li>
        <li><b>Deutsche Übersetzung:</b> eine eigene, wortnahe Übertragung aus dem Arabischen, KI-gestützt erarbeitet und gegen gängige Übersetzungen gegengeprüft. Sie ist <b>keine autorisierte</b> oder religiös anerkannte Übersetzung. Eckige Klammern [ ] sind Ergänzungen, runde Klammern nennen arabische Schlüsselwörter oder Deutungsvarianten.</li>
        <li><b>Englisch:</b> Marmaduke Pickthall, „The Meaning of the Glorious Koran“ (1930), gemeinfrei – zum Vergleich.</li>
        <li><b>Notizen und Themen:</b> kritisch und ehrlich. Sie benennen Widersprüche, die Wirkung der Sprache, Wissenschaftsaussagen, Geschichte und Kontext, Parallelen in Bibel, Talmud und vorislamischen Quellen und das, was Hadith und Sira erzählen. Wo Gelehrte oder Gläubige eine Stelle anders lesen, steht die Gegenposition dabei.</li>
        <li><b>Kritik an Texten und Ideen – nicht an Muslimen als Menschen.</b></li>
        <li><b>Fragen und Thesen:</b> Thesen des Initiators dieser App (gekennzeichnet als „These Xander“) werden nicht übernommen, sondern geprüft – mit Ampel und Begründung. Sie stehen am Ende einer Notiz in einem eigenen kleinen Kasten und gesammelt unter <a href="#/themen/thesen">Themen → Fragen und Thesen</a>.</li>
      </ul>
      <h3>Wie sicher ist eine Notiz?</h3>
      ${Object.keys(STATUS).map((s) => `<p>${statusHTML(s)} ${esc(STATUS[s][1])}</p>`).join('')}
      <h3>Kategorien</h3>
      <div class="chips">${KATLISTE.map((k) => `<a class="chip" href="#/filter/${k.k}">${dot(k.k)}${esc(k.n)}</a>`).join('')}</div>
      <h3>Farben, Rahmen und Netz</h3>
      <ul>
        <li><b>Der farbige Balken</b> zeigt den Anteil der Anmerkungen je Art – nicht, wie „bedenklich“ eine Sure ist.</li>
        <li><b>Randstreifen, Zeichen und Etikett</b> nennen die vorherrschende Art: Widerspruch, Wissenschaft, Psychologie, Geschichte/Überlieferung, Gewalt, Ethik &amp; Recht oder Sprache. Bei einer Sure ist es die Art, die dort im Vergleich zum ganzen Koran hervortritt.</li>
        <li><b>Das Netz</b> verknüpft Stellen, die Notizen, Dossiers und Thesen-Prüfungen schon nennen: Widerspruch, Aufhebung, Gegenstimme, gleiches Thema, erwähnt in. Die Art liest das Werkzeug aus Stichwörtern im Satz; der Satz steht immer dabei. Es kann danebenliegen – im Zweifel gilt die Notiz.</li>
      </ul>
      <p>${legendeKnopf('Legende öffnen', 'lg-balken')}</p>
      <h3>Ehrlich gesagt</h3>
      <ul>
        <li>Texte, Übersetzung und Notizen wurden mit KI-Unterstützung erarbeitet und geprüft. Fehler sind trotzdem möglich – darum sind die Quellen verlinkt. Im Zweifel gilt das arabische Original.</li>
        <li>Offline verfügbar ist, was du schon einmal geöffnet hast. Noch nicht geöffnete Suren brauchen eine Verbindung. Nach einer neuen Fassung lädt die App nur die geänderten Teile neu.</li>
        <li>Fähnchen, Leseposition und Einstellungen liegen nur in diesem Browser auf diesem Gerät. Es gibt kein Konto und keine Synchronisierung; im privaten Modus oder nach dem Löschen der Website-Daten sind sie weg.</li>
        <li>In der einfachen Ansicht kommt die arabische Schrift von deinem Gerät und sieht je nach System etwas anders aus. Die Mushaf-Schrift bringt die App selbst mit (einmalig 46 KB, erst wenn du sie einschaltest).</li>
        <li>Keine Werbung, keine Zählpixel, keine Anmeldung.</li>
      </ul>
      <h3 id="arabisch">Arabischer Text und Orientierung</h3>
      <ul>
        <li><b>Zwei Schalter</b> (Ansicht einstellen): „Mushaf-Schrift“ zeigt den Text wie im gedruckten Koran mit dem runden Versende-Zeichen und arabischen Ziffern; „العربية“ (oben im Kopf) stellt die Bedienung auf Arabisch von rechts nach links um. Übersetzung, Notizen und Themen bleiben deutsch.</li>
        <li><b>Zählung:</b> kufisch, Lesart Ḥafṣ ʿan ʿĀṣim, 6236 Verse – wie die Kairoer Ausgabe von 1924 und der Medina-Mushaf. Das ist der ägyptische Standard. Ältere europäische Ausgaben nach Flügel (1834) zählen anders.</li>
        <li><b>Juzʾ (1–30), Ḥizb (1–60) und Viertel (Rubʿ):</b> Grenzen nach den Tanzil-Daten wie im Medina-Mushaf. In ägyptischen Drucken sind sie in der Regel gleich – einzeln geprüft ist das nicht.</li>
        <li><b>Seiten:</b> nur nach dem Medina-Mushaf (604 Seiten). Ägyptische Drucke wie der verbreitete Šamarlī-Druck sind anders umbrochen; dafür gibt es keine freie Zuordnung, darum zeigt die App keine ägyptischen Seitenzahlen.</li>
        <li><b>Springen:</b> Suche und Sprungfeld verstehen „2:255“, „٢:٢٥٥“, „البقرة ٢٥٥“, „جزء عم“, „Juzʾ 30“, „صفحة ٤٢“ und „Seite 42“ – auch die überlieferten Juzʾ-Namen („جزء لا يحب الله“) und Ordnungszahlen („الجزء الثالث“). Kurzer Link zum Teilen: <a href="#2:255">…/koran/#2:255</a>.</li>
        <li><b>Mekka oder Medina:</b> Die App folgt der Forschung. Wo der Medina-Mushaf anders einordnet (Sure 55: dort medinensisch, in der Forschung meist mekkanisch), steht „umstritten“.</li>
        <li><b>Noch offen:</b> Die Mushaf-Schrift hat noch keine Pausenzeichen (Waqf-Zeichen); nur die Tanzil-Fassung ohne sie ließ sich unverändert übernehmen.</li>
      </ul>
      <h3>Quellen und Lizenzen</h3>
      <p class="lizenz">Arabischer Text: Tanzil Quran Text, Copyright (C) 2007-2021 Tanzil Project, CC BY 3.0, <a href="https://tanzil.net" target="_blank" rel="noopener noreferrer">https://tanzil.net</a> – unverändert.</p>
      <p class="lizenz">Arabischer Text in Mushaf-Schrift: Tanzil Quran Text (Uthmani, Version 1.1), Copyright (C) 2007-2026 Tanzil Project, Lizenz Creative Commons Attribution 3.0 – unverändert. Quelle und Updates: <a href="https://tanzil.net" target="_blank" rel="noopener noreferrer">https://tanzil.net</a> · <a href="lizenz-tanzil.txt" target="_blank" rel="noopener">vollständiger Lizenzhinweis</a></p>
      <p class="lizenz">Juzʾ, Ḥizb, Seiten, Sajda und arabische Surennamen: Tanzil Quran Metadata 1.0, (C) 2008-2009 Tanzil.info, Creative Commons Attribution.</p>
      <p class="lizenz">Mushaf-Schrift: Amiri Quran 1.003, Copyright 2010-2022 The Amiri Quran Project Authors, SIL Open Font License 1.1 – <a href="schrift/OFL.txt" target="_blank" rel="noopener">Lizenztext</a>.</p>
      <p class="lizenz">Englische Übersetzung: M. M. Pickthall, The Meaning of the Glorious Koran (1930) – gemeinfrei.</p>
      <p class="lizenz">Deutsche Übersetzung, Notizen und Themen: eigene Texte dieser App. Zitate aus Fachliteratur sind kurz gehalten; Quellen werden verlinkt statt kopiert.</p>
      <p class="such-info">Fassung ${esc(IDX.fassung)} · Datenstand ${esc(IDX.stand)} · ${IDX.zahlen.notizen} Notizen in ${IDX.zahlen.suren} Suren</p>
    </div>`);
  }

  // ------------------------------------------------------------ Leit-Arten, Legende, Widerspruchs-Netz (1.3)
  // Leit-Art = Randstreifen + gezeichnetes Zeichen + Kurz-Etikett (nie nur Farbe). Die Zuordnung rechnet werkzeug/bau.py
  // aus (Feld „l“): Notiz/Vers = die Gruppe mit den meisten Kategorien, Sure = was dort im Vergleich zum Koran hervortritt.
  const LEIT_IK = {
    w: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5L5.5 13.5h5.5l-1 8 8-11h-5.5z"/></svg>',
    s: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7.4 15h9.2"/></svg>',
    p: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 21v-3.2H7.4a1.9 1.9 0 0 1-1.9-1.9v-2.4L3.8 13l1.7-3.4A7 7 0 0 1 19.5 10c0 2.6-1.1 4.5-3 5.9V21"/><path d="M11 8.4a2 2 0 0 1 3.6 1.1c0 1.2-1 1.5-1.6 2.1"/></svg>',
    h: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h11M6.5 21h11"/><path d="M8 3v2.5c0 2.6 4 4 4 6.5s-4 3.9-4 6.5V21M16 3v2.5c0 2.6-4 4-4 6.5s4 3.9 4 6.5V21"/></svg>',
    g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4l-9.2 9.2"/><path d="M20 4h-3.6M20 4v3.6"/><path d="M7.2 11.8l5 5"/><path d="M9.6 14.4L4 20"/></svg>',
    e: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.6" y="5.6" width="8" height="4.4" rx="1" transform="rotate(45 12.6 7.8)"/><path d="M11 9.6L4.4 16.2"/><path d="M12 20.5h8.5"/></svg>',
    l: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10.5H10l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
  };
  const LEIT_KURZ = { w: ['Widerspruch', 'تعارض'], s: ['Wissenschaft', 'علم'], p: ['Psychologie', 'علم النفس'], h: ['Geschichte', 'تاريخ ورواية'], g: ['Gewalt', 'عنف'], e: ['Ethik & Recht', 'أخلاق وأحكام'], l: ['Sprache', 'لغة'] };
  const leitName = (l) => { const x = IDX && IDX.leit && IDX.leit.find((y) => y.k === l); return x ? x.n : (LEIT_KURZ[l] || [''])[0]; };
  const leitKurz = (l) => (LEIT_KURZ[l] ? T(LEIT_KURZ[l][0], LEIT_KURZ[l][1]) : '');
  // wo = 'sure' | 'notiz' | 'vers' (nur für den Tooltip / Vorleser)
  function leitMarke(l, wo) {
    if (!LEIT_KURZ[l]) return '';
    const sag = wo === 'sure' ? T(`Tritt in dieser Sure hervor: ${leitName(l)}`, `الأبرز في هذه السورة: ${LEIT_KURZ[l][1]}`)
      : T(`Vorherrschende Art: ${leitName(l)}`, `النوع الغالب: ${LEIT_KURZ[l][1]}`);
    return `<span class="leit l-${l}" title="${esc(sag)}"><span class="unsichtbar">${esc(sag)}</span>${LEIT_IK[l]}<span aria-hidden="true">${esc(leitKurz(l))}</span></span>`;
  }
  const INFO_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle class="voll" cx="12" cy="7.6" r="1.2"/></svg>';
  const legendeKnopf = (text, fokus) => `<button type="button" class="legende-knopf" data-act="legende" data-f="${fokus}">${INFO_SVG}<span>${text}</span></button>`;
  const NETZ_IK = {
    w: LEIT_IK.w,
    a: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h14.5L15 4.5M20 16H5.5L9 19.5"/></svg>',
    g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 4.5h11v8H8.3l-3.3 3v-3H3.5z"/><path d="M17.5 8.5h3v8h-1.5v3l-3.3-3H10.5v-1.5"/></svg>',
    t: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="12" cy="17.5" r="2.6"/><path d="M8.4 8.6l2.3 6.4M15.6 8.6l-2.3 6.4M8.7 7h6.6"/></svg>',
    b: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  };
  const NETZ_TXT = {
    w: [['Widerspruch zu', 'تعارض مع'], ['Steht im Widerspruch zu …', 'تتعارض مع …']],
    a: [['Aufhebung', 'نسخ'], ['Aufhebung (Abrogation) mit …', 'النسخ مع …']],
    g: [['Gegenstimme', 'رأي مخالف'], ['Gegenstimmen', 'آراء مخالفة']],
    t: [['Gleiches Thema', 'الموضوع نفسه'], ['Gleiches Thema …', 'الموضوع نفسه …']],
    b: [['Erwähnt in', 'مذكورة في'], ['Erwähnt in Notizen bei …', 'مذكورة في تعليقات عند …']],
  };
  const netzT = (t, lang) => T(NETZ_TXT[t][lang][0], NETZ_TXT[t][lang][1]);
  // liegt die Stelle z ("3:85" oder "3:83-85") in der Notiz-Angabe r ("2:111-113, 2:120")? – dann gehört deren Gegenstimme dazu
  const refIn = (r, z) => { const [s, v] = refTeile(z); return String(r || '').split(/,\s*/).some((p) => { const [s2, v2] = refTeile(p); const bis = +(p.split('-')[1] || v2); return s === s2 && v >= v2 && v <= bis; }); };
  const refZeigen = (z) => (einst.arUI ? String(z).replace(/\d/g, (d) => ARZ[d]).replace(/-/g, '–') : refHuebsch(z));

  // Legende: Balken, Rahmen, Netz – erklärt in eigenen Worten
  function legendeBlatt(fokus) {
    const S = ansicht.typ === 'sure' && SD ? SUREN[SD.nr] : null;
    const katZ = S ? KATLISTE.filter((k) => S.k[k.k]) : [];
    const beispiel = katZ.length ? `<div class="lg-beispiel"><span class="bar" aria-hidden="true">${katZ.map((k) => `<i class="k-${k.k}" style="flex:${S.k[k.k]}"></i>`).join('')}</span>
      <small>Sure ${S.nr}: ${S.z} Notizen. ${katZ.slice().sort((x, y) => S.k[y.k] - S.k[x.k]).slice(0, 3).map((k) => `${esc(k.n)} ${S.k[k.k]}`).join(' · ')} …</small></div>` : '';
    const leit = (IDX.leit || []).map((x) => `<li><span class="leit l-${x.k}">${LEIT_IK[x.k]}<span>${esc(LEIT_KURZ[x.k][0])}</span></span>
      <span class="lg-mitte"><b>${esc(x.n)}</b><small>${x.kat.map((k) => `<span class="lg-k">${dot(k)}${esc(KAT[k] ? KAT[k].n : k)}</span>`).join('')}</small></span></li>`).join('');
    const netz = [['w', 'Der Satz, in dem die Stelle genannt wird, spricht von Spannung oder Widerspruch.'],
      ['a', 'Der Satz spricht von Aufhebung (Abrogation): Eine Stelle soll eine andere ersetzt haben. Ob und wie weit, war unter Gelehrten immer umstritten.'],
      ['g', 'Der Satz gibt eine Gegenposition wieder – etwa, wie muslimische Ausleger die Stelle lesen.'],
      ['t', 'Ein Dossier-Abschnitt oder eine Thesen-Prüfung behandelt die Stellen gemeinsam.'],
      ['b', 'Eine Notiz an einem anderen Vers nennt diese Stelle.']]
      .map(([t, s]) => `<li><span class="nz-art nz-${t}">${NETZ_IK[t]}<span>${NETZ_TXT[t][0][0]}</span></span><small>${s}</small></li>`).join('');
    blattAuf(`
      <div class="bk"${RTL()}><b style="font-size:17px" id="blatt-titel">${T('Farben, Rahmen und Netz', 'الألوان والإطارات والشبكة')}</b><button type="button" class="ikon-knopf zu" data-act="zu" aria-label="${T('Schließen', 'إغلاق')}">${IK.zu}</button></div>
      ${einst.arUI ? '<p class="nur-de" dir="rtl" lang="ar">هذا الشرح باللغة الألمانية فقط.</p>' : ''}
      <div class="legende-blatt" lang="de" dir="ltr">
        <section id="lg-balken"><h4>Der farbige Balken</h4>
          <p><b>Anteil der Anmerkungen je Art</b> – nicht „Prozent bedenklich“.</p>
          <p>Jede Notiz gehört zu einer oder mehreren von 14 Arten. Der Balken einer Sure zeigt, wie sich ihre Notizen auf diese Arten verteilen: Ein langer Abschnitt heißt „viele Anmerkungen dieser Art“. Hat eine Notiz drei Arten, zählt sie bei allen dreien.</p>
          ${beispiel}
          <p>Der Balken sagt nicht, wie viel vom Text kritisch ist oder wie „schlimm“ eine Sure ist. Eine kurze Sure mit zwei Notizen hat einen genauso vollen Balken wie eine lange mit hundert – wie viele Notizen es sind, steht daneben.</p>
          <ul class="lg-kat">${KATLISTE.map((k) => `<li><a href="#/filter/${k.k}">${dot(k.k)}<b>${esc(k.n)}</b></a><small>${esc(k.t)}</small></li>`).join('')}</ul>
        </section>
        <section id="lg-rahmen"><h4>Rahmen, Zeichen und Etikett</h4>
          <p>Suren, Verse, Notizen und Suchtreffer tragen einen farbigen Randstreifen, ein Zeichen und ein kurzes Etikett. Dafür sind die 14 Arten zu sieben Leit-Arten zusammengefasst:</p>
          <ul class="lg-leit">${leit}</ul>
          <p><b>Notiz und Vers:</b> die Leit-Art, zu der die meisten ihrer Arten gehören. Bei Gleichstand gilt die Reihenfolge der Liste – Widerspruch zuerst.</p>
          <p><b>Sure:</b> was dort im Vergleich zum ganzen Koran am stärksten hervortritt – nicht einfach die häufigste Art (das wäre fast überall Geschichte), sondern die, die hier auffällig oft vorkommt. Bei wenigen Notizen zählt das vorsichtig.</p>
          <p>Eine Orientierung zum schnellen Finden – keine Wertung.</p>
        </section>
        <section id="lg-netz"><h4>Das Netz</h4>
          <p>Unter vielen Versen steht eine Netz-Zeile. Sie verknüpft Stellen, die in Notizen, Dossiers und Thesen-Prüfungen schon genannt sind – automatisch, nichts wird dazuerfunden:</p>
          <ul class="lg-netz">${netz}</ul>
          <p>Zu jeder Verknüpfung stehen der Satz, aus dem sie stammt, und die Notiz mit ihrem Status. Die Einordnung richtet sich nach Stichwörtern im Satz und kann danebenliegen – im Zweifel gilt die Notiz; dort stehen auch die Gegenpositionen. Wörter in Zitaten zählen nicht, ein Vergleich mit der Bibel ist kein Widerspruch zwischen zwei Koranstellen, und zählt ein Satz nur Stellen auf, gilt die Beziehung zum Vers der Notiz. Ist unklar, wer mit wem, steht nur „Erwähnt in“.</p>
          <p>Ein Tipp auf eine Versangabe springt hin. Die Leiste unten führt zurück („← Zurück zu 2:256“), auch mit Wischen zur Seite. Frühere Stationen des Wegs stehen klein davor.</p>
        </section>
      </div>`, 'legende');
    if (fokus) {
      const el = document.getElementById(fokus);
      if (el) blattInhalt.scrollTop = Math.max(0, el.offsetTop - 64);
    }
  }

  // ---- Netz der offenen Sure (daten/netz/NNN.json – parallel zur Sure geladen, blockiert nichts)
  function netzVers(a) {
    const N = SD && SD.netz;
    if (!N) return null;
    if (!SD.netzC) SD.netzC = {};
    if (SD.netzC[a] !== undefined) return SD.netzC[a];
    const roh = N.v[a] || [];
    const gs = (N.vg[a] || []).map((i) => N.g[i]).filter(Boolean);
    if (!roh.length && !gs.length) { SD.netzC[a] = null; return null; }
    const art = { a: new Map(), w: new Map(), g: new Map(), b: new Map() };
    roh.forEach(([t, z, qi, satz]) => {
      const m = art[t]; if (!m) return;
      if (!m.has(z)) m.set(z, []);
      m.get(z).push({ q: N.q[qi] || {}, satz: satz || '' });
    });
    // „3:83-85“ und „3:85“ derselben Art: in die genauere Stelle zusammenführen; „Erwähnt in“ ohne schon genannte Ziele
    const inBereich = (y, z) => { const [s, v] = refTeile(z); const bis = +(String(z).split('-')[1] || v); const [s2, v2] = refTeile(y); return s === s2 && v2 >= v && v2 <= bis; };
    Object.values(art).forEach((m) => [...m.keys()].filter((z) => z.includes('-')).forEach((z) => {
      const einzel = [...m.keys()].find((y) => y !== z && !y.includes('-') && inBereich(y, z));
      if (einzel) { m.get(einzel).push(...m.get(z)); m.delete(z); }
    }));
    [...art.b.keys()].forEach((z) => { if (art.w.has(z) || art.a.has(z) || art.g.has(z)) art.b.delete(z); });
    // Gleiches Thema: alle anderen Stellen der Gruppen (Reihenfolge wie in der Gruppe, ohne Doppel)
    const eigen = `${SD.nr}:${a}`;
    const thema = [];
    gs.forEach((g) => g.v.forEach((z) => {
      const [s, v] = refTeile(z);
      const bis = +(String(z).split('-')[1] || v);
      if (s === SD.nr && v <= a && a <= bis) return;
      if (z !== eigen && !thema.includes(z)) thema.push(z);
    }));
    SD.netzC[a] = { art, gs, thema };
    return SD.netzC[a];
  }
  function netzZeile(a) {
    const x = netzVers(a);
    if (!x) return '';
    const chip = (z, t) => `<button type="button" class="nz-z nz-${t}" data-act="netz-sprung" data-z="${esc(z)}" data-von="${a}"><span><bdi dir="ltr">${esc(refZeigen(z))}</bdi></span></button>`;
    const teil = (t, max) => {
      const zs = t === 't' ? x.thema : [...x.art[t].keys()];
      if (!zs.length) return '';
      return `<span class="nz-gruppe"><span class="nz-art nz-${t}">${NETZ_IK[t]}<span>${netzT(t, 0)}</span></span>${zs.slice(0, max).map((z) => chip(z, t)).join('')}${zs.length > max ? `<button type="button" class="nz-z nz-plus" data-act="netz" data-a="${a}" data-f="nz-${t}" aria-label="${T(`${zs.length - max} weitere`, `${arabZahl(zs.length - max)} أخرى`)}"><span><bdi dir="ltr">+${zl(zs.length - max)}</bdi></span></button>` : ''}</span>`;
    };
    const stark = x.art.w.size + x.art.a.size;
    const gesamt = stark + x.art.g.size + x.art.b.size + x.thema.length;
    const html = teil('w', 3) + teil('a', 2) + (stark ? '' : teil('t', 2))
      + (x.art.g.size ? `<button type="button" class="nz-z nz-g nz-gg" data-act="netz" data-a="${a}" data-f="nz-g"><span>${NETZ_IK.g}${netzT('g', 0)} ${zl(x.art.g.size)}</span></button>` : '')
      + `<button type="button" class="nz-mehr" data-act="netz" data-a="${a}" aria-label="${T(`Netz zu Vers ${SD.nr}:${a}: ${gesamt} Verknüpfungen`, `شبكة الآية: ${arabZahl(gesamt)}`)}"><span>${NETZ_IK.t}${T('Netz', 'الشبكة')} ${zl(gesamt)}</span></button>`;
    return `<div class="netz-zeile"${RTL()}>${html}</div>`;
  }
  // Nachtragen, wenn das Netz nach den Versen kam – ohne dass der Text unter dem Finger wegrutscht
  function netzEinsetzenAlle() {
    const box = $('#verse');
    if (!box || !SD || !SD.netz) return;
    const anker = (() => { const el = document.elementFromPoint(window.innerWidth / 2, versOffset() + 20); return el && el.closest && el.closest('.v'); })();
    const vorher = anker ? anker.getBoundingClientRect().top : 0;
    for (const el of box.children) {
      if (el.querySelector('.netz-zeile')) continue;
      const z = netzZeile(+el.dataset.a);
      if (z) el.insertAdjacentHTML('beforeend', z);
    }
    if (anker) { const d = anker.getBoundingClientRect().top - vorher; if (Math.abs(d) > 1) window.scrollBy(0, d); }
  }
  async function netzBlatt(a, fokus) {
    if (!SD) return;
    const nr = SD.nr;
    if (!SD.netz) {
      try { SD.netz = await lade('netz/' + pad3(nr) + '.json'); } catch (e) { toast(T('Netz gerade nicht erreichbar (offline?)', 'الشبكة غير متاحة الآن')); return; }
      if (!SD || SD.nr !== nr) return;
    }
    const x = netzVers(a);
    const rz = einst.arUI ? `${arabZahl(nr)}:${arabZahl(a)}` : `${nr}:${a}`;
    const sprung = (z, t) => `<button type="button" class="chip nz-c nz-${t}" data-act="netz-sprung" data-z="${esc(z)}" data-von="${a}" data-blatt="1">${t !== 'b' && t !== 't' ? NETZ_IK[t] : ''}${esc(refHuebsch(z))}</button>`;
    const sname = (z) => { const S = SUREN[refTeile(z)[0]]; return S ? esc(T(S.de, 'سورة ' + arName(S.nr))) : ''; };
    const quelle = (q) => {
      if (q.n) {
        const [s, v] = refTeile(q.r);
        return `<div class="nz-quelle">${T('aus der Notiz', 'من التعليق')} <button type="button" class="nz-link" data-act="netz-sprung" data-h="#/s/${s}/${v}/${esc(q.n)}" data-von="${a}" data-blatt="1">${esc(q.t)}</button> <span class="nz-bei">${esc(refHuebsch(q.r))}</span> ${statusHTML(q.st)}</div>`;
      }
      if (q.d) return `<div class="nz-quelle">${T('aus dem Dossier', 'من الملف')} <button type="button" class="nz-link" data-act="netz-sprung" data-h="#/t/${esc(q.d)}/ab${q.i}" data-von="${a}" data-blatt="1">${esc(q.t)}</button> ${statusHTML(q.st)}</div>`;
      return '';
    };
    const karten = (t) => {
      const m = x ? x.art[t] : null;
      if (!m || !m.size) return '';
      // Ziele mit genau denselben Belegen (gleiche Notiz, gleicher Satz) stehen in einer Karte
      const gruppen = new Map();
      [...m.entries()].forEach(([z, belege]) => {
        const gesehen = new Set();
        const b = belege.filter(({ q, satz }) => { const k = (q.n || q.d + q.i) + '|' + satz; if (gesehen.has(k)) return false; gesehen.add(k); return true; });
        const k = [...gesehen].sort().join('#');
        if (gruppen.has(k)) gruppen.get(k).z.push(z); else gruppen.set(k, { z: [z], b });
      });
      const li = [...gruppen.values()].map(({ z: zs, b }) => `<li class="nz-karte nz-${t}"><div class="nz-kopf">${zs.map((z) => sprung(z, t)).join('')}<small>${[...new Set(zs.map(sname))].join(' · ')}</small></div>
          ${b.map(({ q, satz }) => `<div class="nz-beleg">${satz ? `<p class="nz-satz">${inline(satz)}</p>` : ''}${quelle(q)}${q.gg && t !== 'g' && [`${nr}:${a}`, ...zs].some((z) => refIn(q.r, z)) ? `<p class="nz-gegen"><b>${NETZ_IK.g}Gegenstimme in der Notiz:</b> ${inline(q.gg)}</p>` : ''}</div>`).join('')}</li>`).join('');
      return `<h2 class="abschnitt-titel nz-titel nz-${t}" id="nz-${t}"${RTL()}>${NETZ_IK[t]}${netzT(t, 1)} <small>${zl(m.size)}</small></h2><ul class="nz-liste" lang="de" dir="ltr">${li}</ul>`;
    };
    const gruppen = x && x.gs.length ? `<h2 class="abschnitt-titel nz-titel nz-t" id="nz-t"${RTL()}>${NETZ_IK.t}${netzT('t', 1)} <small>${zl(x.gs.length)}</small></h2>
      <ul class="nz-liste" lang="de" dir="ltr">${x.gs.map((g) => {
        const andere = g.v.filter((z) => { const [s, v] = refTeile(z); const bis = +(String(z).split('-')[1] || v); return !(s === nr && v <= a && a <= bis); });
        const kopf = g.th ? `<b>${esc(g.label)}</b><small><span class="these-marke">These Xander</span> geprüft an ${andere.length + 1} Stellen · <button type="button" class="nz-link" data-act="netz-sprung" data-h="#/themen/thesen" data-von="${a}" data-blatt="1">alle Thesen</button></small>`
          : `<b>${esc(g.t)}</b><small>Dossier: ${esc(String(g.tt || '').split(/[–:]/)[0].trim())} · <button type="button" class="nz-link" data-act="netz-sprung" data-h="#/t/${esc(g.d)}/ab${g.i}" data-von="${a}" data-blatt="1">Abschnitt lesen</button></small>`;
        return `<li class="nz-karte nz-t"><div class="nz-gkopf">${kopf}</div><div class="nz-chips">${andere.map((z) => sprung(z, 't')).join('')}</div></li>`;
      }).join('')}</ul>` : '';
    const erwaehnt = x && x.art.b.size ? `<h2 class="abschnitt-titel nz-titel nz-b" id="nz-b"${RTL()}>${NETZ_IK.b}${netzT('b', 1)} <small>${zl(x.art.b.size)}</small></h2>
      <ul class="nz-liste nz-kurz" lang="de" dir="ltr">${[...x.art.b.entries()].map(([z, bl]) => `<li>${sprung(z, 'b')}<span>${bl.map(({ q }) => esc(q.t || '')).filter((v, i, arr) => v && arr.indexOf(v) === i).map((v) => `„${v}“`).join(' · ')}</span></li>`).join('')}</ul>` : '';
    const leer = !x ? `<div class="leer"><p>${T('Zu diesem Vers gibt es keine Verknüpfungen.', 'لا توجد روابط لهذه الآية.')}</p></div>` : '';
    blattAuf(`
      <div class="bk"${RTL()}><button type="button" class="chip ref-knopf" data-act="zumvers" data-a="${a}">${rz}</button><b style="font-size:17px" id="blatt-titel">${T('Netz', 'الشبكة')}</b>
        <button type="button" class="ikon-knopf zu" data-act="zu" aria-label="${T('Schließen', 'إغلاق')}">${IK.zu}</button></div>
      <p class="such-info nz-intro"${RTL()}>${T('Verknüpft aus Versangaben, die in Notizen, Dossiers und Thesen-Prüfungen schon stehen – mit dem Satz, aus dem jede Verknüpfung stammt. Im Zweifel gilt die Notiz mit ihren Gegenpositionen.', 'روابط مستخرجة من الإحالات الموجودة في التعليقات والملفات – مع الجملة التي جاءت منها. التفاصيل والآراء المخالفة في التعليق نفسه (بالألمانية).')}
        ${legendeKnopf(T('Legende', 'الدليل'), 'lg-netz')}</p>
      ${leer}${karten('w')}${karten('a')}${karten('g')}${gruppen}${erwaehnt}`, 'netz');
    blattInhalt.dataset.a = a;
    if (fokus) { const el = document.getElementById(fokus); if (el) blattInhalt.scrollTop = Math.max(0, el.offsetTop - 60); }
  }
  // Art, mit der eine Notiz eine Stelle verknüpft (für die Querverweis-Chips in der Notiz-Karte)
  function netzArtFuer(a, nid, z) {
    const x = netzVers(a);
    if (!x) return '';
    for (const t of ['a', 'w', 'g']) {
      const b = x.art[t].get(z);
      if (b && b.some(({ q }) => q.n === nid)) return t;
    }
    return '';
  }

  // ---- Weg: jeder Sprung merkt sich, woher er kam („← Zurück zu 2:256“); Positionen stehen in history.state.i
  let histPos = 0;
  let histBekannt = false;
  let weg = [];
  try { weg = JSON.parse(sessionStorage.getItem('koran.weg') || '[]'); } catch (e) { weg = []; }
  if (!Array.isArray(weg)) weg = [];
  const wegMerken = () => { try { sessionStorage.setItem('koran.weg', JSON.stringify(weg.slice(-30))); } catch (e) { /* egal */ } };
  function histPosSetzen(ersetzt) {
    const st = history.state;
    if (st && typeof st.i === 'number') { histPos = st.i; histBekannt = true; return; }
    histPos = histBekannt ? (ersetzt ? histPos : histPos + 1) : 0;
    histBekannt = true;
    try { history.replaceState(Object.assign({}, st && typeof st === 'object' ? st : {}, { i: histPos }), ''); } catch (e) { /* egal */ }
  }
  function wegSprung(ziel, label, vonVers, extra) {
    // in einer Sure ohne Vers im Link: Vers ergänzen (ohne neuen Eintrag), damit „zurück“ genau dort landet
    if (vonVers && ansicht.typ === 'sure' && SD && /^#\/s\/\d+(?:\/\d+)?$/.test(location.hash)) {
      const h = `#/s/${SD.nr}/${vonVers}`;
      if (location.hash !== h) {
        try { history.replaceState(history.state, '', h); } catch (e) { /* egal */ }
        stapel[stapel.length - 1] = h; stapelMerken(); aktuellerHash = h; ansicht.vers = vonVers;
      }
    }
    weg.push(Object.assign({ i: histPos, label }, extra || {}));
    wegMerken();
    blattGepusht = false;
    geh(ziel);
  }
  // nach jeder Navigation: Stationen, hinter die man zurückgegangen ist, fallen weg
  function wegPruefen() {
    let zurueckAuf = null;
    while (weg.length && weg[weg.length - 1].i >= histPos) { const e = weg.pop(); if (e.i === histPos) zurueckAuf = e; }
    wegMerken();
    wegZeigen();
    return zurueckAuf;
  }
  function wegZeigen() {
    const top = weg[weg.length - 1];
    const an = !!top && histPos === top.i + 1;
    rueckEl.hidden = !an;
    document.body.classList.toggle('mit-weg', an);     // Platz unten, damit die Leiste nichts verdeckt
    if (!an) return;
    const frueher = weg.slice(0, -1).slice(-3);
    $('#rueck-knopf span').textContent = T('Zurück zu ', 'رجوع إلى ') + (/^\d+:\d+/.test(top.label) ? refZeigen(top.label) : top.label);
    $('#weg-kruemel').innerHTML = (weg.length > 4 ? '<span class="weg-mehr">…</span>' : '') + frueher.map((e) => `<button type="button" data-act="weg-k" data-i="${e.i}" aria-label="${T('Zurück bis ', 'رجوع حتى ')}${esc(e.label)}"><bdi dir="ltr">${esc(refZeigen(e.label))}</bdi></button>`).join('<i aria-hidden="true">›</i>');
    $('#weg-kruemel').hidden = !frueher.length;
  }
  function wegZurueck(i) {
    const top = weg[weg.length - 1];
    if (!top) return;
    const ziel = i == null ? top.i : i;
    if (ziel < histPos) history.go(ziel - histPos);
  }
  // Wischen zur Seite = zurück auf dem Weg (im Browser bleibt der Bildschirmrand frei für dessen eigene Geste)
  const alsApp = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const wischEl = $('#wisch-pfeil');
  let wisch = null;
  document.addEventListener('touchstart', (e) => {
    wisch = null;
    if (rueckEl.hidden || e.touches.length !== 1 || !blatt.hidden) return;
    const t = e.touches[0];
    if (!alsApp && (t.clientX < 28 || t.clientX > window.innerWidth - 28)) return;
    if (e.target.closest && e.target.closest('.chips.zeile, .tabelle-huelle, input, textarea, .reiter')) return;
    wisch = { x: t.clientX, y: t.clientY, an: false, dx: 0 };
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!wisch) return;
    const t = e.touches[0];
    const dx = (t.clientX - wisch.x) * (einst.arUI ? -1 : 1);
    const dy = t.clientY - wisch.y;
    if (!wisch.an) {
      if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { wisch = null; return; }
      if (dx > 16 && dx > Math.abs(dy) * 1.6) wisch.an = true; else return;
    }
    wisch.dx = dx;
    const p = Math.max(0, Math.min(1, dx / 110));
    wischEl.style.opacity = String(p);
    wischEl.style.transform = `translateX(${(einst.arUI ? -1 : 1) * (p * 64 - 56)}px) scale(${0.7 + p * 0.3})`;
    wischEl.classList.toggle('bereit', p >= 1);
  }, { passive: true });
  const wischEnde = () => {
    if (wisch && wisch.an && wisch.dx >= 110) wegZurueck();
    wisch = null;
    wischEl.style.opacity = '0'; wischEl.style.transform = ''; wischEl.classList.remove('bereit');
  };
  document.addEventListener('touchend', wischEnde, { passive: true });
  document.addEventListener('touchcancel', wischEnde, { passive: true });

  // ------------------------------------------------------------ Klicks (ein Verteiler für alles)
  document.addEventListener('click', async (e) => {
    const vref = e.target.closest('a.vref');
    if (vref && blatt.contains(vref) && (blattArt === 'notiz' || blattArt === 'netz') && SD) {
      e.preventDefault();
      if (blattArt === 'notiz') {
        const n = SD.notizen[SD.nachId[blattInhalt.dataset.id]];
        wegSprung(vref.getAttribute('href'), refHuebsch(n.ref).split(',')[0]);
      } else {
        const a = +blattInhalt.dataset.a;
        wegSprung(vref.getAttribute('href'), `${SD.nr}:${a}`, a, { blatt: 'netz', s: SD.nr, a });
      }
      return;
    }
    // Sprünge aus Dossier, Suche, Thesen, Filter, Index und Überschneidungen: „Zurück zu …“ führt genau an diese Stelle
    const sprungLink = e.target.closest('a[href^="#/s/"], a[href^="#/t/"]');
    if (sprungLink && main.contains(sprungLink) && WEG_VON[ansicht.typ] && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      const ziel = sprungLink.getAttribute('href');
      const imSelben = ansicht.typ === 'thema' && THEMA && ziel.startsWith(`#/t/${THEMA.key}/`);
      if (!imSelben && ziel !== location.hash) {
        e.preventDefault();
        if (ansicht.typ === 'thema') dossierOrt();
        wegSprung(ziel, WEG_VON[ansicht.typ](sprungLink));
        return;
      }
    }
    const el = e.target.closest('[data-act]');
    if (!el) {
      const a = e.target.closest('.leiste a');
      if (a && a.getAttribute('href') === location.hash) { scrollMerk.delete(location.hash); window.scrollTo(0, 0); }
      return;
    }
    const act = el.dataset.act;
    if (act === 'notiz') {
      const n = SD.notizen[+el.dataset.n];
      blattGepusht = true;
      geh(`#/s/${SD.nr}/${refTeile(n.ref)[1]}/${n.id}`, { ohneScroll: true });
    } else if (act === 'notiz-wechsel') {
      const n = SD.notizen[+el.dataset.n];
      const ziel = `#/s/${SD.nr}/${refTeile(n.ref)[1]}/${n.id}`;
      if (blattArt === 'liste') { blattGepusht = true; geh(ziel, { ohneScroll: true }); setTimeout(() => springe(refTeile(n.ref)[1], false), 0); } else geh(ziel, { ersetzen: true, ohneScroll: true });
    } else if (act === 'zu') blattSchliessenNutzer();
    else if (act === 'zumvers') { const a = +el.dataset.a; blattSchliessenNutzer(); setTimeout(() => springe(a, true), 40); }
    else if (act === 'qv') {
      const [s, a] = refTeile(el.dataset.ref);
      const n = SD && SD.notizen[SD.nachId[blattInhalt.dataset.id]];
      wegSprung(`#/s/${s}/${a}`, n ? refHuebsch(n.ref).split(',')[0] : 'Notiz');
    } else if (act === 'vers') {
      const a = +el.closest('.v').dataset.a;
      const link = `${APP_URL}#${SD.nr}:${a}`;     // kurzer Teilen-Link, öffnet #/s/2/255
      const arT = einst.uth && SD.u ? SD.u.v[a - 1] : SD.v[a - 1][0];
      const ok = await kopiere(einst.arUI ? `${arT}\n(${arName(SD.nr)} ${arabZahl(a)} – ${SD.nr}:${a})\n${link}`
        : `Koran ${SD.nr}:${a} (eigene Übersetzung): ${SD.v[a - 1][1]}\n${link}`);
      toast(ok ? T(`Vers ${SD.nr}:${a} kopiert – mit Link`, `نُسخت الآية ${arabZahl(SD.nr)}:${arabZahl(a)} مع الرابط`) : T('Kopieren nicht möglich', 'تعذّر النسخ'));
    } else if (act === 'sprache') {
      einst.arUI = !einst.arUI;
      // Wer zum ersten Mal auf Arabisch umstellt, bekommt gleich die Mushaf-Schrift (später frei umschaltbar)
      if (einst.arUI && !einst.uthGesetzt) einst.uth = true;
      einst.uthGesetzt = true;
      Sp.set('einst', einst);
      await spracheWechsel();
      toast(T('Bedienung auf Deutsch', 'الواجهة الآن بالعربية – الترجمة والتعليقات بالألمانية'));
    } else if (act === 'sprungblatt') sprungBlatt();
    else if (act === 'legende') legendeBlatt(el.dataset.f || '');
    else if (act === 'netz') netzBlatt(+el.dataset.a, el.dataset.f || '');
    else if (act === 'netz-sprung') {
      if (!SD) return;
      const von = +(el.dataset.von || 0);
      const ziel = el.dataset.h || `#/s/${refTeile(el.dataset.z)[0]}/${refTeile(el.dataset.z)[1]}`;
      wegSprung(ziel, `${SD.nr}:${von}`, von, el.dataset.blatt ? { blatt: 'netz', s: SD.nr, a: von } : null);
    } else if (act === 'weg-k') wegZurueck(+el.dataset.i);
    else if (act === 'sprung-tipp') { const ein = $('#sprung-ein'); if (ein) { ein.value = el.dataset.q; ein.dispatchEvent(new Event('input')); $('#sprung-form').requestSubmit ? $('#sprung-form').requestSubmit() : $('#sprung-form').dispatchEvent(new Event('submit', { cancelable: true })); } }
    else if (act === 'reiter') reiterZeigen(el.dataset.r);
    else if (act === 'fahne') fahneUmschalten(`${SD.nr}:${el.closest('.v').dataset.a}`);
    else if (act === 'fahne-blatt') { fahneUmschalten(el.dataset.ref); el.lastChild.textContent = FAHNEN[el.dataset.ref] ? 'Fähnchen entfernen' : 'Fähnchen setzen'; }
    else if (act === 'fahne-weg') { delete FAHNEN[el.dataset.ref]; Sp.set('fahnen', FAHNEN); zeigeFahnen(); toast('Fähnchen entfernt'); }
    else if (act === 'fsort') { Sp.set('fahnen-sort', el.dataset.s); zeigeFahnen(); }
    else if (act === 'fkopie') {
      const refs = Object.keys(FAHNEN).sort((x, y) => { const [a, b] = refTeile(x); const [c, d] = refTeile(y); return a - c || b - d; });
      const ok = await kopiere('Meine Fähnchen (Koran im Faktencheck)\n' + refs.map((r) => `${r}: ${FAHNEN[r].de || ''}\n${APP_URL}#/s/${r.replace(':', '/')}`).join('\n'));
      toast(ok ? `${refs.length} Fähnchen kopiert` : 'Kopieren nicht möglich');
    } else if (act === 'kopie') {
      const n = SD.notizen[SD.nachId[el.dataset.id]];
      const ok = await kopiere(notizKarteText(n));
      toast(ok ? 'Karte kopiert – mit Vers und Quellen' : 'Kopieren nicht möglich');
    } else if (act === 'alle') alleNotizenBlatt(el.dataset.k || '');
    else if (act === 'einst') einstBlatt();
    else if (act === 'en') {
      einst.en = !einst.en; Sp.set('einst', einst);
      el.setAttribute('aria-pressed', String(einst.en));
      neuZeichnenAmOrt();
      toast(einst.en ? 'Englisch (Pickthall 1930) eingeblendet' : 'Englisch ausgeblendet');
    }
    else if (act === 'ort') { ortFilter = el.dataset.o; $$('[data-act="ort"]').forEach((b) => b.classList.toggle('an', b === el)); ortAnwenden(); }
    else if (act === 'fstatus') { filterStatus = el.dataset.s; const y = window.scrollY; await zeigeFilter(token, ansicht.k); window.scrollTo(0, Math.min(y, 120)); }
    else if (act === 'tfilter') { thesenFilter = el.dataset.s; const y = window.scrollY; await zeigeThesen(token); window.scrollTo(0, y); }
    else if (act === 'sprung') { if (ansicht.typ === 'thema' && THEMA) geh(`#/t/${THEMA.key}/${el.dataset.id}`); else sprungZu(el.dataset.id); }
    else if (act === 'inhalt') inhaltBlatt();
    else if (act === 'inhalt-sprung') {
      e.preventDefault();
      blattZu();
      if (THEMA) geh(`#/t/${THEMA.key}${el.dataset.id ? '/' + el.dataset.id : ''}`);
    }
    else if (act === 'qfilter') { querFilter = el.dataset.u; const y = window.scrollY; await zeigeQuer(token); window.scrollTo(0, Math.min(y, 160)); }
    else if (act === 'abc') { const z = document.getElementById('abc-' + el.dataset.b); if (z) window.scrollTo(0, z.getBoundingClientRect().top + window.scrollY - kopf.offsetHeight - ($('.abc-leiste') ? $('.abc-leiste').offsetHeight : 0) - 8); }
    else if (act === 'tipp') {
      const ein = $('#such-ein'); const q = el.dataset.q; ein.value = q; suchMehr = 100;
      const r = direktRef(q);
      if (r) geh(r.hash);
      else if (ORT_RX.test(q) && /[؀-ۿ]/.test(q)) {
        try { await ortBereit(); const z = deuteZiel(q); if (z.hash) { geh(z.hash); return; } } catch (f) { /* normale Suche */ }
        sucheAusfuehren(q);
      } else sucheAusfuehren(q);
    }
    else if (act === 'mehr') { suchMehr += 100; const y = window.scrollY; await sucheAusfuehren(suchText); window.scrollTo(0, y); }
    else if (act === 'neu') { cache.clear(); route(); }
  });
  blattInhalt.addEventListener('click', (e) => {
    const g = e.target.closest('[data-gr]');
    if (!g) return;
    einst.gr = +g.dataset.gr;
    Sp.set('einst', einst);
    document.documentElement.style.setProperty('--gr', einst.gr);
    $$('[data-gr]', blattInhalt).forEach((b) => b.classList.toggle('an', b === g));
  });

  // ------------------------------------------------------------ Start
  if (einst.arUI) uiSprache();
  window.addEventListener('hashchange', route);
  route();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      let hatte = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hatte) { hatte = true; return; }
        toast('Neue Fassung ist da', 'Neu laden', () => location.reload());
      });
      navigator.serviceWorker.register('sw.js').catch(() => { /* ohne Offline-Modus weiter */ });
    });
  }
})();
