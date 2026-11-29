const {load}=require('./wkload.cjs');const {performance}=require('perf_hooks');
for(const f of[process.argv[2],process.argv[3]]){const r=[];for(let i=0;i<5;i++){const t0=performance.now();load(f);r.push(performance.now()-t0);}console.log(f.split('/').pop(),'Modul-Laden ms',r.map(x=>x.toFixed(1)).join(' '));}
