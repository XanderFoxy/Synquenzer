const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const {ctx,p,errs,T}=await open(b,'www',428,926);const L=s=>console.log(s);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1200);
 L(await p.evaluate(()=>{const r=[];r.push('PROJECT_FORMAT '+SQStore.PROJECT_FORMAT+', ENGINE_LABEL.mk '+(typeof ENGINE_LABEL!=='undefined'?ENGINE_LABEL.mk:'?'));
  const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);const s0=deep(sndOf(i)),h0=SQStore.soundHash(sndOf(i)),u0=UNDO.length;
  setEngine(i,'mk');const h1=SQStore.soundHash(sndOf(i));r.push('VA->MS: engine '+sndOf(i).engine+', hash anders '+(h0!==h1)+', Undo +'+(UNDO.length-u0));
  undo();r.push('Undo: deep-equal '+(JSON.stringify(sndOf(i))===JSON.stringify(s0)));
  setEngine(i,'mk');setEngine(i,'analog');const s2=sndOf(i);r.push('VA->MS->VA ohne Geste: hash gleich '+(SQStore.soundHash(s2)===h0)+', p.mk noch da '+!!s2.p.mk);
  const f=factorySound(INIT_IDS.mk);r.push('INIT-Sound: id '+INIT_IDS.mk+', Name "'+f.name+'", engine '+f.engine);
  try{r.push('soundLabel '+soundLabel(R.selT));}catch(e){}
  return r.join('\n');}));
 // Pegel INIT MS 2000 vs INIT Analog C3 vel .8 2 s
 L(await p.evaluate(async()=>{const a=factorySound(INIT_IDS.mk);const x=await SYNQUENZER.mkRender(a,[[0,'on',48,.8],[2,'off',48]],{sec:2.2});const rms=y=>{let e=0;for(let k=0;k<y.length;k++)e+=y[k]*y[k];return Math.sqrt(e/y.length);};
   let va=null;try{if(SYNQUENZER.renderSound){const v=await SYNQUENZER.renderSound(factorySound(INIT_IDS.analog),[[0,'on',48,.8],[2,'off',48]],{sec:2.2});va=rms(v.l);}}catch(e){va='err '+e.message;}
   return 'INIT MS 2000 RMS '+(20*Math.log10(rms(x.l))).toFixed(2)+' dBFS; INIT Analog '+(typeof va==='number'?(20*Math.log10(va)).toFixed(2):va)+' (renderSound '+typeof SYNQUENZER.renderSound+')';}));
 // Wuerfel
 L(await p.evaluate(()=>{const i=R.selT;setEngine(i,'mk');openEditor();return 'ok';}));for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}
 L(await p.evaluate(()=>{const i=R.selT;let bad=0,fx=0,ex=[];const b0=SQMK.normMk(deep(sndOf(i).p.mk));for(let n=0;n<100;n++){MKUI.randomize(i);const m=sndOf(i).p.mk,T=m.t[0];const s=Math.max(T.e2.s,0),ok=(T.mix.o1>=64||T.mix.o2>=64)&&(T.e2.s>0||T.e2.d>20)&&T.a.lvl>0;if(!ok){bad++;if(ex.length<3)ex.push(JSON.stringify({o1:T.mix.o1,o2:T.mix.o2,s:T.e2.s,d:T.e2.d,lvl:T.a.lvl}));}if(JSON.stringify(m.mfx)!==JSON.stringify(b0.mfx)||JSON.stringify(m.arp)!==JSON.stringify(b0.arp)||m.mode!==b0.mode)fx++;}
  return '🎲 100 Wuerfe: unhoerbar/Mixer<64 '+bad+(ex.length?' '+ex.join(' '):'')+', FX/Arp/Modus veraendert '+fx;}));
 // ECO
 L(await p.evaluate(async()=>{UI.forceNative=true;const i=R.selT;try{syncEngine(i,true);}catch(e){}await new Promise(r=>setTimeout(r,500));const E=AU.synth[i];const eco=typeof trackEco==='function'?trackEco(i):'?';const badge=[...document.querySelectorAll('#synthSheet *')].some(e=>/ECO/.test(e.textContent||'')&&e.children.length===0&&e.getBoundingClientRect().width>0);
  let n=null;try{const tt=AU.ctx.currentTime+.05;E.on(777,60,.8,tt);E.flush&&E.flush();await new Promise(r=>setTimeout(r,300));n=E.voices?E.voices.length:(E.V?E.V.length:'?');E.off(777,AU.ctx.currentTime);}catch(e){n='err '+e.message;}
  UI.forceNative=false;try{syncEngine(i,true);}catch(e){}return 'ECO: trackEco '+eco+', Engine '+(E&&E.constructor?E.constructor.name:'?')+', Badge sichtbar '+badge+', Stimmen '+n;}));
 L('Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));await b.close();})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
