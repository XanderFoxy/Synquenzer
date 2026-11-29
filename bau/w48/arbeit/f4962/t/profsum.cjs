const p=JSON.parse(require('fs').readFileSync(process.argv[2]));const self={};const dt=p.timeDeltas;const idx={};p.nodes.forEach(n=>idx[n.id]=n);
const cnt={};for(const s of p.samples)cnt[s]=(cnt[s]||0)+1;let tot=0;for(const id in cnt){const n=idx[id],k=n.callFrame.functionName+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+cnt[id];tot+=cnt[id];}
Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,12).forEach(([k,v])=>console.log((v/tot*100).toFixed(1).padStart(5)+' %',k));
