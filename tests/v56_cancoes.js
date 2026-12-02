// Atualização 56: as quatro canções do rádio recompostas. Render offline (SECMAX limita a duração), pico, RMS, duração e forma.
const fs=require('fs');
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const MAX=+(process.env.SECMAX||6);
 await ev(`document.querySelector('#bFree').click()`);
 o.push('forma: '+JSON.stringify(await ev(`ENDS.map(function(E){endBuild(E);return E.id+":"+Math.round(E.beats*60/E.bpm)+"s/"+E.ev.length+"ev/"+E.ev.filter(function(x){return x.k==="voz"}).length+"voz"})`)));
 fs.mkdirSync('/tmp/ed',{recursive:true});
 const ONLY=process.env.ONLY;for(let i=0;i<4;i++){if(ONLY!=null&&+ONLY!==i)continue;
  const r=await p.evaluate(async([i,MAX])=>__T(`(async function(){
   var realAC=AC,realAUD=AUD,oM2=M2,oNB=M2NB,oEP={bus:EP.bus,wet:EP.wet,i:EP.i},sr=44100,E=endBuild(ENDS[${i}]),spb=60/E.bpm,secs=Math.min(${MAX},Math.ceil(E.beats*spb+3)),off=new OfflineAudioContext(2,sr*secs,sr),T={t:0};
   var px=new Proxy(off,{get:function(o,k){if(k==="currentTime")return T.t;if(k==="state")return "running";var v=o[k];return typeof v==="function"?v.bind(o):v}});AC=px;
   var comp=off.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=4;comp.connect(off.destination);
   AUD={comp:comp,rev:off.createGain(),fx:comp,mus:off.createGain()};M2={hall:null,send:null,ok:false};M2NB=null;m2Init();
   EP.i=${i};EP.bus=off.createGain();EP.bus.gain.value=epVol();EP.bus.connect(comp);EP.wet=off.createGain();EP.wet.connect(AUD.rev);
   E.ev.forEach(function(e){var t=1+e.b*spb;if(t<secs-.5){T.t=t;epPlay(e,t,spb)}});
   var buf=await off.startRendering();AC=realAC;AUD=realAUD;M2=oM2;M2NB=oNB;EP.bus=oEP.bus;EP.wet=oEP.wet;EP.i=oEP.i;
   var L0=buf.getChannelData(0),R0=buf.getChannelData(1),pk=0,ss=0;for(var j=0;j<L0.length;j++){var v=Math.max(Math.abs(L0[j]),Math.abs(R0[j]));if(v>pk)pk=v;ss+=L0[j]*L0[j]}
   var g=.5/(pk||1),pcm=new Int16Array(L0.length*2);for(var j=0;j<L0.length;j++){pcm[j*2]=L0[j]*g*32767;pcm[j*2+1]=R0[j]*g*32767}
   var bin="",u=new Uint8Array(pcm.buffer);for(var j=0;j<u.length;j+=8192)bin+=String.fromCharCode.apply(null,u.subarray(j,j+8192));
   return {n:ENDS[${i}].n,secs:secs,pk:+(20*Math.log10(pk||1e-9)).toFixed(1),rms:+(10*Math.log10(ss/L0.length||1e-12)).toFixed(1),b64:btoa(bin)}})()`),[i,MAX]);
  if(r&&r.b64){fs.writeFileSync('/tmp/ed/c'+(i+1)+'.pcm',Buffer.from(r.b64,'base64'));o.push('canção '+(i+1)+' '+r.n+': '+r.secs+'s · pico '+r.pk+' · RMS '+r.rms+' dBFS')}else o.push('FAIL canção '+(i+1));
 }
 o.push('tocar pelo rádio: '+JSON.stringify(await ev(`(function(){var ok=epStart(1,"manual");var on=EP.on;epStop(false);return [ok,on]})()`)));
 o.forEach(x=>console.log(x));
};
