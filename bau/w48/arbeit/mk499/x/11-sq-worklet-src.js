
'use strict';
const CR=16;
const MAXU=7;
const NOSC=3;
const POOL=12;
const SR=sampleRate,ISR=1/SR;
const W_SAW=0,W_PULSE=1,W_TRI=2,W_SINE=3;
const SINE_N=4096,SINE=new Float64Array(SINE_N+2);
for(let i=0;i<SINE_N+2;i++)SINE[i]=Math.sin(2*Math.PI*i/SINE_N);
const UNI=[null,[0],[-.57,.57],[-1,0,.98],[-1,-.18,.18,.98],[-1,-.57,0,.57,.98],
[-1,-.57,-.18,.18,.57,.98],[-1,-.57,-.18,0,.18,.57,.98]];
const FMIX=[[0,0,0,0,1],[0,0,1,0,0],[0,0,4,-8,4],[0,2,-2,0,0],[1,-4,6,-4,1],[1,-2,1,0,0]];
const S_LFO1=1,S_LFO2=2,S_FENV=3,S_MENV=4,S_VEL=5,S_KEY=6,S_MW=7,S_RND=8,S_AENV=9,NSRC=10;
const D_PITCH=1,D_O2PITCH=2,D_CUT=3,D_RES=4,D_DRIVE=5,D_PW=6,D_O1=7,D_O2=8,D_O3=9,
D_NOISE=10,D_AMP=11,D_PAN=12,D_UNIDET=13,D_FENV=14,D_FMBRIGHT=15,D_OP1=16,NDST=22;
const NSLOT=8;
const XF_KEYS=['o1w','o2w','o3w','o1uni','o2uni','o3uni','o2sync','ftype','subW','subOct','lq','mode','eng','fmAmp'];
const XF_D=CR/96;
const EXF_N=Math.round(.04*SR);
const SXF_N=Math.round(.03*SR);
const SX_EMA=Math.exp(-CR/(.003*SR)),SX_MAX=2,SX_M=Math.round(.005*SR/CR),SXM_N=SX_M*CR;
const SIN_N=4096,SIN=new Float32Array(SIN_N+1);
for(let i=0;i<=SIN_N;i++)SIN[i]=Math.sin(2*Math.PI*i/SIN_N);
const LEVEL_LUT=[0,5,9,13,17,20,23,25,27,29,31,33,35,37,39,41,42,43,45,46];
const VEL_TAB=[0,70,86,97,106,114,121,126,132,138,142,148,152,156,160,163,166,170,173,174,178,181,184,186,189,190,194,196,198,200,202,205,206,209,211,214,216,218,220,222,224,225,227,229,230,232,233,235,237,238,240,241,242,243,244,246,246,248,249,250,251,252,253,254];
const EXP_SCALE=[0,1,2,3,4,5,6,7,8,9,11,14,16,19,23,27,33,39,47,56,66,80,94,110,126,142,158,174,190,206,222,238,250];
const DX_ALGS=['13|12 34 45 56|66','13|12 34 45 56|22','14|12 23 45 56|66','14|12 23 45 56|64','135|12 34 56|66','135|12 34 56|65',
'13|12 34 35 56|66','13|12 34 35 56|44','13|12 34 35 56|22','14|12 23 45 46|33','14|12 23 45 46|66','13|12 34 35 36|22',
'13|12 34 35 36|66','13|12 34 45 46|66','13|12 34 45 46|22','1|12 13 15 34 56|66','1|12 13 15 34 56|22','1|12 13 14 45 56|33',
'145|12 23 46 56|66','124|13 23 45 46|33','1245|13 23 46 56|33','1345|12 36 46 56|66','1245|23 46 56|66','12345|36 46 56|66',
'12345|46 56|66','124|23 45 46|66','124|23 45 46|33','136|12 34 45|55','1235|34 56|66','1236|34 45|55','12345|56|66','123456||66'];
const ALGS=DX_ALGS.map(s=>{
const[c,m,f]=s.split('|');
const car=new Uint8Array(6),mods=[[],[],[],[],[],[]];
for(const ch of c)car[+ch-1]=1;
for(const p of m.split(' ').filter(Boolean))mods[+p[0]-1].push(+p[1]-1);
return{car,mods:mods.map(a=>Int8Array.from(a)),fbDst:+f[0]-1,fbSrc:+f[1]-1,nCar:c.length};
});
const scaleOL=l=>(l>=20?28+l:LEVEL_LUT[Math.max(0,l|0)]);
function scaleVel(vel127,sens){return((sens*(VEL_TAB[vel127>>1]-239)+7)>>3)<<4;}
function scaleRate(note,sens){return(sens*Math.min(31,Math.max(0,((note/3)|0)-7)))>>3;}
function scaleCurve(group,depth,curve){
const s=(curve===0||curve===3)?(group*depth*329)>>12:(EXP_SCALE[Math.min(group,32)]*depth*329)>>15;
return curve<2?-s:s;
}
function scaleLevel(note,ks){
if(!ks)return 0;
const off=note-ks.bp-17;
return off>=0?scaleCurve(((off+1)/3)|0,ks.rd,ks.rc):scaleCurve((-(off-1)/3)|0,ks.ld,ks.lc);
}
const FENV_BLK=CR;
const LVL_PER_SEC=q=>(4+(q&3))*Math.pow(2,(q>>2)-8)*(44100/64);
const GAIN_THRESH=1120/16777216;
const EG_STATICS=[1764000,1764000,1411200,1411200,1190700,1014300,992250,882000,705600,705600,584325,507150,502740,441000,418950,352800,308700,286650,253575,220500,220500,176400,145530,145530,125685,110250,110250,88200,88200,74970,61740,61740,55125,48510,44100,37485,31311,30870,27562,27562,22050,18522,17640,15435,14112,13230,11025,9261,9261,7717,6615,6615,5512,5512,4410,3969,3969,3439,2866,2690,2249,1984,1896,1808,1411,1367,1234,1146,926,837,837,705,573,573,529,441,441];
function egHoldSec(rr,att0){rr=Math.min(99,Math.max(0,rr));let n=rr<77?EG_STATICS[rr]:20*(99-rr);if(rr<77&&att0)n=Math.floor(n/20);return n/44100;}
// V0d (A.4b 3): msfa pitch EG tables (pitchenv.cc): rate -> octaves/s = PEG_RATE[r] / 21.3, level -> octaves = PEG_TAB[l] / 32
const PEG_RATE=[1,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,14,14,15,16,16,17,18,18,19,20,21,22,23,24,25,26,27,28,30,31,33,34,36,37,38,39,41,42,44,46,47,49,51,53,54,56,58,60,62,64,66,68,70,72,74,76,79,82,85,88,91,94,98,102,106,110,115,120,125,130,135,141,147,153,159,165,171,178,185,193,202,211,232,243,254,255];
const PEG_TAB=[-128,-116,-104,-95,-85,-76,-68,-61,-56,-52,-49,-46,-43,-41,-39,-37,-35,-33,-32,-31,-30,-29,-28,-27,-26,-25,-24,-23,-22,-21,-20,-19,-18,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,38,40,43,46,49,53,58,65,73,82,92,103,115,127];
const BITE_LIMQ=(82*41)>>6;
const FM_OP0={on:1,fixed:0,coarse:1,fine:0,det:0,ol:0,r:[99,99,99,99],l:[0,0,0,0],vs:0,rs:0};
const FM_INIT={alg:1,fb:0,trans:0,ops:[Object.assign({},FM_OP0,{ol:99,r:[99,99,99,70],l:[99,99,99,0]}),FM_OP0,FM_OP0,FM_OP0,FM_OP0,FM_OP0]};
const FM_GATE_C=Math.exp(-1/(.00025*SR));
const FM_MAXREL=12*SR;
const FM_CAPF=Math.round(.02*SR);
const NY_STEP=CR/(.005*SR);
const WV_N=512,WV_M=WV_N-1,WV_LV=10,WV_FR=1/8388608;
const WV_Q=Math.log2(512/SR);
const WV_SIN=new Float64Array(WV_N);for(let i=0;i<WV_N;i++)WV_SIN[i]=Math.sin(2*Math.PI*i/WV_N);
const WAVES=[];
function waveCoef(w){
const a=new Float64Array(256),b=new Float64Array(256),PI=Math.PI;
for(let n=1;n<256;n++){
const odd=n&1;
if(w===1)b[n]=1/n;
else if(w===2)b[n]=1/(n*n);
else if(w===3)b[n]=odd?((n>>1)&1?-1:1)/(n*n):0;
else if(w===4)b[n]=odd?1/n:0;
else if(w===5){if(n===1)b[n]=.5;else if(!odd)a[n]=-2/(PI*(n*n-1));}
else if(w===6){a[n]=Math.sin(PI*n/2)/(PI*n);b[n]=(1-Math.cos(PI*n/2))/(PI*n);}
else if(w===7)b[n]=n===1?1:n===2? .5:0;
else if(w===8)b[n]=n===1?1:n===3? .5:0;
else if(w===9)b[n]=4*n/PI*(1/(4*n*n-1)-1/(4*n*n-9));
else if(w===10)b[n]=n===1?5/16:n===2?-.25:n===3?1/16:0;
}
if(w===11){let r=0x9E3779B9;for(let n=1;n<256;n++){
r^=r<<13;r^=r>>>17;r^=r<<5;const ph=((r>>>0)/4294967296)*2*PI;a[n]=Math.cos(ph);b[n]=Math.sin(ph);}}
return[a,b];
}
function waveTab(w){
let T=WAVES[w];if(T)return T;
const[a,b]=waveCoef(w);T=[];
for(let L=0;L<9;L++){
const H=Math.min(255,1<<(8-L)),t=new Float32Array(WV_N+1),x=new Float64Array(WV_N);
for(let n=1;n<=H;n++){const an=a[n],bn=b[n];if(!an&&!bn)continue;
for(let i=0,j=0;i<WV_N;i++,j=(j+n)&WV_M)x[i]+=bn*WV_SIN[j]+an*WV_SIN[(j+128)&WV_M];}
T.push(x);
}
let pk=0;for(const v of T[0])pk=Math.max(pk,Math.abs(v));const sc=pk>0?1/pk:1;
T=T.map(x=>{const t=new Float32Array(WV_N+1);for(let i=0;i<WV_N;i++)t[i]=x[i]*sc;t[WV_N]=t[0];return t;});
T.push(T[8]);
return(WAVES[w]=T);
}
for(let w=1;w<12;w++)waveTab(w);
const PMS_T=[0,10,20,33,55,92,153,255];
const LFOFM_HT=new Float64Array(128);for(let i=0;i<128;i++){const x=i*7/127,j=Math.min(6,x|0);LFOFM_HT[i]=12*(PMS_T[j]+(PMS_T[j+1]-PMS_T[j])*(x-j))/255;}
const LFOAM_DB=24/127;
const STEAL_N=Math.round(.005*SR);
const FMX_EDGE_CAP=12;
const OLX_N=Math.max(1,Math.round(.03*SR/CR));
const FRX_N=Math.max(1,Math.round(.01*SR/CR));
const MUTE_STEP=CR/(.03*SR);
const PHM={fix:0,rnd:1,free:2};
function fmxEdges(X){
const E=[];
for(const e of Array.isArray(X.edges)?X.edges:[]){const a=((e&&e.from)|0)-1,b=((e&&e.to)|0)-1;if(a>=0&&a<6&&b>=0&&b<6&&a!==b)E.push([a,b]);}
return E;
}
function fmxSig(P){
const X=P&&P.x;if(!X||!Array.isArray(X.ops)||X.ops.length<6)return'a'+((P&&P.alg)|0);
let s='x'+fmxEdges(X).map(e=>e[0]*6+e[1]).sort((a,b)=>a-b).join(',')+'|';
for(let k=0;k<6;k++){const o=X.ops[k]||{};s+=(o.wave|0)+':'+(o.fbSrc|0)+(o.fixed?':h':'')+' ';}
return s;
}
function envDx(e){
const c=(x,d)=>{x=Math.round(+x);return x>=0&&x<=99?x:d;};
if(e&&e.f==='dx'&&Array.isArray(e.r)&&Array.isArray(e.l))return{r:[0,1,2,3].map(i=>c(e.r[i],99)),l:[0,1,2,3].map(i=>c(e.l[i],i<3?99:0))};
if(e&&e.f==='pt'&&Array.isArray(e.y)&&Array.isArray(e.t)&&e.y.length>=2){
const y=e.y,t=e.t,k=y.length-1,sus=e.sus>=1&&e.sus<=k?e.sus:Math.min(3,k);
const rt=ms=>c(99-7.2*Math.log2(Math.max(3,+ms||3)/3),99),L=[y[1],y[Math.min(2,sus)],y[sus],y[k]];
return{r:[rt(t[0]),rt(t[1]),rt(t[2]),rt(t[k-1])],l:L.map((v,i)=>c(v,i<3?99:0))};
}
return{r:[99,99,99,80],l:[99,99,99,0]};
}
const PR_HT={ton:2,q5:7,1:12,2:24,4:48,8:96,dx:48};
function ptCompile(e,pit,pr){
if(!e||e.f!=='pt'||!Array.isArray(e.y)||!Array.isArray(e.t)||e.y.length<2)return null;
const k=Math.min(5,e.y.length-1),R=PR_HT[pr]||12,v=new Float64Array(k+1),tm=new Float64Array(k+1);
for(let i=0;i<=k;i++){const y=Math.max(0,Math.min(99,Math.round(+e.y[i]||0)));v[i]=pit?(y>=50?(y-50)/49:(y-50)/50)*R:y;}
for(let i=1;i<=k;i++){const t=+e.t[i-1];tm[i]=t>=.5?Math.min(20000,t):.5;}
const ix=x=>(x>=0&&x<=k?x|0:-1),free=e.run==='free';
let sus=free?-1:ix(e.sus),la=ix(e.la),lb=ix(e.lb);if(!(la>=0&&lb>la))la=lb=-1;
const pre=la>=0&&sus>=0&&la<sus?1:0;
let r=null;if(!pit&&Array.isArray(e.dxr)&&e.dxr.length===k){r=new Int8Array(k+1).fill(-1);for(let i=1;i<=k;i++){const x=Math.round(+e.dxr[i-1]);r[i]=x>=0&&x<=99?x:-1;}}
return{k,v,tm,sus,la,lb,adj:la>=0&&lb===la+1?1:0,skip:sus>=0&&e.skip?1:0,lin:e.crv==='lin'?1:0,free,pre,span:pre&&lb>sus?1:0,pit:pit?1:0,r};
}
function riseG(a,b){let t=0,x=a;while(x<b){const bd=Math.floor(x/256),nx=Math.min(b,(bd+1)*256);t+=(nx-x)/Math.max(1,16-bd);x=nx;}return t;}
function riseAt(a,b,tau){let x=a;while(x<b&&tau>0){const bd=Math.floor(x/256),m=Math.max(1,16-bd),nx=Math.min(b,(bd+1)*256),need=(nx-x)/m;if(tau<=need)return x+tau*m;tau-=need;x=nx;}return b;}
function ptDist(E,a,b){if(E.pit||E.lin||b<=a)return Math.abs(a-b);return riseG(b>1716&&a<1716?1716:a,b);}
function ptRelScale(E,aN,cur,b){const d=ptDist(E,cur,b);if(!(d>0))return 1;const dn=ptDist(E,aN,b);return d/(dn>1e-9?dn:E.pit?12:256);}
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
function ptVal(E,a,b,x,G){
if(x>=1)return b;
if(E.pit){if(!E.lin)return a+(b-a)*x;const A=Math.pow(2,a/12),B=Math.pow(2,b/12);return 12*Math.log2(A+(B-A)*x);}
if(E.lin){const A=Math.pow(2,a/256),B=Math.pow(2,b/256);return 256*Math.log2(A+(B-A)*x);}
if(b<=a||!(G>0))return a+(b-a)*x;
return riseAt(a,b,x*G);
}
function ptState(){return{pS:new Int8Array(12),pH:new Uint8Array(12),pN:new Float64Array(12),pX:new Float64Array(12),pA:new Float64Array(12),
pB:new Float64Array(12),pG:new Float64Array(12),pV:new Float64Array(12),pT:new Float64Array(12),pM:new Uint8Array(12)};}
function sameEdges(E,A){
const a=E.map(e=>e[0]*6+e[1]).sort((x,y)=>x-y).join(','),b=[];
A.mods.forEach((ms,t)=>{for(const s of ms)b.push(s*6+t);});
return a===b.sort((x,y)=>x-y).join(',');
}
function fmCopy(d,P){
if(!d){d={};for(const k in P){const x=P[k];d[k]=Array.isArray(x)?x.map(o=>(o&&typeof o==='object'?(Array.isArray(o)?o.slice():fmCopy(null,o)):o)):x&&typeof x==='object'?fmCopy(null,x):x;}return d;}
for(const k in P){const x=P[k];
if(Array.isArray(x)){if(!Array.isArray(d[k])||d[k].length!==x.length){d[k]=fmCopy(null,{a:x}).a;continue;}const y=d[k];for(let i=0;i<x.length;i++){const o=x[i];if(o&&typeof o==='object'){if(Array.isArray(o)){if(Array.isArray(y[i])&&y[i].length===o.length)for(let j=0;j<o.length;j++)y[i][j]=o[j];else y[i]=o.slice();}else y[i]=fmCopy(y[i]&&typeof y[i]==='object'?y[i]:null,o);}else y[i]=o;}}
else if(x&&typeof x==='object')d[k]=fmCopy(d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])?d[k]:null,x);
else d[k]=x;}
for(const k in d)if(!(k in P))delete d[k];
return d;
}
function fmxCompile(X){
const ops=X&&X.ops;if(!Array.isArray(ops)||ops.length<6)return null;
const E=fmxEdges(X),srcs=[[],[],[],[],[],[]],tg=[[],[],[],[],[],[]];
for(const[a,b]of E)if(!srcs[b].includes(a)){srcs[b].push(a);tg[a].push(b);}
for(const s of srcs)s.sort((a,b)=>a-b);
const fbK=new Int8Array(6).fill(-1),fbS=new Float64Array(6);
for(let k=0;k<6;k++){const o=ops[k]||{},s=(o.fbSrc|0)-1,amt=Math.min(7,+o.fbAmt||0);
if(s>=0&&s<6){fbK[k]=s;fbS[k]=amt>0?Math.pow(2,amt-8):0;}}
if((fbK[5]===3&&sameEdges(E,ALGS[3]))||(fbK[5]===4&&sameEdges(E,ALGS[5])))fbK[5]=5;
const pre=srcs.map(s=>s.slice()),nx=tg.map(t=>t.slice());
const reach=(a,b)=>{const seen=new Uint8Array(6),st=[a];while(st.length){const x=st.pop();if(x===b)return true;if(seen[x])continue;seen[x]=1;for(const y of nx[x])st.push(y);}return false;};
for(let k=0;k<6;k++){const f=fbK[k];if(f>=0&&f!==k&&fbS[k]>0&&!reach(k,f)){pre[k].push(f);nx[f].push(k);}}
const deg=pre.map(p=>p.length),ord=[],pos=new Int8Array(6);
while(ord.length<6){
let pick=-1;for(let k=5;k>=0;k--)if(deg[k]===0&&!ord.includes(k)){pick=k;break;}
if(pick<0)return null;
pos[pick]=ord.length;ord.push(pick);for(const y of nx[pick])deg[y]--;
}
let ps=false;for(let k=0;k<6;k++){const f=fbK[k];if(f>=0&&f!==k&&fbS[k]>0&&pos[f]>pos[k])ps=true;}
const car=new Uint8Array(6);let nCar=0;for(let k=0;k<6;k++)if(!tg[k].length){car[k]=1;nCar++;}
const gx={ord:Int8Array.from(ord),srcs:srcs.map(s=>Int8Array.from(s)),car,nCar,outScale:0.5/Math.sqrt(Math.max(1,nCar)),fbK,fbS,ps,
wave:new Uint8Array(6),on:new Float64Array(6),ph0:new Float64Array(6),phm:new Uint8Array(6),pit:[],am:new Float64Array(6),amG:new Float64Array(6),fmS:new Float64Array(6),sig:fmxSig({x:X}),nE:E.length,
pe:[],anyPt:false,anyFree:false,anyLoop:false};
const fops=[];
for(let k=0;k<6;k++){
const o=ops[k]||{},A=envDx(o.amp),fixed=o.fixed?1:0;
fops.push({on:1,fixed,coarse:o.coarse|0,fine:+o.fine||0,det:o.det|0,ol:Math.max(0,Math.min(99,o.ol|0)),r:A.r,l:A.l,
vs:Math.max(-7,Math.min(7,o.vs|0)),rs:o.rs|0,ks:o.ks&&typeof o.ks==='object'?o.ks:undefined});
const w=o.wave|0;gx.wave[k]=w>0&&w<12?w:0;
gx.on[k]=o.on===0||!(o.ol>0)?0:1;gx.ph0[k]=(Math.max(0,Math.min(127,o.ph|0))*33554432);gx.phm[k]=PHM[o.phm]||0;
const P=o.pit;
gx.pit.push(P&&P.f==='dx'&&!fixed&&(o.pr==null||o.pr==='dx')&&Array.isArray(P.l)&&!P.l.every(x=>(x|0)===50)?envDx(P):null);
gx.pe[k]=ptCompile(o.amp,false);gx.pe[6+k]=ptCompile(P,true,o.pr);
const lA=Math.max(0,Math.min(127,o.lfoAm|0)),pmK=X.pmd!=null&&X.pmd>=0?Math.min(99,+X.pmd)/99:1,amK=X.amd!=null&&X.amd>=0?Math.min(99,+X.amd)/99:-1;
if(amK>=0&&car[k]){gx.am[k]=0;gx.amG[k]=amK*.5*(lA<=42?lA/42*.3:lA<=85? .3+(lA-42)/43*.3:.6+(lA-85)/42*.4);}
else gx.am[k]=lA*LFOAM_DB*(amK>=0?amK:1);
gx.fmS[k]=LFOFM_HT[Math.max(0,Math.min(127,o.lfoFm|0))]*pmK;
if(k===0){gx.pmK=pmK;gx.amK=amK;}
}
for(const E of gx.pe)if(E){gx.anyPt=true;if(E.free)gx.anyFree=true;if(E.la>=0)gx.anyLoop=true;}
return{fm:{trans:X.trans|0,ops:fops,peg:null,x:true},alg:{car,mods:gx.srcs,fbDst:-1,fbSrc:-1,nCar},gx};
}
function mtof(n){return 440*Math.pow(2,(n-69)/12);}
const LT0=-48,LTR=8,LTN=(176-LT0)*LTR,FREQ=new Float64Array(LTN+2),GTAN=new Float64Array(LTN+2);
for(let i=0;i<LTN+2;i++){const f=mtof(LT0+i/LTR);FREQ[i]=f;GTAN[i]=Math.tan(Math.PI*Math.min(f,.45*SR)/SR);}
function lut(T,n){let x=(n-LT0)*LTR;if(x<0)x=0;else if(x>LTN)x=LTN;const i=x|0;return T[i]+(T[i+1]-T[i])*(x-i);}
function clamp(x,a,b){return x<a?a:x>b?b:x;}
function tg(v){const a=v*v;return a<9?(27+a)/(27+9*a):1/Math.sqrt(a);}
function defaults(){
return{
o1w:0,o1oct:0,o1semi:0,o1fine:0,o1pw:.5,o1lvl:1,o1uni:1,
o2w:0,o2oct:0,o2semi:0,o2fine:7,o2pw:.5,o2lvl:0,o2uni:1,o2sync:0,
o3w:1,o3oct:-1,o3semi:0,o3fine:0,o3pw:.5,o3lvl:0,o3uni:1,
uniDet:.25,uniMix:.6,uniWidth:.8,
subLvl:0,subOct:1,subW:0,
noise:0,analog:.15,reset:0,
ftype:0,cutoff:1200,res:.2,drive:.2,kt:.5,fenv:.35,fvel:.2,bass:.5,
aA:.005,aD:.3,aS:.8,aR:.25,aCurve:.5,ampVel:.6,
fA:.005,fD:.3,fS:.3,fR:.3,fCurve:.5,
mA:.001,mD:.5,mS:0,mR:.5,mCurve:.5,
l1shape:0,l1rate:4,l1sync:0,l1retrig:0,l1fade:0,
l2shape:1,l2rate:.3,l2sync:0,l2retrig:0,l2fade:0,
glide:0,mode:0,poly:8,spread:.2,level:.3,mw:0,
lq:1,
eng:0,
fmAmp:0,fmBright:0,fmAtk:0,fmDec:0,fmRel:0,fmBite:0,
xfLite:0,
mkLim:0,
mkLimS:0,
mk8off:0,
polyH:0,
kfNc:0,kfRm:0,kfSh1:0,kfSh2:0,
strDmp:.4,strHel:.6,strAnr:0,
...ks4Def(),
};
}
function envCoefs(E,a,d,s,r,curve){
const ratioA=0.02+2*(1-curve)*(1-curve);
const ratioDR=Math.pow(10,-4+3.5*(1-curve));
const k=(t,ratio)=>Math.exp(-Math.log((1+ratio)/ratio)/Math.max(1,t*SR));
E.aC=k(a,ratioA);E.aT=1+ratioA;
E.dC=k(d,ratioDR);E.dT=s-ratioDR;
E.rC=k(r,ratioDR);E.rT=-ratioDR;
E.s=s;
E.aCB=Math.pow(E.aC,CR);E.dCB=Math.pow(E.dC,CR);E.rCB=Math.pow(E.rC,CR);
}
function newEnv(){return{aC:0,aT:1,dC:0,dT:0,rC:0,rT:0,s:1,aCB:0,dCB:0,rCB:0};}
function envBlock(E,st,out){
if(st===1){out=E.aT+(out-E.aT)*E.aCB;if(out>=1){out=1;st=2;}}
else if(st===2){out=E.dT+(out-E.dT)*E.dCB;if(out<=E.s){out=E.s;st=3;}}
else if(st===3)out+=(E.s-out)*.2;
else if(st===4){out=E.rT+(out-E.rT)*E.rCB;if(out<=0){out=0;st=0;}}
ENV_ST=st;return out;
}
let ENV_ST=0;
const PVA = 'o1w o2w o3w o1oct o2oct o3oct o1semi o3semi o2semi o1fine o2fine o3fine o1lvl o2lvl o3lvl o1pw o2pw o3pw o1uni o2uni o3uni o2sync subLvl subOct subW noise level analog glide uniDet uniMix uniWidth spread ampVel ftype cutoff res drive fenv kt fvel bass aA fA mA aD fD mD aS fS mS aR fR mR aCurve fCurve mCurve fmBright fmAtk fmDec fmRel fmBite fm6.ops.0.coarse fm6.ops.0.fine fm6.ops.0.det fm6.ops.0.ol fm6.ops.0.r.0 fm6.ops.0.r.1 fm6.ops.0.r.2 fm6.ops.0.r.3 fm6.ops.0.l.0 fm6.ops.0.l.1 fm6.ops.0.l.2 fm6.ops.0.l.3 fm6.ops.0.vs fm6.ops.0.rs fm6.ops.1.coarse fm6.ops.1.fine fm6.ops.1.det fm6.ops.1.ol fm6.ops.1.r.0 fm6.ops.1.r.1 fm6.ops.1.r.2 fm6.ops.1.r.3 fm6.ops.1.l.0 fm6.ops.1.l.1 fm6.ops.1.l.2 fm6.ops.1.l.3 fm6.ops.1.vs fm6.ops.1.rs fm6.ops.2.coarse fm6.ops.2.fine fm6.ops.2.det fm6.ops.2.ol fm6.ops.2.r.0 fm6.ops.2.r.1 fm6.ops.2.r.2 fm6.ops.2.r.3 fm6.ops.2.l.0 fm6.ops.2.l.1 fm6.ops.2.l.2 fm6.ops.2.l.3 fm6.ops.2.vs fm6.ops.2.rs fm6.ops.3.coarse fm6.ops.3.fine fm6.ops.3.det fm6.ops.3.ol fm6.ops.3.r.0 fm6.ops.3.r.1 fm6.ops.3.r.2 fm6.ops.3.r.3 fm6.ops.3.l.0 fm6.ops.3.l.1 fm6.ops.3.l.2 fm6.ops.3.l.3 fm6.ops.3.vs fm6.ops.3.rs fm6.ops.4.coarse fm6.ops.4.fine fm6.ops.4.det fm6.ops.4.ol fm6.ops.4.r.0 fm6.ops.4.r.1 fm6.ops.4.r.2 fm6.ops.4.r.3 fm6.ops.4.l.0 fm6.ops.4.l.1 fm6.ops.4.l.2 fm6.ops.4.l.3 fm6.ops.4.vs fm6.ops.4.rs fm6.ops.5.coarse fm6.ops.5.fine fm6.ops.5.det fm6.ops.5.ol fm6.ops.5.r.0 fm6.ops.5.r.1 fm6.ops.5.r.2 fm6.ops.5.r.3 fm6.ops.5.l.0 fm6.ops.5.l.1 fm6.ops.5.l.2 fm6.ops.5.l.3 fm6.ops.5.vs fm6.ops.5.rs fm6.trans fm6.peg.r.0 fm6.peg.r.1 fm6.peg.r.2 fm6.peg.r.3 fm6.peg.l.0 fm6.peg.l.1 fm6.peg.l.2 fm6.peg.l.3 fmx.ops.0.ph fmx.ops.0.phm fmx.ops.0.ol fmx.ops.0.coarse fmx.ops.0.fine fmx.ops.0.det fmx.ops.0.fbAmt fmx.ops.0.vs fmx.ops.0.lfoAm fmx.ops.0.lfoFm fmx.ops.0.rs fmx.ops.0.amp.r.0 fmx.ops.0.amp.r.1 fmx.ops.0.amp.r.2 fmx.ops.0.amp.r.3 fmx.ops.0.amp.l.0 fmx.ops.0.amp.l.1 fmx.ops.0.amp.l.2 fmx.ops.0.amp.l.3 fmx.ops.1.ph fmx.ops.1.phm fmx.ops.1.ol fmx.ops.1.coarse fmx.ops.1.fine fmx.ops.1.det fmx.ops.1.fbAmt fmx.ops.1.vs fmx.ops.1.lfoAm fmx.ops.1.lfoFm fmx.ops.1.rs fmx.ops.1.amp.r.0 fmx.ops.1.amp.r.1 fmx.ops.1.amp.r.2 fmx.ops.1.amp.r.3 fmx.ops.1.amp.l.0 fmx.ops.1.amp.l.1 fmx.ops.1.amp.l.2 fmx.ops.1.amp.l.3 fmx.ops.2.ph fmx.ops.2.phm fmx.ops.2.ol fmx.ops.2.coarse fmx.ops.2.fine fmx.ops.2.det fmx.ops.2.fbAmt fmx.ops.2.vs fmx.ops.2.lfoAm fmx.ops.2.lfoFm fmx.ops.2.rs fmx.ops.2.amp.r.0 fmx.ops.2.amp.r.1 fmx.ops.2.amp.r.2 fmx.ops.2.amp.r.3 fmx.ops.2.amp.l.0 fmx.ops.2.amp.l.1 fmx.ops.2.amp.l.2 fmx.ops.2.amp.l.3 fmx.ops.3.ph fmx.ops.3.phm fmx.ops.3.ol fmx.ops.3.coarse fmx.ops.3.fine fmx.ops.3.det fmx.ops.3.fbAmt fmx.ops.3.vs fmx.ops.3.lfoAm fmx.ops.3.lfoFm fmx.ops.3.rs fmx.ops.3.amp.r.0 fmx.ops.3.amp.r.1 fmx.ops.3.amp.r.2 fmx.ops.3.amp.r.3 fmx.ops.3.amp.l.0 fmx.ops.3.amp.l.1 fmx.ops.3.amp.l.2 fmx.ops.3.amp.l.3 fmx.ops.4.ph fmx.ops.4.phm fmx.ops.4.ol fmx.ops.4.coarse fmx.ops.4.fine fmx.ops.4.det fmx.ops.4.fbAmt fmx.ops.4.vs fmx.ops.4.lfoAm fmx.ops.4.lfoFm fmx.ops.4.rs fmx.ops.4.amp.r.0 fmx.ops.4.amp.r.1 fmx.ops.4.amp.r.2 fmx.ops.4.amp.r.3 fmx.ops.4.amp.l.0 fmx.ops.4.amp.l.1 fmx.ops.4.amp.l.2 fmx.ops.4.amp.l.3 fmx.ops.5.ph fmx.ops.5.phm fmx.ops.5.ol fmx.ops.5.coarse fmx.ops.5.fine fmx.ops.5.det fmx.ops.5.fbAmt fmx.ops.5.vs fmx.ops.5.lfoAm fmx.ops.5.lfoFm fmx.ops.5.rs fmx.ops.5.amp.r.0 fmx.ops.5.amp.r.1 fmx.ops.5.amp.r.2 fmx.ops.5.amp.r.3 fmx.ops.5.amp.l.0 fmx.ops.5.amp.l.1 fmx.ops.5.amp.l.2 fmx.ops.5.amp.l.3 fmx.trans kfNc kfRm l1shape l2shape l1rate l2rate l1sync l2sync l1retrig l2retrig l1fade l2fade mods.lfo1-pitch.amt mods.lfo1-o2pitch.amt mods.lfo1-pw.amt mods.lfo1-o1lvl.amt mods.lfo1-o2lvl.amt mods.lfo1-o3lvl.amt mods.lfo1-noise.amt mods.lfo1-unidet.amt mods.lfo1-cutoff.amt mods.lfo1-res.amt mods.lfo1-drive.amt mods.lfo1-fenv.amt mods.lfo1-amp.amt mods.lfo1-pan.amt mods.lfo1-fmbright.amt mods.lfo1-op1.amt mods.lfo1-op2.amt mods.lfo1-op3.amt mods.lfo1-op4.amt mods.lfo1-op5.amt mods.lfo1-op6.amt mods.lfo2-pitch.amt mods.lfo2-o2pitch.amt mods.lfo2-pw.amt mods.lfo2-o1lvl.amt mods.lfo2-o2lvl.amt mods.lfo2-o3lvl.amt mods.lfo2-noise.amt mods.lfo2-unidet.amt mods.lfo2-cutoff.amt mods.lfo2-res.amt mods.lfo2-drive.amt mods.lfo2-fenv.amt mods.lfo2-amp.amt mods.lfo2-pan.amt mods.lfo2-fmbright.amt mods.lfo2-op1.amt mods.lfo2-op2.amt mods.lfo2-op3.amt mods.lfo2-op4.amt mods.lfo2-op5.amt mods.lfo2-op6.amt mods.menv-pitch.amt mods.menv-o2pitch.amt mods.menv-pw.amt mods.menv-o1lvl.amt mods.menv-o2lvl.amt mods.menv-o3lvl.amt mods.menv-noise.amt mods.menv-unidet.amt mods.menv-cutoff.amt mods.menv-res.amt mods.menv-drive.amt mods.menv-fenv.amt mods.menv-amp.amt mods.menv-pan.amt mods.menv-fmbright.amt mods.menv-op1.amt mods.menv-op2.amt mods.menv-op3.amt mods.menv-op4.amt mods.menv-op5.amt mods.menv-op6.amt mods.vel-pitch.amt mods.vel-o2pitch.amt mods.vel-pw.amt mods.vel-o1lvl.amt mods.vel-o2lvl.amt mods.vel-o3lvl.amt mods.vel-noise.amt mods.vel-unidet.amt mods.vel-cutoff.amt mods.vel-res.amt mods.vel-drive.amt mods.vel-fenv.amt mods.vel-amp.amt mods.vel-pan.amt mods.vel-fmbright.amt mods.vel-op1.amt mods.vel-op2.amt mods.vel-op3.amt mods.vel-op4.amt mods.vel-op5.amt mods.vel-op6.amt mods.fenv-pitch.amt mods.fenv-o2pitch.amt mods.fenv-pw.amt mods.fenv-o1lvl.amt mods.fenv-o2lvl.amt mods.fenv-o3lvl.amt mods.fenv-noise.amt mods.fenv-unidet.amt mods.fenv-cutoff.amt mods.fenv-res.amt mods.fenv-drive.amt mods.fenv-fenv.amt mods.fenv-amp.amt mods.fenv-pan.amt mods.fenv-fmbright.amt mods.fenv-op1.amt mods.fenv-op2.amt mods.fenv-op3.amt mods.fenv-op4.amt mods.fenv-op5.amt mods.fenv-op6.amt mods.key-pitch.amt mods.key-o2pitch.amt mods.key-pw.amt mods.key-o1lvl.amt mods.key-o2lvl.amt mods.key-o3lvl.amt mods.key-noise.amt mods.key-unidet.amt mods.key-cutoff.amt mods.key-res.amt mods.key-drive.amt mods.key-fenv.amt mods.key-amp.amt mods.key-pan.amt mods.key-fmbright.amt mods.key-op1.amt mods.key-op2.amt mods.key-op3.amt mods.key-op4.amt mods.key-op5.amt mods.key-op6.amt mods.rnd-pitch.amt mods.rnd-o2pitch.amt mods.rnd-pw.amt mods.rnd-o1lvl.amt mods.rnd-o2lvl.amt mods.rnd-o3lvl.amt mods.rnd-noise.amt mods.rnd-unidet.amt mods.rnd-cutoff.amt mods.rnd-res.amt mods.rnd-drive.amt mods.rnd-fenv.amt mods.rnd-amp.amt mods.rnd-pan.amt mods.rnd-fmbright.amt mods.rnd-op1.amt mods.rnd-op2.amt mods.rnd-op3.amt mods.rnd-op4.amt mods.rnd-op5.amt mods.rnd-op6.amt mods.mw-pitch.amt mods.mw-o2pitch.amt mods.mw-pw.amt mods.mw-o1lvl.amt mods.mw-o2lvl.amt mods.mw-o3lvl.amt mods.mw-noise.amt mods.mw-unidet.amt mods.mw-cutoff.amt mods.mw-res.amt mods.mw-drive.amt mods.mw-fenv.amt mods.mw-amp.amt mods.mw-pan.amt mods.mw-fmbright.amt mods.mw-op1.amt mods.mw-op2.amt mods.mw-op3.amt mods.mw-op4.amt mods.mw-op5.amt mods.mw-op6.amt mods.aenv-pitch.amt mods.aenv-o2pitch.amt mods.aenv-pw.amt mods.aenv-o1lvl.amt mods.aenv-o2lvl.amt mods.aenv-o3lvl.amt mods.aenv-noise.amt mods.aenv-unidet.amt mods.aenv-cutoff.amt mods.aenv-res.amt mods.aenv-drive.amt mods.aenv-fenv.amt mods.aenv-amp.amt mods.aenv-pan.amt mods.aenv-fmbright.amt mods.aenv-op1.amt mods.aenv-op2.amt mods.aenv-op3.amt mods.aenv-op4.amt mods.aenv-op5.amt mods.aenv-op6.amt kfSh1 kfSh2 strDmp strHel strAnr'.split(' ');
const PVM = 'mk.t.0.udet mk.t.0.trans mk.t.0.tune mk.t.0.vib mk.t.0.bend mk.t.0.porta mk.t.0.o1.c1 mk.t.0.o1.c2 mk.t.0.o2.semi mk.t.0.o2.tune mk.t.0.mix.o1 mk.t.0.mix.o2 mk.t.0.mix.n mk.t.0.f.cut mk.t.0.f.res mk.t.0.f.eg mk.t.0.f.vel mk.t.0.f.kbd mk.t.0.a.lvl mk.t.0.a.pan mk.t.0.a.vel mk.t.0.a.kbd mk.t.0.e1.a mk.t.0.e1.d mk.t.0.e1.s mk.t.0.e1.r mk.t.0.e1.rst mk.t.0.e2.a mk.t.0.e2.d mk.t.0.e2.s mk.t.0.e2.r mk.t.0.e2.rst mk.t.0.l1.w mk.t.0.l1.ks mk.t.0.l1.sync mk.t.0.l1.f mk.t.0.l1.note mk.t.0.l2.w mk.t.0.l2.ks mk.t.0.l2.sync mk.t.0.l2.f mk.t.0.l2.note mk.t.0.p.0.i mk.t.0.p.1.i mk.t.0.p.2.i mk.t.0.p.3.i mk.t.0.f2.cut mk.t.0.f2.res mk.t.0.f2.eg mk.t.0.f2.vel mk.t.0.f2.kbd mk.t.0.fbal mk.t.0.drv.amt mk.t.0.e3.a mk.t.0.e3.d mk.t.0.e3.s mk.t.0.e3.r mk.t.0.e3.rst mk.t.1.udet mk.t.1.trans mk.t.1.tune mk.t.1.vib mk.t.1.bend mk.t.1.porta mk.t.1.o1.c1 mk.t.1.o1.c2 mk.t.1.o2.semi mk.t.1.o2.tune mk.t.1.mix.o1 mk.t.1.mix.o2 mk.t.1.mix.n mk.t.1.f.cut mk.t.1.f.res mk.t.1.f.eg mk.t.1.f.vel mk.t.1.f.kbd mk.t.1.a.lvl mk.t.1.a.pan mk.t.1.a.vel mk.t.1.a.kbd mk.t.1.e1.a mk.t.1.e1.d mk.t.1.e1.s mk.t.1.e1.r mk.t.1.e1.rst mk.t.1.e2.a mk.t.1.e2.d mk.t.1.e2.s mk.t.1.e2.r mk.t.1.e2.rst mk.t.1.l1.w mk.t.1.l1.ks mk.t.1.l1.sync mk.t.1.l1.f mk.t.1.l1.note mk.t.1.l2.w mk.t.1.l2.ks mk.t.1.l2.sync mk.t.1.l2.f mk.t.1.l2.note mk.t.1.p.0.i mk.t.1.p.1.i mk.t.1.p.2.i mk.t.1.p.3.i mk.t.1.f2.cut mk.t.1.f2.res mk.t.1.f2.eg mk.t.1.f2.vel mk.t.1.f2.kbd mk.t.1.fbal mk.t.1.drv.amt mk.t.1.e3.a mk.t.1.e3.d mk.t.1.e3.s mk.t.1.e3.r mk.t.1.e3.rst'.split(' ');
const PV_A=272,PV_AL=PVA.length,PV_M=PVM.length,LK_RM=15;
const PV_BK=' cutoff res fenv kt drive bass o1lvl o2lvl o3lvl o1pw o2pw o3pw noise subLvl level uniDet o1fine o2fine o3fine fmBright fmBite kfRm ';
const PVK=new Int8Array(PV_AL),PVO=new Int8Array(PV_AL),PVJ=new Int8Array(PV_AL),PVb=new Uint8Array(PV_AL),PVF=[];
for(let i=0;i<PV_AL;i++){
const n=PVA[i],q=n.split('.');let k=1,o=0,f=n,j=-1,b=PV_BK.indexOf(' '+n+' ')>=0;
if(q[0]==='fm6'){if(q[1]==='ops'){k=2;o=+q[2];f=q[3];if(q.length>4)j=+q[4];b=f==='ol'||f==='fine'||f==='det';}else if(q[1]==='trans')k=3;else{k=4;f=q[2];j=+q[3];}}
else if(q[0]==='fmx'){if(q[1]==='ops'){o=+q[2];f=q[3];if(f==='amp'){f=q[4];j=+q[5];k=5;}else k=f==='fbAmt'||f==='ph'||f==='phm'||f==='lfoAm'||f==='lfoFm'?6:5;
b=f==='ol'||f==='fine'||f==='det'||f==='fbAmt';}else k=7;}
else if(q[0]==='mods'){k=9;b=true;}
else if(i>=PV_A)b=true;
PVK[i]=k;PVO[i]=o;PVJ[i]=j;PVb[i]=b?1:0;PVF.push(f);
}
const PV_OK=[1,2,3].map(o=>['oct','semi','fine','lvl','pw'].map(k=>'o'+o+k));
const PVD=new Uint16Array(PV_AL);for(let i=0;i<PV_A;i++){const n=PVA[i];PVD[i]=n==='cutoff'?16:n==='drive'?32:/^o[123](oct|semi|fine)$/.test(n)?64:n==='uniDet'?128:/^o[123](lvl|pw)$/.test(n)?256:0;}
const PVMT=new Int8Array(PV_M),PVMb=new Uint8Array(PV_M),PVMF=[],PVMJ=new Int8Array(PV_M);
{const SMK={'f.cut':'cut','f.res':'res','f.eg':'eg','f.vel':'fvel','f.kbd':'kbd','o1.c1':'c1','o1.c2':'c2','mix.o1':'m1','mix.o2':'m2','mix.n':'mn',
'a.lvl':'lvl','a.pan':'pan','a.vel':'avel','a.kbd':'akbd',tune:'tune',trans:'trans','o2.semi':'semi','o2.tune':'tu',vib:'vib','f2.cut':'f2c','f2.res':'f2r','f2.eg':'f2e','f2.vel':'f2v','f2.kbd':'f2k',fbal:'fb','drv.amt':'da'};
const MB=' udet vib o1.c1 o1.c2 o2.tune mix.o1 mix.o2 mix.n f.cut f.res f.eg f.kbd a.lvl a.pan l1.f l2.f f2.cut f2.res f2.eg f2.kbd fbal drv.amt ';
for(let i=0;i<PV_M;i++){const q=PVM[i].split('.'),r=q.slice(3).join('.');PVMT[i]=+q[2];PVMJ[i]=-1;
PVMb[i]=MB.indexOf(' '+r+' ')>=0||q[3]==='p'?1:0;
PVMF.push(SMK[r]||(q[3]==='p'?(PVMJ[i]=+q[4],'p'):r));}}
const PVMI=[{},{}];for(let i=0;i<PV_M;i++)if(PVMF[i]!=='p')PVMI[PVMT[i]][PVMF[i]]=i;
const PVMS=new Int8Array(PV_M);{const O='cut res eg fvel kbd c1 c2 m1 m2 mn lvl pan avel akbd tune trans semi fine vib tu f2c f2r f2e f2v f2k fb da'.split(' ');for(let i=0;i<PV_M;i++)PVMS[i]=O.indexOf(PVMF[i]);}
class LkD{
constructor(A,F,M){
this.oW=new Int32Array(NOSC);this.oSemi=new Float64Array(NOSC);this.oRat=new Float64Array(NOSC);this.oLvl=new Float64Array(NOSC);this.oPw=new Float64Array(NOSC);
this.uniG=new Float64Array(NOSC*MAXU*2);this.uniR=new Float64Array(NOSC*MAXU);this.uniN=new Int32Array(NOSC);
this.cutN0=60;this.drv0=1;this.outG0=1;this.stereo=false;this.sync=0;this.mix=FMIX[0];this.A=A;this.F=F;this.M=M;
}
copyFor(o){const d=new LkD(o.A,o.F,o.M);d.oW=o.oW;d.oSemi=o.oSemi;d.oRat=o.oRat;d.oLvl=o.oLvl;d.oPw=o.oPw;d.uniG=o.uniG;d.uniR=o.uniR;d.uniN=o.uniN;
d.cutN0=this.cutN0;d.drv0=this.drv0;d.outG0=this.outG0;d.stereo=this.stereo;d.sync=this.sync;d.mix=this.mix;return d;}
}
class Voice{
constructor(i){
this.idx=i;this.on=false;this.id=-1;this.gate=false;this.age=0;
this.note=60;this.pitch=60;this.target=60;this.gcoef=1;this.vel=0;
this.aSt=0;this.aOut=0;this.fSt=0;this.fOut=0;this.mSt=0;this.mOut=0;
this.fade=0;this.fadeG=1;this.t0=0;
this.ph=new Float64Array(NOSC*MAXU);this.inc=new Float64Array(NOSC*MAXU);
this.subPh=0;this.subInc=0;this.rng=(i*2654435761+12345)>>>0;
this.s1=0;this.s2=0;this.s3=0;this.s4=0;this.r1=0;this.r2=0;this.r3=0;this.r4=0;
this.gA=0;this.gB=0;this.kA=0;this.kB=0;this.drv=1;this.comp=1;
this.dP=0;this.dC=0;this.dO=new Float64Array(NOSC);this.dR=new Float64Array(NOSC);this.rnd=0;this.panL0=1;this.panR0=1;
this.l1=0;this.l2=0;this.l1v=0;this.l2v=0;this.sh1=0;this.sh2=0;
this.lvl=new Float64Array(NOSC);this.pw=new Float64Array(NOSC);this.noiseL=0;this.subL=0;
this.wr=new Float64Array(MAXU*CR).fill(-1);this.sp=new Float64Array(MAXU);
this.ur=new Float64Array(NOSC*MAXU).fill(1);
this.fadeStep=0;this.outG=1;this.panL=1;this.panR=1;this.vgain=0;this.pan0=0;this.fenvAmt=0;
this.pl0=-1;this.pr0=-1;this.lvOk=false;
this.sxk=-1;
this.sxo=null;this.sxE=new Float64Array(3);this.sxA=1;this.sxB=0;this.sxBlk=-1;
this.pol=1;
this.fph=new Uint32Array(6);this.finc=new Float64Array(6);
this.flvl=new Float64Array(6);this.ftgt=new Float64Array(6);this.frate=new Float64Array(6);
this.fg0=new Float64Array(6);this.fg1=new Float64Array(6);this.foutLvl=new Float64Array(6);
this.fix=new Int8Array(6).fill(4);this.frise=new Uint8Array(6);this.frs=new Int8Array(6);
this.fhold=new Float64Array(6);this.fholdE=new Float64Array(6);this.fholdOn=new Uint8Array(6);
this.pegL=0;this.pegT=0;this.pegIx=4;this.pegRise=0;this.pegR=0;
this.fratio=new Float64Array(6);this.ffixed=new Float64Array(6);this.fon=new Uint8Array(6);
this.fbuf=[0,1,2,3,4,5].map(()=>new Float32Array(CR));this.fmodIn=new Float32Array(CR);
this.ffb0=0;this.ffb1=0;this.fdone=0;this.fnote=60;this.fvel=100;
this.frel=0;this.frelN=0;this.fgate=0;this.falive=false;
this.xpL=new Float64Array(6);this.xpT=new Float64Array(6);this.xpR=new Float64Array(6);this.xpIx=new Int8Array(6).fill(4);this.xpRise=new Uint8Array(6);
this.olG=new Float64Array(6);this.olN=new Int16Array(6);this.frA=new Float64Array(6);this.frN=new Int16Array(6);
this.xny=new Float64Array(6).fill(-1);
this.xmu=new Float64Array(6).fill(1);this.xwa=new Int8Array(6);this.xwb=new Int8Array(6);this.xww=new Float64Array(6);this.xwt=new Float64Array(6);
this.xf0=new Float64Array(6);this.xf1=new Float64Array(6);this.fyl=new Float64Array(6);this.fyp=new Float64Array(6);
this.xy=new Float64Array(6);this.xyp=new Float64Array(6);this.xnew=0;
Object.assign(this,ptState());
this.pv=null;this.pvR=null;this.lkN=0;this.D=null;this.VP=null;this.Dv=null;this.fmP=null;this.fmPv=null;this.gxv=null;this.gxOn=false;
this.lkRm=0;this.lkF=null;
this.kfN=new Float64Array(20);this.kfRL=0;
this.kfV=new Float64Array(32);
this.ks4=new Float64Array(12);
}
}
function wavePhi(w,pw){return w===W_SAW? .5:w===W_PULSE?pw/2-.25:w===W_TRI? .25:0;}
function cloneVoice(v){
const c=new Voice(v.idx);
for(const k of Object.keys(v)){const x=v[k],y=c[k];
if(ArrayBuffer.isView(x))y.set(x);else if(Array.isArray(x))x.forEach((z,i)=>{if(ArrayBuffer.isView(z))y[i].set(z);else y[i]=z;});else c[k]=x;}
return c;
}








/*MKW{*/
const MKW={
cutHz:v=>20*Math.pow(1000,v/127),
resK:v=>4*1.1*v/127,
kbdHt:(kt,v)=>(kt-60)*v/48,
egHt:v=>v/63*60,
velHt:(v,vel)=>v/63*24*(2*vel-1),
atk:v=>.0005*Math.pow(2,15*v/127),
dec:v=>.002*Math.pow(2,13*v/127),
sus:v=>v/127,
lfoHz:v=>.05*Math.pow(2,10*v/127),
LSYNC:[1,.75,2/3,.5,.375,1/3,.25,.1875,1/6,.125,.09375,1/12,.0625,1/24,1/32],
LSYNC_T:['1/1','3/4','2/3','1/2','3/8','1/3','1/4','3/16','1/6','1/8','3/32','1/12','1/16','1/24','1/32'],
porta:v=>(v<=0?0:.002*Math.pow(2,12*v/127)),
fine2:v=>{const a=Math.abs(v),s=v<0?-1:1;return s*(a<=48?1200*(a/48)*(a/48):1200+80*(a-48));},
uni:(d,n)=>(n>4?Array.from({length:n},(_,i)=>-d/2+d*i/(n-1)):n>=4?[-d/2,-d/6,d/6,d/2]:n===3?[-d/2,0,d/2]:n===2?[-d/2,d/2]:[0]),
vibCt:(v,mw)=>v/63*200*mw,
ampK:.22,
ampG:v=>MKW.ampK*(v/127)*(v/127),
panLR:v=>{const x=(Math.max(-63,Math.min(63,v))+63)/126*Math.PI/2;return[Math.cos(x),Math.sin(x)];},
velDb:(v,vel)=>(v>=0?24*(v/63)*(vel-1):24*(-v/63)*(-vel)),
kbdDb:(v,kt)=>v/63*.3*(kt-60),
distG:(o1,o2,n)=>1+8*(o1+o2+n)/381,
drvG:a=>1+15*Math.max(0,Math.min(127,a))/127,
foldG:a=>1+2.8*Math.max(0,Math.min(64,a))/64,foldK:a=>1+15*Math.max(0,Math.min(127,a)-64)/63,
form:(c1,l,c2)=>Math.max(0,Math.min(1,(c1+l*c2)/127)),
SCL:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,11.73,3.91,15.64,-13.69,-1.96,-9.78,1.96,13.69,-15.64,-3.91,-11.73],
[0,11.73,3.91,15.64,-13.69,-1.96,-9.78,1.96,13.69,-15.64,17.60,-11.73],
[0,0,0,0,-50,0,0,0,0,0,0,-50],
[0,13.69,3.91,-5.87,7.82,-1.96,11.73,1.96,15.64,5.87,-3.91,9.78],
[0,-9.78,-7.82,-5.87,-9.78,-1.96,-11.73,-3.91,-7.82,-11.73,-3.91,-7.82],
[0,-9.78,-6.84,-5.87,-13.69,-1.96,-9.78,-3.42,-7.82,-10.26,-3.91,-11.73],
[0,0,40,0,0,-20,0,20,0,60,0,0],
[0,0,-80,0,-130,40,0,-30,0,-115,0,-150]],
sclCt:(sc,key,usc,pc)=>{const s=(((pc-key)%12)+12)%12;return sc===9?(usc?+usc[s]||0:0):(MKW.SCL[sc]||MKW.SCL[0])[s];},
fxHz:v=>.02*Math.pow(2,9*v/127),
fxW:d=>Math.min(.5,.6*d/127),
cho:{d:.001,hub:.004,fb:.85},
ens:{d:.008,hub:.003},
pha:{lo:200,hi:4000,fb:.7},
dlyS:v=>.001*Math.pow(2,10.45*v/127),
dlyFb:.8,
DSYNC:[1/32,1/24,1/16,1/12,.09375,.125,1/6,.1875,.25,1/3,.375,.5,2/3,.75,1],
eqQ:Math.SQRT1_2,
SRES:[1/48,1/32,1/24,1/16,1/12,.09375,.125,1/6,.1875,.25,1/3,.375,.5,2/3,.75,1],
SRES_T:['1/48','1/32','1/24','1/16','1/12','3/32','1/8','1/6','3/16','1/4','1/3','3/8','1/2','2/3','3/4','1/1'],
SQT:['','trans','','porta','o1.c1','o1.c2','o2.semi','o2.tune','mix.o1','mix.o2','mix.n','f.cut','f.res','f.eg','f.kbd','a.lvl','a.pan',
'e1.a','e1.d','e1.s','e1.r','e2.a','e2.d','e2.s','e2.r','l1.f','l2.f','p.0.i','p.1.i','p.2.i','p.3.i','f2.cut','f2.res','f2.eg','f2.kbd','drv.amt','fbal','e3.a','e3.d','e3.s','e3.r'],
sqR:tg=>(tg===1||tg===6?24:tg===2?6:63),
sinFold:(x,m)=>(m>0?(1-m)*x+m*Math.sin(1.5707963267948966*(1+4*m)*x):x),
VR:[39,50,65,80,125,185,270,350,430,530,630,780,950,1150,1380,1680,2070,2780,3800,5000,6400,8100,10510,12600],
vocPos:(k,fs,cut)=>Math.max(0,Math.min(23,k+4+fs+2*cut/63)),
vocQ:r=>3+9*r/127,
vocQA:10,
vocTau:e=>.005*Math.pow(2,9*Math.min(126,e)/126),
vocThDb:t=>-72+t/127*60,
vocGate:g=>.002*Math.pow(2,10*g/127),
vocHpf:6000,
vocDir:d=>(d/127)*(d/127),
vocChl:c=>(c/127)*(c/127),
vocK:140,
holdQ:a=>(a>0?Math.max(0,Math.min(127,Math.round(127+40*Math.log10(a)))):0),
holdA:h=>(h>0?Math.pow(10,(h-127)/40):0),
VOW:{a:[730,1090,2440,3400],e:[530,1840,2480,3500],i:[270,2290,3010,3700],o:[570,840,2410,3300],u:[300,870,2240,3300]},
vowB:[70,80,120,150],vowG:[1,1,1,1],vowOQ:.6,
fmtB:[80,90,120,150],fmtRms:.42,fmtBw:.5,fmtMax:4,
};
/*}MKW*/
const MK_FT=[0,1,3,5];
const MK_POOL=12,MK_STEAL=Math.round(.005*SR),MK_EXF=Math.round(.04*SR),MK_SXF=Math.round(.03*SR);
const MK_INS=.25;
const MK_SEED=2e-5;
const MK_SM=1-Math.exp(-CR/(.005*SR));
const MK_GUP=CR/(.001*SR),MK_GDN=CR/(.003*SR);
const MK_RA=.52,MK_RD=Math.pow(10,-2.25);
const MK_BENDRET=.08;
const MK_OSN=62;
const MK_HB=[0.07986642623635744,0.28382934487410966,0.5453236510711317,0.8344118914807366];
const MKWT=[];
const MK_WQ=Math.log2(512/(.5*SR));
const MK_WXF=Math.round(.002*SR);
function mkwAdd(m){
const n=m.n|0,Ls=m.L;if(n<1||n>64||!m.d||!Ls||Ls.length!==11)return;
const d=m.d instanceof Float32Array?m.d:new Float32Array(m.d),sets=[],ns=m.o?8:1;
let set=0;for(const x of Ls)set+=x+1;if(d.length<ns*set)return;
for(let j=0;j<ns;j++){const L=[];let o=j*set;for(let l=0;l<11;l++){L.push(d.subarray(o,o+Ls[l]+1));o+=Ls[l]+1;}
const R=m.R&&m.R[j];if(R)for(let l=0;l<11;l++){if(l<R[0])L[l]=L[R[0]];else if(l>R[1])L[l]=L[R[1]];}
sets.push(L);}
MKWT[n]={r:+m.r||1,o:m.o?1:0,s:sets,N:Ls.slice(),e:m.o&&m.e&&m.e.P?m.e:null};
}
const MK_NTR=7,MK_NTS=CR/(.06*SR),MK_NTMAX=48;
const MKNT=new Map(),MKNT_Q=[],MKNT_X={};let MKNT_F=-1,MKNT_BF=0;
function mkEnvA(e,k,F){
if(e.t===2){
if(k&(k-1))return 0;
const x=k*F/2,o=Math.log2(x/110),E=e.E;let L;
if(o<=0)L=E[0]+6*o;else if(o>=6)L=E[6]-8*(o-6);else{const j=Math.floor(o),t=o-j;L=E[j]+(E[j+1]-E[j])*t;}
return Math.pow(10,L/20);
}
const h=k*F/e.hz,Ld=e.Ld,K=e.K;
if(h<=1)return Math.pow(10,(Ld[1]-12*Math.log2(1/h))/20);
if(h<=K){const m=Math.min(K-1,Math.floor(h)),t=Math.log(h/m)/Math.log((m+1)/m);return Math.pow(10,(Ld[m]+(Ld[m+1]-Ld[m])*t)/20);}
return e.roll?e.ab*Math.pow(h/22.6,e.s/6.02):0;
}
function mkntLv(p,r){const f=Math.min(440*Math.pow(2,(p-69)/12),.45*SR),q=Math.log2(f/r)+MK_WQ;return q>0?Math.min(9,Math.ceil(q)):0;}
function mkntG(e,F){
const g=e.g;if(!g||g.length<2)return g&&g[0]?g[0]:1;
let o=Math.log2(F/e.f0);if(o<=0)return g[0];if(o>=g.length-1)return g[g.length-1];
const j=Math.floor(o),t=o-j;return Math.exp(Math.log(g[j])*(1-t)+Math.log(g[j+1])*t);
}
function mkntN(W,L){return W.N[L];}
function mkntScr(N){
let T=MKNT_X[N];if(T)return T;
T=MKNT_X[N]={c:new Float64Array(N/2),s:new Float64Array(N/2),re:new Float64Array(N),im:new Float64Array(N)};
for(let k=0;k<N/2;k++){T.c[k]=Math.cos(2*Math.PI*k/N);T.s[k]=Math.sin(2*Math.PI*k/N);}
return T;
}
function mkntRun(j,bud){
const W=j.W,e=W.e;
for(;;){
const L=j.l,N=mkntN(W,L),X=mkntScr(N),re=X.re,im=X.im;
if(j.ph===0){
const K=Math.min(L>=10?1:512>>L,N/2-1),P=e.P;
if(j.ka===1){re.fill(0);im.fill(0);bud-=N>>3;}
while(j.ka<=K&&bud>0){const k=j.ka++,a=mkEnvA(e,k,j.F);if(a){re[k]=a*Math.sin(P[k]);im[k]=-a*Math.cos(P[k]);}bud-=4;}
if(j.ka<=K)return 0;
for(let i=1,q=0;i<N;i++){let b=N>>1;for(;q&b;b>>=1)q^=b;q^=b;if(i<q){let x=re[i];re[i]=re[q];re[q]=x;x=im[i];im[i]=im[q];im[q]=x;}}
bud-=N>>2;j.ph=1;j.len=2;j.i0=0;
if(bud<=0)return 0;
}
const C=X.c,S=X.s;
while(j.len<=N){
const len=j.len,h=len>>1,st=N/len;
for(;j.i0<N&&bud>0;j.i0+=len){const i=j.i0;
for(let q=0;q<h;q++){const c=C[q*st],s=S[q*st],k=i+q,l=k+h,tr=re[l]*c-im[l]*s,ti=re[l]*s+im[l]*c;re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;}
bud-=h;}
if(j.i0<N)return 0;
j.len=len<<1;j.i0=0;
}
const t=new Float32Array(N+1),g=j.g;for(let i=0;i<N;i++)t[i]=re[i]*g;t[N]=t[0];
j.L[L]=t;bud-=N>>2;j.l++;j.ph=0;j.ka=1;
if(j.l>j.hi){const A=j.L;for(let l=0;l<11;l++)A[l]=A[Math.max(j.lo,Math.min(j.hi,l))];j.t={n:j.n,P:j.P,L:A};j.W=null;return bud;}
if(bud<=0)return 0;
}
}
function mkntReq(n,W,key,P){
let j=MKNT.get(key);
if(j){if(j.t){MKNT.delete(key);MKNT.set(key,j);}j.want=currentFrame;return j;}
const F=440*Math.pow(2,(P-69)/12),lo=mkntLv(P-MK_NTR,W.r),hi=Math.min(10,mkntLv(P+MK_NTR,W.r)+1);
j={k:key,n,P,F,W,lo,hi,l:lo,ph:0,ka:1,len:2,i0:0,L:null,t:null,want:currentFrame,g:mkntG(W.e,F)};
MKNT.set(key,j);MKNT_Q.push(j);
if(MKNT.size>MK_NTMAX)for(const[k,x]of MKNT)if(x.t){MKNT.delete(k);break;}
return j;
}
function mkntWork(){
if(currentFrame===MKNT_F)return;
MKNT_F=currentFrame;const b0=MKNT_BF<60000?512:16384;let bud=b0;
while(MKNT_Q.length&&bud>0){
const j=MKNT_Q[0];
if(currentFrame-j.want>.2*SR){MKNT_Q.shift();MKNT.delete(j.k);continue;}
if(!j.L)j.L=[null,null,null,null,null,null,null,null,null,null,null];
bud=mkntRun(j,bud);
if(j.t)MKNT_Q.shift();
}
MKNT_BF+=b0-Math.max(0,bud);
}
const MK_VPR=Math.round(.01*SR);
const MK_VREF=261.6256,MK_VLP=1-Math.exp(-2*Math.PI*300/SR),MK_VTP=.714,MK_VTN=.286,MK_VMEAN=.714*.5+.286*2/Math.PI,MK_VG=1.26;
const MK_FTN=32,MK_FPN=7,MK_FOQ=MKW.vowOQ,MK_FL=new Float64Array(20),MK_FNA=69-12*Math.log2(440),MK_FNK=12/Math.LN2;
['a','e','i','o','u'].forEach((n,j)=>{for(let k=0;k<4;k++)MK_FL[j*4+k]=Math.log(MKW.VOW[n][k]);});
const MK_FA=new Float64Array((MK_FTN+1)*8),MK_FN=new Float64Array((MK_FTN+1)*MK_FPN);
(()=>{
const T=MK_FA,B=MKW.fmtB,N=512,y=new Float64Array(N),F=new Float64Array(4),A=new Float64Array(4),G=new Float64Array(4),K=new Float64Array(4);
for(let s=0;s<=MK_FTN;s++){
const x=4*s/MK_FTN,j=x>=4?3:Math.floor(x),u=x-j;
for(let k=0;k<4;k++){F[k]=Math.exp(MK_FL[j*4+k]+(MK_FL[j*4+4+k]-MK_FL[j*4+k])*u);K[k]=B[k]/F[k];}
for(let k=0;k<4;k++){const f=F[k];let a=f/1000;for(let m=0;m<4;m++){const r=f/F[m],d=1-r*r;a/=Math.sqrt(d*d+r*r*K[m]*K[m]);}T[s*8+k]=(k&1?-a:a)*K[k];T[s*8+4+k]=K[k];}
}
for(let q=0;q<MK_FPN;q++){
const f0=440*Math.pow(2,(24+12*q-69)/12),fq=f0/MK_VREF,oq=MK_FOQ*(fq<1?fq:1),tp=MK_VTP*oq,tn=MK_VTN*oq,H=Math.max(1,Math.min(160,Math.floor(Math.min(5000,.45*SR)/f0))),bw=MKW.fmtBw*f0;
for(let i=0;i<N;i++){const t=(i+.5)/N;y[i]=t<tp?.5-.5*Math.cos(Math.PI*t/tp):t<oq?Math.cos(.5*Math.PI*(t-tp)/tn):0;}
const P2=new Float64Array(H+1),TH=new Float64Array(H+1);
for(let h=1;h<=H;h++){const c=Math.cos(2*Math.PI*h/N),sn=-Math.sin(2*Math.PI*h/N);let pr=1,pi=0,re=0,im=0;
for(let i=0;i<N;i++){re+=y[i]*pr;im+=y[i]*pi;const w=pr*c-pi*sn;pi=pr*sn+pi*c;pr=w;}
P2[h]=(re*re+im*im)*4/(N*N);TH[h]=Math.tan(Math.PI*Math.min(h*f0,.49*SR)*ISR);}
for(let s=0;s<=MK_FTN;s++){
const x=4*s/MK_FTN,j=x>=4?3:Math.floor(x),u=x-j;
for(let k=0;k<4;k++){const f=Math.exp(MK_FL[j*4+k]+(MK_FL[j*4+4+k]-MK_FL[j*4+k])*u);G[k]=Math.tan(Math.PI*Math.min(f,.45*SR)*ISR);K[k]=T[s*8+4+k]*(bw>B[k]?bw/B[k]:1);A[k]=T[s*8+k]/T[s*8+4+k]*K[k];}
let pw=0;
for(let h=1;h<=H;h++){let sr=0,si=0;
for(let k=0;k<4;k++){const r=TH[h]/G[k],dr=1-r*r,di=r*K[k],qq=dr*dr+di*di;sr+=A[k]*di/qq*r;si+=A[k]*dr/qq*r;}
pw+=P2[h]*(sr*sr+si*si)*.5;}
MK_FN[s*MK_FPN+q]=pw>0?Math.min(MKW.fmtRms/Math.sqrt(pw),MKW.fmtMax):0;
}
}
})();
const MK_CUTU=12*Math.log2(1000)/127;
const MK_PSPAN=[24,63,127,127,127,127,63,127,127,127];
function mkwLv(L,a,w,ph){
const A=L[a],na=A.length-1,xa=ph*na,ia=xa|0,ya=A[ia]+(A[ia+1]-A[ia])*(xa-ia);
if(w<=0)return ya;
const B=L[a+1],nb=B.length-1,xb=ph*nb,ib=xb|0;
return ya+(B[ib]+(B[ib+1]-B[ib])*(xb-ib)-ya)*w;
}
function mkwRd(W,a,w,j,o,ph){
if(!W.o)return mkwLv(W.s[0],a,w,ph);
const y=mkwLv(W.s[j],a,w,ph);return o>0?y+(mkwLv(W.s[j+1],a,w,ph)-y)*o:y;
}
function mkSaw(t,dt){let a=2*t-1;if(t<dt){const x=t/dt;a-=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;a-=x*x+x+x+1;}return a;}
function mkT(){
return{asg:1,prio:0,trig:1,udet:10,trans:0,tune:0,vib:0,bend:2,porta:0,
o1:{w:0,c1:0,c2:0},o2:{w:0,mod:0,semi:0,tune:0},mix:{o1:127,o2:0,n:0},
f:{type:0,cut:127,res:0,eg:0,vel:0,kbd:0},a:{lvl:127,pan:0,gate:0,dist:0,vel:0,kbd:0},
e1:{a:0,d:64,s:0,r:0,rst:1},e2:{a:0,d:64,s:127,r:8,rst:1},e3:{a:0,d:64,s:0,r:0,rst:1},
l1:{w:2,ks:0,sync:0,f:64,note:6},l2:{w:2,ks:0,sync:0,f:64,note:6},f2:{type:0,cut:64,res:0,eg:0,vel:0,kbd:0,egs:1},fr:0,fbal:64,drv:{typ:0,amt:0},
p:[{s:0,d:0,i:0},{s:2,d:4,i:0},{s:3,d:0,i:0},{s:4,d:5,i:0}],seq:mkSqT()};
}
const MK_DLN=Math.ceil(6*SR)+4;
const MK_DXF=Math.round(.04*SR);
const MK_FXF=Math.round(.03*SR);
let MK_MDN=64;while(MK_MDN<.0125*SR+8)MK_MDN<<=1;
const MK_MDM=MK_MDN-1,MK_TQ=3e-6;
const MK_KQ=Math.max(1,Math.round(.01*SR/128));
function mkRdM(b,w,d){const x=w-d,i=Math.floor(x),f=x-i,xm=b[(i-1)&MK_MDM],x0=b[i&MK_MDM],x1=b[(i+1)&MK_MDM],x2=b[(i+2)&MK_MDM];
return x0+.5*f*(x1-xm+f*(2*xm-5*x0+4*x1-x2+f*(3*(x0-x1)+x2-xm)));}
function mkApC(r,p){const fc=MKW.pha.lo*Math.exp(r*(.5+.5*SINE[(p*SINE_N)|0])),t=Math.tan(Math.PI*Math.min(fc,.45*SR)*ISR);return(t-1)/(t+1);}
function mkCs(x){return Math.cos(x*1.5707963267948966);}
const MK_FQ=128,MK_SMQ=1-Math.exp(-MK_FQ/(.005*SR)),MK_SME=1-Math.exp(-CR/(.005*SR));
function mkSmv(a,b){const d=b-a;return d<1e-6&&d>-1e-6?b:a+d*MK_SMQ;}
function mkSme(a,b){const d=b-a;return d<1e-6&&d>-1e-6?b:a+d*MK_SME;}
const MK_SMW=1-Math.exp(-MK_FQ/(.02*SR));
function mkSmw(a,b){const d=b-a;return d<1e-5&&d>-1e-5?b:a+d*MK_SMW;}
function mkFl(s){return s<1e-15&&s>-1e-15?0:s;}
// 4.97.0 (MK4-03): Ensemble L = Abgriff 1 + 1/2 Abgriff 2 hat bei unkorreliertem Material die Leistung 1,25;
// trocken*(1-w) + nass*w wird mit 1/sqrt((1-w)^2 + 1,25 w^2) ausgeglichen (w = 0: genau 1).
const mkEnG=w=>1/Math.sqrt((1-w)*(1-w)+1.25*w*w);
class MkFx{
constructor(host){
this.h=host;
this.mt=0;this.ms=64;this.md=0;this.dt=0;this.dsy=0;this.dtm=64;this.dn=8;this.dd=0;
this.lf=320;this.lg=0;this.hf=6000;this.hg=0;this.lfT=this.hfT=NaN;this.lfL=this.hfL=0;
this.sMd=0;this.sDd=0;this.sLg=0;this.sHg=0;this.sLf=Math.log(320);this.sHf=Math.log(6000);
this.w0=0;this.lv0=0;this.sW=0;this.mDh=0;
this.mOn=false;this.dOn=false;this.lOn=false;this.hOn=false;
this.ph=0;this.frz=-1;this.mCur=0;this.mOld=-1;this.mX=0;this.mPend=-1;this.dPend=-1;
this.cL=new Float32Array(MK_MDN);this.cR=new Float32Array(MK_MDN);this.eM=new Float32Array(MK_MDN);this.mw=0;
this.cd=new Float64Array(2);this.ed=new Float64Array(6);this.ap=new Float64Array(12);this.pa=new Float64Array(4);this.py=new Float64Array(2);
this.dL=null;this.dR=null;this.dw=0;this.dA=0;this.dB=0;this.dX=-1;this.dWr=0;this.dCur=0;this.dOld=-1;this.dTX=0;
this.q=new Float64Array(8);this.lc=new Float64Array(6);this.hc=new Float64Array(6);this.lk=[NaN,NaN];this.hk=[NaN,NaN];
const Q=MK_FQ;this.bL=new Float32Array(Q);this.bR=new Float32Array(Q);this.wL=new Float64Array(Q);this.wR=new Float64Array(Q);this.oL=new Float64Array(Q);this.oR=new Float64Array(Q);
this.qf=-1;this.pend=false;
this.quiet=1e9;this.tin=null;this.tinP=0;this.bytes=0;this.kq=0;
}
load(pm){
const n=(o,k,d)=>(o&&typeof o[k]==='number'&&isFinite(o[k])?o[k]:d);
const m=pm&&pm.mfx,d=pm&&pm.dly,e=pm&&pm.eq;
this.set('mfx','type',n(m,'type',0));this.ms=n(m,'spd',64);this.md=n(m,'dep',0);
this.set('dly','type',n(d,'type',0));this.dsy=n(d,'sync',0);this.dtm=n(d,'time',64);this.dn=n(d,'note',8);this.dd=n(d,'dep',0);
this.lf=n(e,'lf',320);this.lg=n(e,'lg',0);this.hf=n(e,'hf',6000);this.hg=n(e,'hg',0);
this.alloc();
}
set(b,k,v){
if(b==='mfx'){if(k==='type'){const t=Math.max(0,Math.min(2,Math.round(v)));this.mt=t;if(this.mOld>=0)this.mPend=t;else this.mType_(t);}
else if(k==='spd')this.ms=v;else if(k==='dep')this.md=v;}
else if(b==='dly'){if(k==='type'){const t=Math.max(0,Math.min(2,Math.round(v)));this.dt=t;if(this.dOld>=0)this.dPend=t;else this.dType_(t);}
else if(k==='sync')this.dsy=v;else if(k==='time')this.dtm=v;else if(k==='note')this.dn=v;else if(k==='dep'){this.dd=v;this.alloc();}}
else if(b==='eq'){if(k==='lf')this.lf=v;else if(k==='lg')this.lg=v;else if(k==='hf')this.hf=v;else if(k==='hg')this.hg=v;}
}
mType_(t){if(t===this.mCur)return;if(this.mOn){this.mOld=this.mCur;this.mX=0;this.mClear(t);if(t===1)this.ed[0]=-1;else if(t===0)this.cd.fill(-1);else this.pa.fill(NaN);}this.mCur=t;}
dType_(t){if(t===this.dCur)return;if(this.dOn){this.dOld=this.dCur;this.dTX=0;}this.dCur=t;}
alloc(){
if(this.dL||!(this.dd>0))return;
this.dL=new Float32Array(MK_DLN);this.dR=new Float32Array(MK_DLN);this.bytes=8*MK_DLN;
try{this.h.port.postMessage({mkFxMem:this.bytes});}catch(e){}
}
mClear(t){
if(t===0){this.cL.fill(0);this.cR.fill(0);}else if(t===1)this.eM.fill(0);else{this.ap.fill(0);this.py.fill(0);}
}
active(){return this.md>0||this.sMd>0||this.sW>0||(this.dL!==null&&(this.dd>0||this.sDd>0))||this.lg!==0||this.sLg!==0||this.hg!==0||this.sHg!==0||this.tin!==null;}
hot(){if(!this.active())return false;if(this.tin||this.kq)return true;const dl=this.dOn?Math.max(this.dA,this.dX>=0?this.dB:0)+MK_DXF:0;return this.quiet<dl+4096;}
idle(n){this.kq=0;if(this.frz<0)this.ph=(this.ph+MKW.fxHz(this.ms)*n*ISR)%1;}
dLen(){const W=MKW;const D=(this.dsy>=.5?W.DSYNC[Math.max(0,Math.min(14,Math.round(this.dn)))]*4*60/this.h.bpm:W.dlyS(Math.max(0,Math.min(127,this.dtm))))*SR;
return Math.max(1,Math.min(MK_DLN-3,Math.round(D)));}
mFresh(t){this.mClear(t);if(t===1)this.ed[0]=-1;else if(t===0)this.cd.fill(-1);else this.pa.fill(NaN);}
settle(){
const W=MKW,mdT=Math.max(0,Math.min(127,this.md)),ddT=Math.max(0,Math.min(127,this.dd));
if(this.mOld>=0||this.mPend>=0||this.mCur!==this.mt){if(this.mCur!==this.mt)this.mFresh(this.mt);this.mOld=-1;this.mPend=-1;this.mX=0;this.mCur=this.mt;}
this.sMd=mdT;this.mDh=mdT;
if(mdT>0){this.mFresh(this.mCur);this.sW=this.w0=W.fxW(mdT);this.mOn=true;}else{this.sW=this.w0=0;this.mOn=false;}
this.sDd=this.dL!==null?ddT:0;this.dOld=-1;this.dPend=-1;this.dTX=0;this.dCur=this.dt;this.dX=-1;
if(this.dL!==null&&ddT>0){if(!this.dOn)this.dWr=0;this.dA=this.dLen();this.lv0=ddT/127;this.dOn=true;}else{this.lv0=0;this.dOn=false;}
const lgT=Math.max(-12,Math.min(12,this.lg)),hgT=Math.max(-12,Math.min(12,this.hg)),q=this.q;
this.sLg=lgT;this.sHg=hgT;this.sLf=Math.log(Math.max(40,Math.min(1000,this.lf)));this.sHf=Math.log(Math.max(1000,Math.min(18000,this.hf)));
if(lgT!==0){if(!this.lOn)q[0]=q[1]=q[2]=q[3]=0;this.lOn=true;}else this.lOn=false;
if(hgT!==0){if(!this.hOn)q[4]=q[5]=q[6]=q[7]=0;this.hOn=true;}else this.hOn=false;
this.kq=0;
}
kill(){if(this.hot()){if(!this.kq)this.kq=MK_KQ;}else this.wipe();}
wipe(){this.dWr=0;this.mClear(0);this.mClear(1);this.mClear(2);this.cd.fill(-1);this.ed[0]=-1;this.pa.fill(NaN);this.kq=0;}
run(Lo,Ro){
const xL=this.bL,xR=this.bR,n=MK_FQ,W=MKW,off=0,kq=this.kq,kEnd=kq===1;this.pend=false;this.qf=-1;if(kq)this.kq--;
if(this.tin){const T=this.tin,p=this.tinP;for(let i=0;i<n;i++){const j=p+i;if(j<T.l.length){xL[i]+=T.l[j];xR[i]+=T.r[j];}}this.tinP+=n;if(this.tinP>=T.l.length)this.tin=null;}
const sm=mkSmv;
const mdT=Math.max(0,Math.min(127,this.md));this.sMd=sm(this.sMd,mdT);this.sDd=sm(this.sDd,Math.max(0,Math.min(127,this.dd)));
const mOn=this.md>0||this.sMd>0||this.sW>0;
if(mOn&&!this.mOn){this.mClear(this.mCur);this.mOld=-1;this.mPend=-1;this.w0=0;this.sW=0;this.sMd=mdT;this.cd.fill(-1);this.ed[0]=-1;this.pa.fill(NaN);}
this.mOn=mOn;
if(mOn){
const ph0=this.frz>=0?this.frz:this.ph,ph1=this.frz>=0?this.frz:(this.ph+W.fxHz(this.ms)*n*ISR)%1;this.ph=ph1;
if(mdT>0)this.mDh=this.sMd;
this.sW=mkSmw(this.sW,W.fxW(mdT));
const dep=mdT>0?this.sMd:this.mDh,w0=this.w0,w1=kq?this.w0*(kq-1)/kq:this.sW,wL=this.wL,wR=this.wR;
let eg0=1,eg1=1;{const ec=this.mCur===1,eo=this.mOld===1;if(ec||eo){const g0=mkEnG(w0),g1=mkEnG(w1);if(this.mOld>=0){const a0=this.mX/MK_FXF,a1=Math.min(1,(this.mX+n)/MK_FXF);eg0=(ec?g0:1)*a0+(eo?g0:1)*(1-a0);eg1=(ec?g1:1)*a1+(eo?g1:1)*(1-a1);}else{eg0=g0;eg1=g1;}}}
this.mType(this.mCur,xL,xR,wL,wR,dep,ph0,ph1,n);
if(this.mOld>=0){
const oL=this.oL,oR=this.oR;this.mType(this.mOld,xL,xR,oL,oR,dep,ph0,ph1,n);
const a0=this.mX/MK_FXF,a1=Math.min(1,(this.mX+n)/MK_FXF),c0=mkCs(a0),c1=mkCs(a1),s0=mkCs(1-a0),s1=mkCs(1-a1);
for(let i=0;i<n;i++){const u=(i+1)/n;wL[i]=wL[i]*(s0+(s1-s0)*u)+oL[i]*(c0+(c1-c0)*u);wR[i]=wR[i]*(s0+(s1-s0)*u)+oR[i]*(c0+(c1-c0)*u);}
this.mX+=n;if(this.mX>=MK_FXF){this.mOld=-1;if(this.mPend>=0){const p=this.mPend;this.mPend=-1;this.mType_(p);}}
}
if(eg0!==1||eg1!==1)for(let i=0;i<n;i++){const w=w0+(w1-w0)*(i+1)/n,g=eg0+(eg1-eg0)*(i+1)/n;xL[i]=(xL[i]*(1-w)+wL[i]*w)*g;xR[i]=(xR[i]*(1-w)+wR[i]*w)*g;}
else for(let i=0;i<n;i++){const w=w0+(w1-w0)*(i+1)/n;xL[i]=xL[i]*(1-w)+wL[i]*w;xR[i]=xR[i]*(1-w)+wR[i]*w;}
this.w0=w1;
this.mw=(this.mw+n)&MK_MDM;
if(mdT===0&&this.sW===0&&this.sMd===0)this.mOn=false;
if(kEnd){this.mOn=false;this.sW=0;this.mOld=-1;if(this.mPend>=0){this.mCur=this.mPend;this.mPend=-1;}}
}
const dOn=this.dL!==null&&(this.dd>0||this.sDd>0),D=this.dLen();
if(dOn&&!this.dOn){this.dWr=0;this.dA=D;this.dX=-1;this.dOld=-1;this.dPend=-1;this.lv0=0;}
this.dOn=dOn;
if(dOn){
if(this.dX<0&&Math.abs(D-this.dA)>1e-3){this.dB=D;this.dX=0;}
const L=this.dL,R=this.dR,N=MK_DLN,lv0=this.lv0,lv1=this.sDd/127,fbk=W.dlyFb,t=this.dCur,to=this.dOld;
const xf=this.dX>=0,A=this.dA,B=this.dB,a0=xf?this.dX/MK_DXF:0,a1=xf?Math.min(1,(this.dX+n)/MK_DXF):0;
const ca0=mkCs(a0),ca1=mkCs(a1),sb0=mkCs(1-a0),sb1=mkCs(1-a1);
const r0=to>=0?this.dTX/MK_FXF:1,r1=to>=0?Math.min(1,(this.dTX+n)/MK_FXF):1;
let w=this.dw,wr=this.dWr;
for(let i=0;i<n;i++){
const u=(i+1)/n,lv=lv0+(lv1-lv0)*u,fb=fbk*lv;
let x=w-A;if(x<0)x+=N;let j=x|0,f=x-j,j1=j+1===N?0:j+1;
let rl=0,rr=0;if(A<=wr){rl=L[j]+(L[j1]-L[j])*f;rr=R[j]+(R[j1]-R[j])*f;}
if(xf){
let pl=0,pr=0;if(B<=wr){x=w-B;if(x<0)x+=N;j=x|0;f=x-j;j1=j+1===N?0:j+1;pl=L[j]+(L[j1]-L[j])*f;pr=R[j]+(R[j1]-R[j])*f;}
const ga=ca0+(ca1-ca0)*u,gb=sb0+(sb1-sb0)*u;rl=rl*ga+pl*gb;rr=rr*ga+pr*gb;
}
if(kq){const g=(kq-u)/MK_KQ;rl*=g;rr*=g;}
const il=xL[i],ir=xR[i];
let ul,ur;
if(t===0){ul=il+fb*rl;ur=ir+fb*rr;}else if(t===1){ul=il+fb*rr;ur=ir+fb*rl;}else{ul=.5*(il+ir)+fb*rr;ur=fb*rl;}
if(to>=0){const g=r0+(r1-r0)*u,gn=mkCs(1-g),go=mkCs(g);let vl,vr;
if(to===0){vl=il+fb*rl;vr=ir+fb*rr;}else if(to===1){vl=il+fb*rr;vr=ir+fb*rl;}else{vl=.5*(il+ir)+fb*rr;vr=fb*rl;}
ul=ul*gn+vl*go;ur=ur*gn+vr*go;}
L[w]=ul<1e-15&&ul>-1e-15?0:ul;R[w]=ur<1e-15&&ur>-1e-15?0:ur;
xL[i]=il+lv*rl;xR[i]=ir+lv*rr;
if(++w===N)w=0;if(wr<N)wr++;
}
this.dw=w;this.dWr=kEnd?0:wr;this.lv0=lv1;
if(xf){this.dX+=n;if(this.dX>=MK_DXF){this.dA=this.dB;this.dX=-1;}}
if(to>=0){this.dTX+=n;if(this.dTX>=MK_FXF){this.dOld=-1;if(this.dPend>=0){const p=this.dPend;this.dPend=-1;this.dType_(p);}}}
}
const q=this.q,lgT=Math.max(-12,Math.min(12,this.lg)),hgT=Math.max(-12,Math.min(12,this.hg));
const lfT=this.lfT===this.lf?this.lfL:(this.lfT=this.lf,this.lfL=Math.log(Math.max(40,Math.min(1000,this.lf)))),hfT=this.hfT===this.hf?this.hfL:(this.hfT=this.hf,this.hfL=Math.log(Math.max(1000,Math.min(18000,this.hf))));
if(!this.lOn)this.sLf=lfT;if(!this.hOn)this.sHf=hfT;
for(let c=0;c<n;c+=CR){
this.sLg=mkSme(this.sLg,lgT);this.sHg=mkSme(this.sHg,hgT);this.sLf=mkSme(this.sLf,lfT);this.sHf=mkSme(this.sHf,hfT);
const lOn=lgT!==0||this.sLg!==0,hOn=hgT!==0||this.sHg!==0;
if(lOn&&!this.lOn){q[0]=q[1]=q[2]=q[3]=0;}if(hOn&&!this.hOn){q[4]=q[5]=q[6]=q[7]=0;}
this.lOn=lOn;this.hOn=hOn;
if(lOn){this.shelf(0,this.sLf,this.sLg);this.eqRun(this.lc,0,xL,xR,c,c+CR);}
if(hOn){this.shelf(1,this.sHf,this.sHg);this.eqRun(this.hc,4,xL,xR,c,c+CR);}
}
for(let k=0;k<8;k++)if(q[k]<1e-15&&q[k]>-1e-15)q[k]=0;
let pk=0;
for(let i=0;i<n;i++){const a=xL[i],b=xR[i];Lo[off+i]+=a;Ro[off+i]+=b;const m=a<0?-a:a,m2=b<0?-b:b;if(m>pk)pk=m;if(m2>pk)pk=m2;}
this.quiet=pk<MK_TQ?Math.min(1e9,this.quiet+n):0;
}
mType(t,xL,xR,oL,oR,dep,ph0,ph1,n){
const W=MKW,wi=this.mw;
if(t===0){
const hub=W.cho.hub*dep/127,fb=Math.max(0,(dep-64)/63)*W.cho.fb,cd=this.cd,cL=this.cL,cR=this.cR;
const l1=(W.cho.d+hub*(.5+.5*SINE[(ph1*SINE_N)|0]))*SR,r1=(W.cho.d+hub*(.5+.5*SINE[(((ph1+.25)%1)*SINE_N)|0]))*SR;
const l0=cd[0]<0?l1:cd[0],r0=cd[1]<0?r1:cd[1];cd[0]=l1;cd[1]=r1;
for(let i=0;i<n;i++){
const u=(i+1)/n,w=wi+i,yl=mkRdM(cL,w,l0+(l1-l0)*u),yr=mkRdM(cR,w,r0+(r1-r0)*u);
const a=xL[i]+fb*yl,b=xR[i]+fb*yr;cL[w&MK_MDM]=a<1e-15&&a>-1e-15?0:a;cR[w&MK_MDM]=b<1e-15&&b>-1e-15?0:b;
oL[i]=yl;oR[i]=yr;
}
}else if(t===1){
const hs=W.ens.hub*dep/127*SR,b=W.ens.d*SR,e=this.eM,ed=this.ed;
const n0=b+hs*SINE[(ph1*SINE_N)|0],n1=b+hs*SINE[(((ph1+1/3)%1)*SINE_N)|0],n2=b+hs*SINE[(((ph1+2/3)%1)*SINE_N)|0];
const p0=ed[0]<0?n0:ed[3],p1=ed[0]<0?n1:ed[4],p2=ed[0]<0?n2:ed[5];ed[0]=1;ed[3]=n0;ed[4]=n1;ed[5]=n2;
for(let i=0;i<n;i++){
const u=(i+1)/n,w=wi+i,m=.5*(xL[i]+xR[i]);e[w&MK_MDM]=m;
const a=mkRdM(e,w,p0+(n0-p0)*u),c=mkRdM(e,w,p1+(n1-p1)*u),d=mkRdM(e,w,p2+(n2-p2)*u);
oL[i]=a+.5*c;oR[i]=d+.5*c;
}
}else{
const h=dep/127,fb=h*W.pha.fb,rt=Math.log(W.pha.hi/W.pha.lo),pa=this.pa,ap=this.ap,py=this.py;
const aL1=mkApC(rt*h,ph1),aR1=mkApC(rt*h,(ph1+.25)%1),aL0=pa[0]!==pa[0]?aL1:pa[0],aR0=pa[1]!==pa[1]?aR1:pa[1];pa[0]=aL1;pa[1]=aR1;
for(let c=0;c<2;c++){
const x=c?xR:xL,o=c?oR:oL,a0=c?aR0:aL0,a1=c?aR1:aL1,z=c*6;
let y=py[c],s0=ap[z],s1=ap[z+1],s2=ap[z+2],s3=ap[z+3],s4=ap[z+4],s5=ap[z+5];
for(let i=0;i<n;i++){
const a=a0+(a1-a0)*(i+1)/n;let v=x[i]+fb*y,r;
r=a*v+s0;s0=v-a*r;v=r;r=a*v+s1;s1=v-a*r;v=r;r=a*v+s2;s2=v-a*r;v=r;
r=a*v+s3;s3=v-a*r;v=r;r=a*v+s4;s4=v-a*r;v=r;r=a*v+s5;s5=v-a*r;v=r;
y=v;o[i]=v;
}
const fl=mkFl;
py[c]=fl(y);ap[z]=fl(s0);ap[z+1]=fl(s1);ap[z+2]=fl(s2);ap[z+3]=fl(s3);ap[z+4]=fl(s4);ap[z+5]=fl(s5);
}
}
}
shelf(hi,lf,db){
const K=hi?this.hk:this.lk;if(K[0]===lf&&K[1]===db)return;K[0]=lf;K[1]=db;
const c=hi?this.hc:this.lc,A=Math.pow(10,db/40),t=Math.tan(Math.PI*Math.min(Math.exp(lf),.45*SR)*ISR),k=1/MKW.eqQ;
const g=hi?t*Math.sqrt(A):t/Math.sqrt(A),a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;
c[0]=a1;c[1]=a2;c[2]=a3;
if(hi){c[3]=A*A;c[4]=k*(1-A)*A;c[5]=1-A*A;}else{c[3]=1;c[4]=k*(A-1);c[5]=A*A-1;}
}
eqRun(c,z,xL,xR,i0,i9){
const q=this.q,a1=c[0],a2=c[1],a3=c[2],m0=c[3],m1=c[4],m2=c[5];
for(let ch=0;ch<2;ch++){
const x=ch?xR:xL,o=z+2*ch;let i1=q[o],i2=q[o+1];
for(let i=i0;i<i9;i++){const v0=x[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;x[i]=m0*v0+m1*v1+m2*v2;}
q[o]=i1;q[o+1]=i2;
}
}
}
function mkHash(a,b,c){
let h=(a>>>0)^0x9E3779B9;h=Math.imul(h^(h>>>16),0x85ebca6b)>>>0;h^=(b+0x632be5ab)>>>0;
h=Math.imul(h^(h>>>13),0xc2b2ae35)>>>0;h^=(c*0x27d4eb2f)>>>0;h=Math.imul(h^(h>>>16),0x165667b1)>>>0;
return(h^(h>>>15))>>>0||0x1234567;
}
function mkRnd(v){let x=v.rng;x^=x<<13;x^=x>>>17;x^=x<<5;v.rng=x>>>0;return(x>>>0)/4294967296;}
function mkEnvC(E,a,d,s,r){
const T=1+MK_RA,ta=Math.max(1e-5,a)*SR/CR,tau=n=>(n>0?Math.exp(-1/n):0);
E.aC=tau(ta/-Math.log(1-.9/T));E.aT=T;
const td=Math.max(1e-5,d)*SR/CR,sp=1-s;
E.dC=sp>1e-6?tau(td/-Math.log((.1*sp+MK_RD)/(sp+MK_RD))):0;E.dT=s-MK_RD;
E.rC=tau(Math.max(1e-5,r)*SR/CR/-Math.log((.1+MK_RD)/(1+MK_RD)));E.rT=-MK_RD;E.s=s;
}
const MK_LHZ=new Float64Array(127*16+2);for(let i=0;i<MK_LHZ.length;i++)MK_LHZ[i]=MKW.lfoHz(i<2032?i/16:127);
function mkLHz(x){x=x>0?(x<127?x:127):0;const y=x*16,i=y|0,a=MK_LHZ[i];return y===i?a:a+(MK_LHZ[i+1]-a)*(y-i);}
let MK_ST=0;
function mkEnvB(E,st,o){
if(st===1){o=E.aT+(o-E.aT)*E.aC;if(o>=1){o=1;st=2;}}
if(st===2){o=E.dT+(o-E.dT)*E.dC;if(o<=E.s){o=E.s;st=3;}}
else if(st===3)o+=(E.s-o)*MK_SM;
else if(st===4){o=E.rT+(o-E.rT)*E.rC;if(o<=0){o=0;st=0;}}
MK_ST=st;return o;
}
function mkLfoV(n,w,ph,sh){
if(w===3)return sh;
if(w===0)return ph<.5?2*ph:2*ph-2;
if(w===1)return n===2?(ph<.5?1:0):(ph<.5?1:-1);
if(n===2)return SINE[(ph*SINE_N)|0];
return ph<.25?4*ph:ph<.75?2-4*ph:4*ph-4;
}
let MK_XP=0,MK_XQ=0;
function mkXt(xa,xj,J){
const ba=.5*xa*xa,pa=-.5*(1-xa)*(1-xa),bj=.5*xj*xj,pj=-.5*(1-xj)*(1-xj);
if(xj>=xa){MK_XP+=ba*(1-bj)*J;MK_XQ+=pj*(1+pa)*J;}else{MK_XP+=bj*(1-ba)*J;MK_XQ+=pa*(1+pj)*J;}
}
const mkW=(w,x)=>(w===0?2*x-1:w===1?(x<.5?1:-1):(x<.5?4*x-1:3-4*x));
const MK_F3=9/18+4/3*Math.log(108);
const mkLogCosh=x=>{const a=x<0?-x:x;return a<3?a*a/18+1.3333333333333333*Math.log(27+9*a*a):a-3+MK_F3;};
const MK_LC0=mkLogCosh(0);
const mkTh=x=>(x>=3?1:x<=-3?-1:x*(27+x*x)/(27+9*x*x));
const MK_C2A=69+12*Math.log2(20/440);
const mkFh=u=>{const a=u<0?-u:u;return a<=1?.5*u*u:a-.5;};
const mkFs=u=>{const a=u<0?-u:u;if(a<=1){const q=u*u;return q*(.5-q*.08333333333333333);}return .6666666666666666*a-.25;};
const mkSc=u=>(u>=1?.6666666666666666:u<=-1?-.6666666666666666:u-u*u*u*.3333333333333333);
const MK_DK=(()=>{const K=new Float64Array(3*129),N=128;for(let t=1;t<=3;t++)for(let a=0;a<=128;a++){const g=t===3?1+2.8*Math.min(a,64)/64:1+15*Math.min(a,127)/127,q=1+15*Math.max(0,Math.min(a,127)-64)/63;let e=0;
for(let i=0;i<N;i++){const x=Math.sin((i+.5)/N*1.5707963267948966)*g,y=t===1?mkSc(x):t===2?(x>1?1:x):Math.max(-1,Math.min(1,q*Math.sin(x)));e+=y*y;}K[(t-1)*129+a]=Math.SQRT1_2/Math.sqrt(e/N);}return K;})();
function mkDKv(t,a){const x=a<0?0:a>127?127:a,i=x|0,f=x-i,o=(t-1)*129;return MK_DK[o+i]+(MK_DK[o+i+1]-MK_DK[o+i])*f;}
const MK_DPG=Math.tan(Math.PI*Math.min(12000,.45*SR)*ISR),MK_DPA1=1/(1+MK_DPG*(MK_DPG+Math.SQRT2)),MK_DPA2=MK_DPG*MK_DPA1,MK_DPA3=MK_DPG*MK_DPA2;
const MK_FSN=1024,MK_FSH=MK_FSN/(4*Math.PI),MK_FRAD=2*Math.PI/MK_FSN,MK_FK1=MK_FRAD*MK_FRAD/6,MK_FLIM=.1/(MK_FRAD*MK_FRAD);
const MK_FTB=(()=>{const T=new Float64Array(2*MK_FSN);for(let j=0;j<MK_FSN;j++){const a=Math.sin(j*MK_FRAD),b=Math.sin((j+1)*MK_FRAD);T[2*j]=a;T[2*j+1]=b-a;}return T;})();
const mkFsT=x=>{x+=262144;const i=x|0,j=(i&1023)<<1;return MK_FTB[j]+(x-i)*MK_FTB[j+1];};
const mkFCA=(p,v)=>{const d=v-p;if(d>1e-6||d<-1e-6){const wa=v<0?-v:v,wp=p<0?-p:p;return((wa<=1?.5*v*v:wa-.5)-(wp<=1?.5*p*p:wp-.5))/d;}const m=.5*(v+p);return m>1?1:m<-1?-1:m;};
const MK_FQ0=(()=>{const g=Math.tan(Math.PI*Math.min(12000,.45*SR)*ISR),k=Math.SQRT2,d=1/(1+k*g+g*g);return [g*g*d,2*(g*g-1)*d,(1-k*g+g*g)*d];})(),MK_FB0=MK_FQ0[0],MK_FA1=MK_FQ0[1],MK_FA2=MK_FQ0[2];
const mkFz=s=>s<1e-15&&s>-1e-15?0:s;
let MK_MV=false;
function mkSmF(a,b){const d=b-a;if(d<1e-6&&d>-1e-6)return b;MK_MV=true;return a+d*MK_SM;}
class MkSm{constructor(){this.cut=0.1;this.res=0.1;this.eg=0.1;this.fvel=0.1;this.kbd=0.1;this.c1=0.1;this.c2=0.1;this.m1=0.1;this.m2=0.1;this.mn=0.1;
this.lvl=0.1;this.pan=0.1;this.avel=0.1;this.akbd=0.1;this.tune=0.1;this.trans=0.1;this.semi=0.1;this.fine=0.1;this.vib=0.1;this.tu=0.1;
this.f2c=0.1;this.f2r=0.1;this.f2e=0.1;this.f2k=0.1;this.f2v=0.1;this.fb=0.1;this.da=0.1;}}
class MkVoice{
constructor(i){
this.i=i;this.on=false;this.id=-1;this.gate=false;this.ghost=false;this.note=60;this.vel=0;this.ord=0;
this.pitch=60;this.target=60;this.gc=1;this.udet=0;this.ug=1;this.st=null;this.age=0;
this.t1=0;this.t2=0;this.sp=0;this.e1=0;this.e1s=0;this.e2=0;this.e2s=0;this.gt=0;
this.l1=0;this.l2=0;this.sh1=0;this.sh2=0;this.rng=1;
this.s1=0;this.s2=0;this.s3=0;this.s4=0;this.gA=-1;this.gB=0;this.kA=0;this.kB=0;
this.mA=-1;this.mB=0;this.aA=-1;this.aB=0;this.pl=1;this.pr=1;this.dx=0;this.dg=1;
this.fade=0;this.fadeN=1;this.fin=0;this.finN=1;this.sxk=-1;this.sxo=null;this.sxE=[0,0,0];this.sxA=1;this.sxB=0;this.sxBlk=-1;this.pol=1;
this.cutHz=0;this.isLine=false;this.xfo=false;this.noEnd=false;this.lv1=0;this.lv2=0;this.sr=1;this.dF=MK_LC0;this.cutMax=0;this.eA=-1;
this.os=false;this.o1p=0;this.rsc=0;this.dz=new Float64Array(8);this.ldb=NaN;this.lgn=1;
this.tw=0;this.wn=-1;this.wo=-1;this.wx=0;this.wa=0;this.wb=0;this.wwA=-1;this.wwB=0;this.woA=0;this.woB=0;this.wj=0;
this.vz1=0;this.vz2=0;this.vgA=-1;this.vgB=0;this.vpb=-9;this.wqD=-1;this.wqR=1;
this.ntK=-1;this.ntJ=null;this.ntC=null;this.ntO=null;this.ntW=null;this.ntu=1;this.ntA=1;this.ntB=1;
this.ntOk=false;this.ntP0=0;this.ntP1=0;this.ntP2=0;this.ntP3=0;
this.rn=1;this.ns1=0;this.ns2=0;this.ngA=-1;this.ngB=0;this.nkA=0;this.nkB=0;this.nnA=0;this.nnB=0;
this.xL2=0;this.pPan=0;
this.pvM=null;this.lkS=null;this.lkC=null;this.lkO=null;this.lkE1=null;this.lkE2=null;this.lkE3=null;this.lkPi=null;this.lkBend=NaN;
this.sq=null;this.gl=false;this.sqPv=-1;this.sqE1=null;this.sqE2=null;this.sqS1=-1;this.sqS2=-1;this.sqU1=0;this.sqU2=0;this.sqO1=false;this.sqO2=false;this.qso=null;this.qE1=null;this.qE2=null;this.qr1=-1;this.qr2=-1;
this.vm=0;this.vaA=-1;this.vaB=0;
this.q1=0;this.q2=0;this.q3=0;this.q4=0;this.hA=-1;this.hB=0;this.jA=0;this.jB=0;this.bA=-1;this.bB=0;this.dgA=-1;this.dgB=1;this.dkA=1;this.dkB=1;this.dqA=1;this.dqB=1;this.du=0;this.dv=0;this.dc=1;this.dT=-1;this.dd=new Float64Array(18);this.cut2Hz=0;
this.e3=0;this.e3s=0;this.fz=new Float64Array(32);this.fzN=-1;this.sqE3=null;this.sqS3=-1;this.sqU3=0;this.sqO3=false;this.qE3=null;
}
}
function mkClone(v){const c=Object.assign(new MkVoice(v.i),v);c.dz=v.dz.slice();c.dd=v.dd.slice();c.fz=v.fz.slice();c.sqE3=null;c.sqS3=-1;c.sqO3=false;c.sxE=[0,0,0];c.sxo=null;c.sxA=1;c.sxB=0;c.sxBlk=-1;
c.sq=v.sq?v.sq.copy():null;c.sqE1=null;c.sqE2=null;c.sqS1=-1;c.sqS2=-1;c.sqO1=false;c.sqO2=false;return c;}
const MK_STRUCT={'o1.w':'w1','o2.w':'w2','o2.mod':'mod','f.type':'ft','a.gate':'gate','f2.type':'f2t','fr':'fr','drv.typ':'dt'};
const MK_REASSIGN={asg:1,prio:1,trig:1};
const MK_SQN=41,MK_SQR=CR/(.001*SR),MK_SQF=CR/(.005*SR),MK_SQD=Math.exp(-CR/(.005*SR));
const MK_SQP=MKW.SQT.map(s=>(s?s.split('.'):null));
function mkSqQ(){return{k:0,m:1,v:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]};}
function mkSqT(){return{on:0,last:16,type:0,run:1,ks:1,res:3,q:[mkSqQ(),mkSqQ(),mkSqQ()]};}
function mkSqLoad(S,x){
if(!x||typeof x!=='object')return;
for(const f of['on','last','type','run','ks','res'])if(typeof x[f]==='number'&&isFinite(x[f]))S[f]=x[f];
if(Array.isArray(x.q))for(let k=0;k<3;k++){const a=x.q[k],Q=S.q[k];if(!a||typeof a!=='object')continue;
if(typeof a.k==='number'&&isFinite(a.k))Q.k=a.k;if(typeof a.m==='number'&&isFinite(a.m))Q.m=a.m;
if(Array.isArray(a.v))for(let s=0;s<16;s++)if(typeof a.v[s]==='number'&&isFinite(a.v[s]))Q.v[s]=a.v[s];}
}
function mkSqSet(S,ks,v){
if(ks.length===1){if(ks[0]in S&&ks[0]!=='q')S[ks[0]]=v;return;}
if(ks[0]!=='q')return;const Q=S.q[+ks[1]];if(!Q)return;
if(ks[2]==='k'||ks[2]==='m')Q[ks[2]]=v;else if(ks[2]==='v'){const s=+ks[3];if(s>=0&&s<16)Q.v[s]=v;}
}
class MkSqP{
constructor(){this.j=0;this.u=0;this.done=false;this.st=-1;this.jj=-1;this.cy=0;this.wr=0;this.fresh=false;this.gen=-1;this.h=[];
this.fo=new Float64Array(MK_SQN+1);this.fx=0;this.o=new Float64Array(MK_SQN+1);this.f=new Float64Array(3);this.g=new Float64Array(3);this.r=new Float64Array(3);this.a=new Float64Array(3);
this.d=new Float64Array(3);this.yv=0;this.ev=-1;this.jmp=false;this.b=NaN;}
reset(){this.j=0;this.u=0;this.done=false;this.st=-1;this.jmp=true;}
init(){this.reset();this.fresh=true;}
take(c){this.j=c.j;this.u=c.u;this.done=c.done;this.st=c.st;this.wr=c.wr;this.fresh=c.fresh;this.gen=c.gen;this.o.set(c.o);this.fo.set(c.fo);this.fx=c.fx;this.f.set(c.f);this.g.set(c.g);this.r.set(c.r);this.a.set(c.a);
this.d.set(c.d);this.yv=c.yv;this.ev=c.ev;this.jmp=c.jmp;this.b=c.b;return this;}
copy(){return new MkSqP().take(this);}
}
const mkCl=(x,lo,hi)=>(x<lo?lo:x>hi?hi:x);
class MkTim{
constructor(host,init,ti,par){
this.h=host;this.ti=ti;this.par=par;this.cv=4;this.cu=4;this.ea=1;this.p=null;this.T=mkT();this.V=[];for(let i=0;i<MK_POOL;i++)this.V.push(new MkVoice(i));
this.keys=[];this.ord=0;this.lastPitch=-1;this.lineId=-1;this.nctr=0;this.lctr=0;this.lr1=0;this.lr2=0;this.smRun=true;
this.g1=0;this.g2=0;this.gsh1=0;this.gsh2=0;this.ag=0;
this.E1={};this.E2={};this.E3={};this.st={w1:0,w2:0,mod:0,ft:0,gate:0,f2t:0,fr:0,dt:0};
this.sm=null;this.bend=0;this.bendT=0;this.bendR=0;this.modw=0;this.modT=0;this.modLive=false;
this.wr=new Float64Array(CR);this.ob=new Float64Array(CR);this.o2b=new Float64Array(CR);this.fbA=new Float64Array(CR);this.fbB=new Float64Array(CR);this.fbD=new Float64Array(CR);
this.wr2=new Float64Array(2*CR);this.ob2=new Float64Array(2*CR);this.o2b2=new Float64Array(2*CR);this.hs2=new Float64Array(2*CR);this.hq2=new Float64Array(2*CR);
this.oL=new Float32Array(CR);this.oR=new Float32Array(CR);this.nL=new Float32Array(CR);this.nR=new Float32Array(CR);
this.sxOn=false;this.sxN=0;this.sxT=0;this.sxPend=null;this.sxkN=0;this.blk=0;
this.scopeOn=false;this.scopeNext=0;this.tap='';this.lim=0;this.mw0=0;this.cutB=0;this.resB=0;this.lvlB=0;this.plB=1;this.prB=0;this.kCut=NaN;this.kRes=NaN;this.kLvl=NaN;this.kPan=NaN;this.lfK=[NaN,NaN,NaN,NaN,0,NaN,NaN,NaN,NaN,0];
this.pc=[0,1,2,3].map(()=>({s:0,d:0,si:0}));this.pAct=[];this.pRun=true;this.xL2g=0;this.wReq=[];
this.sq=new MkSqP();this.sqO=new Int8Array(32);this.sqN=16;this.sqD=new Float64Array(16);this.sqC=4;this.sqE=[];this.sqGen=0;this.sqDirty=true;
this.sqSig=null;this.sqEv=0;this.sqFi=1;this.sqFo=0;this.sqEo=null;this.sqOn=false;this.sqV=false;this.sqPt=false;this.sqEg=0;this.sqL=0;this.sqPm=0;this.sqLoop=true;this.sqKs=1;this.rec=null;this.vc1=0;this.vc2=0;this.vw2=0;
this.lb=null;this.lbT=null;this.lbR=null;this.lbS=null;this.lbN=0;this.lbRm=0;
this.load(init||null);
this.pInit();
}
lkVM(v,p){const x=v.pvM?v.pvM[p]:NaN;if(x===x)return x;return this.lb?this.lb[p]:NaN;}
lkStartM(v,e,from){
const ti=this.ti;let pv=null;
if(e&&e.length>9){const n=Math.min(16,e[8]|0);
for(let j=0;j<n;j++){const i=e[9+2*j],x=e[10+2*j],p=i<0?-1-i:i;
if(!(x===x)||typeof x!=='number'||!(p>=0&&p<PV_M)){this.par.lkBad=(this.par.lkBad|0)+1;continue;}
if(PVMT[p]!==ti)continue;(pv||(pv=new Float32Array(PV_M).fill(NaN)))[p]=x;}}
if(this.lbN)for(let p=0;p<PV_M;p++){const y=this.lb[p];if(y===y&&!PVMb[p]&&PVMT[p]===ti&&(!pv||pv[p]!==pv[p]))(pv||(pv=new Float32Array(PV_M).fill(NaN)))[p]=y;}
v.pvM=pv;v.lkE1=v.lkE2=v.lkE3=null;v.lkPi=null;v.lkBend=NaN;
if(!pv&&!this.lbN){v.lkS=null;return;}
if(!v.lkS){v.lkS=new MkSm();v.lkC=new Float64Array(9).fill(NaN);}
this.lkOvM(v);
const T=this.T,W=MKW,I=PVMI[ti],val=(f,b)=>{const p=I[f];if(p==null)return b;const x=this.lkVM(v,p);return x===x?x:b;};
let e1=false,e2=false,e3=false;
for(let p=0;p<PV_M;p++){if(PVMT[p]!==ti)continue;const x=this.lkVM(v,p);if(!(x===x))continue;const f=PVMF[p];
if(f.startsWith('e1.'))e1=true;else if(f.startsWith('e2.'))e2=true;else if(f.startsWith('e3.'))e3=true;
else if(f==='p')(v.lkPi||(v.lkPi=new Float64Array(4).fill(NaN)))[PVMJ[p]]=Math.max(-63,Math.min(63,x));
else if(f==='bend')v.lkBend=x;
else if(f==='porta'&&from>=0){const pt=W.porta(Math.round(x));v.gc=pt>0?1-Math.exp(-CR/(pt/Math.LN10*SR)):1;}}
if(e1){v.lkE1=Object.assign({},this.E1);mkEnvC(v.lkE1,W.atk(val('e1.a',T.e1.a)),W.dec(val('e1.d',T.e1.d)),W.sus(val('e1.s',T.e1.s)),W.dec(val('e1.r',T.e1.r)));}
if(e2){v.lkE2=Object.assign({},this.E2);mkEnvC(v.lkE2,W.atk(val('e2.a',T.e2.a)),W.dec(val('e2.d',T.e2.d)),W.sus(val('e2.s',T.e2.s)),W.dec(val('e2.r',T.e2.r)));}
if(e3){v.lkE3=Object.assign({},this.E3);mkEnvC(v.lkE3,W.atk(val('e3.a',T.e3.a)),W.dec(val('e3.d',T.e3.d)),W.sus(val('e3.s',T.e3.s)),W.dec(val('e3.r',T.e3.r)));}
}
lkSmV(v){
const S=v.lkS,s=this.sm,C=v.lkC,o=v.lkO;
S.cut=o[0]===o[0]?o[0]:s.cut;S.res=o[1]===o[1]?o[1]:s.res;S.eg=o[2]===o[2]?o[2]:s.eg;S.fvel=o[3]===o[3]?o[3]:s.fvel;S.kbd=o[4]===o[4]?o[4]:s.kbd;
S.c1=o[5]===o[5]?o[5]:s.c1;S.c2=o[6]===o[6]?o[6]:s.c2;S.m1=o[7]===o[7]?o[7]:s.m1;S.m2=o[8]===o[8]?o[8]:s.m2;S.mn=o[9]===o[9]?o[9]:s.mn;
S.lvl=o[10]===o[10]?o[10]:s.lvl;S.pan=o[11]===o[11]?o[11]:s.pan;S.avel=o[12]===o[12]?o[12]:s.avel;S.akbd=o[13]===o[13]?o[13]:s.akbd;S.tune=o[14]===o[14]?o[14]:s.tune;
S.trans=o[15]===o[15]?o[15]:s.trans;S.semi=o[16]===o[16]?o[16]:s.semi;S.fine=o[17]===o[17]?o[17]:s.fine;S.vib=o[18]===o[18]?o[18]:s.vib;S.tu=o[19]===o[19]?o[19]:s.tu;
S.f2c=o[20]===o[20]?o[20]:s.f2c;S.f2r=o[21]===o[21]?o[21]:s.f2r;S.f2e=o[22]===o[22]?o[22]:s.f2e;S.f2v=o[23]===o[23]?o[23]:s.f2v;S.f2k=o[24]===o[24]?o[24]:s.f2k;S.fb=o[25]===o[25]?o[25]:s.fb;S.da=o[26]===o[26]?o[26]:s.da;
if(S.cut!==C[0]){C[0]=S.cut;C[1]=69+12*Math.log2(MKW.cutHz(S.cut)/440);}
if(S.res!==C[2]){C[2]=S.res;C[3]=MKW.resK(Math.max(0,Math.min(127,S.res)));}
if(S.lvl!==C[4]){C[4]=S.lvl;C[5]=MKW.ampG(Math.max(0,S.lvl));}
if(S.pan!==C[6]){C[6]=S.pan;const px=(Math.max(-63,Math.min(63,S.pan))+63)/126*1.5707963267948966;C[7]=Math.cos(px);C[8]=Math.sin(px);}
return S;
}
lkOvM(v){
const o=v.lkO||(v.lkO=new Float64Array(27));o.fill(NaN);
for(let p=this.ti?PV_M/2:0,e=this.ti?PV_M:PV_M/2;p<e;p++){const j=PVMS[p];if(j<0)continue;const x=this.lkVM(v,p);if(!(x===x))continue;o[j]=x;if(j===19)o[17]=MKW.fine2(x);}
}
lbEvM(p,x,r){
if(!this.lb){this.lb=new Float32Array(PV_M).fill(NaN);this.lbT=new Float32Array(PV_M).fill(NaN);this.lbR=new Int32Array(PV_M);this.lbS=new Float32Array(PV_M);this.lbN=0;this.lbRm=0;}
for(const v of this.V)if(v.on&&v.pvM&&v.lkPr&&v.lkPr[p]){v.pvM[p]=NaN;v.lkPr[p]=0;}
const was=this.lb[p],ramp=r>0&&PVMb[p]&&PVMF[p]!=='p';
const base=()=>{const q=PVM[p].split('.').slice(3);let o=this.T;for(const k of q)o=o==null?null:o[k];return typeof o==='number'?o:0;};
if(x===x){if(was!==was)this.lbN++;if(ramp){const a=was===was?was:base();if(!(this.lbR[p]>0))this.lbRm++;this.lb[p]=a;this.lbT[p]=x;this.lbR[p]=r;this.lbS[p]=(x-a)/r;}else{if(this.lbR[p]>0){this.lbR[p]=0;this.lbRm--;}this.lb[p]=x;}}
else if(was===was){if(ramp){if(!(this.lbR[p]>0))this.lbRm++;this.lbT[p]=NaN;this.lbR[p]=r;this.lbS[p]=(base()-was)/r;}else{this.lb[p]=NaN;this.lbN--;if(this.lbR[p]>0){this.lbR[p]=0;this.lbRm--;}}}
else return;
if(PVMF[p]==='p')for(const v of this.V)if(v.on&&!v.ghost){const y=this.lkVM(v,p);if(y===y||v.lkPi)(v.lkPi||(v.lkPi=new Float64Array(4).fill(NaN)))[PVMJ[p]]=y;}
if(PVMb[p])for(const v of this.V)if(v.on&&!v.ghost){if(!v.lkS){v.lkS=new MkSm();v.lkC=new Float64Array(9).fill(NaN);}this.lkOvM(v);}
}
lbStepM(){
const lb=this.lb;
for(let p=0;p<PV_M;p++){const r=this.lbR[p];if(!(r>0))continue;
if(r<=CR){this.lbR[p]=0;this.lbRm--;const t=this.lbT[p];if(t===t)lb[p]=t;else{lb[p]=NaN;this.lbN--;}}else{this.lbR[p]=r-CR;lb[p]+=this.lbS[p]*CR;}}
for(const v of this.V)if(v.on&&!v.ghost&&v.lkS)this.lkOvM(v);
}
lkRepM(){const o=[];for(const v of this.V)if(v.on&&!v.ghost){const S=v.lkS?v.lkS:this.sm;o.push({ti:this.ti,id:v.id,note:v.note,own:!!v.lkS,cut:S.cut,cutHz:MKW.cutHz(S.cut),lvl:S.lvl,pi:v.lkPi?Array.from(v.lkPi):null,e2:!!v.lkE2});}return o;}
pInit(){const P=this.T.p,A=this.pAct;A.length=0;for(let k=0;k<4;k++){const c=this.pc[k];c.s=Math.max(0,Math.min(8,Math.round(P[k].s)));c.d=Math.max(0,Math.min(9,Math.round(P[k].d)));c.si=P[k].i;if(c.si!==0)A.push(k);}}
pStep(){
if(!this.pRun)return;this.pRun=false;
const P=this.T.p,C=this.pc,A=this.pAct;A.length=0;
for(let k=0;k<4;k++){
const t=P[k],c=C[k],s=Math.max(0,Math.min(8,Math.round(t.s))),d=Math.max(0,Math.min(9,Math.round(t.d))),same=s===c.s&&d===c.d,tg=same?t.i:0;
if(c.si!==tg){const e=tg-c.si;c.si=e<1e-6&&e>-1e-6?tg:c.si+e*MK_SM;}
if(!same&&c.si<1e-3&&c.si>-1e-3){c.si=0;c.s=s;c.d=d;}
if(c.si!==0)A.push(k);
if(c.si!==tg||!same)this.pRun=true;
}
}
l2x(x){return MKW.lfoHz(Math.max(0,Math.min(127,this.T.l2.f+x)));}
need(n){
const f=currentFrame,q=this.wReq[n];if(q!=null&&f-q<SR)return;this.wReq[n]=f;
try{this.h.port.postMessage({mkwNeed:n});}catch(e){}
}
load(tt){
const t=tt&&typeof tt==='object'?tt:null,T=mkT();
if(t)for(const k in T){const x=t[k];if(x==null)continue;
if(k==='p'){if(Array.isArray(x))for(let j=0;j<4;j++){const q=x[j];if(q&&typeof q==='object')for(const f of['s','d','i'])if(typeof q[f]==='number'&&isFinite(q[f]))T.p[j][f]=q[f];}continue;}
if(k==='seq'){mkSqLoad(T.seq,x);continue;}
if(typeof T[k]==='object'){for(const j in T[k])if(typeof x[j]==='number'&&isFinite(x[j]))T[k][j]=x[j];}else if(typeof x==='number'&&isFinite(x))T[k]=x;}
const sounding=this.V.some(v=>v.on&&!v.ghost),oldSt=this.st,re=MK_REASSIGN,T0=this.T;
const reas=sounding&&(T.asg!==T0.asg||T.prio!==T0.prio||T.trig!==T0.trig);
this.T=T;this.derive();this.smRun=true;this.pRun=true;this.sqDirty=true;
const ns=this.structOf();
if(sounding&&!reas&&(ns.w1!==oldSt.w1||ns.w2!==oldSt.w2||ns.mod!==oldSt.mod||ns.ft!==oldSt.ft||ns.gate!==oldSt.gate||ns.f2t!==oldSt.f2t||ns.fr!==oldSt.fr||ns.dt!==oldSt.dt))this.structXf(ns);
else this.setStruct(ns);
if(!this.sm)this.smInit();
void re;return reas;
}
set(o){
const T=this.T;let st=false,reas=false,env=false;this.smRun=true;
for(const path in o){
const v=+o[path];if(!isFinite(v))continue;
const q=path.split('.');if(q[0]!=='t'||q[1]!==String(this.ti))continue;
const k1=q[2],k2=q[3];
if(k1==='p'){const P=T.p[+k2],f=q[4];if(P&&(f==='s'||f==='d'||f==='i')){P[f]=v;this.pRun=true;}continue;}
if(k1==='seq'){mkSqSet(T.seq,q.slice(3),v);this.sqDirty=true;continue;}
if(k2!=null){if(!T[k1]||typeof T[k1]!=='object')continue;T[k1][k2]=v;}else{if(!(k1 in T)||typeof T[k1]==='object')continue;T[k1]=v;}
const key=k2!=null?k1+'.'+k2:k1;
if(MK_STRUCT[key])st=true;if(MK_REASSIGN[key])reas=true;if(k1==='e1'||k1==='e2'||k1==='e3'||k1==='l1'||k1==='l2'||k1==='porta')env=true;
}
if(env||reas)this.derive();
if(st){const ns=this.structOf(),s0=this.st;if(ns.w1!==s0.w1||ns.w2!==s0.w2||ns.mod!==s0.mod||ns.ft!==s0.ft||ns.gate!==s0.gate||ns.f2t!==s0.f2t||ns.fr!==s0.fr||ns.dt!==s0.dt){if(this.V.some(v=>v.on&&!v.ghost))this.structXf(ns);else this.setStruct(ns);}}
return reas;
}
sounding(){return this.V.some(v=>v.on&&!v.ghost);}
structOf(){const T=this.T,r=x=>Math.round(x);const f2t=mkCl(r(T.f2.type),0,4);return{w1:r(T.o1.w),w2:r(T.o2.w),mod:r(T.o2.mod),ft:r(T.f.type),gate:r(T.a.gate),f2t,fr:f2t>0?mkCl(r(T.fr),0,3):0,dt:mkCl(r(T.drv.typ),0,3)};}
setStruct(ns){this.st=ns;for(const v of this.V)if(v.on&&!v.ghost&&!(this.sxOn&&v.sxo))v.st=ns;}
derive(){
const T=this.T,W=MKW;
mkEnvC(this.E1,W.atk(T.e1.a),W.dec(T.e1.d),W.sus(T.e1.s),W.dec(T.e1.r));
mkEnvC(this.E2,W.atk(T.e2.a),W.dec(T.e2.d),W.sus(T.e2.s),W.dec(T.e2.r));
mkEnvC(this.E3,W.atk(T.e3.a),W.dec(T.e3.d),W.sus(T.e3.s),W.dec(T.e3.r));
const pt=W.porta(Math.round(T.porta));
this.gc=pt>0?1-Math.exp(-CR/(pt/Math.LN10*SR)):1;
}
smTarget(o){
const T=this.T;o=o||new MkSm();
o.cut=T.f.cut;o.res=T.f.res;o.eg=T.f.eg;o.fvel=T.f.vel;o.kbd=T.f.kbd;o.c1=T.o1.c1;o.c2=T.o1.c2;o.m1=T.mix.o1;o.m2=T.mix.o2;o.mn=T.mix.n;
o.lvl=T.a.lvl;o.pan=T.a.pan;o.avel=T.a.vel;o.akbd=T.a.kbd;o.tune=T.tune;o.trans=T.trans;o.semi=T.o2.semi;o.fine=MKW.fine2(T.o2.tune);o.vib=T.vib;o.tu=T.o2.tune;
o.f2c=T.f2.cut;o.f2r=T.f2.res;o.f2e=T.f2.eg;o.f2k=T.f2.kbd;o.f2v=T.f2.vel;o.fb=T.fbal;o.da=T.drv.amt;
return o;
}
smInit(){this.sm=this.smTarget();}
smStep(){
if(!this.smRun)return;
const t=this.smTarget(this.smT||(this.smT=new MkSm())),s=this.sm,f=mkSmF;MK_MV=false;
s.cut=f(s.cut,t.cut);s.res=f(s.res,t.res);s.eg=f(s.eg,t.eg);s.fvel=f(s.fvel,t.fvel);s.kbd=f(s.kbd,t.kbd);s.c1=f(s.c1,t.c1);s.c2=f(s.c2,t.c2);
s.m1=f(s.m1,t.m1);s.m2=f(s.m2,t.m2);s.mn=f(s.mn,t.mn);s.lvl=f(s.lvl,t.lvl);s.pan=f(s.pan,t.pan);s.avel=f(s.avel,t.avel);s.akbd=f(s.akbd,t.akbd);
s.tune=f(s.tune,t.tune);s.trans=f(s.trans,t.trans);s.semi=f(s.semi,t.semi);s.fine=f(s.fine,t.fine);s.vib=f(s.vib,t.vib);s.tu=f(s.tu,t.tu);
s.f2c=f(s.f2c,t.f2c);s.f2r=f(s.f2r,t.f2r);s.f2e=f(s.f2e,t.f2e);s.f2k=f(s.f2k,t.f2k);s.f2v=f(s.f2v,t.f2v);s.fb=f(s.fb,t.fb);s.da=f(s.da,t.da);
this.smRun=MK_MV;
}
wheel(o){
if(o.bend!=null&&isFinite(o.bend)){this.bendT=Math.max(-1,Math.min(1,+o.bend));this.bendR=o.ret>0?Math.abs(this.bend)/Math.max(1,o.ret*SR/CR):0;}
if(o.mod!=null&&isFinite(o.mod)){this.modT=Math.max(0,Math.min(1,+o.mod));this.modLive=true;}
if(o.mw0!=null&&isFinite(o.mw0)){this.mw0=Math.max(0,Math.min(1,+o.mw0));if(!this.modLive){this.modT=this.mw0;}}
if(o.reset){this.modLive=false;this.modT=this.mw0;}
}
sqPrep(){
this.sqDirty=false;
const S=this.T.seq,r=this.rec,L=mkCl(Math.round(S.last),1,16),ty=r?0:mkCl(Math.round(S.type),0,3),O=this.sqO;let n=0;
for(let s=0;s<L;s++)O[n++]=ty===1?L-1-s:s;
if(ty===2)for(let s=L-2;s>=1;s--)O[n++]=s;else if(ty===3)for(let s=L-1;s>=0;s--)O[n++]=s;
this.sqN=n;this.sqLoop=!!r||S.run>=.5;this.sqKs=mkCl(Math.round(S.ks),0,2);
const on=(S.on>=.5||!!r)&&this.par.mode!==3,wasV=this.sqV;
this.sqV=this.sqKs===2;this.sqEv++;
if(this.sqV!==wasV&&this.sqSig!=null&&this.sounding()){
if(this.sqV){for(const v of this.V)if(v.on){v.sq=v.sq?v.sq.take(this.sq):this.sq.copy();const c=v.sxo;if(c&&c.on)c.sq=c.sq?c.sq.take(this.sq):this.sq.copy();}}
else{let vo=null;for(const v of this.V)if(v.on&&!v.ghost&&v.sq&&(!vo||v.age>vo.age))vo=v;if(vo)this.sq.take(vo.sq);}
}
const E=[],seen=new Set();let sl=null,sig=on?'on':'off';
for(let k=2;k>=0;k--){
const Q=S.q[k],tg=Math.round(Q.k);if(!(tg>=1&&tg<MK_SQN)||seen.has(tg)||(r&&r.k===k))continue;seen.add(tg);
if(tg===2){sl=Q;continue;}
const R=MKW.sqR(tg),c=new Float64Array(16);for(let s=0;s<16;s++)c[s]=mkCl(+Q.v[s]||0,-R,R);
E.push({k,tg,m:Math.round(Q.m)===0?0:1,R,v:Q.v,c});sig+='|'+k+':'+tg;
}
if(sig!==this.sqSig){
const was=this.sqSig!=null&&this.sqSig.startsWith('on'),snd=this.sounding();
if(snd&&was){this.sqFo=1;this.sqEo=this.sqE;}else{this.sqFo=0;this.sqEo=null;}
this.sqFi=snd&&on&&this.sqSig!=null?0:1;this.sqSig=sig;this.sqGen++;
}
this.sqOn=on||this.sqFo>0;
this.sqPt=false;this.sqEg=0;this.sqL=0;this.sqPm=0;
if(this.sqOn)for(const q of this.sqFo>0&&this.sqEo?E.concat(this.sqEo):E){const tg=q.tg;
if(tg===3)this.sqPt=true;else if(tg>=17&&tg<=20)this.sqEg|=1;else if(tg>=21&&tg<=24)this.sqEg|=2;else if(tg===25)this.sqL|=1;else if(tg===26)this.sqL|=2;else if(tg>=27&&tg<=30)this.sqPm|=1<<(tg-27);else if(tg>=37&&tg<=40)this.sqEg|=4;}
this.sqE=on?E:[];
const res=Math.round(S.res);let C=0;
for(let s=0;s<16;s++)this.sqD[s]=MKW.SRES[mkCl(res+(sl&&this.sqOn?Math.round(mkCl(sl.v[s],-6,6)):0),0,15)]*4;
for(let j=0;j<n;j++)C+=this.sqD[O[j]];
this.sqC=C;
}
sqAdv(H,nb,abs,b){
const O=this.sqO,n=this.sqN,D=this.sqD;
if(H.j>=n){H.j%=n;H.u=0;}
if(abs){
if(!this.sqLoop&&b>=this.sqC){H.j=n-1;H.u=D[O[n-1]];H.done=true;}
else if(!this.sqLoop&&b<0){H.j=0;H.u=0;H.done=false;}
else{let x=((b%this.sqC)+this.sqC)%this.sqC,j=0;while(j<n-1&&x>=D[O[j]]){x-=D[O[j]];j++;}H.j=j;H.u=x;H.done=false;}
if(H.b===H.b&&Math.abs(b-H.b-nb)>1e-3)H.jmp=true;H.b=b;
const cy=Math.floor(b/this.sqC);if(H.st>=0&&(H.j!==H.jj||cy!==H.cy))this.sqHist(H,O[H.j]);if(cy!==H.cy)H.wr++;H.cy=cy;
}else if(!H.done){
H.u+=nb;
while(H.u>=D[O[H.j]]){H.u-=D[O[H.j]];H.j++;if(H.j>=n){if(this.sqLoop){H.j=0;H.wr++;}else{H.j=n-1;H.u=D[O[n-1]];H.done=true;break;}}this.sqHist(H,O[H.j]);}
}
if(H.st<0)this.sqHist(H,O[H.j]);H.jj=H.j;
}
sqHist(H,s){H.st=s;if(H.h.length>=64)H.h.shift();H.h.push(s+1);}
sqVal(H){
if(H.gen!==this.sqGen){
if(this.sqFo>0&&H.gen>=0){H.fo.set(H.o);H.fx=1;}else H.fx=0;
H.o.fill(0);H.gen=this.sqGen;H.a.fill(0);H.f.fill(0);H.g.fill(0);H.r.fill(1);H.d.fill(0);H.yv=0;
}
if(H.fx>0){const fo=H.fo;for(let i=0;i<=MK_SQN;i++)if(fo[i]!==0)H.o[i]=0;}
const O=this.sqO,n=this.sqN,E=this.sqE,s=O[H.j],end=H.done||(!this.sqLoop&&H.j===n-1),fi=this.sqFi;
const s2=O[H.j+1<n?H.j+1:0],fr=H.u/this.sqD[s],fresh=H.fresh,jp=H.jmp||H.ev!==this.sqEv;H.fresh=false;H.jmp=false;H.ev=this.sqEv;
for(let e=0;e<E.length;e++){
const q=E[e],k=q.k,c=q.c,a=c[s];let x;
if(q.m===0){
x=end?a:a+(c[s2]-a)*(fr>1?1:fr);
const bit=1<<k;let dd=H.d[k];
if(fresh||!(H.yv&bit))dd=0;else if(jp)dd=H.a[k]-x;
if(dd!==0){x+=dd;dd*=MK_SQD;if(dd<1e-7&&dd>-1e-7)dd=0;}
H.d[k]=dd;H.yv|=bit;H.g[k]=NaN;
}
else if(fresh){x=a;H.f[k]=a;H.g[k]=a;H.r[k]=1;}
else{
if(a!==H.g[k]){H.f[k]=H.a[k];H.g[k]=a;H.r[k]=0;}
if(H.r[k]<1){H.r[k]+=MK_SQR;if(H.r[k]>1)H.r[k]=1;}
x=H.f[k]+(H.g[k]-H.f[k])*H.r[k];
}
H.a[k]=x;if(fi<1)x*=fi;H.o[q.tg]=x;if(q.tg===5)H.o[MK_SQN]=q.m===0?x:a;
}
if(H.fx>0){H.fx-=MK_SQF;const w=H.fx>0?H.fx:0,fo=H.fo;for(let i=0;i<=MK_SQN;i++)if(fo[i]!==0){H.o[i]+=fo[i]*w;if(w===0)fo[i]=0;}}
}
sqEnv(v,n,so){
const st=n?v.e2s:v.e1s,b=n?21:17,e=n?this.T.e2:this.T.e1,da=so[b],dd=so[b+1],ds=so[b+2],dr=so[b+3];
let Ev=n?v.sqE2:v.sqE1,on=n?v.sqO2:v.sqO1;const ps=n?v.sqS2:v.sqS1;
if(st!==ps||(st===3&&ds!==(n?v.sqU2:v.sqU1))){
const any=da||dd||ds||dr,W=MKW;
if(st===ps&&on&&any){const sv=W.sus(mkCl(e.s+ds,0,127));Ev.s=sv;Ev.dT=sv-MK_RD;}
else if(any){if(!Ev)Ev={};mkEnvC(Ev,W.atk(mkCl(e.a+da,0,127)),W.dec(mkCl(e.d+dd,0,127)),W.sus(mkCl(e.s+ds,0,127)),W.dec(mkCl(e.r+dr,0,127)));on=true;}
else on=false;
if(n){v.sqE2=Ev;v.sqS2=st;v.sqU2=ds;v.sqO2=on;}else{v.sqE1=Ev;v.sqS1=st;v.sqU1=ds;v.sqO1=on;}
}
return on?Ev:n?this.E2:this.E1;
}
sqPar(tg){const p=MK_SQP[tg],T=this.T;if(!p)return 0;return p[0]==='p'?T.p[+p[1]].i:p.length===1?T[p[0]]:T[p[0]][p[1]];}
sqHold(){if(!this.sqV)return this.sq;let vo=null;for(const v of this.V)if(v.on&&!v.ghost&&v.sq&&(!vo||v.age>vo.age))vo=v;return vo?vo.sq:this.sq;}
sqTick(frame,nb){
if(this.sqDirty)this.sqPrep();
if(this.sqFi<1){this.sqFi+=MK_SQF;if(this.sqFi>1)this.sqFi=1;}
if(this.sqFo>0){this.sqFo-=MK_SQF;if(this.sqFo<=0){this.sqFo=0;this.sqEo=null;this.sqDirty=true;}}
const h=this.h,abs=this.sqKs===0&&h.songStart>=0&&frame>=0;
let b=0;if(abs){b=(frame*ISR-h.songStart)*h.bpm/60;const g=h.sqSong;if(g)b-=g.wrap!=null&&b<g.wrap-1e-9?g.prev:g.off;}
this.sqAdv(this.sq,nb,abs,b);
if(this.sqOn&&!this.sqV)this.sqVal(this.sq);
}
recMsg(m){
if(!m||m.cancel){if(this.rec){this.rec=null;this.sqDirty=true;}return;}
const tg=m.tg|0;if(!(tg>=1&&tg<MK_SQN)||tg===2||this.par.mode===3)return;
if(this.sqDirty)this.sqPrep();
const H0=this.sqHold();let H=this.sq;
if(Math.round(this.T.seq.ks)!==0){H=new MkSqP();H.j=H0.j<this.sqN?H0.j:0;H.u=H0.u;}
this.rec={k:mkCl(m.k|0,0,2),tg,base:+m.base||0,H,own:H!==this.sq,cur:-1,s0:-1,w:0,v:this.T.seq.q[mkCl(m.k|0,0,2)].v.slice(),R:MKW.sqR(tg)};
this.sq.done=false;for(const v of this.V)if(v.sq)v.sq.done=false;
this.sqDirty=true;
}
recStep(nb){
const r=this.rec;if(this.sqDirty)this.sqPrep();
if(r.own)this.sqAdv(r.H,nb,false,0);
const s=this.sqO[r.H.j<this.sqN?r.H.j:0];
if(r.cur>=0&&(s<r.cur||r.H.wr!==r.w)){
this.rec=null;this.sqDirty=true;
try{this.h.port.postMessage({mkRecDone:{ti:this.ti,k:r.k,tg:r.tg,v:r.v,from:r.s0+1,to:r.cur+1}});}catch(e){}
return;
}
if(r.s0<0){r.s0=s;r.w=r.H.wr;}r.cur=s;
r.v[s]=mkCl(Math.round(this.sqPar(r.tg)-r.base),-r.R,r.R);
}
sqInfo(){if(this.sqDirty)this.sqPrep();const H=this.sqHold();return{on:this.sqOn&&!this.rec?1:0,run:this.busy()||this.rec||(this.sqKs===0&&this.h.songStart>=0)?1:0,step:this.sqO[H.j<this.sqN?H.j:0]+1,done:H.done,rem:H.done?1e9:this.sqD[this.sqO[H.j<this.sqN?H.j:0]]-H.u,nx:(H.done?this.sqO[H.j<this.sqN?H.j:0]:H.j+1<this.sqN?this.sqO[H.j+1]:this.sqLoop?this.sqO[0]:this.sqO[H.j<this.sqN?H.j:0])+1,rec:this.rec?{k:this.rec.k,tg:this.rec.tg,step:this.rec.cur+1}:null,vals:Array.from(H.a)};}
busy(){if(this.keys.length)return true;for(const v of this.V)if(v.on)return true;return false;}
count(){let n=0;for(const v of this.V)if(v.on&&!v.ghost)n++;return n;}
maxV(){return this.cv;}
uniN(){return this.cu;}
free(){
for(const v of this.V)if(!v.on&&!v.sxo)return v;
for(const v of this.V)if(!v.on)return v;
let b=null;for(const v of this.V)if(v.fade>0&&(!b||v.fadeG<b.fadeG))b=v;
if(!b){b=this.V[0];for(const v of this.V)if(v.age<b.age)b=v;}
this.kill(b);return b;
}
kill(v){v.on=false;const id=v.id;v.id=-1;this.endCheck(id);}
endCheck(id){this.par.endCheck(id);}
holds(id){if(this.keys.some(k=>k.id===id))return true;for(const v of this.V)if(v.on&&v.id===id)return true;return false;}
fadeOut(v,n){if(v.fade>0&&v.fade<=n)return;v.fade=n;v.fadeN=n/CR*(v.fadeG>0?1/v.fadeG:1)*CR;}
steal(v){this.fadeOut(v,MK_STEAL);v.gate=false;}
start(v,k,from,retrig){
const T=this.T,fresh=!v.on||v.ghost;
if(fresh){
const sq=v.sq;Object.assign(v,new MkVoice(v.i));v.on=true;
v.sq=sq||(this.sqOn&&this.sqV?new MkSqP():null);if(v.sq)v.sq.init();
v.rng=mkHash(this.par.seed,1+this.ti,++this.nctr);v.sr=(v.rng^0x5bd1e995)>>>0||7;v.rn=(v.rng^0x2545f491)>>>0||3;
v.t1=mkRnd(v);v.t2=mkRnd(v);v.sh1=mkRnd(v)*2-1;v.sh2=mkRnd(v)*2-1;v.os=k.note+T.trans+T.tune/100>=MK_OSN;
if(this.par.notePh)this.par.notePh(this.ti,k.id,v);
}else if(retrig){
if(T.e1.rst>=.5){v.e1=0;}if(T.e2.rst>=.5){v.e2=0;v.aA=-1;}if(T.e3.rst>=.5)v.e3=0;
if(v.sq)v.sq.reset();
}
if(fresh)v.vm=this.ti===0&&this.par.mode===3?1:0;
v.id=k.id;v.note=k.note;v.vel=k.vel;v.ord=k.ord;v.gate=true;v.age=++this.ag;v.st=this.st;v.fade=0;v.fadeG=1;
if(fresh||retrig){v.e1s=1;v.e2s=1;v.e3s=1;if(T.l1.ks===2)v.l1=0;if(T.l2.ks===2)v.l2=0;}
v.target=k.tp;v.pitch=from>=0?from:k.tp;v.gc=from>=0?this.gc:1;v.gl=from>=0;v.sqPv=-1;
if(k.lk||this.lbN||v.lkS)this.lkStartM(v,k.lk||null,from);
this.lastPitch=k.tp;
}
keyReset(){if(this.T.l1.ks===1)this.g1=0;if(this.T.l2.ks===1)this.g2=0;
if(Math.round(this.T.seq.ks)!==0){if(this.V.some(v=>v.on))this.sq.reset();else this.sq.init();}}
rank(a,b){const pr=Math.round(this.T.prio);return pr===1?a.note-b.note:pr===2?b.note-a.note:b.ord-a.ord;}
noteOn(id,note,vel,lk){
if(!this.par.arp&&!this.keys.length&&!this.V.some(v=>v.on&&v.gate&&!v.ghost))this.keyReset();
const k={id,note,vel,ord:++this.ord,tp:this.par.tuned(note),lk:lk||null};
this.keys.push(k);
if(this.ea===1)this.polyOn(k,0);else this.monoSel(true);
}
gated(){return this.V.filter(v=>v.on&&v.gate&&!v.ghost&&v.fade===0);}
polyOn(k,finN){
const cap=this.maxV(),G=this.gated(),pr=Math.round(this.T.prio);
if(G.length>=cap){
let victim=null;
if(pr===0&&this.par.lim_>=2){for(const v of G)if(!victim||v.e2<victim.e2)victim=v;}
else if(pr===0){for(const v of G)if(!victim||v.ord<victim.ord)victim=v;}
else if(pr===1){for(const v of G)if(!victim||v.note>victim.note)victim=v;if(victim&&k.note>=victim.note)victim=null;}
else{for(const v of G)if(!victim||v.note<victim.note)victim=v;if(victim&&k.note<=victim.note)victim=null;}
if(!victim)return null;
this.steal(victim);
}
let v=null;for(const x of this.V)if(x.on&&!x.ghost&&x.fade===0&&!x.gate&&x.note===k.note)v=x;
if(v){const from=(this.gc<1||this.sqPt)&&this.lastPitch>=0?this.lastPitch:-1;this.start(v,k,from===k.tp?-1:from,true);v.fin=finN;v.finN=finN||1;return v;}
const live=this.V.filter(x=>x.on&&!x.ghost&&x.fade===0);
if(live.length>=cap){let q=null;for(const x of live)if(!x.gate&&(!q||x.e2<q.e2))q=x;if(q)this.steal(q);}
v=this.free();const from=(this.gc<1||this.sqPt)&&this.lastPitch>=0&&this.lastPitch!==k.tp?this.lastPitch:-1;
this.start(v,k,from,false);v.fin=finN;v.finN=finN||1;
return v;
}
line(){return this.V.filter(v=>v.on&&!v.ghost&&v.fade===0&&v.isLine);}
monoSel(isNew){
const T=this.T,L=this.line();
if(!this.keys.length){for(const v of L)this.release(v);return;}
const best=this.keys.slice().sort((a,b)=>this.rank(a,b))[0],gatedLine=L.length&&L[0].gate;
if(gatedLine&&L[0].id===best.id)return;
const multi=Math.round(T.trig)===1,oldId=L.length?L[0].id:-1;
if(gatedLine){
const retrig=multi&&isNew&&best.ord===this.ord;
for(const v of L){v.id=best.id;v.note=best.note;v.vel=retrig?best.vel:v.vel;v.ord=best.ord;v.target=best.tp;v.gc=this.gc;v.gl=true;v.sqPv=-1;if(best.lk||v.lkS)this.lkStartM(v,best.lk||null,0);
if(retrig){if(T.e1.rst>=.5)v.e1=0;if(T.e2.rst>=.5){v.e2=0;v.aA=-1;}if(T.e3.rst>=.5)v.e3=0;v.e1s=1;v.e2s=1;v.e3s=1;if(T.l1.ks===2)v.l1=0;if(T.l2.ks===2)v.l2=0;if(v.sq)v.sq.reset();}}
this.lastPitch=best.tp;this.endCheck(oldId);return;
}
const from=multi&&(this.gc<1||this.sqPt)&&this.lastPitch>=0&&this.lastPitch!==best.tp?this.lastPitch:-1;
const n=this.ea===2?this.uniN():1,off=MKW.uni(T.udet,n);
if(L.length===n){for(let u=0;u<n;u++){this.start(L[u],best,from,true);L[u].isLine=true;L[u].udet=off[u];}}
else{
for(const v of L)this.steal(v);
for(let u=0;u<n;u++){const v=this.free();this.start(v,best,from,false);v.isLine=true;v.udet=off[u];v.ug=n>4?.3535533905932738:n>1? .5:1;}
}
this.endCheck(oldId);
}
release(v){v.gate=false;if(v.e1s)v.e1s=4;if(v.e2s)v.e2s=4;if(v.e3s)v.e3s=4;}
noteOff(id){
const i=this.keys.findIndex(k=>k.id===id);
if(i>=0)this.keys.splice(i,1);
if(this.ea!==1){this.monoSel(false);this.endCheck(id);return;}
let had=false;for(const v of this.V)if(v.on&&!v.ghost&&v.id===id&&v.gate){this.release(v);had=true;}
if(!had){this.endCheck(id);return;}
const G=this.gated();if(G.length>=this.maxV())return;
const wait=this.keys.filter(k=>!G.some(v=>v.id===k.id)).sort((a,b)=>this.rank(a,b));
if(wait.length)this.polyOn(wait[0],0);
}
fastOff(id,tau){for(const v of this.V)if(v.on&&v.id===id)this.fadeOut(v,Math.max(64,Math.round(tau*5*SR)));const i=this.keys.findIndex(k=>k.id===id);if(i>=0){this.keys.splice(i,1);}this.endCheck(id);}
killId(id){const i=this.keys.findIndex(k=>k.id===id);if(i>=0)this.keys.splice(i,1);for(const v of this.V)if(v.on&&v.id===id)this.fadeOut(v,96);this.endCheck(id);}
retune(id,note,tau){
const k=this.keys.find(x=>x.id===id),tp=this.par.tuned(note);if(k){k.note=note;k.tp=tp;}
for(const v of this.V)if(v.on&&!v.ghost&&v.id===id){v.note=note;v.target=tp;v.gc=tau>0?1-Math.exp(-CR/(tau*SR)):1;}
}
rescale(){for(const k of this.keys)k.tp=this.par.tuned(k.note);for(const v of this.V)if(v.on&&!v.ghost){const tp=this.par.tuned(v.note);v.pitch+=tp-v.target;v.target=tp;}if(this.lastPitch>=0){const k=this.keys.find(x=>x.ord===this.ord);if(k)this.lastPitch=k.tp;}}
allOff(){const ids=this.keys.map(k=>k.id);this.keys.length=0;for(const v of this.V)if(v.on&&v.gate)this.release(v);for(const id of ids)this.endCheck(id);}
panic(){const ids=this.keys.map(k=>k.id);this.keys.length=0;for(const v of this.V)if(v.on)this.fadeOut(v,64);for(const id of ids)this.endCheck(id);}
handOver(n){
const held=this.keys.slice().sort((a,b)=>a.ord-b.ord).map(k=>({id:k.id,note:k.note,vel:k.vel}));
this.keys.length=0;
const hs=new Set(held.map(x=>x.id));
for(const v of this.V)if(v.on){v.ghost=true;v.gate=false;v.xfo=true;v.noEnd=hs.has(v.id);this.fadeOut(v,n);}
return held;
}
adopt(held,n){
for(const h of held)this.noteOn(h.id,h.note,h.vel);
for(const v of this.V)if(v.on&&!v.ghost){v.fin=n;v.finN=n;}
}
reassign(list,keep,from,soft){
if(soft&&this.ea===this.eaP&&this.par.lim_<2&&this.ksoft(list,from))return;
const old=this.V.filter(v=>v.on&&!v.ghost),byId=new Map();
const att=MKW.atk(this.T.e2.a),n=Math.round(Math.max(.04,Math.min(.5,att))*SR);
const kp=keep&&this.ea===1,hid=kp?new Set(this.keys.map(k=>k.id)):null,hn=kp?new Set((list||this.keys).map(k=>k.note)):null;
for(const v of old){if(kp&&!v.gate&&!hid.has(v.id)&&!hn.has(v.note))continue;
if(!byId.has(v.id))byId.set(v.id,mkClone(v));v.ghost=true;v.xfo=true;v.gate=false;this.fadeOut(v,n);}
let keys=this.keys.slice().sort((a,b)=>a.ord-b.ord);
if(list){const had=new Map(keys.map(k=>[k.id,k]));keys=list.map(g=>{const k=had.get(g.id)||{id:g.id,note:g.note,vel:g.vel,tp:this.par.tuned(g.note)};k.ord=++this.ord;return k;});}
this.keys=[];
for(const k of keys){
this.keys.push(k);
if(this.ea===1){const v=this.polyOn(k,MK_EXF);if(v&&byId.has(k.id))this.inherit(v,byId.get(k.id));else if(v&&from&&from.has(k.id))this.inheritPh(v,from.get(k.id));}
}
if(this.ea!==1&&this.keys.length){
this.monoSel(false);
for(const v of this.line()){const c=byId.get(v.id);if(c)this.inherit(v,c);else if(from&&from.has(v.id))this.inheritPh(v,from.get(v.id));v.fin=MK_EXF;v.finN=MK_EXF;}
}
}
// 4.97.0 (MK1-18/MK3-09): Umverteilung ohne Blende, wenn die Zuweisung gleich bleibt (Einzelwert-Aenderung, nicht beim Laden).
// Poly: dieselbe Auswahl wie polyOn nacheinander (PRIORITAET), weiterklingende Stimmen bleiben unberuehrt, nur Wegfallende blenden aus.
// Mono/Unison: nur wenn die gewaehlte Taste und die Zahl der Stimmen gleich bleiben. Sonst false (alter Weg mit Blende).
ksoft(list,from){
if(this.ea!==1){
if(list)return false;
const L=this.line(),K=this.keys;if(!K.length)return!L.some(v=>v.gate);
if(!L.length||!L[0].gate)return false;
const best=K.slice().sort((a,b)=>this.rank(a,b))[0];return best.id===L[0].id&&L.length===(this.ea===2?this.uniN():1);
}
let keys=this.keys.slice().sort((a,b)=>a.ord-b.ord);
if(list){const had=new Map(keys.map(k=>[k.id,k]));keys=list.map(g=>{const k=had.get(g.id)||{id:g.id,note:g.note,vel:g.vel,tp:this.par.tuned(g.note)};k.ord=++this.ord;return k;});}
const cap=this.maxV(),pr=Math.round(this.T.prio),fin=[];
for(const k of keys){
if(fin.length>=cap){let j=-1;
if(pr===0)j=0;
else{let m=-1;for(let q=0;q<fin.length;q++)if(m<0||(pr===1?fin[q].note>fin[m].note:fin[q].note<fin[m].note))m=q;if(m>=0&&(pr===1?k.note<fin[m].note:k.note>fin[m].note))j=m;}
if(j<0)continue;fin.splice(j,1);}
fin.push(k);
}
const fs=new Map(fin.map(k=>[k.id,k])),G=this.gated(),att=MKW.atk(this.T.e2.a),n=Math.round(Math.max(.04,Math.min(.5,att))*SR);
for(const v of G){const k=fs.get(v.id);if(k)v.ord=k.ord;else{v.ghost=true;v.xfo=true;v.gate=false;this.fadeOut(v,n);}}
this.keys=keys;
for(const k of fin){if(G.some(v=>!v.ghost&&v.id===k.id))continue;const v=this.polyOn(k,MK_EXF);if(v&&from&&from.has(k.id))this.inheritPh(v,from.get(k.id));}
return true;
}
inheritPh(v,c){v.t1=c.t1;v.t2=c.t2;v.sp=c.sp;v.l1=c.l1;v.l2=c.l2;if(c.wn>=0){v.tw=c.tw;v.wn=c.wn;v.wx=0;}}
inherit(v,c){
for(const k of['t1','t2','sp','e1','e1s','e2','e2s','gt','l1','l2','sh1','sh2','s1','s2','s3','s4','pitch','dx','dF','rng','os','o1p','rsc',
'tw','wn','vz1','vz2','rn','ns1','ns2','xL2','q1','q2','q3','q4','du','dv','dc','dT','e3','e3s'])v[k]=c[k];
v.dz.set(c.dz);v.dd.set(c.dd);v.fz.set(c.fz);v.fzN=-1;v.hA=-1;v.bA=-1;v.dgA=-1;if(c.sq)v.sq=c.sq.copy();
v.gA=-1;v.aA=-1;v.mA=-1;
}
structXf(ns){
if(this.sxOn){this.sxPend=ns;return;}
this.sxkN++;
for(const v of this.V)if(v.on&&!v.ghost){
const c=mkClone(v);c.st=v.st;v.sxo=c;v.sxk=this.sxkN;c.sxk=-2;
if(ns.w1!==v.st.w1){const pw=.5*(1-(v.mB||0)),d=wavePhi(ns.w1>2?0:ns.w1,pw)-wavePhi(v.st.w1>2?0:v.st.w1,pw);let t=v.t1+d;t-=Math.floor(t);v.t1=t;}
if(ns.w2!==v.st.w2&&!(ns.mod&2)){const d=wavePhi(ns.w2,.5)-wavePhi(v.st.w2,.5);let t=v.t2+d;t-=Math.floor(t);v.t2=t;}
v.st=ns;
}
this.st=ns;this.sxOn=true;this.sxT=0;this.sxN=0;
}
sxMix(c,v,L,R,off){
const oL=this.oL,oR=this.oR,nL=this.nL,nR=this.nR,E=c.sxE,n=CR;
let oo=0,nn=0,on=0;
for(let i=0;i<n;i++){const a=oL[i],b=oR[i],p=nL[i],d=nR[i];oo+=a*a+b*b;nn+=p*p+d*d;on+=a*p+b*d;}
E[0]=E[0]*SX_EMA+oo;E[1]=E[1]*SX_EMA+nn;E[2]=E[2]*SX_EMA+on;
if(v&&this.sxN===SX_M&&E[2]<0){v.pol=-v.pol;E[2]=-E[2];}
const t=this.sxT,u=1-t,Po=E[0],Pn=E[1],den=u*u*Po+t*t*Pn+2*u*t*E[2],tg_=u*Po+t*Pn;
const sc=tg_>1e-24?(den>tg_/(SX_MAX*SX_MAX)?Math.sqrt(tg_/den):SX_MAX):1;
const a1=u*sc,b1=t*sc,a0=c.sxA,b0=c.sxB,da=(a1-a0)/n,db=(b1-b0)/n;
let ga=a0,gb=b0;
for(let i=0;i<n;i++){ga+=da;gb+=db;L[off+i]+=oL[i]*ga+nL[i]*gb;R[off+i]+=oR[i]*ga+nR[i]*gb;}
c.sxA=a1;c.sxB=b1;
}
idle(n,fr){const T=this.T;this.g1=(this.g1+this.lfoRate(T.l1,T.l1.sync>=.5)*n*ISR)%1;this.g2=(this.g2+this.lfoRate(T.l2,T.l2.sync>=.5)*n*ISR)%1;
if(this.smRun&&this.sm&&!this.par.vocHot()){this.smTarget(this.sm);this.smRun=false;}
const ab=this.sqKs===0&&this.h.songStart>=0&&fr>=0;
if(this.rec||(this.sqKs===0&&this.h.songStart<0)||ab){this.sqTick(ab?fr+n:-1,n*ISR*this.h.bpm/60);if(this.rec)this.recStep(n*ISR*this.h.bpm/60);}}
lfoRate(L,sync){const spb=60/this.h.bpm;return sync?1/(MKW.LSYNC[Math.max(0,Math.min(14,Math.round(L.note)))]*4*spb):MKW.lfoHz(L.f);}
lfoRateC(n,L){
const K=this.lfK,o=n*5,sync=L.sync>=.5,b=this.h.bpm;
if(K[o]!==L.f||K[o+1]!==+sync||K[o+2]!==L.note||K[o+3]!==b){K[o]=L.f;K[o+1]=+sync;K[o+2]=L.note;K[o+3]=b;K[o+4]=this.lfoRate(L,sync);}
return K[o+4];
}
block(Lo,Ro,off,frame){
const T=this.T,h=this.h,step=CR*ISR;
if(!this.sm)this.smInit();
this.smStep();this.blk++;if(this.lbRm)this.lbStepM();
this.sqTick(frame+CR,CR*ISR*h.bpm/60);
{const Sm=this.sm;
if(Sm.cut!==this.kCut){this.kCut=Sm.cut;this.cutB=69+12*Math.log2(MKW.cutHz(Sm.cut)/440);}
if(Sm.res!==this.kRes){this.kRes=Sm.res;this.resB=MKW.resK(Math.max(0,Math.min(127,Sm.res)));}
if(Sm.lvl!==this.kLvl){this.kLvl=Sm.lvl;this.lvlB=MKW.ampG(Math.max(0,Sm.lvl));}
if(Sm.pan!==this.kPan){this.kPan=Sm.pan;const px=(Math.max(-63,Math.min(63,Sm.pan))+63)/126*1.5707963267948966;this.plB=Math.cos(px);this.prB=Math.sin(px);}}
if(this.bendR>0){const d=this.bendT-this.bend;this.bend+=Math.abs(d)<=this.bendR?d:Math.sign(d)*this.bendR;if(this.bend===this.bendT)this.bendR=0;}
else this.bend+=(this.bendT-this.bend)*MK_SM;
this.modw+=(this.modT-this.modw)*MK_SM;
const songT=frame*ISR-h.songStart,spb=60/h.bpm;this.lr1=this.lfoRateC(0,T.l1);this.lr2=this.lfoRateC(1,T.l2);
this.pStep();if(this.xL2g&&T.l2.sync<.5)this.lr2=this.l2x(this.xL2g);
if(this.sqL){const so=this.sqHold().o;
if((this.sqL&1)&&so[25]&&T.l1.sync<.5)this.lr1=mkLHz(T.l1.f+so[25]);
if((this.sqL&2)&&so[26]&&T.l2.sync<.5)this.lr2=mkLHz(T.l2.f+this.xL2g+so[26]);}
{const L=T.l1,sync=L.sync>=.5,o=this.g1;
if(sync&&L.ks<.5&&h.songStart>=0)this.g1=((songT/spb/(MKW.LSYNC[Math.max(0,Math.min(14,Math.round(L.note)))]*4))%1+1)%1;
else this.g1=(this.g1+this.lr1*step)%1;
if(this.g1<o)this.gsh1=(mkHash(this.par.seed,8+10*this.ti,++this.lctr)/4294967296)*2-1;}
{const L=T.l2,sync=L.sync>=.5,o=this.g2;
if(sync&&L.ks<.5&&h.songStart>=0)this.g2=((songT/spb/(MKW.LSYNC[Math.max(0,Math.min(14,Math.round(L.note)))]*4))%1+1)%1;
else this.g2=(this.g2+this.lr2*step)%1;
if(this.g2<o)this.gsh2=(mkHash(this.par.seed,9+10*this.ti,++this.lctr)/4294967296)*2-1;}
const sx=this.sxOn,sk=this.sxkN;
if(sx){this.sxN++;this.sxT=Math.max(0,Math.min(1,(this.sxN-SX_M)*CR/MK_SXF));}
if(this.sqOn)this.sqPreAll(sx,sk);
const VC=this.ti===0?this.par.vc:null;
for(const v of this.V){
if(!v.on)continue;
const vL=v.vm?VC.car:Lo,vR=v.vm?VC.carR:Ro,vo=v.vm?0:off;
if(!sx||v.sxk!==sk||!v.sxo){this.voice(v,vL,vR,vo);continue;}
const c=v.sxo,nL=this.nL,nR=this.nR,oL=this.oL,oR=this.oR;
nL.fill(0);nR.fill(0);oL.fill(0);oR.fill(0);
this.voice(v,nL,nR,0);if(c.on)this.voice(c,oL,oR,0);c.sxBlk=this.blk;
this.sxMix(c,v.on?v:null,vL,vR,vo);
}
{let nv=null;for(const v of this.V)if(v.on&&!v.ghost&&(!nv||v.age>nv.age))nv=v;this.xL2g=nv?nv.xL2:0;}
if(sx&&this.sxT>=1){
for(const v of this.V){v.sxo=null;v.sxk=-1;}
this.sxOn=false;const q=this.sxPend;this.sxPend=null;
if(q){if(this.V.some(v=>v.on&&!v.ghost))this.structXf(q);else this.setStruct(q);}
}
if(this.rec)this.recStep(CR*ISR*h.bpm/60);
if(this.tap==='lfo'){const a=this.V.filter(v=>v.on&&!v.ghost).sort((x,y)=>x.age-y.age);for(let i=0;i<CR;i++){Lo[off+i]=a[0]?a[0].lv1:0;Ro[off+i]=a[1]?a[1].lv1:0;}}
if(this.tap==='lfo2'){const a=this.V.filter(v=>v.on&&!v.ghost).sort((x,y)=>x.age-y.age);for(let i=0;i<CR;i++){Lo[off+i]=a[0]?a[0].lv2:0;Ro[off+i]=a[1]?a[1].lv2:0;}}
}
sqPreAll(sx,sk){
for(const v of this.V){if(!v.on)continue;this.sqPre(v);const c=v.sxo;if(sx&&c&&v.sxk===sk&&c.on)this.sqPre(c);}
}
sqPre(v){
let so;if(this.sqV){const H=v.sq||(v.sq=new MkSqP());this.sqAdv(H,CR*ISR*this.h.bpm/60,false,0);this.sqVal(H);so=H.o;}else so=this.sq.o;
v.qso=so;v.qE1=this.sqEg&1?this.sqEnv(v,0,so):this.E1;v.qE2=this.sqEg&2?this.sqEnv(v,1,so):this.E2;v.qE3=this.sqEg&4?this.sqEnv3(v,so):this.E3;
const T=this.T;
v.qr1=so[25]&&T.l1.sync<.5?mkLHz(T.l1.f+so[25]):-1;v.qr2=so[26]&&T.l2.sync<.5?mkLHz(T.l2.f+v.xL2+so[26]):-1;
}
voice(v,Lo,Ro,off){
const T=this.T,Sm=v.lkS?this.lkSmV(v):this.sm,st=v.st||this.st,step=CR*ISR;let E1=v.lkE1||this.E1,E2=v.lkE2||this.E2;
let so=null;
if(this.sqOn){so=v.qso;if(this.sqEg){E1=v.qE1;E2=v.qE2;}}
v.e1=mkEnvB(E1,v.e1s,v.e1);v.e1s=MK_ST;v.e2=mkEnvB(E2,v.e2s,v.e2);v.e2s=MK_ST;v.e3=mkEnvB(this.sqOn&&(this.sqEg&4)?v.qE3:v.lkE3||this.E3,v.e3s,v.e3);v.e3s=MK_ST;
let lv1=0,lv2=0;
if(Math.round(T.l1.ks)===2){const o=v.l1;v.l1=(v.l1+(so&&v.qr1>=0?v.qr1:this.lr1)*step)%1;if(v.l1<o)v.sh1=mkRnd(v)*2-1;lv1=mkLfoV(1,Math.round(T.l1.w),v.l1,v.sh1);}
else lv1=mkLfoV(1,Math.round(T.l1.w),this.g1,this.gsh1);
if(Math.round(T.l2.ks)===2){const o=v.l2,x2=v.xL2;v.l2=(v.l2+(so&&v.qr2>=0?v.qr2:x2?this.l2x(x2):this.lr2)*step)%1;if(v.l2<o)v.sh2=mkRnd(v)*2-1;lv2=mkLfoV(2,Math.round(T.l2.w),v.l2,v.sh2);}
else lv2=mkLfoV(2,Math.round(T.l2.w),this.g2,this.gsh2);
v.lv1=lv1;v.lv2=lv2;
if(this.sqPt&&v.gl){const pv=mkCl(Math.round(T.porta)+(so?so[3]:0),0,127);if(pv!==v.sqPv){v.sqPv=pv;const pt=MKW.porta(pv);v.gc=pt>0?1-Math.exp(-CR/(pt/Math.LN10*SR)):1;}}
v.pitch+=(v.target-v.pitch)*v.gc;
const bendHt=this.bend*(v.lkBend===v.lkBend?v.lkBend:T.bend);let kt=v.pitch+Sm.trans+bendHt;if(so&&so[1])kt+=so[1];
let xP=0,xO2=0,xC1=0,xN=0,xCut=0,xAmp=0,xPan=0,xL2=0,xC2=0,xDr=0;const PA=this.pAct,pm=so?this.sqPm:0,lp=v.lkPi,np=v.vm?0:pm||lp?4:PA.length;
for(let j=0;j<np;j++){
const pk=pm||lp?j:PA[j],c=this.pc[pk],s=c.s;let si=c.si;if(lp&&lp[pk]===lp[pk])si=lp[pk];
if(pm&(1<<pk)){si=mkCl(si+so[27+pk],-63,63);}if(si===0)continue;
const x=s===0?v.e1:s===1?v.e2:s===2?lv1:s===3?lv2:s===4?v.vel:s===5?(kt-60)/60:s===6?this.bend:s===8?v.e3:this.modw;
const a=si/63*MK_PSPAN[c.d]*x;
switch(c.d){case 0:xP+=a;break;case 1:xO2+=a;break;case 2:xC1+=a;break;case 3:xN+=a;break;case 4:xCut+=a;break;case 5:xAmp+=a;break;case 6:xPan+=a;break;case 8:xC2+=a;break;case 9:xDr+=a;break;default:xL2+=a;}
}
v.xL2=T.l2.sync>=.5?0:xL2;
const vib=lv2*MKW.vibCt(Sm.vib,this.modw)/100;
let p1=kt+Sm.tune/100+vib+v.udet/100;if(xP)p1+=xP;
let c1s=Sm.c1,c2s=Sm.c2,semi=Sm.semi,xT=xO2,egv=Sm.eg,kbv=Sm.kbd;this.vw2=T.o1.c2;
if(so){if(so[4])c1s=mkCl(c1s+so[4],0,127);if(so[5]){c2s=mkCl(c2s+so[5],0,127);this.vw2=mkCl(T.o1.c2+Math.round(so[MK_SQN]),0,127);}
if(so[6])semi=mkCl(semi+so[6],-24,24);if(so[7])xT+=so[7];if(so[13])egv=mkCl(egv+so[13],-63,63);if(so[14])kbv=mkCl(kbv+so[14],-63,63);if(so[11])xCut+=mkCl(Sm.cut+so[11],0,127)-Sm.cut;}
this.vc1=c1s;this.vc2=c2s;
const fine=xT?MKW.fine2(Math.max(-63,Math.min(63,Sm.tu+xT))):Sm.fine;
const dt1=Math.min(lut(FREQ,p1)*ISR,.45),dt2=Math.min(lut(FREQ,p1+semi+fine/100)*ISR,.45);
const m=MKW.form(xC1?c1s+xC1:c1s,lv1,c2s),m0=v.mA<0?m:v.mB;v.mA=m0;v.mB=m;
const LC=v.lkS?v.lkC:null;
let cutN=(LC?LC[1]:this.cutB)+MKW.kbdHt(kt,kbv)+v.e1*MKW.egHt(egv)+MKW.velHt(Sm.fvel,v.vel);if(xCut)cutN+=xCut*MK_CUTU;
if(this.scopeOn){v.cutHz=440*Math.pow(2,(cutN-69)/12);if(v.cutHz>v.cutMax)v.cutMax=v.cutHz;}
const g=lut(GTAN,cutN<0?0:cutN),k=so&&so[12]?MKW.resK(mkCl(Sm.res+so[12],0,127)):LC?LC[3]:this.resB,fresh=v.gA<0;
v.gA=fresh?g:v.gB;v.gB=g;v.kA=fresh?k:v.kB;v.kB=k;
let env=0;
if(st.gate){const to=v.gate?1:0;v.gt+=to>v.gt?Math.min(MK_GUP,to-v.gt):-Math.min(MK_GDN,v.gt-to);env=v.gt;}
else env=v.e2;
const ldb=MKW.velDb(Sm.avel,v.vel)+MKW.kbdDb(Sm.akbd,kt);if(ldb!==v.ldb){v.ldb=ldb;v.lgn=Math.pow(10,ldb/20);}
if(so&&so[15])xAmp+=so[15];if(so&&so[16])xPan+=so[16];
const lv=(xAmp?MKW.ampG(Math.max(0,Math.min(127,Sm.lvl+xAmp))):LC?LC[5]:this.lvlB)*v.lgn*v.ug;
const a1=env*lv/MK_INS,a0=v.aA<0?a1:v.aB;v.aA=a0;v.aB=a1;
let pl=LC?LC[7]:this.plB,pr=LC?LC[8]:this.prB;const pl0=v.pl,pr0=v.pr;
if(xPan){const x=(Math.max(-63,Math.min(63,Sm.pan+xPan))+63)/126*1024,i=x|0,f=x-i;pr=SINE[i]+(SINE[i+1]-SINE[i])*f;pl=SINE[i+1024]+(SINE[i+1025]-SINE[i+1024])*f;}
v.pl=pl;v.pr=pr;
const w1=st.w1,w2=st.w2,mod=st.mod,sync=(mod&2)!==0,os=sync&&v.os&&w1<=2;
let g1=Math.max(0,Sm.m1)/127,g2=Math.max(0,Sm.m2)/127;if(so){if(so[8])g1=mkCl(Sm.m1+so[8],0,127)/127;if(so[9])g2=mkCl(Sm.m2+so[9],0,127)/127;if(so[10])xN+=so[10];}
const gn=(xN?Math.max(0,Math.min(127,Sm.mn+xN)):Math.max(0,Sm.mn))/127,ob=this.ob,o2b=this.o2b;
if(w1>3&&w1<7)this.prep(v,w1,dt1,m,p1,xC1);
if(v.vm){this.vocAudio(v,Lo,off,w1,dt1,m0,m,kt,gn);return;}
this.wrUse=sync;
if(w1===7){
this.oscIn(CR,m0,m,ob,this.wr);
if(g2>0||sync){this.osc2(v,CR,dt2,w2,sync,o2b,this.wr,null,null);if(mod&1)for(let n=0;n<CR;n++)o2b[n]*=ob[n];}
}else if(w1===3){
this.osc1x(v,CR,dt1,m0,m,3,ob,this.wr);
const pm=m>0||m0>0;
if(g2>0||sync||pm)this.osc2(v,CR,dt2,w2,sync,o2b,this.wr,null,null);
if(this.tap==='sx'){const A=this.tA||(this.tA=new Float64Array(CR)),B=this.tB||(this.tB=new Float64Array(CR));for(let n=0;n<CR;n++){A[n]=ob[n];B[n]=pm||g2>0||sync?o2b[n]:0;}}
const dm=(m-m0)/CR;
for(let n=0;n<CR;n++){let ph=ob[n];if(pm){ph+=(m0+dm*(n+1))*.6366197723675814*o2b[n];ph-=Math.floor(ph);}
const x=ph*SINE_N,i=x|0;ob[n]=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);}
if((g2>0||sync)&&(mod&1))for(let n=0;n<CR;n++)o2b[n]*=ob[n];
}else if(!os){
this.osc1(v,CR,dt1,m0,m,w1,ob,this.wr);
if(g2>0||sync){
this.osc2(v,CR,dt2,w2,sync,o2b,this.wr,null,null);
if(mod&1)for(let n=0;n<CR;n++)o2b[n]*=ob[n];
}
}else{this.osc2x(v,dt1,dt2,m0,m,w1,w2,mod,g1,g2);g1=1;g2=0;}
if(this.tap==='sx'&&w1===3){
for(let n=0;n<CR;n++){Lo[off+n]+=this.tA[n];Ro[off+n]+=this.tB[n];}
if(st.gate?(!v.gate&&v.gt<=0):v.e2s===0)this.vEnd(v);
return;
}
if(this.tap==='amp'){
const e0=v.eA<0?env:v.eA;v.eA=env;let fg=v.fadeG;const fd=v.fade>0?1/v.fadeN:0;
for(let n=0;n<CR;n++){if(fd){fg-=fd;if(fg<0)fg=0;}const e=(e0+(env-e0)*(n+1)/CR)*(v.xfo?Math.cos((1-fg)*1.5707963267948966):fg);Lo[off+n]+=e;Ro[off+n]+=e;}
v.fadeG=fg;if(v.fade>0){v.fade-=CR;if(v.fade<=0||fg<=0)this.vEnd(v);}else if(st.gate?(!v.gate&&v.gt<=0):v.e2s===0)this.vEnd(v);
return;
}
if(this.tap==='mix'){
for(let n=0;n<CR;n++){let x=ob[n]*g1+(g2>0?o2b[n]*g2:0);if(gn>0)x+=(mkRnd(v)*2-1)*gn;Lo[off+n]+=x;Ro[off+n]+=x;}
if(v.e2s===0&&!st.gate)this.vEnd(v);else if(st.gate&&!v.gate&&v.gt<=0)this.vEnd(v);
return;
}
const mx=FMIX[MK_FT[Math.max(0,Math.min(3,st.ft))]],c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let s1=v.s1,s2=v.s2,s3=v.s3,s4=v.s4,gg=v.gA,kk=v.kA;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR;
const dist=T.a.dist>=.5,dG=dist?MKW.distG(Sm.m1,Sm.m2,Sm.mn):1,idt=dist?1/mkTh(dG):1,dGi=dG/MK_INS;
const xc=v.xfo,pol=v.pol;let sr=v.sr|0,nz=v.rng|0;
let dx=v.dx,ga=a0,gb=(a1-a0)/CR,fg=v.fadeG,fd=v.fade>0?1/v.fadeN:0,fi=v.fin,pa=pl0,pb=(pl-pl0)/CR,qa=pr0,qb=(pr-pr0)/CR;
const f2t=st.f2t|0,fr2=f2t>0?st.fr|0:0,dty=st.dt|0;
if(fr2>0||dty>0){if(dty>0)this.mkF2(v,Sm,so,kt,xC2,xDr,fr2,f2t,dty,g1,g2,gn,mx);else this.mkF2n(v,Sm,so,kt,xC2,fr2,f2t,g1,g2,gn,mx);s1=v.s1;s2=v.s2;s3=v.s3;s4=v.s4;sr=v.sr|0;nz=v.rng|0;}
else for(let n=0;n<CR;n++){
gg+=dg;kk+=dk;
let x=ob[n]*g1;if(g2>0)x+=o2b[n]*g2;
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;x+=((nz>>>0)*4.656612873077393e-10-1)*gn;}
sr=(sr*1664525+1013904223)|0;
const xin=x*MK_INS+((sr>>>0)*2.3283064365386963e-10-.5)*MK_SEED+1e-20;
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),A1=tg(xin-kk*s4);
const d1=1/(1+gg*b1),d2=1/(1+gg*b2),d3=1/(1+gg*b3),d4=1/(1+gg*b4);
const G1=gg*A1*d1,G2=gg*b1*d2,G3=gg*b2*d3,G4=gg*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4,G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+kk*G1*G234);
const x0=xin-kk*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
ob[n]=c0*A1*x0+c1*y1+c2*y2+c3*y3+c4*y4;
}
if(dist)for(let n=0;n<CR;n++){
const u=ob[n]*dGi;let z=0;
if(u<3&&u>-3&&dx<3&&dx>-3){
const sm=u+dx,W=6+u*u+dx*dx,w2=W*W,w4=w2*w2,e=(u-dx)*sm,p=e*e;
z=sm*(.05555555555555555+2.6666666666666665*(945*w4-735*p*w2+64*p*p)/((945*w4-1050*p*w2+225*p*p)*W));
}else if(u>=3&&dx>=3)z=1;else if(u<=-3&&dx<=-3)z=-1;
else{const d=u-dx;z=d>1e-5||d<-1e-5?(mkLogCosh(u)-mkLogCosh(dx))/d:mkTh((u+dx)*.5);}
dx=u;ob[n]=z*idt*MK_INS;
}
if(this.tap==='gain')ob.fill(1);
for(let n=0;n<CR;n++){
const y=ob[n];
ga+=gb;pa+=pb;qa+=qb;
if(fd){fg-=fd;if(fg<0)fg=0;}
let e=ga*(xc?Math.cos((1-fg)*1.5707963267948966):fg)*pol;
if(fi>0){fi-=1;e*=Math.sin((1-fi/v.finN)*1.5707963267948966);}
const o=y*e;
Lo[off+n]+=o*pa;Ro[off+n]+=o*qa;
}
v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;v.dx=dx;v.fadeG=fg;v.fin=fi;v.sr=sr>>>0;v.rng=nz>>>0;
if(Math.abs(s1)<1e-15)v.s1=0;if(Math.abs(s4)<1e-15)v.s4=0;
if(v.fade>0){v.fade-=CR;if(v.fade<=0||fg<=0)this.vEnd(v);}
else if(st.gate?(!v.gate&&v.gt<=0):(v.e2s===0||(v.e2s===3&&E2.s<=0&&v.e2<1e-4)))this.vEnd(v);
}
mkF2n(v,Sm,so,kt,xC2,fr,f2t,g1,g2,gn,mx){
// 4.97.0: Filter 2 ohne DRIVE in einem einzigen Durchlauf: Mixer, Filter 1 und Filter 2 je Abtastwert hintereinander.
// Bis 4.96.2: Mixer-Durchlauf in Puffer, eigene Kopie der Filter-1-Schleife, dann eine dritte Schleife fuer Filter 2.
// Jeder Abtastwert rechnet dieselben Schritte in derselben Reihenfolge (bitgleich). Mit DRIVE: mkF2.
const ob=this.ob,o2b=this.o2b,W=MKW,ind=fr===3;
let e0=0,e1=0,e2=0,e3=0,e4=0,hh=0,jj=0,dh=0,dj=0,ba=0,bd=0;
{
const m2=FMIX[MK_FT[mkCl(f2t-1,0,3)]];e0=m2[0];e1=m2[1];e2=m2[2];e3=m2[3];e4=m2[4];
const ck=mkCl(so&&so[31]?Sm.f2c+so[31]:Sm.f2c,0,127),eg=so&&so[33]?mkCl(Sm.f2e+so[33],-63,63):Sm.f2e,kb=so&&so[34]?mkCl(Sm.f2k+so[34],-63,63):Sm.f2k;
let cn=MK_C2A+ck*MK_CUTU+W.kbdHt(kt,kb)+(this.T.f2.egs>=2?v.e3:v.e1)*W.egHt(eg)+W.velHt(Sm.f2v,v.vel);if(xC2)cn+=xC2*MK_CUTU;
if(this.scopeOn)v.cut2Hz=440*Math.pow(2,(cn-69)/12);
const g=lut(GTAN,cn<0?0:cn),k=W.resK(mkCl(so&&so[32]?Sm.f2r+so[32]:Sm.f2r,0,127)),fresh=v.hA<0;
v.hA=fresh?g:v.hB;v.hB=g;v.jA=fresh?k:v.jB;v.jB=k;
hh=1/(1+v.hA);jj=v.jA;dh=(1/(1+v.hB)-hh)/CR;dj=(v.jB-v.jA)/CR;
if(fr===2){const b=mkCl(so&&so[36]?Sm.fb+so[36]:Sm.fb,0,127)/127,b0=v.bA<0?b:v.bB;v.bA=b0;v.bB=b;ba=b0;bd=(b-b0)/CR;}
}
const c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let s1=v.s1,s2=v.s2,s3=v.s3,s4=v.s4,gg=v.gA,kk=v.kA,q1=v.q1,q2=v.q2,q3=v.q3,q4=v.q4;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR;
let sr=v.sr|0,nz=v.rng|0;
for(let n=0;n<CR;n++){
let xa=ob[n]*g1,xb=0;
if(g2>0){if(ind)xb=o2b[n]*g2;else xa+=o2b[n]*g2;}
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;const w=((nz>>>0)*4.656612873077393e-10-1)*gn;if(ind)xb+=w;else xa+=w;}
sr=(sr*1664525+1013904223)|0;
const dd=((sr>>>0)*2.3283064365386963e-10-.5)*MK_SEED+1e-20;
gg+=dg;kk+=dk;
const xin=xa*MK_INS+dd;
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),A1=tg(xin-kk*s4);
const d1=1/(1+gg*b1),d2=1/(1+gg*b2),d3=1/(1+gg*b3),d4=1/(1+gg*b4);
const G1=gg*A1*d1,G2=gg*b1*d2,G3=gg*b2*d3,G4=gg*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4,G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+kk*G1*G234);
const x0=xin-kk*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
const y=c0*A1*x0+c1*y1+c2*y2+c3*y3+c4*y4;
hh+=dh;jj+=dj;
const zi=fr===1?y:ind?xb*MK_INS+dd:xin;
const Gl=1-hh,C1=tg(zi-jj*q4),H1=Gl*C1,Q1=q1*hh,Q2=q2*hh,Q3=q3*hh,Q4=q4*hh,Gq=Gl*Gl,Gc=Gq*Gl;
const z4=(H1*Gc*zi+Gc*Q1+Gq*Q2+Gl*Q3+Q4)/(1+jj*H1*Gc);
const z0=zi-jj*z4,z1=H1*z0+Q1,z2=Gl*z1+Q2,z3=Gl*z2+Q3;
q1=2*z1-q1;q2=2*z2-q2;q3=2*z3-q3;q4=2*z4-q4;
const u2=e0*C1*z0+e1*z1+e2*z2+e3*z3+e4*z4;
if(fr===1)ob[n]=u2;else if(fr===2){ba+=bd;ob[n]=y+(u2-y)*ba;}else ob[n]=y+u2;
}
v.sr=sr>>>0;v.rng=nz>>>0;
v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;
v.q1=mkFl(q1);v.q2=mkFl(q2);v.q3=mkFl(q3);v.q4=mkFl(q4);
}
mkF2(v,Sm,so,kt,xC2,xDr,fr,f2t,dty,g1,g2,gn,mx){
// 4.97.0: DRIVE (mit oder ohne Filter 2). Ohne Filter 2 rechnet je Typ eine Funktion alles in einem Durchlauf (mkDC1, mkDF1, mkDQ1:
// Mixer, Verzerrer, Filter 1 je Abtastwert hintereinander). Mit Filter 2: Mixer in Puffer, Verzerrer ueber den Puffer (mkDrC/mkDrF/mkDrQ),
// dann Filter 1 und Filter 2 in einem Durchlauf (mkF12). Bis 4.96.2 liefen hier eine eigene zweite Kopie der Filter-1-Schleife und
// eine dritte Schleife fuer Filter 2. Alles bitgleich. Ein einziger Durchlauf auch mit Filter 2 war langsamer (zu viele Zustaende, gemessen).
// Filter 2 ohne DRIVE: mkF2n.
const am=mkCl(Sm.da+xDr+(so&&so[35]?so[35]:0),0,127),G=dty===3?1+2.8*(am<64?am:64)/64:1+15*am/127,Q=1+15*(am>64?am-64:0)/63,K=mkDKv(dty,am),fresh=v.dgA<0;
v.dgA=fresh?G:v.dgB;v.dgB=G;v.dkA=fresh?K:v.dkB;v.dkB=K;v.dqA=fresh?Q:v.dqB;v.dqB=Q;
if(v.dT!==dty){v.dT=dty;v.dc=dty===2?mkFh(v.du):dty===1?mkFs(v.du):mkFh(v.dv);}
const q=v.dqA!==1||v.dqB!==1;
if(fr===0){if(dty!==3)this.mkDC1(v,g1,g2,gn,mx,dty);else if(q)this.mkDQ1(v,g1,g2,gn,mx);else this.mkDF1(v,g1,g2,gn,mx);return;}
const ob=this.ob,o2b=this.o2b,ind=fr===3,A=this.fbA,B=this.fbB,D=this.fbD;
let sr=v.sr|0,nz=v.rng|0;
for(let n=0;n<CR;n++){
let xa=ob[n]*g1,xb=0;
if(g2>0){if(ind)xb=o2b[n]*g2;else xa+=o2b[n]*g2;}
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;const w=((nz>>>0)*4.656612873077393e-10-1)*gn;if(ind)xb+=w;else xa+=w;}
sr=(sr*1664525+1013904223)|0;
A[n]=xa;B[n]=xb;D[n]=((sr>>>0)*2.3283064365386963e-10-.5)*MK_SEED+1e-20;
}
v.sr=sr>>>0;v.rng=nz>>>0;
if(dty===3){if(q)this.mkDrQ(v,A);else this.mkDrF(v,A);}else this.mkDrC(v,A,dty);
this.mkF12(v,Sm,so,kt,xC2,fr,f2t,mx);
}
mkF12(v,Sm,so,kt,xC2,fr,f2t,mx){
// 4.97.0: mit DRIVE und Filter 2: Filter 1 und Filter 2 in einem Durchlauf ueber den Puffer nach dem Verzerrer (bitgleich zu den zwei Schleifen in 4.96.2).
const ob=this.ob,W=MKW,ind=fr===3,A=this.fbA,B=this.fbB,D=this.fbD;
let e0=0,e1=0,e2=0,e3=0,e4=0,hh=0,jj=0,dh=0,dj=0,ba=0,bd=0;
{
const m2=FMIX[MK_FT[mkCl(f2t-1,0,3)]];e0=m2[0];e1=m2[1];e2=m2[2];e3=m2[3];e4=m2[4];
const ck=mkCl(so&&so[31]?Sm.f2c+so[31]:Sm.f2c,0,127),eg=so&&so[33]?mkCl(Sm.f2e+so[33],-63,63):Sm.f2e,kb=so&&so[34]?mkCl(Sm.f2k+so[34],-63,63):Sm.f2k;
let cn=MK_C2A+ck*MK_CUTU+W.kbdHt(kt,kb)+(this.T.f2.egs>=2?v.e3:v.e1)*W.egHt(eg)+W.velHt(Sm.f2v,v.vel);if(xC2)cn+=xC2*MK_CUTU;
if(this.scopeOn)v.cut2Hz=440*Math.pow(2,(cn-69)/12);
const g=lut(GTAN,cn<0?0:cn),k=W.resK(mkCl(so&&so[32]?Sm.f2r+so[32]:Sm.f2r,0,127)),fresh=v.hA<0;
v.hA=fresh?g:v.hB;v.hB=g;v.jA=fresh?k:v.jB;v.jB=k;
hh=1/(1+v.hA);jj=v.jA;dh=(1/(1+v.hB)-hh)/CR;dj=(v.jB-v.jA)/CR;
if(fr===2){const b=mkCl(so&&so[36]?Sm.fb+so[36]:Sm.fb,0,127)/127,b0=v.bA<0?b:v.bB;v.bA=b0;v.bB=b;ba=b0;bd=(b-b0)/CR;}
}
const c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let s1=v.s1,s2=v.s2,s3=v.s3,s4=v.s4,gg=v.gA,kk=v.kA,q1=v.q1,q2=v.q2,q3=v.q3,q4=v.q4;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR;
for(let n=0;n<CR;n++){
gg+=dg;kk+=dk;
const xin=A[n]*MK_INS+D[n];
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),A1=tg(xin-kk*s4);
const d1=1/(1+gg*b1),d2=1/(1+gg*b2),d3=1/(1+gg*b3),d4=1/(1+gg*b4);
const G1=gg*A1*d1,G2=gg*b1*d2,G3=gg*b2*d3,G4=gg*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4,G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+kk*G1*G234);
const x0=xin-kk*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
const y=c0*A1*x0+c1*y1+c2*y2+c3*y3+c4*y4;
hh+=dh;jj+=dj;
const zi=fr===1?y:ind?B[n]*MK_INS+D[n]:xin;
const Gl=1-hh,C1=tg(zi-jj*q4),H1=Gl*C1,Q1=q1*hh,Q2=q2*hh,Q3=q3*hh,Q4=q4*hh,Gq=Gl*Gl,Gc=Gq*Gl;
const z4=(H1*Gc*zi+Gc*Q1+Gq*Q2+Gl*Q3+Q4)/(1+jj*H1*Gc);
const z0=zi-jj*z4,z1=H1*z0+Q1,z2=Gl*z1+Q2,z3=Gl*z2+Q3;
q1=2*z1-q1;q2=2*z2-q2;q3=2*z3-q3;q4=2*z4-q4;
const u2=e0*C1*z0+e1*z1+e2*z2+e3*z3+e4*z4;
if(fr===1)ob[n]=u2;else if(fr===2){ba+=bd;ob[n]=y+(u2-y)*ba;}else ob[n]=y+u2;
}
v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;
v.q1=mkFl(q1);v.q2=mkFl(q2);v.q3=mkFl(q3);v.q4=mkFl(q4);
}
mkDC1(v,g1,g2,gn,mx,dty){
// 4.97.0: DRIVE weich/hart ohne Filter 2 in einem Durchlauf: Mixer, Verzerrer (2x ueberabgetastet, ADAA) und Filter 1 je Abtastwert hintereinander.
// Bis 4.96.2 (mkF2 mit mkDrC): Mixer-Durchlauf in Puffer, Verzerrer ueber den Puffer, dann eine zweite Kopie der Filter-1-Schleife. Gleiche Rechenschritte, bitgleich.
const ob=this.ob,o2b=this.o2b,z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],soft=dty===1,c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let gd=v.dgA,kd=v.dkA,pu=v.du,pc=v.dc;const dgd=(v.dgB-gd)/CR,dkd=(v.dkB-kd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15];
let s1=v.s1,s2=v.s2,s3=v.s3,s4=v.s4,gg=v.gA,kk=v.kA;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR;
let sr=v.sr|0,nz=v.rng|0;
for(let n=0;n<CR;n++){
let xa=ob[n]*g1;if(g2>0)xa+=o2b[n]*g2;
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;xa+=((nz>>>0)*4.656612873077393e-10-1)*gn;}
sr=(sr*1664525+1013904223)|0;
const dd=((sr>>>0)*2.3283064365386963e-10-.5)*MK_SEED+1e-20;
gd+=dgd;kd+=dkd;
let a=xa,b=a,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;let ya,yb,fa,fb,w;
w=ua<0?-ua:ua;fa=soft?(w<=1?ua*ua*(.5-ua*ua*.08333333333333333):.6666666666666666*w-.25):(w<=1?.5*ua*ua:w-.5);
w=ub<0?-ub:ub;fb=soft?(w<=1?ub*ub*(.5-ub*ub*.08333333333333333):.6666666666666666*w-.25):(w<=1?.5*ub*ub:w-.5);
let d=ua-pu;if(d>1e-6||d<-1e-6)ya=(fa-pc)/d;else{const m=.5*(ua+pu);ya=soft?(m>=1?.6666666666666666:m<=-1?-.6666666666666666:m-m*m*m*.3333333333333333):(m>1?1:m<-1?-1:m);}
d=ub-ua;if(d>1e-6||d<-1e-6)yb=(fb-fa)/d;else{const m=.5*(ub+ua);yb=soft?(m>=1?.6666666666666666:m<=-1?-.6666666666666666:m-m*m*m*.3333333333333333):(m>1?1:m<-1?-1:m);}
pc=fb;pu=ub;
let l=yb,e=ya;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
gg+=dg;kk+=dk;
const xin=.5*(l+e)*kd*MK_INS+dd;
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),A1=tg(xin-kk*s4);
const d1=1/(1+gg*b1),d2=1/(1+gg*b2),d3=1/(1+gg*b3),d4=1/(1+gg*b4);
const G1=gg*A1*d1,G2=gg*b1*d2,G3=gg*b2*d3,G4=gg*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4,G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+kk*G1*G234);
const x0=xin-kk*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
ob[n]=c0*A1*x0+c1*y1+c2*y2+c3*y3+c4*y4;
}
v.sr=sr>>>0;v.rng=nz>>>0;v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;
const fl=mkFl;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);
v.du=fl(pu);v.dc=pc;
}
mkDF1(v,g1,g2,gn,mx){
// 4.97.0: DRIVE Falter (Q = 1, STAERKE bis 64) ohne Filter 2 in einem Durchlauf: Mixer, Falter und Filter 1 je Abtastwert hintereinander (bitgleich zu 4.96.2 mkDrF).
// Falter ohne Math-Aufrufe je Abtastwert: Sinus aus MK_FTB (1024 Punkte, linear, Fehler < 5e-6) in Indexeinheiten;
// x = Mittelpunkt, h = Schrittweite/2; sinc(h) = 1 - h*h/6 fuer |h| < 0,32 rad (Fehler < 1e-4), darueber genau. 12-kHz-Tiefpass als Biquad.
// Q = 1: die Klemm-Stufe ist der Mittelwert; Q > 1: mkDQ1. Die Wahl trifft mkF2 (eine Weiche hier drin machte die Schleife langsamer, gemessen in 4.96.2).
const ob=this.ob,o2b=this.o2b,z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],T=MK_FTB;
const c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let gd=v.dgA*MK_FSH,kd=.5*v.dkA,pu=v.du*MK_FSH,pv=v.dv;const dgd=(v.dgB-v.dgA)*MK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
let s1=v.s1,s2=v.s2,s3=v.s3,s4=v.s4,gg=v.gA,kk=v.kA;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR;
let sr=v.sr|0,nz=v.rng|0;
for(let n=0;n<CR;n++){
let xa=ob[n]*g1;if(g2>0)xa+=o2b[n]*g2;
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;xa+=((nz>>>0)*4.656612873077393e-10-1)*gn;}
sr=(sr*1664525+1013904223)|0;
const dd=((sr>>>0)*2.3283064365386963e-10-.5)*MK_SEED+1e-20;
gd+=dgd;kd+=dkd;
const q0=MK_FB0*xa,v2=q0+pf1;pf1=2*q0-MK_FA1*v2+pf2;pf2=q0-MK_FA2*v2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=(i&1023)<<1,h=ua-pu,s=h*h;
const ya=(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
x=ub+ua+262144;i=x|0;j=(i&1023)<<1;h=ub-ua;s=h*h;
const yb=(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
pu=ub;
let e=.5*(ya+pv),l=.5*(yb+ya);pv=yb;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
gg+=dg;kk+=dk;
const xin=(l+e)*kd*MK_INS+dd;
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),A1=tg(xin-kk*s4);
const d1=1/(1+gg*b1),d2=1/(1+gg*b2),d3=1/(1+gg*b3),d4=1/(1+gg*b4);
const G1=gg*A1*d1,G2=gg*b1*d2,G3=gg*b2*d3,G4=gg*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4,G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+kk*G1*G234);
const x0=xin-kk*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
ob[n]=c0*A1*x0+c1*y1+c2*y2+c3*y3+c4*y4;
}
v.sr=sr>>>0;v.rng=nz>>>0;v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;
const fl=mkFz;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
pv=fl(pv);const w=pv<0?-pv:pv;v.du=fl(pu/MK_FSH);v.dv=pv;v.dc=w<=1?.5*pv*pv:w-.5;
}
mkDQ1(v,g1,g2,gn,mx){
// 4.97.0: DRIVE Falter mit Klemme (Q > 1, STAERKE ab 65) ohne Filter 2 in einem Durchlauf: Mixer, Falter und Filter 1 je Abtastwert hintereinander (bitgleich zu 4.96.2 mkDrQ).
// Klemm-ADAA: beide Punkte innen = Mittelwert, beide auf derselben Seite = +-1, nur beim Uebergang die Division (mkFCA).
const ob=this.ob,o2b=this.o2b,z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],T=MK_FTB;
const c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let gd=v.dgA*MK_FSH,kd=.5*v.dkA,qd=v.dqA,pu=v.du*MK_FSH,pv=v.dv,pin=pv<=1&&pv>=-1;const dgd=(v.dgB-v.dgA)*MK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR,dqd=(v.dqB-qd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
let s1=v.s1,s2=v.s2,s3=v.s3,s4=v.s4,gg=v.gA,kk=v.kA;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR;
let sr=v.sr|0,nz=v.rng|0;
for(let n=0;n<CR;n++){
let xa=ob[n]*g1;if(g2>0)xa+=o2b[n]*g2;
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;xa+=((nz>>>0)*4.656612873077393e-10-1)*gn;}
sr=(sr*1664525+1013904223)|0;
const dd=((sr>>>0)*2.3283064365386963e-10-.5)*MK_SEED+1e-20;
gd+=dgd;kd+=dkd;qd+=dqd;
const q0=MK_FB0*xa,v2=q0+pf1;pf1=2*q0-MK_FA1*v2+pf2;pf2=q0-MK_FA2*v2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=(i&1023)<<1,h=ua-pu,s=h*h;
const va=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
x=ub+ua+262144;i=x|0;j=(i&1023)<<1;h=ub-ua;s=h*h;
const vb=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
pu=ub;
const ain=va<=1&&va>=-1,bin=vb<=1&&vb>=-1;let e,l;
if(ain&&pin)e=.5*(va+pv);else if(!ain&&!pin&&(va>1)===(pv>1))e=va>1?1:-1;else e=mkFCA(pv,va);
if(bin&&ain)l=.5*(vb+va);else if(!bin&&!ain&&(vb>1)===(va>1))l=vb>1?1:-1;else l=mkFCA(va,vb);
pv=vb;pin=bin;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
gg+=dg;kk+=dk;
const xin=(l+e)*kd*MK_INS+dd;
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),A1=tg(xin-kk*s4);
const d1=1/(1+gg*b1),d2=1/(1+gg*b2),d3=1/(1+gg*b3),d4=1/(1+gg*b4);
const G1=gg*A1*d1,G2=gg*b1*d2,G3=gg*b2*d3,G4=gg*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4,G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+kk*G1*G234);
const x0=xin-kk*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
ob[n]=c0*A1*x0+c1*y1+c2*y2+c3*y3+c4*y4;
}
v.sr=sr>>>0;v.rng=nz>>>0;v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;
const fl=mkFz;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
pv=fl(pv);const w=pv<0?-pv:pv;v.du=fl(pu/MK_FSH);v.dv=pv;v.dc=w<=1?.5*pv*pv:w-.5;
}
mkDrC(v,A,dty){
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],soft=dty===1;
let gd=v.dgA,kd=v.dkA,pu=v.du,pc=v.dc;const dgd=(v.dgB-gd)/CR,dkd=(v.dkB-kd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;
let a=A[n],b=a,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;let ya,yb,fa,fb,w;
w=ua<0?-ua:ua;fa=soft?(w<=1?ua*ua*(.5-ua*ua*.08333333333333333):.6666666666666666*w-.25):(w<=1?.5*ua*ua:w-.5);
w=ub<0?-ub:ub;fb=soft?(w<=1?ub*ub*(.5-ub*ub*.08333333333333333):.6666666666666666*w-.25):(w<=1?.5*ub*ub:w-.5);
let d=ua-pu;if(d>1e-6||d<-1e-6)ya=(fa-pc)/d;else{const m=.5*(ua+pu);ya=soft?(m>=1?.6666666666666666:m<=-1?-.6666666666666666:m-m*m*m*.3333333333333333):(m>1?1:m<-1?-1:m);}
d=ub-ua;if(d>1e-6||d<-1e-6)yb=(fb-fa)/d;else{const m=.5*(ub+ua);yb=soft?(m>=1?.6666666666666666:m<=-1?-.6666666666666666:m-m*m*m*.3333333333333333):(m>1?1:m<-1?-1:m);}
pc=fb;pu=ub;
let l=yb,e=ya;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=.5*(l+e)*kd;
}
const fl=mkFl;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);
v.du=fl(pu);v.dc=pc;
}
mkDrF(v,A){
// 4.96.2: Falter ohne Math-Aufrufe je Abtastwert. Sinus aus MK_FTB (1024 Punkte, linear, Fehler < 5e-6) in Indexeinheiten:
// x = Mittelpunkt, h = Schrittweite/2; sinc(h) = 1 - h*h/6 fuer |h| < 0,32 rad (Fehler < 1e-4), darueber genau.
// 12-kHz-Tiefpass als Biquad (gleiche Antwort wie der TPT-SVF, weniger Rechenschritte).
// Bei Q = 1 (STAERKE bis 64) ist die Klemm-Stufe der Mittelwert (diese Schleife); sonst mkDrQ. Die Wahl trifft mkF2:
// eine Weiche hier drin machte diese Schleife langsamer, sobald mkDrQ auch lief (gemessen).
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],T=MK_FTB;
let gd=v.dgA*MK_FSH,kd=.5*v.dkA,pu=v.du*MK_FSH,pv=v.dv;const dgd=(v.dgB-v.dgA)*MK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;
const q0=MK_FB0*A[n],v2=q0+pf1;pf1=2*q0-MK_FA1*v2+pf2;pf2=q0-MK_FA2*v2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=(i&1023)<<1,h=ua-pu,s=h*h;
const ya=(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
x=ub+ua+262144;i=x|0;j=(i&1023)<<1;h=ub-ua;s=h*h;
const yb=(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
pu=ub;
let e=.5*(ya+pv),l=.5*(yb+ya);pv=yb;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=(l+e)*kd;
}
const fl=mkFz;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
pv=fl(pv);const w=pv<0?-pv:pv;v.du=fl(pu/MK_FSH);v.dv=pv;v.dc=w<=1?.5*pv*pv:w-.5;
}
mkDrQ(v,A){
// Falter ab STAERKE 65 (Q > 1): Klemm-ADAA - beide Punkte innen = Mittelwert, beide auf derselben Seite = +-1, nur beim Uebergang die Division (mkFCA).
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3],T=MK_FTB;
let gd=v.dgA*MK_FSH,kd=.5*v.dkA,qd=v.dqA,pu=v.du*MK_FSH,pv=v.dv,pin=pv<=1&&pv>=-1;const dgd=(v.dgB-v.dgA)*MK_FSH/CR,dkd=.5*(v.dkB-v.dkA)/CR,dqd=(v.dqB-qd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;qd+=dqd;
const q0=MK_FB0*A[n],v2=q0+pf1;pf1=2*q0-MK_FA1*v2+pf2;pf2=q0-MK_FA2*v2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let x=ua+pu+262144,i=x|0,j=(i&1023)<<1,h=ua-pu,s=h*h;
const va=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
x=ub+ua+262144;i=x|0;j=(i&1023)<<1;h=ub-ua;s=h*h;
const vb=qd*(T[j]+(x-i)*T[j+1])*(s<MK_FLIM?1-s*MK_FK1:mkFsT(h)/(h*MK_FRAD));
pu=ub;
const ain=va<=1&&va>=-1,bin=vb<=1&&vb>=-1;let e,l;
if(ain&&pin)e=.5*(va+pv);else if(!ain&&!pin&&(va>1)===(pv>1))e=va>1?1:-1;else e=mkFCA(pv,va);
if(bin&&ain)l=.5*(vb+va);else if(!bin&&!ain&&(vb>1)===(va>1))l=vb>1?1:-1;else l=mkFCA(va,vb);
pv=vb;pin=bin;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=(l+e)*kd;
}
const fl=mkFz;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
pv=fl(pv);const w=pv<0?-pv:pv;v.du=fl(pu/MK_FSH);v.dv=pv;v.dc=w<=1?.5*pv*pv:w-.5;
}
oscFmt(v,N,dt1,m,ob,wr){
const Z=v.fz,T=MK_FA,L=MK_FL,B=MKW.fmtB,x=(m<0?0:m>1?1:m)*MK_FTN,i=x>=MK_FTN?MK_FTN-1:x|0,f=x-i,o=i*8,xv=x*4/MK_FTN,j=xv>=4?3:xv|0,u=xv-j,fresh=v.fzN<0;v.fzN=1;
const f0=dt1*SR,bw=MKW.fmtBw*f0,pq=(MK_FNA+MK_FNK*Math.log(f0)-24)/12,qi=pq<=0?0:pq>=MK_FPN-1?MK_FPN-2:pq|0,qf=pq<=0?0:pq>=MK_FPN-1?1:pq-qi,
Q=MK_FN,na=Q[i*MK_FPN+qi]+(Q[i*MK_FPN+qi+1]-Q[i*MK_FPN+qi])*qf,nb=Q[(i+1)*MK_FPN+qi]+(Q[(i+1)*MK_FPN+qi+1]-Q[(i+1)*MK_FPN+qi])*qf,nm=na+(nb-na)*f;
for(let k=0;k<4;k++){
const k0=T[o+4+k]+(T[o+12+k]-T[o+4+k])*f,kk=bw>B[k]?k0*bw/B[k]:k0;
const g=lut(GTAN,MK_FNA+MK_FNK*(L[j*4+k]+(L[j*4+4+k]-L[j*4+k])*u)),a=1/(1+g*(g+kk)),c=(T[o+k]+(T[o+8+k]-T[o+k])*f)*(kk/k0)*nm;
if(fresh){Z[8+k]=g;Z[12+k]=a;Z[16+k]=c;}
Z[20+k]=g;Z[24+k]=a;Z[28+k]=c;
}
const iN=1/N;
let g0=Z[8],g1=Z[9],g2=Z[10],g3=Z[11],a0=Z[12],a1=Z[13],a2=Z[14],a3=Z[15],c0=Z[16],c1=Z[17],c2=Z[18],c3=Z[19];
const dg0=(Z[20]-g0)*iN,dg1=(Z[21]-g1)*iN,dg2=(Z[22]-g2)*iN,dg3=(Z[23]-g3)*iN,da0=(Z[24]-a0)*iN,da1=(Z[25]-a1)*iN,da2=(Z[26]-a2)*iN,da3=(Z[27]-a3)*iN,
dc0=(Z[28]-c0)*iN,dc1=(Z[29]-c1)*iN,dc2=(Z[30]-c2)*iN,dc3=(Z[31]-c3)*iN;
let p0=Z[0],q0=Z[1],p1=Z[2],q1=Z[3],p2=Z[4],q2=Z[5],p3=Z[6],q3=Z[7],t=v.t1;
const fq=dt1*SR/MK_VREF;let oq=MK_FOQ*(fq<1?fq:1);if(oq<1e-3)oq=1e-3;
const tp=MK_VTP*oq,tn=MK_VTN*oq,ip=SINE_N/(2*tp),iq=SINE_N/(4*tn),jb=1.5707963267948966*dt1/(6*tn),idt=1/dt1;
for(let n=0;n<N;n++){
t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t*idt;}wr[n]=wrap;
let y=0;
if(t<tp){const s=t*ip+1024,k=s|0;y=.5-.5*(SINE[k]+(SINE[k+1]-SINE[k])*(s-k));}
else if(t<oq){const s=(t-tp)*iq+1024,k=s|0;y=SINE[k]+(SINE[k+1]-SINE[k])*(s-k);}
const e=t-oq,ae=e<0?-e:e;if(ae<dt1){const d=1-ae*idt;y+=jb*d*d*d;}
g0+=dg0;g1+=dg1;g2+=dg2;g3+=dg3;a0+=da0;a1+=da1;a2+=da2;a3+=da3;c0+=dc0;c1+=dc1;c2+=dc2;c3+=dc3;
let b=g0*a0,w=y-q0,r=a0*p0+b*w,s=q0+b*p0+g0*b*w;p0=2*r-p0;q0=2*s-q0;let out=c0*r;
b=g1*a1;w=y-q1;r=a1*p1+b*w;s=q1+b*p1+g1*b*w;p1=2*r-p1;q1=2*s-q1;out+=c1*r;
b=g2*a2;w=y-q2;r=a2*p2+b*w;s=q2+b*p2+g2*b*w;p2=2*r-p2;q2=2*s-q2;out+=c2*r;
b=g3*a3;w=y-q3;r=a3*p3+b*w;s=q3+b*p3+g3*b*w;p3=2*r-p3;q3=2*s-q3;out+=c3*r;
ob[n]=out;
}
const fl=mkFl;
Z[0]=fl(p0);Z[1]=fl(q0);Z[2]=fl(p1);Z[3]=fl(q1);Z[4]=fl(p2);Z[5]=fl(q2);Z[6]=fl(p3);Z[7]=fl(q3);
for(let k=0;k<12;k++)Z[8+k]=Z[20+k];
v.t1=t;
}
sqEnv3(v,so){
const st=v.e3s,e=this.T.e3,da=so[37],dd=so[38],ds=so[39],dr=so[40];
let Ev=v.sqE3,on=v.sqO3;const ps=v.sqS3;
if(st!==ps||(st===3&&ds!==v.sqU3)){
const any=da||dd||ds||dr,W=MKW;
if(st===ps&&on&&any){const sv=W.sus(mkCl(e.s+ds,0,127));Ev.s=sv;Ev.dT=sv-MK_RD;}
else if(any){if(!Ev)Ev={};mkEnvC(Ev,W.atk(mkCl(e.a+da,0,127)),W.dec(mkCl(e.d+dd,0,127)),W.sus(mkCl(e.s+ds,0,127)),W.dec(mkCl(e.r+dr,0,127)));on=true;}
else on=false;
v.sqE3=Ev;v.sqS3=st;v.sqU3=ds;v.sqO3=on;
}
return on?Ev:this.E3;
}
oscIn(N,m0,m,ob,wr){
const P=this.par,A=P.inE1,B=P.inE2,o=P.io,dm=(m-m0)/N;
if(!A&&!B){for(let n=0;n<N;n++){ob[n]=0;wr[n]=-1;}return;}
for(let n=0;n<N;n++){const b=m0+dm*(n+1),a=A?A[o+n]:0,c=B?B[o+n]:0;ob[n]=a+(c-a)*b;wr[n]=-1;}
}
vocAudio(v,Lo,off,w1,dt1,m0,m,kt,gn){
const ob=this.ob,VC=this.par.vc,E2=this.E2;
this.wrUse=false;
if(w1===7)this.oscIn(CR,m0,m,ob,this.wr);
else if(w1===3){
this.osc1x(v,CR,dt1,m0,m,3,ob,this.wr);const dm=(m-m0)/CR;
for(let n=0;n<CR;n++){const x=ob[n]*SINE_N,i=x|0,s=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);ob[n]=MKW.sinFold(s,m0+dm*(n+1));}
}else this.osc1(v,CR,dt1,m0,m,w1,ob,this.wr);
const g1=Math.max(0,this.sm.m1)/127,env=v.e2;
const ldb=MKW.velDb(VC.sVel,v.vel)+MKW.kbdDb(VC.sKbd,kt);if(ldb!==v.ldb){v.ldb=ldb;v.lgn=Math.pow(10,ldb/20);}
const a1=env*VC.lvG*v.lgn*v.ug,a0=v.vaA<0?a1:v.vaB;v.vaA=a0;v.vaB=a1;
const xc=v.xfo,pol=v.pol;let nz=v.rng|0,ga=a0,fg=v.fadeG,fi=v.fin;const gb=(a1-a0)/CR,fd=v.fade>0?1/v.fadeN:0;
for(let n=0;n<CR;n++){
let x=ob[n]*g1;
if(gn>0){nz^=nz<<13;nz^=nz>>>17;nz^=nz<<5;x+=((nz>>>0)*4.656612873077393e-10-1)*gn;}
ga+=gb;if(fd){fg-=fd;if(fg<0)fg=0;}
let e=ga*(xc?Math.cos((1-fg)*1.5707963267948966):fg)*pol;
if(fi>0){fi-=1;e*=Math.sin((1-fi/v.finN)*1.5707963267948966);}
Lo[off+n]+=x*e;
}
v.fadeG=fg;v.fin=fi;v.rng=nz>>>0;
if(v.fade>0){v.fade-=CR;if(v.fade<=0||fg<=0)this.vEnd(v);}
else if(v.e2s===0||(v.e2s===3&&E2.s<=0&&v.e2<1e-4))this.vEnd(v);
}
osc1(v,N,dt1,m0,m,w1,ob,wr){
if(w1>2){this.osc1x(v,N,dt1,m0,m,w1,ob,wr);return;}
let t=v.t1;const dm=(m-m0)/N;
for(let n=0;n<N;n++){
const mm=m0+dm*(n+1);t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t/dt1;}wr[n]=wrap;
let y=0;
if(w1===0){
let a=2*t-1;if(t<dt1){const x=t/dt1;a-=x+x-x*x-1;}else if(t>1-dt1){const x=(t-1)/dt1;a-=x*x+x+x+1;}
y=a;
if(mm>0){const d2=dt1*2,t2=t<.5?2*t:2*t-1;let b=2*t2-1;
if(t2<d2){const x=t2/d2;b-=x+x-x*x-1;}else if(t2>1-d2){const x=(t2-1)/d2;b-=x*x+x+x+1;}
y=(1-mm)*a+mm*b;}
}else if(w1===1){
const pw=.5*(1-mm);y=t<pw?1:-1;
if(t<dt1){const x=t/dt1;y+=x+x-x*x-1;}else if(t>1-dt1){const x=(t-1)/dt1;y+=x*x+x+x+1;}
let tp=t-pw;if(tp<0)tp+=1;
if(tp<dt1){const x=tp/dt1;y-=x+x-x*x-1;}else if(tp>1-dt1){const x=(tp-1)/dt1;y-=x*x+x+x+1;}
y-=2*pw-1;
}else{
const c=8*dt1/6;let a=t<.5?4*t-1:3-4*t;
if(t<dt1){const d=1-t/dt1;a+=c*d*d*d;}else if(t>1-dt1){const d=1-(1-t)/dt1;a+=c*d*d*d;}
{const e=t-.5,ae=e<0?-e:e;if(ae<dt1){const d=1-ae/dt1;a-=c*d*d*d;}}
y=a;
if(mm>0){const d3=dt1*3,t3=(t*3)%1,c3=8*d3/6;let b=t3<.5?4*t3-1:3-4*t3;
if(d3<.5){if(t3<d3){const d=1-t3/d3;b+=c3*d*d*d;}else if(t3>1-d3){const d=1-(1-t3)/d3;b+=c3*d*d*d;}
const e=t3-.5,ae=e<0?-e:e;if(ae<d3){const d=1-ae/d3;b-=c3*d*d*d;}}
y=(1-mm)*a+mm*b;}
}
ob[n]=y;
}
v.t1=t;
}
prep(v,w1,dt1,m,p1,xC1){
const Sm=this.sm;
if(w1===4){
const fq=dt1*SR/MK_VREF;let oq=(.3+.5*m)*(fq<1?fq:1);if(oq<1e-3)oq=1e-3;
const fr=dt1*SR/300,g=MK_VG/Math.sqrt(oq)*(1+fr*fr);v.vgA=v.vgA<0?g:v.vgB;v.vgB=g;return;
}
if(w1===6){
const c1=Math.max(0,Math.min(127,xC1?this.vc1+xC1:this.vc1)),nN=Math.max(15.4868,p1+c1-24);
const g=lut(GTAN,nN),k=2-1.96*Math.max(0,Math.min(127,this.vc2))/127,G=Math.sqrt(k/g);
if(v.ngA<0){v.ngA=g;v.nkA=k;v.nnA=G;}else{v.ngA=v.ngB;v.nkA=v.nkB;v.nnA=v.nnB;}
v.ngB=g;v.nkB=k;v.nnB=G;return;
}
const n=Math.max(1,Math.min(64,Math.floor(this.vw2/2)+1)),W=MKWT[n],e=W?n:0;
if(!W)this.need(n);
let cut=false;
if(v.wn<0){v.wn=e;v.tw=v.t1;cut=true;}
else if(e!==v.wn){
if(v.wx>MK_WXF/2)v.wn=v.wo;else v.ntW=v.ntu>=.5?v.ntC:v.ntO;
v.wo=v.wn;v.wn=e;v.wx=MK_WXF;v.ntK=-1;v.ntJ=null;v.ntC=null;v.ntO=null;v.ntu=1;v.ntA=1;v.ntB=1;v.ntOk=false;cut=true;
}
const r=W?W.r:1;
if(dt1!==v.wqD||r!==v.wqR||v.wwA<0){
const q=Math.log2(dt1*SR/r)+MK_WQ;let a=0,w=0;v.wqD=dt1;v.wqR=r;
if(q>0){a=Math.ceil(q);w=q-a+1;if(a>9){a=9;w=1;}}
if(a!==v.wa||v.wwA<0){v.wa=a;v.wwA=w;}else v.wwA=v.wwB;
v.wwB=w;
}else v.wwA=v.wwB;
if(!W||!W.o)return;
if(W.e){
if(v.ntOk&&v.target===v.ntP0&&v.udet===v.ntP3&&Sm.trans===v.ntP1&&Sm.tune===v.ntP2){const d=p1-v.ntC.P;if(d<=MK_NTR&&d>=-MK_NTR){v.wj=-1;return;}}
const pS=v.target+Sm.trans+Sm.tune/100+v.udet/100,q3=Math.round(pS*1000),key=n*1e7+q3+5e5;
let J=v.ntJ;
if(key!==v.ntK){v.ntK=key;J=v.ntJ=mkntReq(n,W,key,q3/1000);}else if(J&&!J.t)J.want=currentFrame;
const NT=J?J.t:null,c=v.ntC;let tg=null;
if(NT){const d=p1-NT.P;if(d<=MK_NTR&&d>=-MK_NTR)tg=NT;}
if(!tg&&c&&c.n===n){const d=p1-c.P;if(d<=MK_NTR&&d>=-MK_NTR)tg=c;}
let u=v.ntu;
if(tg!==c){
if(cut){v.ntO=null;u=1;}
else if(u>=1){v.ntO=c;u=0;}
else if(u>=.5){v.ntO=c;u=1-u;}
v.ntC=tg;
}
if(u<1||v.ntA<1){v.ntA=u;if(u<1){u+=MK_NTS;if(u>=1)u=1;}v.ntu=u;v.ntB=u;}
v.ntOk=NT!==null&&v.ntC===NT&&v.ntA>=1;v.ntP0=v.target;v.ntP1=Sm.trans;v.ntP2=Sm.tune;v.ntP3=v.udet;
if(v.ntC&&v.ntA>=1){v.wj=-1;return;}
}
let o=(p1-24)/12,j=0,oj=0;if(o>0){j=Math.min(6,Math.floor(o));oj=Math.min(1,o-j);}
if(j!==v.wj){v.wj=j;v.woA=oj;}else v.woA=v.woB;
v.woB=oj;
}
osc1x(v,N,dt1,m0,m,w1,ob,wr){
let t=v.t1;
if(w1===3){for(let n=0;n<N;n++){t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t/dt1;}wr[n]=wrap;ob[n]=t;}v.t1=t;return;}
if(w1===8){this.oscFmt(v,N,dt1,m,ob,wr);return;}
if(w1===4){
const fq=dt1*SR/MK_VREF;let oq=(.3+.25*(m0+m))*(fq<1?fq:1);if(oq<1e-3)oq=1e-3;
const a=MK_VLP,dg=(v.vgB-v.vgA)/N,tp=MK_VTP*oq,tn=MK_VTN*oq,ip=SINE_N/(2*tp),iq=SINE_N/(4*tn),jb=1.5707963267948966*dt1/(6*tn),idt=1/dt1,dc=MK_VMEAN*oq+jb*dt1*.5;
let z1=v.vz1,z2=v.vz2,gg=v.vgA;
if(v.vpb!==this.blk-1){
let r=t-MK_VPR*dt1;r-=Math.floor(r);z1=0;z2=0;
for(let n=0;n<MK_VPR;n++){
r+=dt1;if(r>=1)r-=1;let y=0;
if(r<tp){const x=r*ip+1024,i=x|0;y=.5-.5*(SINE[i]+(SINE[i+1]-SINE[i])*(x-i));}
else if(r<oq){const x=(r-tp)*iq+1024,i=x|0;y=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);}
const e=r-oq,ae=e<0?-e:e;if(ae<dt1){const d=1-ae*idt;y+=jb*d*d*d;}
y=(y-dc)*gg;z1+=a*(y-z1);z2+=a*(z1-z2);
}
}
v.vpb=this.blk;
for(let n=0;n<N;n++){
t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t*idt;}wr[n]=wrap;gg+=dg;
let y=0;
if(t<tp){const x=t*ip+1024,i=x|0;y=.5-.5*(SINE[i]+(SINE[i+1]-SINE[i])*(x-i));}
else if(t<oq){const x=(t-tp)*iq+1024,i=x|0;y=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);}
const e=t-oq,ae=e<0?-e:e;
if(ae<dt1){const d=1-ae*idt;y+=jb*d*d*d;}
y=(y-dc)*gg;
z1+=a*(y-z1);z2+=a*(z1-z2);ob[n]=z2;
}
if(z1<1e-15&&z1>-1e-15)z1=0;if(z2<1e-15&&z2>-1e-15)z2=0;
v.vz1=z1;v.vz2=z2;v.t1=t;return;
}
if(w1===6){
let s1=v.ns1,s2=v.ns2,x=v.rn|0,g=v.ngA,k=v.nkA,G=v.nnA;
const dg=(v.ngB-v.ngA)/N,dk=(v.nkB-v.nkA)/N,dG=(v.nnB-v.nnA)/N;
for(let n=0;n<N;n++){
t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t/dt1;}wr[n]=wrap;g+=dg;k+=dk;G+=dG;
x^=x<<13;x^=x>>>17;x^=x<<5;const u=(x>>>0)*4.656612873077393e-10-1;
const hp=(u-(k+g)*s1-s2)/(1+g*(k+g)),bp=g*hp+s1;s1=g*hp+bp;const lp=g*bp+s2;s2=g*bp+lp;
ob[n]=lp*G;
}
if(s1<1e-15&&s1>-1e-15)s1=0;if(s2<1e-15&&s2>-1e-15)s2=0;
v.ns1=s1;v.ns2=s2;v.rn=x>>>0;v.t1=t;return;
}
const C=v.wn>0?MKWT[v.wn]:null,O=v.wx>0&&v.wo>0?MKWT[v.wo]:null,a=v.wa,j=v.wj<0?0:v.wj;
const dtw=dt1/(C?C.r:O?O.r:1),dww=(v.wwB-v.wwA)/N,dwo=(v.woB-v.woA)/N;
let tw=v.tw,wx=v.wx,ww=v.wwA,wo=v.woA;
const nc=C&&C.o?v.ntC:null,ntx=C&&C.o&&v.ntA<1;
const S0=C&&wx<=0&&!ntx?(C.o?(nc?nc.L:null):C.s[0]):null;
if(S0){
const S=S0,A=S[a],B=S[a+1],na=A.length-1,nb=B.length-1,idt=1/dt1;
if(!this.wrUse){
let x=tw*na;const dx=dtw*na;
if(dww===0&&ww<=0)for(let n=0;n<N;n++){x+=dx;if(x>=na)x-=na;const i=x|0;ob[n]=A[i]+(A[i+1]-A[i])*(x-i);}
else if(na===nb){
if(dww===0)for(let n=0;n<N;n++){x+=dx;if(x>=na)x-=na;const i=x|0,f=x-i,ya=A[i]+(A[i+1]-A[i])*f;ob[n]=ya+(B[i]+(B[i+1]-B[i])*f-ya)*ww;}
else for(let n=0;n<N;n++){x+=dx;if(x>=na)x-=na;ww+=dww;const i=x|0,f=x-i,ya=A[i]+(A[i+1]-A[i])*f;ob[n]=ww>0?ya+(B[i]+(B[i+1]-B[i])*f-ya)*ww:ya;}
}else{
const hb=nb/na;
if(dww===0)for(let n=0;n<N;n++){x+=dx;if(x>=na)x-=na;const i=x|0,xb=x*hb,ib=xb|0,ya=A[i]+(A[i+1]-A[i])*(x-i);ob[n]=ya+(B[ib]+(B[ib+1]-B[ib])*(xb-ib)-ya)*ww;}
else for(let n=0;n<N;n++){x+=dx;if(x>=na)x-=na;ww+=dww;const i=x|0,ya=A[i]+(A[i+1]-A[i])*(x-i);
if(ww>0){const xb=x*hb,ib=xb|0;ob[n]=ya+(B[ib]+(B[ib+1]-B[ib])*(xb-ib)-ya)*ww;}else ob[n]=ya;}
}
t+=N*dt1;t-=Math.floor(t);v.tw=x/na;v.t1=t;return;
}
if(ww<=0&&dww===0)for(let n=0;n<N;n++){t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t*idt;}wr[n]=wrap;tw+=dtw;if(tw>=1)tw-=1;const x=tw*na,i=x|0;ob[n]=A[i]+(A[i+1]-A[i])*(x-i);}
else if(na===nb)for(let n=0;n<N;n++){
t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t*idt;}wr[n]=wrap;tw+=dtw;if(tw>=1)tw-=1;ww+=dww;
const x=tw*na,i=x|0,f=x-i,ya=A[i]+(A[i+1]-A[i])*f;ob[n]=ya+(B[i]+(B[i+1]-B[i])*f-ya)*ww;
}
else for(let n=0;n<N;n++){t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t*idt;}wr[n]=wrap;tw+=dtw;if(tw>=1)tw-=1;ww+=dww;ob[n]=mkwLv(S,a,ww,tw);}
v.tw=tw;v.t1=t;return;
}
this.osc1g(v,N,dt1,ob,wr,C,O,nc,ntx,a,j,dtw,dww,dwo);
}
osc1g(v,N,dt1,ob,wr,C,O,nc,ntx,a,j,dtw,dww,dwo){
let t=v.t1,tw=v.tw,wx=v.wx,ww=v.wwA,wo=v.woA;
const so=v.ntO,sw=v.ntW,du=(v.ntB-v.ntA)/N;let nu=v.ntA;
for(let n=0;n<N;n++){
t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t/dt1;}wr[n]=wrap;
tw+=dtw;if(tw>=1)tw-=1;ww+=dww;wo+=dwo;
let y=nc?mkwLv(nc.L,a,ww,tw):C?mkwRd(C,a,ww,j,wo,tw):mkSaw(t,dt1);
if(ntx){nu+=du;const z=so?mkwLv(so.L,a,ww,tw):mkwRd(C,a,ww,j,wo,tw);y=z+(y-z)*nu;}
if(wx>0){wx--;const u=1-wx/MK_WXF,z=u*u*(3-2*u)*1.5707963267948966,yo=O?(sw?mkwLv(sw.L,a,ww,tw):mkwRd(O,a,ww,j,wo,tw)):v.wo===0?mkSaw(t,dt1):0;y=y*Math.sin(z)+yo*Math.cos(z);}
ob[n]=y;
}
if(wx<=0){v.wo=-1;v.ntW=null;}
v.tw=tw;v.wx=wx;v.t1=t;
}
osc2(v,N,dt2,w2,sync,o2b,wr,hs,hq){
let t2=v.t2;
if(!sync){
for(let n=0;n<N;n++){
t2+=dt2;if(t2>=1)t2-=1;let y=0;
if(w2===0){y=2*t2-1;if(t2<dt2){const x=t2/dt2;y-=x+x-x*x-1;}else if(t2>1-dt2){const x=(t2-1)/dt2;y-=x*x+x+x+1;}}
else if(w2===1){y=t2<.5?1:-1;
if(t2<dt2){const x=t2/dt2;y+=x+x-x*x-1;}else if(t2>1-dt2){const x=(t2-1)/dt2;y+=x*x+x+x+1;}
let tp=t2-.5;if(tp<0)tp+=1;if(tp<dt2){const x=tp/dt2;y-=x+x-x*x-1;}else if(tp>1-dt2){const x=(tp-1)/dt2;y-=x*x+x+x+1;}}
else{const c=8*dt2/6;y=t2<.5?4*t2-1:3-4*t2;
if(t2<dt2){const d=1-t2/dt2;y+=c*d*d*d;}else if(t2>1-dt2){const d=1-(1-t2)/dt2;y+=c*d*d*d;}
const e=t2-.5,ae=e<0?-e:e;if(ae<dt2){const d=1-ae/dt2;y-=c*d*d*d;}}
o2b[n]=y;
}
}else{
const dt=dt2,jw=w2===0?-2:w2===1?2:0,sq=w2===1;
let prev=v.sp;
for(let n=0;n<N;n++){
const t0=t2,xm=wr[n];let cP=0,cN=0,xs=0;
if(xm>=0){
let tb=t0+(1-xm)*dt;MK_XP=0;MK_XQ=0;
if(tb>=1){const e1=xm+(tb-1)/dt;
if(sq&&t0<.5){xs=e1+.5/dt;cP-=xs*xs;cN+=(1-xs)*(1-xs);if(hs)mkXt(xm,xs,-2);}
cP+=.5*jw*e1*e1;cN-=.5*jw*(1-e1)*(1-e1);tb-=1;if(hs)mkXt(xm,e1,jw);
if(sq&&tb>=.5){xs=xm+(tb-.5)/dt;cP-=xs*xs;cN+=(1-xs)*(1-xs);if(hs)mkXt(xm,xs,-2);}
}else if(sq&&t0<.5&&tb>=.5){xs=xm+(tb-.5)/dt;cP-=xs*xs;cN+=(1-xs)*(1-xs);if(hs)mkXt(xm,xs,-2);}
const hh=mkW(w2,0)-mkW(w2,tb);cP+=.5*hh*xm*xm;cN-=.5*hh*(1-xm)*(1-xm);
t2=xm*dt;
if(sq&&t2>=.5){xs=(t2-.5)/dt;cP-=xs*xs;cN+=(1-xs)*(1-xs);if(hs)mkXt(xm,xs,-2);}
if(hs){mkXt(xm,xm,hh);hs[n]=MK_XP;hq[n]=MK_XQ;}
}else if(t2+dt<1&&!(sq&&t2<.5&&t2+dt>=.5))t2+=dt;
else{
t2+=dt;
if(t2>=1){const e=(t2-1)/dt;
if(sq&&t0<.5){xs=e+.5/dt;cP-=xs*xs;cN+=(1-xs)*(1-xs);}
cP+=.5*jw*e*e;cN-=.5*jw*(1-e)*(1-e);t2-=1;
if(sq&&t2>=.5){xs=(t2-.5)/dt;cP-=xs*xs;cN+=(1-xs)*(1-xs);}
}else if(sq&&t0<.5&&t2>=.5){xs=(t2-.5)/dt;cP-=xs*xs;cN+=(1-xs)*(1-xs);}
}
const y=mkW(w2,t2)+cN;prev+=cP;o2b[n]=prev;prev=y;
}
v.sp=prev;
}
v.t2=t2;
}
osc2x(v,dt1,dt2,m0,m,w1,w2,mod,g1,g2){
const N=CR+CR,a=this.ob2,s=this.o2b2,wr=this.wr2,hs=this.hs2,hq=this.hq2,ob=this.ob;
this.osc1(v,N,dt1*.5,m0,m,w1,a,wr);
this.osc2(v,N,dt2*.5,w2,true,s,wr,hs,hq);
if(mod&1){
const dO=w1===0?-2:w1===1?2:0;let po=v.o1p,cc=v.rsc;
for(let n=0;n<N;n++){
const o=a[n],xm=wr[n];let p=po*s[n]+cc;cc=0;
if(xm>=0&&dO!==0){p+=dO*hs[n];cc=-dO*hq[n];}
s[n]=p;po=o;
}
v.o1p=po;v.rsc=cc;
}else{v.o1p=a[N-1];v.rsc=0;}
const z=v.dz,c0=MK_HB[0],c1=MK_HB[1],c2=MK_HB[2],c3=MK_HB[3];
let x0=z[0],x1=z[1],x2=z[2],x3=z[3],y0=z[4],y1=z[5],y2=z[6],y3=z[7];
for(let n=0;n<CR;n++){
const i=n+n;let e=a[i]*g1+s[i]*g2,l=a[i+1]*g1+s[i+1]*g2,t;
t=l;l=(l-y0)*c0+x0;x0=t;y0=l;t=l;l=(l-y2)*c2+x2;x2=t;y2=l;
t=e;e=(e-y1)*c1+x1;x1=t;y1=e;t=e;e=(e-y3)*c3+x3;x3=t;y3=e;
ob[n]=.5*(l+e);
}
z[0]=x0;z[1]=x1;z[2]=x2;z[3]=x3;z[4]=y0;z[5]=y1;z[6]=y2;z[7]=y3;
}
vEnd(v){if(!v.on)return;const id=v.id,ne=v.noEnd;v.on=false;v.id=-1;v.ghost=false;v.isLine=false;v.noEnd=false;v.xfo=false;if(!ne)this.endCheck(id);}
scope(){
const out=[],th=this.sq.h.splice(0);
for(const v of this.V)if(v.on&&!v.ghost)out.push({note:v.note,t:v.age,eg1:v.e1,eg2:v.st&&v.st.gate?v.gt:v.e2,eg3:v.e3,lfo1:v.lv1||0,lfo2:v.lv2||0,cutHz:v.cutHz,cutMax:v.cutMax,pitch:v.pitch,gate:v.gate,udet:v.udet,vel:v.vel,
seqStep:this.sqV&&v.sq?v.sq.h.splice(0):th.slice()});
for(const v of this.V)v.cutMax=0;
return out;
}
}
const MK_VN=16,MK_VXF=Math.max(1,Math.round(.03*SR/CR));
const MK_VRN=MKW.VR.map(f=>69+12*Math.log2(f/440));
const MK_VGW=Math.max(1,Math.ceil(.003*SR/CR));
const MK_HK=[2*Math.cos(Math.PI/8),2*Math.cos(3*Math.PI/8)];
const MK_VQ=.0001;
function mkVg(pos){const i=Math.min(22,Math.max(0,Math.floor(pos))),t=Math.min(1,pos-i),n=MK_VRN[i]+(MK_VRN[i+1]-MK_VRN[i])*t;return lut(GTAN,n);}
const MK_VHB=[0.10910604180338343,0.36163258249296687,0.6334772201668326,0.8774434190209677],MK_VH=CR>>1,MK_VD=3;
const MK_VNH=69+12*Math.log2(.21*SR/440);let MK_VHK=1;
function mkVgH(pos){
const i=Math.min(22,Math.max(0,Math.floor(pos))),n=MK_VRN[i]+(MK_VRN[i+1]-MK_VRN[i])*Math.min(1,pos-i),nh=Math.min(n,MK_VNH);
const t=lut(GTAN,n),u=lut(GTAN,nh),g=2*u/(1-u*u);
MK_VHK=(4*Math.PI*lut(FREQ,nh)/SR*(1+g*g)/(2*g))/(2*Math.PI*Math.min(lut(FREQ,n),.45*SR)/SR*(1+t*t)/(2*t));return g;
}
function mkAp(c,st,i,x){const y=c*(x-st[i+1])+st[i];st[i]=x;st[i+1]=y;return y;}
function mkHbDown(src,io,dst,st){
const C=MK_VHB;for(let m=0,n=io;m<MK_VH;m++,n+=2)dst[m]=.5*(mkAp(C[2],st,2,mkAp(C[0],st,0,src?src[n+1]:0))+mkAp(C[3],st,6,mkAp(C[1],st,4,src?src[n]:0)));
for(let i=0;i<8;i++)st[i]=mkFl(st[i]);
}
function mkHbUp(h,st,out,off,wa,wb){
const C=MK_VHB,dw=(wb-wa)/CR;let w=wa;
for(let m=0,n=off;m<MK_VH;m++,n+=2){const x=h[m];w+=dw;out[n]+=mkAp(C[2],st,2,mkAp(C[0],st,0,x))*w;w+=dw;out[n+1]+=mkAp(C[3],st,6,mkAp(C[1],st,4,x))*w;}
for(let i=0;i<8;i++)st[i]=mkFl(st[i]);
}
function mkB4(x,xo,len,z,o,g,dg,a1,da,k,y){
let s1=z[o],s2=z[o+1],s3=z[o+2],s4=z[o+3];
for(let n=0;n<len;n++){
g+=dg;a1+=da;const a2=g*a1,a3=g*a2;let v3=x[xo+n]-s2,v1=a1*s1+a2*v3,v2=s2+a2*s1+a3*v3;s1=2*v1-s1;s2=2*v2-s2;
v3=k*v1-s4;v1=a1*s3+a2*v3;v2=s4+a2*s3+a3*v3;s3=2*v1-s3;s4=2*v2-s4;y[n]=k*v1;
}
z[o]=s1=mkFl(s1);z[o+1]=s2=mkFl(s2);z[o+2]=s3=mkFl(s3);z[o+3]=s4=mkFl(s4);
return Math.max(s1<0?-s1:s1,s2<0?-s2:s2,s3<0?-s3:s3,s4<0?-s4:s4);
}
class MkVoc{
constructor(core){
const N=MK_VN;this.c=core;
this.car=new Float64Array(CR);this.carR=new Float64Array(CR);this.gb=new Float64Array(CR);
this.P={gs:0,th:0,hpl:0,hpg:1,ins:0,fs:0,cut:0,res:0,msrc:1,mint:0,efs:64,lvl:127,dir:0,dist:0,vel:0,kbd:0};
this.chl=new Float64Array(N).fill(127);this.chp=new Float64Array(N);
this.hold=null;this.hq=null;
this.ak=1/MKW.vocQA;this.ag=new Float64Array(N);this.aa=new Float64Array(N);
for(let b=0;b<N;b++){const g=mkVg(b+4);this.ag[b]=g;this.aa[b]=1/(1+g*(g+this.ak));}
this.agH=new Float64Array(N);this.aaH=new Float64Array(N);this.akH=new Float64Array(N);
for(let b=0;b<N;b++){const g=mkVgH(b+4),k=this.ak*MK_VHK;this.agH[b]=g;this.akH[b]=k;this.aaH[b]=1/(1+g*(g+k));}
this.az=new Float64Array(8*N);this.sz=new Float64Array(8*N);
this.hE=new Float64Array(MK_VH);this.hC=new Float64Array(MK_VH);this.hL=new Float64Array(MK_VH);this.hR=new Float64Array(MK_VH);this.yb=new Float64Array(MK_VH);this.yf=new Float64Array(CR);
this.cD=new Float64Array(CR);this.cq=new Float64Array(MK_VD);this.dE=new Float64Array(8);this.dC=new Float64Array(8);this.uL=new Float64Array(8);this.uR=new Float64Array(8);
this.skH=new Float64Array(N);this.gHA=new Float64Array(N);this.gHB=new Float64Array(N);this.aHA=new Float64Array(N);this.aHB=new Float64Array(N);
this.env=new Float64Array(N);this.eL=new Float64Array(N);this.eR=new Float64Array(N);
this.gA=new Float64Array(N);this.gB=new Float64Array(N);this.aA=new Float64Array(N);this.aB=new Float64Array(N);this.sk=1/3;this.coefOk=false;this.hOk=false;
this.cL=new Float64Array(N);this.cR=new Float64Array(N);this.cRun=true;
this.sSh=0;this.sRes=0;this.sIns=0;this.sDir=0;this.sHpl=0;this.sLvl=127;this.sVel=0;this.sKbd=0;this.lvG=MKW.ampG(127);this.shK=NaN;this.resK=NaN;
this.src=0;this.efsK=NaN;this.fA=0;this.fR=0;this.fA2=0;this.fR2=0;this.fRb=1;
this.hw=0;this.gg=1;this.gw=new Float64Array(MK_VGW);this.gwi=0;this.thK=NaN;this.thL=0;this.gsK=NaN;this.gC=1;
this.hg=0;this.hz=new Float64Array(4);this.hpG=Math.tan(Math.PI*Math.min(MKW.vocHpf,.45*SR)*ISR);
this.p4=true;this.p2=false;this.w4=1;this.wv=0;this.warm=0;
this.stail=0;this.htail=0;this.lvOn=false;this.lvPk=[0,0];
this.first=true;
}
load(vc){
const o=vc&&typeof vc==='object'?vc:{};
for(const k in this.P)if(typeof o[k]==='number'&&isFinite(o[k]))this.P[k]=o[k];
for(let b=0;b<MK_VN;b++){if(Array.isArray(o.chl)&&isFinite(o.chl[b]))this.chl[b]=o.chl[b];if(Array.isArray(o.chp)&&isFinite(o.chp[b]))this.chp[b]=o.chp[b];}
this.setHold(Array.isArray(o.hold)?o.hold:null);this.cRun=true;
if(this.first)this.settle();
}
set(k,j,v){
if(k==='chl'||k==='chp'){const b=+j;if(b>=0&&b<MK_VN){this[k][b]=v;this.cRun=true;}return;}
if(k in this.P)this.P[k]=v;
}
setHold(h){
if(!h){this.hold=null;this.hq=null;return;}
const q=[];for(let b=0;b<MK_VN;b++)q.push(Math.max(0,Math.min(127,Math.round(+h[b]||0))));
if(this.hold&&this.hq&&this.hq.every((x,b)=>x===q[b]))return;
this.hq=q;this.hold=Float64Array.from(q,x=>MKW.holdA(x));this.env.set(this.hold);
}
holding(){return!!this.hold||this.P.efs>=126.5;}
capture(){if(!this.hold){this.hold=Float64Array.from(this.env);this.hq=Array.from(this.hold,a=>MKW.holdQ(a));}return this.hq.slice();}
settle(){
const P=this.P;this.sSh=P.fs+2*P.cut/63;this.sRes=P.res;this.sIns=P.ins;this.sDir=P.dir;this.sHpl=P.hpl;this.sLvl=P.lvl;this.sVel=P.vel;this.sKbd=P.kbd;
this.chTarget(true);this.hw=this.holding()?1:0;this.first=false;
}
chTarget(jump){
let mv=false;
for(let b=0;b<MK_VN;b++){
const g=MKW.vocChl(Math.max(0,Math.min(127,this.chl[b]))),x=(Math.max(-63,Math.min(63,this.chp[b]))+63)/126*1.5707963267948966,tl=g*Math.cos(x),tr=g*Math.sin(x);
if(jump){this.cL[b]=tl;this.cR[b]=tr;continue;}
const dl=tl-this.cL[b],dr=tr-this.cR[b];
if(dl>1e-7||dl<-1e-7){this.cL[b]+=dl*MK_SM;mv=true;}else this.cL[b]=tl;
if(dr>1e-7||dr<-1e-7){this.cR[b]+=dr*MK_SM;mv=true;}else this.cR[b]=tr;
}
this.cRun=mv;
}
hot(){return!!(this.c.inE1||this.c.inE2)||this.stail>0||this.htail>0;}
block(Lo,Ro,off){
const c=this.c,P=this.P,W=MKW,N=MK_VN,E1=c.inE1,E2=c.inE2,io=c.io,car=this.car,T1=c.tm[0],TT=T1.T,Sm=T1.sm;
const sm=(a,b)=>{const d=b-a;return d<1e-6&&d>-1e-6?b:a+d*MK_SM;};
{const s=Math.round(P.msrc);let v=null;
for(const x of T1.V)if(x.on&&!x.ghost&&x.vm&&(!v||(x.gate&&!v.gate)||(x.gate===v.gate&&x.age>v.age)))v=x;
if(s===2)this.src=mkLfoV(1,Math.round(TT.l1.w),T1.g1,T1.gsh1);
else if(s===3)this.src=mkLfoV(2,Math.round(TT.l2.w),T1.g2,T1.gsh2);
else if(s===6)this.src=T1.bend;
else if(s===7)this.src=T1.modw;
else if(v)this.src=s===0?v.e1:s===1?v.e2:s===4?v.vel:(v.pitch+(Sm?Sm.trans:0)+T1.bend*TT.bend-60)/60;}
this.sSh=sm(this.sSh,P.fs+2*(P.cut+P.mint*this.src)/63);this.sRes=sm(this.sRes,P.res);
this.sIns=sm(this.sIns,P.ins);this.sDir=sm(this.sDir,P.dir);this.sHpl=sm(this.sHpl,P.hpl);this.sLvl=sm(this.sLvl,P.lvl);this.sVel=sm(this.sVel,P.vel);this.sKbd=sm(this.sKbd,P.kbd);
this.lvG=W.ampG(Math.max(0,Math.min(127,this.sLvl)));
if(this.cRun)this.chTarget(false);
const want4=(c.limS_|0)<1;
if(this.p4&&this.p2&&!this.warm&&(want4?this.w4>=1:this.w4<=0)){if(want4)this.p2=false;else this.p4=false;this.wv=0;}
if(want4&&!this.p4){this.p4=true;this.warm=2*MK_VXF;this.wv=1/MK_VXF;for(let i=0;i<8*N;i+=8){this.az.fill(0,i,i+4);this.sz.fill(0,i,i+4);}}
else if(!want4&&!this.p2){this.p2=true;this.warm=2*MK_VXF;this.wv=-1/MK_VXF;for(let i=0;i<8*N;i+=8){this.az.fill(0,i+4,i+8);this.sz.fill(0,i+4,i+8);}this.dE.fill(0);this.dC.fill(0);this.uL.fill(0);this.uR.fill(0);}
else if(this.p4&&this.p2)this.wv=want4?1/MK_VXF:-1/MK_VXF;
const w4a=this.w4;
if(this.warm>0)this.warm--;
else if(this.wv)this.w4=Math.max(0,Math.min(1,this.w4+this.wv));
const p4=this.p4,p2=this.p2,w4=this.w4,dw=(w4-w4a)/CR;
const gb=this.gb;let pk=0;
if(E2)for(let n=0;n<CR;n++){const x=E2[io+n],a=x<0?-x:x;if(a>pk)pk=a;}
const th=Math.round(P.th);
if(th<=0){this.gg=1;gb.fill(1);}
else{
if(th!==this.thK){this.thK=th;this.thL=Math.pow(10,W.vocThDb(th)/20);}
if(P.gs!==this.gsK){this.gsK=P.gs;this.gC=Math.exp(Math.log(1e-3)/(W.vocGate(Math.max(0,P.gs))*SR));}
const gw=this.gw;gw[this.gwi]=pk;this.gwi=(this.gwi+1)%MK_VGW;let mx=0;for(let i=0;i<MK_VGW;i++)if(gw[i]>mx)mx=gw[i];
const open=mx>=this.thL,up=1/(.001*SR);let g=this.gg;
for(let n=0;n<CR;n++){if(open){g+=up;if(g>1)g=1;}else{g*=this.gC;if(g<3.16e-5)g=0;}gb[n]=g;}
this.gg=g;
}
const env=this.env,hold=this.holding();
const hw=this.hw=sm(this.hw,hold?1:0),gg=this.gg+(1-this.gg)*hw;
if(P.efs!==this.efsK){this.efsK=P.efs;const tau=W.vocTau(Math.max(0,P.efs));this.fR=1-Math.exp(-1/(tau*SR));this.fA=1-Math.exp(-1/(Math.max(.001,tau/4)*SR));this.fRb=Math.pow(1-this.fR,CR);
this.fR2=1-(1-this.fR)*(1-this.fR);this.fA2=1-(1-this.fA)*(1-this.fA);}
const H=MK_VH,yb=this.yb,yf=this.yf;
if(this.hold)env.set(this.hold);
else if(!hold&&E2&&!(pk===0&&this.aQuiet)){
const az=this.az,hE=this.hE;
if(p2)mkHbDown(E2,io,hE,this.dE);
for(let b=0;b<N;b++){
const o=8*b;let e=env[b];
if(p2){mkB4(hE,0,H,az,o+4,this.agH[b],0,this.aaH[b],0,this.akH[b],yb);
if(!p4){const fA=this.fA2,fR=this.fR2;for(let m=0;m<H;m++){const y=yb[m],r=y<0?-y:y;e+=(r-e)*(r>e?fA:fR);}}}
if(p4&&!p2){
const fA=this.fA,fR=this.fR,a1=this.aa[b],g=this.ag[b],a2=g*a1,a3=g*a2,k=this.ak;let s1=az[o],s2=az[o+1],s3=az[o+2],s4=az[o+3];
for(let n=0;n<CR;n++){
let v3=E2[io+n]-s2,v1=a1*s1+a2*v3,v2=s2+a2*s1+a3*v3;s1=2*v1-s1;s2=2*v2-s2;
v3=k*v1-s4;v1=a1*s3+a2*v3;v2=s4+a2*s3+a3*v3;s3=2*v1-s3;s4=2*v2-s4;const y=k*v1,r=y<0?-y:y;e+=(r-e)*(r>e?fA:fR);}
az[o]=mkFl(s1);az[o+1]=mkFl(s2);az[o+2]=mkFl(s3);az[o+3]=mkFl(s4);}
else if(p4){mkB4(E2,io,CR,az,o,this.ag[b],0,this.aa[b],0,this.ak,yf);const fA=this.fA,fR=this.fR;
for(let n=0;n<CR;n++){let y=yf[n];if(p2){const w=w4a+dw*(n+1);y=y*w+yb[n>>1]*(1-w);}const r=y<0?-y:y;e+=(r-e)*(r>e?fA:fR);}}
env[b]=e<1e-12?0:e;
}
if(pk===0){let m=0;for(let i=0;i<8*N;i++){const v=az[i]<0?-az[i]:az[i];if(v>m)m=v;}if(m<1e-9){az.fill(0);this.dE.fill(0);this.aQuiet=true;}}else this.aQuiet=false;
}else if(!hold){const d=this.fRb;for(let b=0;b<N;b++){const e=env[b]*d;env[b]=e<1e-12?0:e;}}
const ig=this.sIns>0&&E1?W.ampG(Math.min(127,this.sIns)):0;
if(ig)for(let n=0;n<CR;n++)car[n]+=E1[io+n]*ig;
let cm=0;for(let n=0;n<CR;n++){const a=car[n]<0?-car[n]:car[n];if(a>cm)cm=a;}
if(P.dist>=.5&&cm>0){const dg=W.distG(TT.mix.o1,P.ins,TT.mix.n),it=1/mkTh(dg);for(let n=0;n<CR;n++)car[n]=mkTh(car[n]*dg/MK_INS)*it*MK_INS;}
if(cm>0||this.stail>0){
const sh=this.sSh,rs=this.sRes;
if(sh!==this.shK||rs!==this.resK||!this.coefOk||(p2&&!this.hOk)){
const q=W.vocQ(Math.max(0,Math.min(127,rs))),k=1/q,gA=this.gA,gB=this.gB,aA=this.aA,aB=this.aB,hA=this.gHA,hB=this.gHB,bA=this.aHA,bB=this.aHB,fresh=!this.coefOk,fh=!this.hOk;
for(let b=0;b<N;b++){const pos=Math.max(0,Math.min(23,b+4+sh)),g=mkVg(pos),a=1/(1+g*(g+k));
gA[b]=fresh?g:gB[b];aA[b]=fresh?a:aB[b];gB[b]=g;aB[b]=a;
if(p2){const gh=mkVgH(pos),kh=k*MK_VHK,ah=1/(1+gh*(gh+kh));hA[b]=fh?gh:hB[b];bA[b]=fh?ah:bB[b];hB[b]=gh;bB[b]=ah;this.skH[b]=kh;}}
this.shK=sh;this.resK=rs;this.sk=k;this.coefOk=true;this.hOk=p2;this.cMove=true;
}else if(this.cMove){this.gA.set(this.gB);this.aA.set(this.aB);if(p2){this.gHA.set(this.gHB);this.aHA.set(this.aHB);}this.cMove=false;}
const sz=this.sz,gA=this.gA,gB=this.gB,aA=this.aA,aB=this.aB,hA=this.gHA,hB=this.gHB,bA=this.aHA,bB=this.aHB,k=this.sk,K=W.vocK,cL=this.cL,cR=this.cR,eLs=this.eL,eRs=this.eR;
const hC=this.hC,hL=this.hL,hR=this.hR,wxa=p2?w4a:1,wxb=p2?w4:1,cD=this.cD,cq=this.cq,D=MK_VD;let qz=false,tail=0;
for(let i=0;i<D;i++){if(cq[i]!==0)qz=true;cD[i]=cq[i];cq[i]=car[CR-D+i];}
for(let n=D;n<CR;n++)cD[n]=car[n-D];
if(p2){mkHbDown(cm>0?car:null,0,hC,this.dC);hL.fill(0);hR.fill(0);}
for(let b=0;b<N;b++){
const o=8*b,eg=env[b]*gg*K,l1=eg*cL[b],r1=eg*cR[b],l0=eLs[b],r0=eRs[b];eLs[b]=l1;eRs[b]=r1;
if(l1===0&&r1===0&&l0===0&&r0===0&&cm===0&&!qz){let z=true;for(let i=o;i<o+8;i++)if(sz[i]!==0){z=false;break;}if(z)continue;}
if(p4){
let g=gA[b],a1=aA[b],s1=sz[o],s2=sz[o+1],s3=sz[o+2],s4=sz[o+3],el=l0*wxa,er=r0*wxa;
const dg=(gB[b]-g)/CR,da=(aB[b]-a1)/CR,dl=(l1*wxb-l0*wxa)/CR,dr=(r1*wxb-r0*wxa)/CR;
for(let n=0;n<CR;n++){
g+=dg;a1+=da;const a2=g*a1,a3=g*a2;let v3=cD[n]-s2,v1=a1*s1+a2*v3,v2=s2+a2*s1+a3*v3;s1=2*v1-s1;s2=2*v2-s2;
v3=k*v1-s4;v1=a1*s3+a2*v3;v2=s4+a2*s3+a3*v3;s3=2*v1-s3;s4=2*v2-s4;const y=k*v1;
el+=dl;er+=dr;Lo[off+n]+=y*el;Ro[off+n]+=y*er;}
sz[o]=s1=mkFl(s1);sz[o+1]=s2=mkFl(s2);sz[o+2]=s3=mkFl(s3);sz[o+3]=s4=mkFl(s4);
tail=Math.max(tail,s1<0?-s1:s1,s2<0?-s2:s2,s3<0?-s3:s3,s4<0?-s4:s4);}
if(p2){tail=Math.max(tail,mkB4(hC,0,H,sz,o+4,hA[b],(hB[b]-hA[b])/H,bA[b],(bB[b]-bA[b])/H,this.skH[b],yb));
let el=l0,er=r0;const dl=(l1-l0)/H,dr=(r1-r0)/H;
for(let m=0;m<H;m++){el+=dl;er+=dr;hL[m]+=yb[m]*el;hR[m]+=yb[m]*er;}}
}
if(p2){const wa=p4?1-w4a:1,wb=p4?1-w4:1;mkHbUp(hL,this.uL,Lo,off,wa,wb);mkHbUp(hR,this.uR,Ro,off,wa,wb);}
if(tail<MK_VQ*1e-3&&cm===0){sz.fill(0);this.stail=0;}else this.stail=tail||(cm>0?1:0);
}
let hgT=1;if(P.hpg>=.5){hgT=0;for(const v of T1.V)if(v.on&&!v.ghost&&v.vm){hgT=1;break;}}
const hg0=this.hg;this.hg=sm(this.hg,hgT);const hgd=(this.hg-hg0)/CR;
const dG=W.vocDir(Math.max(0,Math.min(127,this.sDir)))*Math.SQRT1_2,hG=Math.max(0,Math.min(127,this.sHpl))/127*Math.SQRT1_2;
if(E2&&(dG>0||(hG>0&&(this.hg>0||hg0>0)))){
const z=this.hz,g=this.hpG;let s1=z[0],s2=z[1],s3=z[2],s4=z[3],h=hg0;const hp=hG>0&&(this.hg>0||hg0>0);
const k1=MK_HK[0],k2=MK_HK[1],b1=1/(1+g*(g+k1)),b2=1/(1+g*(g+k2));
for(let n=0;n<CR;n++){
const x=E2[io+n]*gb[n];let y=x*dG;h+=hgd;
if(hp){
let v3=x-s2,v1=b1*s1+g*b1*v3,v2=s2+g*b1*s1+g*g*b1*v3;s1=2*v1-s1;s2=2*v2-s2;const u=x-k1*v1-v2;
v3=u-s4;v1=b2*s3+g*b2*v3;v2=s4+g*b2*s3+g*g*b2*v3;s3=2*v1-s3;s4=2*v2-s4;y+=(u-k2*v1-v2)*hG*h;
}
Lo[off+n]+=y;Ro[off+n]+=y;
}
z[0]=mkFl(s1);z[1]=mkFl(s2);z[2]=mkFl(s3);z[3]=mkFl(s4);this.htail=1;
}else if(this.htail){this.hz.fill(0);this.htail=0;}
for(let n=off;n<off+CR;n++){const a=Lo[n],b=Ro[n];
if(a>1||a<-1){const d=(a<0?-a:a)-1;Lo[n]=(a<0?-1:1)*(1+d/(1+d));}
if(b>1||b<-1){const d=(b<0?-b:b)-1;Ro[n]=(b<0?-1:1)*(1+d/(1+d));}}
}
bands(){const o=[],g=this.gg+(1-this.gg)*this.hw;for(let b=0;b<MK_VN;b++)o.push(+(this.env[b]*g).toFixed(6));return o;}
}
const MK_SOLOS=CR/(.005*SR);
class MkCore{
constructor(host,init){
this.h=host;this.seed=0;this.arp=0;this.keys=[];this.ord=0;this.phm=new Map();this.mode=0;this.tv=1;this.split=60;this.scl=0;this.skey=0;this.usc=null;
this.sc=new Float64Array(12);this.scOn=false;this.lim_=0;this.solo_=0;this.vmax=4;this.v8off_=0;this.sg=[1,1];this.tap_='';
this.bL=new Float32Array(CR);this.bR=new Float32Array(CR);
this.inE1=null;this.inE2=null;this.io=0;this.vc=new MkVoc(this);
const pm=init&&typeof init==='object'?init:null,tt=pm&&Array.isArray(pm.t)?pm.t:[];
this.top(pm||{});this.vc.load(pm&&pm.voc);
this.tm=[new MkTim(host,tt[0]||null,0,this),new MkTim(host,tt[1]||null,1,this)];
this.recap();
this.fx=new MkFx(host);const fa=this.fx.active();this.fx.load(pm);this.fxSettle(fa);
}
get T(){return this.tm[0].T;}
get g1(){return this.tm[0].g1;}
get g2(){return this.tm[0].g2;}
get tap(){return this.tap_;}
set tap(x){this.tap_=x;this.tm[0].tap=x;}
get scopeOn(){return this.tm[0].scopeOn;}
set scopeOn(x){this.tm[0].scopeOn=x;this.tm[1].scopeOn=x;}
get lim(){return this.lim_;}
set lim(x){if(x===this.lim_)return;this.lim_=x;this.recap(true);}
get v8off(){return this.v8off_|0;}
set v8off(x){x=x?1:0;if(x===this.v8off_)return;this.v8off_=x;this.recap(true);}
get limS(){return this.limS_|0;}
set limS(x){if(x===(this.limS_|0))return;this.limS_=x;this.recap(true);}
get solo(){return this.solo_;}
set solo(x){this.solo_=x===1||x===2?x:0;this.soloStep();}
top(pm){
const r=(x,lo,hi,d)=>(typeof x==='number'&&isFinite(x)?Math.max(lo,Math.min(hi,Math.round(x))):d);
const m0=this.mode,s0=this.split,t0=this.tv;
if(pm.arp&&typeof pm.arp==='object')this.arp=pm.arp.on>=.5?1:0;
this.mode=r(pm.mode,0,3,this.mode);this.tv=r(pm.tv,0,2,this.tv);if(typeof pm.vmax==='number'&&isFinite(pm.vmax))this.vmax=pm.vmax>=6?8:4;this.split=r(pm.split,0,127,this.split);
const k0=this.scl+'|'+this.skey+'|'+(this.usc?this.usc.join(','):'');
this.scl=r(pm.scale,0,9,this.scl);this.skey=r(pm.skey,0,11,this.skey);
if(Array.isArray(pm.usc))this.usc=pm.usc.map(x=>(typeof x==='number'&&isFinite(x)?Math.max(-100,Math.min(100,x)):0));else if('usc'in pm)this.usc=null;
const sk=this.scl+'|'+this.skey+'|'+(this.usc?this.usc.join(','):'');
if(sk!==k0){let on=false;for(let pc=0;pc<12;pc++){const c=MKW.sclCt(this.scl,this.skey,this.usc,pc)/100;this.sc[pc]=c;if(c!==0)on=true;}this.scOn=on;}
return[this.mode!==m0||(this.mode===2&&this.split!==s0),sk!==k0,this.tv!==t0];
}
tuned(note){return this.scOn?note+this.sc[((Math.round(note)%12)+12)%12]:note;}
dual(){return this.mode===1||this.mode===2;}
recap(){
const A=this.tm[0],B=this.tm[1],L=this.lim_,LS=this.limS_|0,ch=[false,false],V=this.vmax===8&&L<1&&!this.v8off_?8:4;
const set=(t,k,cv,cu,ea)=>{if(t.cv!==cv||t.cu!==cu||t.ea!==ea)ch[k]=true;t.eaP=t.ea;t.cv=cv;t.cu=cu;t.ea=ea;};
const as=t=>Math.max(0,Math.min(2,Math.round(t.T.asg)));
if(!this.dual()){set(A,0,L>=2?2:V,LS>=1?2:V,as(A));set(B,1,L>=2?2:V,LS>=1?2:V,as(B));return ch;}
const a=as(A),b=as(B);let na,nb;
if(a===0||b===0){na=a===0?1:a===1?V-1:V/2;nb=b===0?1:b===1?V-1:V/2;}
else{na=(V===8?[2,4,6]:[1,2,3])[this.tv];nb=V-na;}
if(L>=2){na=1;nb=1;}
const ea=(n,x)=>(n<=1?0:x),cu=n=>Math.min(n,LS>=1?2:V);
set(A,0,na,cu(na),ea(na,a));set(B,1,nb,cu(nb),ea(nb,b));
return ch;
}
routes(note,k,d){if(d&&this.dual())return((d>>k)&1)===1;return this.mode===1?true:this.mode===2?(note<this.split?k===0:k===1):k===0;}
keysEv(ty){if(ty===9){this.tm[0].keyReset();this.tm[1].keyReset();}}
after(route,reas,ch,soft){
const R=this.tm;
if(route&&this.keys.length){
const ks=this.keys.slice().sort((a,b)=>a.ord-b.ord),ph=R.map(t=>{const m=new Map();for(const v of t.V)if(v.on&&!v.ghost&&v.gate&&!m.has(v.id))m.set(v.id,{t1:v.t1,t2:v.t2,sp:v.sp,l1:v.l1,l2:v.l2,tw:v.tw,wn:v.wn});return m;});
for(let k=0;k<2;k++){
const l=ks.filter(x=>this.routes(x.note,k,x.d)),same=!reas[k]&&!ch[k]&&l.length===R[k].keys.length&&l.every(x=>R[k].keys.some(y=>y.id===x.id));
if(same)continue;
if(l.length||R[k].sounding()||R[k].keys.length)R[k].reassign(l,!reas[k]&&!ch[k],ph[1-k],soft);
}
return;
}
for(let k=0;k<2;k++)if((reas[k]||ch[k])&&R[k].sounding())R[k].reassign(undefined,undefined,undefined,soft);
}
load(pm){
pm=pm&&typeof pm==='object'?pm:{};const tt=Array.isArray(pm.t)?pm.t:[];
const fa=this.fx.active();this.fx.load(pm);this.fxSettle(fa);
const m0=this.mode;this.vc.load(pm.voc);if(!this.busy())this.vc.settle();
const[route,scl]=this.top(pm),ra=this.tm[0].load(tt[0]||null),rb=this.tm[1].load(tt[1]||null);
if(scl){this.tm[0].rescale();this.tm[1].rescale();}
const ch=this.recap();if((m0===3)!==(this.mode===3)){ch[0]=true;this.sqMode();}this.after(route,[ra,rb],ch);
}
set(o){
let a=null,b=null,fx=false;const tp={},fa=this.fx.active(),m0=this.mode;
for(const path in o){
if(path.startsWith('t.0.'))(a||(a={}))[path]=o[path];
else if(path.startsWith('t.1.'))(b||(b={}))[path]=o[path];
else if(path==='voc.hold')this.vc.setHold(Array.isArray(o[path])?o[path]:null);
else{const v=+o[path];if(!isFinite(v))continue;const q=path.split('.');
if(q[0]==='voc')this.vc.set(q[1],q[2],v);
else if(q[0]==='mfx'||q[0]==='dly'||q[0]==='eq'){this.fx.set(q[0],q[1],v);fx=true;}
else if(q[0]==='usc'){const u=this.usc?this.usc.slice():new Array(12).fill(0),j=+q[1];if(j>=0&&j<12){u[j]=v;tp.usc=u;}}
else if(q[0]==='arp'){if(q[1]==='on')this.arp=v>=.5?1:0;}
else if(q.length===1&&(q[0]==='mode'||q[0]==='tv'||q[0]==='split'||q[0]==='scale'||q[0]==='skey'||q[0]==='vmax'))tp[q[0]]=v;}
}
const[route,scl]=this.top(tp),ra=a?this.tm[0].set(a):false,rb=b?this.tm[1].set(b):false;
if(scl){this.tm[0].rescale();this.tm[1].rescale();}
const ch=this.recap();if((m0===3)!==(this.mode===3)){ch[0]=true;this.sqMode();}this.after(route,[ra,rb],ch,(m0===3)===(this.mode===3));
if(fx)this.fxSettle(fa);
}
wheel(o){this.tm[0].wheel(o);this.tm[1].wheel(o);}
sqMode(){for(const t of this.tm){if(this.mode===3&&t.rec)t.rec=null;t.sqDirty=true;}}
recMsg(m){const t=this.tm[m&&m.ti===1?1:0];t.recMsg(m);}
sqScope(){return[this.tm[0].sqInfo(),this.tm[1].sqInfo()];}
busy(){return this.keys.length>0||this.tm[0].busy()||this.tm[1].busy();}
fxHot(){return this.fx.hot();}
inSet(inp){const n=inp?inp.length:0;this.inE1=n>0?inp[0]:null;this.inE2=n>1?inp[1]:null;}
vocHot(){return this.mode===3&&this.h.P.eng===3&&this.vc.hot();}
vmOn(){for(const v of this.tm[0].V)if(v.on&&v.vm)return true;return false;}
fxEnd(L,R){if(this.fx.pend){this.fx.run(L,R);if(!this.fx.hot()&&!this.busy())this.fx.settle();}}
fxSettle(fa){if(this.busy())return;const F=this.fx;if(!fa)F.quiet=1e9;else if(F.hot())return;F.settle();}
count(){return this.tm[0].count()+this.tm[1].count();}
has(id){for(const t of this.tm){if(t.keys.some(k=>k.id===id))return true;for(const v of t.V)if(v.on&&!v.ghost&&v.id===id)return true;}return false;}
endCheck(id){if(id<0)return;for(const t of this.tm)if(t.holds(id))return;this.phm.delete(id);this.h.ended.push(id);}
notePh(ti,id,v){
let e=this.phm.get(id);if(!e){if(this.phm.size>256)this.phm.clear();e={a:[],j:[0,0]};this.phm.set(id,e);}
const j=e.j[ti]++;if(j<e.a.length){v.t1=e.a[j][0];v.t2=e.a[j][1];}else e.a.push([v.t1,v.t2]);
}
noteOn(id,note,vel,d,e){
if(!this.seed)this.seed=((Math.random()*4294967295)>>>0)||1;
d=d>0&&d<4?d:0;this.keys.push(d?{id,note,vel,ord:++this.ord,d}:{id,note,vel,ord:++this.ord});
for(let k=0;k<2;k++)if(this.routes(note,k,d))this.tm[k].noteOn(id,note,vel,e||null);
}
lbEv(p,x,r){p=p|0;if(!(p>=0&&p<PV_M)||typeof x!=='number'){this.lkBad=(this.lkBad|0)+1;return;}this.tm[PVMT[p]].lbEvM(p,x,r|0);}
lbPrep(){}
lkBadN(){return this.lkBad|0;}
lkRep(){return this.tm[0].lkRepM().concat(this.tm[1].lkRepM());}
dropKey(id){const i=this.keys.findIndex(k=>k.id===id);if(i>=0)this.keys.splice(i,1);}
noteOff(id){this.dropKey(id);let any=false;for(const t of this.tm)if(t.holds(id)){t.noteOff(id);any=true;}if(!any)this.endCheck(id);}
retune(id,note,tau){const k=this.keys.find(x=>x.id===id);if(k)k.note=note;for(const t of this.tm)t.retune(id,note,tau);}
fastOff(id,tau){this.dropKey(id);for(const t of this.tm)t.fastOff(id,tau);}
killId(id){this.dropKey(id);for(const t of this.tm)t.killId(id);}
allOff(){this.keys.length=0;for(const t of this.tm)t.allOff();}
panic(){this.keys.length=0;this.phm.clear();for(const t of this.tm)t.panic();this.fx.kill();}
handOver(n){
const held=this.keys.slice().sort((a,b)=>a.ord-b.ord).map(k=>({id:k.id,note:k.note,vel:k.vel}));
this.keys.length=0;for(const t of this.tm)t.handOver(n);
return held;
}
adopt(held,n){
for(const h of held)this.noteOn(h.id,h.note,h.vel);
for(const t of this.tm)for(const v of t.V)if(v.on&&!v.ghost){v.fin=n;v.finN=n;}
}
idle(n,fr){this.fx.idle(n);this.tm[0].idle(n,fr);this.tm[1].idle(n,fr);this.soloStep();}
soloStep(){const s=this.solo_,g=this.sg;let mv=false;for(let k=0;k<2;k++){const tg=s===0||s===k+1?1:0;if(g[k]!==tg&&!this.tm[k].busy()){g[k]=tg;continue;}if(g[k]!==tg){g[k]=tg>g[k]?Math.min(tg,g[k]+MK_SOLOS):Math.max(tg,g[k]-MK_SOLOS);mv=true;}}return mv;}
block(Lo,Ro,off,frame){
if(MKNT_Q.length)mkntWork();
const g0=this.sg[0],g1=this.sg[1];this.soloStep();
const FX=this.fx,fxa=(!this.tap_||this.tap_==='fx')&&FX.active(),VL=fxa?FX.bL:Lo,VR=fxa?FX.bR:Ro,vo=off;
if(fxa){if(FX.qf!==frame-off){FX.qf=frame-off;VL.fill(0);VR.fill(0);}FX.pend=true;}
const voc=this.mode===3||this.vmOn();
if(voc){this.vc.car.fill(0);this.vc.carR.fill(0);}this.io=off;
for(let k=0;k<2;k++){
const t=this.tm[k],a=k?g1:g0,b=this.sg[k];
if(!(t.busy()||(k===0&&this.tap_==='lfo'))){t.idle(CR,frame);continue;}
if(a===1&&b===1){t.block(VL,VR,vo,frame);continue;}
const L=this.bL,R=this.bR;L.fill(0);R.fill(0);t.block(L,R,0,frame);
if(a===0&&b===0)continue;
const d=(b-a)/CR;let g=a;for(let i=0;i<CR;i++){g+=d;VL[vo+i]+=L[i]*g;VR[vo+i]+=R[i]*g;}
}
if(voc)this.vc.block(VL,VR,vo);
if(!fxa)FX.idle(CR);
}
scope(){const o=this.tm[0].scope();for(const x of this.tm[1].scope()){x.tb=2;o.push(x);}return o;}
}
class AnalogCore extends AudioWorkletProcessor{
constructor(opt){
super();
this.P=defaults();
this.A=newEnv();this.F=newEnv();this.M=newEnv();
this.V=[];for(let i=0;i<POOL;i++)this.V.push(new Voice(i));
this.q=[];
this.stack=[];
this.bl=new Float64Array(CR);this.br=new Float64Array(CR);
this.Dc=new LkD(this.A,this.F,this.M);const Dc=this.Dc;
this.oW=Dc.oW;this.oSemi=Dc.oSemi;this.oRat=Dc.oRat;this.oLvl=Dc.oLvl;this.oPw=Dc.oPw;this.cutN0=60;
this.uniG=Dc.uniG;this.uniR=Dc.uniR;this.uniN=Dc.uniN;
this.msrc=new Int32Array(NSLOT);this.mdst=new Int32Array(NSLOT);this.mamt=new Float64Array(NSLOT);
this.src=new Float64Array(NSRC);this.dst=new Float64Array(NDST);
this.gl1=0;this.gl2=0;
this.gsh1=Math.random()*2-1;this.gsh2=Math.random()*2-1;
this.bpm=120;this.songStart=-1;this.sqSong=null;this.ended=[];this.ageCtr=0;this.stereo=false;
this.busy=0;this.busyN=0;this.lastRep=0;this.alive=true;this.qMax=0;
this.scopeOn=false;this.scopeNext=0;this.sc=new Float64Array(NSRC);this.scHas=false;this.focus=null;
this.scopeDst=false;this.scD=new Float64Array(NDST);
this.tnext=[];
this.pend=null;this.xfState=0;this.xg=1;this.xg1=1;
this.ghosts=[];this.spare=[];this.xfT=0;this.xfA=1;this.xfHeld=null;this.xfWait=0;this.xfN=0;
this.xfNeedFm=false;this.xfZC=null;this.zL=new Float32Array(CR);this.zR=new Float32Array(CR);
this.dcC=Math.exp(-2*Math.PI*5/SR);this.dcS=new Float64Array(4);
this.uniMod=false;
this.fm=FM_INIT;this.alg=ALGS[0];this.fbShift=0;this.fmBypass=false;this.fmRoutesFilt=false;this.pendFm=null;
this.gx=null;this.lvOn=false;this.lvNext=0;this.curF=0;this.fr=ptState();this.frStamp=-1;this.frPh=new Float64Array(6);this.frInc=new Float64Array(6);this.frF=new Float64Array(6).fill(-1);
this.pendS=null;this.xfLen=EXF_N;this.sxfOn=false;
this.sxfG=null;this.sxkN=0;this.sxt=0;this.sxfFin=false;
this.oL=new Float32Array(CR);this.oR=new Float32Array(CR);this.nL=new Float32Array(CR);this.nR=new Float32Array(CR);
this.sxBlk=0;
this.ps={act:new Uint8Array(6),g:new Float64Array(6),dg:new Float64Array(6),ph:new Float64Array(6),inc:new Float64Array(6),
w:new Float64Array(6),dw:new Float64Array(6),ta:[null,null,null,null,null,null],tb:[null,null,null,null,null,null],fs:new Float64Array(6),
ord:new Int8Array(6),fk:new Int8Array(6),ms:new Int8Array(36),mn:new Uint8Array(6),ca:new Uint8Array(6),tw:new Uint8Array(6)};
this.hasPerf=typeof performance!=='undefined'&&typeof performance.now==='function';
this.lkOn=false;this.lkBad=0;this.lkEv=null;this.lb=null;this.lbT=null;this.lbS=null;this.lbR=null;this.lbN=0;this.lbX=0;this.lbPn=0;this.lbPs=null;this.lbRL=null;this.lbRc=0;this.lbRm=0;this.lbP=false;this.PR=null;this.lkMd=null;this.mamB=null;this.lkTap=false;this.lkRep=null;this.lkRepI=0;this.lkRepT=0;
const po=opt&&opt.processorOptions;
this.mk=new MkCore(this,po&&po.mk);
if(po&&po.patch)this.setParams(po.patch);else this.derive();
if(po&&po.mods)this.setMods(po.mods);
if(po&&po.fm6)this.setFm(po.fm6,false);
this.kfS=null;this.kfX=null;this.kfNeed=null;this.kf2Msg(po);
this.port.onmessage=e=>this.onMsg(e.data);
}
onMsg(m){
this.kf2Msg(m);
if(m.set&&typeof m.set.eng==='number')for(const k of KF12_Z)if(!(k in m.set))m.set[k]=0;
if(m.set&&typeof m.set.eng==='number')for(const k in KS4_N)if(!(k in m.set))m.set[k]=KS4_N[k];
if(m.ev){for(const e of m.ev)this.enqueue(e);}
if(m.kfKey)this.kf1Key(m.kfKey,m.kfT);
if(m.mk)this.mk.load(m.mk);
if(m.mkSet)this.mk.set(m.mkSet);
if(m.mkWheel)this.mk.wheel(m.mkWheel);
if(m.mkSeed!=null)this.mk.seed=(m.mkSeed>>>0)||1;
if(m.mkScope!=null){this.mk.scopeOn=!!m.mkScope;this.mk.scopeNext=0;}
if(m.mkTap!=null)this.mk.tap=String(m.mkTap);
if(m.mkSolo!=null)this.mk.solo=m.mkSolo|0;
if(m.mkRec)this.mk.recMsg(m.mkRec);
if(m.mkSong)this.sqSong=m.mkSong;
if(m.mkHoldGet)this.port.postMessage({mkHold:this.mk.vc.capture()});
if(m.mkLed!=null){this.mk.vc.lvOn=!!m.mkLed;this.mk.vc.lvPk[0]=this.mk.vc.lvPk[1]=0;}
if(m.mkFxIn)this.mk.fx.tin=m.mkFxIn.l&&m.mkFxIn.r?{l:m.mkFxIn.l,r:m.mkFxIn.r}:null,this.mk.fx.tinP=0;
if(m.mkFxKill)this.mk.fx.kill();
if(m.mkFxFrz!=null)this.mk.fx.frz=m.mkFxFrz>=0?m.mkFxFrz%1:-1;
if(m.mkw)mkwAdd(m.mkw);
if(m.lf!==undefined)this.lfMsg(m.lf);
if(m.morphStop){this.srInit();for(const k of m.morphStop.keys||[])this.moDrop(k);}
if(m.morph)this.moMsg(m.morph);
if(m.v6a)this.v6aMsg(m.v6a);
if(m.v6aProbe!==undefined)this.v6pr=m.v6aProbe||null;
if('sr'in m)this.srMsg(m.sr);
if(m.set&&(this.srOn||this.mo))this.srSetIn(m.set,!!m.xf);
if(m.srProbe!=null){this.srInit();this.srPrb=!!m.srProbe;}
if(m.moProbe!=null){this.srInit();this.moPrb=!!m.moProbe;}
if(m.n8q)this.port.postMessage({n8q:{lfMiss:this.lfMiss||0,lf:[!!this.lf1,!!this.lf2],srOn:!!this.srOn,xs:this.srXs||0,x:this.srX||0,mo:!!this.mo,defer:this.srDefer||0,n:this.srN||0,keys:this.srTab?this.srTab.map(e=>e.k):[],P:Object.assign({},this.P)}});
if(m.set)this.setReq(m.set,!!m.xf,m.fm6||null);
if(m.mods)this.setMods(m.mods);
if(m.fm6&&!m.set)this.fmMsg(m.fm6);
if(m.fmxLv!=null){this.lvOn=!!m.fmxLv;this.lvNext=0;}
if(m.tempo){
const e={bpm:m.tempo.bpm||120,start:m.tempo.start==null?-1:m.tempo.start,at:m.tempo.at};
if(e.at!=null&&isFinite(e.at)){this.tnext.push(e);this.tnext.sort((a,b)=>a.at-b.at);}
else{this.bpm=e.bpm;this.songStart=e.start;this.tnext.length=0;}
}
if(m.scope!=null){this.scopeOn=!!m.scope;this.scopeNext=0;}
if(m.scopeDst!=null){this.scopeDst=!!m.scopeDst;this.scD.fill(0);}
if(m.dispose)this.alive=false;
if(m.lkMd){this.lkMd=this.lkMd||{};for(const k in m.lkMd)this.lkMd[k]=m.lkMd[k];}
if(m.lkProbe!=null){this.lkTap=!!m.lkProbe;this.lkRep=null;this.lkRepI=typeof m.lkProbe==='number'&&m.lkProbe>=16?m.lkProbe|0:0;this.lkRepT=0;}
if(m.lkInfo)this.port.postMessage({lkInfo:this.lkInfoOf()});
if(m.k1Dump)this.port.postMessage({k1Dump:{P:Object.assign({},this.P),mods:Array.from(this.msrc,(s,i)=>[s,this.mdst[i],this.mamt[i]]).filter(x=>x[0]),mk:this.mk.tm.map(t=>JSON.parse(JSON.stringify(t.T))),mkTop:{mode:this.mk.mode,tv:this.mk.tv,split:this.mk.split,scl:this.mk.scl,skey:this.mk.skey,cap:this.mk.tm.map(t=>[t.cv,t.cu])},voc:Object.assign({},this.mk.vc.P),fmx:this.gx?{on:Array.from(this.gx.on),fmS:Array.from(this.gx.fmS),am:Array.from(this.gx.am),amG:Array.from(this.gx.amG),pit:this.gx.pit.map(x=>!!x),pt:this.gx.pe.slice(6).map(x=>!!x&&Array.from(x.v).some(y=>Math.abs(y)>1e-9))}:null,peg:!this.gx&&!!(this.fm&&this.fm.peg&&!this.fm.peg.l.every(x=>x===50))}});
}
enqueue(e){
const q=this.q;
if(e[1]===4){
for(let i=q.length-1;i>=0;i--)if(q[i][2]===e[2]&&q[i][1]!==5&&q[i][1]!==6&&q[i][1]<11)q.splice(i,1);
this.mk.killId(e[2]);
const v=this.findId(e[2]);if(v)this.fadeOut(v,96);this.dropStack(e[2]);this.heldDrop(e[2]);
return;
}
if(e[1]===8){for(let i=q.length-1;i>=0;i--)if(q[i][2]===e[2]&&q[i][1]===3)q.splice(i,1);return;}
const f=Math.round(e[0]*SR);
if(e[1]===12){const c=e[3]|0;for(let i=q.length-1;i>=0;i--)if(q[i][1]===11&&q[i][0]>=f&&(c>=0?q[i][3]===c||q[i][3]<0:q[i][3]===c))q.splice(i,1);return;}
let ev;
if(e.length>7){ev=e.slice();ev[0]=f;if(e[1]===1)this.lkPrep(ev);else if(e[1]===11)this.lbPrep(e[3]);}
else ev=e.length>6?[f,e[1],e[2],e[3],e[4],e[5],e[6]]:[f,e[1],e[2],e[3],e[4],e[5]];
let i=q.length;while(i>0&&q[i-1][0]>f)i--;
q.splice(i,0,ev);
}
setReq(o,force,fm){
if(typeof o.eng==='number'&&o.eng!==this.P.eng&&(o.eng===3||this.P.eng===3)){this.mkEng(o,fm);return;}
let active=false;for(const v of this.V)if(v.on){active=true;break;}
if(active&&typeof o.eng==='number'&&o.eng!==this.P.eng){
const m=this.pend?Object.assign({},this.pend,o):o;this.pend=null;this.engXf(m);if(fm)this.fmMsg(fm);return;
}
if(this.xfState===3&&!this.sxfOn){this.setParams(o);if(fm)this.fmMsg(fm);return;}
if(this.pend){Object.assign(this.pend,o);if(fm)this.pendFm=fm;return;}
if(this.pendS){Object.assign(this.pendS.o,o);if(fm)this.pendS.fm=fm;return;}
if(active){
let xf=force;const P=this.P;
if(!xf)for(const k of XF_KEYS)if(k in o&&typeof o[k]==='number'&&o[k]!==P[k]){xf=true;break;}
if(!xf&&fm&&P.eng===1&&this.fmStruct(fm))xf=true;
if(xf){
if((P.xfLite>=1||('mode'in o&&(o.mode>0)!==(P.mode>0)))&&!this.sxfOn){this.pend=Object.assign({},o);if(fm)this.pendFm=fm;this.xfState=1;return;}
this.structReq(o,fm);return;
}
}
this.setParams(o);if(fm)this.fmMsg(fm);
}
structReq(o,fm){
if(this.sxfOn||this.xfState){const q=this.pendS||(this.pendS={o:{},fm:null});if(o)Object.assign(q.o,o);if(fm)q.fm=fm;return;}
this.structXf(o,fm);
}
structXf(o,fm){
const g=this.mkGhost();g.V=[];
for(const v of this.V)if(v.on){const c=cloneVoice(v);c.sxo=null;c.sxE.fill(0);c.sxA=1;c.sxB=0;c.sxBlk=-1;v.sxo=c;g.V.push(c);}
g.noSpare=true;g.xfN=SXF_N;
const ow=Array.from(this.oW);
if(o&&Object.keys(o).length)this.setParams(o);
if(this.P.eng!==1)for(let n=0;n<NOSC;n++)if(this.oW[n]!==ow[n])for(const v of this.V)if(v.on){
const d=wavePhi(this.oW[n],v.pw[n])-wavePhi(ow[n],v.pw[n]);
for(let u=0;u<MAXU;u++){let t=v.ph[n*MAXU+u]+d;t-=Math.floor(t);v.ph[n*MAXU+u]=t;}
}
if(fm)this.setFm(fm,true);
this.sxkN++;
for(const v of this.V)if(v.on)v.sxk=this.sxkN;
this.sxfG=g;g.xg=g.xg1=1;this.sxfFin=false;this.sxt=0;this.sxBlk=0;
this.sxfOn=true;this.xfState=3;this.xfT=0;this.xfLen=SXF_N+SXM_N;this.xg=this.xg1=0;
}
sxMix(c,v,L,R,off){
const oL=this.oL,oR=this.oR,nL=this.nL,nR=this.nR,E=c.sxE,n=CR;
let oo=0,nn=0,on=0;
for(let i=0;i<n;i++){const a=oL[i],b=oR[i],p=nL[i],d=nR[i];oo+=a*a+b*b;nn+=p*p+d*d;on+=a*p+b*d;}
E[0]=E[0]*SX_EMA+oo;E[1]=E[1]*SX_EMA+nn;E[2]=E[2]*SX_EMA+on;
if(v&&this.xfT===SXM_N&&E[2]<0){v.pol=-v.pol;v.pl0=-v.pl0;v.pr0=-v.pr0;E[2]=-E[2];}
const t=this.sxt,u=1-t,Po=E[0],Pn=E[1],den=u*u*Po+t*t*Pn+2*u*t*E[2],tg=u*Po+t*Pn;
const sc=tg>1e-24?(den>tg/(SX_MAX*SX_MAX)?Math.sqrt(tg/den):SX_MAX):1;
const a1=u*sc,b1=t*sc,a0=c.sxA,b0=c.sxB,da=(a1-a0)/n,db=(b1-b0)/n;
let ga=a0,gb=b0;
for(let i=0;i<n;i++){ga+=da;gb+=db;L[off+i]+=oL[i]*ga+nL[i]*gb;R[off+i]+=oR[i]*ga+nR[i]*gb;}
c.sxA=a1;c.sxB=b1;
}
sxfEnd(){
this.sxfOn=false;const q=this.pendS;this.pendS=null;if(!q)return;
let active=false;for(const v of this.V)if(v.on){active=true;break;}
if(active)this.structXf(q.o,q.fm);else{if(Object.keys(q.o).length)this.setParams(q.o);if(q.fm)this.setFm(q.fm,true);}
}
mkGhost(){
const g=Object.setPrototypeOf({...this},AnalogCore.prototype);
for(const k of Object.keys(g)){const x=g[k];if(ArrayBuffer.isView(x))g[k]=x.slice();}
if(this.fr){g.fr={};for(const k of Object.keys(this.fr))g.fr[k]=this.fr[k].slice();}
g.P=Object.assign({},this.P);g.A=Object.assign({},this.A);g.F=Object.assign({},this.F);g.M=Object.assign({},this.M);
g.Dc=this.Dc.copyFor(g);
g.q=[];g.stack=[];g.ended=[];g.tnext=this.tnext.slice();g.ghosts=null;g.spare=null;
g.pend=null;g.pendFm=null;g.pendS=null;g.sxfOn=false;g.scopeOn=false;g.scopeDst=false;g.lvOn=false;g.noSpare=false;
g.xfState=4;g.xfT=0;g.xfA=this.xg1;g.xg=g.xg1=this.xg1;
if(this.ghosts.length>=3)this.dropGhost(this.ghosts.shift());
this.ghosts.push(g);
return g;
}
engXf(o){
const held=this.xfHeld?this.xfHeld.slice():[];
this.xfHeld=null;this.xfZC=null;this.xfNeedFm=false;
if(held.length){}else if(this.P.mode>0){
const v=this.monoVoice();
if(v&&v.gate)for(const s of this.stack)held.push({id:s.id,note:s.id===v.id?v.target:s.note,vel:s.vel});
}else{
const hv=this.V.filter(v=>v.on&&v.gate&&v.fade===0).sort((a,b)=>a.age-b.age);
for(const v of hv)held.push({id:v.id,note:v.target,vel:v.vel});
}
const keep=new Set(held.map(h=>h.id));
if(this.sxfOn){
const sg=this.sxfG,a=Math.cos(this.sxt*Math.PI/2);if(sg&&sg.xfState===4){sg.xfA=a;sg.xfT=0;sg.xg=sg.xg1=a;}
this.sxfG=null;this.sxfFin=false;this.xg=this.xg1=Math.sin(this.sxt*Math.PI/2);
}
for(const v of this.V)if(v.on&&!keep.has(v.id))this.ended.push(v.id);
for(const s of this.stack)if(!keep.has(s.id)&&!this.findId(s.id))this.ended.push(s.id);
const g=this.mkGhost();this.sxfOn=false;this.pendS=null;this.xfLen=EXF_N;
const V=this.spare.length?this.spare.pop():Array.from({length:POOL},(_,i)=>new Voice(i));
for(const v of V){v.on=false;v.id=-1;v.fade=0;v.gate=false;}
this.V=V;this.stack=[];
const fmWas=this.pendFm;this.setParams(o);this.fmPendApply();
if(this.P.eng===3){
this.xfState=0;this.xg=this.xg1=1;g.xfN=Math.round(clamp(MKW.atk(this.mk.T.e2.a),EXF_N/SR,.5)*SR);this.mk.adopt(held,EXF_N);return;
}
this.xfState=3;this.xfT=0;this.xg=this.xg1=0;
const att=this.P.eng===1&&this.P.fmAmp<1?0:this.P.aA;
g.xfN=Math.round(clamp(att||0,EXF_N/SR,.5)*SR);
const one=this.P.mode>0?held.length>0:held.length===1;
const gv=one?(g.P.mode>0?g.monoVoice():g.findId(held[0].id)):null;
this.xfHeld=held;this.xfWait=2;this.xfNeedFm=this.P.eng===1&&!fmWas;
this.xfZC=this.P.eng===1&&gv?{g,v:gv,prev:0,left:Math.round(SR/25),ok:false}:null;
this.xfTry();
}
mkEng(o,fm){
const m=this.pend?Object.assign({},this.pend,o):o;this.pend=null;
if(o.eng===3){
let active=false;for(const v of this.V)if(v.on){active=true;break;}
if(active||this.xfHeld){this.engXf(m);return;}
this.setParams(m);if(fm)this.fmMsg(fm);return;
}
const held=this.mk.busy()?this.mk.handOver(EXF_N):[];
if(this.sxfOn||this.pendS){this.sxfOn=false;this.pendS=null;this.sxfG=null;}
this.setParams(m);if(fm)this.fmMsg(fm);
if(!held.length){this.xfState=0;this.xg=this.xg1=1;return;}
this.xfState=3;this.xfT=0;this.xg=this.xg1=0;this.xfLen=EXF_N;
this.xfHeld=held;this.xfWait=2;this.xfNeedFm=this.P.eng===1&&!fm;this.xfZC=null;
this.xfTry();
}
xfTry(){
if(this.xfHeld&&!this.xfNeedFm&&(!this.xfZC||this.xfZC.ok)){this.xfZC=null;this.engStart(this.xfHeld);}
}
engStart(held){
this.xfHeld=null;this.xfZC=null;this.xfNeedFm=false;this.xfT=0;
if(this.P.mode>0){
if(held.length){const t=held[held.length-1];this.stack=held.map(h=>({id:h.id,note:h.note,vel:h.vel}));this.startVoice(this.freeSlot(),t.id,t.note,t.vel,-1);}
}else for(const h of held){this.stealIfFull();this.startVoice(this.freeSlot(),h.id,h.note,h.vel,-1);}
}
heldDrop(id){
const H=this.xfHeld;if(!H)return false;
const k=H.findIndex(h=>h.id===id);if(k<0)return false;
H.splice(k,1);this.ended.push(id);if(!H.length){this.xfZC=null;this.xfNeedFm=false;this.engStart(H);}return true;
}
heldAllEnd(){const H=this.xfHeld;if(H){for(const h of H)this.ended.push(h.id);this.xfHeld=null;this.xfZC=null;this.xfNeedFm=false;}}
dropGhost(g){for(const v of g.V){v.on=false;v.id=-1;v.fade=0;}if(!g.noSpare&&this.spare.length<2)this.spare.push(g.V);}
xfBlock(){
if(this.sxfFin){this.sxfFin=false;const g=this.sxfG;this.sxfG=null;if(g)g.xfState=5;this.sxfEnd();}
this.xg=this.xg1;
if(this.xfState>=3){
this.xfT+=CR;const x=Math.min(1,this.xfT/(this.xfState===4?this.xfN||EXF_N:this.xfLen||EXF_N));
if(this.xfState===3&&this.sxfOn){
this.sxt=Math.max(0,(this.xfT-SXM_N)/SXF_N);this.xg1=1;if(x>=1){this.sxt=1;this.xfState=0;this.sxfFin=true;}return;
}
if(this.xfState===3){if(this.xfHeld){this.xfT=0;this.xg1=0;return;}this.xg1=Math.sin(x*Math.PI/2);if(x>=1){this.xg1=1;this.xfState=0;this.sxfEnd();}}
else{this.xg1=x>=1?0:this.xfA*Math.cos(x*Math.PI/2);if(x>=1)this.xfState=5;}
return;
}
if(this.xfState===1){this.xg1=Math.max(0,this.xg-XF_D);if(this.xg===0){const o=this.pend;this.pend=null;if(o)this.setParams(o);this.fmPendApply();this.xfState=2;this.xg1=Math.min(1,XF_D);}}
else if(this.xfState===2){this.xg1=Math.min(1,this.xg+XF_D);if(this.xg1>=1){this.xfState=0;if(this.pendS)this.sxfEnd();}}
}
setParams(o){
const P=this.P,mono0=P.mode>0,eng0=P.eng;
for(const k in o)if(k in P&&typeof o[k]==='number'&&isFinite(o[k]))P[k]=o[k];
if('mkLim'in o)this.mk.lim=P.mkLim|0;
if('mkLimS'in o)this.mk.limS=P.mkLimS|0;
if('mk8off'in o)this.mk.v8off=P.mk8off|0;
if(P.eng!==eng0){
for(const s of this.stack)if(!this.findId(s.id))this.ended.push(s.id);
this.stack.length=0;
for(const v of this.V)if(v.on)this.endVoice(v);
}else if(P.eng===1&&('fmAtk'in o||'fmDec'in o||'fmRel'in o||'fmBite'in o)){
for(const v of this.V)if(v.on)for(let k=0;k<6;k++)if(v.fix[k]<4)this.fmAdvance(v,k,v.fix[k]);
}
if((P.mode>0)!==mono0){
for(const v of this.V)if(v.on&&v.gate)this.releaseV(v);
for(const s of this.stack)if(!this.findId(s.id))this.ended.push(s.id);
this.stack.length=0;
}
this.derive();
}
setMods(list){
this.msrc.fill(0);this.mdst.fill(0);this.mamt.fill(0);
for(let i=0;i<Math.min(list.length,NSLOT);i++){
const s=list[i];this.msrc[i]=s.src|0;this.mdst[i]=s.dst|0;this.mamt[i]=clamp(+s.amt||0,-1,1);
}
if(this.mamB){this.mamB=null;this.lkModsApply();}
this.uniMod=false;for(let i=0;i<NSLOT;i++)if(this.msrc[i]&&this.mdst[i]===D_UNIDET&&this.mamt[i]!==0)this.uniMod=true;
this.fmRoutesFilt=false;
for(let i=0;i<NSLOT;i++){const d=this.mdst[i];if(this.msrc[i]&&this.mamt[i]!==0&&(d===D_CUT||d===D_RES||d===D_DRIVE||d===D_FENV))this.fmRoutesFilt=true;}
this.fmBypassCalc();
}
derive(){
const Dc=this.Dc;
if(this.lbP){const PR=this.PR;Object.assign(PR,this.P);for(let q=0;q<PV_AL;q++)if(this.lbPs[q])PR[PVA[q]]=this.lb[q];}
this.deriveInto(Dc,this.lbP?this.PR:this.P);
this.cutN0=Dc.cutN0;this.drv0=Dc.drv0;this.outG0=Dc.outG0;this.stereo=Dc.stereo;this.sync=Dc.sync;this.mix=Dc.mix;
this.fmBypassCalc();
if(this.lkOn)this.lkAll(false);
}
deriveInto(D,P){
envCoefs(D.A,P.aA,P.aD,P.aS,P.aR,P.aCurve);
envCoefs(D.F,P.fA,P.fD,P.fS,P.fR,P.fCurve);
envCoefs(D.M,P.mA,P.mD,P.mS,P.mR,P.mCurve);
this.ks4Der(D,P);
const det=P.uniDet,semis=(0.25*det+0.75*det*det*det*det)*1.8;
const side=-0.73764*P.uniMix*P.uniMix+1.2841*P.uniMix+0.044372,mid=-0.55366*P.uniMix+0.99785;
let anyUni=false;
for(let o=0;o<NOSC;o++){
const on='o'+(o+1);
D.oW[o]=clamp(P[on+'w']|0,0,4);D.oSemi[o]=P[on+'oct']*12+P[on+'semi']+P[on+'fine']/100;
D.oRat[o]=Math.pow(2,D.oSemi[o]/12);
D.oLvl[o]=P[on+'lvl'];D.oPw[o]=P[on+'pw'];
const n=clamp(P[on+'uni']|0,1,MAXU),pos=UNI[n];D.uniN[o]=n;if(n>1)anyUni=true;
let norm=0;for(let u=0;u<n;u++){const g=n===1?1:(pos[u]===0?mid:side);norm+=g*g;}
norm=1/Math.sqrt(norm);
for(let u=0;u<n;u++){
const k=o*MAXU+u,g=(n===1?1:(pos[u]===0?mid:side))*norm*(n>1?1.4:1);
const pan=n===1?0:(u/(n-1)*2-1)*P.uniWidth;
D.uniG[2*k]=g*Math.sqrt(1-pan);D.uniG[2*k+1]=g*Math.sqrt(1+pan);
D.uniR[k]=Math.pow(2,pos[u]*semis/12);
}
}
D.stereo=anyUni&&P.uniWidth>.01;
D.sync=P.o2sync>=.5?1:0;
D.mix=(P.ftype|0)===6?KF2_VMIX:FMIX[clamp(P.ftype|0,0,5)];
D.cutN0=69+12*Math.log2(clamp(P.cutoff,10,22000)/440);
D.drv0=.6*Math.pow(2,clamp(P.drive,0,1)*4);D.outG0=1/(1+clamp(P.drive,0,1)*1.3);
if(P.eng===1)D.stereo=false;
}
fmBypassCalc(){
const P=this.P;
this.fmBypass=P.eng===1&&P.ftype<=1&&P.cutoff>=18000&&P.res<=.02&&P.fenv===0&&P.drive<=.01&&!this.fmRoutesFilt;
}
lkPrep(ev){
if(ev.length<10)return;
let fm=false;const n=ev[8]|0;
for(let j=0;j<n;j++){const i=ev[9+2*j],p=i<0?-1-i:i;if(p>=0&&p<PV_A&&PVK[p]>=2&&PVK[p]<=7)fm=true;}
if(this.P.eng!==3)this.lkViews(fm);
}
lkViews(fm){
for(const v of this.V){
if(!v.pv){v.pv=new Float32Array(PV_A).fill(NaN);v.pvR=new Uint8Array(PV_A);v.lkF=new Float64Array(PV_A);}
if(!v.VP){v.VP=Object.assign(defaults(),this.P);v.Dv=new LkD(newEnv(),newEnv(),newEnv());}
if(fm&&!v.fmPv){v.fmPv=fmCopy(null,this.fm);v.gxv={fbS:new Float64Array(6),ph0:new Float64Array(6),phm:new Uint8Array(6),am:new Float64Array(6),amG:new Float64Array(6),fmS:new Float64Array(6)};}
}
}
lbPrep(c){
if(c===-2){this.mk.lbPrep();return;}
if(!this.lb){this.lb=new Float32Array(PV_AL).fill(NaN);this.lbT=new Float32Array(PV_AL).fill(NaN);this.lbS=new Float32Array(PV_AL);this.lbR=new Int32Array(PV_AL);this.lbRL=new Int16Array(PV_AL);this.lbPs=new Uint8Array(PV_AL);this.PR=Object.assign(defaults(),this.P);}
if(this.P.eng!==3)this.lkViews(this.P.eng===1);
}
lkStart(v,e){
if(v.lkN||v.D)this.lkClear(v);
if(e&&e.length>9&&v.pv){
const n=Math.min(16,e[8]|0);
for(let j=0;j<n;j++){
const i=e[9+2*j],x=e[10+2*j],p=i<0?-1-i:i;
if(i<=-9000&&i>-9018)continue;if(!(x===x)||typeof x!=='number'||!(p>=0&&p<PV_A)||i!==Math.floor(i)){this.lkBad++;continue;}
if(v.pv[p]!==v.pv[p])v.lkN++;
v.pv[p]=x;v.pvR[p]=i<0?1:0;
}
}
if(this.lbN&&v.pv)for(let p=0;p<PV_A;p++){const y=this.lb[p];if(y===y&&!PVb[p]&&v.pv[p]!==v.pv[p]){v.pv[p]=y;v.lkN++;}}
if(v.lkN||this.lbX){this.lkOn=true;this.lkView(v);}
}
lkClear(v){if(v.pv){v.pv.fill(NaN);v.pvR.fill(0);}v.lkN=0;v.D=null;v.fmP=null;v.gxOn=false;v.lkRm=0;}
lkVal(v,p){const x=v.pv?v.pv[p]:NaN;if(x===x)return x;return this.lb?this.lb[p]:NaN;}
lkView(v){
if(!v.VP)this.lkViews(false);
const P=this.lbP?this.PR:this.P,VP=v.VP;Object.assign(VP,P);
let fm=false,gx=false;
for(let p=0;p<PV_A;p++){
const x=this.lkVal(v,p);if(!(x===x))continue;
const k=PVK[p];
if(k===1)VP[PVA[p]]=x;else if(k===6)gx=true;else fm=true;
}
if(v.ksm&&v.ksm.t)this.ksmVP(v,VP);this.deriveInto(v.Dv,VP);v.D=v.Dv;
if(fm||gx){
if(!v.fmPv)this.lkViews(true);
if(fm){fmCopy(v.fmPv,this.fm);const F=v.fmPv;
for(let p=0;p<PV_A;p++){const k=PVK[p];if(k<2||k>7||k===6)continue;const x=this.lkVal(v,p);if(!(x===x))continue;
if((k===2&&!this.gx)||(k===5&&this.gx)){const op=F.ops[PVO[p]];if(!op)continue;if(PVJ[p]>=0){if(op[PVF[p]])op[PVF[p]][PVJ[p]]=x;}else op[PVF[p]]=x;}
else if((k===3&&!this.gx)||(k===7&&this.gx))F.trans=x;
else if(k===4&&!this.gx&&F.peg)F.peg[PVF[p]][PVJ[p]]=x;}
v.fmP=F;}else v.fmP=null;
if(gx&&this.gx){const X=this.gx,G=v.gxv;G.fbS.set(X.fbS);G.ph0.set(X.ph0);G.phm.set(X.phm);G.am.set(X.am);G.amG.set(X.amG);G.fmS.set(X.fmS);
for(let p=0;p<PV_A;p++){if(PVK[p]!==6)continue;const x=this.lkVal(v,p);if(!(x===x))continue;const o=PVO[p],f=PVF[p];
if(f==='fbAmt')G.fbS[o]=X.fbK[o]>=0&&x>0?Math.pow(2,Math.min(7,x)-8):0;
else if(f==='ph')G.ph0[o]=Math.max(0,Math.min(127,x|0))*33554432;
else if(f==='phm')G.phm[o]=Math.max(0,Math.min(2,Math.round(x)));
else if(f==='lfoFm')G.fmS[o]=LFOFM_HT[Math.max(0,Math.min(127,x|0))]*(X.pmK==null?1:X.pmK);
else if(f==='lfoAm'){const lA=Math.max(0,Math.min(127,x|0)),amK=X.amK==null?-1:X.amK;
if(amK>=0&&X.car[o]){G.am[o]=0;G.amG[o]=amK*.5*(lA<=42?lA/42*.3:lA<=85? .3+(lA-42)/43*.3:.6+(lA-85)/42*.4);}
else G.am[o]=lA*LFOAM_DB*(amK>=0?amK:1);}}
v.gxOn=true;}else v.gxOn=false;
}else{v.fmP=null;v.gxOn=false;}
}
lkAll(fmOnly){
if(this.lb&&this.lbP){Object.assign(this.PR,this.P);for(let q=PV_A;q<PV_AL;q++)if(this.lb[q]===this.lb[q]&&PVK[q]===1)this.PR[PVA[q]]=this.lb[q];}
for(const v of this.V){if(!v.on||!v.D)continue;if(fmOnly&&!v.fmP&&!v.gxOn)continue;this.lkView(v);}
}
lkLegato(v,e){
if(!(e&&e.length>9)&&!v.lkN&&!this.lbN)return;
const F=v.lkF,cur=v.D?v.VP:this.lbP?this.PR:this.P;if(!F)return;
for(let p=0;p<PV_A;p++)if(PVb[p]&&PVK[p]===1)F[p]=cur[PVA[p]];
this.lkStart(v,e);
if(!v.D){this.lkOn=true;this.lkView(v);}
v.lkRm=LK_RM;this.lkRamp(v);
}
lkRamp(v){
const n=--v.lkRm,a=1-n/LK_RM,F=v.lkF,VP=v.VP;if(!VP||!F){v.lkRm=0;return;}
const P=this.lbP?this.PR:this.P;
for(let p=0;p<PV_A;p++){if(!PVb[p]||PVK[p]!==1)continue;const x=this.lkVal(v,p),to=x===x?x:P[PVA[p]];VP[PVA[p]]=F[p]+(to-F[p])*a;}
if(v.ksm&&v.ksm.t)this.ksmVP(v,VP);this.deriveInto(v.Dv,VP);v.D=v.Dv;
if(!n&&!v.lkN&&!this.lbX)v.D=null;
}
n1Hold(v,e){
if(!(e.length>9)||!v.pv||!v.VP||v.fade)return;
const n=Math.min(16,e[8]|0),cur=v.D?v.VP:this.lbP?this.PR:this.P;
let any=false;
for(let j=0;j<n;j++){
const p=e[9+2*j];if(p!==0&&p!==1&&p!==2)continue;
const x=e[10+2*j],c=cur[PVA[p]];
if(!(x===x)||x===c)continue;
if(p===0)v.n1w0=x;else if(p===1)v.n1w1=x;else v.n1w2=x;
v.n1m=(v.n1m|0)|(1<<p);e[10+2*j]=c;any=true;
}
if(any){if(!(v.n1d>0&&v.n1d<=6))v.n1d=1;v.n1id=v.id;}
}
n1Blk(v){
if(v.id!==v.n1id||!v.on){v.n1d=0;v.n1m=0;return;}
const d=v.n1d;
if(d<=6){v.vgain*=1-d/6;v.n1d=d+1;return;}
if(d===7&&v.n1m&&v.VP&&v.Dv){
const m=v.n1m;v.n1m=0;
for(let p=0;p<3;p++)if(m&(1<<p)){const x=p===0?v.n1w0:p===1?v.n1w1:v.n1w2;if(v.pv[p]!==v.pv[p])v.lkN++;v.pv[p]=x;v.VP[PVA[p]]=x;}
this.deriveInto(v.Dv,v.VP);v.D=v.Dv;this.lkOn=true;
}
const u=d-6;v.vgain*=u/6;v.n1d=u>=6?0:d+1;
}
lbEv(p,x,r){
p=p|0;if(!(p>=0&&p<PV_AL)||typeof x!=='number'){this.lkBad++;return;}
if(!this.lb)this.lbPrep(0);
this.lkOn=true;
const was=this.lb[p],ramp=r>0&&PVb[p];
if(p<PV_A)for(const v of this.V)if(v.pvR&&v.pvR[p]){if(ramp&&x===x)v.pvR[p]=2;else{v.pvR[p]=0;v.pv[p]=NaN;v.lkN--;}}
const fresh=!(this.lbR[p]>0);
if(x===x){
if(ramp){const a=was===was?was:this.lbBase(p);if(was!==was)this.lbCnt(p,1);if(fresh){this.lbRm++;this.lbRL[this.lbRc++]=p;}this.lbS[p]=(x-a)/r;this.lb[p]=a-this.lbS[p]*CR;this.lbT[p]=x;this.lbR[p]=r+CR;}
else{if(was!==was)this.lbCnt(p,1);if(!fresh){this.lbR[p]=0;this.lbRm--;}this.lb[p]=x;}
}else if(was===was){
if(ramp){const b=this.lbBase(p);this.lbT[p]=NaN;if(fresh){this.lbRm++;this.lbRL[this.lbRc++]=p;}this.lbS[p]=(b-was)/r;this.lb[p]=was-this.lbS[p]*CR;this.lbR[p]=r+CR;}
else{this.lb[p]=NaN;this.lbCnt(p,-1);if(!fresh){this.lbR[p]=0;this.lbRm--;}}
}else return;
this.lbChanged(p,1);
}
lbBase(p){
const k=PVK[p];
if(k===1)return+this.P[PVA[p]]||0;
if(k===9){const m=this.lkMd&&this.lkMd[p];if(!m)return 0;for(let j=0;j<NSLOT;j++)if(this.msrc[j]===m[0]&&this.mdst[j]===m[1])return this.mamB?this.mamB[j]:this.mamt[j];return 0;}
if(k===2||k===5){const op=this.fm.ops[PVO[p]];if(!op)return 0;const y=PVJ[p]>=0?(op[PVF[p]]||[])[PVJ[p]]:op[PVF[p]];return+y||0;}
if(k===3||k===7)return this.fm.trans|0;
if(k===6){const X=this.gx;return X&&PVF[p]==='fbAmt'&&X.fbS[PVO[p]]>0?Math.log2(X.fbS[PVO[p]])+8:0;}
return 0;
}
lbCnt(p,d){this.lbN+=d;if(PVK[p]!==1&&PVK[p]!==9)this.lbX+=d;}
lbStep(){
const lb=this.lb,L=this.lbCh||(this.lbCh=new Int16Array(PV_AL)),RL=this.lbRL;let n=0,w=0;
for(let j=0;j<this.lbRc;j++){
const p=RL[j],r=this.lbR[p];if(!(r>0))continue;
if(r<=CR){this.lbR[p]=0;this.lbRm--;const t=this.lbT[p];if(t===t)lb[p]=t;else{lb[p]=NaN;this.lbCnt(p,-1);}
if(p<PV_A)for(const v of this.V)if(v.pvR&&v.pvR[p]===2){v.pvR[p]=0;v.pv[p]=NaN;v.lkN--;}}
else{this.lbR[p]=r-CR;lb[p]+=this.lbS[p]*CR;RL[w++]=p;}
L[n++]=p;
}
this.lbRc=w;
if(n)this.lbChanged(-1,n);
}
lbChanged(p,n){
const L=this.lbCh,one=p>=0,cnt=one?1:n,at=j=>(one?p:L[j]);
let mods=false,own=false,core=0;
for(let j=0;j<cnt;j++){const q=at(j),k=PVK[q];
if(k===9)mods=true;
else if(k===1){if(q>=PV_A||PVb[q])core|=this.lkApplyR(q)|1;}
else if(PVb[q])own=true;}
if(mods){let flags=false;for(let j=0;j<cnt;j++){const q=at(j);if(PVK[q]===9&&this.lkModOne(q))flags=true;}if(flags)this.lkModFlags();}
if(core&496){const Dc=this.Dc;this.deriveB(Dc,this.lbP?this.PR:this.P,core);this.cutN0=Dc.cutN0;this.drv0=Dc.drv0;this.outG0=Dc.outG0;}
if(!core&&!own){this.lkOnChk();return;}
const fm=this.P.eng===1;
for(const v of this.V){
if(!v.on)continue;
if(!v.D){if(own){this.lkView(v);if(fm)this.fmVoicePatch(v,true);}continue;}
let need=0;for(let j=0;j<cnt;j++){const q=at(j);if(q>=PV_A||!PVb[q]||PVK[q]===9)continue;need|=this.lkApply(v,q);}
if(need&2){this.lkView(v);if(fm)this.fmVoicePatch(v,true);continue;}
if(need&496)this.deriveB(v.Dv,v.VP,need);
if(fm&&(need&4))this.fmVoicePatch(v,true);
}
this.lkOnChk();
}
lkOnChk(){if(this.lbN)return;for(const v of this.V)if(v.on&&v.lkN)return;this.lkOn=false;}
lkApplyR(q){
const x=this.lb[q],k=PVA[q],on=x===x?1:0;
if(!this.PR)this.PR=Object.assign(defaults(),this.P);
this.PR[k]=on?x:this.P[k];
if(this.lbPs[q]!==on){this.lbPs[q]=on;this.lbPn+=on?1:-1;this.lbP=this.lbPn>0;}
if(q>=PV_A)for(const v of this.V)if(v.on&&v.D)v.VP[k]=this.PR[k];
return q<PV_A?PVD[q]:0;
}
lkApply(v,q){
const k=PVK[q],x=this.lkVal(v,q),y=x===x;
if(k===1){if(q>=PV_A)return 0;const P=this.lbP?this.PR:this.P,nm=PVA[q];v.VP[nm]=y?x:P[nm];return PVD[q];}
if(k===9)return 0;
const X=this.gx;
if(k===6){if(!v.gxOn||!X)return 2;const G=v.gxv,o=PVO[q],f=PVF[q];
if(f==='fbAmt')G.fbS[o]=y?(X.fbK[o]>=0&&x>0?Math.pow(2,Math.min(7,x)-8):0):X.fbS[o];
else if(f==='lfoFm')G.fmS[o]=y?LFOFM_HT[Math.max(0,Math.min(127,x|0))]*(X.pmK==null?1:X.pmK):X.fmS[o];
else if(f==='lfoAm'){if(!y){G.am[o]=X.am[o];G.amG[o]=X.amG[o];}else{const lA=Math.max(0,Math.min(127,x|0)),amK=X.amK==null?-1:X.amK;
if(amK>=0&&X.car[o]){G.am[o]=0;G.amG[o]=amK*.5*(lA<=42?lA/42*.3:lA<=85? .3+(lA-42)/43*.3:.6+(lA-85)/42*.4);}else G.am[o]=lA*LFOAM_DB*(amK>=0?amK:1);}}
return 8;}
if(!v.fmP)return y?2:0;
const F=v.fmP,B=this.fm;
if((k===2&&!X)||(k===5&&X)){const op=F.ops[PVO[q]],b0=B.ops[PVO[q]];if(!op||!b0)return 0;const f=PVF[q];
if(PVJ[q]>=0){if(op[f]&&b0[f])op[f][PVJ[q]]=y?x:b0[f][PVJ[q]];}else op[f]=y?x:b0[f];return 4;}
if((k===3&&!X)||(k===7&&X)){F.trans=y?x:B.trans;return 4;}
if(k===4&&!X&&F.peg&&B.peg){F.peg[PVF[q]][PVJ[q]]=y?x:B.peg[PVF[q]][PVJ[q]];return 4;}
return 0;
}
deriveB(D,P,m){
if(m&256)for(let o=0;o<NOSC;o++){const K=PV_OK[o];D.oLvl[o]=P[K[3]];D.oPw[o]=P[K[4]];}
if(m&192){const det=P.uniDet,semis=(0.25*det+0.75*det*det*det*det)*1.8;
for(let o=0;o<NOSC;o++){
if(m&64){const K=PV_OK[o];D.oSemi[o]=P[K[0]]*12+P[K[1]]+P[K[2]]/100;D.oRat[o]=Math.pow(2,D.oSemi[o]/12);}
if(m&128){const n=D.uniN[o],pos=UNI[n];for(let u=0;u<n;u++)D.uniR[o*MAXU+u]=Math.pow(2,pos[u]*semis/12);}
}}
if(m&16)D.cutN0=69+12*Math.log2(clamp(P.cutoff,10,22000)/440);
if(m&32){D.drv0=.6*Math.pow(2,clamp(P.drive,0,1)*4);D.outG0=1/(1+clamp(P.drive,0,1)*1.3);}
}
lkModOne(p){
const M=this.lkMd,m=M&&M[p];if(!m)return false;
const x=this.lb[p];let j=-1,fl=false;
for(let s=0;s<NSLOT;s++)if(this.msrc[s]===m[0]&&this.mdst[s]===m[1]){j=s;break;}
if(x===x){
if(j<0){for(let s=0;s<NSLOT;s++)if(!this.msrc[s]){j=s;break;}if(j<0)return false;this.msrc[j]=m[0];this.mdst[j]=m[1];this.mamt[j]=0;fl=true;}
if(!this.mamB)this.mamB=Float64Array.from(this.mamt);
const y=clamp(x,-1,1);if((y===0)!==(this.mamt[j]===0))fl=true;this.mamt[j]=y;
}else if(j>=0&&this.mamB){const y=this.mamB[j];if((y===0)!==(this.mamt[j]===0))fl=true;this.mamt[j]=y;}
return fl;
}
lkModFlags(){
this.uniMod=false;for(let i=0;i<NSLOT;i++)if(this.msrc[i]&&this.mdst[i]===D_UNIDET&&this.mamt[i]!==0)this.uniMod=true;
this.fmRoutesFilt=false;
for(let i=0;i<NSLOT;i++){const d=this.mdst[i];if(this.msrc[i]&&this.mamt[i]!==0&&(d===D_CUT||d===D_RES||d===D_DRIVE||d===D_FENV))this.fmRoutesFilt=true;}
this.fmBypassCalc();
}
lkModsApply(){
const lb=this.lb,M=this.lkMd;if(!lb||!M)return;
for(const k in M){
const p=+k,m=M[k],x=lb[p];let j=-1;
for(let s=0;s<NSLOT;s++)if(this.msrc[s]===m[0]&&this.mdst[s]===m[1]){j=s;break;}
if(x===x){
if(j<0){for(let s=0;s<NSLOT;s++)if(!this.msrc[s]){j=s;break;}if(j<0)continue;this.msrc[j]=m[0];this.mdst[j]=m[1];this.mamt[j]=0;}
if(!this.mamB){this.mamB=Float64Array.from(this.mamt);}
this.mamt[j]=clamp(x,-1,1);
}else if(j>=0&&this.mamB)this.mamt[j]=this.mamB[j];
}
this.uniMod=false;for(let i=0;i<NSLOT;i++)if(this.msrc[i]&&this.mdst[i]===D_UNIDET&&this.mamt[i]!==0)this.uniMod=true;
this.fmRoutesFilt=false;
for(let i=0;i<NSLOT;i++){const d=this.mdst[i];if(this.msrc[i]&&this.mamt[i]!==0&&(d===D_CUT||d===D_RES||d===D_DRIVE||d===D_FENV))this.fmRoutesFilt=true;}
this.fmBypassCalc();
}
lkProbeRep(){
const fr=this.curF;if(fr<(this.lkRepT||0))return;this.lkRepT=fr+(this.lkRepI||Math.round(SR/30));
const out=[];
for(const v of this.V)if(v.on){const D=v.D||this.Dc,VP=v.D?v.VP:this.P,F=v.fmP||this.fm;
out.push({id:v.id,note:v.note,own:!!v.D,cut:440*Math.pow(2,(D.cutN0-69)/12),res:VP.res,level:VP.level,aD:VP.aD,o1w:D.oW[0],ftype:VP.ftype,uni:D.uniN[0],
ol:F.ops?F.ops.map(o=>o.ol):null,fol:Array.from(v.foutLvl),fmBright:VP.fmBright,n:v.lkN});}
this.port.postMessage({lkRep:out,mk:this.P.eng===3?this.mk.lkRep():null,f:fr});
}
lkInfoOf(){let n=0,vs=0;for(const v of this.V){if(v.pv)n++;if(v.on&&v.lkN)vs++;}return{bad:this.lkBad+this.mk.lkBadN(),tables:n,voices:vs,lanes:this.lbN,on:this.lkOn,bytes:n*(PV_A*5),mods:Array.from(this.mamt),lb:this.lb?Array.from(this.lb,x=>(x===x?x:null)):null};}
findId(id){for(const v of this.V)if(v.on&&v.id===id)return v;return null;}
freeSlot(){
for(const v of this.V)if(!v.on)return v;
let best=null;for(const v of this.V)if(v.fade>0&&(!best||v.fade<best.fade))best=v;
if(best){this.endVoice(best);return best;}
best=this.V[0];for(const v of this.V)if(v.age<best.age)best=v;
this.endVoice(best);return best;
}
stealIfFull(){
const gx_=this.P.eng===1?this.gx:null,lim2=gx_&&this.P.xfLite>=1&&(gx_.nE>FMX_EDGE_CAP||gx_.anyLoop);
const capS=gx_&&gx_.nE>FMX_EDGE_CAP?6:8,poly=clamp(this.P.poly|0,1,lim2?4:capS);
const held=this.P.polyH>0?clamp(this.P.polyH|0,poly,capS):poly;
let n=0,ng=0;for(const v of this.V)if(v.on&&v.fade===0){n++;if(v.gate)ng++;}
while(n>=poly){
let victim=null;
for(const v of this.V)if(v.on&&v.fade===0&&!v.gate&&(!victim||v.aOut<victim.aOut))victim=v;
if(!victim&&ng>=held)for(const v of this.V)if(v.on&&v.fade===0&&(!victim||v.age<victim.age))victim=v;
if(!victim)break;
if(victim.gate)ng--;
this.fadeOut(victim,STEAL_N);n--;
}
}
fadeOut(v,n){v.fade=n;v.fadeStep=v.fadeG/n;}
endVoice(v){if(v.on){v.on=false;v.fade=0;this.ended.push(v.id);v.id=-1;if(v.lkN||v.D)this.lkClear(v);}}
startVoice(v,id,note,vel,from){
if(this.lkOn||this.lkEv)this.lkStart(v,this.lkEv);this.ksmV(v,this.lkEv);
const P=v.D?v.VP:this.P;
v.on=true;v.id=id;v.gate=true;v.age=++this.ageCtr;v.vel=vel;v.note=note;v.target=note;
v.pitch=from>=0&&P.glide>0?from:note;
v.gcoef=P.glide>0?1-Math.exp(-CR/(P.glide/3*SR)):1;
v.aSt=1;v.aOut=0;v.fSt=1;v.fOut=0;v.mSt=1;v.mOut=0;v.fade=0;v.fadeG=1;v.t0=0;
v.s1=v.s2=v.s3=v.s4=v.r1=v.r2=v.r3=v.r4=0;
const rnd=()=>{let x=v.rng;x^=x<<13;x^=x>>>17;x^=x<<5;v.rng=x>>>0;return(x>>>0)/4294967296;};
for(let k=0;k<NOSC*MAXU;k++)v.ph[k]=(P.reset&&k%MAXU===0)?0:rnd();
v.subPh=P.reset?0:rnd();v.sp.fill(0);
v.dP=(rnd()*2-1)*P.analog*.08;v.dC=(rnd()*2-1)*P.analog*1.5;v.rnd=rnd()*2-1;
for(let o=0;o<NOSC;o++){v.dO[o]=(rnd()*2-1)*P.analog*.05;v.dR[o]=Math.pow(2,v.dO[o]/12);}
v.pan0=(v.idx%2?1:-1)*P.spread*(0.5+0.5*rnd());v.panL0=Math.sqrt(1-v.pan0);v.panR0=Math.sqrt(1+v.pan0);
v.l1=P.l1retrig?0:this.gl1;v.l2=P.l2retrig?0:this.gl2;v.sh1=rnd()*2-1;v.sh2=rnd()*2-1;
v.gA=v.gB=-1;
v.pl0=v.pr0=-1;v.lvOk=false;v.sxk=-1;v.pol=1;
this.kf2Start(v);
if(P.eng===1)this.fmNoteOn(v);
}
runEvents(endFrame){
const q=this.q;
while(q.length&&q[0][0]<endFrame){
const e=q.shift(),type=e[1],id=e[2];
if(type===11){if(e[3]===-2)this.mk.lbEv(e[4],e[5],e[6]);else this.lbEv(e[4],e[5],e[6]);continue;}
if(type===1&&this.P.eng===3){this.mk.noteOn(id,e[3],e[4],e[6]|0,e.length>8?e:null);continue;}
if(type===9||type===10){if(this.P.eng===3)this.mk.keysEv(type);continue;}
if((type===2||type===3||type===7)&&this.mkHas(id)){if(type===2)this.mk.noteOff(id);else if(type===3)this.mk.retune(id,e[3],e[4]);else this.mk.fastOff(id,e[3]);continue;}
if(type===5)this.mk.allOff();else if(type===6)this.mk.panic();
if(type===1){this.lkEv=e.length>8?e:null;this.noteOn(id,e[3],e[4],e[5]==null?-1:e[5]);this.lkEv=null;}
else if(type===2)this.noteOff(id);
else if(type===3)this.retune(id,e[3],e[4]);
else if(type===7){const v=this.P.mode>0?null:this.findId(id);if(v)this.fadeOut(v,Math.max(64,Math.round(e[3]*5*SR)));else this.noteOff(id);}
else if(type===5){for(const v of this.V)if(v.on&&v.gate)this.releaseV(v);this.stack.length=0;this.heldAllEnd();}
else if(type===6){for(const v of this.V)if(v.on)this.fadeOut(v,64);this.stack.length=0;this.heldAllEnd();for(const g of this.ghosts)for(const v of g.V)if(v.on)g.fadeOut(v,64);}
}
}
mkHas(id){return this.mk.has(id);}
noteOn(id,note,vel,from){
if(this.P.mode>0)return this.monoOn(id,note,vel,from);
this.stealIfFull();
this.startVoice(this.freeSlot(),id,note,vel,from);
}
releaseV(v){v.gate=false;if(v.aSt)v.aSt=4;if(v.fSt)v.fSt=4;if(v.mSt)v.mSt=4;}
noteOff(id){
if(this.xfHeld&&this.heldDrop(id))return;
if(this.P.mode>0&&this.stack.some(s=>s.id===id))return this.monoOff(id);
const v=this.findId(id);
if(v){if(v.gate)this.releaseV(v);return;}
const k=this.stack.findIndex(s=>s.id===id);if(k>=0){this.stack.splice(k,1);this.ended.push(id);}
}
retune(id,note,tau){
if(this.P.mode>0){
const e=this.stack.find(s=>s.id===id);if(e)e.note=note;
const top=this.stack[this.stack.length-1];if(!top||top.id!==id)return;
}
const v=this.P.mode>0?this.monoVoice():this.findId(id);if(!v)return;
v.target=note;v.note=note;v.gcoef=tau>0?1-Math.exp(-CR/(tau*SR)):1;
}
monoVoice(){for(const v of this.V)if(v.on&&v.fade===0)return v;return null;}
dropStack(id){const i=this.stack.findIndex(s=>s.id===id);if(i>=0)this.stack.splice(i,1);}
monoOn(id,note,vel,from){
const P=this.P,v=this.monoVoice();
this.stack.push({id,note,vel});
if(!v){this.startVoice(this.freeSlot(),id,note,vel,from);return;}
const wasGated=v.gate;
if(!wasGated)this.ended.push(v.id);
v.id=id;v.note=note;v.target=note;v.vel=vel;v.gate=true;
if(this.lkEv&&v.aOut>1e-3)this.n1Hold(v,this.lkEv);
if(this.lkOn||this.lkEv)this.lkLegato(v,this.lkEv);
v.gcoef=P.glide>0&&(P.mode===1||wasGated)?1-Math.exp(-CR/(P.glide/3*SR)):1;
if(P.mode===1||!wasGated){v.aSt=1;v.fSt=1;v.mSt=1;if(P.eng===1)this.fmRetrig(v);this.kf2Re(v);}
}
monoOff(id){
const st=this.stack,i=st.findIndex(s=>s.id===id);if(i<0)return;
st.splice(i,1);
const v=this.monoVoice();
if(!v||v.id!==id){this.ended.push(id);return;}
const nx=st[st.length-1];
if(nx){this.ended.push(id);v.id=nx.id;v.note=nx.note;v.target=nx.note;}
else this.releaseV(v);
}
lfoVal(shape,ph,sh){
switch(shape){
case 0:return SINE[(ph*SINE_N)|0];
case 1:return ph<.5?4*ph-1:3-4*ph;
case 2:return 2*ph-1;
case 3:return ph<.5?1:-1;
default:return sh;
}
}
control(frame){
KF_F=frame;
if(this.lkOn&&this.lbRm)this.lbStep();
if(this.lkTap)this.lkProbeRep();
const P=this.lbP?this.PR:this.P,src=this.src,dst=this.dst,step=CR*ISR;
this.tempoAt(frame);
if(this.ks4T&&this.ks4B!==this.bpm)this.derive();
const songT=frame*ISR-this.songStart,spb=60/this.bpm;
const r1=P.l1sync>0?1/(P.l1sync*spb):P.l1rate,r2=P.l2sync>0?1/(P.l2sync*spb):P.l2rate;
const og1=this.gl1,og2=this.gl2;
if(P.l1sync>0&&this.songStart>=0)this.gl1=((songT/spb/P.l1sync)%1+1)%1;else this.gl1=(this.gl1+r1*step)%1;
if(P.l2sync>0&&this.songStart>=0)this.gl2=((songT/spb/P.l2sync)%1+1)%1;else this.gl2=(this.gl2+r2*step)%1;
if(this.gl1<og1)this.gsh1=Math.random()*2-1;
if(this.gl2<og2)this.gsh2=Math.random()*2-1;
if((P.l1shape|0)===5){const q=this.lfSongPh(frame,P.l1sync);this.g51=q>=0?q:this.gl1;}
if((P.l2shape|0)===5){const q=this.lfSongPh(frame,P.l2sync);this.g52=q>=0?q:this.gl2;}
let fv=null;
if(this.scopeOn)for(const v of this.V)if(v.on&&v.fade===0&&(!fv||(v.gate&&!fv.gate)||(v.gate===fv.gate&&v.age>fv.age)))fv=v;
for(const v of this.V){
if(!v.on)continue;
v.t0+=step;
const D=v.D||this.Dc,VP=v.D?v.VP:P;
if(v.lkRm)this.lkRamp(v);
v.fOut=envBlock(D.F,v.fSt,v.fOut);v.fSt=ENV_ST;
v.mOut=envBlock(D.M,v.mSt,v.mOut);v.mSt=ENV_ST;
let p1,p2;
if(P.l1retrig){const o=v.l1;v.l1=(v.l1+r1*step)%1;if(v.l1<o)v.sh1=Math.random()*2-1;p1=v.l1;}else p1=this.gl1;
if(P.l2retrig){const o=v.l2;v.l2=(v.l2+r2*step)%1;if(v.l2<o)v.sh2=Math.random()*2-1;p2=v.l2;}else p2=this.gl2;
const fade1=P.l1fade>0?Math.min(1,v.t0/P.l1fade):1,fade2=P.l2fade>0?Math.min(1,v.t0/P.l2fade):1;
const sh1_=P.l1shape|0,sh2_=P.l2shape|0;
src[S_LFO1]=(sh1_===5?this.lf5(1,P.l1retrig?p1:this.g51,P.l1sync):this.lfoVal(sh1_,p1,P.l1retrig?v.sh1:this.gsh1))*fade1;
src[S_LFO2]=(sh2_===5?this.lf5(2,P.l2retrig?p2:this.g52,P.l2sync):this.lfoVal(sh2_,p2,P.l2retrig?v.sh2:this.gsh2))*fade2;
src[S_FENV]=v.fOut;src[S_MENV]=v.mOut;src[S_VEL]=v.vel;src[S_KEY]=(v.pitch-60)/24;
src[S_MW]=P.mw;src[S_RND]=v.rnd;src[S_AENV]=v.aOut;
if(this.ks4L||v.ksm)this.ksmLfo(v,P,src,step,r1,r2);
if(v===fv){this.sc.set(src);this.scHas=true;}
dst.fill(0);
for(let i=0;i<NSLOT;i++)if(this.msrc[i]&&this.mdst[i])dst[this.mdst[i]]+=this.mamt[i]*src[this.msrc[i]];
if(P.kfSh1||P.kfSh2)this.kf1ShQ(v,P,src,dst);
if(this.ks4P||v.ksm)this.ksmCtl(v,P,src,dst,step);
if(v===fv&&this.scopeDst)this.scD.set(dst);
if(this.uniMod){
const det=clamp(VP.uniDet+dst[D_UNIDET],0,1),semis=(0.25*det+0.75*det*det*det*det)*1.8;
for(let o=0;o<NOSC;o++){const nu=D.uniN[o],pos=UNI[nu];for(let u=0;u<nu;u++)v.ur[o*MAXU+u]=Math.pow(2,pos[u]*semis/12);}
}
v.pitch+=(v.target-v.pitch)*v.gcoef;
if(P.eng===1)this.fmControl(v,dst);
else{
const fb=lut(FREQ,v.pitch+v.dP+dst[D_PITCH]*24)*ISR;
for(let o=0;o<NOSC;o++){
let inc0=fb*D.oRat[o]*v.dR[o];const nu=D.uniN[o];
if(o===1&&dst[D_O2PITCH]!==0)inc0*=lut(FREQ,69+dst[D_O2PITCH]*24)/440;
const UR=this.uniMod?v.ur:D.uniR;
for(let u=0;u<nu;u++)v.inc[o*MAXU+u]=Math.min(inc0*UR[o*MAXU+u],.45);
const lt=clamp(D.oLvl[o]+dst[D_O1+o],0,1.5)*.5,pt=clamp(D.oPw[o]+dst[D_PW]*.45,.03,.97);
if(v.lvOk){v.lvl[o]+=(lt-v.lvl[o])*.3;v.pw[o]+=(pt-v.pw[o])*.3;if(Math.abs(v.lvl[o]-lt)<1e-5)v.lvl[o]=lt;}else{v.lvl[o]=lt;v.pw[o]=pt;}
}
v.subInc=Math.min(v.inc[0]/(VP.subOct>=2?4:2),.45);
const sT=VP.subLvl*.5,nT=clamp(VP.noise+dst[D_NOISE],0,1)*.4;
if(v.lvOk){v.subL+=(sT-v.subL)*.3;v.noiseL+=(nT-v.noiseL)*.3;if(v.subL<1e-6&&sT===0)v.subL=0;if(v.noiseL<1e-6&&nT===0)v.noiseL=0;}else{v.subL=sT;v.noiseL=nT;}
if(VP.kfRm>0||v.kfRL>0)this.kf1RingLvl(v,VP);
v.lvOk=true;
}
const velF=1-VP.fvel+VP.fvel*v.vel;
const cutN=D.cutN0+VP.kt*(v.pitch-60)+v.dC
+clamp(VP.fenv+dst[D_FENV],-1,1)*72*v.fOut*velF+dst[D_CUT]*120;
const g=lut(GTAN,cutN<0?0:cutN);
if(v===fv){const q=this.ksV||(this.ksV=new Float64Array(5));q[0]=440*Math.pow(2,((cutN>0?cutN:0)-69)/12);q[1]=v.aOut*Math.max(0,1+dst[D_AMP]);q[2]=v.pitch+dst[D_PITCH]*24;q[3]=v.pitch;q[4]=v.t0;}
const k=clamp(VP.res+dst[D_RES],0,1.15)*4,fresh=v.gB<0;
v.gA=fresh?g:v.gB;v.gB=g;v.kA=fresh?k:v.kB;v.kB=k;
if(dst[D_DRIVE]!==0){const drive=clamp(VP.drive+dst[D_DRIVE],0,1);v.drv=.6*lut(FREQ,69+drive*48)/440;v.outG=1/(1+drive*1.3);}
else{v.drv=D.drv0;v.outG=D.outG0;}
v.comp=1+VP.bass*k;
const vg=1-VP.ampVel+VP.ampVel*v.vel;
v.vgain=VP.level*vg*Math.max(0,1+dst[D_AMP]);
if(v.n1d)this.n1Blk(v);
if(dst[D_PAN]!==0){const pan=clamp(v.pan0+dst[D_PAN],-1,1);v.panL=Math.sqrt(1-pan);v.panR=Math.sqrt(1+pan);}
else{v.panL=v.panL0;v.panR=v.panR0;}
}
}
renderOsc(v,o,st){
const D=v.D||this.Dc,bl=this.bl,br=this.br,nu=D.uniN[o],w=D.oW[o],lv=v.lvl[o],pw=v.pw[o];
const rec=o===0&&D.sync===1,wr=v.wr;
if(lv<=0){if(rec)this.masterPhase(v);return;}
for(let u=0;u<nu;u++){
const k=o*MAXU+u,dt=v.inc[k],gl=D.uniG[2*k]*lv,gr=D.uniG[2*k+1]*lv,wb=u*CR;
if(rec)wr.fill(-1,wb,wb+CR);
let t=v.ph[k];
if(w===W_SAW){
for(let n=0;n<CR;n++){
t+=dt;if(t>=1){t-=1;if(rec)wr[wb+n]=t/dt;}
let y=2*t-1;
if(t<dt){const x=t/dt;y-=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;y-=x*x+x+x+1;}
bl[n]+=y*gl;if(st)br[n]+=y*gr;
}
}else if(w===W_PULSE){
for(let n=0;n<CR;n++){
t+=dt;if(t>=1){t-=1;if(rec)wr[wb+n]=t/dt;}
let y=t<pw?1:-1;
if(t<dt){const x=t/dt;y+=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;y+=x*x+x+x+1;}
let t2=t-pw;if(t2<0)t2+=1;
if(t2<dt){const x=t2/dt;y-=x+x-x*x-1;}else if(t2>1-dt){const x=(t2-1)/dt;y-=x*x+x+x+1;}
y-=2*pw-1;
bl[n]+=y*gl;if(st)br[n]+=y*gr;
}
}else if(w===W_TRI){
const c=8*dt/6;
for(let n=0;n<CR;n++){
t+=dt;if(t>=1){t-=1;if(rec)wr[wb+n]=t/dt;}
let y=t<.5?4*t-1:3-4*t;
if(t<dt){const d=1-t/dt;y+=c*d*d*d;}else if(t>1-dt){const d=1-(1-t)/dt;y+=c*d*d*d;}
const e=t-.5,ae=e<0?-e:e;
if(ae<dt){const d=1-ae/dt;y-=c*d*d*d;}
bl[n]+=y*gl;if(st)br[n]+=y*gr;
}
}else if(w===4)t=this.kf2Osc(v,k,t,dt,gl,gr,st,rec,wb);
else{
for(let n=0;n<CR;n++){
t+=dt;if(t>=1){t-=1;if(rec)wr[wb+n]=t/dt;}
const x=t*SINE_N,i=x|0,y=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);
bl[n]+=y*gl;if(st)br[n]+=y*gr;
}
}
v.ph[k]=t;
}
}
masterPhase(v){
const nu=(v.D||this.Dc).uniN[0],wr=v.wr;
for(let u=0;u<nu;u++){
const k=u,dt=v.inc[k],wb=u*CR;let t=v.ph[k];wr.fill(-1,wb,wb+CR);
for(let n=0;n<CR;n++){t+=dt;if(t>=1){t-=1;wr[wb+n]=t/dt;}}
v.ph[k]=t;
}
}
renderSlave(v,st){
const D=v.D||this.Dc,bl=this.bl,br=this.br,nu=D.uniN[1],nm=D.uniN[0],w=D.oW[1],lv=v.lvl[1],pw=v.pw[1],wr=v.wr;
if(lv<=0)return;
if(w===4){this.renderOsc(v,1,st);return;}
const W=w===W_SAW?(t=>2*t-1):w===W_PULSE?(t=>(t<pw?1:-1)):w===W_TRI?(t=>(t<.5?4*t-1:3-4*t))
:(t=>{const x=t*SINE_N,i=x|0;return SINE[i]+(SINE[i+1]-SINE[i])*(x-i);});
const dc=w===W_PULSE?2*pw-1:0;
for(let u=0;u<nu;u++){
const k=MAXU+u,dt=v.inc[k],gl=D.uniG[2*k]*lv,gr=D.uniG[2*k+1]*lv,wb=(u%nm)*CR;
let t=v.ph[k],prev=v.sp[u],cPrev=0,cNow=0;
const step=(xs,h)=>{cPrev+=.5*h*xs*xs;cNow-=.5*h*(1-xs)*(1-xs);};
const seg=w===W_PULSE?(a,b,e)=>{if(a<pw&&b>=pw)step(e+(b-pw)/dt,-2);}:()=>{};
for(let n=0;n<CR;n++){
const t0=t,xm=wr[wb+n];
cPrev=0;cNow=0;
if(xm>=0){
let tb=t0+(1-xm)*dt;
if(tb>=1){seg(t0,1,xm+(tb-1)/dt);step(xm+(tb-1)/dt,w===W_SAW?-2:w===W_PULSE?2:0);tb-=1;seg(0,tb,xm);}
else seg(t0,tb,xm);
step(xm,W(0)-W(tb));
t=xm*dt;seg(0,t,0);
}else if(t+dt<1&&!(w===W_PULSE&&t<pw&&t+dt>=pw)){
t+=dt;
}else{
t+=dt;
if(t>=1){const e=(t-1)/dt;seg(t0,1,e);step(e,w===W_SAW?-2:w===W_PULSE?2:0);t-=1;seg(0,t,0);}
else seg(t0,t,0);
}
const y=W(t)+cNow;prev+=cPrev;
const o=prev-dc;bl[n]+=o*gl;if(st)br[n]+=o*gr;
prev=y;
}
v.ph[k]=t;v.sp[u]=prev;
}
}
renderVoice(v,L,R,off){
if(this.P.eng===1)return this.fmRenderVoice(v,L,R,off);
const D=v.D||this.Dc,bl=this.bl,br=this.br,st=D.stereo;
bl.fill(0);if(st)br.fill(0);
const kfR=v.kfRL>0&&this.kf1Pre(v,D);
if(D.sync){this.renderOsc(v,0,st);this.renderSlave(v,st);this.renderOsc(v,2,st);}
else for(let o=0;o<NOSC;o++)this.renderOsc(v,o,st);
if(kfR)this.kf1Ring(v,D,st);
if(v.subL>0){
let t=v.subPh;const dt=v.subInc,g=v.subL,sine=(v.D?v.VP:this.P).subW===1;
for(let n=0;n<CR;n++){
t+=dt;if(t>=1)t-=1;
let y;
if(sine){const x=t*SINE_N,i=x|0;y=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);}
else{
y=t<.5?1:-1;
if(t<dt){const x=t/dt;y+=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;y+=x*x+x+x+1;}
let t2=t-.5;if(t2<0)t2+=1;
if(t2<dt){const x=t2/dt;y-=x+x-x*x-1;}else if(t2>1-dt){const x=(t2-1)/dt;y-=x*x+x+x+1;}
}
bl[n]+=y*g;if(st)br[n]+=y*g;
}
v.subPh=t;
}
const kfNc=v.noiseL>0?(v.D?v.VP:this.lbP?this.PR:this.P).kfNc|0:0;
if(kfNc)this.kf1Noise(v,kfNc,st);
else if(v.noiseL>0){
let x=v.rng;const g=v.noiseL;
for(let n=0;n<CR;n++){x^=x<<13;x^=x>>>17;x^=x<<5;const y=(x|0)*4.656612873e-10*g;bl[n]+=y;if(st)br[n]+=y;}
v.rng=x>>>0;
}
const ks4F=this.ks4F&&this.ks4Pre(v,st);
if(this.P.lq>=1){this.ladder(v,bl,false);if(st)this.ladder(v,br,true);}
else{this.ladderEco(v,bl,false);if(st)this.ladderEco(v,br,true);}
if(ks4F)this.ks4Post(v,st);
const A=D.A,gain=v.vgain*v.outG;
let s=v.aSt,e=v.aOut,fg=v.fadeG;
const fs=v.fade>0?v.fadeStep:0;
const xg=(this.sxfOn?1:this.xg1)*v.pol;
const pl1=gain*v.panL*xg,pr1=gain*v.panR*xg;
let pl=v.pl0<0?pl1:v.pl0,pr=v.pr0<0?pr1:v.pr0;
const dpl=(pl1-pl)/CR,dpr=(pr1-pr)/CR;
v.pl0=pl1;v.pr0=pr1;
for(let n=0;n<CR;n++){
pl+=dpl;pr+=dpr;
if(s===1){e=A.aT+(e-A.aT)*A.aC;if(e>=1){e=1;s=2;}}
else if(s===2){e=A.dT+(e-A.dT)*A.dC;if(e<=A.s){e=A.s;s=3;}}
else if(s===3)e+=(A.s-e)*.002;
else if(s===4){e=A.rT+(e-A.rT)*A.rC;if(e<=0){e=0;s=0;}}
if(fs){fg-=fs;if(fg<0)fg=0;}
const a=e*fg;
L[off+n]+=bl[n]*a*pl;
R[off+n]+=(st?br[n]:bl[n])*a*pr;
}
v.aSt=s;v.aOut=e;v.fadeG=fg;
if(v.fade>0){v.fade-=CR;if(v.fade<=0||fg<=0)this.endVoice(v);}
else if(s===0||(s===3&&A.s<=0&&e<1e-4))this.endVoice(v);
}
fmMsg(P){
if(!P||!Array.isArray(P.ops)||P.ops.length<6)return;
if(this.pend){this.pendFm=P;return;}
if(this.xfState===3&&!this.sxfOn){
if(this.xfHeld){this.setFm(P,false);this.xfNeedFm=false;this.xfTry();}
else this.setFm(P,true);
return;
}
if(this.pendS){this.pendS.fm=P;return;}
let active=false;for(const v of this.V)if(v.on){active=true;break;}
if(active&&this.P.eng===1&&this.fmStruct(P)){
if(this.P.xfLite>=1&&!this.sxfOn){this.pendFm=P;this.pend={};this.xfState=1;return;}
this.structReq(null,P);return;
}
this.setFm(P,true);
}
fmPendApply(){const f=this.pendFm;if(f){this.pendFm=null;this.setFm(f,true);}}
fmStruct(P){return fmxSig(P)!==(this.gx?this.gx.sig:'a'+(this.fm.alg|0));}
setFm(P,live){
if(!P||!Array.isArray(P.ops)||P.ops.length<6)return;
const c=P.x?fmxCompile(P.x):null;
if(c){this.fm=c.fm;this.alg=c.alg;this.gx=c.gx;this.fbShift=0;}
else{
this.gx=null;
this.fm=P;this.alg=ALGS[(P.alg|0)-1]||ALGS[0];
this.fbShift=P.fb>0?Math.pow(2,(P.fb|0)-8):0;
}
if(live&&this.gx&&this.gx.anyFree)for(let s=0;s<12;s++){const E=this.gx.pe[s];if(E&&E.free&&this.fr.pM[s]===2)this.ptRebase(this.fr,s,E,s<6?-192:0,null);}
if(this.lkOn)this.lkAll(true);
if(live&&this.P.eng===1)for(const v of this.V)if(v.on)this.fmVoicePatch(v,true);
}
fmNoteOn(v){
const P=v.fmP||this.fm,note=v.note+(P.trans|0),vel127=Math.max(1,Math.min(127,Math.round(v.vel*127)));
v.fdone=0;v.ffb0=v.ffb1=0;v.frel=0;v.frelN=0;v.fgate=0;v.falive=true;
for(let k=0;k<6;k++){v.fph[k]=0;v.flvl[k]=0;v.fg0[k]=0;v.fg1[k]=0;v.fix[k]=4;v.xny[k]=-1;}
this.fmVoicePatch(v,false,note,vel127);
for(let k=0;k<6;k++)this.fmAdvance(v,k,0);
const G=(v.fmP||this.fm).peg;v.pegL=G?PEG_TAB[G.l[3]]/32:0;this.pegAdvance(v,G?0:4);
if(this.gx)this.fmxNoteOn(v);
}
fmxNoteOn(v){
const X=this.gx,F=this.curF,G=v.gxOn?v.gxv:X;
for(let k=0;k<6;k++){
const m=G.phm[k];
if(m===1){let x=v.rng;x^=x<<13;x^=x>>>17;x^=x<<5;v.rng=x>>>0;v.fph[k]=v.rng;}
else if(m===2){if(this.frF[k]>=0)v.fph[k]=(this.frPh[k]+this.frInc[k]*(F-this.frF[k]))%4294967296;else v.fph[k]=0;}
else v.fph[k]=G.ph0[k];
v.xmu[k]=X.on[k];v.olN[k]=0;v.frN[k]=0;v.xf0[k]=v.xf1[k]=0;v.fyl[k]=v.fyp[k]=0;v.xy[k]=v.xyp[k]=0;v.xwa[k]=-1;
const E=X.pit[k];v.xpL[k]=E?PEG_TAB[E.l[3]]/32:0;this.xpAdvance(v,k,E?0:4);
}
if(X.anyPt)for(let s=0;s<12;s++)this.ptStart(v,s,X.pe[s]);else v.pM.fill(0);
v.xnew=1;
}
xpAdvance(v,k,ix){
v.xpIx[k]=ix;const E=this.gx&&this.gx.pit[k];if(!E||ix>3)return;
v.xpT[k]=PEG_TAB[E.l[ix]]/32;v.xpRise[k]=v.xpT[k]>v.xpL[k]?1:0;v.xpR[k]=PEG_RATE[E.r[ix]]/21.3*CR/SR;
}
xpStep(v,k){
const ix=v.xpIx[k];if(!(ix<3||(ix<4&&!v.gate)))return;
if(v.xpRise[k]){v.xpL[k]+=v.xpR[k];if(v.xpL[k]>=v.xpT[k]){v.xpL[k]=v.xpT[k];this.xpAdvance(v,k,ix+1);}}
else{v.xpL[k]-=v.xpR[k];if(v.xpL[k]<=v.xpT[k]){v.xpL[k]=v.xpT[k];this.xpAdvance(v,k,ix+1);}}
}
ptOfs(v,s){return s<6?v.foutLvl[s]-4256:0;}
ptTgt(E,j,ofs){const y=E.v[j];return E.pit?y:Math.max(16,((scaleOL(y|0)>>1)<<6)+ofs);}
ptTf(E,s,j,v){
if(E.pit)return 1;
const P=v&&v.D?v.VP:this.P,fo=(v&&v.fmP||this.fm).ops[s];
return ptDxF(E,j,this.alg.car[s],v?v.frs[s]:0,(scaleOL(fo?fo.ol|0:99)<<5)-4256,+P.fmAtk||0,+P.fmDec||0,+P.fmRel||0,+P.fmBite||0,v?v.foutLvl[s]-4256:null);
}
ptEnter(st,s,E,j,cur,ofs,tf){
st.pS[s]=j;st.pH[s]=0;st.pX[s]=0;
const b=this.ptTgt(E,j,ofs);let a=cur;
if(!E.pit&&!E.lin&&b>1716&&a<1716)a=1716;
st.pA[s]=a;st.pB[s]=b;st.pG[s]=!E.pit&&!E.lin&&b>a?riseG(a,b):0;
st.pN[s]=Math.max(1e-6,E.tm[j]*tf*SR/(1000*CR));
}
ptReach(st,s,E,j,gate,ofs,v){
if(E.la>=0&&j===E.lb&&(E.free||!E.pre||gate)){
if(E.adj){const tf=this.ptTf(E,s%6,E.lb,v);this.ptEnter(st,s,E,E.la,st.pV[s],ofs,tf);st.pN[s]=Math.max(1e-6,E.tm[E.lb]*tf*SR/(1000*CR));return;}
const n=E.la+1;this.ptEnter(st,s,E,n,st.pV[s],ofs,this.ptTf(E,s%6,n,v));return;}
if(j===E.sus&&gate&&!E.span){st.pH[s]=1;return;}
if(j>=E.k){st.pH[s]=2;return;}
this.ptEnter(st,s,E,j+1,st.pV[s],ofs,this.ptTf(E,s%6,j+1,v));
}
ptRun(st,s,E,dt,gate,ofs,v,guard){
let g=guard||64,wrap=0;
while(dt>1e-9&&g-- >0){
if(st.pH[s])return;
const rem=st.pN[s]-st.pX[s];
if(dt<rem){st.pX[s]+=dt;st.pV[s]=ptVal(E,st.pA[s],st.pB[s],st.pX[s]/st.pN[s],st.pG[s]);return;}
dt-=rem;st.pX[s]=st.pN[s];st.pV[s]=st.pB[s];
const j0=st.pS[s];
this.ptReach(st,s,E,j0,gate,ofs,v);
if(E.la>=0&&j0===E.lb&&st.pS[s]===(E.adj?E.la:E.la+1)&&++wrap===2&&dt>0){
let P=0;for(let j=E.la+1;j<=E.lb;j++)P+=Math.max(1e-6,E.tm[j]*this.ptTf(E,s%6,j,v)*SR/(1000*CR));
if(E.adj)P*=2;
if(P>0&&dt>P)dt-=Math.floor(dt/P)*P;
}
}
}
ptRelease(v,s,E){
if(E.sus<0)return;
const held=v.pH[s]===1;
if(held||(E.skip&&v.pH[s]===0&&v.pS[s]<=E.sus)){
if(E.sus<E.k){const ofs=this.ptOfs(v,s),j=E.sus+1;this.ptEnter(v,s,E,j,v.pV[s],ofs,this.ptTf(E,s%6,j,v));
if(!held)v.pN[s]=Math.max(1e-6,v.pN[s]*ptRelScale(E,this.ptTgt(E,E.sus,ofs),v.pV[s],v.pB[s]));}
else v.pH[s]=2;
}
}
ptStart(v,s,E){
if(!E){v.pM[s]=0;return;}
if(E.free){v.pM[s]=2;const F=this.fr;if(F.pM[s]!==2||F.pH[s]===2)this.ptFreeStart(s,E);return;}
const ofs=this.ptOfs(v,s);v.pM[s]=1;v.pV[s]=this.ptTgt(E,0,ofs);this.ptEnter(v,s,E,1,v.pV[s],ofs,this.ptTf(E,s%6,1,v));
}
ptFreeStart(s,E){const F=this.fr,ofs=s<6?-192:0;F.pM[s]=2;F.pV[s]=this.ptTgt(E,0,ofs);this.ptEnter(F,s,E,1,F.pV[s],ofs,this.ptTf(E,s%6,1,null));F.pT[s]=this.curF-CR;}
ptFreeStep(){
const F=this.fr,X=this.gx;
for(let s=0;s<12;s++){const E=X.pe[s];if(!E||!E.free||F.pM[s]!==2)continue;
const dt=(this.curF-F.pT[s])/CR;F.pT[s]=this.curF;if(dt>0)this.ptRun(F,s,E,dt,true,s<6?-192:0,null,4096);}
}
ptRebase(st,s,E,ofs,v){
const cur=st.pV[s],GL=Math.max(1,.02*SR/CR);
if(st.pH[s]===2||(st.pH[s]===1&&E.sus<0)){if(st.pH[s]===1&&st.pS[s]<E.k){this.ptEnter(st,s,E,Math.min(E.k,st.pS[s]+1),cur,ofs,this.ptTf(E,s%6,st.pS[s]+1,v));return;}
if(Math.abs(this.ptTgt(E,E.k,ofs)-cur)>1e-9){this.ptEnter(st,s,E,E.k,cur,ofs,1);st.pN[s]=GL;}else{st.pS[s]=E.k;st.pH[s]=2;}return;}
if(st.pH[s]===1){const j=E.sus;if(Math.abs(this.ptTgt(E,j,ofs)-cur)>1e-9){this.ptEnter(st,s,E,j,cur,ofs,1);st.pN[s]=GL;}else st.pS[s]=j;return;}
const j=Math.max(1,Math.min(E.k,st.pS[s])),x=st.pN[s]>0?Math.min(1,st.pX[s]/st.pN[s]):1;
this.ptEnter(st,s,E,j,cur,ofs,this.ptTf(E,s%6,j,v));st.pN[s]=Math.max(1e-6,st.pN[s]*(1-x));
}
ptJoin(v,s,E,ix,cur){
const ofs=this.ptOfs(v,s),GL=Math.max(1,.02*SR/CR);v.pM[s]=1;v.pV[s]=cur;
if(ix>=4){this.ptEnter(v,s,E,E.k,cur,ofs,1);v.pN[s]=GL;return;}
if(ix===3&&v.gate&&E.sus>=0){this.ptEnter(v,s,E,E.sus,cur,ofs,1);v.pN[s]=GL;return;}
const j=Math.min(E.k,ix+1);this.ptEnter(v,s,E,j,cur,ofs,this.ptTf(E,s%6,j,v));
}
ptLive(v,k){
const X=this.gx,F=this.fr;
for(const s of[k,6+k]){
const E=X.pe[s],m=v.pM[s],amp=s<6;
if(!E){
if(!m)continue;
const ix=v.pH[s]===2?4:v.pH[s]===1?3:Math.max(0,Math.min(3,v.pS[s]-1));v.pM[s]=0;
if(m===2){if(amp)v.flvl[k]=Math.max(0,F.pV[s]+v.foutLvl[k]-4064);else v.xpL[k]=F.pV[s]/12;}
if(amp)v.fix[k]=ix;else{v.xpIx[k]=ix;if(X.pit[k])this.xpAdvance(v,k,ix===3&&v.gate?2:ix);else{v.xpL[k]=0;v.xpIx[k]=4;}}
continue;
}
const ofs=this.ptOfs(v,s);
if(E.free){
if(m===2)continue;
if(F.pM[s]!==2||F.pH[s]===2){
for(const f of['pS','pH','pN','pX','pG'])F[f][s]=v[f][s];
const d=amp?-192-ofs:0;F.pV[s]=(m?v.pV[s]:amp?v.flvl[k]:v.xpL[k]*12)+d;F.pA[s]=v.pA[s]+d;F.pB[s]=v.pB[s]+d;F.pM[s]=2;F.pT[s]=this.curF;
if(!m)this.ptRebase(F,s,E,amp?-192:0,null);
}
v.pM[s]=2;continue;
}
if(m===2){
const d=amp?ofs+192:0;
for(const f of['pS','pH','pN','pX','pG'])v[f][s]=F[f][s];
v.pV[s]=F.pV[s]+d;v.pA[s]=F.pA[s]+d;v.pB[s]=F.pB[s]+d;v.pM[s]=1;this.ptRebase(v,s,E,ofs,v);continue;
}
if(m===1){this.ptRebase(v,s,E,ofs,v);continue;}
this.ptJoin(v,s,E,amp?v.fix[k]:v.xpIx[k],amp?v.flvl[k]:v.xpL[k]*12);
}
}
// V0d (A.4b 3): pitch EG like msfa (start at L4, L1 -> L2 -> L3, hold L3; key off -> L4), linear in octaves
pegAdvance(v,ix){
v.pegIx=ix;const G=(v.fmP||this.fm).peg;if(!G||ix>3)return;
v.pegT=PEG_TAB[G.l[ix]]/32;v.pegRise=v.pegT>v.pegL?1:0;v.pegR=PEG_RATE[G.r[ix]]/21.3*CR/SR;
}
pegStep(v){
const ix=v.pegIx;if(!(ix<3||(ix<4&&!v.gate)))return;
if(v.pegRise){v.pegL+=v.pegR;if(v.pegL>=v.pegT){v.pegL=v.pegT;this.pegAdvance(v,ix+1);}}
else{v.pegL-=v.pegR;if(v.pegL<=v.pegT){v.pegL=v.pegT;this.pegAdvance(v,ix+1);}}
}
fmRetrig(v){
const P=v.fmP||this.fm,note=v.note+(P.trans|0),vel127=Math.max(1,Math.min(127,Math.round(v.vel*127)));
v.frel=0;v.frelN=0;v.fdone=0;
this.fmVoicePatch(v,false,note,vel127);
for(let k=0;k<6;k++){v.fix[k]=4;this.fmAdvance(v,k,0);}
if(P.peg)this.pegAdvance(v,0);else{v.pegL=0;v.pegIx=4;}
if(this.gx)for(let k=0;k<6;k++){if(this.gx.pit[k])this.xpAdvance(v,k,0);else if(!this.gx.pe[6+k]){v.xpL[k]=0;v.xpIx[k]=4;}}
if(this.gx&&this.gx.anyPt)for(let s=0;s<12;s++){const E=this.gx.pe[s];
if(E&&!E.free&&v.pM[s]===1)this.ptEnter(v,s,E,1,v.pV[s],this.ptOfs(v,s),this.ptTf(E,s,1,v));}
}
frNow(v,k){const t=v.fratio[k];return t*Math.pow(v.frA[k]/t,v.frN[k]/(FRX_N+1));}
fmVoicePatch(v,live,note,vel127){
if(note==null)note=v.fnote;if(vel127==null)vel127=v.fvel;
v.fnote=note;v.fvel=vel127;
const P=v.fmP||this.fm,lf=Math.log2(440*Math.pow(2,(note-69)/12)),X=this.gx;
for(let k=0;k<6;k++){
const op=P.ops[k];
v.fon[k]=X?1:op.on!==0&&op.ol>0?1:0;
let ol=scaleOL(op.ol|0)+scaleLevel(note,op.ks);
const vs=op.vs|0;
ol=Math.max(0,(Math.min(127,ol)<<5)+(vs<0?scaleVel(128-vel127,-vs):scaleVel(vel127,vs)));
if(live&&X&&v.foutLvl[k]!==ol&&v.fg1[k]>0){v.olG[k]=v.fg1[k];v.olN[k]=OLX_N;}
v.foutLvl[k]=ol;v.frs[k]=scaleRate(note,op.rs|0);
if(op.fixed){v.ffixed[k]=Math.pow(10,(op.coarse&3)+op.fine/100)*Math.pow(2,(op.det>0?op.det:0)*13457/16777216);v.fratio[k]=0;}
else{
const det=(op.det||0)*0.0209*Math.exp(-0.396*lf)/7*lf,fr0=v.fratio[k];
v.fratio[k]=(op.coarse?op.coarse:0.5)*(1+(op.fine||0)/100)*Math.pow(2,det);v.ffixed[k]=0;
if(live&&X&&fr0>0&&fr0!==v.fratio[k]&&v.fg1[k]>0){v.frA[k]=v.frN[k]>0?this.frNow(v,k):fr0;v.frN[k]=FRX_N;}
}
if(live&&X)this.ptLive(v,k);
if(live&&v.fix[k]<4&&!(X&&X.pe[k]))this.fmAdvance(v,k,v.fix[k]===3&&v.gate?2:v.fix[k]);
}
}
fmAdvance(v,k,ix){
const same=v.fix[k]===ix;
v.fix[k]=ix;
if(!same){v.fholdE[k]=0;v.fholdOn[k]=0;}
v.fhold[k]=0;
if(ix>3)return;
const op=(v.fmP||this.fm).ops[k],P=v.D?v.VP:this.P,car=this.alg.car[k];
const off=ix===0?P.fmAtk:ix===3?-P.fmRel:car?-P.fmDec:0,r=Math.max(0,Math.min(99,op.r[ix]+Math.round(off||0)));
const t=Math.max(16,((scaleOL(op.l[ix])>>1)<<6)+v.foutLvl[k]-4256);
const bite=!car&&(ix===1||ix===2)?+P.fmBite||0:0,bf=bite?Math.pow(2,bite/10):1;
const att0=ix===0&&op.l[0]===0;
if(t===v.flvl[k]||att0){
const h=egHoldSec(r+v.frs[k],att0)*SR/bf;
v.fhold[k]=same&&v.fholdOn[k]?Math.max(0,h-v.fholdE[k]):h;v.fholdOn[k]=1;
if(v.fhold[k]<=0)v.fhold[k]=1e-9;
}
v.ftgt[k]=t;v.frise[k]=t>v.flvl[k]?1:0;
let rate=LVL_PER_SEC(Math.min(63,((r*41)>>6)+v.frs[k]))*FENV_BLK/SR;
if(bf!==1){const q=rate*bf;
if(bf>1&&!v.frise[k]&&v.flvl[k]-t>=510)rate=Math.min(q,Math.max(rate,LVL_PER_SEC(Math.min(63,BITE_LIMQ+v.frs[k]))*FENV_BLK/SR));
else rate=q;}
v.frate[k]=rate;
}
nyGuard(v,k,f){
const t=f<SR*0.45?1:0;let n=v.xny[k];
if(n<0)n=t;else if(n!==t)n=t>n?Math.min(1,n+NY_STEP):Math.max(0,n-NY_STEP);
v.xny[k]=n;return n;
}
fmEnvStep(v,k){
const ix=v.fix[k];
if(!(ix<3||(ix<4&&!v.gate)))return;
if(v.fhold[k]>0){v.fhold[k]-=FENV_BLK;v.fholdE[k]+=FENV_BLK;if(v.fhold[k]<=0){v.fhold[k]=0;this.fmAdvance(v,k,ix+1);}return;}
let l=v.flvl[k];
if(v.frise[k]){
if(l<1716)l=1716;
l+=Math.floor(17-l/256)*v.frate[k];
if(l>=v.ftgt[k]){v.flvl[k]=v.ftgt[k];this.fmAdvance(v,k,ix+1);return;}
}else{
l-=v.frate[k];
if(l<=v.ftgt[k]){v.flvl[k]=v.ftgt[k];this.fmAdvance(v,k,ix+1);return;}
}
v.flvl[k]=l;
}
fmControl(v,dst){
if(this.gx){this.fmxControl(v,dst);return;}
const P=v.D?v.VP:this.P,fm=v.fmP||this.fm,alg=this.alg;
if(!v.gate&&!v.frel){v.frel=1;for(let k=0;k<6;k++){if(v.fix[k]!==3)this.fmAdvance(v,k,3);else{v.fix[k]=2;this.fmAdvance(v,k,3);}}if(fm.peg)this.pegAdvance(v,3);}
if(fm.peg)this.pegStep(v);
const f0=lut(FREQ,v.pitch+v.dP+(fm.trans|0)+dst[D_PITCH]*24+v.pegL*12);
const br=P.fmBright+dst[D_FMBRIGHT]*24;
let alive=false,car=0;
for(let k=0;k<6;k++){
this.fmEnvStep(v,k);
v.fg0[k]=v.fg1[k];
const db=(alg.car[k]?0:br)+dst[D_OP1+k]*99*.75;
let g=v.fon[k]?Math.pow(2,v.flvl[k]/256-14)*(db?Math.pow(10,db/20):1):0;
const f=v.ffixed[k]?v.ffixed[k]:f0*v.fratio[k];
const ny=this.nyGuard(v,k,f);if(ny<1)g*=ny;
v.fg1[k]=g;
v.finc[k]=Math.round(Math.min(f,SR*0.45)/SR*4294967296);
if(alg.car[k]){if(g>GAIN_THRESH||v.fg0[k]>GAIN_THRESH)alive=true;if(g>car)car=g;}
}
v.falive=alive;
if(!(P.fmAmp>=1))v.aOut=Math.min(1,car*.5);
}
fmRender(v){
const alg=this.alg,out=this.bl,n=CR,outScale=0.5/Math.sqrt(alg.nCar);
out.fill(0);
for(let k=5;k>=0;k--){
const b=v.fbuf[k],ga=v.fg0[k],gb=v.fg1[k];
if(ga<GAIN_THRESH&&gb<GAIN_THRESH){b.fill(0);if(k===alg.fbDst)v.ffb0=v.ffb1=0;continue;}
const dg=(gb-ga)/n,inc=v.finc[k],mods=alg.mods[k];
let ph=v.fph[k],g=ga,mi=null;
if(mods.length===1)mi=v.fbuf[mods[0]];
else if(mods.length>1){mi=v.fmodIn;const a=v.fbuf[mods[0]];for(let i=0;i<n;i++)mi[i]=a[i];
for(let j=1;j<mods.length;j++){const c=v.fbuf[mods[j]];for(let i=0;i<n;i++)mi[i]+=c[i];}}
if(k===alg.fbDst&&this.fbShift>0){
const fs=this.fbShift*0.5*4294967296;let f0=v.ffb0,f1=v.ffb1;
for(let i=0;i<n;i++){g+=dg;const pp=(ph+((f0+f1)*fs|0)+(mi?(mi[i]*4294967296|0):0))>>>0;
const x=pp>>>20,y=(SIN[x]+(SIN[x+1]-SIN[x])*((pp&1048575)*9.5367431640625e-7))*g;
b[i]=y;f0=f1;f1=y;ph=(ph+inc)>>>0;}
v.ffb0=f0;v.ffb1=f1;
}else if(mi){
for(let i=0;i<n;i++){g+=dg;const pp=(ph+(mi[i]*4294967296|0))>>>0;
const x=pp>>>20;b[i]=(SIN[x]+(SIN[x+1]-SIN[x])*((pp&1048575)*9.5367431640625e-7))*g;ph=(ph+inc)>>>0;}
}else{
for(let i=0;i<n;i++){g+=dg;const x=ph>>>20;
b[i]=(SIN[x]+(SIN[x+1]-SIN[x])*((ph&1048575)*9.5367431640625e-7))*g;ph=(ph+inc)>>>0;}
}
v.fph[k]=ph;
if(alg.car[k])for(let i=0;i<n;i++)out[i]+=b[i]*outScale;
}
}
fmxControl(v,dst){
const P=v.D?v.VP:this.P,X=this.gx,alg=this.alg,G=v.gxOn?v.gxv:X;
const PE=X.pe;
if(!v.gate&&!v.frel){v.frel=1;for(let k=0;k<6;k++){
if(PE[k]){if(!PE[k].free)this.ptRelease(v,k,PE[k]);}else if(v.fix[k]!==3)this.fmAdvance(v,k,3);else{v.fix[k]=2;this.fmAdvance(v,k,3);}
if(PE[6+k]){if(!PE[6+k].free)this.ptRelease(v,6+k,PE[6+k]);}else if(X.pit[k])this.xpAdvance(v,k,3);}}
if(X.anyFree&&this.frStamp!==this.curF){this.frStamp=this.curF;this.ptFreeStep();}
const base=v.pitch+v.dP+((v.fmP||this.fm).trans|0)+dst[D_PITCH]*24;
const br=P.fmBright+dst[D_FMBRIGHT]*24,l1=this.src[S_LFO1];
let alive=false,car=0,sL=NaN,fL=0;
for(let k=0;k<6;k++){
const Ea=PE[k],Ep=PE[6+k];
if(Ep){if(Ep.free)v.xpL[k]=this.fr.pV[6+k]/12;else{this.ptRun(v,6+k,Ep,1,v.gate,0,v);v.xpL[k]=v.pV[6+k]/12;}}
else if(X.pit[k])this.xpStep(v,k);
if(Ea){if(Ea.free)v.flvl[k]=Math.max(0,this.fr.pV[k]+v.foutLvl[k]-4064);else{this.ptRun(v,k,Ea,1,v.gate,v.foutLvl[k]-4256,v);v.flvl[k]=v.pV[k];}}
else this.fmEnvStep(v,k);
v.fg0[k]=v.fg1[k];
const mt=X.on[k];let mu=v.xmu[k];
if(mu!==mt){mu=mt>mu?Math.min(mt,mu+MUTE_STEP):Math.max(mt,mu-MUTE_STEP);v.xmu[k]=mu;}
let db=(alg.car[k]?0:br)+dst[D_OP1+k]*99*.75;
if(G.am[k])db-=G.am[k]*(1-l1)*.5;
let g=v.fon[k]&&mu>0?Math.pow(2,v.flvl[k]/256-14)*(db?Math.pow(10,db/20):1)*mu:0;
if(G.amG[k])g*=Math.max(0,1-G.amG[k]*l1);
if(v.olN[k]>0){g+=(v.olG[k]-g)*(v.olN[k]/(OLX_N+1));v.olN[k]--;}
const fmv=G.fmS[k]?G.fmS[k]*l1:0;
let f;
if(v.ffixed[k]){const pv=Ep?v.xpL[k]*12+fmv:fmv;f=pv?v.ffixed[k]*Math.pow(2,pv/12):v.ffixed[k];}
else{const sm=base+v.xpL[k]*12+fmv;if(sm!==sL){sL=sm;fL=lut(FREQ,sm);}let rt=v.fratio[k];if(v.frN[k]>0){rt=this.frNow(v,k);v.frN[k]--;}f=fL*rt;}
const ny=this.nyGuard(v,k,f);if(ny<1)g*=ny;
v.fg1[k]=g;
v.finc[k]=Math.round(Math.min(f,SR*0.45)/SR*4294967296);
if(X.wave[k]){
const q=Math.log2(f)+WV_Q;let a=0,w=0;
if(q>0){a=Math.ceil(q);w=q-a+1;if(a>8){a=8;w=1;}}
v.xwb[k]=a;v.xwt[k]=w;
}
if(alg.car[k]){if(g>GAIN_THRESH||v.fg0[k]>GAIN_THRESH)alive=true;if(g>car)car=g;}
}
if(v.xnew){v.xnew=0;for(let k=0;k<6;k++)if(G.phm[k]===2){this.frPh[k]=v.fph[k];this.frInc[k]=v.finc[k];this.frF[k]=this.curF;}}
v.falive=alive;
if(!(P.fmAmp>=1))v.aOut=Math.min(1,car*.5);
}
fmxRender(v){
const X=this.gx,out=this.bl,n=CR,outScale=X.outScale;
out.fill(0);
if(X.ps){this.fmxRenderPS(v);return;}
for(let j=0;j<6;j++){
const k=X.ord[j],b=v.fbuf[k],ga=v.fg0[k],gb=v.fg1[k];
v.fyp[k]=v.fyl[k];
if(ga<GAIN_THRESH&&gb<GAIN_THRESH){b.fill(0);v.xf0[k]=v.xf1[k]=0;v.fyl[k]=0;continue;}
const dg=(gb-ga)/n,inc=v.finc[k],mods=X.srcs[k];
let ph=v.fph[k],g=ga,mi=null;
if(mods.length===1)mi=v.fbuf[mods[0]];
else if(mods.length>1){mi=v.fmodIn;const a=v.fbuf[mods[0]];for(let i=0;i<n;i++)mi[i]=a[i];
for(let m=1;m<mods.length;m++){const c=v.fbuf[mods[m]];for(let i=0;i<n;i++)mi[i]+=c[i];}}
const fk=X.fbK[k],fsh=(v.gxOn?v.gxv:X).fbS[k],w=X.wave[k];
if(w===0){
if(fk===k&&fsh>0){
const fs=fsh*0.5*4294967296;let f0=v.xf0[k],f1=v.xf1[k];
for(let i=0;i<n;i++){g+=dg;const pp=(ph+((f0+f1)*fs|0)+(mi?(mi[i]*4294967296|0):0))>>>0;
const x=pp>>>20,y=(SIN[x]+(SIN[x+1]-SIN[x])*((pp&1048575)*9.5367431640625e-7))*g;
b[i]=y;f0=f1;f1=y;ph=(ph+inc)>>>0;}
v.xf0[k]=f0;v.xf1[k]=f1;
}else if(fk>=0&&fsh>0){
const fs=fsh*4294967296,sb=v.fbuf[fk];let yp=v.fyp[fk];
for(let i=0;i<n;i++){g+=dg;const pp=(ph+(yp*fs|0)+(mi?(mi[i]*4294967296|0):0))>>>0;
const x=pp>>>20;b[i]=(SIN[x]+(SIN[x+1]-SIN[x])*((pp&1048575)*9.5367431640625e-7))*g;yp=sb[i];ph=(ph+inc)>>>0;}
}else if(mi){
for(let i=0;i<n;i++){g+=dg;const pp=(ph+(mi[i]*4294967296|0))>>>0;
const x=pp>>>20;b[i]=(SIN[x]+(SIN[x+1]-SIN[x])*((pp&1048575)*9.5367431640625e-7))*g;ph=(ph+inc)>>>0;}
}else{
for(let i=0;i<n;i++){g+=dg;const x=ph>>>20;
b[i]=(SIN[x]+(SIN[x+1]-SIN[x])*((ph&1048575)*9.5367431640625e-7))*g;ph=(ph+inc)>>>0;}
}
}else{
const T=waveTab(w);let w0,w1;
if(v.xwa[k]!==v.xwb[k]){v.xwa[k]=v.xwb[k];w0=w1=v.xwt[k];}else{w0=v.xww[k];w1=v.xwt[k];}
v.xww[k]=w1;
const TA=T[v.xwa[k]],TB=T[v.xwa[k]+1],dw=(w1-w0)/n;let wv=w0;
const self=fk===k&&fsh>0,fsS=fsh*0.5*4294967296,fsF=fsh*4294967296,sb=fk>=0&&!self&&fsh>0?v.fbuf[fk]:null;
let f0=v.xf0[k],f1=v.xf1[k],yp=sb?v.fyp[fk]:0;
for(let i=0;i<n;i++){
g+=dg;wv+=dw;
let pp=ph+(mi?(mi[i]*4294967296|0):0);
if(self)pp+=(f0+f1)*fsS|0;else if(sb){pp+=yp*fsF|0;yp=sb[i];}
pp>>>=0;
const x=pp>>>23,fr=(pp&8388607)*WV_FR,ya=TA[x]+(TA[x+1]-TA[x])*fr,y=(ya+(TB[x]+(TB[x+1]-TB[x])*fr-ya)*wv)*g;
b[i]=y;f0=f1;f1=y;ph=(ph+inc)>>>0;
}
if(self){v.xf0[k]=f0;v.xf1[k]=f1;}
}
v.fph[k]=ph;v.fyl[k]=b[n-1];
if(X.car[k])for(let i=0;i<n;i++)out[i]+=b[i]*outScale;
}
}
fmxRenderPS(v){
const X=this.gx,out=this.bl,n=CR,os=X.outScale,S=this.ps;
const y=v.xy,yp=v.xyp,G=S.g,DG=S.dg,PH=S.ph,IN=S.inc,W=S.w,DW=S.dw,TA=S.ta,TB=S.tb,FS=S.fs;
const ord=S.ord,FK=S.fk,MS=S.ms,MN=S.mn,CA=S.ca,TW=S.tw;let na=0;
for(let j=0;j<6;j++){
const k=X.ord[j],ga=v.fg0[k],gb=v.fg1[k];
if(ga<GAIN_THRESH&&gb<GAIN_THRESH){v.xf0[k]=v.xf1[k]=0;y[k]=0;continue;}
ord[na++]=k;G[k]=ga;DG[k]=(gb-ga)/n;PH[k]=v.fph[k];IN[k]=v.finc[k];
const fk=X.fbK[k],fbs=(v.gxOn?v.gxv:X).fbS[k];FK[k]=fbs>0?fk:-1;FS[k]=fbs>0?fbs*(fk===k?0.5:1)*4294967296:0;
const sr=X.srcs[k];MN[k]=sr.length;for(let q=0;q<sr.length;q++)MS[k*6+q]=sr[q];
CA[k]=X.car[k];const w=X.wave[k];TW[k]=w?1:0;
if(w){const T=waveTab(w);let w0,w1;
if(v.xwa[k]!==v.xwb[k]){v.xwa[k]=v.xwb[k];w0=w1=v.xwt[k];}else{w0=v.xww[k];w1=v.xwt[k];}
v.xww[k]=w1;TA[k]=T[v.xwa[k]];TB[k]=T[v.xwa[k]+1];W[k]=w0;DW[k]=(w1-w0)/n;}
}
const F0=v.xf0,F1=v.xf1;
for(let i=0;i<n;i++){
let o=0;
for(let j=0;j<na;j++){
const k=ord[j],g=(G[k]+=DG[k]),mn=MN[k];let m=0;
for(let q=0,b0=k*6;q<mn;q++)m+=y[MS[b0+q]];
let pp=PH[k]+(m*4294967296|0);
const fk=FK[k];
if(fk>=0)pp+=(fk===k?(F0[k]+F1[k])*FS[k]:yp[fk]*FS[k])|0;
pp>>>=0;
let s;
if(TW[k]){const x=pp>>>23,fr=(pp&8388607)*WV_FR,A=TA[k],B=TB[k],ya=A[x]+(A[x+1]-A[x])*fr,wv=(W[k]+=DW[k]);
s=(ya+(B[x]+(B[x+1]-B[x])*fr-ya)*wv)*g;}
else{const x=pp>>>20;s=(SIN[x]+(SIN[x+1]-SIN[x])*((pp&1048575)*9.5367431640625e-7))*g;}
y[k]=s;F0[k]=F1[k];F1[k]=s;
PH[k]=(PH[k]+IN[k])>>>0;
if(CA[k])o+=s;
}
yp[0]=y[0];yp[1]=y[1];yp[2]=y[2];yp[3]=y[3];yp[4]=y[4];yp[5]=y[5];
out[i]=o*os;
}
for(let j=0;j<na;j++){const k=ord[j];v.fph[k]=PH[k];}
}
fmRenderVoice(v,L,R,off){
const bl=this.bl,P=this.P,byp=this.fmBypass;
if(this.gx)this.fmxRender(v);else this.fmRender(v);
if(!byp){if(P.lq>=1)this.ladder(v,bl,false);else this.ladderEco(v,bl,false);}
const gain=v.vgain*(byp?1:v.outG);
const xg=(this.sxfOn?1:this.xg1)*v.pol;
const pl1=gain*v.panL*xg,pr1=gain*v.panR*xg;
let pl=v.pl0<0?pl1:v.pl0,pr=v.pr0<0?pr1:v.pr0;
const dpl=(pl1-pl)/CR,dpr=(pr1-pr)/CR;
v.pl0=pl1;v.pr0=pr1;
let fg=v.fadeG;const fs=v.fade>0?v.fadeStep:0;
if(P.fmAmp>=1){
const A=(v.D||this.Dc).A;let s=v.aSt,e=v.aOut;
for(let n=0;n<CR;n++){
pl+=dpl;pr+=dpr;
if(s===1){e=A.aT+(e-A.aT)*A.aC;if(e>=1){e=1;s=2;}}
else if(s===2){e=A.dT+(e-A.dT)*A.dC;if(e<=A.s){e=A.s;s=3;}}
else if(s===3)e+=(A.s-e)*.002;
else if(s===4){e=A.rT+(e-A.rT)*A.rC;if(e<=0){e=0;s=0;}}
if(fs){fg-=fs;if(fg<0)fg=0;}
const x=bl[n]*e*fg;
L[off+n]+=x*pl;R[off+n]+=x*pr;
}
v.aSt=s;v.aOut=e;v.fadeG=fg;
if(s===0||(s===3&&A.s<=0&&e<1e-4)){this.endVoice(v);return;}
}else{
let e=v.fgate;
for(let n=0;n<CR;n++){
pl+=dpl;pr+=dpr;
if(e<1){e=1-(1-e)*FM_GATE_C;if(e>.99)e=1;}
if(fs){fg-=fs;if(fg<0)fg=0;}
const x=bl[n]*e*fg;
L[off+n]+=x*pl;R[off+n]+=x*pr;
}
v.fgate=e;v.fadeG=fg;
}
if(v.fade>0){v.fade-=CR;if(v.fade<=0||fg<=0){this.endVoice(v);return;}}
if(!v.gate){
v.frelN+=CR;
if(v.falive)v.fdone=0;else v.fdone+=CR;
if(v.fdone>256)this.endVoice(v);
else if(v.frelN>FM_MAXREL-FM_CAPF&&!(v.fade>0))this.fadeOut(v,FM_CAPF);
}
}
ladder(v,buf,right){
if((v.D||this.Dc).mix===KF2_VMIX)return this.kf2Vow(v,buf,right);
const mx=(v.D||this.Dc).mix,c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let s1,s2,s3,s4;
if(right){s1=v.r1;s2=v.r2;s3=v.r3;s4=v.r4;}else{s1=v.s1;s2=v.s2;s3=v.s3;s4=v.s4;}
let g=v.gA,k=v.kA;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR,drv=v.drv,comp=v.comp,idrv=1/Math.sqrt(drv);
for(let n=0;n<CR;n++){
g+=dg;k+=dk;
const xin=buf[n]*drv*comp+1e-20;
const b1=tg(s1),b2=tg(s2),b3=tg(s3),b4=tg(s4),a1=tg(xin-k*s4);
const d1=1/(1+g*b1),d2=1/(1+g*b2),d3=1/(1+g*b3),d4=1/(1+g*b4);
const G1=g*a1*d1,G2=g*b1*d2,G3=g*b2*d3,G4=g*b3*d4;
const S1=s1*d1,S2=s2*d2,S3=s3*d3,S4=s4*d4;
const G34=G3*G4,G234=G2*G34;
const y4=(G1*G234*xin+G234*S1+G34*S2+G4*S3+S4)/(1+k*G1*G234);
const x0=xin-k*y4,y1=G1*x0+S1,y2=G2*y1+S2,y3=G3*y2+S3;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
buf[n]=(c0*a1*x0+c1*y1+c2*y2+c3*y3+c4*y4)*idrv;
}
if(right){v.r1=s1;v.r2=s2;v.r3=s3;v.r4=s4;}else{v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;}
}
ladderEco(v,buf,right){
if((v.D||this.Dc).mix===KF2_VMIX)return this.kf2Vow(v,buf,right);
const mx=(v.D||this.Dc).mix,c0=mx[0],c1=mx[1],c2=mx[2],c3=mx[3],c4=mx[4];
let s1,s2,s3,s4;
if(right){s1=v.r1;s2=v.r2;s3=v.r3;s4=v.r4;}else{s1=v.s1;s2=v.s2;s3=v.s3;s4=v.s4;}
let g=v.gA,k=v.kA;const dg=(v.gB-v.gA)/CR,dk=(v.kB-v.kA)/CR,drv=v.drv,comp=v.comp,idrv=1/Math.sqrt(drv);
for(let n=0;n<CR;n++){
g+=dg;k+=dk;
const xin=buf[n]*drv*comp+1e-20;
const d=1/(1+g),G=g*d,a1=tg(xin-k*s4),G1=G*a1,G2=G*G,G3=G2*G;
const y4=(G1*G3*xin+G3*s1*d+G2*s2*d+G*s3*d+s4*d)/(1+k*G1*G3);
const x0=xin-k*y4,y1=G1*x0+s1*d,y2=G*y1+s2*d,y3=G*y2+s3*d;
s1=2*y1-s1;s2=2*y2-s2;s3=2*y3-s3;s4=2*y4-s4;
buf[n]=(c0*a1*x0+c1*y1+c2*y2+c3*y3+c4*y4)*idrv;
}
if(right){v.r1=s1;v.r2=s2;v.r3=s3;v.r4=s4;}else{v.s1=s1;v.s2=s2;v.s3=s3;v.s4=s4;}
}
v6aMsg(o){
const q=this.v6q;
if(o.stop){if(q)for(const m of q)for(const k of o.stop)this.v6aDrop(m,k);return;}
if(o.off){this.v6q=null;return;}
const k=Array.isArray(o.k)?o.k:[],n=k.length,mk=Array.isArray(o.mk)&&o.mk.length?o.mk:null;
const m={f0:Math.round(+o.t0*SR),f1:Math.round(+o.t1*SR),fa:Math.round((o.at==null?+o.t1:+o.at)*SR),c:o.c|0,
k,v:Float64Array.from(o.v||[]),l:Uint8Array.from(o.l||[]),h:Uint8Array.from(o.h||[]),a:null,x:new Uint8Array(n),
mk,mv:mk?Float64Array.from(o.mkv||[]):null,ma:null,mx:mk?new Uint8Array(mk.length):null,
d:o.d&&typeof o.d==='object'?o.d:null,fm:o.fm||null,md:o.mkd&&typeof o.mkd==='object'?o.mkd:null,dd:false,hot:false,o:{},mo:{}};
if(!(m.f1>=m.f0))m.f1=m.f0;
for(let i=0;i<n;i++){if(m.h[i])m.hot=true;m.o[k[i]]=m.v[i];}
if(mk)for(let i=0;i<mk.length;i++)m.mo[mk[i]]=m.mv[i];
(q||(this.v6q=[])).push(m);
}
v6aDrop(m,key){
let z=m.k.indexOf(key);if(z>=0&&!m.x[z]){m.x[z]=1;delete m.o[key];}
z=m.mk?m.mk.indexOf(key):-1;if(z>=0&&!m.mx[z]){m.mx[z]=1;delete m.mo[key];}
}
v6aHot(){
const P=this.P;
for(let o=0;o<NOSC;o++){
const on='o'+(o+1);
this.oSemi[o]=P[on+'oct']*12+P[on+'semi']+P[on+'fine']/100;this.oRat[o]=Math.pow(2,this.oSemi[o]/12);
this.oLvl[o]=P[on+'lvl'];this.oPw[o]=P[on+'pw'];
}
this.cutN0=69+12*Math.log2(clamp(P.cutoff,10,22000)/440);
this.drv0=.6*Math.pow(2,clamp(P.drive,0,1)*4);this.outG0=1/(1+clamp(P.drive,0,1)*1.3);
this.fmBypassCalc();
}
v6aMkGet(path){
const q=String(path).split('.');if(q[0]!=='t')return NaN;
const tm=this.mk.tm[+q[1]];let o=tm&&tm.T;for(let i=2;o!=null&&i<q.length;i++)o=o[q[i]];
return typeof o==='number'?o:NaN;
}
v6aStep(f,full){
const q=this.v6q,P=this.P;let hot=false;
for(let j=0;j<q.length;j++){
const m=q[j];
if(f<m.f0)continue;
if(!m.a){
m.a=new Float64Array(m.k.length);
for(let i=0;i<m.k.length;i++){const x=P[m.k[i]];m.a[i]=typeof x==='number'&&isFinite(x)?x:m.v[i];}
if(m.mk){m.ma=new Float64Array(m.mk.length);for(let i=0;i<m.mk.length;i++){const x=this.v6aMkGet(m.mk[i]);m.ma[i]=isFinite(x)?x:m.mv[i];}}
for(let jj=0;jj<j;jj++){const o=q[jj];for(const k of m.k)this.v6aDrop(o,k);if(m.mk)for(const k of m.mk)this.v6aDrop(o,k);}
}
if(full||m.hot){
const n=m.f1>m.f0?(f-m.f0)/(m.f1-m.f0):1,x=n>=1?1:n<=0?0:n,s=m.c?x:x*x*(3-2*x),end=x>=1;
const fl=full||end;
let any=false;
for(let i=0;i<m.k.length;i++){
if(m.x[i]||(!fl&&!m.h[i]))continue;
const a=m.a[i],b=m.v[i];
let v=end?b:m.l[i]&&a>0&&b>0?a*Math.pow(b/a,s):a+(b-a)*s;
if(!(v===v)||!isFinite(v))v=b;
if(v<1e-30&&v>-1e-30)v=0;
if(fl){m.o[m.k[i]]=v;any=true;}else{P[m.k[i]]=v;hot=true;}
}
if(fl&&any)this.setParams(m.o);
if(fl&&m.mk){
let mn=false;
for(let i=0;i<m.mk.length;i++){if(m.mx[i])continue;const a=m.ma[i],b=m.mv[i];m.mo[m.mk[i]]=end?b:a+(b-a)*s;mn=true;}
if(mn)this.mk.set(m.mo);
}
if(!m.dd&&f>=m.fa){
m.dd=true;
if(m.d||m.fm)this.setReq(m.d||{},!!(m.d&&Object.keys(m.d).length),m.fm);
if(m.md)this.mk.set(m.md);
}
if(end&&m.dd){q.splice(j,1);j--;}
}
}
if(hot)this.v6aHot();
if(this.v6pr&&(full||!q.length)){
const k=this.v6pr,v=new Array(k.length);
for(let i=0;i<k.length;i++){const x=k[i];v[i]=x.charCodeAt(0)===116&&x.charCodeAt(1)===46?this.v6aMkGet(x):+P[x];}
this.port.postMessage({v6aPr:{f,v,n:q.length}});
}
if(!q.length)this.v6q=null;
}
dcOut(x,k,N){
const c=this.dcC,s=this.dcS;let x1=s[k],y1=s[k+1];
for(let n=0;n<N;n++){const xi=x[n],y=xi-x1+c*y1;x1=xi;y1=y;x[n]=y;}
if(x1===0&&y1<1e-9&&y1>-1e-9)y1=0;
s[k]=x1;s[k+1]=y1;
}
tempoAt(frame){
const tn=this.tnext;if(!tn.length)return;
const t=frame*ISR;
while(tn.length&&tn[0].at<=t){const e=tn.shift();this.bpm=e.bpm;this.songStart=e.start;}
}
process(inputs,outputs){
const out=outputs[0],L=out[0],R=out[1]||out[0],N=L.length,f0=currentFrame;
const t0=this.hasPerf?performance.now():Date.now();
L.fill(0);if(R!==L)R.fill(0);
if(this.v6q)this.v6aStep(f0,true);
if(this.srOn||this.mo)this.srBlock(f0);
if(this.xfHeld&&this.xfNeedFm&&--this.xfWait<=0){this.xfNeedFm=false;this.xfTry();}
let any=this.q.length>0||this.ghosts.length>0;for(const v of this.V)if(v.on){any=true;break;}
if(this.P.eng===3)this.mk.inSet(inputs&&inputs[0]);else if(this.mk.inE1||this.mk.inE2)this.mk.inSet(null);
if(!any&&(this.mk.busy()||this.mk.fxHot()||this.mk.vocHot()))any=true;
if(this.pend&&!any){const o=this.pend;this.pend=null;this.setParams(o);this.fmPendApply();this.xfState=0;this.xg=this.xg1=1;}
if(!any&&!this.xfHeld&&(this.xfState===3||this.pendS||this.sxfOn)){
this.xfState=0;this.xg=this.xg1=1;this.sxfFin=false;if(this.sxfG){this.sxfG.xfState=5;this.sxfG=null;}this.sxfEnd();
}
if(any){
for(let off=0;off<N;off+=CR){
this.curF=f0+off;
if(off&&this.v6q)this.v6aStep(f0+off,false);
this.runEvents(f0+off+CR);
this.xfBlock();
this.control(f0+off);
const sx=this.sxfOn&&this.sxfG&&this.sxfG.xfState===4&&this.ghosts.includes(this.sxfG)?this.sxfG:null,sk=this.sxkN,bk=++this.sxBlk;
if(sx)sx.control(f0+off);
for(const v of this.V)if(v.on){
if(!this.sxfOn||v.sxk!==sk){this.renderVoice(v,L,R,off);continue;}
const c=v.sxo;this.nL.fill(0);this.nR.fill(0);this.oL.fill(0);this.oR.fill(0);
this.renderVoice(v,this.nL,this.nR,0);
if(c){if(sx&&c.on)sx.renderVoice(c,this.oL,this.oR,0);c.sxBlk=bk;this.sxMix(c,v,L,R,off);}
else{const nL=this.nL,nR=this.nR;for(let i=0;i<CR;i++){L[off+i]+=nL[i];R[off+i]+=nR[i];}}
}
if(sx)for(const c of sx.V)if(c.on&&c.sxBlk!==bk){
this.nL.fill(0);this.nR.fill(0);this.oL.fill(0);this.oR.fill(0);sx.renderVoice(c,this.oL,this.oR,0);c.sxBlk=bk;this.sxMix(c,null,L,R,off);
}
for(const g of this.ghosts)if(g.xfState===4){
if(g===this.sxfG&&this.sxfOn)continue;
if(this.xfHeld)g.xg=g.xg1;else g.xfBlock();
g.control(f0+off);
const Z=this.xfZC&&this.xfZC.g===g&&!this.xfZC.ok?this.xfZC:null;
for(const v of g.V)if(v.on){
if(!Z||v!==Z.v){g.renderVoice(v,L,R,off);continue;}
const zl=this.zL,zr=this.zR;zl.fill(0);zr.fill(0);
g.renderVoice(v,zl,zr,0);
for(let n=0;n<CR;n++){const x=zl[n]+zr[n];L[off+n]+=zl[n];R[off+n]+=zr[n];if(Z.prev<0&&x>=0)Z.ok=true;Z.prev=x;}
if((Z.left-=CR)<=0||!v.on)Z.ok=true;
}
if(Z&&Z.ok)this.xfTry();
}
if(this.mk.busy()||this.mk.fxHot()||this.mk.vocHot()||this.mk.tap==='lfo')this.mk.block(L,R,off,f0+off);else if(this.P.eng===3)this.mk.idle(CR,f0+off);
}
this.mk.fxEnd(L,R);
for(let i=this.ghosts.length-1;i>=0;i--){const g=this.ghosts[i];if(g.xfState!==4||!g.V.some(v=>v.on)){this.ghosts.splice(i,1);this.dropGhost(g);}}
if(R===L)for(let n=0;n<N;n++)L[n]*=.5;
}else{
this.tempoAt(f0);
const P=this.P,spb=60/this.bpm,r1=P.l1sync>0?1/(P.l1sync*spb):P.l1rate,r2=P.l2sync>0?1/(P.l2sync*spb):P.l2rate;
const og1=this.gl1,og2=this.gl2;
this.gl1=(this.gl1+r1*N*ISR)%1;this.gl2=(this.gl2+r2*N*ISR)%1;
if(P.eng===3)this.mk.idle(N,f0);
if(this.gl1<og1)this.gsh1=Math.random()*2-1;
if(this.gl2<og2)this.gsh2=Math.random()*2-1;
}
const dcs=this.dcS;
if(!this.mk.tap&&(any||dcs[0]!==0||dcs[1]!==0||dcs[2]!==0||dcs[3]!==0)){this.dcOut(L,0,N);if(R!==L)this.dcOut(R,2,N);}
if(this.ended.length){this.port.postMessage({end:this.ended});this.ended=[];}
if(this.scopeOn&&f0>=this.scopeNext){
this.scopeNext=f0+((SR/30)|0);
const sc=this.sc;
if(!this.scHas){sc.fill(0);sc[S_LFO1]=(this.P.l1shape|0)===5?this.lf5(1,this.g51||0,this.P.l1sync):this.lfoVal(this.P.l1shape|0,this.gl1,this.gsh1);sc[S_LFO2]=(this.P.l2shape|0)===5?this.lf5(2,this.g52||0,this.P.l2sync):this.lfoVal(this.P.l2shape|0,this.gl2,this.gsh2);}
let nv=0;for(const v of this.V)if(v.on)nv++;
if(this.scopeDst){if(!nv)this.scD.fill(0);this.port.postMessage({scope:Array.from(sc),t:f0*ISR,nv,dst:Array.from(this.scD),ks:this.scHas&&this.ksV?Array.from(this.ksV):null});}
else this.port.postMessage({scope:Array.from(sc),t:f0*ISR,nv,ks:this.scHas&&this.ksV?Array.from(this.ksV):null});
this.scHas=false;
}
if(this.mk.scopeOn&&f0>=this.mk.scopeNext){this.mk.scopeNext=f0+((SR/30)|0);this.port.postMessage({mkScope:{voices:this.mk.scope(),t:f0*ISR,g1:this.mk.g1,g2:this.mk.g2,seq:this.mk.sqScope(),vocBands:this.mk.mode===3?this.mk.vc.bands():undefined}});}
{const V=this.mk.vc;if(V.lvOn){
if(this.P.eng===3){const A=this.mk.inE1,B=this.mk.inE2;for(let n=0;n<N;n++){const a=A?Math.abs(A[n]):0,b=B?Math.abs(B[n]):0;if(a>V.lvPk[0])V.lvPk[0]=a;if(b>V.lvPk[1])V.lvPk[1]=b;}}
if(f0>=(V.lvNext||0)){V.lvNext=f0+((SR/30)|0);this.port.postMessage({mkLv:{i:V.lvPk.slice(),b:this.mk.mode===3?V.bands():null,h:V.hold?1:0}});V.lvPk[0]=V.lvPk[1]=0;}}}
if(this.lvOn&&f0>=this.lvNext){
this.lvNext=f0+((SR/30)|0);
const lv=[0,0,0,0,0,0];
if(this.P.eng===1)for(const v of this.V)if(v.on&&v.fade===0)for(let k=0;k<6;k++){
const g=v.fg1[k];if(!(g>GAIN_THRESH))continue;
const x=((Math.log2(g)+14)*256+224)/32-28;if(x>lv[k])lv[k]=x;
}
for(let k=0;k<6;k++)lv[k]=Math.max(0,Math.min(1,lv[k]/99));
this.port.postMessage({fmxLv:lv,t:f0*ISR});
}
const dq=(this.hasPerf?performance.now():Date.now())-t0;this.busy+=dq;this.busyN+=N;if(dq>this.qMax)this.qMax=dq;
if(this.busyN>=SR){
let nv=this.mk.count();for(const v of this.V)if(v.on)nv++;
this.port.postMessage({load:this.busy/(this.busyN*ISR*1000),voices:nv,fr:this.busyN,wall:Date.now(),qmax:this.qMax});this.busy=0;this.busyN=0;this.qMax=0;
}
return this.alive;
}
}
const SRCORE=(function(){
'use strict';
const H=0.02,SNAP=1e-6,TAU=0.020;
const fin=v=>typeof v==='number'&&v===v&&v!==Infinity&&v!==-Infinity;
const cl01=v=>(v<0?0:v>1?1:v);
function toN(law,lo,hi,kk,v){
let n;
if(law==='exp')n=Math.log(v/lo)/Math.log(hi/lo);
else if(law==='db')n=v>0?(20*Math.log10(v)+40)/52:0;
else if(law==='hdec')n=v>=59?1:0.96*Math.log(Math.max(v,0.2)/0.2)/Math.log(100);
else if(law==='pow')n=Math.pow(Math.max(0,(v-lo)/(hi-lo)),1/kk);
else if(law==='bipow'){const u=Math.sign(v)*Math.pow(Math.min(1,Math.abs(v)/hi),1/kk);n=(u+1)/2;}
else n=(v-lo)/(hi-lo);
return fin(n)?cl01(n):0;
}
function fromN(law,lo,hi,kk,n){
n=cl01(n);
if(law==='exp')return lo*Math.pow(hi/lo,n);
if(law==='db')return n<=0?0:Math.min(hi,Math.pow(10,(52*n-40)/20));
if(law==='hdec')return n>=0.985?60:Math.min(20,0.2*Math.pow(100,n/0.96));
if(law==='pow')return lo+(hi-lo)*Math.pow(n,kk);
if(law==='bipow'){const u=2*n-1;return hi*Math.sign(u)*Math.pow(Math.abs(u),kk);}
return lo+(hi-lo)*n;
}
function path(n,d,x){
let px=0,pd=0;
for(let i=0;i<n.length;i++){
const p=n[i];
if(x<=p)return p>px?pd+(d[i]-pd)*(x-px)/(p-px):d[i];
px=p;pd=d[i];
}
return pd;
}
function stufe(n,x,cur){
const m=n.length,pt=i=>(i===0?0:n[i-1]);
let c=cur,h=H;
if(!(c>=0&&c<=m)){c=0;h=0;}
while(c<m&&x>(pt(c)+pt(c+1))/2+h)c++;
while(c>0&&x<(pt(c-1)+pt(c))/2-h)c--;
return c;
}
const alpha=sr=>1-Math.exp(-128/(TAU*sr));
function smooth(xs,x,a){let y=xs+(x-xs)*a;if(!fin(y))y=x;if(Math.abs(x-y)<SNAP)y=x;if(Math.abs(y)<1e-30)y=0;return y;}
function rampAt(r,t){
if(!r)return null;
if(t>=r.t1||!(r.t1>r.t0))return r.x1;
if(t<=r.t0)return r.x0;
return r.x0+(r.x1-r.x0)*(t-r.t0)/(r.t1-r.t0);
}
function rampRest(e0,dt){const e=e0*Math.exp(-dt/TAU);return Math.abs(e)<SNAP?0:e;}
function endVal(law,lo,hi,kk,base,dl){
if(dl===0)return base;
const v=fromN(law,lo,hi,kk,toN(law,lo,hi,kk,base)+dl);
return fin(v)?(Math.abs(v)<1e-30?0:v):base;
}
const sCurve=u=>(u<=0?0:u>=1?1:u*u*(3-2*u));
return{toN,fromN,path,stufe,alpha,smooth,rampAt,rampRest,endVal,sCurve,H,TAU,fin};
})();
function lfSeg(T,i,u){
const N=T.length>>2,a=i*4;
if(i>=N-1)return T[a+1];
const x0=T[a],x1=T[a+4],y0=T[a+1],y1=T[a+5],L=x1-x0;
if(!(L>0))return y1;
const s=(u-x0)/L,t=T[a+2];
if(t===0)return y0;
if(t===1)return y0+(y1-y0)*s;
const kap=6*T[a+3];
return y0+(y1-y0)*(Math.abs(kap)<1e-4?s:(Math.exp(kap*s)-1)/(Math.exp(kap)-1));
}
function lfFind(T,u){
const N=T.length>>2;let lo=0,hi=N-2;
while(lo<hi){const m=(lo+hi+1)>>1;if(T[m*4]<=u)lo=m;else hi=m-1;}
while(lo<N-2&&T[(lo+1)*4]<=u)lo++;
return lo;
}
function lfT(T,ph,cyc,wrap){
const N=T.length>>2;if(N<2)return 0;
const u=ph-Math.floor(ph),i=lfFind(T,u),v=lfSeg(T,i,u);
if(!(cyc>0))return v;
const x0=T[i*4],here=T[i*4+1];
if(x0===0&&!wrap)return v;
const left=x0===0?lfSeg(T,lfFind(T,1-1e-9),1):lfSeg(T,lfFind(T,x0-1e-9),x0);
if(left===here)return v;
const Ls=((i+1<N?T[(i+1)*4]:1)-x0)*cyc,emin=2*CR/SR;
const ej=Math.min(Ls,Math.max(emin,Math.min(0.001,Ls/4))),du=(u-x0)*cyc;
if(!(ej>0)||du>=ej)return v;
return left+(v-left)*(du/ej);
}
Object.assign(AnalogCore.prototype,{
lfMsg(a){
if(!Array.isArray(a))return;
for(let n=0;n<2;n++){const x=a[n];if(x===false||x===undefined)continue;const k=n?'lf2':'lf1';this[k]=x&&x.length>=8?x:null;}
},
lf5(n,ph,sync){
const T=n===2?this.lf2:this.lf1;
if(!T){this.lfMiss=(this.lfMiss||0)+1;return ph<.5?4*ph-1:3-4*ph;}
return lfT(T,ph,(sync>0?sync:4)*60/this.bpm,true);
},
lfSongPh(frame,sync){
if(!(sync>0)||this.songStart<0)return-1;
let b=(frame*ISR-this.songStart)*this.bpm/60;const g=this.sqSong;
if(g)b-=g.wrap!=null&&b<g.wrap-1e-9?g.prev:g.off;
return((b/sync)%1+1)%1;
},
});
Object.assign(AnalogCore.prototype,{
srInit(){
if(this.srB)return;
this.srB=Object.create(null);
this.srTab=[];this.srMap=Object.create(null);this.srDisc=[];this.srMk=[];
this.srOn=false;this.srX=0;this.srXs=0;this.srXl=NaN;this.srRamp=null;this.srE0=0;
this.srA=SRCORE.alpha(SR);this.srDefer=0;this.srDirty=false;this.srN=0;this.mo=null;
this.srPrb=false;this.moPrb=false;
},
srMsg(m){
this.srInit();
if(m===null){this.srOff();return;}
const was=this.srOn;
if(m.tab||m.disc){
const keep=Object.create(null);
const tab=[],mk=[],map=Object.create(null);
for(const e of m.tab||[]){
if(!e||typeof e.k!=='string'||!Array.isArray(e.n)||!Array.isArray(e.d)||e.n.length!==e.d.length)continue;
const o={k:e.k,law:e.law||'lin',lo:+e.lo||0,hi:e.hi==null?1:+e.hi,kk:e.kk==null?1:+e.kk,n:Float64Array.from(e.n),d:Float64Array.from(e.d)};
if(e.k.startsWith('mk.')){o.path=e.k.slice(3);o.b=+e.b||0;o.o={};o.o[o.path]=o.b;o.last=NaN;mk.push(o);continue;}
if(!(e.k in this.P))continue;
if(!(e.k in this.srB))this.srB[e.k]=this.P[e.k];
keep[e.k]=1;tab.push(o);map[e.k]=o;
}
const disc=[];
for(const e of m.disc||[]){
if(!e||typeof e.k!=='string'||!(e.k in this.P)||!Array.isArray(e.n)||!Array.isArray(e.v))continue;
if(!(e.k in this.srB))this.srB[e.k]=this.P[e.k];
const old=this.srDisc.find(x=>x.k===e.k);
keep[e.k]=1;disc.push({k:e.k,n:Float64Array.from(e.n),v:e.v.slice(),xf:e.xf?1:0,cur:old?old.cur:-1,tl:-1,o:{},wait:false});
}
const back={};let nb=0;
for(const k in this.srB)if(!keep[k]&&!(this.mo&&this.mo.k.indexOf(k)>=0)){
if(this.P[k]!==this.srB[k]){back[k]=this.srB[k];nb++;}
delete this.srB[k];
}
for(const e of this.srMk)if(!mk.some(x=>x.path===e.path)){const o={};o[e.path]=e.b;this.mk.set(o);}
this.srTab=tab;this.srMap=map;this.srDisc=disc;this.srMk=mk;
this.srOn=tab.length+disc.length+mk.length>0;
if(nb)this.setParams(back);
this.srDirty=true;
}
if(m.x!=null&&isFinite(m.x)){
this.srX=Math.max(0,Math.min(1,+m.x));this.srRamp=null;
if(!was||m.snap)this.srXs=this.srX;
}
if(m.ramp&&isFinite(m.ramp.t0)&&isFinite(m.ramp.t1)){
const r=m.ramp;this.srRamp={x0:+r.x0,x1:+r.x1,t0:+r.t0,t1:Math.max(+r.t1,+r.t0)};
this.srE0=this.srXs-this.srRamp.x0;if(Math.abs(this.srE0)<1e-6)this.srE0=0;
}
if(!this.srOn&&!this.mo)this.srB=Object.create(null);
},
srOff(){
const back={};let nb=0;
for(const k in this.srB)if(!(this.mo&&this.mo.k.indexOf(k)>=0)){if(this.P[k]!==this.srB[k]){back[k]=this.srB[k];nb++;}}
for(const e of this.srMk){const o={};o[e.path]=e.b;this.mk.set(o);}
this.srTab=[];this.srMap=Object.create(null);this.srDisc=[];this.srMk=[];this.srOn=false;this.srRamp=null;
if(!this.mo)this.srB=Object.create(null);
if(nb)this.setParams(back);
},
srSetIn(o,xf){
for(const k in o){
if(!(k in this.srB)||typeof o[k]!=='number')continue;
this.srB[k]=o[k];
if(!xf&&this.mo)this.moDrop(k);
const dc=this.srDisc.find(x=>x.k===k);
o[k]=dc?(dc.cur>0?dc.v[dc.cur-1]:o[k]):this.srEnd(k);
}
if(this.srOn)this.srDirty=true;
},
srEnd(k){
const b=this.srB[k],e=this.srMap[k];
if(!e||!this.srOn)return b;
return SRCORE.endVal(e.law,e.lo,e.hi,e.kk,b,SRCORE.path(e.n,e.d,this.srXs));
},
moMsg(m){
this.srInit();
const t0=+m.t0,t1=Math.max(+m.t1,t0+1e-4);if(!isFinite(t0)||!isFinite(t1))return;
const k=[],a=[],b=[],ln=[];
for(const key in m.to||{}){
if(!(key in this.P)||typeof m.to[key]!=='number'||!isFinite(m.to[key]))continue;
const L=(m.ln&&m.ln[key])||['lin',0,1,1];
if(!(key in this.srB))this.srB[key]=this.P[key];
const from=this.srB[key];
k.push(key);ln.push(L);a.push(SRCORE.toN(L[0],L[1],L[2],L[3],from));b.push(m.to[key]);
}
const disc={};let nd=0;for(const key in m.disc||{})if(key in this.P&&typeof m.disc[key]==='number'){disc[key]=m.disc[key];nd++;}
this.mo={k,a,b,ln,t0,t1,disc:nd?disc:null,at:m.at==null?t1:+m.at,id:m.id};
if(!k.length&&!nd)this.mo=null;
},
moDrop(key){
const M=this.mo;if(!M)return;
const i=M.k.indexOf(key);if(i<0)return;
M.k.splice(i,1);M.a.splice(i,1);M.b.splice(i,1);M.ln.splice(i,1);
if(!M.k.length&&!M.disc)this.moEnd();
},
moEnd(){this.mo=null;if(!this.srOn)this.srB=Object.create(null);},
moStep(t){
const M=this.mo;if(t<M.t0)return false;
const u=(t-M.t0)/(M.t1-M.t0),s=SRCORE.sCurve(u);
for(let i=0;i<M.k.length;i++){
const L=M.ln[i],n0=M.a[i],n1=SRCORE.toN(L[0],L[1],L[2],L[3],M.b[i]);
this.srB[M.k[i]]=u>=1?M.b[i]:SRCORE.fromN(L[0],L[1],L[2],L[3],n0+(n1-n0)*s);
}
if(M.disc&&t>=M.at){
const d=M.disc;M.disc=null;
for(const key in d)if(key in this.srB)this.srB[key]=d[key];
this.setReq(d,false,null);
}
if(u>=1&&!M.disc){const keys=M.k.slice();this.mo=null;this.moFin=keys;}
return true;
},
srBlock(f0){
const t=f0*ISR,P=this.P;let chg=false;
if(this.mo)chg=this.moStep(t);
let keys=this.srTab;
if(this.srOn){
if(this.srRamp){
const r=this.srRamp,x=SRCORE.rampAt(r,t);this.srX=x;
const e=this.srE0?SRCORE.rampRest(this.srE0,Math.max(0,t-r.t0)):0;
this.srXs=e?x+e:x;if(!e)this.srE0=0;
if(t>=r.t1&&!e){this.srRamp=null;this.srX=this.srXs=r.x1;}
}else if(this.srXs!==this.srX)this.srXs=SRCORE.smooth(this.srXs,this.srX,this.srA);
if(this.srXs!==this.srXl||chg||this.srDirty){
const xs=this.srXs;let pc=false;
for(let i=0;i<keys.length;i++){
const e=keys[i],v=SRCORE.endVal(e.law,e.lo,e.hi,e.kk,this.srB[e.k],SRCORE.path(e.n,e.d,xs));
if(P[e.k]!==v){P[e.k]=v;pc=true;}
}
if(this.mo||this.moFin)for(const k of(this.mo?this.mo.k:this.moFin))if(!this.srMap[k]&&!this.srDisc.some(x=>x.k===k)&&P[k]!==this.srB[k]){P[k]=this.srB[k];pc=true;}
for(let i=0;i<this.srMk.length;i++){
const e=this.srMk[i],v=SRCORE.endVal(e.law,e.lo,e.hi,e.kk,e.b,SRCORE.path(e.n,e.d,xs));
if(v!==e.last){e.last=v;e.o[e.path]=v;this.mk.set(e.o);}
}
for(let i=0;i<this.srDisc.length;i++)this.srStep(this.srDisc[i],xs,t);
if(pc)this.derive();
this.srXl=xs;this.srDirty=false;this.srN++;
}else for(let i=0;i<this.srDisc.length;i++)if(this.srDisc[i].wait)this.srStep(this.srDisc[i],this.srXs,t);
}else if(chg||this.moFin){
let pc=false;
for(const k of(this.mo?this.mo.k:this.moFin||[]))if(k in this.srB&&P[k]!==this.srB[k]){P[k]=this.srB[k];pc=true;}
if(pc)this.derive();
}
if(this.moFin){this.moFin=null;if(!this.srOn&&!this.mo)this.srB=Object.create(null);}
if(this.srPrb){const o={};for(const e of this.srTab)o[e.k]=P[e.k];for(const e of this.srMk)o[e.k]=e.last;for(const e of this.srDisc)o[e.k]=P[e.k];
this.port.postMessage({srp:{f:f0,xs:this.srXs,x:this.srX,keys:o,active:this.srXs!==this.srX||!!this.srRamp,defer:this.srDefer,n:this.srN}});}
if(this.moPrb&&(this.mo||chg)){const o={};for(const k in this.srB)o[k]=P[k];this.port.postMessage({mop:{f:f0,keys:o,on:!!this.mo}});}
},
srStep(e,xs,t){
const idx=SRCORE.stufe(e.n,xs,e.cur);
if(idx===e.cur){e.wait=false;return;}
if(e.tl>=0&&t-e.tl<0.1){e.wait=true;return;}
let busy=false;for(const v of this.V)if(v.on){busy=true;break;}
if(busy&&this.P.xfLite>=1){if(!e.wait)this.srDefer++;e.wait=true;return;}
const w=idx===0?this.srB[e.k]:e.v[idx-1];
e.cur=idx;e.tl=t;e.wait=false;
if(this.P[e.k]!==w){e.o[e.k]=w;for(const k in e.o)if(k!==e.k)delete e.o[k];this.setReq(e.o,false,null);}
},
});
const KF2_VMIX=[0,0,0,0,1];
let KF_F=-1;
const KF_NK=NOSC*MAXU;
const KF_SN=(function(){let n=1024;while(n<SR/24)n*=2;return n;})();
const KF_PMAX=KF_SN-8;
const KF_T60=d=>12*Math.pow(0.005,d<0?0:d>1?1:d);
const KF_RMS=0.5773502691896258;
const KF_RHO=0.99995;
const KF_UI=[PVA.indexOf('o1uni'),PVA.indexOf('o2uni'),PVA.indexOf('o3uni')];
const KF_ST=18,KF_NA=69+12*Math.log2(632.4555/440)-2*18;
const KF_LF=new Float64Array(20),KF_B=new Float64Array(4),KF_G=new Float64Array(4);
['a','e','i','o','u'].forEach((n,j)=>{for(let k=0;k<4;k++)KF_LF[j*4+k]=Math.log(MKW.VOW[n][k]);});
for(let k=0;k<4;k++){KF_B[k]=MKW.vowB[k];KF_G[k]=MKW.vowG[k];}
const KF_TT=new Float64Array(8);
const KF_BS=r=>Math.pow(2,-(r-.2)*2.5);
const KF_RG=[0,.2,.4,.6,.8,1,1.15],KF_NG=new Float64Array(17*7);
(function(){
const f0=130.8128,Fh=Math.min(6000,.45*SR);
for(let xi=0;xi<17;xi++)for(let ri=0;ri<7;ri++){
const x=xi/4,i0=x>=4?3:Math.floor(x),fr=x-i0,bs=KF_BS(KF_RG[ri]);let pi=0,po=0;
const F=[0,1,2,3].map(k=>Math.exp(KF_LF[i0*4+k]+(KF_LF[(i0+1)*4+k]-KF_LF[i0*4+k])*fr));
for(let h=1;h*f0<Fh;h++){
const f=h*f0,a=1/(h*h);let g2=1;
for(let k=0;k<4;k++){const q=F[k]/(KF_B[k]*bs),r=Math.tan(Math.PI*f/SR)/Math.tan(Math.PI*Math.min(F[k],.45*SR)/SR),d=1-r*r;g2*=KF_G[k]*KF_G[k]/(d*d+r*r/(q*q));}
pi+=a;po+=a*g2;
}
KF_NG[xi*7+ri]=po>0?Math.sqrt(pi/po):1;
}
})();
function kfNorm(x,r){
const xf=x*4,xi=xf>=16?15:Math.floor(xf),xa=xf-xi;
let ri=0;while(ri<5&&r>KF_RG[ri+1])ri++;
const ra=Math.max(0,Math.min(1,(r-KF_RG[ri])/(KF_RG[ri+1]-KF_RG[ri]))),T=KF_NG;
const a=T[xi*7+ri]+(T[xi*7+ri+1]-T[xi*7+ri])*ra,b=T[(xi+1)*7+ri]+(T[(xi+1)*7+ri+1]-T[(xi+1)*7+ri])*ra;
return a+(b-a)*xa;
}
Object.assign(AnalogCore.prototype,{
kf2Msg(m){
if(!m||typeof m!=='object')return;
const need=this.kfNeed||(this.kfNeed=[0,0,0,0,0,0]);need.fill(0);
this.kf2Scan(m,need,0);
const P=this.P;if(P)for(let j=0;j<3;j++)if(P['o'+(j+1)+'uni']>1)need[3+j]=1;
if(Array.isArray(m.ev))for(const e of m.ev)if(e&&e.length>9){
for(let q=0,n=e[8]|0;q<n;q++){const i=e[9+2*q],p=i<0?-1-i:i,j=KF_UI.indexOf(p);if(j>=0&&e[10+2*q]>1)need[3+j]=1;}
}
if(need[0]||need[1]||need[2]||(this.kfS&&(need[3]||need[4]||need[5])))this.kf2Alloc(need);
},
kf2Scan(o,need,d){
if(d>5||!o||typeof o!=='object'||ArrayBuffer.isView(o))return;
if(Array.isArray(o)){if(o.length<=64)for(const x of o)if(x&&typeof x==='object')this.kf2Scan(x,need,d+1);return;}
for(let j=0;j<3;j++){if(o['o'+(j+1)+'w']===4)need[j]=1;if(o['o'+(j+1)+'uni']>1)need[3+j]=1;}
if(typeof o.k==='string'&&o.k.length===3&&o.k[0]==='o'&&o.k[2]==='w'&&Array.isArray(o.v)&&o.v.indexOf(4)>=0){const j=+o.k[1]-1;if(j>=0&&j<3)need[j]=1;}
if(typeof o.k==='string'&&o.k.length===5&&o.k[0]==='o'&&o.k.slice(2)==='uni'&&Array.isArray(o.v)&&o.v.some(x=>x>1)){const j=+o.k[1]-1;if(j>=0&&j<3)need[3+j]=1;}
for(const key in o){if(key==='ev'||key==='mkw'||key==='mk'||key==='fm6'||key==='lf')continue;const x=o[key];if(x&&typeof x==='object')this.kf2Scan(x,need,d+1);}
},
kf2Alloc(need){
if(!this.kfS){this.kfS=new Array(POOL*KF_NK).fill(null);this.kfX={tmp:new Float64Array(KF_SN)};}
for(let j=0;j<3;j++){
const has=!!this.kfS[j*MAXU];
if(!need[j]&&!has)continue;
for(let tier=0;tier<2;tier++){
if(tier===1&&!need[3+j])continue;
const u0=tier?1:0,nu=tier?MAXU-1:1;if(this.kfS[j*MAXU+u0])continue;
const B=new Float32Array(POOL*nu*KF_SN),C=new Float64Array(POOL*nu*(CR+6));
for(let vi=0;vi<POOL;vi++)for(let a=0;a<nu;a++){
const u=u0+a,q=vi*KF_NK+j*MAXU+u,r=vi*nu+a;
this.kfS[q]={b:B.subarray(r*KF_SN,(r+1)*KF_SN),w:0,z:0,zc:0,st:-1,c:C.subarray(r*(CR+6),r*(CR+6)+CR),pl:2,rs:((vi*2654435761+(j*MAXU+u)*40503+12345)>>>0)||1,
dt:-1,hel:-1,dm:-1,P:0,D:0,di:0,h0:0,h1:0,h2:0,h3:0,a0:0,a1:0,Pf:0,pd:0,gq:0,sS:0,k:C.subarray(r*(CR+6)+CR,(r+1)*(CR+6))};
}
}
}
},
kf2Start(v){
const Z=v.kfV;if(Z[25]!==0||Z[0]!==0||Z[8]!==0)Z.fill(0);
if(this.kfS)for(let k=0,q=v.idx*KF_NK;k<KF_NK;k++,q++){const ln=this.kfS[q];if(ln)ln.pl=2;}
},
kf2Re(v){if(this.kfS)for(let k=0,q=v.idx*KF_NK;k<KF_NK;k++,q++){const ln=this.kfS[q];if(ln&&!ln.pl)ln.pl=1;}},
kf2Osc(v,k,t,dt,gl,gr,st,rec,wb){
const bl=this.bl,br=this.br;
if(rec){const wr=v.wr;for(let n=0;n<CR;n++){t+=dt;if(t>=1){t-=1;wr[wb+n]=t/dt;}}}
else{t+=dt*CR;t-=Math.floor(t);}
const ln=this.kfS?this.kfS[v.idx*KF_NK+k]:null;if(!ln)return t;
const c=ln.c;
if(ln.st!==KF_F){
ln.st=KF_F;
const VP=v.D?v.VP:this.lbP?this.PR:this.P,hel=+VP.strHel,dmp=+VP.strDmp;
if(dt!==ln.dt||hel!==ln.hel||dmp!==ln.dm){
let Pp=dt>1e-9?1/dt:KF_PMAX;while(Pp>KF_PMAX)Pp*=.5;
const rP=Pp/ln.Pf;
if(hel===ln.hel&&dmp===ln.dm&&rP>.997&&rP<1.003){
ln.dt=dt;let Dl=Pp-ln.pd;if(Dl<2.5)Dl=2.5;
const di=Math.floor(Dl),u=1-(Dl-di),u1=u+1,um=u-1,u2=u-2,K=ln.k;
const h0=-u*um*u2/6,h1=u1*um*u2/2,h2=-u1*u*u2/2,h3=u1*u*um/6;
const lr=h3+h2*K[0]+h1*K[2]+h0*K[4],li=h2*K[1]+h1*K[3]+h0*K[5];
let rho=ln.gq/Math.sqrt(lr*lr+li*li);if(rho>KF_RHO)rho=KF_RHO;
ln.P=Pp;ln.D=Dl;ln.di=di;ln.h0=h0;ln.h1=h1;ln.h2=h2;ln.h3=h3;ln.a0=rho*(1-ln.sS);ln.a1=rho*ln.sS;
}else{
ln.dt=dt;ln.hel=hel;ln.dm=dmp;
const w0=2*Math.PI/Pp,cw=Math.cos(w0),sw=Math.sin(w0),c2=2*cw*cw-1,s2=2*sw*cw,c3=c2*cw-s2*sw,s3=s2*cw+c2*sw;
const gt=Math.pow(10,-3*Pp/(SR*KF_T60(dmp)));
let S2=.5-.48*clamp(hel,0,1),hl=1,re=1,im=0,Dl=2.5,di=2,h0=0,h1=0,h2=0,h3=1;
for(let pass=0;pass<2;pass++){
const q=gt/(KF_RHO*hl);
if(q>=1)S2=0;else{const c4=2*(1-q*q)/(1-cw);if(c4<1){const sm=.5*(1-Math.sqrt(1-c4));if(S2>sm)S2=sm;}}
re=1-S2+S2*cw;im=S2*sw;
Dl=Pp-Math.atan2(im,re)/w0;if(Dl<2.5)Dl=2.5;
di=Math.floor(Dl);const u=1-(Dl-di),u1=u+1,um=u-1,u2=u-2;
h0=-u*um*u2/6;h1=u1*um*u2/2;h2=-u1*u*u2/2;h3=u1*u*um/6;
const lr=h3+h2*cw+h1*c2+h0*c3,li=h2*sw+h1*s2+h0*s3,hn=Math.sqrt(lr*lr+li*li);
if(pass===0&&gt/(Math.sqrt(re*re+im*im)*hn)<=KF_RHO){hl=hn;break;}
hl=hn;
}
const gq=gt/Math.sqrt(re*re+im*im);let rho=gq/hl;if(rho>KF_RHO)rho=KF_RHO;
ln.P=Pp;ln.D=Dl;ln.di=di;ln.h0=h0;ln.h1=h1;ln.h2=h2;ln.h3=h3;ln.a0=rho*(1-S2);ln.a1=rho*S2;
const K=ln.k;K[0]=cw;K[1]=sw;K[2]=c2;K[3]=s2;K[4]=c3;K[5]=s3;
ln.Pf=Pp;ln.pd=Math.atan2(im,re)/w0;ln.gq=gq;ln.sS=S2;
}
}
if(ln.pl)this.kf2Pluck(ln,ln.P,ln.D,VP);
if(ln.zc>ln.di+CR+4)return t;
const b=ln.b,m=KF_SN-1,h0=ln.h0,h1=ln.h1,h2=ln.h2,h3=ln.h3,a0=ln.a0,a1=ln.a1;let w=ln.w,z=ln.z,zc=ln.zc;
let q=w-ln.di+1,x0=b[(q-3)&m],x1=b[(q-2)&m],x2=b[(q-1)&m];
for(let n=0;n<CR;n++){
const x3=b[q&m],y=h0*x0+h1*x1+h2*x2+h3*x3;
let o=a0*y+a1*z;if(o<1e-15&&o>-1e-15){o=0;zc++;}else zc=0;
z=y;b[w]=o;w=(w+1)&m;q++;c[n]=o;x0=x1;x1=x2;x2=x3;
bl[n]+=o*gl;if(st)br[n]+=o*gr;
}
ln.w=w;ln.z=z;ln.zc=zc;
return t;
}
for(let n=0;n<CR;n++){const y=c[n];bl[n]+=y*gl;if(st)br[n]+=y*gr;}
return t;
},
kf2Pluck(ln,Pp,Dl,VP){
const b=ln.b,m=KF_SN-1,T=this.kfX.tmp,hel=clamp(+VP.strHel,0,1),anr=clamp(+VP.strAnr,0,1);
if(ln.pl===2){b.fill(0);ln.z=0;}
const Pi=Math.max(2,Math.min(KF_SN-8,Math.round(Pp))),L=Math.min(KF_SN-4,Math.ceil(Dl)+4);
const cL=.1+.9*Math.pow(hel,1.5),W=Math.max(2,Math.round(Pi*(.03+.22*(1-hel))));
let s=ln.rs,yl=0,mn=0,mp=0;
for(let j=0;j<64+Pi;j++){s^=s<<13;s^=s>>>17;s^=s<<5;yl+=cL*((s|0)*4.656612873077393e-10-yl);if(j>=64){T[j-64]=yl;mn+=yl;}}
ln.rs=s>>>0||1;mn/=Pi;
for(let j=0;j<W;j++)mp+=.5-.5*Math.cos(2*Math.PI*j/W);
mp/=Pi;
let en=0,ep=0;
for(let j=0;j<Pi;j++){const x=T[j]-mn,p=(j<W? .5-.5*Math.cos(2*Math.PI*j/W):0)-mp;en+=x*x;ep+=p*p;}
const ga=Math.cos(anr*Math.PI/2)/Math.sqrt(en/Pi+1e-30),gb=Math.sin(anr*Math.PI/2)/Math.sqrt(ep/Pi+1e-30);
let e2=0;
for(let j=0;j<Pi;j++){const x=(T[j]-mn)*ga+((j<W? .5-.5*Math.cos(2*Math.PI*j/W):0)-mp)*gb;T[j]=x;e2+=x*x;}
const g=KF_RMS/Math.sqrt(e2/Pi+1e-30);
for(let j=0;j<L;j++)b[(ln.w-L+j)&m]+=T[j%Pi]*g;
ln.pl=0;ln.zc=0;
},
kf2Vow(v,buf,right){
const Z=v.kfV,D=v.D||this.Dc,o=right?8:0;
const g0=v.gB>0?v.gB:1e-6,fc=Math.atan(g0)*SR/Math.PI;
let x=(69+12*Math.log2(fc/440)-KF_NA)/KF_ST;x=x>0?(x<4?x:4):0;
const r=clamp(v.kB/4,0,1.15),bs=KF_BS(r),i0=x>=4?3:Math.floor(x),fr=x-i0;
const TT=KF_TT;
for(let k=0;k<4;k++){const f=Math.exp(KF_LF[i0*4+k]+(KF_LF[(i0+1)*4+k]-KF_LF[i0*4+k])*fr);TT[k]=Math.tan(Math.PI*Math.min(f,.45*SR)/SR);TT[4+k]=KF_B[k]*bs/f;}
const tg0=TT[0],tg1=TT[1],tg2=TT[2],tg3=TT[3],tk0=TT[4],tk1=TT[5],tk2=TT[6],tk3=TT[7];
const tn=kfNorm(x,r)*KF_G[0]*KF_G[1]*KF_G[2]*KF_G[3];
if(Z[25]===0){Z[16]=tg0;Z[17]=tg1;Z[18]=tg2;Z[19]=tg3;Z[20]=tk0;Z[21]=tk1;Z[22]=tk2;Z[23]=tk3;Z[24]=tn;Z[25]=1;}
const iC=1/CR;
let g_0=Z[16],g_1=Z[17],g_2=Z[18],g_3=Z[19],k_0=Z[20],k_1=Z[21],k_2=Z[22],k_3=Z[23],gn=Z[24];
const dg0=(tg0-g_0)*iC,dg1=(tg1-g_1)*iC,dg2=(tg2-g_2)*iC,dg3=(tg3-g_3)*iC;
const dk0=(tk0-k_0)*iC,dk1=(tk1-k_1)*iC,dk2=(tk2-k_2)*iC,dk3=(tk3-k_3)*iC,dn=(tn-gn)*iC;
let s0=Z[o],s1=Z[o+1],s2=Z[o+2],s3=Z[o+3],s4=Z[o+4],s5=Z[o+5],s6=Z[o+6],s7=Z[o+7];
const drv=v.drv,idrv=1/Math.sqrt(drv);
for(let n=0;n<CR;n++){
g_0+=dg0;g_1+=dg1;g_2+=dg2;g_3+=dg3;k_0+=dk0;k_1+=dk1;k_2+=dk2;k_3+=dk3;gn+=dn;
const xi=buf[n]*drv+1e-20;
let xx=xi*tg(xi),a1,a2,a3,v1,v2,v3;
a1=1/(1+g_0*(g_0+k_0));a2=g_0*a1;a3=g_0*a2;v3=xx-s1;v1=a1*s0+a2*v3;v2=s1+a2*s0+a3*v3;s0=2*v1-s0;s1=2*v2-s1;xx=v2;
a1=1/(1+g_1*(g_1+k_1));a2=g_1*a1;a3=g_1*a2;v3=xx-s3;v1=a1*s2+a2*v3;v2=s3+a2*s2+a3*v3;s2=2*v1-s2;s3=2*v2-s3;xx=v2;
a1=1/(1+g_2*(g_2+k_2));a2=g_2*a1;a3=g_2*a2;v3=xx-s5;v1=a1*s4+a2*v3;v2=s5+a2*s4+a3*v3;s4=2*v1-s4;s5=2*v2-s5;xx=v2;
a1=1/(1+g_3*(g_3+k_3));a2=g_3*a1;a3=g_3*a2;v3=xx-s7;v1=a1*s6+a2*v3;v2=s7+a2*s6+a3*v3;s6=2*v1-s6;s7=2*v2-s7;xx=v2;
buf[n]=xx*gn*idrv;
}
Z[o]=s0;Z[o+1]=s1;Z[o+2]=s2;Z[o+3]=s3;Z[o+4]=s4;Z[o+5]=s5;Z[o+6]=s6;Z[o+7]=s7;
if(!D.stereo||right){Z[16]=tg0;Z[17]=tg1;Z[18]=tg2;Z[19]=tg3;Z[20]=tk0;Z[21]=tk1;Z[22]=tk2;Z[23]=tk3;Z[24]=tn;}
},
});
registerProcessor('dirigent-analog',AnalogCore);
const DSR=29761;
function p2(n){let p=1;while(p<n)p<<=1;return p;}
function rd(b,m,p){const i=p|0,f=p-i;return b[i&m]*(1-f)+b[(i+1)&m]*f;}
const TL=[266,2974,1913,1996,1990,187,1066],TR=[353,3627,1228,2673,2111,335,121];
class Line{
constructor(maxLen){this.b=new Float32Array(p2(maxLen+4));this.m=this.b.length-1;}
}
class DirigentHall extends AudioWorkletProcessor{
static get parameterDescriptors(){
const k='k-rate';
return[
{name:'decay',defaultValue:3,minValue:0.2,maxValue:60,automationRate:k},
{name:'size',defaultValue:1,minValue:0.35,maxValue:1.6,automationRate:k},
{name:'damp',defaultValue:7000,minValue:400,maxValue:20000,automationRate:k},
{name:'lowcut',defaultValue:70,minValue:10,maxValue:600,automationRate:k},
{name:'tone',defaultValue:12000,minValue:500,maxValue:20000,automationRate:k},
{name:'mod',defaultValue:0.5,minValue:0,maxValue:1,automationRate:k},
{name:'width',defaultValue:1,minValue:0,maxValue:2,automationRate:k},
{name:'freeze',defaultValue:0,minValue:0,maxValue:1,automationRate:k},
];
}
constructor(){
super();
const r=sampleRate/DSR,MAXS=1.6,X=32;
this.r=r;
this.dIn=[142,107,379,277].map(n=>Math.round(n*r));
this.ins=this.dIn.map(n=>new Line(n));
this.base={ap1:672,d1:4453,ap2:1800,d2:3720,ap3:908,d3:4217,ap4:2656,d4:3163};
this.L={};
for(const k in this.base)this.L[k]=new Line(Math.ceil((this.base[k]*MAXS+X+2)*r));
this.w=1<<20;
this.size=1;
this.lpL=0;this.lpR=0;this.hpL=0;this.hpR=0;this.bw=0;
this.s=0;this.c=1;
this.sleep=0;this.tl=new Int32Array(7);this.tr=new Int32Array(7);
this.port.onmessage=e=>{if(e.data&&e.data.clear){for(const k in this.L)this.L[k].b.fill(0);this.ins.forEach(l=>l.b.fill(0));this.lpL=this.lpR=this.hpL=this.hpR=this.bw=0;}};
}
process(inputs,outputs,P){
const out=outputs[0],oL=out[0],oR=out[1]||out[0],n=oL.length;
const inp=inputs[0]&&inputs[0][0];
const freeze=P.freeze[0]>0.5;
let inPeak=0;
if(inp)for(let i=0;i<n;i++){const a=inp[i]<0?-inp[i]:inp[i];if(a>inPeak)inPeak=a;}
if(!freeze&&inPeak===0&&this.sleep>2){oL.fill(0);if(oR!==oL)oR.fill(0);return true;}
const r=this.r,sr=sampleRate;
const tgtSize=P.size[0];
this.size+=Math.max(-0.002,Math.min(0.002,tgtSize-this.size));
const S=this.size*r,B=this.base;
const lap1=B.ap1*S,ld1=B.d1*S,lap2=B.ap2*S,ld2=B.d2*S,lap3=B.ap3*S,ld3=B.d3*S,lap4=B.ap4*S,ld4=B.d4*S;
const rt=freeze?1e9:P.decay[0];
const kd=-3/(sr*rt);
const gA1=Math.pow(10,kd*(lap1+ld1)),gB1=Math.pow(10,kd*(lap2+ld2));
const gA2=Math.pow(10,kd*(lap3+ld3)),gB2=Math.pow(10,kd*(lap4+ld4));
const dampA=freeze?1:1-Math.exp(-2*Math.PI*Math.min(P.damp[0],0.45*sr)/sr);
const lowA=freeze?0:1-Math.exp(-2*Math.PI*P.lowcut[0]/sr);
const bwA=1-Math.exp(-2*Math.PI*Math.min(P.tone[0],0.45*sr)/sr);
const mod=P.mod[0],exc=mod*16*r,lfoW=2*Math.PI*(0.35+0.65*mod)/sr;
const width=P.width[0],inGain=freeze?0:1;
const dd1=-0.7,dd2=0.5;
const tL=this.tl,tR=this.tr;
for(let k=0;k<7;k++){tL[k]=Math.round(TL[k]*S);tR[k]=Math.round(TR[k]*S);}
const l0=tL[0],l1=tL[1],l2=tL[2],l3=tL[3],l4=tL[4],l5=tL[5],l6=tL[6];
const r0=tR[0],r1=tR[1],r2=tR[2],r3=tR[3],r4=tR[4],r5=tR[5],r6=tR[6];
const I0=this.ins[0].b,I1=this.ins[1].b,I2=this.ins[2].b,I3=this.ins[3].b;
const M0=this.ins[0].m,M1=this.ins[1].m,M2=this.ins[2].m,M3=this.ins[3].m;
const n0=this.dIn[0],n1=this.dIn[1],n2=this.dIn[2],n3=this.dIn[3];
const L=this.L;
const AP1=L.ap1.b,D1=L.d1.b,AP2=L.ap2.b,D2=L.d2.b,AP3=L.ap3.b,D3=L.d3.b,AP4=L.ap4.b,D4=L.d4.b;
const mA1=L.ap1.m,mD1=L.d1.m,mA2=L.ap2.m,mD2=L.d2.m,mA3=L.ap3.m,mD3=L.d3.m,mA4=L.ap4.m,mD4=L.d4.m;
let w=this.w,lpL=this.lpL,lpR=this.lpR,hpL=this.hpL,hpR=this.hpR,bw=this.bw,s=this.s,c=this.c;
let energy=0;
for(let i=0;i<n;i++){
s+=lfoW*c;c-=lfoW*s;
let x=(inp?inp[i]:0)*inGain;
bw+=bwA*(x-bw);x=bw;
let d,v;
d=I0[(w-n0)&M0];v=x-0.75*d;I0[w&M0]=v;x=d+0.75*v;
d=I1[(w-n1)&M1];v=x-0.75*d;I1[w&M1]=v;x=d+0.75*v;
d=I2[(w-n2)&M2];v=x-0.625*d;I2[w&M2]=v;x=d+0.625*v;
d=I3[(w-n3)&M3];v=x-0.625*d;I3[w&M3]=v;x=d+0.625*v;
x+=(w&1)?1e-20:-1e-20;
const fbFromR=rd(D4,mD4,w-(ld4))*gB2,fbFromL=rd(D2,mD2,w-(ld2))*gB1;
let a=x+fbFromR;
d=rd(AP1,mA1,w-(lap1+exc*(1+s)));v=a-dd1*d;AP1[w&mA1]=v;a=d+dd1*v;
D1[w&mD1]=a;
a=rd(D1,mD1,w-(ld1))*gA1;
lpL+=dampA*(a-lpL);a=lpL;
hpL+=lowA*(a-hpL);a-=hpL;
d=rd(AP2,mA2,w-(lap2));v=a-dd2*d;AP2[w&mA2]=v;a=d+dd2*v;
D2[w&mD2]=a;
let b=x+fbFromL;
d=rd(AP3,mA3,w-(lap3+exc*(1+c)));v=b-dd1*d;AP3[w&mA3]=v;b=d+dd1*v;
D3[w&mD3]=b;
b=rd(D3,mD3,w-(ld3))*gA2;
lpR+=dampA*(b-lpR);b=lpR;
hpR+=lowA*(b-hpR);b-=hpR;
d=rd(AP4,mA4,w-(lap4));v=b-dd2*d;AP4[w&mA4]=v;b=d+dd2*v;
D4[w&mD4]=b;
const yl=D3[(w-l0)&mD3]+D3[(w-l1)&mD3]-AP4[(w-l2)&mA4]+D4[(w-l3)&mD4]-D1[(w-l4)&mD1]-AP2[(w-l5)&mA2]-D2[(w-l6)&mD2];
const yr=D1[(w-r0)&mD1]+D1[(w-r1)&mD1]-AP2[(w-r2)&mA2]+D2[(w-r3)&mD2]-D3[(w-r4)&mD3]-AP4[(w-r5)&mA4]-D4[(w-r6)&mD4];
const mid=(yl+yr)*0.3,side=(yl-yr)*0.3*width;
const ol=mid+side,or=mid-side;
oL[i]=ol;if(oR!==oL)oR[i]=or;
energy+=ol*ol+or*or;
w++;
}
if(w>0x3f000000)w-=0x20000000;
this.w=w;this.lpL=lpL;this.lpR=lpR;this.hpL=hpL;this.hpR=hpR;this.bw=bw;
const m=Math.sqrt(s*s+c*c);this.s=s/m;this.c=c/m;
this.sleep=(inPeak===0&&energy<1e-12*n)?this.sleep+1:0;
return true;
}
}
registerProcessor('dirigent-hall',DirigentHall);
class SynqMeter extends AudioWorkletProcessor{
constructor(o){
super();
const p=(o&&o.processorOptions)||{};
this.n=Math.max(1,(o&&o.numberOfInputs)|0);
this.win=Math.max(1,p.win|0||Math.round(sampleRate/30/128));
this.pk=new Float32Array(this.n);this.sq=new Float64Array(this.n);
this.W=1+2*this.n;this.batch=Math.max(1,p.batch|0||1);this.total=+p.total||0;
this.out=new Float32Array(this.batch*this.W);this.msg={mtr:this.out,seq:0,n:0};this.bi=0;
this.k=0;this.on=p.on!==false;this.alive=true;
this.port.onmessage=e=>{
const m=e.data;if(!m)return;
if(m.on!=null){this.on=!!m.on;this.k=0;this.bi=0;this.pk.fill(0);this.sq.fill(0);}
if(m.dispose)this.alive=false;
};
}
process(inputs){
if(!this.on)return this.alive;
const n=this.n,pk=this.pk,sq=this.sq;
for(let k=0;k<n;k++){
const chs=inputs[k],nc=chs?chs.length:0;if(!nc)continue;
let p=pk[k],s=0;
for(let c=0;c<nc;c++){
const d=chs[c],L=d.length;
for(let i=0;i<L;i++){const x=d[i],a=x<0?-x:x;if(a>p)p=a;s+=x*x;}
}
pk[k]=p;sq[k]+=s/nc;
}
if(++this.k>=this.win){
const out=this.out,N=this.win*128,o=this.bi*this.W;
out[o]=currentTime+128/sampleRate;
for(let k=0;k<n;k++){const r=Math.sqrt(sq[k]/N),p=pk[k];out[o+1+2*k]=p>=0&&p<1e9?p:0;out[o+2+2*k]=r>=0&&r<1e9?r:0;pk[k]=0;sq[k]=0;}
this.k=0;
if(++this.bi>=this.batch||(this.total&&currentFrame+128>=this.total)){this.msg.n=this.bi;this.msg.seq++;this.port.postMessage(this.msg);this.bi=0;}
}
return this.alive;
}
}
registerProcessor('synq-meter',SynqMeter);
const KF1_BA=Math.exp(-2*Math.PI*30/SR);
const KF1_A=new Float64Array(CR),KF1_B=new Float64Array(CR),KF1_W=new Float64Array(CR);
const KF1_NG=new Float64Array(4);
{
const fc=Math.min(16000,.4*SR),w0=2*Math.PI*fc/SR,al=Math.sin(w0)/Math.SQRT2,cw=Math.cos(w0),a0=1+al;
const B0=(1-cw)/2/a0,B1=(1-cw)/a0,A1=-2*cw/a0,A2=(1-al)/a0,f=new Float64Array(16);
const lp=(k,x)=>{const y=B0*x+B1*f[4*k]+B0*f[4*k+1]-A1*f[4*k+2]-A2*f[4*k+3];f[4*k+1]=f[4*k];f[4*k]=x;f[4*k+3]=f[4*k+2];f[4*k+2]=y;return y;};
let x=0x2545F491>>>0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,bw=0,pp=0;
const N=1<<16,W=8192,s=new Float64Array(4);
for(let n=0;n<N+W;n++){
x^=x<<13;x^=x>>>17;x^=x<<5;const w=(x|0)*4.656612873e-10;
b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;
b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;
const p=b0+b1+b2+b3+b4+b5+b6+w*.5362;b6=w*.115926;
bw=KF1_BA*bw+w;const bl=p-pp;pp=p;
const y0=lp(0,w),y1=lp(1,p),y2=lp(2,bw),y3=lp(3,bl);
if(n>=W){s[0]+=y0*y0;s[1]+=y1*y1;s[2]+=y2*y2;s[3]+=y3*y3;}
}
for(let k=0;k<4;k++)KF1_NG[k]=Math.sqrt(s[0]/s[k]);
}
function kf1In(c,r,m){return(m>>((((c-r)%12)+12)%12))&1;}
function kf1Snap(x,r,m,z){
if(!(m&4095))m=4095;
if(!(Math.abs(x)<1e4)){z[14]=z[15]=0;return x;}
const f=Math.floor(x);let dn=f,up=f+1;
while(!kf1In(dn,r,m))dn--;
while(!kf1In(up,r,m))up++;
let q,a,c;
if(x-dn<=up-x){q=dn;c=up;a=dn-1;while(!kf1In(a,r,m))a--;}
else{q=up;a=dn;c=up+1;while(!kf1In(c,r,m))c++;}
z[14]=(a+q)/2;z[15]=(q+c)/2;z[16]=q;
return q;
}
Object.assign(AnalogCore.prototype,{
kf1Key(k,t){
if(!Array.isArray(k))return;
const r=((k[0]|0)%12+12)%12,m=(k[1]|0)&4095;
if(!(t>0)){this.kfKr=r;this.kfKm=m;if(this.kfQ)this.kfQ.length=0;return;}
const f=Math.round(t*SR),Q=this.kfQ||(this.kfQ=[]);
while(Q.length&&Q[Q.length-1][0]>=f)Q.pop();
Q.push([f,r,m]);
while(Q.length>16){const e=Q.shift();this.kfKr=e[1];this.kfKm=e[2];}
},
kf1RingLvl(v,VP){
const t=VP.kfRm>0?Math.min(1,VP.kfRm)*.5:0;
if(!v.lvOk){v.kfRL=t;v.kfN[13]=t;return;}
v.kfRL+=(t-v.kfRL)*.08;if(t===0&&v.kfRL<1e-5)v.kfRL=0;
},
kf1ShQ(v,P,src,dst){
const Q=this.kfQ;
if(Q&&Q.length&&this.ghosts){let e=Q[0];while(e&&e[0]<this.curF+CR){Q.shift();this.kfKr=e[1];this.kfKm=e[2];e=Q[0];}}
let raw=0,any=false;
for(let i=0;i<NSLOT;i++){
if(this.mdst[i]!==D_PITCH)continue;const s=this.msrc[i];
if((s===S_LFO1&&P.kfSh1&&(P.l1shape|0)===4)||(s===S_LFO2&&P.kfSh2&&(P.l2shape|0)===4)){raw+=this.mamt[i]*src[s];any=true;}
}
if(!any)return;
const z=v.kfN,x=v.target+raw*24;
let kc=(this.kfKr|0)*4096+(this.kfKm==null?4095:this.kfKm);
if(v.gate){z[18]=kc+1;z[19]=v.age;}else if(z[18]>0&&z[19]===v.age)kc=z[18]-1;
const q=z[17]===kc&&x>z[14]&&x<=z[15]?z[16]:(z[17]=kc,kf1Snap(x,(kc/4096)|0,kc&4095,z));
dst[D_PITCH]+=(q-x)/24;
},
kf1Noise(v,nc,st){
const bl=this.bl,br=this.br,z=v.kfN,g=v.noiseL*KF1_NG[nc],ba=KF1_BA;
let x=v.rng,b0=z[0],b1=z[1],b2=z[2],b3=z[3],b4=z[4],b5=z[5],b6=z[6],bw=z[7],pp=z[8];
for(let n=0;n<CR;n++){
x^=x<<13;x^=x>>>17;x^=x<<5;const w=(x|0)*4.656612873e-10;
let y;
if(nc===2){bw=ba*bw+w;y=bw;}
else{
b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;
b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;
const p=b0+b1+b2+b3+b4+b5+b6+w*.5362;b6=w*.115926;
if(nc===1)y=p;else{y=p-pp;pp=p;}
}
y*=g;bl[n]+=y;if(st)br[n]+=y;
}
z[0]=b0;z[1]=b1;z[2]=b2;z[3]=b3;z[4]=b4;z[5]=b5;z[6]=b6;z[7]=bw;z[8]=pp;v.rng=x>>>0;
},
kf1Pre(v,D){
const z=v.kfN,c1=(D.uniN[0]-1)>>1,c2=(D.uniN[1]-1)>>1;
z[9]=v.ph[c1];z[10]=v.ph[MAXU+c2];z[11]=v.lvl[0]>0||D.sync?1:0;z[12]=v.lvl[1]>0?1:0;
return true;
},
kf1Osc(buf,w,t,dt,pw,wr,rec,sy){
if(rec||sy){
for(let n=0;n<CR;n++){
const xm=sy?wr[n]:-1;
if(xm>=0)t=xm*dt;else{t+=dt;if(t>=1){t-=1;if(rec)wr[n]=t/dt;}else if(rec)wr[n]=-1;}
buf[n]=t;
}
this.kf1Wave(buf,w,dt,pw);
return t;
}
if(w===W_SAW)for(let n=0;n<CR;n++){
t+=dt;if(t>=1)t-=1;
let y=2*t-1;if(t<dt){const x=t/dt;y-=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;y-=x*x+x+x+1;}
buf[n]=y;
}
else if(w===W_PULSE)for(let n=0;n<CR;n++){
t+=dt;if(t>=1)t-=1;
let y=t<pw?1:-1;
if(t<dt){const x=t/dt;y+=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;y+=x*x+x+x+1;}
let t2=t-pw;if(t2<0)t2+=1;
if(t2<dt){const x=t2/dt;y-=x+x-x*x-1;}else if(t2>1-dt){const x=(t2-1)/dt;y-=x*x+x+x+1;}
buf[n]=y-(2*pw-1);
}
else if(w===W_TRI){const c=8*dt/6;for(let n=0;n<CR;n++){
t+=dt;if(t>=1)t-=1;
let y=t<.5?4*t-1:3-4*t;
if(t<dt){const d=1-t/dt;y+=c*d*d*d;}else if(t>1-dt){const d=1-(1-t)/dt;y+=c*d*d*d;}
const e=t-.5,ae=e<0?-e:e;if(ae<dt){const d=1-ae/dt;y-=c*d*d*d;}
buf[n]=y;}}
else for(let n=0;n<CR;n++){t+=dt;if(t>=1)t-=1;const x=t*SINE_N,i=x|0;buf[n]=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);}
return t;
},
kf1Wave(buf,w,dt,pw){
if(w===W_SAW)for(let n=0;n<CR;n++){const t=buf[n];let y=2*t-1;if(t<dt){const x=t/dt;y-=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;y-=x*x+x+x+1;}buf[n]=y;}
else if(w===W_PULSE)for(let n=0;n<CR;n++){
const t=buf[n];let y=t<pw?1:-1;
if(t<dt){const x=t/dt;y+=x+x-x*x-1;}else if(t>1-dt){const x=(t-1)/dt;y+=x*x+x+x+1;}
let t2=t-pw;if(t2<0)t2+=1;
if(t2<dt){const x=t2/dt;y-=x+x-x*x-1;}else if(t2>1-dt){const x=(t2-1)/dt;y-=x*x+x+x+1;}
buf[n]=y-(2*pw-1);
}
else if(w===W_TRI){const c=8*dt/6;for(let n=0;n<CR;n++){
const t=buf[n];let y=t<.5?4*t-1:3-4*t;
if(t<dt){const d=1-t/dt;y+=c*d*d*d;}else if(t>1-dt){const d=1-(1-t)/dt;y+=c*d*d*d;}
const e=t-.5,ae=e<0?-e:e;if(ae<dt){const d=1-ae/dt;y-=c*d*d*d;}
buf[n]=y;}}
else for(let n=0;n<CR;n++){const x=buf[n]*SINE_N,i=x|0;buf[n]=SINE[i]+(SINE[i+1]-SINE[i])*(x-i);}
},
kf1Ring(v,D,st){
const z=v.kfN,bl=this.bl,br=this.br,c1=(D.uniN[0]-1)>>1,c2=(D.uniN[1]-1)>>1,k2=MAXU+c2,A=KF1_A,B=KF1_B,g1=v.kfRL,dg=(g1-z[13])/CR;
const sy=D.sync===1,t1=this.kf1Osc(A,D.oW[0],z[9],v.inc[c1],v.pw[0],KF1_W,sy,false);
const t2=this.kf1Osc(B,D.oW[1],z[10],v.inc[k2],v.pw[1],KF1_W,false,sy);
if(D.oW[0]===4)this.kf12Str(v,c1,z[9],v.inc[c1],A);
if(D.oW[1]===4)this.kf12Str(v,k2,z[10],v.inc[k2],B);
let g=z[13];
if(st)for(let n=0;n<CR;n++){g+=dg;const y=A[n]*B[n]*g;bl[n]+=y;br[n]+=y;}
else for(let n=0;n<CR;n++){g+=dg;bl[n]+=A[n]*B[n]*g;}
z[13]=g1;
if(!z[11])v.ph[c1]=t1;
if(!z[12])v.ph[k2]=t2;
},
});
const KF1_XF=Math.max(1,Math.round(.01*SR));
class KfKorn extends AudioWorkletProcessor{
constructor(o){
super();
this.b=16;this.r=1;this.ob=16;this.or=1;this.m=0;this.mT=0;this.xf=0;this.alive=true;
this.ph=new Float64Array(2);this.h=new Float64Array(2);this.oph=new Float64Array(2);this.oh=new Float64Array(2);
this.port.onmessage=e=>this.msg(e.data);
const p=o&&o.processorOptions;if(p&&p.set)this.msg(p.set);
}
msg(d){
if(!d)return;
if(d.dispose){this.alive=false;return;}
const b=d.b==null?this.b:Math.max(2,Math.min(16,Math.round(+d.b)||16)),r=d.r==null?this.r:Math.max(1/32,Math.min(1,+d.r||1));
if(b!==this.b||r!==this.r){
if(this.m>0||this.mT>0){this.ob=this.b;this.or=this.r;this.oph.set(this.ph);this.oh.set(this.h);this.xf=KF1_XF;}
this.b=b;this.r=r;
}
if(d.m!=null)this.mT=Math.max(0,Math.min(1,+d.m||0));
}
process(inputs,outputs){
const I=inputs[0],O=outputs[0];if(!O||!O.length)return this.alive;
const nI=I?I.length:0;
if(!nI){for(let c=0;c<O.length;c++)O[c].fill(0);return this.alive;}
if(this.m===0&&this.mT===0){for(let c=0;c<O.length;c++)O[c].fill(0);this.xf=0;return this.alive;}
const q=Math.pow(2,this.b-1),iq=1/q,oq=Math.pow(2,this.ob-1),ioq=1/oq,r=this.r,or=this.or,L=O[0].length,dm=1/KF1_XF;
let m=0,xf=0;
for(let c=0;c<O.length;c++){
const x=I[c<nI?c:nI-1],y=O[c];
let ph=this.ph[c],h=this.h[c],oph=this.oph[c],oh=this.oh[c];m=this.m;xf=this.xf;
for(let i=0;i<L;i++){
const s=x[i];
ph+=r;if(ph>=1){ph-=Math.floor(ph);h=s;}
let w=Math.round(h*q)*iq;
if(xf>0){oph+=or;if(oph>=1){oph-=Math.floor(oph);oh=s;}const a=xf*dm;w=w+(Math.round(oh*oq)*ioq-w)*a;xf--;}
if(m!==this.mT){m+=m<this.mT?dm:-dm;if(Math.abs(m-this.mT)<dm)m=this.mT;}
y[i]=(w-s)*m;
}
this.ph[c]=ph;this.h[c]=h;this.oph[c]=oph;this.oh[c]=oh;
}
this.m=m;this.xf=xf;
return this.alive;
}
}
registerProcessor('synq-kf1-korn',KfKorn);
const KF12_Z=['kfNc','kfRm','kfSh1','kfSh2'];
Object.assign(AnalogCore.prototype,{
kf12Str(v,k,t,dt,buf){
const ln=this.kfS?this.kfS[v.idx*KF_NK+k]:null;
if(!ln){buf.fill(0);return;}
if(ln.st!==KF_F)this.kf2Osc(v,k,t,dt,0,0,false,false,0);
buf.set(ln.c);
},
});
const KS4_N={ksAa:0,ksAd:0,ksAr:0,ksFa:0,ksFd:0,ksFr:0,ksMa:0,ksMd:0,ksMr:0,ksR1:0,ksR2:0,ksG1:0,ksG2:0,
ksF2:0,ksF2w:0,ksF2c:1000,ksF2r:.2,ksF2m:1,ksF2q:0,ksF2e:0,ksPe:0};
/* KSM-BEGIN (worklet): Klangschule-Regler als Mod-Ziel und Lock je Schritt. Ohne Lock/Route: v.ksm leer, alter Weg. */
const KSM_WK=['ksAa','ksAd','ksAr','ksFa','ksFd','ksFr','ksMa','ksMd','ksMr','ksR1','ksG1','ksR2','ksG2','ksF2c','ksF2r','ksF2e','ksF2m','ksPe'];
const KSM_WI=-9000,KSM_D0=40;
function ksmRas(r,m){r=r|0;if(m===0||r<3)return r;return Math.max(3,Math.min(16,Math.round(r+m*13)));}
Object.assign(AnalogCore.prototype,{
ksmV(v,e){
if(v.ksmD){v.ksmD=0;if(!v.lkN&&!this.lbX)v.D=null;}
v.ksm=null;v.ksmF=null;
let L=null,M=0;
if(e&&e.length>9){const n=Math.min(16,e[8]|0);for(let j=0;j<n;j++){const q=KSM_WI-e[9+2*j],x=e[10+2*j];if(q>=0&&q<18&&typeof x==='number'&&x===x){if(!L)L=new Float64Array(18).fill(NaN);L[q]=x;}}}
for(let s=0;s<NSLOT;s++){const d=this.mdst[s]-KSM_D0;if(this.msrc[s]&&d>=0&&d<8&&this.mamt[s]!==0)M|=1<<d;}
if(!L&&!M)return;
let t=false;if(L)for(let j=0;j<9;j++)if(L[j]===L[j])t=true;
v.ksm={L,M,t,f:1,W:v.ksmW||(v.ksmW={ksR1:0,ksG1:0,ksR2:0,ksG2:0,kfSh1:0,l1shape:0,kfSh2:0,l2shape:0,ksPe:0,ksF2q:0,ksF2e:0}),F:v.ksmFb||(v.ksmFb=new Float64Array(2))};
if(t)this.ksmEnv(v);
},
ksmVP(v,VP){
const K=v.ksm,L=K.L,P=this.lbP?this.PR:this.P;
for(let j=0;j<9;j++){const k=KSM_WK[j];let b=L&&L[j]===L[j]?L[j]:+P[k]||0;if(b>0)b=Math.min(64,Math.max(.0625,b*K.f));VP[k]=b>0?b:0;}
},
ksmEnv(v){
const P=this.lbP?this.PR:this.P;
if(!v.VP){v.VP=Object.assign(defaults(),P);v.Dv=new LkD(newEnv(),newEnv(),newEnv());}
if(!v.D)Object.assign(v.VP,P);
this.ksmVP(v,v.VP);this.deriveInto(v.Dv,v.VP);v.D=v.Dv;v.ksmD=1;
},
ksmLfo(v,P,src,step,r1,r2){
const K=v.ksm;if(!K){this.ks4Lfo(v,P,src,step,r1,r2);return;}
const L=K.L,W=K.W;let a=0,b=0;
if(K.M&96)for(let s=0;s<NSLOT;s++){const d=this.mdst[s]-KSM_D0;if((d===5||d===6)&&this.msrc[s]){const x=this.mamt[s]*src[this.msrc[s]];if(d===5)a+=x;else b+=x;}}
W.ksR1=ksmRas(L&&L[9]===L[9]?L[9]:P.ksR1,a);W.ksR2=ksmRas(L&&L[11]===L[11]?L[11]:P.ksR2,b);
W.ksG1=L&&L[10]===L[10]?L[10]:P.ksG1;W.ksG2=L&&L[12]===L[12]?L[12]:P.ksG2;
if(W.ksR1>=3||W.ksR2>=3||W.ksG1>0||W.ksG2>0)this.ks4Lfo(v,W,src,step,r1,r2);
},
ksmCtl(v,P,src,dst,step){
const K=v.ksm;if(!K){this.ks4Ctl(v,P,src,dst,step);return;}
const L=K.L,W=K.W;let mp=0,mc=0,mr=0,me=0,mm=0,mt=0;
if(K.M)for(let s=0;s<NSLOT;s++){const d=this.mdst[s]-KSM_D0;if(d<0||d>7||!this.msrc[s])continue;const x=this.mamt[s]*src[this.msrc[s]];
if(d===0)mp+=x;else if(d===1)mc+=x;else if(d===2)mr+=x;else if(d===3)me+=x;else if(d===4)mm+=x;else if(d===7)mt+=x;}
if(mt!==0&&v.t0<=step*1.5){const f=Math.pow(2,Math.round(clamp(mt,-1,1)*4));if(f!==1){K.f=f;K.t=true;this.ksmEnv(v);}}
W.ksR1=L&&L[9]===L[9]?L[9]:P.ksR1;W.ksR2=L&&L[11]===L[11]?L[11]:P.ksR2;
W.kfSh1=P.kfSh1;W.l1shape=P.l1shape;W.kfSh2=P.kfSh2;W.l2shape=P.l2shape;W.ksF2q=P.ksF2q;
W.ksPe=clamp((L&&L[17]===L[17]?L[17]:+P.ksPe||0)+mp*48,-48,48);
W.ksF2e=clamp((L&&L[15]===L[15]?L[15]:+P.ksF2e||0)+me,-1,1);
const c0=this.ks4C0;
if(this.ks4F){
const fc=L&&L[13]===L[13]?L[13]:P.ksF2c,fr=L&&L[14]===L[14]?L[14]:P.ksF2r,fm=L&&L[16]===L[16]?L[16]:P.ksF2m;
this.ks4C0=69+12*Math.log2(clamp(+fc||1000,20,20000)/440)+mc*120;
K.F[0]=clamp(+fm+mm,0,1);K.F[1]=2-1.95*clamp((+fr||0)+mr,0,1);v.ksmF=K.F;
}
this.ks4Ctl(v,W,src,dst,step);
this.ks4C0=c0;
},
});
/* KSM-END */
function ks4Def(){return Object.assign({},KS4_N);}
const KS4_X=new Float64Array(CR),KS4_Y=new Float64Array(CR);
function KS4T(P){return P.ksAa>0||P.ksAd>0||P.ksAr>0||P.ksFa>0||P.ksFd>0||P.ksFr>0||P.ksMa>0||P.ksMd>0||P.ksMr>0;}
Object.assign(AnalogCore.prototype,{
ks4Der(D,P){
const Q=this.P;
this.ks4F=(Q.ksF2|0)>0;
this.ks4L=Q.ksR1>=3||Q.ksR2>=3||Q.ksG1>0||Q.ksG2>0;
this.ks4P=Q.ksR1===1||Q.ksR1===2||Q.ksR2===1||Q.ksR2===2||Q.ksPe!==0||this.ks4F;
if(this.ks4F)this.ks4C0=69+12*Math.log2(clamp(+Q.ksF2c||1000,20,20000)/440);
this.ks4T=KS4T(Q);
if(!this.ks4T&&!(P!==Q&&KS4T(P)))return;
const b=60/(this.bpm>0?this.bpm:120);
this.ks4B=this.bpm;
const t=(s,x)=>(x>0?x*b:s);
envCoefs(D.A,t(P.aA,P.ksAa),t(P.aD,P.ksAd),P.aS,t(P.aR,P.ksAr),P.aCurve);
envCoefs(D.F,t(P.fA,P.ksFa),t(P.fD,P.ksFd),P.fS,t(P.fR,P.ksFr),P.fCurve);
envCoefs(D.M,t(P.mA,P.ksMa),t(P.mD,P.ksMd),P.mS,t(P.mR,P.ksMr),P.mCurve);
},
ks4Lfo(v,P,src,step,r1,r2){
const z=v.ks4,fresh=v.t0<=step*1.5;
let x=src[S_LFO1],n=P.ksR1|0;
if(n>=3)x=Math.round((x+1)*.5*(n-1))/(n-1)*2-1;
if(P.ksG1>0){if(fresh)z[0]=x;else z[0]+=(x-z[0])*(1-Math.exp(-3*step*r1/P.ksG1));x=z[0];}
src[S_LFO1]=x;
x=src[S_LFO2];n=P.ksR2|0;
if(n>=3)x=Math.round((x+1)*.5*(n-1))/(n-1)*2-1;
if(P.ksG2>0){if(fresh)z[1]=x;else z[1]+=(x-z[1])*(1-Math.exp(-3*step*r2/P.ksG2));x=z[1];}
src[S_LFO2]=x;
},
ks4Ctl(v,P,src,dst,step){
const r1=P.ksR1,r2=P.ksR2;
if((r1===1||r1===2)&&!(P.kfSh1&&(P.l1shape|0)===4))this.ks4Ras(S_LFO1,r1,src,dst);
if((r2===1||r2===2)&&!(P.kfSh2&&(P.l2shape|0)===4))this.ks4Ras(S_LFO2,r2,src,dst);
if(P.ksPe!==0)dst[D_PITCH]+=P.ksPe*v.mOut/24;
if(this.ks4F){
const q=P.ksF2q|0,e=q===1?v.mOut:q===2?src[S_LFO1]:v.fOut;
const n=this.ks4C0+P.ksF2e*72*e,g=lut(GTAN,n<0?0:n),z=v.ks4;
if(v.t0<=step*1.5){z[4]=g;z[6]=z[7]=z[8]=z[9]=0;}else z[4]=z[5];
z[5]=g;
}
},
ks4Ras(s,r,src,dst){
let raw=0,any=false;
for(let i=0;i<NSLOT;i++)if(this.msrc[i]===s&&this.mdst[i]===D_PITCH){raw+=this.mamt[i]*src[s];any=true;}
if(!any)return;
const x=raw*24;let q;
if(r===1)q=Math.round(x);
else{const k=Math.floor(x/12),f=x-12*k;q=12*k+(f<3.5?0:f<9.5?7:12);}
dst[D_PITCH]+=(q-x)/24;
},
ks4Pre(v,st){
if((this.P.ksF2w|0)===1){KS4_X.set(this.bl);if(st)KS4_Y.set(this.br);}
return true;
},
ks4Post(v,st){
const P=this.P,typ=P.ksF2|0,m=v.ksmF?v.ksmF[0]:clamp(+P.ksF2m,0,1),k=v.ksmF?v.ksmF[1]:2-1.95*clamp(+P.ksF2r||0,0,1),z=v.ks4;
if((P.ksF2w|0)===1){this.ks4Svf(KS4_X,this.bl,z,6,typ,k,m,true);if(st)this.ks4Svf(KS4_Y,this.br,z,8,typ,k,m,true);}
else{this.ks4Svf(this.bl,this.bl,z,6,typ,k,m,false);if(st)this.ks4Svf(this.br,this.br,z,8,typ,k,m,false);}
},
ks4Svf(x,out,z,j,typ,k,m,add){
let g=z[4],s1=z[j],s2=z[j+1];
const dg=(z[5]-z[4])/CR;
for(let n=0;n<CR;n++){
g+=dg;
const a1=1/(1+g*(g+k)),xi=x[n],v1=a1*(s1+g*(xi-s2)),v2=s2+g*v1;
s1=2*v1-s1;s2=2*v2-s2;
const y=typ===1?v2:typ===2?xi-k*v1-v2:typ===3?k*v1:xi-k*v1;
out[n]=add?out[n]+m*y:xi+m*(y-xi);
}
if(s1<1e-20&&s1>-1e-20)s1=0;if(s2<1e-20&&s2>-1e-20)s2=0;
z[j]=s1;z[j+1]=s2;
},
});
