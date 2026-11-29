
const ARP1UI=(function(){
'use strict';
const O={t:-1,p:null,raf:0,col:-1,done:null};
const P=d=>`<svg viewBox="0 0 28 18" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICO={
auf:P('M2 16l6-4 6-4 6-4 6-3'),ab:P('M2 2l6 4 6 4 6 4 6 3'),aufab:P('M2 16l6-6 6-7 6 7 6 6'),
zufall:P('M2 10l5-7 5 12 5-9 5 6 4-8'),gespielt:P('M2 9l6-6 6 12 6-8 6 4'),treppe:P('M2 16l5-5 4 3 5-6 4 3 6-8'),
oktave:P('M2 15h5V4h5v11h5V4h5v11h4'),akkord:'<svg viewBox="0 0 28 18" aria-hidden="true"><g fill="currentColor"><rect x="3" y="2" width="5" height="3" rx="1"/><rect x="3" y="8" width="5" height="3" rx="1"/><rect x="3" y="14" width="5" height="3" rx="1"/><rect x="12" y="2" width="5" height="3" rx="1"/><rect x="12" y="8" width="5" height="3" rx="1"/><rect x="12" y="14" width="5" height="3" rx="1"/><rect x="21" y="2" width="5" height="3" rx="1"/><rect x="21" y="8" width="5" height="3" rx="1"/><rect x="21" y="14" width="5" height="3" rx="1"/></g></svg>'};
const QUICK=[
['okt','Oktav-Bass','Oktave · 1/16 · Da dub',{m:'oktave',r:16,tri:0,o:1,g:80,ks:1,la:0,rep:1,fig:1}],
['trp','Treppe 1/16','Treppe · 2 Okt.',{m:'treppe',r:16,tri:0,o:2,g:70,ks:1,rep:1}],
['puls','Akkord-Puls','Akkord · 1/8 · kurz',{m:'akkord',r:8,tri:0,o:1,g:45,ks:1,rep:1}]];
let css=false;
function addCss(){
if(css)return;css=true;
const st=document.createElement('style');st.id='arp1UiCss';
st.textContent=`
.pop.a1pop{width:min(440px,calc(100vw - 16px));box-sizing:border-box;padding:10px 12px 12px}.pop.a1pop .a1r{display:flex;align-items:center;gap:6px;margin:0 0 7px;min-width:0}.pop.a1pop .a1r > .lb{flex:0 0 58px;font:600 10px/1.15 var(--font-ui);color:var(--text-dim);text-transform:uppercase;letter-spacing:.06em}.pop.a1pop .a1r > .seg{flex:1 1 auto;display:flex;min-width:0}.pop.a1pop .a1r .seg button{flex:1 1 0;min-width:0;min-height:44px;height:44px;padding:0 2px;font-size:12px;line-height:1.1}.pop.a1pop .a1pat{flex:1 1 auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;min-width:0}.pop.a1pop .a1pat button{min-height:48px;padding:3px 0 2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10px;line-height:1.05;min-width:0}.pop.a1pop .a1pat button svg{width:28px;height:18px;display:block}.pop.a1pop .a1pat button.on,.pop.a1pop .a1tg.on,.pop.a1pop .a1pre button.on{border-color:var(--amber);color:var(--amber)}.pop.a1pop .a1tg{min-height:44px;padding:0 10px;font-size:12px;flex:0 0 auto}.pop.a1pop .a1st{display:flex;align-items:center;gap:4px;flex:1 1 auto;min-width:0}.pop.a1pop .a1st button{min-width:44px;min-height:44px;padding:0;font-size:16px}.pop.a1pop .a1st b{flex:1 1 0;text-align:center;font-size:12px;min-width:0;white-space:nowrap}.pop.a1pop .a1st small{flex:0 0 64px;font-size:10px;color:var(--text-dim);min-width:0;line-height:1.15}.pop.a1pop .a1tgs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:0 0 8px}.pop.a1pop .a1tgs button{min-height:44px;padding:2px 4px;font-size:11px;line-height:1.15;min-width:0;flex-direction:column;justify-content:center;gap:1px}.pop.a1pop .a1pre{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin:0 0 8px}.pop.a1pop .a1pre button{min-height:44px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;text-align:left;padding:4px 7px;line-height:1.15;min-width:0}.pop.a1pop .a1pre button b{display:block;font-size:12px}.pop.a1pop .a1pre button small{display:block;font-size:10px;color:var(--text-dim)}.pop.a1pop .a1sumt{font-size:11px;color:var(--text-dim);margin:0 0 6px;min-height:14px}.pop.a1pop .a1dia{display:block;width:100%;height:64px;margin:0 0 8px;background:rgba(0,0,0,.25);border-radius:6px}.pop.a1pop .a1dia .cur rect{fill:rgba(255,190,60,.22)}.pop.a1pop .a1foot{display:flex;gap:6px}.pop.a1pop .a1foot button{min-height:44px;padding:0 10px;flex:1 1 0;min-width:0;font-size:12px}.pop.a1pop .a1hint{font-size:10px;color:var(--text-dim);margin:6px 0 0;line-height:1.25}.pop.a1pop .a1off{opacity:.55}.pop.a1pop .a1hint.a1done{font-size:11px;color:var(--text)}.pop.a1pop .a1donew{display:flex;align-items:center;gap:8px;margin:6px 0 0}.pop.a1pop .a1donew > .a1hint{flex:1 1 auto;min-width:0;margin:0}.pop.a1pop .a1donew > .a1un{flex:0 0 auto;min-height:44px;min-width:44px;padding:0 12px;font-size:12px}
`;
document.head.appendChild(st);
}
const cur=()=>{const tr=S.tracks[O.t];return tr&&tr.arp?tr.arp:null;};
const chordFor=a=>(a.m==='oktave'?[48]:a.m==='gespielt'?[48,55,52]:[48,52,55]);
const bakeScene=t=>(R.playing&&R.slot[t]>=0?R.slot[t]:R.selS);
function dia(a){
const W=320,H=64,n=8,pv=arp1Preview(a,chordFor(a),n),ps=pv.map(x=>x.p),lo=Math.min(...ps,48),hi=Math.max(...ps,lo+12),cw=(W-16)/n;
let g='';
for(let q=0;q<n;q++){
const x0=8+q*cw;
g+=`<g class="a1c" data-c="${q}"><rect x="${x0.toFixed(1)}" y="3" width="${(cw-2).toFixed(1)}" height="${H-6}" rx="3" fill="transparent"/>`;
for(const v of pv.filter(x=>x.c===q)){const y=H-9-(v.p-lo)/Math.max(1,hi-lo)*(H-18);g+=`<rect x="${(x0+4).toFixed(1)}" y="${(y-3).toFixed(1)}" width="${(cw-10).toFixed(1)}" height="6" rx="2" fill="${v.o?'#8fd3c7':'#ffe14d'}"/>`;}
g+='</g>';
}
return`<svg class="a1dia" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Die nächsten 8 Schritte">${g}</svg>`;
}
function paint(){
const p=O.p;if(!p)return;
const t=O.t,tr=S.tracks[t];if(!tr)return;
const a=cur(),on=!!(a&&a.on),c=a||ARP1_DEF;
const seg=(list,curV,attr)=>'<div class="seg">'+list.map(([k,l,ti])=>`<button class="${String(k)===String(curV)?'on':''}" data-${attr}="${k}" aria-pressed="${String(k)===String(curV)}"${ti?` aria-label="${esc(ti)}"`:''}>${l}</button>`).join('')+'</div>';
const tg=(attr,l,v)=>`<button class="rb a1tg${v?' on':''}" data-${attr}="1" aria-pressed="${!!v}">${l}</button>`;
const s=bakeScene(t),why=arp1BakeWhy(t,s);
let h=`<h4>Arp · ${esc(tr.name)}</h4>`;
h+=`<div class="a1r"><span class="lb">Arp</span>${seg([[1,'An'],[0,'Aus']],on?1:0,'on')}</div>`;
h+=`<div class="a1sumt">${esc(on?arp1Sum(a)+(a.sw?' · Swing '+(a.sw>0?'+':'')+a.sw+' %':''):'Gehaltene Töne laufen nacheinander im Takt – Tasten, Clips, Song.')}</div>`;
h+=`<div class="${on?'':'a1off'}">`+dia(c)+'</div>';
h+='<div class="a1pre">'+QUICK.map(([id,l,sub,q])=>{const x=on&&Object.keys(q).every(k=>a[k]===q[k]);return`<button class="rb${x?' on':''}" data-q="${id}"><b>${esc(l)}</b><small>${esc(sub)}</small></button>`;}).join('')+'</div>';
const body=[];
body.push('<div class="a1r"><span class="lb">Muster</span><div class="a1pat">'+ARP1_M.map(([k,l])=>`<button class="rb${c.m===k?' on':''}" data-m="${k}" aria-pressed="${c.m===k}" aria-label="${esc(l)}">${ICO[k]}<span>${esc(l)}</span></button>`).join('')+'</div></div>');
body.push(`<div class="a1r"><span class="lb">Rate</span>${seg([[4,'1/4'],[8,'1/8'],[16,'1/16'],[32,'1/32']],c.r,'r')}${tg('tri','Triole',c.tri)}</div>`);
body.push(`<div class="a1r"><span class="lb">Oktaven</span>${seg([[1,'1'],[2,'2'],[3,'3'],[4,'4']],c.o,'o')}</div>`);
body.push(`<div class="a1r"><span class="lb">Wieder&shy;holen</span>${seg([[1,'1×','jeder Schritt einmal'],[2,'2×','jeder Schritt zweimal'],[3,'3×','jeder Schritt dreimal'],[4,'4×','jeder Schritt viermal']],c.rep,'rep')}</div>`);
body.push(`<div class="a1r"><span class="lb">Gate</span><div class="a1st"><button class="rb" data-g="-" aria-label="Gate kürzer">‹</button><b>${c.g} %</b><button class="rb" data-g="+" aria-label="Gate länger">›</button><small>${c.g>100?'Legato':c.g>=100?'gebunden':c.g<=30?'kurz':''}</small></div></div>`);
body.push(`<div class="a1r"><span class="lb">Swing</span><div class="a1st"><button class="rb" data-sw="-" aria-label="Swing weniger">‹</button><b>${c.sw?(c.sw>0?'+':'')+c.sw+' %':'Song'}</b><button class="rb" data-sw="+" aria-label="Swing mehr">›</button><small>${c.sw?'eigener':'0 = Song-Swing'}</small></div></div>`);
body.push('<div class="a1tgs">'+`<button class="rb${c.ks?' on':''}" data-ks="1" aria-pressed="${!!c.ks}">Key Sync<small>neu ab Taste</small></button>`+
`<button class="rb${c.la?' on':''}" data-la="1" aria-pressed="${!!c.la}">Latch<small>hält weiter</small></button>`+
`<button class="rb${c.fig?' on':''}" data-fig="1" aria-pressed="${!!c.fig}">Kurze Noten<small>ganze Figur</small></button></div>`);
body.push(`<div class="a1foot"><button class="rb" data-a="probe"${R.playing||!on?' disabled':''}>▶ Probe</button><button class="rb" data-a="bake"${why?' disabled':''}>In den Clip schreiben</button></div>`);
const dn=O.done&&O.done.t===t&&tr.clips[O.done.s]===O.done.c&&!on?O.done:null;
if(!dn)body.push(`<div class="a1hint">${esc(why?'In den Clip schreiben: '+why+'.':'Schreibt die Arp-Noten einer Clip-Länge als echte Noten in den Clip (Szene '+(s+1)+') und schaltet den Arp aus (ein ↶).')}${R.playing?' Läuft gerade – spiel Tasten oder lass den Clip laufen.':''}</div>`);
h+=`<div class="${on?'':'a1off'}">`+body.join('')+'</div>';
if(dn){const d0=`<div class="a1hint a1done" role="status">${esc(dn.n+' Noten in Szene '+(dn.s+1)+' geschrieben · Arp aus · ↶ nimmt es zurück.')}</div>`;h+=typeof p483ArpDone==='function'?p483ArpDone(dn,d0):d0;}
const sc=p.scrollTop;p.innerHTML=h;p.scrollTop=sc;O.col=-1;
if(p.isConnected){try{popFit(p);}catch(e){}}
}
function edit(label,f,mk){
const t=O.t;
return arp1Edit(t,label,c0=>{const c=c0||Object.assign({},ARP1_DEF);f(c);return c;},mk);
}
function doneShow(){
const p=O.p,d=p&&p.querySelector('.a1done');if(!d||!p.isConnected)return;
const r=d.getBoundingClientRect(),q=p.getBoundingClientRect();
if(r.bottom>q.bottom-4)p.scrollTop=Math.min(p.scrollHeight,p.scrollTop+Math.ceil(r.bottom-q.bottom)+12);
}
function wire(p){
onTap(p,b=>{
const d=b.dataset,t=O.t;if(t<0)return;
if(d.a==='p483un'){if(typeof p483ArpUn==='function'&&p483ArpUn(O.done)){O.done=null;haptic('tick');paint();arp1ToastClear(O.p);}return;}
if(d.a==='probe'){arp1Probe(t);return;}
if(d.a==='bake'){const s=bakeScene(t);if(arp1Bake(t,s)){const c=S.tracks[t].clips[s];O.done={t,s,c,n:c&&c.notes?c.notes.length:0,u:UNDO[UNDO.length-1],at:performance.now()};haptic('tick');paint();doneShow();arp1ToastClear(O.p);}return;}
if(d.on!=null){const want=d.on==='1';edit(want?'Arp an':'Arp aus',c=>{c.on=want?1:0;});}
else if(d.q){const q=QUICK.find(x=>x[0]===d.q);if(!q)return;edit('Arp: '+q[1],c=>{Object.assign(c,q[3],{on:1});});}
else if(d.m)edit('Arp-Muster '+arp1ML(d.m),c=>{c.m=d.m;c.on=1;});
else if(d.r)edit('Arp-Rate',c=>{c.r=+d.r;});
else if(d.tri)edit('Arp-Triole',c=>{c.tri=c.tri?0:1;});
else if(d.o)edit('Arp-Oktaven',c=>{c.o=+d.o;});
else if(d.rep)edit('Arp wiederholen',c=>{c.rep=+d.rep;});
else if(d.g)edit('Arp-Gate',c=>{c.g=Math.min(200,Math.max(5,c.g+(d.g==='+'?5:-5)));/*ARPG*/},'a1g');
else if(d.sw)edit('Arp-Swing',c=>{c.sw=Math.min(100,Math.max(-100,c.sw+(d.sw==='+'?5:-5)));},'a1sw');
else if(d.ks)edit('Arp Key Sync',c=>{c.ks=c.ks?0:1;});
else if(d.la)edit('Arp Latch',c=>{c.la=c.la?0:1;});
else if(d.fig)edit('Arp ganze Figur',c=>{c.fig=c.fig?0:1;});
else return;
haptic('tick');paint();
try{const a=cur();lcdShow('Arp',a&&a.on?arp1Sum(a):'aus');}catch(e){}
},'button');
}
function light(){
O.raf=0;
const p=O.p;if(!p||!p.isConnected)return;
let col=-1;
try{
const K=typeof ARP1K!=='undefined'?ARP1K:null,s=K&&K.ST.get(O.t),now=AU.ctx?AU.ctx.currentTime:0;
if(s){let r=null;for(const x of s.hist){if(x.t<=now+1e-4)r=x;else break;}if(r&&r.vs&&r.vs.length&&r.c!=null)col=((r.c%8)+8)%8;}
}catch(e){}
if(col!==O.col){O.col=col;for(const g of p.querySelectorAll('.a1dia .a1c'))g.classList.toggle('cur',+g.dataset.c===col);}
O.raf=requestAnimationFrame(light);
}
function open(anchor,t){
addCss();O.t=t;O.done=null;
openPop(anchor,p=>{p.classList.add('a1pop','pan-y');guardTouch(p);O.p=p;paint();wire(p);},{name:'arp1',above:!!anchor,onClose:()=>{O.t=-1;O.p=null;if(O.raf)cancelAnimationFrame(O.raf);O.raf=0;}});
if(!O.raf)O.raf=requestAnimationFrame(light);
return true;
}
return{open,paint,isOpen:t=>!!(O.p&&O.p.isConnected&&(t==null||O.t===t))};
})();
