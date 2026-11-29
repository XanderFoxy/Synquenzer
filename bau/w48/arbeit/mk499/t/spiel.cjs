// SPIEL-Ansicht der Platte: TIMBRE lang drücken = Solo, Tipp = aus; T1 → T2 → beide
const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();let fails=0;for(const [w,h] of [[428,926],[926,428]]){const {ctx,p,errs,T}=await open(b,'neu',w,h);const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+w+'x'+h+' '+t);if(!c)fails++;};
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(800);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();ensureAudio();});await sleep(2500);
await p.evaluate(()=>SYNQUENZER.mkSet(R.selT,'mode',2));await sleep(300);
{const r=await p.evaluate(()=>{const e=document.querySelector('#synthSheet .tab[data-tab="spiel"]');const q=e.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2};});await T.tap(r.x,r.y);await sleep(900);}
const bx=await p.evaluate(()=>{const e=document.querySelector('.mkspb.tim');if(!e)return null;const q=e.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2,w:q.width,h:q.height};});
ok(!!bx&&bx.w>=44&&bx.h>=44,'TIMBRE-Taste in SPIEL '+(bx?Math.round(bx.w)+'×'+Math.round(bx.h):'fehlt'));
const st=()=>p.evaluate(()=>({tim:MKUI.panelInfo().timbre,sync:MKUI.orig.OG.sync,solo:MKUI.orig.OG.solo,l:[...document.querySelectorAll('.mkspb.tim .led')].map(x=>x.className)}));
await T.tap(bx.x,bx.y);await sleep(200);let s=await st();ok(s.tim===2&&!s.sync,'Tipp: T2 '+s.l.join('/'));
await T.tap(bx.x,bx.y);await sleep(200);s=await st();ok(s.tim===1&&s.sync&&s.l.every(c=>/on/.test(c)),'Tipp: beide '+s.l.join('/'));
await T.tap(bx.x,bx.y);await sleep(200);s=await st();ok(s.tim===1&&!s.sync,'Tipp: T1');
await T.down(bx.x,bx.y);await sleep(800);await T.up();await sleep(250);s=await st();ok(s.solo===1&&/bl/.test(s.l[0])&&s.tim===1,'lang drücken: Solo T1 '+s.l.join('/'));
await T.tap(bx.x,bx.y);await sleep(200);s=await st();ok(!s.solo&&s.tim===1,'Tipp: Solo aus');
ok(!errs.length,'keine Konsolenfehler '+errs.join('|'));await ctx.close();}
await b.close();console.log(fails?fails+' FEHLER':'alles OK');process.exit(fails?1:0);})();
