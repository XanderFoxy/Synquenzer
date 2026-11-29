const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {p,errs}=await open(b,'neu',926,428);
const r=await p.evaluate(async()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();await new Promise(r=>setTimeout(r,2500));
const P=MKUI.P,out={i,Pi:P.i,selT:R.selT};P.mode='edit';P.page=7;P.cur=6;
const d=MKUI.KN.f2T;out.d=d.p;soundEdit(P.i,'x',()=>MKUI.setv(d,1,false));
out.get=MKUI.get(d);out.snd=sndOf(P.i).p.mk.t[0].f2.type;out.fr=sndOf(P.i).p.mk.t[0].fr;out.mkGet=SYNQUENZER.mkGet(P.i).t[0].f2.type;out.tr=S.tracks[P.i].sound.p.mk.t[0].f2.type;out.kv=typeof kv1Ov==='function'?kv1Ov(P.i,'mk.t.0.f2.type'):'?';
return out;});console.log(r,errs);await b.close();})();
