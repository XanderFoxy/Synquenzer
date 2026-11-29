


(function(G){
'use strict';


function rand01(a,b,c,d){
let h=0x811c9dc5^(a|0);h=Math.imul(h^(b|0),0x01000193);h=Math.imul(h^(c|0),0x01000193);h=Math.imul(h^(d|0),0x01000193);
h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;h=Math.imul(h,0x297a2d39);h^=h>>>15;
return(h>>>0)/4294967296;
}


function expandStep(nt,loop,seed,stepBeats){
stepBeats=stepBeats||.25;
if(nt.p!=null&&nt.p<1&&rand01(seed,loop,Math.round(nt.t*96),nt.n)>=nt.p)return[];
const r=nt.r||1,off=(nt.m||0)*stepBeats,out=[];
for(let k=0;k<r;k++)out.push({beat:off+k*stepBeats/r,v:k?nt.v*.8:nt.v,acc:nt.a?1:0,lk:nt.lk||null});
return out;
}

function lockParams(P,lk,sid){
if(!lk)return P;
const Q=Object.assign({},P);
if(lk.v&&sid&&typeof LKT!=='undefined')for(const p in lk.v){
const q=p.split('.');if(q.length!==3||q[0]!=='drum'||q[1]!==sid)continue;
const e=LKT[p];if(e&&e.cls!=='s'){const x=lkFromN(e,lk.v[p]);if(typeof x==='number'&&isFinite(x))Q[q[2]]=x;}
}
if(lk.tune){const f=Math.pow(2,lk.tune/12);Q.frq*=f;Q.mTun*=f;Q.nFrq*=Math.sqrt(f);Q.tfFrq*=f;}
if(lk.dec){Q.tDec*=lk.dec;Q.nDec*=lk.dec;Q.mDec*=lk.dec;}
return Q;
}

function euclid(k,n,rot){
const out=[];rot=((rot||0)%n+n)%n;
for(let i=0;i<n;i++){const j=(i-rot+n)%n;out.push(k>0&&(j*k)%n<k?1:0);}
return out;
}

const padVel=(y,top,h)=>Math.max(.35,Math.min(1,.35+.65*(1-(y-top)/h)));
G.DrumSeq={rand01,expandStep,lockParams,euclid,padVel};
})(typeof window!=='undefined'?window:globalThis);













(function(G){
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const LANES0={
vel:{l:'VEL',get:n=>n.v,set:(n,x)=>{n.v=clamp(Math.round(x*100)/100,.05,1);},fmt:x=>Math.round(x*127)},
acc:{l:'AKZENT',get:n=>n.a?1:0,set:(n,x)=>{if(x>=.5)n.a=1;else delete n.a;},fmt:x=>x>=.5?'an':'aus',toggle:true,tapToggle:true},
prob:{l:'CHANCE',get:n=>n.p==null?1:n.p,set:(n,x)=>{const p=Math.round(x*20)/20;if(p>=1)delete n.p;else n.p=Math.max(.05,p);},fmt:x=>Math.round(x*100)+' %'},
rat:{l:'WIRBEL',get:n=>((n.r||1)-1)/3,set:(n,x)=>{const r=1+Math.round(x*3);if(r<=1)delete n.r;else n.r=r;},fmt:x=>(1+Math.round(x*3))+'×'},
nud:{l:'TIMING',get:n=>.5+(n.m||0),set:(n,x)=>{const m=Math.round((x-.5)*20)/20;if(!m)delete n.m;else n.m=clamp(m,-.45,.45);},fmt:x=>{const m=Math.round((x-.5)*100);return(m>0?'+':'')+m+' %';},bipolar:true},
tune:{l:'TUNE',get:n=>.5+((n.lk&&n.lk.tune)||0)/24,set:(n,x)=>{const st=Math.round((x-.5)*24);setLock(n,'tune',st||null);},fmt:x=>{const s=Math.round((x-.5)*24);return(s>0?'+':'')+s+' st';},bipolar:true},
dec:{l:'DECAY',get:n=>.5+Math.log2((n.lk&&n.lk.dec)||1)/4,set:(n,x)=>{const f=Math.pow(2,(x-.5)*4);setLock(n,'dec',Math.abs(f-1)<.06?null:+f.toFixed(2));},fmt:x=>'×'+Math.pow(2,(x-.5)*4).toFixed(2),bipolar:true},
};
function setLock(n,k,v){if(v==null){if(n.lk){delete n.lk[k];if(!Object.keys(n.lk).length)delete n.lk;}}else(n.lk||(n.lk={}))[k]=v;}


function StepEditor(root,model,opts){
opts=opts||{};
const LANES=Object.assign({},LANES0,opts.laneDefs||{});
const lanes=(opts.lanes||Object.keys(LANES)).filter(k=>LANES[k]);
const E={lane:lanes.includes(opts.lane)?opts.lane:lanes[0],model,cells:[],bars:[]};
const reg=opts.reg||{begin(){},end(){}};
root.classList.add('se');
root.innerHTML='';
const row=document.createElement('div');row.className='se-row';
const lane=document.createElement('div');lane.className='se-lane';
const tabs=document.createElement('div');tabs.className='se-tabs';
const bubble=document.createElement('div');bubble.className='se-bubble';
for(let i=0;i<model.steps;i++){
const c=document.createElement('div');c.className='se-cell'+((opts.qAt?opts.qAt(i):i%4===0)?' q':'');c.innerHTML='<i class="f"></i><i class="r"></i><b class="sn">'+(i+1)+'</b>';
row.appendChild(c);E.cells.push(c);
const b=document.createElement('div');b.className='se-bar';b.innerHTML='<i></i>';lane.appendChild(b);E.bars.push(b);
}
for(const k of lanes){const L=LANES[k],b=document.createElement('button');b.type='button';b.textContent=L.l;b.dataset.lane=k;tabs.appendChild(b);}
if(opts.tabsHost)opts.tabsHost.appendChild(tabs);else root.append(tabs);
root.append(row,lane,bubble);
if(opts.cols){row.style.gridTemplateColumns='repeat('+opts.cols+',minmax(0,1fr))';lane.style.gridTemplateColumns='repeat('+model.steps+',minmax(0,1fr))';}

root.addEventListener('contextmenu',e=>e.preventDefault());
root.addEventListener('selectstart',e=>e.preventDefault());
const pickLane=b=>{if(b&&b.dataset.lane){E.lane=b.dataset.lane;if(opts.onLane)opts.onLane(E.lane);paint();}};
if(opts.tap)opts.tap(tabs,b=>pickLane(b),'button[data-lane]');
else tabs.addEventListener('click',e=>pickLane(e.target.closest('button[data-lane]')));


const idxAt=(el,x,y)=>{
const r=el.getBoundingClientRect(),cols=getComputedStyle(el).gridTemplateColumns.split(' ').length,rows=Math.ceil(model.steps/cols);
const cx=clamp(Math.floor((x-r.left)/r.width*cols),0,cols-1),cy=y==null?0:clamp(Math.floor((y-r.top)/r.height*rows),0,rows-1);
return Math.min(cy*cols+cx,model.steps-1);
};
const valAt=(el,y)=>{const r=el.getBoundingClientRect();return clamp(1-(y-r.top)/r.height,0,1);};
const newNote=i=>({v:opts.defVel||.8});
let g=null;
function down(e,surface){
if(g||(e.pointerType==='mouse'&&e.button!==0))return;
e.preventDefault();
try{surface.setPointerCapture(e.pointerId);}catch(_){}
const i=idxAt(surface,e.clientX,e.clientY);
g={id:e.pointerId,surface,x0:e.clientX,y0:e.clientY,i0:i,last:i,mode:surface===lane?'draw':null,was:!!model.get(i),v0:null,changed:false};
if(opts.onVel)opts.onVel(null);
if(opts.onDown)opts.onDown(i,surface===lane);
model.begin();
const me=g;reg.begin(e.pointerId,()=>{if(g===me)abort();});
if(g.mode==='draw')drawAt(e);
}
function move(e){
if(!g||e.pointerId!==g.id)return;
const dx=e.clientX-g.x0,dy=e.clientY-g.y0;
if(!g.mode){
if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){g.mode='paint';paintTo(g.i0,g.i0);}
else if(Math.abs(dy)>8){
g.mode='value';let n=model.get(g.i0);if(!n){n=newNote(g.i0);model.set(g.i0,n);n=model.get(g.i0)||n;g.changed=true;if(model.audition)model.audition(g.i0,opts.defVel||.8);}
g.v0=LANES[E.lane].get(n,g.i0);g.n0=Object.assign({},n);g.du=0;
}
}
if(g.mode==='paint'){const i=idxAt(g.surface,e.clientX,e.clientY);paintTo(g.last,i);g.last=i;}
else if(g.mode==='value'){
const L=LANES[E.lane],n=model.get(g.i0);if(!n)return;
if(L.pxPerUnit){
const du=Math.round(-dy/L.pxPerUnit);
if(du!==g.du){g.du=du;L.setUnits(n,du,g.n0,g.i0);model.set(g.i0,n);g.changed=true;if(opts.onValue)opts.onValue(g.i0,n,E.lane);}
}else{L.set(n,clamp(g.v0-dy/120,0,1),g.i0);model.set(g.i0,n);g.changed=true;if(E.lane==='vel'&&opts.onVel)opts.onVel(g.i0,n,g.n0.v);}
showBubble(g.i0,L.fmtN?L.fmtN(n,g.i0):L.fmt(L.get(n,g.i0)),e);
}else if(g.mode==='draw')drawAt(e);
paint();
}
function paintTo(a,b){
const on=!g.was,s=Math.sign(b-a)||1;
for(let i=a;;i+=s){const n=model.get(i);if(on&&!n){model.set(i,newNote(i));model.audition&&model.audition(i,opts.defVel||.8);}else if(!on&&n)model.set(i,null);g.changed=true;if(i===b)break;}
}
function drawAt(e){
const L=LANES[E.lane],i=idxAt(lane,e.clientX),x=valAt(lane,e.clientY),from=g.last==null?i:g.last,s=Math.sign(i-from)||1;
for(let k=from;;k+=s){const n=model.get(k);if(n){const pv=n.v;L.set(n,L.toggle?(x>=.5?1:0):x,k);model.set(k,n);g.changed=true;if(E.lane==='vel'&&opts.onVel&&k===i)opts.onVel(k,n,pv);}if(k===i)break;}
g.last=i;const n=model.get(i);showBubble(i,n?(L.fmtN?L.fmtN(n,i):L.fmt(L.get(n,i))):'–',e);paint();
}
function up(e){
if(!g||e.pointerId!==g.id)return;
if(!g.mode&&Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<10){
const n=model.get(g.i0),TL=LANES[E.lane];
if(n&&!TL.tapToggle&&opts.tapOff){opts.tapOff(n,g.i0);model.set(g.i0,n);}
else if(TL.tapToggle&&n){TL.set(n,TL.get(n,g.i0)>=.5?0:1,g.i0);model.set(g.i0,n);}
else{model.set(g.i0,n?null:newNote(g.i0));if(!n&&model.audition)model.audition(g.i0,opts.defVel||.8);}
g.changed=true;
if(opts.onTap)opts.onTap(g.i0,!!model.get(g.i0));
}
const G2=g;g=null;
if(G2.changed)model.commit(G2.mode||'tap');else model.revert();
reg.end(G2.id);
bubble.classList.remove('on');paint();
}
function cancel(e){if(!g||e.pointerId!==g.id)return;abort();}
function abort(){if(!g)return;const id=g.id;g=null;model.revert();reg.end(id);bubble.classList.remove('on');paint();}
for(const s of[row,lane]){
s.addEventListener('pointerdown',e=>down(e,s));
s.addEventListener('pointermove',move);s.addEventListener('pointerup',up);s.addEventListener('pointercancel',cancel);
s.addEventListener('lostpointercapture',e=>{if(g&&e.pointerId===g.id)up(e);});
s.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
}
function showBubble(i,text,e){
const r=root.getBoundingClientRect(),c=E.cells[i].getBoundingClientRect();
bubble.textContent=text;bubble.classList.add('on');
bubble.style.left=(c.left-r.left+c.width/2)+'px';
bubble.style.top=Math.max(26,c.top-r.top-4)+'px';
}
function paint(){
const L=LANES[E.lane];
tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.lane===E.lane));
for(let i=0;i<model.steps;i++){
const n=model.get(i),c=E.cells[i],bar=E.bars[i];
c.classList.toggle('on',!!n);c.classList.toggle('acc',!!(n&&n.a));c.classList.toggle('pr',!!(n&&n.p!=null&&n.p<1));
c.style.setProperty('--v',n?n.v:0);c.style.setProperty('--m',n&&n.m?n.m:0);c.dataset.r=n&&n.r?n.r:'';
const x=n?L.get(n,i):0;
bar.classList.toggle('on',!!n);bar.classList.toggle('bi',!!L.bipolar);
bar.style.setProperty('--x',x);
if(opts.decorate)opts.decorate(c,n,i);
}
}
E.paint=paint;E.abort=abort;
E.setPlayhead=i=>{if(E.ph===i)return;if(E.cells[E.ph])E.cells[E.ph].classList.remove('ph');E.ph=i;if(E.cells[i])E.cells[i].classList.add('ph');};
E.flash=i=>{const c=E.cells[i];if(!c)return;c.classList.remove('fl');void c.offsetWidth;c.classList.add('fl');};
E.setLane=k=>{if(lanes.includes(k)){E.lane=k;paint();}};
E.setSel=i=>{if(E.sel===i)return;if(E.cells[E.sel])E.cells[E.sel].classList.remove('sel');E.sel=i;if(E.cells[i])E.cells[i].classList.add('sel');};
E.busy=()=>!!g;
E.el={row,lane,tabs};
paint();
return E;
}
const CSS=`
.se{position:relative;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.se-row,.se-lane{display:grid;grid-template-columns:repeat(16,minmax(0,1fr));gap:3px;touch-action:none}
.se-tabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
.se-tabs::-webkit-scrollbar{display:none}
.se-tabs button{flex:0 0 auto;min-height:32px;padding:0 10px;border-radius:8px;border:1px solid var(--line,#444);background:none;color:inherit;font:600 11px/1 var(--font-ui,system-ui);letter-spacing:.06em;touch-action:manipulation}
.se-tabs button.on{background:var(--pc,#e879f9);color:#000;border-color:transparent}
.se-cell{position:relative;height:44px;border-radius:6px;background:var(--cell,#22252b);overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
.se-cell.q{background:#2a2d34}
.se-cell .f{position:absolute;left:calc(var(--m)*100%);right:calc(var(--m)*-100%);bottom:0;height:calc(var(--v)*100%);background:var(--pc,#e879f9);opacity:0;transition:height .05s}
.se-cell.on .f{opacity:1}
.se-cell.acc::after{content:'';position:absolute;left:3px;right:3px;top:3px;height:4px;border-radius:2px;background:#fff;box-shadow:0 0 4px #fff}
.se-cell.pr .f{background:repeating-linear-gradient(135deg,var(--pc,#e879f9) 0 5px,transparent 5px 8px)}
.se-cell[data-r]:not([data-r=""]) .r{position:absolute;inset:auto 4px 4px;height:3px;background:repeating-linear-gradient(90deg,#000 0 3px,transparent 3px 6px);opacity:.6}
.se-cell .sn{position:absolute;left:3px;top:3px;font:500 8px/1 var(--font-num,monospace);color:var(--text-faint,#5d636e);pointer-events:none}
.se-cell.on .sn{color:rgba(0,0,0,.45)}
.se-cell.ph{outline:2px solid #fff;outline-offset:-2px}
.se-cell.fl{animation:stepFl .2s ease-out}
.se-lane{height:var(--se-lh,72px);margin-top:6px}
.se-bar{position:relative;border-radius:4px;background:rgba(255,255,255,.05)}
.se-bar i{position:absolute;left:2px;right:2px;bottom:0;height:calc(var(--x)*100%);border-radius:3px;background:var(--pc,#e879f9);opacity:.18}
.se-bar.on i{opacity:.9}
.se-bar.bi i{bottom:calc(min(var(--x),.5)*100%);height:calc(max(var(--x) - .5,.5 - var(--x))*100%)}
.se-bubble{position:absolute;z-index:3;transform:translate(-50%,-100%);padding:4px 8px;border-radius:6px;background:#fff;color:#000;font:700 12px/1 var(--font-num,system-ui);pointer-events:none;opacity:0;white-space:nowrap}
.se-bubble.on{opacity:1}
@media (orientation:portrait){.se-row{grid-template-columns:repeat(8,minmax(0,1fr));row-gap:6px}}`;
G.StepEditor={create:StepEditor,LANES:LANES0,CSS};
})(typeof window!=='undefined'?window:globalThis);
