p='s4_baue.py'; s=open(p).read()
s=s.replace("""        if lz and re.search(r'Eurovision', lz.get('hintergrund') or ''): eu = ' beim Eurovision Song Contest'""","""        kx = (f.get('lied_kontext') or {}).get((lz or {}).get('id'))
        eu = {'esc_sieg': ' – das Siegerlied des Eurovision Song Contest', 'esc': ' – ein Beitrag zum Eurovision Song Contest',
              'film': ' – ein Lied aus einem Film'}.get(kx, '')""")
s=s.replace("""    if eu and h.get('durchbruch') is None: durch = durch.rstrip('.') + f" (Beitrag{eu})." ""","""    if eu and h.get('durchbruch') is None and durch.endswith('.') and 'Top 10' not in durch[-30:]: durch = durch[:-1] + eu + '.'""")
s=s.replace("""    if eu and h.get('durchbruch') is None: durch = durch.rstrip('.') + f" (Beitrag{eu}).\"""","""    if eu and h.get('durchbruch') is None and durch.endswith('.'): durch = durch[:-1] + eu + '.'""")
open(p,'w').write(s)
