// Offline-Render in Node mit dem App-Worklet (eine Spur), Zeitmessung je 128er-Quantum
const {load,sqmk}=require('./wkload.cjs');
const {performance}=require('perf_hooks');
function render(W,o){
  const sr=W.ctx.sampleRate,P=W.procs['dirigent-analog'];
  W.ctx.currentFrame=0;W.ctx.currentTime=0;
  const node=new P({processorOptions:{patch:Object.assign({eng:o.eng==null?3:o.eng},o.patch||{}),mk:o.mk||null}});
  const msgs=[];node.port._on=m=>msgs.push(m);node._on=m=>msgs.push(m);
  node.onMsg({mkSeed:o.seed==null?1:o.seed});
  if(o.eng==null||o.eng===3)node.onMsg({mkWheel:{mw0:o.mw0||0,reset:true}});
  node.onMsg({tempo:{bpm:o.bpm||120,start:null}});
  if(o.tap)node.onMsg({mkTap:o.tap});
  const ev=[];let id=1;const ids={};
  for(const e of o.ev||[]){const k=e[2];if(e[1]==='on'){ids[k]=id++;ev.push([e[0],1,ids[k],e[2],e[3]==null?.8:e[3],-1,0]);}else ev.push([e[0],2,ids[k]]);}
  node.onMsg({ev});
  const N=Math.round((o.sec||1)*sr/128)*128,L=new Float32Array(N),R=new Float32Array(N);
  const oL=new Float32Array(128),oR=new Float32Array(128);let tq=0;const cu0=process.cpuUsage();const at=(o.at||[]).slice().sort((a,b)=>a[0]-b[0]);let ai=0;
  for(let f=0;f<N;f+=128){
    while(ai<at.length&&Math.round(at[ai][0]*sr/128)*128<=f){node.onMsg(at[ai][1]);ai++;}
    W.ctx.currentFrame=f;W.ctx.currentTime=f/sr;
    const t0=performance.now();node.process([[]],[[oL,oR]]);tq+=performance.now()-t0;
    L.set(oL,f);R.set(oR,f);if(o.probe)o.probe(node,f);
  }
  const cu=process.cpuUsage(cu0);return {l:L,r:R,ms:tq,cpu:(cu.user+cu.system)/1000,msgs,node};
}
module.exports={render,load,sqmk};
