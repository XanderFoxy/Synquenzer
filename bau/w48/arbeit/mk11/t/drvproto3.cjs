const {coefs}=require('./hiir.cjs');
const src=require('fs').readFileSync('drvproto.cjs','utf8');
eval(src.slice(src.indexOf('// FFT'),src.indexOf('const sr=48000')));
const HB=[0.07986642623635744,0.28382934487410966,0.5453236510711317,0.8344118914807366];
function Up(C){const n=C.length,x=new Float64Array(n),y=new Float64Array(n);return s=>{let a=s,b=s,t;for(let i=0;i<n;i+=2){t=a;a=(a-y[i])*C[i]+x[i];x[i]=t;y[i]=a;t=b;b=(b-y[i+1])*C[i+1]+x[i+1];x[i+1]=t;y[i+1]=b;}return[a,b];};}
function Dn(C){const n=C.length,x=new Float64Array(n),y=new Float64Array(n);return(ea,la)=>{let l=la,e=ea,t;for(let i=0;i<n;i+=2){t=l;l=(l-y[i])*C[i]+x[i];x[i]=t;y[i]=l;t=e;e=(e-y[i+1])*C[i+1]+x[i+1];x[i+1]=t;y[i+1]=e;}return .5*(l+e);};}
function fold(x,amt,os,C1,C2,gmax){
  const g=1+(gmax-1)*amt/127,y=new Float64Array(x.length);let pu=0,pc=1;
  const ad=u=>{const c=Math.cos(u),d=u-pu;const r=Math.abs(d)>1e-7?(pc-c)/d:Math.sin(.5*(u+pu));pu=u;pc=c;return r;};
  const u1=Up(C1),d1=Dn(C1),u2=Up(C2),u3=Up(C2),d2=Dn(C2),d3=Dn(C2);
  for(let n=0;n<x.length;n++){
    if(os===1){y[n]=ad(g*x[n]);continue;}
    const[a,b]=u1(x[n]);
    if(os===2){const ya=ad(g*a),yb=ad(g*b);y[n]=d1(ya,yb);continue;}
    const[a1,a2]=u2(a),[b1,b2]=u2(b);const p=ad(g*a1),q=ad(g*a2),r=ad(g*b1),s=ad(g*b2);
    const m1=d2(p,q),m2=d2(r,s);y[n]=d1(m1,m2);
  }
  return y;
}
const sr=48000,n=1<<16;
function saw(f){const y=new Float64Array(n+4096);let t=0;const dt=f/sr;for(let i=0;i<y.length;i++){let a=2*t-1;if(t<dt){const x=t/dt;a-=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;a-=x*x+x+x+1;}y[i]=a;t+=dt;if(t>=1)t-=1;}return y;}
const f5=523.25,s5=saw(f5);
for(const gmax of[16,10,8,6])for(const os of[2,4]){const r=[];for(const amt of[32,64,96,127])r.push(alias(fold(s5,amt,os,HB,HB,gmax),f5,sr).toFixed(1));console.log('gmax',gmax,'OS',os,'falter 32/64/96/127:',r.join(' '));}
function bsaw(f){const y=new Float64Array(n+4096),K=Math.floor(23000/f);for(let k=1;k<=K;k++){const a=-2/Math.PI/k*(k%2?-1:1)*-1,w=2*Math.PI*f*k/sr;for(let i=0;i<y.length;i++)y[i]+=a*Math.sin(w*i);}return y;}
const b5=bsaw(f5);console.log('ideale Saege alias',alias(b5,f5,sr).toFixed(1));
for(const gmax of[16,8])for(const os of[1,2,4]){const r=[];for(const amt of[32,64,96,127])r.push(alias(fold(b5,amt,os,HB,HB,gmax),f5,sr).toFixed(1));console.log('IDEAL gmax',gmax,'OS',os,'falter:',r.join(' '));}
function lp2(x,fc){const y=new Float64Array(x.length),a=Math.exp(-2*Math.PI*fc/sr);let s1=0,s2=0;for(let i=0;i<x.length;i++){s1+= (1-a)*(x[i]-s1);s2+=(1-a)*(s1-s2);y[i]=s2;}return y;}
function svf(x,fc){const y=new Float64Array(x.length),g=Math.tan(Math.PI*fc/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<x.length;i++){const v0=x[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v2;}return y;}
for(const fc of[16000,12000,9000,7000]){const r=[];for(const amt of[32,64,96,127])r.push(alias(fold(svf(s5,fc),amt,2,HB,HB,16),f5,sr).toFixed(1));console.log('SVF-Vorfilter',fc,'falter OS2:',r.join(' '));}
for(const fc of[12000,9000]){const r=[];for(const amt of[32,64,96,127])r.push(alias(fold(lp2(s5,fc),amt,2,HB,HB,16),f5,sr).toFixed(1));console.log('2x1Pol',fc,'falter OS2:',r.join(' '));}
for(const fc of[16000,12000,10000,8000]){const r=[];for(const amt of[32,64,96,127])r.push(alias(fold(svf(s5,fc),amt,1,HB,HB,16),f5,sr).toFixed(1));console.log('1x + SVF',fc,'falter:',r.join(' '));}
