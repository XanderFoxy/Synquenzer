import re,sys,os
KW=re.compile(r'(Erstausstrahlung|deutsch\w* Fernsehen|im ZDF|das ZDF|Das Erste|der ARD|die ARD|RTL|Sat\.1|ProSieben|Tele 5|DVD|Blu-ray|Stream|Netflix|Disney\+|Prime Video|Joyn|Musikrecht|Rechte|Lizenz)',re.I)
for k in sys.argv[1:]:
    t=open(os.path.join('wiki',k+'.txt')).read()
    head=t.split('\n',1)[0]
    sents=re.split(r'(?<=[.!?])\s+',t.replace('\n',' '))
    hits=[s for s in sents if KW.search(s)]
    print('=====',k,'|',head)
    out=' '.join(hits)
    print(out[:int(os.environ.get('N','1800'))])
