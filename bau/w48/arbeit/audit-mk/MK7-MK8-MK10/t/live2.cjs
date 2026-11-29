const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{
 const Q=SYNQUENZER,sl=ms=>new Promise(r=>setTimeout(r,ms));const out={};
 ensureAudio();await sl(800);
 const i=0,j=1;
 Q.setEngine(i,'mk');await sl(800);Q.mkSet(i,'mode',3);await sl(300);
 Q.mkIn(i,'e2',j,1);
 const E=AU.synth[i];E.mkLed(true);
 Q.selectTrack(j);await sl(100);Q.keyOn(57,.9,'src');await sl(300);
 out.vj=Q.engineInfo().perTrack[j];
 Q.selectTrack(i);await sl(100);Q.keyOn(60,.9,'car');await sl(1500);
 out.vi=Q.engineInfo().perTrack[i];
 out.lv=E.mkLv?{i:E.mkLv.i,b:E.mkLv.b&&Array.from(E.mkLv.b).map(x=>+x.toFixed(4))}:null;out.lvN=E.mkLvN;
 out.hold=await Q.mkHold(i);
 out.sel=R.selT;
 Q.keyOff(60,'car');Q.selectTrack(j);Q.keyOff(57,'src');
 return out;});
console.log(JSON.stringify(r));console.log('errs',errs.slice(0,8));await b.close();})();
