p='s4_baue.py'; s=open(p).read()
s=s.replace("""        eu = {'esc_sieg': ' – das Siegerlied des Eurovision Song Contest', 'esc': ' – ein Beitrag zum Eurovision Song Contest',
              'film': ' – ein Lied aus einem Film'}.get(kx, '')""","""        eu = {'esc_sieg': 'Siegerlied beim Eurovision Song Contest', 'esc': 'Beitrag zum Eurovision Song Contest',
              'film': 'aus einem Film'}.get(kx, '')""")
s=s.replace("""    if eu and h.get('durchbruch') is None and durch.endswith('.'): durch = durch[:-1] + eu + '.'""","""    if eu and not h.get('durchbruch'):
        for tt in [top10[1], erster['titel'] if erster else '']:
            if tt and f'„{tt}“' in durch and gleich(tt, top10[1]):
                durch = durch.replace(f'„{tt}“', f'„{tt}“ ({eu})', 1); break""")
open(p,'w').write(s)
