// Mikro-Messung mehrerer mkDrF-Varianten im selben Prozess, abwechselnd; argv: html amt varianten...
const {load}=require('./wkload.cjs');const fs=require('fs'),vm=require('vm');
const W=load(process.argv[2]);const ctx=W.ctx;const RUN=c=>W.haupt?vm.runInThisContext(c):vm.runInContext(c,ctx);
RUN(fs.readFileSync(__dirname+'/'+(process.env.HLP||'fs_helpers.js'),'utf8'));
const amt=+process.argv[3],names=process.argv.slice(4);
for(const n of names)if(n!=='hart'&&n!=='orig')RUN(fs.readFileSync(__dirname+'/'+n+'.js','utf8').replace('MkTim.prototype.mkDrF=function','MkTim.prototype.drf_'+n+'=function'));
const P=RUN('MkTim.prototype'),MkVoice=RUN('MkVoice'),mkDKv=RUN('mkDKv'),mkFh=RUN('mkFh'),CR=16;
P.drf_orig=P.mkDrF;
const sr=48000,N=480000,src=[];for(let k=0;k<4;k++){const f=[130.8,196,261.6,329.6][k],x=new Float32Array(N);let p=0,q=0;for(let i=0;i<N;i++){p+=f/sr;if(p>=1)p-=1;q+=f/sr*1.5;if(q>=1)q-=1;x[i]=.7*(2*p-1)+.5*(q<.5?1:-1);}src.push(x);}
function run(name){const dty=name==='hart'?2:3,V=[];for(let k=0;k<4;k++){const v=new MkVoice(k);const G=dty===3?1+2.8*Math.min(amt,64)/64:1+15*amt/127,Q=1+15*Math.max(0,amt-64)/63,K=mkDKv(dty,amt);v.dgA=v.dgB=G;v.dkA=v.dkB=K;v.dqA=v.dqB=Q;v.dT=dty;v.dc=dty===2?mkFh(v.du):mkFh(v.dv);V.push(v);}
 const A=new Float64Array(CR),fn=dty===2?null:P['drf_'+name];const t0=process.hrtime.bigint();
 for(let f=0;f<N;f+=CR)for(let k=0;k<4;k++){const x=src[k];for(let n=0;n<CR;n++)A[n]=x[f+n];if(fn)fn.call(P,V[k],A);else P.mkDrC(V[k],A,2);}
 return Number(process.hrtime.bigint()-t0)/1e6/4;}
const R={};const RR=+(process.env.RUNDEN||11);for(let r=0;r<RR;r++)for(const n of names){(R[n]=R[n]||[]).push(run(n));}
const mn=a=>Math.min(...a),md=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
for(const n of names){const x=R[n].slice(2);console.log(n.padEnd(8),'min',mn(x).toFixed(2).padStart(6),'med',md(x).toFixed(2).padStart(6),names.includes('hart')&&n!=='hart'?' /hart med '+(md(x)/md(R.hart.slice(2))).toFixed(2):'');}
