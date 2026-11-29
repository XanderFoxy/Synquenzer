const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{
 const Q=SYNQUENZER,sl=ms=>new Promise(r=>setTimeout(r,ms));const out={};
 ensureAudio();await sl(800);
 const syn=S.tracks.map((t,i)=>t.kind==='synth'?i:-1).filter(i=>i>=0);out.syn=syn;
 const i=syn[0],j=syn[1];
 Q.setEngine(i,'mk');await sl(800);
 Q.mkSet(i,'mode',3);await sl(300);
 // circle protection
 try{Q.mkIn(i,'e1',i);out.selfOk='ERROR: self allowed';}catch(e){out.selfOk='blocked';}
 Q.mkIn(i,'e2',j,1);out.mkIn=Q.mkIn(i);
 Q.setEngine(j,'mk');await sl(500);
 try{Q.mkIn(j,'e1',i);out.circle='ERROR: circle allowed';}catch(e){out.circle='blocked';}
 Q.setEngine(j,'va');await sl(500);
 // play source on j and carrier on i
 Q.selectTrack(j);Q.keyOn(57,.9,'src');await sl(200);
 Q.selectTrack(i);Q.keyOn(60,.9,'car');await sl(1200);
 out.info=Q.mkInInfo();
 out.hold=await Q.mkHold(i);
 out.scope=(()=>{try{const s=Q.mkScope(i);return s&&s.vocBands?s.vocBands.map(x=>+(+x).toFixed(3)):s?Object.keys(s):null;}catch(e){return String(e);}})();
 // dry cut
 Q.mkIn(i,'e2',j,0);await sl(300);out.info2=Q.mkInInfo().tracks.map(x=>x&&x.dryCut);
 Q.keyOff(60,'car');Q.selectTrack(j);Q.keyOff(57,'src');
 // save/load deep-equal of tr.mkIn
 out.trMkIn=JSON.stringify(S.tracks[i].mkIn);
 const proj=JSON.parse(JSON.stringify(SQStore.normalizeProject?SQStore.normalizeProject(JSON.parse(JSON.stringify(S))):S));
 out.trMkInNorm=JSON.stringify((proj.tracks||[])[i]&&proj.tracks[i].mkIn);
 // mic gum count
 out.mic=Q.mkInInfo().mic;
 out.micAvail=typeof micAvail==='function'?micAvail():'n/a';
 // ECO
 const s_=Q.getSound(i);s_.p.mk.voc.hold=new Array(16).fill(100);Q.setSound(i,s_);await sl(300);
 Q.forceNative(true);await sl(1500);
 out.eco=typeof ecoMsg==='function'?ecoMsg(i):null;
 out.engInfo=(()=>{const e=Q.engineInfo();return e&&e.perTrack?e.perTrack[i]:e;})();
 Q.forceNative(false);
 return out;});
console.log(JSON.stringify(r,null,1));console.log('errs',errs.slice(0,8));await b.close();})();
