const p=JSON.parse(require('fs').readFileSync(process.argv[2]));const fn=process.argv[3];const L={};let tot=0;
for(const n of p.nodes){if(n.callFrame.functionName!==fn)continue;for(const t of n.positionTicks||[]){L[t.line]=(L[t.line]||0)+t.ticks;tot+=t.ticks;}}
const src=require('fs').readFileSync(process.argv[4],'utf8').split('\n');
Object.entries(L).sort((a,b)=>b[1]-a[1]).slice(0,14).forEach(([l,v])=>console.log((v/tot*100).toFixed(1).padStart(5)+'%',l,src[l-1].slice(0,110)));
