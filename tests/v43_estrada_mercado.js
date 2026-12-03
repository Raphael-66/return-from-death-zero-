// Atualização 43: notícias do mercado (preços) e encontros na estrada.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(450);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,500))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=5`);await ev(`document.querySelector('#bFree').click()`);
 await st('escassez sobe o preço só lá',`(function(){document.querySelector('#overlay').hidden=true;PF.mev={day:S.day,list:[]};var a=sellP("vinho","capital"),b=sellP("vinho","vila");mevAdd("esc","vinho","capital");return {capitalAntes:a,capitalDepois:sellP("vinho","capital"),vilaAntes:b,vilaDepois:sellP("vinho","vila")}})()`);
 await st('feira baixa tudo na cidade',`(function(){PF.mev.list=[];var a=buyP("ferro","vila");mevAdd("fei",null,"vila");return [a,buyP("ferro","vila")]})()`);
 await st('caravana roubada em todo lugar',`(function(){PF.mev.list=[];var a=[buyP("seda","vila"),buyP("seda","capital")];mevAdd("rou","seda",null);return [a,[buyP("seda","vila"),buyP("seda","capital")]]})()`);
 await st('sem lucro revendendo com notícias',`(function(){var worst=-1e9;PF.tree=PF.tree||{};PF.tree.xd2=3;["esc","far","fei","rou"].forEach(function(k){TCITY.forEach(function(c){if(!PLBY[c])return;PF.mev.list=[];var g=TG[2];mevAdd(k,g.id,k==="rou"?null:c);L().loc=c;TG.forEach(function(gg){var t=TRD();t.mk={};t.cargo={};t.cost={};t.src={};S.coin=1e6;var c0=S.coin;trBuy(gg.id,5);trSell(gg.id,99);worst=Math.max(worst,S.coin-c0)})})});PF.tree.xd2=0;return worst})()`);
 await st('notícias no comércio',`(function(){PF.mev.list=[];mevAdd("esc","vinho","vila");L().loc="vila";tradeMenu();var m=document.querySelector('#overlay .mev43');return m?m.innerText.replace(/\\n/g," / "):"-"})()`);
 await sh('v43_noticias');
 await st('sorteio diário',`(function(){PF.mev={day:-1,list:[]};var n=0;for(var d=0;d<40;d++){S.day++;mevRoll();n+=mevActive().length?1:0}return {diasComNoticia:n,ativos:mevActive().length}})()`);
 await st('mundo › mercado',`(function(){document.querySelector('#overlay').hidden=true;openMenu("Mundo");var b=document.querySelector('#overlay [data-ws="mev"]');b.click();return document.querySelector('#wsBody').innerText.slice(0,120)})()`);
 // encontros
 const evs=await ev(`ROAD.map(function(e){return e.id}).join(",")`);o.push('encontros: '+evs);
 for(const id of evs.split(',')){
  o.push(id+': '+await ev(`(function(){document.querySelector('#overlay').hidden=true;B=null;show("hub");L().loc="capital";S.h=10;S.coin=500;campJoin("emilia");L().road={day:S.day,n:0};var keep=ROAD;ROAD=keep.filter(function(e){return e.id==="${id}"});try{roadEvent("vila")}finally{ROAD=keep}
    var t=document.querySelector('#overlay h2').textContent,bs=[].map.call(document.querySelectorAll('#overlay [data-rd]'),function(b){return b.textContent+(b.disabled?"(x)":"")});var b0=document.querySelector('#overlay [data-rd]:not([disabled])');if(b0)b0.click();var r=B?"luta: "+B.cfg.enemy:(document.querySelector('#overlay').innerText||"").replace(/\\n+/g," / ").slice(0,160);return t+" ["+bs.join(" | ")+"] → "+r})()`));
 }
 await ev(`(function(){B=null;document.querySelector('#overlay').hidden=true;show("hub")})()`);
 await st('viagem dispara (forçado)',`(function(){var R=Math.random;Math.random=function(){return 0.01};L().road={day:S.day,n:0};L().loc="capital";S.h=9;goPlace("vila");Math.random=R;return new Promise(function(res){setTimeout(function(){var h=document.querySelector('#overlay');res([L().loc,!h.hidden&&h.querySelector('.sec').textContent])},300)})})()`);
 await sh('v43_estrada');
 await st('limite de 2 por dia',`(function(){L().road={day:S.day,n:2};return roadOk()})()`);
 o.forEach(x=>console.log(x));
};
