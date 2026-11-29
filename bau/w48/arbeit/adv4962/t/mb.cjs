// Eigene Mikromessung: Verzerrer-Weg wie mkF2 (Weiche exakt wie in der jeweiligen Datei), 4 Stimmen, realistisches Signal
const fs=require('fs'),vm=require('vm');
const file=process.argv[2],cases=process.argv.slice(3),HAUPT=process.env.HAUPT==='1';
const html=fs.readFileSync(file,'utf8');const a=html.indexOf('<script type="text/plain" id="sq-worklet-src">'),s=html.indexOf('>',a)+1,e=html.indexOf('</script>',s);const src=html.slice(s,e);
class AWP{constructor(){this.port={postMessage(){},onmessage:null};}}
let RUN;
if(HAUPT){globalThis.sampleRate=48000;globalThis.currentFrame=0;globalThis.currentTime=0;globalThis.registerProcessor=()=>{};globalThis.AudioWorkletProcessor=AWP;vm.runInThisContext(src);RUN=c=>vm.runInThisContext(c);}
else{const ctx=vm.createContext({sampleRate:48000,currentFrame:0,currentTime:0,console,Math,Float32Array,Float64Array,Int32Array,Int8Array,Uint8Array,Uint32Array,Int16Array,Uint16Array,Array,Map,Set,Object,JSON,Number,String,Boolean,Date,isFinite,isNaN,Infinity,NaN,Symbol,Error,registerProcessor:()=>{},AudioWorkletProcessor:AWP});vm.runInContext(src,ctx);RUN=c=>vm.runInContext(c,ctx);}
const P=RUN('MkTim.prototype'),MkVoice=RUN('MkVoice'),mkDKv=RUN('mkDKv'),NEW=src.includes('mkDrQ(v,A){'),CR=16;
const sr=48000,N=480000,sig=[];
for(let k=0;k<4;k++){const f=[130.8,164.8,196,261.6][k],x=new Float64Array(N);let p=0,q=0,lp=0;for(let i=0;i<N;i++){p+=f/sr;if(p>=1)p-=1;q+=f*1.007/sr;if(q>=1)q-=1;const r=.6*(2*p-1)+.5*(2*q-1);lp+=.3*(r-lp);x[i]=lp*1.4;}sig.push(x);}
function run(cs){const [t,am]=cs.split('@').map(Number),V=[];
 for(let k=0;k<4;k++){const v=new MkVoice(k);const G=t===3?1+2.8*Math.min(am,64)/64:1+15*am/127,Q=1+15*Math.max(0,am-64)/63,K=mkDKv(t,am);v.dgA=v.dgB=G;v.dkA=v.dkB=K;v.dqA=v.dqB=Q;v.dT=t;v.dc=t===3?0:0;V.push(v);}
 const A=new Float64Array(CR);let chk=0;const c0=process.cpuUsage();
 for(let f=0;f<N;f+=CR)for(let k=0;k<4;k++){const x=sig[k],v=V[k];for(let n=0;n<CR;n++)A[n]=x[f+n];
  if(t===3){if(NEW){if(v.dqA!==1||v.dqB!==1)P.mkDrQ.call(null,v,A);else P.mkDrF.call(null,v,A);}else P.mkDrF.call(null,v,A);}else P.mkDrC.call(null,v,A,t);chk+=A[7];}
 const c=process.cpuUsage(c0);if(!isFinite(chk))throw new Error('NaN');return (c.user+c.system)/1000/4;}
const R={};for(let r=0;r<13;r++)for(const c of cases)(R[c]=R[c]||[]).push(run(c));
const md=a=>{const b=a.slice(3).sort((x,y)=>x-y);return b[b.length>>1];};
console.log(JSON.stringify(Object.fromEntries(cases.map(c=>[c,+md(R[c]).toFixed(2)]))));
