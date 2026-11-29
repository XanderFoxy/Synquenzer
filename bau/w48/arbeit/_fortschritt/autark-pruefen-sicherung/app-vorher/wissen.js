// Autark musizieren – Wissen kurz, plus Einstellungen und ehrliche Grenzen der App.
import { Z, esc, IC, lade, merken, toast, VERSION } from './app.js';
import * as speicher from './speicher.js';

export async function zeige(el) {
  const w = await lade('wissen');
  el.innerHTML = `<h2>Wissen kurz</h2>
    <p class="unter">Das Wichtigste zu Strom unterwegs – je Thema ein Satz, aufklappen für Details.</p>
    <div class="raster zwei">${w.wissen.map((k) => `<details class="karte mehr" id="w-${esc(k.id)}"><summary>${IC.pfeil}${esc(k.titel)}</summary>
      <p><b>${esc(k.kurz)}</b></p><ul class="punkte klein">${k.punkte.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <p class="klein leise">Quelle: ${esc(k.quelle)}</p></details>`).join('')}</div>
    <div class="karte case" style="margin-top:12px"><h3>Einstellungen</h3>
      <label class="zeile"><input type="checkbox" id="ruhig" ${Z.ruhig ? 'checked' : ''}> Bewegung reduzieren</label>
      <p class="klein leise">Die App merkt sich Setup und Eingaben nur auf diesem Gerät${speicher.verfuegbar() ? '' : ' – gerade nicht möglich (privates Fenster?)'}. Geteilt wird nur, was im Link steht.</p>
      <div class="knopfreihe"><button type="button" class="btn rand" id="alles-weg">${IC.muell}Alles auf diesem Gerät löschen</button></div>
    </div>
    <div class="karte"><h3>Was die App nicht kann</h3>
      <ul class="punkte klein">
        <li>Keine Live-Preise und keine Verfügbarkeit – Preise sind Richtwerte mit Datum.</li>
        <li>Kurzlinks von Shops kann sie ohne Server nicht auflösen – dann die lange Adresse einfügen.</li>
        <li>Unbekannte Artikelnummern bewertet sie nicht – sie rät nicht.</li>
        <li>Polarität „nicht belegt“ bleibt offen, bis du misst. Die App ersetzt kein Messgerät.</li>
        <li>Fotos nur mit freier Lizenz; sonst ein gezeichnetes Symbol und der Link zum Hersteller.</li>
      </ul>
      <p class="klein leise">Produktseiten öffnen ohne Partner-Kennung. Version ${esc(VERSION)} · funktioniert nach dem ersten Öffnen auch offline.</p>
    </div>`;
  el.querySelector('#ruhig').onchange = (e) => {
    Z.ruhig = e.target.checked; document.documentElement.classList.toggle('ruhig', Z.ruhig); merken();
    toast(Z.ruhig ? 'Bewegung reduziert' : 'Bewegung an');
  };
  el.querySelector('#alles-weg').onclick = async () => {
    if (!confirm('Setup, Einkaufsliste und Einstellungen auf diesem Gerät löschen?')) return;
    await speicher.loeschen();
    location.href = location.pathname;
  };
}
