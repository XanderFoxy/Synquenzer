# ---------------------------------------------------------------- Widerspruchs-Netz + Leit-Arten (Fassung 1.3)
# Nichts wird erfunden: Das Netz verknüpft nur Versangaben, die in Notizen, Dossiers und Thesen-Gruppen schon stehen.
# Die Art einer Verknüpfung ergibt sich aus dem Satz, in dem die Versangabe steht:
#   a  Aufhebung  – der Satz spricht von Aufhebung/Abrogation („… sei durch 3:85 aufgehoben“)
#   w  Widerspruch – der Satz spricht von Spannung/Widerspruch („Das steht in Spannung zu 3:85 …“)
#   g  Gegenstimme – der Satz gibt eine Gegenposition wieder („Andere Gelehrte lehnen die Aufhebung ab … (vgl. 60:8)“)
#   b  Bezug       – sonst (Querverweis, Parallele, „fast gleich 5:69“)
# Dazu Themen-Gruppen: Verse, die ein Dossier-Abschnitt oder eine Thesen-Prüfung gemeinsam behandelt.
# Je Sure eine kleine Datei daten/netz/NNN.json – die App lädt sie erst, wenn die Sure offen ist.
NETZ_A = re.compile(r'aufgehoben|aufheb|\bhebt\b[^.;]{0,60}\bauf\b|\bheben\b[^.;]{0,60}\bauf\b|Aufhebung|abrogier|Abrogation|'
                    r'naskh|nāsi[ḫch]|mansū[ḫch]', re.I)
NETZ_W = re.compile(r'Spannung|Widerspruch|Widersprüch|widerspricht|widersprochen|widersprüchlich|Gegensatz|gegensätzlich|'
                    r'unvereinbar|\bsteh(?:t|en) gegen\b|im Konflikt|kollidier|passt nicht zu|passen nicht zusammen|'
                    r'nicht vereinbar|beißt sich|\bumgekehrt\b|\bhingegen\b|\bim Gegenteil\b|'
                    r'^Andere (?:Verse|Stellen|Suren)\b[^.]*\b(?:aber|dagegen|anders)\b', re.I)
# Gegenstimme: ausdrücklich so genannt, oder Gelehrte/Ausleger/Muslime widersprechen, lehnen ab, lesen anders
NETZ_G = re.compile(r'Gegenposition|Gegenstimme|[Mm]uslimische Sicht|aus muslimischer Sicht|Apologet|Verteidiger des|'
                    r'\bnicht aufgehoben\b|\bkeinen? Widerspruch\b|'
                    r'\b(?:Gelehrte|Ausleger|Theologen|Muslime|Kommentatoren|Exegeten|Andere|andere|Manche|manche|Viele|viele)\b'
                    r'(?! (?:Verse|Stellen|Suren|Völker|Propheten)\b)[^.;]{0,70}?\b(?:widersprechen|lehnen\b[^.;]{0,60}\bab\b|'
                    r'bestreiten|halten dagegen|entgegnen|lesen\b[^.;]{0,40}\banders|deuten\b[^.;]{0,40}\banders|'
                    r'verstehen\b[^.;]{0,40}\banders|sehen (?:darin )?keinen)')
NETZ_AEHNLICH = re.compile(r'(?:ähnlich|ebenso|fast gleich|wortgleich|gleichlautend|fast wörtlich|vgl\.|parallel|auch in)'
                           r'[^;]{0,24}$', re.I)
NETZ_REF = re.compile(r'(?<![\w:/.#])(\d{1,3}):(\d{1,3})(?:\s?[-–]\s?(\d{1,3}))?(?![\d:])')
# Bibel, Apokryphen, Mischna/Talmud: „Genesis 2:7“, „1. Kor 15:22“, „Sanhedrin 4:5“ sind keine Koranstellen
NETZ_BIBEL = re.compile(
    r'(?<![\wÄÖÜäöüß])(?:Gen|Genesis|Ex|Exodus|Lev|Levitikus|Num|Numeri|Dtn|Deuteronomium|Jos|Josua|Ri|Richter|Rut|Ruth|'
    r'Sam|Samuel|Kön|Könige|Chr|Chronik|Esr|Esra|Neh|Nehemia|Est|Ester|Esther|Ijob|Hiob|Ps|Psalm|Psalmen|Spr|Sprüche|'
    r'Koh|Kohelet|Prediger|Hld|Hoheslied|Jes|Jesaja|Jer|Jeremia|Klgl|Klagelieder|Ez|Ezechiel|Hesekiel|Dan|Daniel|Hos|'
    r'Hosea|Joel|Am|Amos|Obd|Obadja|Jona|Mi|Micha|Nah|Nahum|Hab|Habakuk|Zef|Zefanja|Hag|Haggai|Sach|Sacharja|Mal|'
    r'Maleachi|Mt|Matthäus|Mk|Markus|Lk|Lukas|Joh|Johannes|Apg|Apostelgeschichte|Röm|Römer|Kor|Korinther|Gal|Galater|'
    r'Eph|Epheser|Phil|Philipper|Kol|Kolosser|Thess|Thessalonicher|Tim|Timotheus|Tit|Titus|Phlm|Philemon|Hebr|Hebräer|'
    r'Jak|Jakobus|Petr|Petrus|Jud|Judas|Offb|Offenbarung|Mose|Makk|Makkabäer|Tob|Tobit|Jdt|Judit|Sir|Sirach|Weish|'
    r'Weisheit|Bar|Baruch|Henoch|Jubiläen|Sanhedrin|Avot|Abot|Berachot|Brachot|Schabbat|Shabbat|Joma|Yoma|Pesachim|'
    r'Megilla|Sota|Gittin|Ketubbot|Kidduschin|Baba|Bava|Mischna|Tosefta|Midrasch|Rabba|Pirke|Pirqe)\.?\s*$')
NETZ_KETTE = re.compile(r'^\s*(?:[,;]|und|sowie|f\.|ff\.|bzw\.)?\s*$')
NETZ_DEIXIS = re.compile(r'^\s*(?:Das|Dies|Diese[rs]?|Der Vers|Die Verse|Die Stelle|Hier|Er|Sie|Damit|Dazu|Darin|'
                         r'Spannung|Widerspruch|Gegenstimme|Abrogation|Aufhebung|Zahlenspannung|Innerkoranisch)\b'
                         r'|\b(?:die(?:se)? Stelle|der Vers|dieser Vers|die Verse hier|hier)\b')
NETZ_RANG = {'a': 0, 'w': 1, 'g': 2, 'b': 3}
NETZ_Z = Counter()

# Leit-Arten: Rahmen, Zeichen und Kurz-Etikett an Suren, Versen, Notizen und Suchtreffern (nicht nur Farbe)
LEIT = OrderedDict([
    ('w', ('Widerspruch', ['widerspruch', 'naht', 'abrogation'])),
    ('s', ('Wissenschaft', ['wissenschaft'])),
    ('p', ('Psychologie', ['psychologie'])),
    ('h', ('Geschichte/Überlieferung', ['ueberlieferung', 'parallele', 'wunder'])),
    ('g', ('Gewalt', ['gewalt'])),
    ('e', ('Ethik & Recht', ['ethik', 'recht', 'frauen', 'andersglaeubige'])),
    ('l', ('Sprache', ['sprache'])),
])
LEIT_VON = {k: g for g, (_, ks) in LEIT.items() for k in ks}


LEIT_RANG = {g: i for i, g in enumerate(LEIT)}


def leit_von_kat(kats):
    """Leit-Art einer Notiz bzw. eines Verses: die Gruppe mit den meisten Kategorien; bei Gleichstand gilt die
    Reihenfolge von LEIT (Widerspruch, Wissenschaft, Psychologie, Geschichte, Gewalt, Ethik & Recht, Sprache) –
    so wie Xander die kritischen Arten genannt hat."""
    z = Counter(LEIT_VON[k] for k in kats if LEIT_VON.get(k))
    if not z:
        return ''
    return min(z, key=lambda g: (-z[g], LEIT_RANG[g]))


def leit_sure(kz, basis):
    """Leit-Art einer Sure: was hier im Verhältnis zum ganzen Koran am stärksten hervortritt (geglätteter Anteil
    geteilt durch den Anteil im ganzen Koran). Kleine Zahlen werden zum Durchschnitt hin gezogen (Glättung 6)."""
    z = Counter()
    for k, c in kz.items():
        if LEIT_VON.get(k):
            z[LEIT_VON[k]] += c
    n = sum(z.values())
    if not n:
        return ''
    ges = sum(basis.values())
    best, wert = '', 0
    for g in LEIT:
        p = basis[g] / ges
        q = (z[g] + 6 * p) / (n + 6)
        if z[g] >= 2 or n <= 3 and z[g]:
            if q / p > wert:
                best, wert = g, q / p
    return best or max(z, key=lambda g: z[g])


NETZ_ORD = re.compile(r'\s+(?:Jh|Jahrh|Mose|Kor|Buch|Sure|Vers|Teil|Kapitel|Makk|Sam|Kön|Chr|Thess|Tim|Petr|Joh|Jahrhundert)')


def netz_saetze(t):
    """Text in Sätze teilen. Anders als satz_grenzen() endet ein Satz auch nach einer Versangabe („… wie 9:5. In …“);
    Abkürzungen („vgl.“, „z. B.“) und Ordnungszahlen („18. Jh.“, „1. Mose“) beenden keinen Satz."""
    out = []
    for p in re.split(r'\n{2,}', t or ''):
        a = 0
        for m in re.finditer(r'[.!?…]["“”»‘’)]*\s+(?=[A-ZÄÖÜ„‚(\d])', p):
            wort = re.search(r'([\wÄÖÜäöüß]+)\.?["“”»‘’)]*$', p[:m.start() + 1])
            w = wort[1] if wort else ''
            if p[m.start()] == '.':
                if w.lower() in ABK or (len(w) == 1 and w.isalpha()):
                    continue
                if w.isdigit() and (NETZ_ORD.match(p, m.end() - 1) or not re.search(r':\d+$', p[:m.start()]) and len(w) <= 2
                                    and re.match(r'\s+[A-ZÄÖÜ][a-zäöüß]+\s+\d', p[m.end() - 1:])):
                    continue
            x = p[a:m.end()].strip()
            if x:
                out.append(x)
            a = m.end()
        x = p[a:].strip()
        if x:
            out.append(x)
    return out


def netz_refs(satz, vz):
    out, bibel_ende = [], -1
    for m in NETZ_REF.finditer(satz):
        if NETZ_BIBEL.search(satz[max(0, m.start() - 24):m.start()]) or (
                bibel_ende >= 0 and NETZ_KETTE.match(satz[bibel_ende:m.start()])):
            bibel_ende = m.end()          # „Genesis 2:7; 3:19“ – die zweite Angabe gehört auch zur Bibel
            continue
        bibel_ende = -1
        su, a = int(m[1]), int(m[2])
        b = int(m[3]) if m[3] else a
        if su in vz and 1 <= a <= vz[su]:
            out.append((su, a, max(a, min(b, vz[su])), m.start()))
    return out


def netz_auszug(satz, n=230):
    satz = re.sub(r'\s+', ' ', satz).strip()
    return satz if len(satz) <= n else satz[:n].rsplit(' ', 1)[0] + ' …'


def netz_art(satz, pos):
    """Art einer Versangabe aus ihrem Satzteil (bis zum nächsten „;“), sonst aus dem ganzen Satz."""
    a = satz.rfind(';', 0, pos) + 1
    e = satz.find(';', pos)
    teil = satz[a:e if e >= 0 else len(satz)]
    if NETZ_G.search(teil):
        return 'g'
    if NETZ_AEHNLICH.search(satz[max(a, pos - 30):pos]):
        return 'b'
    for t in ((teil, satz) if teil != satz else (teil,)):
        if NETZ_A.search(t):
            return 'a'
        if NETZ_W.search(t):
            return 'w'
    return 'b'


def netz_gegen(e):
    """Erste Gegenstimme in der Notiz (Satz, der eine Gegenposition wiedergibt) – damit sie im Netz sichtbar bleibt."""
    for fld in ('text', 'vgl', 'psy', 'wiss'):
        for satz in netz_saetze(e.get(fld, '')):
            if NETZ_G.search(satz) and len(satz) > 25:
                satz = re.sub(r'^(?:Muslimische )?(?:Gegenstimme|Gegenposition)( im Koran selbst)?\s*:\s*',
                              lambda m: 'Im Koran selbst: ' if m[1] else '', satz)
                return netz_auszug(satz[:1].upper() + satz[1:], 260)
    return ''


def netz_bauen(notizen, themen_obj, thesen_vers, vz):
    kanten = defaultdict(dict)       # (su, a) -> {(ziel-ref, quelle): [art, satz]}
    quellen, q_index = [], {}

    def quelle(key, obj):
        if key not in q_index:
            q_index[key] = len(quellen)
            quellen.append(obj)
        return q_index[key]

    def kante(von, ziel, qi, art, satz):
        su, a, _ = von
        if ziel[0] == su and ziel[1] <= a <= ziel[2]:
            return
        zr = ref_text(ziel)
        alt = kanten[(su, a)].get((zr, qi))
        if alt is None or NETZ_RANG[art] < NETZ_RANG[alt[0]]:
            kanten[(su, a)][(zr, qi)] = [art, satz]

    # 1. Notizen: jede Versangabe im Text bekommt die Art ihres Satzes; Querverweise ohne Satz sind „Bezug“
    for e in notizen:
        qi = quelle(('n', e['id']), {'n': e['id'], 'r': e['ref'], 't': e['titel'], 'st': e['status'],
                                    **({'gg': netz_gegen(e)} if netz_gegen(e) else {})})
        gesehen = set()
        for fld in ('text', 'psy', 'wiss', 'vgl', 'frage'):
            for satz in netz_saetze(e.get(fld, '')):
                refs = netz_refs(satz, vz)
                if not refs:
                    continue
                im_anker = lambda z: any(z[0] == su and a0 <= z[1] <= b0 for (su, a0, b0) in e['teile'])
                fremd = []
                for z4 in refs:
                    if not im_anker(z4) and z4[:2] not in [f[:2] for f in fremd]:
                        fremd.append(z4)
                # Wer steht mit wem in Spannung? Nennt der Satz den Vers der Notiz selbst, zeigt er auf ihn
                # („Das …“, „Spannung: …“) oder nennt er nur eine Stelle, gilt die Beziehung zum Vers der Notiz.
                # Nennt er genau zwei andere Stellen, gilt sie zwischen diesen beiden. Bei mehr bleibt es beim „Bezug“.
                zum_anker = (len(fremd) < len(refs) and any(im_anker(z) for z in refs)) or len(fremd) == 1 or NETZ_DEIXIS.match(satz)
                for z4 in fremd:
                    z, art = z4[:3], netz_art(satz, z4[3])
                    gesehen.add(ref_text(z))
                    x = netz_auszug(satz) if art != 'b' else ''
                    if art != 'b' and not zum_anker:
                        if len(fremd) == 2:
                            y = fremd[1] if z4 is fremd[0] else fremd[0]
                            kante((z[0], z[1], z[1]), y[:3], qi, art, x)
                        art = 'b'
                        x = ''
                    for teil in e['teile']:
                        if art != 'b':        # „Bezug“ vorwärts steht schon als Querverweis in der Notiz
                            kante((teil[0], teil[1], teil[1]), z, qi, art, x)
                        kante((z[0], z[1], z[1]), teil, qi, art, x)
                    NETZ_Z[art] += 1
        for q in e['qv']:
            if q in gesehen:
                continue
            for z in refs_lesen(q, vz, e['id'] + ' Netz'):
                for teil in e['teile']:
                    kante((z[0], z[1], z[1]), teil, qi, 'b', '')
                NETZ_Z['qv'] += 1
        if len(e['teile']) > 1:          # eine Notiz über zwei getrennte Stellen: die beiden gehören zusammen
            art = 'a' if 'abrogation' in e['kat'] else 'w' if 'widerspruch' in e['kat'] else 'b'
            for x in e['teile']:
                for y in e['teile']:
                    if x != y:
                        kante((x[0], x[1], x[1]), y, qi, art, '')

    # 2. Dossiers: nur Sätze mit genau zwei Versangaben (dann ist klar, wer mit wem) – Art wie oben
    for key, obj in themen_obj.items():
        for i, ab in enumerate(obj['abschnitte']):
            for satz in netz_saetze(ab.get('text', '')):
                refs = netz_refs(satz, vz)
                if len({(x[0], x[1]) for x in refs}) != 2:
                    continue
                arten = {netz_art(satz, x[3]) for x in refs}
                art = min(arten, key=lambda k: NETZ_RANG[k])
                if art == 'b' or len(arten) > 1:
                    continue
                refs = [x[:3] for x in refs]
                qi = quelle(('d', key, i), {'d': key, 'i': i, 't': ab['titel'], 'tt': obj['titel'], 'st': ab.get('status', '')})
                x, y = refs[0], refs[1]
                kante((x[0], x[1], x[1]), y, qi, art, netz_auszug(satz))
                kante((y[0], y[1], y[1]), x, qi, art, netz_auszug(satz))
                NETZ_Z['dossier-' + art] += 1

    # 3. Themen-Gruppen: Dossier-Abschnitte und Thesen-Prüfungen mit mindestens zwei Stellen
    gruppen = []
    for key, obj in themen_obj.items():
        for i, ab in enumerate(obj['abschnitte']):
            vs = []
            for v in ab.get('verse', []):
                for t in refs_lesen(v, vz, f'{key} Netz-Gruppe'):
                    if t not in vs:
                        vs.append(t)
            if len({(t[0], t[1]) for t in vs}) >= 2:
                gruppen.append({'d': key, 'i': i, 't': ab['titel'], 'tt': obj['titel'], 'v': vs})
    for g in thesen_vers:
        vs = []
        for x in g['eintraege']:
            for t in refs_lesen(x['ref'], vz, 'Thesen-Gruppe Netz'):
                if t not in vs:
                    vs.append(t)
        if len({(t[0], t[1]) for t in vs}) >= 2 and g['key'] != 'weitere':
            gruppen.append({'th': g['key'], 'label': g['label'], 'v': vs})   # Wortlaut der These: nur als „label“ (Kennzeichnung)
    NETZ_Z['gruppen'] = len(gruppen)

    # 4. je Sure eine Datei
    (AUS / 'netz').mkdir(parents=True, exist_ok=True)
    groesse = 0
    vers_mit = 0
    for nr in range(1, 115):
        v_out, q_lok, q_map, g_lok, g_map, vg = {}, [], {}, [], {}, {}

        def lok_q(qi, art):
            if qi not in q_map:
                q_map[qi] = len(q_lok)
                q_lok.append({k: v for k, v in quellen[qi].items() if k != 'gg'})
            if art != 'b' and quellen[qi].get('gg'):
                q_lok[q_map[qi]]['gg'] = quellen[qi]['gg']
            return q_map[qi]
        for a in range(1, vz[nr] + 1):
            ks = kanten.get((nr, a))
            if ks:
                liste_k = sorted(([art, zr, lok_q(qi, art), satz] for (zr, qi), (art, satz) in ks.items()),
                                 key=lambda x: (NETZ_RANG[x[0]], tuple(int(p) for p in re.split('[:-]', x[1])[:2]), x[2]))
                v_out[str(a)] = [x if x[3] else x[:3] for x in liste_k]
            for gi, g in enumerate(gruppen):
                if any(t[0] == nr and t[1] <= a <= t[2] for t in g['v']):
                    if gi not in g_map:
                        g_map[gi] = len(g_lok)
                        g_lok.append(dict(g, v=[ref_text(t) for t in g['v']]))
                    vg.setdefault(str(a), []).append(g_map[gi])
            if str(a) in v_out or str(a) in vg:
                vers_mit += 1
        obj = {'s': nr, 'v': v_out, 'q': q_lok, 'g': g_lok, 'vg': vg}
        schreib(AUS / 'netz' / f'{nr:03d}.json', obj)
        groesse += (AUS / 'netz' / f'{nr:03d}.json').stat().st_size
    z = Counter(x[0] for ks in kanten.values() for x in ks.values())
    print(f'Netz: {sum(z.values())} Verknüpfungen an {vers_mit} Versen (Aufhebung {z["a"]}, Widerspruch {z["w"]}, '
          f'Gegenstimme {z["g"]}, Bezug {z["b"]}), {len(gruppen)} Themen-Gruppen, 114 Dateien {groesse / 1e3:.0f} kB')
    return kanten, gruppen
