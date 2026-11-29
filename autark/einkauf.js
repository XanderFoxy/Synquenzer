// Autark musizieren – Einkaufsliste prüfen: Links einfügen, ASIN erkennen, gegen das Setup prüfen.
import { Z, esc, IC, L, produkte, setupGeraete, geraet, pol, dpLink, merken, toast } from './app.js';

const ARTNAME = { pd_trigger: 'PD-Trigger-Kabel', step_up_usb_a: 'Step-up-Kabel (USB-A)', kabel: 'USB-C-Kabel', adapter: 'Adapter', netzteil: 'Steckernetzteil', ladegeraet: 'USB-C-Ladegerät' };
const STUFE = { passt: ['', 'passt'], bedingt: ['gelb', 'mit Bedingung'], nein: ['rot', 'passt nicht'], unklar: ['aus', 'nicht bewertet'] };
let timer = 0;

function ausgangHtml(p) {
  const o = p.ausgang || {};
  const teile = [];
  if (o.spannung_v != null) teile.push(`<span class="marke">${L.fmt(o.spannung_v)} V</span>`);
  if (o.stufen_v) teile.push(`<span class="marke">Stufen ${o.stufen_v.join(' / ')} V</span>`);
  if (o.strom_a != null) teile.push(`<span class="marke">${L.fmt(o.strom_a, 2)} A</span>`);
  if (o.polaritaet) {
    const kl = o.polaritaet_sicherheit === 'sicher' ? 'gut' : o.polaritaet_sicherheit === 'wahrscheinlich' ? 'gelb' : 'rot';
    teile.push(`<span class="marke ${kl}"><span class="led ${kl === 'gut' ? '' : kl}"></span>${esc(L.POL[o.polaritaet] || o.polaritaet)}${o.polaritaet_sicherheit !== 'sicher' ? ' (' + esc(L.SICHER[o.polaritaet_sicherheit] || o.polaritaet_sicherheit) + ')' : ''}</span>`);
  } else if (p.art === 'pd_trigger' || p.art === 'step_up_usb_a' || p.art === 'netzteil') {
    teile.push('<span class="marke rot"><span class="led rot"></span>Polarität nicht angegeben</span>');
  }
  if (o.stecker) teile.push(`<span class="marke">${esc(o.stecker)}</span>`);
  if (o.laenge_m != null) teile.push(`<span class="marke">${L.fmt(o.laenge_m)} m</span>`);
  return `<div class="boxfakten">${teile.join('')}</div>`;
}

function namenListe(liste, feld) {
  return liste.map((x) => { const g = geraet(x.geraet); return `<li><b>${esc(g ? g.modell : x.geraet)}</b> – <span class="leise">${esc(x[feld])}</span></li>`; }).join('');
}

function bekanntHtml(p, gs) {
  const zeilen = gs.map((g) => {
    const r = L.pruefe(p, g, pol(g)); const [kl, txt] = STUFE[r.stufe];
    return `<li class="zeile2"><span class="led ${kl}"></span><div class="n"><b>${esc(g.modell)}</b> <span class="klein">${txt}</span><br><span class="klein leise">${esc(r.text)} · ${r.quelle}</span></div></li>`;
  }).join('');
  return `<article class="karte case">
    <div style="display:flex;gap:10px;align-items:flex-start"><span class="led ${gs.length && gs.some((g) => L.pruefe(p, g, pol(g)).stufe === 'passt') ? '' : 'aus'}"></span>
      <div style="flex:1;min-width:0"><h3>${esc(p.titel)}</h3><p class="klein leise">${esc(ARTNAME[p.art] || p.art)}${p.stueck > 1 ? ` · ${p.stueck} Stück` : ''} · ${esc(p.asin)}</p></div></div>
    ${ausgangHtml(p)}
    ${p.eingang ? `<p class="klein"><b>Eingang:</b> ${esc(p.eingang)}</p>` : ''}
    ${gs.length ? `<h4>Für dein Setup</h4><ul class="liste-ohne">${zeilen}</ul>` : ''}
    <details class="mehr"><summary>${IC.pfeil}Alle geprüften Geräte, Hinweise</summary>
      ${p.passt_zu.length ? `<h4>Passt zu</h4><ul class="punkte">${namenListe(p.passt_zu, 'bedingung')}</ul>` : ''}
      ${p.passt_nicht.length ? `<h4>Passt nicht zu</h4><ul class="punkte">${namenListe(p.passt_nicht, 'grund')}</ul>` : ''}
      ${p.hinweis ? `<div class="warn info">${IC.info}<div>${esc(p.hinweis)}</div></div>` : ''}
      <p class="klein leise">Bewertungen: ${esc(p.bewertung_hinweis || '–')} · Preis: ${esc(p.preis_hinweis || '–')}<br>Quelle: ${esc(p.quelle || '–')}</p>
    </details>
    <a class="linkzeile" href="${esc(dpLink(p.asin))}" target="_blank" rel="noopener noreferrer">${IC.link}<span>Produktseite ${esc(p.asin)}</span></a>
  </article>`;
}

function eigenHtml(asin, gs) {
  const e = (Z.eigen || {})[asin] || {};
  let ergebnis = '';
  if (e.v && gs.length) {
    const p = { asin, art: e.art || 'pd_trigger', passt_zu: [], passt_nicht: [], ausgang: { spannung_v: +e.v, strom_a: e.a ? +e.a : null, polaritaet: e.pol || null, polaritaet_sicherheit: e.pol ? 'wahrscheinlich' : 'unsicher', stecker: '5,5 x 2,1 mm' } };
    ergebnis = `<ul class="liste-ohne">${gs.map((g) => { const r = L.pruefe(p, g, pol(g)); const [kl, txt] = STUFE[r.stufe]; return `<li class="zeile2"><span class="led ${kl}"></span><div class="n"><b>${esc(g.modell)}</b> <span class="klein">${txt}</span><br><span class="klein leise">${esc(r.text)}</span></div></li>`; }).join('')}</ul>
      <p class="klein leise">Nach deinen Angaben berechnet, Stecker als 5,5 × 2,1 mm angenommen. Polarität vor dem Einsatz messen.</p>`;
  }
  const opt = (wert, liste) => liste.map(([v, t]) => `<option value="${v}" ${String(wert ?? '') === String(v) ? 'selected' : ''}>${t}</option>`).join('');
  return `<details class="mehr" ${e.v ? 'open' : ''}><summary>${IC.pfeil}Angaben selbst eintragen und prüfen</summary>
    <div class="raster" style="grid-template-columns:1fr 1fr;gap:8px">
      <label class="klein">Art<select class="feld" data-eigen="art" data-asin="${asin}">${opt(e.art || 'pd_trigger', [['pd_trigger', 'PD-Trigger'], ['step_up_usb_a', 'Step-up USB-A'], ['netzteil', 'Netzteil']])}</select></label>
      <label class="klein">Spannung<select class="feld" data-eigen="v" data-asin="${asin}">${opt(e.v, [['', '–'], ['5', '5 V'], ['9', '9 V'], ['12', '12 V'], ['15', '15 V'], ['20', '20 V']])}</select></label>
      <label class="klein">Polarität<select class="feld" data-eigen="pol" data-asin="${asin}">${opt(e.pol, [['', 'nicht angegeben'], ['mitte_plus', 'Mitte +'], ['mitte_minus', 'Mitte −']])}</select></label>
      <label class="klein">Strom (A)<input class="feld" type="number" step="0.1" min="0" inputmode="decimal" data-eigen="a" data-asin="${asin}" value="${esc(e.a || '')}"></label>
    </div>
    ${gs.length ? ergebnis : '<p class="klein leise">Erst Geräte ins Setup legen, dann wird hier geprüft.</p>'}
  </details>`;
}

function unbekanntHtml(a, gs) {
  return `<article class="karte">
    <div style="display:flex;gap:10px;align-items:flex-start"><span class="led aus"></span><div style="flex:1"><h3>Unbekannt: ${esc(a.asin)}</h3>
    <p class="klein leise">Nicht in der Datenbank. Die App rät nicht – ohne Produktdaten kann sie nichts zusagen.</p></div></div>
    <h4>Vor dem Kauf auf der Produktseite prüfen</h4>
    <ul class="punkte klein"><li>Ausgangsspannung genau wie am Gerät (9, 12 oder 15 V)?</li><li>Polarität ausdrücklich angegeben (Mitte + oder Mitte −)?</li>
      <li>Stecker-Maß (meist 5,5 × 2,1 mm)?</li><li>Ampere mindestens so viel wie das Gerät braucht?</li><li>Bei PD-Trigger: hat dein Ladegerät die Stufe?</li></ul>
    ${eigenHtml(a.asin, gs)}
    <a class="linkzeile" href="${esc(dpLink(a.asin))}" target="_blank" rel="noopener noreferrer">${IC.link}<span>Produktseite ${esc(a.asin)}</span></a>
  </article>`;
}

function abdeckung(gefunden, gs) {
  if (!gs.length || !gefunden.length) return '';
  const zeilen = gs.map((g) => {
    const p0 = pol(g);
    const r = gefunden.map((p) => ({ p, r: L.pruefe(p, g, p0) })).filter((x) => x.r.stufe === 'passt' || x.r.stufe === 'bedingt');
    const strom = r.filter((x) => x.p.art !== 'adapter' && x.p.art !== 'kabel');
    const best = strom.find((x) => x.r.stufe === 'passt') || strom[0] || r.find((x) => x.r.stufe === 'passt') || r[0];
    const kl = !best ? 'rot' : best.r.stufe === 'passt' ? '' : 'gelb';
    return `<li class="zeile2"><span class="led ${kl}"></span><div class="n"><b>${esc(g.modell)}</b><br><span class="klein leise">${best ? esc(best.p.titel.slice(0, 70)) + (best.r.stufe === 'bedingt' ? ' – mit Bedingung' : '') : 'Noch nichts Passendes in der Liste – siehe Einkaufszettel im Setup.'}</span></div></li>`;
  }).join('');
  return `<div class="karte case"><h3>Fürs Setup abgedeckt?</h3><ul class="liste-ohne">${zeilen}</ul></div>`;
}

function ergebnisHtml() {
  const { asins, kurz } = L.findeAsins(Z.einkauf);
  const P = produkte().produkte;
  const gs = setupGeraete();
  const bekannt = asins.map((a) => P.find((p) => p.asin === a.asin)).filter(Boolean);
  let h = '';
  if (asins.length || kurz.length) {
    h += `<p class="klein" id="einkauf-zahl"><span class="marke gut">${asins.length} erkannt</span> <span class="marke">${bekannt.length} bekannt</span> <span class="marke ${asins.length - bekannt.length ? 'gelb' : ''}">${asins.length - bekannt.length} unbekannt</span></p>`;
  }
  if (kurz.length) h += `<div class="warn gelb">${IC.warn}<div>${kurz.length} Kurzlink${kurz.length > 1 ? 's' : ''} (z. B. ${esc(kurz[0].slice(0, 40))}) kann die App ohne Server nicht auflösen. Link im Browser öffnen und die lange Adresse mit „/dp/…“ einfügen.</div></div>`;
  if (!gs.length && asins.length) h += `<div class="warn info">${IC.info}<div>Tipp: Mit Geräten im Setup steht bei jedem Produkt „passt“ oder „passt nicht“ für genau deine Geräte.</div></div>`;
  h += abdeckung(bekannt, gs);
  h += `<div class="raster drei">${asins.map((a) => { const p = P.find((x) => x.asin === a.asin); return p ? bekanntHtml(p, gs) : unbekanntHtml(a, gs); }).join('')}</div>`;
  return h;
}

export async function zeige(el) {
  const P = produkte().produkte;
  el.innerHTML = `<h2>Einkaufsliste prüfen</h2>
    <p class="unter">Produkt-Links einfügen – die App erkennt die Artikelnummer (ASIN) und zeigt, für welches Gerät es passt.</p>
    <div class="karte case">
      <label for="einkauf-feld" class="klein leise">Links oder Artikelnummern, eine pro Zeile</label>
      <textarea class="feld" id="einkauf-feld" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="https://www.amazon.de/dp/B0…">${esc(Z.einkauf || '')}</textarea>
      <div class="knopfreihe">
        <button type="button" class="btn haupt" id="einkauf-pruefen">${IC.ok}Prüfen</button>
        <button type="button" class="btn" id="einkauf-beispiel">${IC.plus}Beispiel-Liste</button>
        <button type="button" class="btn rand" id="einkauf-leeren">${IC.muell}Leeren</button>
      </div>
      <p class="klein leise">Links werden nur auf diesem Gerät ausgewertet. Produktseiten öffnen ohne Partner-Kennung. ${P.length} Produkte in der Datenbank.</p>
    </div>
    <div id="einkauf-erg">${ergebnisHtml()}</div>`;
  const f = el.querySelector('#einkauf-feld'); const erg = el.querySelector('#einkauf-erg');
  const neu = () => { Z.einkauf = f.value; merken(); erg.innerHTML = ergebnisHtml(); };
  f.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(neu, 350); });
  el.querySelector('#einkauf-pruefen').addEventListener('click', () => { neu(); const n = L.findeAsins(f.value).asins.length; toast(n ? `${n} Artikel erkannt` : 'Keine Artikelnummer gefunden'); });
  el.querySelector('#einkauf-beispiel').addEventListener('click', () => {
    f.value = P.filter((p) => p.herkunft === 'einkaufskorb').map((p) => p.link).join('\n'); neu();
  });
  el.querySelector('#einkauf-leeren').addEventListener('click', () => { f.value = ''; neu(); });
  erg.addEventListener('change', (e) => {
    const t = e.target.closest('[data-eigen]'); if (!t) return;
    Z.eigen = Z.eigen || {}; const o = Z.eigen[t.dataset.asin] = Z.eigen[t.dataset.asin] || {};
    o[t.dataset.eigen] = t.value; merken(); erg.innerHTML = ergebnisHtml();
  });
}
