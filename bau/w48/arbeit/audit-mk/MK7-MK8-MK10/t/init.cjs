const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{const Q=SYNQUENZER,sl=ms=>new Promise(r=>setTimeout(r,ms));ensureAudio();Q.selectTrack(0);Q.setEngine(0,'mk');Q.openEditor();await sl(800);
 const out={};Q.mkSet(0,'mode',3);Q.mkSet(0,'voc.chl.3',20);Q.mkSet(0,'voc.chp.5',-30);await sl(200);
 const u0=Q.undoInfo().n;
 // UTILITY resets via MKUI internals? find chReset through press? use MKUI.press if exists
 out.hasPress=typeof MKUI.press;
 Q.initSound(0);await sl(300);out.modeAfterInit=Q.mkGet(0).mode;out.vocAfterInit=(({dir,hpl,efs})=>({dir,hpl,efs}))(Q.mkGet(0).voc);
 return out;});
console.log(JSON.stringify(r));console.log('errs',errs.slice(0,5));await b.close();})();
