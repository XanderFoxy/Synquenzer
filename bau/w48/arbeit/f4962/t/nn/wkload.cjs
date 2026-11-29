// Worklet-Quelltext aus index.html laden und in Node ausführen (AudioWorkletGlobalScope-Attrappe)
const fs=require('fs'),vm=require('vm');
function extract(html,id){const a=html.indexOf('<script type="text/plain" id="'+id+'">');if(a<0)throw new Error('kein '+id);const s=html.indexOf('>',a)+1,e=html.indexOf('</script>',s);return html.slice(s,e);}
function sqmk(html){ // immer geladener Teil (normMk) ausführen
  const a=html.indexOf("const MK_LABEL='MS 2000';"),e=html.indexOf('</script>',a);
  const src=html.slice(a,e);const G={};const ctx=vm.createContext({window:undefined,globalThis:G,document:undefined,console});
  vm.runInContext(src.replace('(typeof window!==\'undefined\'?window:globalThis)','(globalThis)')+';globalThis.MK_LABEL=MK_LABEL;',ctx);
  return ctx.globalThis.SQMK?ctx.globalThis.SQMK:G.SQMK;
}
function load(file,sr){
  const html=fs.readFileSync(file,'utf8'),src=extract(html,'sq-worklet-src');
  const procs={};
  class AWP{constructor(){this.port={postMessage:m=>{if(this._on)this._on(m);},onmessage:null};}}
  const ctx={sampleRate:sr||48000,currentFrame:0,currentTime:0,console,Math,Float32Array,Float64Array,Int32Array,Int8Array,Uint8Array,Uint32Array,Int16Array,Uint16Array,Array,Map,Set,Object,JSON,Number,String,Boolean,Date,isFinite,isNaN,Infinity,NaN,Symbol,Error,performance,
    registerProcessor:(n,c)=>{procs[n]=c;},AudioWorkletProcessor:AWP};
  if(process.env.HAUPT==='1'){ // Hauptkontext wie im Browser (globale Funktionen/Math ohne vm-Abfangschicht); nur ein Worklet je Prozess
    globalThis.sampleRate=ctx.sampleRate;globalThis.currentFrame=0;globalThis.currentTime=0;globalThis.registerProcessor=ctx.registerProcessor;globalThis.AudioWorkletProcessor=AWP;
    vm.runInThisContext(src,{filename:'worklet.js'});return {ctx:globalThis,procs,html,haupt:true};}
  vm.createContext(ctx);vm.runInContext(src,ctx,{filename:'worklet.js'});
  return {ctx,procs,html};
}
module.exports={extract,load,sqmk};
