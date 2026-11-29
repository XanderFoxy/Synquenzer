
/* ---------- Speicher-Code: ein Code für alle angeschlossenen Apps (Cloud-Speicher, Anleitung: EINBAU.md beim Speicher-Baustein) ----------
   Angeschlossen = Eintrag in APPS hat sync: '<Name der App im Speicher>' (genau der Name aus Speicher.start({ app })).
   Nur diese Kacheln bekommen #sync=CODE an den Link – nur im #-Teil, der nie an einen Server geht; die App nimmt ihn sofort
   aus der Adresse. Apps ohne Speicher-Baustein ließen den Code in der Adresszeile stehen (Gefahr beim Teilen), darum nicht dort. */
const SP_ADR = 'https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher?forceFunctionRegion=eu-central-1';
const SP_ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', SP_K = 'speicher-code';
const SYNC = LISTE.filter(a => a.sync);
const spaeterSp = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 2000 }) : setTimeout(f, 400));
// Code prüfen wie der Server: 28 Zeichen + 2 Prüfzeichen (erkennt jeden Tippfehler und jeden Dreher). O = 0, I/L = 1, U = V.
const spRoh = x => String(x || '').toUpperCase().replace(/[\s\-_.‐-―]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
function spNorm(x) {
  const s = spRoh(x);
  if (!/^[0-9A-HJKMNP-TV-Z]{30}$/.test(s)) return null;
  let c = 0; for (const ch of s.slice(0, 28)) c = (c * 32 + SP_ABC.indexOf(ch)) % 1021;
  return SP_ABC[c >> 5] + SP_ABC[c & 31] === s.slice(28) ? s : null;
}
const spZeige = c => (c ? c.replace(/(.{5})(?=.)/g, '$1-') : '');
let spCode = null, spStand = null, spLaeuft = null, spFrisch = false;
try { spCode = spNorm(localStorage.getItem(SP_K)); } catch (e) {}
// Die Übersicht selbst mit #sync=CODE geöffnet (z. B. zweites Gerät): übernehmen und sofort aus der Adresse nehmen
if (/(^|&)sync=/.test(location.hash.slice(1))) {
  const teile = location.hash.slice(1).split('&'), roh = (teile.find(t => t.startsWith('sync=')) || '').slice(5);
  const rest = teile.filter(t => t && !t.startsWith('sync='));
  history.replaceState(null, '', location.pathname + location.search + (rest.length ? '#' + rest.join('&') : ''));
  let c = null; try { c = spNorm(decodeURIComponent(roh)); } catch (e) {}
  if (c) { spCode = c; try { localStorage.setItem(SP_K, c); } catch (e) {} }
}
function linkVon(a) {
  if (!a.sync || !spCode || a.extern) return a.link;
  const l = /^https?:\/\/[^/#?]+$/.test(a.link) ? a.link + '/' : a.link; // „https://x.pages.dev“ → „…/“ vor dem #
  return l + (l.includes('#') ? '&' : '#') + 'sync=' + spCode;
}
async function spRufe(b) {
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), 20000);
  let r, j;
  try { r = await fetch(SP_ADR, { method: 'POST', headers: { 'content-type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(b), credentials: 'omit', cache: 'no-store', signal: ab.signal }); }
  catch (e) { throw Object.assign(new Error('Keine Verbindung zum Speicher. Bitte gleich nochmal versuchen.'), { fehler: 'netz' }); }
  finally { clearTimeout(t); }
  try { j = await r.json(); } catch (e) { throw new Error(`Der Speicher hat unlesbar geantwortet (${r.status}).`); }
  if (!j.ok) throw Object.assign(new Error(j.text || 'Das hat nicht geklappt.'), { fehler: j.fehler });
  return j;
}
function spMerke(c) {
  spCode = c; spStand = null;
  try { if (c) localStorage.setItem(SP_K, c); else localStorage.removeItem(SP_K); } catch (e) {}
  if (!c) { // auch die Kopie des Bausteins in der Datenbank dieses Geräts vergessen (sonst holen ihn die Apps hier zurück)
    try {
      const r = indexedDB.open('speicher-v1');
      r.onupgradeneeded = () => r.transaction.abort();
      r.onsuccess = () => { const d = r.result; if (d.objectStoreNames.contains('meta')) d.transaction('meta', 'readwrite').objectStore('meta').delete('code'); d.close(); };
    } catch (e) {}
  }
  spNeuZeichnen();
}
// Was liegt im Speicher? Eine Anfrage (liste) für alle Apps: je App Einträge, Größe, letzte Änderung
function spPruefe() {
  if (!spCode) return Promise.resolve();
  if (spLaeuft) return spLaeuft;
  const code = spCode;
  spStand = { prueft: true }; spNeuZeichnen();
  spLaeuft = spRufe({ aktion: 'liste', code }).then(r => {
    const je = {};
    const zu = (app, n, g, zeit) => { const x = je[app] || (je[app] = { n: 0, groesse: 0, zuletzt: 0 }); x.n += n; x.groesse += g; x.zuletzt = Math.max(x.zuletzt, Date.parse(zeit) || 0); };
    (r.eintraege || []).forEach(e => { if (!e.geloescht && !String(e.name).startsWith('~')) zu(e.app, 1, Number(e.groesse) || 0, e.geaendert); });
    (r.dateien || []).forEach(d => zu(d.app, 1, Number(d.groesse) || 0, d.geaendert));
    if (code === spCode) spStand = { je, belegt: Number(r.belegt) || 0, grenze: Number(r.grenze) || 0, zeit: Date.now() };
  }, e => { if (code === spCode) spStand = { fehler: e.message, code: e.fehler === 'code' }; })
    .finally(() => { spLaeuft = null; spNeuZeichnen(); });
  return spLaeuft;
}
const spGesichert = () => (spStand && spStand.je ? SYNC.filter(a => spStand.je[a.sync]) : []);
const spGroesse = n => (n < 1000 ? `${n} B` : n < 1e6 ? `${Math.round(n / 1000)} KB` : `${(n / 1e6).toLocaleString('de-DE', { maximumFractionDigits: n < 1e8 ? 1 : 0 })} MB`); // wie der Server: 1 MB = 1.000.000 Byte
function spWann(ms) {
  const d = new Date(ms), h = new Date(), tag = x => Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
  const t = Math.round((tag(h) - tag(d)) / TAG), uhr = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  return t <= 0 ? `heute ${uhr}` : t === 1 ? `gestern ${uhr}` : `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear() === h.getFullYear() ? '' : d.getFullYear()}`;
}
// Zustand für Knopf, Zeile und Blatt: aus (kein Code) · prueft · ok (alle gesichert) · teil (einige fehlen) · fehler
function spZustand() {
  if (!spCode) return { z: 'aus', text: 'Noch kein Speicher-Code' };
  if (!spStand || spStand.prueft) return { z: 'prueft', text: 'Wird geprüft …' };
  if (spStand.fehler) return { z: 'fehler', text: spStand.fehler };
  const n = SYNC.length, g = spGesichert().length;
  if (!n) return { z: 'bereit', text: 'Eingerichtet – noch keine App angeschlossen' };
  return g === n ? { z: 'ok', text: n === 1 ? 'Die App ist gesichert' : `Alle ${n} Apps gesichert` } : { z: 'teil', text: `${g} von ${n} Apps gesichert` };
}
function spKnopf() {
  const s = spZustand(), k = $('#sp-knopf'), z = $('#sp-zeile');
  if (k) {
    k.querySelector('.sp-punkt').className = 'sp-punkt ' + s.z;
    k.setAttribute('aria-label', `Speicher-Code: ${s.text}`); k.title = s.text;
  }
  if (z) z.hidden = !!spCode || !SYNC.length;
}
function spNeuZeichnen() {
  spKnopf();
  if (document.querySelector('#inhalt .kachel')) zeichne(); // Links der Kacheln mit/ohne #sync
  if (dlg.open && ausHash() && ausHash().art === 'speicher') blattSpeicher();
}

function blattSpeicher() {
  const s = spZustand();
  bKopf.innerHTML = `${mini({ farbe: 262, ikon: 'wolke' })}<div class="b-titel"><h2 id="blatt-titel">Dein Speicher-Code</h2><div class="b-plak"><span class="ver${s.z === 'ok' ? ' neu' : s.z === 'aus' || s.z === 'bereit' ? ' alt' : ''}">${esc(s.z === 'aus' ? 'nicht eingerichtet' : s.z === 'prueft' ? 'wird geprüft' : s.z === 'ok' ? 'gesichert' : s.z === 'fehler' ? 'Fehler' : 'eingerichtet')}</span></div></div>${zuKnopf}`;
  dlg.style.cssText = '--h:262;--l:' + hellFuer(262) + '%';
  bInhalt.innerHTML = spCode ? spMitCode(s) : spOhneCode();
}
function spOhneCode() {
  return `<div class="sp-vorteile">
      <div><span>${svg(S.schluessel)}</span><b>Ein Code</b><small>für alle Apps</small></div>
      <div><span>${svg(S.person)}</span><b>Kein Konto</b><small>keine E-Mail</small></div>
      <div><span>${svg(S.geraete)}</span><b>Jedes Gerät</b><small>alles wieder da</small></div>
    </div>
    <button type="button" class="sp-haupt" data-sp="neu">${svg(S.plus)}<span>Neuen Code erzeugen</span></button>
    <div class="sp-oder">oder</div>
    <form data-sp-form novalidate>
      <label class="etikett" for="sp-feld">Code schon vorhanden?</label>
      <input id="sp-feld" class="sp-feld" name="code" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="40" placeholder="XXXXX-XXXXX-… eintippen oder einfügen" enterkeyhint="go">
      <p class="sp-meldung" id="sp-meldung" aria-live="polite"></p>
      <button type="submit" class="sp-zweit" data-sp-verbinden>${svg(S.rein)}<span>Verbinden</span></button>
    </form>
    <p class="sp-leise">Ohne Code bleibt alles nur auf diesem Gerät.</p>`;
}
function spMitCode(s) {
  const st = spStand || {}, je = st.je || {};
  const zeile = a => {
    const x = je[a.sync];
    const tx = x ? `gesichert · ${spGroesse(x.groesse)} · ${spWann(x.zuletzt)}` : st.je ? 'noch nichts in der Cloud – einmal öffnen' : st.fehler ? 'gerade nicht prüfbar' : 'wird geprüft …';
    return `<li style="${farbStil(a)}"><a class="sp-app" href="${esc(linkVon(a))}">${mini(a)}<span class="sp-app-tx"><b>${esc(a.name)}</b><small>${esc(tx)}</small></span>${st.je ? `<span class="sp-marke ${x ? 'ok' : 'fehlt'}" aria-hidden="true">${svg(x ? S.haken : S.pfeil)}</span>` : ''}</a></li>`;
  };
  const fremd = st.je ? Object.keys(je).filter(n => !SYNC.some(a => a.sync === n)) : [];
  const klein = s.z === 'prueft' ? 'Einen Moment.' : s.z === 'fehler' ? (st.code ? 'Diesen Code kennt der Speicher nicht (mehr). Prüfe ihn oder richte einen neuen ein.' : 'Später nochmal prüfen.')
    : !SYNC.length ? 'Die Apps bekommen den Speicher nach und nach – dein Code gilt dann für alle.'
    : s.z === 'ok' ? `Zuletzt geprüft ${spWann(st.zeit)}. Eine Kopie bleibt auch auf jedem Gerät.` : 'Öffne die übrigen Apps einmal von hier aus – dann sichern sie sich selbst.';
  const anteil = st.grenze ? Math.min(1, st.belegt / st.grenze) : 0;
  return `<div class="sp-karte${spFrisch ? ' frisch' : ''}">
      <span class="etikett" id="sp-code-titel">Dein Code</span>
      <div class="sp-code-zeile">
        <p class="sp-code" aria-labelledby="sp-code-titel">${spZeige(spCode).split('-').map(g => `<span>${g}</span>`).join('')}</p>
        <button type="button" class="kopie" data-kopie="${esc(spZeige(spCode))}">${svg(S.kopie)}<span>Kopieren</span></button>
      </div>
      <p class="sp-hinweis">${svg(S.schloss)}<span>Wie ein Passwort aufbewahren – damit holst du alles auf jedes Gerät.</span></p>
    </div>
    <div class="sp-stand ${s.z}" aria-live="polite"><span>${svg(s.z === 'ok' ? S.haken : s.z === 'prueft' ? S.laden : S.achtung)}</span><div><b>${esc(s.text)}</b><small>${esc(klein)}</small></div></div>
    ${SYNC.length ? `<ul class="sp-apps">${SYNC.map(zeile).join('')}</ul>` : ''}
    ${fremd.length ? `<p class="sp-leise" style="text-align:left">Außerdem im Speicher: ${fremd.map(n => `${esc(n)} (${spGroesse(je[n].groesse)})`).join(' · ')}</p>` : ''}
    ${st.grenze ? `<div class="sp-platz"><div class="sp-balken"><i style="transform:scaleX(${anteil.toFixed(4)})"></i></div><small>${spGroesse(st.belegt)} von ${spGroesse(st.grenze)} belegt</small></div>` : ''}
    <div class="sp-reihe"><button type="button" class="sp-zweit" data-sp="pruefen"${s.z === 'prueft' ? ' disabled' : ''}>${svg(S.laden)}<span>Neu prüfen</span></button></div>
    <details class="sp-mehr"><summary>Auf diesem Gerät abmelden${svg(S.runter)}</summary>
      <p>Die Daten bleiben im Speicher und in den Apps auf diesem Gerät. Ohne den Code kommst du aber nicht mehr an die Cloud-Kopie – nur abmelden, wenn du ihn sicher aufgeschrieben hast.</p>
      <button type="button" class="sp-weg" data-sp="vergiss">Abmelden</button>
    </details>`;
}
// Bedienung im Blatt
bInhalt.addEventListener('click', async e => {
  const b = e.target.closest('[data-sp]'); if (!b) return;
  const was = b.dataset.sp;
  if (was === 'pruefen') { spStand = null; spPruefe(); return; }
  if (was === 'vergiss') { spMerke(null); return; }
  if (was === 'neu') {
    b.disabled = true; b.querySelector('span').textContent = 'Wird erzeugt …';
    try { const r = await spRufe({ aktion: 'neuer_code' }); spFrisch = true; spMerke(spNorm(r.code)); spFrisch = false; spPruefe(); }
    catch (x) { b.disabled = false; b.querySelector('span').textContent = 'Neuen Code erzeugen'; spMeldung(x.message, true); }
  }
});
function spMeldung(t, falsch) { const m = $('#sp-meldung'); if (m) { m.textContent = t; m.classList.toggle('falsch', !!falsch); } }
// Eingabe: beim Tippen in Fünfergruppen setzen und gleich sagen, ob er stimmt
bInhalt.addEventListener('input', e => {
  if (e.target.id !== 'sp-feld') return;
  const f = e.target, roh = spRoh(f.value).slice(0, 30), vorher = f.value;
  const neu = roh.replace(/(.{5})(?=.)/g, '$1-');
  if (neu !== vorher && (f.selectionStart === vorher.length)) f.value = neu;
  const ok = roh.length === 30 && spNorm(roh);
  f.classList.toggle('gut', !!ok); f.classList.toggle('falsch', roh.length === 30 && !ok);
  spMeldung(roh.length === 30 ? (ok ? 'Passt – jetzt verbinden.' : 'Da stimmt ein Zeichen nicht. Bitte vergleichen.') : roh.length ? `${roh.length} von 30 Zeichen` : '', roh.length === 30 && !ok);
});
bInhalt.addEventListener('submit', async e => {
  if (!e.target.matches('[data-sp-form]')) return;
  e.preventDefault();
  const c = spNorm(e.target.code.value), knopf = $('[data-sp-verbinden]', e.target);
  if (!c) { spMeldung(spRoh(e.target.code.value).length < 30 ? 'Der Code hat 30 Zeichen (6 Gruppen zu 5).' : 'Da stimmt ein Zeichen nicht. Bitte vergleichen.', true); return; }
  knopf.disabled = true; spMeldung('Wird geprüft …');
  try { await spRufe({ aktion: 'pruefen', code: c }); spFrisch = true; spMerke(c); spFrisch = false; spPruefe(); }
  catch (x) { knopf.disabled = false; spMeldung(x.message, true); }
});
// Anderer Tab hat den Code geändert
addEventListener('storage', e => { if (e.key === SP_K) { spCode = spNorm(e.newValue); spStand = null; spNeuZeichnen(); if (spCode) spPruefe(); } });
// Beim Öffnen des Blatts und bei der Rückkehr aus einer App (Zurück-Geste, App-Wechsel) frisch nachsehen
const spAlt = ms => spCode && !spLaeuft && (!spStand || spStand.fehler || Date.now() - (spStand.zeit || 0) > ms);
$('#sp-knopf').addEventListener('click', () => { geh('speicher'); if (spAlt(5000)) spPruefe(); });
addEventListener('pageshow', e => { if (e.persisted && spAlt(0)) spPruefe(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && spAlt(15000)) spPruefe(); });
spKnopf();
if (spCode) spaeterSp(() => spPruefe());
