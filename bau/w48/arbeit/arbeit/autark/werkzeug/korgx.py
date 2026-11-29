import re,sys,html
t=open(sys.argv[1],encoding='utf-8',errors='ignore').read()
t=re.sub(r'<script.*?</script>','',t,flags=re.S)
t=re.sub(r'<style.*?</style>','',t,flags=re.S)
t=html.unescape(re.sub(r'<[^>]+>','\n',t))
lines=[l.strip() for l in t.split('\n') if l.strip()]
pat=sys.argv[2] if len(sys.argv)>2 else r'(?i)power|adapter|consumption|batter|DC ?\d|polarity'
for i,l in enumerate(lines):
  if re.search(pat,l):
    print(' | '.join(lines[i:i+3])[:240])
