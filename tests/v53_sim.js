// Simulação da economia da fazenda: 3 perfis por 84 dias (um ano). Mede custo, saldo por dia (p10/p50/p90) e retorno.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);
 await ev(`SET.tips=false;META.maxArc=4`);await ev(`document.querySelector('#bFree').click()`);
 const r=await ev(`(function(){
  document.querySelector('#overlay').hidden=true;
  function run(cfg,seed){
   delete PF.farm;PF.loot={};S.coin=100000;S.day=1+seed*84;S.h=8;L().loc=FLBY[cfg.land].loc;PF.lastLoc=L().loc;L().rep=0;
   var c0=S.coin;farmBuy({land:cfg.land,size:cfg.size,fence:cfg.fence,name:"Sim"});var F=FZ();
   var inv=0,daily=[],invested=c0-S.coin,start=-1;
   function build(b){if(F.built[b]||F.obra)return;var c=S.coin;farmBuild(b);invested+=c-S.coin}
   var queue=["casa"].concat(cfg.bld||[]);
   for(var d=0;d<84;d++){
     S.h=8;var c1=S.coin,stock1=val();
     if(!F.obra&&queue.length){build(queue.shift())}
     if(F.built.casa){
       if(start<0)start=d;
       (cfg.an||[]).forEach(function(a){var c=S.coin;while(farmAnimal(a,1)===null){}invested+=c-S.coin});
       while(F.work.length<Math.min(fzCap(),(cfg.w||[]).length)){var role=cfg.w[F.work.length];var pool=fzPool(true);pool.forEach(function(x){x.lv=cfg.lv||1});farmHire(0,role)}
       if(cfg.lida){F.lida=-1;farmWork();S.h=8}
       if(F.built.estufa)F.gplan="morango";
     }
     farmNight(S.day);S.day++;
     var net=(S.coin-c1)+(val()-stock1);
     if(start>=0&&!F.obra&&!queue.length)daily.push(net);
   }
   function val(){var t=0,lt=LT();for(var k in lt)if(k.indexOf("fz_")===0)t+=GOODS[k].v*lt[k];return t}
   daily.sort(function(a,b){return a-b});var q=function(x){return daily.length?daily[Math.floor(x*(daily.length-1))]:0};
   var avg=daily.reduce(function(a,b){return a+b},0)/Math.max(1,daily.length);
   return {invest:invested,p10:q(.1),p50:q(.5),p90:q(.9),avg:Math.round(avg),payback:avg>0?Math.round(invested/avg):null,n:daily.length};
  }
  var P={
   "A: pequeno, sozinho, lida diária":{land:"irlam",size:0,fence:"mad",lida:true},
   "B: médio, 1 lavoura + 1 vendas, sem lida":{land:"irlam",size:1,fence:"ped",w:["lav","ven"],lv:1},
   "C: médio, lida + galinhas, sem equipe":{land:"lago",size:1,fence:"ped",lida:true,bld:["galinheiro"],an:["gal"]},
   "D: completo, 4 na equipe (nível 2)":{land:"varzea",size:2,fence:"ped",w:["lav","lav","cri","ven"],lv:2,bld:["alojamento","galinheiro","estabulo","estufa","moinho","queijaria"],an:["gal","vac"]}
  };
  var out={};Object.keys(P).forEach(function(k){var rs=[0,1,2].map(function(s){return run(P[k],s)});out[k]={invest:rs[0].invest,avg:rs.map(function(x){return x.avg}),p10:rs[0].p10,p50:rs[0].p50,p90:rs[0].p90,payback:rs.map(function(x){return x.payback})}});
  return out})()`);
 Object.keys(r).forEach(k=>console.log(k+' → '+JSON.stringify(r[k])));
};
