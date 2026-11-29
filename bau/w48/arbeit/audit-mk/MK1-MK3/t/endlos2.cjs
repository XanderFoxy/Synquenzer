const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const {ctx,p}=await open(b,'www',428,926);await p.mouse.click(214,400);await sleep(300);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1000);await p.evaluate(()=>{ensureAudio();const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');SYNQUENZER.mkSet(i,'t.0.o1.w',5);SYNQUENZER.mkSet(i,'t.0.o1.c2',35);MKUI.wv.all();});await sleep(6000);console.log('mkInfo',JSON.stringify(await p.evaluate(()=>SYNQUENZER.mkInfo())));
 const r=await p.evaluate(async()=>{const s=factorySound(INIT_IDS.mk);s.p.mk.t[0].o1.w=5;s.p.mk.t[0].o1.c2=35;s.p.mk.t[0].a.gate=1;
  const amp=(y,f)=>{let re=0,im=0;const N=32768;for(let j=0;j<N;j++){const w=.5-.5*Math.cos(2*Math.PI*j/(N-1));const ph=2*Math.PI*f*(j+20000)/48000;re+=y[j+20000]*w*Math.cos(ph);im+=y[j+20000]*w*Math.sin(ph);}return 20*Math.log10(Math.sqrt(re*re+im*im)+1e-12);};
  const lv={};for(const n of [48,60,54,66]){const x=await SYNQUENZER.mkRender(s,[[0,'on',n,.8],[1.3,'off',n]],{sec:1.4,sr:48000});const f0=440*Math.pow(2,(n-69)/12);const base=n%12===0?130.81/2:185/2;lv[n]=[];for(let j=1;j<=6;j++)lv[n].push(amp(x.l,base*Math.pow(2,j)));}
  // chromatic scale levels
  const L=[];for(let n=48;n<=72;n++){const x=await SYNQUENZER.mkRender(s,[[0,'on',n,.8],[1.0,'off',n]],{sec:1.1,sr:48000});let e=0;for(let j=20000;j<44000;j++)e+=x.l[j]*x.l[j];L.push(10*Math.log10(e/24000));}
  let jump=0;for(let k=1;k<L.length;k++)jump=Math.max(jump,Math.abs(L[k]-L[k-1]));
  return{lv,jump};});
 const d=(a,b)=>Math.max(...a.map((v,i)=>i===0?0:Math.abs((v-a[1])-(b[i]-b[1]))));
 console.log('Endlos C3/C4 Okt-Teiltoene (relativ) max Abw '+d(r.lv[48].slice(1,6),r.lv[60].slice(0,5)).toFixed(2)+' dB; Fis3/Fis4 '+d(r.lv[54].slice(1,6),r.lv[66].slice(0,5)).toFixed(2)+' dB; chromatisch 2 Okt groesster Pegelsprung '+r.jump.toFixed(2)+' dB');
 console.log(JSON.stringify(r.lv));await b.close();})();
