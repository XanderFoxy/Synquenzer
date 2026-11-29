const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs,T}=await open(b,'neu',926,428);
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1200);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');ED.tab='orig';openEditor();});await sleep(1500);
const cap=()=>p.evaluate(()=>{const e=document.querySelector('.mko .ox[data-k="k1"]');return{tr:e.querySelector('.cap').style.transform,aria:e.getAttribute('aria-valuetext'),v:MKUI.get(MKUI.KN.cut),conn:e.isConnected};});
console.log('start',await cap());
const e=await p.evaluate(()=>MKUI.panelInfo().orig.els.find(x=>x.id==='k1'));const x=e.x+e.w/2,y=e.y+e.h/2;
await T.down(x,y);for(let k=1;k<=12;k++){await T.move(x,y+6*k);await sleep(16);}await T.up();await sleep(300);
console.log('nach Zug',await cap());
await p.evaluate(()=>undo());await sleep(500);console.log('nach undo',await cap());
await p.evaluate(()=>redo());await sleep(500);console.log('nach redo',await cap());
// WIA
await p.evaluate(()=>{wiaToggle();});await sleep(400);
console.log('wia',await p.evaluate(()=>[...document.querySelectorAll('.mko .ox[data-k="w1"] .dot')].map(d=>d.classList.contains('on')?1:0).join('')));
await p.evaluate(()=>{wiaToggle();});
// zweiter Finger auf demselben Regler
const cdp=await ctx.newCDPSession(p);const u0=await p.evaluate(()=>UNDO.length),v0=await p.evaluate(()=>MKUI.get(MKUI.KN.cut));
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1},{x:x+3,y:y+3,id:2}]});
for(let k=1;k<=10;k++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-4*k,id:1},{x:x+3,y:y+3+8*k,id:2}]});await sleep(16);}
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(300);
console.log('zwei Finger: v',v0,'→',await p.evaluate(()=>MKUI.get(MKUI.KN.cut)),'undo +',(await p.evaluate(()=>UNDO.length))-u0);
console.log(errs);await ctx.close();await b.close();})();
