import sys
def method(wk,name):
    a=wk.index('\n'+name+'(')+1;i=wk.index('{',a);d=0
    for j in range(i,len(wk)):
        c=wk[j]
        if c=='{':d+=1
        elif c=='}':
            d-=1
            if d==0:return a,j+1
