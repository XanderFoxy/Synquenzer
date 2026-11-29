












(function(){
const H={state:'idle',err:null,how:null,promise:null,ms:0};
const withTimeout=(p,ms)=>new Promise((res,rej)=>{
const t=setTimeout(()=>rej(new Error('Zeitüberschreitung')),ms);
p.then(v=>{clearTimeout(t);res(v);},e=>{clearTimeout(t);rej(e);});
});
const probe=ctx=>{const n=new AudioWorkletNode(ctx,'dirigent-analog',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});n.port.postMessage({dispose:true});n.disconnect();};
H.load=function(ctx,src,opts){
opts=opts||{};
if(H.promise)return H.promise;
const T0=performance.now();
if(!ctx||!ctx.audioWorklet||typeof AudioWorkletNode!=='function'||window.isSecureContext===false){
H.state='failed';H.err='AudioWorklet nicht verfügbar';return(H.promise=Promise.resolve(false));
}
H.state='loading';
const tries=[
['blob',()=>(typeof erstWkUrl==='function'&&erstWkUrl(src))||URL.createObjectURL(new Blob([src],{type:'application/javascript'}))],
['data',()=>'data:application/javascript;base64,'+btoa(src)],
];
const errs=[];
const attempt=i=>{
if(i>=tries.length)return Promise.reject(new Error(errs.join(' · ')||'kein Ladeweg'));
let url;try{url=tries[i][1]();}catch(e){errs.push(tries[i][0]+': '+(e&&e.message||e));return attempt(i+1);}
return withTimeout(ctx.audioWorklet.addModule(url),opts.timeout||2500)
.then(()=>{H.how=tries[i][0];if(tries[i][0]==='blob'){try{URL.revokeObjectURL(url);}catch(e){}}})
.catch(e=>{errs.push(tries[i][0]+': '+(e&&e.message||e));return attempt(i+1);});
};
H.errs=errs;
H.promise=attempt(0).then(()=>{probe(ctx);H.state='ready';H.ms=performance.now()-T0;return true;})
.catch(e=>{
try{probe(ctx);H.state='ready';H.how=H.how||'spät';H.ms=performance.now()-T0;return true;}catch(_){}
H.state='failed';H.err=String(e&&e.message||e);H.ms=performance.now()-T0;return false;
});
return H.promise;
};
H.track=function(ctx,dest,patch,mods,fm6,mk){
const po=fm6?{patch,mods:mods||[],fm6}:{patch,mods:mods||[]};if(mk)po.mk=mk;
const node=new AudioWorkletNode(ctx,'dirigent-analog',{
numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:'explicit',channelInterpretation:'discrete',processorOptions:po});
node.connect(dest);
const E={node,q:[],load:0,nv:0,onEnd:null,onScope:null,flushQueued:false,dead:false,sent:Object.assign({},patch),proxies:new Map(),lv:null,lvN:0,lvT:0,lvOn:false};
node.port.onmessage=e=>{
const m=e.data;if(!m)return;
if(m.end&&E.onEnd)for(const id of m.end)E.onEnd(id);
if(m.load!=null){E.load=m.load;E.nv=m.voices;if(m.fr!=null&&E.onRep)E.onRep(m);}
if(m.scope&&E.onScope)E.onScope(m);
if(m.fmxLv){E.lv=m.fmxLv;E.lvN++;E.lvT=m.t;}
if(m.mkScope){E.mks=m.mkScope;E.mksN=(E.mksN||0)+1;}
if(m.k1Dump)E.k1Dump=m.k1Dump;
if(m.v6aPr){(E.v6aPr||(E.v6aPr=[])).push(m.v6aPr);if(E.v6aLog)E.v6aLog.push(m.v6aPr);}
if(m.lkRep){E.lkRep=m;E.lkRepN=(E.lkRepN||0)+1;if(E.lkReps){E.lkReps.push(m);if(E.lkReps.length>4000)E.lkReps.shift();}}
if(m.lkInfo){E.lkInfo=m.lkInfo;if(m.lkInfo.bad>(E.lkBad0||0)){LKS.bad+=m.lkInfo.bad-(E.lkBad0||0);E.lkBad0=m.lkInfo.bad;}}
if(m.mkwNeed!=null&&typeof mkwPull==='function')mkwPull(E,m.mkwNeed);
if(m.mkFxMem!=null)E.mkFxB=m.mkFxMem;
if(m.mkRecDone){E.mkRecN=(E.mkRecN||0)+1;E.mkRecLast=m.mkRecDone;if(typeof MKUI!=='undefined'&&MKUI.recDone)MKUI.recDone(E,m.mkRecDone);}
if(m.mkLv){E.mkLv=m.mkLv;E.mkLvN=(E.mkLvN||0)+1;if(E.onLv)E.onLv(m.mkLv);}
if(m.mkHold){const f=E.holdQ;E.holdQ=[];for(const cb of f||[])cb(m.mkHold);}
if(m.srp){if(E.srpLog&&E.srpLog.length<20000)E.srpLog.push(m.srp);}
if(m.mop){if(E.mopLog&&E.mopLog.length<20000)E.mopLog.push(m.mop);}
if(m.n8q){E.n8qLast=m.n8q;E.lfMiss=m.n8q.lfMiss;const cb=E.n8qCb;E.n8qCb=null;if(cb)cb(m.n8q);}
if(m.k1Dump&&E.i53w){const f=E.i53w;E.i53w=null;f(true);}
};
const post=m=>{if(!E.dead)node.port.postMessage(m);};
E.i53ping=()=>new Promise(res=>{E.flush();E.i53w=res;post({k1Dump:1});setTimeout(()=>{if(E.i53w===res){E.i53w=null;res(false);}},1500);});
const push=ev=>{if(E.dead)return;E.q.push(ev);if(!E.flushQueued){E.flushQueued=true;queueMicrotask(E.flush);}};
E.flush=()=>{E.flushQueued=false;if(E.q.length){post({ev:E.q});E.q=[];}};
E.on=(id,note,vel,t,from,d,lk)=>push(lk&&lk.length?[t,1,id,note,vel,from==null?-1:from,d||0,0,lk.length>>1].concat(lk)
:d?[t,1,id,note,vel,from==null?-1:from,d]:[t,1,id,note,vel,from==null?-1:from]);
E.lane=(t,c,i,x,r)=>push([t,11,0,c,i,x,r|0]);
E.laneClr=(t,c)=>push([t,12,0,c]);
E.keys=(ty,t)=>push([t,ty,0]);
E.off=(id,t)=>push([t,2,id]);
E.fastOff=(id,t,tau)=>push([t,7,id,tau||.004]);
E.retune=(id,note,t,tau)=>push([t,3,id,note,tau]);
E.kill=id=>push([0,4,id]);
E.cancelRetune=id=>push([0,8,id]);
E.allOff=t=>push([t,5,0]);
E.panic=()=>push([0,6,0]);

E.set=(diff,xf,fm6,mods,mk,ex)=>{Object.assign(E.sent,diff);E.flush();const m=xf?{set:diff,xf:true}:{set:diff};if(mods)m.mods=mods;if(fm6)m.fm6=fm6;if(mk)m.mk=mk;if(ex)Object.assign(m,ex);post(m);};
E.n8=m=>{E.flush();post(m);};
E.mkSet=o=>{E.flush();post({mkSet:o});};
E.v6a=o=>{E.flush();post({v6a:o});};
E.v6aProbe=keys=>post({v6aProbe:keys||null});
E.mkFxKill=()=>{E.flush();post({mkFxKill:1});};
E.mkLed=on=>{on=!!on;if(on===!!E.mkLedOn)return;E.mkLedOn=on;post({mkLed:on});};
E.mkHoldGet=()=>new Promise(res=>{(E.holdQ||(E.holdQ=[])).push(res);E.flush();post({mkHoldGet:1});});
E.mkWheel=o=>post({mkWheel:o});E.mkScope=on=>{on=!!on;if(on===!!E.mksOn)return;E.mksOn=on;post({mkScope:on});};
E.mods=list=>{E.flush();post({mods:list});};
E.fm6=patch=>{E.flush();post({fm6:patch});};
E.tempo=(bpm,start,at)=>post({tempo:at==null?{bpm,start}:{bpm,start,at}});
E.scope=on=>post({scope:!!on});
E.fmxLv=on=>{on=!!on;if(on===E.lvOn)return;E.lvOn=on;if(!on)E.lv=null;post({fmxLv:on});};
E.scopeDst=on=>post({scopeDst:!!on});
E.dispose=()=>{if(E.dead)return;E.flush();post({dispose:true});E.dead=true;node.port.onmessage=null;try{node.disconnect();}catch(e){}};
return E;
};
window.SynthHost=H;
})();
