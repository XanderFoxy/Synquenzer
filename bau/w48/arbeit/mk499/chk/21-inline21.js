




























(function(G){
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const PC=n=>((n%12)+12)%12;
const SC={ionian:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],phrygian:[0,1,3,5,7,8,10],lydian:[0,2,4,6,7,9,11],
mixolydian:[0,2,4,5,7,9,10],aeolian:[0,2,3,5,7,8,10],locrian:[0,1,3,5,6,8,10]};
const NAMES=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const GRID={'1/4':1,'1/8':.5,'1/8T':1/3,'1/16':.25,'1/16T':1/6,'1/32':.125,'aus':0};
const LO=24,HI=108;
const SLOP=7;
const FITK=.88;
const EDGE=24,EDGE_BPS=4;
const MMH=48,MMG=8,AX_ON=12,AX_OFF=48;

const N1_SVG=d=>'<svg class="n1i" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
const N1_ICON={v:N1_SVG('<path d="M10 2v6M7 5l3-3 3 3M10 18v-6M7 15l3 3 3-3"/><path d="M2 10h16" stroke-dasharray="2 2.5" stroke-width="1.5"/>'),
h:N1_SVG('<path d="M2 10h6M5 7l-3 3 3 3M18 10h-6M15 7l3 3-3 3"/><path d="M10 2v16" stroke-dasharray="2 2.5" stroke-width="1.5"/>'),
s:N1_SVG('<path d="M2 6h13M12 3l3 3-3 3M18 14H5M8 11l-3 3 3 3"/><path d="M10 2v16" stroke-dasharray="2 2.5" stroke-width="1.5"/>')};

const CSS=`
.pr{display:grid;grid-template-columns:40px minmax(0,1fr);grid-template-rows:auto 26px minmax(0,1fr) var(--pr-vh,56px) auto;height:100%;min-height:0;
  background:var(--chassis,#15171b);color:var(--text,#ece8df);font:500 12px/1.2 var(--font-ui,system-ui);
  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;overflow:hidden}
.pr *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;box-sizing:border-box}
.pr canvas{display:block;width:100%;height:100%;touch-action:none}
.pr-bar{display:flex;gap:4px;padding:4px 6px;align-items:center;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:pan-x;min-width:0}
.pr>.pr-bar.prt{grid-column:1/-1;grid-row:1}
.pr>.pr-bar.pra{grid-column:1/-1;grid-row:5}
.pr-bar::-webkit-scrollbar{display:none}
.pr-bar button{flex:none;min-width:44px;height:36px;padding:0 9px;border:0;border-radius:6px;font:inherit;font-weight:700;color:inherit;
  background:linear-gradient(var(--chassis-2,#1c1f25),var(--chassis,#15171b));box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 1px 0 rgba(0,0,0,.6);touch-action:manipulation;white-space:nowrap}
.pr-bar button.on{background:var(--sel,#f4f1ea);color:#111}
.pr-bar button.er.on{background:var(--rec,#ff4538);color:#fff}
.pr-bar button.warn{background:var(--rec,#ff4538);color:#fff}
.pr-bar button.loopb{background:var(--amber,#ffb22e);color:#111}
.pr-bar button:disabled{opacity:.35}
.pr-bar button[hidden]{display:none}
.pr canvas.pr-mm{position:absolute;left:8px;top:6px;width:calc(100% - 16px);height:48px;border-radius:6px;pointer-events:none;opacity:0;transition:opacity .12s;box-shadow:0 2px 10px #0009}
.pr canvas.pr-mm.on{opacity:1}.pr canvas.pr-mm.bot{top:auto;bottom:6px}
.pr-bar button.n1b{display:inline-flex;align-items:center;gap:5px;position:relative}.pr-bar button.n1b::after{content:'';position:absolute;left:0;right:0;top:-7px;bottom:-7px}.pr-bar .n1i{flex:none;display:block}
.pr-bar .sep{flex:none;width:1px;height:24px;background:var(--line,#2d323c);margin:0 2px}
.pr-bar button.vhit{position:relative}#rollSheet .pr-bar button.vhit.vhit{min-width:44px}#rollSheet .pr-bar button.vhit.vfld{min-width:96px}.pr-bar button.vhit::after{content:'';position:absolute;left:0;right:0;top:-7px;bottom:-7px}#rollSheet .pr-bar.velon{overflow:visible}#rollSheet .pr-bar.velon button.vhit::after{top:-12px}
.pr-bar button.vfld{min-width:96px;font-variant-numeric:tabular-nums;touch-action:none}.pr-bar button.vfld.dis{opacity:.35}
.pr-bar .ask{flex:none;font-weight:700;color:var(--rec,#ff4538);padding:0 4px;white-space:nowrap}
.pr-corner{font-size:9px;letter-spacing:.08em;color:var(--text-dim,#9aa0aa);display:flex;align-items:center;justify-content:center}
.pr>.pr-corner{grid-column:1;grid-row:2}
.pr-ruler{grid-column:2;grid-row:2}.pr-keys{grid-column:1;grid-row:3}.pr-main{grid-column:2;grid-row:3}.pr-vlab{grid-column:1;grid-row:4}.pr-vel{grid-column:2;grid-row:4}
.pr-ruler,.pr-main,.pr-vel{position:relative;min-width:0;min-height:0;overflow:hidden}
.pr-keys{min-height:0;overflow:hidden}
.pr-ph{position:absolute;top:0;bottom:0;left:0;width:2px;background:var(--play,#35d07f);pointer-events:none;will-change:transform;opacity:0}
.pr-vlab{font-size:9px;letter-spacing:.08em;color:var(--text-dim,#9aa0aa);display:flex;align-items:center;justify-content:center}
.pr-bubble{position:absolute;left:50%;top:6px;transform:translateX(-50%);padding:4px 8px;border-radius:5px;background:#000c;color:#fff;
  font:700 13px var(--font-num,ui-monospace,monospace);pointer-events:none;opacity:0;transition:opacity .12s;white-space:nowrap}
.pr-bubble.show{opacity:1}
.pr-rd{position:absolute;left:0;top:3px;width:6px;height:6px;border-radius:50%;background:var(--play,#35d07f);pointer-events:none;opacity:0;will-change:transform}
.pr-rd.on{opacity:1}
.pr-rd.edge{opacity:1;top:3px;width:auto;height:auto;padding:2px 5px;border-radius:4px;color:#0b0c0f;font:700 10px/1 var(--font-num,monospace);transform:none}
.pr-rd.edge.l{left:2px}.pr-rd.edge.r{left:auto;right:2px}
.pr-rd.bl{animation:prRun 1s steps(2,start) infinite}
@keyframes prRun{50%{opacity:.15}}
/* MP Melodie-Pinsel */
.pr-bar .mplab{flex:none;font-size:10px;font-weight:700;letter-spacing:.06em;color:var(--text-dim,#9aa0aa);padding:0 2px;white-space:nowrap}
.pr-bar button.mpoff{opacity:.55;box-shadow:inset 0 0 0 1px var(--line,#2d323c)}
.pr-bar button.mpfix{background:var(--sel,#f4f1ea);color:#111;opacity:.7}
.pr-bar button.mplit{box-shadow:inset 0 -3px 0 var(--amber,#ffb22e)}
.pr-bar button.mpb{position:relative}.pr-bar button.mpb::after{content:'';position:absolute;left:0;right:0;top:-7px;bottom:-7px}
/* PINSEL2-CSS-BEGIN */
.pr-bar button.mp2h{min-width:64px;font-variant-numeric:tabular-nums}
/* PINSEL2-CSS-END */`;


const MPP={w:'schmal',axis:'mid'},MPK=new Map();
const MP2={hold:90,holds:[60,90,120,150],runMax:8,turn:.6};
const MP_R={schmal:.5,mittel:1,breit:2},MP_TOL=.1;
const MP_MODES=[['ionian','Dur'],['aeolian','Moll'],['dorian','Dorisch'],['phrygian','Phrygisch'],['lydian','Lydisch'],['mixolydian','Mixolydisch'],['locrian','Lokrisch']];
function create(root,model,opts={}){
const col=opts.color||'#4cc9f0';
const E={tool:'draw',grid:opts.grid||'1/16',noteLen:null,fold:!!opts.fold,sel:new Set(),step:null,
loop:null,ask:false};
const V={x0:0,ppb:80,rowH:opts.rowH||22,top:0,rows:[],W:0,H:0,KW:40,RH:26,VH:56,pg:0};
root.classList.add('pr');root.innerHTML='';
const mk=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const bar=mk('div','pr-bar prt'),corner=mk('div','pr-corner','TAKT'),ruler=mk('div','pr-ruler'),keys=mk('div','pr-keys'),
main=mk('div','pr-main'),vlab=mk('div','pr-vlab','VEL'),vel=mk('div','pr-vel'),acts=mk('div','pr-bar pra');
const cR=mk('canvas'),cK=mk('canvas'),cM=mk('canvas'),cV=mk('canvas'),ph=mk('div','pr-ph'),bubble=mk('div','pr-bubble'),rd=mk('div','pr-rd');
const cMM=mk('canvas','pr-mm');
ruler.append(cR,rd);keys.append(cK);main.append(cM,ph,bubble,cMM);vel.append(cV);
root.append(corner,ruler,keys,main,vlab,vel,acts);
if(opts.toolbarHost)opts.toolbarHost.appendChild(bar);else root.prepend(bar);
['contextmenu','selectstart','dragstart'].forEach(ev=>root.addEventListener(ev,e=>e.preventDefault()));
['gesturestart','gesturechange','gestureend'].forEach(ev=>root.addEventListener(ev,e=>e.preventDefault()));

for(const c of[cR,cK,cM,cV])c.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
const reg=opts.reg||{begin(){},end(){}};


const bindTap=(b,fn)=>{if(opts.tap)opts.tap(b,()=>fn());else b.addEventListener('click',()=>fn());};
const btn=(parent,label,fn,title,cls)=>{const b=mk('button',cls||'',label);b.type='button';if(title){b.title=title;b.setAttribute('aria-label',title);}if(label==='↶'&&opts.undoHold)opts.undoHold(b,fn);else bindTap(b,fn);parent.appendChild(b);return b;};
const sep=parent=>parent.appendChild(mk('span','sep'));
const tb={
draw:btn(bar,'✎',()=>setTool('draw'),'Zeichnen'),select:btn(bar,'⬚',()=>setTool('select'),'Auswahl'),
vel:btn(bar,'⇕',()=>setTool('vel'),'Anschlag','vhit'),
erase:btn(bar,'⌫',()=>setTool('erase'),'Radieren','er'),
};

const MPS={panel:null};
MPS.sep=bar.appendChild(mk('span','sep'));
tb.mpBrush=btn(bar,'Pinsel',()=>setTool('mpBrush'),'Pinsel: in den Lauf malen, Noten folgen dem Finger');
if(opts.mp&&opts.mp.listen)tb.mpListen=btn(bar,'Mitspielen …',()=>mpPanel(MPS.panel==='listen'?null:'listen'),'Mitspielen: welche Spuren beim Bearbeiten mitspielen (nur Abhören)');

sep(bar);
tb.grid=btn(bar,'1/16',()=>{const k=Object.keys(GRID),i=k.indexOf(E.grid);setGrid(k[(i+1)%k.length]);},'Raster');
tb.len=btn(bar,'♪ 1/16',()=>{const L8=[null,.25,.5,1,2,4],i=L8.indexOf(E.noteLen);E.noteLen=L8[(i+1)%L8.length];render();},'Notenlänge für neue Noten (= Raster, oder fest)');
tb.fold=btn(bar,'Nur Leitertöne',()=>{E.fold=!E.fold;buildRows(true);render();if(opts.onPrefs)opts.onPrefs({grid:E.grid,fold:E.fold});},'Nur Töne der Tonart zeigen');
tb.step=btn(bar,'Schritt',()=>{setStep(E.step==null);},'Schritt-Eingabe mit der Tastatur');
tb.fit=btn(bar,'⤢',()=>{fitView(V.ppb>V.W*FITK/L()+1?'clip':'bar');hand('zoom');},'Ganzer Clip / 1 Takt');
for(const x of opts.extraTools||[]){tb[x.id]=btn(bar,x.label,()=>x.fn(tb[x.id]),x.title);if(x.cls)tb[x.id].classList.add(x.cls);}

const MS=typeof opts.msKey==='function'&&G.MagicScale?G.MagicScale.attach({E,V,opts,model,root,bar,mainEl:main,rulerEl:cR,mk,btn,bindTap,GRID,LO,HI,
clip:()=>clip(),L:()=>L(),render:()=>render(),say:t=>say(t),addNote:(t,n,d,v)=>addNote(t,n,d,v),sortNotes:()=>sortNotes(),
dropNote:n=>{clip().notes=clip().notes.filter(x=>x!==n);E.sel.delete(n);},begin:(k,x)=>begin(k,x),gst:()=>gst,setTool:t=>setTool(t),
afterExternal:()=>afterExternal(),xOf:b=>xOf(b),beatAt:x=>beatAt(x),rowAt:y=>rowAt(y),noteOfRow:r=>noteOfRow(r),rowOfNote:n=>rowOfNote(n),yOfNote:n=>yOfRow(rowOfNote(n)),yOfRow:r=>yOfRow(r),
tok:(a,b)=>tok(a,b),rr:(...a)=>rr(...a),nm:n=>nm(n),

keyAuto:b=>mpAutoKey(b),keyManual:{get:()=>MPK.get(mpId())||null,set:k=>{if(k)MPK.set(mpId(),k);else MPK.delete(mpId());}},
SC,hear:(n,v)=>prHear(n,v)}):null;
if(MS&&tb.mpBrush){bar.insertBefore(MS.api.el.magic,tb.mpBrush.nextSibling);MS.api.el.magic.classList.add('mpb');}
sep(bar);
tb.undo=btn(bar,'↶',()=>{if(model.undo)model.undo();afterExternal();},'Rückgängig');
tb.redo=btn(bar,'↷',()=>{if(model.redo)model.redo();afterExternal();},'Wiederholen');

const A={};
tb.scope=mk('span','pr-corner');tb.scope.style.minWidth='46px';acts.appendChild(tb.scope);
A.rest=btn(acts,'Pause',()=>stepRest(),'Schritt: Pause (leerer Schritt)');
A.tie=btn(acts,'Bindung',()=>stepTie(),'Schritt: letzte Eingabe einen Schritt länger');
A.back=btn(acts,'⌫ Schritt',()=>stepBack(),'Schritt zurück und löschen');
A.sep0=acts.appendChild(mk('span','sep'));
A.loop=btn(acts,'Zuschneiden',()=>cropToLoop(),'Clip auf den gewählten Takt-Bereich zuschneiden','loopb');
btn(acts,'▲ Stufe',()=>act('Transponieren',ns=>transposeNotes(ns,1,true)),'In der Tonart eine Stufe hoch');
btn(acts,'▼ Stufe',()=>act('Transponieren',ns=>transposeNotes(ns,-1,true)),'In der Tonart eine Stufe tiefer');
btn(acts,'+12',()=>act('Oktave',ns=>transposeNotes(ns,12,false)),'Oktave hoch');
btn(acts,'−12',()=>act('Oktave',ns=>transposeNotes(ns,-12,false)),'Oktave tiefer');


A.mirror=btn(acts,N1_ICON.v+'Spiegeln',()=>mpBlock('Spiegeln',dpMirror,dpRange),'Spiegeln: Tonhöhen um die Achse gespiegelt, in der Tonart der Stelle','n1b');
A.mpAxis=btn(acts,'Achse: Mitte',()=>{MPP.axis=MPP.axis==='first'?'mid':'first';render();},'Achse für Spiegeln: Mitte oder erste Note');
A.reverse=btn(acts,N1_ICON.h+'Umdrehen',()=>mpBlock('Umdrehen',dpReverse,dpRange),'Umdrehen: zeitlich rückwärts, Länge und Anschlag je Note bleiben','n1b');

A.split=btn(acts,'Teilen',()=>{if(!E.sel.size){say('Erst Noten wählen (⬚)');return;}act('Teilen',ns=>splitNotes(ns));},'Gewählte Noten in der Mitte teilen (am Raster)');
A.join=btn(acts,'Verbinden',()=>{if(E.sel.size<2){say('Mindestens zwei Noten wählen (⬚)');return;}act('Verbinden',ns=>joinNotes(ns));},'Gewählte Noten zu einer Note verbinden');

sep(acts);
A.mpInv=A.mirror;A.mpCrab=A.reverse;
A.mpSwap=btn(acts,N1_ICON.s+'Tauschen',()=>mpBlock('Tauschen',mpSwap),'Links/Rechts tauschen: die zwei Hälften des Bereichs tauschen den Platz','n1b');

sep(acts);
btn(acts,'Dupl.',()=>duplicate(),'Duplizieren (hinter die Auswahl / Clip verdoppeln)');






const UX2P={on:false,b:0,drag:null,ov:null,cv:null,lp:null,bar:null,n:0};
const ux2pClip=()=>create.ux2||(create.ux2={notes:null,kind:'',span:0});
const ux2pKind=()=>(opts.rowName?'perc':'note');
UX2P.copyB=btn(acts,'Noten kopieren',()=>ux2pCopy(),'Noten kopieren (Auswahl, sonst alle Noten)');
UX2P.pasteB=btn(acts,'Noten einfügen',()=>ux2pStart(),'Noten einfügen: Punkt mit dem Finger setzen (Lupe), dann ✓');
UX2P.copyB.classList.add('ux2pb');UX2P.pasteB.classList.add('ux2pb');
function ux2pCopy(){
const ns=scope();if(!ns.length){say('Keine Noten zum Kopieren');return false;}
const g=GRID[E.grid]||.25,t0=Math.floor(Math.min(...ns.map(n=>n.t))/g+1e-6)*g,NC=ux2pClip();
NC.notes=ns.map(n=>({t:+(n.t-t0).toFixed(6),d:n.d,n:n.n,v:n.v}));NC.kind=ux2pKind();
NC.span=Math.max(...ns.map(n=>n.t+n.d))-t0;
say(ns.length+(ns.length===1?' Note kopiert':' Noten kopiert'));render();return true;
}
const ux2pSnap=b=>{const g=gridStep();return clamp(Math.round(b/g)*g,0,Math.max(0,L()-g));};
function ux2pStart(){
const NC=ux2pClip();if(!NC.notes||!NC.notes.length){say('Erst Noten kopieren');return false;}
if(NC.kind!==ux2pKind()){say(NC.kind==='perc'?'Perkussions-Noten passen hier nicht':'Diese Noten passen hier nicht');return false;}
measure();
let b=E.step!=null?E.step:E.sel.size?Math.max(...scope().map(n=>n.t+n.d)):Math.max(0,V.x0);
if(b>=L()-1e-9)b=Math.max(0,V.x0);
E.ask=false;if(typeof MPS!=='undefined'&&MPS.panel)mpPanel(null);
if(!UX2P.on)busyN++;
UX2P.on=true;UX2P.b=ux2pSnap(Math.ceil(b/gridStep()-1e-6)*gridStep());
ux2pEls();render();say('Finger setzt den Punkt · ✓ = einfügen');
return true;
}
function ux2pEnd(){if(UX2P.on)busyN=Math.max(0,busyN-1);UX2P.on=false;UX2P.drag=null;ux2pLoupe(null);render();}
function ux2pApply(){
if(!UX2P.on)return 0;
const NC=ux2pClip(),b0=UX2P.b,Lb=L(),add=[];let drop=0;
model.begin();
for(const n of NC.notes){const t=b0+n.t;if(t>=Lb-1e-9){drop++;continue;}add.push(addNote(t,n.n,Math.min(n.d,Lb-t),n.v));}
E.sel=new Set(add);sortNotes();model.end(add.length>0,'Einfügen');
UX2P.n++;ux2pEnd();afterExternal();
say(add.length+(add.length===1?' Note':' Noten')+' eingefügt'+(drop?' · '+drop+' hinter dem Ende weggelassen':''));
return add.length;
}
function ux2pSet(b){const nb=ux2pSnap(b);if(Math.abs(nb-UX2P.b)>1e-9){UX2P.b=nb;if(opts.onTick){try{opts.onTick();}catch(e){}}}render();}

function ux2pEls(){
if(UX2P.ov)return;
const ov=mk('div','ux2p-ov'),cv=mk('canvas');ov.appendChild(cv);main.insertBefore(ov,ph);UX2P.ov=ov;UX2P.cv=cv;
ov.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
['contextmenu','selectstart'].forEach(ev=>ov.addEventListener(ev,e=>e.preventDefault()));
ov.addEventListener('pointerdown',e=>{
if(UX2P.drag||!UX2P.on)return;
e.preventDefault();try{ov.setPointerCapture(e.pointerId);}catch(_){}
const p=loc(e,cM),NC=ux2pClip(),b=beatAt(p.x),inG=b>=UX2P.b-gridStep()&&b<=UX2P.b+Math.max(NC.span,gridStep());
UX2P.drag={id:e.pointerId,off:inG?b-UX2P.b:0,p,cx:e.clientX,cy:e.clientY};
const kill=ev=>{if(ev.pointerId!==e.pointerId)return;document.removeEventListener('pointerup',kill,true);document.removeEventListener('pointercancel',kill,true);end(ev);};
document.addEventListener('pointerup',kill,true);document.addEventListener('pointercancel',kill,true);
if(!inG)ux2pSet(b);else render();
});
ov.addEventListener('pointermove',e=>{
const D=UX2P.drag;if(!D||D.id!==e.pointerId)return;
const p=loc(e,cM);D.p=p;D.cx=e.clientX;D.cy=e.clientY;
if(p.x<EDGE||p.x>V.W-EDGE){V.x0+=(p.x<EDGE?-1:1)*(V.W/V.ppb)*.03;clampView();hand('scroll');}
ux2pSet(beatAt(p.x)-D.off);
});
function end(e){const D=UX2P.drag;if(!D||D.id!==e.pointerId){if(!D)ux2pLoupe(null);return;}UX2P.drag=null;ux2pLoupe(null);render();}
ov.addEventListener('pointerup',end);ov.addEventListener('pointercancel',end);ov.addEventListener('lostpointercapture',end);
UX2P.lab=mk('span','ask ux2p-lab','');
UX2P.okB=btn(acts,'✓ Einfügen',()=>ux2pApply(),'Hier einfügen','loopb');
UX2P.noB=btn(acts,'✕',()=>{ux2pEnd();say('Einfügen abgebrochen');},'Einfügen abbrechen');
acts.insertBefore(UX2P.lab,UX2P.okB);
UX2P.bar=[UX2P.lab,UX2P.okB,UX2P.noB];UX2P.okB.classList.add('ux2pb');UX2P.noB.classList.add('ux2pb');
for(const b of UX2P.bar)b.hidden=true;
}

function ux2pLoupe(D){
if(!D||dead){if(UX2P.lp){UX2P.lp.remove();UX2P.lp=null;}return;}
let lp=UX2P.lp;if(!lp){lp=UX2P.lp=mk('canvas','ux2p-lupe');lp.setAttribute('aria-hidden','true');lp.style.width='148px';lp.style.height='84px';document.body.appendChild(lp);}
const W=148,H=84,Z=2.5,d=dpr(),x0=xOf(UX2P.b),y0=clamp(D.p.y,0,V.H);
const vw=window.innerWidth,left=clamp(D.cx-W/2,4,vw-W-4),top=D.cy-H-46>=4?D.cy-H-46:D.cy+46;
lp.style.left=left+'px';lp.style.top=top+'px';
const g=fit(lp,W,H),sw=W/Z,sh=H/Z,sx=x0-sw/2,sy=y0-sh/2;
g.fillStyle='#0d0e11';g.fillRect(0,0,W,H);
try{g.imageSmoothingEnabled=false;g.drawImage(cM,sx*d,sy*d,sw*d,sh*d,0,0,W,H);if(UX2P.cv)g.drawImage(UX2P.cv,sx*d,sy*d,sw*d,sh*d,0,0,W,H);}catch(e){}
g.strokeStyle=tok('--amber','#ffb22e');g.lineWidth=2;g.beginPath();g.moveTo(W/2,0);g.lineTo(W/2,H);g.stroke();
const txt=fmtPos(UX2P.b);g.font='700 11px '+tok('--font-num','monospace');
const tw=g.measureText(txt).width+8;g.fillStyle='rgba(0,0,0,.75)';rr(g,W/2+4,4,tw,16,4);g.fill();g.fillStyle='#fff';g.fillText(txt,W/2+8,16);
}

function ux2pFrame(C){
if(!UX2P.ov)return;
const on=UX2P.on;
UX2P.ov.style.display=on?'':'none';
if(!on){for(const b of UX2P.bar)b.hidden=true;return;}
for(const b of acts.children)b.hidden=!UX2P.bar.includes(b);
UX2P.lab.textContent='Einfügen bei '+fmtPos(UX2P.b);
const NC=ux2pClip(),x=fit(UX2P.cv,V.W,V.H),Lb=L();
x.clearRect(0,0,V.W,V.H);
x.fillStyle=C.amber;x.globalAlpha=.08;x.fillRect(xOf(UX2P.b),0,Math.max(2,NC.span*V.ppb),V.H);x.globalAlpha=1;
for(const n of NC.notes||[]){
const t=UX2P.b+n.t,r={x:xOf(t),y:yOfRow(rowOfNote(n.n)),w:Math.max(3,n.d*V.ppb),h:V.rowH};if(r.x>V.W||r.x+r.w<0||r.y>V.H||r.y+r.h<0)continue;
const out=t>=Lb-1e-9;
x.globalAlpha=out? .25:.55;x.fillStyle=out?'#ff4538':C.amber;rr(x,r.x+1,r.y+2,r.w-2,r.h-4,4);x.fill();
x.globalAlpha=1;x.strokeStyle=out?'#ff4538':C.amber;x.lineWidth=1.5;x.setLineDash([3,2]);rr(x,r.x+1,r.y+2,r.w-2,r.h-4,4);x.stroke();x.setLineDash([]);
}
const px=Math.round(xOf(UX2P.b))+.5;x.strokeStyle=C.amber;x.lineWidth=2;x.beginPath();x.moveTo(px,0);x.lineTo(px,V.H);x.stroke();x.lineWidth=1;
x.fillStyle=C.amber;x.beginPath();x.moveTo(px-7,0);x.lineTo(px+7,0);x.lineTo(px,9);x.fill();
if(UX2P.drag)ux2pLoupe(UX2P.drag);
}
acts._ux2p={copy:()=>ux2pCopy(),start:()=>ux2pStart(),at:b=>{if(UX2P.on){UX2P.b=ux2pSnap(+b||0);render();}return UX2P.b;},apply:()=>ux2pApply(),cancel:()=>ux2pEnd(),
info:()=>{const NC=ux2pClip();return{on:UX2P.on,b:UX2P.b,n:UX2P.n,clip:NC.notes?NC.notes.length:0,kind:NC.kind,span:NC.span,drag:!!UX2P.drag,loupe:!!UX2P.lp};}};

btn(acts,'Quant.',()=>{const ns=scope();if(!ns.length)return;if(opts.onQuant)opts.onQuant(E.sel.size?ns:null);else act('Quantisieren',x=>quantizeNotes(x));},'Quantisieren');
btn(acts,'Legato',()=>act('Legato',ns=>legato(ns)),'Legato: jede Note bis zur nächsten');
for(const x of opts.extraActs||[])A[x.id]=btn(acts,x.label,()=>x.fn(A[x.id],scope(),E.sel.size>0),x.title,x.cls);
sep(acts);
btn(acts,'Takte −',()=>setLen(clip().len-1),'Clip einen Takt kürzer');
btn(acts,'Takte +',()=>setLen(clip().len+1),'Clip einen Takt länger (leer)');
tb.del=btn(acts,'Löschen',()=>deleteScope(),'Löschen (Auswahl, sonst alle Noten)');
for(const x of opts.endActs||[]){tb[x.id]=btn(acts,x.label,()=>x.fn(tb[x.id]),x.title);if(x.cls)tb[x.id].classList.add(x.cls);}

A.ask=mk('span','ask','Alle Noten löschen?');A.ask.hidden=true;acts.appendChild(A.ask);
A.yes=btn(acts,'Löschen',()=>{E.ask=false;act('Alle löschen',()=>{const c=clip();c.notes=[];E.sel.clear();return true;},true);},'Alle Noten löschen','warn');
A.no=btn(acts,'Abbrechen',()=>{E.ask=false;render();},'Abbrechen');

A.vprev=btn(acts,'◀',()=>velNav(-1),'Vorige Note','vhit vnav');
A.vfld=btn(acts,'VEL – ⇕',()=>{},'Anschlag der gewählten Note(n): senkrecht ziehen','vhit vfld');
A.vnext=btn(acts,'▶',()=>velNav(1),'Nächste Note','vhit vnav');
const actsVel=[A.vprev,A.vfld,A.vnext];
const actsMain=[...acts.children].filter(x=>x!==tb.scope&&x!==A.ask&&x!==A.yes&&x!==A.no&&x!==A.rest&&x!==A.tie&&x!==A.back&&x!==A.sep0&&x!==A.loop&&!actsVel.includes(x));

const MPB={w:{},panel:{key:[],listen:[]}};
for(const k of['schmal','mittel','breit']){MPB.w[k]=btn(acts,k,()=>{MPP.w=k;render();},'Pinsel-Breite '+k);acts.insertBefore(MPB.w[k],A.rest);}
MPB.w.schmal.title='Pinsel fein: nur die Spalte unter dem Finger, erst nach kurzem Verweilen';
MPB.hold=btn(acts,MP2.hold+' ms',()=>{const H=MP2.holds;MP2.hold=H[(H.indexOf(MP2.hold)+1)%H.length];render();},'Pinsel fein: so lange verweilen, bis eine Note einrastet');MPB.hold.classList.add('mp2h');acts.insertBefore(MPB.hold,A.rest);
MPB.key=btn(acts,'Tonart: Auto',()=>mpPanel(MPS.panel==='key'?null:'key'),'Tonart für Pinsel und Blöcke (Auto = Tonart der Stelle)');acts.insertBefore(MPB.key,A.rest);
MPB.sep=mk('span','sep');acts.insertBefore(MPB.sep,A.rest);
MPB.opts=[...Object.values(MPB.w),MPB.hold,MPB.key,MPB.sep];
{const P=MPB.panel.key;
P.push(acts.appendChild(mk('span','mplab','TONART')));
MPB.kAuto=btn(acts,'Auto',()=>{MPK.delete(mpId());render();},'Tonart der Stelle');P.push(MPB.kAuto);
MPB.kRoot=NAMES.map((nm,r)=>{const b=btn(acts,nm,()=>{const k=mpKey(0);MPK.set(mpId(),{root:r,scale:k.scale});render();},'Grundton '+nm);P.push(b);return b;});
P.push(acts.appendChild(mk('span','sep')));
MPB.kMode=MP_MODES.map(([sc,nm])=>{const b=btn(acts,nm,()=>{const k=mpKey(0);MPK.set(mpId(),{root:k.root,scale:sc});render();},nm);P.push(b);return b;});
P.push(btn(acts,'Fertig',()=>mpPanel(null),'Tonart-Wahl schließen'));}
{const P=MPB.panel.listen;
P.push(acts.appendChild(mk('span','mplab','MITSPIELEN')));
MPB.lChips=mk('span');MPB.lChips.style.cssText='display:contents';acts.appendChild(MPB.lChips);P.push(MPB.lChips);
P.push(acts.appendChild(mk('span','sep')));
P.push(btn(acts,'Ohne Drums',()=>{opts.mp.listen.noDrums();mpChips();render();},'Alle Spuren außer Drums spielen mit'));
P.push(btn(acts,'Alle ab',()=>{opts.mp.listen.none();mpChips();render();},'Keine andere Spur spielt mit'));
P.push(btn(acts,'Fertig',()=>mpPanel(null),'Mitspielen-Leiste schließen (die Wahl bleibt)'));}
MPB.panelEls=new Set([...MPB.panel.key,...MPB.panel.listen]);
for(const x of MPB.panelEls)x.hidden=true;
for(const x of[tb.mpBrush,tb.mpListen,A.mpAxis,...MPB.opts,...MPB.panelEls])if(x&&x.tagName==='BUTTON')x.classList.add('mpb');



const clip=()=>model.getClip();
const L=()=>(opts.tk?opts.tk.beat(clip().len):clipB(clip()));

const tkB=k=>(opts.tk?opts.tk.beat(k):k*clipBarB(clip()));
const tkAt=b=>(opts.tk?opts.tk.at(b):Math.floor(b/clipBarB(clip())+1e-9));
const isBarL=b=>Math.abs(tkB(tkAt(b+1e-6))-b)<1e-6;
const tkLab=k=>(opts.tk&&opts.tk.lab?opts.tk.lab(k):k+1);
const gridStep=()=>GRID[E.grid]||1/96;
const noteLen=()=>E.noteLen||GRID[E.grid]||.25;

const stepLen=()=>GRID[E.grid]||E.noteLen||.25;
const scaleOf=()=>{const k=clip().key||{root:0,scale:'ionian'};return{root:k.root,S:SC[k.scale]||SC.ionian};};
const inScale=n=>{const s=scaleOf();return s.S.includes(PC(n-s.root));};
function buildRows(keepCenter){

const cRow=V.top+V.H/V.rowH/2,mIdx=clamp(Math.floor(cRow),0,Math.max(0,V.rows.length-1));
const mid=keepCenter&&V.rows.length?V.rows[mIdx]:null,frac=cRow-mIdx;
const used=new Set(clip().notes.map(n=>n.n));
V.rows=[];
for(let n=HI;n>=LO;n--)if(!E.fold||inScale(n)||used.has(n))V.rows.push(n);
if(mid!=null){const r=V.rows.indexOf(mid);if(r>=0)V.top=clamp(r+frac-V.H/V.rowH/2,0,Math.max(0,V.rows.length-V.H/V.rowH));else centerOn(mid);}
}
const rowOfNote=n=>{const i=V.rows.indexOf(n);if(i>=0)return i;let best=0;for(let k=0;k<V.rows.length;k++)if(Math.abs(V.rows[k]-n)<Math.abs(V.rows[best]-n))best=k;return best;};
const noteOfRow=r=>V.rows[clamp(Math.floor(r),0,V.rows.length-1)];
const xOf=b=>(b-V.x0)*V.ppb,beatAt=x=>V.x0+x/V.ppb;
const yOfRow=r=>(r-V.top)*V.rowH,rowAt=y=>V.top+y/V.rowH;
const snapDown=b=>{const g=GRID[E.grid];return g?Math.floor(b/g+1e-6)*g:b;};
function centerOn(n){V.top=clamp(rowOfNote(n)-V.H/V.rowH/2+.5,0,Math.max(0,V.rows.length-V.H/V.rowH));}
function clampView(){
if(!isFinite(V.x0))V.x0=0;if(!isFinite(V.top))V.top=0;if(!isFinite(V.ppb)||V.ppb<=0)V.ppb=80;
V.rowH=clamp(V.rowH,16,48);
V.top=clamp(V.top,0,Math.max(0,V.rows.length-V.H/V.rowH));
if(V.freeze)return;

const span=Math.max(4,L()+4,L()/FITK,opts.spanB?+opts.spanB()||0:0);
V.ppb=clamp(V.ppb,V.W/span,400);
V.x0=clamp(V.x0,-.25-(opts.preB?Math.max(0,+opts.preB()||0):0),Math.max(0,span-V.W/V.ppb,V.pg||0));
}

function hand(kind){V.pg=0;if(opts.onHand){try{opts.onHand(kind);}catch(e){}}}
let busyN=0;
function noteRect(nt){const r=rowOfNote(nt.n);return{x:xOf(nt.t),y:yOfRow(r),w:Math.max(3,nt.d*V.ppb),h:V.rowH};}

function hitNote(x,y){
const ns=clip().notes;let best=null,bd=Infinity;
for(let i=ns.length-1;i>=0;i--){
const r=noteRect(ns[i]),w=Math.max(r.w,22);
if(x<r.x-6||x>r.x+w+6||y<r.y-4||y>r.y+r.h+4)continue;
const d=Math.abs(y-(r.y+r.h/2))*2+(x<r.x?r.x-x:x>r.x+r.w?x-r.x-r.w:0);
if(d<bd){bd=d;best=ns[i];}
}
if(!best)return null;
const r=noteRect(best),edge=Math.max(10,Math.min(22,r.w*.35));
return{note:best,zone:!opts.audio&&x>=r.x+r.w-edge?'end':'body'};
}
const scope=()=>{const ns=clip().notes;return E.sel.size?ns.filter(n=>E.sel.has(n)):ns.slice();};


const dpr=()=>Math.min(3,window.devicePixelRatio||1);
function fit(cv,w,h){const d=dpr();if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);}const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);return g;}
const tok=(name,fb)=>getComputedStyle(root).getPropertyValue(name).trim()||fb;
let raf=0,dead=false;
function render(){if(!raf&&!dead)raf=requestAnimationFrame(draw);}
function measure(){
const r=main.getBoundingClientRect();V.W=r.width;V.H=r.height;
V.KW=keys.getBoundingClientRect().width;V.RH=ruler.getBoundingClientRect().height;V.VH=vel.getBoundingClientRect().height;
}

const NUMW=28;
let pendingOpen=false;
function draw(){
raf=0;if(dead||!clip())return;measure();if(!V.W||!V.H)return;
mpHostFix();
if(pendingOpen){pendingOpen=false;layoutOpen();}
clampView();
const c=clip(),Lb=L(),s=scaleOf(),g=gridStep();
const C={bg:tok('--bg','#0d0e11'),inRow:tok('--chassis-2','#1c1f25'),outRow:tok('--chassis','#15171b'),line:tok('--line','#2d323c'),
dim:tok('--text-dim','#9aa0aa'),text:tok('--text','#ece8df'),sel:tok('--sel','#f4f1ea'),amber:tok('--amber','#ffb22e')};

let x=fit(cM,V.W,V.H);
x.fillStyle=C.bg;x.fillRect(0,0,V.W,V.H);
const r0=Math.floor(V.top),r1=Math.min(V.rows.length,Math.ceil(V.top+V.H/V.rowH)+1);
for(let r=r0;r<r1;r++){
const n=V.rows[r],y=yOfRow(r),ins=s.S.includes(PC(n-s.root));
x.fillStyle=ins?C.inRow:C.outRow;x.fillRect(0,y,V.W,V.rowH-1);
if(PC(n-s.root)===0){x.fillStyle=col;x.globalAlpha=.18;x.fillRect(0,y,V.W,V.rowH-1);x.globalAlpha=1;}
}
if(E.loop){x.fillStyle=C.amber;x.globalAlpha=.07;x.fillRect(xOf(lpA()),0,(lpB()-lpA())*V.ppb,V.H);x.globalAlpha=1;}
const b0=Math.max(0,Math.floor(V.x0/g)*g),b1=beatAt(V.W);
for(let b=b0;b<=b1+1e-9;b+=g){
const bx=Math.round(xOf(b))+.5,isBar=isBarL(b),isBeat=Math.abs(b-Math.round(b))<1e-6;
x.strokeStyle=isBar?C.dim:C.line;x.globalAlpha=isBar? .55:isBeat? .9:.45;x.beginPath();x.moveTo(bx,0);x.lineTo(bx,V.H);x.stroke();
}
x.globalAlpha=1;
if(xOf(Lb)<V.W){x.fillStyle='#000';x.globalAlpha=.55;x.fillRect(xOf(Lb),0,V.W-xOf(Lb),V.H);x.globalAlpha=1;}
if(E.step!=null){x.fillStyle=C.amber;x.globalAlpha=.22;x.fillRect(xOf(E.step),0,Math.max(2,stepLen()*V.ppb),V.H);x.globalAlpha=1;}
VI.clear();
const g1P=opts.gl1?opts.gl1.played():null;
for(const nt of c.notes){
const r=noteRect(nt);if(r.x>V.W||r.x+r.w<0||r.y>V.H||r.y+r.h<0)continue;
const selected=E.sel.has(nt);
const fy=velBlock(x,r.x+.5,r.y+1.5,r.w-1,r.h-3,nt.v,4);
if(selected){x.strokeStyle=C.sel;x.lineWidth=2;rr(x,r.x+1,r.y+2,r.w-2,r.h-4,4);x.stroke();x.lineWidth=1;}
const nmI=r.w>30&&V.rowH>=20?velName(x,opts.rowName?opts.rowName(nt.n):NAMES[PC(nt.n)]+(Math.floor(nt.n/12)-1),r.x+5,r.y+r.h/2+3.5,fy):null;
VI.set(nt,{bx:r.x+.5,by:r.y+1.5,bw:r.w-1,bh:r.h-3,fy,name:nmI});

if(r.w>=18){x.fillStyle='#0b0c0f';x.globalAlpha=.5;x.fillRect(r.x+r.w-5,r.y+r.h*.3,2,r.h*.4);x.globalAlpha=1;}
if(opts.noteDeco)opts.noteDeco(x,nt,r);
if(nt.off){x.fillStyle=C.bg;x.globalAlpha=.62;x.fillRect(r.x,r.y+1,r.w,r.h-2);x.globalAlpha=1;}
if(g1P)opts.gl1.ghost(x,r,C);
}
if(g1P)opts.gl1.draw(x,g1P,{xOf,yOfRow,rowOfNote,ppb:V.ppb,rowH:V.rowH,W:V.W,H:V.H,col,C,rr,sel:E.sel,noteRect});
if(opts.syl){const SY=opts.syl(c.notes);if(SY&&SY.size){
x.font='600 10px '+tok('--font-ui','sans-serif');x.textBaseline='alphabetic';
const Q=[...SY].map(([nt,tx])=>({r:noteRect(nt),tx})).sort((p,q)=>p.r.x-q.r.x);
Q.forEach((o,k)=>{const r=o.r;if(r.x>V.W||r.x+60<0||r.y>V.H||r.y+r.h<-14)return;
const room=k+1<Q.length?Q[k+1].r.x-r.x-2:64,w=Math.min(64,room,x.measureText(o.tx).width+6);if(w<12)return;
const yy=r.y+r.h-2;x.fillStyle='rgba(11,12,15,.85)';rr(x,r.x+1,yy,w,13,3);x.fill();x.fillStyle=C.amber;x.fillText(o.tx,r.x+4,yy+10,w-5);});}}
if(MS)MS.draw(x,C);
mpDraw(x,C);
mmDraw(C);
if(gst&&gst.kind==='marquee'){const m=gst.rect;x.strokeStyle=C.sel;x.setLineDash([4,3]);x.strokeRect(m.x+.5,m.y+.5,m.w,m.h);x.setLineDash([]);x.fillStyle=C.sel;x.globalAlpha=.08;x.fillRect(m.x,m.y,m.w,m.h);x.globalAlpha=1;}

x=fit(cK,V.KW,V.H);x.fillStyle=C.bg;x.fillRect(0,0,V.KW,V.H);
const kSel=velKeys();
for(let r=r0;r<r1;r++){
const n=V.rows[r],y=yOfRow(r),black=[1,3,6,8,10].includes(PC(n)),ks=kSel.get(n);
x.fillStyle=black?'#1a1b1f':'#ece6d8';x.fillRect(0,y,V.KW-1,V.rowH-1);
if(opts.rowName){x.fillStyle='#ece6d8';x.fillRect(0,y,V.KW-1,V.rowH-1);x.fillStyle='#222';x.font=(PC(n)===0?'700 ':'600 ')+'9px '+tok('--font-num','monospace');x.fillText(opts.rowName(n),2,y+V.rowH/2+3,V.KW-4);continue;}
if(!s.S.includes(PC(n-s.root))){x.fillStyle='#000';x.globalAlpha=.45;x.fillRect(0,y,V.KW-1,V.rowH-1);x.globalAlpha=1;}
const kfy=ks?(x.fillStyle=C.bg,x.fillRect(0,y,V.KW-1,V.rowH-1),velBlock(x,0,y,V.KW-1,V.rowH-1,ks.v,0)):null;
if(ks||PC(n)===0||PC(n-s.root)===0||V.rowH>=24){
x.font=(PC(n-s.root)===0?'700 ':'500 ')+'10px '+tok('--font-num','monospace');
if(ks)velName(x,NAMES[PC(n)]+(Math.floor(n/12)-1),3,y+V.rowH/2+3.5,kfy,true);
else{x.fillStyle=black?'#cfc6b2':'#222';x.fillText(NAMES[PC(n)]+(Math.floor(n/12)-1),3,y+V.rowH/2+3.5);}
}
}

x=fit(cR,V.W,V.RH);x.fillStyle=C.outRow;x.fillRect(0,0,V.W,V.RH);
if(E.loop){x.fillStyle=C.amber;x.globalAlpha=.35;x.fillRect(xOf(lpA()),0,(lpB()-lpA())*V.ppb,V.RH);x.globalAlpha=1;}
for(let b=Math.max(0,Math.floor(V.x0));b<=b1;b++){
const bx=Math.round(xOf(b))+.5,isBar=isBarL(b);
x.strokeStyle=isBar?C.dim:C.line;x.beginPath();x.moveTo(bx,isBar?4:V.RH-8);x.lineTo(bx,V.RH);x.stroke();
}
for(let k=Math.max(0,tkAt(Math.max(0,V.x0)));tkB(k)<=b1+1e-9;k++){
const b=tkB(k),bx=Math.round(xOf(b))+.5;if(b>=Lb-1e-9)break;
x.strokeStyle=C.dim;x.beginPath();x.moveTo(bx,4);x.lineTo(bx,V.RH);x.stroke();
const inLoop=E.loop&&k>=E.loop.a&&k<=E.loop.b;
x.fillStyle=inLoop?C.amber:C.inRow;rr(x,bx+1,3,NUMW-4,V.RH-6,4);x.fill();
x.fillStyle=inLoop?'#111':C.text;x.font='700 11px '+tok('--font-num','monospace');x.fillText(String(tkLab(k)),bx+6,V.RH/2+4);
}
const lx=xOf(Lb);x.fillStyle=C.sel;x.fillRect(lx-3,0,6,V.RH);x.fillStyle=C.bg;x.fillRect(lx-1,5,2,V.RH-10);
vx2Grips(x,C);
if(E.step!=null){x.fillStyle=C.amber;x.beginPath();const sx=xOf(E.step);x.moveTo(sx,V.RH);x.lineTo(sx+6,V.RH-8);x.lineTo(sx-6,V.RH-8);x.fill();}

x=fit(cV,V.W,V.VH);x.fillStyle=C.bg;x.fillRect(0,0,V.W,V.VH);
const vs=E.sel.size?c.notes.filter(n=>E.sel.has(n)):c.notes;
for(const nt of c.notes){
const bx=xOf(nt.t);if(bx<-8||bx>V.W+8)continue;
const h=(V.VH-6)*clamp(nt.v,0,1);
x.fillStyle=vs.includes(nt)?col:C.dim;x.globalAlpha=vs.includes(nt)?1:.35;
x.fillRect(bx,V.VH-h,Math.max(4,Math.min(10,nt.d*V.ppb-2)),h);x.beginPath();x.arc(bx+2,V.VH-h,3.5,0,7);x.fill();
}
x.globalAlpha=1;

for(const k of['draw','select','vel','erase'])tb[k].classList.toggle('on',E.tool===k);
tb.grid.textContent=E.grid==='aus'?'frei':E.grid;tb.len.textContent='♪ '+(E.noteLen?fmtLen(E.noteLen):'=Raster');tb.fold.classList.toggle('on',E.fold);tb.step.classList.toggle('on',E.step!=null);
tb.scope.textContent=E.sel.size?E.sel.size+(opts.audio&&opts.audio.unit?opts.audio.unit[E.sel.size===1?0:1]:E.sel.size===1?' Note':' Noten'):'ALLE';
const stepOn=E.step!=null;
A.rest.hidden=A.tie.hidden=A.back.hidden=A.sep0.hidden=!stepOn||E.ask;
A.loop.hidden=!E.loop||E.ask;
const velOn=E.tool==='vel';
if(velOn){A.rest.hidden=A.tie.hidden=A.back.hidden=A.sep0.hidden=A.loop.hidden=true;E.ask=false;}
tb.scope.hidden=velOn;
actsMain.forEach(b=>{b.hidden=E.ask||velOn;});
A.ask.hidden=A.yes.hidden=A.no.hidden=!E.ask;
actsVel.forEach(b=>{b.hidden=!velOn;});acts.classList.toggle('velon',velOn);
if(velOn)velBarState();
if(tb.undo&&model.canUndo)tb.undo.disabled=!model.canUndo();
if(tb.redo&&model.canRedo)tb.redo.disabled=!model.canRedo();
mpRender();
ux2pFrame(C);
if(opts.onRender)opts.onRender(api.state);
}


function mmOn(){return!!(gst&&gst.kind==='move'&&gst.ax!=='v');}
function mmRect(){const bot=!!(gst&&gst.mmBot);return{x:MMG,y:bot?V.H-6-MMH:6,w:Math.max(40,V.W-2*MMG),h:MMH};}
function mmSpan(){const ns=clip().notes,vis=[noteOfRow(V.top),noteOfRow(V.top+V.H/V.rowH-1)];
let lo=Math.min(...vis),hi=Math.max(...vis);for(const n of ns){if(n.n<lo)lo=n.n;if(n.n>hi)hi=n.n;}return{lo:lo-1,hi:hi+1,Lb:Math.max(L(),1)};}
const mmBeat=(px,R,sp)=>clamp((px-R.x)/R.w*sp.Lb,0,sp.Lb);
function mmDraw(C){
const on=mmOn();
if(cMM.classList.contains('on')!==on){cMM.classList.toggle('on',on);bubble.style.top=on&&!gst.mmBot?(MMH+12)+'px':'';}
if(!on)return;
cMM.classList.toggle('bot',!!gst.mmBot);
const R=mmRect(),sp=mmSpan(),x=fit(cMM,R.w,R.h),sx=R.w/sp.Lb,sy=(R.h-8)/Math.max(1,sp.hi-sp.lo),yN=n=>4+(sp.hi-n)*sy;
x.fillStyle='#0b0c0fe6';x.fillRect(0,0,R.w,R.h);
x.strokeStyle=C.line;x.lineWidth=1;for(let b=4;b<sp.Lb;b+=4){const bx=Math.round(b*sx)+.5;x.beginPath();x.moveTo(bx,0);x.lineTo(bx,R.h);x.stroke();}
const held=new Set(gst.set);x.lineCap='round';
for(const nt of clip().notes){x.strokeStyle=held.has(nt)?C.sel:col;x.globalAlpha=held.has(nt)?1:.8;x.lineWidth=held.has(nt)?3:2;const y=yN(nt.n);x.beginPath();x.moveTo(nt.t*sx+1,y);x.lineTo(Math.max(nt.t*sx+2,(nt.t+nt.d)*sx-1),y);x.stroke();}
x.globalAlpha=1;
const fx=clamp(V.x0,0,sp.Lb)*sx,fw=Math.max(6,Math.min(sp.Lb,V.x0+V.W/V.ppb)*sx-fx),ft=yN(noteOfRow(V.top))-3,fb=yN(noteOfRow(V.top+V.H/V.rowH-1))+3;
x.strokeStyle=C.amber;x.lineWidth=2;x.strokeRect(fx+1,Math.max(1,ft),Math.max(4,fw-2),Math.min(R.h-2,fb-ft));
}


const GL={vx:null,vxc:null,raf:0};
function mmGlide(){
GL.raf=0;if(GL.vx==null||dead)return;
const d=GL.vx-V.x0;V.x0=Math.abs(d)<.02?GL.vx:V.x0+d*.35;clampView();render();
if(Math.abs(GL.vx-V.x0)>.02&&V.x0!==GL.vxc){GL.vxc=V.x0;GL.raf=requestAnimationFrame(mmGlide);}else GL.vx=null;
}
function rr(x,a,b,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
let bubbleT=0;
function say(text){bubble.textContent=text;bubble.classList.add('show');clearTimeout(bubbleT);bubbleT=setTimeout(()=>bubble.classList.remove('show'),700);}




const VFW=1.5,VI=new Map();
function velBlock(x,bx,by,bw,bh,v,rad){
const ih=bh-2*VFW,fh=Math.min(ih,Math.max(2,ih*clamp(v,0,1))),top=by+bh-VFW-fh;
x.fillStyle=col;x.globalAlpha=.18;rr(x,bx,by,bw,bh,rad);x.fill();x.globalAlpha=1;
x.save();rr(x,bx,by,bw,bh,rad);x.clip();x.fillRect(bx,top,bw,by+bh-top);x.restore();
x.strokeStyle=col;x.lineWidth=VFW;rr(x,bx+VFW/2,by+VFW/2,bw-VFW,bh-VFW,Math.max(0,rad-VFW/2));x.stroke();x.lineWidth=1;
return top;
}
function velName(x,txt,tx,ty,fy,keepFont){
if(!keepFont)x.font='700 10px '+tok('--font-num','monospace');
const m=x.measureText(txt),a=m.actualBoundingBoxAscent||7,d=m.actualBoundingBoxDescent||0,mid=ty-(a-d)/2,inFill=mid>=fy;
x.lineJoin='round';x.lineWidth=2;x.strokeStyle=inFill?'#ffffff':'#0a0b0d';x.strokeText(txt,tx,ty);
x.fillStyle=inFill?'#0a0b0d':'#ffffff';x.fillText(txt,tx,ty);x.lineWidth=1;
return{mid,inFill,top:ty-a,bot:ty+d,x0:tx,x1:tx+m.width};
}

function velKeys(){const m=new Map();if(!E.sel.size)return m;for(const nt of clip().notes)if(E.sel.has(nt)){const o=m.get(nt.n);if(!o||nt.t<o.t)m.set(nt.n,nt);}return m;}

const velOrder=()=>clip().notes.slice().sort((a,b)=>a.t-b.t||a.n-b.n);
const velIdx=o=>o.map((n,i)=>(E.sel.has(n)?i:-1)).filter(i=>i>=0);
function velShow(nt){
centerIfHidden(nt.n);
const w=V.W/V.ppb;if(nt.t<V.x0||nt.t>V.x0+w-Math.min(nt.d,w/4)){V.pg=0;V.x0=nt.t+Math.min(nt.d,w/2)/2-w/2;}
clampView();
}
function velNav(dir){
if(E.tool!=='vel')return false;
const o=velOrder(),ix=velIdx(o);if(!o.length)return false;
const k=dir<0?(ix.length?Math.min(...ix)-1:-1):(ix.length?Math.max(...ix)+1:0);
if(k<0||k>=o.length)return false;
const nt=o[k];E.sel=new Set([nt]);vh.reset();
model.audition&&model.audition(nt.n,nt.v);velShow(nt);render();return true;
}
function velBarState(){
const o=velOrder(),ix=velIdx(o),f=ix.length?o[ix[0]]:null;
A.vprev.disabled=!ix.length||ix[0]<=0;
A.vnext.disabled=!o.length||(ix.length>0&&ix[ix.length-1]>=o.length-1);
const t='VEL '+(f?Math.round(f.v*127):'–')+' ⇕';if(A.vfld.textContent!==t)A.vfld.textContent=t;
A.vfld.classList.toggle('dis',!f);A.vfld.setAttribute('aria-disabled',String(!f));
}

const vh=VelHear.gate((nt,v)=>{if(model.audition)model.audition(nt.n,v,nt.d);});

function velSet(o,p){
o.set.forEach((nt,i)=>{nt.v=VelHear.apply(o.v0[i],o.d);});
o.changed=o.set.some((nt,i)=>nt.v!==o.v0[i]);
const a=o.anchor;
if(p){bubble.style.left=p.x+'px';bubble.style.top=Math.max(0,p.y-46)+'px';}
say('VEL '+Math.round(a.v*127));
vh.req(a,a.v,o.vA0);
render();
}
function velBubbleHome(){setTimeout(()=>{if(!gst||gst.kind!=='vel'){bubble.style.left='';bubble.style.top='';}},820);}

(function(){
let f=null;const el=A.vfld;el.style.touchAction='none';
const fin=cancel=>{
if(!f)return;const me=f;f=null;busyN=Math.max(0,busyN-1);reg.end(me.id);
if(cancel){if(me.changed){model.revert();afterExternal();}else model.end(false);}
else model.end(me.changed,'Anschlag');
render();
};
el.addEventListener('pointerdown',e=>{
if(f||E.tool!=='vel'||(e.pointerType==='mouse'&&e.button!==0))return;
const set=velOrder().filter(n=>E.sel.has(n));if(!set.length)return;
e.preventDefault();try{el.setPointerCapture(e.pointerId);}catch(_){}
f={id:e.pointerId,x0:e.clientX,y:e.clientY,d:0,set,v0:set.map(n=>n.v),anchor:set[0],vA0:set[0].v,changed:false};
busyN++;model.begin();vh.reset();
const me=f;reg.begin(e.pointerId,()=>{if(f===me)fin(true);});
});
el.addEventListener('pointermove',e=>{
if(!f||f.id!==e.pointerId)return;
f.d=clamp(f.d+VelHear.step(e.clientY-f.y,e.clientX-f.x0),-1,1);f.y=e.clientY;velSet(f,null);
});
el.addEventListener('pointerup',e=>{if(f&&f.id===e.pointerId)fin(false);});
el.addEventListener('pointercancel',e=>{if(f&&f.id===e.pointerId)fin(true);});
el.addEventListener('lostpointercapture',e=>{if(f&&f.id===e.pointerId)fin(false);});
el.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
})();


const nm=n=>NAMES[PC(n)]+(Math.floor(n/12)-1);
function addNote(t,n,d,v){const nt={t:clamp(t,0,L()-1e-6),d:clamp(d,1/32,L()),n:clamp(n,0,127),v:v==null?(opts.defVel||.8):v};clip().notes.push(nt);return nt;}
function sortNotes(){clip().notes.sort((a,b)=>a.t-b.t||a.n-b.n);}

function stepNote(n,dir){let m=n+dir;while(!inScale(m)&&m>0&&m<127)m+=dir;return m;}
function transposeNotes(ns,d,diatonic){
const out=ns.map(nt=>diatonic?stepNote(nt.n,d):nt.n+d);
if(out.some(n=>n<0||n>127))return false;
ns.forEach((nt,i)=>{nt.n=out[i];});
if(ns.length){model.audition&&model.audition(ns[0].n,ns[0].v);centerIfHidden(ns[0].n);}
return true;
}

function splitNotes(ns){
const g=GRID[E.grid]||0,c=clip(),add=[];let ch=false;
for(const nt of ns){
if(nt.d<1/16-1e-9)continue;
let h=g&&nt.d>g+1e-9?Math.max(g,Math.round(nt.d/2/g)*g):nt.d/2;
if(h>=nt.d-1e-6)h=nt.d/2;
const n2=Object.assign({},nt,{t:+(nt.t+h).toFixed(6),d:+(nt.d-h).toFixed(6)});
if(nt.o!=null)n2.o=+(nt.o+h).toFixed(4);
nt.d=+h.toFixed(6);add.push(n2);ch=true;
}
if(!ch){say('Zu kurz zum Teilen');return false;}
c.notes.push(...add);E.sel=new Set([...ns,...add]);return true;
}

function joinNotes(ns){
if(ns.length<2)return false;
const s=ns.slice().sort((a,b)=>a.t-b.t),first=s[0],end=Math.max(...s.map(n=>n.t+n.d));
const lg=s.reduce((a,b)=>(b.d>a.d+1e-9?b:a),s[0]);
const keep=Object.assign({},first,{d:+Math.min(end-first.t,L()-first.t).toFixed(6),n:lg.n,v:Math.max(...s.map(n=>n.v))});
const c=clip(),drop=new Set(s);c.notes=c.notes.filter(n=>!drop.has(n));c.notes.push(keep);E.sel=new Set([keep]);
return true;
}


function n1Pos(n){const s=scaleOf(),k=s.S.length,o=Math.floor((n-s.root)/12),pc=PC(n-s.root),i=s.S.indexOf(pc);
if(i>=0)return 2*(o*k+i);let j=0;while(j<k-1&&s.S[j+1]<pc)j++;return 2*(o*k+j)+1;}
function n1Note(h){const s=scaleOf(),k=s.S.length,deg=Math.floor(h/2),o=Math.floor(deg/k),i=deg-o*k,b=s.root+12*o+s.S[i];
return h%2===0?b:b+1;}

function mirrorNotes(ns){return dpMirror(dpRangeOf(ns));}
function reverseNotes(ns){return dpReverse(dpRangeOf(ns));}
function quantizeNotes(ns){const g=GRID[E.grid];if(!g)return false;for(const nt of ns){let t=Math.round((nt.o!=null?nt.o:nt.t)/g)*g;if(t>=L()-1e-9)t=((t%L())+L())%L();if(t>=L()-1e-9)t=0;nt.t=+t.toFixed(6);}return true;}
function legato(ns){const s=ns.slice().sort((a,b)=>a.t-b.t);for(let i=0;i<s.length;i++){const nx=s.find(o=>o.t>s[i].t+1e-6);s[i].d=nx?nx.t-s[i].t:Math.max(s[i].d,L()-s[i].t);}return true;}
function duplicate(){
const c=clip();
if(!E.sel.size){
if(c.len*2>64){say('max. 64 Takte');return;}
model.begin();const Lb=L();c.notes=c.notes.concat(c.notes.map(n=>Object.assign({...n,t:n.t+Lb},n.o!=null?{o:+(n.o+Lb).toFixed(4)}:{})));if(c.cv)cvSet(c,cvRepeat(c.cv,Lb,2));c.len*=2;sortNotes();E.loop=null;model.end(true,'Clip verdoppeln');render();say('×2 → '+c.len+' Takte');return;
}
const ns=scope(),t0=Math.min(...ns.map(n=>n.t)),t1=Math.max(...ns.map(n=>n.t+n.d));
const span=Math.max(gridStep(),Math.ceil((t1-t0)/gridStep()-1e-6)*gridStep());
if(t0+span>=L()){say('Kein Platz – Clip erst verlängern');return;}
model.begin();
const copies=ns.map(n=>addNote(n.t+span,n.n,n.d,n.v)).filter(n=>n.t<L());
E.sel=new Set(copies);sortNotes();model.end(true,'Duplizieren');render();
}

function wrapO(o,nl){const w=((o%nl)+nl)%nl;return+(w>=nl-1e-4?0:w).toFixed(4);}
function setLen(bars){
bars=clamp(bars,1,64);const c=clip();if(bars===c.len)return;
model.begin();const nl=bars*clipBarB(c),shorter=bars<c.len;
c.len=bars;if(shorter)trimToLen();
E.sel=new Set([...E.sel].filter(n=>c.notes.includes(n)));
if(E.loop&&E.loop.b>=bars)E.loop=E.loop.a<bars?{a:E.loop.a,b:bars-1}:null;
if(E.step!=null&&E.step>=nl)E.step=0;
model.end(true,'Länge');say(bars+(bars===1?' Takt':' Takte'));render();
}

function cropToLoop(){
const lp=E.loop;if(!lp)return false;
const c=clip(),a=lpA(),b=lpB(),fine=vx2Fine();
const nb=fine?(opts.tk?opts.tk.at(b-a-1e-9)+1:Math.ceil((b-a)/clipBarB(c)-1e-9)):lp.b-lp.a+1,nl=fine?(opts.tk?opts.tk.beat(nb):nb*clipBarB(c)):b-a;
if(a<=1e-9&&b>=L()-1e-9){E.loop=null;render();return false;}
if(typeof G.vox2Crop==='function')G.vox2Crop(a,b);
model.begin();
c.notes=c.notes.filter(n=>n.t>=a-1e-9&&n.t<b-1e-9);
for(const n of c.notes){const t0=n.t;n.t=+(n.t-a).toFixed(6);if(n.o!=null)n.o=wrapO(Math.max(0,n.o-a),nl);n.d=fine?Math.min(n.d,+(b-t0).toFixed(6)):Math.min(n.d,nl);}
if(c.cv)cvSet(c,cvSlice(c.cv,a,b));
c.len=nb;E.loop=null;E.sel=new Set([...E.sel].filter(n=>c.notes.includes(n)));
if(E.step!=null&&E.step>=nl)E.step=0;
sortNotes();model.end(true,'Zuschneiden');V.x0=0;render();say(c.len+(c.len===1?' Takt':' Takte'));
return true;
}
function deleteScope(){
if(!E.sel.size){if(!clip().notes.length)return;E.ask=true;render();return;}
act('Löschen',ns=>{const c=clip();c.notes=c.notes.filter(n=>!ns.includes(n));E.sel.clear();return true;});
}
function fitView(mode){measure();V.ppb=mode==='clip'?V.W*FITK/L():V.W/Math.min(L(),4);if(mode==='clip')V.x0=0;
/* 4.93: Gesang-Editor – „Ganzer Clip“ zeigt alles von Vorlauf- bis Ende-Fähnchen (opts.fitR liefert [von, bis] in Schlägen) */
const fr=mode==='clip'&&opts.fitR?opts.fitR():null;if(fr&&fr[1]>fr[0]+.25&&V.W>0){V.ppb=V.W*FITK/(fr[1]-fr[0]);V.x0=fr[0]-(V.W/V.ppb-(fr[1]-fr[0]))/2;V.pg=0;}
clampView();render();}

function trimToLen(){
const c=clip(),nl=L();let ch=false;
const keep=c.notes.filter(n=>n.t<nl-1e-9);
if(keep.length!==c.notes.length){c.notes=keep;ch=true;}
for(const n of c.notes){
if(n.t+n.d>nl+1e-9){n.d=+(nl-n.t).toFixed(6);ch=true;}
if(n.o!=null){const w=wrapO(n.o,nl);if(w!==n.o){n.o=w;ch=true;}}
}
if(c.cv){const cv=cvCut(c.cv,nl);if(JSON.stringify(cv)!==JSON.stringify(c.cv)){cvSet(c,cv);ch=true;}}
if(ch)E.sel=new Set([...E.sel].filter(n=>c.notes.includes(n)));
if(E.step!=null&&E.step>=nl)E.step=0;
return ch;
}
function act(label,fn,force){const ns=scope();if(!ns.length&&!force)return;model.begin();const ok=fn(ns)!==false;sortNotes();model.end(ok,label);afterExternal();}
function centerIfHidden(n){const r=rowOfNote(n);if(r<V.top||r>V.top+V.H/V.rowH-1)centerOn(n);}
function afterExternal(){const c=clip();if(!c)return;const live=new Set(c.notes);E.sel=new Set([...E.sel].filter(n=>live.has(n)));if(E.loop&&E.loop.b>=c.len)E.loop=null;buildRows(true);render();}


const P=new Map();let gst=null;
const loc=(e,el)=>{const r=el.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
function begin(kind,extra){model.begin();gst=Object.assign(gst||{},{kind,changed:false},extra);}
function mainDown(e){
if(e.pointerType==='mouse'&&e.button!==0)return;
e.preventDefault();try{cM.setPointerCapture(e.pointerId);}catch(_){}
P.set(e.pointerId,loc(e,cM));
reg.begin(e.pointerId,()=>cancelAll());
if(E.ask){E.ask=false;render();}
if(P.size===2){
abort();
const[a,b]=[...P.values()];
gst={kind:'pinch',a0:{...a},b0:{...b},v0:{...V},ids:[...P.keys()]};
hand('zoom');render();return;
}
if(P.size>2||gst)return;
const p=P.get(e.pointerId),h=hitNote(p.x,p.y);
gst={kind:'pending',id:e.pointerId,p0:p,hit:h,beat0:beatAt(p.x),row0:rowAt(p.y),moved:false,changed:false,ms:performance.now()};

if(E.tool==='mpBrush'&&mp2On()){const g0=gst;setTimeout(()=>{if(gst===g0&&gst.kind==='pending'){promote();render();}},MP2.hold+2);}
}
function mainMove(e){
if(!P.has(e.pointerId))return;
const p=loc(e,cM);P.set(e.pointerId,p);
if(!gst)return;
if(gst.kind==='pinch'){pinch();return;}
if(e.pointerId!==gst.id)return;
const dx=p.x-gst.p0.x,dy=p.y-gst.p0.y;
if(gst.kind==='pending'){
if(Math.hypot(dx,dy)<(E.tool==='vel'?VelHear.SLOP:SLOP))return;
promote();
}
drag(p);
}
function promote(){
const h=gst.hit,tool=E.tool;
if(MS&&MS.owns(tool)){if(!MS.promote(gst))gst=null;return;}
if(tool==='vel'){
if(!h){gst=null;return;}
if(!E.sel.has(h.note))E.sel=new Set([h.note]);
const set=velOrder().filter(n=>E.sel.has(n));
begin('vel',{set,v0:set.map(n=>n.v),anchor:h.note,vA0:h.note.v,d:0,y:gst.p0.y,x0:gst.p0.x});vh.reset();return;
}
if(tool==='erase'){begin('erase',{gone:new Set()});drag(gst.p0);return;}
if(tool==='mpBrush'&&mp2On()){begin('mpBrush');mp2Start(gst.ms,gst.p0);mp2To(gst.p0);return;}
if(tool==='mpBrush'){begin('mpBrush');mpStart();mpTo(gst.p0);return;}
if(h&&h.zone==='end'){
const set=tool==='select'&&E.sel.has(h.note)?scope():[h.note];
begin('resize',{set,d0:set.map(n=>n.d),anchor:h.note});return;
}
if(h){
let set=[h.note];
if(tool==='select'){if(!E.sel.has(h.note)){E.sel=new Set([h.note]);}set=scope();}
begin('move',{set,t0:set.map(n=>n.t),n0:set.map(n=>n.n),anchor:h.note,lastN:h.note.n,mmBot:gst.p0.y<MMH+6+24,ax:null,dR:0});return;
}
if(tool==='select'){begin('marquee',{rect:{x:gst.p0.x,y:gst.p0.y,w:0,h:0}});return;}

const t=snapDown(gst.beat0),n=noteOfRow(gst.row0);
if(t>=L()-1e-9){gst=null;return;}
E.sel.clear();
begin('create');gst.created=addNote(t,n,noteLen());gst.changed=true;gst.lastN=n;
model.audition&&model.audition(n,gst.created.v);
}
function drag(p){
if(!gst)return;
const g=GRID[E.grid];
switch(gst.kind){
case'vel':{gst.d=clamp(gst.d+VelHear.step(p.y-gst.y,p.x-gst.x0),-1,1);gst.y=p.y;velSet(gst,p);return;}
case'create':{
const nt=gst.created,end=Math.max(nt.t+(g||1/32),g?Math.ceil(beatAt(p.x)/g-1e-6)*g:beatAt(p.x));
nt.d=clamp(end-nt.t,g||1/32,L());
const n=noteOfRow(rowAt(p.y));if(n!==nt.n){nt.n=n;model.audition&&model.audition(n,nt.v);}
say(nm(nt.n)+' · '+fmtLen(nt.d));break;
}
case'move':{

const R=mmRect(),onMap=mmOn()&&p.x>=R.x&&p.x<=R.x+R.w&&p.y>=R.y&&p.y<=R.y+R.h,ai=gst.set.indexOf(gst.anchor);
let dB,dR;
if(onMap){
const sp=mmSpan(),b=mmBeat(p.x-0,R,sp),tb=g?Math.floor(b/g+1e-6)*g:b;
dB=tb-gst.t0[ai];dR=gst.mDR!=null?gst.mDR:gst.dR;
const vx=b-V.W/V.ppb/2;if(GL.vx==null||Math.abs(vx-GL.vx)>1e-3){GL.vx=vx;GL.vxc=null;if(!gst.handed){gst.handed=true;hand('scroll');}if(!GL.raf)GL.raf=requestAnimationFrame(mmGlide);}
gst.onMap=true;
}else{
if(gst.onMap){gst.onMap=false;GL.vx=null;}
const ddx=p.x-gst.p0.x,ddy=p.y-gst.p0.y;
if(gst.ax==null&&Math.hypot(ddx,ddy)>=AX_ON){gst.ax=Math.abs(ddx)>=2*Math.abs(ddy)?'h':Math.abs(ddy)>=2*Math.abs(ddx)?'v':'free';if(gst.ax!=='free'&&opts.onTick)opts.onTick();}
if(gst.ax==='h'&&Math.abs(ddy)>AX_OFF){gst.ax='free';gst.mFz={y:p.y,s:Math.sign(ddy)};gst.mDR=0;}else if(gst.ax==='v'&&Math.abs(ddx)>AX_OFF)gst.ax='free';
dB=gst.ax==='v'?0:beatAt(p.x)-gst.beat0;dR=gst.ax==='h'?0:Math.round(rowAt(p.y)-gst.row0);gst.dR=dR;

if(gst.mFz&&gst.mFz.s*(p.y-gst.mFz.y)<0)gst.mFz=null;
if(!gst.mFz)gst.mDR=dR;
}
const q=onMap?dB:opts.audio?opts.audio.snap(gst,ai,dB,g):g?Math.round(dB/g)*g:dB;
const minT=Math.min(...gst.t0),maxT=Math.max(...gst.t0);
const dt=opts.audio?clamp(q,-minT-4,L()-maxT):clamp(q,-minT,L()-1e-6-maxT);
gst.set.forEach((nt,i)=>{nt.t=+(gst.t0[i]+dt).toFixed(6);if(dt)delete nt.o;nt.n=clamp(V.rows[clamp(rowOfNote(gst.n0[i])+dR,0,V.rows.length-1)],0,127);});
if(gst.anchor.n!==gst.lastN){gst.lastN=gst.anchor.n;model.audition&&model.audition(gst.anchor.n,gst.anchor.v);}
gst.changed=true;say(nm(gst.anchor.n)+' · '+fmtPos(gst.anchor.t));break;
}
case'resize':{
const dB=(p.x-gst.p0.x)/V.ppb;
gst.set.forEach((nt,i)=>{let d=gst.d0[i]+dB;if(g)d=Math.round((nt.t+d)/g)*g-nt.t;nt.d=clamp(d,g||1/32,L());});
E.noteLen=gst.anchor.d;gst.changed=true;say(fmtLen(gst.anchor.d));break;
}
case'marquee':{
const R={x:Math.min(gst.p0.x,p.x),y:Math.min(gst.p0.y,p.y),w:Math.abs(p.x-gst.p0.x),h:Math.abs(p.y-gst.p0.y)};
gst.rect=R;
E.sel=new Set(clip().notes.filter(nt=>{const q=noteRect(nt);return q.x<R.x+R.w&&q.x+q.w>R.x&&q.y<R.y+R.h&&q.y+q.h>R.y;}));
break;
}
case'ms':MS.drag(gst,p);break;
case'mpBrush':{if(MB&&MB.v2){mp2To(p);gst.changed=!!MB.changed;break;}
mpTo(p);gst.changed=!!(MB&&MB.changed);break;}
case'erase':{
const h=hitNote(p.x,p.y);
if(h&&!gst.gone.has(h.note)){gst.gone.add(h.note);clip().notes=clip().notes.filter(n=>n!==h.note);E.sel.delete(h.note);gst.changed=true;}
break;
}
}
render();
}
function mainUp(e){
if(!P.has(e.pointerId))return;
P.delete(e.pointerId);
reg.end(e.pointerId);
if(!gst)return;
if(gst.kind==='pinch'){if(P.size===0){gst=null;}return;}
if(e.pointerId!==gst.id)return;

if(gst.kind==='pending'){if(performance.now()-gst.ms<500)tap();}else{if(gst.kind==='ms'){MS.up(gst);sortNotes();}if(gst.kind==='create'||gst.kind==='move'||gst.kind==='resize')sortNotes();model.end(gst.changed,gst.kind==='ms'?MS.label(gst):label(gst.kind));if(gst.kind==='vel')velBubbleHome();}
gst=null;MB=null;render();
}
function mainCancel(e){
P.delete(e.pointerId);reg.end(e.pointerId);
abort();
if(P.size===0)gst=null;
render();
}

function cancelAll(){for(const id of P.keys()){try{cM.releasePointerCapture(id);}catch(_){}}P.clear();abort();gst=null;render();}

function abort(){
if(!gst||gst.kind==='pending'||gst.kind==='pinch'){if(gst&&gst.kind==='pending')gst=null;return;}
if(gst.kind==='vel')velBubbleHome();
if(gst.changed){model.revert();afterExternal();}else model.end(false);
if(gst.kind==='mpBrush')MP2F.length=0;
gst=null;MB=null;
}
function tap(){
const h=gst.hit,tool=E.tool;
if(opts.audio&&opts.audio.tap)opts.audio.tap(h&&h.note,gst.beat0);
if(MS&&MS.owns(tool)){MS.tap(gst);return;}
if(tool==='mpBrush'&&mp2On())return;
if(tool==='mpBrush'){model.begin();mpStart();mpTo(gst.p0);const ch=!!MB.changed;MB=null;model.end(ch,'Pinsel');return;}
if(tool==='vel'){if(h){if(!E.sel.has(h.note))E.sel=new Set([h.note]);model.audition&&model.audition(h.note.n,h.note.v);}return;}
if(tool==='select'){if(h){E.sel.has(h.note)?E.sel.delete(h.note):E.sel.add(h.note);model.audition&&model.audition(h.note.n,h.note.v);}else E.sel.clear();return;}

if(h&&tool==='draw'){if(E.sel.size===1&&E.sel.has(h.note))E.sel.clear();else E.sel=new Set([h.note]);model.audition&&model.audition(h.note.n,h.note.v);return;}
model.begin();
if(h){clip().notes=clip().notes.filter(n=>n!==h.note);E.sel.delete(h.note);model.end(true,'Note löschen');return;}
if(tool==='erase'){model.end(false);return;}
const t0=snapDown(gst.beat0);if(t0>=L()-1e-9){model.end(false);return;}
E.sel.clear();
const nt=addNote(t0,noteOfRow(gst.row0),noteLen());sortNotes();
model.audition&&model.audition(nt.n,nt.v);model.end(true,'Note');
}
const label=k=>({create:'Note zeichnen',move:'Verschieben',resize:'Länge',erase:'Radieren',marquee:null,mpBrush:'Pinsel',vel:'Anschlag'})[k];
function pinch(){
const[a,b]=gst.ids.map(id=>P.get(id));if(!a||!b)return;
const v=gst.v0,dx0=Math.abs(gst.a0.x-gst.b0.x),dy0=Math.abs(gst.a0.y-gst.b0.y),dx=Math.abs(a.x-b.x),dy=Math.abs(a.y-b.y);
const c0={x:(gst.a0.x+gst.b0.x)/2,y:(gst.a0.y+gst.b0.y)/2},c1={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
V.ppb=dx0>40?clamp(v.ppb*dx/dx0,10,400):v.ppb;
V.rowH=dy0>40?clamp(v.rowH*dy/dy0,16,48):v.rowH;
const beatC=v.x0+c0.x/v.ppb,rowC=v.top+c0.y/v.rowH;
V.x0=beatC-c1.x/V.ppb;V.top=rowC-c1.y/V.rowH;
clampView();render();
}
cM.addEventListener('pointerdown',mainDown);
cM.addEventListener('pointermove',mainMove);
cM.addEventListener('pointerup',mainUp);
cM.addEventListener('pointercancel',mainCancel);
cM.addEventListener('lostpointercapture',e=>{if(P.has(e.pointerId))mainUp(e);});


function scroller(el,onDrag,onTap){
let s=null;
const fin=()=>{if(s){const id=s.id;s=null;busyN=Math.max(0,busyN-1);reg.end(id);}};
el.addEventListener('pointerdown',e=>{
e.preventDefault();if(s)return;try{el.setPointerCapture(e.pointerId);}catch(_){}
s={id:e.pointerId,p0:loc(e,el),v0:{...V},moved:false};busyN++;
const me=s;reg.begin(e.pointerId,()=>{if(s!==me)return;if(s.end)s.end(true);s=null;busyN=Math.max(0,busyN-1);render();});
});
el.addEventListener('pointermove',e=>{if(!s||s.id!==e.pointerId)return;const p=loc(e,el);if(!s.moved&&Math.hypot(p.x-s.p0.x,p.y-s.p0.y)<SLOP)return;if(!s.moved){s.moved=true;if(s.onStart)s.onStart();}onDrag(s,p);});
const up=e=>{if(!s||s.id!==e.pointerId)return;if(!s.moved&&e.type==='pointerup'&&onTap)onTap(s.p0);if(s.end)s.end(e.type!=='pointerup');fin();};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
el.addEventListener('lostpointercapture',e=>{if(s&&s.id===e.pointerId)up(e);});
}
scroller(cK,(s,p)=>{V.top=s.v0.top-(p.y-s.p0.y)/V.rowH;clampView();render();},p=>{const n=noteOfRow(rowAt(p.y));model.audition&&model.audition(n,.8);});


function lenDrag(s){
const dB=(s.px-s.p0.x)/s.ppb0+(V.x0-s.x00),c=clip();
const bars=clamp(s.len0+Math.round(dB/clipBarB(clip())),1,64);
if(bars!==c.len){c.len=bars;if(E.loop&&E.loop.b>=bars)E.loop=null;say(bars+(bars===1?' Takt':' Takte'));if(opts.onTick)opts.onTick();}
render();
}
function lenEdge(s){

const dir=s.px<EDGE&&s.px<s.p0.x?-1:s.px>V.W-EDGE&&s.px>s.p0.x?1:0;
s.edge=dir;
if(!dir||s.edgeRaf)return;
let last=performance.now();
const step=()=>{
s.edgeRaf=0;
if(!s.edge||s.done||dead)return;
const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
const hi=Math.max(0,16*4+4-V.W/V.ppb),x0=clamp(V.x0+s.edge*EDGE_BPS*dt,-.25,hi);
if(x0!==V.x0){V.x0=x0;lenDrag(s);}
s.edgeRaf=requestAnimationFrame(step);
};
s.edgeRaf=requestAnimationFrame(step);
}
scroller(cR,(s,p)=>{
if(s.rip==null)s.rip=!!(MS&&MS.ripStart(s));if(s.rip){MS.ripDrag(s,p);return;}
if(s.vx2==null)s.vx2=vx2GripAt(s.p0.x,true);if(s.vx2){vx2GripDrag(s,p);return;}
if(s.len==null){
s.len=!opts.audio&&Math.abs(s.p0.x-xOf(L()))<22;
if(s.len){
model.begin();s.len0=clip().len;s.ppb0=V.ppb;s.x00=V.x0;V.freeze=true;
s.end=cancel=>{
s.done=true;s.edge=0;if(s.edgeRaf){cancelAnimationFrame(s.edgeRaf);s.edgeRaf=0;}
V.freeze=false;
if(cancel){model.revert();afterExternal();}
else{const cut=clip().len<s.len0&&trimToLen();model.end(clip().len!==s.len0||cut,'Länge');}
render();
};
}
}
if(s.len){s.px=p.x;lenDrag(s);lenEdge(s);}
else{if(!s.handed){s.handed=true;hand('scroll');}V.x0=s.v0.x0-(p.x-s.p0.x)/V.ppb;clampView();render();}
},p=>rulerTap(p.x));

function rulerTap(px){
const beat=beatAt(px),bar=beat<0?-1:tkAt(beat),n=clip().len,inClip=bar>=0&&bar<n;
const onNum=inClip&&px>=xOf(tkB(bar))-4&&px<=xOf(tkB(bar))+NUMW+2,lp=E.loop;
if(inClip&&lp&&bar>=lp.a&&bar<=lp.b&&(onNum||E.step==null)){E.loop=null;render();return;}
if(onNum){E.loop=lp?{a:Math.min(lp.a,bar),b:Math.max(lp.b,bar)}:{a:bar,b:bar};if(opts.onTick)opts.onTick();render();return;}
if(E.step!=null){E.step=clamp(snapDown(beat),0,L()-stepLen());render();}
}


function lpA(){return E.loop.fa!=null?E.loop.fa:tkB(E.loop.a);}
function lpB(){return E.loop.fb!=null?E.loop.fb:tkB(E.loop.b+1);}
function vx2Fine(){return!!E.loop&&(Math.abs(lpA()-tkB(E.loop.a))>1e-6||Math.abs(lpB()-tkB(E.loop.b+1))>1e-6);}
function vx2Pos(b){const k=tkAt(b+1e-6),w=b-tkB(k),be=Math.floor(w+1e-6),q=(w-be)*4,s=Math.round(q);return tkLab(k)+'.'+(be+1)+(Math.abs(q-s)>.02?'+':s>0&&s<4?'.'+(s+1):'');}
function vx2Txt(){return E.loop?'ab '+vx2Pos(lpA())+' bis '+vx2Pos(lpB()):'';}
function vx2GripAt(px,lenFirst){
if(!E.loop)return false;const da=Math.abs(px-xOf(lpA())),db=Math.abs(px-xOf(lpB())),d=Math.min(da,db);
if(d>22||(lenFirst&&Math.abs(px-xOf(L()))<=d+.5))return false;return da<db?'a':'b';
}
function vx2Set(fa,fb){
if(fa==null){E.loop=null;render();return null;}
const g=1/96,Lb=L();fa=clamp(+fa,0,Lb-g);fb=clamp(fb==null?fa+1:+fb,fa+g,Lb);
const a=tkAt(fa+1e-6);E.loop={a,b:Math.max(a,tkAt(fb-1e-6)),fa,fb};render();return vx2Txt();
}
function vx2GripDrag(s,p){
if(!E.loop)return;const g=gridStep(),q=Math.round(beatAt(p.x)/g)*g,A=lpA(),B=lpB();
if(s.vx2==='a')vx2Set(Math.min(q,B-g),B);else vx2Set(A,Math.max(q,A+g));
if(opts.onTick)opts.onTick();say(vx2Txt());
}
function vx2Grips(x,C){
if(E.loop)for(const bb of[lpA(),lpB()]){
const gx=Math.round(xOf(bb));if(gx<-12||gx>V.W+12)continue;
x.fillStyle=C.amber;x.fillRect(gx-2,0,4,V.RH);
x.beginPath();x.arc(gx,V.RH/2,7,0,7);x.fill();x.lineWidth=2;x.strokeStyle='#111';x.stroke();x.lineWidth=1;
}
vx2Tabs();
const t=E.loop&&vx2Fine()?'Zuschneiden '+vx2Pos(lpA())+'–'+vx2Pos(lpB()):'Zuschneiden';
if(A.loop&&A.loop.textContent!==t)A.loop.textContent=t;
}

function vx2Tab(k){
const t=mk('div','pr-vx2t');t.dataset.k=k;t.hidden=true;main.appendChild(t);
let s=null;
const fin=()=>{if(!s)return;const id=s.id;s=null;busyN=Math.max(0,busyN-1);reg.end(id);render();};
t.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
t.addEventListener('pointerdown',e=>{
e.preventDefault();e.stopPropagation();if(s||!E.loop)return;try{t.setPointerCapture(e.pointerId);}catch(_){}
s={id:e.pointerId,vx2:k,p0:loc(e,cR),moved:false};busyN++;
const me=s;reg.begin(e.pointerId,()=>{if(s===me)fin();});
});
t.addEventListener('pointermove',e=>{if(!s||s.id!==e.pointerId)return;const p=loc(e,cR);if(!s.moved&&Math.abs(p.x-s.p0.x)<SLOP)return;s.moved=true;vx2GripDrag(s,p);});
const up=e=>{if(!s||s.id!==e.pointerId)return;if(!s.moved&&e.type==='pointerup')say(vx2Txt());fin();};
t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up);t.addEventListener('lostpointercapture',up);
return t;
}
function vx2Tabs(){
if(!vx2Tabs.T){if(!E.loop)return;vx2Tabs.T=[vx2Tab('a'),vx2Tab('b')];}
for(const t of vx2Tabs.T){
const gx=E.loop?Math.round(xOf(t.dataset.k==='a'?lpA():lpB())):null,on=gx!=null&&gx>=-12&&gx<=V.W+12;
if(t.hidden===on)t.hidden=!on;if(on)t.style.transform='translateX('+(gx-22)+'px)';
}
}

(function(){
let s=null;
const pick=x=>{const ns=E.sel.size?clip().notes.filter(n=>E.sel.has(n)):clip().notes;let best=null,bd=16;for(const n of ns){const d=Math.abs(xOf(n.t)+2-x);if(d<bd){bd=d;best=n;}}return best;};
const setAt=p=>{const v=clamp(1-p.y/V.VH,.05,1),nt=pick(p.x);if(nt){const pv=nt.v,at=clip().notes.filter(o=>Math.abs(o.t-nt.t)<1e-6&&(!E.sel.size||E.sel.has(o)));at.forEach(o=>{o.v=Math.round(v*100)/100;});s.changed=true;say('Vel '+Math.round(v*127));vh.req(nt,nt.v,pv);render();}};
const fin=()=>{const id=s.id;s=null;busyN=Math.max(0,busyN-1);reg.end(id);};
cV.addEventListener('pointerdown',e=>{
e.preventDefault();if(s)return;try{cV.setPointerCapture(e.pointerId);}catch(_){}
s={id:e.pointerId,changed:false};busyN++;model.begin();vh.reset();setAt(loc(e,cV));
const me=s;reg.begin(e.pointerId,()=>{if(s!==me)return;if(s.changed){model.revert();afterExternal();}else model.end(false);s=null;busyN=Math.max(0,busyN-1);});
});
cV.addEventListener('pointermove',e=>{if(s&&s.id===e.pointerId)setAt(loc(e,cV));});
cV.addEventListener('pointerup',e=>{if(!s||s.id!==e.pointerId)return;model.end(s.changed,'Velocity');fin();});
cV.addEventListener('pointercancel',e=>{if(!s||s.id!==e.pointerId)return;if(s.changed){model.revert();afterExternal();}else model.end(false);fin();});
cV.addEventListener('lostpointercapture',e=>{if(!s||s.id!==e.pointerId)return;model.end(s.changed,'Velocity');fin();});
})();



const stepLog=[];
function stepInput(noteNums,vel){
if(E.step==null||!noteNums.length)return false;
const len=stepLen();model.begin();
const made=noteNums.map(n=>addNote(E.step,n,len*.98,vel));sortNotes();
stepLog.push({at:E.step,notes:made});E.step=(E.step+len)%L();
model.end(true,'Schritt');centerIfHidden(noteNums[0]);render();return true;
}
function stepRest(){if(E.step==null)return;stepLog.push({at:E.step,notes:[]});E.step=(E.step+stepLen())%L();render();}
function stepTie(){const last=stepLog[stepLog.length-1];if(E.step==null||!last)return;model.begin();last.notes.forEach(n=>{n.d=Math.min(L(),n.d+stepLen());});E.step=(E.step+stepLen())%L();model.end(last.notes.length>0,'Bindung');render();}
function stepBack(){
if(E.step==null)return;
const last=stepLog.pop();
if(!last){E.step=Math.max(0,E.step-stepLen());render();return;}
model.begin();clip().notes=clip().notes.filter(n=>!last.notes.includes(n));E.step=last.at;model.end(last.notes.length>0,'Schritt zurück');render();
}
function setStep(on){E.step=on?(E.step==null?0:E.step):null;if(!on)stepLog.length=0;if(opts.onStep)opts.onStep(E.step!=null);render();}


let MB=null;
const mpId=()=>(opts.mp&&opts.mp.id)||'';
const mpKeyOk=k=>!!(k&&SC[k.scale]&&isFinite(k.root));

function mpKey(beat){
const m=MPK.get(mpId());if(m)return m;
return mpAutoKey(beat);
}

function mpAutoKey(beat){
let k=null;try{k=opts.mp&&opts.mp.keyAt?opts.mp.keyAt(beat):null;}catch(e){k=null;}
if(mpKeyOk(k))return{root:PC(k.root),scale:k.scale};
const c=clip().key;return mpKeyOk(c)?{root:PC(c.root),scale:c.scale}:{root:0,scale:'ionian'};
}

const prHear=(n,v)=>{if(model.audition){try{model.audition(n,v);}catch(e){}}};
const mpIn=(n,k)=>SC[k.scale].includes(PC(n-k.root));

function mpSnap(f,k,dir){
const c=Math.round(f);let best=null,bd=Infinity;
for(let m=c-7;m<=c+7;m++){
if(m<LO||m>HI||!mpIn(m,k))continue;
const d=Math.abs(m-f);
if(d<bd-1e-9||(Math.abs(d-bd)<1e-9&&(dir>0?m>best:m<best))){bd=d;best=m;}
}
return best==null?clamp(c,LO,HI):best;
}

function mpPitchAt(y){
const r=clamp(rowAt(y)-.5,0,V.rows.length-1),r0=Math.floor(r),f=r-r0,a=V.rows[r0],b=V.rows[Math.min(V.rows.length-1,r0+1)];
return a+(b-a)*f;
}
function mpStart(){
const ns=clip().notes,o=new Map();
for(const nt of ns)o.set(nt,{n:nt.n,t:nt.t,d:nt.d,o:nt.o,hasO:'o'in nt});
MB={R:MP_R[MPP.w]||1,orig:o,inf:new Map(),last:null,keys:new Map(),changed:false,aud:null,audN:null,audT:0,cur:null};
}
const mpKeyAtC=b=>{const bar=tkAt(b);let k=MB.keys.get(bar);if(!k){k=mpKey(tkB(bar));MB.keys.set(bar,k);}return k;};

function mpSample(beat,pf){
const R=MB.R,g=GRID[E.grid],Lb=L();let top=null,tw=0,tmov=false;
for(const[nt,o]of MB.orig){
const e=o.t+Math.max(o.d,1e-6),d=beat<o.t?o.t-beat:beat>e?beat-e:0;
if(d>=R)continue;
const w=.5*(1+Math.cos(Math.PI*d/R));if(w<=1e-6)continue;

const cur=MB.inf.get(nt);if(cur&&w<cur.w-MP_TOL)continue;
const wk=cur?Math.max(cur.w,w):w;MB.inf.set(nt,{w:wk,p:pf});
const n=mpSnap(o.n+wk*(pf-o.n),mpKeyAtC(o.t),pf-o.n);
let t=o.t;if(g){t=Math.round(o.t/g)*g;if(t>Lb-g+1e-9)t=Math.floor((Lb-1e-6)/g)*g;t=+Math.max(0,t).toFixed(6);}
if(nt.n!==n){nt.n=n;MB.changed=true;}
if(Math.abs(nt.t-t)>1e-9){nt.t=t;MB.changed=true;tmov=true;}
if(Math.abs(t-o.t)>1e-9)delete nt.o;else if(o.hasO)nt.o=o.o;
if(w>tw){tw=w;top=nt;}
}
if(tmov)sortNotes();

if(top&&tw>=.5&&model.audition&&(top!==MB.aud||top.n!==MB.audN)){
const now=performance.now();if(now-MB.audT>40){MB.aud=top;MB.audN=top.n;MB.audT=now;prHear(top.n,.35);}
}
}

function mpTo(p){
if(!MB)return;
const beat=beatAt(p.x),pf=mpPitchAt(p.y),l=MB.last;
if(l){
const st=Math.max(1/64,Math.min(MB.R/4,(GRID[E.grid]||.25)/2)),n=Math.min(256,Math.ceil(Math.abs(beat-l.beat)/st));
for(let i=1;i<n;i++){const f=i/n;mpSample(l.beat+(beat-l.beat)*f,l.pf+(pf-l.pf)*f);}
}
mpSample(beat,pf);MB.last={beat,pf};MB.cur={x:p.x,y:p.y};
say(nm(mpSnap(pf,mpKeyAtC(beat),0))+' · '+MPP.w);
render();
}

function mpDraw(x,C){
mp2Draw(x,C);
if(!MB||!MB.cur||MB.v2)return;
const cx=MB.cur.x,rw=MB.R*V.ppb,gr=x.createLinearGradient(cx-rw,0,cx+rw,0);
gr.addColorStop(0,'rgba(255,178,46,0)');gr.addColorStop(.5,'rgba(255,178,46,.16)');gr.addColorStop(1,'rgba(255,178,46,0)');
x.fillStyle=gr;x.fillRect(cx-rw,0,2*rw,V.H);
x.strokeStyle=C.amber;x.globalAlpha=.8;x.lineWidth=1;x.beginPath();x.moveTo(cx-rw,MB.cur.y+.5);x.lineTo(cx+rw,MB.cur.y+.5);x.stroke();x.globalAlpha=1;
}

const MP2F=[];
let mp2Raf=0;
const mp2On=()=>MPP.w==='schmal';
const mp2G=()=>GRID[E.grid]||.25;
const mp2Col=b=>Math.floor(b/mp2G()+1e-6);
function mp2Start(t0,p0){
mpStart();
Object.assign(MB,{v2:true,cell:null,cellT:t0,t0,tm:0,done:false,lastLock:null,locked:new Map(),dirX:0,bentX:false,dirY:0,pf0:mpPitchAt(p0.y),ext:null,trail:[]});
}
function mp2Cell(p){const col=mp2Col(beatAt(p.x)),b0=col*mp2G();return{col,b0,n:mpSnap(mpPitchAt(p.y),mpKeyAtC(Math.max(0,b0)),0)};}

function mp2Note(col,n){
const had=MB.locked.get(col);if(had)return had;
let best=null,bd=Infinity;
for(const[nt,o]of MB.orig)if(mp2Col(o.t)===col){const d=Math.abs(o.n-n);if(d<bd){bd=d;best=nt;}}
return best;
}
function mp2Arm(){
const me=MB;clearTimeout(me.tm);
me.tm=setTimeout(()=>{if(MB!==me||me.done||!gst||gst.kind!=='mpBrush')return;mp2Lock(me.cell);render();},Math.max(0,MP2.hold-(performance.now()-me.cellT))+1);
}
function mp2To(p){
if(!MB)return;
const now=performance.now(),c=mp2Cell(p),k=MB.cell,pf=mpPitchAt(p.y);
if(!k||k.col!==c.col||k.n!==c.n){
if(k){
if(MB.ext&&MB.ext.col===k.col&&MB.ext.n===k.n)MB.ext.out=now;
MB.trail.push({b0:k.b0,n:k.n,t:now});if(MB.trail.length>8)MB.trail.shift();
if(k.col!==c.col){
const dx=Math.sign(c.col-k.col);
if(MB.dirX&&dx!==MB.dirX){if(!k.done&&now-MB.cellT>=MP2.hold/2)mp2Lock(k);else MB.bentX=true;}
MB.dirX=dx;
}
}
MB.cell=c;MB.cellT=k?now:MB.t0;MB.done=false;mp2Arm();
}

if(!MB.dirY){if(Math.abs(pf-MB.pf0)>=MP2.turn){MB.dirY=Math.sign(pf-MB.pf0);MB.ext={pf,col:c.col,b0:c.b0,n:c.n,in:MB.cellT,out:now};}}
else if((pf-MB.ext.pf)*MB.dirY>0){if(MB.ext.col!==c.col||MB.ext.n!==c.n)MB.ext={pf,col:c.col,b0:c.b0,n:c.n,in:MB.cellT,out:now};else{MB.ext.pf=pf;MB.ext.out=now;}}
else if((MB.ext.pf-pf)*MB.dirY>=MP2.turn){
const X=MB.ext;if(X.out-X.in>=MP2.hold/2&&!(MB.lastLock&&MB.lastLock.col===X.col&&MB.lastLock.n===X.n))mp2Lock(X);
MB.dirY=-MB.dirY;MB.ext={pf,col:c.col,b0:c.b0,n:c.n,in:MB.cellT,out:now};
}
MB.cur={x:p.x,y:p.y};
if(!MB.done&&now-MB.cellT>=MP2.hold)mp2Lock(MB.cell);
say(nm(c.n)+(MB.done?' · gesetzt':''));
mp2Anim();
}

function mp2Lock(c){
if(c===MB.cell)MB.done=true;
c.done=true;
const Lb=L();if(c.b0<0||c.b0>=Lb-1e-9)return;
const now=performance.now(),prev=MB.lastLock,g=mp2G();let ch=false;
const nt=mp2Note(c.col,c.n);
if(nt){if(nt.n!==c.n){nt.n=c.n;ch=true;}MB.locked.set(c.col,nt);MP2F.push({nt,t:now,w:1});}
else MP2F.push({cell:{b0:c.b0,n:c.n},t:now,w:.6});
const gap=prev?Math.abs(c.col-prev.col):0;
if(prev&&gap>=2&&gap<=MP2.runMax&&!MB.bentX){
const lo=Math.min(prev.col,c.col),hi=Math.max(prev.col,c.col),took=new Set();
for(const[m,o]of MB.orig){
const cl=mp2Col(o.t);if(cl<=lo||cl>=hi||MB.locked.has(cl)||took.has(cl))continue;
const f=(cl-prev.col)/(c.col-prev.col),kk=mpKeyAtC(o.t),ha=mpPos(prev.n,kk),hb=mpPos(c.n,kk);
const want=clamp(mpNote(2*Math.round((ha+(hb-ha)*f)/2),kk),LO,HI),q=mp2NoteNear(cl,want);
if(q!==m)continue;
took.add(cl);if(m.n!==want){m.n=want;ch=true;}MP2F.push({nt:m,t:now,w:.45});
}
}
MB.lastLock={col:c.col,n:c.n};MB.bentX=false;
if(ch){MB.changed=true;if(gst)gst.changed=true;}
if(opts.onTick)opts.onTick();
prHear(c.n,.35);
mp2Anim();
}
function mp2NoteNear(col,n){let best=null,bd=Infinity;for(const[nt,o]of MB.orig)if(mp2Col(o.t)===col){const d=Math.abs(o.n-n);if(d<bd){bd=d;best=nt;}}return best;}
function mp2Anim(){
if(mp2Raf)return;
mp2Raf=requestAnimationFrame(function st(){
mp2Raf=0;const now=performance.now();
while(MP2F.length&&now-MP2F[0].t>320)MP2F.shift();
render();
if(MP2F.length||(MB&&MB.v2&&!MB.done))mp2Raf=requestAnimationFrame(st);
});
}

function mp2Draw(x,C){
const now=performance.now(),g=mp2G(),cw=Math.max(4,g*V.ppb-2),cy=n=>yOfRow(rowOfNote(n));
if(MB&&MB.v2&&MB.cell){
for(const q of MB.trail){const a=Math.max(0,1-(now-q.t)/260);if(a<=0)continue;x.globalAlpha=.28*a;x.fillStyle=C.amber;x.beginPath();x.arc(xOf(q.b0)+cw/2+1,cy(q.n)+V.rowH/2,3,0,2*Math.PI);x.fill();}
const c=MB.cell,cx=xOf(c.b0)+1,yy=cy(c.n)+1,hh=V.rowH-2;
const f=MB.done?1:clamp((now-MB.cellT)/MP2.hold,0,1);
x.globalAlpha=MB.done? .5:.35;x.strokeStyle=C.amber;x.lineWidth=1;x.setLineDash(MB.done?[]:[3,3]);x.strokeRect(cx+.5,yy+.5,cw-1,hh-1);x.setLineDash([]);
x.globalAlpha=MB.done? .32:.12+.22*f;x.fillStyle=C.amber;x.fillRect(cx,yy+hh*(1-f),cw,hh*f);
x.globalAlpha=1;
}
for(const q of MP2F){
const a=Math.max(0,1-(now-q.t)/320)*q.w;if(a<=0)continue;
const r=q.nt?noteRect(q.nt):{x:xOf(q.cell.b0),y:cy(q.cell.n),w:cw,h:V.rowH};
x.globalAlpha=.55*a;x.fillStyle=C.amber;x.fillRect(r.x-2,r.y-2,r.w+4,r.h+4);
x.globalAlpha=a;x.strokeStyle=C.amber;x.lineWidth=2;x.strokeRect(r.x-1,r.y-1,r.w+2,r.h+2);x.lineWidth=1;
}
x.globalAlpha=1;
}


function mpRange(){
const c=clip();
if(E.loop){const a=lpA(),b=lpB();return{a,b,ns:c.notes.filter(n=>n.t>=a-1e-9&&n.t<b-1e-9)};}
if(E.sel.size){const ns=scope();return{a:Math.min(...ns.map(n=>n.t)),b:Math.max(...ns.map(n=>n.t+n.d)),ns};}
return{a:0,b:L(),ns:c.notes.slice()};
}
function mpBlock(lab,fn,rangeFn){
if(E.ask)return;
const r=(rangeFn||mpRange)();if(!r.ns.length){say('Keine Noten im Bereich');return;}
model.begin();const ok=fn(r)!==false;sortNotes();model.end(ok,lab);afterExternal();
}

function mpPos(n,k){const S=SC[k.scale],K=S.length,o=Math.floor((n-k.root)/12),pc=PC(n-k.root),i=S.indexOf(pc);
if(i>=0)return 2*(o*K+i);let j=0;while(j<K-1&&S[j+1]<pc)j++;return 2*(o*K+j)+1;}
function mpNote(h,k){const S=SC[k.scale],K=S.length,deg=Math.floor(h/2),o=Math.floor(deg/K),i=deg-o*K,b=k.root+12*o+S[i];
return h%2===0?b:b+1;}

function dpRange(){
if(E.sel.size)return dpRangeOf(scope());
if(E.loop){const a=E.loop.fa!=null?E.loop.fa:E.loop.a*4,b=E.loop.fb!=null?E.loop.fb:(E.loop.b+1)*4;return{a,b,ns:clip().notes.filter(n=>n.t>=a-1e-9&&n.t<b-1e-9)};}
return{a:0,b:L(),ns:clip().notes.slice()};
}
function dpRangeOf(ns){return E.sel.size&&ns.length?{a:Math.min(...ns.map(n=>n.t)),b:Math.max(...ns.map(n=>n.t+n.d)),ns}:{a:0,b:L(),ns};}



function dpMirror(r){
if(!r.ns.length)return false;
const k=mpKey(r.a),H=r.ns.map(nt=>mpPos(nt.n,k)),mid=MPP.axis==='mid';
let S2;
if(mid){const ins=H.filter(h=>h%2===0),ref=ins.length?ins:H;S2=Math.min(...ref)+Math.max(...ref);}
else{const f=r.ns.slice().sort((p,q)=>p.t-q.t||p.n-q.n)[0];S2=2*mpPos(f.n,k);}
const out=H.map(h=>{const m=mpNote(S2-h,k);return mid||mpIn(m,k)?m:mpSnap(m,k,-1);});
if(out.some(n=>n<LO||n>HI)){say('Außerhalb des Tonumfangs');return false;}
if(out.every((n,i)=>n===r.ns[i].n)){say('Spiegeln: nichts zu ändern');return false;}
r.ns.forEach((nt,i)=>{nt.n=out[i];});centerIfHidden(r.ns[0].n);say('Gespiegelt');return true;
}
const mpInvert=dpMirror;
const mpShift=(nt,t)=>{t=+clamp(t,0,L()-1e-6).toFixed(6);if(nt.o!=null)nt.o=+(nt.o+t-nt.t).toFixed(4);nt.t=t;};


function dpReverse(r){
if(!r.ns.length)return false;
const out=r.ns.map(nt=>Math.max(r.a,+(r.a+r.b-nt.t-Math.min(nt.d,r.b-nt.t)).toFixed(6)));
if(out.every((t,i)=>Math.abs(t-r.ns[i].t)<1e-6)){say('Umdrehen: nichts zu ändern');return false;}
r.ns.forEach((nt,i)=>mpShift(nt,out[i]));say('Umgedreht');return true;
}
const mpCrab=dpReverse;
function mpSwap(r){
const h=(r.b-r.a)/2,m=r.a+h;if(h<=1e-9)return false;
const out=r.ns.map(nt=>(nt.t<m-1e-9?nt.t+h:nt.t-h));
r.ns.forEach((nt,i)=>mpShift(nt,out[i]));say('Getauscht');return true;
}


let mpHW=-1;const mpHS=new Map();
function mpHostFix(){
const host=opts.toolbarHost;if(!host||!bar.parentNode)return;
const w=host.clientWidth;if(w===mpHW||!w)return;mpHW=w;
const grp=[MPS.sep,tb.mpBrush,tb.mpListen].filter(Boolean);
for(const[e]of mpHS)e.style.minWidth='';mpHS.clear();
grp.forEach(e=>{e.style.display='none';});
const sib=[...host.children].filter(e=>e!==bar&&e.offsetWidth),ws=sib.map(e=>e.getBoundingClientRect().width);
grp.forEach(e=>{e.style.display='';});
sib.forEach((e,i)=>{mpHS.set(e,1);e.style.minWidth=Math.floor(ws[i])+'px';});
}
function mpPanel(k){MPS.panel=k;if(k==='listen')mpChips();render();}
function mpChips(){
const Lh=opts.mp&&opts.mp.listen;if(!Lh)return;
const st=Lh.state();MPB.lChips.innerHTML='';
for(const x of st.tracks){
const b=mk('button','mpb '+(x.self?'mpfix':x.on?'on':'mpoff'),x.tag);b.type='button';
const tl=x.name+(x.self?' (wird bearbeitet, spielt immer)':x.on?' spielt mit':' spielt nicht mit');b.title=tl;b.setAttribute('aria-label',tl);b.dataset.mpT=x.i;
bindTap(b,()=>{if(x.self)return;Lh.toggle(x.i);mpChips();render();});
MPB.lChips.appendChild(b);
}
}
function mpRender(){
const pn=MPS.panel,br=E.tool==='mpBrush';
tb.mpBrush.classList.toggle('on',br);
if(tb.mpListen){tb.mpListen.classList.toggle('on',pn==='listen');tb.mpListen.classList.toggle('mplit',!!opts.mp.listen.active());}
for(const k in MPB.w)MPB.w[k].classList.toggle('on',MPP.w===k);
const man=MPK.get(mpId()),kk=mpKey(0);
MPB.key.textContent='Tonart: '+(man?NAMES[kk.root]+' '+MP_MODES.find(m=>m[0]===kk.scale)[1]:'Auto');
MPB.kAuto.classList.toggle('on',!man);
MPB.kRoot.forEach((b,r)=>b.classList.toggle('on',!!man&&kk.root===r));
MPB.kMode.forEach((b,i)=>b.classList.toggle('on',!!man&&kk.scale===MP_MODES[i][0]));
A.mpAxis.textContent=MPP.axis==='first'?'Achse: 1. Note':'Achse: Mitte';
for(const x of MPB.opts)x.hidden=!br||E.ask||!!pn;
MPB.hold.textContent=MP2.hold+' ms';if(MPP.w!=='schmal')MPB.hold.hidden=true;
for(const x of MPB.panelEls)x.hidden=true;
if(pn){
for(const x of acts.children)if(!MPB.panelEls.has(x))x.hidden=true;
for(const x of MPB.panel[pn])x.hidden=false;
}
}



function setTool(t){if(t==='mpBrush'&&MS&&MS.api.state.on)MS.api.setOn(false);
E.tool=t;if(t!=='select'&&t!=='vel'&&E.sel.size>1)E.sel.clear();if(t==='erase')E.sel.clear();render();}
function setGrid(g){if(g in GRID){E.grid=g;E.noteLen=null;render();if(opts.onPrefs)opts.onPrefs({grid:E.grid,fold:E.fold});}}
const fmtLen=d=>{const map={4:'1/1',2:'1/2',1:'1/4',.5:'1/8',.25:'1/16',.125:'1/32'};const k=Object.keys(map).find(x=>Math.abs(+x-d)<1e-6);return k?map[k]:(d*4).toFixed(2).replace(/\.?0+$/,'')+'/16';};
const fmtPos=t=>{const k=tkAt(t),w=t-tkB(k);return tkLab(k)+'.'+(Math.floor(w+1e-9)+1)+'.'+(Math.floor((t%1)/.25+1e-6)+1);};


let rdSig='';
function playhead(beat,pre){
if(typeof pl1Ll==='function'&&!pl1Ll())beat=-1;
/* pre (4.93, Gesang-Editor): die Marke darf auch vor der 1 stehen – im Vorlauf */
if(beat==null||!(beat>=0||(pre&&beat>-1e6))||dead){if(ph.style.opacity!=='0')ph.style.opacity='0';if(rdSig!==''){rdSig='';rd.className='pr-rd';rd.textContent='';}return;}
const x=xOf(beat);ph.style.opacity=x<0||x>V.W?'0':'1';ph.style.transform='translateX('+x.toFixed(1)+'px)';
if(beat<0){if(rdSig!=='-'){rdSig='-';rd.className='pr-rd';rd.textContent='';}return;}
const bar=tkAt(beat),cx=xOf(tkB(bar))+NUMW-8,inV=x>=0&&x<=V.W;
let sig,cls,txt='',lx=0;
if(cx>=0&&cx<=V.W-6){cls=inV?'pr-rd on':'pr-rd on bl';lx=cx;sig=cls+Math.round(cx);}
else{const left=cx<0;cls='pr-rd edge '+(inV?'':'bl ')+(left?'l':'r');txt=left?'◂ '+(bar+1):(bar+1)+' ▸';sig=cls+txt;}
if(sig===rdSig)return;rdSig=sig;
rd.className=cls;rd.textContent=txt;rd.style.transform=cls.includes('edge')?'':'translateX('+lx.toFixed(1)+'px)';
}

function showPage(x0){if(V.freeze||dead)return false;V.pg=Math.max(0,x0);V.x0=x0;clampView();render();return true;}
function layoutOpen(){
buildRows(false);
const ns=clip().notes;
centerOn(ns.length?Math.round(ns.reduce((a,n)=>a+n.n,0)/ns.length):(opts.center||60));
V.ppb=V.W/Math.min(L(),4);V.x0=0;clampView();
}
function open(){
measure();buildRows(false);
if(!V.W||!V.H){pendingOpen=true;render();return;}
layoutOpen();render();
}
const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(()=>render()):null;if(ro)ro.observe(main);
if(!document.getElementById('pr-css')){const st=document.createElement('style');st.id='pr-css';st.textContent=CSS;document.head.appendChild(st);}
const api={open,render,playhead,setTool,setGrid,stepInput,stepRest,stepTie,stepBack,refresh:afterExternal,setStep,
fitView,setLen,cropToLoop,cancel:cancelAll,showPage,
ms:MS?MS.api:null,

fol:()=>({x0:V.x0,ppb:V.ppb,W:V.W,L:clip()?L():0,busy:P.size>0||!!gst||busyN>0||!!V.freeze,sel:E.sel.size>0||!!E.loop,tool:E.tool!=='draw'||E.step!=null}),
setLoop:(a,b)=>{const n=clip().len;if(a==null)E.loop=null;else{a=clamp(a|0,0,n-1);b=clamp(b==null?a:b|0,0,n-1);E.loop={a:Math.min(a,b),b:Math.max(a,b)};}render();},
select:ns=>{E.sel=new Set((ns||[]).filter(n=>clip().notes.includes(n)));render();},
selectIdx:ix=>{const ns=clip().notes;E.sel=new Set((ix||[]).map(i=>ns[i]).filter(Boolean));render();return E.sel.size;},
setFold:on=>{E.fold=!!on;buildRows(true);render();},
centerOn:n=>{measure();centerOn(n);clampView();render();},
get state(){return{tool:E.tool,grid:E.grid,fold:E.fold,sel:E.sel.size,step:E.step,loop:E.loop?{a:E.loop.a,b:E.loop.b}:null,ask:E.ask,pointers:P.size,gesture:gst&&gst.kind,view:{...V,rows:V.rows.length}};},
get selection(){return[...E.sel];},
destroy(){dead=true;if(MS)MS.destroy();if(GL.raf){cancelAnimationFrame(GL.raf);GL.raf=0;}if(ro)ro.disconnect();cancelAnimationFrame(raf);raf=0;for(const id of P.keys())reg.end(id);P.clear();gst=null;root.innerHTML='';root.classList.remove('pr');if(bar.parentNode)bar.parentNode.removeChild(bar);},
el:{main:cM,keys:cK,ruler:cR,vel:cV,bar,acts},
_xy(beat,note){const r=cM.getBoundingClientRect();return{x:r.left+xOf(beat),y:r.top+yOfRow(rowOfNote(note))+V.rowH/2};},
_vel(beat,v){const r=cV.getBoundingClientRect();return{x:r.left+xOf(beat)+2,y:r.top+(1-v)*V.VH};},
_ruler(beat){const r=cR.getBoundingClientRect();return{x:r.left+xOf(beat),y:r.top+V.RH/2};},
_barNum(bar){const r=cR.getBoundingClientRect();return{x:r.left+xOf(tkB(bar))+NUMW/2,y:r.top+V.RH/2};},
_mm(){const r=cM.getBoundingClientRect(),R=mmRect(),sp=mmSpan();return{on:mmOn(),x:r.left+R.x,y:r.top+R.y,w:R.w,h:R.h,Lb:sp.Lb,ax:gst&&gst.ax,onMap:!!(gst&&gst.onMap)};},
_key(note){const r=cK.getBoundingClientRect();return{x:r.left+V.KW/2,y:r.top+yOfRow(rowOfNote(note))+V.rowH/2};},
velNav,_vel2(i){const nt=clip().notes[i];return nt&&VI.has(nt)?Object.assign({},VI.get(nt)):null;},_velHear:()=>({n:vh.n}),
_keyRow(note){const r=rowOfNote(note);return{y:yOfRow(r),h:V.rowH-1,w:V.KW-1,vis:r>=V.top-1&&r<=V.top+V.H/V.rowH};}};
api.vx2={info:()=>(E.loop?{a:E.loop.a,b:E.loop.b,fa:lpA(),fb:lpB(),fine:vx2Fine(),txt:vx2Txt(),grips:[lpA(),lpB()].map(xOf)}:null),set:(fa,fb)=>vx2Set(fa,fb)};

api.mp={get state(){return{tool:E.tool,w:MPP.w,R:MP_R[MPP.w],axis:MPP.axis,panel:MPS.panel,key:mpKey(0),manual:!!MPK.get(mpId()),painting:!!MB,hold:MP2.hold,fine:mp2On()};},
setHold:ms=>{MP2.hold=clamp(Math.round(+ms)||90,60,150);render();},
keyAt:b=>mpKey(b),panel:k=>mpPanel(k||null),setWidth:w=>{if(MP_R[w]){MPP.w=w;render();}},setAxis:a=>{MPP.axis=a==='mid'?'mid':'first';render();},

spiegeln:()=>A.mirror.click(),umdrehen:()=>A.reverse.click(),tauschen:()=>A.mpSwap.click(),
get invert(){return this.spiegeln;},get crab(){return this.umdrehen;},get swap(){return this.tauschen;},
setKey:k=>{if(k==null)MPK.delete(mpId());else if(mpKeyOk(k))MPK.set(mpId(),{root:PC(k.root),scale:k.scale});render();}};
open();
return api;
}
G.PianoRoll={create,GRID,CSS};
})(typeof window!=='undefined'?window:globalThis);
