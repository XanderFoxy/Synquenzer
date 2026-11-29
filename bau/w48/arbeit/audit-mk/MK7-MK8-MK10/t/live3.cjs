const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{
 const Q=SYNQUENZER,sl=ms=>new Promise(r=>setTimeout(r,ms));const out={};
 ensureAudio();await sl(800);
 const i=0,j=1;
 Q.setEngine(i,'mk');await sl(800);Q.mkSet(i,'mode',3);await sl(300);
 Q.mkIn(i,'e2',j,1);
 const E=AU.synth[i];E.mkLed(true);
 out.Ej=Object.keys(AU.synth[j]).filter(k=>typeof AU.synth[j][k]==='function').slice(0,60);
 Q.selectTrack(j);await sl(100);Q.keyOn(57,.9,'src');await sl(300);
 Q.selectTrack(i);await sl(100);
 out.vjAfterSwitch=Q.engineInfo().perTrack[j].voices;
 return out;});
console.log(JSON.stringify(r));console.log('errs',errs.slice(0,8));await b.close();})();
