MkTim.prototype.mkDrF=function(v,A){
// 4.96.2: Falter ohne Math-Aufrufe je Abtastwert. Sinus aus XMK_FTB (1024 Punkte, linear, Fehler < 5e-6), Indexeinheiten:
// x = Mittelpunkt, h = halbe Schrittweite. Klemm-Stufe: beide Punkte innen = Mittelwert, beide auf derselben Seite = +-1,
// nur beim Uebergang die ADAA-Division (XmkFCA). Bei Q = 1 (STAERKE bis 64) ist die Klemme der Mittelwert.
// 12-kHz-Tiefpass als Biquad (gleiche Antwort wie der TPT-SVF, weniger Rechenschritte).
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],S=MK_FTS,D=MK_FTD,cl=v.dqA!==1||v.dqB!==1;
let gd=v.dgA*XMK_FSH,kd=.5*v.dkA,qd=v.dqA,pu=v.du*XMK_FSH,pv=v.dv,pin=pv<=1&&pv>=-1;const dgd=(v.dgB-v.dgA)*XMK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR,dqd=(v.dqB-qd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;
const q0=XMK_FB0*A[n],v2=q0+pf1;pf1=2*q0-XMK_FA1*v2+pf2;pf2=q0-XMK_FA2*v2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=i&1023,h=ua-pu,s=h*h;
const ya=(S[j]+(x-i)*D[j])*(s<XMK_FLIM*.4?1-s*XMK_FK1:XmkFsT(h)/(h*XMK_FRAD));
x=ub+ua+262144;i=x|0;j=i&1023;h=ub-ua;s=h*h;
const yb=(S[j]+(x-i)*D[j])*(s<XMK_FLIM*.4?1-s*XMK_FK1:XmkFsT(h)/(h*XMK_FRAD));
pu=ub;
let l,e;
if(cl){qd+=dqd;const va=qd*ya,vb=qd*yb,ain=va<=1&&va>=-1,bin=vb<=1&&vb>=-1;
e=ain?(pin?.5*(va+pv):XmkFCA(pv,va)):va>1?(pv>=1?1:XmkFCA(pv,va)):(pv<=-1?-1:XmkFCA(pv,va));
l=bin?(ain?.5*(vb+va):XmkFCA(va,vb)):vb>1?(va>=1?1:XmkFCA(va,vb)):(va<=-1?-1:XmkFCA(va,vb));
pv=vb;pin=bin;}else{e=.5*(ya+pv);l=.5*(yb+ya);pv=yb;}
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=(l+e)*kd;
}
const fl=XmkFz;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
pv=fl(pv);const w=pv<0?-pv:pv;v.du=fl(pu/XMK_FSH);v.dv=pv;v.dc=w<=1?.5*pv*pv:w-.5;
};
