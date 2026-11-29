// Mikro in der echten Datei: Verzerrer-Aufrufe wie mkF2 (mkDrF bzw. mkDrC), Faelle "typ@amt" abwechselnd
const {load}=require('./wkload.cjs');const vm=require('vm');
const W=load(process.argv[2]);const RUN=c=>W.haupt?vm.runInThisContext(c):vm.runInContext(c,W.ctx);
if(process.env.DISP)RUN(require('fs').readFileSync(__dirname+'/drf_nodisp.js','utf8'));const P=RUN('MkTim.prototype'),MkVoice=RUN('MkVoice'),mkDKv=RUN('mkDKv'),CR=16,cases=process.argv.slice(3);
const sr=48000,N=480000,src=[];for(let k=0;k<4;k++){const f=[130.8,196,261.6,329.6][k],x=new Float32Array(N);let p=0,q=0;for(let i=0;i<N;i++){p+=f/sr;if(p>=1)p-=1;q+=f/sr*1.5;if(q>=1)q-=1;x[i]=.7*(2*p-1)+.5*(q<.5?1:-1);}src.push(x);}
function run(cs){const [t,a]=cs.split('@').map(Number),V=[];for(let k=0;k<4;k++){const v=new MkVoice(k);const G=t===3?1+2.8*Math.min(a,64)/64:1+15*a/127,Q=1+15*Math.max(0,a-64)/63,K=mkDKv(t,a);v.dgA=v.dgB=G;v.dkA=v.dkB=K;v.dqA=v.dqB=Q;v.dT=t;v.dc=0;V.push(v);}
 const A=new Float64Array(CR);const t0=process.hrtime.bigint();
 for(let f=0;f<N;f+=CR)for(let k=0;k<4;k++){const x=src[k];for(let n=0;n<CR;n++)A[n]=x[f+n];if(t===3){if(process.env.DISP){const v=V[k];if(v.dqA!==1||v.dqB!==1)P.mkDrQ(v,A);else P.mkDrF1(v,A);}else P.mkDrF(V[k],A);}else P.mkDrC(V[k],A,t);}
 return Number(process.hrtime.bigint()-t0)/1e6/4;}
const R={};for(let r=0;r<11;r++)for(const c of cases)(R[c]=R[c]||[]).push(run(c));
const md=a=>a.slice(2).sort((x,y)=>x-y)[(a.length-2)>>1];console.log(cases.map(c=>c+' '+md(R[c]).toFixed(2)).join(' | '));
