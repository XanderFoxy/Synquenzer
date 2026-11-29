// Autark musizieren – Boxen-Vergleich mit Filtern und Empfehlung für Straßenmusik.
import { Z, esc, IC, L, lade, setupGeraete, merken, linkHtml, toast, geaendert } from './app.js';

let D = null;
const GRUPPE_KL = { klein_usb: 'blau', strasse_batterie: 'gelb', akku_pa: 'gut', netz_studio: 'rot' };

function info(b) {
  const ak = b.akku || {};
  const akku = ak.vorhanden === true || ak.vorhanden === 'Batteriefach';
  const lz = ak.laufzeit_h ? Math.max(...Object.values(ak.laufzeit_h).filter((x) => typeof x === 'number')) : null;
  const ein = (b.eingaenge || []).join(' ');
  const spl = b.max_spl_db || {};
  const db = spl.gemessen ?? spl.datenblatt ?? null;
  const dbArt = spl.gemessen != null ? 'gemessen' : spl.datenblatt != null ? 'Datenblatt' : null;
  const st = D.einordnung.strassenzug;
  const strasse = st.reicht.includes(b.id) ? 'reicht' : st.reicht_aber.some((x) => x.id === b.id) ? 'reicht_aber' : st.knapp.includes(b.id) ? 'knapp' : 'nicht';
  const preis = Array.isArray(b.preis_neu_ca_eur) ? b.preis_neu_ca_eur : null;
  const kg = Array.isArray(b.gewicht_kg) ? b.gewicht_kg[0] : b.gewicht_kg;
  return {
    akku, akkuText: ak.vorhanden === true ? 'Akku' : ak.vorhanden === 'Batteriefach' ? 'AA-Batterien' : 'kein Akku', lz,
    usbc: b.laden && b.laden.usb_c === true, bt: /^ja/i.test(b.bluetooth || ''),
    klinke: /Klinke|6,3|3,5|AUX|INST|GUITAR|Gitarre|Line/i.test(ein), xlr: /XLR|Kombi/i.test(ein), line: /Line|6,3|XLR|Kombi/i.test(ein),
    db, dbArt, strasse, preis, kg,
  };
}

function passtFilter(b, i) {
  const f = Z.bf || {};
  if (f.akku && !i.akku) return false;
  if (f.usbc && !i.usbc) return false;
  if (f.bt && !i.bt) return false;
  if (f.klinke && !i.klinke) return false;
  if (f.xlr && !i.xlr) return false;
  if (f.laut === 'strasse' && !(i.strasse === 'reicht' || i.strasse === 'reicht_aber')) return false;
  if (f.laut === 'knapp' && i.strasse === 'nicht') return false;
  if (f.preis && f.preis < 1200 && (!i.preis || i.preis[0] > f.preis)) return false;
  return true;
}

const STR = { reicht: ['gut', 'reicht für Straße/Platz'], reicht_aber: ['gelb', 'laut genug, mit Haken'], knapp: ['gelb', 'knapp für Straße'], nicht: ['', 'für kleinen Kreis'] };

function boxKarte(b, i) {
  const [skl, stxt] = STR[i.strasse];
  const aber = D.einordnung.strassenzug.reicht_aber.find((x) => x.id === b.id);
  const gruppe = D.gruppen.find((g) => g.id === b.gruppe);
  const meine = Z.box === b.id;
  return `<article class="karte ${meine ? 'case' : ''}" data-box="${esc(b.id)}">
    <div style="display:flex;gap:10px;align-items:flex-start"><span class="art-lautsprecher">${geraetSymKlein()}</span>
      <div style="flex:1;min-width:0"><h3>${esc(b.name)}</h3><p class="klein leise">${esc(b.typ_generisch || '')}</p></div></div>
    <div class="boxfakten">
      <span class="marke ${GRUPPE_KL[b.gruppe] || ''}">${esc(gruppe ? gruppe.titel : b.gruppe)}</span>
      <span class="marke ${skl}">${skl ? `<span class="led ${skl === 'gut' ? '' : skl}"></span>` : ''}${esc(stxt)}</span>
    </div>
    <div class="boxfakten">
      <span class="marke ${i.akku ? 'gut' : 'rot'}">${esc(i.akkuText)}${i.lz ? ` bis ${L.fmt(i.lz)} h` : ''}</span>
      <span class="marke ${i.usbc ? 'gut' : ''}">USB-C-Laden ${i.usbc ? 'ja' : b.laden && b.laden.usb_c === false ? 'nein' : '?'}</span>
      <span class="marke ${i.bt ? 'blau' : ''}">Bluetooth ${i.bt ? 'ja' : 'nein'}</span>
      <span class="marke">${i.db != null ? `${L.fmt(i.db)} dB <span class="leise">(${esc(i.dbArt)})</span>` : 'dB nicht belegt'}</span>
      ${b.leistung_w && b.leistung_w.wert != null ? `<span class="marke">${Array.isArray(b.leistung_w.wert) ? b.leistung_w.wert.join('–') : L.fmt(b.leistung_w.wert)} W</span>` : ''}
      <span class="marke">${i.kg != null ? L.fmt(i.kg, 1) + ' kg' : 'Gewicht ?'}</span>
      <span class="marke">${i.preis ? (i.preis[0] === i.preis[1] ? 'ca. ' + i.preis[0] : i.preis[0] + '–' + i.preis[1]) + ' €' : 'Preis offen'}</span>
    </div>
    <p class="klein"><b>Eingänge:</b> ${esc((b.eingaenge || []).join(' · ') || '–')}</p>
    <p class="klein"><b>Ohne Steckdose:</b> ${esc(b.autark || '–')}</p>
    ${aber ? `<div class="warn gelb">${IC.warn}<div>${esc(aber.warum)}</div></div>` : ''}
    <div class="knopfreihe"><button type="button" class="btn klein ${meine ? 'haupt' : ''}" data-meinebox="${esc(b.id)}" aria-pressed="${meine}">${meine ? IC.ok + 'Meine Box' : IC.plus + 'Als meine Box'}</button></div>
    <details class="mehr"><summary>${IC.pfeil}Stärken, Schwächen, Quellen</summary>
      <h4>Stärken</h4><ul class="punkte klein">${(b.staerken || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <h4>Schwächen</h4><ul class="punkte klein">${(b.schwaechen || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${b.effekte_eingebaut ? `<p class="klein"><b>Effekte:</b> ${esc(b.effekte_eingebaut)}</p>` : ''}
      ${b.laden && b.laden.text ? `<p class="klein"><b>Laden:</b> ${esc(b.laden.text)}</p>` : ''}
      ${b.max_spl_db && b.max_spl_db.messart ? `<p class="klein leise"><b>Messart dB:</b> ${esc(b.max_spl_db.messart)}</p>` : ''}
      ${b.gebraucht_ca_eur ? `<p class="klein leise">Gebraucht ca. ${b.gebraucht_ca_eur.join('–')} € – ${esc(b.gebraucht_hinweis || '')}</p>` : ''}
      ${b.preis_hinweis ? `<p class="klein leise">Preis: ${esc(b.preis_hinweis)}</p>` : ''}
      ${(b.sicherheit || []).length ? `<ul class="punkte klein">${b.sicherheit.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <ul class="quellen">${(b.quellen || []).map((q) => `<li>${linkHtml(q)}</li>`).join('')}</ul>
    </details>
  </article>`;
}
const geraetSymKlein = () => `<svg class="gsym" viewBox="0 0 64 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="16" y="2" width="32" height="36" rx="4"/><circle cx="32" cy="24" r="9"/><circle cx="32" cy="24" r="3"/><circle cx="32" cy="9" r="3"/></g></svg>`;

function name(id) { const b = D.geraete.find((x) => x.id === id); return b ? b.name : id; }

function empfehlungHtml() {
  const e = D.einordnung; const st = e.strassenzug; const sm = e.setup_effekt_mischpult_box; const rg = e.strassenmusik_regeln;
  const hatPult = setupGeraete().some((g) => g.art === 'mischpult' || g.art === 'audio_interface' || g.art === 'gesangseffekt');
  return `<div class="karte case">
    <h3>Empfehlung für Straßenmusik</h3>
    <p class="klein">${esc(st.text)}</p>
    <h4>Reicht für einen Straßenzug</h4><div class="chips">${st.reicht.map((id) => `<button type="button" class="chip" data-springe="${esc(id)}">${esc(name(id))}</button>`).join('')}</div>
    ${st.knapp.length ? `<h4>Knapp</h4><div class="chips">${st.knapp.map((id) => `<button type="button" class="chip" data-springe="${esc(id)}">${esc(name(id))}</button>`).join('')}</div>` : ''}
    <h4>${hatPult ? 'Dein Setup hat Mischpult/Effekt: ' : ''}${esc(sm.titel)}</h4>
    <p class="klein">${esc(sm.regel)}</p>
    <ol class="schritte klein">${sm.empfehlungen.map((x) => `<li><b>${esc(name(x.id))}</b>${x.rang === 'klein' ? ' <span class="marke">klein</span>' : ''} – ${esc(x.warum)}</li>`).join('')}</ol>
    <details class="mehr"><summary>${IC.pfeil}Kabel vom Mischpult zur Box</summary><ul class="punkte klein">${sm.kabel.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></details>
    <div class="warn gelb">${IC.warn}<div><b>${esc(rg.titel)}:</b> ${esc(rg.text)}</div></div>
    <details class="mehr"><summary>${IC.pfeil}Beispiele aus Städten</summary>
      <ul class="liste-ohne">${rg.beispiele.map((b) => `<li class="klein"><b>${esc(b.ort)}:</b> ${esc(b.regel)}${linkHtml(b.quelle)}</li>`).join('')}</ul>
      <p class="klein">${esc(rg.tipp || '')}</p>${rg.ratgeber ? linkHtml(rg.ratgeber) : ''}
    </details>
  </div>`;
}

function filterHtml() {
  const f = Z.bf || {};
  const chip = (k, t) => `<button type="button" class="chip" data-filter="${k}" aria-pressed="${!!f[k]}">${t}</button>`;
  const preise = D.geraete.map((b) => (Array.isArray(b.preis_neu_ca_eur) ? b.preis_neu_ca_eur[0] : null)).filter((x) => x != null);
  const max = Math.ceil(Math.max(...preise) / 50) * 50 + 50;
  const pw = f.preis && f.preis < max ? f.preis : max;
  return `<div class="filterleiste"><div class="chips">
      ${chip('akku', 'Akku/Batterie')}${chip('usbc', 'USB-C-Laden')}${chip('bt', 'Bluetooth')}${chip('klinke', 'Klinke')}${chip('xlr', 'Mikrofon (XLR)')}
    </div>
    <div class="raster" style="grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
      <label class="klein leise">Lautstärke<select class="feld" id="f-laut">
        <option value="" ${!f.laut ? 'selected' : ''}>alle</option><option value="knapp" ${f.laut === 'knapp' ? 'selected' : ''}>mindestens knapp für Straße</option><option value="strasse" ${f.laut === 'strasse' ? 'selected' : ''}>reicht für Straße</option></select></label>
      <label class="klein leise">Sortieren<select class="feld" id="f-sort">
        <option value="" ${!f.sort ? 'selected' : ''}>nach Gruppe</option><option value="laut" ${f.sort === 'laut' ? 'selected' : ''}>lauteste zuerst</option><option value="preis" ${f.sort === 'preis' ? 'selected' : ''}>günstigste zuerst</option><option value="kg" ${f.sort === 'kg' ? 'selected' : ''}>leichteste zuerst</option></select></label>
    </div>
    <label class="klein leise" for="f-preis">Preis bis <b class="mono" id="f-preis-anz">${pw >= max ? 'egal' : pw + ' €'}</b></label>
    <input type="range" id="f-preis" min="100" max="${max}" step="50" value="${pw}" data-max="${max}" aria-label="Höchstpreis">
  </div>`;
}

function listeHtml() {
  const f = Z.bf || {};
  let liste = D.geraete.map((b) => ({ b, i: info(b) })).filter((x) => passtFilter(x.b, x.i));
  const RANG = { reicht: 0, reicht_aber: 1, knapp: 2, nicht: 3 };
  if (f.sort === 'laut') liste.sort((a, b) => (b.i.db ?? -1) - (a.i.db ?? -1) || RANG[a.i.strasse] - RANG[b.i.strasse]);
  else if (f.sort === 'preis') liste.sort((a, b) => (a.i.preis ? a.i.preis[0] : 1e6) - (b.i.preis ? b.i.preis[0] : 1e6));
  else if (f.sort === 'kg') liste.sort((a, b) => (a.i.kg ?? 1e6) - (b.i.kg ?? 1e6));
  return `<p class="klein leise" id="boxen-zahl">${liste.length} von ${D.geraete.length} Boxen</p>
    ${liste.length ? `<div class="raster drei">${liste.map((x) => boxKarte(x.b, x.i)).join('')}</div>` : '<div class="karte leer"><p>Keine Box passt zu allen Filtern.</p></div>'}`;
}

function vergleicheHtml() {
  const e = D.einordnung; const lz = e.lautstaerke_lesen;
  const block = (o, ohne = []) => `<details class="karte mehr"><summary>${IC.pfeil}${esc(o.titel)}</summary>${Object.entries(o).filter(([k, v]) => k !== 'titel' && !ohne.includes(k) && typeof v === 'string').map(([k, v]) => `<p class="klein"><b>${esc(k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()))}:</b> ${esc(v)}</p>`).join('')}</details>`;
  return `<h3 class="titel2" style="margin-top:16px">Gut zu wissen</h3>
    <details class="karte mehr"><summary>${IC.pfeil}${esc(lz.titel)}</summary><ul class="punkte klein">${lz.punkte.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <h4>Gemessene Maximalpegel (gleiches Verfahren)</h4><ul class="liste-ohne klein">${lz.rtings_rangliste.map((r) => `<li><b class="mono">${L.fmt(r.db)} dB</b> ${esc(name(r.id))}</li>`).join('')}</ul>${(lz.quellen || []).map(linkHtml).join('')}</details>
    ${block(e.minirig_vs_iloud)}
    ${block(e.minirig_vs_cubes, ['welcher_mini_cube'])}
    <details class="karte mehr"><summary>${IC.pfeil}${esc(e.warum_teuer.titel)}</summary><ul class="punkte klein">${e.warum_teuer.punkte.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><p class="klein leise">${esc(e.warum_teuer.hinweis || '')}</p></details>
    <details class="karte mehr"><summary>${IC.pfeil}${esc(e.wo_guenstig.titel)}</summary><ul class="liste-ohne">${e.wo_guenstig.punkte.map((p) => `<li class="klein">${esc(p.text)}${(p.quellen || []).map(linkHtml).join('')}</li>`).join('')}</ul></details>
    <ul class="punkte klein leise">${D.ehrlich.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
}

export async function zeige(el) {
  D = await lade('boxen');
  Z.bf = Z.bf || {};
  el.innerHTML = `<h2>Boxen-Vergleich</h2>
    <p class="unter">Tragbare Boxen und Akku-Verstärker – filtern, vergleichen, eine als „meine Box“ in den Signalweg legen.</p>
    ${empfehlungHtml()}
    ${filterHtml()}
    <div id="boxen-liste">${listeHtml()}</div>
    ${vergleicheHtml()}`;
  const liste = el.querySelector('#boxen-liste');
  const neu = () => { merken(); liste.innerHTML = listeHtml(); };
  el.onclick = (e) => {
    const f = e.target.closest('[data-filter]');
    if (f) { const k = f.dataset.filter; Z.bf[k] = !Z.bf[k]; f.setAttribute('aria-pressed', String(!!Z.bf[k])); neu(); return; }
    const m = e.target.closest('[data-meinebox]');
    if (m) { Z.box = Z.box === m.dataset.meinebox ? null : m.dataset.meinebox; geaendert(); neu(); toast(Z.box ? `${name(Z.box)} ist jetzt deine Box` : 'Box abgewählt'); return; }
    const s = e.target.closest('[data-springe]');
    if (s) {
      let k = el.querySelector(`[data-box="${CSS.escape(s.dataset.springe)}"]`);
      if (!k) { Z.bf = {}; el.querySelector('.filterleiste').outerHTML = filterHtml(); neu(); bindeFilter(); k = el.querySelector(`[data-box="${CSS.escape(s.dataset.springe)}"]`); }
      if (k) k.scrollIntoView({ block: 'start', behavior: Z.ruhig ? 'auto' : 'smooth' });
    }
  };
  const bindeFilter = () => {
    el.querySelector('#f-laut').onchange = (e) => { Z.bf.laut = e.target.value || null; neu(); };
    el.querySelector('#f-sort').onchange = (e) => { Z.bf.sort = e.target.value || null; neu(); };
    const p = el.querySelector('#f-preis'); const a = el.querySelector('#f-preis-anz');
    p.oninput = () => { const v = +p.value; a.textContent = v >= +p.dataset.max ? 'egal' : v + ' €'; };
    p.onchange = () => { const v = +p.value; Z.bf.preis = v >= +p.dataset.max ? null : v; neu(); };
  };
  bindeFilter();
}
