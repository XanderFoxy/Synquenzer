# Korrekturen aus der adversarialen Prüfung (29.11.2026). Idempotent: mehrfaches Anwenden ändert nichts mehr.
# Wird von bau/daten_bauen.py auf die geladenen Daten angewendet. Direkt aufgerufen
#   python3 -I bau/korrekturen.py
# schreibt dieselben Korrekturen auch in die Quelldateien daten/lehrplan.json, daten/teile/teil*.json,
# daten/reparatur.json und daten/fallbeispiele.json.
# Leitlinie: Die App leitet keine Arbeit unter Netz- oder Hochspannung an. Gemessen wird im laufenden Gerät nur,
# wenn es seinen Strom als Kleinspannung von außen bekommt (Steckernetzteil, Batterie). Geräte mit eingebautem
# Netzteil werden nie offen betrieben; Netzteil, Netzteil-Elkos und Inverter bleiben tabu (Fachwerkstatt).
import json, os, sys

KLEIN = 'Nur bei Geräten mit Steckernetzteil oder Batterien: '
NICHT_OFFEN = 'Ein Gerät mit eingebautem Netzteil wird nicht offen betrieben.'


def _ersetze_text(o, alt, neu, z):
    if isinstance(o, str):
        if alt in o and neu not in o:
            z[0] += 1
            return o.replace(alt, neu)
        return o
    if isinstance(o, list):
        return [_ersetze_text(v, alt, neu, z) for v in o]
    if isinstance(o, dict):
        return {k: _ersetze_text(v, alt, neu, z) for k, v in o.items()}
    return o


# ---------------- Lehrplan ----------------
LP_TEXT = [
    # L12: Effektivwert ist kein einfacher Mittelwert
    ('Die angegebenen 230 V sind ein Mittelwert (Effektivwert); die Spitzen der Welle erreichen etwa 325 V.',
     'Die angegebenen 230 V sind der Effektivwert – so viel Wärme wie bei 230 V Gleichspannung; die Spitzen der Welle erreichen etwa 325 V.'),
    # L12/L30: Gleichspannungs-Zeichen am Multimeter
    ('V mit gerader Linie für Gleichspannung', 'V mit gerader Linie (oft mit gestrichelter Linie darunter) für Gleichspannung'),
    # L15: Gleichstrom statt Gleichspannung
    ('Kondensatoren lassen Gleichspannung nicht dauerhaft durch', 'Kondensatoren lassen Gleichstrom nicht dauerhaft durch'),
    # L20: Schaltregler werden auch warm, nur deutlich weniger
    ('Schaltregler arbeiten anders und werden kaum warm.', 'Schaltregler arbeiten anders und werden deutlich weniger warm.'),
    # L25: Sicherung nur im Außenhalter selbst tauschen
    ('Prüfen: im ausgesteckten Gerät ausbauen und mit der Durchgangsprüfung messen.',
     'Prüfen: Eine Sicherung in einem Halter, der von außen zugänglich ist (zum Beispiel an der Rückwand), im ausgesteckten Gerät herausnehmen und mit der Durchgangsprüfung messen. Sitzt die Netzsicherung innen auf der Netzteil-Platine, bleibt der Tausch Sache der Fachwerkstatt.'),
    ('Netzsicherungen sitzen auf der Netzseite. Nur im ausgesteckten Gerät tauschen.',
     'Netzsicherungen sitzen auf der Netzseite. Nur im ausgesteckten Gerät und nur in einem von außen zugänglichen Halter tauschen; sitzt sie innen im Netzteil: Fachwerkstatt.'),
]


def lehrplan(lp):
    z = [0]
    for alt, neu in LP_TEXT:
        lp = _ersetze_text(lp, alt, neu, z)
    return lp, z[0]


# ---------------- Reparatur ----------------
SICHERHEIT = {
    'netz-aus': {'regel': 'Vor dem Öffnen Netzstecker ziehen bzw. Steckernetzteil und Batterien abnehmen.',
                 'warum': 'Ausgesteckt ist der Netzteil-Bereich trotzdem nicht harmlos: Seine großen Elkos können noch eine gefährliche Ladung halten, Warten allein ist keine Garantie. Darum bleibt er tabu.'},
    'elkos-entladen': {'regel': 'Netzteil-Elkos nicht selbst entladen, nicht kurzschließen und nicht selbst tauschen.',
                       'warum': 'Sie können auch ausgesteckt lebensgefährlich geladen sein. Fachleute entladen sie mit passenden Widerständen und messen nach – dafür braucht es Ausbildung und Prüfgeräte. Ein Kurzschluss mit Werkzeug kann Funken, Verbrennungen und Schäden verursachen.'},
    'trenntrafo': {'regel': 'An netzführenden Teilen wird im Betrieb weder gearbeitet noch gemessen – das bleibt Fachleuten vorbehalten.',
                   'warum': 'Auch ein Trenntransformator schützt nicht vor jedem Fehler, ein Stelltransformator trennt gar nicht. Sicherungen und Leitungsschutzschalter sind zu langsam, um Menschen zu schützen.'},
    'eine-hand': {'regel': 'Im Betrieb nur an Kleinspannung messen (Batterie oder Steckernetzteil); Messklemmen vorher im ausgeschalteten Zustand anbringen.',
                  'warum': 'So bleiben die Hände frei und die Messspitze rutscht nicht ab – ein Abrutscher kann auch bei Kleinspannung Bauteile kurzschließen. ' + NICHT_OFFEN},
    'hochspannung-licht': {'regel': 'Wandler (Inverter) für Röhren- und Leuchtfolien-Beleuchtung nicht öffnen, nicht anfassen und nicht daran messen.',
                           'warum': 'Sie erzeugen im Betrieb hohe Wechselspannungen, je nach Bauart mehrere hundert bis über tausend Volt. Prüfung und Umbau auf LED gehören in die Fachwerkstatt.'},
    'esd': {'warum': 'Statische Entladung kann Chips zerstören. Der Widerstand im Armband lässt die Ladung langsam abfließen und begrenzt den Strom durch den Körper. Das Armband ist für ausgesteckte Geräte gedacht, nie für Arbeiten an Netzspannung.'},
}


def _netzgeraet():
    return {'art': 'ergebnis', 'titel': 'Eingebautes Netzteil: ab hier Fachwerkstatt',
            'diagnose': 'Bei Geräten mit eingebautem Netzteil liegt innen Netzspannung an, und die Netzteil-Elkos können auch ausgesteckt noch geladen sein. Messungen im offenen, eingesteckten Gerät und alle Arbeiten am Netzteil gehören in eine Fachwerkstatt oder zu einer Elektrofachkraft.',
            'tun': ['Gerät ausgesteckt lassen und nicht offen betreiben.',
                    'Symptom und bisherige Prüfungen aufschreiben – das spart in der Werkstatt Zeit.',
                    'Eine Fachwerkstatt fragen oder ein Repair-Café, in dem eine Elektrofachkraft mitarbeitet.',
                    'Selbst möglich bleibt, nur am ausgesteckten Gerät und abseits des Netzteils: Sichtprüfung, Stecker und Kontakte reinigen, Kabel durchmessen, Tasten und Display-Kabel prüfen.'],
            'profi_empfohlen': True, 'gefahr': 'netz', 'quellen': ['sam-safety', 'rep-ini']}


# je Baum: Feld-Überschreibungen pro Knoten, angehängte Antworten, neue Knoten
BAEUME = {
    'geht-nicht-an': {
        'vorab': 'Zuerst ohne Öffnen prüfen. Vor dem Öffnen Netzstecker ziehen bzw. Steckernetzteil und Batterien abnehmen. Hat das Gerät ein eingebautes Netzteil (Netzkabel direkt am Gerät), bleibt dessen Bereich tabu: Die Elkos dort können auch ausgesteckt gefährlich geladen sein, Warten allein ist keine Garantie. Im laufenden Gerät gemessen wird hier nur bei Geräten mit Steckernetzteil oder Batterien.',
        'knoten': {
            'g2': {'pruefen': 'Netzstecker ziehen. Gerätesicherung suchen. Sitzt sie in einem Halter, der von außen zugänglich ist (zum Beispiel an der Rückseite): herausnehmen und durchmessen. Sitzt sie innen auf der Netzteil-Platine: nicht selbst ausbauen.',
                   'messen.wo': 'Beide Kappen der ausgebauten Sicherung (nur Halter von außen)'},
            'g3': {'pruefen': 'Nur im ausgesteckten Gerät und nur im Halter von außen: einmal durch eine Sicherung mit genau gleichen Werten ersetzen – Nennstrom, Auslösecharakteristik (flink/träge), Spannung und Bauform. Nie überbrücken, nie einen höheren Wert einsetzen. Dann das geschlossene Gerät einstecken und einschalten.'},
            'g4': {'pruefen': 'Dieser Schritt gilt nur für Geräte, die ihren Strom als Kleinspannung von außen bekommen (Steckernetzteil oder Batterien). Gerät ausgesteckt öffnen, Messleitungen anklemmen, dann Strom anschließen und messen: hinter der Versorgungsbuchse, an den Ausgängen der Spannungsregler bzw. am Versorgungsstecker der Hauptplatine, Minusleitung an Masse. Sollwerte stehen im Schaltplan des Service-Handbuchs. ' + NICHT_OFFEN,
                   'messen.wo': 'Versorgungsbuchse, Ausgänge der Spannungsregler, Versorgungsstecker der Hauptplatine', 'gefahr': 'klein'},
            'g5': {'pruefen': KLEIN + 'Gerät aus. Den Versorgungsstecker zur Hauptplatine bzw. zur betroffenen Platine abziehen, wieder einschalten und die fehlende Spannung erneut messen.',
                   'messen.wo': 'Reglerausgang ohne angeschlossene Platine', 'gefahr': 'klein'},
            'g6': {'pruefen': KLEIN + 'Spannungen sind da. Jetzt prüfen, ob sie sauber sind: Multimeter auf Wechselspannung (AC) stellen und an denselben Gleichspannungen messen, oder mit dem Oszilloskop ansehen.',
                   'messen.wo': 'Gleichspannungen hinter den Reglern', 'gefahr': 'klein'},
            'g8': {'pruefen': KLEIN + 'Für Fortgeschrittene mit Oszilloskop oder Logiktester: Am Hauptprozessor die Reset-Leitung und den Takt (Quarz) prüfen. Die Pins stehen im Datenblatt des Prozessors bzw. im Schaltplan.', 'gefahr': 'klein'},
            'e-g-kurzschluss-primaer': {'tun': ['Nicht weiter Sicherungen verbrauchen und das Gerät nicht mehr einstecken.',
                                                'Ein eingebautes Netzteil nicht selbst öffnen oder reparieren: Das gehört in eine Fachwerkstatt oder zu einer Elektrofachkraft.',
                                                'Bei einem Steckernetzteil: nicht öffnen, sondern durch ein passendes, geprüftes Netzteil ersetzen.'],
                                        'profi_empfohlen': True},
            'e-g-kurzschluss-platine': {'tun': ['Widerstand der betroffenen Versorgung gegen Masse messen (Gerät aus und ausgesteckt).',
                                                'Gerät vom Steckernetzteil getrennt lassen. Mit einem Labornetzteil mit Strombegrenzung eine niedrige Spannung in die betroffene Versorgung einspeisen und das warm werdende Bauteil suchen (Finger, Wärmebildkamera oder Isopropanol, das dort schneller verdunstet).',
                                                'Betroffenes Bauteil auslöten und ersetzen.'], 'gefahr': 'klein'},
            'e-g-netzteil-intern': {'titel': 'Versorgung im Gerät defekt',
                                    'diagnose': 'Häufig ausgetrocknete Elkos, ein defekter Spannungsregler oder eine Schutzdiode, oder kalte Lötstellen an Reglern und Buchsen.',
                                    'tun': ['Sichtprüfung im ausgesteckten Gerät: gewölbte oder ausgelaufene Elkos, braune Stellen, Risse um Lötstellen.',
                                            'Spannungsregler: Eingang und Ausgang messen. Liegt am Eingang genug an und am Ausgang nichts, ist der Regler verdächtig.',
                                            'Regler, Diode oder Elko im ausgesteckten Gerät tauschen und danach nachmessen.'],
                                    'profi_empfohlen': False, 'gefahr': 'klein'},
            'e-g-elkos': {'tun': ['Sieb-Elkos hinter der Versorgungsbuchse und an den Reglern tauschen (gleiche Kapazität, gleiche oder höhere Spannung, 105-°C-Typen).',
                                  'Polung beachten.', 'Elkos in einem eingebauten Netzteil tauscht die Fachwerkstatt.'], 'gefahr': 'klein'},
        },
        'antworten': {'g2': ('Sicherung sitzt innen auf der Netzteil-Platine', 'e-g-netzgeraet'),
                      'g4': ('Gerät hat ein eingebautes Netzteil', 'e-g-netzgeraet')},
        'neu': {'e-g-netzgeraet': _netzgeraet},
    },
    'display': {
        'vorab': 'Wandler für alte Hintergrundbeleuchtungen (Röhre oder Leuchtfolie) erzeugen Hochspannung: nicht öffnen, nicht anfassen, nicht daran messen. Im laufenden Gerät gemessen wird hier nur bei Geräten mit Steckernetzteil oder Batterien.',
        'knoten': {
            'd2': {'pruefen': 'Gerät bei geschlossenem Gehäuse einschalten und im abgedunkelten Raum auf das Display schauen.'},
            'd4': {'pruefen': 'Kontrastregler (falls vorhanden) über den ganzen Weg drehen. Hilft das nicht und bekommt das Gerät seinen Strom von außen (Steckernetzteil oder Batterien): die Kontrastspannung am Displaystecker messen. Welcher Pin das ist, steht im Datenblatt des Moduls (Typnummer auf der Rückseite) oder im Schaltplan. ' + NICHT_OFFEN,
                   'gefahr': 'klein'},
            'd5': {'pruefen': 'Display bei geschlossenem Gehäuse genau ansehen und mit dem Finger leicht auf den Rand der Blende drücken.'},
            'e-d-licht': {'tun': ['LED-Licht (zwei dünne Drähte mit wenigen Volt) in Geräten mit Steckernetzteil oder Batterien: Versorgung am LED-Stecker messen, Vorwiderstand und Lötstellen im ausgesteckten Gerät prüfen.',
                                  'Röhre oder Leuchtfolie: nicht selbst am Wandler messen, ihn nicht abklemmen und nicht ausbauen – er erzeugt Hochspannung. Prüfung und Umbau auf LED macht die Fachwerkstatt; LED ist oft die dauerhafte Lösung.'],
                          'profi_empfohlen': True},
            'e-d-verbindung': {'tun': ['Gerät ausstecken, Display ausbauen, Kontaktstreifen und Glasränder mit Isopropanol reinigen.',
                                       'Rahmen gleichmäßig wieder anziehen.', 'Angeklebte Flexkabel nur mit viel Erfahrung nachkleben.']},
        },
        'antworten': {'d4': ('Regler hilft nicht, Gerät hat ein eingebautes Netzteil', 'e-d-netzgeraet')},
        'neu': {'e-d-netzgeraet': _netzgeraet},
    },
    'tasten': {
        'knoten': {
            't4': {'pruefen': 'Gerät aus und ausgesteckt. Kontaktpads der Taste auf der Platine suchen und Widerstand messen, während die Gummikappe gedrückt wird.'},
            'e-t-scan': {'tun': ['Kabel und Stecker zur Tastatur im ausgesteckten Gerät prüfen.',
                                 'Versorgung der Tastaturplatine messen – nur bei Geräten mit Steckernetzteil oder Batterien; bei eingebautem Netzteil: Fachwerkstatt.'],
                         'gefahr': 'klein'},
        },
    },
    'ton': {
        'knoten': {
            's5': {'pruefen': KLEIN + 'Gerät ausgesteckt öffnen, Messleitungen anklemmen, dann einschalten und die Versorgung des Audioteils messen (oft ±12 V oder ±15 V, im Schaltplan nachsehen) und auf Brummanteil prüfen. ' + NICHT_OFFEN,
                   'messen.wo': 'Versorgungspins der Operationsverstärker bzw. Ausgänge der Spannungsregler', 'gefahr': 'klein'},
            'e-s-versorgung': {'gefahr': 'klein'},
            'e-s-elkos': {'tun': ['Elkos an der Audio-Versorgung und hinter den Reglern tauschen.', 'Elkos in einem eingebauten Netzteil tauscht die Fachwerkstatt.'], 'gefahr': 'klein'},
            'e-s-audio-kette': {'tun': ['Nur bei Geräten mit Steckernetzteil oder Batterien: Signal mit dem Oszilloskop vom Wandler-Ausgang bis zur Buchse verfolgen.',
                                        'Koppelelkos im Signalweg im ausgesteckten Gerät tauschen.'], 'gefahr': 'klein'},
        },
        'antworten': {'s5': ('Gerät hat ein eingebautes Netzteil', 'e-s-netzgeraet')},
        'neu': {'e-s-netzgeraet': _netzgeraet},
    },
    'laufwerk': {
        'knoten': {
            'f3': {'pruefen': 'Gerät aus und ausgesteckt. Laufwerk ausbauen. Antriebsriemen (bei älteren Laufwerken) auf Ausleiern oder Zerfall prüfen. ' + KLEIN + 'Laufwerk wieder anstecken, einschalten und die Spannung am Versorgungsstecker messen.',
                   'gefahr': 'klein'},
        },
        'antworten': {'f3': ('Riemen in Ordnung, Gerät hat ein eingebautes Netzteil', 'e-f-netzgeraet')},
        'neu': {'e-f-netzgeraet': _netzgeraet},
    },
    'einstellungen': {
        'knoten': {
            'b3': {'pruefen': 'Gerät aus und vom Netz (Netzstecker bzw. Steckernetzteil ab). Spannung direkt am Versorgungspin des Speicherchips messen (Pin laut Datenblatt/Schaltplan). Zwischen Batterie und Speicher sitzen meist eine Diode und ein Widerstand.'},
        },
    },
    'wackelkontakt': {
        'vorab': 'Von außen darfst du jedes Gerät bewegen und abklopfen. Geöffnet und eingeschaltet getestet werden nur Geräte mit Steckernetzteil oder Batterien, und nur mit einem Kunststoffstab. ' + NICHT_OFFEN,
        'knoten': {
            'w2': {'pruefen': KLEIN + 'Gerät ausgesteckt öffnen, wieder anschließen und im Betrieb mit einem Kunststoffstab einzelne Bereiche der Platine antippen, bis die Stelle gefunden ist. ' + NICHT_OFFEN,
                   'gefahr': 'klein'},
            'w4': {'pruefen': KLEIN + 'Fehlerbereich im Betrieb gezielt erwärmen (Föhn, mit Abstand) oder mit Kältespray abkühlen, jeweils nur ein Bauteil, und beobachten.',
                   'gefahr': 'klein'},
        },
        'antworten': {'w2': ('Gerät hat ein eingebautes Netzteil', 'e-w-netzgeraet'),
                      'w4': ('Gerät hat ein eingebautes Netzteil', 'e-w-netzgeraet')},
        'neu': {'e-w-netzgeraet': _netzgeraet},
    },
}

FEHLER = {
    'elkos': {
        'kurz': 'Nach 30 Jahren und mehr ein Hauptverdächtiger, vor allem im Netzteil – dort ist der Tausch Sache der Fachwerkstatt.',
        'loesung[0]': 'Gerät vom Netz. Elkos eines eingebauten Netzteils nicht selbst entladen oder tauschen – das macht eine Fachwerkstatt. Selbst tauschen kannst du Elkos auf Kleinspannungs-Platinen (Logik, Audio, Display) und in Geräten mit Steckernetzteil.',
        'vorsicht[0]': 'Netzteil-Elkos können auch nach dem Ausstecken gefährlich geladen sein – nicht anfassen, nicht selbst entladen; Warten allein ist keine Garantie.',
    },
    'hintergrundlicht': {
        'titel': 'Hintergrundlicht schwach: Röhre, Leuchtfolie oder LED',
        'loesung': ['Lichtart bestimmen, ohne etwas anzufassen: Röhre (dünnes Glasrohr am Rand), Leuchtfolie (dünne Folie hinter dem Display) oder LEDs.',
                    'Röhre oder Leuchtfolie: nicht selbst am Wandler messen, ihn nicht abklemmen und nicht ausbauen – er erzeugt Hochspannung.',
                    'Den Umbau auf LED eine Fachwerkstatt machen lassen: Dort wird der Wandler sicher stillgelegt, Röhre oder Folie gegen ein LED-Leuchtpanel getauscht und das LED-Licht mit Vorwiderstand oder Konstantstrom-Treiber aus einer vorhandenen Kleinspannung versorgt.',
                    'LED-Licht (wenige Volt, kein Wandler): Lötstellen und Vorwiderstand im ausgesteckten Gerät prüfen; die LEDs dürfen nicht heiß werden.'],
        'vorsicht[0]': 'SICHERHEIT: Wandler für Röhren und Leuchtfolien erzeugen im Betrieb hohe Wechselspannungen, je nach Bauart mehrere hundert bis über tausend Volt. Wandler nicht öffnen, nicht anfassen, nicht daran messen.',
        'vorsicht[1]': 'Wandler sitzen oft nahe am Netzteil, dessen Elkos auch ausgesteckt geladen sein können.',
        'material': ['Für die Werkstatt: LED-Panel oder LED-Streifen', 'Vorwiderstand oder LED-Treiber', 'Multimeter'],
    },
}


def _setze(o, pfad, wert):
    # pfad wie 'messen.wo' oder 'loesung[0]'
    teile = pfad.split('.')
    for t in teile[:-1]:
        o = o.setdefault(t, {})
    t = teile[-1]
    if t.endswith(']'):
        n, i = t[:-1].split('[')
        o[n][int(i)] = wert
    else:
        o[t] = wert


def reparatur(r):
    z = 0
    for s in r['sicherheit']:
        for k, v in SICHERHEIT.get(s['id'], {}).items():
            if s.get(k) != v:
                s[k] = v; z += 1
    for b in r['baeume']:
        k = BAEUME.get(b['id'])
        if not k:
            continue
        if 'vorab' in k and b['vorab'] != k['vorab']:
            b['vorab'] = k['vorab']; z += 1
        for nid, felder in k.get('knoten', {}).items():
            n = b['knoten'][nid]
            for f, v in felder.items():
                _setze(n, f, v); z += 1
        for nid, fab in k.get('neu', {}).items():
            if nid not in b['knoten']:
                b['knoten'][nid] = fab(); z += 1
        for nid, (text, weiter) in k.get('antworten', {}).items():
            a = b['knoten'][nid]['antworten']
            if not any(x['weiter'] == weiter for x in a):
                a.append({'text': text, 'weiter': weiter}); z += 1
    for f in r['fehler']:
        for p, v in FEHLER.get(f['id'], {}).items():
            _setze(f, p, v); z += 1
    st = r['werkzeug']['stufen']
    st[1]['fuer'] = 'Fehlersuche an Kleinspannungs-Versorgung, Prozessor, Display und Signalen'
    st[2]['fuer'] = 'Viele Entlötarbeiten, eigene Nachbauten'
    vor = len(st[2]['teile'])
    st[2]['teile'] = [t for t in st[2]['teile'] if t['id'] != 'trenntrafo']  # Werkzeug für Netz-Arbeiten: nicht in einer Laien-Werkzeugliste
    z += vor - len(st[2]['teile'])
    return r, z


# ---------------- Fallbeispiele ----------------
def faelle(fb):
    z = 0
    F = {f['id']: f for f in fb['faelle']}
    h = F.get('arranger-display-bruch')
    if h:
        P = {p['nr']: p for p in h['plan']}
        sichern = 'Eigene Daten vorher auf Diskette sichern: Ohne die Babyzellen geht der Speicher verloren, sobald der Netzstecker gezogen ist.'
        if sichern not in P[0]['tun']:
            P[0]['tun'].insert(1, sichern); z += 1
        p1 = P[1]
        p1['tun'] = [t for t in p1['tun'] if 'Minuten warten' not in t]
        p1['achtung'] = ['Das Gerät hat ein eingebautes Netzteil. Dessen Elkos können auch ausgesteckt noch gefährlich geladen sein – Warten allein ist keine Garantie. Netzteil-Bereich nicht berühren und nicht selbst entladen.',
                         'Die Reihenfolge der Schrauben für dieses Modell ist nicht öffentlich belegt; das Service-Handbuch hilft.']
        P[2]['tun'] = ['Das Display sitzt in der Mitte des Bedienfelds, umgeben von zehn Tastern und acht Drehreglern.',
                       'Vom Modul aus den Kabeln mit den Augen folgen: Datenkabel zur Platine und, falls vorhanden, zwei Drähte zum Inverter.',
                       'Alles fotografieren, bevor etwas gelöst wird. Typnummer des Moduls abschreiben.']
        P[2]['achtung'] = ['Lage der Platinen für dieses Modell nicht belegt.',
                           'Inverter und seine Kabel nicht anfassen – auch nicht im ausgesteckten Gerät.']
        for c in P[3].get('faelle', []):
            if c['id'] == 'platine':
                c['dann'] = 'Kabel, Stecker und Lötstellen im ausgesteckten Gerät einzeln prüfen und ersetzen; dabei Elkos an der Display-Platine mitprüfen. Bleibt das Licht dunkel: den Inverter in der Fachwerkstatt prüfen lassen.'
        P[5]['tun'] = ['Erdungsband anlegen.',
                       'Kabel genau wie auf den Fotos anschließen; Stecker-Verriegelung schließen.',
                       'Licht-Kabel so anschließen wie vorher. Ein LED-Licht nie an einen alten Inverter – ein Umbau auf LED gehört in die Fachwerkstatt.',
                       'Modul ohne Druck einsetzen, Schrauben nur leicht anziehen, Abstandshalter und Schaumstoff wieder einlegen.']
        p6 = P[6]
        p6['ziel'] = 'Alles funktioniert – geprüft wird am geschlossenen Gerät.'
        p6['tun'] = ['Vor dem Schließen: nichts lose im Gerät, alle Stecker verriegelt, Abschirmungen, Isolierfolien und Abdeckungen wieder an ihrem Platz.',
                     'Gehäuse vollständig schließen und verschrauben. ' + NICHT_OFFEN,
                     'Erst dann einstecken und einschalten: Bild prüfen, Kontrastregler drehen, Licht auf gleichmäßige Helligkeit prüfen.',
                     'Alle zehn Display-Taster und acht Drehregler einmal betätigen.',
                     'Tastatur spielen, eine Diskette laden und speichern.',
                     'Nach etwa einer halben Stunde nochmal prüfen (Wärme).',
                     'Die Babyzellen wieder ins Bodenfach einsetzen und die gesicherten Daten zurückladen.']
        p6['achtung'] = ['Bleibt das Bild aus: Gerät ausstecken, dann Kabel und Kontrast prüfen und die Fehlersuche Display durchgehen.',
                         'Wurde am Netzteil-Bereich gearbeitet, gehört eine Sicherheitsprüfung durch eine Elektrofachkraft dazu.']
        p6['verweise'] = ['baum:display', 'sicherheit:netz-aus']
        z += 6
    s = F.get('synth-display-dunkel')
    if s:
        for p in s['plan']:
            if p['nr'] == 5:
                p['titel'] = 'Einbau in der Fachwerkstatt'
                p['tun'] = ['Den Einbau – neue Leuchtfolie oder LED-Modul – eine Fachwerkstatt machen lassen: Beim LED-Umbau muss laut Händler die alte Licht-Versorgung (Inverter) abgeklemmt und ein Bauteil auf der Hauptplatine geändert werden.',
                            'Eine Umbauanleitung für eine verwandte Gerätereihe warnt: Ohne Anpassung kann das LED-Licht oder der Inverter Schaden nehmen.']
                z += 1
    k = F.get('kassettendeck-ohne-ton')
    if k:
        for p in k['plan']:
            if p['nr'] == 5:
                p['tun'] = ['Bei Auto-Reverse in beide Richtungen testen: Fehlt der Kanal in beiden, liegt es eher an der Elektronik als am Kopf.',
                            'Kopfkabel, Lötstellen und Elkos des fehlenden Kanals im ausgesteckten Gerät prüfen. Spannungen im laufenden Gerät misst bei eingebautem Netzteil die Fachwerkstatt.']
                p['gefahr'] = 'netz'
                z += 1
    return fb, z


def alles_in_quellen(basis):
    d = os.path.join(basis, 'daten')
    def rw(name, fn):
        p = os.path.join(d, name)
        with open(p, encoding='utf-8') as f:
            o = json.load(f)
        o, n = fn(o)
        with open(p, 'w', encoding='utf-8') as f:
            json.dump(o, f, ensure_ascii=False, indent=1)
        print(name, n, 'Änderungen')
    rw('lehrplan.json', lehrplan)
    for t in sorted(os.listdir(os.path.join(d, 'teile'))):
        if t.endswith('.json'):
            rw(os.path.join('teile', t), lehrplan)
    rw('reparatur.json', reparatur)
    rw('fallbeispiele.json', faelle)


if __name__ == '__main__':
    alles_in_quellen(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
