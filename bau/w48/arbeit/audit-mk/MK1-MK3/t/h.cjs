const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(__dirname+'/../www/index.html');const M=sqmk(W.html);const sr=48000;
const mf=n=>440*Math.pow(2,(n-69)/12);
function bhSpec(x,a,N){const re=new Float64Array(N),im=new Float64Array(N);let mu=0;for(let i=0;i<N;i++)mu+=x[a+i];mu/=N;
 for(let i=0;i<N;i++){const t=2*Math.PI*i/(N-1);const w=.35875-.48829*Math.cos(t)+.14128*Math.cos(2*t)-.01168*Math.cos(3*t);re[i]=(x[a+i]-mu)*w;}A.fft(re,im);
 const P=new Float64Array(N/2);for(let k=0;k<N/2;k++)P[k]=Math.sqrt(re[k]*re[k]+im[k]*im[k]);return P;}
function peakNear(P,f,N,w){const bin=sr/N,c=Math.round(f/bin);let b=c,m=-1;for(let j=c-(w||4);j<=c+(w||4);j++)if(j>0&&j<P.length&&P[j]>m){m=P[j];b=j;}
 const a=Math.log(P[b-1]+1e-30),bb=Math.log(P[b]+1e-30),c2=Math.log(P[b+1]+1e-30),d=.5*(a-c2)/(a-2*bb+c2);return{f:(b+d)*bin,a:Math.exp(bb-.25*(a-c2)*d),bin:b};}
function partials(x,f0,n,a,N){N=N||(1<<16);a=a==null?x.length-N-7200:a;const P=bhSpec(x,a,N);const r=[];for(let k=1;k<=n;k++)r.push(peakNear(P,k*f0,N,3).a);return r;}
const dB=x=>20*Math.log10(x+1e-30);
function strongest(x,a,N,fmin,fmax){N=N||(1<<16);a=a==null?x.length-N-7200:a;const P=bhSpec(x,a,N);const bin=sr/N;let b=0,m=-1;for(let k=Math.ceil((fmin||20)/bin);k<Math.min(P.length-1,(fmax||20000)/bin);k++)if(P[k]>m){m=P[k];b=k;}return peakNear(P,b*bin,N,1);}
function mk(fn){const p=M.init();fn&&fn(p,p.t[0],p.t[1]);return M.normMk(p);}
function note(p,n,o){o=o||{};const sec=o.sec||2;return render(W,Object.assign({mk:p,ev:[[0,'on',n,o.vel==null?.8:o.vel],[sec-(o.rel||0.05),'off',n]],sec,seed:o.seed||1},o.r||{}));}
function ev(p,e,sec,o){return render(W,Object.assign({mk:p,ev:e,sec,seed:1},o||{}));}
const al=(x,f0)=>A.alias(x,f0,sr,x.length-32768-7200);
let fails=0,res=[];const ok=(id,c,t)=>{const s=(c?'ok   ':'FEHL ')+id+' '+t;console.log(s);res.push(s);if(!c)fails++;};
module.exports={al,render,W,M,A,sr,mf,bhSpec,peakNear,partials,dB,strongest,mk,note,ev,ok,get fails(){return fails;}};
