const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs,T}=await open(b,'www',428,926);const L=s=>console.log(s);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1500);
 const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
 for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}await sleep(800);
 await p.evaluate(i=>{SYNQUENZER.mkSet(i,'t.0.o1.w',5);SYNQUENZER.mkSet(i,'t.0.o1.c2',12);},ti);await sleep(2000);
 L('mkInfo: '+JSON.stringify(await p.evaluate(()=>SYNQUENZER.mkInfo())));
 const r=await p.evaluate(async i=>{const s=deep(sndOf(i));const out={};for(const n of [0,1,12,35,60]){const q=deep(s);if(n===0){q.p.mk.t[0].o1.w=0;}else{q.p.mk.t[0].o1.w=5;q.p.mk.t[0].o1.c2=n;}q.p.mk.t[0].a.gate=1;
   const x=await SYNQUENZER.mkRender(q,[[0,'on',57,.8],[1.4,'off',57]],{sec:1.5});const y=x.l;let pk=0;for(let k=24000;k<60000;k++)pk=Math.max(pk,Math.abs(y[k]));
   // grobe Teiltoene 1-8 per Goertzel
   const f0=220;const h=[];for(let k=1;k<=8;k++){let re=0,im=0;for(let j=24000;j<24000+32768;j++){const w=2*Math.PI*k*f0*j/48000;re+=y[j]*Math.cos(w);im+=y[j]*Math.sin(w);}h.push(Math.sqrt(re*re+im*im));}
   out[n]={pk:+pk.toFixed(3),h:h.map(v=>+(20*Math.log10(v/h[0]+1e-12)).toFixed(1))};}return out;},ti);
 for(const k in r)L('Welle '+(k==='0'?'Saege':'Speicher '+k)+': Spitze '+r[k].pk+' TT1..8 dB '+r[k].h.join(' '));
 L('mkInfo danach: '+JSON.stringify(await p.evaluate(()=>SYNQUENZER.mkInfo())));
 await p.evaluate(()=>MKUI.view({modus:'edit',seite:'05',cursor:2}));await sleep(300);L('LCD 05C: '+JSON.stringify((await p.evaluate(()=>SYNQUENZER.mkPanel())).lcd)+' Streifen: '+await p.evaluate(()=>{const e=document.querySelector('#synthSheet .mklcd, #synthSheet .edlcd');return e?e.textContent:'';}));
 L('Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));await b.close();})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
