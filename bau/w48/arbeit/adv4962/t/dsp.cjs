// Adversarial: alter vs neuer Falter direkt, Ablauf wie mkF2 (Rampen, Weiche, Typwechsel), beide im eigenen vm-Kontext
const fs=require('fs'),vm=require('vm');
function ld(file){const html=fs.readFileSync(file,'utf8');const a=html.indexOf('<script type="text/plain" id="sq-worklet-src">'),s=html.indexOf('>',a)+1,e=html.indexOf('</script>',s);
 class AWP{constructor(){this.port={postMessage(){},onmessage:null};}}
 const ctx=vm.createContext({sampleRate:+process.env.SR||48000,currentFrame:0,currentTime:0,console,Math,Float32Array,Float64Array,Int32Array,Int8Array,Uint8Array,Uint32Array,Int16Array,Uint16Array,Array,Map,Set,Object,JSON,Number,String,Boolean,Date,isFinite,isNaN,Infinity,NaN,Symbol,Error,registerProcessor:()=>{},AudioWorkletProcessor:AWP});
 vm.runInContext(html.slice(s,e),ctx);const R=c=>vm.runInContext(c,ctx);
 const P=R('MkTim.prototype'),MkVoice=R('MkVoice'),mkDKv=R('mkDKv'),mkFh=R('mkFh'),mkFs=R('mkFs'),NEW=html.includes('mkDrQ(v,A){');
 // Nachbau der DRIVE-Zeile aus mkF2 (alte Formel; fuer endliche Werte identisch)
 function blk(v,A,dty,am){const G=dty===3?1+2.8*Math.min(am,64)/64:1+15*am/127,Q=1+15*Math.max(0,am-64)/63,K=mkDKv(dty,am),fresh=v.dgA<0;
  v.dgA=fresh?G:v.dgB;v.dgB=G;v.dkA=fresh?K:v.dkB;v.dkB=K;v.dqA=fresh?Q:v.dqB;v.dqB=Q;
  if(v.dT!==dty){v.dT=dty;v.dc=dty===2?mkFh(v.du):dty===1?mkFs(v.du):mkFh(v.dv);}
  if(dty===3){if(NEW&&(v.dqA!==1||v.dqB!==1))P.mkDrQ(v,A);else P.mkDrF(v,A);}else P.mkDrC(v,A,dty);}
 return {blk,MkVoice,NEW};}
const O=ld(process.argv[2]),N=ld(process.argv[3]);
const SR=+process.env.SR||48000,CR=16;
function sim(E,sig,plan){const v=new E.MkVoice(0),A=new Float64Array(CR),out=new Float64Array(sig.length);
 for(let f=0;f<sig.length;f+=CR){const [dty,am]=plan(f);for(let n=0;n<CR;n++)A[n]=sig[f+n];E.blk(v,A,dty,am);out.set(A,f);}return {out,v};}
const L=(SR*2/16|0)*16;
const mk=(fn)=>{const x=new Float64Array(L);for(let i=0;i<L;i++)x[i]=fn(i,i/SR);return x;};
let rs=12345;const rnd=()=>{rs=(rs*1103515245+12345)>>>0;return rs/4294967296;};
const sigs={
 sin1:mk((i,t)=>Math.sin(2*Math.PI*261.6*t)),
 saw:mk((i,t)=>{const p=(523.25*t)%1;return 2*p-1;}),
 sq3:mk((i,t)=>3*((110*t)%1<.5?1:-1)),
 noise:mk(()=>2*rnd()-1),
 noise8:mk(()=>8*(2*rnd()-1)),
 big40:mk((i,t)=>40*Math.sin(2*Math.PI*80*t)),huge:mk((i,t)=>2000*Math.sin(2*Math.PI*50*t)),
 step:mk((i)=>((i>>9)&1)?1.5:-1.5),
 hf:mk((i,t)=>Math.sin(2*Math.PI*11000*t)*2),
 tiny:mk((i,t)=>1e-12*Math.sin(2*Math.PI*200*t)),
};
const plans={
 a20:()=>[3,20],a64:()=>[3,64],a65:()=>[3,65],a100:()=>[3,100],a127:()=>[3,127],
 sweep:(f)=>[3,Math.min(127,f/L*2*127)],
 jump:(f)=>[3,((f/CR)|0)%7<3?0:127],
 j6465:(f)=>[3,((f/CR)|0)%2?64:65],
 j6480:(f)=>[3,((f/CR)|0)%5<2?64:80],
 typ:(f)=>{const k=((f/(CR*50))|0)%4;return [[3,2,3,1][k],100];},
 typ0:(f)=>{const k=((f/(CR*37))|0)%3;return [[3,2,1][k],127];},
 frac:(f)=>[3,64+((f/CR)|0)%3*0.37],
};
let worst=-999,res=[];
for(const sn in sigs)for(const pn in plans){const a=sim(O,sigs[sn],plans[pn]).out,b=sim(N,sigs[sn],plans[pn]);let md=0,ma=0,rms=0,nan=0,den=0,ee=0;
 for(let i=0;i<L;i++){const d=Math.abs(a[i]-b.out[i]);ee+=d*d;if(d>md)md=d;if(Math.abs(a[i])>ma)ma=Math.abs(a[i]);rms+=a[i]*a[i];const y=b.out[i];if(y!==y)nan++;else if(y!==0&&Math.abs(y)<2.2250738585072014e-308)den++;}
 for(const z of b.v.dd){if(z!==z)nan++;else if(z!==0&&Math.abs(z)<1e-300)den++;}
 rms=Math.sqrt(rms/L);const db=md>0?20*Math.log10(md/Math.max(rms,1e-30)):-999;
 res.push([sn,pn,md.toExponential(2),db.toFixed(1),(10*Math.log10(ee/(rms*rms*L)+1e-300)).toFixed(1),ma.toFixed(3),nan,den]);if(sn!=='tiny'&&db>worst)worst=db;}
for(const r of res.filter(r=>r[0]!=="tiny").sort((x,y)=>+y[3]-+x[3]))console.log(r.join("\t"));
console.log('schlechtester Abstand (dB rel. RMS, ohne tiny):',worst.toFixed(1),'Faelle',res.length,'NaN',res.reduce((s,r)=>s+r[6],0),'Denorm',res.reduce((s,r)=>s+r[7],0),'Energie-Abstand max',Math.max(...res.filter(r=>r[0]!=='tiny'&&r[0]!=='huge').map(r=>+r[4])).toFixed(1));
