const {open,launch,sleep}=require('./lib.cjs');const {env,peaks}=require('/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/mk12/t/lpc.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const VW={a:[730,1090],e:[530,1840],i:[270,2290],o:[570,840],u:[300,870]};const out={};
for(const f0 of [65.41,130.81])for(const v of 'aeiou'){
 const x=await p.evaluate(({f0,v})=>{mkLoad();return SYNQUENZER.mkVowel({f0,v,sec:1,sr:48000});},{f0,v});
 const E=env(Float64Array.from(x),6000,24000,48000,14,.9);const P=peaks(E,150,4500,5);
 const f1=P.reduce((a,f)=>Math.abs(f-VW[v][0])<Math.abs(a-VW[v][0])?f:a,1e9),f2=P.reduce((a,f)=>Math.abs(f-VW[v][1])<Math.abs(a-VW[v][1])?f:a,1e9);
 out[Math.round(f0)+v]={P:P.slice(0,5),f1e:+((f1/VW[v][0]-1)*100).toFixed(1),f2e:+((f2/VW[v][1]-1)*100).toFixed(1)};}
console.log(JSON.stringify(out));console.log(errs.slice(0,3));await b.close();})();
