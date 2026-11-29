



















const MDX=(()=>{
const L={
mWav:['A1','A2','A3','A4','A5','A6','t1','t2','F1','F2','F3','F4','H1','H2','H3','H4','H5','H6',
'd1','d2','d3','d4','d5','d6','d7','P1','P2','P3','P4','C1','C2','C3','r1','r2'],
mDm:['E1','E2','E3','L','P','D'],mNdm:['E1','E2','E3','L','G','D'],mNtyp:['L1','L2','b1','b2','H1','H2','H3'],
mCty:['n1','n2','n3','P1','P2','P3','H1','H2','H3','C1','C2','C3'],mDty:['dr','SA','rn'],mCrv:['Li','L1','L2','L3','O1','O2'],
rvT:['ti','r1','r2','p1','p2','p3','p4','St','hA'],dlM:['r','b'],
scl:['h1','h2','h3','h4','h5','h6','h7','P1','P2','H1','H2','H3','H4','H5','Av','bL']};

const INIT={src:'md',mWav:'A1',mSpc:0,mFrq:25,mDyf:0,mDec:20,mDm:'E1',mDd:20,mBnd:0,mBt:10,mPit:45,
mNres:0,mNtyp:'L1',mNfrq:30,mNdyf:0,mNdec:15,mNdm:'E1',mNdd:15,mClv:0,mCty:'n1',
mNlv:0,mTlv:40,mLvl:40,mPan:0,mEqf:25,mEqg:0,mDst:0,mDty:'dr',mRvb:0,mDly:0,mMono:0,mCrv:'Li',mName:'',mCat:''};
const KIT0={v:1,rvT:'r1',rvC:0,dlR:50,dlM:'r',dlB:60,dlF:0};

const R={mSpc:[0,99,1],mFrq:[0,50,1],mDyf:[0,9,1],mDec:[0,50,1],mDd:[0,50,1],mBnd:[-50,50,1],mBt:[0,50,1],mPit:[0,127.5,0.1],
mNres:[0,20,1],mNfrq:[0,50,1],mNdyf:[-9,9,1],mNdec:[0,50,1],mNdd:[0,50,1],mClv:[0,50,1],
mNlv:[0,50,1],mTlv:[0,50,1],mLvl:[0,50,1],mPan:[-9,9,1],mEqf:[0,50,1],mEqg:[-9,9,1],mDst:[0,50,1],mRvb:[0,50,1],mDly:[0,50,1],mMono:[0,1,1],
rvC:[-9,9,1],dlR:[0,99,1],dlB:[0,470,1],dlF:[0,20,1]};
const snap=(v,r)=>{v=+v;if(!Number.isFinite(v))return null;v=Math.min(r[1],Math.max(r[0],v));return r[2]<1?Math.round(v*10)/10:Math.round(v);};

function norm(p){
const o=Object.assign({},p||{});
for(const k in INIT){
if(k==='src')continue;
if(L[k]){if(!L[k].includes(o[k]))o[k]=o[k]==='E'&&k==='mNdm'?'E1':INIT[k];}
else if(R[k]){const v=snap(o[k],R[k]);o[k]=v==null?INIT[k]:v;}
else if(typeof o[k]!=='string')o[k]=INIT[k];else o[k]=o[k].slice(0,16);
}
return o;
}
function normKit(p){
const o=Object.assign({},p||{});o.v=1;
if(!L.rvT.includes(o.rvT))o.rvT=KIT0.rvT;if(!L.dlM.includes(o.dlM))o.dlM=KIT0.dlM;
for(const k of['rvC','dlR','dlB','dlF']){const v=snap(o[k],R[k]);o[k]=v==null?KIT0[k]:v;}
return o;
}

function flat(p){const o={};for(const k in INIT)if(k!=='src')o[k]=p[k]==null?INIT[k]:p[k];return o;}

const T=x=>0.004*Math.pow(2500,x/50),G=x=>(x/50)*(x/50),fN=n=>30*Math.pow(600,n/50),fE=n=>40*Math.pow(400,n/50);
const Q=r=>0.5+15.5*(r/20)*(r/20),bendHT=(b,v)=>Math.sign(b)*48*(b/50)*(b/50)*(0.3+0.7*(v==null?1:v)),hz=p=>440*Math.pow(2,(p-69)/12);
const VERH=[0.5,1,2,3,4,5,6,7,8,9,10,11,12,13,14,1.41,0.25,1/3,2/3,0.75,1.25,4/3,1.5,5/3,1.75,2.25,7/3,2.5,8/3,3.5,4.5,5.5,
0.707,1.19,1.483,1.571,1.593,1.618,1.732,1.8,1.98,2.136,2.236,2.295,2.38,2.44,2.546,2.63,
2.646,2.653,2.67,2.718,2.756,2.917,2.94,3.142,3.155,3.236,3.317,3.5,3.598,3.606,3.897,5.404];
for(let i=0;i<36;i++)VERH.push(0.125*Math.pow(2,i*0.2));
const VERST=[0];for(let i=1;i<=24;i++)VERST.push(0.02*i);for(let i=25;i<=48;i++)VERST.push(i-24);for(let i=49;i<=72;i++)VERST.push(-(i-48));for(let i=73;i<=99;i++)VERST.push(12*Math.log2(VERH[i-36]));

function dlyTime(K){K=K||KIT0;if(K.dlM==='b'){const b=Math.round(K.dlB);if(b<120)return 60/(60+b);if(b<210)return 30/(90+b-120);if(b<421)return 15/(90+b-210);return 0.05-0.001*(b-421);}
return 1.15*Math.pow(0.01/1.15,K.dlR/99);}
function dlBInfo(b){b=Math.round(b);if(b<120)return{seg:'q',bpm:60+b};if(b<210)return{seg:'e',bpm:90+b-120};if(b<421)return{seg:'s',bpm:90+b-210};return{seg:'t',sec:+(0.05-0.001*(b-421)).toFixed(3)};}

function dlBForTime(t){
let best=60,bd=1e9;for(let b=0;b<=470;b++){const d=Math.abs(dlyTime({dlM:'b',dlB:b})-t);if(d<bd-1e-12){bd=d;best=b;}}return best;
}
function tap(times){if(!times||times.length<4)return null;const n=times.length,iv=[times[n-1]-times[n-2],times[n-2]-times[n-3],times[n-3]-times[n-4]];return dlBForTime((iv[0]+iv[1]+iv[2])/3);}

const SCL={h1:[0,4,7],h2:[0,3,7],h3:[0,4,7,11],h4:[0,3,7,10],h5:[0,5,7],h6:[0,7],h7:[0,5,10],P1:[0,2,4,7,9],P2:[0,3,5,7,10],
Av:[0,3,4,7,8,11],bL:[0,3,5,6,7,10],
H1:[0,7,8,10,12,14,15,17,19,20,22,24],H2:[0,7,10,12,14,15,17,19,22,24,26,27],H3:[0,7,8,11,12,14,15,17,19,20,23,24],
H4:[0,3,5,7,10,12,14,15,19,22,24,26],H5:[0,4,7,11,12,14,16,18,19,23,24,26]};
function scl(code,start,n){
const S=SCL[code];if(!S)return null;const fixed=code[0]==='H',out=[];
for(let i=0;i<n;i++){const st=fixed?S[i%S.length]+12*Math.floor(i/S.length):S[i%S.length]+12*Math.floor(i/S.length);
out.push(Math.min(127.5,Math.max(0,Math.round((start+st)*10)/10)));}
return out;
}

const ORDER=['kick','snare','rim','clap','hatC','hatO','tomL','tomM','tomH','cym','perc','shaker'];

const ST={state:'idle',how:null,err:null,ms:0,adds:0};
const CTX=new WeakMap(),NODES=new Set();
const src=()=>{const el=document.getElementById('sq-md-src');return el?el.textContent:'';};
function load(ctx){
if(!ctx||!ctx.audioWorklet||typeof AudioWorkletNode!=='function'){ST.state='failed';ST.err='AudioWorklet nicht verfügbar';return Promise.resolve(false);}
if(CTX.has(ctx))return CTX.get(ctx);
const t0=performance.now(),s=src();ST.state='loading';ST.adds++;
const tries=[['blob',()=>URL.createObjectURL(new Blob([s],{type:'application/javascript'}))],['data',()=>'data:application/javascript;base64,'+btoa(s)]];
const go=i=>{if(i>=tries.length)return Promise.reject(new Error('kein Ladeweg'));let url;try{url=tries[i][1]();}catch(e){return go(i+1);}
return ctx.audioWorklet.addModule(url).then(()=>{ST.how=tries[i][0];if(ST.how==='blob')try{URL.revokeObjectURL(url);}catch(e){}},()=>go(i+1));};
const p=go(0).then(()=>{ST.state='ready';ST.ms=performance.now()-t0;warm(ctx);return true;},e=>{ST.state='failed';ST.err=String(e&&e.message||e);CTX.delete(ctx);return false;});
CTX.set(ctx,p);return p;
}





function warm(ctx){
if(typeof OfflineAudioContext==='function'&&ctx instanceof OfflineAudioContext)return;
try{
const g=ctx.createGain();g.gain.value=0;g.connect(ctx.destination);
const n=new AudioWorkletNode(ctx,'synq-md',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});n.connect(g);ST.warm='on';
const W=L.mWav,NT=L.mNtyp,CT=L.mCty,DT=L.mDty,DM=L.mDm,NM=L.mNdm,N=ORDER.length,R=3,gap=0.045,round=N*gap+0.15;
const prog=(r,i)=>{const k=r*N+i;return flat(norm({mWav:W[k%W.length],mSpc:(k*29)%100,mFrq:30,mDec:12,mDm:DM[k%DM.length],mBnd:k%2?12:-8,mBt:8,mPit:40+(k%40),
mNlv:20,mNtyp:NT[k%NT.length],mNres:4,mNdyf:2,mNdec:10,mNdm:NM[k%NM.length],mClv:20,mCty:CT[k%CT.length],mDst:12,mDty:DT[k%DT.length],mEqg:3,mRvb:12,mDly:8,mCrv:L.mCrv[k%L.mCrv.length]}));};
const send=r=>{if(ST.warm!=='on')return;for(let i=0;i<N;i++)n.port.postMessage({t:'ch',ch:i,p:prog(r,i)});
const t=ctx.currentTime+0.05,list=[];for(let i=0;i<N;i++)list.push({ch:i,at:t+i*gap,v:0.6+0.1*(i%4),acc:i%3?0:0.5,tune:0,dec:1});n.port.postMessage({t:'hit',list});};
n.port.postMessage({t:'kit',p:normKit({rvT:'hA',rvC:3,dlR:40,dlF:10})});
for(let r=0;r<R;r++)setTimeout(()=>send(r),r*round*1000);
setTimeout(()=>{ST.warm='done';try{n.port.postMessage({t:'panic'});n.disconnect();g.disconnect();}catch(e){}},(R*round+0.4)*1000);
}catch(e){ST.warm='failed';}
}

function node(ctx,dest,init){
const po=init?{init:[...(init.kit?[{t:'kit',p:normKit(init.kit)}]:[]),...Object.keys(init.chans||{}).map(k=>({t:'ch',ch:+k,p:flat(init.chans[k])}))]}:undefined;
const n=new AudioWorkletNode(ctx,'synq-md',Object.assign({numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]},po?{processorOptions:po}:{}));
if(dest)n.connect(dest);

const offline=typeof OfflineAudioContext==='function'&&ctx instanceof OfflineAudioContext;
const E={node:n,ctx,offline,load:0,nv:0,late:0,dead:false,q:[],queued:false,waits:new Map(),tid:0,lastLim:0,errT:-1e9};
n.port.onmessage=e=>{const m=e.data;if(!m)return;
if(m.t==='load'){E.load=m.v;E.nv=m.nv;}else if(m.t==='late')E.late=m.n;
else if(m.t==='test'){const w=E.waits.get(m.id);if(w){E.waits.delete(m.id);w(m);}}
else if(m.t==='err'&&typeof logErr==='function'){const now=performance.now();if(now-E.errT>=5000){E.errT=now;logErr(new Error(MD_NAME+': '+(m.ch>=0?'Kanal '+(m.ch+1)+' ':'')+m.msg));}}};
const post=m=>{if(!E.dead)n.port.postMessage(m);};
E.flush=()=>{E.queued=false;if(E.q.length){post({t:'hit',list:E.q});E.q=[];}};
E.ch=(i,p)=>{E.flush();post({t:'ch',ch:i,p:flat(p)});};
E.kit=p=>{E.flush();post({t:'kit',p:normKit(p)});};
E.hit=list=>{if(E.dead)return;for(const h of list)E.q.push(h);if(!E.queued){E.queued=true;queueMicrotask(E.flush);}};
E.mute=(ch,solo)=>post({t:'mute',ch,solo:solo||null});
E.stop=(at,tau)=>{E.flush();post({t:'stop',at,tau});};
E.panic=()=>{E.q=[];post({t:'panic'});};

E.cancel=ids=>{if(!ids||!ids.length)return;const S=new Set(ids);E.q=E.q.filter(h=>!S.has(h.id));post({t:'cancel',ids:[...S]});};
E.reset=()=>{E.flush();post({t:'reset'});};
E.lim=s=>{if(E.offline)return;E.lastLim=s|0;post({t:'lim',s:s|0});};

E.test=m=>new Promise(res=>{if(E.dead||(ctx.state==='closed')){res(null);return;}const id=++E.tid;E.waits.set(id,res);E.flush();post(Object.assign({t:'test',id},m));
setTimeout(()=>{if(E.waits.has(id)){E.waits.delete(id);res(null);}},2000);});
E.dispose=()=>{if(E.dead)return;E.flush();E.dead=true;NODES.delete(E);n.port.onmessage=null;for(const w of E.waits.values())w(null);E.waits.clear();try{n.disconnect();}catch(e){}};
if(!offline){NODES.add(E);try{if(typeof LIM!=='undefined'&&LIM.level)E.lim(LIM.level);}catch(e){}}
return E;
}

async function render(o){
o=o||{};const sr=o.sr||48000,sec=o.sec||2,oc=new OfflineAudioContext(2,Math.round(sec*sr),sr);
await oc.audioWorklet.addModule('data:application/javascript;base64,'+btoa(src()));
const init=[];
if(o.kit)init.push({t:'kit',p:normKit(o.kit)});
for(const k in(o.chans||{}))init.push({t:'ch',ch:+k,p:flat(norm(o.chans[k]))});
if(o.tap!=null)init.push({t:'test',tap:o.tap});if(o.lim)init.push({t:'lim',s:o.lim});
init.push({t:'reset'});

const len=Math.round(sec*sr),last=Math.max(0,Math.floor((len-1)/128)*128),at=new Map();
const put=(f,m)=>{if(f<=0){init.push(m);return;}if(!at.has(f))at.set(f,[]);at.get(f).push(m);};

if(o.hits&&o.hits.length){const H=o.hits.slice().sort((a,b)=>a.at-b.at),W=new Map();for(const h of H){const k=Math.max(0,Math.floor(h.at));if(!W.has(k))W.set(k,[]);W.get(k).push(h);}
for(const[k,L]of W)put(k===0?0:Math.min(last,Math.floor((k-0.5)*sr/128)*128),{t:'hit',list:L});}
for(const[t,m]of o.msgs||[])put(Math.min(last,Math.floor(t*sr/128+1e-9)*128),m);
const n=new AudioWorkletNode(oc,'synq-md',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{init}});n.connect(oc.destination);
const post=m=>n.port.postMessage(m);
for(const[f,L]of at)oc.suspend(f/sr).then(()=>{post(L.length===1?L[0]:{t:'all',list:L});oc.resume();}).catch(()=>{});
const b=await oc.startRendering();return{l:b.getChannelData(0),r:b.getChannelData(1)};
}
const load1=()=>{let s=0;for(const E of NODES)s+=E.load||0;return s;};
function setLim(s){for(const E of NODES)if(E.lastLim!==(s|0))E.lim(s);}
function info(){let late=0,nv=0;for(const E of NODES){late+=E.late;nv+=E.nv;}return{name:MD_NAME,state:ST.state,how:ST.how,err:ST.err,loadMs:Math.round(ST.ms),warm:ST.warm||null,adds:ST.adds,nodes:NODES.size,load:+load1().toFixed(4),voices:nv,late};}
return{NAME:MD_NAME,L,R,INIT,KIT0,ORDER,VERH,VERST,SCL,T,G,fN,fE,Q,bendHT,hz,norm,normKit,flat,dlyTime,dlBInfo,dlBForTime,tap,scl,
load,node,render,info,setLim,nodes:NODES,cpu:load1,src};
})();
window.MDX=MDX;
if(window.NDI_BOOT)window.NDI_BOOT.st='mdx';







(function(){try{
const C=(cat,name,o)=>Object.assign({mName:name,mCat:cat},o);
const kZu={mWav:'C2',mPit:58,mSpc:50,mFrq:38,mDyf:3,mDec:14,mDm:'E3',mNtyp:'H2',mNfrq:44,mNdec:12,mNdm:'E3',mNlv:22,mMono:1};
const tom={mWav:'d2',mSpc:36,mFrq:18,mDyf:4,mDec:31,mDm:'E1',mBnd:14,mBt:22,mNtyp:'L1',mNfrq:22,mNdec:14,mNlv:10,mCty:'n3',mClv:14};
const P=[

C('bd','Rund',{mWav:'A1',mTlv:46,mPit:31,mDec:28,mDm:'E1',mBnd:28,mBt:18,mCty:'P2',mClv:22,mDty:'dr',mDst:6}),
C('bd','Brücke',{mWav:'t1',mTlv:44,mPit:29,mFrq:18,mDec:34,mDm:'E1',mBnd:18,mBt:20,mCty:'H1',mClv:18}),
C('bd','Fellkick',{mWav:'d1',mPit:33,mSpc:36,mFrq:20,mDyf:4,mDec:28,mDm:'E1',mBnd:12,mBt:16,mNtyp:'L2',mNfrq:20,mNdec:12,mNlv:12,mCty:'n3',mClv:20}),
C('bd','FM-Druck',{mWav:'F1',mSpc:1,mFrq:8,mDyf:6,mPit:34,mDec:34,mDm:'P',mBnd:30,mBt:15,mCty:'P1',mClv:25}),
C('bd','Verzerrt',{mWav:'A2',mTlv:50,mFrq:14,mPit:32,mDec:30,mDm:'E1',mBnd:25,mBt:17,mCty:'H2',mClv:24,mDty:'dr',mDst:20,mEqf:18,mEqg:-3}),

C('Sn','Klassisch',{mWav:'t2',mSpc:35,mFrq:25,mPit:54,mDec:20,mDm:'E1',mBnd:8,mBt:12,mNtyp:'H1',mNfrq:36,mNres:2,mNdyf:3,mNdec:24,mNdm:'E2',mNlv:31,mCty:'P2',mClv:20,mTlv:46}),
C('Sn','Fell',{mWav:'d5',mPit:55,mSpc:33,mFrq:30,mDyf:5,mDec:22,mDm:'E2',mBnd:5,mBt:10,mNtyp:'b2',mNfrq:40,mNres:4,mNdec:22,mNdm:'E1',mNlv:34,mCty:'n1',mClv:18}),
C('Sn','Gated',{mWav:'d2',mPit:57,mSpc:40,mFrq:34,mDec:22,mDm:'E1',mNtyp:'H2',mNfrq:42,mNdec:26,mNdm:'G',mNlv:13,mTlv:50,mCty:'P1',mClv:18,mRvb:14}),
C('Sn','FM-Snare',{mWav:'F2',mSpc:22,mFrq:24,mDyf:5,mPit:57,mDec:18,mDm:'E1',mBnd:10,mBt:10,mNtyp:'L2',mNfrq:44,mNdec:22,mNdm:'E1',mNlv:28,mTlv:50,mCty:'n2',mClv:16}),
C('Sn','Rausch-Klatsch',{mTlv:0,mNtyp:'b2',mNfrq:34,mNres:3,mNdyf:2,mNdec:24,mNdm:'E3',mNlv:50,mCty:'n2',mClv:38,mRvb:10}),

C('to','Fell tief',Object.assign({mPit:43},tom)),
C('to','Fell mitte',Object.assign({mPit:48},tom)),
C('to','Fell hoch',Object.assign({mPit:53},tom)),
C('to','Elektro-Tom',{mWav:'A2',mSpc:3,mFrq:12,mPit:50,mDec:28,mDm:'E1',mBnd:30,mBt:24,mCty:'P2',mClv:12}),
C('to','Kessel',{mWav:'d3',mPit:45,mSpc:33,mFrq:16,mDec:38,mDm:'E1',mBnd:4,mBt:26,mCty:'n3',mClv:10,mRvb:10}),

C('HH','Zu',Object.assign({},kZu)),
C('HH','Offen',Object.assign({},kZu,{mDec:30,mDm:'E1',mNdec:28,mNdm:'E1'})),
C('HH','Pedal',Object.assign({},kZu,{mDec:10,mDm:'E3',mNlv:10,mCty:'n1',mClv:10})),
C('HH','Ring-Metall',{mWav:'C3',mPit:62,mSpc:55,mFrq:40,mDec:13,mDm:'E2',mNtyp:'H2',mNfrq:45,mNdec:11,mNlv:16,mMono:1}),
C('HH','Rausch-Hat',{mTlv:0,mNtyp:'H2',mNfrq:45,mNres:6,mNdyf:2,mNdec:13,mNdm:'E3',mNlv:50,mCty:'H3',mClv:12}),

C('Cy','Crash',{mWav:'C1',mPit:64,mSpc:50,mFrq:40,mDyf:4,mDec:40,mDm:'E1',mNtyp:'H1',mNfrq:40,mNdec:34,mNlv:20}),
C('Cy','Ride',{mWav:'C1',mPit:72,mSpc:76,mFrq:30,mDec:42,mDm:'E1',mCty:'C1',mClv:16}),
C('Cy','China',{mWav:'C3',mPit:61,mSpc:40,mFrq:44,mDec:38,mDm:'E2',mDty:'dr',mDst:10}),
C('Cy','Splash',{mWav:'C1',mPit:72,mSpc:70,mFrq:44,mDec:35,mDm:'E2',mNtyp:'H1',mNfrq:42,mNdec:26,mNlv:14}),
C('Cy','Gong-Becken',{mWav:'F3',mSpc:41,mFrq:50,mPit:62,mDec:42,mDm:'E1',mBnd:-3,mBt:30,mRvb:16}),

C('Pc','Holzblock',{mWav:'P3',mPit:79,mSpc:40,mFrq:40,mDec:14,mDm:'E2',mCty:'P1',mClv:16}),
C('Pc','Kuhglocke',{mWav:'A4',mSpc:31,mFrq:30,mPit:73,mDec:22,mDm:'E3',mEqf:37,mEqg:3}),
C('Pc','Conga',{mWav:'d7',mPit:57,mSpc:36,mFrq:26,mDyf:5,mDec:26,mDm:'E1',mBnd:4,mBt:12,mCty:'n3',mClv:12}),
C('Pc','Shaker',{mTlv:0,mNtyp:'H1',mNfrq:44,mNdec:14,mNdm:'L',mNlv:40}),
C('Pc','Klangholz',{mWav:'t1',mPit:99,mFrq:10,mDec:12,mDm:'E1',mCty:'P1',mClv:20}),

C('Be','Glocke',{mWav:'F3',mSpc:29,mFrq:26,mDyf:3,mPit:72,mDec:40,mDm:'E1',mRvb:12}),
C('Be','Röhre',{mWav:'P4',mPit:67,mSpc:50,mFrq:32,mDec:42,mDm:'E1'}),
C('Be','Ring-Glocke',{mWav:'r1',mSpc:15,mFrq:40,mPit:76,mDec:36,mDm:'E1'}),
C('Be','Kristall',{mWav:'H6',mPit:84,mSpc:72,mFrq:34,mDec:38,mDm:'E1',mRvb:14}),
C('Be','Doppelglocke',{mWav:'F4',mSpc:37,mFrq:22,mPit:81,mDec:24,mDm:'E2'}),

C('Tu','Marimba',{mWav:'P1',mPit:60,mSpc:24,mFrq:22,mDyf:4,mDec:32,mDm:'E1'}),
C('Tu','Vibra',{mWav:'P2',mPit:65,mSpc:24,mFrq:26,mDec:40,mDm:'E1',mRvb:14}),
C('Tu','Xylo',{mWav:'P3',mPit:72,mSpc:24,mFrq:34,mDec:22,mDm:'E2'}),
C('Tu','Stahltrommel',{mWav:'H1',mPit:62,mSpc:64,mFrq:30,mDec:30,mDm:'E1'}),
C('Tu','Handtrommel',{mWav:'d4',mPit:62,mSpc:33,mFrq:28,mDyf:5,mDec:28,mDm:'E1',mBnd:-8,mBt:20,mCty:'n3',mClv:10}),

C('Ef','Laser',{mWav:'A3',mSpc:36,mFrq:40,mPit:84,mDec:24,mDm:'L',mBnd:45,mBt:26}),
C('Ef','Tropfen',{mWav:'A1',mPit:79,mDec:18,mDm:'E1',mBnd:-36,mBt:14,mRvb:18}),
C('Ef','Lo-Fi-Zap',{mWav:'F2',mSpc:70,mFrq:36,mPit:70,mDec:22,mDm:'E1',mBnd:40,mBt:22,mDty:'SA',mDst:30}),
C('Ef','Ringmod-Blech',{mWav:'r2',mSpc:57,mFrq:44,mPit:55,mDec:30,mDm:'E2',mDty:'rn',mDst:26}),
C('Ef','Rausch-Sweep',{mTlv:0,mNtyp:'b2',mNfrq:20,mNres:16,mNdyf:9,mNdec:36,mNdm:'L',mNlv:44,mDly:20})];

const LV={};
Object.assign(LV,{"Rund":48,"Brücke":47,"Fellkick":42,"FM-Druck":38,"Verzerrt":50,"Klassisch":50,"Fell":41,"Gated":43,"FM-Snare":50,"Rausch-Klatsch":50,"Fell tief":28,"Fell mitte":29,"Fell hoch":30,"Elektro-Tom":45,"Kessel":47,"Zu":48,"Offen":42,"Pedal":50,"Ring-Metall":47,"Rausch-Hat":50,"Crash":28,"Ride":29,"China":46,"Splash":32,"Gong-Becken":36,"Holzblock":50,"Kuhglocke":45,"Conga":35,"Shaker":44,"Klangholz":45,"Glocke":41,"Röhre":47,"Ring-Glocke":45,"Kristall":23,"Doppelglocke":45,"Marimba":23,"Vibra":28,"Xylo":29,"Stahltrommel":21,"Handtrommel":41,"Laser":47,"Tropfen":50,"Lo-Fi-Zap":46,"Ringmod-Blech":41,"Rausch-Sweep":50});
const progs=P.map(p=>Object.freeze(MDX.norm(Object.assign({},MDX.INIT,p,LV[p.mName]!=null?{mLvl:LV[p.mName]}:{}))));
const byName={};for(const p of progs)byName[p.mName]=p;
const prog=n=>(byName[n]?Object.assign({},byName[n]):null);
const ROLE={kick:'Rund',snare:'Klassisch',rim:'Klangholz',clap:'Rausch-Klatsch',hatC:'Zu',hatO:'Offen',tomL:'Fell tief',tomM:'Fell mitte',tomH:'Fell hoch',
cym:'Crash',perc:'Kuhglocke',shaker:'Shaker'};

const TRIM={'Fell & Holz':2.5,'Gestimmt':-4.5};
const kit=(name,info,names,md,ov)=>{const slots={},tr=Math.pow(10,(TRIM[name]||0)/40);
MDX.ORDER.forEach((id,i)=>{const p=Object.assign(prog(names[i]),(ov&&ov[id])||{});if(tr!==1)p.mLvl=Math.max(0,Math.min(50,Math.round(p.mLvl*tr)));slots[id]=p;});
return{name,info,slots,md:MDX.normKit(Object.assign({},MDX.KIT0,md))};};
const kits=[
kit('Fell & Holz','Felle, Holz und Rauschen · Hall Raum 2',['Fellkick','Fell','Holzblock','Rausch-Klatsch','Zu','Offen','Fell tief','Fell mitte','Fell hoch','Crash','Conga','Shaker'],
{rvT:'r2'},{kick:{mRvb:6},snare:{mRvb:10},rim:{mRvb:8},clap:{mRvb:12},hatC:{mRvb:6},hatO:{mRvb:6},tomL:{mRvb:10},tomM:{mRvb:10},tomH:{mRvb:10},cym:{mRvb:12},perc:{mRvb:8},shaker:{mRvb:6}}),
kit('Modell-Analog','Sinus-, Brücken- und Wellen-Klänge · Hall Platte 2',['Rund','Klassisch','Klangholz','Rausch-Klatsch','Zu','Offen','Elektro-Tom','Elektro-Tom','Elektro-Tom','Ride','Kuhglocke','Rausch-Hat'],
{rvT:'p2'},{tomL:{mPit:45},tomM:{mPit:50},tomH:{mPit:55}}),
kit('Gestimmt','Gestimmte Stäbe, Glocken und FM · Toms in Kurd-Stufen · Hall groß',['Brücke','FM-Snare','Klangholz','Doppelglocke','Ring-Metall','Offen','Marimba','Marimba','Marimba','Gong-Becken','Vibra','Kristall'],
{rvT:'hA'},{tomL:{mPit:57},tomM:{mPit:64},tomH:{mPit:65}}),
kit('Schräg','FM-Zonen, Ringmodulation, Laser · Echo Achtel',['FM-Druck','FM-Snare','Lo-Fi-Zap','Ringmod-Blech','Rausch-Hat','Offen','Laser','Tropfen','Elektro-Tom','China','Ring-Glocke','Rausch-Sweep'],
{dlM:'b',dlB:150},{hatO:{mWav:'C3'}})];
MDX.progs=progs;MDX.prog=prog;MDX.ROLE=ROLE;MDX.roleProg=id=>(ROLE[id]?prog(ROLE[id]):null);MDX.kits=kits;
MDX.CATS=['bd','Sn','to','HH','Cy','Pc','Be','Tu','Ef'];
}catch(e){MDX.kitErr='Kit-Daten: '+String((e&&e.message)||e);if(window.NDI_BOOT&&!window.NDI_BOOT.err)window.NDI_BOOT.err=MDX.kitErr;}})();
if(window.NDI_BOOT&&window.NDI_BOOT.st==='mdx'&&!window.NDI_BOOT.err)window.NDI_BOOT.st='ok';

