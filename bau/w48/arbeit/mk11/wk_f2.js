mkF2(v,Sm,so,kt,xC2,xDr,fr,f2t,dty,g1,g2,gn,mx){
const ob=this.ob,o2b=this.o2b,W=MKW,on2=fr>0,ind=fr===3,A=this.fbA,B=this.fbB,D=this.fbD,X=this.fbX;
let sr=v.sr|0,nz=v.rng|0;
for(let n=0;n<CR;n++){
let xa=ob[n]*g1,xb=0;
if(g2>0){if(ind)xb=o2b[n]*g2;else xa+=o2b[n]*g2;}
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;const w=((nz>>>0)*4.656612873077393e-10-1)*gn;if(ind)xb+=w;else xa+=w;}
sr=(sr*1664525+1013904223)|0;
A[n]=xa;B[n]=xb;D[n]=((sr>>>0)*2.3283064365386963e-10-.5)*MK_SEED+1e-20;
}
v.sr=sr>>>0;v.rng=nz>>>0;
if(dty){
const am=mkCl(Sm.da+xDr+(so&&so[35]?so[35]:0),0,127),G=dty===3?1+2.8*Math.min(am,64)/64:1+15*am/127,Q=1+15*Math.max(0,am-64)/63,K=mkDKv(dty,am),fresh=v.dgA<0;
v.dgA=fresh?G:v.dgB;v.dgB=G;v.dkA=fresh?K:v.dkB;v.dkB=K;v.dqA=fresh?Q:v.dqB;v.dqB=Q;
if(v.dT!==dty){v.dT=dty;v.dc=dty===2?mkFh(v.du):dty===1?mkFs(v.du):mkFh(v.dv);}
if(dty===3)this.mkDrF(v,A);else this.mkDrC(v,A,dty);
}
{const c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let s1=v.s1,s2=v.s2,s3=v.s3,s4=v.s4,gg=v.gA,kk=v.kA;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR;
for(let n=0;n<CR;n++){
gg+=dg;kk+=dk;
const xin=A[n]*MK_INS+D[n];X[n]=xin;
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),A1=tg(xin-kk*s4);
const d1=1/(1+gg*b1),d2=1/(1+gg*b2),d3=1/(1+gg*b3),d4=1/(1+gg*b4);
const G1=gg*A1*d1,G2=gg*b1*d2,G3=gg*b2*d3,G4=gg*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4,G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+kk*G1*G234);
const x0=xin-kk*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
ob[n]=c0*A1*x0+c1*y1+c2*y2+c3*y3+c4*y4;
}
v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;}
if(!on2)return;
const m2=FMIX[MK_FT[mkCl(f2t-1,0,3)]],e0=m2[0],e1=m2[1],e2=m2[2],e3=m2[3],e4=m2[4];
const ck=mkCl(so&&so[31]?Sm.f2c+so[31]:Sm.f2c,0,127),eg=so&&so[33]?mkCl(Sm.f2e+so[33],-63,63):Sm.f2e,kb=so&&so[34]?mkCl(Sm.f2k+so[34],-63,63):Sm.f2k;
let cn=MK_C2A+ck*MK_CUTU+W.kbdHt(kt,kb)+v.e1*W.egHt(eg)+W.velHt(Sm.f2v,v.vel);if(xC2)cn+=xC2*MK_CUTU;
if(this.scopeOn)v.cut2Hz=440*Math.pow(2,(cn-69)/12);
const g=lut(GTAN,cn<0?0:cn),k=W.resK(mkCl(so&&so[32]?Sm.f2r+so[32]:Sm.f2r,0,127)),fresh=v.hA<0;
v.hA=fresh?g:v.hB;v.hB=g;v.jA=fresh?k:v.jB;v.jB=k;
let hh=1/(1+v.hA),jj=v.jA,ba=0,bd=0;const dh=(1/(1+v.hB)-hh)/CR,dj=(v.jB-v.jA)/CR;
if(fr===2){const b=mkCl(so&&so[36]?Sm.fb+so[36]:Sm.fb,0,127)/127,b0=v.bA<0?b:v.bB;v.bA=b0;v.bB=b;ba=b0;bd=(b-b0)/CR;}
let q1=v.q1,q2=v.q2,q3=v.q3,q4=v.q4;
for(let n=0;n<CR;n++){
hh+=dh;jj+=dj;
const y=ob[n],zi=fr===1?y:ind?B[n]*MK_INS+D[n]:X[n];
const Gl=1-hh,C1=tg(zi-jj*q4),H1=Gl*C1,Q1=q1*hh,Q2=q2*hh,Q3=q3*hh,Q4=q4*hh,G2=Gl*Gl,G3=G2*Gl;
const z4=(H1*G3*zi+G3*Q1+G2*Q2+Gl*Q3+Q4)/(1+jj*H1*G3);
const z0=zi-jj*z4,z1=H1*z0+Q1,z2=Gl*z1+Q2,z3=Gl*z2+Q3;
q1=2*z1-q1;q2=2*z2-q2;q3=2*z3-q3;q4=2*z4-q4;
const u2=e0*C1*z0+e1*z1+e2*z2+e3*z3+e4*z4;
if(fr===1)ob[n]=u2;else if(fr===2){ba+=bd;ob[n]=y+(u2-y)*ba;}else ob[n]=y+u2;
}
v.q1=mkFl(q1);v.q2=mkFl(q2);v.q3=mkFl(q3);v.q4=mkFl(q4);
}
mkDrC(v,A,dty){
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],soft=dty===1;
let gd=v.dgA,kd=v.dkA,pu=v.du,pc=v.dc;const dgd=(v.dgB-gd)/CR,dkd=(v.dkB-kd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;
let a=A[n],b=a,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;let ya,yb,fa,fb,w;
w=ua<0?-ua:ua;fa=soft?(w<=1?ua*ua*(.5-ua*ua*.08333333333333333):.6666666666666666*w-.25):(w<=1?.5*ua*ua:w-.5);
w=ub<0?-ub:ub;fb=soft?(w<=1?ub*ub*(.5-ub*ub*.08333333333333333):.6666666666666666*w-.25):(w<=1?.5*ub*ub:w-.5);
let d=ua-pu;if(d>1e-6||d<-1e-6)ya=(fa-pc)/d;else{const m=.5*(ua+pu);ya=soft?(m>=1?.6666666666666666:m<=-1?-.6666666666666666:m-m*m*m*.3333333333333333):(m>1?1:m<-1?-1:m);}
d=ub-ua;if(d>1e-6||d<-1e-6)yb=(fb-fa)/d;else{const m=.5*(ub+ua);yb=soft?(m>=1?.6666666666666666:m<=-1?-.6666666666666666:m-m*m*m*.3333333333333333):(m>1?1:m<-1?-1:m);}
pc=fb;pu=ub;
let l=yb,e=ya;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=.5*(l+e)*kd;
}
const fl=mkFl;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);
v.du=fl(pu);v.dc=pc;
}
mkDrF(v,A){
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3];
let gd=v.dgA,kd=v.dkA,qd=v.dqA,pu=v.du,pv=v.dv,pF=v.dc;const dgd=(v.dgB-gd)/CR,dkd=(v.dkB-kd)/CR,dqd=(v.dqB-qd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;qd+=dqd;
const v3=A[n]-pf2,v1=MK_DPA1*pf1+MK_DPA2*v3,v2=pf2+MK_DPA2*pf1+MK_DPA3*v3;pf1=2*v1-pf1;pf2=2*v2-pf2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let m=.5*(ua+pu),h=.5*(ua-pu),q=m*.15915494309189535;q-=Math.round(q);let r=q*6.283185307179586;if(r>1.5707963267948966)r=3.141592653589793-r;else if(r<-1.5707963267948966)r=-3.141592653589793-r;
let s=r*r;const sa=r*(.99999748224983653+s*(-.1666516589542478+s*(.0083094937020576649-s*.00018446548000160273)));
s=h*h;const ya=sa*(s<.25?1-s*(.16666666666666666-s*.008333333333333333):Math.sin(h)/h);
m=.5*(ub+ua);h=.5*(ub-ua);q=m*.15915494309189535;q-=Math.round(q);r=q*6.283185307179586;if(r>1.5707963267948966)r=3.141592653589793-r;else if(r<-1.5707963267948966)r=-3.141592653589793-r;
s=r*r;const sb=r*(.99999748224983653+s*(-.1666516589542478+s*(.0083094937020576649-s*.00018446548000160273)));
s=h*h;const yb=sb*(s<.25?1-s*(.16666666666666666-s*.008333333333333333):Math.sin(h)/h);
pu=ub;
const va=qd*ya,vb=qd*yb;let w=va<0?-va:va;const Fa=w<=1?.5*va*va:w-.5;w=vb<0?-vb:vb;const Fb=w<=1?.5*vb*vb:w-.5;
let dd=va-pv,ca,cb;if(dd>1e-6||dd<-1e-6)ca=(Fa-pF)/dd;else{const mm=.5*(va+pv);ca=mm>1?1:mm<-1?-1:mm;}
dd=vb-va;if(dd>1e-6||dd<-1e-6)cb=(Fb-Fa)/dd;else{const mm=.5*(vb+va);cb=mm>1?1:mm<-1?-1:mm;}
pv=vb;pF=Fb;
let l=cb,e=ca;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=.5*(l+e)*kd;
}
const fl=mkFl;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
v.du=fl(pu);v.dv=fl(pv);v.dc=pF;
}
