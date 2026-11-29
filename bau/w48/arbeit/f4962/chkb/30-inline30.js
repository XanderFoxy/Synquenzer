













(function(){
const NS='http://www.w3.org/2000/svg';
const LANES=[{k:'a',x0:0,x1:.3},{k:'d',x0:.3,x1:.6},{k:'s',x0:.6,x1:.7},{k:'r',x0:.7,x1:1}];
const RANGE={a:[.001,10],d:[.005,10],r:[.005,15]};
const NAME={a:'Attack',d:'Decay',s:'Sustain',r:'Release',curve:'Kurve'};
const tN=(k,t)=>Math.min(1,Math.max(0,Math.log(t/RANGE[k][0])/Math.log(RANGE[k][1]/RANGE[k][0])));
const nT=(k,n)=>RANGE[k][0]*Math.pow(RANGE[k][1]/RANGE[k][0],Math.min(1,Math.max(0,n)));
const fmtT=t=>t<1?(t<.01?(Math.round(t*10000)/10).toString().replace('.',','):String(Math.round(t*1000)))+' ms':(t<10?t.toFixed(2):t.toFixed(1)).replace('.',',')+' s';
const fmt=(k,v)=>k==='s'||k==='curve'?Math.round(v*100)+' %':fmtT(v);
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};

function seg(ratio,steps,into){
const T=1+ratio,C=Math.pow(ratio/(1+ratio),1/steps);let y=0;
for(let i=0;i<=steps;i++){into.push(Math.min(1,y));y=T+(y-T)*C;}
into[into.length-1]=1;return into;
}

window.makeEnvEditor=function(opts){
const W=360,H=150,TOP=22,BOT=128;
const DEF=Object.assign({a:.005,d:.3,s:.8,r:.25,curve:.5},opts.defaults||{});
const hap=k=>{try{if(opts.haptic)opts.haptic(k||'tick');}catch(e){}};
const root=document.createElement('div');root.className='enved';
const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,preserveAspectRatio:'none',role:'group','aria-label':opts.label||'Hüllkurve'},null);root.appendChild(svg);
const bg=el('g',{class:'enved-bg'},svg);
for(const L of LANES){
el('rect',{x:L.x0*W,y:0,width:(L.x1-L.x0)*W,height:H,class:'enved-lane','data-k':L.k},bg);
el('text',{x:(L.x0+L.x1)/2*W,y:H-6,class:'enved-lbl'},bg).textContent=L.k.toUpperCase();
if(L.x0>0)el('line',{x1:L.x0*W,x2:L.x0*W,y1:4,y2:H-18,class:'enved-sep'},bg);
}
const fill=el('path',{class:'enved-fill'},svg),line=el('path',{class:'enved-line'},svg);
const dots={};for(const k of['a','d','s','r'])dots[k]=el('circle',{r:7,class:'enved-dot'},svg);
const bubble=el('g',{class:'enved-bub',visibility:'hidden'},svg);
const bubR=el('rect',{rx:6,height:20},bubble),bubT=el('text',{y:14},bubble);
let active=null,shown=null,anim=null;

function geom(e){
const ratioA=.02+2*(1-e.curve)*(1-e.curve),ratioDR=Math.pow(10,-4+3.5*(1-e.curve));
const yS=BOT-(BOT-TOP)*e.s;
const xA=(LANES[0].x0+(LANES[0].x1-LANES[0].x0)*(.08+.92*tN('a',e.a)))*W;
const xD=(LANES[1].x0+(LANES[1].x1-LANES[1].x0)*(.08+.92*tN('d',e.d)))*W;
const xS=LANES[2].x1*W,xR=(LANES[3].x0+(LANES[3].x1-LANES[3].x0)*(.08+.92*tN('r',e.r)))*W;
return{e,ratioA,ratioDR,yS,xA,xD,xS,xR};
}
function draw(e){
e=e||opts.get();shown=Object.assign({},e);
const g=geom(e),pts=[],N=24;
const A=seg(g.ratioA,N,[]),D=seg(g.ratioDR,N,[]);
for(let i=0;i<=N;i++)pts.push([4+(g.xA-4)*i/N,BOT-(BOT-TOP)*A[i]]);
for(let i=0;i<=N;i++)pts.push([g.xA+(g.xD-g.xA)*i/N,TOP+(g.yS-TOP)*D[i]]);
pts.push([g.xS,g.yS]);
for(let i=0;i<=N;i++)pts.push([g.xS+(g.xR-g.xS)*i/N,g.yS+(BOT-g.yS)*D[i]]);
const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
line.setAttribute('d',d);fill.setAttribute('d',d+`L${g.xR.toFixed(1)} ${BOT}L4 ${BOT}Z`);
const pos={a:[g.xA,TOP],d:[g.xD,g.yS],s:[(LANES[2].x0+LANES[2].x1)/2*W,g.yS],r:[g.xR,BOT]};
for(const k in dots){dots[k].setAttribute('cx',pos[k][0].toFixed(1));dots[k].setAttribute('cy',pos[k][1].toFixed(1));dots[k].classList.toggle('on',!!active&&active.k===k);}
if(active&&active.moved){
const k=active.what,txt=NAME[k]+' '+fmt(k,e[k])+(active.f<1?'  FEIN':'');
bubT.textContent=txt;const w=txt.length*6.6+14,x=Math.min(W-w-2,Math.max(2,pos[active.k][0]-w/2));
bubble.setAttribute('transform',`translate(${x.toFixed(1)},0)`);bubR.setAttribute('width',w.toFixed(1));bubT.setAttribute('x',7);
bubble.setAttribute('visibility','visible');
}else bubble.setAttribute('visibility','hidden');
}
let raf=0;const redraw=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw();});};

function animateTo(){
const from=shown||opts.get(),to=opts.get(),t0=performance.now();
if(anim)cancelAnimationFrame(anim);
const lerp=(k,u)=>(k==='s'||k==='curve'?from[k]+(to[k]-from[k])*u:Math.exp(Math.log(from[k])+(Math.log(to[k])-Math.log(from[k]))*u));
const step=()=>{
const u=Math.min(1,(performance.now()-t0)/150),e={};
for(const k of['a','d','s','r','curve'])e[k]=lerp(k,1-Math.pow(1-u,2));
draw(u<1?e:to);anim=u<1?requestAnimationFrame(step):0;
};
anim=requestAnimationFrame(step);
}
const show=()=>{if(!active||!opts.show)return;const k=active.what,e=opts.get();opts.show(NAME[k],fmt(k,e[k]),active.f<1?(active.f<=.0625?'FEIN ×¹⁄₁₆':'FEIN ×¼'):'');};

let lastTap={t:0,k:null};
if(opts.guard)opts.guard(svg);
svg.addEventListener('pointerdown',ev=>{
if(active||ev.button>0)return;
ev.preventDefault();ev.stopPropagation();
const r=svg.getBoundingClientRect(),fx=(ev.clientX-r.left)/r.width;
const L=LANES.find(l=>fx>=l.x0&&fx<l.x1)||LANES[3];
try{svg.setPointerCapture(ev.pointerId);}catch(e){}
active={k:L.k,id:ev.pointerId,x0:ev.clientX,y0:ev.clientY,lx:ev.clientX,ly:ev.clientY,axis:null,
laneW:(L.x1-L.x0)*r.width,plotH:(BOT-TOP)/H*r.height,moved:false,f:1,
what:L.k==='s'?'s':L.k,before:opts.undo?opts.undo.snap():null};
if(opts.gest)opts.gest.begin(ev.pointerId,()=>finish(null));
if(anim){cancelAnimationFrame(anim);anim=0;}
if(opts.onLongPress){const me=active;me.lpT=setTimeout(()=>{if(active===me&&!me.axis){me.lp=true;redraw();opts.onLongPress(me.k,NAME[me.k]);}},450);}
redraw();
});
svg.addEventListener('pointermove',ev=>{
if(!active||ev.pointerId!==active.id||active.lp)return;
const dx=ev.clientX-active.lx,dy=ev.clientY-active.ly;
if(!active.axis){
const tx=ev.clientX-active.x0,ty=ev.clientY-active.y0;
if(Math.hypot(tx,ty)<4)return;
clearTimeout(active.lpT);
active.axis=Math.abs(tx)>=Math.abs(ty)?'x':'y';
const k=active.k;active.what=active.axis==='x'?(k==='s'?'s':k):(k==='d'||k==='s'?'s':'curve');

active.lx=ev.clientX;active.ly=ev.clientY;active.moved=true;redraw();show();return;
}
active.lx=ev.clientX;active.ly=ev.clientY;
const f=opts.precision?opts.precision(active.axis==='y'?Math.abs(ev.clientX-active.x0):0):1;
active.f=f;
const e=opts.get(),patch={},w=active.what;
if(active.axis==='x'&&w!=='s'){
const n0=tN(w,e[w]),n1=Math.min(1,Math.max(0,n0+dx/active.laneW*f));
patch[w]=nT(w,n1);
const dec=t=>Math.floor(Math.log10(t)+1e-9);if(dec(patch[w])!==dec(e[w]))hap('tick');
}else if(w==='s'){
const v=Math.min(1,Math.max(0,e.s-(active.axis==='x'?-dx/active.laneW:dy/active.plotH)*f));
if((e.s<.5)!==(v<.5)||(v===0)!==(e.s===0)||(v===1)!==(e.s===1))hap('tick');
patch.s=v;
}else patch.curve=Math.min(1,Math.max(0,e.curve-dy/active.plotH*f));
opts.set(patch);redraw();show();
});
function finish(ev){
if(!active)return;
const A_=active;active=null;
clearTimeout(A_.lpT);
if(A_.lp){redraw();if(opts.gest)opts.gest.end(A_.id);return;}
if(ev&&ev.type==='pointerup'&&!A_.moved){
const now=performance.now();
if(now-lastTap.t<300&&lastTap.k===A_.k){
const k=A_.k;opts.set(k==='s'?{s:DEF.s}:{[k]:DEF[k]});lastTap={t:0,k:null};hap('snap');
if(opts.show)opts.show(NAME[k],fmt(k,opts.get()[k]),'');
if(opts.undo)opts.undo.commit(A_.before,NAME[k]+' zurückgesetzt');
}else lastTap={t:now,k:A_.k};
}else if(A_.moved&&opts.undo)opts.undo.commit(A_.before,'Hüllkurve '+NAME[A_.what]);
redraw();
if(opts.gest)opts.gest.end(A_.id);
}
const end=ev=>{if(active&&ev.pointerId===active.id)finish(ev);};
svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
svg.addEventListener('lostpointercapture',end);
draw();
return{el:root,refresh:animate=>{if(animate)animateTo();else redraw();},busy:()=>!!active};
};
})();
