import sys
from PIL import Image
def name(r,g,b):
    import colorsys
    h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
    if v<0.2: return 'schwarz'
    if s<0.15: return 'weiss' if v>0.8 else 'grau'
    h*=360
    for lim,n in [(15,'rot'),(45,'orange'),(70,'gelb'),(160,'gruen'),(200,'tuerkis'),(260,'blau'),(320,'lila'),(361,'rot')]:
        if h<lim: return n
for f in sys.argv[1:]:
    try:
        im=Image.open(f).convert('RGB')
    except Exception as e:
        print(f,'ERR',e); continue
    w,hh=im.size
    im2=im.resize((60,60))
    cnt={}
    for px in im2.getdata():
        n=name(*px); cnt[n]=cnt.get(n,0)+1
    tot=sum(cnt.values())
    print(f, f'{w}x{hh}', ', '.join(f'{k} {v*100//tot}%' for k,v in sorted(cnt.items(),key=lambda x:-x[1])[:4]))
