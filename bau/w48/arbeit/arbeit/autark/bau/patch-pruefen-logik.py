#!/usr/bin/env python3
"""Prüf-Runde: Polarität nie als sicher zeigen, solange nicht selbst gemessen. Idempotent (prüft Marker)."""
import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'logik.js')
t = open(F, encoding='utf-8').read()
if 'polFrei' in t:
    print('schon gepatcht'); raise SystemExit
def ers(alt, neu):
    global t
    assert t.count(alt) == 1, ('nicht eindeutig', alt[:80])
    t = t.replace(alt, neu)

# 1) Hilfsfunktionen nach polaritaet()
ers("""export function watt(g) {""", """// Polarität gilt erst als frei, wenn das Gerät selbst gemessen/abgelesen wurde
// UND das Kabel seine Polarität vom Hersteller ausdrücklich angibt (sonst: Kabel messen).
const PM = (x) => x === 'mitte_plus' || x === 'mitte_minus';
export function polFrei(pol, o) {
  return pol.sicherheit === 'gemessen' && PM(pol.wert) && !!o && PM(o.polaritaet) && o.polaritaet === pol.wert && o.polaritaet_sicherheit === 'sicher';
}
export const MESS_HINWEIS = 'Polarität vor dem ersten Einstecken messen';

export function watt(g) {""")

# 2) kabel(): Titel/Text sagen „messen“, solange nicht selbst gemessen
ers("""    r.titel = `PD-Trigger ${fmt(w.v)} V, ${r.messen ? 'Polarität erst messen' : P}`;
    r.text = `USB-C-Ladegerät oder Powerbank mit fester ${fmt(w.v)}-V-Stufe${a ? ` und mindestens ${fmt(a, 2)} A` : ''}. Der Trigger wandelt nichts um – fehlt die Stufe, kommt kein Strom.`;""",
"""    r.pruefen = pol.sicherheit !== 'gemessen';
    r.titel = `PD-Trigger ${fmt(w.v)} V, ${r.messen ? 'Polarität erst messen' : P + (r.pruefen ? ' – vorher messen' : ' (gemessen)')}`;
    r.text = `USB-C-Ladegerät oder Powerbank mit fester ${fmt(w.v)}-V-Stufe${a ? ` und mindestens ${fmt(a, 2)} A` : ''}. Der Trigger wandelt nichts um – fehlt die Stufe, kommt kein Strom.${r.messen ? '' : ` Kabel gibt es mit beiden Polaritäten: das neue Kabel vor dem ersten Einstecken messen (Polaritäts-Check)${pol.sicherheit === 'wahrscheinlich' ? ', und am Gerät ablesen – die Angabe stammt nur von Händlern' : ''}.`}`;""")
ers("""    r.titel = `Step-up USB-A 5 V → ${fmt(w.v)} V, ${r.messen ? 'Polarität erst messen' : P}`;
    r.text = `Kleiner Verbrauch: Ein Step-up-Kabel an einem USB-A-Port mit 1,5–2 A genügt.${a ? ` Gerät braucht ca. ${fmt(a, 2)} A.` : ''} Alternative: PD-Trigger ${fmt(w.v)} V mit gleicher Polarität.`;""",
"""    r.pruefen = pol.sicherheit !== 'gemessen';
    r.titel = `Step-up USB-A 5 V → ${fmt(w.v)} V, ${r.messen ? 'Polarität erst messen' : P + (r.pruefen ? ' – vorher messen' : ' (gemessen)')}`;
    r.text = `Kleiner Verbrauch: Ein Step-up-Kabel an einem USB-A-Port mit 1,5–2 A genügt.${a ? ` Gerät braucht ca. ${fmt(a, 2)} A.` : ''} Alternative: PD-Trigger ${fmt(w.v)} V mit gleicher Polarität.${r.messen ? '' : ' Das neue Kabel vor dem ersten Einstecken messen (Polaritäts-Check).'}`;""")
ers("""  const r = { weg: w, titel: '', text: '', typen: [], stufe: stufenText(w), messen: false, schluessel: null };""",
    """  const r = { weg: w, titel: '', text: '', typen: [], stufe: stufenText(w), messen: false, pruefen: false, schluessel: null };""")
ers("""    r.messen = true; r.schluessel = 'unklar';""", """    r.messen = true; r.pruefen = true; r.schluessel = 'unklar';""")
ers("""    else { r.typen = typen.filter((t) => t.art === 'pd_trigger' && t.v === w.v); r.messen = true; }""",
    """    else { r.typen = typen.filter((t) => t.art === 'pd_trigger' && t.v === w.v); r.messen = pol.hohl; }""")

# 3) warnungen(): auch „vom Hersteller belegt“ heißt: das Kabel messen
ers("""    w.push({ stufe: 'gut', text: `Selbst gemessen: ${POL[pol.wert]}.` });""",
    """    w.push({ stufe: 'gut', text: `Selbst gemessen: ${POL[pol.wert]}. Jedes neue Kabel genauso messen, bevor es ins Gerät kommt.` });""")
ers("""    w.push({ stufe: 'gelb', text: 'Polarität nur von Händlern belegt, nicht vom Hersteller – einmal nachmessen.' });
  }""", """    w.push({ stufe: 'gelb', text: 'Polarität nur von Händlern belegt, nicht vom Hersteller – vor dem ersten Einstecken am Gerät ablesen und das Kabel messen.' });
  } else if (pol.hohl && pol.sicherheit === 'sicher') {
    w.push({ stufe: 'info', text: 'Polarität vom Hersteller belegt. Das Kabel trotzdem vor dem ersten Einstecken messen – Kabel gibt es mit beiden Polaritäten.' });
  }""")

# 4) pruefe(): geprüfte Listen nur „passt“, wenn Polarität frei ist
ers("""  const zu = p.passt_zu.find((x) => x.geraet === g.id);
  if (zu) return { stufe: /messen|nur wenn|prüfen|kaum Reserve|knapp/i.test(zu.bedingung) ? 'bedingt' : 'passt', text: zu.bedingung, quelle: 'geprüft' };""",
"""  const zu = p.passt_zu.find((x) => x.geraet === g.id);
  const o0 = p.ausgang || {};
  const polAbh = pol.hohl && (p.art === 'pd_trigger' || p.art === 'step_up_usb_a' || p.art === 'netzteil');
  if (zu) {
    if (polAbh && pol.sicherheit === 'gemessen' && PM(o0.polaritaet) && o0.polaritaet !== pol.wert) {
      return { stufe: 'nein', text: `falsche Polarität laut deiner Messung (Gerät ${POL[pol.wert]}, Kabel ${POL[o0.polaritaet]}) – Schaden möglich`, quelle: 'geprüft + Messung' };
    }
    let stufe = /messen|nur wenn|prüfen|kaum Reserve|knapp/i.test(zu.bedingung) ? 'bedingt' : 'passt';
    let text = zu.bedingung;
    if (polAbh && !polFrei(pol, o0)) { stufe = 'bedingt'; if (!/messen/i.test(text)) text += ' · ' + MESS_HINWEIS; }
    if (p.art === 'adapter' && !/Sitz/.test(text)) { stufe = 'bedingt'; text += ' · Sitz an der Buchse prüfen'; }
    return { stufe, text, quelle: 'geprüft' };
  }""")
ers("""    if (!(gp === 'mitte_plus' || gp === 'mitte_minus') || !(pp === 'mitte_plus' || pp === 'mitte_minus') || o.polaritaet_sicherheit === 'unsicher' || pol.sicherheit === 'unsicher') offen.push('Polarität erst messen');""",
    """    if (!polFrei(pol, o)) offen.push(PM(gp) && PM(pp) ? MESS_HINWEIS : 'Polarität erst messen');""")

# 5) Kfz-Buchse -> Hohlstecker: Kabelpolarität messen
ers("""    if (b.weg === 'pd' && !b.direkt && Math.abs(b.v - 12) < 0.05) return { text: 'Kfz-Stecker → Hohlstecker, 12 V', hinweis: p.stufen[0] && p.stufen[0].v !== 12 ? `${fmt(p.stufen[0].v)} V – Toleranz im Handbuch prüfen` : null };""",
    """    if (b.weg === 'pd' && !b.direkt && Math.abs(b.v - 12) < 0.05) return { text: 'Kfz-Stecker → Hohlstecker, 12 V', hinweis: (p.stufen[0] && p.stufen[0].v !== 12 ? `${fmt(p.stufen[0].v)} V – Toleranz im Handbuch prüfen; ` : '') + 'Polarität des Kabels erst messen' };""")
open(F, 'w', encoding='utf-8').write(t)
print('logik.js gepatcht')
