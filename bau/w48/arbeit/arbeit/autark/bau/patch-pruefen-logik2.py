#!/usr/bin/env python3
"""Prüf-Runde Teil 2: unsichere Polarität nie als bekannt behandeln; USB-Bus-Geräte mit Hohlbuchse = 5 V über USB."""
import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'logik.js')
t = open(F, encoding='utf-8').read()
if 'polBekannt' in t:
    print('schon gepatcht'); raise SystemExit
def ers(alt, neu):
    global t
    assert t.count(alt) == 1, ('nicht eindeutig', alt[:90])
    t = t.replace(alt, neu)

ers("""    case 'ja': return v != null && v > 5.5 ? { weg: 'pd', v, direkt: true } : { weg: 'usb5', v: 5 };""",
    """    // USB-C-PD-Geräte (z. B. 15 V) direkt; Geräte mit Hohlbuchse UND USB-Bus-Strom laufen über USB mit 5 V
    case 'ja': return v != null && v > 5.5 && g.polaritaet === 'usb' ? { weg: 'pd', v, direkt: true } : { weg: 'usb5', v: 5 };""")
# bekannte Polarität = Wert da UND nicht „unsicher“
ers("""const typFinden = (typen, art, v, pol) =>""",
    """export const polBekannt = (pol) => (pol.wert === 'mitte_plus' || pol.wert === 'mitte_minus') && pol.sicherheit !== 'unsicher';
const typFinden = (typen, art, v, pol) =>""")
ers("""    else if (pol.wert === 'mitte_plus' || pol.wert === 'mitte_minus') r.typen = [typFinden(typen, 'pd_trigger', w.v, pol.wert)].filter(Boolean);""",
    """    else if (polBekannt(pol)) r.typen = [typFinden(typen, 'pd_trigger', w.v, pol.wert)].filter(Boolean);""")
ers("""    const t = (pol.wert === 'mitte_plus' || pol.wert === 'mitte_minus') ? typFinden(typen, 'step_up_usb_a', w.v, pol.wert) : null;
    r.messen = !(pol.wert === 'mitte_plus' || pol.wert === 'mitte_minus');""",
    """    const t = polBekannt(pol) ? typFinden(typen, 'step_up_usb_a', w.v, pol.wert) : null;
    r.messen = !polBekannt(pol);""")
ers("""  const P = POL[pol.wert] || 'Polarität offen';""", """  const P = polBekannt(pol) ? POL[pol.wert] : 'Polarität offen';""")
# usb5 mit Hohlbuchse: Polaritätswarnungen nur für die Hohlbuchse, nicht rot
ers("""export function warnungen(g, pol) {
  const w = [];""", """export function warnungen(g, pol) {
  const w = [];
  if (pol.hohl && pol.sicherheit !== 'gemessen' && weg(g).weg === 'usb5') {
    w.push({ stufe: 'info', text: `Über USB (5 V) gibt es keine Polaritätsfrage. Nur wer die Hohlbuchse nutzt: ${pol.wert && pol.sicherheit !== 'unsicher' ? POL[pol.wert] + ' (' + SICHER[pol.sicherheit] + ')' : 'Polarität nicht belegt'} – vorher messen.` });
    if (zahl(g.spannung_v) == null) w.push({ stufe: 'gelb', text: 'Spannung nicht belegt – Typenschild ablesen.' });
    return w;
  }""")
open(F, 'w', encoding='utf-8').write(t)
print('logik.js Teil 2 gepatcht')
