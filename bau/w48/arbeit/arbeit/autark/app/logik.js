// Autark musizieren – reine Logik (ohne DOM, auch mit node testbar).
// Grundsatz: nichts raten. Was in den Daten fehlt, heißt hier „nicht belegt“ oder „erst messen“.

export const POL = { mitte_plus: 'Mitte +', mitte_minus: 'Mitte −', usb: 'USB', intern: 'Netzkabel' };
export const SICHER = { sicher: 'vom Hersteller belegt', wahrscheinlich: 'nur Händlerangaben', unsicher: 'nicht belegt', gemessen: 'selbst gemessen' };
export const ART = {
  mischpult: 'Mischpult', audio_interface: 'Audio-Interface', gesangseffekt: 'Gesangs-Effekt', effektgeraet: 'Effektgerät',
  synthesizer: 'Synthesizer', keyboard: 'Keyboard', groovebox: 'Groovebox', recorder: 'Recorder', lautsprecher: 'Lautsprecher',
};

const zahl = (x) => (typeof x === 'number' && isFinite(x) ? x : null);
export const fmt = (x, st = 1) => (x == null ? '–' : (Math.round(x * 10 ** st) / 10 ** st).toLocaleString('de-DE'));

// ---------- Link im Adress-Fragment ----------
// #setup=id1,id2:p,id3:m&box=boxid   (:p / :m = selbst gemessen Mitte + / Mitte −)
export function parseSetup(hash) {
  const aus = { ids: [], gem: {}, box: null, gefunden: false };
  if (!hash) return aus;
  const h = hash.replace(/^#/, '');
  for (const teil of h.split('&')) {
    const i = teil.indexOf('=');
    if (i < 0) continue;
    const k = teil.slice(0, i); let v = teil.slice(i + 1);
    try { v = decodeURIComponent(v); } catch { /* roh lassen */ }
    if (k === 'setup') {
      aus.gefunden = true;
      for (const roh of v.split(',')) {
        const [id, g] = roh.trim().split(':');
        if (!/^[a-z0-9-]{2,60}$/.test(id || '') || aus.ids.includes(id)) continue;
        aus.ids.push(id);
        if (g === 'p' || g === 'm') aus.gem[id] = g;
      }
    } else if (k === 'box' && /^[a-z0-9_-]{2,60}$/.test(v)) aus.box = v;
  }
  return aus;
}

export function setupHash(ids, gem = {}, box = null) {
  if (!ids.length && !box) return '';
  let s = '#setup=' + ids.map((id) => (gem[id] ? id + ':' + gem[id] : id)).join(',');
  if (box) s += '&box=' + box;
  return s;
}

// ---------- Gerät ----------
export function polaritaet(g, gem) {
  const hohl = g.polaritaet !== 'usb' && g.polaritaet !== 'intern';
  if (hohl && (gem === 'p' || gem === 'm')) {
    const wert = gem === 'p' ? 'mitte_plus' : 'mitte_minus';
    return { wert, sicherheit: 'gemessen', abweichung: g.polaritaet && g.polaritaet !== wert ? g.polaritaet : null, hohl };
  }
  return { wert: g.polaritaet, sicherheit: g.polaritaet_sicherheit, abweichung: null, hohl };
}

// Polarität gilt erst als frei, wenn das Gerät selbst gemessen/abgelesen wurde
// UND das Kabel seine Polarität vom Hersteller ausdrücklich angibt (sonst: Kabel messen).
const PM = (x) => x === 'mitte_plus' || x === 'mitte_minus';
export function polFrei(pol, o) {
  return pol.sicherheit === 'gemessen' && PM(pol.wert) && !!o && PM(o.polaritaet) && o.polaritaet === pol.wert && o.polaritaet_sicherheit === 'sicher';
}
export const MESS_HINWEIS = 'Polarität vor dem ersten Einstecken messen';

export function watt(g) {
  if (zahl(g.leistung_w) != null) return { w: g.leistung_w, art: 'angabe' };
  if (zahl(g.spannung_v) != null && zahl(g.strom_a) != null) return { w: Math.round(g.spannung_v * g.strom_a * 10) / 10, art: 'netzteil' };
  return { w: null, art: null };
}

export function ampere(g) {
  if (zahl(g.strom_a) != null) return g.strom_a;
  if (zahl(g.leistung_w) != null && zahl(g.spannung_v)) return Math.round((g.leistung_w / g.spannung_v) * 100) / 100;
  return null;
}

// Wie kommt das Gerät an Strom aus Powerbank oder Ladegerät?
export function weg(g) {
  const v = zahl(g.spannung_v);
  switch (g.usb_versorgbar) {
    // USB-C-PD-Geräte (z. B. 15 V) direkt; Geräte mit Hohlbuchse UND USB-Bus-Strom laufen über USB mit 5 V
    case 'ja': return v != null && v > 5.5 && g.polaritaet === 'usb' ? { weg: 'pd', v, direkt: true } : { weg: 'usb5', v: 5 };
    case 'mit_pd_trigger': return { weg: v != null ? 'pd' : 'unklar', v, direkt: false };
    case 'mit_step_up': return { weg: v != null ? 'stepup' : 'unklar', v };
    default: return { weg: 'ac', v };
  }
}

export function stufenText(w) {
  if (w.weg === 'pd') return `USB-C PD ${fmt(w.v)} V`;
  if (w.weg === 'usb5') return 'USB 5 V';
  if (w.weg === 'stepup') return 'USB-A 5 V (Step-up)';
  if (w.weg === 'ac') return '230 V / Batterie';
  return 'erst ablesen';
}

export const polBekannt = (pol) => (pol.wert === 'mitte_plus' || pol.wert === 'mitte_minus') && pol.sicherheit !== 'unsicher';
const typFinden = (typen, art, v, pol) => typen.find((t) => t.art === art && t.v === v && (pol === undefined || t.pol === pol)) || null;

// Welches Kabel / welcher Adapter? Ergebnis: Titel, Erklärung, passende Typen (mit Suchbegriff), Stufe
export function kabel(g, pol, typen) {
  const w = weg(g); const a = ampere(g);
  const r = { weg: w, titel: '', text: '', typen: [], stufe: stufenText(w), messen: false, pruefen: false, schluessel: null };
  const P = polBekannt(pol) ? POL[pol.wert] : 'Polarität offen';
  if (w.weg === 'usb5') {
    r.titel = 'USB-Kabel an Powerbank oder USB-Ladegerät';
    r.text = `Stecker am Gerät: ${g.stecker || 'nicht belegt'}. 5 V${a ? `, mindestens ${fmt(a, 2)} A` : ''}. Kein Trigger- oder Step-up-Kabel.`;
    r.schluessel = 'usb5';
  } else if (w.weg === 'pd' && w.direkt) {
    r.titel = `USB-C-Kabel (3 A) an ein Ladegerät mit ${fmt(w.v)}-V-Stufe`;
    r.text = `Die Quelle muss „${fmt(w.v)}V⎓${a ? fmt(Math.max(a, 2), 1) : '?'}A“ oder mehr Ampere ausdrücklich anbieten.`;
    r.typen = [typen.find((t) => t.art === 'kabel')].filter(Boolean);
    r.schluessel = 'usbc' + w.v;
  } else if (w.weg === 'pd') {
    if (w.v === 15) r.typen = [typFinden(typen, 'pd_trigger', 15)].filter(Boolean);
    else if (polBekannt(pol)) r.typen = [typFinden(typen, 'pd_trigger', w.v, pol.wert)].filter(Boolean);
    else { r.typen = typen.filter((t) => t.art === 'pd_trigger' && t.v === w.v); r.messen = pol.hohl; }
    r.pruefen = pol.sicherheit !== 'gemessen';
    r.titel = `PD-Trigger ${fmt(w.v)} V, ${r.messen ? 'Polarität erst messen' : P + (r.pruefen ? ' – vorher messen' : ' (gemessen)')}`;
    r.text = `USB-C-Ladegerät oder Powerbank mit fester ${fmt(w.v)}-V-Stufe${a ? ` und mindestens ${fmt(a, 2)} A` : ''}. Der Trigger wandelt nichts um – fehlt die Stufe, kommt kein Strom.${r.messen ? '' : ` Kabel gibt es mit beiden Polaritäten: das neue Kabel vor dem ersten Einstecken messen (Polaritäts-Check)${pol.sicherheit === 'wahrscheinlich' ? ', und am Gerät ablesen – die Angabe stammt nur von Händlern' : ''}.`}`;
    r.schluessel = `pd${w.v}${r.messen ? '?' : pol.wert}`;
  } else if (w.weg === 'stepup') {
    const t = polBekannt(pol) ? typFinden(typen, 'step_up_usb_a', w.v, pol.wert) : null;
    r.messen = !polBekannt(pol);
    r.pruefen = pol.sicherheit !== 'gemessen';
    r.titel = `Step-up USB-A 5 V → ${fmt(w.v)} V, ${r.messen ? 'Polarität erst messen' : P + (r.pruefen ? ' – vorher messen' : ' (gemessen)')}`;
    r.text = `Kleiner Verbrauch: Ein Step-up-Kabel an einem USB-A-Port mit 1,5–2 A genügt.${a ? ` Gerät braucht ca. ${fmt(a, 2)} A.` : ''} Alternative: PD-Trigger ${fmt(w.v)} V mit gleicher Polarität.${r.messen ? '' : ' Das neue Kabel vor dem ersten Einstecken messen (Polaritäts-Check).'}`;
    r.typen = t ? [t] : typen.filter((x) => x.art === 'step_up_usb_a' && x.v === w.v && (r.messen || x.pol === pol.wert));
    r.schluessel = `su${w.v}${r.messen ? '?' : pol.wert}`;
  } else if (w.weg === 'unklar') {
    r.titel = 'Erst Spannung ablesen';
    r.text = 'Spannung oder Polarität sind nicht belegt. Typenschild oder Original-Netzteil ablesen, dann passend wählen.';
    r.messen = true; r.pruefen = true; r.schluessel = 'unklar';
  } else {
    r.titel = 'Kein USB-Weg';
    r.text = g.polaritaet === 'intern'
      ? 'Netzteil im Gerät: unterwegs nur Powerstation mit 230-V-Steckdose (reine Sinusspannung).'
      : (g.batterie ? `Am einfachsten mit Batterien (${g.batterie}). Sonst Original-Netzteil an einer Powerstation mit 230 V.` : 'Original-Netzteil an einer Powerstation mit 230 V.');
    r.schluessel = 'ac';
  }
  return r;
}

export function suchbegriff(t) {
  if (!t || !t.suche) return t ? t.typ : '';
  try { return new URL(t.suche).searchParams.get('k') || t.typ; } catch { return t.typ; }
}

// Warnungen für ein Gerät (stufe: rot | gelb | info | gut)
export function warnungen(g, pol) {
  const w = [];
  if (pol.hohl && pol.sicherheit !== 'gemessen' && weg(g).weg === 'usb5') {
    w.push({ stufe: 'info', text: `Über USB (5 V) gibt es keine Polaritätsfrage. Nur wer die Hohlbuchse nutzt: ${pol.wert && pol.sicherheit !== 'unsicher' ? POL[pol.wert] + ' (' + SICHER[pol.sicherheit] + ')' : 'Polarität nicht belegt'} – vorher messen.` });
    if (zahl(g.spannung_v) == null) w.push({ stufe: 'gelb', text: 'Spannung nicht belegt – Typenschild ablesen.' });
    return w;
  }
  if (pol.sicherheit === 'gemessen') {
    w.push({ stufe: 'gut', text: `Selbst gemessen: ${POL[pol.wert]}. Jedes neue Kabel genauso messen, bevor es ins Gerät kommt.` });
    if (pol.abweichung) w.push({ stufe: 'rot', text: `Deine Messung weicht von den Daten ab (${POL[pol.abweichung]}). Noch einmal messen und am Original-Netzteil gegenprüfen.` });
  } else if (pol.hohl && (pol.wert == null || pol.sicherheit === 'unsicher')) {
    w.push({ stufe: 'rot', text: 'Polarität nicht belegt – vor dem ersten Einstecken messen. Falsch herum kann das Gerät kaputtgehen.' });
  } else if (pol.hohl && pol.sicherheit === 'wahrscheinlich') {
    w.push({ stufe: 'gelb', text: 'Polarität nur von Händlern belegt, nicht vom Hersteller – vor dem ersten Einstecken am Gerät ablesen und das Kabel messen.' });
  } else if (pol.hohl && pol.sicherheit === 'sicher') {
    w.push({ stufe: 'info', text: 'Polarität vom Hersteller belegt. Das Kabel trotzdem vor dem ersten Einstecken messen – Kabel gibt es mit beiden Polaritäten.' });
  }
  if (g.polaritaet === 'intern') w.push({ stufe: 'rot', text: 'Netzteil im Gerät: nicht per USB versorgbar.' });
  else if (g.usb_versorgbar === 'nein') w.push({ stufe: 'gelb', text: 'Nicht per USB versorgbar.' });
  if (pol.hohl && /unsicher|nachmessen|wahrscheinlich|nicht belegt/i.test(g.stecker || 'unsicher')) w.push({ stufe: 'gelb', text: `Steckermaß nicht sicher belegt – Buchse nachmessen. Angabe: ${g.stecker || 'keine'}.` });
  if (zahl(g.spannung_v) == null && g.polaritaet !== 'intern') w.push({ stufe: 'gelb', text: 'Spannung nicht belegt – Typenschild ablesen.' });
  return w;
}

// ---------- Produkte ----------
export function produkteFuer(gid, produkte) {
  const passt = []; const nicht = [];
  for (const p of produkte) {
    const a = p.passt_zu.find((x) => x.geraet === gid); if (a) passt.push({ p, text: a.bedingung });
    const b = p.passt_nicht.find((x) => x.geraet === gid); if (b) nicht.push({ p, text: b.grund });
  }
  return { passt, nicht };
}

function steckerMass(s) {
  s = (s || '').replace(/\s/g, '');
  if (/4,8x1,7/.test(s)) return '4,8x1,7';
  if (/3,5x1,35/.test(s)) return '3,5x1,35';
  if (/5,5x2,5/.test(s) && !/2,1/.test(s)) return '5,5x2,5';
  if (/2,1\/2,5/.test(s)) return 'beide';
  if (/5,5x2,1|Innenstift2,1/.test(s)) return '5,5x2,1';
  return null;
}

// Passt Produkt p zu Gerät g? Erst die geprüften Listen, sonst nachrechnen.
export function pruefe(p, g, pol) {
  const zu = p.passt_zu.find((x) => x.geraet === g.id);
  const o0 = p.ausgang || {};
  const polAbh = pol.hohl && (p.art === 'pd_trigger' || p.art === 'step_up_usb_a' || p.art === 'netzteil');
  if (zu) {
    if (polAbh && pol.sicherheit === 'gemessen' && PM(o0.polaritaet) && o0.polaritaet !== pol.wert) {
      return { stufe: 'nein', text: `falsche Polarität laut deiner Messung (Gerät ${POL[pol.wert]}, Kabel ${POL[o0.polaritaet]}) – Schaden möglich`, quelle: 'geprüft + Messung' };
    }
    let stufe = /messen|nur wenn|prüfen|kaum Reserve|knapp|an der Grenze/i.test(zu.bedingung) ? 'bedingt' : 'passt';
    let text = zu.bedingung;
    if (polAbh && !polFrei(pol, o0)) { stufe = 'bedingt'; if (!/messen/i.test(text)) text += ' · ' + MESS_HINWEIS; }
    else if (polAbh) {
      // Gerät selbst gemessen, Kabel-Polarität vom Hersteller: Polaritäts-Bedingungen sind erfüllt, Rest bleibt
      const rest = text.replace(/nur wenn[^;·]*?(Mitte|innen|Messung)[^;·]*/gi, '').replace(/Polarität vorher messen|erst messen[^;·]*/gi, '');
      stufe = /nur wenn|prüfen|kaum Reserve|knapp|an der Grenze/i.test(rest) ? 'bedingt' : 'passt';
      text += ' · passt zu deiner Messung';
    }
    if (p.art === 'adapter' && !/Sitz/.test(text)) { stufe = 'bedingt'; text += ' · Sitz an der Buchse prüfen'; }
    return { stufe, text, quelle: 'geprüft' };
  }
  const nein = p.passt_nicht.find((x) => x.geraet === g.id);
  if (nein) return { stufe: 'nein', text: nein.grund, quelle: 'geprüft' };
  const r = (stufe, text) => ({ stufe, text, quelle: 'berechnet' });
  const o = p.ausgang || {};
  const w = weg(g);
  if (p.art === 'pd_trigger' || p.art === 'step_up_usb_a' || p.art === 'netzteil') {
    if (!pol.hohl) return r('nein', g.polaritaet === 'usb' ? 'Gerät hat USB, keine Hohlbuchse' : 'Netzteil im Gerät – keine Hohlbuchse');
    const gv = zahl(g.spannung_v);
    if (gv == null) return r('unklar', 'Gerätespannung nicht belegt – Typenschild ablesen');
    if (o.spannung_v != null && Math.abs(o.spannung_v - gv) > 0.4) {
      return r('nein', o.spannung_v > gv ? `${fmt(o.spannung_v)} V statt ${fmt(gv)} V – zu viel Spannung, Schaden möglich` : `${fmt(o.spannung_v)} V statt ${fmt(gv)} V – zu wenig`);
    }
    const gp = pol.wert; const pp = o.polaritaet;
    if ((gp === 'mitte_plus' || gp === 'mitte_minus') && (pp === 'mitte_plus' || pp === 'mitte_minus') && gp !== pp) {
      return r('nein', `falsche Polarität (Gerät ${POL[gp]}, Kabel ${POL[pp]}) – Schaden möglich`);
    }
    const ga = ampere(g);
    if (ga != null && o.strom_a != null && o.strom_a < ga) return r('nein', `${fmt(o.strom_a, 2)} A < ${fmt(ga, 2)} A – zu schwach`);
    const sm = steckerMass(g.stecker); const pm = steckerMass(o.stecker);
    if (sm && pm && pm !== 'beide' && sm !== pm) {
      if (sm === '5,5x2,5' && pm === '5,5x2,1') return r('bedingt', 'Buchse 5,5 x 2,5 mm – ein 2,1er-Stecker sitzt locker');
      return r('nein', `anderer Stecker (Gerät ${sm} mm, Kabel ${pm} mm)`);
    }
    const offen = [];
    if (!polFrei(pol, o)) offen.push(PM(gp) && PM(pp) ? MESS_HINWEIS : 'Polarität erst messen');
    if (ga != null && o.strom_a != null && o.strom_a < ga * 1.2) offen.push('kaum Ampere-Reserve');
    if (ga == null) offen.push('Gerätestrom nicht belegt');
    if (!sm) offen.push('Steckermaß am Gerät prüfen');
    if (p.art === 'pd_trigger') offen.push(`Quelle braucht feste ${fmt(o.spannung_v)}-V-Stufe`);
    if (p.art === 'netzteil') offen.push('Steckernetzteil – nicht autark');
    return r(offen.some((x) => /messen|Reserve|nicht belegt|prüfen/.test(x)) ? 'bedingt' : 'passt', offen.join(' · ') || 'Spannung, Polarität und Strom passen');
  }
  if (p.art === 'adapter') return pol.hohl ? r('bedingt', 'Nur Winkel/Adapter – ändert Spannung und Polarität nicht; Steckermaß prüfen') : r('nein', 'Gerät hat keine Hohlbuchse');
  if (p.art === 'kabel') {
    if (w.weg === 'pd' && w.direkt) return r('passt', 'USB-C-Strom vom PD-Ladegerät');
    if (w.weg === 'usb5' && /USB-C/i.test(g.stecker || '')) return r('passt', 'USB-C-Strom');
    if (w.weg === 'pd') return r('bedingt', 'nur als Zuleitung zu einem Aufsteck-Tip');
    return r('unklar', 'reines USB-C-Kabel, wandelt keine Spannung');
  }
  if (p.art === 'ladegeraet') {
    const st = o.stufen_v || [];
    if (w.weg === 'usb5') return r('passt', '5 V an jedem Port');
    if (w.weg === 'pd') return st.includes(w.v) ? r(w.direkt ? 'passt' : 'bedingt', w.direkt ? `${fmt(w.v)}-V-Stufe vorhanden` : `${fmt(w.v)}-V-Stufe vorhanden, dazu PD-Trigger nötig`) : r('nein', `keine ${fmt(w.v)}-V-Stufe`);
    if (w.weg === 'stepup') return r('bedingt', 'am USB-A-Port mit Step-up-Kabel');
    return r('nein', 'Gerät nicht per USB versorgbar');
  }
  return r('unklar', 'nicht bewertet');
}

// ASINs aus eingefügtem Text (Links oder nackte Nummern)
export function findeAsins(text) {
  const t = String(text || '');
  const aus = []; const kurz = [];
  const add = (a, roh) => { a = a.toUpperCase(); if (!aus.some((x) => x.asin === a)) aus.push({ asin: a, roh }); };
  const reUrl = /(?:\/dp\/|\/gp\/product\/|\/gp\/aw\/d\/|\/exec\/obidos\/ASIN\/|\/o\/ASIN\/|\/product\/)([A-Za-z0-9]{10})(?=[/?#&\s]|$)/g;
  let m;
  while ((m = reUrl.exec(t))) add(m[1], m[0]);
  const ohneUrl = t.replace(/https?:\/\/\S+/g, ' ');
  const reNackt = /\b(B0[A-Z0-9]{8})\b/gi;
  while ((m = reNackt.exec(ohneUrl))) add(m[1], m[1]);
  const reKurz = /\b(?:https?:\/\/)?(?:amzn\.(?:to|eu)|a\.co)\/\S+/gi;
  while ((m = reKurz.exec(t))) kurz.push(m[0]);
  return { asins: aus, kurz };
}

// ---------- Powerbank-Rechner ----------
export function bedarfGeraet(g, pol, wEigen) {
  const w = weg(g); const ww = watt(g);
  const leistung = zahl(wEigen) != null ? wEigen : ww.w;
  let a = ampere(g);
  if (a == null && leistung != null && w.v) a = Math.round((leistung / w.v) * 100) / 100;
  return { id: g.id, name: g.modell, weg: w.weg, v: w.v, direkt: !!w.direkt, a, w: leistung, w_art: zahl(wEigen) != null ? 'eigen' : ww.art };
}

function stufeAn(port, v) { return port.stufen.find((s) => Math.abs(s.v - v) < 0.05) || null; }

// Kann Port p Bedarf b übernehmen? Liefert null oder { text, hinweis }
export function portKann(p, b) {
  const fuenf = () => p.stufen.find((s) => s.v === 5) || null;
  if (p.typ === 'AC') return b.weg === 'pd' || b.weg === 'stepup' || b.weg === 'usb5' || b.weg === 'ac' ? { text: 'Original-Netzteil an 230 V', ac: true } : null;
  if (b.weg === 'ac' || b.weg === 'unklar') return null;
  if (p.typ === 'KFZ') {
    if (b.weg === 'pd' && !b.direkt && Math.abs(b.v - 12) < 0.05) return { text: 'Kfz-Stecker → Hohlstecker, 12 V', hinweis: (p.stufen[0] && p.stufen[0].v !== 12 ? `${fmt(p.stufen[0].v)} V – Toleranz im Handbuch prüfen; ` : '') + 'Polarität des Kabels erst messen' };
    return null;
  }
  if (b.weg === 'pd') {
    if (p.typ !== 'C') return null;
    const s = stufeAn(p, b.v);
    if (!s) return null;
    if (b.a != null && s.a < b.a) return null;
    if (b.w != null && p.max_w != null && b.w > p.max_w) return null;
    return { text: b.direkt ? `USB-C ${fmt(b.v)} V` : `PD-Trigger ${fmt(b.v)} V` };
  }
  // 5 V: USB-Gerät oder Step-up
  const s5 = fuenf();
  const brauchA = b.weg === 'stepup' ? (b.a != null ? (b.v * b.a) / 5 / 0.85 : 1.5) : (b.a || 0.5);
  if (s5 && s5.a < brauchA) return null;
  return { text: b.weg === 'stepup' ? `Step-up 5 → ${fmt(b.v)} V` : 'USB 5 V', hinweis: s5 ? null : '5-V-Strom an diesem Port nicht belegt' };
}

// Ordnet Bedarfe den Ports zu (kleine Suche, maximiert die versorgten Geräte)
export function zuordnen(bedarfe, ports) {
  const n = bedarfe.length;
  const kann = bedarfe.map((b) => ports.map((p) => portKann(p, b)));
  const reihe = [...bedarfe.keys()].sort((i, j) => kann[i].filter(Boolean).length - kann[j].filter(Boolean).length);
  const belegt = ports.map(() => ({ n: 0, w: 0 }));
  let best = { zahl: -1, wahl: [] };
  const wahl = new Array(n).fill(-1);
  let schritte = 0;
  (function suche(k, zahl) {
    if (++schritte > 20000) return;
    if (zahl + (n - k) <= best.zahl) return;
    if (k === n) { best = { zahl, wahl: wahl.slice() }; return; }
    const i = reihe[k]; const b = bedarfe[i];
    for (let pi = 0; pi < ports.length; pi++) {
      if (!kann[i][pi]) continue;
      const p = ports[pi];
      const mehr = p.mehrfach || p.typ === 'AC';
      if (!mehr && belegt[pi].n > 0) continue;
      if (mehr && p.max_w != null && b.w != null && belegt[pi].w + b.w > p.max_w) continue;
      belegt[pi].n++; belegt[pi].w += b.w || 0; wahl[i] = pi;
      suche(k + 1, zahl + 1);
      belegt[pi].n--; belegt[pi].w -= b.w || 0; wahl[i] = -1;
      if (best.zahl === n) return;
    }
    suche(k + 1, zahl);
  })(0, 0);
  const zu = ports.map((p) => ({ port: p, geraete: [] }));
  const fehlt = [];
  best.wahl.forEach((pi, i) => { if (pi >= 0) zu[pi].geraete.push({ b: bedarfe[i], wie: kann[i][pi] }); else fehlt.push(bedarfe[i]); });
  if (best.zahl < 0) bedarfe.forEach((b) => fehlt.push(b));
  return { zuordnung: zu, fehlt };
}

export function bewerte(m, bedarfe, stunden, handyWh, faktor) {
  const last = bedarfe.reduce((s, b) => s + (b.w || 0), 0);
  const unbekannt = bedarfe.filter((b) => b.w == null).length;
  const bedarfWh = last * stunden + (handyWh || 0);
  const nennWh = m.kapazitaet_wh;
  const nutz = nennWh != null ? nennWh * faktor : null;
  const ports = m.ports_app;
  // Geräte, die dieses Modell grundsätzlich nicht versorgen kann
  const nie = bedarfe.filter((b) => !ports.some((p) => portKann(p, b)));
  const machbar = bedarfe.filter((b) => !nie.includes(b));
  let stueck = 1; let erg = zuordnen(machbar, ports);
  while (erg.fehlt.length && stueck < 6) {
    stueck++;
    const viele = []; for (let k = 0; k < stueck; k++) for (const p of ports) viele.push({ ...p, bank: k + 1 });
    erg = zuordnen(machbar, viele);
  }
  const zuViele = erg.fehlt; // auch mit 6 Stück keine freien Ausgänge mehr
  const stueckEnergie = nutz ? Math.max(1, Math.ceil(bedarfWh / nutz - 1e-9)) : null;
  const stueckGesamt = Math.max(stueck, stueckEnergie || 1);
  const laufzeit = nutz && last > 0 ? Math.max(0, (nutz * stueckGesamt - (handyWh || 0)) / last) : null;
  const laufzeit1 = nutz && last > 0 ? Math.max(0, (nutz - (handyWh || 0)) / last) : null;
  let status;
  if (!bedarfe.length) status = 'leer';
  else if (nie.length === bedarfe.length) status = 'nein';
  else if (nie.length || zuViele.length) status = 'teilweise';
  else if (stueckGesamt === 1) status = 'passt';
  else status = 'mehrere';
  const gesamtOk = m.gesamt_w == null || last <= m.gesamt_w * stueckGesamt;
  return {
    m, last, unbekannt, bedarfWh, nennWh, nutz, laufzeit, laufzeit1, stueck: stueckGesamt, stueckPorts: stueck, stueckEnergie,
    zuordnung: erg.zuordnung.filter((z) => z.geraete.length), fehlt: zuViele, nie, status, gesamtOk,
    flug: nennWh != null ? nennWh <= 100 : null,
  };
}

export const STATUS_RANG = { passt: 0, mehrere: 1, teilweise: 2, nein: 3, leer: 4 };
export function preisZahl(s) { const m = String(s || '').match(/\d+/); return m ? +m[0] : 9999; }
