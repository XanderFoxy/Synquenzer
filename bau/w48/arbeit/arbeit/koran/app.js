/* Koran im Faktencheck – App (ohne Bibliotheken).
   Start lädt nur daten/index.json; Suren, Themen, Filter, Thesen und Suchindex erst, wenn man sie öffnet.
   Im Mittelpunkt steht der Koran: Geprüfte Thesen (gekennzeichnet „These Xander“) stehen am Ende einer Notiz in einem
   kleinen Kasten und gesammelt unter Themen → „Fragen und Thesen im Faktencheck“ (#/themen/thesen). */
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
    const teile = terme.filter((w) => w.length > 1).map((w) => w.split('').map((c) => VAR[c] ? `[${VAR[c]}]` : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[ʿʾ\'’]?'));
    return teile.length ? new RegExp('(' + teile.join('|') + ')', 'giu') : null;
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

  // „Zurück zu 2:256“ nach einem Sprung aus der Notiz-Karte
  let rueckZiel = null;
  const rueckEl = $('#rueck');
  $('#rueck-knopf').addEventListener('click', () => { if (rueckZiel) history.back(); });
  function rueckZeigen() {
    const h = location.hash;
    if (rueckZiel && h === rueckZiel.nach) {
      rueckEl.querySelector('span').textContent = 'Zurück zu ' + rueckZiel.label;
      rueckEl.hidden = false;
    } else {
      if (rueckZiel && h !== rueckZiel.nach) rueckZiel = null;
      rueckEl.hidden = true;
    }
  }

  // ------------------------------------------------------------ Kopf, Leiste
  function kopfSetzen(titel, tab, unterseite, ortZeile) {
    const h1 = $('#seitentitel');
    kopfOrtA = 0;
    if (ortZeile) {   // Sure im Mushaf-/Arabisch-Modus: zweite Zeile mit Ort (Āya · Juzʾ · Ḥizb · Seite), Tipp öffnet „Springen zu“
      h1.innerHTML = `<button type="button" class="kopf-ort-knopf" data-act="sprungblatt" aria-label="${T('Springen zu …', 'انتقل إلى …')}"><span class="kt">${esc(titel)}</span><small id="kopf-ort"></small></button>`;
    } else h1.textContent = titel || '';
    kopf.classList.toggle('unterseite', !!unterseite);
    $('#zurueck').hidden = !unterseite;
    document.title = titel ? titel + ' – Koran im Faktencheck' : 'Koran im Faktencheck';
    $$('.leiste a').forEach((a) => a.classList.toggle('an', a.dataset.tab === tab));
    $('#knopf-suche').classList.toggle('an', tab === 'suche');
  }
  // Ortszeile im Kopf: folgt dem obersten sichtbaren Vers
  let kopfOrtA = 0;
  function kopfOrt(a) {
    const el = $('#kopf-ort');
    if (!el || !ORT || !SD || !a || a === kopfOrtA) return;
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
  }
  const scrollMerk = new Map();
  let aktuellerHash = '';
  function seite(html, cls = '') {
    // Arabische Bedienung: Themen, Filter und Thesen gibt es nur auf Deutsch – das steht oben, ehrlich und kurz
    const nurDe = einst.arUI && ['themen', 'thema', 'filter', 'thesen'].includes(ansicht.typ)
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
    rueckZeigen();
    const [a, b, c, d] = teile;
    if (a !== 's' || ansicht.typ !== 'sure' || +b !== ansicht.nr) blattZu(true);
    try {
      if (!a) await zeigeStart(t);
      else if (a === 's') await zeigeSure(t, +b, c ? parseInt(c, 10) : 0, d || '', ohneScroll);
      else if (a === 'themen' && b === 'thesen') await zeigeThesen(t);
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
      const y = istZurueck ? scrollMerk.get(h) : 0;
      window.scrollTo(0, y || 0);
    }
    aktuellerHash = h;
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
          ${T('<a class="knopf" href="#/filter">Stellen nach Thema</a>', '<button type="button" class="knopf" data-act="sprungblatt">انتقل إلى آية أو جزء أو صفحة</button>')}
        </div>
      </section>
      ${weiter}
      <a class="suchfeld-falsch" href="#/suche"${RTL()}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>${T('Suchen: Wort, Sure oder „4:34“', 'انتقال: ٢:٢٥٥ · البقرة ٢٥٥ · جزء عم · صفحة ٤٢')}</a>
      ${reiter}
      <div id="reiter-inhalt">${startReiter === 'suren' || !ortZeigen() ? surenListeHTML() : '<div class="lade"><div class="lade-zeile breit"></div><div class="lade-zeile"></div></div>'}</div>`);
    if (startReiter !== 'suren' && ortZeigen()) reiterZeigen(startReiter);
    else ortAnwenden();
  }
  let startReiter = 'suren';
  function surenListeHTML() {
    return `<div class="ort-filter" role="group" aria-label="${T('Nach Ort filtern', 'تصفية حسب مكان النزول')}"${RTL()}>
        <button type="button" class="chip ${ortFilter === 'alle' ? 'an' : ''}" data-act="ort" data-o="alle">${T('Alle 114', 'الكل ١١٤')}</button>
        <button type="button" class="chip ${ortFilter === 'mk' ? 'an' : ''}" data-act="ort" data-o="mk"><i style="background:var(--mk)"></i>${T('Mekka', 'مكية')}</button>
        <button type="button" class="chip ${ortFilter === 'md' ? 'an' : ''}" data-act="ort" data-o="md"><i style="background:var(--md)"></i>${T('Medina', 'مدنية')}</button>
        <span class="legende">${T('Balken = Notizen nach Kategorie', 'الشريط = التعليقات حسب الفئة')}</span>
      </div>
      <ul class="suren" id="surenliste">${IDX.suren.map((s) => sureZeile(s)).join('')}</ul>`;
  }
  function sureZeile(s) {
    const ges = Object.values(s.k).reduce((x, y) => x + y, 0) || 1;
    const bar = KATLISTE.filter((k) => s.k[k.k]).map((k) => `<i class="k-${k.k}" style="flex:${s.k[k.k]}"></i>`).join('');
    if (einst.arUI) {
      return `<li class="sure-zeile o-${s.o}" data-o="${s.o}" dir="rtl" lang="ar"><a href="#/s/${s.nr}">
      <span class="nr">${arabZahl(s.nr)}</span>
      <span class="sure-name"><b>سورة ${esc(arName(s.nr))}</b><small>آياتها ${arabZahl(s.v)} · ${ortAr(s)}</small></span>
      <span class="sure-de" lang="de">${esc(s.de)}</span>
      <span class="sure-meta"><span>تعليقات: ${arabZahl(s.z)}</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>
    </a></li>`;
    }
    return `<li class="sure-zeile o-${s.o}" data-o="${s.o}"><a href="#/s/${s.nr}">
      <span class="nr">${s.nr}</span>
      <span class="sure-name"><b>${esc(s.de)}</b><small>${esc(s.name)} · ${ortDe(s)}</small></span>
      <span class="sure-ar" lang="ar">${esc(s.ar.replace(/^سُ?و?ْ?رَ?ةُ?\s*/, ''))}</span>
      <span class="sure-meta"><span>${s.v} Verse · ${s.z} Notizen</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>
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
      kopfSetzen(titel, 'lesen', true, ortZeigen() && !!ORT);
      if (vers && !ohneScroll && vers !== ansicht.vers) springe(vers, !nid);
      if (!ohneScroll) ansicht.vers = vers;
      kopfOrt(obersterVers() || vers || 1);
      if (nid) notizOeffnen(nid); else if (blattArt === 'notiz') blattZu();
      return;
    }
    kopfSetzen(titel, 'lesen', true);
    ansicht = { typ: 'sure', nr, vers };
    ladeAnzeige();
    const [d, u] = await Promise.all([lade('s/' + pad3(nr) + '.json'), arabVorbereiten(nr)]);
    if (t !== token) return;
    SD = d;
    SD.u = u;
    SD.nachId = {};
    d.notizen.forEach((n, i) => { SD.nachId[n.id] = i; });
    if (einst.uth && !u) toast(T('Mushaf-Text gerade nicht erreichbar – einfache Schrift', 'تعذّر تحميل الرسم العثماني – يظهر الخط الإملائي'));
    kopfSetzen(T(`${nr} · ${S.de}`, `سورة ${arName(nr)}`), 'lesen', true, ortZeigen() && !!ORT);
    sureAufbauen(vers);
    if (vers) springe(vers, !nid);
    else window.scrollTo(0, 0);
    kopfOrt(vers || 1);
    if (nid) notizOeffnen(nid);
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
    const farbeVon = (i) => { const n = d.notizen[i]; return n && n.kat && n.kat[0] ? `--kb:var(--k-${n.kat[0]})` : ''; };
    if (ank.length) { cls += ' ank'; st = farbeVon(ank[0]); } else if (ber != null) { cls += ' inb'; st = farbeVon(ber); }
    const ref = `${d.nr}:${a}`;
    const fl = !!FAHNEN[ref];
    const kats = [];
    ank.forEach((i) => (d.notizen[i].kat || []).forEach((k) => { if (!kats.includes(k)) kats.push(k); }));
    const chips = ank.map((i) => {
      const n = d.notizen[i];
      return `<button type="button" class="nc" data-act="notiz" data-n="${i}" style="${farbeVon(i)}">
        <span class="dots">${(n.kat || []).slice(0, 5).map(dot).join('')}</span><span class="nct">${esc(n.titel)}</span>${statusHTML(n.status)}<span class="pfeil"></span></button>`;
    }).join('');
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
    </article>`;
  }
  const FAHNE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4"/><path d="M6 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0z"/></svg>';
  function versOffset() {
    const uk = $('.unterkopf');
    const klebt = uk && getComputedStyle(uk).position === 'sticky';
    return kopf.offsetHeight + (klebt ? uk.offsetHeight : 0) + 6;
  }
  function springe(a, blitz) {
    let el = document.getElementById('v' + a);
    if (!el && SD) { // noch nicht angehängt: bis dahin sofort einfügen
      const box = $('#verse');
      const da = box ? box.children.length : 0;
      if (box && a > da) box.insertAdjacentHTML('beforeend', verseHTML(da + 1, Math.min(SD.n, a + 14)));
      el = document.getElementById('v' + a);
    }
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - versOffset();
    window.scrollTo(0, Math.max(0, y));
    if (blitz) { el.classList.remove('ziel'); void el.offsetWidth; el.classList.add('ziel'); }
    Sp.set('zuletzt', { s: SD.nr, a });
    kopfOrtA = 0; kopfOrt(a);
  }
  // Ortszeile beim Scrollen nachführen (gedrosselt, nur im Mushaf-/Arabisch-Modus)
  let ortT = 0;
  window.addEventListener('scroll', () => {
    if (ortT || ansicht.typ !== 'sure' || !SD || !ORT || !ortZeigen()) return;
    ortT = setTimeout(() => { ortT = 0; if (ansicht.typ === 'sure') kopfOrt(obersterVers()); }, 140);
  }, { passive: true });
  // Leseposition merken (für „Weiterlesen“)
  let merkT = 0;
  window.addEventListener('scroll', () => {
    if (ansicht.typ !== 'sure' || !SD) return;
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
      kopfSetzen(T(`${SD.nr} · ${SUREN[SD.nr].de}`, `سورة ${arName(SD.nr)}`), 'lesen', true, ortZeigen() && !!ORT);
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
      <h3 id="blatt-titel">${esc(n.titel)}</h3>
      ${(n.kat || []).length ? `<div class="katz">${n.kat.map((k) => `<span>${dot(k)}${esc(KAT[k] ? KAT[k].n : k)}</span>`).join('')}</div>` : ''}
      ${versTxt ? `<blockquote class="verszitat"><small>Vers ${s}:${a} · eigene Übersetzung</small>${esc(versTxt)}</blockquote>` : ''}
      <div class="prosa">${absaetze(n.text)}</div>
      ${n.psy ? `<section class="feld psy"><h4>${IK.psy}Psychologie der Sprache</h4><div class="prosa">${absaetze(n.psy)}</div></section>` : ''}
      ${n.wiss ? `<section class="feld wiss"><h4>${IK.wiss}Wissenschaft</h4><div class="prosa">${absaetze(n.wiss)}</div></section>` : ''}
      ${n.vgl ? `<section class="feld vgl"><h4>${IK.vgl}Vergleich: Bibel, Talmud, vorislamisch</h4><div class="prosa">${absaetze(n.vgl)}</div></section>` : ''}
      ${n.frage ? `<section class="feld frage"><h4>${IK.frage}Zum Nachdenken</h4><div class="prosa"><p>${inline(n.frage)}</p></div></section>` : ''}
      ${theseKasten(n.th)}
      ${(n.qv || []).length ? `<h2 class="abschnitt-titel">Querverweise</h2><div class="qv">${n.qv.map((q) => `<button type="button" class="chip" data-act="qv" data-ref="${esc(q)}">${esc(refHuebsch(q))}</button>`).join('')}</div>` : ''}
      ${(n.quellen || []).length ? `<h2 class="abschnitt-titel">Quellen</h2><ul class="quellen">${n.quellen.map((q) => `<li>${q.u ? `<a href="${esc(q.u)}" target="_blank" rel="noopener noreferrer">${esc(q.t)}</a>` : esc(q.t)}</li>`).join('')}</ul>` : ''}
      <div class="aktionen">
        <button type="button" class="knopf" data-act="kopie" data-id="${esc(n.id)}">${IK.kopie}Karte kopieren</button>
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
    return `<li><button type="button" class="nc" data-act="notiz-wechsel" data-n="${j}" style="${n.kat && n.kat[0] ? `--kb:var(--k-${n.kat[0]})` : ''}">
      <span class="dots">${(n.kat || []).slice(0, 5).map(dot).join('')}</span><span class="nct"><small style="color:var(--ink3);font-weight:700">${esc(refHuebsch(n.ref))}</small> ${esc(n.titel)}</span>${statusHTML(n.status)}<span class="pfeil"></span></button></li>`;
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
        kopfSetzen(T(`${SD.nr} · ${SUREN[SD.nr].de}`, `سورة ${arName(SD.nr)}`), 'lesen', true, ortZeigen() && !!ORT);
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
    const karte = (x) => `<a class="thema-karte ${x.art}" href="#/t/${esc(x.key)}"><b>${esc(x.titel)}</b><p>${esc(x.kurz)}</p>
      <span class="mini"><span>${x.z.abschnitte} Abschnitte</span>${x.z.tabellen ? `<span>${x.z.tabellen} Tabellen</span>` : ''}${x.z.korrekturen ? `<span>${x.z.korrekturen} Korrekturen</span>` : ''}${x.z.thesen ? `<span>${x.z.thesen} Thesen</span>` : ''}</span></a>`;
    const dos = liste.filter((x) => x.art === 'dossier'); const sam = liste.filter((x) => x.art !== 'dossier');
    const zt = IDX.zahlen || {};
    seite(`
      <div class="seiten-kopf"><h2>Themen</h2><p>${dos.length} Dossiers zu den großen Fragen – mit Tabellen, Korrekturen verbreiteter Irrtümer und geprüften Thesen. Versangaben sind antippbar.</p></div>
      <div class="thema-karten" style="margin-top:14px">${dos.map(karte).join('')}</div>
      ${sam.length ? `<h2 class="abschnitt-titel">Aus der ersten Recherche</h2><div class="thema-karten">${sam.map(karte).join('')}</div>` : ''}
      <h2 class="abschnitt-titel">Fragen und Thesen im Faktencheck</h2>
      <div class="thema-karten"><a class="thema-karte thesen-karte" href="#/themen/thesen">
        <span class="tk-kopf">${IK.these}<b>Alle geprüften Thesen</b></span>
        <p>Thesen des Initiators („These Xander“) – nicht übernommen, sondern geprüft: mit Ampel und Begründung.</p>
        <span class="mini"><span>${zt.thesen || 0} aus den Themen</span>${zt.thesen_vers ? `<span>${zt.thesen_vers} an Versen</span>` : ''}${zt.thesen_alt ? `<span>${zt.thesen_alt} aus der ersten Recherche</span>` : ''}</span></a></div>`);
  }
  async function zeigeThema(t, key, abschnitt) {
    kopfSetzen('Thema', 'themen', true);
    ansicht = { typ: 'thema', key };
    ladeAnzeige();
    const d = await lade('themen/' + encodeURIComponent(key) + '.json');
    if (t !== token) return;
    kopfSetzen(d.titel.split(/[–:]/)[0].trim(), 'themen', true);
    const verseChips = (vs) => vs.length ? `<div class="verse-chips">${vs.map((v) => `<a class="chip" href="#/s/${v.split(':')[0]}/${parseInt(v.split(':')[1], 10)}">${esc(refHuebsch(v))}</a>`).join('')}</div>` : '';
    const quellen = (qs) => qs && qs.length ? `<details class="q"><summary>Quellen (${qs.length})</summary><ul class="quellen">${qs.map((q) => `<li>${q.u ? `<a href="${esc(q.u)}" target="_blank" rel="noopener noreferrer">${esc(q.t)}</a>` : esc(q.t)}</li>`).join('')}</ul></details>` : '';
    const abs = d.abschnitte.map((a, i) => `<section class="block" id="ab${i}">
        <h3>${esc(a.titel)}</h3>
        <div class="meta">${statusHTML(a.status)}</div>
        ${verseChips(a.verse)}
        <div class="prosa">${absaetze(a.text)}</div>
        ${a.einwand ? `<div class="diskussion"><div class="einwand"><b>Einwand</b>${inline(a.einwand)}</div>${a.antwort ? `<div class="antwort"><b>Antwort</b>${inline(a.antwort)}</div>` : ''}</div>` : ''}
        ${a.frage ? `<section class="feld frage"><h4>${IK.frage}Zum Nachdenken</h4><div class="prosa"><p>${inline(a.frage)}</p></div></section>` : ''}
        ${quellen(a.quellen)}
      </section>`).join('');
    const tabs = d.tabellen.map((tb, i) => `<section class="block" id="tab${i}"><h3>${esc(tb.titel)}</h3><div class="tabelle-huelle"><table class="tab">
        <thead><tr>${tb.spalten.map((s) => `<th>${esc(s)}</th>`).join('')}</tr></thead>
        <tbody>${tb.zeilen.map((z) => `<tr>${z.map((c, j) => `<td data-l="${esc(tb.spalten[j])}">${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('');
    const X = '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>';
    const H = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const kor = d.korrekturen.map((k) => `<div class="korrektur">
        ${k.behauptung ? `<div class="falsch"><span class="ikon">${X}</span><span>${inline(k.behauptung)}</span></div>` : ''}
        <div class="richtig"><span class="ikon">${H}</span><span><b>Richtig ist:</b>${inline(k.richtig)}</span></div></div>`).join('');
    const th = d.thesen.map((x) => `<div class="these-karte klein ac-${ampelKl(x.status)}"><q>${esc(x.these)}</q>${ampelHTML(x.status)}${x.bewertung ? `<p>${inline(x.bewertung)}</p>` : '<p>Im Thema behandelt; ohne eigenes Kurzurteil.</p>'}</div>`).join('');
    const disk = (d.diskussion || []).map((x) => `<section class="block diskussion"><h3>${esc(x.titel)}</h3>
        ${x.frage ? `<p style="margin:0 0 6px;color:var(--ink2)"><b>Frage:</b> ${inline(x.frage)}</p>` : ''}
        <div class="einwand"><b>Einwand</b>${inline(x.einwand)}</div><div class="antwort"><b>Antwort</b>${inline(x.antwort)}</div>${quellen(x.quellen)}</section>`).join('');
    const toc = [['abschnitte', 'Abschnitte', d.abschnitte.length], ['tabellen', 'Tabellen', d.tabellen.length], ['korrekturen', 'Korrekturen', d.korrekturen.length], ['diskussion', 'Für Diskussionen', (d.diskussion || []).length], ['thesen', 'Geprüfte Thesen', d.thesen.length]]
      .filter((x) => x[2]).map(([id, l, z]) => `<button type="button" class="chip" data-act="sprung" data-id="sek-${id}">${l} ${z}</button>`).join('');
    seite(`
      <header class="thema-kopf"><div class="art">${d.art === 'dossier' ? 'Dossier' : 'Aus der ersten Recherche'}</div><h2>${esc(d.titel)}</h2><p class="lead">${inline(d.kurz)}</p></header>
      <div class="chips zeile inhalt-chips">${toc}</div>
      <div id="sek-abschnitte">${abs}</div>
      ${tabs ? `<h2 class="abschnitt-titel" id="sek-tabellen">Tabellen</h2>${tabs}` : ''}
      ${kor ? `<h2 class="abschnitt-titel" id="sek-korrekturen">Korrekturen: Das stimmt so nicht – richtig ist …</h2>${kor}` : ''}
      ${disk ? `<h2 class="abschnitt-titel" id="sek-diskussion">Für Diskussionen: Einwand und Antwort</h2>${disk}` : ''}
      ${th ? `<h2 class="abschnitt-titel these-titel" id="sek-thesen">Geprüfte Thesen<span class="these-marke">These Xander</span></h2>${th}` : ''}
      <p style="margin-top:22px"><a class="knopf" href="#/themen">Alle Themen</a></p>`);
    if (abschnitt && document.getElementById(abschnitt)) setTimeout(() => sprungZu(abschnitt), 30);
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
      html += `<li><a class="eintrag" href="#/s/${s}/${a}/${id}"><span class="ref">${esc(refHuebsch(n[0]))}</span><span class="mitte"><b>${esc(n[1])}</b></span>${statusHTML(n[2])}</a></li>`;
    });
    if (letzte) html += '</ul>';
    seite(`<div class="seiten-kopf"><h2>${dot(k)} ${esc(KAT[k].n)}</h2><p>${esc(KAT[k].t)} · ${ids.length} Stellen</p></div>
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

  // ------------------------------------------------------------ Suche
  let SUCHE = null;
  let suchText = '';
  let suchMehr = 100;
  async function ladeSuche() {
    if (SUCHE) return SUCHE;
    const d = await lade('suche-de.json');
    const vn = [];
    d.v.forEach((arr, i) => arr.forEach((t, j) => vn.push([i + 1, j + 1, norm(t), t])));
    const nn = d.n.map((x) => [x, norm(x[2] + ' ' + x[3])]);
    SUCHE = { vn, nn };
    return SUCHE;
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
    else ladeSuche().catch(() => {});      // Index schon holen, während getippt wird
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
        ${['4:34', '2:256', '9:5', 'Sure 18', 'Embryo', 'kein Zwang', 'Schwein', 'Mose', 'Paradies'].map((x) => `<button type="button" class="chip" data-act="tipp" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>
        <p class="such-info">Die Suche durchsucht die deutsche Übersetzung, die Titel und Anfänge aller Notizen und die Surennamen. Eine Versangabe wie „4:34“ springt direkt hin – auch „Juzʾ 30“, „Seite 42“ (Medina-Mushaf) oder arabisch „البقرة ٢٥٥“.</p></div>`;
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
    if (sTreffer.length && !dr) html += `<h2 class="abschnitt-titel">Suren</h2><ul class="eintraege">${sTreffer.map((s) => `<li><a class="eintrag" href="#/s/${s.nr}"><span class="ref">${s.nr}</span><span class="mitte"><b>${markiere(s.de, rx)}</b><small>${markiere(s.name, rx)} · ${s.v} Verse</small></span></a></li>`).join('')}</ul>`;
    // Arabische Schrift: die Volltextsuche kennt nur den deutschen Text – den großen Index dafür gar nicht erst laden
    if (/[؀-ۿ]/.test(q) && !/[a-zäöüß]/i.test(q)) {
      box.innerHTML = html + (dr ? '' : `<div class="leer" dir="rtl" lang="ar"><p><b>لم يُعثر على موضع.</b><br>مثال: ٢:٢٥٥ أو البقرة ٢٥٥ أو جزء عم أو صفحة ٤٢. البحث بالكلمات يعمل حاليًا في النص الألماني فقط.</p></div>`);
      return;
    }
    box.innerHTML = html + (SUCHE ? '' : `<p class="such-info">${T('Suchindex wird geladen …', 'جارٍ تحميل فهرس البحث …')}</p>`);
    if (terme.join('').length < 2) return;
    let S;
    try { S = await ladeSuche(); } catch (e) { box.insertAdjacentHTML('beforeend', '<div class="hinweis fehler">Der Suchindex ließ sich nicht laden (offline?).</div>'); return; }
    if (suchText !== q || !$('#such-erg')) return;
    const nT = S.nn.filter(([, h]) => terme.every((w) => h.includes(w)));
    const vT = [];
    for (const v of S.vn) if (terme.every((w) => v[2].includes(w))) vT.push(v);
    if (nT.length) {
      html += `<h2 class="abschnitt-titel">Notizen (${nT.length})</h2><ul class="eintraege">${nT.slice(0, 40).map(([x]) => { const [s, a] = refTeile(x[1]); return `<li><a class="eintrag" href="#/s/${s}/${a}/${esc(x[0])}"><span class="ref">${esc(refHuebsch(x[1]))}</span><span class="mitte"><b>${markiere(x[2], rx)}</b><small>${markiere(auszug(x[3], rx, 150), rx)}</small></span></a></li>`; }).join('')}</ul>${nT.length > 40 ? `<p class="such-info">… und ${nT.length - 40} weitere – Suche genauer eingrenzen.</p>` : ''}`;
    }
    if (vT.length) {
      html += `<h2 class="abschnitt-titel">Verse (${vT.length})</h2><ul class="eintraege">${vT.slice(0, suchMehr).map((v) => `<li><a class="eintrag" href="#/s/${v[0]}/${v[1]}"><span class="ref">${v[0]}:${v[1]}</span><span class="mitte"><small style="color:var(--ink);font-size:14.5px">${markiere(auszug(v[3], rx, 220), rx)}</small></span></a></li>`).join('')}</ul>
        ${vT.length > suchMehr ? `<p style="text-align:center"><button type="button" class="knopf" data-act="mehr">Weitere ${Math.min(100, vT.length - suchMehr)} Verse zeigen</button></p>` : ''}`;
    }
    if (!dr && !sTreffer.length && !nT.length && !vT.length) html += '<div class="leer"><p><b>Nichts gefunden.</b><br>Andere Schreibweise versuchen – die Übersetzung schreibt z. B. „Allah“, „Mose“, „Abraham“.</p></div>';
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
        <li><b>Springen:</b> Suche und Sprungfeld verstehen „2:255“, „٢:٢٥٥“, „البقرة ٢٥٥“, „جزء عم“, „Juzʾ 30“, „صفحة ٤٢“ und „Seite 42“. Kurzer Link zum Teilen: <a href="#2:255">…/koran/#2:255</a>.</li>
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

  // ------------------------------------------------------------ Klicks (ein Verteiler für alles)
  document.addEventListener('click', async (e) => {
    const vref = e.target.closest('a.vref');
    if (vref && blatt.contains(vref) && blattArt === 'notiz' && SD) {
      e.preventDefault();
      const n = SD.notizen[SD.nachId[blattInhalt.dataset.id]];
      rueckZiel = { label: refHuebsch(n.ref).split(',')[0], nach: vref.getAttribute('href') };
      blattGepusht = false;
      geh(vref.getAttribute('href'));
      return;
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
      const ziel = `#/s/${s}/${a}`;
      rueckZiel = { label: n ? refHuebsch(n.ref).split(',')[0] : 'Notiz', nach: ziel };
      blattGepusht = false;
      geh(ziel);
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
    else if (act === 'sprung') sprungZu(el.dataset.id);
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
