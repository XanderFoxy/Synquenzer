MKOWN.onChange=list=>{
const C=AU.ctx?wvCtx(AU.ctx):null;
for(const n of list){WV.built.delete(n);WV.part.delete(n);WV.wait.delete(n);if(C)C.sent.delete(n);const q=WV.q.indexOf(n);if(q>=0)WV.q.splice(q,1);}
for(let i=0;i<AU.synth.length;i++){const E=AU.synth[i],s_=sndOf(i);if(E&&!E.dead&&E.node&&s_&&s_.engine==='mk')try{mkwFeed(E,s_);}catch(e){logErr(e);}}
renderSoon();
};
const wvTxt=()=>{const n=MKOWN.n();return n?n+' eigene Wellen (Aufnahme), '+(64-n)+' nachgezeichnet':'64 nachgezeichnete Wellen (≈ = Nr. 60, nur grob)';};
KN.arpLen=K('LÄNGE','arp.last',{stp:1,f:v=>{const n=clamp(Math.round(v),1,8);return[String(n),n+(n===1?' Schritt':' Schritte')+' · danach beginnt das Muster neu'];}});
VIEWS.arpst='SCHRITTE ▸';
for(const L of[PS,PV]){const p=L.find(x=>x[1]==='ARPEGGIO');if(p&&!p[3].includes('arpLen'))p[3].push('arpLen','@arpst');}
function buildArpSt(box,w,h,land){
const one=w>=600,cols=one?8:4,rows=one?1:2,gap=4,top=94;
const kw=clamp(Math.floor((Math.min(w,one?760:420)-(cols-1)*gap)/cols),44,90),kh=clamp(Math.floor((h-top-(rows-1)*gap)/rows),44,one?96:76);
const W_=cols*kw+(cols-1)*gap,H=top+rows*kh+(rows-1)*gap;
const body=el('div','mkbody mkown mkarps');body.style.width=W_+'px';body.style.height=H+'px';
const wrap=el('div','mkwrap');wrap.style.width=W_+'px';wrap.style.height=H+'px';wrap.appendChild(body);box.appendChild(wrap);
const ui={body,wrap,own:true,arpst:true,keys:[],E:{}};
const place=(node,x,y,ww,hh)=>{Object.assign(node.style,{left:x+'px',top:y+'px',width:ww+'px',height:hh+'px'});body.appendChild(node);ui.E[node.dataset.k]=[x,y,ww,hh];return node;};
const key=(k,lab,x,y,ww,hh,led)=>{const b=place(mkEl(k,'mkb '+(k==='back'?'mback':'msqk'),(led?'<i class="mled"></i>':'')+'<span class="mkey">'+lab+'</span>'),x,y,ww,hh);b.setAttribute('role','button');b.tabIndex=0;guardTouch(b);return b;};
ui.back=key('back',P.tab==='orig'?'◂ ZURÜCK':'◂ GERÄT',0,0,96,44);
ui.ttl=place(mkEl('ttl','mprog','<span class="mpb"></span><span class="mpn"></span>'),100,0,W_-100,44);
ui.dn=key('ldn','LÄNGE −',0,46,84,44);ui.up=key('lup','LÄNGE +',W_-84,46,84,44);
ui.val=place(mkEl('lval','mprog','<span class="mpb"></span><span class="mpn"></span>'),88,46,W_-176,44);
for(let k=0;k<8;k++){const b=key('a'+(k+1),String(k+1),(k%cols)*(kw+gap),top+Math.floor(k/cols)*(kh+gap),kw,kh,true);ui.keys.push(b);onTap(b,()=>arpStep(k+1));}
P.xv=ui;onTap(ui.back,viewClose);onTap(ui.dn,()=>arpLenStep(-1));onTap(ui.up,()=>arpLenStep(1));
arpStPaint();hint('arpst','ARP · SCHRITTE','Tipp auf 1–8 = Schritt an/aus (blinkt = Pause, dunkel = hinter LÄNGE) · ◂ GERÄT = zurück');
}
function arpStep(n){
const i=P.i,a=mk().arp,bit=1<<(n-1),on=!!(a.steps&bit);
if(n>a.last){lcdShow('ARP · SCHRITT '+n,'liegt hinter LÄNGE '+a.last+' · LÄNGE + erhöhen');return;}
soundEdit(i,MK_LABEL+' ARP Schritt '+n,()=>mkSetP(i,'arp.steps',on?a.steps&~bit:a.steps|bit,false));haptic('tick');
lcdShow('ARP · SCHRITT '+n,on?'Pause (LED blinkt)':'spielt (LED an)');renderSoon();
}
function arpLenStep(dl){const i=P.i,a=mk().arp,v=clamp(a.last+dl,1,8);if(v===a.last)return;soundEdit(i,MK_LABEL+' ARP LÄNGE',()=>mkSetP(i,'arp.last',v,false));haptic('tick');P.lastKnob=KN.arpLen;lcdOf(KN.arpLen);renderSoon();}
function arpLedSt(k,a){if(k>a.last)return'dk';return((a.steps>>(k-1))&1?'on':'p1')+(P.arun===k?' run':'');}
function arpStPaint(){
const U=P.xv;if(!U||!U.arpst||!U.body.isConnected)return;const a=mk().arp;
U.keys.forEach((b,j)=>{const st=arpLedSt(j+1,a);if(b._s!==st){b._s=st;b.className='mkx mkb msqk'+(st?' '+st:'');b.setAttribute('aria-label','Schritt '+(j+1)+(st==='dk'?' hinter LÄNGE':/^on/.test(st)?' spielt':' Pause'));}});
const t=(n,c,s)=>{const e=n.querySelector(c);if(e.textContent!==s)e.textContent=s;};
t(U.ttl,'.mpb','ARP · SCHRITTE'+(a.on?'':' · ARP AUS'));t(U.ttl,'.mpn',a.on?'Tipp = Schritt an/aus':'erst die ARP-Taste einschalten');
t(U.val,'.mpb','LÄNGE');t(U.val,'.mpn',a.last+(a.last===1?' Schritt':' Schritte'));
}
function arpRun(tA){
const want=(P.xv&&P.xv.arpst)||(OG.ui&&typeof oStepMode==='function'&&oStepMode());
if(!want){P.arun=0;return;}
const now=performance.now();if(now-(P.arunT||0)<33)return;P.arunT=now;
let k=0;try{if(mk().arp.on&&typeof ARPC!=='undefined'){const c=ARPC.cur(P.i,tA);if(c&&c.s>=0)k=c.s+1;}}catch(e){}
if(k!==P.arun){P.arun=k;if(P.xv&&P.xv.arpst)arpStPaint();if(OG.ui)oPaint();}
}
function timLed(k){
if(voc())return'';const d=dualOn();
if(d&&OG.solo)return OG.solo===k+1?'on bl':'';
if(d&&OG.sync)return'on';
return ti()===k?'on':'';
}
function timSolo(){
if(voc())return;P.timL=performance.now();
if(!dualOn()){lcdShow('TIMBRE SOLO','Solo gibt es bei DUAL oder SPLIT (01 COMMON → MODUS)');return;}
const t=P.tim===2&&!OG.sync?2:1;oSoloSet(OG.solo===t?0:t);
}
function timLong(b){
let tm=0;const off=()=>{clearTimeout(tm);tm=0;};
b.addEventListener('pointerdown',ev=>{if(ev.button>0)return;off();tm=setTimeout(()=>{tm=0;timSolo();},600);});
for(const e of['pointerup','pointercancel','pointerleave'])b.addEventListener(e,off);
}
function timPress(){
if(voc())return;if(performance.now()-(P.timL||0)<900)return;
if(OG.solo){oSoloSet(0);return;}
if(!dualOn()){P.tim=1;OG.sync=false;lcdShow('TIMBRE SELECT','T2 gibt es bei DUAL oder SPLIT (01 COMMON → MODUS)');return;}
if(!OG.sync&&P.tim===1)P.tim=2;else if(!OG.sync){P.tim=1;OG.sync=true;}else{OG.sync=false;P.tim=1;}
P.lastKnob=null;haptic('tick');
lcdShow('TIMBRE SELECT',OG.sync?'beide: jede Geste ändert T1 und T2 um denselben Wert (Anzeige zeigt T1) · lange halten = Solo':'die Regler bearbeiten Timbre '+P.tim+' · lange halten = Solo');
}
function setv(d,v,live){
if(!(OG.sync&&P.tab!=='orig'&&dualOn()&&d&&typeof d.p==='string'&&d.p.startsWith('t.0.')&&d.sst==null&&P.tim===1)){setv0(d,v,live);return;}
const a=get(d);setv0(d,v,live);const b=get(d);
P.tim=2;try{if(d.L||d.wv)setv0(d,b,live);else{const r=range(d);let x=clamp(get(d)+(b-a),r[0],r[1]);if(!live)x=Math.round(x);setv0(d,x,live);}}finally{P.tim=1;}
}
