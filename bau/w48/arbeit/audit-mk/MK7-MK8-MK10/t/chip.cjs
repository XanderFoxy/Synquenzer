const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();
for(const [w,h] of [[428,926],[926,428]]){const {p,errs,T}=await open(b,w,h);
await p.evaluate(async()=>{const Q=SYNQUENZER;ensureAudio();Q.selectTrack(0);Q.setEngine(0,'mk');mkLoad();Q.openBrowser(0);});await sleep(900);
await p.evaluate(()=>{const bt=[...document.querySelectorAll('.brcats button')].find(b=>/^Micro/.test(b.textContent));bt.click();});await sleep(600);
const r=await p.evaluate(()=>{const out=[];for(const b of document.querySelectorAll('.brcats button')){const r=b.getBoundingClientRect();if(!r.width)continue;const cs=getComputedStyle(b,'::after');
 // probe hit extent vertically/horizontally
 let up=0,dn=0;for(let d=1;d<=12;d++){const e=document.elementFromPoint(r.x+r.width/2,r.y-d);if(e===b||b.contains(e))up=d;else break;}for(let d=1;d<=12;d++){const e=document.elementFromPoint(r.x+r.width/2,r.bottom+d-1);if(e===b||b.contains(e))dn=d;else break;}
 out.push([b.textContent.trim().slice(0,10),Math.round(r.width),Math.round(r.height),Math.round(r.height+up+dn),cs.content]);}return out;});
console.log(w+'x'+h,JSON.stringify(r));await p.context().close();}
await b.close();})();
