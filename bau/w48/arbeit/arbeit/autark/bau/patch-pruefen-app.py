#!/usr/bin/env python3
"""Prüf-Runde: Oberfläche zeigt unbelegte Polarität nie als sicher. Idempotent (Marker PRUEF-RUNDE)."""
import os
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app')
def patch(name, paare):
    f = os.path.join(H, name); t = open(f, encoding='utf-8').read()
    if 'PRUEF-RUNDE' in t:
        print(name, 'schon gepatcht'); return
    for alt, neu in paare:
        assert t.count(alt) == 1, (name, 'nicht eindeutig', alt[:90])
        t = t.replace(alt, neu)
    open(f, 'w', encoding='utf-8').write(t); print(name, 'gepatcht')

patch('app.js', [
 # Polaritäts-Marke: unbelegt nie als nackter Wert
 ("""  const kl = p.wert == null ? 'rot' : (LEDKL[p.sicherheit] ?? 'gelb');
  return `<span class="marke ${kl || 'gut'}"><span class="led ${kl}"></span>${esc(p.wert ? L.POL[p.wert] : 'unbekannt')}</span>`;""",
  """  // PRUEF-RUNDE: „nicht belegt“ zeigt nie einen nackten Wert, nur „Mitte + ?“
  const kl = p.wert == null ? 'rot' : (LEDKL[p.sicherheit] ?? 'gelb');
  const txt = !p.wert ? 'unbekannt' : L.POL[p.wert] + (p.sicherheit === 'unsicher' ? ' ?' : '');
  return `<span class="marke ${kl || 'gut'}"><span class="led ${kl}"></span>${esc(txt)}</span>`;"""),
 # Produkte in der Gerätekarte: LED nach echter Prüfung (gelb = mit Bedingung)
 ("""        ${pr.passt.length ? `<h4>Geprüfte Produkte, die passen</h4>${pr.passt.map((x) => prodZeile(x.p, x.text, 'gut')).join('')}` : ''}""",
  """        ${pr.passt.length ? `<h4>Geprüfte Produkte</h4><p class="klein leise">Gelb = passt nur mit Bedingung (meist: erst messen).</p>${pr.passt.map((x) => { const r = L.pruefe(x.p, g, p); return prodZeile(x.p, r.text, r.stufe === 'passt' ? 'gut' : r.stufe === 'nein' ? 'rot' : 'gelb'); }).join('')}` : ''}"""),
 # Setup-Übersicht: auch „nur Händler“ ausdrücklich nennen
 ("""  if (messen.length) w.push({ stufe: 'rot', text: `Erst messen: ${messen.join(', ')}. Ohne Messung kein Kabel einstecken.` });""",
  """  if (messen.length) w.push({ stufe: 'rot', text: `Erst messen: ${messen.join(', ')}. Ohne Messung kein Kabel einstecken.` });
  const haendler = hohl.filter((x) => x.p.wert != null && x.p.sicherheit === 'wahrscheinlich' && L.weg(x.g).weg !== 'usb5').map((x) => x.g.modell);
  if (haendler.length) w.push({ stufe: 'gelb', text: `Polarität nur von Händlern belegt: ${haendler.join(', ')}. Vor dem ersten Einstecken am Gerät ablesen und das Kabel messen.` });"""),
 # Einkaufszettel: Multimeter bei jedem Hohlstecker-Kabel
 ("""    if (k.messen) messen = true;""", """    if (k.messen || k.pruefen) messen = true;"""),
 ("""  if (messen) add('mm', 'Multimeter (Gleichspannung)', 'für die Polaritäts-Prüfung', null);""",
  """  if (messen) add('mm', 'Multimeter (Gleichspannung)', 'jedes neue Hohlstecker-Kabel vor dem Einstecken messen', null);"""),
 # Fußzeile
 ("""    <p class="klein leise">Polarität nie raten: „vom Hersteller belegt“ ist sicher, „nur Händlerangaben“ einmal messen, „nicht belegt“ immer messen. Alle Angaben ohne Gewähr – Stand der Daten ${esc(GER_STAND)}.</p>`;""",
  """    <p class="klein leise">Polarität nie raten: „nicht belegt“ – ohne Messung nie einstecken. „Nur Händlerangaben“ – am Gerät ablesen und messen. „Vom Hersteller belegt“ – Symbol am Gerät einmal ansehen. Jedes neue Kabel vor dem ersten Einstecken messen. Alle Angaben ohne Gewähr – Stand der Daten ${esc(GER_STAND)}.</p>`;"""),
 # Polaritäts-Check-Dialog: Herkunft der Angabe deutlich
 ("""    <p>${bekannt ? `Dieses Gerät braucht <b>${esc(L.POL[p.wert])}</b> (${esc(L.SICHER[p.sicherheit] || '')}).` : '<b>Polarität nicht belegt.</b> Erst am Gerät oder Original-Netzteil ablesen – oder messen.'}</p>""",
  """    <p>${!bekannt ? '<b>Polarität nicht belegt.</b> Erst am Gerät oder Original-Netzteil ablesen – oder messen.'
      : p.sicherheit === 'gemessen' ? `Selbst gemessen: <b>${esc(L.POL[p.wert])}</b>.`
      : p.sicherheit === 'sicher' ? `Laut Hersteller braucht dieses Gerät <b>${esc(L.POL[p.wert])}</b>. Symbol am Gerät trotzdem einmal ansehen.`
      : `Laut Händlern (nicht vom Hersteller bestätigt) braucht dieses Gerät <b>${esc(L.POL[p.wert])}</b>. Vor dem ersten Einstecken am Gerät ablesen.`}</p>"""),
 ("""  const bekannt = p.wert === 'mitte_plus' || p.wert === 'mitte_minus';
  dialogAuf(`Polaritäts-Check""", """  const bekannt = L.polBekannt(p);
  dialogAuf(`Polaritäts-Check"""),
])

patch('signal.js', [
 ("""    const pz = p.wert === 'mitte_plus' ? '+' : p.wert === 'mitte_minus' ? '−' : '?';""",
  """    // PRUEF-RUNDE: bis zur eigenen Messung gestrichelt und „messen“
    const pz = !L.polBekannt(p) ? '?' : p.wert === 'mitte_plus' ? '+' : '−';
    const mess = k.messen || k.pruefen;"""),
 ("""text: k.messen ? `PD ${L.fmt(w.v)} V · erst messen` : `PD-Trigger ${L.fmt(w.v)} V Mitte ${pz}`, dash: k.messen ? '6 4' : null };""",
  """text: k.messen ? `PD ${L.fmt(w.v)} V · erst messen` : `PD ${L.fmt(w.v)} V Mitte ${pz}${k.pruefen ? ' · messen' : ''}`, dash: mess ? '6 4' : null };"""),
 ("""text: k.messen ? `Step-up ${L.fmt(w.v)} V · messen` : `Step-up ${L.fmt(w.v)} V Mitte ${pz}`, dash: k.messen ? '6 4' : null };""",
  """text: k.messen ? `Step-up ${L.fmt(w.v)} V · messen` : `Step-up ${L.fmt(w.v)} V Mitte ${pz}${k.pruefen ? ' · messen' : ''}`, dash: mess ? '6 4' : null };"""),
])
