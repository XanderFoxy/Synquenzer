// Mikro-Messung: Verzerrer-Funktionen allein, 4 Stimmen x 10 s in 16er-Bloecken; Variante aus Datei (argv[3]) ersetzt mkDrF
const {load}=require('./wkload.cjs');const fs=require('fs'),vm=require('vm');
const W=load(process.argv[2]);const ctx=W.ctx;
const RUN=c=>W.haupt?vm.runInThisContext(c):vm.runInContext(c,ctx);
if(process.argv[3])RUN(fs.readFileSync(process.argv[3],'utf8'));
const P=RUN('MkTim.prototype'),MkVoice=RUN('MkVoice'),mkDKv=RUN('mkDKv'),mkFh=RUN('mkFh'),mkFs=RUN('mkFs'),CR=16;
const amt=+(process.argv[4]||64),typs=(process.argv[5]||'2,3').split(',').map(Number);
const sr=48000,N=480000,src=[];for(let k=0;k<4;k++){const f=[130.8,196,261.6,329.6][k],x=new Float32Array(N);let p=0,q=0;for(let i=0;i<N;i++){p+=f/sr;if(p>=1)p-=1;q+=f/sr*1.5;if(q>=1)q-=1;x[i]=.7*(2*p-1)+.5*(q<.5?1:-1);}src.push(x);}
function run(dty){const V=[];for(let k=0;k<4;k++){const v=new MkVoice(k);const G=dty===3?1+2.8*Math.min(amt,64)/64:1+15*amt/127,Q=1+15*Math.max(0,amt-64)/63,K=mkDKv(dty,amt);v.dgA=v.dgB=G;v.dkA=v.dkB=K;v.dqA=v.dqB=Q;v.dT=dty;v.dc=dty===2?mkFh(v.du):dty===1?mkFs(v.du):mkFh(v.dv);V.push(v);}
 const A=new Float64Array(CR),out=new Float64Array(N);let s=0;const t0=process.hrtime.bigint();
 for(let f=0;f<N;f+=CR)for(let k=0;k<4;k++){const x=src[k];for(let n=0;n<CR;n++)A[n]=x[f+n];if(dty===3)P.mkDrF(V[k],A);else if(dty>0)P.mkDrC(V[k],A,dty);if(k===0)for(let n=0;n<CR;n++)out[f+n]=A[n];}
 return [Number(process.hrtime.bigint()-t0)/1e6/4,out];}
const R={};for(let r=0;r<+(process.env.RUNDEN||9);r++)for(const t of[0,...typs]){const [ms]=run(t);(R[t]=R[t]||[]).push(ms);}
const mn=a=>Math.min(...a),md=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
for(const t of[0,...typs])console.log('typ',t,'ms/10s je Stimme min',mn(R[t].slice(2)).toFixed(1),'med',md(R[t].slice(2)).toFixed(1));
if(R[3]&&R[2]){const q=R[3].slice(2).map((x,i)=>x/R[2].slice(2)[i]);console.log('Falter/hart je Runde med',md(q).toFixed(2),'min',mn(q).toFixed(2));}
if(process.env.OUT){const [,o]=run(3);fs.writeFileSync(process.env.OUT,Buffer.from(new Float64Array(o).buffer));}
