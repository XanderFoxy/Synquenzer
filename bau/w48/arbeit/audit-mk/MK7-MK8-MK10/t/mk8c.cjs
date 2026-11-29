const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();
for(const [w,h] of [[428,926],[926,428]]){
const {p,errs,T}=await open(b,w,h);
await p.evaluate(async()=>{const Q=SYNQUENZER;ensureAudio();Q.selectTrack(0);Q.setEngine(0,'mk');mkLoad();Q.openBrowser(0);});
await sleep(900);
const tapTxt=async re=>{const g=await p.evaluate(src=>{const R=new RegExp(src,'i');const bt=[...document.querySelectorAll('button')].find(b=>R.test(b.textContent)&&b.getBoundingClientRect().width>0);if(!bt)return null;bt.scrollIntoView({block:'nearest',inline:'nearest'});const r=bt.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,Math.round(r.width),Math.round(r.height)];},re);if(g)await T.tap(g[0],g[1]);await sleep(700);return g;};
const g1=await tapTxt('^Micro');
const chips=await p.evaluate(()=>[...document.querySelectorAll('.brcats button')].map(b=>{const r=b.getBoundingClientRect();return b.textContent.trim().slice(0,16)+'('+Math.round(r.width)+'x'+Math.round(r.height)+')';}));
console.log(w+'x'+h,'Micro',JSON.stringify(g1),chips.join(' '));
const g2=await tapTxt('VOCODER');
const rows=await p.evaluate(()=>SYNQUENZER.browserRows().map(x=>x.name));console.log('VOCODER',JSON.stringify(g2),rows.join(','));
await p.screenshot({path:`../shot-lib-voc-${w}x${h}.png`});
// tap first row to load
const row=await p.evaluate(()=>{const e=[...document.querySelectorAll('.brrow, .br-row, .brlist > *')].find(x=>/Robo Voice/.test(x.textContent));if(!e)return null;const r=e.getBoundingClientRect();return [r.x+r.width/3,r.y+r.height/2,Math.round(r.height)];});
console.log('row',JSON.stringify(row));
if(row){const u0=await p.evaluate(()=>SYNQUENZER.undoInfo());await T.tap(row[0],row[1]);await sleep(800);const st=await p.evaluate(()=>({name:SYNQUENZER.getSound(0).name,undo:SYNQUENZER.undoInfo(),toast:(document.querySelector('.toast, #toast')||{}).textContent||''}));console.log('after tap',JSON.stringify(st).slice(0,400),'before',JSON.stringify(u0).slice(0,200));}
console.log('errs',errs.slice(0,5));
await p.context().close();}
await b.close();})();
