const {load,sqmk}=require('./wkload.cjs');
const f=process.argv[2];
const W=load(f);const M=sqmk(W.html);
console.log(Object.keys(W.procs), typeof M.normMk);
const pm=M.init();
const P=W.procs['dirigent-analog'];
const node=new P({processorOptions:{patch:{eng:3},mk:pm}});
console.log('eng',node.P.eng);
