p='s4_baue.py'; s=open(p).read()
s=s.replace("teile = re.split(r'\\s*(?:/|,|;|·|•|\\n| and | und )\\s*', s)","teile = re.split(r'\\s*(?:/|,|;|·|•|\\||\\n| and | und )\\s*', s)")
a=s.index("    if art == 'Band' or art == 'Projekt':"); b=s.index("    if herkunft: herkunft = re.sub")
new='''    def genauer(de_wert, en_wert):
        # de bevorzugt; en nur, wenn es Stadt + Land nennt und de nur einen kurzen Ort ohne Komma
        if de_wert and en_wert and ',' not in de_wert and ',' in en_wert and len(de_wert.split()) <= 3:
            return land_de(en_wert), 'en'
        if de_wert: return de_wert, 'de'
        if en_wert: return land_de(en_wert), 'en'
        return None, None
    if art == 'Band' or art == 'Projekt':
        herkunft, hq = genauer(db.get('herkunft'), ei.get('origin'))
        if not herkunft: herkunft, hq = genauer(pd.get('geburtsort'), ei.get('birth_place'))
    else:
        herkunft, hq = genauer(pd.get('geburtsort'), ei.get('birth_place') or ei.get('origin'))
'''
s=s[:a]+new+s[b:]; open(p,'w').write(s)
