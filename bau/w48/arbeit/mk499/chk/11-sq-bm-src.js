
function bmModule(c,src){
const to=p=>Promise.race([p,new Promise((_,rj)=>setTimeout(()=>rj(new Error('Zeitüberschreitung')),2500))]);
return(async()=>{
const ways=[()=>URL.createObjectURL(new Blob([src],{type:'application/javascript'})),()=>'data:application/javascript;base64,'+btoa(src)];
for(const mk of ways){let u='';try{u=mk();if(c===AU.ctx)BMX.adds++;await to(c.audioWorklet.addModule(u));BMX.err=null;return true;}catch(e){BMX.err=String(e&&e.message||e);}finally{if(u.startsWith('blob:')){try{URL.revokeObjectURL(u);}catch(e){}}}}
return false;
})();
}
function bmProbeNode(c){const n=new AudioWorkletNode(c,'synq-bm',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});n.port.postMessage({t:'panic'});n.disconnect();}
function bmEnsure(){
const c=AU.ctx;if(!c)return null;
if(BMX.ctx!==c)Object.assign(BMX,{ctx:c,st:'off',p:null});
if(BMX.st!=='off')return BMX.p;
BMX.st='loading';const T0=performance.now();
BMX.p=bmModule(c,BM_WK).then(ok=>{
if(BMX.ctx!==c)return false;
try{bmProbeNode(c);BMX.st='ready';}catch(e){BMX.st='failed';bmNoWk();}
BMX.ms=performance.now()-T0;
for(const i of synthTracks())if(S.tracks[i].sound.engine==='bm'){const E=AU.synth[i];
if(!(BMX.st==='ready'&&!UI.forceNative&&E&&!E.bm&&!E.dead&&!E.retiring&&bmSwitchX(i,S.tracks[i].sound)))syncEngine(i,true);}
if(BMX.st==='ready')tickAhead(.3);
wkReport();return BMX.st==='ready';
});
return BMX.p;
}
function bmTrack(c,dest,snd){
const node=new AudioWorkletNode(c,'synq-bm',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),fd=c.createGain();
node.connect(fd);fd.connect(dest);
const E={bm:true,node,fd,load:0,nv:0,dead:false,proxies:new Map(),onEnd:null,onScope:null,sent:{poly:10},ons:[],offs:[],fq:false,
notes:new Map(),at0:new Map(),lim:-1,run:null,st0:null,bpm:0,sentJ:'',scopeMsg:null,ends:0,late:0};
const post=m=>{if(!E.dead){E.sentN++;node.port.postMessage(m);}};E.post=post;E.sentN=0;E.pings=new Map();E.pingN=0;
node.port.onmessage=ev=>{
const m=ev.data;if(!m||typeof m!=='object')return;
if(m.t==='load'){E.load=+m.v||0;E.nv=m.nv|0;}
else if(m.t==='late'){E.late+=m.n|0;BMX.late+=m.n|0;}
else if(m.t==='need'){BMX.need++;BMX.fallbacks++;}
else if(m.t==='end'){E.ends++;bmEnd(E,m);}
else if(m.t==='scope'){E.scopeMsg=m;if(E.onScope)E.onScope(m);}
else if(m.t==='pong'){const f=E.pings.get(m.id);if(f){E.pings.delete(m.id);f(true);}}
};
const q=()=>{if(!E.fq){E.fq=true;queueMicrotask(E.flush);}};
E.flush=()=>{E.fq=false;if(E.ons.length){post({t:'on',list:E.ons});E.ons=[];}if(E.offs.length){post({t:'off',list:E.offs});E.offs=[];}};
E.on=(id,n,v,at,from,d,lk)=>{E.notes.set(id,n);E.at0.set(id,at);const o={n,v,at,d:d||0,id};if(lk){bm1On(o,lk);ksm2Bm(o,lk);}E.ons.push(o);q();};
E.off=(id,at)=>{const n=E.notes.get(id);if(n==null)return;E.offs.push({n,at,id});q();};
E.fastOff=(id,at,tau)=>{const n=E.notes.get(id);if(n==null)return;E.offs.push({n,at,id,tau:tau||.004});q();};
E.kill=id=>{
const n=E.notes.get(id);if(n==null)return;
const k=E.ons.findIndex(o=>o.id===id);
if(k>=0){E.ons.splice(k,1);E.offs=E.offs.filter(o=>o.id!==id);}
else{E.offs.push({n,at:E.at0.get(id)||0,id,kill:1});q();}
E.notes.delete(id);E.at0.delete(id);
};
E.retune=(id,to,at,tau)=>{const n=E.notes.get(id);if(n==null)return;E.flush();post({t:'rt',list:[{n,to,at,tau:tau||.004,id}]});E.notes.set(id,to);};
E.cancelRetune=()=>{};
E.keys=()=>{};
E.allOff=at=>{E.flush();post({t:'stop',at,tau:.02});};
E.stop=(at,tau)=>{E.flush();post({t:'stop',at,tau});};
E.panic=()=>{E.ons=[];E.offs=[];post({t:'panic'});};
E.reset=()=>{E.flush();post({t:'reset'});};
E.set=()=>{if(LIM.level!==E.lim){E.lim=LIM.level;post({t:'lim',level:LIM.level});}};
E.mods=()=>{};E.fm6=()=>{};E.fmxLv=()=>{};E.scopeDst=()=>{};
E.prog=(s,force)=>{
const b=s&&s.p&&s.p.bm;if(!b)return;const j=JSON.stringify(b);if(!force&&j===E.sentJ)return;
E.flush();E.sentJ=j;post({t:'ly',p:b.ly});post({t:'gl',p:b.gl});post({t:'prog',ab:'a',p:b.a});post({t:'prog',ab:'b',p:b.b||null});
};
E.bmSet=(ab,k,v)=>{E.flush();post({t:'set',ab,k,v});};
E.ctl=o=>post(Object.assign({t:'ctl'},o));
E.tempo=(bpm,start,at)=>{
const run=start!=null;
if(run!==E.run||(run&&start!==E.st0)){E.run=run;E.st0=start;post({t:'tr',run,at:run?start:at!=null?at:node.context.currentTime,bpm});}
else if(bpm!==E.bpm)post({t:'bpm',bpm});
E.bpm=bpm;
};
E.scope=on=>post({t:'scope',on:!!on});
E.ping=()=>new Promise(res=>{const id=++E.pingN;E.pings.set(id,res);post({t:'ping',id});setTimeout(()=>{if(E.pings.delete(id))res(false);},2000);});
E.fade=(inn,at,dur)=>{const n=32,cv=new Float32Array(n);for(let k=0;k<n;k++){const x=k/(n-1)*Math.PI/2;cv[k]=inn?Math.sin(x):Math.cos(x);}
try{fd.gain.cancelScheduledValues(at);fd.gain.setValueCurveAtTime(cv,at,dur);}catch(e){fd.gain.value=inn?1:0;}};
E.dispose=()=>{if(E.dead)return;E.flush();post({t:'panic'});E.dead=true;node.port.onmessage=null;try{node.disconnect();fd.disconnect();}catch(e){}};
E.prog(snd,true);E.set();
return E;
}
function bmEnd(E,m){
let v=m.id!=null?E.proxies.get(m.id):null;
if(!v&&m.id==null)for(const x of E.proxies.values())if(x.out===m.n&&isFinite(x.relT)&&(!v||x.relT<v.relT))v=x;
if(v){E.notes.delete(v.id);E.at0.delete(v.id);if(E.onEnd)E.onEnd(v.id);}
}
function bmNew(i){
const tr=S.tracks[i],A=AU.tracks[i];
const E=bmTrack(AU.ctx,A.trackIn,tr.sound);
E.onEnd=id=>{const v=E.proxies.get(id);if(v)wkVoiceDead(v);};
E.tempo(S.bpm,R.playing?R.startTime:null);
const w=bmWheelOf(i);E.ctl({list:[{k:'bd',v:w.bend,at:0},{k:'mw',v:w.mod,at:0},{k:'at',v:w.at,at:0}]});
return E;
}
function bmSwitchX(i,snd){
const E=AU.synth[i];if(!E||E.dead||E.retiring)return false;
const to=snd.engine==='bm';
if(E.bm&&to){E.prog(snd);return true;}
let nE=null;
if(to&&!E.bm&&bmReady())nE=bmNew(i);
else if(!to&&E.bm&&wkWanted(i))nE=newEngine(AU.tracks[i].trackIn,snd);
if(!nE)return false;
AU.synth[i]=nE;WKSET[i]=null;
const now=nowT();
if(nE.bm)nE.fade(true,now,.03);if(E.bm)E.fade(false,now,.03);
for(const v of[...E.proxies.values()]){
if(v.dead||(isFinite(v.relT)&&v.start<=now+.002))continue;
if(v.start>now+.002)E.kill(v.id);else E.fastOff(v.id,now,.01);
E.proxies.delete(v.id);
Object.assign(v,{E:nE,P:snd.p,fm:snd.engine==='fm6',mkRel:snd.engine==='mk'&&snd.p.mk?mkRelSec(snd.p.mk):to?SQBM.relSec(snd.p.bm):0});
nE.proxies.set(v.id,v);nE.on(v.id,v.out,v.vel,Math.max(v.start,now),-1,v.mask||0);
if(isFinite(v.relT))nE.off(v.id,Math.max(v.relT,v.start));
}
retireE(E);
rebuildNativeLfos(i);mkInRoute();
return true;
}
const BMECO=new WeakMap();
function bmEco(snd){
const sig=JSON.stringify(snd.p.bm),c=BMECO.get(snd);if(c&&c.sig===sig)return c.eco;
const B=SQBM.normBm(snd.p.bm),P=B.a,T=SQBM.T,e=P.o1.e.l>=P.o2.e.l?P.o1.e:P.o2.e,vo=Math.pow(P.g.vo/99,2);
const ft={lp:1,hp:5,bp:3,notch:1}[P.f.md],cut=P.f.md==='notch'?20000:Math.min(20000,SQBM.cutHz(P.f.cu));
const p=Object.assign({},snd.p,{ftype:ft,cutoff:cut,res:P.f.re/99,kt:P.f.tk/100,fenv:0,fvel:0,drive:0,bass:0,lq:0,
aA:T(e.a),aD:T(e.d),aS:Math.pow(e.s/15,2),aR:T(e.r),ampVel:1,glide:0,mode:0,poly:8,spread:0,level:.6*vo,reset:1});
const eco={engine:'bm',name:snd.name,p,mods:[],fx:snd.fx,origin:null,cat:snd.cat};
BMECO.set(snd,{sig,eco});return eco;
}
const BMPW=new WeakMap();
function bmWave(c,m){
let C=BMPW.get(c);if(!C)BMPW.set(c,C=new Map());
if(!C.has(m)){const P=SQBM.partials(m,64);C.set(m,c.createPeriodicWave(P.re,P.im,{disableNormalization:true}));}
return C.get(m);
}
async function bmProbe(o){
o=o||{};if(!AU.ctx)ensureAudio();const c=AU.ctx;if(!c)return{fall:'bm',err:'kein AudioContext'};
if(!bmReady()){if(BMX.ctx!==c||BMX.st==='off'){BMX.ctx=c;BMX.st='off';}await bmEnsure();}
if(!bmReady())return{fall:'bm',err:BM_NAME+' braucht AudioWorklet'};
const sec=o.sec||10,sink=c.createGain();sink.gain.value=0;sink.connect(c.destination);
const snd=factorySound(INIT_IDS.bm);const B=snd.p.bm;
Object.assign(B.a.o2.e,{l:80});Object.assign(B.a.fx,{t1:'CH4',b1:50,t2:'RV3',b2:40});Object.assign(B.a.f,{cu:60,re:40});B.a.l1.am=30;
const E=bmTrack(c,sink,snd);E.tempo(S.bpm,null);
const rep=[],fps=[];let lastF=performance.now(),id=1e8;
const t0=performance.now(),fr=()=>{const n=performance.now();fps.push(1000/Math.max(1,n-lastF));lastF=n;if(n-t0<sec*1000)requestAnimationFrame(fr);};
requestAnimationFrame(fr);
const f0=node=>node.port.onmessage,f=f0(E.node);E.node.port.onmessage=ev=>{f(ev);if(ev.data&&ev.data.t==='load')rep.push(+ev.data.v||0);};
const notes=[48,52,55,59,60,62,64,67,71,72];
while(performance.now()-t0<sec*1000){
const tt=c.currentTime+.05;for(const n of notes){const x=++id;E.on(x,n,.8,tt);E.off(x,tt+.9);}E.flush();
await new Promise(r=>setTimeout(r,1000));
}
E.panic();await new Promise(r=>setTimeout(r,60));E.dispose();try{sink.disconnect();}catch(e){}
const s=rep.slice().sort((a,b)=>a-b),fm=fps.slice().sort((a,b)=>a-b);
return{fall:'bm',voices:10,fx:'CH4 + RV3',load_med:+(s.length?s[s.length>>1]:0).toFixed(4),load_max:+(s.length?s[s.length-1]:0).toFixed(4),
reports:rep.length,frames_ok:rep.length>=Math.floor(sec)-1,fps_med:+(fm.length?fm[fm.length>>1]:0).toFixed(1),stub:/BM-STUB/.test(BM_WK)};
}
async function perfProbeAll(cases){
const list=Array.isArray(cases)?cases:[],bm=list.includes('bm'),rest=list.filter(x=>x!=='bm');
const out=rest.length||!bm?await mkLoad().probe(rest):{app:VERSION,ua:navigator.userAgent,sr:AU.ctx?AU.ctx.sampleRate:0,cases:[]};
if(bm&&out&&Array.isArray(out.cases))out.cases.push(await bmProbe());
return out;
}
async function bmRender(sound,ev,o){
o=o||{};const sr=o.sr||48000,sec=o.sec||2;
const snd=SQStore.normalizeSound(sound&&sound.engine?sound:{engine:'bm',name:'Test',p:{bm:sound||{}}});
if(!snd||snd.engine!=='bm')throw new Error('bmRender: kein '+BM_NAME+'-Klang');
const oc=new OfflineAudioContext(2,Math.round(sec*sr),sr);
await oc.audioWorklet.addModule('data:application/javascript;base64,'+btoa(BM_WK));
const E=bmTrack(oc,oc.destination,snd);
E.reset();E.tempo(o.bpm||120,o.songStart==null?null:o.songStart,0);
if(o.at)for(const[t,m]of o.at)oc.suspend(Math.round(t*sr/128)*128/sr).then(()=>{E.node.port.postMessage(m);oc.resume();}).catch(()=>{});
const ids={};let id=1;
for(const e of ev||[]){const k=e[4]!=null?e[4]:e[2];if(e[1]==='on'){ids[k]=id++;E.on(ids[k],e[2],e[3]==null? .8:e[3],e[0],-1,e[5]||0);}else if(e[1]==='off'&&ids[k])E.off(ids[k],e[0]);}
E.flush();await new Promise(r=>setTimeout(r,20));
const b=await oc.startRendering();
return{l:b.getChannelData(0),r:b.getChannelData(1)};
}
function bmSetP(t,path,v){
const s_=sndOf(t);if(!s_||s_.engine!=='bm')throw new Error('Keine '+BM_NAME+'-Spur: '+t);
if(!SQBM.range(path))throw new Error('Unbekannter Pfad: '+path);
const snd=deep(s_);const had=!!snd.p.bm.b;if(!SQBM.set(snd.p.bm,path,v))return false;
snd.p.bm=SQBM.normBm(snd.p.bm);
const E=AU.synth[t];
if(E&&E.bm&&!E.dead){const ks=path.split('.');if(ks[0]==='ly'||(ks[0]==='b'&&!had))E.prog(snd);else{E.bmSet(ks[0],ks.slice(1).join('.'),SQBM.get(snd.p.bm,path));E.sentJ=JSON.stringify(snd.p.bm);}}
applySound(t,snd);
return SQBM.get(snd.p.bm,path);
}
function bmRouteClear(t,k){
const r=bmRoutes(t)[k];if(!r)return false;
return soundEdit(t,BM_NAME+' Route '+r.src+' entfernt',()=>{const snd=deep(sndOf(t));for(const p of r.clear)SQBM.set(snd.p.bm,p,0);snd.p.bm=SQBM.normBm(snd.p.bm);applySound(t,snd);return true;});
}
function bmInfoX(){
let nodes=0,voices=0;for(const E of AU.synth)if(E&&E.bm&&!E.dead){nodes++;voices+=E.nv;}
return{geladen:BMX.st==='ready',status:BMX.st,adds:BMX.adds,worker:BMX.workers,tabellen:0,poolFertig:false,speicher:0,fallbacks:BMX.fallbacks,
late:BMX.late,knoten:nodes,stimmen:voices,ms:Math.round(BMX.ms),err:BMX.err,platzhalter:/BM-STUB/.test(BM_WK)};
}
function bmVoicesX(t){const E=AU.synth[t];return E&&E.bm?{nv:E.nv,proxies:E.proxies.size,ends:E.ends,late:E.late}:null;}
function bmMaskX(m){const P=SQBM.partials(m,256);let best=1,num=0,den=0;const a=k=>Math.hypot(P.re[k],P.im[k]);
for(let k=1;k<=256;k++){const x=a(k)*a(k);num+=k*x;den+=x;if(a(k)>a(best))best=k;}
let on=0,s2=0;const N=4096;for(let n=0;n<N;n++){const ph=(n+.5)/N,M=Math.round(m)&255,sp=SQBM.span(M);if(((Math.floor(ph*sp))&M)<32)on++;s2+=Math.pow(SQBM.maskY(M,ph),2);}
return{spanne:SQBM.span(m),aktiv:on/N,kmax:best,okt:Math.round(Math.log2(best)),schwerpunkt:den?num/den:0,rmsDb:20*Math.log10(Math.sqrt(s2/N)/Math.SQRT1_2||1e-9)};}
const BM_WK=`/* BM-KLANG: processor 'synq-bm' (Nachtrag 7 Rev. 2, branch K). BM1 oscillators 16x + decimator + control clock; BM2 voice
   (SVF filter, 4 ADSR with LOOP, deltas, 2 LFOs, 4 target slots per source, 9 play modes, GLOBAL, limiter); BM3 FX1 / FX2 + SYNC.
   ASCII only; loaded from the string constant BM_WK (Blob / data URL). Never contains a backtick, a dollar-brace or the closing script tag.
   Messages main -> processor (section 2.1): {t:'prog', ab, p} {t:'set', ab, k, v} {t:'ly', p} {t:'gl', p}
     {t:'on', list:[{n, v, at, d, id}]} {t:'off', list:[{n, at, id, tau, kill}]} {t:'rt', list:[{n, to, at, tau, id}]}
     {t:'ctl', list:[{k:'bd'|'mw'|'at'|'sus', v, at}]} or {t:'ctl', bend, mw, pr} {t:'tr', run, at, bpm} {t:'bpm', bpm}
     {t:'stop', at, tau} {t:'panic'} {t:'reset'} {t:'lim', level} {t:'tap', on, k} {t:'seed', v}
   Processor -> main: {t:'load', v, nv, q} once per second, {t:'late', n}, {t:'end', n, id}, {t:'tap', ...} (tests only). */
var BMK=(function(){
'use strict';
const SIN=new Float32Array(32768);
for(let i=0;i<32768;i++)SIN[i]=Math.sin(2*Math.PI*i/32768);
const bitsOf=M=>(M===0?0:32-Math.clz32(M));
const TX=x=>(x<=0?0:0.002*Math.pow(7500,x/15));
const LN1000=Math.log(1000),LN100=Math.log(100);
const TD=spd=>5*Math.pow(2500,-(spd-1)/39);
const clamp=(x,a,b)=>(x<a?a:x>b?b:x);
const num=(x,d)=>{x=+x;return isFinite(x)?x:d;};
const HB27=[0.312311476,-0.0891139084,0.0387490769,-0.016535335,0.00598314122,-0.00153970843,0.000145257478];
const HB31=[0.314066625,-0.0940332962,0.0452676723,-0.0228811343,0.0108404689,-0.00443201307,0.00137129577,-0.000199618299];
const CSC=16384;
const CICG=1/(32768*CSC);
const OUTG=0.7413;
const SAT_T=.4,SAT_W=.6,SAT_I=1/SAT_W;
const TEMP={et:[0,100,200,300,400,500,600,700,800,900,1000,1100],
arab:[0,100,200,300,350,500,650,700,850,900,1000,1050],
jmaj:[0,111.73,203.91,315.64,386.31,498.04,590.22,701.96,813.69,884.36,996.09,1088.27],
jmin:[0,111.73,203.91,315.64,386.31,498.04,609.78,701.96,813.69,884.36,1017.60,1088.27],
mean:[0,76.05,193.16,310.26,386.31,503.42,579.47,696.58,772.63,889.74,1006.84,1082.89],
pyta:[0,90.22,203.91,294.13,407.82,498.04,611.73,701.96,792.18,905.87,996.09,1109.78]};
const MODES=['poly','mono','slur','mport','para','moly','pslur','mretrig','pretrig'];
const WAVES=['sin','sqr','up','down','saws','step','hsin','rand'];
const FMODE={lp:0,hp:1,bp:2,notch:3};
const TG=['freq','o1f','o2f','vol','o1v','o2v','nv','flt','feg','mask','o1m','o2m','pan','nf','l1a','l1s','l2a','l2s','fx1t','fx2t','fx1b','fx2b','peg','atk'];
const TI={};TG.forEach((k,i)=>{TI[k]=i;});
const TD_=[24,24,24,1,1,1,1,99,1,256,256,256,1,99,99,99,99,99,15,15,100,100,1,1];
const NT=TG.length;
const SRC_OK={lfo:'freq vol flt mask pan o1f o1v o1m o2f o2v o2m nf nv fx1t fx2t fx2b',mw:'flt l1a l1s l2a l2s vol mask freq o1v o1m o2v o2m nf nv fx1b fx2b',v:'flt feg vol mask peg atk'};
const OKS={};for(const s in SRC_OK){OKS[s]=new Uint8Array(NT);for(const k of SRC_OK[s].split(' '))OKS[s][TI[k]]=1;}
const amtU=a=>(a<0?-1:1)*Math.pow(Math.min(99,Math.abs(a))/99,1.5);
const VELG=[2.2,1.8,1.4,1.0,0.7],ATG=[2.0,1.6,1.3,1.0,0.8];
const ENV=(l)=>({l:l,a:0,d:0,s:15,r:2,lp:0});
function progInit(){
return{o1:{m:7,st:0,tu:0,ds:0,dv:20,e:ENV(99)},o2:{m:7,st:0,tu:0,ds:0,dv:20,e:ENV(0)},
n:{fr:99,e:ENV(0)},f:{cu:99,re:0,md:'lp',tk:0,e:ENV(0)},pe:{ds:0,dv:20,de:0},
l1:{sp:50,w:'sin',dl:0,dc:0,t:[['freq',0],['flt',0],['mask',0],['vol',0]]},
l2:{sp:50,w:'sin',dl:0,dc:0,t:[['flt',0],['freq',0],['mask',0],['vol',0]]},
mo:{v:[['flt',0],['feg',0],['vol',0],['mask',0]],mw:[['l1a',0],['flt',0],['mask',0],['vol',0]],at:[['flt',0],['l1a',0],['mask',0],['vol',0]]},
fx:{t1:'CH1',b1:0,t2:'RV1',b2:0,sy:0},ar:{t:'off',sp:120,ho:0,tr:1},g:{mo:'poly',vo:80,st:0,po:0,ps:0,ra:0}};
}
const glInit=()=>({tm:'et',st:0,tn:440,vc:4,ac:4,pb:2,tf:1});
const lyInit=()=>({md:'ein',semi:0,bal:50,pan:0,tune:0,sp:60});
const STRNUM={vc:1,ac:1};
function fill(d,s){
if(!s||typeof s!=='object')return d;
for(const k in d){
if(!(k in s))continue;
const a=d[k],b=s[k];
if(Array.isArray(a)){if(Array.isArray(b))d[k]=b.map(x=>(Array.isArray(x)?x.slice():x));}
else if(a&&typeof a==='object')fill(a,b);
else if(typeof a==='number'){const x=+b;if(isFinite(x)&&b!==''&&b!==null)d[k]=x;else if(STRNUM[k]&&typeof b==='string')d[k]=b;}
else if(typeof a==='string'){if(typeof b==='string')d[k]=b;}
}
return d;
}
const velCurve=(vc,v)=>{if(vc==='max'||+vc>=6)return 1;const g=VELG[clamp(Math.round(+vc||4),1,5)-1];return Math.pow(clamp(v,0,1),g);};
const atCurve=(ac,a)=>{if(ac==='none'||+ac===0||+ac>=7)return 0;const k=Math.round(+ac||4);if(k===6)return Math.min(1,3*a);return Math.pow(clamp(a,0,1),ATG[clamp(k,1,5)-1]);};
const FXF=['CH','DT','BC','RM','DL','RV'],FXN=FXF.map(f=>{const o=[''];for(let n=1;n<=16;n++)o.push(f+n);return o;});
const QPR=[9,5,0,4,1,3,2];
const QORD=(a,b)=>a.at-b.at||QPR[a.k]-QPR[b.k];
const NOSM={m:1,a:1,d:1,r:1,lp:1,dv:1,ds:1,de:1,po:1,ra:1,vc:1,ac:1,tf:1,sy:1,ho:1,tr:1,dl:1,dc:1,ps:1};
const FX_CH=[[.15,2.5],[.25,3.0],[.35,1.5],[.5,2.5],[.7,1.2],[.9,2.0],[1.2,1.0],[1.5,1.8],[2.0,.8],[2.5,1.4],[3.2,.6],[4.0,1.0],[5.5,.5],[7.0,.8]];
const FX_BC=[[12,1/2,0],[10,1/3,0],[9,1/4,0],[8,1/6,0],[7,1/8,0],[6,0,11025],[5,0,8000],[4,0,5512]];
const FX_NOTE=[4,3,2,1.5,1,.75,.5,.375,.25,.1875,.125,.0625];
const FAM1=['CH','DT','BC','RM'],FAM2=['DL','RV','DT'];
const DSR=29761,RV_IN=[142,107,379,277],RV_B=[672,4453,1800,3720,908,4217,2656,3163];
const RV_TL=[266,2974,1913,1996,1990,187,1066],RV_TR=[353,3627,1228,2673,2111,335,121];
const p2=n=>{let p=1;while(p<n)p<<=1;return p;};
const rdB=(b,p)=>{const m=b.length-1,k=Math.floor(p),f=p-k;return b[k&m]*(1-f)+b[(k+1)&m]*f;};
const atB=(b,p)=>b[p&(b.length-1)];
const lcosh=u=>{const a=u<0?-u:u;return a>20?a-Math.LN2:Math.log(Math.cosh(u));};
const rvT=n=>8*Math.pow(.3/8,(n-1)/15),rvSize=n=>Math.min(1,Math.max(.35,rvT(n)));
const RV_CAL=[1.3377,1.3045,1.2739,1.2476,1.216,1.1851,1.1585,1.1251,1.0874,1.0133,0.9748,1.0025,0.9985,0.9637,0.9933,0.9075];
const dlMs=n=>800*Math.pow(1/800,(n-1)/15);
function dlSync(n,bpm){
const t=dlMs(n)/1000,b=60/bpm;let best=0,bd=1e9;
for(let i=0;i<FX_NOTE.length;i++){const d=Math.abs(Math.log(FX_NOTE[i]*b/t));if(d<bd-1e-12){bd=d;best=i;}}
return FX_NOTE[best]*b;
}
class FxUnit{
constructor(kind,sr){
this.kind=kind;this.sr=sr;this.fam='';this.n=0;this.e=0;
if(kind===1){
this.cb=[new Float32Array(1024),new Float32Array(1024)];
this.ap=new Float64Array(12);this.fb=new Float64Array(2);
}else{
const m=p2(Math.ceil(1.05*sr)+8);this.db=[new Float32Array(m),new Float32Array(m)];this.dm=m-1;
const r=sr/DSR;this.rr=r;
this.ri=RV_IN.map(n=>{const b=new Float32Array(p2(Math.round(n*r)+4));return b;});this.rn=RV_IN.map(n=>Math.round(n*r));
this.rl=RV_B.map(n=>new Float32Array(p2(Math.ceil((n+34)*r)+4)));
this.rlen=new Float64Array(8);this.rg=new Float64Array(4);this.rtl=new Int32Array(7);this.rtr=new Int32Array(7);this.rsize(1);
}
this.st=new Float64Array(16);
this.w=1<<20;this.ph=0;this.lfs=0;this.lfc=1;this.tCur=0;this.tTgt=0;this.tStep=0;this.t0=0;
this.clear();
}
clear(){
if(this.kind===1){this.cb[0].fill(0);this.cb[1].fill(0);this.ap.fill(0);this.fb.fill(0);}
else{this.db[0].fill(0);this.db[1].fill(0);for(const b of this.ri)b.fill(0);for(const b of this.rl)b.fill(0);}
this.st.fill(0);this.w=1<<20;this.ph=0;this.lfs=0;this.lfc=1;this.tCur=0;this.tTgt=0;this.tStep=0;this.t0=0;this.e=0;this.apA=0;this.apC=0;this.inR=0;this.inN=Math.round(.03*this.sr);
}
set(fam,n){this.fam=fam;this.n=n;this.clear();if(fam==='RV')this.rsize(rvSize(n));}
rsize(z){const r=this.rr;for(let k=0;k<8;k++)this.rlen[k]=RV_B[k]*r*z;for(let k=0;k<7;k++){this.rtl[k]=Math.round(RV_TL[k]*r*z);this.rtr[k]=Math.round(RV_TR[k]*r*z);}}
copyHist(o){
if(this.kind===1){this.cb[0].set(o.cb[0]);this.cb[1].set(o.cb[1]);}
else{this.db[0].set(o.db[0]);this.db[1].set(o.db[1]);for(let k=0;k<4;k++)this.ri[k].set(o.ri[k]);for(let k=0;k<8;k++)this.rl[k].set(o.rl[k]);}
this.w=o.w;
}
run(xL,xR,yL,yR,i,e,P){
const f=this.fam,n=this.n,sr=this.sr;let en=0;
if(this.kind===1&&!(f==='CH'&&n<=14)){
const b0=this.cb[0],b1=this.cb[1];let wi=this.w;for(let j=i;j<e;j++){b0[wi&1023]=xL[j];b1[wi&1023]=xR[j];wi++;}this.w=wi>0x3f000000?wi-0x20000000:wi;
}
if(f==='CH'&&n<=14){
const hz=FX_CH[n-1][0],dep=FX_CH[n-1][1],w=2*Math.PI*hz/sr,b0=this.cb[0],b1=this.cb[1];
let s=this.lfs,c=this.lfc,wi=this.w;
for(;i<e;i++){
s+=w*c;c-=w*s;
let gi=1;if(this.inR>0){gi=1-this.inR/this.inN;this.inR--;}
b0[wi&1023]=xL[i]*gi;b1[wi&1023]=xR[i]*gi;
const dl=(7+dep*s)*sr/1000,dr=(7+dep*c)*sr/1000;
let p=wi-dl,k=Math.floor(p),fr=p-k;const a=b0[k&1023]*(1-fr)+b0[(k+1)&1023]*fr;
p=wi-dr;k=Math.floor(p);fr=p-k;const b=b1[k&1023]*(1-fr)+b1[(k+1)&1023]*fr;
yL[i]=a;yR[i]=b;en+=a*a+b*b;wi++;
}
const m=Math.sqrt(s*s+c*c);this.lfs=s/m;this.lfc=c/m;this.w=wi>0x3f000000?wi-0x20000000:wi;
}else if(f==='CH'){
const hz=n===15? .25:.8,fbk=n===15? .3:.5,w=2*Math.PI*hz/sr,A=this.ap,F=this.fb,LN15=Math.log(15);
let s=this.lfs,c=this.lfc,a=this.apA,da=0,cnt=this.apC;
let A0=A[0],A1=A[1],A2=A[2],A3=A[3],A4=A[4],A5=A[5],B0=A[6],B1=A[7],B2=A[8],B3=A[9],B4=A[10],B5=A[11],fl=F[0],fr=F[1];
for(;i<e;i++){
s+=w*c;c-=w*s;
if(cnt<=0){const fc=200*Math.exp(LN15*(1+s)/2),t=Math.tan(Math.PI*fc/sr),an=(t-1)/(t+1);if(this.apA===0&&a===0)a=an;da=(an-a)/8;cnt=8;}
a+=da;cnt--;
const xl=xL[i],xr=xR[i];
let u=xl+fbk*fl,y;
y=a*u+A0;A0=u-a*y;u=y;y=a*u+A1;A1=u-a*y;u=y;y=a*u+A2;A2=u-a*y;u=y;
y=a*u+A3;A3=u-a*y;u=y;y=a*u+A4;A4=u-a*y;u=y;y=a*u+A5;A5=u-a*y;u=y;fl=u;
let v=xr+fbk*fr;
y=a*v+B0;B0=v-a*y;v=y;y=a*v+B1;B1=v-a*y;v=y;y=a*v+B2;B2=v-a*y;v=y;
y=a*v+B3;B3=v-a*y;v=y;y=a*v+B4;B4=v-a*y;v=y;y=a*v+B5;B5=v-a*y;v=y;fr=v;
const ol=.5*xl+.5*u,or=.5*xr+.5*v;yL[i]=ol;yR[i]=or;en+=ol*ol+or*or;
}
A[0]=A0;A[1]=A1;A[2]=A2;A[3]=A3;A[4]=A4;A[5]=A5;A[6]=B0;A[7]=B1;A[8]=B2;A[9]=B3;A[10]=B4;A[11]=B5;F[0]=fl;F[1]=fr;
this.apA=a+da*cnt;this.apC=0;
const m=Math.sqrt(s*s+c*c);this.lfs=s/m;this.lfc=c/m;
}else if(f==='DT'){
const g=Math.pow(10,2*n/20),off=n%2?0:.25,go=g*off,t0=go/Math.sqrt(1+go*go),comp=1/(1+.1*n),Q=this.st;
const fl=Math.min(12000*Math.pow(.8,Math.floor((n-1)/2)),.45*sr),al=1-Math.exp(-2*Math.PI*fl/sr),dcR=Math.exp(-2*Math.PI*5/sr);
let ul=Q[0],ur=Q[1],Fl=Math.sqrt(1+ul*ul),Fr=Math.sqrt(1+ur*ur),ll=Q[2],lr=Q[3],dxl=Q[4],dxr=Q[5],dyl=Q[6],dyr=Q[7];
for(;i<e;i++){
const a=g*xL[i]+go,b=g*xR[i]+go,Fa=Math.sqrt(1+a*a),Fb=Math.sqrt(1+b*b);
let ya,yb,d=a-ul;
if(d>1e-5||d<-1e-5)ya=(Fa-Fl)/d;else{const mm=.5*(a+ul);ya=mm/Math.sqrt(1+mm*mm);}
d=b-ur;if(d>1e-5||d<-1e-5)yb=(Fb-Fr)/d;else{const mm=.5*(b+ur);yb=mm/Math.sqrt(1+mm*mm);}
ul=a;ur=b;Fl=Fa;Fr=Fb;
ya=(ya-t0)*comp;yb=(yb-t0)*comp;
ll+=al*(ya-ll);lr+=al*(yb-lr);ya=ll;yb=lr;
if(off){let z=ya-dxl+dcR*dyl;dxl=ya;dyl=z;ya=z;z=yb-dxr+dcR*dyr;dxr=yb;dyr=z;yb=z;}
yL[i]=ya;yR[i]=yb;en+=ya*ya+yb*yb;
}
Q[0]=ul;Q[1]=ur;Q[2]=ll;Q[3]=lr;Q[4]=dxl;Q[5]=dxr;Q[6]=Math.abs(dyl)<1e-15?0:dyl;Q[7]=Math.abs(dyr)<1e-15?0:dyr;
}else if(f==='BC'){
const k=n>8?n-8:n,T=FX_BC[k-1],bits=T[0],rate0=T[1]?T[1]*sr:T[2],q=Math.pow(2,bits-1),iq=1/q,Q=this.st,lp=k%2===0;
const fc=Math.min(.45*rate0,.45*sr),g1=Math.tan(Math.PI*fc/sr),A1=1/(1+g1*(g1+Math.SQRT2)),A2=g1*A1,A3=g1*A2,inc0=rate0/sr,tri=n>8,dph=.3/sr;
let ph=Q[0],hl=Q[1],hr=Q[2],s1=Q[3],s2=Q[4],s3=Q[5],s4=Q[6],tp=this.ph;
for(;i<e;i++){
let inc=inc0;
if(tri){tp+=dph;if(tp>=1)tp-=1;inc=inc0*(1+.5*(tp<.5?4*tp-1:3-4*tp));}
ph+=inc;if(ph>=1){ph-=Math.floor(ph);hl=Math.round(xL[i]*q)*iq;hr=Math.round(xR[i]*q)*iq;}
let a=hl,b=hr;
if(lp){
let v3=a-s2,v1=A1*s1+A2*v3,v2=s2+A2*s1+A3*v3;s1=2*v1-s1;s2=2*v2-s2;a=v2;
v3=b-s4;v1=A1*s3+A2*v3;v2=s4+A2*s3+A3*v3;s3=2*v1-s3;s4=2*v2-s4;b=v2;
}
yL[i]=a;yR[i]=b;en+=a*a+b*b;
}
Q[0]=ph;Q[1]=hl;Q[2]=hr;Q[3]=s1;Q[4]=s2;Q[5]=s3;Q[6]=s4;this.ph=tp;
}else if(f==='RM'){
const inc=.4*Math.pow(2,.84*(n-1))/sr;let ph=this.ph;
for(;i<e;i++){const w=2*Math.PI*ph,a=xL[i]*Math.sin(w),b=xR[i]*-Math.cos(w);yL[i]=a;yR[i]=b;en+=a*a+b*b;ph+=inc;if(ph>=1)ph-=1;}
this.ph=ph;
}else if(f==='DL'){
const want=Math.min(1.04*sr,(P.sy&&n<=8?dlSync(n,Math.min(400,Math.max(20,+P.bpm||120))):dlMs(n)/1000)*sr),fbk=n<=6? .45:n<=10? .6:.75,lp=n<=6,pp=n<=4;
if(this.tCur<=0){this.tCur=want;this.tTgt=want;this.tStep=0;}
if(want!==this.tTgt){this.t0=this.tCur;this.tTgt=want;this.tStep=1;}
const al=1-Math.exp(-2*Math.PI*5000/sr),Q=this.st,B0=this.db[0],B1=this.db[1],m=this.dm,gn=Math.round(.05*sr);
let wi=this.w,t=this.tCur;
for(;i<e;i++){
if(this.tStep>0){const x=this.tStep/gn;t=x>=1?want:this.t0+(want-this.t0)*.5*(1-Math.cos(Math.PI*x));this.tStep=x>=1?0:this.tStep+1;}
let p=wi-t,k=Math.floor(p),fr=p-k;
const a=B0[k&m]*(1-fr)+B0[(k+1)&m]*fr,b=B1[k&m]*(1-fr)+B1[(k+1)&m]*fr;
let fa=a,fb_=b;
if(lp){Q[0]+=al*(a-Q[0]);Q[1]+=al*(b-Q[1]);fa=Q[0];fb_=Q[1];}
if(fa<1e-15&&fa>-1e-15)fa=0;if(fb_<1e-15&&fb_>-1e-15)fb_=0;
let gi=1;if(this.inR>0){gi=1-this.inR/this.inN;this.inR--;}
if(pp){B0[wi&m]=.5*(xL[i]+xR[i])*gi+fbk*fb_;B1[wi&m]=fbk*fa;}
else{B0[wi&m]=xL[i]*gi+fbk*fa;B1[wi&m]=xR[i]*gi+fbk*fb_;}
yL[i]=a;yR[i]=b;en+=a*a+b*b;wi++;
}
this.tCur=t;this.w=wi>0x3f000000?wi-0x20000000:wi;
}else if(f==='RV'){
en=this.reverb(xL,xR,yL,yR,i,e,rvT(n)*RV_CAL[n-1]);
}else{for(;i<e;i++){yL[i]=0;yR[i]=0;}}
this.e=en;
}
reverb(xL,xR,yL,yR,i,e,rt){
const sr=this.sr,r=this.rr,Q=this.st,kd=-3/(sr*rt),I=this.ri,N=this.rn,Lb=this.rl,len=this.rlen,g=this.rg;
g[0]=Math.pow(10,kd*(len[0]+len[1]));g[1]=Math.pow(10,kd*(len[2]+len[3]));g[2]=Math.pow(10,kd*(len[4]+len[5]));g[3]=Math.pow(10,kd*(len[6]+len[7]));
const dampA=1-Math.exp(-2*Math.PI*Math.min(7000,.45*sr)/sr),lowA=1-Math.exp(-2*Math.PI*70/sr),bwA=1-Math.exp(-2*Math.PI*Math.min(12000,.45*sr)/sr);
const exc=.5*16*r,lw=2*Math.PI*(.35+.65*.5)/sr,dd1=-.7,dd2=.5,rd=rdB,at=atB,tl=this.rtl,tr=this.rtr;
const AP1=Lb[0],D1=Lb[1],AP2=Lb[2],D2=Lb[3],AP3=Lb[4],D3=Lb[5],AP4=Lb[6],D4=Lb[7];
let w=this.w,s=this.lfs,c=this.lfc,lpL=Q[0],lpR=Q[1],hpL=Q[2],hpR=Q[3],bw=Q[4],en=0;
for(;i<e;i++){
s+=lw*c;c-=lw*s;
let x=.5*(xL[i]+xR[i]);if(this.inR>0){x*=1-this.inR/this.inN;this.inR--;}bw+=bwA*(x-bw);x=bw;
let d,v;
for(let k=0;k<4;k++){const b=I[k],m=b.length-1,gg=k<2? .75:.625;d=b[(w-N[k])&m];v=x-gg*d;b[w&m]=v;x=d+gg*v;}
x+=(w&1)?1e-20:-1e-20;
const fR=rd(D4,w-len[7])*g[3],fL=rd(D2,w-len[3])*g[1];
let a=x+fR;
d=rd(AP1,w-(len[0]+exc*(1+s)));v=a-dd1*d;AP1[w&(AP1.length-1)]=v;a=d+dd1*v;
D1[w&(D1.length-1)]=a;a=rd(D1,w-len[1])*g[0];
lpL+=dampA*(a-lpL);a=lpL;hpL+=lowA*(a-hpL);a-=hpL;
d=rd(AP2,w-len[2]);v=a-dd2*d;AP2[w&(AP2.length-1)]=v;a=d+dd2*v;D2[w&(D2.length-1)]=a;
let b=x+fL;
d=rd(AP3,w-(len[4]+exc*(1+c)));v=b-dd1*d;AP3[w&(AP3.length-1)]=v;b=d+dd1*v;
D3[w&(D3.length-1)]=b;b=rd(D3,w-len[5])*g[2];
lpR+=dampA*(b-lpR);b=lpR;hpR+=lowA*(b-hpR);b-=hpR;
d=rd(AP4,w-len[6]);v=b-dd2*d;AP4[w&(AP4.length-1)]=v;b=d+dd2*v;D4[w&(D4.length-1)]=b;
const yl=at(D3,w-tl[0])+at(D3,w-tl[1])-at(AP4,w-tl[2])+at(D4,w-tl[3])-at(D1,w-tl[4])-at(AP2,w-tl[5])-at(D2,w-tl[6]);
const yr=at(D1,w-tr[0])+at(D1,w-tr[1])-at(AP2,w-tr[2])+at(D2,w-tr[3])-at(D3,w-tr[4])-at(AP4,w-tr[5])-at(D4,w-tr[6]);
const ol=(yl+yr)*.3+(yl-yr)*.3,or=(yl+yr)*.3-(yl-yr)*.3;
yL[i]=ol;yR[i]=or;en+=ol*ol+or*or;w++;
}
if(w>0x3f000000)w-=0x20000000;
const m=Math.sqrt(s*s+c*c);this.lfs=s/m;this.lfc=c/m;this.w=w;Q[0]=lpL;Q[1]=lpR;Q[2]=hpL;Q[3]=hpR;Q[4]=bw;
return en;
}
}
function nearZ(L,R,k){const l=L[k],r=R[k];return l<1e-5&&l>-1e-5&&r<1e-5&&r>-1e-5;}
class FxSlot{
constructor(kind,sr){
this.kind=kind;this.sr=sr;this.u=[new FxUnit(kind,sr),new FxUnit(kind,sr)];this.cur=0;this.type='';this.pend='';
this.xf=0;this.xn=Math.round(.03*sr);
this.wL=new Float32Array(128);this.wR=new Float32Array(128);this.oL=new Float32Array(128);this.oR=new Float32Array(128);
this.quiet=1e9;this.kill=0;this.kn=Math.round(.01*sr);this.par={sy:0,bpm:120};this.silN=1e12;this.mute=0;
this.bc=0;this.bs=1/Math.round(.005*sr);
this.byp=true;this.lz=true;
}
grow(N){if(this.wL.length<N){this.wL=new Float32Array(N);this.wR=new Float32Array(N);this.oL=new Float32Array(N);this.oR=new Float32Array(N);}}
clear(){this.u[0].clear();this.u[1].clear();this.xf=0;this.quiet=1e9;this.silN=1e12;this.mute=0;this.kill=0;this.pend='';}
tailN(){
const U=this.u[this.cur],n=U.n,sr=this.sr;
if(U.fam==='DL'){const fb=n<=6? .45:n<=10? .6:.75,t=Math.max(U.tCur/sr,dlMs(n)/1000);return((1+140/-(20*Math.log10(fb)))*t+.05)*sr;}
if(U.fam==='RV')return 8*Math.pow(.3/8,(n-1)/15)*140/60*1.5*sr;
return.03*sr;
}
setType(t){
if(t===this.type){this.pend='';return;}
if(this.xf>0){this.pend=t;return;}
const fam=t.slice(0,2),n=+t.slice(2)|0;
if(!this.type||this.quiet>4||this.byp){this.u[this.cur].set(fam,n);this.type=t;this.xf=0;return;}
const nx=1-this.cur,old=this.u[this.cur];this.u[nx].set(fam,n);if(old.fam===fam&&this.kind===1)this.u[nx].copyHist(old);else this.u[nx].inR=this.xn;this.cur=nx;this.type=t;this.xf=this.xn;
}
process(L,R,i,e,b){
if(this.mute>0){
this.mute-=e-i;if(this.mute<=0){this.mute=0;this.u[this.cur].inR=this.xn;}return;
}
if(b<=0&&this.bc<=0&&this.xf===0){
if(!this.byp){this.clear();this.byp=true;}
this.lz=nearZ(L,R,e-1);
return;
}
if(this.byp){this.byp=false;this.quiet=0;this.silN=0;if(this.lz)this.bc=b;else this.u[this.cur].inR=this.xn;}
let peak=0;for(let j=i;j<e;j++)if(L[j]!==0||R[j]!==0){peak=1;break;}
if(peak)this.silN=0;else this.silN+=e-i;
if(this.kill===0&&!peak&&this.quiet>4&&this.xf===0&&this.bc===b&&this.silN>this.tailN())return;
this.grow(e);
const U=this.u[this.cur],wL=this.wL,wR=this.wR;
U.run(L,R,wL,wR,i,e,this.par);
let en=U.e;
if(this.xf>0){
const O=this.u[1-this.cur],oL=this.oL,oR=this.oR;O.run(L,R,oL,oR,i,e,this.par);
for(let j=i;j<e;j++){const x=this.xf>0?this.xf/this.xn:0;if(this.xf>0)this.xf--;wL[j]=wL[j]*(1-x)+oL[j]*x;wR[j]=wR[j]*(1-x)+oR[j]*x;}
en+=O.e;
if(this.xf===0&&this.pend){const t=this.pend;this.pend='';this.setType(t);}
}
const bs=this.bs;let bc=this.bc;
if(this.kill>0){
for(let j=i;j<e;j++){const k=this.kill>0?this.kill/this.kn:0;if(this.kill>0)this.kill--;L[j]=L[j]*(1-bc)+wL[j]*bc*k;R[j]=R[j]*(1-bc)+wR[j]*bc*k;}
if(this.kill<=0){this.clear();this.mute=Math.round(.05*this.sr);}
return;
}
if(bc===b){const d=1-b;for(let j=i;j<e;j++){L[j]=L[j]*d+wL[j]*b;R[j]=R[j]*d+wR[j]*b;}}
else for(let j=i;j<e;j++){bc=bc<b?Math.min(b,bc+bs):Math.max(b,bc-bs);L[j]=L[j]*(1-bc)+wL[j]*bc;R[j]=R[j]*(1-bc)+wR[j]*bc;}
this.bc=bc;
this.quiet=!peak&&en<1e-14*(e-i+1)?this.quiet+1:0;
}
asleep(){return this.byp||(this.mute===0&&this.xf===0&&this.kill===0&&this.quiet>4&&(this.silN>1e11||this.silN>this.tailN()));}
panic(){if(this.asleep()){this.clear();this.byp=true;this.bc=0;this.lz=true;}else this.kill=this.kn;}
}
class Voice{
constructor(k,hl){
this.k=k;this.on=false;this.ghost=false;this.id=-1;this.n=60;this.vel=0;this.velC=0;this.pg=0;this.gate=false;this.ord=0;this.relOrd=0;
this.key=-1;this.susHeld=false;this.fq=1;
this.M1=7;this.b1=3;this.M2=7;this.b2=3;
this.X1=0;this.xb1=0;this.xw1=0;this.xd1=0;this.X2=0;this.xb2=0;this.xw2=0;this.xd2=0;
this.u1=7;this.u2=7;this.ux1=7;this.ux2=7;
this.Z=new Int32Array(5);this.D=new Float64Array(24);
this.fm=0;
this.es=new Int8Array(4);this.el=new Float64Array(4);this.et=new Float64Array(4);this.eq=new Float64Array(4);
this.pr=new Float64Array(4);
this.ds1=0;this.ds2=0;this.dm1=0;this.dm2=0;this.dpT=0;
this.H=new Float64Array(4);this.H[3]=-1e9;
this.vm=new Float64Array(NT);
this.vVol=1;this.vFeg=1;this.vPeg=1;this.vAtk=1;
this.pan0=0;
this.quiet=0;this.kill=0;this.paraRel=false;this.now=false;
this.I=new Int32Array(5);this.C=new Int32Array(5);
this.hl=hl;this.hb=new Float64Array(2*hl);this.hp=0;
}
get gld(){return this.H[2];}
}
class PState{
constructor(){
this.lph=new Float64Array(2);this.lphP=new Float64Array(2);this.lrndP=new Float64Array(2);this.lite=0;this.lv=new Float64Array(2);this.lsp=new Float64Array(2).fill(-1);this.lf=new Float64Array(2);this.lrnd=new Float64Array(2);this.lrng=new Int32Array(2);
this.lt=0;
this.mod=new Float64Array(NT);
this.lfoA=new Float64Array(8);
this.es=new Int8Array(4);this.el=new Float64Array(4);this.et=new Float64Array(4);this.eq=new Float64Array(4);
this.dlyOff=new Uint8Array(2);this.panAlt=1;this.lastP=-1e9;
this.keys=[];
}
}
function ksm2X(T){return T>0?15*Math.log(T/.002)/Math.log(7500):0;}
function ksm2Kx(x){const pe=typeof x.pe==='number'&&x.pe===x.pe&&Math.abs(x.pe)<=48?x.pe:null,ta=Array.isArray(x.ta)&&x.ta.length===3?x.ta:null,tf=Array.isArray(x.tf)&&x.tf.length===3?x.tf:null;return pe===null&&!ta&&!tf?null:{pe,ta,tf};}
function ksm2E(v,P){
if(v.kE&&v.kEP===P)return v.kE;
const x=v.kx,f=(E,t)=>{if(!t)return E;const o=Object.assign({},E);if(t[0]>0)o.a=ksm2X(t[0]);if(t[1]>0)o.d=ksm2X(t[1]);if(t[2]>0)o.r=ksm2X(t[2]);return o;};
v.kE=[f(P.o1.e,x.ta),f(P.o2.e,x.ta),f(P.n.e,x.ta),f(P.f.e,x.tf)];v.kEP=P;return v.kE;
}
class BmProc extends AudioWorkletProcessor{
constructor(opt){
super();
const sr=sampleRate;this.sr=sr;
this.ctlN=Math.round(sr/1000);
this.dt=this.ctlN/sr;
this.hbT=sr<46000?HB31:HB27;this.hl=4*this.hbT.length-1;
this.comp=sr<46000?-0.082923:-0.076902;
this.dcR=Math.exp(-2*Math.PI*8/sr);
this.P=[this.prog(null),null];this.ly=lyInit();this.gl=glInit();
this.lyS=new Float64Array(2);this.lyS[0]=.5;this.lyG=0;
this.tq=new Float64Array(8);
this.S=[new PState(),new PState()];
this.NV=12;this.V=[];for(let k=0;k<18;k++)this.V.push(new Voice(k,this.hl));
for(const v of this.V)this.clearVoice(v);
this.q=[];this.late=0;this.ord=0;this.noteCnt=0;this.seed=0x9e3779b9;this.fi=0;this.keepEl=new Float64Array(4);this.stole=false;this.endR=new Float64Array(512).fill(-1);this.endP=0;
this.frame=0;this.qn=0;this.busy=0;this.busyN=0;this.qMax=0;this.lastRep=0;
this.hasPerf=typeof performance!=='undefined'&&typeof performance.now==='function';
this.cT=new Float64Array(3);this.cV=new Float64Array(3);this.cS=new Float64Array(3);this.cMoved=new Uint8Array(3);
this.sus=false;this.lim=0;this.trRun=false;this.bpm=120;
this.gc=0;this.idle=false;
this.smN=0;this.sm=[];for(let k=0;k<48;k++)this.sm.push({o:null,k:'',a:0,b:0,i:0});
this.tapOn=false;this.tapAll=false;this.tapK='';this.tapBuf=null;this.tapN=0;this.tapV=-1;
this.fx1=[new FxSlot(1,sr),new FxSlot(1,sr)];this.fx2=new FxSlot(2,sr);
this.pbL=[new Float32Array(128),new Float32Array(128)];this.pbR=[new Float32Array(128),new Float32Array(128)];
this.prep(0);this.lfoReset(this.S[0]);this.lfoReset(this.S[1]);
this.port.onmessage=e=>this.msg(e.data);
}
prog(p){return fill(progInit(),p);}
prep(pi){
const P=this.P[pi];if(!P)return;
const D=P.__d||(P.__d={mo:0,w:new Int8Array(2),td:new Float64Array(3),fm:0,slots:{v:new Float64Array(8),mw:new Float64Array(8),at:new Float64Array(8),l1:new Float64Array(8),l2:new Float64Array(8)}});
D.mo=Math.max(0,MODES.indexOf(P.g.mo));D.w[0]=Math.max(0,WAVES.indexOf(P.l1.w));D.w[1]=Math.max(0,WAVES.indexOf(P.l2.w));
this.slotFill(D.slots.v,P.mo.v,OKS.v);this.slotFill(D.slots.mw,P.mo.mw,OKS.mw);this.slotFill(D.slots.at,P.mo.at,OKS.mw);this.slotFill(D.slots.l1,P.l1.t,OKS.lfo);this.slotFill(D.slots.l2,P.l2.t,OKS.lfo);
D.fm=FMODE[P.f.md]==null?0:FMODE[P.f.md];
D.td[0]=TD(P.o1.dv);D.td[1]=TD(P.o2.dv);D.td[2]=TD(P.pe.dv);
const ft=(t,fams)=>{if(typeof t!=='string'||t.length<3)return[-1,0];const fi=fams.indexOf(t.slice(0,2)),n=+t.slice(2)|0;return fi<0||n<1||n>16||String(n)!==t.slice(2)?[-1,0]:[FXF.indexOf(t.slice(0,2)),n];};
const a=ft(P.fx.t1,FAM1),b=ft(P.fx.t2,FAM2);D.f1=a[0];D.n1=a[1];D.f2=b[0];D.n2=b[1];
}
slotFill(o,arr,ok){for(let i=0;i<4;i++){const s=Array.isArray(arr)?arr[i]:null,t=s?TI[s[0]]:undefined;o[2*i]=t!==undefined&&ok[t]?t:-1;o[2*i+1]=s?num(s[1],0):0;}}
msg(m){
if(!m||typeof m!=='object')return;
const now=currentTime;
switch(m.t){
case'prog':{const k=m.ab==='b'?1:0;this.P[k]=m.p?this.prog(m.p):(k?null:this.prog(null));this.prep(k);this.progChanged(k);break;}
case'set':this.set(m.ab,String(m.k||''),m.v);break;
case'ly':this.ly=fill(lyInit(),m.p);this.lyNew();break;
case'gl':this.gl=fill(glInit(),m.p);break;
case'on':for(const x of m.list||[]){const at=num(x.at,0);if(at<now-1/this.sr)this.late++;this.q.push({k:1,at,n:num(x.n,60),v:num(x.v,.8),d:x.d|0,id:x.id==null?-1:x.id,fq:typeof x.fc==='number'&&Math.abs(x.fc)<=96?Math.pow(2,x.fc/12):1,kx:ksm2Kx(x)});}this.sortQ();break;
case'off':for(const x of m.list||[]){
if(x.kill&&x.id!=null&&x.id>=0){let j=0,hit=false;for(let i=0;i<this.q.length;i++){const e=this.q[i];if(e.id===x.id&&(e.k===1||e.k===2||e.k===3)){if(e.k===1)hit=true;continue;}this.q[j++]=e;}this.q.length=j;if(hit)continue;}
this.q.push({k:2,at:num(x.at,0),n:num(x.n,60),id:x.id==null?-1:x.id,tau:num(x.tau,0),kill:x.kill?1:0});}this.sortQ();break;
case'rt':for(const x of m.list||[])this.q.push({k:3,at:num(x.at,0),n:num(x.n,60),to:num(x.to,60),id:x.id==null?-1:x.id});this.sortQ();break;
case'ctl':this.ctl(m);break;
case'tr':{const run=!!m.run;if(m.bpm)this.bpm=clamp(+m.bpm||120,20,400);if(run){this.q.push({k:6,at:num(m.at,now)});this.sortQ();}this.trRun=run;break;}
case'bpm':this.bpm=clamp(+m.bpm||this.bpm,20,400);break;
case'stop':this.q.push({k:4,at:num(m.at,0),tau:num(m.tau,.02)});this.sortQ();break;
case'panic':this.q.length=0;for(const v of this.V)if(v.on)this.fadeOut(v,.003);for(const S of this.S){this.endKeys(S);S.keys.length=0;S.es.fill(0);S.el.fill(0);S.eq.fill(0);}this.sus=false;this.fx1[0].panic();this.fx1[1].panic();this.fx2.panic();break;
case'reset':this.reset();break;
case'lim':this.lim=m.level|0;break;
case'seed':this.seed=(m.v>>>0)||0x9e3779b9;break;
case'ping':this.port.postMessage({t:'pong',id:m.id});break;
case'tap':this.tap(m);break;
}
}
sortQ(){this.q.sort(QORD);}
progChanged(pi){
const P=this.P[pi];if(!P)return;
for(const v of this.V)if(v.on&&!v.ghost&&v.pg===pi){this.maskTurn(v,1,clamp(Math.round(P.o1.m),0,511));this.maskTurn(v,2,clamp(Math.round(P.o2.m),0,511));}
}
set(ab,k,v){
if(ab==='ly'){const o=Object.assign({},this.ly);o[k]=v;this.ly=fill(lyInit(),o);this.lyNew();return;}
if(ab==='gl'){const old=this.gl[k],o=Object.assign({},this.gl);o[k]=v;const nw=fill(glInit(),o);const x=nw[k];this.gl[k]=old;
if(typeof old==='number'&&typeof x==='number'&&!NOSM[k])this.smooth(this.gl,k,old,x);else this.gl[k]=x;return;}
const pi=ab==='b'?1:0,P=this.P[pi];if(!P)return;
const ks=k.split('.');let o=P;
for(let i=0;i<ks.length-1&&o;i++)o=o[ks[i]];
if(!o||typeof o!=='object')return;
const last=ks[ks.length-1],old=o[last];
if(typeof old==='number'){
const x=+v;if(!isFinite(x))return;
if(last==='m'&&(ks[0]==='o1'||ks[0]==='o2')&&ks.length===2){
o[last]=x;const w=ks[0]==='o1'?1:2,m=clamp(Math.round(x),0,511);
for(const vc of this.V)if(vc.on&&!vc.ghost&&vc.pg===pi)this.maskTurn(vc,w,m);
}else if(NOSM[last]||ks[0]==='ar'||(ks[0]==='fx'&&last!=='b1'&&last!=='b2'))o[last]=x;
else this.smooth(o,last,old,x);
}else if(typeof old==='string'){if(typeof v==='string')o[last]=v;}
else if(Array.isArray(old)&&Array.isArray(v))o[last]=v.map(x=>(Array.isArray(x)?x.slice():x));
else return;
this.prep(pi);
}
smooth(o,k,a,b){
let s=null;for(const x of this.sm)if(x.o===o&&x.k===k){s=x;break;}
if(s)a=o[k];else{for(const x of this.sm)if(!x.o){s=x;break;}}
if(!s){o[k]=b;return;}
s.o=o;s.k=k;s.a=a;s.b=b;s.i=0;this.smN++;
}
smoothStep(){
if(!this.smN)return;
let any=false,n=0;
for(let j=0;j<this.sm.length;j++){const s=this.sm[j];if(!s.o)continue;if(Array.isArray(s.o))any=true;s.i++;if(s.i>=5){s.o[s.k]=s.b;s.o=null;}else{s.o[s.k]=s.a+(s.b-s.a)*s.i/5;n++;}}
this.smN=n;
if(any){this.prep(0);this.prep(1);}
}
ctl(m){
if(Array.isArray(m.list)){for(const x of m.list){if(x.cut){const a=num(x.at,0);this.q=this.q.filter(e=>!(e.k===5&&e.c===x.k&&e.at>=a));}this.q.push({k:5,at:num(x.at,0),c:x.k,v:num(x.v,0)});}this.sortQ();return;}
if(m.bend!=null)this.ctlSet(0,clamp(num(m.bend,0),-1,1));
if(m.mw!=null)this.ctlSet(1,clamp(num(m.mw,0),0,1));
if(m.pr!=null)this.ctlSet(2,clamp(num(m.pr,0),0,1));
if(m.sus!=null)this.susSet(!!m.sus);
}
ctlSet(i,x){if(x===this.cT[i])return;this.cT[i]=x;this.cS[i]=(x-this.cV[i])/10;if(i)this.cMoved[i]=1;}
susSet(on){
this.sus=on;
if(on)return;
for(const v of this.V)if(v.on&&!v.ghost&&v.susHeld){v.susHeld=false;this.release(v);}
for(let p=0;p<2;p++){const P=this.P[p],S=this.S[p];if(P&&(P.__d.mo===4||P.__d.mo===6)&&!S.keys.length)for(let k=0;k<4;k++)if(S.es[k]){S.es[k]=4;S.et[k]=0;}}
}
reset(){
this.q.length=0;this.noteCnt=0;this.ord=0;this.trRun=false;
for(const v of this.V){if(v.on&&!v.ghost)this.endVoice(v);this.clearVoice(v);v.H[3]=-1e9;}
this.endR.fill(-1);this.endP=0;
for(let i=0;i<3;i++){this.cT[i]=0;this.cV[i]=0;this.cS[i]=0;this.cMoved[i]=0;}
for(const S of this.S){S.keys.length=0;S.panAlt=1;S.lastP=-1e9;this.lfoReset(S);S.es.fill(0);S.el.fill(0);S.et.fill(0);S.eq.fill(0);S.mod.fill(0);}
for(const s of this.sm)if(s.o){s.o[s.k]=s.b;s.o=null;}this.smN=0;
this.sus=false;this.gc=0;
for(const F of[this.fx1[0],this.fx1[1],this.fx2]){F.clear();F.type='';F.cur=0;F.byp=true;F.bc=0;F.lz=true;}
this.lyNew();
}
lfoReset(S){S.lph.fill(0);S.lv.fill(0);S.lrng[0]=0x2545f491;S.lrng[1]=0x6c8e9cf5;for(let l=0;l<2;l++){let r=S.lrng[l];r^=r<<13;r^=r>>>17;r^=r<<5;S.lrng[l]=r;S.lrnd[l]=r*4.656612873077393e-10;}S.lt=0;S.dlyOff.fill(0);S.lphP.fill(0);S.lrndP.set(S.lrnd);S.lite=0;}
clearVoice(v){
v.on=false;v.ghost=false;v.id=-1;v.key=-1;v.gate=false;v.kill=0;v.susHeld=false;v.paraRel=false;v.relOrd=0;v.endSent=false;
v.Z[0]=0;v.Z[1]=0;v.D.fill(0);v.D[11]=1;v.xw1=v.xw2=0;
v.I.fill(0);v.C.fill(0);v.hb.fill(0);v.hp=0;
v.es.fill(0);v.el.fill(0);v.et.fill(0);v.eq.fill(0);v.pr.fill(1);v.quiet=0;v.H[2]=0;v.H[1]=0;v.dpT=0;
}
tap(m){
this.tapOn=!!m.on;this.tapK=String(m.k||'ctl');this.tapAll=!!m.all;
if(this.tapOn){this.tapBuf=new Float32Array(this.tapK==='osc16'?(m.len|0)||16*4096:(m.len|0)||13*16384);this.tapN=0;this.tapV=-1;}
else if(this.tapBuf){this.port.postMessage({t:'tap',k:this.tapK,n:this.tapN,buf:this.tapBuf.slice(0,this.tapN)});this.tapBuf=null;}
}
keyPitch(n){const T=TEMP[this.gl.tm]||TEMP.et,k=Math.round(n),pc=((k%12)+12)%12;return k-pc+T[pc]/100+(n-k)+this.gl.st;}
countActive(){let a=0;for(let i=0;i<this.V.length;i++){const v=this.V[i];if(v.on&&!v.ghost)a++;}return a;}
level(v){return v.eq[0]+v.eq[1]+v.eq[2];}
pickVoice(){
const cap=this.lim>=2?6:this.lim>=1?8:this.NV;
let act=0;
for(let i=0;i<this.V.length;i++){const v=this.V[i];if(v.on&&!v.ghost)act++;}
if(act<cap)for(let i=0;i<this.NV;i++){const v=this.V[i];if(!v.on)return v;}
let best=null;
if(this.lim>0){for(const v of this.V)if(v.on&&!v.ghost&&(!best||this.level(v)<this.level(best)))best=v;}
else{
for(const v of this.V)if(v.on&&!v.ghost&&!v.gate&&(!best||v.relOrd<best.relOrd))best=v;
if(!best)for(const v of this.V)if(v.on&&!v.ghost&&(!best||v.ord<best.ord))best=v;
}
if(!best)return null;
const keep=best.H[3];this.keepEl.set(best.el);this.stole=true;this.ghostOf(best);this.clearVoice(best);best.H[3]=keep;
if(best.k>=this.NV){for(let i=0;i<this.NV;i++)if(!this.V[i].on)return this.V[i];}
return best;
}
ghostOf(v){
if(!v.on)return;
if(!v.ghost&&!this.held(v)&&!this.twin(v))this.sendEnd(v);
if(v.quiet>2&&!v.gate)return;
let g=null;for(let i=this.NV;i<this.V.length;i++)if(!this.V[i].on){g=this.V[i];break;}
if(!g){for(let i=this.NV;i<this.V.length;i++)if(!g||this.V[i].D[11]<g.D[11])g=this.V[i];}
if(!g||g===v)return;
this.copyVoice(g,v);g.ghost=true;g.gate=false;g.kill=2;g.D[11]=v.kill?v.D[11]:1;g.D[12]=g.D[11]/Math.max(1,Math.round(.003*this.sr));g.id=-1;g.endSent=true;
}
copyVoice(g,v){
g.on=true;g.fq=v.fq;g.n=v.n;g.pg=v.pg;g.vel=v.vel;g.velC=v.velC;g.M1=v.M1;g.b1=v.b1;g.M2=v.M2;g.b2=v.b2;g.fm=v.fm;
g.X1=v.X1;g.xb1=v.xb1;g.xw1=0;g.X2=v.X2;g.xb2=v.xb2;g.xw2=0;
g.Z.set(v.Z);g.D.set(v.D);g.I.set(v.I);g.C.set(v.C);g.hb.set(v.hb);g.hp=v.hp;g.eq.set(v.eq);g.es.fill(0);g.quiet=0;
}
newVoice(v,e,pg,n){
const P=this.P[pg]||this.P[0],D=P.__d;
v.on=true;v.ghost=false;v.gate=true;v.id=e.id;v.key=e.n;v.n=n;v.vel=e.v;v.pg=pg;v.ord=++this.ord;v.kill=0;v.fq=e.fq||1;v.kx=e.kx||null;v.kE=null;
v.velC=velCurve(this.gl.vc,e.v);
v.Z[2]=(Math.imul(this.seed^(++this.noteCnt),0x9e3779b1)>>>0)||1;
v.u1=clamp(Math.round(P.o1.m),0,511);v.u2=clamp(Math.round(P.o2.m),0,511);v.xw1=v.xw2=0;
this.velRoutes(v,P);v.endSent=false;
this.deltas(v,P);
for(let k=0;k<4;k++){v.es[k]=1;v.el[k]=0;v.et[k]=0;v.pr[k]=1;}
const S=this.S[pg];S.panAlt=-S.panAlt;v.pan0=S.panAlt*P.g.ps/15;
v.fm=D.fm;v.quiet=0;v.paraRel=false;v.H[2]=0;v.now=true;
}
maskD(v,D,k){const q=this.tq,ds=k?v.ds2:v.ds1,T=D.td[k],t=v.H[0];q[k]=0;if(!ds)return;if(t>=T-1e-9)return;const d=Math.abs(ds)*Math.exp(-t*LN100/T);q[k]=(ds<0?-1:1)*Math.ceil(d-1e-9);}
velRoutes(v,P){
v.vm.fill(0);v.vVol=1;v.vFeg=1;v.vPeg=1;v.vAtk=1;const s=P.__d.slots.v,vv=v.velC;
for(let i=0;i<8;i+=2){const t=s[i];if(t<0||!s[i+1])continue;const u=amtU(s[i+1]);
if(t===TI.vol)v.vVol*=Math.max(0,1-Math.abs(u)*(1-vv));else if(t===TI.feg)v.vFeg*=1+u*(vv-1);
else if(t===TI.peg)v.vPeg*=1+u*(vv-1);else if(t===TI.atk)v.vAtk*=Math.pow(2,-4*u*vv);else v.vm[t]+=u*vv*TD_[t];}
}
deltas(v,P){v.H[0]=0;v.ds1=P.o1.ds;v.ds2=P.o2.ds;v.dm1=P.o1.ds;v.dm2=P.o2.ds;v.H[1]=Math.sign(P.pe.ds)*48*Math.pow(Math.abs(P.pe.ds)/63,2)*v.vPeg;if(v.kx&&v.kx.pe!==null)v.H[1]=v.kx.pe*v.vPeg;v.dpT=0;}
glideFrom(v,from){const P=this.P[v.pg]||this.P[0];v.H[2]=P.g.po>0&&from>-1e8?from-this.keyPitch(v.n):0;}
heldIdx(S,e){for(let i=0;i<S.keys.length;i++){const k=S.keys[i];if(e.id>=0?k.id===e.id:k.n===e.n)return i;}return-1;}
takeKey(v,e){v.fq=e.fq||1;v.kx=e.kx||null;v.kE=null;v.id=e.id;v.key=e.n;v.n=e.n;v.vel=e.v;v.velC=velCurve(this.gl.vc,e.v);v.gate=true;v.susHeld=false;v.endSent=false;v.ord=++this.ord;this.velRoutes(v,this.P[v.pg]||this.P[0]);}
voiceOn(e){
const two=!!this.P[1],md=this.ly.md,d=e.d&3;
if(two&&(d===3||(d===0&&md==='lay'))){this.voiceOnPg(e,0);this.voiceOnPg(e,1);}
else if(two&&(d===2||(d===0&&md==='spl'&&e.n>=this.ly.sp)))this.voiceOnPg(e,1);
else this.voiceOnPg(e,0);
}
lyNew(){let any=false;for(const v of this.V)if(v.on)any=true;this.lyG=1;if(!any){this.lyS[0]=clamp(this.ly.bal,0,100)/100;this.lyS[1]=clamp(this.ly.pan,-100,100)/100;}}
lyGP(pg){
const q=this.tq;if(!this.P[1]||this.ly.md==='ein'){q[2]=1;q[3]=0;return;}
const b=this.lyS[0],p=this.lyS[1];q[2]=pg?b:1-b;q[3]=pg?p:-p;
}
voiceOnPg(e,pg){
const P=this.P[pg],S=this.S[pg],mo=P.__d.mo;
const legato=S.keys.length>0;
if(!legato){S.lt=0;S.dlyOff.fill(0);if(mo===4||mo===6)for(let k=0;k<4;k++){if(S.es[k]===0)S.el[k]=0;S.es[k]=1;S.et[k]=0;}}
S.keys.push({id:e.id,n:e.n,v:e.v,ord:++this.ord,ended:false,fq:e.fq||1});
const prevP=S.lastP;S.lastP=this.keyPitch(e.n);
if(mo===1||mo===3||mo===7||(mo===5&&legato)){
let v=null;for(const x of this.V)if(x.on&&!x.ghost&&x.kill===0&&x.pg===pg&&(mo!==5||x.gate)){if(!v||x.ord>v.ord)v=x;}
const restart=mo===7||(mo===3&&!legato);
if(v&&!restart){
const from=this.keyPitch(v.n)+v.H[2];
if(!v.gate)this.sendEnd(v);
this.takeKey(v,e);this.glideFrom(v,from);
if(!legato){for(let k=0;k<4;k++){v.es[k]=1;v.et[k]=0;}this.deltas(v,P);}
return;
}
let from=-1e9;
if(v){from=this.keyPitch(v.n)+v.H[2];const keep=v.H[3];this.ghostOf(v);this.clearVoice(v);v.H[3]=keep;}else{v=this.pickVoice();if(v&&mo===1)from=v.H[3];}
if(!v)return;
this.newVoice(v,e,pg,e.n);
if(legato||mo===1)this.glideFrom(v,from);
return;
}
if((mo===2||mo===6)&&legato){
let near=null;for(const x of this.V)if(x.on&&!x.ghost&&x.gate&&x.pg===pg){const d=Math.abs(x.key-e.n);if(d>=1&&d<=2&&(!near||x.ord>near.ord))near=x;}
if(near){
const from=this.keyPitch(near.n)+near.H[2],oi=this.heldIdx(S,{id:near.id,n:near.key});
if(oi>=0)S.keys.splice(oi,1);
this.sendEnd(near);
this.takeKey(near,e);this.glideFrom(near,from);
return;
}
}
this.stole=false;
const v=this.pickVoice();if(!v)return;
const from=v.H[3];
this.newVoice(v,e,pg,e.n);
if(this.stole&&mo!==8)v.el.set(this.keepEl);
if(mo===0||mo===8)this.glideFrom(v,from);
else if((mo===4||mo===6)&&legato)this.glideFrom(v,prevP);
}
release(v){
const P=this.P[v.pg]||this.P[0],mo=P.__d.mo,S=this.S[v.pg];
if(v.gate||!v.relOrd)v.relOrd=++this.ord;v.gate=false;
v.dpT=Math.sign(P.pe.de)*48*Math.pow(Math.abs(P.pe.de)/63,2);
if((mo===4||mo===6)&&S.keys.length>0){v.paraRel=true;return;}
for(let k=0;k<4;k++)if(v.es[k]){v.es[k]=4;v.et[k]=0;}
}
voiceOff(e){
for(let pg=0;pg<2;pg++){
const S=this.S[pg];const i=this.heldIdx(S,e);if(i<0)continue;
const key=S.keys[i];S.keys.splice(i,1);
const P=this.P[pg]||this.P[0],mo=P.__d.mo;
let v=null;for(const x of this.V)if(x.on&&!x.ghost&&x.pg===pg&&x.gate&&(key.id>=0?x.id===key.id:x.key===key.n)){v=x;break;}
if(!v){
this.endId(key.n,key.id);
if(!S.keys.length&&(mo===4||mo===6)&&!this.sus)for(let k=0;k<4;k++)if(S.es[k]){S.es[k]=4;S.et[k]=0;}
continue;
}
if((mo===1||mo===3||mo===7||mo===5)&&S.keys.length&&!e.kill&&!(e.tau>0)){
let mono=true;if(mo===5){let n=0;for(const x of this.V)if(x.on&&!x.ghost&&x.gate&&x.pg===pg)n++;mono=n===1;}
if(mono){
const k2=S.keys[S.keys.length-1],from=this.keyPitch(v.n)+v.H[2];
this.sendEnd(v);
v.id=k2.id;v.key=k2.n;v.n=k2.n;v.fq=k2.fq||1;this.glideFrom(v,from);
continue;
}
}
if(e.kill)this.fadeOut(v,.001);
else if(e.tau>0)this.fadeOut(v,e.tau);
else if(this.sus){v.gate=false;v.susHeld=true;v.relOrd=++this.ord;}
else this.release(v);
if(!S.keys.length&&(mo===4||mo===6)&&!this.sus)for(let k=0;k<4;k++)if(S.es[k]){S.es[k]=4;S.et[k]=0;}
}
}
fadeOut(v,tau){if(v.gate||!v.relOrd)v.relOrd=++this.ord;v.gate=false;v.susHeld=false;v.kill=v.kill===2?2:1;if(v.kill===1)v.D[12]=Math.exp(-1/(Math.max(tau,1e-4)*this.sr));}
maskTurn(v,w,m){
const n=Math.round(.01*this.sr);
if(w===1){if(m===v.u1)return;v.ux1=v.u1;v.u1=m;v.xw1=1;v.xd1=1/n;}
else{if(m===v.u2)return;v.ux2=v.u2;v.u2=m;v.xw2=1;v.xd2=1/n;}
this.masks(v,this.S[v.pg].mod);
}
ev(e){
if(e.k===1){this.voiceOn(e);for(const v of this.V)if(v.now){v.now=false;if(v.on)this.ctlVoice(v);}}
else if(e.k===2)this.voiceOff(e);
else if(e.k===3){for(const v of this.V)if(v.on&&!v.ghost&&(e.id>=0?v.id===e.id:v.n===e.n)){v.n=e.to;v.key=e.to;}for(const S of this.S){const i=this.heldIdx(S,e);if(i>=0)S.keys[i].n=e.to;}}
else if(e.k===4){for(const v of this.V)if(v.on)this.fadeOut(v,e.tau);for(const S of this.S){this.endKeys(S);S.keys.length=0;for(let k=0;k<4;k++)if(S.es[k]){S.es[k]=4;S.et[k]=0;}}}
else if(e.k===5){const i=e.c==='bd'?0:e.c==='mw'?1:e.c==='at'?2:-1;if(i>=0)this.ctlSet(i,i?clamp(e.v,0,1):clamp(e.v,-1,1));else if(e.c==='sus')this.susSet(e.v>=.5);}
else if(e.k===6){for(const S of this.S)this.lfoReset(S);this.gc=0;}
}
envStep(es,el,et,k,E,q){
const tsc=this.tq[4],atk=this.tq[5];
const dt=this.dt;let st=es[k],l=el[k];
if(st===1){const T=TX(E.a)*tsc*atk;l=T<=0?1:l+dt/T;if(l>=1){l=1;st=2;et[k]=0;}}
else if(st===2){
const S=(E.s/15)*(E.s/15),T=TX(E.d)*tsc;
if(T<=0){l=S;et[k]=1e9;}else{l=S+(l-S)*Math.exp(-dt*LN1000/T);et[k]+=dt;}
if(et[k]>=T-1e-9){if(E.lp){st=1;et[k]=0;}else{st=3;l=S;}}
}else if(st===3){l=(E.s/15)*(E.s/15);}
else if(st===4){const T=TX(E.r)*tsc;l=T<=0?0:l*Math.exp(-dt*LN1000/T);if(l<1e-6){l=0;st=0;}}
es[k]=st;el[k]=l;
q[k]=Math.round(l*1024)/1024;
}
masks(v,mod){
const vm=v.vm;
let m=clamp(Math.round(v.u1+v.dm1+mod[9]+mod[10]+vm[9]),0,511);if(m!==v.M1){v.M1=m;v.b1=bitsOf(m);}
m=clamp(Math.round(v.u2+v.dm2+mod[9]+mod[11]+vm[9]),0,511);if(m!==v.M2){v.M2=m;v.b2=bitsOf(m);}
if(v.xw1>0){m=clamp(Math.round(v.ux1+v.dm1+mod[9]+mod[10]+vm[9]),0,511);v.X1=m;v.xb1=bitsOf(m);}
if(v.xw2>0){m=clamp(Math.round(v.ux2+v.dm2+mod[9]+mod[11]+vm[9]),0,511);v.X2=m;v.xb2=bitsOf(m);}
}
lfoSums(pi){
const P=this.P[pi],S=this.S[pi],D=P.__d,mod=S.mod;S.lite=0;
for(let l=0;l<2;l++){
const L=l?P.l2:P.l1,sl=l?D.slots.l2:D.slots.l1,w=this.lfoWave(D.w[l],S.lphP[l],S.lrndP[l]);
let g=1;
if(L.dl>0&&!S.dlyOff[l]){const Td=TX(L.dl);g=S.lt>=Td?1:S.lt<=.75*Td?0:(S.lt-.75*Td)/(.25*Td);}
if(L.dc>0)g*=Math.exp(-S.lt*LN1000/TX(L.dc));
const val=w*g;S.lv[l]=val;
const da=mod[14+2*l];
for(let i=0;i<8;i+=2){const t=sl[i];let a=sl[i+1];if(i===0||a)a=clamp(a+da,0,99);S.lfoA[4*l+(i>>1)]=a;if(t>=0&&a)mod[t]+=val*amtU(a)*TD_[t];}
}
}
lfoStep(S,P,mod){
S.lt+=this.dt;
for(let l=0;l<2;l++){
const L=l?P.l2:P.l1,spd=clamp(L.sp+mod[15+2*l],0,99);
if(spd!==S.lsp[l]){S.lsp[l]=spd;S.lf[l]=0.05*Math.pow(8000,spd/99);}
S.lphP[l]=S.lph[l];S.lrndP[l]=S.lrnd[l];
let ph=S.lph[l]+S.lf[l]*this.dt;
if(ph>=1){ph-=Math.floor(ph);let r=S.lrng[l];r^=r<<13;r^=r>>>17;r^=r<<5;S.lrng[l]=r;S.lrnd[l]=r*4.656612873077393e-10;}
S.lph[l]=ph;
}
}
ctlGlobal(lite){
this.smoothStep();
if(this.lyG){this.lyG=0;for(let i=0;i<2;i++){const L=this.lyS,d=(i?clamp(this.ly.pan,-100,100):clamp(this.ly.bal,0,100))/100-L[i];if(d!==0){L[i]=d<1e-4&&d>-1e-4?L[i]+d:L[i]+.25*d;this.lyG=1;}}}
for(let i=0;i<3;i++)if(this.cV[i]!==this.cT[i]){const x=this.cV[i]+this.cS[i];this.cV[i]=(this.cS[i]>0?x>=this.cT[i]:x<=this.cT[i])?this.cT[i]:x;}
const mw=this.cV[1],at=this.gl.ac===0||this.gl.ac==='none'?0:this.cV[2];
for(let pi=0;pi<2;pi++){
const P=this.P[pi];if(!P)continue;
const S=this.S[pi],D=P.__d,mod=S.mod;
if(lite&&S.lite)this.lfoStep(S,P,mod);
else{
mod.fill(0);
let s=D.slots.mw;for(let i=0;i<8;i+=2){const t=s[i];if(t>=0&&s[i+1])mod[t]+=amtU(s[i+1])*mw*TD_[t];}
s=D.slots.at;for(let i=0;i<8;i+=2){const t=s[i];if(t>=0&&s[i+1])mod[t]+=amtU(s[i+1])*at*TD_[t];}
if(this.cMoved[1]||this.cMoved[2]){if(mod[14]||mod[15])S.dlyOff[0]=1;if(mod[16]||mod[17])S.dlyOff[1]=1;}
this.lfoStep(S,P,mod);
if(!lite)this.lfoSums(pi);
else S.lite=1;
}
if(D.mo===4||D.mo===6){this.tq[4]=1;this.tq[5]=1;this.envStep(S.es,S.el,S.et,0,P.o1.e,S.eq);this.envStep(S.es,S.el,S.et,1,P.o2.e,S.eq);this.envStep(S.es,S.el,S.et,2,P.n.e,S.eq);this.envStep(S.es,S.el,S.et,3,P.f.e,S.eq);}
}
this.cMoved[1]=0;this.cMoved[2]=0;
}
wake(){for(let pi=0;pi<2;pi++)if(this.P[pi]&&this.S[pi].lite)this.lfoSums(pi);}
isIdle(){
for(let k=0;k<this.V.length;k++)if(this.V[k].on)return false;
if(this.smN)return false;
if(this.cV[0]!==this.cT[0]||this.cV[1]!==this.cT[1]||this.cV[2]!==this.cT[2])return false;
return this.fx2.asleep()&&this.fx1[0].asleep()&&(!this.P[1]||this.fx1[1].asleep());
}
lfoWave(w,ph,rnd){
switch(w){
case 0:return Math.sin(2*Math.PI*ph);
case 1:return ph<.5?1:-1;
case 2:return 2*ph-1;
case 3:return 1-2*ph;
case 4:{const s=ph*32,p=Math.floor(s),m=p&23;return Math.sin(2*Math.PI*(m+s-p)/32);}
case 5:return-1+2*Math.floor(ph*8)/7;
case 6:return 2*Math.sin(Math.PI*ph)-1;
default:return rnd;
}
}
ctlVoice(v){
const P=this.P[v.pg]||this.P[0],S=this.S[v.pg],mod=S.mod,vm=v.vm,dt=this.dt,sr=this.sr,D=v.D,gl=this.gl;
const para=P.__d.mo===4||P.__d.mo===6;
const tsc=P.g.ra?Math.pow(2,-(P.g.ra/15)*(v.n-60)/12):1;
let g1,g2,g3,gf;
if(para){
if(v.paraRel)for(let k=0;k<4;k++){const E=k===0?P.o1.e:k===1?P.o2.e:k===2?P.n.e:P.f.e,T=TX(E.r);v.pr[k]=T<=0?0:v.pr[k]*Math.exp(-dt*LN1000/T);if(v.pr[k]<1e-6)v.pr[k]=0;}
g1=Math.round(S.eq[0]*v.pr[0]*1024)/1024;g2=Math.round(S.eq[1]*v.pr[1]*1024)/1024;g3=Math.round(S.eq[2]*v.pr[2]*1024)/1024;gf=S.eq[3]*v.pr[3];
if(S.es[0]===0&&S.es[1]===0&&S.es[2]===0&&!v.gate)v.paraRel=true;
v.eq[0]=g1;v.eq[1]=g2;v.eq[2]=g3;v.eq[3]=gf;
}else{
const q=v.eq;this.tq[4]=tsc;this.tq[5]=v.vAtk;
const ksm2k=v.kx&&(v.kx.ta||v.kx.tf)?ksm2E(v,P):null;this.envStep(v.es,v.el,v.et,0,ksm2k?ksm2k[0]:P.o1.e,q);this.envStep(v.es,v.el,v.et,1,ksm2k?ksm2k[1]:P.o2.e,q);
this.envStep(v.es,v.el,v.et,2,ksm2k?ksm2k[2]:P.n.e,q);this.envStep(v.es,v.el,v.et,3,ksm2k?ksm2k[3]:P.f.e,q);
g1=q[0];g2=q[1];g3=q[2];gf=q[3];
}
this.maskD(v,P.__d,0);this.maskD(v,P.__d,1);v.H[0]+=dt;v.dm1=this.tq[0]|0;v.dm2=this.tq[1]|0;
this.masks(v,mod);
const TT=TEMP[gl.tm]||TEMP.et,kn=v.n,kr=Math.round(kn),kc=((kr%12)+12)%12,kp=kr-kc+TT[kc]/100+(kn-kr)+gl.st,base=kp+(v.pg&&this.ly.md!=='ein'?this.ly.semi+this.ly.tune/100:0)+P.g.st+v.H[1]+v.H[2]+this.cV[0]*gl.pb+mod[0]+vm[0];
const p1=base+P.o1.st+P.o1.tu/100+mod[1],p2=base+P.o2.st+P.o2.tu/100+mod[2];
const f1=gl.tn*Math.pow(2,(p1-69)/12),f2=gl.tn*Math.pow(2,(p2-69)/12),s=4294967296/(16*sr);
v.H[3]=kp+v.H[2];
v.H[1]=v.dpT+(v.H[1]-v.dpT)*Math.exp(-dt*LN100/P.__d.td[2]);if(Math.abs(v.H[1]-v.dpT)<1e-6)v.H[1]=v.dpT;
if(v.H[2]!==0){const T=P.g.po>0? .008*Math.pow(1.6,P.g.po-1):0;v.H[2]=T>0?v.H[2]*Math.exp(-dt*LN100/T):0;if(Math.abs(v.H[2])<1e-5)v.H[2]=0;}
v.Z[3]=Math.round(clamp(f1,0,8*sr)*s);v.Z[4]=Math.round(clamp(f2,0,8*sr)*s);
const L1=(P.o1.e.l/99)*(P.o1.e.l/99),L2=(P.o2.e.l/99)*(P.o2.e.l/99),L3=(P.n.e.l/99)*(P.n.e.l/99);
D[6]=g1*L1*Math.max(0,1+mod[4]+vm[4])*CSC;D[7]=g2*L2*Math.max(0,1+mod[5]+vm[5])*CSC;D[8]=g3*L3*Math.max(0,1+mod[6]+vm[6])*CSC;
const gs=D[6]+D[7]+D[8];if(gs>3.9*CSC){const q=3.9*CSC/gs;D[6]*=q;D[7]*=q;D[8]*=q;}
const fr=clamp(P.n.fr+mod[13]+vm[13],0,99);D[9]=Math.min(1,30*Math.pow(16*sr/30,fr/99)/(16*sr));
const cst=P.f.cu+P.f.e.l*v.vFeg*gf+mod[7]+vm[7];
let fc=20*Math.pow(1000,cst/99);
if(P.f.tk)fc*=Math.pow(f1/261.6255653005986,P.f.tk/100);
if(v.fq!==1)fc*=v.fq;
fc=clamp(fc,10,.45*sr);
const g=Math.tan(Math.PI*fc/sr),re=clamp(P.f.re,0,99),k=1.414*(1-re/99)-.012*Math.pow(re/99,8);
D[16]=g;D[17]=k;D[18]=1/(1+g*(g+k));D[19]=g*D[18];D[20]=g*D[19];v.fm=P.__d.fm;
const vo=(P.g.vo/99)*(P.g.vo/99),vg=(1-.6+.6*v.velC)*v.vVol*Math.max(0,1+mod[3]+vm[3]);
this.lyGP(v.pg);
const pan=clamp(v.pan0+mod[12]+this.tq[3],-1,1),a=(pan+1)*Math.PI/4,out=vo*vg*OUTG*2*this.tq[2];
D[10]=out*Math.cos(a);D[13]=out*Math.sin(a);
const amp=D[6]+D[7]+D[8];
if(!v.gate&&amp===0)v.quiet++;else v.quiet=0;
if(this.tapOn&&this.tapK==='ctl'&&this.tapBuf&&(this.tapAll||v.k===this.tapV||this.tapV<0&&v.ord===this.ord)&&this.tapN+13<=this.tapBuf.length){
const b=this.tapBuf;let i=this.tapN;b[i++]=this.frame+this.fi;b[i++]=v.k;b[i++]=v.eq[0];b[i++]=v.eq[1];b[i++]=v.eq[2];b[i++]=v.eq[3];
b[i++]=v.M1;b[i++]=v.M2;b[i++]=f1;b[i++]=fc;b[i++]=p1;b[i++]=D[10];b[i++]=D[13];this.tapN=i;
}
}
renderVoice(v,L,R,i,e){
if(v.ghost){this.run(v,L,R,i,e);if(v.D[11]<=0)this.clearVoice(v);return;}
if(v.quiet>2&&v.kill===0)this.runTail(v,L,R,i,e);
else if(v.xw1>0||v.xw2>0||(this.tapOn&&this.tapK==='osc16'&&v.k===this.tapV))this.runX(v,L,R,i,e);
else this.run(v,L,R,i,e);
}
ctlVoices(i){
this.fi=i;
for(let k=0;k<this.V.length;k++){
const v=this.V[k];if(!v.on||v.ghost)continue;
this.ctlVoice(v);
if((v.kill===1&&v.D[11]<1e-5)||(!v.gate&&v.quiet>2&&Math.abs(v.D[5])+Math.abs(v.D[14])+Math.abs(v.D[15])<1e-7))this.endVoice(v);
}
}
runTail(v,L,R,i,e){
const D=v.D,comp=this.comp,c1=1-2*comp,dcR=this.dcR,gL=D[10],gR=D[13],a1=D[18],a2=D[19],a3=D[20],k=D[17],fm=v.fm;
let dcy=D[5],cz1=D[2],cz2=D[3],dcx=D[4],f1=D[14],f2=D[15];
for(;i<e;i++){
const yc=comp*cz2+c1*cz1;cz2=cz1;cz1=0;dcy=yc-dcx+dcR*dcy;dcx=yc;
const xs=.5*dcy,v3=xs-f2,v1=a1*f1+a2*v3,v2=f2+a2*f1+a3*v3;f1=2*v1-f1;f2=2*v2-f2;
if(f1>SAT_T){const u=(f1-SAT_T)*SAT_I;f1=SAT_T+SAT_W*(u>3?1:u*(27+u*u)/(27+9*u*u));}else if(f1<-SAT_T){const u=(-f1-SAT_T)*SAT_I;f1=-SAT_T-SAT_W*(u>3?1:u*(27+u*u)/(27+9*u*u));}
const y=fm===0?v2:fm===1?xs-k*v1-v2:fm===2?v1:xs-k*v1;
L[i]+=y*gL;R[i]+=y*gR;
}
D[5]=Math.abs(dcy)<1e-15?0:dcy;D[4]=dcx;D[2]=cz1;D[3]=cz2;D[14]=Math.abs(f1)<1e-15?0:f1;D[15]=Math.abs(f2)<1e-15?0:f2;
}
run(v,L,R,i,e){
const hbT=this.hbT,nT=hbT.length,hl=this.hl,hc=(hl-1)>>1,hb=v.hb,I=v.I,C=v.C,D=v.D,Z=v.Z,comp=this.comp,c1=1-2*comp,dcR=this.dcR;
let p1=Z[0],p2=Z[1];const i1=Z[3],i2=Z[4],M1=v.M1,M2=v.M2,b1=v.b1,b2=v.b2,s1=32-b1,s2=32-b2;
const G1=D[6],G2=D[7],G3=D[8],ninc=D[9],gL=D[10],gR=D[13],n2=G2!==0,n3=G3!==0,i0=i;
const a1=D[18],a2=D[19],a3=D[20],k=D[17],fm=v.fm,kill=v.kill,fd=D[12];
let na=D[0],nz=D[1],rng=Z[2],hp=v.hp,cz1=D[2],cz2=D[3],dcx=D[4],dcy=D[5],f1=D[14],f2=D[15],fade=D[11];
let I0=I[0],I1=I[1],I2=I[2],I3=I[3],I4=I[4],C0=C[0],C1=C[1],C2=C[2],C3=C[3],C4=C[4];
for(;i<e;i++){
for(let h=0;h<2;h++){
for(let j=0;j<8;j++){
p1=(p1+i1)|0;
const m1=(p1>>>s1)&M1;
let y=m1<32?SIN[(m1<<10)|((p1<<b1)>>>22)]*G1:0;
if(n2){p2=(p2+i2)|0;const m2=(p2>>>s2)&M2;if(m2<32)y+=SIN[(m2<<10)|((p2<<b2)>>>22)]*G2;}
if(n3){na+=ninc;if(na>=1){na-=1;rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;nz=rng*4.656612873077393e-10;}y+=nz*G3;}
I0=(I0+(y|0))|0;I1=(I1+I0)|0;I2=(I2+I1)|0;I3=(I3+I2)|0;I4=(I4+I3)|0;
}
let c=I4,t;
t=c;c=(c-C0)|0;C0=t;t=c;c=(c-C1)|0;C1=t;t=c;c=(c-C2)|0;C2=t;
t=c;c=(c-C3)|0;C3=t;t=c;c=(c-C4)|0;C4=t;
const x=c*CICG;hb[hp]=x;hb[hp+hl]=x;if(++hp===hl)hp=0;
}
const q=hp+hc;let y=.5*hb[q];
for(let kk=0,o=1;kk<nT;kk++,o+=2)y+=hbT[kk]*(hb[q-o]+hb[q+o]);
const yc=comp*(y+cz2)+c1*cz1;cz2=cz1;cz1=y;
dcy=yc-dcx+dcR*dcy;dcx=yc;
const xs=.5*dcy,v3=xs-f2,v1=a1*f1+a2*v3,v2=f2+a2*f1+a3*v3;f1=2*v1-f1;f2=2*v2-f2;
if(f1>SAT_T){const u=(f1-SAT_T)*SAT_I;f1=SAT_T+SAT_W*(u>3?1:u*(27+u*u)/(27+9*u*u));}else if(f1<-SAT_T){const u=(-f1-SAT_T)*SAT_I;f1=-SAT_T-SAT_W*(u>3?1:u*(27+u*u)/(27+9*u*u));}
let s=fm===0?v2:fm===1?xs-k*v1-v2:fm===2?v1:xs-k*v1;
if(kill!==0){s*=fade;if(kill===2){fade-=fd;if(fade<0)fade=0;}else fade*=fd;}
L[i]+=s*gL;R[i]+=s*gR;
}
if(!n2)p2=(p2+Math.imul(i2,16*(e-i0)))|0;
Z[0]=p1;Z[1]=p2;Z[2]=rng;D[0]=na;D[1]=nz;v.hp=hp;D[2]=cz1;D[3]=cz2;D[11]=fade;
D[4]=dcx;D[5]=Math.abs(dcy)<1e-15?0:dcy;D[14]=Math.abs(f1)<1e-15?0:f1;D[15]=Math.abs(f2)<1e-15?0:f2;
I[0]=I0;I[1]=I1;I[2]=I2;I[3]=I3;I[4]=I4;C[0]=C0;C[1]=C1;C[2]=C2;C[3]=C3;C[4]=C4;
}
runX(v,L,R,i,e){
const hbT=this.hbT,nT=hbT.length,hl=this.hl,hc=(hl-1)>>1,hb=v.hb,I=v.I,C=v.C,D=v.D,Z=v.Z,comp=this.comp,c1=1-2*comp,dcR=this.dcR;
const tap16=this.tapOn&&this.tapK==='osc16'&&v.k===this.tapV?this.tapBuf:null;
let p1=Z[0],p2=Z[1];const i1=Z[3],i2=Z[4],M1=v.M1,M2=v.M2,b1=v.b1,b2=v.b2,s1=32-b1,s2=32-b2;
const G1=D[6],G2=D[7],G3=D[8],ninc=D[9],gL=D[10],gR=D[13];
const X1=v.X1,xb1=v.xb1,xs1=32-xb1,X2=v.X2,xb2=v.xb2,xs2=32-xb2;
const a1=D[18],a2=D[19],a3=D[20],k=D[17],fm=v.fm,kill=v.kill,fd=D[12];
let na=D[0],nz=D[1],rng=Z[2],hp=v.hp,cz1=D[2],cz2=D[3],dcx=D[4],dcy=D[5],f1=D[14],f2=D[15],fade=D[11];
let I0=I[0],I1=I[1],I2=I[2],I3=I[3],I4=I[4];
for(;i<e;i++){
const xf1=v.xw1>0,xf2=v.xw2>0,wx1=v.xw1,w1=1-wx1,wx2=v.xw2,w2=1-wx2;
if(xf1)v.xw1=wx1-v.xd1>0?wx1-v.xd1:0;
if(xf2)v.xw2=wx2-v.xd2>0?wx2-v.xd2:0;
for(let h=0;h<2;h++){
for(let j=0;j<8;j++){
p1=(p1+i1)|0;p2=(p2+i2)|0;
const m1=(p1>>>s1)&M1;let o=m1<32?SIN[(m1<<10)|((p1<<b1)>>>22)]:0;
if(xf1){const mx=(p1>>>xs1)&X1;o=o*w1+wx1*(mx<32?SIN[(mx<<10)|((p1<<xb1)>>>22)]:0);}
if(tap16!==null&&this.tapN<tap16.length)tap16[this.tapN++]=o;
let y=o*G1;
if(G2!==0){
const m2=(p2>>>s2)&M2;let o2=m2<32?SIN[(m2<<10)|((p2<<b2)>>>22)]:0;
if(xf2){const mx=(p2>>>xs2)&X2;o2=o2*w2+wx2*(mx<32?SIN[(mx<<10)|((p2<<xb2)>>>22)]:0);}
y+=o2*G2;
}
if(G3!==0){na+=ninc;if(na>=1){na-=1;rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;nz=rng*4.656612873077393e-10;}y+=nz*G3;}
I0=(I0+(y|0))|0;I1=(I1+I0)|0;I2=(I2+I1)|0;I3=(I3+I2)|0;I4=(I4+I3)|0;
}
let c=I4,t;
t=c;c=(c-C[0])|0;C[0]=t;t=c;c=(c-C[1])|0;C[1]=t;t=c;c=(c-C[2])|0;C[2]=t;
t=c;c=(c-C[3])|0;C[3]=t;t=c;c=(c-C[4])|0;C[4]=t;
const x=c*CICG;hb[hp]=x;hb[hp+hl]=x;if(++hp===hl)hp=0;
}
const q=hp+hc;let y=.5*hb[q];
for(let kk=0,o=1;kk<nT;kk++,o+=2)y+=hbT[kk]*(hb[q-o]+hb[q+o]);
const yc=comp*(y+cz2)+c1*cz1;cz2=cz1;cz1=y;
dcy=yc-dcx+dcR*dcy;dcx=yc;
const xs=.5*dcy,v3=xs-f2,v1=a1*f1+a2*v3,v2=f2+a2*f1+a3*v3;f1=2*v1-f1;f2=2*v2-f2;
if(f1>SAT_T){const u=(f1-SAT_T)*SAT_I;f1=SAT_T+SAT_W*(u>3?1:u*(27+u*u)/(27+9*u*u));}else if(f1<-SAT_T){const u=(-f1-SAT_T)*SAT_I;f1=-SAT_T-SAT_W*(u>3?1:u*(27+u*u)/(27+9*u*u));}
let s=fm===0?v2:fm===1?xs-k*v1-v2:fm===2?v1:xs-k*v1;
if(kill!==0){s*=fade;if(kill===2){fade-=fd;if(fade<0)fade=0;}else fade*=fd;}
L[i]+=s*gL;R[i]+=s*gR;
}
Z[0]=p1;Z[1]=p2;Z[2]=rng;D[0]=na;D[1]=nz;v.hp=hp;D[2]=cz1;D[3]=cz2;D[11]=fade;
D[4]=dcx;D[5]=Math.abs(dcy)<1e-15?0:dcy;D[14]=Math.abs(f1)<1e-15?0:f1;D[15]=Math.abs(f2)<1e-15?0:f2;
I[0]=I0;I[1]=I1;I[2]=I2;I[3]=I3;I[4]=I4;
}
held(v){const S=this.S[v.pg]||this.S[0];for(let i=0;i<S.keys.length;i++)if(S.keys[i].id===v.id&&v.id!==-1)return true;return false;}
endKeys(S){for(let i=0;i<S.keys.length;i++){const k=S.keys[i];let has=false;for(const v of this.V)if(v.on&&!v.ghost&&v.id===k.id)has=true;if(!has)this.endId(k.n,k.id);}}
twin(v){if(v.id===-1)return false;for(let k=0;k<this.NV;k++){const x=this.V[k];if(x!==v&&x.on&&!x.ghost&&x.pg!==v.pg&&x.id===v.id)return true;}return false;}
endVoice(v){
if(!v.ghost&&!this.twin(v))this.sendEnd(v);this.clearVoice(v);
}
    // one 'end' per note id: the ids already ended sit in a ring (the last 512; ids are unique from the host)
    sendEnd(v){if(!this.twin(v))this.endId(v.n,v.id);}
endId(n,id){
if(id===-1||id==null)return;const E=this.endR;
for(let i=0;i<E.length;i++)if(E[i]===id)return;
E[this.endP]=id;this.endP=(this.endP+1)&511;this.port.postMessage({t:'end',n,id});
}
seg(L,R,a,b){
if(b<=a)return;const V=this.V;
if(this.pbL[0].length<b)for(let p=0;p<2;p++){this.pbL[p]=new Float32Array(b);this.pbR[p]=new Float32Array(b);}
const two=!!this.P[1];
for(let p=0;p<(two?2:1);p++){this.pbL[p].fill(0,a,b);this.pbR[p].fill(0,a,b);}
for(let k=0;k<V.length;k++){
const v=V[k];if(!v.on)continue;
const pg=two?v.pg:0,pL=this.pbL[pg],pR=this.pbR[pg];
this.renderVoice(v,pL,pR,a,b);
if(v.on&&!(isFinite(v.D[5])&&isFinite(v.D[14])&&isFinite(v.D[15]))){for(let i=a;i<b;i++){if(!isFinite(pL[i]))pL[i]=0;if(!isFinite(pR[i]))pR[i]=0;}this.endVoice(v);}
}
const A=this.P[0];
for(let p=0;p<(two?2:1);p++){
const P=this.P[p],mod=this.S[p].mod,pL=this.pbL[p],pR=this.pbR[p];
const t=this.fxType(A.__d.f1,A.__d.n1,this.S[0].mod[18]),bal=t?clamp(num(P.fx.b1,0)+mod[20],0,100)/100:0;
if(t)this.fx1[p].setType(t);
this.fx1[p].process(pL,pR,a,b,bal);
for(let i=a;i<b;i++){L[i]+=pL[i];R[i]+=pR[i];}
}
const mod=this.S[0].mod,t2=this.fxType(A.__d.f2,A.__d.n2,mod[19]);
let b2=t2?clamp(num(A.fx.b2,0)+mod[21],0,100)/100:0;
if(t2&&!this.gl.tf&&(A.__d.f2===4||A.__d.f2===5))b2=0;
if(t2){this.fx2.setType(t2);this.fx2.par.sy=A.fx.sy?1:0;this.fx2.par.bpm=this.bpm;}
this.fx2.process(L,R,a,b,b2);
}
fxType(fam,n0,m){if(fam<0)return'';const n=m?clamp(n0+Math.round(m),1,16):n0;return FXN[fam][n];}
process(ins,outs){
const tq=(this.qn++&3)===0,t0=tq?(this.hasPerf?performance.now():Date.now()):0;
const o=outs[0],L=o[0],R=o[1]||o[0],N=L.length,sr=this.sr,tb=currentTime;
let i0=0;
for(;;){
let k=N,ev=false;
if(this.q.length&&this.q[0].at<tb+(N-.5)/sr){k=Math.round((this.q[0].at-tb)*sr);k=k<i0?i0:k>N?N:k;ev=true;}
const gk=i0+this.gc;
if(gk<=k&&gk<N){k=gk;ev=false;}
if(k>i0){if(!this.idle)this.seg(L,R,i0,k);this.gc-=k-i0;i0=k;}
if(ev){
const e=this.q.shift();
this.fi=i0;if(this.idle){this.wake();this.idle=false;}this.ev(e);this.idle=this.isIdle();
if(e.k===1&&this.tapOn&&this.tapV<0)for(const v of this.V)if(v.on&&!v.ghost&&v.ord===this.ord)this.tapV=v.k;
continue;
}
if(i0>=N)break;
if(this.gc<=0){const id=this.idle&&this.isIdle();this.ctlGlobal(id);this.idle=id||this.isIdle();if(!this.idle){this.wake();this.ctlVoices(i0);}this.gc=this.ctlN;}
}
if(this.late){this.port.postMessage({t:'late',n:this.late});this.late=0;}
this.frame+=N;
if(tq){const dq=(this.hasPerf?performance.now():Date.now())-t0;this.busy+=4*dq;if(dq>this.qMax)this.qMax=dq;}this.busyN+=N;
if(this.frame-this.lastRep>=sr){
        this.port.postMessage({t: 'load', v: this.busy / (this.busyN / sr * 1000), nv: this.countActive(), q: this.qMax});
        this.lastRep=this.frame;this.busy=0;this.busyN=0;this.qMax=0;
}
return true;
}
}
return{BmProc,SIN,bitsOf,TX,TD,HB27,HB31,progInit,TEMP,TG,FxUnit,FxSlot,dlSync};
})();
registerProcessor('synq-bm',BMK.BmProc);
`;
const BMK_MOD=new WeakMap();
function bmkModule(c){
if(!BMK_MOD.has(c))BMK_MOD.set(c,c.audioWorklet.addModule('data:application/javascript;base64,'+btoa(BM_WK)));
return BMK_MOD.get(c);
}
async function bmkRender(msgs,o){
o=o||{};const sr=o.sr||48000,sec=o.sec||1;
const oc=new OfflineAudioContext(2,Math.round(sec*sr),sr);
await bmkModule(oc);
const node=new AudioWorkletNode(oc,'synq-bm',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});
node.connect(oc.destination);const got=[];
node.port.onmessage=ev=>got.push(ev.data);
const first=[],later=[];
for(const[t,m]of msgs||[])(t<=0?first:later).push([t,m]);
for(const[,m]of first)node.port.postMessage(m);
for(const[t,m]of later)oc.suspend(Math.floor(t*sr/128)*128/sr).then(()=>{node.port.postMessage(m);oc.resume();}).catch(()=>{});
await new Promise(r=>setTimeout(r,30));
const b=await oc.startRendering();
return{l:b.getChannelData(0),r:b.getChannelData(1),msgs:got};
}
async function bmkProbe(o){
o=o||{};if(!AU.ctx)ensureAudio();const c=AU.ctx;if(!c)return{fall:'bm',err:'kein AudioContext'};
try{await bmkModule(c);}catch(e){return{fall:'bm',err:String(e&&e.message||e)};}
const sec=o.sec||10,nv=o.voices==null?12:o.voices,sink=c.createGain();sink.gain.value=0;sink.connect(c.destination);
const node=new AudioWorkletNode(c,'synq-bm',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});node.connect(sink);
const rep=[];node.port.onmessage=ev=>{const m=ev.data;if(m&&m.t==='load')rep.push(m);};
node.port.postMessage({t:'prog',ab:'a',p:o.p||{o1:{m:78,e:{l:99,a:2,d:8,s:10,r:6}},o2:{m:255,st:7,tu:6,e:{l:80,a:0,d:6,s:12,r:5}},n:{fr:70,e:{l:30,a:0,d:5,s:4,r:4}},
f:{md:'lp',cu:45,re:60,tk:50,e:{l:40,a:1,d:7,s:5,r:6}},g:{mo:'poly',vo:80,ps:8},l1:{sp:55,w:'sin',t:[['freq',10],['flt',20],['o1m',8],['vol',0]]},
l2:{sp:30,w:'saws',t:[['pan',40],['freq',0],['mask',0],['vol',0]]},fx:{t1:'CH4',b1:40,t2:'RV3',b2:30}}});
const notes=[36,43,48,52,55,59,60,62,64,67,71,72].slice(0,nv),t0=c.currentTime+.05;
node.port.postMessage({t:'on',list:notes.map((n,k)=>({n,v:.8,at:t0,d:0,id:k+1}))});
const w0=performance.now();while(performance.now()-w0<sec*1000+300)await new Promise(r=>setTimeout(r,250));
node.port.postMessage({t:'panic'});await new Promise(r=>setTimeout(r,60));node.disconnect();sink.disconnect();
const v=rep.slice(1).map(m=>m.v).sort((a,b)=>a-b),q=rep.map(m=>m.q).sort((a,b)=>a-b);
return{fall:'bm',fx:o.p?'':'CH4 + RV3',app:typeof VERSION!=='undefined'?VERSION:'',ua:navigator.userAgent,sr:c.sampleRate,voices:nv,reports:rep.length,
load_med:+(v.length?v[v.length>>1]:0).toFixed(4),load_max:+(v.length?v[v.length-1]:0).toFixed(4),quantum_max_ms:+(q.length?q[q.length-1]:0).toFixed(3)};
}
(function(){
'use strict';
const NM=()=>BM_NAME;
const DEST_L={freq:'FREQ',vol:'VOL',flt:'FILT',mask:'MASK',pan:'PAN',o1f:'1FRQ',o1v:'1VOL',o1m:'1MSK',o2f:'2FRQ',o2v:'2VOL',o2m:'2MSK',
nf:'NFRQ',nv:'NVOL',fx1t:'1TYP',fx2t:'2TYP',fx1b:'1BAL',fx2b:'2BAL',l1a:'L1A',l1s:'L1S',l2a:'L2A',l2s:'L2S',feg:'FEG',peg:'PEG',atk:'ATK'};
const DEST_T={freq:'Tonhöhe beider Oszillatoren',vol:'Stimm-Pegel',flt:'Cutoff',mask:'Maske beider Oszillatoren',pan:'Panorama',o1f:'Tonhöhe OSC1',o1v:'Pegel OSC1',
o1m:'Maske OSC1',o2f:'Tonhöhe OSC2',o2v:'Pegel OSC2',o2m:'Maske OSC2',nf:'Rausch-FREQ',nv:'Rausch-Pegel',fx1t:'FX1-Typ',fx2t:'FX2-Typ',fx1b:'FX1-Anteil',
fx2b:'FX2-Anteil',l1a:'LFO1-Menge',l1s:'LFO1-Tempo',l2a:'LFO2-Menge',l2s:'LFO2-Tempo',feg:'Filter-Hüllkurven-Menge',peg:'Tonhöhen-Hk-Start',atk:'Attack-Tempo'};
const T_LFO=['freq','vol','flt','mask','pan','o1f','o1v','o1m','o2f','o2v','o2m','nf','nv','fx1t','fx2t','fx2b'];
const T_MW=['flt','l1a','l1s','l2a','l2s','vol','mask','freq','o1v','o1m','o2v','o2m','nf','nv','fx1b','fx2b'];
const T_V=['flt','feg','vol','mask','peg','atk'];
const WAVES=['sin','sqr','up','down','saws','step','hsin','rand'],WAVE_T=['Sinus','Rechteck','Rampe auf','Rampe ab','Sägen (Form der Maske 23)','Stufen (8)','Halber Sinus (Bogen der Maske 15)','Zufall je Periode'];
const MODES=['poly','pretrig','mono','mport','mretrig','slur','para','pslur','moly'],MODE_L=['POLY','POLY RETRIG','MONO','MONO PORTA','MONO RETRIG','SLUR','PARA','PARA SLUR','MOLY'];
const SHORT={'POLY RETRIG':'PRTG','MONO PORTA':'MPRT','MONO RETRIG':'MRTG','PARA SLUR':'PSLR',NOTCH:'NTCH'};
const short4=t=>SHORT[t]||t.slice(0,4);
const FMODES=['lp','hp','bp','notch'],FMODE_T=['Tiefpass','Hochpass','Bandpass','Kerbfilter'];
const fam=(f,n)=>Array.from({length:n},(_,k)=>f+(k+1));
const FX1=[].concat(fam('CH',16),fam('DT',16),fam('BC',16),fam('RM',16)),FX2=[].concat(fam('DL',16),fam('RV',16),fam('DT',16));
const FXF_T={CH:'Chorus',DT:'Verzerrung',BC:'Bitcrusher',RM:'Ringmodulator',DL:'Echo',RV:'Hall'};
const ARPS=['off','1oct','dbl','2oct','alt','3oct','pong','pon2','pon3','rnd','rnd2','rnd3','min','maj','sus2','sus4','7th','min2','maj2','su22','su42','7th2','1o','2o','3o','5th','5th2','trp','trp2'];
const TEMPS=['et','arab','jmaj','jmin','mean','pyta'],TEMP_T=['gleichstufig','arabisch','rein Dur','rein Moll','mitteltönig','pythagoreisch'];
const VC=[1,2,3,4,5,6],AC=[1,2,3,4,5,6,0];
const INITS=['1osc','2osc','vel','rand'];
const I_=(n,k,lo,hi,x,o)=>Object.assign({n,k,t:'i',lo,hi,x},o||{});
const L_=(n,k,L,D,x,o)=>Object.assign({n,k,t:'l',L,D,x},o||{});
const B_=(n,k,x,o)=>Object.assign({n,k,t:'b',lo:0,hi:1,x},o||{});
const sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);
const dc=(v,d)=>v.toFixed(d).replace('.',',').replace('-','−');
const Tms=x=>(x<=0?'sofort':(s=>(s<.01?dc(s*1000,1)+' ms':s<1?Math.round(s*1000)+' ms':dc(s,s<10?2:1)+' s'))(.002*Math.pow(7500,x/15)));
const dB=g=>(g<=0?'−∞ dB':dc(20*Math.log10(g),1)+' dB');
const Hz=f=>(f>=1000?dc(f/1000,2)+' kHz':f>=100?Math.round(f)+' Hz':dc(f,1)+' Hz');
const sr=()=>(AU.ctx?AU.ctx.sampleRate:48000);
const X={
mask:v=>'Maske '+v,semi:v=>sg(v)+' HT',ct:v=>sg(v)+' ct',mstart:v=>sg(v)+' Masken-Stufen',dspd:v=>(t=>(t<1?dc(t*1000,t<.01?1:0)+' ms':dc(t,2)+' s'))(5*Math.pow(2500,-(v-1)/39))+' bis 1 %',
lvl:v=>'Pegel '+dB(Math.pow(v/99,2)),time:v=>Tms(v),sus:v=>'Sustain '+dB(Math.pow(v/15,2)),loop:v=>(v?'Schleife an (A + D wiederholt)':'Schleife aus'),
nfreq:v=>(v>=99?'weiß (jedes Sample)':'Halte-Rate '+Hz(30*Math.pow(16*sr()/30,v/99))),cut:v=>Hz(Math.max(10,Math.min(.45*sr(),20*Math.pow(1000,v/99)))),
reso:v=>(v>=99?'Selbstoszillation':'Q '+dc(1/(1.414*(1-v/99)),2)),fmode:v=>FMODE_T[FMODES.indexOf(v)]||v,pct:v=>v+' %',
amt:v=>sg(Math.round(Math.sign(v)*Math.pow(Math.abs(v)/99,1.5)*1000)/10).replace('.',',')+' %',lspd:v=>Hz(.05*Math.pow(8000,v/99)),
dest:v=>DEST_T[v]||v,wave:v=>WAVE_T[WAVES.indexOf(v)]||v,dlay:v=>(v?'Einsatz nach '+Tms(v):'ohne Verzögerung'),dcay:v=>(v?'Abklingen in '+Tms(v):'aus'),
bal:v=>v+' % Effekt',fxt:v=>(FXF_T[v.replace(/\d+$/,'')]||'')+' '+v.replace(/^\D+/,'')+(/^DL/.test(v)?' · '+dc(800*Math.pow(1/800,(+v.slice(2)-1)/15),1).replace(/,0$/,'')+' ms':''),
sync:v=>(v?'Echo im Song-Tempo (DL1–DL8)':'Echo-Zeiten fest'),arp:v=>(v==='off'?'Arpeggiator aus':'Muster '+v.toUpperCase()),bpm:v=>v+' BPM (Sechzehntel)',onoff:v=>(v?'an':'aus'),
pst:v=>sg(Math.round(Math.sign(v)*48*Math.pow(Math.abs(v)/63,2)*100)/100).replace('.',',')+' HT',mode:v=>MODE_L[MODES.indexOf(v)]||v,vol:v=>dB(Math.pow(v/99,2)),
port:v=>(v?Math.round(8*Math.pow(1.6,v-1))+' ms':'aus'),pans:v=>'Auslenkung '+Math.round(v/15*100)+' %',rate:v=>(v?'Zeiten je Oktave × '+dc(Math.pow(2,-v/15),2):'aus'),
temp:v=>TEMP_T[TEMPS.indexOf(v)]||v,hz:v=>'A4 = '+v+' Hz',vc:v=>(v>=6?'immer voll':'Kurve '+v),ac:v=>(v===0?'kein Druck':v===6?'leicht, schnell voll':'Kurve '+v),
pb:v=>'±'+v+' HT',tfx:v=>(v?'Echo und Hall an':'Echo und Hall umgangen'),lbal:v=>'B '+v+' %',lpan:v=>(v?'A '+(v<0?'rechts':'links')+', B '+(v<0?'links':'rechts')+' '+Math.abs(v)+' %':'Mitte'),
init:v=>({'1osc':'ein Oszillator, Säge','2osc':'zwei Oszillatoren, verstimmt',vel:'Anschlag auf die Filter-Hüllkurve',rand:'Zufall (hörbar)'})[v]||v};
const oscP=o=>[I_('MASK',o+'.m',0,511,X.mask,{m3:1}),I_('SEMI',o+'.st',-60,60,X.semi),I_('TUNE',o+'.tu',-50,50,X.ct),I_('START',o+'.ds',-256,256,X.mstart),I_('SPD',o+'.dv',1,40,X.dspd)];
const envP=o=>[I_('L',o+'.e.l',0,99,X.lvl),I_('A',o+'.e.a',0,15,X.time),I_('D',o+'.e.d',0,15,X.time),I_('S',o+'.e.s',0,15,X.sus),I_('R',o+'.e.r',0,15,X.time),B_('LOOP',o+'.e.lp',X.loop)];
const slotsP=(base,nm,list,lo,pre,ext,pg)=>{
const out=[];
for(let s=0;s<4;s++){
if(s&&!(+(getP(pg,base+'.'+(s-1)+'.1'))||0))break;
const d=L_(pre+'DEST'+(s?s+1:''),base+'.'+s+'.0',list,list.map(x=>DEST_L[x]),X.dest),a=I_(pre+'AMT'+(s?s+1:''),base+'.'+s+'.1',lo,99,X.amt);
if(ext)out.push(a,d);else out.push(d,a);
}
return out;
};
function params(mode,env,pg){
switch(mode){
case'osc1':return env?envP('o1'):oscP('o1');
case'osc2':return env?envP('o2'):oscP('o2');
case'noise':return env?envP('n'):[I_('FREQ','n.fr',0,99,X.nfreq)];
case'filter':return env?envP('f'):[I_('CUTF','f.cu',0,99,X.cut),I_('RESO','f.re',0,99,X.reso),L_('MODE','f.md',FMODES,['LP','HP','BP','NOTCH'],X.fmode),I_('TRK','f.tk',0,100,X.pct)];
case'lfo1':case'lfo2':{const l=mode==='lfo1'?'l1':'l2',s1=slotsP(l+'.t','',T_LFO,0,'',true,pg);
return[s1[0],I_('SPD',l+'.sp',0,99,X.lspd),s1[1],L_('WAVE',l+'.w',WAVES,['SIN','SQR','UP','DOWN','SAWS','STEP','HSIN','RAND'],X.wave),I_('DLAY',l+'.dl',0,15,X.dlay),I_('DCAY',l+'.dc',0,15,X.dcay)]
.concat(s1.slice(2).map((x,k)=>(k%2?x:x)).reduce((a,x,k,A)=>(k%2?a:a.concat([A[k+1],x])),[]));}
case'fx':return[I_('1BAL','fx.b1',0,100,X.bal),L_('1TYP','fx.t1',FX1,FX1,X.fxt),I_('2BAL','fx.b2',0,100,X.bal),L_('2TYP','fx.t2',FX2,FX2,X.fxt),B_('SYNC','fx.sy',X.sync)];
case'arp':return[L_('TYPE','ar.t',ARPS,ARPS.map(x=>x.toUpperCase()),X.arp),I_('SPD','ar.sp',20,400,X.bpm),B_('HOLD','ar.ho',X.onoff),B_('TRIG','ar.tr',X.onoff)];
case'pitch':return[I_('START','pe.ds',-63,63,X.pst),I_('SPD','pe.dv',1,40,X.dspd),I_('END','pe.de',-63,63,X.pst)];
case'mod':return[].concat(slotsP('mo.v','',T_V,-99,'V-',false,pg),slotsP('mo.mw','',T_MW,-99,'M-',false,pg),slotsP('mo.at','',T_MW,-99,'AT-',false,pg));
case'general':return[L_('MODE','g.mo',MODES,MODE_L,X.mode),I_('VOL','g.vo',0,99,X.vol),I_('SEMI','g.st',-48,48,X.semi),I_('PORT','g.po',0,13,X.port),I_('PANS','g.ps',0,15,X.pans),I_('RATE','g.ra',0,15,X.rate)];
case'global':return[L_('TEMP','gl.tm',TEMPS,TEMPS.map(x=>x.toUpperCase()),X.temp,{r:1}),I_('SEMI','gl.st',-24,24,X.semi,{r:1}),I_('TUNE','gl.tn',400,470,X.hz,{r:1}),
L_('VEL CURVE','gl.vc',VC,['1','2','3','4','5','MAX'],X.vc,{r:1}),L_('AT CURVE','gl.ac',AC,['1','2','3','4','5','6','NONE'],X.ac,{r:1}),
I_('PITCH BEND','gl.pb',0,12,X.pb,{r:1}),B_('TIME FX','gl.tf',X.tfx,{r:1})];
case'layer':case'split':return[{n:'PROG',t:'place',k:null},I_('SEMI','ly.semi',-24,24,X.semi,{r:1}),I_('BAL','ly.bal',0,100,X.lbal,{r:1}),I_('PAN','ly.pan',-99,99,X.lpan,{r:1}),I_('TUNE','ly.tune',-50,50,X.ct,{r:1})];
case'voice':return[{n:'PROG',t:'place',k:null}];
case'init':return[L_('INIT','$init',INITS,['1OSC','2OSC','VEL','RAND'],X.init,{v:1})];
case'write':return[{n:'WRITE',t:'slot',k:null}];
}
return[];
}
const SEC={voice:'VOICE',layer:'LAYER',split:'SPLIT',init:'INIT',write:'WRITE',global:'GLOBAL',osc1:'OSC1',osc2:'OSC2',noise:'NOISE',filter:'FILTER',lfo1:'LFO1',lfo2:'LFO2',
fx:'FX',arp:'ARP',pitch:'PITCH',mod:'MOD',general:'GENERAL'};
const ENVK=['osc1','osc2','noise','filter'],ENVO={osc1:'o1',osc2:'o2',noise:'n',filter:'f'};
const P={i:-1,mode:'voice',pi:0,env:false,ab:'a',multi:null,held:new Map(),cmpOn:false,initSel:0,wSlot:0,bPlace:{},splitHeld:false,
el:null,disp:{txt:'',job:null,q:null},dirty:true,blinkT:0,at:new Map(),atBar:new Map(),seen:false,valT0:0};
const bmOf=()=>{const s_=sndOf(P.i);return s_&&s_.engine==='bm'&&s_.p.bm?s_.p.bm:null;};
const progOf=(bm,ab)=>(ab==='b'&&bm.b?bm.b:bm.a);
function pathGet(o,k){if(!o)return undefined;const ks=k.split('.');let x=o;for(const s of ks){if(x==null)return undefined;x=x[s];}return x;}
function pathSet(o,k,v){const ks=k.split('.');let x=o;for(let j=0;j<ks.length-1;j++){if(x[ks[j]]==null)x[ks[j]]=/^\d+$/.test(ks[j+1])?[]:{};x=x[ks[j]];}x[ks[ks.length-1]]=v;}
function getP(pg,k){return pathGet(pg,k);}
const curAB=()=>{const bm=bmOf();return bm&&P.ab==='b'&&bm.b?'b':'a';};
function pList(){const bm=bmOf();if(!bm)return[];return params(P.mode,P.env&&ENVK.includes(P.mode),progOf(bm,curAB()));}
function curPar(){const L=pList();if(!L.length)return null;if(P.pi>=L.length)P.pi=L.length-1;return L[P.pi];}
function valOf(d,ab){const bm=bmOf();if(!bm||!d)return null;if(d.k==='$init')return INITS[P.initSel];if(d.t==='place')return placeCode(d);if(d.t==='slot')return P.wSlot;return d.r?pathGet(bm,d.k):pathGet(progOf(bm,ab||curAB()),d.k);}
function initVal(d){if(!d||!d.k||d.k==='$init')return null;return d.r?pathGet(SQBM.init(),d.k):pathGet(SQBM.prog(),d.k);}
function fmtV(d,v){
if(!d)return'';
if(d.t==='place')return placeCode(d);
if(d.t==='slot')return'U'+String(P.wSlot).padStart(2,'0');
if(v==null)return'----';
if(d.t==='b')return v?' ON':'OFF';
if(d.t==='l'){const j=d.L.indexOf(v);return j>=0?d.D[j]:String(v).toUpperCase();}
if(d.m3)return String(v).padStart(3,'0');
return String(v);
}
const lcdT=(d,v)=>(d&&d.x?d.x(v):'');
const SEG={' ':'','-':'g','_':'d','0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgedc','7':'abc','8':'abcdefg','9':'abcdfg',
A:'abcefg',B:'fgedc',C:'afed',D:'bcdeg',E:'afged',F:'afge',G:'afedc',H:'fbgec',I:'ef',J:'bcde',K:'fgecb',L:'fed',M:'aecf',N:'ceg',O:'abcdef',
P:'abfge',Q:'abcfg',R:'eg',S:'afgcd',T:'fged',U:'fedcb',V:'fedcb',W:'bdf',X:'fbgec',Y:'fbgcd',Z:'abged','/':'beg','=':'gd','+':'gfe',"'":'f'};
function dispSet(t){
t=String(t).toUpperCase();
const num=/^[\s\-+0-9]*$/.test(t),s=(num?t.padStart(4,' '):t.padEnd(4,' ')).slice(0,4);
P.disp.txt=s;const D=P.el&&P.el.disp;if(!D)return;
for(let j=0;j<4;j++){const on=SEG[s[j]]!=null?SEG[s[j]]:'';const g=D[j];if(g._on===on)continue;g._on=on;for(const k of'abcdefg')g[k].classList.toggle('on',on.includes(k));}
}
function dispStop(){const J=P.disp.job;if(J){clearTimeout(J);P.disp.job=null;}}
function dispRun(name,then){
dispStop();name=String(name);
if(name.length<=4){dispSet(name);P.disp.job=setTimeout(()=>{P.disp.job=null;then();},600);return;}
let k=0;const step=()=>{dispSet(name.slice(k,k+4));k++;if(k+4<=name.length+0)P.disp.job=setTimeout(step,1000/6);else P.disp.job=setTimeout(()=>{P.disp.job=null;then();},1000/6*2);};step();
}
function dispPar(withName){
const d=curPar();if(!d){dispSet('----');return;}
const show=()=>{const v=valOf(d),t=fmtV(d,v);if(t.length>4)dispRun(t,()=>dispSet(short4(t)));else dispSet(t);};
if(withName&&d.t!=='place'&&d.t!=='slot')dispRun(d.n,show);else{dispStop();show();}
}
function lcdPar(){
const d=curPar();if(!d||!ED.lcd)return;
const sec=(P.env&&ENVK.includes(P.mode)?'ENV ':'')+SEC[P.mode]+(P.multi?' + '+P.multi.slice(1).map(m=>SEC[m]).join(' + '):'')+(curAB()==='b'&&!['global','layer','split'].includes(P.mode)?' (B)':'');
if(d.t==='place'){const r=placeCur(d);lcdShow(sec,(d.n==='PROG'&&P.mode!=='voice'?'PROG · ':'')+placeCode(d)+' · '+(r?r.name:'kein Klang'));return;}
if(d.t==='slot'){const U=ownList(),r=U[P.wSlot];lcdShow(sec,fmtV(d)+' · '+(r?'überschreibt „'+r.name+'“':'neuer Platz'));return;}
const v=valOf(d);lcdShow(sec,d.n+' · '+fmtV(d,v).trim()+' · '+lcdT(d,v));
}
function facList(){try{if(window.BMFAC&&BMFAC.list)return BMFAC.list();}catch(e){logErr(e);}return[{id:'bm-p00',name:'INIT',bm:SQBM.init()}];}
function ownList(){return(LIB.ok?LIB.lib.all():[]).filter(s=>s.engine==='bm').sort((a,b)=>(a.ct||0)-(b.ct||0));}
function posOf(snd){if(!snd)return null;const o=snd.origin;if(!o)return null;const U=ownList(),u=U.findIndex(r=>r.id===o);if(u>=0)return-(u+1);const F=facList(),f=F.findIndex(r=>r.id===o);return f>=0?f:null;}
const codeOf=x=>(x==null?'----':x>=0?'P'+String(x).padStart(2,'0'):'U'+String(-x-1).padStart(2,'0'));
function recAt(x){if(x==null)return null;if(x>=0)return facList()[x]||null;return ownList()[-x-1]||null;}
function placeCode(d){if(P.mode==='voice')return codeOf(posOf(sndOf(P.i)));const bm=bmOf();if(!bm||!bm.b)return'----';const x=P.bPlace[P.i];return x!=null?codeOf(x):'PROG';}
function placeCur(d){if(P.mode==='voice')return sndOf(P.i);const bm=bmOf();if(!bm||!bm.b)return null;return recAt(P.bPlace[P.i])||{name:'Programm B'};}
function soundOfRec(r){
const cur=sndOf(P.i);if(!r)return null;
if(r.engine==='bm')return FACTORY_BY_ID.has(r.id)?factorySound(r.id):soundCopy(r);
const s_=deep(cur);s_.p.bm=SQBM.normBm(r.bm||SQBM.init());s_.name=r.name;s_.origin=r.id&&!String(r.id).startsWith('bm-p')?r.id:(r.id||null);return s_;
}
function retrigHeld(i){
const now=nowT();
for(const id in R.inputs){const inp=R.inputs[id];if(!inp||inp.route!=='play'||inp.track!==i)continue;const vel=inp.voice&&inp.voice.vel||.8;if(inp.voice)inp.voice.release(now,.004);inp.voice=spawnVoice(i,inp.note,vel,now+.01,{src:'live'});}
}
function loadPlace(x){
try{if(window.BMARP)BMARP.stop(P.i);}catch(e){}
const r=recAt(x);if(!r)return false;const s_=soundOfRec(r);if(!s_)return false;
UI.ab=null;applySound(P.i,s_);bmSync(true);retrigHeld(P.i);return true;
}
function placeStep(dir){
const s_=sndOf(P.i);let x=P.mode==='voice'?posOf(s_):P.bPlace[P.i];
const nF=facList().length,nU=ownList().length;
if(x==null)x=dir>0?0:-1;else x+=dir;
if(x>=nF)x=nF-1;if(x<-nU)x=-nU;if(x<0&&!nU)x=0;
if(P.mode==='voice'){if(x===posOf(s_))return false;return loadPlace(x);}
const r=recAt(x);if(!r)return false;const bm=bmOf();if(!bm)return false;
const src=r.engine==='bm'?SQBM.normBm(r.p&&r.p.bm):SQBM.normBm(r.bm);
bm.b=deep(src.a);P.bPlace[P.i]=x;bmChanged(null);bmSync(true);return true;
}
function bmChanged(d,ab){
UI.sndVer++;UI.dirty.strip=UI.dirty.edHead=true;markDirty();
const bm=bmOf();if(!bm||!d)return;
if(d.r)bmPost(P.i,{t:d.k.startsWith('ly.')?'ly':'gl',p:deep(d.k.startsWith('ly.')?bm.ly:bm.gl)});
else bmPost(P.i,{t:'set',ab:ab||curAB(),k:d.k,v:pathGet(progOf(bm,ab||curAB()),d.k)});
}
function bmSync(full){if(full)bmResend(P.i);}
function targets(d){
if(!P.multi)return[[d,curAB()]];
const out=[];for(const m of P.multi){const L=params(m,P.env&&ENVK.includes(m),progOf(bmOf(),curAB()));const e=L.find(x=>x.n===d.n);if(e)out.push([e,curAB()]);}
return out;
}
function setVal(d,v){
const bm=bmOf();if(!bm||!d||!d.k||P.cmpOn)return false;
if(d.k==='$init'){const j=INITS.indexOf(v);if(j<0||j===P.initSel)return false;P.initSel=j;return true;}
let ch=false;
for(const[e,ab]of targets(d)){
let x=v;if(e.t==='i'||e.t==='b')x=clamp(Math.round(+x),e.lo,e.hi);else if(!e.L.includes(x))continue;
const o=e.r?bm:progOf(bm,ab);if(pathGet(o,e.k)===x)continue;
pathSet(o,e.k,x);bmChanged(e,ab);ch=true;
}
return ch;
}
function stepVal(d,n){
if(!d||P.cmpOn)return false;
if(d.t==='place')return placeStep(n>0?1:-1);
if(d.t==='slot'){const nU=ownList().length,w=clamp(P.wSlot+n,0,nU);if(w===P.wSlot)return false;P.wSlot=w;return true;}
const v=valOf(d);
if(d.t==='l'){const j=d.L.indexOf(v),k=clamp((j<0?0:j)+n,0,d.L.length-1);return setVal(d,d.L[k]);}
return setVal(d,clamp((+v||0)+n,d.lo,d.hi));
}
function shown(withName){dispPar(withName);lcdPar();P.dirty=true;paintSoon();}
const MODEK=['voice','layer','split','init','write','global','osc1','osc2','noise','filter','lfo1','lfo2','fx','arp','pitch','mod','general'];
const multiOk=(a,b)=>(P.env?ENVK.includes(a)&&ENVK.includes(b):['osc1','osc2'].includes(a)&&['osc1','osc2'].includes(b))&&a!==b;
const single=()=>pList().length===1;
function enterMode(m){P.mode=m;P.pi=0;P.multi=null;}
function keyDown(id,ev){
const i=P.i,s_=sndOf(i);if(!s_||!s_.p.bm)return;
haptic('tick');
if(P.wName&&id!=='write')nameClose();
if(MODEK.includes(id)){
const held=[...P.held.keys()].filter(k=>k!==id&&MODEK.includes(k));
if(held.length&&multiOk(held[0],id)){
const base=P.multi||[held[0]];if(P.mode!==base[0]||P.multi==null){P.mode=base[0];P.pi=0;}
if(!base.includes(id))P.multi=base.concat([id]);else P.multi=base.length>1?base:null;
shown(true);return;
}
}
switch(id){
case'voice':{
if(P.cmpOn){cmpEnd();return;}
const bm=s_.p.bm;
if(bm.ly.md!=='ein'&&curAB()==='b'){P.ab='a';enterMode('voice');shown(false);return;}
if(bm.ly.md!=='ein'&&P.mode==='voice'){soundEdit(i,NM()+' Layer/Split aus',()=>{bm.ly.md='ein';bmChanged({r:1,k:'ly.md'});});P.ab='a';shown(false);dispSet(' OFF');return;}
enterMode('voice');P.ab='a';shown(false);return;
}
case'layer':case'split':{
const md=id==='layer'?'lay':'spl',bm=s_.p.bm;
if(P.mode===id&&!P.multi){P.pend=id;return;}
enterMode(id);P.ab='b';
if(bm.ly.md!==md)soundEdit(i,NM()+(id==='layer'?' Layer':' Split'),()=>{bm.ly.md=md;bmChanged({r:1,k:'ly.md'});});
shown(false);return;
}
case'init':{
if(P.mode==='init'){doInit(INITS[P.initSel]);return;}
enterMode('init');P.initSel=0;shown(false);return;
}
case'write':{
if(P.mode==='write'){if(P.wName)nameDone();else writeName();return;}
enterMode('write');const U=ownList(),x=posOf(s_);P.wSlot=x!=null&&x<0?-x-1:U.length;shown(false);return;
}
case'compare':{if(P.cmpOn)cmpEnd();else cmpStart();return;}
case'seq':{P.env=!P.env;if(ENVK.includes(P.mode))P.pi=0;if(P.multi&&!P.multi.every(m=>(P.env?ENVK:['osc1','osc2']).includes(m)))P.multi=null;lcdShow('SEQ/ENV',P.env?'ON':'OFF');shown(true);return;}
case'octL':case'octR':{
const dir=id==='octL'?-1:1;
if(P.env){ensureAudio();if(dir<0)recPress(AU.ctx?AU.ctx.currentTime:null);else togglePlay();P.dirty=true;paintSoon();return;}
const o=kbOctave()+dir;if(o<2||o>6){haptic('snap');return;}
changeOctave(dir);lcdShow('OCTAVE',(o-4>0?'+':'')+(o-4)+' Oktave'+(Math.abs(o-4)===1?'':'n'));P.dirty=true;paintSoon();return;
}
case'parL':case'parR':{
const dir=id==='parL'?-1:1,d=curPar();if(!d)return;
if(single()||P.mode==='voice'){const b=soundSnapshot(i);const ch=stepVal(d,dir);if(P.mode!=='voice')commitSound(i,b,NM()+' · '+d.n);else commitSound(i,b,NM()+' Klang');shown(false);if(!ch)haptic('snap');return;}
const n=pList().length;P.pi=(P.pi+dir+n)%n;shown(true);return;
}
default:
if(!MODEK.includes(id))return;
if(P.mode===id&&!P.multi){if(id==='arp'){P.pend=id;return;}const n=pList().length;if(n>1)P.pi=(P.pi+1)%n;shown(true);return;}
enterMode(id);if(['global'].includes(id)){}shown(true);
}
}
function keyUp(id){
if(id==='split')splitArm(false);
if(P.pend===id){P.pend=null;const n=pList().length;if(n>1)P.pi=(P.pi+1)%n;shown(true);}
}
function keyHold(id){
if(P.pend===id)P.pend=null;
if(id==='arp'){try{if(window.BMARP&&BMARP.stop)BMARP.stop(P.i);}catch(e){logErr(e);}}
}
function splitArm(on){
P.splitHeld=!!on;
if(on){UI.mkSplitArm=n=>{const i=P.i,s_=sndOf(i);if(!s_||!s_.p.bm)return;if(P.pend==='split')P.pend=null;if(s_.p.bm.ly.sp!==n)soundEdit(i,NM()+' Splitpunkt',()=>{s_.p.bm.ly.sp=n;bmChanged({r:1,k:'ly.sp'});});lcdShow('SPLIT','Splitpunkt '+noteLabel(n));};}
else if(UI.mkSplitArm&&!mkSplitOwned())UI.mkSplitArm=null;
}
const mkSplitOwned=()=>typeof MKUI!=='undefined'&&MKUI.P&&MKUI.P.splitArm;
function initBm(kind){
const bm=SQBM.init(),a=bm.a;
if(kind==='2osc'||kind==='vel'){a.o2.m=7;a.o2.e.l=99;a.o1.tu=-3;a.o2.tu=3;}
if(kind==='vel'){a.f.cu=40;a.f.re=0;a.f.md='lp';Object.assign(a.f.e,{l:35,a:0,d:8,s:5,r:4});a.mo.v[0]=['feg',60];}
if(kind==='rand'){
const R_=Math.random,I=(lo,hi)=>lo+Math.floor(R_()*(hi-lo+1));
for(const o of[a.o1,a.o2]){o.m=I(0,511);o.st=[0,0,-12,12][I(0,3)];o.tu=I(-8,8);o.ds=R_()<.5?0:I(-48,48);o.dv=I(5,35);Object.assign(o.e,{l:I(0,99),a:I(0,8),d:I(0,12),s:I(0,15),r:I(0,10),lp:0});}
if(a.o1.e.l<60&&a.o2.e.l<60)a.o1.e.l=I(60,99);
a.f.cu=I(30,99);a.f.re=I(0,85);a.f.md=FMODES[I(0,3)];a.f.tk=I(0,100);Object.assign(a.f.e,{l:I(0,60),a:I(0,8),d:I(0,12),s:I(0,15),r:I(0,10),lp:0});
if(a.f.cu<40&&a.f.re>85)a.f.re=85;
}
return bm;
}
function doInit(kind){
const i=P.i,cur=sndOf(i);if(!cur)return;
soundEdit(i,NM()+' Init',()=>{const s_=deep(cur);s_.p.bm=SQBM.normBm(initBm(kind));s_.name='INIT';s_.origin=null;UI.ab=null;applySound(i,s_);bmSync(true);});
enterMode('voice');P.ab='a';dispSet(['1OSC','2OSC','VEL','RAND'][INITS.indexOf(kind)]);lcdShow('INIT',kind.toUpperCase()+' · '+X.init(kind));P.dirty=true;paintSoon();
}
function writeName(){
const i=P.i,tr=S.tracks[i],slot=P.wSlot,U=ownList(),over=U[slot]||null,E_=P.el;if(!E_)return;
nameClose();
const z=E_.Ly.z,top=E_.land?z.seq.y-2:z.seq.y-2,bot=(E_.land?z.compare.y:z.compare.y)+Z+2;
const box=el('div','bmname');box.style.cssText=`left:${z.seq.x}px;top:${top}px;width:${z.compare.x+Z-z.seq.x}px;height:${bot-top}px`;
box.innerHTML='<b>U'+String(slot).padStart(2,'0')+'</b>';
const inp=el('input','tin');inp.value=over?over.name:tr.sound.name;inp.maxLength=32;inp.setAttribute('aria-label','Name des Klangs');inp.setAttribute('enterkeyhint','done');
box.appendChild(inp);E_.plate.appendChild(box);
on(inp,'keydown',e=>{if(e.key==='Enter'){e.preventDefault();nameDone();}else if(e.key==='Escape'){e.preventDefault();nameClose();}e.stopPropagation();});
P.wName={box,inp,i,slot,over};dispStop();dispSet('NAME');lcdShow('WRITE','U'+String(slot).padStart(2,'0')+' · Name eingeben · Write = sichern');
setTimeout(()=>{try{inp.focus();inp.select();}catch(e){}},30);
}
function nameClose(){const W=P.wName;if(!W)return;P.wName=null;try{W.inp.blur();}catch(e){}W.box.remove();}
function nameDone(){const W=P.wName;if(!W)return;const nm=W.inp.value;nameClose();writeDo(W.i,W.slot,W.over,nm);}
async function writeDo(i,slot,over,name){
const tr=S.tracks[i];if(!tr)return;
try{
if(over){const o0=tr.sound.origin;tr.sound.origin=over.id;try{await saveSound(i,name,'overwrite');}catch(e){tr.sound.origin=o0;throw e;}}
else await saveSound(i,name,'new');
if(P.i===i){enterMode('voice');dispStop();dispSet('DONE');lcdShow('WRITE','U'+String(slot).padStart(2,'0')+' · „'+tr.sound.name+'“ gesichert');P.dirty=true;paintSoon();}
}catch(e){logErr(e);toast('Sichern fehlgeschlagen');}
}
function cmpStart(){
const i=P.i,s_=sndOf(i);const oR=s_&&originRec(s_);if(!s_||!soundEdited(s_)||!oR||oR.engine!=='bm'){dispStop();dispSet('COMP');lcdShow('COMPARE','kein gespeicherter Stand zum Vergleichen');setTimeout(()=>{if(!P.cmpOn)dispPar(false);},700);return;}
toggleAB(i);P.cmpOn=!!(UI.ab&&UI.ab.t===i&&UI.ab.side==='B');bmSync(true);dispStop();dispSet('COMP');lcdShow('COMPARE','COMP · der gespeicherte Stand spielt');P.dirty=true;paintSoon();
}
function cmpEnd(){const i=P.i;if(UI.ab&&UI.ab.t===i&&UI.ab.side==='B')toggleAB(i);P.cmpOn=false;bmSync(true);shown(false);}
const KEYS_A=['voice','layer','split','init','write','global'],KEYS_B=['osc1','osc2','noise','filter','lfo1','lfo2','fx','arp','pitch','mod','general'];
const LAB={octL:'',octR:'',voice:'Voice',layer:'Layer',split:'Split',init:'Init',write:'Write',global:'Global',parL:'',parR:'',seq:'Seq/Env',osc1:'Osc1',osc2:'Osc2',
noise:'Noise',filter:'Filter',lfo1:'LFO1',lfo2:'LFO2',fx:'FX',arp:'Arp',pitch:'Pitch',mod:'Mod',general:'General',compare:'Compare',vol:'Vol',value:'Value'};
const MASKS=[7,8,15,28,31,47,56,63,72,79,95,120];
const Z=44;
let TOP=11,LBL=12;
function layout(W,H,land){
TOP=11;LBL=12;let vt=false;const nd=()=>(land?2*(TOP+Z+LBL):2*TOP+4*(Z+LBL));
if(H<nd()+4){TOP=10;LBL=11;}if(H<nd()+3){TOP=9;LBL=10;vt=true;}
const z={},put=(id,x,y,w,h,kind)=>{z[id]={id,x:Math.round(x),y:Math.round(y),w,h,kind};};
const extra={lines:[],texts:[],ov:null};
if(land){
const cols=14,wc=c=>(c===12?56:Z),ovW=W>=720&&W-13*Z-56-13*2>=4*19?Math.min(132,W-13*Z-56-13*2):0;
const rest=W-13*Z-56-(ovW?ovW+8:0),g=Math.max(0,Math.min(8,Math.floor(rest/14)));
const tot=13*Z+56+13*g+(ovW?ovW+Math.max(8,g):0),x0=Math.max(0,Math.floor((W-tot)/2));
const cx=[];let x=x0;for(let c=0;c<cols;c++){cx.push(x);x+=wc(c)+g;}
const need=TOP+Z+LBL+TOP+Z+LBL,gy=Math.max(0,Math.min(10,Math.floor((H-need-4)/3))),y0=Math.max(1,Math.floor((H-need-2*gy)/2));
const yA=y0+TOP,yB=yA+Z+LBL+gy+TOP;
put('vol',cx[0],yA,Z,Z,'knob');put('octL',cx[1],yA,Z,Z,'key');put('octR',cx[2],yA,Z,Z,'key');
KEYS_A.forEach((k,j)=>put(k,cx[3+j],yA,Z,Z,'key'));
put('disp',cx[9],yA,cx[11]+Z-cx[9],Z,'disp');put('parL',cx[12]+6,yA,Z,Z,'key');put('parR',cx[13],yA,Z,Z,'key');
put('seq',cx[0],yB,Z,Z,'key');KEYS_B.forEach((k,j)=>put(k,cx[1+j],yB,Z,Z,'key'));put('value',cx[12],yB,56,Z,'knob');put('compare',cx[13],yB,Z,Z,'key');
if(ovW)extra.ov={x:cx[13]+Z+Math.max(8,g),y:yA-TOP,w:ovW,h:yB+Z+LBL-(yA-TOP),rows:ovW>=6*20?2:3,per:ovW>=6*20?6:4};
extra.H=need+2*gy;extra.yA=yA;extra.yB=yB;
}else{
const g=Math.max(0,Math.min(8,Math.floor((W-7*Z)/6))),x0=Math.max(0,Math.floor((W-7*Z-6*g)/2)),cx=c=>x0+c*(Z+g);
const ovH=W>=312+2&&H>=4*(Z+LBL)+2*TOP+40?38:0;
const need=2*TOP+4*(Z+LBL)+ovH,gy=Math.max(0,Math.min(6,Math.floor((H-need-4)/5))),y0=Math.max(2,Math.min(6,Math.floor((H-need-4*gy)/2)));
const y1=y0+TOP,y2=y1+Z+LBL+gy,y3=y2+Z+LBL+gy+TOP,y4=y3+Z+LBL+gy;
put('vol',cx(0),y1,Z,Z,'knob');put('octL',cx(1),y1,Z,Z,'key');put('octR',cx(2),y1,Z,Z,'key');put('voice',cx(3),y1,Z,Z,'key');put('layer',cx(4),y1,Z,Z,'key');put('split',cx(5),y1,Z,Z,'key');
put('init',cx(0),y2,Z,Z,'key');put('write',cx(1),y2,Z,Z,'key');put('global',cx(2),y2,Z,Z,'key');put('disp',cx(3),y2,2*Z+g,Z,'disp');put('parL',cx(5),y2,Z,Z,'key');put('parR',cx(6),y2,Z,Z,'key');
['seq','osc1','osc2','noise','filter','lfo1','lfo2'].forEach((k,j)=>put(k,cx(j),y3,Z,Z,'key'));
['fx','arp','pitch','mod','general'].forEach((k,j)=>put(k,cx(j),y4,Z,Z,'key'));put('value',cx(5),y4,Z,Z,'knob');put('compare',cx(6),y4,Z,Z,'key');
if(ovH)extra.ov={x:Math.round((W-312)/2),y:y4+Z+LBL+gy,w:312,h:ovH,rows:1,per:12};
extra.H=Math.min(H,2*y0+need+4*gy+(ovH?gy:0));extra.yA=y1;extra.yB=y3;
}
return{z,extra,W,H,land,vt};
}
const SVGNS='http://www.w3.org/2000/svg';
const svgEl=(t,a)=>{const e=document.createElementNS(SVGNS,t);for(const k in a||{})e.setAttribute(k,a[k]);return e;};
function maskPts(M,n){
const b=M?32-Math.clz32(M):0,S_=1<<b,out=[];
for(let j=0;j<=n;j++){const s=(j/n)*S_*.99999,p=Math.floor(s),f=s-p,m=p&M;out.push(m<32?Math.sin(2*Math.PI*(m+f)/32):0);}
return out;
}
function segDigit(svg,x0,w,h){
const t=Math.max(2,w*.16),g={},P_=(pts,k)=>{const e=svgEl('polygon',{points:pts.map(p=>(x0+p[0]-p[1]*.08).toFixed(1)+','+p[1].toFixed(1)).join(' '),class:'sg'});svg.appendChild(e);g[k]=e;};
const L=t*.5,y1=h*.08,ym=h/2,y2=h*.92,x1=w*.12,x2=w*.88;
const H_=(y,k)=>P_([[x1+L,y],[x1+L+t*.6,y-t/2],[x2-L-t*.6,y-t/2],[x2-L,y],[x2-L-t*.6,y+t/2],[x1+L+t*.6,y+t/2]],k);
const V_=(x,ya,yb,k)=>P_([[x,ya+L],[x+t/2,ya+L+t*.6],[x+t/2,yb-L-t*.6],[x,yb-L],[x-t/2,yb-L-t*.6],[x-t/2,ya+L+t*.6]],k);
H_(y1,'a');V_(x2,y1,ym,'b');V_(x2,ym,y2,'c');H_(y2,'d');V_(x1,ym,y2,'e');V_(x1,y1,ym,'f');H_(ym,'g');
return g;
}
function drawRec(c){const s=svgEl('svg',{viewBox:'0 0 10 10',class:'ic'});s.appendChild(svgEl('circle',{cx:5,cy:5,r:3.6}));c.appendChild(s);}
function drawPlay(c){const s=svgEl('svg',{viewBox:'0 0 22 10',class:'ic w'});s.appendChild(svgEl('polygon',{points:'1,1 8.5,5 1,9'}));s.appendChild(svgEl('line',{x1:12.5,y1:9.5,x2:14.5,y2:.5}));s.appendChild(svgEl('rect',{x:15.5,y:1.5,width:6.5,height:7}));c.appendChild(s);}
function build(pg,i){
if(P.i!==i){P.i=i;P.mode='voice';P.pi=0;P.multi=null;P.ab='a';P.cmpOn=false;P.env=false;}
if(P.cmpOn&&!(UI.ab&&UI.ab.t===i&&UI.ab.side==='B'))P.cmpOn=false;
const s_=sndOf(i);if(!s_||!s_.p.bm)return;
css();P.wName=null;P.pend=null;
pg.classList.add('bmpg');pg.innerHTML='';
const fr=el('div','bmfr');pg.appendChild(fr);
const r=fr.getBoundingClientRect(),W=Math.floor(r.width),H=Math.floor(r.height);
if(!W||!H){requestAnimationFrame(()=>{if(live(pg,i))build(pg,i);});return;}
const land=window.innerWidth>window.innerHeight,Ly=layout(W,H,land);
const plate=el('div','bmplate'+(land?' q':' h')+(Ly.vt?' vt':''));fr.appendChild(plate);
const U=P.el={fr,plate,pg,W,H,land,Ly,keys:{},disp:null,knobs:{},leds:{}};
const ln=svgEl('svg',{class:'bmln',width:W,height:H,viewBox:'0 0 '+W+' '+H});plate.appendChild(ln);
const z=Ly.z,cx=q=>q.x+q.w/2,txt=(x,y,s,a,cls)=>{const t=svgEl('text',{x,y,'text-anchor':a||'middle',class:cls||'lt'});t.textContent=s;ln.appendChild(t);return t;};
const line=(x1,y1,x2,y2)=>ln.appendChild(svgEl('line',{x1,y1,x2,y2}));
for(const id in z){const q=z[id];if(LAB[id])txt(cx(q),q.y+q.h+LBL-2.5,LAB[id]);}
txt((cx(z.octL)+cx(z.octR))/2,z.octL.y+Z+LBL-2.5,'Octave');txt((cx(z.parL)+cx(z.parR))/2,z.parL.y+Z+LBL-2.5,'Param');
const ys=Math.max(8.5,z.octL.y-2.5),ye=z.osc1.y-2.5,xs=z.vol.x+2;
txt(xs,ys,'Seq','start','lt ls');line(xs+17,ys-3,z.octL.x+6,ys-3);
const rc=el('div','bmic');rc.style.cssText=`left:${cx(z.octL)-14}px;top:${ys-8}px`;drawRec(rc);const rt=el('span','','Rec');rc.appendChild(rt);plate.appendChild(rc);
const pc=el('div','bmic');pc.style.cssText=`left:${cx(z.octR)-11}px;top:${ys-8}px`;drawPlay(pc);plate.appendChild(pc);
txt(z.osc1.x+1,ye,'Env','end','lt ls');line(z.osc1.x+3,ye-3,z.filter.x+z.filter.w-4,ye-3);
for(const k of ENVK)line(cx(z[k]),ye-3,cx(z[k]),ye+1.5);
if(land){line(xs-1.5,ys+1,xs-1.5,z.seq.y+4);line(xs-1.5,z.seq.y+4,z.seq.x+3,z.seq.y+4);}
for(const id in z){
const q=z[id],b=el('div','bmz bm-'+q.kind);b.style.cssText=`left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.h}px`;b.dataset.k=id;plate.appendChild(b);
if(q.kind==='key'){b.innerHTML='<i class="bk"><i class="bf"></i></i>';b.setAttribute('role','button');b.setAttribute('aria-label',LAB[id]||({octL:'Octave ab · Rec',octR:'Octave auf · Start/Stopp',parL:'Param zurück',parR:'Param vor'})[id]);U.keys[id]=b;keyWire(b,id);}
else if(q.kind==='knob'){const d=Math.min(q.w,q.h)-4;b.innerHTML=`<i class="kn" style="width:${d}px;height:${d}px"><i class="kp"></i></i>`;b.setAttribute('role','slider');b.setAttribute('aria-label',LAB[id]);U.knobs[id]=b;knobWire(b,id);}
else if(q.kind==='disp'){
const sv=svgEl('svg',{class:'bmseg',width:q.w-6,height:q.h-6,viewBox:'0 0 '+(q.w-6)+' '+(q.h-6)}),dw=(q.w-14)/4;U.disp=[];
for(let j=0;j<4;j++)U.disp.push(segDigit(sv,4+j*dw,dw,q.h-6));
b.appendChild(sv);b.setAttribute('role','status');b.setAttribute('aria-label','Anzeige');
}
}
const ov=Ly.extra.ov;
if(ov){
const o=svgEl('svg',{class:'bmov',width:ov.w,height:ov.h,viewBox:'0 0 '+ov.w+' '+ov.h}),per=ov.per,cw=ov.w/per,rh=ov.h/ov.rows;
o.style.cssText=`left:${ov.x}px;top:${ov.y}px`;
MASKS.forEach((m,k)=>{
const r_=Math.floor(k/per),c=k%per,x0=c*cw+2,y0=r_*rh,wv=cw-4,hv=rh-13,pts=maskPts(m,48);
o.appendChild(svgEl('polyline',{points:pts.map((y,j)=>(x0+j/48*wv).toFixed(1)+','+(y0+2+(1-y)/2*hv).toFixed(1)).join(' ')}));
const t=svgEl('text',{x:x0+wv/2,y:y0+rh-2.5,'text-anchor':'middle'});t.textContent=String(m).padStart(3,'0');o.appendChild(t);
});
plate.appendChild(o);
}
plate.style.bottom='auto';plate.style.height=(land?H:Ly.extra.H)+'px';
dispSet(P.disp.txt||'----');P.disp.q=null;P.dirty=true;paint();
shown(!P.seen?false:false);
if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(()=>{if(!fr.isConnected){ro.disconnect();return;}const r2=fr.getBoundingClientRect();if(Math.floor(r2.width)===U.W&&Math.floor(r2.height)===U.H)return;
clearTimeout(U.roT);U.roT=setTimeout(()=>{if(live(pg,i)&&P.el===U)build(pg,i);},60);});ro.observe(fr);U.ro=ro;}
}
const live=(pg,i)=>pg.isConnected&&R.editor==='synth'&&R.selT===i&&S.tracks[i]&&S.tracks[i].sound.engine==='bm';
let rafP=0;
function paintSoon(){if(!rafP)rafP=requestAnimationFrame(()=>{rafP=0;paint();});}
function ledState(){
const bm=bmOf(),o={};if(!bm)return o;
for(const k of MODEK)o[k]=0;
if(P.multi)for(const k of P.multi)o[k]=1;else if(P.mode)o[P.mode]=1;
if(bm.ly.md==='lay'&&!(P.mode==='layer'))o.layer=curAB()==='b'?1:2;
if(bm.ly.md==='spl'&&!(P.mode==='split'))o.split=curAB()==='b'?1:2;
const pa=progOf(bm,'a'),held=Object.values(R.inputs).some(x=>x&&x.track===P.i&&x.route==='play');
if(pa.ar.t!=='off'&&(held||pa.ar.ho))o.arp=o.arp===1?1:2;
o.seq=P.env?1:0;o.compare=P.cmpOn?1:0;
const tr=S.tracks[P.i],oc=tr?tr.kbOct||4:4;
o.octL=o.octR=0;void oc;
o.parL=o.parR=0;
return o;
}
function paint(){
const U=P.el;if(!U||!U.fr.isConnected)return;
const L=ledState(),bl=Date.now()%500<250;let blink=false;
for(const k in U.keys){const v=L[k]||0;if(v===2)blink=true;const on=v===1||(v===2&&bl);const b=U.keys[k];if(b._on!==on){b._on=on;b.classList.toggle('on',on);}}
const s_=sndOf(P.i),vol=s_&&s_.fx?(s_.fx.vol==null? .8:s_.fx.vol):.8,kv=U.knobs.vol;
if(kv){const a=(-135+270*vol).toFixed(1);if(kv._a!==a){kv._a=a;kv.firstChild.style.transform='rotate('+a+'deg)';}}
const kw=U.knobs.value;if(kw){const a=((P.valRot||0)%360).toFixed(1);if(kw._a!==a){kw._a=a;kw.firstChild.style.transform='rotate('+a+'deg)';}}
clearTimeout(P.blinkT);P.blinkT=0;
if(blink)P.blinkT=setTimeout(paintSoon,250-(Date.now()%250)+2);
}
function keyWire(b,id){
guardTouch(b);
on(b,'pointerdown',e=>{
if(e.button>0)return;e.preventDefault();e.stopPropagation();
try{b.setPointerCapture(e.pointerId);}catch(_){}
if(P.held.has(id))return;
const h={pid:e.pointerId,t:setTimeout(()=>{h.t=0;keyHold(id);},1000)};P.held.set(id,h);
b.classList.add('dn');
try{keyDown(id,e);}catch(err){logErr(err);}
if(id==='split')splitArm(true);
});
const up=e=>{const h=P.held.get(id);if(!h||h.pid!==e.pointerId)return;clearTimeout(h.t);P.held.delete(id);b.classList.remove('dn');keyUp(id);};
on(b,'pointerup',up);on(b,'pointercancel',up);on(b,'lostpointercapture',up);
on(b,'contextmenu',e=>e.preventDefault());
}
function knobWire(b,id){
guardTouch(b);let g=null,lastTap=0;
on(b,'pointerdown',e=>{
if(e.button>0||g)return;e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId);}catch(_){}
const r=b.getBoundingClientRect(),d=id==='value'?curPar():null;
g={pid:e.pointerId,x0:e.clientX,y0:e.clientY,lx:e.clientX,ly:e.clientY,lt:e.timeStamp,cx:r.left+r.width/2,cy:r.top+r.height/2,acc:0,moved:false,circ:false,ang:null,arc:0,d,
before:soundSnapshot(P.i),vol0:null,fine:false};
g.ang=Math.atan2(e.clientY-g.cy,e.clientX-g.cx);g.dist=Math.hypot(e.clientY-g.cy,e.clientX-g.cx);
b.classList.add('dn');gestBegin(e.pointerId,()=>knobEnd(null));
if(id==='vol'){const s_=sndOf(P.i);g.vol0=s_.fx.vol==null? .8:s_.fx.vol;volShow(g.vol0);}
else if(d&&!(d.t==='place'||d.t==='slot')){dispStop();dispSet(fmtV(d,valOf(d)));lcdPar();}
});
on(b,'pointermove',e=>{
if(!g||e.pointerId!==g.pid)return;
const dx=e.clientX-g.x0,dy=e.clientY-g.y0;
if(!g.moved&&Math.hypot(dx,dy)<4)return;g.moved=true;
const ang=Math.atan2(e.clientY-g.cy,e.clientX-g.cx),dist=Math.hypot(e.clientX-g.cx,e.clientY-g.cy);
let da=ang-g.ang;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;g.ang=ang;
const far=dist>16&&g.dist>16;g.dist=dist;if(!far)da=0;
g.arc+=da;if(!g.circ&&Math.abs(g.arc)>Math.PI/3)g.circ=true;
let px=g.circ?da*dist:g.ly-e.clientY;
const dt=Math.max(1,e.timeStamp-g.lt),sp=Math.abs(px)/dt;
g.fine=!g.circ&&Math.abs(dx)>40;
const acc=g.fine? .25:Math.min(8,Math.max(1,1+(sp-.25)*7));
g.lx=e.clientX;g.ly=e.clientY;g.lt=e.timeStamp;
P.valRot=(P.valRot||0)+px*1.5;
if(id==='vol'){const s_=sndOf(P.i);let v=clamp((s_.fx.vol==null? .8:s_.fx.vol)+px/8*acc/100,0,1);v=Math.round(v*100)/100;if(v!==s_.fx.vol){s_.fx.vol=v;applyTrackParams(P.i,false);UI.sndVer++;UI.dirty.strip=UI.dirty.edHead=true;markDirty();}volShow(v);paintSoon();return;}
g.acc+=px/8*acc;
const n=g.acc>0?Math.floor(g.acc):Math.ceil(g.acc);
if(n){g.acc-=n;const d=curPar();if(d&&stepVal(d,n)){const v=valOf(d),t=fmtV(d,v);dispStop();dispSet(t.length>4?short4(t):t);lcdPar();haptic('tick');}}
paintSoon();
});
const knobEnd=e=>{
if(!g||(e&&e.pointerId!==g.pid))return;const G=g;g=null;b.classList.remove('dn');if(e&&GEST.has(e.pointerId))gestEnd(e.pointerId);
const i=P.i;
if(!G.moved&&e&&e.type==='pointerup'){
const now=performance.now();
if(now-lastTap<300&&id==='value'){lastTap=0;const d=curPar(),v0=initVal(d);if(v0!=null){setVal(d,v0);commitSound(i,G.before,NM()+' · '+d.n+' Init');shown(false);}return;}
lastTap=now;return;
}
lastTap=0;
if(id==='vol'){commitSound(i,G.before,'Lautstärke');setTimeout(()=>{if(!g)dispPar(false);},800);return;}
const d=G.d;commitSound(i,G.before,NM()+' · '+(d?(d.t==='place'?'Klang':d.n):'Value'));
if(d&&d.t!=='place'&&d.t!=='slot'){const t=fmtV(d,valOf(d));if(t.length>4)dispRun(t,()=>dispSet(short4(t)));}
else shown(false);
};
on(b,'pointerup',knobEnd);on(b,'pointercancel',knobEnd);on(b,'lostpointercapture',knobEnd);
}
function volShow(v){dispStop();dispSet(String(Math.round(v*100)));lcdShow('VOL',Math.round(v*100)+' · Spur-Lautstärke '+Math.round(v*100)+' %');}
function wheels(show){
const A=EL.kbArea;let wh=document.getElementById('bmWh');css();
if(!show){if(wh)wh.hidden=true;A.classList.remove('bmw');return;}
if(!wh){
wh=el('div','','<div class="bmwheel" data-w="bend" role="slider" aria-label="BEND-Rad"><span class="lg">BEND</span><div class="mwell"><div class="mwhl"><i class="mrid"></i></div><i class="mmid"></i></div></div>'+
'<div class="bmwheel" data-w="mod" role="slider" aria-label="MOD-Rad"><span class="lg">MOD</span><div class="mwell"><div class="mwhl"><i class="mrid"></i></div></div></div>');
wh.id='bmWh';A.insertBefore(wh,A.firstChild);wh.querySelectorAll('.bmwheel').forEach(wheelGesture);
}
wh.hidden=false;A.classList.add('bmw');wheelPaint();
}
function wheelPaint(){
const wh=document.getElementById('bmWh');if(!wh||wh.hidden)return;const W=bmWheelOf(R.selT);
for(const e of wh.querySelectorAll('.bmwheel')){const w=e.dataset.w,v=w==='bend'?W.bend:W.mod,n=w==='bend'?(v+1)/2:v;
e.style.setProperty('--n',n.toFixed(4));e.setAttribute('aria-valuenow',String(Math.round(w==='bend'?v*100:v*100)));}
}
function wheelGesture(e){
guardTouch(e);let g=null;const w=e.dataset.w;
on(e,'pointerdown',ev=>{if(ev.button>0||g)return;ev.preventDefault();ev.stopPropagation();try{e.setPointerCapture(ev.pointerId);}catch(_){}
const r=e.querySelector('.mwell').getBoundingClientRect(),W=bmWheelOf(R.selT);g={id:ev.pointerId,y0:ev.clientY,v0:w==='bend'?W.bend:W.mod,span:Math.max(20,r.height-8)};
e.classList.add('press');cancelAnimationFrame(e._ra);bmcTouch(R.selT,w==='bend'?'bd':'mw',true);});
on(e,'pointermove',ev=>{if(!g||ev.pointerId!==g.id)return;
const dy=(g.y0-ev.clientY)/g.span;let v=w==='bend'?clamp(g.v0+dy*2,-1,1):clamp(g.v0+dy,0,1);
if(w==='bend'&&Math.abs(v)<.02)v=0;
v=w==='bend'?Math.round(v*4096)/4096:Math.round(v*1024)/1024;
bmCtl(R.selT,w==='bend'?'bd':'mw',v);wheelPaint();
if(ED.lcd&&R.editor==='synth')lcdShow(w==='bend'?'BEND-RAD':'MOD-RAD',w==='bend'?dc(v,2):Math.round(v*100)+' %');});
const end=ev=>{if(!g||ev.pointerId!==g.id)return;g=null;e.classList.remove('press');bmcTouch(R.selT,w==='bend'?'bd':'mw',false);
if(w==='bend'){const i=R.selT,v0=bmWheelOf(i).bend,t0=performance.now();
const st=()=>{const x=Math.min(1,(performance.now()-t0)/80),v=Math.round(v0*(1-x)*4096)/4096;bmCtl(i,'bd',x>=1?0:v);wheelPaint();if(x<1)e._ra=requestAnimationFrame(st);};st();}};
on(e,'pointerup',end);on(e,'pointercancel',end);
}
function atShape(x){const bm=bmOf2();const ac=bm?bm.gl.ac:4;if(ac===0)return 0;if(ac===6)return Math.min(1,3*x);const gm=[2,1.6,1.3,1,.8][clamp(ac,1,5)-1];return Math.pow(x,gm);}
const bmOf2=()=>{const s_=sndOf(R.selT);return s_&&s_.engine==='bm'&&s_.p.bm?s_.p.bm:null;};
function atSend(){let m=0;for(const a of P.at.values())if(a.on)m=Math.max(m,a.v);m=Math.round(m*1024)/1024;if(m!==P.atLast){P.atLast=m;bmCtl(R.selT,'at',m);}}
function atBar(a){
let b=a.bar;if(!b){b=a.bar=el('i','bmat');document.body.appendChild(b);}
const r=KB.rect||EL.kb.getBoundingClientRect(),h=Math.round(a.v*(r.height-8));
b.style.cssText=`left:${Math.round(a.x0-3)}px;top:${Math.round(r.bottom-4-h)}px;height:${h}px`;b.hidden=!(a.on&&h>0);
}
function atDown(e,note){P.at.set(e.pointerId,{x0:e.clientX,y0:e.clientY,raw:0,v:0,on:true,note,bar:null});bmcTouch(R.selT,'at',true);}
function atMove(e){
const a=P.at.get(e.pointerId);if(!a||!a.on)return false;
if(Math.abs(e.clientX-a.x0)>20){a.on=false;a.v=0;atBar(a);atSend();return false;}
const up=a.y0-e.clientY;a.raw=clamp((up-6)/60,0,1);a.v=atShape(a.raw);atBar(a);atSend();return true;
}
function atUp(e){const a=P.at.get(e.pointerId);if(!a)return;P.at.delete(e.pointerId);if(a.bar)a.bar.remove();atSend();if(!P.at.size)bmcTouch(R.selT,'at',false);}
function css(){
if(document.getElementById('bmcss'))return;
const s=document.createElement('style');s.id='bmcss';
s.textContent=`
:root{--bm-plate:#ecebe6;--bm-plate2:#dddcd6;--bm-ink:#141414;--bm-key:#f6f5f1;--bm-key2:#d8d6cf;--bm-lit:#fff6d8;--bm-glow:#ffd98a;--bm-disp:#0b0b0b;--bm-seg:#ff2a1a;--bm-seg0:#2a0d0b;--bm-knob:#1b1b1d}#synthSheet.bmp .pg.bmpg{position:relative;padding:0;overflow:hidden;display:block;min-height:0}#synthSheet.bmp .sh-body{overflow:hidden}.bmfr{position:absolute;inset:0;overflow:hidden;contain:strict;touch-action:none}.bmplate{position:absolute;inset:0;background:linear-gradient(180deg,var(--bm-plate),var(--bm-plate2));border-radius:8px;box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 #b9b7b0;contain:layout paint}.bmln{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}.bmln line{stroke:var(--bm-ink);stroke-width:1}.bmln text,.bmov text{font:700 9.5px var(--font,'Barlow Semi Condensed',system-ui,sans-serif);fill:var(--bm-ink);letter-spacing:.1px}.bmln text.ls{font-size:9px}.bmplate.vt .bmln text{font-size:8.5px}.bmplate.vt .bmic{font-size:8.5px}.bmic{position:absolute;display:flex;align-items:center;gap:2px;height:10px;pointer-events:none;font:700 9px var(--font,'Barlow Semi Condensed',system-ui,sans-serif);color:var(--bm-ink)}.bmic .ic{width:8px;height:8px;fill:var(--bm-ink);stroke:var(--bm-ink);stroke-width:1.2}.bmic .ic.w{width:20px}.bmz{position:absolute;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.bmz .bk{position:absolute;left:2px;top:2px;width:40px;height:40px;box-sizing:border-box;border-radius:5px;background:linear-gradient(180deg,var(--bm-key),var(--bm-key2));border:1px solid #9d9b94;box-shadow:0 1px 1px rgba(0,0,0,.35),inset 0 1px 0 #fff}.bmz .bf{position:absolute;left:7px;top:7px;right:7px;bottom:7px;border-radius:3px;background:#e9e7e0;box-shadow:inset 0 1px 2px rgba(0,0,0,.18)}.bmz.on .bf{background:radial-gradient(circle at 50% 45%,#fffdf4,var(--bm-lit) 55%,var(--bm-glow));box-shadow:0 0 6px 1px rgba(255,214,120,.85),inset 0 0 3px rgba(255,255,255,.9)}.bmz.dn .bk{transform:translateY(1px);box-shadow:0 0 0 rgba(0,0,0,.3),inset 0 1px 2px rgba(0,0,0,.2)}.bmz.bm-knob{display:flex;align-items:center;justify-content:center}.bmz .kn{position:relative;border-radius:50%;background:radial-gradient(circle at 40% 35%,#4a4a4e,var(--bm-knob) 60%,#050506);box-shadow:0 2px 3px rgba(0,0,0,.45),0 0 0 2px #c9c7c0}.bmz .kp{position:absolute;left:50%;top:3px;width:2px;height:32%;margin-left:-1px;background:#f4f2ea;border-radius:1px}.bmz .kn{transform-origin:50% 50%}.bmz.bm-disp{background:var(--bm-disp);border-radius:4px;box-shadow:inset 0 0 0 2px #2b2b2b,inset 0 2px 6px #000}.bmseg{position:absolute;left:3px;top:3px}.bmseg .sg{fill:var(--bm-seg0)}.bmseg .sg.on{fill:var(--bm-seg);filter:drop-shadow(0 0 2px rgba(255,40,20,.7))}.bmov{position:absolute;pointer-events:none}.bmov polyline{fill:none;stroke:var(--bm-ink);stroke-width:1.1}.bmov text{font-size:8.5px}#kbArea.bmw{flex-direction:row;gap:4px}#bmWh{flex:none;display:flex;gap:4px;width:92px;min-height:0}#bmWh[hidden]{display:none}.bmwheel{position:relative;flex:1 1 0;min-width:44px;display:flex;flex-direction:column;align-items:center;touch-action:none;user-select:none;-webkit-user-select:none}.bmwheel .lg{font-size:9px;line-height:12px;font-weight:700;color:#d6d3cc}.bmwheel .mwell{position:relative;flex:1 1 auto;width:44px;border-radius:6px;background:linear-gradient(90deg,#b9b7b0,#efeee9 30%,#efeee9 70%,#b9b7b0);padding:4px 6px;box-sizing:border-box}.bmwheel .mwhl{position:relative;width:32px;height:100%;border-radius:4px;overflow:hidden;background:linear-gradient(90deg,#0d0d0e,#2a2b2e 45%,#2a2b2e 55%,#0d0d0e);box-shadow:inset 0 2px 4px #000}.bmwheel .mrid{position:absolute;inset:-40px 0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.12) 0 2px,transparent 2px 7px);transform:translateY(calc((0.5 - var(--n, .5)) * 40px))}.bmwheel .mmid{position:absolute;left:2px;right:2px;top:50%;height:2px;margin-top:-1px;background:#ffb36b;opacity:.7}.bmwheel.press .mwhl{box-shadow:inset 0 2px 4px #000,0 0 0 1px #d9a441}.bmname{position:absolute;z-index:3;display:flex;align-items:center;gap:8px;padding:0 8px;box-sizing:border-box;background:var(--bm-plate);border:1px solid #9d9b94;border-radius:6px}.bmname b{font:700 13px var(--font,'Barlow Semi Condensed',system-ui,sans-serif);color:var(--bm-ink)}.bmname .tin{flex:1;min-width:0;height:40px;font-size:16px}.bmat{position:fixed;width:6px;border-radius:3px;background:#ff5a1f;box-shadow:0 0 4px rgba(255,90,31,.8);pointer-events:none;z-index:50}@media (max-width:330px) and (orientation:portrait){#synthSheet.bmp .pg.bmpg{margin-left:-3px;margin-right:-3px}}
`;
document.head.appendChild(s);
}
function info(){
const d=curPar(),U=P.el,L=ledState(),z={};
if(U)for(const id in U.Ly.z){const q=U.Ly.z[id];const b=id==='disp'?null:(U.keys[id]||U.knobs[id]);const r=b?b.getBoundingClientRect():null;z[id]={x:q.x,y:q.y,w:q.w,h:q.h,kind:q.kind,rect:r?[r.left,r.top,r.width,r.height]:null};}
return{i:P.i,mode:P.mode,pi:P.pi,view:P.ab,param:d?d.n:null,path:d?d.k:null,value:d?valOf(d):null,params:pList().map(x=>x.n),disp:P.disp.txt,env:P.env,multi:P.multi?P.multi.slice():null,
ab:curAB(),compare:P.cmpOn,leds:L,land:U?U.land:null,W:U?U.W:0,H:U?U.H:0,zones:z,ov:U&&U.Ly.extra.ov?Object.assign({},U.Ly.extra.ov):null,at:P.atLast||0,initSel:INITS[P.initSel],wSlot:P.wSlot};
}
window.BMUI={build,wheels,wheelPaint,atDown,atMove,atUp,info,P,params,layout,maskPts,keyDown:(id)=>keyDown(id),paint};
})();
