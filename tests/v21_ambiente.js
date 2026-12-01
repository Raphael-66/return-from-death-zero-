// Versão 2.1: ambiência. Cenas por lugar/hora/clima, render offline de cada uma (pico e RMS), Ajustes e céu animado.
const fs=require('fs');
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,300))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=8`);await ev(`document.querySelector('#bFree').click()`);
 await st('cenas',`(function(){document.querySelector('#overlay').hidden=true;var out={};[["vila",10],["vila",22],["floresta",9],["floresta",23],["casa",20],["pristella",12],["torre",14],["vollachia",11]].forEach(function(x){L().loc=x[0];S.h=x[1];var sc=ambScene();out[x[0]+"@"+x[1]]=[sc.lay.length,sc.ev.map(e=>e[0]).join("+")]});return out})()`);
 const scenes=[["vila",10,"cidade_dia"],["vila",22,"cidade_noite"],["floresta",9,"floresta_dia"],["floresta",23,"floresta_noite"],["casa",20,"mansao_noite"],["pristella",12,"pristella"],["torre",14,"torre_deserto"],["vollachia",11,"vollachia_frio"]];
 for(const [loc,h,name] of scenes){
  const r=await p.evaluate(async([loc,h,rain])=>{return await __T(`(async function(){
   var realAC=AC,realAUD=AUD,off=new OfflineAudioContext(2,44100*8,44100),T={t:0};
   var px=new Proxy(off,{get:function(o,k){if(k==="currentTime")return T.t;if(k==="state")return "running";var v=o[k];return typeof v==="function"?v.bind(o):v}});
   AC=px;var comp=off.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=4;comp.connect(off.destination);
   var rv=off.createConvolver(),len=Math.floor(off.sampleRate*2),b=off.createBuffer(2,len,off.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}rv.buffer=b;var wg=off.createGain();wg.gain.value=.4;rv.connect(wg);wg.connect(comp);
   AUD={comp:comp,rev:rv,fx:comp,mus:off.createGain()};var nb=AMB.nb;AMB.nb=null;
   L().loc="${loc}";S.h=${h};var sc=ambScene();sc.lay.map(ambLayer);
   for(var k=0;k<8;k++){T.t=k+.05;sc.ev.forEach(function(e){if(Math.random()<Math.min(1,e[1]*1.6))AEV[e[0]]()})}
   var buf=await off.startRendering();AC=realAC;AUD=realAUD;AMB.nb=nb;
   var L0=buf.getChannelData(0),R0=buf.getChannelData(1),pk=0,ss=0;for(var i=0;i<L0.length;i++){var v=Math.max(Math.abs(L0[i]),Math.abs(R0[i]));if(v>pk)pk=v;ss+=L0[i]*L0[i]}
   var pcm=new Int16Array(L0.length*2);for(var i=0;i<L0.length;i++){pcm[i*2]=Math.max(-1,Math.min(1,L0[i]*6))*32767;pcm[i*2+1]=Math.max(-1,Math.min(1,R0[i]*6))*32767}
   var bin="";var u=new Uint8Array(pcm.buffer);for(var i=0;i<u.length;i+=8192)bin+=String.fromCharCode.apply(null,u.subarray(i,i+8192));
   return {pk:+(20*Math.log10(pk||1e-9)).toFixed(1),rms:+(10*Math.log10(ss/L0.length||1e-12)).toFixed(1),b64:btoa(bin)}})()`)},[loc,h]);
  if(r&&r.b64){fs.mkdirSync('/tmp/amb',{recursive:true});fs.writeFileSync('/tmp/amb/'+name+'.pcm',Buffer.from(r.b64,'base64'));o.push('render '+name+': pico '+r.pk+' dBFS · RMS '+r.rms+' dBFS')}else o.push('FAIL render '+name);
 }
 await st('ajustes tem som ambiente',`(function(){openMenu("Ajustes");var r=document.querySelector('#ambRow');document.querySelector('#ambTg').click();var off=SET.amb===false;document.querySelector('#ambTg').click();return [!!r,off,SET.amb!==false]})()`);
 await st('céu com chuva/neve/vaga-lume',`(function(){document.querySelector('#overlay').hidden=true;L().loc="floresta";S.h=22;UI().hz="aqui";UI().hzs="lugar";renderHub();var a=document.querySelectorAll('#hero49w .wx21 i').length;S.h=10;renderHub();var b=document.querySelector('#hero49w .wx21');return [a,b&&b.className]})()`);
 await st('sem ambiência fora do hub',`(function(){var free=ambActive();S.mode="rg";var rg=!!ambScene();S.mode="free";return [rg]})()`);
 o.forEach(x=>console.log(x));
};
