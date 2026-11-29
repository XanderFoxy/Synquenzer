// Elektronik-Werkstatt – Übungen. Einstieg starte(); kleine Spiele hier, Labor (ueb-labor.js) und Multimeter (ueb-mm.js) werden erst bei Bedarf geladen.
import { icon, svg, symbol, bauteil, werkzeug, stecker, motiv, bild, widerstandG, RING } from './grafik.js';

export const de = (x, d = 2) => Number(x).toLocaleString('de-DE', { maximumFractionDigits: d });
const sig = (x, n = 3) => (x === 0 ? '0' : de(Number(x.toPrecision(n)), 6));
export function si(v, u, n = 3) {
  const a = Math.abs(v);
  if (!Number.isFinite(v)) return '–';
  if (a === 0) return '0 ' + u;
  for (const [f, p] of [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']]) if (a >= f * 0.9995) return sig(v / f, n) + ' ' + p + u;
  return sig(v / 1e-12, n) + ' p' + u;
}
export const zahlLesen = (t) => { const s = String(t).trim().replace(/\s/g, '').replace(',', '.'); return s === '' ? NaN : Number(s); };
export const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

// Kleine Aufgabenliste („Missionen“) mit Haken; meldet fertig, wenn alle erfüllt sind.
export function missionen(el, texte, ctx, schluss) {
  const box = h(`<ol class="liste missionen" style="list-style:none;padding:0;margin:12px 0 0">${texte.map((t, i) => `<li data-m="${i}" style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><span class="mk" style="width:24px;height:24px;flex:none;border-radius:50%;border:2px solid #ffffff44;display:grid;place-items:center"></span><span>${ctx.esc(t)}</span></li>`).join('')}</ol>`);
  el.append(box);
  const ok = new Set();
  return (i) => {
    if (ok.has(i)) return;
    ok.add(i);
    const li = box.querySelector(`[data-m="${i}"] .mk`);
    li.innerHTML = icon('haken', 'ic'); li.style.background = 'var(--ok)'; li.style.borderColor = 'var(--ok)'; li.style.color = '#062';
    li.querySelector('svg').style.cssText = 'width:16px;height:16px';
    ctx.piep(1500, 0.06);
    if (ok.size === texte.length) ctx.fertig(schluss);
  };
}

export async function starte(box, teil, ctx) {
  box.innerHTML = `<h3>${icon('hand')} ${ctx.esc(teil.titel || '')}</h3>${teil.aufgabe ? `<p class="aufgabe">${ctx.esc(teil.aufgabe)}</p>` : ''}<div class="ub-innen"></div>`;
  const el = box.querySelector('.ub-innen');
  try {
    if (teil.e === 'labor') { const m = await import('./ueb-labor.js'); return m.labor(el, teil, ctx); }
    if (teil.e === 'multimeter') { const m = await import('./ueb-mm.js'); return m.multimeter(el, teil, ctx); }
    const f = E[teil.e];
    if (!f) { el.innerHTML = '<p>Diese Übung gibt es noch nicht.</p>'; return; }
    f(el, teil, ctx);
  } catch (e) {
    console.warn(e);
    el.innerHTML = '<p>Die Übung konnte nicht gestartet werden. Bitte neu öffnen.</p>';
  }
}

// ---------- Karten: Bild + Frage + Auswahl ----------
function karten(el, t, ctx) {
  const K = t.karten;
  let i = 0, richtig = 0, serie = 0;
  const zeige = () => {
    const k = K[i];
    const reihe = k.optionen.length >= 3 && t.mischen !== false ? ctx.mischen(k.optionen.map((_, j) => j)) : k.optionen.map((_, j) => j);
    el.innerHTML = `<div class="fortschritt"><i style="transform:scaleX(${(i / K.length).toFixed(3)})"></i></div><p class="leise" style="margin:8px 0">Karte ${i + 1} von ${K.length}${serie > 1 ? ` · Serie ${serie}` : ''}</p>
      ${k.bild ? `<div class="karten-bild">${bild(k.bild)}${k.taschenlampe ? '<span class="tl-licht"></span>' : ''}</div>` : ''}
      ${k.taschenlampe ? `<button class="btn zweit klein" data-tl>${icon('lupe')} Taschenlampe an</button>` : ''}
      <p style="font-weight:650;font-size:1.05rem">${ctx.esc(k.text)}</p>
      <div class="wahl ${k.optionen.length <= 2 ? 'quer' : ''}">${reihe.map((j) => `<button data-j="${j}">${ctx.esc(k.optionen[j])}</button>`).join('')}</div><div class="kf"></div>`;
    if (k.taschenlampe) {
      const kb = el.querySelector('.karten-bild'), licht = kb.querySelector('.tl-licht'), bildG = kb.querySelector('.tl-bild');
      let an = false;
      const setz = (x, y) => { licht.style.transform = `translate(${x - 70}px, ${y - 70}px)`; };
      el.querySelector('[data-tl]').onclick = (e) => {
        an = !an; e.currentTarget.innerHTML = icon('lupe') + (an ? ' Taschenlampe aus' : ' Taschenlampe an');
        licht.style.opacity = an ? 1 : 0; if (bildG) bildG.setAttribute('opacity', an ? '0.55' : '0');
        const r = kb.getBoundingClientRect(); setz(r.width / 2, r.height / 2);
      };
      kb.addEventListener('pointermove', (e) => { if (!an) return; const r = kb.getBoundingClientRect(); setz(e.clientX - r.left, e.clientY - r.top); });
    }
    el.querySelectorAll('.wahl button').forEach((b) => b.onclick = () => {
      const j = +b.dataset.j, ok = j === k.richtig;
      if (ok) { richtig++; serie++; ctx.piep(1400, 0.07); } else serie = 0;
      el.querySelectorAll('.wahl button').forEach((x) => { x.disabled = true; if (+x.dataset.j === k.richtig) x.classList.add('richtig'); });
      if (!ok) b.classList.add('falsch');
      el.querySelector('.kf').innerHTML = `<div class="erklaer ${ok ? 'ok' : 'nein'}"><b>${ok ? 'Richtig.' : 'Nicht ganz.'}</b> ${ctx.esc(k.warum || '')}</div><button class="btn breit" style="margin-top:10px">${i + 1 < K.length ? 'Weiter' : 'Auswertung'} ${icon('weiter')}</button>`;
      el.querySelector('.kf .btn').onclick = () => { i++; i < K.length ? zeige() : ende(); };
    });
  };
  const ende = () => {
    const gut = richtig >= Math.ceil(K.length / 2);
    el.innerHTML = `<div class="karte ergebnis"><h3>${richtig} von ${K.length} richtig</h3><p>${gut ? 'Gut gemacht.' : 'Noch einmal? Die Erklärungen helfen.'}</p><button class="btn zweit" data-n>${icon('nochmal')} Nochmal</button></div>`;
    el.querySelector('[data-n]').onclick = () => { i = 0; richtig = 0; serie = 0; zeige(); };
    if (gut) ctx.fertig(`${richtig} von ${K.length} Karten richtig.`);
  };
  zeige();
}

// ---------- Sortieren: in der richtigen Reihenfolge antippen ----------
function sortieren(el, t, ctx) {
  const K = t.karten;
  let n = 0, fehler = 0;
  const reihe = ctx.mischen(K.map((_, i) => i));
  el.innerHTML = `<div class="sortier">${reihe.map((i) => `<button data-i="${i}"><span class="nr"></span><span>${ctx.esc(K[i])}</span></button>`).join('')}</div><div class="melde"></div><button class="btn zweit klein" data-neu style="margin-top:10px">${icon('nochmal')} Neu mischen</button>`;
  const melde = el.querySelector('.melde');
  el.querySelectorAll('.sortier button').forEach((b) => b.onclick = () => {
    if (b.classList.contains('gesetzt')) return;
    if (+b.dataset.i === n) {
      b.classList.add('gesetzt'); b.querySelector('.nr').textContent = ++n; ctx.piep(1300 + n * 60, 0.05);
      melde.className = 'melde ok'; melde.textContent = n < K.length ? 'Richtig. Weiter …' : '';
      if (n === K.length) {
        melde.innerHTML = `<div class="erklaer ok">${fehler ? fehler + ' Fehlversuche. ' : 'Ohne Fehler! '}${ctx.esc(t.warum || '')}</div>`;
        ctx.fertig(fehler ? `Reihenfolge steht (${fehler} Fehlversuche).` : 'Fehlerfrei sortiert.');
      }
    } else {
      fehler++; b.classList.remove('falsch'); void b.offsetWidth; b.classList.add('falsch');
      melde.className = 'melde warn'; melde.textContent = 'Das kommt später. Was muss davor passieren?';
    }
  });
  el.querySelector('[data-neu]').onclick = () => sortieren(el, t, ctx);
}

// ---------- Paare bilden ----------
function teilHtml(x) {
  if (x.symbol) return symbol(x.symbol);
  if (x.bauteil) return bauteil(x.bauteil);
  if (x.werkzeug) return werkzeug(x.werkzeug);
  if (x.stecker) return stecker(x.stecker);
  return `<span>${String(x.text).replace(/[&<>]/g, '')}</span>`;
}
function paare(el, t, ctx) {
  const P = t.paare;
  const li = ctx.mischen(P.map((_, i) => i)), re = ctx.mischen(P.map((_, i) => i));
  el.innerHTML = `<div class="paare"><div class="spalte">${li.map((i) => `<button data-s="a" data-i="${i}" aria-label="Teil ${i + 1}">${teilHtml(P[i].a)}</button>`).join('')}</div><div class="spalte">${re.map((i) => `<button data-s="b" data-i="${i}">${teilHtml(P[i].b)}</button>`).join('')}</div></div><div class="melde"></div>`;
  let wahl = null, fertigN = 0, fehler = 0;
  const melde = el.querySelector('.melde');
  el.querySelectorAll('.paare button').forEach((b) => b.onclick = () => {
    if (b.classList.contains('fertig')) return;
    if (!wahl || wahl.dataset.s === b.dataset.s) { wahl?.classList.remove('wahl-an'); wahl = b; b.classList.add('wahl-an'); return; }
    if (wahl.dataset.i === b.dataset.i) {
      [wahl, b].forEach((x) => { x.classList.remove('wahl-an'); x.classList.add('fertig'); x.disabled = true; });
      fertigN++; ctx.piep(1400, 0.06);
      melde.className = 'melde ok'; melde.textContent = P[+b.dataset.i].warum || 'Passt!';
      if (fertigN === P.length) { melde.textContent = fehler ? `Alle Paare gefunden, ${fehler} Fehlversuche.` : 'Alle Paare fehlerfrei gefunden!'; ctx.fertig('Alle Paare gefunden.'); }
    } else {
      fehler++; [wahl, b].forEach((x) => { x.classList.remove('wahl-an', 'falsch'); void x.offsetWidth; x.classList.add('falsch'); });
      melde.className = 'melde warn'; melde.textContent = 'Passt nicht. Versuch ein anderes Paar.';
    }
    wahl = null;
  });
}

// ---------- Rechnen mit Eingabefeld ----------
function rechnen(el, t, ctx) {
  const A = t.aufgaben;
  let i = 0, versuche = 0, gut = 0;
  const zeige = () => {
    const a = A[i];
    versuche = 0;
    el.innerHTML = `<p class="leise">Aufgabe ${i + 1} von ${A.length}</p><div class="karte zinn" style="margin:0"><p style="margin:0"><b>Gegeben:</b> ${ctx.esc(a.gegeben)}</p><p style="margin:4px 0 0"><b>Gesucht:</b> ${ctx.esc(a.gesucht)}</p></div>
      <div class="eingabe"><label for="re-in">${ctx.esc(a.gesucht)} =</label><input id="re-in" inputmode="decimal" autocomplete="off" placeholder="Zahl"><span>${ctx.esc(a.einheit)}</span><button class="btn klein" data-p>Prüfen</button></div><div class="kf"></div>`;
    const inp = el.querySelector('#re-in');
    const pruef = () => {
      const v = zahlLesen(inp.value);
      if (!Number.isFinite(v)) { el.querySelector('.kf').innerHTML = '<p class="melde warn">Bitte eine Zahl eingeben, z. B. 4,5</p>'; return; }
      const ok = Math.abs(v - a.wert) <= Math.abs(a.wert) * 0.02 + 1e-9;
      versuche++;
      if (ok || versuche >= 2) {
        if (ok) { gut++; ctx.piep(1400, 0.07); }
        el.querySelector('.kf').innerHTML = `<div class="erklaer ${ok ? 'ok' : 'nein'}"><b>${ok ? 'Richtig!' : 'Lösung: ' + de(a.wert, 3) + ' ' + ctx.esc(a.einheit)}</b><br>${ctx.esc(a.weg)}</div><button class="btn breit" style="margin-top:10px">${i + 1 < A.length ? 'Nächste Aufgabe' : 'Fertig'} ${icon('weiter')}</button>`;
        inp.disabled = true; el.querySelector('[data-p]').disabled = true;
        el.querySelector('.kf .btn').onclick = () => { i++; if (i < A.length) zeige(); else { el.innerHTML = `<div class="karte ergebnis"><h3>${gut} von ${A.length} gelöst</h3><button class="btn zweit" data-n>${icon('nochmal')} Nochmal</button></div>`; el.querySelector('[data-n]').onclick = () => { i = 0; gut = 0; zeige(); }; ctx.fertig(`${gut} von ${A.length} Aufgaben gelöst.`); } };
      } else el.querySelector('.kf').innerHTML = '<p class="melde warn">Noch nicht. Tipp: Einheiten zuerst umrechnen (mA in A, kΩ in Ω). Ein Versuch noch.</p>';
    };
    el.querySelector('[data-p]').onclick = pruef;
    inp.onkeydown = (e) => { if (e.key === 'Enter') pruef(); };
  };
  zeige();
}

// ---------- Platine / Szene: Zonen einstufen oder Fehler finden ----------
function platine(el, t, ctx) {
  const Zs = t.zonen.map((z, i) => ({ ...z, i }));
  const reihe = t.modus === 'finden' ? ctx.mischen(Zs) : Zs;
  let fehler = 0, erledigt = 0;
  const ziel = t.modus === 'finden' ? Zs.filter((z) => z.fehler).length : Zs.length;
  el.innerHTML = `<div class="zonen ${t.szene ? 'szene-' + t.szene : ''}">${reihe.map((z) => `<button class="zone" data-i="${z.i}" aria-label="${ctx.esc(z.name)}"><span class="marke"></span>${motiv(z.motiv)}<span>${ctx.esc(z.name)}</span></button>`).join('')}</div>
    <div class="fortschritt" style="margin-top:12px"><i style="transform:scaleX(0)"></i></div><div class="kf" style="margin-top:8px"></div>`;
  const bar = el.querySelector('.fortschritt i'), kf = el.querySelector('.kf');
  const fort = () => { bar.style.transform = `scaleX(${(erledigt / ziel).toFixed(3)})`; if (erledigt === ziel) ctx.fertig(fehler ? `Alles gefunden, ${fehler} daneben.` : 'Alles richtig erkannt!'); };
  el.querySelectorAll('.zone').forEach((b) => b.onclick = () => {
    const z = Zs[+b.dataset.i];
    if (b.dataset.fertig) { kf.innerHTML = `<div class="erklaer">${ctx.esc(z.name)}: ${ctx.esc(z.warum)}</div>`; return; }
    if (t.modus === 'finden') {
      if (z.fehler) {
        b.dataset.fertig = 1; b.classList.add('gefunden'); b.querySelector('.marke').innerHTML = icon('haken');
        if (z.sicher_motiv) b.querySelector('.mo').outerHTML = motiv(z.sicher_motiv);
        erledigt++; ctx.piep(1400, 0.07);
        kf.innerHTML = `<div class="erklaer ok"><b>Gefunden: ${ctx.esc(z.name)}.</b> ${ctx.esc(z.warum)}</div>`;
        fort();
      } else {
        fehler++; b.classList.remove('daneben'); void b.offsetWidth; b.classList.add('daneben');
        kf.innerHTML = `<div class="erklaer nein"><b>${ctx.esc(z.name)}:</b> ${ctx.esc(z.warum)}</div>`;
      }
      return;
    }
    kf.innerHTML = `<div class="karte zinn" style="margin:0"><p style="margin:0 0 8px"><b>${ctx.esc(z.name)}</b>: sicher zum Üben oder tabu?</p><div class="wahl quer"><button data-w="0">${icon('haken')} Sicher</button><button data-w="1">${icon('warn')} Tabu</button></div></div>`;
    kf.querySelectorAll('[data-w]').forEach((w) => w.onclick = () => {
      const sagtTabu = w.dataset.w === '1';
      if (sagtTabu === !!z.tabu) {
        b.dataset.fertig = 1; b.classList.add(z.tabu ? 'tabu' : 'gut'); b.querySelector('.marke').innerHTML = icon(z.tabu ? 'warn' : 'haken');
        erledigt++; ctx.piep(z.tabu ? 900 : 1400, 0.07);
        kf.innerHTML = `<div class="erklaer ok"><b>Richtig, ${z.tabu ? 'tabu' : 'sicher'}.</b> ${ctx.esc(z.warum)}</div>`;
        fort();
      } else {
        fehler++; b.classList.remove('daneben'); void b.offsetWidth; b.classList.add('daneben');
        kf.innerHTML = `<div class="erklaer nein"><b>Andersherum.</b> ${ctx.esc(z.warum)} Tippe die Baugruppe noch einmal an.</div>`;
      }
    });
  });
}

// ---------- Messen: Unterbrechung oder Kurzschluss mit wenigen Messungen finden ----------
function messen(el, t, ctx) {
  const P = t.punkte, S = t.segmente, n = P.length;
  const kandidaten = S.map((s, i) => (s.fehler ? i : -1)).filter((i) => i >= 0);
  let runde = 0, punkteGes = 0, seite = 'v';
  let pos;
  if (t.variante === 'lampe') pos = [[50, 40], [140, 40], [230, 40], [320, 70], [320, 170], [50, 170]];
  else if (t.variante === 'via') pos = P.map((_, i) => [40 + i * 56, i < 3 ? 60 + i * 30 : 120 + (i - 3) * 20]);
  else pos = P.map((_, i) => [24 + i * (312 / (n - 1)), i % 2 ? 120 : 80]);
  const W = 360, H = t.variante === 'lampe' ? 215 : 190;
  const neu = () => {
    const f = kandidaten[Math.floor(Math.random() * kandidaten.length)];
    const st = { f, art: S[f].fehler.art, a: null, mess: 0, melden: false, fertig: false };
    zeichne(st);
  };
  const zeichne = (st) => {
    const sichtbar = (i) => t.variante !== 'via' || (t.seiten[i] || '').includes(seite);
    let g = '';
    if (t.variante === 'lampe') g += `<path d="M50 40 V85 M50 155 V170" stroke="var(--sn)" stroke-width="3"/><rect x="30" y="85" width="40" height="70" rx="6" fill="#2b2f33" stroke="var(--sn)"/><rect x="30" y="85" width="40" height="22" rx="6" fill="var(--cu)"/><text x="50" y="136" text-anchor="middle" class="t-s" fill="var(--silk)">9 V</text>`;
    if (t.variante === 'flachband') g += `<rect x="${pos[3][0] - 14}" y="60" width="${pos[4][0] - pos[3][0] + 28}" height="80" rx="4" fill="#9aa1a8" opacity=".25"/><text x="${(pos[3][0] + pos[4][0]) / 2}" y="160" text-anchor="middle" class="t-xs" fill="var(--mute)">Flachbandkabel</text>`;
    S.forEach((s, i) => {
      const [x1, y1] = pos[i], [x2, y2] = pos[i + 1];
      const hinten = t.variante === 'via' && !((t.seiten[i] || '').includes(seite) && (t.seiten[i + 1] || '').includes(seite));
      g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--cu)" stroke-width="${t.variante === 'flachband' && (i === 3) ? 5 : 6}" stroke-linecap="round" opacity="${hinten ? 0.25 : 1}" ${hinten ? 'stroke-dasharray="6 6"' : ''}/>`;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      if (t.variante === 'lampe') g += `<text x="${mx + (i === 3 ? -14 : 0)}" y="${my + (my > 100 ? -14 : 22)}" text-anchor="${i === 3 ? 'end' : 'middle'}" class="t-xs" fill="var(--mute)">${ctx.esc(s.name)}</text>`;
      if (/Lampe/.test(s.name)) g += `<circle cx="${mx + 18}" cy="${my}" r="14" fill="#ffffff10" stroke="var(--silk)" stroke-width="2"/><path d="M${mx + 9} ${my - 9}l18 18M${mx + 27} ${my - 9}l-18 18" stroke="var(--silk)" stroke-width="2"/>`;
      if (/Sicherung/.test(s.name)) g += `<rect x="${mx - 14}" y="${my - 7}" width="28" height="14" rx="3" fill="#dfe8ee44" stroke="var(--sn)"/>`;
      if (/Schalter/.test(s.name)) g += `<rect x="${mx - 6}" y="${my - 14}" width="22" height="28" rx="4" fill="#2b2f33" stroke="var(--sn)"/>`;
      if (st.melden) g += `<g class="tap" data-seg="${i}" tabindex="0"><circle cx="${mx}" cy="${my}" r="20" fill="#ff5a5233" stroke="#ff5a52" stroke-width="2" stroke-dasharray="4 3"/><text x="${mx}" y="${my + 4}" text-anchor="middle" class="t-xs" fill="#ffd0cc">?</text></g>`;
      if (st.fertig && i === st.f) g += `<g><circle cx="${mx}" cy="${my}" r="16" fill="#ff5a52"/><path d="M${mx - 6} ${my - 6}l12 12M${mx + 6} ${my - 6}l-12 12" stroke="#fff" stroke-width="3"/></g>`;
    });
    P.forEach((p, i) => {
      const [x, y] = pos[i];
      const an = st.a === i, vis = sichtbar(i);
      g += `<g class="${vis && !st.melden ? 'tap' : ''}" data-p="${i}" opacity="${vis ? 1 : 0.3}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/><circle cx="${x}" cy="${y}" r="${an ? 11 : 9}" fill="${an ? 'var(--cu2)' : 'var(--sn)'}" stroke="#1b1b1b" stroke-width="2"/>
        <text x="${x}" y="${y + (y > 100 ? 34 : -16)}" text-anchor="middle" class="t-xs" fill="var(--silk)">${ctx.esc(p.replace(/ \((V|R|V\+R)\)$/, ''))}</text></g>`;
    });
    el.innerHTML = `<p class="leise" style="margin:0 0 6px">Runde ${runde + 1} von ${t.runden} · Messungen: <b>${st.mess}</b>${t.variante === 'lampe' ? ' · Lampe: <b style="color:var(--gefahr)">aus</b>' : ''}</p>
      ${t.variante === 'via' ? `<div class="umschalter" style="margin-bottom:8px"><button data-sd="v" class="${seite === 'v' ? 'an' : ''}">Vorderseite</button><button data-sd="r" class="${seite === 'r' ? 'an' : ''}">Rückseite</button></div>` : ''}
      <svg viewBox="0 0 ${W} ${H}" class="buehne">${g}</svg>
      <div class="werte"><div class="wert"><small>Anzeige</small><b class="anz">${st.anz || '– – –'}</b></div><div class="wert"><small>Gemessen</small><b>${st.text || 'Punkt A, dann B'}</b></div></div>
      <p class="leise">${ctx.esc(t.legende || '')}</p>
      <div class="knopfreihe">${st.fertig ? '' : `<button class="btn ${st.melden ? 'zweit' : ''}" data-melden>${st.melden ? 'Abbrechen' : icon('lupe') + ' Fehler melden'}</button>`}</div><div class="kf"></div>`;
    el.querySelectorAll('[data-sd]').forEach((b) => b.onclick = () => { seite = b.dataset.sd; st.a = null; zeichne(st); });
    el.querySelectorAll('[data-p].tap').forEach((p) => p.onclick = () => {
      const i = +p.dataset.p;
      if (st.a === null) { st.a = i; st.text = `${P[i].split(' (')[0]} → ?`; zeichne(st); return; }
      if (st.a === i) { st.a = null; st.text = ''; zeichne(st); return; }
      const [a, b] = [Math.min(st.a, i), Math.max(st.a, i)];
      let offen = false, ohm = 0;
      for (let k = a; k < b; k++) { if (k === st.f && st.art === 'offen') offen = true; ohm += k === st.f && st.art === 'kurz' ? 0 : S[k].ohm; }
      st.mess++;
      st.anz = offen ? 'OL' : de(ohm, 1) + ' Ω';
      st.text = `${P[a].split(' (')[0]} ↔ ${P[b].split(' (')[0]}`;
      if (!offen && ohm < 1) ctx.piep(2200, 0.18);
      st.a = null; zeichne(st);
    });
    el.querySelector('[data-melden]')?.addEventListener('click', () => { st.melden = !st.melden; st.a = null; zeichne(st); });
    el.querySelectorAll('[data-seg]').forEach((s) => s.onclick = () => {
      const i = +s.dataset.seg;
      const kf = el.querySelector('.kf');
      if (i === st.f) {
        const opt = Math.max(1, Math.ceil(Math.log2(S.length)));
        const pk = st.mess <= opt + 1 ? 3 : st.mess <= opt + 3 ? 2 : 1;
        punkteGes += pk; st.fertig = true; st.melden = false; ctx.piep(1500, 0.1);
        zeichne(st);
        el.querySelector('.kf').innerHTML = `<div class="erklaer ok"><b>Gefunden mit ${st.mess} Messungen (${pk} von 3 Punkten).</b> ${ctx.esc(S[st.f].fehler.text)}</div><button class="btn breit" style="margin-top:10px">${runde + 1 < t.runden ? 'Nächste Runde' : 'Auswertung'} ${icon('weiter')}</button>`;
        el.querySelector('.kf .btn').onclick = () => { runde++; if (runde < t.runden) neu(); else { el.innerHTML = `<div class="karte ergebnis"><h3>${punkteGes} von ${t.runden * 3} Punkten</h3><p>Weniger Messungen geben mehr Punkte: Halbiere den Suchbereich.</p><button class="btn zweit" data-n>${icon('nochmal')} Nochmal</button></div>`; el.querySelector('[data-n]').onclick = () => { runde = 0; punkteGes = 0; neu(); }; ctx.fertig(`${punkteGes} von ${t.runden * 3} Punkten.`); } };
      } else {
        st.mess++; s.querySelector('circle').setAttribute('fill', '#ff5a5288');
        kf.innerHTML = '<p class="melde warn">Dort ist alles in Ordnung (kostet eine Messung). Miss weiter.</p>';
      }
    });
  };
  neu();
}

// ---------- Chip: Pin 1 und Pin n finden ----------
function chip(el, t, ctx) {
  let r = 0, schritt = 0, fehler = 0;
  const zeige = () => {
    const R = t.runden[r], n = R.pins, half = n / 2, sp = Math.min(R.form === 'soic' ? 40 : 46, Math.floor(336 / half));
    const hgt = half * sp, bw = R.form === 'soic' ? 70 : 96, cx = 170, cy = 170, x0 = cx - bw / 2, y0 = cy - hgt / 2;
    let pins = '';
    for (let k = 0; k < n; k++) {
      const links = k < half, idx = links ? k : n - 1 - k;
      const y = y0 + sp / 2 + idx * sp;
      const x = links ? x0 - 18 : x0 + bw;
      pins += `<g class="tap" data-pin="${k + 1}"><rect x="${links ? x - 26 : x - 4}" y="${y - sp / 2}" width="48" height="${sp}" fill="transparent"/><rect x="${x}" y="${y - 6}" width="18" height="12" rx="2" fill="var(--sn)"/><text class="pnr t-xs" x="${links ? x - 6 : x + 24}" y="${y + 4}" text-anchor="${links ? 'end' : 'start'}" fill="var(--cu2)" opacity="0">${k + 1}</text></g>`;
    }
    const marke = R.form === 'soic' ? `<circle cx="${x0 + 14}" cy="${y0 + 14}" r="5" fill="#555"/>` : `<path d="M${cx - 12} ${y0} a12 12 0 0 0 24 0" fill="#333"/>`;
    el.innerHTML = `<p class="leise" style="margin:0">Chip ${r + 1} von ${t.runden.length}: ${R.form === 'soic' ? 'flaches Gehäuse' : 'Gehäuse mit zwei Reihen'}, ${n} Pins, gedreht</p>
      <p style="font-weight:700" class="cz">${schritt === 0 ? 'Tippe auf Pin 1.' : `Jetzt Pin ${R.ziel} antippen.`}</p>
      <svg viewBox="0 0 340 340" class="buehne" style="max-width:min(100%,420px);margin:0 auto"><g transform="rotate(${R.drehung} ${cx} ${cy})"><rect x="${x0}" y="${y0}" width="${bw}" height="${hgt}" rx="4" fill="#1b1b1b"/>${marke}${pins}</g></svg><div class="kf"></div>`;
    const kf = el.querySelector('.kf');
    el.querySelectorAll('[data-pin]').forEach((p) => p.onclick = () => {
      const nr = +p.dataset.pin, soll = schritt === 0 ? 1 : R.ziel;
      if (nr === soll) {
        ctx.piep(1400, 0.07);
        p.querySelector('rect:nth-child(2)').setAttribute('fill', 'var(--ok)');
        if (schritt === 0) { schritt = 1; el.querySelector('.cz').textContent = `Gut! Jetzt Pin ${R.ziel} antippen.`; kf.innerHTML = '<div class="erklaer ok">Pin 1 liegt neben der Kerbe oder dem Punkt. Ab dort zählt man gegen den Uhrzeigersinn.</div>'; }
        else {
          el.querySelectorAll('.pnr').forEach((x) => x.setAttribute('opacity', '1'));
          kf.innerHTML = `<div class="erklaer ok"><b>Richtig: Pin ${R.ziel}.</b></div><button class="btn breit" style="margin-top:10px">${r + 1 < t.runden.length ? 'Nächster Chip' : 'Fertig'} ${icon('weiter')}</button>`;
          kf.querySelector('.btn').onclick = () => { r++; schritt = 0; if (r < t.runden.length) zeige(); else { el.innerHTML = `<div class="karte ergebnis"><h3>Alle Chips gezählt</h3><p>${fehler} Fehlversuche.</p><button class="btn zweit" data-n>${icon('nochmal')} Nochmal</button></div>`; el.querySelector('[data-n]').onclick = () => { r = 0; fehler = 0; zeige(); }; ctx.fertig('Pins richtig gezählt.'); } };
        }
      } else {
        fehler++;
        kf.innerHTML = `<div class="erklaer nein">Das ist Pin ${nr}. ${schritt === 0 ? 'Suche die Kerbe oder den Punkt: Pin 1 liegt direkt daneben.' : 'Zähle von Pin 1 aus gegen den Uhrzeigersinn weiter.'}</div>`;
      }
    });
  };
  zeige();
}

// ---------- Entscheidungsbaum ----------
function baum(el, t, ctx) {
  const ergebnisse = new Set();
  let beispiel = null;
  const start = () => {
    el.innerHTML = `<p>Wähle ein Beispiel und spiel den Weg durch. Ziel: zwei Beispiele bis zum Ende.</p><div class="wahl">${t.beispiele.map((b, i) => `<button data-b="${i}">${icon('teile')} ${ctx.esc(b)}${ergebnisse.has(i) ? ' · erledigt' : ''}</button>`).join('')}</div>`;
    el.querySelectorAll('[data-b]').forEach((b) => b.onclick = () => { beispiel = +b.dataset.b; knoten(t.start, []); });
  };
  const knoten = (id, weg) => {
    const k = t.knoten[id];
    const spur = `<div class="pfadspur"><span class="chip info">${ctx.esc(t.beispiele[beispiel])}</span>${weg.map((w) => `<span class="chip">${ctx.esc(w)}</span>`).join('')}</div>`;
    if (k.frage) {
      el.innerHTML = `${spur}<div class="karte baum-k" style="margin:0"><h3>${ctx.esc(k.frage)}</h3><div class="wahl quer">${k.antworten.map((a, i) => `<button data-a="${i}">${ctx.esc(a.text)}</button>`).join('')}</div></div>`;
      el.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => { const a = k.antworten[+b.dataset.a]; knoten(a.weiter, [...weg, a.text]); });
    } else {
      ergebnisse.add(beispiel);
      const a = k.aufwand;
      el.innerHTML = `${spur}<div class="karte kupfer baum-k" style="margin:0"><h3>${icon('haken', 'ic')} ${ctx.esc(k.ergebnis)}</h3><p>${ctx.esc(k.text)}</p>
        <div class="werte"><div class="wert"><small>Zeit</small><b>${ctx.esc(a.stunden)} h</b></div><div class="wert"><small>Werkzeug</small><b style="font-size:.85rem">${ctx.esc(a.werkzeug)}</b></div><div class="wert"><small>Vorwissen</small><b style="font-size:.85rem">${ctx.esc(a.wissen)}</b></div></div>
        <p class="leise" style="margin-top:10px">Dafür hilfreich:</p><div class="knopfreihe" style="margin:0">${k.lektionen.map((l) => `<a class="chip" href="#/l/${l}" style="min-height:36px">${ctx.esc(l.replace(/-/g, ' '))}</a>`).join('')}</div>
        <button class="btn breit" data-z style="margin-top:12px">${icon('nochmal')} Anderes Beispiel</button></div>`;
      el.querySelector('[data-z]').onclick = start;
      if (ergebnisse.size >= 2) ctx.fertig('Zwei Wege durchgespielt.');
    }
  };
  start();
}

// ---------- Fall: Schritte wählen, Befunde sammeln ----------
function fall(el, t, ctx) {
  let f = 0, kosten = 0, sterneGes = 0;
  const zeige = () => {
    const F = t.faelle[f];
    kosten = 0;
    const offen = new Set();
    const opt = t.kosten[t.schritte.indexOf(F.treffer)];
    el.innerHTML = `<p class="leise" style="margin:0">Fall ${f + 1} von ${t.faelle.length}</p><div class="karte zinn" style="margin:6px 0 10px"><b>Symptom:</b> ${ctx.esc(F.symptom)}</div>
      <div class="wahl">${t.schritte.map((s, i) => `<button data-s="${i}"><span style="flex:1">${ctx.esc(s)}</span><span class="chip">${icon('uhr', 'ic')} ${t.kosten[i]}</span></button>`).join('')}</div>
      <div class="werte"><div class="wert"><small>Zeit verbraucht</small><b class="kz">0</b></div></div><div class="log"></div>`;
    const log = el.querySelector('.log');
    el.querySelectorAll('[data-s]').forEach((b) => b.onclick = () => {
      const s = t.schritte[+b.dataset.s];
      if (offen.has(s)) return;
      offen.add(s); b.disabled = true; kosten += t.kosten[+b.dataset.s];
      el.querySelector('.kz').textContent = kosten;
      const treffer = s === F.treffer;
      log.insertAdjacentHTML('afterbegin', `<div class="erklaer ${treffer ? 'ok' : ''}"><b>${ctx.esc(s)}:</b> ${ctx.esc(F.befunde[s] || '')}</div>`);
      if (treffer) {
        ctx.piep(1500, 0.1);
        const st = kosten <= opt + 2 ? 3 : kosten <= opt + 5 ? 2 : 1; sterneGes += st;
        el.querySelectorAll('[data-s]').forEach((x) => x.disabled = true);
        log.insertAdjacentHTML('afterbegin', `<div class="geschafft">${icon('haken')}<div><b>Ursache: ${ctx.esc(F.ursache)}</b><br>Zeit ${kosten} (${st} von 3 Sternen)</div></div><button class="btn breit" data-w style="margin:10px 0">${f + 1 < t.faelle.length ? 'Nächster Fall' : 'Auswertung'} ${icon('weiter')}</button>`);
        log.querySelector('[data-w]').onclick = () => { f++; if (f < t.faelle.length) zeige(); else { el.innerHTML = `<div class="karte ergebnis"><h3>${sterneGes} von ${t.faelle.length * 3} Sternen</h3><p>Profis prüfen zuerst das Einfache und Billige und tauschen nie auf Verdacht.</p><button class="btn zweit" data-n>${icon('nochmal')} Nochmal</button></div>`; el.querySelector('[data-n]').onclick = () => { f = 0; sterneGes = 0; zeige(); }; ctx.fertig(`${sterneGes} von ${t.faelle.length * 3} Sternen.`); } };
      }
    });
  };
  zeige();
}

// ---------- Netz verfolgen (Leitungsjagd) ----------
function netz(el, t, ctx) {
  const PKT = [
    { id: 'start', x: 120, y: 60, n: 'Regler Ausgang', start: true },
    { id: 'c2', x: 170, y: 120, n: 'C2 +', ok: true }, { id: 'r1', x: 230, y: 60, n: 'R1 links', ok: true },
    { id: 'u2', x: 300, y: 190, n: 'Chip Pin 8', ok: true }, { id: 'c3', x: 240, y: 230, n: 'C3 +', ok: true },
    { id: 'ein', x: 30, y: 60, n: 'Regler Eingang' }, { id: 'r1b', x: 320, y: 60, n: 'R1 rechts' }, { id: 'gnd', x: 75, y: 160, n: 'Masse' }, { id: 'u4', x: 300, y: 270, n: 'Chip Pin 4' }
  ];
  const ziel = PKT.filter((p) => p.ok).length;
  let gef = 0, fehl = 0;
  const g = `<g stroke="var(--cu)" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M30 60 H52 M98 60 H230 M170 60 V120 M75 82 V160 M170 140 V160 H75 M320 60 H340"/><path d="M200 230 H240 M240 230 V190 H280 M240 250 V275 M300 270 H330"/></g>
    <rect x="52" y="40" width="46" height="42" rx="3" fill="#1b1b1b"/><text x="75" y="66" text-anchor="middle" class="t-xs" fill="#ccc">REG</text>
    <rect x="230" y="50" width="90" height="20" fill="none" stroke="var(--silk)" stroke-width="2"/><text x="275" y="45" text-anchor="middle" class="t-xs" fill="var(--silk)">R1</text>
    <path d="M160 120 h20 M160 128 h20" stroke="var(--silk)" stroke-width="3"/><text x="190" y="132" class="t-xs" fill="var(--silk)">C2</text>
    <path d="M140 60 v-24 h40" stroke="var(--cu)" stroke-width="4" fill="none"/><rect x="180" y="24" width="52" height="22" rx="11" fill="#2b2f33" stroke="var(--cu2)"/><text x="206" y="39" text-anchor="middle" class="t-xs" fill="var(--cu2)">+5V</text>
    <rect x="148" y="219" width="52" height="22" rx="11" fill="#2b2f33" stroke="var(--cu2)"/><text x="174" y="234" text-anchor="middle" class="t-xs" fill="var(--cu2)">+5V</text>
    <rect x="280" y="176" width="70" height="104" rx="3" fill="#1b1b1b"/><text x="315" y="232" text-anchor="middle" class="t-xs" fill="#ccc">CHIP</text>
    <path d="M230 250 h20 M230 258 h20" stroke="var(--silk)" stroke-width="3"/><text x="214" y="268" class="t-xs" fill="var(--silk)">C3</text>`;
  el.innerHTML = `<svg viewBox="0 0 360 300" class="buehne">${g}${PKT.map((p, i) => `<g class="${p.start ? '' : 'tap'}" data-i="${i}"><circle cx="${p.x}" cy="${p.y}" r="21" fill="transparent"/><circle cx="${p.x}" cy="${p.y}" r="${p.start ? 10 : 8}" fill="${p.start ? 'var(--cu2)' : 'var(--sn)'}" stroke="#1b1b1b" stroke-width="2"/></g>`).join('')}</svg>
    <div class="werte"><div class="wert"><small>Verbunden gefunden</small><b class="gz">0 von ${ziel}</b></div></div><div class="kf"></div>`;
  const kf = el.querySelector('.kf');
  el.querySelectorAll('g.tap').forEach((b) => b.onclick = () => {
    const p = PKT[+b.dataset.i];
    if (b.dataset.f) return;
    if (p.ok) {
      b.dataset.f = 1; b.querySelector('circle:nth-child(2)').setAttribute('fill', 'var(--ok)'); gef++; ctx.piep(1400, 0.06);
      el.querySelector('.gz').textContent = `${gef} von ${ziel}`;
      kf.innerHTML = `<div class="erklaer ok">${ctx.esc(p.n)}: verbunden${/u2|c3/.test(p.id) ? ' – über das gleichnamige Netz +5V, ganz ohne Strich.' : '.'}</div>`;
      if (gef === ziel) ctx.fertig(fehl ? `Netz verfolgt (${fehl} daneben).` : 'Netz fehlerfrei verfolgt.');
    } else {
      fehl++; kf.innerHTML = `<div class="erklaer nein">${ctx.esc(p.n)}: nicht verbunden. Folge den Kupferlinien und den Netznamen.</div>`;
    }
  });
}

// ---------- Löten: Lötstellen beurteilen, dann Timing ----------
const LOT = {
  gut: ['Glänzender, glatter Kegel, Lot umfließt Beinchen und Lötauge.', 'M30 70 Q50 30 70 70 Z'],
  kalt: ['Matt, körnig, wie gekrümelt: Das Lot war nicht richtig flüssig. Neu erhitzen mit etwas Flussmittel.', 'M30 70 Q36 44 44 48 Q50 38 56 48 Q64 44 70 70 Z'],
  'zu wenig Lot': ['Das Lötauge ist nicht ganz bedeckt. Etwas Lot nachgeben.', 'M38 70 Q50 56 62 70 Z'],
  'zu viel Lot': ['Ein dicker Ballen: Man sieht nicht, ob es benetzt ist. Überschuss mit Litze abnehmen.', 'M22 70 Q20 24 50 22 Q80 24 78 70 Z'],
  'Lötbrücke': ['Lot verbindet zwei Lötaugen: Kurzschluss! Mit Litze oder heißer Spitze trennen.', 'M20 70 Q30 46 50 54 Q70 46 80 70 Z'],
  'Kugel ohne Benetzung': ['Eine runde Perle sitzt auf dem Beinchen, berührt das Lötauge kaum. Pad und Beinchen gleichzeitig erhitzen.', 'M50 32 m-16 0 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0']
};
const lotSvg = (art, x = 0) => `<g transform="translate(${x} 0)"><rect x="10" y="70" width="80" height="10" fill="var(--pcb3)"/><rect x="${art === 'Lötbrücke' ? 16 : 26}" y="68" width="${art === 'Lötbrücke' ? 22 : 48}" height="6" rx="2" fill="var(--cu)"/>${art === 'Lötbrücke' ? '<rect x="62" y="68" width="22" height="6" rx="2" fill="var(--cu)"/><rect x="72" y="20" width="4" height="50" fill="#9aa1a8"/>' : ''}<rect x="48" y="14" width="4" height="${art === 'Kugel ohne Benetzung' ? 60 : 56}" fill="#9aa1a8"/>
   <path d="${LOT[art][1]}" fill="${art === 'kalt' ? '#9ea4a8' : 'url(#lotG)'}" ${art === 'Kugel ohne Benetzung' ? 'transform="translate(0 6)"' : ''}/></g>`;
const LOT_DEF = '<defs><linearGradient id="lotG" x1="0" x2="1"><stop offset="0" stop-color="#8d949b"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c0c7"/></linearGradient></defs>';
function loeten(el, t, ctx) {
  const arten = ctx.mischen(t.lotstellen.filter((a) => LOT[a]));
  let i = 0, ok = 0;
  const r1 = () => {
    if (i >= arten.length) return r2();
    const a = arten[i];
    const opts = ctx.mischen(t.lotstellen);
    el.innerHTML = `<p class="leise" style="margin:0">Runde 1: Lötstelle ${i + 1} von ${arten.length}</p><svg viewBox="0 0 100 90" class="buehne" style="max-height:220px">${LOT_DEF}${lotSvg(a)}</svg>
      <div class="wahl quer">${opts.map((o) => `<button data-o="${ctx.esc(o)}">${ctx.esc(o)}</button>`).join('')}</div><div class="kf"></div>`;
    el.querySelectorAll('[data-o]').forEach((b) => b.onclick = () => {
      const r = b.dataset.o === a; if (r) { ok++; ctx.piep(1400, 0.06); }
      el.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; if (x.dataset.o === a) x.classList.add('richtig'); });
      if (!r) b.classList.add('falsch');
      el.querySelector('.kf').innerHTML = `<div class="erklaer ${r ? 'ok' : 'nein'}"><b>${ctx.esc(a)}.</b> ${ctx.esc(LOT[a][0])}</div><button class="btn breit" style="margin-top:10px">Weiter ${icon('weiter')}</button>`;
      el.querySelector('.kf .btn').onclick = () => { i++; r1(); };
    });
  };
  const r2 = () => {
    let gut = 0, versuch = 0, t0 = 0, raf = 0, wert = 0;
    const DAUER = 3200, LO = 0.55, HI = 0.76;
    el.innerHTML = `<p class="leise" style="margin:0">Runde 1: ${ok} von ${arten.length} richtig erkannt.</p><h3 style="margin-top:10px">Runde 2: Timing</h3>
      <p>Halte den Knopf gedrückt: Die Spitze erhitzt Lötauge und Beinchen. Lass im grünen Bereich los – dann fließt das Lot sauber. Ziel: drei gute Lötstellen.</p>
      <div class="timing"><span class="fenster" style="left:${LO * 100}%;width:${(HI - LO) * 100}%"></span><i></i></div>
      <svg viewBox="0 0 100 90" class="buehne" style="max-height:170px;margin-top:10px">${LOT_DEF}<g class="lsv"></g></svg>
      <button class="btn breit" data-h style="margin-top:10px;min-height:64px;touch-action:none;user-select:none;-webkit-user-select:none">${icon('blitz')} Gedrückt halten</button><div class="kf melde"></div>`;
    const bar = el.querySelector('.timing i'), knopf = el.querySelector('[data-h]'), kf = el.querySelector('.kf'), lsv = el.querySelector('.lsv');
    const tick = (ts) => { wert = Math.min(1, (ts - t0) / DAUER); bar.style.transform = `scaleX(${wert.toFixed(3)})`; if (wert < 1) raf = requestAnimationFrame(tick); else los(); };
    const an = (e) => { e.preventDefault(); if (t0) return; t0 = performance.now(); kf.textContent = 'Heizt …'; kf.className = 'kf melde'; raf = requestAnimationFrame(tick); };
    const los = () => {
      if (!t0) return; cancelAnimationFrame(raf); t0 = 0; versuch++;
      let art, txt;
      if (wert < LO) { art = 'kalt'; txt = 'Zu kurz: Das Lot ist nicht richtig geflossen – kalte Lötstelle.'; }
      else if (wert <= HI) { art = 'gut'; txt = 'Perfekt! Glänzender Kegel.'; gut++; ctx.piep(1500, 0.1); }
      else { art = 'zu viel Lot'; txt = 'Zu lang: Flussmittel verbrannt, Lötauge kann sich lösen.'; }
      lsv.innerHTML = lotSvg(art);
      kf.className = 'kf melde ' + (art === 'gut' ? 'ok' : 'warn'); kf.textContent = `${txt} (${gut} von 3 gut)`;
      bar.style.transform = 'scaleX(0)';
      if (gut >= 3) { knopf.disabled = true; ctx.fertig(`Lötstellen erkannt (${ok} von ${arten.length}) und ${gut} gute Lötstellen in ${versuch} Versuchen.`); }
    };
    knopf.addEventListener('pointerdown', an);
    knopf.addEventListener('pointerup', los); knopf.addEventListener('pointerleave', los); knopf.addEventListener('pointercancel', los);
    knopf.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) an(e); });
    knopf.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') los(); });
    knopf.addEventListener('contextmenu', (e) => e.preventDefault());
  };
  r1();
}

// ---------- Farbcode-Spiel ----------
function farbcode(el, t, ctx) {
  const F = t.farben, ziff = F.filter((f) => f.ziffer !== null), mult = F.filter((f) => f.multiplikator !== null);
  const wert = (d1, d2, m) => (d1 * 10 + d2) * m;
  const fmtO = (v) => si(v, 'Ω', 3);
  const zufall = () => {
    const e = t.e12[Math.floor(Math.random() * t.e12.length)];
    const m = mult.filter((x) => x.multiplikator >= 1 && x.multiplikator <= 100000)[Math.floor(Math.random() * 6)];
    const d1 = F.find((x) => x.ziffer === Math.floor(e / 10)), d2 = F.find((x) => x.ziffer === e % 10);
    return { ringe: [d1.farbe, d2.farbe, m.farbe, 'gold'], v: wert(d1.ziffer, d2.ziffer, m.multiplikator) };
  };
  let runde = 1, q = 0, punkte = 0, serie = 0;
  const N = { 1: 5, 2: 3, 3: 3 };
  const kopf = () => `<div class="werte" style="margin:0 0 8px"><div class="wert"><small>Runde</small><b>${runde} von 3</b></div><div class="wert"><small>Punkte</small><b>${punkte}</b></div><div class="wert"><small>Serie</small><b>${serie}</b></div></div>`;
  const zeit = (s) => `<div class="fortschritt" style="margin-bottom:8px"><i class="zt" style="transform:scaleX(1);transition:transform ${s}s linear"></i></div>`;
  const starteZeit = () => requestAnimationFrame(() => requestAnimationFrame(() => { const z = el.querySelector('.zt'); if (z) z.style.transform = 'scaleX(0)'; }));
  const weiter = () => { q++; if (q >= N[runde]) { runde++; q = 0; } if (runde > 3) return ende(); runde === 2 ? r2() : r1(); };
  const ok = (sek, t0) => { serie++; const bonus = Math.max(0, Math.round(sek - (performance.now() - t0) / 1000)); punkte += 10 + bonus + (serie > 2 ? 5 : 0); ctx.piep(1400 + serie * 40, 0.07); };
  const r1 = () => {
    const z = zufall(); const sek = Math.max(6, 14 - q * 2 - (runde === 3 ? 0 : 0)); const t0 = performance.now();
    const falsch = new Set();
    while (falsch.size < 3) { const y = zufall().v; if (Math.abs(y - z.v) > 1e-9) falsch.add(y); }
    const opts = ctx.mischen([z.v, ...falsch]);
    const alt = runde === 3;
    el.innerHTML = `${kopf()}${zeit(sek)}<p style="font-weight:650">${alt ? 'Altes Gerät: Die Ringe sind verblasst. Welcher Wert ist es?' : 'Welchen Wert hat der Widerstand?'}</p>
      <svg viewBox="0 0 220 50" class="buehne" style="max-height:140px${alt ? ';filter:saturate(.45) brightness(1.15) sepia(.35)' : ''}">${widerstandG(50, 25, 120, z.ringe, 24)}</svg>
      <div class="wahl quer">${opts.map((v) => `<button data-v="${v}">${fmtO(v)}</button>`).join('')}</div><div class="kf"></div>`;
    starteZeit();
    el.querySelectorAll('[data-v]').forEach((b) => b.onclick = () => {
      const r = Math.abs(+b.dataset.v - z.v) < 1e-9;
      if (r) ok(sek, t0); else serie = 0;
      el.querySelectorAll('[data-v]').forEach((x) => { x.disabled = true; if (Math.abs(+x.dataset.v - z.v) < 1e-9) x.classList.add('richtig'); });
      if (!r) b.classList.add('falsch');
      const lese = `${z.ringe[0]} = ${F.find((f) => f.farbe === z.ringe[0]).ziffer}, ${z.ringe[1]} = ${F.find((f) => f.farbe === z.ringe[1]).ziffer}, ${z.ringe[2]} = mal ${de(F.find((f) => f.farbe === z.ringe[2]).multiplikator, 2)}, gold = ±5 %`;
      el.querySelector('.kf').innerHTML = `<div class="erklaer ${r ? 'ok' : 'nein'}"><b>${fmtO(z.v)}</b>: ${ctx.esc(lese)}.${alt ? ' Tipp: Bei verblassten Ringen ein Bein auslöten und mit dem Multimeter nachmessen.' : ''}</div><button class="btn breit" style="margin-top:10px">Weiter ${icon('weiter')}</button>`;
      el.querySelector('.kf .btn').onclick = weiter;
    });
  };
  const r2 = () => {
    const z = zufall(); const t0 = performance.now(); const sek = 25;
    const gesetzt = [null, null, null];
    let aktiv = 0;
    const malen = () => {
      const ringe = gesetzt.map((g) => g || '#00000000');
      el.querySelector('.rz').innerHTML = widerstandG(50, 25, 120, [...ringe, 'gold'], 24) + [0, 1, 2].map((k) => `<rect class="tap" data-r="${k}" x="${50 + 120 * 0.16 + k * 120 * 0.16 - 6}" y="5" width="${120 * 0.11 + 12}" height="40" fill="transparent" stroke="${k === aktiv ? '#fff' : 'transparent'}" stroke-width="1.5" stroke-dasharray="3 2"/>`).join('');
      el.querySelectorAll('[data-r]').forEach((r) => r.onclick = () => { aktiv = +r.dataset.r; malen(); });
    };
    el.innerHTML = `${kopf()}${zeit(sek)}<p style="font-weight:650">Färbe die Ringe für <span style="color:var(--cu2)">${fmtO(z.v)}</span>: Tippe einen Ring, dann eine Farbe.</p>
      <svg viewBox="0 0 220 50" class="buehne rz" style="max-height:140px"></svg>
      <div class="palette" style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:10px">${F.map((f) => `<button data-f="${f.farbe}" aria-label="${f.farbe}" style="min-height:48px;border-radius:10px;border:2px solid #ffffff33;background:${RING[f.farbe]};font-size:.65rem;color:${['schwarz', 'braun', 'blau', 'violett', 'rot', 'grün'].includes(f.farbe) ? '#fff' : '#111'}">${f.farbe}</button>`).join('')}</div>
      <button class="btn breit" data-p style="margin-top:10px">Prüfen</button><div class="kf"></div>`;
    malen(); starteZeit();
    el.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => {
      const f = F.find((x) => x.farbe === b.dataset.f);
      if (aktiv < 2 && f.ziffer === null) { el.querySelector('.kf').innerHTML = '<p class="melde warn">Gold und Silber gibt es nur als Multiplikator oder Toleranz.</p>'; return; }
      if (aktiv === 2 && f.multiplikator === null) { el.querySelector('.kf').innerHTML = '<p class="melde warn">Diese Farbe gibt es nicht als Multiplikator.</p>'; return; }
      gesetzt[aktiv] = f.farbe; if (aktiv < 2) aktiv++; malen(); el.querySelector('.kf').innerHTML = '';
    });
    el.querySelector('[data-p]').onclick = () => {
      if (gesetzt.includes(null)) { el.querySelector('.kf').innerHTML = '<p class="melde warn">Erst alle drei Ringe färben.</p>'; return; }
      const [a, b, c] = gesetzt.map((g) => F.find((f) => f.farbe === g));
      const v = wert(a.ziffer, b.ziffer, c.multiplikator), r = Math.abs(v - z.v) < 1e-9;
      if (r) ok(sek, t0); else serie = 0;
      el.querySelector('[data-p]').disabled = true; el.querySelectorAll('[data-f]').forEach((x) => x.disabled = true);
      el.querySelector('.kf').innerHTML = `<div class="erklaer ${r ? 'ok' : 'nein'}">${r ? '<b>Richtig gefärbt!</b>' : `<b>Deine Ringe ergeben ${fmtO(v)}.</b> Richtig: ${z.ringe.slice(0, 3).join(', ')}.`}</div><button class="btn breit" style="margin-top:10px">Weiter ${icon('weiter')}</button>`;
      el.querySelector('.kf .btn').onclick = weiter;
    };
  };
  const ende = () => {
    el.innerHTML = `<div class="karte ergebnis"><h3>${punkte} Punkte</h3><p>Ringe lesen klappt! Merkhilfe: Die ersten Ringe sind Ziffern, der dritte sagt, wie viele Nullen folgen.</p><button class="btn zweit" data-n>${icon('nochmal')} Nochmal</button></div>`;
    el.querySelector('[data-n]').onclick = () => { runde = 1; q = 0; punkte = 0; serie = 0; r1(); };
    ctx.fertig(`${punkte} Punkte im Farbring-Knacker.`);
  };
  r1();
}

const E = { karten, sortieren, paare, rechnen, platine, messen, chip, baum, fall, netz, loeten, farbcode };
export { svg };
