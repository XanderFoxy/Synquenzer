const MK_FSN=1024,MK_FSH=MK_FSN/(4*Math.PI),MK_FK1=Math.pow(2*Math.PI/MK_FSN,2)/6,MK_FK2=Math.pow(2*Math.PI/MK_FSN,4)/120,MK_FLIM=.25/Math.pow(2*Math.PI/MK_FSN,2),MK_FRAD=2*Math.PI/MK_FSN;
const MK_FTB=(()=>{const T=new Float64Array(2*MK_FSN);for(let j=0;j<MK_FSN;j++){const a=Math.sin(2*Math.PI*j/MK_FSN),b=Math.sin(2*Math.PI*(j+1)/MK_FSN);T[2*j]=a;T[2*j+1]=b-a;}return T;})();
const mkFsT=x=>{x+=262144;const i=x|0,j=(i&1023)<<1;return MK_FTB[j]+(x-i)*MK_FTB[j+1];};
const mkFsC=(u,p)=>{const h=u-p,s=h*h;return s<MK_FLIM?1-s*(MK_FK1-s*MK_FK2):mkFsT(h*.5)/(h*MK_FRAD*.5);};
const mkFCA=(p,v)=>{const d=v-p;if(d>1e-6||d<-1e-6){const wa=v<0?-v:v,wp=p<0?-p:p;return((wa<=1?.5*v*v:wa-.5)-(wp<=1?.5*p*p:wp-.5))/d;}const m=.5*(v+p);return m>1?1:m<-1?-1:m;};
MkTim.prototype.mkDrF=function(v,A){
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],T=MK_FTB;
let gd=v.dgA*MK_FSH,kd=.5*v.dkA,qd=v.dqA,pu=v.du*MK_FSH,pv=v.dv;const dgd=(v.dgB-v.dgA)*MK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR,dqd=(v.dqB-qd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
let pin=pv<=1&&pv>=-1;
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;qd+=dqd;
const v3=A[n]-pf2,v1=MK_DPA1*pf1+MK_DPA2*v3,v2=pf2+MK_DPA2*pf1+MK_DPA3*v3;pf1=2*v1-pf1;pf2=2*v2-pf2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=(i&1023)<<1,h=ua-pu,s=h*h;
const va=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*(MK_FK1-s*MK_FK2):mkFsT(h*.5)/(h*MK_FRAD*.5));
x=ub+ua+262144;i=x|0;j=(i&1023)<<1;h=ub-ua;s=h*h;
const vb=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*(MK_FK1-s*MK_FK2):mkFsT(h*.5)/(h*MK_FRAD*.5));
pu=ub;
const ain=va<=1&&va>=-1,bin=vb<=1&&vb>=-1;
const ca=ain&&pin?.5*(va+pv):mkFCA(pv,va),cb=ain&&bin?.5*(vb+va):mkFCA(va,vb);
pv=vb;pin=bin;
let l=cb,e=ca;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=(l+e)*kd;
}
const fl=mkFl;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
v.du=fl(pu/MK_FSH);v.dv=fl(pv);v.dc=mkFh(v.dv);
};
