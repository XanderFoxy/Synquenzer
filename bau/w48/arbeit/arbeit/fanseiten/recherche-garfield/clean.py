import re,sys
t=open(sys.argv[1],encoding='utf-8').read()
t=re.sub(r'<ref[^>]*/>','',t)
t=re.sub(r'<ref[^>]*>.*?</ref>','',t,flags=re.S)
# remove templates iteratively (simple nesting)
for _ in range(6):
    t=re.sub(r'\{\{[^{}]*\}\}','',t)
t=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',t)
t=re.sub(r"'''?",'',t)
t=re.sub(r'<!--.*?-->','',t,flags=re.S)
lines=[l for l in t.split('\n') if l.strip() and not l.startswith(('|','{|','|}','!','[[Category','Category:','File:','Datei:','Kategorie:'))]
print('\n'.join(lines))
