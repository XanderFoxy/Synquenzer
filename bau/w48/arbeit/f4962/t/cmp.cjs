// Vergleich Variante gegen Original: gleiche Eingaenge, max |d| und Abstand in dB (RMS)
const {load}=require('./wkload.cjs');const fs=require('fs'),vm=require('vm');
const W=load(process.argv[2]);const ctx=W.ctx;const RUN=c=>W.haupt?vm.runInThisContext(c):vm.runInContext(c,ctx);
RUN(fs.readFileSync(__dirname+'/fs_helpers.js','utf8'));const n=process.argv[3];
RUN(fs.readFileSync(__dirname+'/'+n+'.js','utf8').replace('MkTim.prototype.mkDrF=function','MkTim.prototype.drf_x=function'));
const P=RUN('MkTim.prototype'),MkVoice=RUN('MkVoice'),mkDKv=RUN('mkDKv'),mkFh=RUN('mkFh'),CR=16,sr=48000,N=48000;
const sig={saw:i=>{const p=(i*523.25/sr)%1;return 2*p-1;},mix:i=>{const p=(i*130.8/sr)%1,q=(i*196/sr)%1;return .7*(2*p-1)+.5*(q<.5?1:-1);},sinus:i=>Math.sin(2*Math.PI*261.6*i/sr),laut:i=>3*Math.sin(2*Math.PI*110*i/sr)+((i*1000/sr)%1)};
for(const amt of[0,32,64,96,127])for(const k in sig){const out=[];for(const fn of[P.mkDrF,P.drf_x]){const v=new MkVoice(0);const G=1+2.8*Math.min(amt,64)/64,Q=1+15*Math.max(0,amt-64)/63,K=mkDKv(3,amt);v.dgA=v.dgB=G;v.dkA=v.dkB=K;v.dqA=v.dqB=Q;v.dT=3;v.dc=mkFh(v.dv);
 const A=new Float64Array(CR),o=new Float64Array(N);for(let f=0;f<N;f+=CR){for(let j=0;j<CR;j++)A[j]=sig[k](f+j);fn.call(P,v,A);o.set(A,f);}out.push(o);}
 let md=0,e=0,r=0;for(let i=0;i<N;i++){const d=Math.abs(out[0][i]-out[1][i]);if(d>md)md=d;e+=d*d;r+=out[0][i]*out[0][i];}
 console.log(('amt '+amt).padEnd(8),k.padEnd(6),'max|d|',md.toExponential(2),' Abstand',(10*Math.log10(e/r+1e-300)).toFixed(1),'dB');}
