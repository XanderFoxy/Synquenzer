// Autark musizieren – Powerbank-Rechner: Watt summieren, Stunden wählen, nötige Wh und passende Bank mit festen PD-Stufen.
import { Z, esc, IC, L, lade, setupGeraete, pol, merken, linkHtml } from './app.js';

const STATUS = {
  passt: ['gut', 'passt (1 Stück)'], mehrere: ['gelb', 'mehrere Stück nötig'], teilweise: ['rot', 'nicht für alle Geräte'], nein: ['rot', 'ungeeignet'], leer: ['', '–'],
};
const EIGNUNG = {
  empfohlen_guenstig: 'Empfehlung günstig', empfohlen_mittel: 'Empfehlung mittel', empfohlen_beste: 'Empfehlung beste',
  geeignet_teilweise_belegt: 'nur teilweise belegt', unbelegt_12V: '12 V nicht belegt', falle_kein_12V_an_usb_c: 'Falle: kein 12 V an USB-C',
};

function grund(b, m) {
  if (b.weg === 'ac') return m.ports_app.some((p) => p.typ === 'AC') ? 'Steckdose zu klein' : 'braucht 230 V (Netzteil im Gerät oder Sonderspannung)';
  if (b.weg === 'unklar') return 'Spannung nicht belegt';
  if (b.weg === 'pd') return `keine belegte feste ${L.fmt(b.v)}-V-Stufe${b.a ? ` mit ${L.fmt(b.a, 2)} A` : ''} an USB-C`;
  return 'kein passender Ausgang';
}

function bankHtml(r, stunden) {
  const m = r.m; const [kl, txt] = STATUS[r.status];
  const laufAnteil = r.laufzeit1 != null ? Math.min(1, r.laufzeit1 / Math.max(stunden, 0.1)) : 0;
  const ports = r.zuordnung.map((z) => `<li><b>${esc((z.port.bank && r.stueck > 1 ? 'Bank ' + z.port.bank + ' · ' : '') + z.port.name)}</b><span>${z.geraete.map((x) => `${esc(x.b.name)} <span class="leise">(${esc(x.wie.text)}${x.wie.hinweis ? '; ' + esc(x.wie.hinweis) : ''})</span>`).join(', ')}</span></li>`).join('');
  return `<article class="karte bank">
    <div class="kopf2"><span class="led ${kl === 'gut' ? '' : kl}"></span><div class="n"><h3>${esc(m.name)}</h3>
      <p class="klein leise">${m.kapazitaet_wh != null ? L.fmt(m.kapazitaet_wh) + ' Wh' : 'Wh nicht belegt'} · ${m.gewicht_g ? L.fmt(m.gewicht_g / 1000, 2) + ' kg' : 'Gewicht ?'} · ${esc(m.preis_ca_eur ? 'ca. ' + m.preis_ca_eur + ' €' : 'Preis offen')}</p></div></div>
    <div class="boxfakten"><span class="marke ${kl}">${txt}${r.status === 'mehrere' ? ': ' + r.stueck + ' Stück' : ''}</span>
      ${EIGNUNG[m.eignung] ? `<span class="marke ${/falle|unbelegt/.test(m.eignung) ? 'rot' : /teilweise/.test(m.eignung) ? 'gelb' : 'blau'}">${esc(EIGNUNG[m.eignung])}</span>` : ''}
      ${r.flug === true ? '<span class="marke">unter 100 Wh: Handgepäck</span>' : r.flug === false ? '<span class="marke gelb">über 100 Wh: nicht ins Flugzeug ohne Genehmigung</span>' : ''}</div>
    ${r.laufzeit1 != null && r.last > 0 ? `<p class="klein">Ein Stück hält bei ${L.fmt(r.last)} W etwa <b class="mono">${L.fmt(r.laufzeit1)} h</b>${r.stueck > 1 ? `, ${r.stueck} Stück etwa <b class="mono">${L.fmt(r.laufzeit)} h</b>` : ''}.</p>
      <div class="balken ${laufAnteil >= 1 ? '' : laufAnteil >= 0.6 ? 'knapp' : 'zuwenig'}"><i style="transform:scaleX(${laufAnteil.toFixed(3)})"></i></div>` : ''}
    ${ports ? `<h4>So anschließen</h4><ul class="ports">${ports}</ul>` : ''}
    ${r.nie.length ? `<div class="warn rot">${IC.warn}<div>Kann nicht versorgen: ${r.nie.map((b) => `${esc(b.name)} (${esc(grund(b, m))})`).join('; ')}.</div></div>` : ''}
    ${r.fehlt.length ? `<div class="warn gelb">${IC.warn}<div>Auch mit ${r.stueck} Stück fehlen Ausgänge für: ${r.fehlt.map((b) => esc(b.name)).join(', ')}.</div></div>` : ''}
    ${!r.gesamtOk ? `<div class="warn gelb">${IC.warn}<div>Gesamtleistung ${L.fmt(r.last)} W über der Angabe der Bank (${esc(m.gesamt_w)} W).</div></div>` : ''}
    <details class="mehr"><summary>${IC.pfeil}Ausgänge, Hinweise, Quellen</summary>
      <ul class="ports">${m.ports_app.map((p) => `<li><b>${esc(p.name)}</b><span>${p.typ === 'AC' ? '230 V' : p.stufen.length ? p.stufen.map((s) => `${L.fmt(s.v)} V/${L.fmt(s.a, 2)} A`).join(' · ') : 'Stufen nicht belegt'}${p.max_w ? ` · max. ${L.fmt(p.max_w)} W` : ''}${p.hinweis ? `<br><span class="leise">${esc(p.hinweis)}</span>` : ''}</span></li>`).join('')}</ul>
      ${m.gleichzeitig_hinweis ? `<p class="klein">${esc(m.gleichzeitig_hinweis)}</p>` : ''}
      ${m.pass_through ? `<p class="klein"><b>Laden während des Spielens:</b> ${esc(m.pass_through)}</p>` : ''}
      ${m.luefter ? `<p class="klein"><b>Lüfter:</b> ${esc(m.luefter)}</p>` : ''}
      ${m.messwert ? `<p class="klein"><b>Messung:</b> ${esc(m.messwert)}</p>` : ''}
      ${m.sicherheit ? `<p class="klein leise">${esc(m.sicherheit)}</p>` : ''}
      <ul class="quellen">${(m.quellen || []).map((q) => `<li>${linkHtml(q)}</li>`).join('')}</ul>
    </details>
  </article>`;
}

export async function zeige(el) {
  const pb = await lade('powerbanks');
  const gs = setupGeraete();
  const zeilen = gs.map((g) => {
    const b = L.bedarfGeraet(g, pol(g), Z.w[g.id]);
    const an = !Z.aus[g.id];
    return `<div class="zeile2"><input type="checkbox" ${an ? 'checked' : ''} data-an="${esc(g.id)}" aria-label="${esc(g.modell)} mitrechnen">
      <div class="n"><b>${esc(g.modell)}</b><br><span class="klein leise">${esc(L.stufenText(L.weg(g)))}${b.w_art === 'netzteil' ? ' · Netzteil-Nennwert' : b.w_art === 'eigen' ? ' · eigener Wert' : ''}</span></div>
      <input class="feld zahlfeld" type="number" inputmode="decimal" min="0" step="0.5" data-w="${esc(g.id)}" value="${b.w != null ? b.w : ''}" placeholder="?" aria-label="Watt ${esc(g.modell)}"><span class="leise">W</span></div>`;
  }).join('');
  el.innerHTML = `<h2>Powerbank-Rechner</h2>
    <p class="unter">Watt deiner Geräte, Spieldauer wählen – die App sucht Banken mit den nötigen festen Stufen (9, 12, 15 V).</p>
    <div class="karte case">
      <h3>Deine Geräte</h3>
      ${gs.length ? `<div class="zeilen">${zeilen}</div><p class="klein leise">Vorgabe sind Nennwerte vom Netzteil oder Datenblatt – im Betrieb ist es oft weniger. Eigene Messwerte einfach eintragen.</p>`
        : `<p class="leise">Noch keine Geräte im Setup.</p><button type="button" class="btn" data-aktion="gehe" data-b="setup">${IC.setup}Geräte wählen</button>`}
      <label class="zeile"><input type="checkbox" id="handy" ${Z.handy ? 'checked' : ''}> Handy einmal voll laden (ca. ${esc(pb.verbrauch_beispiel.handy_wh)} Wh)</label>
      <h4>Spieldauer</h4>
      <div style="display:flex;align-items:center;gap:12px"><span class="gross" id="std-anz">${L.fmt(Z.stunden)} h</span>
        <input type="range" id="stunden" min="0.5" max="8" step="0.5" value="${Z.stunden}" aria-label="Spieldauer in Stunden"></div>
    </div>
    <div id="rechner-erg"></div>
    <details class="karte mehr" style="margin-top:12px"><summary>${IC.pfeil}Regeln für Powerbanks</summary>
      ${pb.regeln.map((r) => `<h4>${esc(r.titel)}</h4><p class="klein">${esc(r.text)}</p>${(r.quellen || []).map(linkHtml).join('')}`).join('')}
      <h4>Fallen</h4><ul class="punkte klein">${pb.fallen.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <h4>Ehrlich gesagt</h4><ul class="punkte klein">${pb.ehrlich.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
    </details>`;
  const erg = el.querySelector('#rechner-erg');
  const rechne = () => {
    const aktiv = gs.filter((g) => !Z.aus[g.id]);
    const bed = aktiv.map((g) => L.bedarfGeraet(g, pol(g), Z.w[g.id]));
    const handyWh = Z.handy ? pb.verbrauch_beispiel.handy_wh : 0;
    const fPb = pb.verbrauch_beispiel.nutzbar_faktor_powerbank || 0.8;
    const fPs = pb.verbrauch_beispiel.nutzbar_faktor_powerstation || 0.85;
    const last = bed.reduce((s, b) => s + (b.w || 0), 0);
    const unbek = bed.filter((b) => b.w == null);
    const nennWh = (last * Z.stunden + handyWh) / fPb;
    const banken = pb.modelle.map((m) => L.bewerte(m, bed, Z.stunden, handyWh, fPb))
      .sort((a, b) => L.STATUS_RANG[a.status] - L.STATUS_RANG[b.status] || a.stueck - b.stueck || L.preisZahl(a.m.preis_ca_eur) - L.preisZahl(b.m.preis_ca_eur));
    const stationen = pb.alternative_powerstation.modelle.map((m) => L.bewerte(m, bed, Z.stunden, handyWh, fPs))
      .sort((a, b) => L.STATUS_RANG[a.status] - L.STATUS_RANG[b.status] || a.stueck - b.stueck);
    const stufen = {};
    for (const b of bed) { const t = L.stufenText(b); stufen[t] = (stufen[t] || 0) + 1; }
    const beste = banken.find((r) => r.status === 'passt');
    const mehr = banken.find((r) => r.status === 'mehrere');
    const stBeste = stationen.find((r) => r.status === 'passt');
    let empf = '';
    if (!bed.length) empf = '<p class="leise">Geräte im Setup wählen oder anhaken.</p>';
    else if (beste) empf = `<p><b>${esc(beste.m.name)}</b> reicht: etwa ${L.fmt(beste.laufzeit1)} h bei ${L.fmt(last)} W.</p>`;
    else if (mehr && (!stBeste || mehr.stueck <= 2)) empf = `<p><b>${mehr.stueck}× ${esc(mehr.m.name)}</b> – eine allein schafft Ausgänge oder Dauer nicht.</p>${stBeste ? `<p class="klein">Oder eine Powerstation: <b>${esc(stBeste.m.name)}</b>.</p>` : ''}`;
    else if (stBeste) empf = `<p>Für diese Last ist eine <b>Powerstation</b> sinnvoller: <b>${esc(stBeste.m.name)}</b> (etwa ${L.fmt(stBeste.laufzeit1)} h).</p>${mehr ? `<p class="klein">Mit Powerbanks: ${mehr.stueck}× ${esc(mehr.m.name)}.</p>` : ''}`;
    else empf = `<p>Keine Bank deckt alle Geräte ab. Geräte auf mehrere Quellen verteilen oder Batterien nutzen – Details unten.</p>`;
    erg.innerHTML = `<div class="karte case">
      <div class="uebersicht">
        <div class="wert"><b>${L.fmt(last)} W</b><span>Last${unbek.length ? ` (+${unbek.length} ohne Wert)` : ''}</span></div>
        <div class="wert"><b>${L.fmt(last * Z.stunden + handyWh, 0)} Wh</b><span>Verbrauch</span></div>
        <div class="wert"><b>${L.fmt(nennWh, 0)} Wh</b><span>Nennkapazität nötig</span></div>
      </div>
      <p class="klein leise">Nennkapazität = (Watt × Stunden${handyWh ? ' + Handy' : ''}) ÷ ${String(fPb).replace('.', ',')} – rund 20 % gehen beim Umwandeln verloren. ${nennWh > 100 ? 'Über 100 Wh: mehrere Banken oder Powerstation.' : ''}</p>
      ${Object.keys(stufen).length ? `<h4>Feste Stufen, die gebraucht werden</h4><div class="stufen">${Object.entries(stufen).map(([t, n]) => `<span class="marke">${esc(t)} <b class="mono">×${n}</b></span>`).join('')}</div>` : ''}
      ${unbek.length ? `<div class="warn gelb">${IC.warn}<div>Ohne Wattangabe nicht mitgerechnet: ${unbek.map((b) => esc(b.name)).join(', ')}. Wert vom Typenschild eintragen.</div></div>` : ''}
      <h4>Empfehlung</h4>${empf}
    </div>
    <h3 class="titel2" style="margin-top:16px">Powerbanks</h3>
    <div class="raster drei">${banken.map((r) => bankHtml(r, Z.stunden)).join('')}</div>
    <h3 class="titel2" style="margin-top:16px">Powerstations</h3>
    <p class="klein leise">${esc(pb.alternative_powerstation.warum)}</p>
    <div class="raster drei">${stationen.map((r) => bankHtml(r, Z.stunden)).join('')}</div>
    <p class="klein leise">${esc(pb.alternative_powerstation.kabel)}</p>`;
  };
  rechne();
  const st = el.querySelector('#stunden'); const anz = el.querySelector('#std-anz');
  st.addEventListener('input', () => { Z.stunden = +st.value; anz.textContent = L.fmt(Z.stunden) + ' h'; });
  st.addEventListener('change', () => { merken(); rechne(); });
  let t = 0;
  st.addEventListener('input', () => { clearTimeout(t); t = setTimeout(rechne, 120); });
  el.querySelector('#handy').addEventListener('change', (e) => { Z.handy = e.target.checked; merken(); rechne(); });
  // Zuweisung statt addEventListener: der Bereich wird bei jedem Öffnen neu gezeichnet
  el.onchange = (e) => {
    const an = e.target.closest('[data-an]');
    if (an) { if (an.checked) delete Z.aus[an.dataset.an]; else Z.aus[an.dataset.an] = true; merken(); rechne(); }
  };
  el.oninput = (e) => {
    const w = e.target.closest('[data-w]'); if (!w) return;
    const v = parseFloat(String(w.value).replace(',', '.'));
    if (isFinite(v) && v >= 0) Z.w[w.dataset.w] = v; else delete Z.w[w.dataset.w];
    merken(); clearTimeout(t); t = setTimeout(rechne, 200);
  };
}
