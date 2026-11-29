import sys,re,glob
f=glob.glob(sys.argv[1])[0]; t=open(f,encoding="utf-8").read().replace("\n"," ")
n=int(sys.argv[3]) if len(sys.argv)>3 else 6; w=int(sys.argv[4]) if len(sys.argv)>4 else 160
print("####",f.split("/")[-1])
for i,m in enumerate(re.finditer(sys.argv[2],t,flags=re.I)):
    if i>=n: break
    print(" ~",t[max(0,m.start()-w):m.end()+w])
