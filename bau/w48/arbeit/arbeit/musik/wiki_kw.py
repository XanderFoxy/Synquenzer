import sys,re,html,urllib.request
url=sys.argv[1]; kws=sys.argv[2:]
req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 research'})
raw=urllib.request.urlopen(req,timeout=20).read().decode('utf-8','ignore')
m=re.search(r'<link rel="canonical" href="([^"]+)"',raw); print('CANON',m.group(1) if m else None)
raw=re.sub(r'(?s)<(script|style)[^>]*>.*?</\1>',' ',raw)
t=re.sub(r'<[^>]+>',' ',raw); t=html.unescape(t); t=re.sub(r'\s+',' ',t)
for k in kws:
    i=t.find(k)
    print('##',k,'::',t[max(0,i-200):i+350] if i>=0 else 'NICHT DA')
