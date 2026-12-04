// Atualização 63: trilha "vila lo-fi". Render offline de cada tema (pico, RMS, grave) sem erros; mapeamento dos momentos.
const fs=require('fs');
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const SEC=+(process.env.SEC||6);const ONLY=process.env.ONLY;
 const st=async(n,c,want)=>{try{const r=JSON.stringify(await ev(c));const bad=want!==undefined&&r!==JSON.stringify(want);o.push((bad?'FAIL ':'')+n+': '+r.slice(0,300)+(bad?' (esperado '+JSON.stringify(want)+')':''))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=8`);await ev(`document.querySelector('#bFree').click()`);
 await st('temas',`Object.keys(H3).map(function(k){return k+":"+H3[k].chs.length+"c"}).join(" ")`);
 await st('compassos com 8 colcheias',`Object.keys(H3).filter(function(k){return H3[k].mel.some(function(b){return b.split(" ").reduce(function(a,x){return a+(+(x.split("/")[1]||1))},0)!==8})})`,[]);
 await st('momentos tocam a trilha nova',`(function(){document.querySelector('#overlay').hidden=true;var r=[];L().loc="vila";S.h=10;r.push(musMood());S.h=6.5;r.push(musMood());S.h=18;r.push(musMood());S.h=23;r.push(musMood());L().loc="floresta";S.h=10;r.push(musMood());return r})()`,["h3_day","h3_dawn","h3_dusk","h3_night","h3_nature"]);
 const render=async(kind,key,secs)=>p.evaluate(async([kind,key,secs])=>__T(`(async function(){
   var KEY=${JSON.stringify(key)},realAC=AC,realAUD=AUD,oM2=M2,oNB=M2NB,oANB=AMB.nb,oStep=MUS.step,sr=44100,off=new OfflineAudioContext(2,sr*${secs},sr),T={t:0};
   var px=new Proxy(off,{get:function(o,k){if(k==="currentTime")return T.t;if(k==="state")return "running";var v=o[k];return typeof v==="function"?v.bind(o):v}});
   AC=px;var comp=off.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=4;comp.connect(off.destination);
   var rv=off.createConvolver(),len=sr*2,b=off.createBuffer(2,len,sr);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}rv.buffer=b;var wg=off.createGain();wg.gain.value=.4;rv.connect(wg);wg.connect(comp);
   var mus=off.createGain();mus.gain.value=musVol();AUD={comp:comp,rev:rv,fx:comp,mus:mus};M2={hall:null,send:null,ok:false};M2NB=null;AMB.nb=null;
   if("${kind}"==="mus"){var M=H3[KEY],sd=30/M.bpm;MUS.step=0;for(var tt=.05;tt<${secs}-1;tt+=sd){T.t=tt;musStep(M,tt,sd)}}
   else{var q=JSON.parse(KEY);L().loc=q[0];S.h=q[1];var sc=ambScene();T.t=0;sc.lay.map(ambLayer);for(var k=0;k<${secs};k++){T.t=k+.05;sc.ev.forEach(function(e){if(Math.random()<e[1]&&AEV[e[0]])AEV[e[0]]()})}}
   var buf=await off.startRendering();AC=realAC;AUD=realAUD;M2=oM2;M2NB=oNB;AMB.nb=oANB;MUS.step=oStep;
   var L0=buf.getChannelData(0),R0=buf.getChannelData(1),pk=0,ss=0,lowE=0,lp=0;for(var i=0;i<L0.length;i++){var v=Math.max(Math.abs(L0[i]),Math.abs(R0[i]));if(v>pk)pk=v;ss+=L0[i]*L0[i];lp=lp*.985+L0[i]*.015;lowE+=lp*lp}
   var g=.5/(pk||1),pcm=new Int16Array(L0.length*2);for(var i=0;i<L0.length;i++){pcm[i*2]=L0[i]*g*32767;pcm[i*2+1]=R0[i]*g*32767}
   var bin="",u=new Uint8Array(pcm.buffer);for(var i=0;i<u.length;i+=8192)bin+=String.fromCharCode.apply(null,u.subarray(i,i+8192));
   return {pk:+(20*Math.log10(pk||1e-9)).toFixed(1),rms:+(10*Math.log10(ss/L0.length||1e-12)).toFixed(1),low:Math.round(100*lowE/(ss||1)),b64:btoa(bin)}})()`),[kind,key,secs]);
 
 fs.mkdirSync('/tmp/h3',{recursive:true});
 for(const k of (ONLY?ONLY.split(","):["title","dawn","day","nature","dusk","night","rg","battle","fest","fish"])){const r=await render("mus",k,SEC);if(r&&r.b64){fs.writeFileSync('/tmp/h3/m_'+k+'.pcm',Buffer.from(r.b64,'base64'));const bad=!(r.pk<-0.5&&r.rms>-45);o.push((bad?'FAIL ':'')+'tema '+k+': pico '+r.pk+' · RMS '+r.rms+' dBFS · grave '+r.low+'%')}else o.push('FAIL tema '+k)}
 o.forEach(x=>console.log(x));
};
