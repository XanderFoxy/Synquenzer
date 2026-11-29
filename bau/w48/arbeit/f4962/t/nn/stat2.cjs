// cpuab-Ausgabe: je Datei Minimum/Median, Aufschlag gegen kern derselben Datei
const L=require('fs').readFileSync(0,'utf8').trim().split('\n').map(l=>l.trim().split(/\s+/));const mn={},md={};
const med=a=>{const b=a.slice().sort((x,y)=>x-y),n=b.length;return n%2?b[n>>1]:(b[n/2-1]+b[n/2])/2;};
for(const[k,...v]of L){const x=v.map(Number);mn[k]=Math.min(...x);md[k]=med(x);}
for(const k in mn){const [f,c]=k.split(':'),kk=f+':kern';console.log(k.padEnd(22),'min',mn[k].toFixed(1).padStart(6),' med',md[k].toFixed(1).padStart(6),c==='kern'?'':'  Aufschlag min '+((mn[k]/mn[kk]-1)*100).toFixed(1).padStart(5)+' % / med '+((md[k]/md[kk]-1)*100).toFixed(1).padStart(5)+' %');}
