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
          <p>Zu jeder Verknüpfung stehen der Satz, aus dem sie stammt, und die Notiz mit ihrem Status. Die Einordnung richtet sich nach Stichwörtern im Satz und kann danebenliegen – im Zweifel gilt die Notiz; dort stehen auch die Gegenpositionen.</p>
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

