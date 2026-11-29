mkDrF(v,A){
// 4.96.2: Falter ohne Math-Aufrufe je Abtastwert. Sinus aus MK_FTB (1024 Punkte, linear, Fehler < 5e-6) in Indexeinheiten:
// x = Mittelpunkt, h = Schrittweite/2; sinc(h) = 1 - h*h/6 fuer |h| < 0,32 rad (Fehler < 1e-4), darueber genau.
// 12-kHz-Tiefpass als Biquad (gleiche Antwort wie der TPT-SVF, weniger Rechenschritte).
// Bei Q = 1 (STAERKE bis 64) ist die Klemm-Stufe der Mittelwert (diese Schleife); sonst mkDrQ. Die Wahl trifft mkF2:
// eine Weiche hier drin machte diese Schleife langsamer, sobald mkDrQ auch lief (gemessen).
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],T=MK_FTB;
let gd=v.dgA*MK_FSH,kd=.5*v.dkA,pu=v.du*MK_FSH,pv=v.dv;const dgd=(v.dgB-v.dgA)*MK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;
const q0=MK_FB0*A[n],v2=q0+pf1;pf1=2*q0-MK_FA1*v2+pf2;pf2=q0-MK_FA2*v2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=(i&1023)<<1,h=ua-pu,s=h*h;
const ya=(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
x=ub+ua+262144;i=x|0;j=(i&1023)<<1;h=ub-ua;s=h*h;
const yb=(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
pu=ub;
let e=.5*(ya+pv),l=.5*(yb+ya);pv=yb;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=(l+e)*kd;
}
const fl=mkFz;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
pv=fl(pv);const w=pv<0?-pv:pv;v.du=fl(pu/MK_FSH);v.dv=pv;v.dc=w<=1?.5*pv*pv:w-.5;
}
mkDrQ(v,A){
// Falter ab STAERKE 65 (Q > 1): Klemm-ADAA - beide Punkte innen = Mittelwert, beide auf derselben Seite = +-1, nur beim Uebergang die Division (mkFCA).
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],T=MK_FTB;
let gd=v.dgA*MK_FSH,kd=.5*v.dkA,qd=v.dqA,pu=v.du*MK_FSH,pv=v.dv,pin=pv<=1&&pv>=-1;const dgd=(v.dgB-v.dgA)*MK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR,dqd=(v.dqB-qd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;qd+=dqd;
const q0=MK_FB0*A[n],v2=q0+pf1;pf1=2*q0-MK_FA1*v2+pf2;pf2=q0-MK_FA2*v2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=(i&1023)<<1,h=ua-pu,s=h*h;
const va=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
x=ub+ua+262144;i=x|0;j=(i&1023)<<1;h=ub-ua;s=h*h;
const vb=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
pu=ub;
const ain=va<=1&&va>=-1,bin=vb<=1&&vb>=-1;let e,l;
if(ain&&pin)e=.5*(va+pv);else if(!ain&&!pin&&(va>1)===(pv>1))e=va>1?1:-1;else e=mkFCA(pv,va);
if(bin&&ain)l=.5*(vb+va);else if(!bin&&!ain&&(vb>1)===(va>1))l=vb>1?1:-1;else l=mkFCA(va,vb);
pv=vb;pin=bin;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=(l+e)*kd;
}
const fl=mkFz;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
pv=fl(pv);const w=pv<0?-pv:pv;v.du=fl(pu/MK_FSH);v.dv=pv;v.dc=w<=1?.5*pv*pv:w-.5;
}
