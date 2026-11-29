const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{ensureAudio();await new Promise(r=>setTimeout(r,800));const o=await SYNQUENZER.perfProbe(['kern','voc']);return {app:o.app,cases:(o.cases||[]).map(c=>({fall:c.fall||c.name||c.case,load_med:c.load_med,load_max:c.load_max,frames_ok:c.frames_ok,quantum_max_ms:c.quantum_max_ms,keys:Object.keys(c).slice(0,25)}))};});
console.log(JSON.stringify(r,null,1));
const v=await p.evaluate(()=>{const M=mkLoad();const W=SQMK.W();const P=[65.4,130.8];const res={};
 const fft=(re,im)=>{const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let x=re[i];re[i]=re[j];re[j]=x;x=im[i];im[i]=im[j];im[j]=x;}}for(let len=2;len<=n;len<<=1){const h=len>>1,a=-2*Math.PI/len;const cw=Math.cos(a),sw=Math.sin(a);for(let i=0;i<n;i+=len){let c=1,s=0;for(let j=0;j<h;j++){const k=i+j,l=k+h,tr=re[l]*c-im[l]*s,ti=re[l]*s+im[l]*c;re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;const c2=c*cw-s*sw;s=c*sw+s*cw;c=c2;}}}};
 const VW={a:[730,1090],e:[530,1840],i:[270,2290],o:[570,840],u:[300,870]};
 for(const f0 of P)for(const v of 'aeiou'){const x=SYNQUENZER.mkVowel({f0,v,sec:1,sr:48000});const N=32768,re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<N;i++)re[i]=(x[8000+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/(N-1)));fft(re,im);
  const bin=48000/N;const H=[];for(let h=1;h*f0<4000;h++){const c=Math.round(h*f0/bin);let m=0;for(let k=c-3;k<=c+3;k++)m=Math.max(m,re[k]*re[k]+im[k]*im[k]);H.push([h*f0,10*Math.log10(m+1e-30)]);}
  // envelope peaks: local maxima of harmonic amplitudes (parabolic interp)
  const pk=[];for(let k=1;k<H.length-1;k++)if(H[k][1]>H[k-1][1]&&H[k][1]>=H[k+1][1]){const a=H[k-1][1],b=H[k][1],c=H[k+1][1],d=.5*(a-c)/(a-2*b+c);pk.push([H[k][0]+d*f0,b]);}
  pk.sort((a,b)=>b[1]-a[1]);const top=pk.slice(0,4).map(x=>Math.round(x[0])).sort((a,b)=>a-b);
  res[f0.toFixed(0)+v]={top,exp:VW[v]};}
 return res;});
console.log(JSON.stringify(v));
console.log('errs',errs.slice(0,8));await b.close();})();
