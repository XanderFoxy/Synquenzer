const {coefs}=require('./hiir.cjs');
const src=require('fs').readFileSync('drvproto.cjs','utf8');
// generische Variante mit beliebigen Koeffizienten (gerade Anzahl, Pfad A = gerade Indizes, Pfad B = ungerade)
const mkTh=x=>(x>=3?1:x<=-3?-1:x*(27+x*x)/(27+9*x*x));
const MK_F3=9/18+4/3*Math.log(108);
const mkLogCosh=x=>{const a=x<0?-x:x;return a<3?a*a/18+1.3333333333333333*Math.log(27+9*a*a):a-3+MK_F3;};
function adT(u,p){if(u<3&&u>-3&&p<3&&p>-3){const sm=u+p,W=6+u*u+p*p,w2=W*W,w4=w2*w2,e=(u-p)*sm,q=e*e;return sm*(.05555555555555555+2.6666666666666665*(945*w4-735*q*w2+64*q*q)/((945*w4-1050*q*w2+225*q*q)*W));}
if(u>=3&&p>=3)return 1;if(u<=-3&&p<=-3)return -1;const d=u-p;return d>1e-5||d<-1e-5?(mkLogCosh(u)-mkLogCosh(p))/d:mkTh((u+p)*.5);}
const Fh=u=>{const a=u<0?-u:u;return a<=1?.5*u*u:a-.5;};const cl=(x,a,b)=>x<a?a:x>b?b:x;
function drive(x,typ,amt,CU,CD){
  const g=1+15*amt/127,y=new Float64Array(x.length);
  const nu=CU.length,nd=CD.length,ux=new Float64Array(nu),uy=new Float64Array(nu),wx=new Float64Array(nd),wy=new Float64Array(nd);let pu=0;
  const ad=(u,p)=>{if(typ===1)return adT(u,p);if(typ===2){const d=u-p;return Math.abs(d)>1e-6?(Fh(u)-Fh(p))/d:cl(.5*(u+p),-1,1);}const d=u-p;return Math.abs(d)>1e-7?(Math.cos(p)-Math.cos(u))/d:Math.sin(.5*(u+p));};
  for(let n=0;n<x.length;n++){
    let a=x[n],b=x[n],t;
    for(let i=0;i<nu;i+=2){t=a;a=(a-uy[i])*CU[i]+ux[i];ux[i]=t;uy[i]=a;t=b;b=(b-uy[i+1])*CU[i+1]+ux[i+1];ux[i+1]=t;uy[i+1]=b;}
    const ua=g*a,ub=g*b,ya=ad(ua,pu),yb=ad(ub,ua);pu=ub;
    let l=yb,e=ya;
    for(let i=0;i<nd;i+=2){t=l;l=(l-wy[i])*CD[i]+wx[i];wx[i]=t;wy[i]=l;t=e;e=(e-wy[i+1])*CD[i+1]+wx[i+1];wx[i+1]=t;wy[i+1]=e;}
    y[n]=.5*(l+e);
  }
  return y;
}
eval(src.slice(src.indexOf('// FFT'),src.indexOf('const sr=48000')));
const sr=48000,n=1<<16;
function saw(f){const y=new Float64Array(n+4096);let t=0;const dt=f/sr;for(let i=0;i<y.length;i++){let a=2*t-1;if(t<dt){const x=t/dt;a-=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;a-=x*x+x+x+1;}y[i]=a;t+=dt;if(t>=1)t-=1;}return y;}
const f5=523.25,s5=saw(f5);
const HB=[0.07986642623635744,0.28382934487410966,0.5453236510711317,0.8344118914807366];
const sets={'HB4/HB4':[HB,HB],'4@.02/HB4':[coefs(4,.02),HB],'4@.02/4@.02':[coefs(4,.02),coefs(4,.02)],'6@.02/6@.02':[coefs(6,.02),coefs(6,.02)],'8@.02/8@.02':[coefs(8,.02),coefs(8,.02)],'6@.04/4@.04':[coefs(6,.04),coefs(4,.04)],'4@.04/4@.04':[coefs(4,.04),coefs(4,.04)]};
for(const[k,[a,b]]of Object.entries(sets)){const r=[];for(const typ of[2,3])for(const amt of[64,96,127])r.push(alias(drive(s5,typ,amt,a,b),f5,sr).toFixed(1));console.log(k.padEnd(14),'hart 64/96/127:',r.slice(0,3).join(' '),' falter:',r.slice(3).join(' '));}
