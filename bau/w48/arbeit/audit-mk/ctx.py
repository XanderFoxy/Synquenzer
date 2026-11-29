import sys,re
f=open(sys.argv[1],encoding='utf-8').read()
pat=sys.argv[2]; w=int(sys.argv[3]) if len(sys.argv)>3 else 150; mx=int(sys.argv[4]) if len(sys.argv)>4 else 20
lines=None
n=0
for m in re.finditer(pat,f):
    ln=f.count('\n',0,m.start())+1
    s=f[max(0,m.start()-w):m.end()+w].replace('\n','⏎')
    print(f"[{ln}] {s}\n")
    n+=1
    if n>=mx: break
