const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{
 const Q=SYNQUENZER,sl=ms=>new Promise(r=>setTimeout(r,ms));const out={};
 ensureAudio();await sl(800);
 const i=0,j=1;
 Q.setEngine(i,'mk');await sl(800);Q.mkSet(i,'mode',3);await sl(300);
 Q.setEngine(j,'va');Q.initSound(j);await sl(300);Q.mkIn(i,'e2',j,1);await sl(300);
 const E=AU.synth[i];E.mkLed(true);
 Q.selectTrack(j);await sl(100);Q.keyOn(57,.9,'src');await sl(300);
 const t=AU.ctx.currentTime+.05;E.on(9001,60,.9,t,-1,0);E.flush&&E.flush();await sl(1500);
 out.lv=E.mkLv&&E.mkLv.i;out.vi=Q.engineInfo().perTrack[i].voices;
 out.hold=await Q.mkHold(i);
 // UI path: hold toggle via plate? test that hold is stored after toggling efs to 127 through mkSet? 
 Q.keyOff(57,'src');await sl(1500);
 out.lvAfter=E.mkLv&&E.mkLv.i;
 return out;});
console.log(JSON.stringify(r));console.log('errs',errs.slice(0,8));await b.close();})();
