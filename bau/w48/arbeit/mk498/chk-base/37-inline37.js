





'use strict';







const DXN=(()=>{
const LEVEL_LUT=[0,5,9,13,17,20,23,25,27,29,31,33,35,37,39,41,42,43,45,46];
const VEL_TAB=[0,70,86,97,106,114,121,126,132,138,142,148,152,156,160,163,166,170,173,174,178,181,184,186,189,190,194,196,198,200,202,205,206,209,211,214,216,218,220,222,224,225,227,229,230,232,233,235,237,238,240,241,242,243,244,246,246,248,249,250,251,252,253,254];
const EXP_SCALE=[0,1,2,3,4,5,6,7,8,9,11,14,16,19,23,27,33,39,47,56,66,80,94,110,126,142,158,174,190,206,222,238,250];
const DX_ALGS=['13|12 34 45 56|66','13|12 34 45 56|22','14|12 23 45 56|66','14|12 23 45 56|64','135|12 34 56|66','135|12 34 56|65',
'13|12 34 35 56|66','13|12 34 35 56|44','13|12 34 35 56|22','14|12 23 45 46|33','14|12 23 45 46|66','13|12 34 35 36|22',
'13|12 34 35 36|66','13|12 34 45 46|66','13|12 34 45 46|22','1|12 13 15 34 56|66','1|12 13 15 34 56|22','1|12 13 14 45 56|33',
'145|12 23 46 56|66','124|13 23 45 46|33','1245|13 23 46 56|33','1345|12 36 46 56|66','1245|23 46 56|66','12345|36 46 56|66',
'12345|46 56|66','124|23 45 46|66','124|23 45 46|33','136|12 34 45|55','1235|34 56|66','1236|34 45|55','12345|56|66','123456||66'];
const ALGS=DX_ALGS.map(s=>{const[c,m,f]=s.split('|');const car=[0,0,0,0,0,0],mods=[[],[],[],[],[],[]];
for(const ch of c)car[+ch-1]=1;for(const p of m.split(' ').filter(Boolean))mods[+p[0]-1].push(+p[1]-1);
return{car,mods,fbDst:+f[0]-1,fbSrc:+f[1]-1,nCar:c.length};});
const scaleOL=l=>(l>=20?28+l:LEVEL_LUT[Math.max(0,l|0)]);
const scaleVel=(v,s)=>((s*(VEL_TAB[v>>1]-239)+7)>>3)<<4;
const scaleRate=(n,s)=>(s*Math.min(31,Math.max(0,((n/3)|0)-7)))>>3;
const scaleCurve=(g,d,c)=>{const s=(c===0||c===3)?(g*d*329)>>12:(EXP_SCALE[Math.min(g,32)]*d*329)>>15;return c<2?-s:s;};
const scaleLevel=(n,ks)=>{if(!ks)return 0;const o=n-ks.bp-17;return o>=0?scaleCurve(((o+1)/3)|0,ks.rd,ks.rc):scaleCurve((-(o-1)/3)|0,ks.ld,ks.lc);};
const LVL_PER_SEC=q=>(4+(q&3))*Math.pow(2,(q>>2)-8)*(44100/64);
const amp=l=>Math.pow(2,l/256-14);
const PEG_RATE=[1,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,14,14,15,16,16,17,18,18,19,20,21,22,23,24,25,26,27,28,30,31,33,34,36,37,38,39,41,42,44,46,47,49,51,53,54,56,58,60,62,64,66,68,70,72,74,76,79,82,85,88,91,94,98,102,106,110,115,120,125,130,135,141,147,153,159,165,171,178,185,193,202,211,232,243,254,255];
const PEG_TAB=[-128,-116,-104,-95,-85,-76,-68,-61,-56,-52,-49,-46,-43,-41,-39,-37,-35,-33,-32,-31,-30,-29,-28,-27,-26,-25,-24,-23,-22,-21,-20,-19,-18,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,38,40,43,46,49,53,58,65,73,82,92,103,115,127];


function besselJ(n,x){let s=0;const M=96;for(let i=0;i<M;i++){const t=(i+.5)*Math.PI/M;s+=Math.cos(n*t-x*Math.sin(t));}return s/M;}




const FB_N=1024,FB_S=new Float64Array(FB_N),FB_C=new Float64Array(FB_N);
for(let i=0;i<FB_N;i++){FB_S[i]=Math.sin(2*Math.PI*i/FB_N);FB_C[i]=Math.cos(2*Math.PI*i/FB_N);}
function fbHarmonics(beta,H){
const N=FB_N,b=new Float64Array(2*H+2);let y0=0,y1=0;const per=new Float64Array(N);
for(let p=0;p<8;p++)for(let i=0;i<N;i++){const y=Math.sin(2*Math.PI*i/N+beta*(y0+y1)/2);y0=y1;y1=y;if(p===7)per[i]=y;}
for(let n=1;n<=H;n++){let a=0,c=0,k=0;for(let i=0;i<N;i++){a+=per[i]*FB_S[k];c+=per[i]*FB_C[k];k+=n;if(k>=N)k-=N;}b[n]=2*a/N;b[n+H+1]=2*c/N;}
return b;
}
const WAVES=new Map();

function opWave(ctx,beta,form){
const key=form+Math.round(beta*16);if(WAVES.has(key))return WAVES.get(key);
const H=48,re=new Float32Array(H+1),im=new Float32Array(H+1);
if(beta<=1e-3){if(form==='mod')re[1]=1;else im[1]=1;}
else{const h=fbHarmonics(Math.round(beta*16)/16,H);
for(let n=1;n<=H;n++){const sn=h[n],cs=h[n+H+1];
if(form==='mod'){re[n]=n*sn;im[n]=-n*cs;}else{im[n]=sn;re[n]=cs;}}}
const w=ctx.createPeriodicWave(re,im,{disableNormalization:true});WAVES.set(key,w);return w;
}




const EG_STATICS=[1764000,1764000,1411200,1411200,1190700,1014300,992250,882000,705600,705600,584325,507150,502740,441000,418950,352800,308700,286650,253575,220500,220500,176400,145530,145530,125685,110250,110250,88200,88200,74970,61740,61740,55125,48510,44100,37485,31311,30870,27562,27562,22050,18522,17640,15435,14112,13230,11025,9261,9261,7717,6615,6615,5512,5512,4410,3969,3969,3439,2866,2690,2249,1984,1896,1808,1411,1367,1234,1146,926,837,837,705,573,573,529,441,441];
const holdSec=(rr,att0)=>{rr=Math.min(99,Math.max(0,rr));let n=rr<77?EG_STATICS[rr]:20*(99-rr);if(rr<77&&att0)n=Math.floor(n/20);return n/44100;};
function envPlan(op,outLvl,rsd,t0,fromLvl,stages,bf){
const ev=[];let t=t0,l=fromLvl;
for(const ix of stages){
const tgt=Math.max(16,((scaleOL(op.l[ix])>>1)<<6)+outLvl-4256);
const f=bf&&(ix===1||ix===2)?bf:1;
let R=LVL_PER_SEC(Math.min(63,((op.r[ix]*41)>>6)+rsd));
const att0=ix===0&&op.l[0]===0;
if(tgt===l||att0){const h=holdSec(op.r[ix]+rsd,att0)/f;ev.push({t,kind:'hold',a:l,b:l,dur:h});t+=h;continue;}
if(f!==1){const q=R*f;R=f>1&&l-tgt>=510?Math.min(q,Math.max(R,LVL_PER_SEC(Math.min(63,((82*41)>>6)+rsd)))):q;}
if(tgt>l){
if(l<1716)l=1716;
let x=l;while(x<tgt){const band=Math.floor(x/256),nx=Math.min(tgt,(band+1)*256),dt=Math.max((nx-x)/(Math.max(1,16-band)*R),.0002);
ev.push({t,kind:'rise',a:x,b:nx,dur:dt});t+=dt;x=nx;}
}else if(tgt<l){const dt=(l-tgt)/R;ev.push({t,kind:'fall',a:l,b:tgt,dur:dt});t+=dt;}
l=tgt;
}
return{ev,end:t,last:l};
}
function levelAt(plan,t,l0){
let l=l0;
for(const e of plan.ev){if(t<e.t)return l;if(t>=e.t+e.dur){l=e.b;continue;}
const x=(t-e.t)/e.dur;
if(e.kind==='hold')return e.a;
if(e.kind==='fall')return e.a+(e.b-e.a)*x;
if(e.kind==='lin'){const A=amp(e.a),B=amp(e.b);return 256*(Math.log2(A+(B-A)*x)+14);}
const A=amp(e.a),B=amp(e.b),v=A+(B-A)*(1-Math.exp(-x/3))/(1-Math.exp(-1/3));return 256*(Math.log2(v)+14);}
return l;
}
function schedule(p,plan,scale){
const ev=plan.ev;
for(let n=0;n<ev.length;n++){
const e=ev[n],A=amp(e.a)*scale,B=amp(e.b)*scale,te=e.t+e.dur;


const endV=!(ev[n+1]&&ev[n+1].t<=te+1e-9);
p.setValueAtTime(A,e.t);
if(e.kind==='hold'){if(endV)p.setValueAtTime(A,te);continue;}
if(e.kind==='lin'){p.linearRampToValueAtTime(B,te);continue;}
if(e.kind==='fall'){p.setTargetAtTime(0,e.t,e.dur/Math.log(A/B));}
else{p.setTargetAtTime(A+(B-A)/(1-Math.exp(-1/3)),e.t,e.dur*3);}
if(endV)p.setValueAtTime(B,te);
}
}



const PT_R={ton:2,q5:7,1:12,2:24,4:48,8:96,dx:48};
function ptc(e,pit,pr){
if(!e||e.f!=='pt'||!Array.isArray(e.y)||!Array.isArray(e.t)||e.y.length<2)return null;
const k=Math.min(5,e.y.length-1),R=PT_R[pr]||12,v=[],tm=[0];
for(let i=0;i<=k;i++){const y=Math.max(0,Math.min(99,Math.round(+e.y[i]||0)));v.push(pit?(y>=50?(y-50)/49:(y-50)/50)*R:y);}
for(let i=1;i<=k;i++){const t=+e.t[i-1];tm.push(t>=.5?Math.min(20000,t):.5);}
const ix=x=>(x>=0&&x<=k?x|0:-1),free=e.run==='free';
let sus=free?-1:ix(e.sus),la=ix(e.la),lb=ix(e.lb);if(!(la>=0&&lb>la))la=lb=-1;
const pre=la>=0&&sus>=0&&la<sus?1:0;
let r=null;if(!pit&&Array.isArray(e.dxr)&&e.dxr.length===k){r=[-1];for(let i=1;i<=k;i++){const x=Math.round(+e.dxr[i-1]);r.push(x>=0&&x<=99?x:-1);}}
return{k,v,tm,sus,la,lb,adj:la>=0&&lb===la+1?1:0,skip:sus>=0&&e.skip?1:0,lin:e.crv==='lin'?1:0,free,pre,span:pre&&lb>sus?1:0,pit:pit?1:0,r};
}
const riseG=(a,b)=>{let t=0,x=a;while(x<b){const bd=Math.floor(x/256),nx=Math.min(b,(bd+1)*256);t+=(nx-x)/Math.max(1,16-bd);x=nx;}return t;};

const ptDist=(E,a,b)=>(E.pit||E.lin||b<=a?Math.abs(a-b):riseG(b>1716&&a<1716?1716:a,b));
const ptRelScale=(E,aN,cur,b)=>{const d=ptDist(E,cur,b);if(!(d>0))return 1;const dn=ptDist(E,aN,b);return d/(dn>1e-9?dn:E.pit?12:256);};





function qRc(q){if(q<=0)return LVL_PER_SEC(0)*Math.pow(2,q/4);if(q>=63)return LVL_PER_SEC(63)*Math.pow(2,(q-63)/4);const n=Math.floor(q),a=LVL_PER_SEC(n);return a*Math.pow(LVL_PER_SEC(n+1)/a,q-n);}
function qInv(R){const r0=LVL_PER_SEC(0),r63=LVL_PER_SEC(63);if(R<=r0)return 4*Math.log2(R/r0);if(R>=r63)return 63+4*Math.log2(R/r63);
let n=0;while(n<62&&LVL_PER_SEC(n+1)<=R)n++;const a=LVL_PER_SEC(n);return n+Math.log(R/a)/Math.log(LVL_PER_SEC(n+1)/a);}
const hN=rr=>(rr<77?EG_STATICS[rr]:Math.max(1,20*(99-rr)));
function hC(x){x=Math.max(0,Math.min(99,x));const n=Math.min(98,Math.floor(x)),a=hN(n),b=hN(n+1);return a===b?a:a*Math.pow(b/a,x-n);}
function hInv(N){if(N>=hN(0))return 0;let n=0;while(n<98&&hN(n+1)>=N)n++;const a=hN(n),b=hN(n+1);return a===b||N<=b?n+1:n+Math.log(N/a)/Math.log(b/a);}
function ptDxF(E,j,car,rsd,ofs0,atk,dec,rel,bite,ofs){
if(E.pit)return 1;
const relSeg=E.sus>=0&&j>E.sus,off=Math.round(j===1?atk:relSeg?-rel:car?-dec:0),bt=!car&&j>1&&!relSeg?bite:0;
const rs=E.r?E.r[j]:-1;
if(!rsd&&!off&&!bt&&!(rs>=0&&ofs!=null&&ofs!==ofs0))return 1;
const tg=(y,o)=>Math.max(16,((scaleOL(y|0)>>1)<<6)+o),a=tg(E.v[j-1],ofs0),b=tg(E.v[j],ofs0),sec=E.tm[j]/1000,bf=bt?Math.pow(2,bt/10):1;
if(a===b&&j!==E.sus+1){const x=rs>=0&&Math.abs(Math.log(hN(rs)/(sec*44100)))<.02?rs:hInv(sec*44100),xr=Math.abs(x-Math.round(x))<.02?Math.round(x):x;return hC(Math.max(0,Math.min(99,xr+off))+rsd)/hC(xr)/bf;}
const d=a===b?256:ptDist(E,a,b);if(!(d>0)||!(sec>0))return 1;
const R0=d/sec;let R1,rr=-1;
if(rs>=0&&Math.abs(Math.log(Math.max(d/LVL_PER_SEC((rs*41)>>6),.0005)/sec))<.02)rr=rs;
else{const q0=qInv(R0),qi=Math.round(q0);
if(Math.abs(q0-qi)<.02&&qi>=0&&qi<=63){rr=Math.ceil(qi*64/41);if(((rr*41)>>6)!==qi)rr=Math.round(qi*64/41);}
else R1=q0>=63?qRc(q0+Math.min(0,off*41/64)):qRc(Math.min(63,q0+off*41/64+rsd));}
if(rr>=0)R1=LVL_PER_SEC(Math.min(63,((Math.max(0,Math.min(99,rr+off))*41)>>6)+rsd));

const dc=rr>=0&&rr===rs&&ofs!=null&&ofs!==ofs0&&a!==b?ptDist(E,tg(E.v[j-1],ofs),tg(E.v[j],ofs))/d:1;
if(bt){let q=R1*bf;if(bf>1&&b<a&&a-b>=510)q=Math.min(q,Math.max(R1,LVL_PER_SEC(Math.min(63,((82*41)>>6)+rsd))));R1=q;}
return R0/R1*dc;
}

function ptPlan(E,ofs,t0,cur,j,gate,tfOf,firstDur){
const ev=[],tg=jj=>(E.pit?E.v[jj]:Math.max(16,((scaleOL(E.v[jj]|0)>>1)<<6)+ofs));
let t=t0,guard=0,hold=false,ret=0;
while((j>=1||ret||(E.adj&&j===E.la))&&j<=E.k&&guard++<400&&t-t0<12.5){
const b=tg(j),jt=ret?E.lb:j;let a=cur;
if(!E.pit&&!E.lin&&b>1716&&a<1716)a=1716;
const dur=Math.max(1e-5,firstDur!=null?firstDur:E.tm[jt]*tfOf(jt)/1000);firstDur=null;ret=0;
if(E.pit)ev.push({t,kind:E.lin?'plin':'pexp',a,b,dur,j});
else if(a===b)ev.push({t,kind:'hold',a,b,dur,j});
else if(E.lin)ev.push({t,kind:'lin',a,b,dur,j});
else if(b<a)ev.push({t,kind:'fall',a,b,dur,j});
else{const G=riseG(a,b);let x=a,tt=t;while(x<b){const bd=Math.floor(x/256),nx=Math.min(b,(bd+1)*256),dt=(nx-x)/Math.max(1,16-bd)/G*dur;ev.push({t:tt,kind:'rise',a:x,b:nx,dur:Math.max(dt,1e-6),j});tt+=dt;x=nx;}}
t+=dur;cur=b;
if(E.la>=0&&j===E.lb&&(E.free||!E.pre||gate)){if(E.adj){j=E.la;ret=1;}else j=E.la+1;continue;}
if(j===E.sus&&gate&&!E.span){hold=true;break;}
if(j>=E.k)break;
j++;
}
return{ev,end:t,last:cur,hold};
}


function ptRelPlan(E,plan,t,l,ofs,tfOf){
if(E.free)return null;
const i=plan.ev.findIndex(x=>t>=x.t&&t<x.t+x.dur);
if(i<0){if(plan.hold&&E.sus<E.k)return ptPlan(E,ofs,t,l,E.sus+1,false,tfOf);return{ev:[],end:t,last:l,hold:false};}
const j=plan.ev[i].j;
if(E.skip&&E.sus>=0&&j<=E.sus){
if(E.sus>=E.k)return{ev:[],end:t,last:l,hold:false};
const tg=jj=>(E.pit?E.v[jj]:Math.max(16,((scaleOL(E.v[jj]|0)>>1)<<6)+ofs)),j1=E.sus+1;
return ptPlan(E,ofs,t,l,j1,false,tfOf,Math.max(1e-5,E.tm[j1]*tfOf(j1)/1000*ptRelScale(E,tg(E.sus),l,tg(j1))));
}
let n=i;while(n+1<plan.ev.length&&plan.ev[n+1].j===j&&plan.ev[n+1].kind==='rise'&&plan.ev[n].kind==='rise')n++;
return ptPlan(E,ofs,t,l,j,false,tfOf,plan.ev[n].t+plan.ev[n].dur-t);
}
const pitVal=(e,x)=>(e.kind==='plin'?12*Math.log2(Math.pow(2,e.a/12)+(Math.pow(2,e.b/12)-Math.pow(2,e.a/12))*x):e.a+(e.b-e.a)*x);
function pitAt(plan,t,v0){let v=v0;for(const e of plan.ev){if(t<e.t)return v;if(t>=e.t+e.dur){v=e.b;continue;}return pitVal(e,(t-e.t)/e.dur);}return v;}
function schedPit(p,plan,f){
const hz=ht=>f*(Math.pow(2,ht/12)-1);
for(const e of plan.ev){const N=Math.max(1,Math.min(24,Math.ceil(e.dur/.01)));p.setValueAtTime(hz(e.a),e.t);for(let q=1;q<=N;q++)p.linearRampToValueAtTime(hz(pitVal(e,q/N)),e.t+e.dur*q/N);}
}

let COMP_CURVE=null;

function voice(ctx,P,note,vel,t0,dest,cvOut,opt={}){
const alg=ALGS[(P.alg|0)-1]||ALGS[0],hz=440*Math.pow(2,(note-69)/12),lf=Math.log2(hz);
const v127=Math.max(1,Math.min(127,Math.round(vel*127))),outScale=0.5/Math.sqrt(alg.nCar);
const bright=opt.bright?Math.pow(10,opt.bright/20):1;
const ops=[],srcs=[],nodes=[];
const capG=opt.pt&&opt.pt.some(x=>x&&(x.a||x.p))?ctx.createGain():null;
if(capG){capG.connect(dest);nodes.push(capG);}


const PG=P.peg&&P.peg.l&&!P.peg.l.every(x=>x===50)?P.peg:null;
let pegCs=null,pegCur=0,pegT=t0;
const pegRamp=(p,from,ixs,t)=>{let c=from;
for(const ix of ixs){const tgt=PEG_TAB[PG.l[ix]]/32,rate=PEG_RATE[PG.r[ix]]/21.3,dt=Math.abs(tgt-c)/rate;
t+=dt;p.linearRampToValueAtTime(tgt*1200,t);c=tgt;}
return t;};
if(PG&&ctx.createConstantSource){
pegCs=ctx.createConstantSource();pegCs.offset.value=0;pegCur=PEG_TAB[PG.l[3]]/32;pegCs.offset.setValueAtTime(pegCur*1200,t0);
pegT=pegRamp(pegCs.offset,pegCur,[0,1,2],t0);srcs.push(pegCs);nodes.push(pegCs);
}








const PM=!!ctx.createIIRFilter&&!opt.legacyFM,K=ctx.sampleRate/(2*Math.PI);
let comp=null;
const usesComp=PM&&(cvOut||pegCs)&&alg.mods.some((ms,k)=>ms.length&&P.ops[k]&&!P.ops[k].fixed);
if(usesComp){
const CR=12000,sum=ctx.createGain(),ws=ctx.createWaveShaper();
if(!COMP_CURVE){const N=4097;COMP_CURVE=new Float32Array(N);for(let i=0;i<N;i++)COMP_CURVE[i]=Math.pow(2,-((i/(N-1))*2-1)*CR/1200)-1;}
sum.gain.value=1/CR;ws.curve=COMP_CURVE;ws.oversample='none';sum.connect(ws);
if(cvOut)cvOut.connect(sum);if(pegCs)pegCs.connect(sum);
comp=ws;nodes.push(sum,ws);
}
for(let k=0;k<6;k++){
const op=P.ops[k];if(op.on===0||!(op.ol>0)){ops.push(null);continue;}
const outLvl=Math.max(0,(Math.min(127,scaleOL(op.ol)+scaleLevel(note,op.ks))<<5)+scaleVel(v127,op.vs|0));
const rsd=scaleRate(note,op.rs|0);
let f;
if(op.fixed)f=Math.pow(10,(op.coarse&3)+op.fine/100);
else f=hz*(op.coarse||.5)*(1+(op.fine||0)/100)*Math.pow(2,(op.det||0)*0.0209*Math.exp(-0.396*lf)/7*lf);
if(f>ctx.sampleRate*.45){ops.push(null);continue;}
const o=ctx.createOscillator();o.frequency.value=f;
let beta=0;
const bf=!alg.car[k]&&opt.bite?Math.pow(2,opt.bite/10):0;

const PT=opt.pt&&opt.pt[k],Ea=PT&&PT.a,Ep=PT&&PT.p,M_=opt.mac||{};
const tfOf=j=>ptDxF(Ea,j,alg.car[k],rsd,(scaleOL(op.ol)<<5)-4256,+M_.atk||0,+M_.dec||0,+M_.rel||0,+opt.bite||0,outLvl-4256);
const plan=Ea?ptPlan(Ea,outLvl-4256,t0,Math.max(16,((scaleOL(Ea.v[0]|0)>>1)<<6)+outLvl-4256),1,true,tfOf):envPlan(op,outLvl,rsd,t0,0,[0,1,2],bf);
if(k===alg.fbDst&&P.fb>0){
beta=Math.min(2*Math.PI*amp(levelAt(plan,t0+(opt.fbAt??.3),0))*Math.pow(2,P.fb-8),3.2);
}
const form=alg.car[k]||PM?'car':(opt.sineMod?'car':'mod');
if(beta>0||form==='mod')o.setPeriodicWave(opWave(ctx,beta,form));
const g=ctx.createGain();g.gain.value=0;





let o2=null,eg=null;const xo=[],aux=[];
if(PM&&beta>0&&!opt.staticFb){
let lp=0;for(const e of plan.ev)lp=Math.max(lp,e.a,e.b);
const aB=amp(levelAt(plan,t0+(opt.fbAt??.3),0)),aP=amp(lp),bpa=beta/aB,as=[aB];
for(let m=2;m<=4&&aB*m<=aP*1.1&&bpa*aB*m/2<3.2;m*=2)as.push(aB*m);
if(as.length>1){
const FBP=opt.fbP??2;
const cs=ctx.createConstantSource(),N=1025,gB=ctx.createGain(),neg=ctx.createGain();
eg=ctx.createGain();eg.gain.value=0;cs.offset.value=1;cs.connect(eg);schedule(eg.gain,plan,.5);
gB.gain.value=1;neg.gain.value=-1;neg.connect(gB.gain);o.connect(gB);gB.connect(g);
srcs.push(cs);aux.push(cs);nodes.push(cs,eg,gB,neg);
for(let i=1;i<as.length;i++){
const lo=as[i-1],hi=as[i+1],cur=new Float32Array(N),ws=ctx.createWaveShaper(),gi=ctx.createGain(),oi=ctx.createOscillator();
for(let j=0;j<N;j++){const x=Math.max(0,(j/(N-1))*2-1)*2;
cur[j]=x<=lo?0:x<=as[i]?Math.pow((x-lo)/(as[i]-lo),FBP):hi==null?1:x>=hi?0:1-Math.pow((x-as[i])/(hi-as[i]),FBP);}
ws.curve=cur;ws.oversample='none';eg.connect(ws);gi.gain.value=0;ws.connect(gi.gain);ws.connect(neg);
oi.frequency.value=f;oi.setPeriodicWave(opWave(ctx,Math.min(bpa*as[i],3.2),'car'));oi.connect(gi);gi.connect(g);
xo.push(oi);srcs.push(oi);nodes.push(ws,gi,oi);
}
o2=xo[0];
}
}
if(!o2)o.connect(g);
for(const x of[o,...xo]){if(!op.fixed&&cvOut)cvOut.connect(x.detune);if(!op.fixed&&pegCs)pegCs.connect(x.detune);}


const mid=!PM&&!alg.car[k]&&alg.mods[k].length>0&&!opt.noMul;
const scale=alg.car[k]?outScale:(mid||PM?2*Math.PI:2*Math.PI*f)*bright;
schedule(g.gain,plan,scale);
const X={o,xo,aux,eg,g,op,outLvl,rsd,plan,scale,f,out:g,mul:null,Ea,tfOf,pp:null};
if(Ep&&ctx.createConstantSource){
const cs=ctx.createConstantSource();cs.offset.value=0;const pp=ptPlan(Ep,0,t0,Ep.v[0],1,true,()=>1);
schedPit(cs.offset,pp,f);for(const x of[o,...xo])cs.connect(x.frequency);srcs.push(cs);nodes.push(cs);X.pp={cs,plan:pp,E:Ep,f,v0:Ep.v[0]};
}
if(mid){X.mul=ctx.createGain();X.mul.gain.value=f;g.connect(X.mul);X.out=X.mul;nodes.push(X.mul);}
ops.push(X);srcs.push(o);nodes.push(o,g);
}
for(let k=0;k<6;k++){const X=ops[k];if(!X)continue;
if(alg.car[k])X.g.connect(capG||dest);
if(PM){
const ms=alg.mods[k].filter(m=>ops[m]);if(!ms.length)continue;
const d=ctx.createIIRFilter([K,-K],[1]);nodes.push(d);
for(const m of ms)ops[m].out.connect(d);
let to=d;
if(comp&&!X.op.fixed){const fin=ctx.createGain();fin.gain.value=1;comp.connect(fin.gain);d.connect(fin);to=fin;nodes.push(fin);}
to.connect(X.o.frequency);for(const x of X.xo)to.connect(x.frequency);
continue;
}
for(const m of alg.mods[k])if(ops[m]){ops[m].out.connect(X.o.frequency);if(X.mul)ops[m].out.connect(X.mul.gain);}}











if(PM&&!opt.noAlign){
const dep=[0,0,0,0,0,0];
for(let pass=0;pass<6;pass++)for(let k=0;k<6;k++)if(ops[k])for(const m of alg.mods[k])if(ops[m])dep[m]=Math.max(dep[m],dep[k]+1);
const sr=ctx.sampleRate,B=Math.floor(Math.ceil(t0*sr-1e-6)/128)*128-128,maxD=Math.max(...dep);
const at=d=>Math.max(0,(B+(opt.noLead?0:maxD-d)-1e-3)/sr),done=new Set();
if(pegCs){pegCs.start(at(maxD));done.add(pegCs);}
for(let k=0;k<6;k++){const X=ops[k];if(!X)continue;for(const x of[X.o,...X.xo,...X.aux]){x.start(at(dep[k]));done.add(x);}}
for(const x of srcs)if(!done.has(x))x.start(at(maxD));
}else for(const s of srcs)s.start(t0);
let end=Infinity;
return{srcs,nodes,
release(t){
end=t;
if(pegCs){
const p=pegCs.offset;let cur=PEG_TAB[PG.l[3]]/32,tt=t0;
for(const ix of[0,1,2]){const tgt=PEG_TAB[PG.l[ix]]/32,dt=Math.abs(tgt-cur)/(PEG_RATE[PG.r[ix]]/21.3);
if(t<tt+dt){cur=cur+(tgt-cur)*(dt>0?(t-tt)/dt:1);tt=t;break;}tt+=dt;cur=tgt;}
p.cancelScheduledValues(t);p.setValueAtTime(cur*1200,t);pegRamp(p,cur,[3],t);
}
for(const X of ops){if(!X)continue;
if(X.pp){const P_=X.pp,cur=pitAt(P_.plan,t,P_.v0),rp=ptRelPlan(P_.E,P_.plan,t,cur,0,()=>1);
if(rp){const q=P_.cs.offset;q.cancelScheduledValues(t);q.linearRampToValueAtTime(P_.f*(Math.pow(2,cur/12)-1),t);schedPit(q,rp,P_.f);end=Math.max(end,rp.end);}}
const l=levelAt(X.plan,t,0),p=X.g.gain;
if(X.Ea){
const run=X.plan.ev.find(e=>t>=e.t&&t<e.t+e.dur),rp=ptRelPlan(X.Ea,X.plan,t,l,X.outLvl-4256,X.tfOf);
if(!rp)continue;
p.cancelScheduledValues(t);if(run&&run.kind==='lin')p.linearRampToValueAtTime(amp(l)*X.scale,t);else p.setValueAtTime(amp(l)*X.scale,t);
schedule(p,rp,X.scale);X.rel=rp;
if(X.eg){const q=X.eg.gain;q.cancelScheduledValues(t);q.setValueAtTime(amp(l)*.5,t);schedule(q,rp,.5);}
if(alg.car[ops.indexOf(X)])end=Math.max(end,rp.ev.length?rp.end:t);
continue;
}
p.cancelScheduledValues(t);p.setValueAtTime(amp(l)*X.scale,t);
const rp=envPlan(X.op,X.outLvl,X.rsd,t,l,[3]);schedule(p,rp,X.scale);X.rel=rp;
if(X.eg){const q=X.eg.gain;q.cancelScheduledValues(t);q.setValueAtTime(amp(l)*.5,t);schedule(q,rp,.5);}
if(alg.car[ops.indexOf(X)])end=Math.max(end,rp.end);}

if(capG&&end>t+11.98){end=t+12;const q=capG.gain;q.setValueAtTime(1,end-.02);q.linearRampToValueAtTime(0,end);}
for(const s of srcs)s.stop(end+.05);
return end;
}};
}


function releaseTime(P,note,vel,pt){
const alg=ALGS[(P.alg|0)-1]||ALGS[0],v127=Math.max(1,Math.min(127,Math.round(vel*127)));let T=.01;
for(let k=0;k<6;k++){const op=P.ops[k];if(!alg.car[k]||op.on===0||!(op.ol>0))continue;
const E=pt&&pt[k]&&pt[k].a;
if(E){if(E.free||(E.la>=0&&(E.sus<0||E.la>=E.sus)))T=12;else{let s_=0;for(let j=E.sus>=0?E.sus+1:1;j<=E.k;j++)s_+=E.tm[j]/1000;T=Math.max(T,s_*Math.pow(2,-scaleRate(note,op.rs|0)/4)*2+.02);}continue;}
const outLvl=Math.max(0,(Math.min(127,scaleOL(op.ol)+scaleLevel(note,op.ks))<<5)+scaleVel(v127,op.vs|0));
const top=Math.max(...[0,1,2].map(i=>Math.max(16,((scaleOL(op.l[i])>>1)<<6)+outLvl-4256)));
const l4=Math.max(16,((scaleOL(op.l[3])>>1)<<6)+outLvl-4256),R=LVL_PER_SEC(Math.min(63,((op.r[3]*41)>>6)+scaleRate(note,op.rs|0)));
T=Math.max(T,(top-Math.max(l4,top-2550))/R);}
return Math.min(T,12);
}
return{voice,releaseTime,opWave,fbHarmonics,ALGS,DX_ALGS,besselJ,envPlan,levelAt,holdSec,PEG_RATE,PEG_TAB,ptc,ptPlan,ptDxF};
})();


const FMH=(()=>{
const OP=(coarse,ol,r,l,x={})=>Object.assign({on:1,fixed:0,coarse,fine:0,det:0,ol,r,l,vs:0,rs:0},x);
const LEVEL_LUT=[0,5,9,13,17,20,23,25,27,29,31,33,35,37,39,41,42,43,45,46];
const scaleOL=l=>(l>=20?28+l:LEVEL_LUT[Math.max(0,l|0)]);
const LVL_PER_SEC=q=>(4+(q&3))*Math.pow(2,(q>>2)-8)*(44100/64);
const lvlOf=(L,ol)=>Math.max(16,((scaleOL(L)>>1)<<6)+(scaleOL(ol)<<5)-4256);
const scaleRate=(n,s)=>(s*Math.min(31,Math.max(0,((n/3)|0)-7)))>>3;
const qOf=(r,rsd)=>Math.min(63,((r*41)>>6)+rsd);
function segTime(r,from,to,rsd=0,rf=1){
const R=LVL_PER_SEC(qOf(r,rsd))*rf;
if(to<from)return(from-to)/R;
let t=0,x=Math.max(from,1716);while(x<to){const b=Math.floor(x/256),nx=Math.min(to,(b+1)*256);t+=(nx-x)/(Math.max(1,16-b)*R);x=nx;}return t;
}

const STATICS=[1764000,1764000,1411200,1411200,1190700,1014300,992250,882000,705600,705600,584325,507150,502740,441000,418950,352800,308700,286650,253575,220500,220500,176400,145530,145530,125685,110250,110250,88200,88200,74970,61740,61740,55125,48510,44100,37485,31311,30870,27562,27562,22050,18522,17640,15435,14112,13230,11025,9261,9261,7717,6615,6615,5512,5512,4410,3969,3969,3439,2866,2690,2249,1984,1896,1808,1411,1367,1234,1146,926,837,837,705,573,573,529,441,441];
const holdSec=(rr,att0)=>{rr=Math.min(99,Math.max(0,rr));let n=rr<77?STATICS[rr]:20*(99-rr);if(rr<77&&att0)n=Math.floor(n/20);return n/44100;};

const clampR=x=>Math.max(0,Math.min(99,Math.round(x)));
function effR(r,ix,m){if(!m)return r;const off=ix===0?+m.atk||0:ix===3?-(+m.rel||0):m.car?-(+m.dec||0):0;return clampR(r+Math.round(off));}

function stageFrom(op,stage){
const lv=op.l.map(L=>lvlOf(L,op.ol));
return stage===0?0:stage===1?(op.l[0]===0?0:lv[0]):stage===2?lv[1]:Math.max(lv[1],lv[2]);
}


function stageTime(op,stage,r,note=60,m){
const rsd=scaleRate(note,op.rs|0),from=stageFrom(op,stage),to=lvlOf(op.l[stage],op.ol),re=effR(r,stage,m);
const bf=m&&!m.car&&m.bite&&(stage===1||stage===2)?Math.pow(2,m.bite/10):1,att0=stage===0&&op.l[0]===0;
if(to===from||att0)return holdSec(re+rsd,att0)/bf;
let rf=bf;
if(bf>1&&from-to>=510){const R=LVL_PER_SEC(qOf(re,rsd));rf=Math.min(R*bf,Math.max(R,LVL_PER_SEC(qOf(82,rsd))))/R;}
return segTime(re,from,to,rsd,rf);
}

function envTimes(op,note=60,m){return[0,1,2,3].map(i=>stageTime(op,i,op.r[i],note,m));}


function limitR(op,stage,car,note=60,m){
const rsd=scaleRate(note,op.rs|0),from=stageFrom(op,stage),to=lvlOf(op.l[stage],op.ol);
let qmax=null;
if(to<from&&from-to>=(car?850:510))qmax=car?59:52;
else if(car&&to>from&&to-from>=850&&!(stage===0||from<1716))qmax=59;
if(qmax==null)return null;
let best=-1;for(let r=0;r<=99;r++)if(qOf(effR(r,stage,m),rsd)<=qmax)best=r;
return Math.max(0,best);
}


function rateForTime(op,stage,sec,note=60,o={}){
const lo=o.lo??0,hi=o.hi??99,cur=o.cur??op.r[stage];let best=hi,bd=Infinity;
for(let r=lo;r<=hi;r++){const t=stageTime(op,stage,r,note,o.m),d=Math.abs(Math.log((t+1e-4)/(sec+1e-4)));
if(d<bd-1e-9||(d<=bd+1e-9&&Math.abs(r-cur)<Math.abs(best-cur))){if(d<bd-1e-9)bd=d;best=r;}}
return best;
}

const modIndex=ol=>2*Math.PI*Math.pow(2,(((scaleOL(ol)<<5)+4032-4256)/256)-14);
const olForIndex=I=>{let best=0,bd=Infinity;for(let o=0;o<=99;o++){const d=Math.abs(Math.log(modIndex(o)+1e-6)-Math.log(I+1e-6));if(d<bd){bd=d;best=o;}}return best;};
const ratioOf=op=>op.fixed?Math.pow(10,(op.coarse&3)+op.fine/100):(op.coarse||.5)*(1+op.fine/100);

function fromV1(fm){
const off=OP(1,0,[99,99,99,99],[0,0,0,0]);
const car=OP(1,99,[99,99,99,70],[99,99,99,0]);
const r=fm.ratio,coarse=r<1?0:Math.floor(r),fine=Math.round(((r/(coarse||.5))-1)*100);
const L2=Math.max(0,Math.min(99,Math.round(99+20*Math.log10(Math.max(fm.modSus,1e-3))/0.75)));
const mod=OP(coarse,olForIndex(fm.index),[99,50,99,70],[99,L2,0,0],{fine:Math.min(99,Math.max(0,fine))});
mod.l[2]=mod.l[1];
{
const lv=mod.l.map(L=>lvlOf(L,mod.ol));let best=0,bd=Infinity;
for(let r=0;r<=99;r++){const t=segTime(r,lv[0],lv[1],0),d=Math.abs(Math.log((t+1e-4)/(fm.modDecay+1e-4)));if(d<bd){bd=d;best=r;}}
mod.r[1]=best;}
return{alg:1,fb:0,trans:0,ops:[car,mod,off,Object.assign({},off),Object.assign({},off),Object.assign({},off)]};
}

const outDb=ol=>(ol-99)*.75;
return{envTimes,rateForTime,modIndex,olForIndex,ratioOf,fromV1,segTime,lvlOf,outDb,scaleOL,stageTime,stageFrom,limitR,holdSec,effR,scaleRate,qOf};
})();


function algLayout(alg){
const tg=[[],[],[],[],[],[]];
alg.mods.forEach((ms,k)=>ms.forEach(m=>tg[m].push(k)));
const row=[],col=[];
for(let k=0;k<6;k++)row[k]=alg.car[k]?0:1+Math.max(...tg[k].map(t=>row[t]));
let next=0;
const place=k=>{
const kids=alg.mods[k].filter(m=>Math.min(...tg[m])===k).sort((a,b)=>a-b);
if(!kids.length)return(col[k]=next++);
const cs=kids.map(place);return(col[k]=(cs[0]+cs[cs.length-1])/2);
};
for(let k=0;k<6;k++)if(alg.car[k])place(k);
for(let k=5;k>=0;k--)if(tg[k].length>1)col[k]=tg[k].reduce((s,t)=>s+col[t],0)/tg[k].length;
return{row,col,tg,cols:next,rows:1+Math.max(...row)};
}
function algSvg(alg,o={}){
const L=algLayout(alg),B=o.box||30,GX=o.gx||14,GY=o.gy||16,PAD=10;
const W=L.cols*B+(L.cols-1)*GX+2*PAD+10,H=L.rows*B+(L.rows-1)*GY+2*PAD+14;
const x=k=>PAD+L.col[k]*(B+GX),y=k=>PAD+(L.rows-1-L.row[k])*(B+GY);
let s='';
for(let k=0;k<6;k++)for(const m of alg.mods[k]){
const x1=x(m)+B/2,y1=y(m)+B,x2=x(k)+B/2,y2=y(k),ym=y2-GY/2;
s+=`<path class="w" d="M${x1} ${y1}V${ym}H${x2}V${y2}"/>`;
}
const cars=[0,1,2,3,4,5].filter(k=>alg.car[k]),yb=H-PAD-4;
s+=`<path class="w" d="M${x(cars[0])+B/2} ${yb}H${x(cars[cars.length-1])+B/2}"/>`;
for(const k of cars)s+=`<path class="w" d="M${x(k)+B/2} ${y(k)+B}V${yb}"/>`;
{

const d=alg.fbDst,sc=alg.fbSrc,xr=Math.max(x(d),x(sc))+B+5,z=o.fb===0;
s+=`<path class="fb${z?' fb0':''}" data-fbop="${d+1}" d="M${x(sc)+B} ${y(sc)+B/2}H${xr}V${y(d)-5}H${x(d)+B/2}V${y(d)}"${!z&&o.fbW?` style="stroke-width:${o.fbW}"`:''}/>`;
}
for(let k=0;k<6;k++){
const sel=o.sel===k?' sel':'',off=o.levels&&!(o.levels[k]>0)?' off':'';
s+=`<g class="op${alg.car[k]?' car':''}${sel}${off}" data-op="${k}"><rect x="${x(k)}" y="${y(k)}" width="${B}" height="${B}" rx="${o.rx!=null?o.rx:6}"/>`+
(o.noText?'':`<text x="${x(k)+B/2}" y="${y(k)+B/2+(o.ty!=null?o.ty:5)}">${k+1}</text>`)+`</g>`;
}
return`<svg class="alg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"${o.fit?' preserveAspectRatio="xMidYMid meet"':''}>${s}</svg>`;
}
window.DXN=DXN;window.FMH=FMH;window.algLayout=algLayout;window.algSvg=algSvg;
