// Selbstzeit je Funktion in ms aus einem cpuprofile
const p=JSON.parse(require('fs').readFileSync(process.argv[2]));const idx={};p.nodes.forEach(n=>idx[n.id]=n);const self={};
for(let i=0;i<p.samples.length;i++){const n=idx[p.samples[i]],k=n.callFrame.functionName||'(anon)';self[k]=(self[k]||0)+(p.timeDeltas[i]||0)/1000;}
console.log(Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,9).map(([k,v])=>k+' '+v.toFixed(0)).join(' · '));
