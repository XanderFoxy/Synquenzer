const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs,T}=await open(b,'neu',926,428);const ti=await openMk(p);
await p.evaluate(()=>{const b=[...document.querySelectorAll('#synthSheet .sh-tabs .tab')].find(x=>x.dataset.tab==='orig');b.click();});await sleep(900);
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));await sleep(300);
const st=()=>p.evaluate(i=>({pi:MKUI.P.i,ti:i,feg:sndOf(i).p.mk.t[0].f.eg,get:MKUI.get(MKUI.KN.feg),undo:UNDO.length,last:UNDO.length?UNDO[UNDO.length-1].label:null,tim:MKUI.P.tim}),ti);
console.log('vor',await st());
const I=await p.evaluate(()=>MKUI.panelInfo().orig.els.find(e=>e.id==='k4'));const x=I.x+I.w/2,y=I.y+I.h/2;
await T.down(x,y);for(let k=1;k<=12;k++){await T.move(x,y-5*k);await sleep(18);if(k===6)console.log('mitte',await st());}
console.log('vor up',await st());await T.up();await sleep(300);console.log('nach',await st());
console.log(errs);await ctx.close();await b.close();})();
