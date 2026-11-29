







































(function(G){
'use strict';
const APP='SYNQUENZER',PROJECT_FORMAT=5,SOUNDS_FORMAT=2,SOUNDS_FORMAT_MK2=3,SOUNDS_FORMAT_READ=3,LS='synquenzer.';



const PROJECT_FORMAT_READ=8;
function t1Fmt(p){
const ok=x=>typeof x==='string'&&x!=='4/4'&&/^(3\/4|2\/4|5\/4|6\/8|7\/8|12\/8)$/.test(x);
if(ok(p.ts))return true;
for(const t of p.tracks||[])for(const c of(t&&t.clips)||[])if(c&&ok(c.ts))return true;
const sg=p.song;if(sg){for(const m of sg.marks||[])if(m&&ok(m.ts))return true;for(const k in sg.own||{})if(sg.own[k]&&ok(sg.own[k].ts))return true;}
return false;
}
function fmtOf(p){
try{
if(!p||typeof p!=='object')return PROJECT_FORMAT;
if((Array.isArray(p.tracks)&&p.tracks.length>8)||(Array.isArray(p.scenes)&&p.scenes.length>8))return 8;
if(t1Fmt(p))return 7;
const v2=a=>!!(a&&a.chor&&a.chor.v===2);
for(const t of p.tracks||[]){if(!t)continue;if(t.chor)return 6;for(const c of t.clips||[])if(c&&v2(c.audio))return 6;}
const sg=p.song;if(sg){for(const v of sg.vox||[])if(v2(v))return 6;for(const k in sg.own||{})if(sg.own[k]&&v2(sg.own[k].audio))return 6;}
for(const k in p.takes||{}){const m=p.takes[k];if(m&&(m.src==='dup'||m.src==='chor'))return 6;}
}catch(e){}
return PROJECT_FORMAT;
}
const FACT=()=>(typeof SQ_FACTORY!=='undefined'?SQ_FACTORY:G.SQ_FACTORY)||null;
const clamp=(x,a,b)=>(x<a?a:x>b?b:x);
const num=(x,d)=>(typeof x==='number'&&isFinite(x)?x:(typeof x==='string'&&x.trim()!==''&&isFinite(+x)?+x:d));
const deep=o=>JSON.parse(JSON.stringify(o));
const now=()=>Date.now();


function uid(prefix){let r='';for(let i=0;i<4;i++)r+=((Math.random()*36)|0).toString(36);return(prefix||'u')+'-'+now().toString(36)+'-'+r;}
function cleanName(s,fallback){
s=String(s==null?'':s).replace(/[\t\n\r]+/g,' ').replace(/[\u0000-\u001f\u007f]/g,'').replace(/\s+/g,' ').trim().slice(0,32);
return s||fallback||'Eigener Sound';
}
function uniqueName(name,taken){
const set=new Set(Array.from(taken||[],n=>n.toLowerCase()));
if(!set.has(name.toLowerCase()))return name;
const base=name.replace(/\s+\d+$/,'');for(let k=2;k<1000;k++){const c=cleanName(base.slice(0,28)+' '+k);if(!set.has(c.toLowerCase()))return c;}
return cleanName(base.slice(0,24)+' '+uid('').slice(-4));
}
function canonical(o){
if(o===null||typeof o!=='object')return typeof o==='number'?(isFinite(o)?String(+o.toPrecision(6)):'null'):JSON.stringify(o);
if(Array.isArray(o))return'['+o.map(canonical).join(',')+']';
return'{'+Object.keys(o).sort().filter(k=>o[k]!==undefined).map(k=>JSON.stringify(k)+':'+canonical(o[k])).join(',')+'}';
}
function fnv(str){let h=0x811c9dc5;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193);}return(h>>>0).toString(16).padStart(8,'0');}

const nvOf=o=>(o&&typeof o.toJSON==='function'&&o._nv)||null;
const soundHash=s=>{s=nvOf(s)||s;return fnv(canonical({e:s.engine,ev:s.ev,p:s.p,m:s.mods||[],fx:s.fx||{},c:s.common||null}));};




const AN={
o1w:[0,4,1],o1oct:[-2,2,1],o1semi:[-12,12,1],o1fine:[-50,50],o1pw:[.03,.97],o1lvl:[0,1],o1uni:[1,7,1],
o2w:[0,4,1],o2oct:[-2,2,1],o2semi:[-12,24,1],o2fine:[-50,50],o2pw:[.03,.97],o2lvl:[0,1],o2uni:[1,7,1],o2sync:[0,1,1],
o3w:[0,4,1],o3oct:[-2,2,1],o3semi:[-12,12,1],o3fine:[-50,50],o3pw:[.03,.97],o3lvl:[0,1],o3uni:[1,7,1],
uniDet:[0,1],uniMix:[0,1],uniWidth:[0,1],subLvl:[0,1],subOct:[1,2,1],subW:[0,1,1],noise:[0,1],analog:[0,1],reset:[0,1,1],
ftype:[0,6,1],cutoff:[20,20000],res:[0,1.15],drive:[0,1],kt:[0,1],fenv:[-1,1],fvel:[0,1],bass:[0,1],
aA:[.001,10],aD:[.005,10],aS:[0,1],aR:[.005,15],aCurve:[0,1],ampVel:[0,1],
fA:[.001,10],fD:[.005,10],fS:[0,1],fR:[.005,15],fCurve:[0,1],
mA:[.001,10],mD:[.005,10],mS:[0,1],mR:[.005,15],mCurve:[0,1],
l1shape:[0,5,1],l1rate:[.01,40],l1sync:[0,64],l1retrig:[0,1,1],l1fade:[0,10],
l2shape:[0,5,1],l2rate:[.01,40],l2sync:[0,64],l2retrig:[0,1,1],l2fade:[0,10],
glide:[0,2],mode:[0,2,1],poly:[1,8,1],spread:[0,1],level:[0,4],mw:[0,1],lq:[0,1,1],
fmAmp:[0,1,1],fmBright:[-24,24],fmAtk:[-30,30],fmDec:[-30,30],fmRel:[-30,30],fmBite:[-20,20],
kfNc:[0,3,1],kfRm:[0,1],kfSh1:[0,1,1],kfSh2:[0,1,1],
};
const AN_DEF={fmAmp:0,fmBright:0,fmAtk:0,fmDec:0,fmRel:0,fmBite:0,kfNc:0,kfRm:0,kfSh1:0,kfSh2:0};

const FM_BASE={ftype:1,cutoff:20000,res:0,drive:0,kt:0,fenv:0,fvel:0,bass:0,lq:0,aA:.002,aD:.05,aS:1,aR:.05,
ampVel:0,fmAmp:0,analog:0,spread:.15,level:1};
const SRC=['lfo1','lfo2','fenv','menv','vel','key','mw','rnd','aenv'];

const DST=['pitch','o2pitch','cutoff','res','drive','pw','o1lvl','o2lvl','o3lvl','noise','amp','pan','unidet','fenv',
'fmbright','op1','op2','op3','op4','op5','op6',
'fx.rev','fx.dly','fx.pan','fx.vol'];
const CHORUS=['off','I','II','I+II','ENS','BREIT'];
const CATS=['bass','lead','poly','flaeche','pluck','sequenz','fm','glocke','wt','drums','eigene','init','effekt'];
const SYNTH_ENGINES=['analog','fm6','wt','fm2','mk','north','bm'],ENGINES=SYNTH_ENGINES.concat(['drum']);
const WT_TABLES=['digital','vocal','glas','orgel'],FM2_RATIOS=[.5,1,1.41,2,3,3.5,4,5,7];
const PUMP_REL=['1/16','1/8','1/4'];
const ANALOG_BASE=()=>(FACT()?FACT().ANALOG_BASE:null);

function normAnalog(p){
const base=ANALOG_BASE()||{},o={};
for(const k in AN){const[a,b,int]=AN[k];let v=num(p&&p[k],base[k]!=null?base[k]:AN_DEF[k]!=null?AN_DEF[k]:a);v=clamp(v,a,b);o[k]=int?Math.round(v):v;}
for(const k of['kfNc','kfRm','kfSh1','kfSh2'])if(!o[k])delete o[k];
for(const k of['strDmp','strHel','strAnr']){const v=p&&p[k]!=null?+p[k]:NaN;if(isFinite(v))o[k]=clamp(v,0,1);else if(o.o1w===4||o.o2w===4||o.o3w===4)o[k]=({strDmp:.4,strHel:.6,strAnr:0})[k];}
if(typeof G.ks4Norm==='function')G.ks4Norm(p,o);
return o;
}

function normWt(w){
w=w&&typeof w==='object'?w:{};
if(typeof spk7NormWt==='function'&&w.h)return spk7NormWt(w,normWt(Object.assign({},w,{h:null})));
return{table:WT_TABLES.includes(w.table)?w.table:'digital',pos:clamp(num(w.pos,.3),0,1),scan:clamp(num(w.scan,.3),-1,1),scanTime:clamp(num(w.scanTime,.8),.05,4)};
}
function normFm2(f){
f=f&&typeof f==='object'?f:{};
const r=num(f.ratio,2);let ratio=2;for(const x of FM2_RATIOS)if(Math.abs(x-r)<Math.abs(ratio-r))ratio=x;
return{ratio,index:clamp(num(f.index,3),0,10),modDecay:clamp(num(f.modDecay,.3),.01,4),modSus:clamp(num(f.modSus,.2),0,1)};
}
function normOp(op){
op=op||{};const arr=(x,d)=>[0,1,2,3].map(i=>Math.round(clamp(num(x&&x[i],d[i]),0,99)));
const o={on:op.on===0?0:1,fixed:op.fixed?1:0,coarse:Math.round(clamp(num(op.coarse,1),0,31)),fine:Math.round(clamp(num(op.fine,0),0,99)),
det:Math.round(clamp(num(op.det,0),-7,7)),ol:Math.round(clamp(num(op.ol,0),0,99)),r:arr(op.r,[99,99,99,99]),l:arr(op.l,[99,99,99,0]),
vs:Math.round(clamp(num(op.vs,0),0,7)),rs:Math.round(clamp(num(op.rs,0),0,7))};
if(op.ks&&typeof op.ks==='object')o.ks={bp:Math.round(clamp(num(op.ks.bp,39),0,99)),ld:Math.round(clamp(num(op.ks.ld,0),0,99)),rd:Math.round(clamp(num(op.ks.rd,0),0,99)),
lc:Math.round(clamp(num(op.ks.lc,0),0,3)),rc:Math.round(clamp(num(op.ks.rc,0),0,3))};
return o;
}

function normPeg(g){
if(!g||typeof g!=='object'||!Array.isArray(g.l))return null;
const arr=(x,d)=>[0,1,2,3].map(i=>Math.round(clamp(num(x&&x[i],d),0,99)));
const o={r:arr(g.r,99),l:arr(g.l,50)};
return o.l.every(x=>x===50)?null:o;
}
function normFm6(p){
p=p||{};const ops=Array.isArray(p.ops)?p.ops:[];
const o={alg:Math.round(clamp(num(p.alg,1),1,32)),fb:Math.round(clamp(num(p.fb,0),0,7)),trans:Math.round(clamp(num(p.trans,0),-24,24)),
ops:[0,1,2,3,4,5].map(i=>normOp(ops[i]||{ol:0}))};
const g=normPeg(p.peg);if(g)o.peg=g;


if(Array.isArray(p.ams)&&p.ams.some(x=>num(x,0)>0))o.ams=[0,1,2,3,4,5].map(i=>Math.round(clamp(num(p.ams[i],0),0,3)));
const pms=Math.round(clamp(num(p.pms,0),0,7));if(pms)o.pms=pms;

if(o.pms&&p.pmd!=null&&isFinite(+p.pmd)&&Math.round(+p.pmd)<99)o.pmd=Math.round(clamp(+p.pmd,0,99));
if(o.ams&&p.amd!=null&&isFinite(+p.amd)&&Math.round(+p.amd)<99)o.amd=Math.round(clamp(+p.amd,0,99));
if(p.osync===0)o.osync=0;
if(p.approx===true)o.approx=true;
if(o.approx&&Array.isArray(p.perm)&&p.perm.length===6&&[...p.perm].sort().join('')==='012345')o.perm=p.perm.map(x=>+x);
return o;
}

const FM_CARS=['13','13','14','14','135','135','13','13','13','14','14','13','13','13','13','1','1','1','145','124','1245','1345',
'1245','12345','12345','124','124','136','1235','1236','12345','123456'];



function migrateBite(flat,fm){
if(!fm||!Array.isArray(fm.ops)||(flat&&'fmBite'in flat))return;
const d=Math.round(num(flat&&flat.fmDec,0));if(!d)return;
const cars=FM_CARS[Math.round(clamp(num(fm.alg,1),1,32))-1];
fm.ops.forEach((op,k)=>{if(cars.includes(String(k+1))||!op||!Array.isArray(op.r))return;
op.r=op.r.slice();op.r[1]=clamp(Math.round(num(op.r[1],99))-d,0,99);op.r[2]=clamp(Math.round(num(op.r[2],99))-d,0,99);});
}


function normSynthP(p,engine){
p=p&&typeof p==='object'?p:{};
const flat=engine==='fm6'&&Array.isArray(p.ops)&&!p.fm6?{}:p;

const bare=engine==='fm6'&&!('cutoff'in flat)&&!('o1w'in flat)&&!('level'in flat);
const o=normAnalog(bare?Object.assign({},FM_BASE,flat):flat);

for(const n of[1,2]){const f=p['l'+n+'f']&&G.FORM?G.FORM.norm(p['l'+n+'f']):null;if(f)o['l'+n+'f']=f;
if(o['l'+n+'shape']===5){if(!f)o['l'+n+'shape']=1;else if(!(o['l'+n+'sync']>0))o['l'+n+'sync']=4;}}
if(p.wt||engine==='wt')o.wt=normWt(p.wt);
if(p.fm2||engine==='fm2')o.fm2=normFm2(p.fm2);
if(p.fm6||engine==='fm6'){o.fm6=normFm6(p.fm6||(Array.isArray(p.ops)?p:null));migrateBite(flat,o.fm6);}

if(p.fmx&&typeof p.fmx==='object'&&G.FMX){const x=G.FMX.norm(p.fmx);if(x)o.fmx=x;}

if((p.mk&&typeof p.mk==='object')||engine==='mk')o.mk=G.SQMK.normMk(p.mk);

if((p.nk&&typeof p.nk==='object')||engine==='north'){const N=G.PERCN?G.PERCN(p.nk):(p.nk&&typeof p.nk==='object'?JSON.parse(JSON.stringify(p.nk)):null);if(N)o.nk=N;}
if((p.bm&&typeof p.bm==='object')||engine==='bm')o.bm=G.SQBM.normBm(p.bm);
return o;
}
function normDrum(p){
p=p||{};const slots={};
for(const id in(p.slots||{})){if(!/^[a-zA-Z0-9]{1,12}$/.test(id))continue;const s=p.slots[id],o={};
for(const k in s){if(!/^[a-zA-Z0-9]{1,12}$/.test(k))continue;const v=s[k];
if(typeof v==='number'&&isFinite(v))o[k]=clamp(v,-1e5,1e5);else if(typeof v==='string'&&v.length<=16)o[k]=v;}
slots[id]=o;}
const out={base:typeof p.base==='string'?p.base.slice(0,24):null,slots};

const k=p.kit&&typeof p.kit==='object'?p.kit:null;

if(k)out.kit={gate:clamp(num(k.gate,.34),.15,.6),gateLvl:clamp(num(k.gateLvl,4),0,8),room:clamp(num(k.room,1.4),0,4),accent:clamp(num(k.accent,.5),0,1),padVel:k.padVel==='fix'?'fix':'pos'};
if(G.MDN)G.MDN.norm(p,out);
return out;
}

function normFx(fx){
fx=fx||{};const ch=fx.chorus||{};
return{drive:clamp(num(fx.drive,0),0,1),chorus:{mode:CHORUS.includes(ch.mode)?ch.mode:'off',mix:clamp(num(ch.mix,1),0,1),rate:clamp(num(ch.rate,1),.25,4),depth:clamp(num(ch.depth,1),0,2)},
rev:clamp(num(fx.rev,.15),0,1),dly:clamp(num(fx.dly,0),0,1),pump:clamp(num(fx.pump,0),0,1),pumpRel:PUMP_REL.includes(fx.pumpRel)?fx.pumpRel:'1/8',
vol:clamp(num(fx.vol,.8),0,1),pan:clamp(num(fx.pan,0),-1,1)};
}

function kf1Fx(f,fx){
fx=fx||{};const b=Math.round(clamp(num(fx.kfBits,16),2,16)),r=clamp(num(fx.kfRate,1),1/32,1);
if(b<16||r<.999){f.kfBits=b;f.kfRate=r;f.kfMix=clamp(num(fx.kfMix,1),0,1);}
return f;
}

function normMods(m){
const out=[];
for(const r of Array.isArray(m)?m:[]){if(!r||!SRC.includes(r.src)||!DST.includes(r.dst)||(r.dst.startsWith('fx.')&&r.src!=='lfo1'&&r.src!=='lfo2'))continue;const amt=clamp(num(r.amt,0),-1,1);if(amt!==0)out.push({src:r.src,dst:r.dst,amt});}
return out.slice(0,8);
}
function normCommon(c){
c=c||{};const l=c.lfo||{};
return{gain:clamp(num(c.gain,0),-40,12),glide:clamp(num(c.glide,0),0,2),mode:Math.round(clamp(num(c.mode,0),0,2)),poly:Math.round(clamp(num(c.poly,8),1,8)),
lfo:{wave:['sine','tri','square','saw'].includes(l.wave)?l.wave:'sine',rate:clamp(num(l.rate,5.5),.05,20),delay:clamp(num(l.delay,0),0,5),
pitch:clamp(num(l.pitch,0),0,2),amp:clamp(num(l.amp,0),0,1)}};
}
function normBus(b){
if(!b||typeof b!=='object')return null;
const o={};
for(const blk of['hall','echo']){const x=b[blk];if(!x||typeof x!=='object')continue;const y={};
for(const k in x){const v=x[k];if(!/^[a-zA-Z]{1,12}$/.test(k))continue;if(typeof v==='number'&&isFinite(v))y[k]=v;else if(typeof v==='string'&&v.length<=8)y[k]=v;else if(typeof v==='boolean')y[k]=v;}
if(Object.keys(y).length)o[blk]=y;}
return Object.keys(o).length?o:null;
}


const NV_NAME='Klang aus neuerer Version';
const isForeign=o=>!!o&&typeof o==='object'&&(!!nvOf(o)||(typeof o.engine==='string'&&!ENGINES.includes(o.engine)&&/^[a-z][a-z0-9_-]{0,23}$/.test(o.engine)));
function opaqueSound(o){
let s;try{const j=JSON.stringify(o);if(j.length>262144)return null;s=JSON.parse(j);}catch(e){return null;}
delete s._nv;delete s.toJSON;
if(s.id!=null&&!(typeof s.id==='string'&&/^[fu]-[a-z0-9-]{1,40}$/.test(s.id)))s.id=null;
const n=cleanName(s.name);if(s.name!==n)s.name=n;
return s;
}
const verCode=v=>{const m=/^(\d+)\.(\d+)\.(\d+)/.exec(String(v||''));return m?m[1]*1e6+m[2]*1e3+ +m[3]:0;};

const kvFile=v=>({app:APP,kind:'project',format:Math.max(+v.project.format||0,fmtOf(v.project)),saved:new Date(v.mt||0).toISOString(),appVersion:'',project:v.project});
function normalizeSound(o){
o=nvOf(o)||o;
if(!o||typeof o!=='object')return null;
if(isForeign(o))return opaqueSound(o);
const engine=ENGINES.includes(o.engine)?o.engine:null;if(!engine)return null;
const synth=engine!=='drum';
const s={$:'snd',v:1,id:typeof o.id==='string'&&/^[fu]-[a-z0-9-]{1,40}$/.test(o.id)?o.id:null,name:cleanName(o.name),
cat:CATS.includes(o.cat)?o.cat:'eigene',engine,ev:synth?2:Math.round(clamp(num(o.ev,1),1,99)),
p:synth?normSynthP(o.p,engine):normDrum(o.p),
mods:synth?normMods(o.mods):[],fx:kf1Fx(normFx(o.fx),o.fx),
origin:typeof o.origin==='string'?o.origin.slice(0,48):null,ct:num(o.ct,now()),mt:num(o.mt,now())};

if(engine==='fm6'&&o.common&&typeof o.common==='object')fm6Common(s,normCommon(o.common));
const bus=normBus(o.bus);if(bus)s.bus=bus;
if(typeof o.tip==='string')s.tip=o.tip.slice(0,400);
if(engine==='mk'){const b=Math.round(num(o.bank,0)),sl=Math.round(num(o.slot,0));if(b>=1&&b<=8&&sl>=1&&sl<=16){s.bank=b;s.slot=sl;}}
if(o.nst&&typeof G.nst1Norm==='function')G.nst1Norm(o,s);
return engine==='fm2'?migrateFm2(s):s;
}


function fm6Common(s,c){
const p=s.p,L=c.lfo,sh={sine:0,tri:1,square:3,saw:2}[L.wave];
p.level=clamp(Math.pow(10,c.gain/20),0,4);p.glide=c.glide;p.mode=c.mode;p.poly=c.poly;
p.l1shape=sh!=null?sh:0;p.l1rate=clamp(L.rate,.01,40);p.l1fade=clamp(L.delay,0,10);p.l1sync=0;
const mods=s.mods.filter(m=>!(m.src==='lfo1'&&(m.dst==='pitch'||m.dst==='amp')));
if(L.pitch>0)mods.push({src:'lfo1',dst:'pitch',amt:clamp(L.pitch/24,-1,1)});
if(L.amp>0)mods.push({src:'lfo1',dst:'amp',amt:clamp(L.amp,-1,1)});
s.mods=mods.slice(0,8);
}





const FM2_LEVEL=.48;
function migrateFm2(s){
if(!s||s.engine!=='fm2')return s;
const H=G.FMH;if(!H)return s;
const p=s.p,f2=normFm2(p.fm2);
p.fm6=normFm6(H.fromV1(f2));delete p.fm2;
p.fmAmp=1;p.level=clamp(FM2_LEVEL*(num(p.level,.5)/.5),0,4);
s.engine='fm6';
return s;
}

function soundFromFactory(f){
const F=FACT();if(!f)return null;
let p;
if(f.engine==='analog'||f.engine==='wt'||f.engine==='fm2')p=F?F.materialize(Object.assign({},f,{engine:'analog'})):deep(f.p);
else if(f.engine==='drum'){
const K=(G.DrumKits&&G.DrumKits.KITS)||{};
p={base:f.base||null,slots:deep(f.base?(K[f.base]||{}):(f.p||{}))};
if(f.md&&typeof f.md==='object')p.md=deep(f.md);
}else p=deep(f.p);
return normalizeSound({engine:f.engine,ev:f.ev,id:null,name:f.name,cat:f.cat,p,mods:f.mods,fx:f.fx,common:f.common,bus:f.bus,origin:f.id,tip:f.tip,ct:now(),mt:now()});
}





const SYNC_BEATS={off:0,'1/1':4,'1/2':2,'1/4':1,'1/8':.5,'1/16':.25};
function migratePatchV2(pt,presetName,trackPoly){
pt=pt||{};const va=pt.va||{},f=pt.filter||{},fe=pt.fenv||{},ae=pt.aenv||{},l=pt.lfo||{},fx=pt.fx||{};
const W={saw:0,square:1,triangle:2,sine:3},FT={lp24:0,lp12:1,hp:5,bp:3},LS_={sine:0,triangle:1,sawtooth:2,square:3};
const engine=pt.engine==='wt'?'wt':pt.engine==='fm'?'fm2':'analog';
const poly=clamp(Math.round(num(trackPoly!=null?trackPoly:pt.poly,6)),1,8);
const mix2=num(va.mix2,.5),p={
o1w:W[va.wave1]!=null?W[va.wave1]:0,o2w:W[va.wave2]!=null?W[va.wave2]:1,o2oct:num(va.oct2,0),o2fine:num(va.det2,7),o1lvl:1-.5*mix2,o2lvl:mix2,
subLvl:Math.min(1,num(va.sub,0)*1.4),noise:clamp(num(va.noise,0)*1.5,0,1),glide:num(pt.glide,0),
ftype:FT[f.type]!=null?FT[f.type]:0,cutoff:num(f.cutoff,1200),res:num(f.res,.2)*.95,fenv:num(f.env,.35),kt:num(f.kt,.4),
fA:num(fe.a,.005),fD:num(fe.d,.3),fS:num(fe.s,.3),fR:num(fe.r,.3),aA:num(ae.a,.005),aD:num(ae.d,.3),aS:num(ae.s,.8),aR:num(ae.r,.25),
l1shape:LS_[l.shape]!=null?LS_[l.shape]:0,l1rate:num(l.rate,4),l1sync:SYNC_BEATS[l.sync]||0,
poly,mode:poly===1?1:0,drive:0,level:.5,
wt:pt.wt,fm2:pt.fm};
const d=clamp(num(l.depth,0),0,1),mods=[];
if(d>0){
if(l.target==='pitch')mods.push({src:'lfo1',dst:'pitch',amt:12*d*d/24});
else if(l.target==='amp')mods.push({src:'lfo1',dst:'amp',amt:-d/2});
else mods.push({src:'lfo1',dst:'cutoff',amt:48*d/120});
}
return normalizeSound({engine,name:presetName&&presetName!=='Eigene'?presetName+' (v2)':'Sound (v2)',cat:engine==='wt'?'wt':engine==='fm2'?'fm':'eigene',
p:Object.assign({},ANALOG_BASE()||{},p),mods,fx:{drive:fx.drive,rev:fx.reverb,dly:fx.delay,vol:fx.vol,pan:fx.pan},origin:null});
}




function migrateDrumsV2(t,ref){
const kitMap={'808':'808','909':'909','Lo-Fi':'Rom Pop','Industrial':'FM Labor'},base=kitMap[t&&t.kit]||'Rom Pop';
const K=(G.DrumKits&&G.DrumKits.KITS&&G.DrumKits.KITS[base])||{},slots=deep(K),v=(t&&t.voices)||{};
const D=(G.DrumSynth&&G.DrumSynth.DEFAULTS)||{lvl:.85};
const changed=(id,k,x)=>!ref||!ref[id]||!isFinite(ref[id][k])||Math.abs(x-ref[id][k])>1e-6*Math.max(1,Math.abs(x));
for(const id of['kick','snare','clap','hatC','hatO','tomL','tomH','perc']){const x=v[id]||{},o={};
if(isFinite(x.level)&&changed(id,'level',x.level))o.lvl=ref?clamp(num(slots[id]&&slots[id].lvl,D.lvl)*x.level/.85,0,1.2):clamp(x.level,0,1);
if(isFinite(x.tune)&&/kick|snare|tom|perc/.test(id)&&changed(id,'tune',x.tune))o.frq=x.tune;
if(isFinite(x.decay)&&changed(id,'decay',x.decay))o[/hat/.test(id)?'mDec':/clap/.test(id)?'nDec':'tDec']=x.decay;
if(Object.keys(o).length)slots[id]=Object.assign(slots[id]||{},o);}
const fx=(t&&t.fx)||{};
return{sound:normalizeSound({engine:'drum',name:base,cat:'drums',p:{base,slots},fx:{drive:fx.drive,rev:fx.reverb,dly:fx.delay,vol:fx.vol,pan:fx.pan},origin:'f-kit-'+base.toLowerCase().replace(/\s+/g,'-')}),
warning:t&&typeof t.kit==='string'&&t.kit!==base?'Drum-Kit „'+t.kit+'“ wurde als „'+base+'“ übernommen':null};
}





const NOTE_EXTRA=['o','a','p','r','m','lk','off','rt','tp','pb','cd','fc'];
function packNote(n){
const a=[n.t,n.d,n.n|0,n.v];let x=null;
for(const k of NOTE_EXTRA)if(n[k]!=null){(x||(x={}))[k]=typeof n[k]==='number'?n[k]:JSON.parse(JSON.stringify(n[k]));}
if(x)a.push(x);return a;
}






const NZ=1e4,NZV=1e3;
const zInt=(x,f)=>{const i=Math.round(x*f);return i/f===x?i:x;};
function packNotesZ(notes){
let T=0;const out=new Array(notes.length);
for(let i=0;i<notes.length;i++){
const n=notes[i];
if(typeof n.t!=='number'||typeof n.d!=='number'||typeof n.v!=='number'||!isFinite(n.t)||!isFinite(n.d)||!isFinite(n.v)||Math.abs(n.t)>1e5)return null;
const ti=zInt(n.t,NZ),a=[Number.isInteger(ti)?ti-T:ti,zInt(n.d,NZ),n.n|0,zInt(n.v,NZV)];
T=Number.isInteger(ti)?ti:Math.round(n.t*NZ);
let x=null;
for(const k of NOTE_EXTRA)if(n[k]!=null){(x||(x={}))[k]=typeof n[k]==='number'?n[k]:JSON.parse(JSON.stringify(n[k]));}
if(x){
const ks=Object.keys(x);
if(ks.length===1&&ks[0]==='o'&&typeof x.o==='number'&&isFinite(x.o)){const oi=zInt(x.o,NZ);a.push(Number.isInteger(oi)?oi-T:oi);}
else a.push(x);
}
out[i]=a;
}

const back=unpackNotesZ(out);
if(back.length!==notes.length)return null;
for(let i=0;i<notes.length;i++){
const n=notes[i],b=back[i];
if(b.t!==n.t||b.d!==n.d||b.n!==(n.n|0)||b.v!==n.v)return null;
for(const k of NOTE_EXTRA)if((n[k]!=null)!==(b[k]!=null)||(n[k]!=null&&typeof n[k]==='number'&&b[k]!==n[k]))return null;
}
return out;
}
function unpackNotesZ(arr){
let T=0;
return arr.map(e=>{
if(!Array.isArray(e))return e;
let t;
if(Number.isInteger(e[0])){T+=e[0];t=T/NZ;}else{t=e[0];T=Math.round(t*NZ);}
const o={t,d:Number.isInteger(e[1])?e[1]/NZ:e[1],n:e[2],v:Number.isInteger(e[3])?e[3]/NZV:e[3]},x=e[4];
if(typeof x==='number')o.o=Number.isInteger(x)?(T+x)/NZ:x;
else if(x&&typeof x==='object')for(const k of NOTE_EXTRA)if(x[k]!=null)o[k]=x[k];
return o;
});
}



const CZ={bd:4096,mw:1024,at:1024};
function packCv(cv){
const o={};
for(const k of['bd','mw','at']){
const a=cv[k];if(!a)continue;if(!Array.isArray(a))return null;
const r=[];let T=0,V=0;
for(const p of a){
if(!Array.isArray(p)||typeof p[0]!=='number'||typeof p[1]!=='number')return null;
const t=Math.round(p[0]*1e4),v=Math.round(p[1]*CZ[k]);
if(t/1e4!==p[0]||v/CZ[k]!==p[1])return null;
r.push(t-T,v-V);T=t;V=v;
}
o[k]=r;
}
for(const k of Object.keys(cv))if(!(k in CZ))return null;
return o;
}
function unpackCv(z){
const o={};
for(const k of['bd','mw','at']){
const r=z&&z[k];if(!Array.isArray(r))continue;
const a=[];let T=0,V=0;
for(let j=0;j+1<r.length;j+=2){T+=r[j];V+=r[j+1];a.push([T/1e4,V/CZ[k]]);}
o[k]=a;
}
return o;
}
function packClipNotes(clip){
if(!clip||!Array.isArray(clip.notes))return clip;const c=Object.assign({},clip);
if(c.cv){const v=c.cv;delete c.cv;const z=packCv(v);if(z&&JSON.stringify(unpackCv(z))===JSON.stringify(v)){c.cv=z;c.cz=1;}else c.cv=v;}
const z=clip.notes.some(n=>n&&n.o!=null)?packNotesZ(clip.notes):null;
if(z){c.notes=z;c.nz=1;}else c.notes=clip.notes.map(packNote);
return c;
}
function unpackClipNotes(clip){
if(!clip||!Array.isArray(clip.notes))return clip;const c=Object.assign({},clip);
const z=c.nz===1;delete c.nz;
if(c.cz===1){delete c.cz;if(c.cv&&typeof c.cv==='object')c.cv=unpackCv(c.cv);}
c.notes=(z?unpackNotesZ(clip.notes):clip.notes.map(n=>{
if(!Array.isArray(n))return n;
const o={t:n[0],d:n[1],n:n[2],v:n[3]},x=n[4];
if(x&&typeof x==='object')for(const k of NOTE_EXTRA)if(x[k]!=null)o[k]=x[k];
return o;
})).filter(n=>n&&[n.t,n.d,n.n,n.v].every(Number.isFinite));
return c;
}
const mapClips=(p,fn)=>{for(const t of(p&&p.tracks)||[])if(t&&Array.isArray(t.clips))t.clips=t.clips.map(c=>(c?fn(c):c));return p;};
const RUNTIME_KEYS=new Set(['born','bornRun','playing','_dirty','_audio']);
const stripRuntime=(k,v)=>(RUNTIME_KEYS.has(k)?undefined:self.KS_L&&(k==='sound'||k==='')?self.ksSub('sound',v):v);


function buildProjectFile(project,library,appVersion){
const proj=mapClips(JSON.parse(JSON.stringify(project,stripRuntime)),packClipNotes);
const body=JSON.stringify(proj);
const o={app:APP,kind:'project',format:fmtOf(proj),saved:new Date().toISOString(),appVersion:appVersion||'3.0.0',sum:fnv(body),project:proj};
if(Array.isArray(library))o.sounds=library.map(normalizeSound).filter(Boolean).map(packSound);
return o;
}



function packSound(s){
try{
if(!s||!s.p||typeof s.p!=='object')return s;
const synth=s.engine!=='drum',keep=synth?{cutoff:s.p.cutoff,o1w:s.p.o1w,level:s.p.level}:null;
const d=normalizeSound({engine:s.engine,p:synth?keep:s.p});if(!d)return s;
const same=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
const o=Object.assign({},s);
if(synth){const p={};for(const k in s.p)if(k in keep||!same(s.p[k],d.p[k]))p[k]=s.p[k];o.p=p;}
const fx={};for(const k in s.fx||{})if(!same(s.fx[k],d.fx[k]))fx[k]=s.fx[k];o.fx=fx;
const back=normalizeSound(o);
return back&&JSON.stringify(back)===JSON.stringify(s)?o:s;
}catch(e){return s;}
}
const serializeProjectFile=(project,library,appVersion)=>JSON.stringify(buildProjectFile(project,library,appVersion));
function buildSoundsFile(sounds){const L=(sounds||[]).map(normalizeSound).filter(Boolean),m2=L.some(s=>s.engine==='mk'&&s.p&&typeof SQMK!=='undefined'&&SQMK.uses2(s.p.mk));
return{app:APP,kind:'sounds',format:m2?SOUNDS_FORMAT_MK2:SOUNDS_FORMAT,saved:new Date().toISOString(),sounds:L};}





function migrateProject2to3(p,warnings,opts){
opts=opts||{};warnings=warnings||[];
p=deep(p||{});p.format=3;
const st=p.settings&&typeof p.settings==='object'?p.settings:(p.settings={});
const pk=p.key&&typeof p.key==='object'?p.key:{root:0,scale:'ionian'};
for(const t of Array.isArray(p.tracks)?p.tracks:[]){
if(!t||typeof t!=='object')continue;
if(t.kind==='drum'){
if(opts.drums&&!t.sound){const r=migrateDrumsV2(t);t.sound=r.sound;if(r.warning)warnings.push(r.warning);delete t.kit;delete t.voices;delete t.fx;}
}else if(!t.sound||typeof t.sound!=='object'){
if(t.patch&&typeof t.patch==='object'){t.sound=migratePatchV2(t.patch,t.preset,t.poly);delete t.patch;delete t.preset;delete t.poly;delete t.fx;}
}
for(const c of Array.isArray(t.clips)?t.clips:[])if(c&&typeof c==='object'&&c.key&&typeof c.key==='object'&&!c.key.src)
c.key.src=c.key.root===pk.root&&c.key.scale===pk.scale?'auto':'user';
}
const fxb=p.fxBus&&typeof p.fxBus==='object'?p.fxBus:(p.fxBus={});
fxb.echo=Object.assign({},fxb.echo);fxb.master=Object.assign({},fxb.master);
if(typeof st.delayDiv==='string'&&fxb.echo.divL==null)fxb.echo.divL=st.delayDiv;
if(typeof st.masterVol==='number'&&fxb.master.vol==null)fxb.master.vol=st.masterVol;
delete st.delayDiv;delete st.masterVol;
if(typeof st.countIn==='boolean')st.countIn=st.countIn?1:0;
if(p.song===undefined)p.song=null;
return p;
}


function parseFile(input,legacy){
const warnings=[];
let o=input;
try{if(typeof input==='string')o=JSON.parse(input.replace(/^﻿/,''));}catch(e){return{ok:false,error:'Datei nicht lesbar (kein JSON)',warnings};}
if(!o||typeof o!=='object')return{ok:false,error:'Datei nicht lesbar',warnings};
const L=legacy||{},norm=L.normalizeProject||(x=>x);
try{
if(o.app===APP&&o.kind==='sounds'){
if(num(o.format,1)>SOUNDS_FORMAT_READ)warnings.push('Datei aus einer neueren Version – nicht alles wird übernommen');
const sounds=(Array.isArray(o.sounds)?o.sounds:[]).map(normalizeSound).filter(Boolean);
return sounds.length?{ok:true,kind:'sounds',sounds,warnings}:{ok:false,error:'Keine Sounds in der Datei',warnings};
}
if(o.app===APP&&o.project&&typeof o.project==='object'&&(!o.kind||o.kind==='project')){
const f=num(o.format,PROJECT_FORMAT);
if(f>PROJECT_FORMAT_READ)warnings.push('Projekt aus einer neueren Version – bitte App aktualisieren. Unbekanntes wird ignoriert.');
if(o.sum&&fnv(JSON.stringify(o.project))!==o.sum)warnings.push('Prüfsumme passt nicht – Datei wurde verändert oder ist unvollständig');
let p=mapClips(deep(o.project),unpackClipNotes);
if(p.v===1&&L.migrateV1)p=L.migrateV1(p);
else if(f<3)p=migrateProject2to3(p,warnings);
if(f>PROJECT_FORMAT_READ&&!(p.format>f))p.format=f;
Object.defineProperty(p,'_newer',{value:Object.defineProperty({f:0,w:verCode(o.appVersion)},'fo',{value:o}),configurable:true});
return{ok:true,kind:'project',project:norm(p),sounds:(Array.isArray(o.sounds)?o.sounds:[]).map(normalizeSound).filter(Boolean),warnings};
}

if(o.$==='snd'||(o.engine&&o.p&&!Array.isArray(o.tracks))){const s=normalizeSound(o);return s?{ok:true,kind:'sounds',sounds:[s],warnings}:{ok:false,error:'Sound nicht lesbar',warnings};}

const raw=o.app==='DIRIGENT'&&o.project&&typeof o.project==='object'?o.project:o;
if(raw.v===1||(Array.isArray(raw.tracks)&&raw.tracks.some(t=>t&&t.type))){
if(!L.migrateV1)return{ok:false,error:'Version-1-Datei: Migration nicht verfügbar',warnings};
warnings.push('Projekt aus Version 1 übernommen');
return{ok:true,kind:'project',project:norm(migrateProject2to3(L.migrateV1(raw),warnings)),sounds:[],warnings};
}
if(raw.format===2||Array.isArray(raw.tracks)){
if(o.app==='DIRIGENT'||raw.tracks&&raw.tracks.some(t=>t&&(t.patch||t.voices)))warnings.push('Projekt aus DIRIGENT übernommen – Sounds wurden auf die neuen Synths übertragen');
return{ok:true,kind:'project',project:norm(migrateProject2to3(mapClips(deep(raw),unpackClipNotes),warnings)),sounds:[],warnings};
}
return{ok:false,error:'Unbekanntes Dateiformat',warnings};
}catch(e){return{ok:false,error:'Datei nicht lesbar ('+(e&&e.message||e)+')',warnings};}
}


function KV(){
const mem=new Map();let db=null,mode='memory',ready;
const lsOk=(()=>{try{const k=LS+'t';G.localStorage.setItem(k,'1');G.localStorage.removeItem(k);return true;}catch(e){return false;}})();
if(lsOk)mode='localStorage';
ready=new Promise(res=>{
try{
if(!G.indexedDB)return res(mode);

const rq=G.indexedDB.open('synquenzer',2);
rq.onupgradeneeded=()=>{const d=rq.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('audio'))d.createObjectStore('audio');};
rq.onsuccess=()=>{db=rq.result;db.onversionchange=()=>{try{db.close();}catch(e){}db=null;};mode='indexedDB';res(mode);};
rq.onerror=rq.onblocked=()=>res(mode);
setTimeout(()=>res(mode),1500);
}catch(e){res(mode);}
});
const tx=(m,fn)=>new Promise((res,rej)=>{try{const t=db.transaction('kv',m),st=t.objectStore('kv'),r=fn(st);t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>rej(t.error||new Error('idb'));}catch(e){rej(e);}});
const amem=new Map(),atx=(m,fn)=>new Promise((res,rej)=>{try{const t=db.transaction('audio',m),st=t.objectStore('audio'),r=fn(st);t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>rej(t.error||new Error('idb'));}catch(e){rej(e);}});
const lsGet=k=>{if(!lsOk)return undefined;try{const v=G.localStorage.getItem(LS+k);return v==null?undefined:JSON.parse(v);}catch(e){return undefined;}};
const lsKeys=()=>{const ks=[];if(lsOk){try{for(let i=0;i<G.localStorage.length;i++){const k=G.localStorage.key(i);if(k&&k.startsWith(LS))ks.push(k.slice(LS.length));}}catch(e){}}return ks;};
const api={
get mode(){return mode;},ready,
async get(k){return(await api.getFrom(k)).v;},



async getFrom(k){await ready;
if(db){
let a,aOk=false;try{a=await tx('readonly',s=>s.get(k));aOk=true;}catch(e){}
const b=lsGet(k);
if(b!==undefined&&(!aOk||a===undefined||!(a&&b&&isFinite(a.mt)&&isFinite(b.mt)&&+a.mt>=+b.mt)))return{v:b,from:'localStorage'};
if(aOk)return{v:a,from:'indexedDB'};
return{v:mem.get(k),from:'memory'};
}
if(lsOk){const v=lsGet(k);if(v!==undefined)return{v,from:'localStorage'};}
return{v:mem.get(k),from:'memory'};},

async set(k,v){await ready;if(db){try{await tx('readwrite',s=>s.put(v,k));if(lsOk){try{G.localStorage.removeItem(LS+k);}catch(e){}}return'indexedDB';}catch(e){if(!lsOk)throw e;}}
if(lsOk){G.localStorage.setItem(LS+k,JSON.stringify(v));return'localStorage';}
mem.set(k,v);return'memory';},
async del(k){await ready;if(db){try{await tx('readwrite',s=>s.delete(k));}catch(e){}}if(lsOk){try{G.localStorage.removeItem(LS+k);}catch(e){}}mem.delete(k);},
async keys(prefix){await ready;let ks=[];
if(db){try{ks=await tx('readonly',s=>s.getAllKeys());}catch(e){ks=[];}ks=Array.from(new Set(ks.map(String).concat(lsKeys())));}
else if(lsOk)ks=lsKeys();
else ks=Array.from(mem.keys());
return ks.filter(k=>String(k).startsWith(prefix||''));},

setSync(k,v){if(!lsOk)return false;try{G.localStorage.setItem(LS+k,typeof v==='string'?v:JSON.stringify(v));return true;}catch(e){return false;}},
getSync(k){if(!lsOk)return null;try{return G.localStorage.getItem(LS+k);}catch(e){return null;}},
delSync(k){if(lsOk)try{G.localStorage.removeItem(LS+k);}catch(e){}},

get audioMode(){return db&&db.objectStoreNames.contains('audio')?'indexedDB':'memory';},
async aput(k,buf){await ready;if(api.audioMode==='indexedDB'){await atx('readwrite',s=>s.put(buf,k));return'indexedDB';}amem.set(k,buf);return'memory';},
async aget(k){await ready;if(api.audioMode==='indexedDB'){const v=await atx('readonly',s=>s.get(k));if(v!==undefined)return v;}return amem.get(k);},
async adel(k){await ready;if(api.audioMode==='indexedDB'){try{await atx('readwrite',s=>s.delete(k));}catch(e){}}amem.delete(k);},
async akeys(){await ready;let ks=[];if(api.audioMode==='indexedDB'){try{ks=(await atx('readonly',s=>s.getAllKeys())).map(String);}catch(e){ks=[];}}return Array.from(new Set(ks.concat(Array.from(amem.keys()))));},
};
return api;
}



function Library(kv,reserved){
let list=[],loaded=false;
const persist=()=>kv.set('lib',list);
const taken=()=>{let r=[];try{r=reserved?Array.from(reserved()||[]):[];}catch(e){}return L.names().concat(r);};
const L={
async load(){const v=await kv.get('lib');list=(Array.isArray(v)?v:[]).map(normalizeSound).filter(s=>s&&s.id);loaded=true;return list;},
all:()=>list.slice(),get:id=>list.find(s=>s.id===id)||null,names:()=>list.map(s=>s.name),
byCat:cat=>list.filter(s=>cat==='eigene'||s.cat===cat),

async save(sound,opts){
opts=opts||{};const s=normalizeSound(sound);if(!s)throw new Error('sound');
const over=opts.mode==='overwrite'&&s.origin&&s.origin.startsWith('u-')&&L.get(s.origin);
if(over){const i=list.findIndex(x=>x.id===s.origin);s.id=s.origin;s.name=cleanName(opts.name||list[i].name);s.ct=list[i].ct;s.mt=now();s.origin=list[i].origin;
if(s.bank==null&&list[i].bank){s.bank=list[i].bank;s.slot=list[i].slot;}
list[i]=s;}
else{s.id=uid('u');s.origin=sound.origin||null;s.name=uniqueName(cleanName(opts.name||s.name),taken());s.ct=s.mt=now();if(opts.cat)s.cat=opts.cat;list.push(s);}
await persist();return deep(s);
},
async rename(id,name){const s=L.get(id);if(!s)return null;s.name=uniqueName(cleanName(name,s.name),taken().filter(n=>n!==s.name));s.mt=now();await persist();return deep(s);},
async remove(id){const i=list.findIndex(s=>s.id===id);if(i<0)return null;const[s]=list.splice(i,1);await persist();return s;},
async restore(s){if(!s||L.get(s.id))return false;const n=normalizeSound(s);if(n&&n.bank&&list.some(x=>x.bank===n.bank&&x.slot===n.slot)){delete n.bank;delete n.slot;}list.push(n);await persist();return true;},
async duplicate(id){const s=L.get(id);return s?L.save(Object.assign(deep(s),{origin:s.id,bank:0,slot:0}),{name:s.name}):null;},

async put(id,rec){const i=list.findIndex(x=>x.id===id);if(rec){const s=normalizeSound(rec);if(!s)return false;s.id=id;if(i>=0)list[i]=s;else list.push(s);}else if(i>=0)list.splice(i,1);else return true;await persist();return true;},

async importMany(sounds){


const have=new Map(list.map(s=>[soundHash(s),s])),seen=new Set(),res={added:[],skipped:0};
for(const raw of sounds||[]){const s=normalizeSound(raw);if(!s)continue;const h=soundHash(s),hn=h+'\u0000'+String(s.name||'');
if(have.has(h)||seen.has(hn)){res.skipped++;continue;}
seen.add(hn);
if(!s.id||!s.id.startsWith('u-')||L.get(s.id))s.id=uid('u');
if(s.bank&&list.some(x=>x.bank===s.bank&&x.slot===s.slot)){delete s.bank;delete s.slot;}
s.name=uniqueName(s.name,taken());list.push(s);res.added.push(s.id);}
if(res.added.length)await persist();return res;
},
exportFile:ids=>buildSoundsFile(ids?list.filter(s=>ids.includes(s.id)):list),
get loaded(){return loaded;},
};
return L;
}







function Autosave(opts){
const opt=(k,d)=>(opts[k]!=null&&isFinite(opts[k])?+opts[k]:d);
const kv=opts.kv,deb=opt('debounceMs',800),maxWait=opt('maxWaitMs',4000),histEvery=opt('historyEvery',600000),histMax=opt('historyMax',12);

let timer=0,first=0,running=null,queued=null,lastHist=now(),warned=false,dirty=false,mt=0,lastOk=0,lastErr=null,lastKey=0,where=null,loadedFallback=false;

const histPid=()=>{const id=opts.getId?String(opts.getId()||''):'';return/^[a-z0-9-]{1,48}$/i.test(id)?id:'';};
const histKey=()=>{let k=Math.max(now(),lastKey+1);lastKey=k;const id=histPid();return'hist:'+(id?id+':':'')+k;};
const histParse=k=>{const r=String(k).slice(5),i=r.lastIndexOf(':');return{key:k,pid:i>=0?r.slice(0,i):null,mt:+r.slice(i+1)};};
const warn=m=>{if(!warned){warned=true;opts.onWarn&&opts.onWarn(m);}};
const snapshot=()=>{const pj=mapClips(JSON.parse(JSON.stringify(opts.getProject(),stripRuntime)),packClipNotes),f=fmtOf(pj);if(f>PROJECT_FORMAT&&!(+pj.format>=f))pj.format=f;return{mt,app:opts.app,project:pj};};
const held=()=>!!(opts.hold&&opts.hold());
async function doWrite(){
if(held()){dirty=false;return false;}
const snap=snapshot();dirty=false;


const done=w=>{where=w;if(w===kv.mode||kv.mode==='memory')kv.delSync('rescue');};
try{done(await kv.set('project',snap));}
catch(e){
try{for(const k of await kv.keys('hist:'))await kv.del(k);done(await kv.set('project',snap));}
catch(e2){dirty=true;lastErr=String((e2&&(e2.name||e2.message))||e2);warn('Speichern im Browser nicht möglich – bitte „Als Datei sichern“ benutzen');return false;}
}
lastOk=now();lastErr=null;
if(opts.onWritten){try{opts.onWritten(snap);}catch(e){}}
if(now()-lastHist>=histEvery){lastHist=now();await addHist(snap);}
return true;
}
async function addHist(snap){
try{
const key=histKey();await kv.set(key,snap);

const pid=histParse(key).pid,mine=(await kv.keys('hist:')).map(histParse).filter(h=>h.pid===pid).sort((a,b)=>a.mt-b.mt);
for(const h of mine.slice(0,Math.max(0,mine.length-histMax)))await kv.del(h.key);
return true;
}catch(e){return false;}
}

function write(){
clearTimeout(timer);timer=0;first=0;
if(queued)return queued;
if(running){queued=running.then(()=>{queued=null;return write();});return queued;}
running=doWrite().finally(()=>{running=null;});
return running;
}
const A={
markDirty(){A.markDirtyWith(deb,maxWait);},

markDirtyPlaying(){A.markDirtyWith(opt('debouncePlayMs',2000),opt('maxWaitPlayMs',20000));},
markDirtyWith(d,mw){dirty=true;mt=now();const t=now();if(!first)first=t;clearTimeout(timer);
timer=setTimeout(write,t-first+d>mw?Math.max(0,mw-(t-first)):d);},
flush:()=>write(),
flushSync(){
if(!dirty&&!timer&&!running)return true;
if(held())return false;
const ok=kv.setSync('rescue',JSON.stringify(snapshot()));write();return ok;
},

async load(){
let a=null,b=null,from=null;try{const r=kv.getFrom?await kv.getFrom('project'):{v:await kv.get('project'),from:kv.mode};a=r.v||null;from=r.from;}catch(e){}
try{const r=kv.getSync('rescue');b=r?JSON.parse(r):null;}catch(e){}
const pick=a&&b?(b.mt>a.mt?b:a):a||b;if(!pick||!pick.project)return null;
loadedFallback=pick===a&&from!==kv.mode&&kv.mode!=='memory';

const raw=pick.app!==opts.app||+pick.project.format>PROJECT_FORMAT_READ?deep(pick):null;
mt=pick.mt||0;const pr=mapClips(pick.project,unpackClipNotes);
if(pick.app||raw)Object.defineProperty(pr,'_newer',{value:Object.defineProperty({f:0,w:+pick.app||0},'fo',{value:raw?kvFile(raw):null}),configurable:true});
return pr;
},
get loadedFallback(){return loadedFallback;},
get where(){return where;},

async history(){return(await kv.keys('hist:')).map(histParse).filter(h=>isFinite(h.mt)).sort((a,b)=>b.mt-a.mt);},
snapshotNow:()=>addHist(snapshot()),
get lastOk(){return lastOk;},get lastErr(){return lastErr;},get mt(){return mt;},
async loadHistory(key){const s=await kv.get(key);return s&&s.project?mapClips(s.project,unpackClipNotes):null;},
markSaved(){lastHist=0;return write();},
install(){
const h=()=>A.flushSync();
G.addEventListener&&G.addEventListener('pagehide',h);
G.document&&G.document.addEventListener('visibilitychange',()=>{if(G.document.visibilityState==='hidden')h();});
},
get dirty(){return dirty;},
};
return A;
}

async function requestPersist(){
try{const S=G.navigator&&G.navigator.storage;if(!S||!S.persist)return'n/a';
if(S.persisted&&await S.persisted())return'persisted';return(await S.persist())?'persisted':'best-effort';}catch(e){return'n/a';}
}

function fileName(kind,name){
const d=new Date(),z=n=>String(n).padStart(2,'0');
const slug=String(name||(kind==='sounds'?'eigene':kind==='sound'?'sound':'projekt')).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
.replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||'projekt';
return'synquenzer-'+(kind==='sounds'?'sounds-':kind==='sound'?'sound-':'')+slug+'-'+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'-'+z(d.getHours())+z(d.getMinutes())+'.json';
}

const SQStore={APP,PROJECT_FORMAT,PROJECT_FORMAT_READ,fmtOf,SOUNDS_FORMAT,SOUNDS_FORMAT_READ,uid,cleanName,uniqueName,canonical,fnv,soundHash,normalizeSound,soundFromFactory,
migratePatchV2,migrateDrumsV2,migrateProject2to3,buildProjectFile,serializeProjectFile,buildSoundsFile,parseFile,packClipNotes,unpackClipNotes,
KV,Library,Autosave,requestPersist,fileName,ANALOG_RANGES:AN,MOD_SRC:SRC,MOD_DST:DST,
SYNTH_ENGINES,CATS,normFx,normMods,normWt,normFm2,normSynthP,normFm6,FM_BASE,migrateFm2,FM2_LEVEL,NV_NAME,isForeign,nvOf,verCode,kvFile};
G.SQStore=SQStore;
})(typeof window!=='undefined'?window:globalThis);
