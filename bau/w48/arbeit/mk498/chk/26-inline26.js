





const BM_NAME='Bit Mask';
(function(G){
'use strict';
const num=(x,d)=>(typeof x==='number'&&isFinite(x)?x:(typeof x==='string'&&x.trim()!==''&&isFinite(+x)?+x:d));
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const seq=(p,n)=>Array.from({length:n},(_,i)=>p+(i+1));
const L={
fm:['lp','hp','bp','notch'],
lfo:['freq','vol','flt','mask','pan','o1f','o1v','o1m','o2f','o2v','o2m','nf','nv','fx1t','fx2t','fx2b'],
mw:['flt','l1a','l1s','l2a','l2s','vol','mask','freq','o1v','o1m','o2v','o2m','nf','nv','fx1b','fx2b'],
vel:['flt','feg','vol','mask','peg','atk'],
wave:['sin','sqr','up','down','saws','step','hsin','rand'],
fx1:[].concat(seq('CH',16),seq('DT',16),seq('BC',16),seq('RM',16)),
fx2:[].concat(seq('DL',16),seq('RV',16),seq('DT',16)),
arp:['off','1oct','dbl','2oct','alt','3oct','pong','pon2','pon3','rnd','rnd2','rnd3','min','maj','sus2','sus4','7th','min2','maj2','su22','su42','7th2',
'1o','2o','3o','5th','5th2','trp','trp2'],
mode:['poly','mono','slur','mport','para','moly','pslur','mretrig','pretrig'],
tm:['et','arab','jmaj','jmin','mean','pyta'],
ly:['ein','lay','spl'],
vc:[1,2,3,4,5,6],ac:[0,1,2,3,4,5,6]};

const ER={l:[0,99],a:[0,15],d:[0,15],s:[0,15],r:[0,15],lp:[0,1]};
const OR={m:[0,511],st:[-60,60],tu:[-50,50],ds:[-256,256],dv:[1,40],e:ER};
const LR=sl=>({sp:[0,99],w:{L:L.wave},dl:[0,15],dc:[0,15],t:{S:[sl,0,99]}});
const PR={o1:OR,o2:OR,n:{fr:[0,99],e:ER},f:{cu:[0,99],re:[0,99],md:{L:L.fm},tk:[0,100],e:ER},pe:{ds:[-63,63],dv:[1,40],de:[-63,63]},
l1:LR(L.lfo),l2:LR(L.lfo),mo:{v:{S:[L.vel,-99,99]},mw:{S:[L.mw,-99,99]},at:{S:[L.mw,-99,99]}},
fx:{t1:{L:L.fx1},b1:[0,100],t2:{L:L.fx2},b2:[0,100],sy:[0,1]},ar:{t:{L:L.arp},sp:[20,400],ho:[0,1],tr:[0,1]},
g:{mo:{L:L.mode},vo:[0,99],st:[-48,48],po:[0,13],ps:[0,15],ra:[0,15]}};
const LYR={md:{L:L.ly},semi:[-24,24],bal:[0,100],pan:[-99,99],tune:[-50,50],sp:[0,127]};
const GLR={tm:{L:L.tm},st:[-24,24],tn:[400,470],vc:{L:L.vc},ac:{L:L.ac},pb:[0,12],tf:[0,1]};
const env=l=>({l,a:0,d:0,s:15,r:2,lp:0});
const PROG0=()=>({
o1:{m:7,st:0,tu:0,ds:0,dv:20,e:env(99)},o2:{m:7,st:0,tu:0,ds:0,dv:20,e:env(0)},
n:{fr:99,e:env(0)},f:{cu:99,re:0,md:'lp',tk:0,e:env(0)},pe:{ds:0,dv:20,de:0},
l1:{sp:50,w:'sin',dl:0,dc:0,t:[['freq',0],['flt',0],['mask',0],['vol',0]]},
l2:{sp:50,w:'sin',dl:0,dc:0,t:[['flt',0],['freq',0],['mask',0],['vol',0]]},
mo:{v:[['flt',0],['feg',0],['vol',0],['mask',0]],mw:[['l1a',0],['flt',0],['mask',0],['vol',0]],at:[['flt',0],['l1a',0],['mask',0],['vol',0]]},
fx:{t1:'CH1',b1:0,t2:'RV1',b2:0,sy:0},ar:{t:'off',sp:120,ho:0,tr:1},g:{mo:'poly',vo:80,st:0,po:0,ps:0,ra:0}});
const LY0=()=>({md:'ein',semi:0,bal:50,pan:0,tune:0,sp:60});
const GL0=()=>({tm:'et',st:0,tn:440,vc:4,ac:4,pb:2,tf:1});

function keep(src,dst){
for(const k of Object.keys(src)){
if(k in dst||!/^[A-Za-z0-9_]{1,24}$/.test(k))continue;
try{const j=JSON.stringify(src[k]);if(j!==undefined&&j.length<=4096)dst[k]=JSON.parse(j);}catch(e){}
}
return dst;
}
const clampI=(r,x,d)=>Math.round(Math.min(r[1],Math.max(r[0],num(x,d))));
function normVal(r,x,d){
if(Array.isArray(r))return clampI(r,x,d);
if(r.L){if(r.L.includes(x))return x;const n=num(x,NaN);return typeof r.L[0]==='number'&&r.L.includes(n)?n:d;}
if(r.S){
const[ids,lo,hi]=r.S,a=Array.isArray(x)?x:[];
return d.map((s0,k)=>{const s=Array.isArray(a[k])?a[k]:[];return[ids.includes(s[0])?s[0]:s0[0],clampI([lo,hi],s[1],0)];});
}
return d;
}
function normBlk(x,R,D){
x=isObj(x)?x:{};const o={};
for(const k of Object.keys(D)){
const r=R[k],d=D[k];
o[k]=isObj(d)&&!r.L&&!r.S?normBlk(x[k],r,d):normVal(r,x[k],d);
}
return keep(x,o);
}
const normProg=x=>normBlk(x,PR,PROG0());
function normBm(x){
x=isObj(x)?x:{};
const o={v:Math.max(1,Math.round(num(x.v,1))),ly:normBlk(x.ly,LYR,LY0()),gl:normBlk(x.gl,GLR,GL0()),a:normProg(x.a),b:isObj(x.b)?normProg(x.b):null};
return keep(x,o);
}

function init(kind){
const a=PROG0();
if(kind==='2osz'||kind==='2osc'||kind==='vel'){a.o1.tu=-3;a.o2.tu=3;a.o2.e.l=99;}
if(kind==='vel'){a.f.cu=40;a.f.e={l:35,a:0,d:8,s:5,r:4,lp:0};a.mo.v[1]=['feg',60];}
return{v:1,ly:LY0(),gl:GL0(),a,b:null};
}
const prog=()=>PROG0();
const canon=o=>JSON.stringify(o);
const isInit=bm=>canon(normBm(bm))===canon(init());

function range(path){
const ks=String(path).split('.');let R=ks[0]==='ly'?LYR:ks[0]==='gl'?GLR:ks[0]==='a'||ks[0]==='b'?PR:null;
for(let i=1;R&&i<ks.length;i++){
if(R.S){const j=+ks[i],f=ks[i+1];if(!(j>=0&&j<4)||i+2!==ks.length||(f!=='0'&&f!=='1'))return null;return f==='0'?{L:R.S[0]}:[R.S[1],R.S[2]];}
R=Object.prototype.hasOwnProperty.call(R,ks[i])?R[ks[i]]:null;
}
return Array.isArray(R)||(R&&R.L)?R:null;
}
function get(bm,path){let o=bm;for(const k of String(path).split('.')){if(!o||typeof o!=='object')return undefined;o=o[k];}return o;}
function set(bm,path,v){
const R=range(path);if(!R)return false;
const ks=String(path).split('.');if(ks[0]==='b'&&!bm.b)bm.b=normProg(bm.a);
if(ks[0]==='gl'&&!isObj(bm.gl))bm.gl=GL0();
let o=bm;for(let i=0;i<ks.length-1;i++){if(o[ks[i]]==null)return false;o=o[ks[i]];}
const k=ks[ks.length-1];
o[k]=Array.isArray(R)?clampI(R,v,o[k]):normVal(R,v,o[k]);
return true;
}

const LAB={freq:'FREQ',vol:'VOL',flt:'FILT',mask:'MASK',pan:'PAN',o1f:'O1 FREQ',o1v:'O1 VOL',o1m:'O1 MASK',o2f:'O2 FREQ',o2v:'O2 VOL',
o2m:'O2 MASK',nf:'N FREQ',nv:'N VOL',fx1t:'FX1 TYP',fx2t:'FX2 TYP',fx1b:'FX1 BAL',fx2b:'FX2 BAL',l1a:'LFO1 AMT',l1s:'LFO1 SPD',
l2a:'LFO2 AMT',l2s:'LFO2 SPD',feg:'F EG',peg:'P EG',atk:'ATK'};
const lab=id=>LAB[id]||String(id).toUpperCase();
function routes(bm){
bm=normBm(bm);const out=[];
for(const ab of bm.b&&bm.ly.md!=='ein'?['a','b']:['a']){
const P=bm[ab],r=(src,dst,amt,clear,path)=>out.push({ab,src,dst,amt,clear:clear.map(c=>ab+'.'+c),path:ab+'.'+path});
const slots=(src,list,base)=>list.forEach((s,k)=>{if(s[1])r(src,lab(s[0]),s[1],[base+'.'+k+'.1'],base+'.'+k+'.1');});
slots('V',P.mo.v,'mo.v');slots('MW',P.mo.mw,'mo.mw');slots('AT',P.mo.at,'mo.at');slots('LFO1',P.l1.t,'l1.t');slots('LFO2',P.l2.t,'l2.t');
if(P.o1.ds)r('Δ MASKE','O1 MASK',P.o1.ds,['o1.ds'],'o1.ds');
if(P.o2.ds)r('Δ MASKE','O2 MASK',P.o2.ds,['o2.ds'],'o2.ds');
if(P.pe.ds||P.pe.de)r('Δ TONHÖHE','FREQ',P.pe.ds||P.pe.de,['pe.ds','pe.de'],P.pe.ds?'pe.ds':'pe.de');
if(P.f.e.l)r('FILTER-HK','CUTF',P.f.e.l,['f.e.l'],'f.e.l');
if(P.g.ps)r('PANS','PAN',P.g.ps,['g.ps'],'g.ps');
}
return out;
}

const T=x=>(x<=0? .001:.002*Math.pow(7500,x/15));
const cutHz=cu=>20*Math.pow(1000,cu/99);
function relSec(bm){
const B=isObj(bm)?bm:init();let r=.05;
for(const P of[B.a,B.b]){if(!isObj(P))continue;for(const k of['o1','o2','n']){const e=P[k]&&P[k].e;if(e&&e.l>0)r=Math.max(r,T(e.r));}}
const ra=Math.max(num(B.a&&B.a.g&&B.a.g.ra,0),num(B.b&&B.b.g&&B.b.g.ra,0));
return r*2*Math.pow(2,ra/15*5)+.2;
}

const span=M=>{M&=511;if(!M)return 1;let h=8;while(!((M>>h)&1))h--;return 2<<h;};
function maskY(M,ph){M&=511;const s=ph*span(M),p=Math.floor(s),m=p&M;return m<32?Math.sin(2*Math.PI*(m+s-p)/32):0;}
const PCACHE=new Map();
function partials(M,K){
M=Math.round(Math.min(511,Math.max(0,num(M,31))));K=K||64;
const key=M*1000+K;if(PCACHE.has(key))return PCACHE.get(key);
const N=8192,y=new Float64Array(N),re=new Float32Array(K+1),im=new Float32Array(K+1);
for(let n=0;n<N;n++)y[n]=maskY(M,(n+.5)/N);
for(let k=1;k<=K;k++){
let c=0,s=0;const w=2*Math.PI*k/N;
for(let n=0;n<N;n++){const a=w*(n+.5);c+=y[n]*Math.cos(a);s+=y[n]*Math.sin(a);}
const sinc=Math.sin(Math.PI*k/N)/(Math.PI*k/N);
re[k]=2*c/N/sinc;im[k]=2*s/N/sinc;
}
const o={re,im};PCACHE.set(key,o);return o;
}
G.SQBM={NAME:BM_NAME,L,LAB,normBm,normProg,init,prog,isInit,range,get,set,routes,T,cutHz,relSec,span,maskY,partials};
})(typeof window!=='undefined'?window:globalThis);
