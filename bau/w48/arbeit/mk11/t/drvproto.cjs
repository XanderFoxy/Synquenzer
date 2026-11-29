// Prototyp Verzerrer (W-45): 2x Ueberabtastung (Halbband-Allpass wie MK_HB) + ADAA 1. Ordnung; Alias und Pegel pruefen
const HB=[0.07986642623635744,0.28382934487410966,0.5453236510711317,0.8344118914807366];
const mkTh=x=>(x>=3?1:x<=-3?-1:x*(27+x*x)/(27+9*x*x));
const MK_F3=9/18+4/3*Math.log(108);
const mkLogCosh=x=>{const a=x<0?-x:x;return a<3?a*a/18+1.3333333333333333*Math.log(27+9*a*a):a-3+MK_F3;};
function adT(u,p){if(u<3&&u>-3&&p<3&&p>-3){const sm=u+p,W=6+u*u+p*p,w2=W*W,w4=w2*w2,e=(u-p)*sm,q=e*e;return sm*(.05555555555555555+2.6666666666666665*(945*w4-735*q*w2+64*q*q)/((945*w4-1050*q*w2+225*q*q)*W));}
if(u>=3&&p>=3)return 1;if(u<=-3&&p<=-3)return -1;const d=u-p;return d>1e-5||d<-1e-5?(mkLogCosh(u)-mkLogCosh(p))/d:mkTh((u+p)*.5);}
const Fh=u=>{const a=u<0?-u:u;return a<=1?.5*u*u:a-.5;};
const cl=(x,a,b)=>x<a?a:x>b?b:x;
const DK=new Float64Array(3*129);for(let t=1;t<=3;t++)for(let a=0;a<=128;a++){const g=1+15*Math.min(a,127)/127;let e=0;const N=128;for(let i=0;i<N;i++){const x=Math.sin((i+.5)/N*Math.PI/2)*g,y=t===1?mkTh(x):t===2?(x>1?1:x):Math.sin(x);e+=y*y;}DK[(t-1)*129+a]=Math.SQRT1_2/Math.sqrt(e/N);}
function drive(x,typ,amt,os,adaa){
  const g=1+15*amt/127,K=DK[(typ-1)*129+Math.round(amt)],y=new Float64Array(x.length);
  let ux=[0,0,0,0],uy=[0,0,0,0],wx=[0,0,0,0],wy=[0,0,0,0],pu=0,pc=typ===2?0:1;
  const f=u=>typ===1?mkTh(u):typ===2?cl(u,-1,1):Math.sin(u);
  const ad=(u,p)=>{if(!adaa)return f(u);if(typ===1)return adT(u,p);if(typ===2){const d=u-p;return Math.abs(d)>1e-6?(Fh(u)-Fh(p))/d:cl(.5*(u+p),-1,1);}const d=u-p;return Math.abs(d)>1e-7?(Math.cos(p)-Math.cos(u))/d:Math.sin(.5*(u+p));};
  for(let n=0;n<x.length;n++){
    if(!os){const u=g*x[n];y[n]=ad(u,pu)*K;pu=u;continue;}
    let a=x[n],b=x[n],t;
    t=a;a=(a-uy[0])*HB[0]+ux[0];ux[0]=t;uy[0]=a;t=b;b=(b-uy[1])*HB[1]+ux[1];ux[1]=t;uy[1]=b;
    t=a;a=(a-uy[2])*HB[2]+ux[2];ux[2]=t;uy[2]=a;t=b;b=(b-uy[3])*HB[3]+ux[3];ux[3]=t;uy[3]=b;
    const ua=g*a,ub=g*b,ya=ad(ua,pu),yb=ad(ub,ua);pu=ub;
    let l=yb,e=ya;
    t=l;l=(l-wy[0])*HB[0]+wx[0];wx[0]=t;wy[0]=l;t=l;l=(l-wy[2])*HB[2]+wx[2];wx[2]=t;wy[2]=l;
    t=e;e=(e-wy[1])*HB[1]+wx[1];wx[1]=t;wy[1]=e;t=e;e=(e-wy[3])*HB[3]+wx[3];wx[3]=t;wy[3]=e;
    y[n]=.5*(l+e)*K;
  }
  return y;
}
// FFT
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
for(let len=2;len<=n;len<<=1){const h=len>>1,a=-2*Math.PI/len;for(let i=0;i<n;i+=len)for(let j=0;j<h;j++){const c=Math.cos(a*j),s=Math.sin(a*j),k=i+j,l=k+h,tr=re[l]*c-im[l]*s,ti=re[l]*s+im[l]*c;re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;}}}
function alias(x,f0,sr){ // B.6 Nr. 12
  const N=1<<15,re=new Float64Array(N),im=new Float64Array(N);let m=0;for(let i=0;i<N;i++)m+=x[x.length-N+i];m/=N;
  for(let i=0;i<N;i++){const w=.42-.5*Math.cos(2*Math.PI*i/(N-1))+.08*Math.cos(4*Math.PI*i/(N-1));re[i]=(x[x.length-N+i]-m)*w;}
  fft(re,im);const bin=sr/N;let H=0,A=0;
  for(let k=1;k<N/2;k++){const f=k*bin;if(f<20||f>10000||f<f0/2)continue;const p=re[k]*re[k]+im[k]*im[k];const h=Math.round(f/f0),d=Math.abs(k-h*f0/bin);if(h>=1&&d<=6)H+=p;else A+=p;}
  return 10*Math.log10(A/H);
}
const sr=48000,n=1<<16;
function saw(f){const y=new Float64Array(n+4096);let t=0;const dt=f/sr;for(let i=0;i<y.length;i++){let a=2*t-1;if(t<dt){const x=t/dt;a-=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;a-=x*x+x+x+1;}y[i]=a;t+=dt;if(t>=1)t-=1;}return y;}
function sine(f){const y=new Float64Array(n+4096);for(let i=0;i<y.length;i++)y[i]=Math.sin(2*Math.PI*f*i/sr);return y;}
const rms=y=>{let e=0;for(let i=4096;i<y.length;i++)e+=y[i]*y[i];return Math.sqrt(e/(y.length-4096));};
const f5=523.25,s5=saw(f5);
console.log('Saege C5 ohne Verzerrer: alias',alias(s5,f5,sr).toFixed(1),'dB');
for(const typ of[1,2,3])for(const amt of[0,32,64,96,127]){
  const a=alias(drive(s5,typ,amt,true,true),f5,sr),b=alias(drive(s5,typ,amt,false,false),f5,sr),c=alias(drive(s5,typ,amt,false,true),f5,sr);
  const sn=sine(261.63),lv=20*Math.log10(rms(drive(sn,typ,amt,true,true))/rms(sn));
  console.log('typ',typ,'amt',amt,'alias OS+ADAA',a.toFixed(1),'| nur ADAA',c.toFixed(1),'| roh',b.toFixed(1),'| Pegel Sinus',lv.toFixed(2),'dB');
}
