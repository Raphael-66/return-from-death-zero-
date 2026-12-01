// Cliques aleatórios dentro da fazenda (todas as abas), com noites no meio. Checa invariantes a cada passo.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);
 await ev(`SET.tips=false;META.maxArc=4`);await ev(`document.querySelector('#bFree').click()`);
 const r=await ev(`(function(){document.querySelector('#overlay').hidden=true;delete PF.farm;S.coin=6000;L().loc="floresta";PF.lastLoc="floresta";
  farmBuy({land:"lago",size:0,fence:"mad",name:"Teste"});farmBuild("casa");farmNight(S.day);S.day++;farmNight(S.day);S.day++;
  var bad=[],clicks=0,seed=7;function rand(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff}
  for(var i=0;i<900;i++){
    if(document.querySelector('#overlay').hidden||!document.querySelector('.fz53')){FZUI.tab=["campo","animais","equipe","obras","rel"][Math.floor(rand()*5)];farmOpen()}
    var bs=[].filter.call(document.querySelectorAll('#overlay button:not([disabled]),#overlay input[type=checkbox]'),function(b){return b.id!=="fzClose"});
    if(bs.length){bs[Math.floor(rand()*bs.length)].click();clicks++}
    if(rand()<.08){farmNight(S.day);S.day++;S.h=8;if(rand()<.3)S.coin+=300}
    var F=FZ();if(!(S.coin>=0))bad.push("coin "+i);
    fzPlots(F).forEach(function(x){if(isNaN(x.p.g)||x.p.g<0||(x.p.c&&!FCBY[x.p.c]))bad.push("plot "+i)});
    F.work.forEach(function(w){if(!(w.mood>=0&&w.mood<=100))bad.push("mood "+i)});
    Object.keys(F.an).forEach(function(k){if(!(F.an[k]>=0))bad.push("an "+i)});
    if(F.work.length>fzCap())bad.push("cap "+i);
    if(document.documentElement.scrollWidth>innerWidth)bad.push("scroll "+i);
  }
  var F=FZ();return {clicks:clicks,day:S.day,coin:S.coin,built:Object.keys(F.built),an:F.an,work:F.work.length,h:F.tot.h,bad:bad.slice(0,8)}})()`);
 console.log(JSON.stringify(r));
};
