





const MK_LABEL='MS 2000';
(function(G){
'use strict';
const num=(x,d)=>(typeof x==='number'&&isFinite(x)?x:(typeof x==='string'&&x.trim()!==''&&isFinite(+x)?+x:d));
const I=(x,lo,hi,d)=>Math.round(Math.min(hi,Math.max(lo,num(x,d))));

const TR={asg:[0,2,1],prio:[0,2,0],trig:[0,1,1],udet:[0,99,10],trans:[-24,24,0],tune:[-50,50,0],vib:[-63,63,0],bend:[-12,12,2],porta:[0,127,0],
o1:{w:[0,8,0],c1:[0,127,0],c2:[0,127,0]},o2:{w:[0,2,0],mod:[0,3,0],semi:[-24,24,0],tune:[-63,63,0]},
mix:{o1:[0,127,127],o2:[0,127,0],n:[0,127,0]},
f:{type:[0,3,0],cut:[0,127,127],res:[0,127,0],eg:[-63,63,0],vel:[-63,63,0],kbd:[-63,63,0]},
a:{lvl:[0,127,127],pan:[-63,63,0],gate:[0,1,0],dist:[0,1,0],vel:[-63,63,0],kbd:[-63,63,0]},
e1:{a:[0,127,0],d:[0,127,64],s:[0,127,0],r:[0,127,0],rst:[0,1,1]},
e2:{a:[0,127,0],d:[0,127,64],s:[0,127,127],r:[0,127,8],rst:[0,1,1]},
e3:{a:[0,127,0],d:[0,127,64],s:[0,127,0],r:[0,127,0],rst:[0,1,1]},
l1:{w:[0,3,2],ks:[0,2,0],sync:[0,1,0],f:[0,127,64],note:[0,14,6]},
l2:{w:[0,3,2],ks:[0,2,0],sync:[0,1,0],f:[0,127,64],note:[0,14,6]},
f2:{type:[0,4,0],cut:[0,127,64],res:[0,127,0],eg:[-63,63,0],vel:[-63,63,0],kbd:[-63,63,0],egs:[1,3,1]},fr:[0,3,0],fbal:[0,127,64],drv:{typ:[0,3,0],amt:[0,127,0]}};
const PATCH0=[[0,0],[2,4],[3,0],[4,5]];
const SEQK=40;

const TOP={mode:[0,3,0],tv:[0,2,1],split:[0,127,60],scale:[0,9,0],skey:[0,11,0]};
const EQR={lf:[40,1000,320],lg:[-12,12,0],hf:[1000,18000,6000],hg:[-12,12,0]};
const MFX={type:[0,2,0],spd:[0,127,64],dep:[0,127,0]},DLY={type:[0,2,0],sync:[0,1,0],time:[0,127,64],note:[0,14,8],dep:[0,127,0]};
const ARP={on:[0,1,0],latch:[0,1,0],type:[0,6,0],range:[1,4,1],gate:[0,100,75],tgt:[0,2,0],ks:[0,1,0],res:[0,5,1],swing:[-100,100,0],last:[1,8,8],steps:[0,255,255],tempo:[20,300,120]};
const VOC={gs:[0,127,0],th:[0,127,0],hpl:[0,127,0],hpg:[0,1,1],ins:[0,127,0],fs:[-2,2,0],cut:[-63,63,0],res:[0,127,0],msrc:[0,7,1],mint:[-63,63,0],
efs:[0,127,64],lvl:[0,127,127],dir:[0,127,0],dist:[0,1,0],vel:[-63,63,0],kbd:[-63,63,0]};
const flat=(R,o)=>{const out={};o=o&&typeof o==='object'?o:{};for(const k in R)out[k]=I(o[k],R[k][0],R[k][1],R[k][2]);return out;};
const arr=(a,n,lo,hi,d)=>{a=Array.isArray(a)?a:[];const o=[];for(let i=0;i<n;i++)o.push(I(a[i],lo,hi,d));return o;};
function normT(t){
t=t&&typeof t==='object'?t:{};const o={};
for(const k in TR){const R=TR[k];o[k]=Array.isArray(R)?I(t[k],R[0],R[1],R[2]):flat(R,t[k]);}
o.f2.egs=o.f2.egs>=2?3:1;
const p=Array.isArray(t.p)?t.p:[];
o.p=PATCH0.map(([s,d],k)=>{const x=p[k]&&typeof p[k]==='object'?p[k]:{};return{s:I(x.s,0,8,s),d:I(x.d,0,9,d),i:I(x.i,-63,63,0)};});
const sq=t.seq&&typeof t.seq==='object'?t.seq:{},q=Array.isArray(sq.q)?sq.q:[];
o.seq={on:I(sq.on,0,1,0),last:I(sq.last,1,16,16),type:I(sq.type,0,3,0),run:I(sq.run,0,1,1),ks:I(sq.ks,0,2,1),res:I(sq.res,0,15,3),
q:[0,1,2].map(k=>{const x=q[k]&&typeof q[k]==='object'?q[k]:{};return{k:I(x.k,0,SEQK,0),m:I(x.m,0,1,1),v:arr(x.v,16,-63,63,0)};})};
return o;
}
function normMk(p){
p=p&&typeof p==='object'?p:{};
const o=Object.assign({v:1},flat(TOP,p));
o.usc=o.scale===9?arr(p.usc,12,-100,100,0):null;
o.vmax=num(p.vmax,4)>=6?8:4;
const t=Array.isArray(p.t)?p.t:[];
o.t=[normT(t[0]),normT(t[1])];
o.mfx=flat(MFX,p.mfx);o.dly=flat(DLY,p.dly);
const e=p.eq&&typeof p.eq==='object'?p.eq:{},half=(x,d)=>Math.round(Math.min(12,Math.max(-12,num(x,d)))*2)/2;
o.eq={lf:I(e.lf,40,1000,320),lg:half(e.lg,0),hf:I(e.hf,1000,18000,6000),hg:half(e.hg,0)};
o.arp=flat(ARP,p.arp);
const vc=p.voc&&typeof p.voc==='object'?p.voc:{};
o.voc=Object.assign(flat(VOC,vc),{hold:Array.isArray(vc.hold)?arr(vc.hold,16,0,127,0):null,chl:arr(vc.chl,16,0,127,127),chp:arr(vc.chp,16,-63,63,0)});

return{v:1,mode:o.mode,tv:o.tv,split:o.split,scale:o.scale,skey:o.skey,usc:o.usc,vmax:o.vmax,t:o.t,mfx:o.mfx,dly:o.dly,eq:o.eq,arp:o.arp,voc:o.voc};
}
const init=()=>normMk({});
const isInit=p=>JSON.stringify(normMk(p))===JSON.stringify(init());


function mkwEval(){
try{
const el=typeof document!=='undefined'?document.getElementById('sq-worklet-src'):null,s=el?el.textContent:'';
const a=s.indexOf('/*MKW{*/'),b=s.indexOf('/*}MKW*/');
if(a>=0&&b>a)return new Function(s.slice(a+8,b)+'\n;return MKW;')();
}catch(e){}
return null;
}
const Wf=()=>G.MKW||(G.MKW=mkwEval());
const LF1=[2,3,1,4],LF2=[2,3,0,4];
function splitCt(ct){const oct=Math.max(-2,Math.min(2,Math.round(ct/1200)));let r=ct-oct*1200;const semi=Math.max(-12,Math.min(12,Math.round(r/100)));r-=semi*100;return[oct,semi,Math.max(-50,Math.min(50,r))];}
function mkToFlat(pm,mw){
const W=Wf();if(!W)return{p:{},mods:[]};
const T=normMk(pm).t[0],o1w=T.o1.w<=3?T.o1.w:0,m=Math.min(1,T.o1.c1/127);
const[a1,b1,c1]=splitCt(T.trans*100+T.tune),[a2,b2,c2]=splitCt(T.trans*100+T.tune+T.o2.semi*100+W.fine2(T.o2.tune));
const p={o1w,o1oct:a1,o1semi:b1,o1fine:c1,o1pw:o1w===1?Math.max(.03,.5*(1-m)):.5,o1lvl:T.mix.o1/127,o1uni:T.asg===2?3:1,
o2w:T.o2.w,o2oct:a2,o2semi:b2,o2fine:c2,o2pw:.5,o2lvl:T.mix.o2/127,o2uni:1,o2sync:T.o2.mod&2?1:0,o3lvl:0,subLvl:0,noise:T.mix.n/127,
uniDet:Math.min(1,T.udet/99),analog:0,spread:0,ftype:[0,1,3,5][T.f.type],cutoff:Math.max(20,Math.min(20000,W.cutHz(T.f.cut))),res:Math.min(1.1,1.1*T.f.res/127),
drive:0,kt:Math.max(0,Math.min(1,T.f.kbd/48)),fenv:Math.max(-1,Math.min(1,T.f.eg/63*60/72)),fvel:0,bass:0,
aA:T.a.gate? .001:W.atk(T.e2.a),aD:W.dec(T.e2.d),aS:T.a.gate?1:T.e2.s/127,aR:T.a.gate? .003:W.dec(T.e2.r),aCurve:.5,ampVel:Math.max(0,Math.min(1,T.a.vel/63)),
fA:W.atk(T.e1.a),fD:W.dec(T.e1.d),fS:T.e1.s/127,fR:W.dec(T.e1.r),fCurve:.5,
l1shape:LF1[T.l1.w],l1rate:Math.max(.01,Math.min(40,W.lfoHz(T.l1.f))),l1sync:T.l1.sync?W.LSYNC[T.l1.note]*4:0,l1retrig:T.l1.ks===2?1:0,
l2shape:LF2[T.l2.w],l2rate:Math.max(.01,Math.min(40,W.lfoHz(T.l2.f))),l2sync:T.l2.sync?W.LSYNC[T.l2.note]*4:0,l2retrig:T.l2.ks===2?1:0,
glide:Math.min(2,3*W.porta(T.porta)/Math.LN10),mode:T.asg===1?0:1,poly:T.asg===1?4:1,level:.457*Math.pow(T.a.lvl/127,2),mw:0};

const mods=[],vib=T.vib/63*2*Math.max(0,Math.min(1,+mw||0))/24;
if(vib)mods.push({src:'lfo2',dst:'pitch',amt:Math.max(-1,Math.min(1,vib))});
return{p,mods};
}

function mkPathGet(pm,path){let o=pm;for(const k of String(path).split('.')){if(o==null)return undefined;o=o[k];}return o;}
function mkPathSet(pm,path,v){
const ks=String(path).split('.');let o=pm;for(let i=0;i<ks.length-1;i++){if(o==null||typeof o!=='object')return pm;o=o[ks[i]];}
if(o==null||typeof o!=='object'||!(ks[ks.length-1]in o))return pm;
o[ks[ks.length-1]]=v;return normMk(pm);
}

function mkRange(path){
const ks=String(path).split('.');let R=null;
if(ks[0]==='t'&&ks[2]==='p'){const P={s:[0,8,0],d:[0,9,0],i:[-63,63,0]};R=/^[0-3]$/.test(ks[3]||'')?P[ks[4]]:null;}
else if(ks[0]==='t'&&ks[2]==='seq'){
const SQ={on:[0,1,0],last:[1,16,16],type:[0,3,0],run:[0,1,1],ks:[0,2,1],res:[0,15,3]};
if(ks.length===4)R=SQ[ks[3]]||null;
else if(ks[3]==='q'&&/^[0-2]$/.test(ks[4]||''))R=ks[5]==='k'&&ks.length===6?[0,SEQK,0]:ks[5]==='m'&&ks.length===6?[0,1,1]:ks[5]==='v'&&ks.length===7&&/^([0-9]|1[0-5])$/.test(ks[6])?[-63,63,0]:null;
}
else if(ks[0]==='t'){R=TR[ks[2]];if(R&&!Array.isArray(R))R=R[ks[3]];}
else if(ks[0]==='usc')R=/^([0-9]|1[01])$/.test(ks[1]||'')?[-100,100,0]:null;
else if(ks[0]==='vmax'&&ks.length===1)R=[4,8,4];
else if(ks[0]==='voc'&&(ks[1]==='chl'||ks[1]==='chp'))R=/^([0-9]|1[0-5])$/.test(ks[2]||'')?(ks[1]==='chl'?[0,127,127]:[-63,63,0]):null;
else{const B={mfx:MFX,dly:DLY,arp:ARP,voc:VOC,eq:EQR}[ks[0]];R=B?B[ks[1]]:TOP[ks[0]];}
return Array.isArray(R)?[R[0],R[1],R[2]]:null;
}
// 4.97.0: Merkmal 'mk2' (need) fuer Projekte, Sounds-Dateien Format 3: Filter 2, Routing, F-BALANCE, DRIVE und HK 3 nicht auf Grundwert,
// Formant (Welle 8), STIMMEN-ZAHL 8, PATCH-Quelle HK 3 (8) oder -Ziel CUTOFF 2/DRIVE (8, 9), SEQ-Ziele ab 31. Aeltere Fassungen (bis 4.96) kennen
// das Merkmal nicht und oeffnen solche Projekte nur zum Ansehen, statt diese Werte still zu verlieren oder per Autosave zurueckzuschreiben.
const NEW2=['f2','drv','e3'];
function uses2(pm){
if(!pm||typeof pm!=='object')return false;if(num(pm.vmax,4)>=6)return true;
for(const t of Array.isArray(pm.t)?pm.t:[]){if(!t||typeof t!=='object')continue;
if(t.o1&&typeof t.o1==='object'&&I(t.o1.w,0,8,0)>=8)return true;
for(const k of NEW2){const R=TR[k],x=t[k];if(!x||typeof x!=='object')continue;for(const f in R){const r=R[f];if(k==='f2'&&f==='egs'?I(x[f],1,3,1)>=2:I(x[f],r[0],r[1],r[2])!==r[2])return true;}}
if(I(t.fr,0,3,0)!==0||I(t.fbal,0,127,64)!==64)return true;
if(Array.isArray(t.p)&&t.p.some(x=>x&&typeof x==='object'&&(I(x.s,0,8,0)>=8||I(x.d,0,9,0)>=8)))return true;
if(t.seq&&Array.isArray(t.seq.q)&&t.seq.q.some(x=>x&&typeof x==='object'&&I(x.k,0,SEQK,0)>=31))return true;}
return false;
}
function stUses2(st){
const p=st&&st.p;if(!p||typeof p!=='object')return false;
for(const k of Object.keys(p)){if(!k.startsWith('mk.'))continue;const r=k.slice(3),v=num(p[k],0);
if(/^t\.[01]\.(f2|fr|fbal|drv|e3)(\.|$)/.test(r)||(r==='vmax'&&v>=6)||(/^t\.[01]\.o1\.w$/.test(r)&&v>=8)||(/^t\.[01]\.p\.[0-3]\.[sd]$/.test(r)&&v>=8)||(/^t\.[01]\.seq\.q\.[0-2]\.k$/.test(r)&&v>=31))return true;}
return false;
}
G.SQMK={LABEL:MK_LABEL,normMk,init,isInit,mkToFlat,mkPathGet,mkPathSet,mkRange,uses2,stUses2,W:Wf};
})(typeof window!=='undefined'?window:globalThis);
