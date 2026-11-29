// Atualização 41: quartel do campo com missões, doações e tarefa do dia.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(450);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,500))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=4`);await ev(`document.querySelector('#bFree').click()`);
 // todos os itens dos pacotes existem
 await st('itens dos pacotes',`(function(){var bad=[];Object.keys(DON).forEach(function(k){DON[k].forEach(function(B1){B1.s.forEach(function(x){if(x.g&&!GOODS[x.g])bad.push(x.g);if(x.any)x.any.forEach(function(i){if(!GOODS[i])bad.push(i)});if(x.cargo&&!TGBY[x.cargo])bad.push(x.cargo)})})});return bad.length?bad:"ok"})()`);
 await st('entrar no campo',`(function(){document.querySelector('#overlay').hidden=true;campJoin("emilia");L().loc="casa";PF.lastLoc="casa";S.h=9;UI().hz="aqui";renderHub();var b=document.querySelector('#hub [data-ac="camphq"]');var old=document.querySelector('#hub [data-ac="ctask"]');return [!!b,b&&b.innerText.replace(/\\n/g," / "),!!old]})()`);
 await st('quadro',`(function(){document.querySelector('#hub [data-ac="camphq"]').click();return [].map.call(document.querySelectorAll('#overlay .ms41 b'),function(b){return b.textContent}).join(" | ")})()`);
 await sh('v41_missoes');
 await st('cumprir missões',`(function(){var c=CP41();c.mb.sl.forEach(function(m){if(m.k==="visit")m.got=1;else if(m.k==="trade")TRD().profit=(TRD().profit||0)+m.n;else c.cnt[m.k]+=m.n});campHQ("miss");var n=document.querySelectorAll('#overlay [data-mc]').length;var i0=campInf();document.querySelector('#overlay [data-mc]').click();var r=document.querySelector('#overlay h2').textContent;return {prontas:n,influencia:campInf()-i0,tela:r}})()`);
 await st('nova amanhã',`(function(){campHQ("miss");var w=document.querySelectorAll('#overlay .ms41.wait').length;S.day++;campHQ("miss");return [w,document.querySelectorAll('#overlay .ms41.wait').length]})()`);
 await st('contadores',`(function(){var c=CP41(),a=c.cnt.win;startHunt({enemy:"Teste",arch:"bruto",lv:1},1);B.ehp=0;endBattle(true);var b=c.cnt.win;document.querySelector('#overlay').hidden=true;B=null;show("hub");S.h=10;var e0=c.cnt.exp;explore();return {vitorias:b-a,exploracao:c.cnt.exp-e0}})()`);
 await st('doar',`(function(){document.querySelector('#overlay').hidden=true;L().loc="casa";addGood("pao",3);addGood("fruta",2);S.fish.lambari=5;TRD().cargo.la=2;S.coin+=500;campHQ("don");var bs=[].slice.call(document.querySelectorAll('#overlay [data-dg^="0:"]'));var lab=bs.map(function(b){return b.disabled?"x":"ok"}).join(",");bs[0].click();var t1=document.querySelector('#overlay h2').textContent;
   for(var k=0;k<3;k++){var b=document.querySelector('#overlay [data-dg^="0:"]:not([disabled])');if(b)b.click()}var t=document.querySelector('#overlay h2').textContent;return {botoes:lab,depois:t,feito:dDone("emilia",0),pao:LT().pao||0,peixes:S.fish.lambari,la:TRD().cargo.la||0}})()`);
 await sh('v41_doado');
 await st('pacote 2 liberado',`(function(){campHQ("don");return [].map.call(document.querySelectorAll('#overlay .don41'),function(d){return d.className.replace("don41","").trim()||"aberto"}).join(",")})()`);
 await sh('v41_doacoes');
 await st('longe da sede',`(function(){L().loc="vila";campHQ("don");return [document.querySelector('#overlay .fine').textContent.slice(0,60),document.querySelectorAll('#overlay [data-dg]:not([disabled])').length]})()`);
 await st('tarefa do dia longe',`(function(){campHQ("task");return document.querySelectorAll('#overlay [data-ct]:not([disabled])').length})()`);
 await st('mundo seleção',`(function(){document.querySelector('#overlay').hidden=true;openMenu("Mundo");var b=document.querySelector('#overlay [data-ws="camp"]');if(b)b.click();var t=document.querySelector('#wsBody').innerText;return [/Missões do Campo de Emilia/i.test(t),/Pacotes de doação/i.test(t)]})()`);
 await st('perfeição',`perfCats().filter(function(c){return c.k==="don"}).map(function(c){return c.got+"/"+c.tot})`);
 o.forEach(x=>console.log(x));
};
