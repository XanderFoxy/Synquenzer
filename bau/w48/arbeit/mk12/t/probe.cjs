const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
(async()=>{const b=await chromium.launch();const {p,errs}=await open(b,'neu',926,428);
 const r=await p.evaluate(async()=>{ensureAudio();await new Promise(r=>setTimeout(r,1500));return await SYNQUENZER.perfProbe(['kern','f2','v8']);});
 const s=r.cases.map(c=>c.fall+': load_med '+c.load_med+' (je Engine '+c.load_per_engine.join('/')+'), Stimmen '+c.voices+', frames_ok '+c.frames_ok+', quantum_max_ms '+c.quantum_max_ms+(c.regel_mk13_05?' · Regel: '+c.regel_mk13_05:''));
 const cap=await p.evaluate(()=>{try{return localStorage.getItem('sq-mk8cap');}catch(e){return 'x';}});
 console.log(s.join('\n'));console.log('sq-mk8cap',cap,'Fehler',errs.length?errs.join(' | '):'keine');fs.writeFileSync('probe.json',JSON.stringify(r,null,1));await b.close();})().catch(e=>{console.error(e);process.exit(1);});
