// Calibrador dos chefes da história (ferramenta, fora do CI). Vitória do robô por arco e perfil.
// Valores atuais:      CUR=1 PROF=normal N=24 node tests/harness.js tests/calibrar_chefes.js
// Variar vida+golpes:  PROF=normal ARCS=6 MULS=1.1,1.2,1.3 N=12 node tests/harness.js tests/calibrar_chefes.js
// Variar o peso do treino (KA66):  K=1 PROF=dedicado ARCS=3 MULS=.4,.6,.8 N=12 node tests/harness.js tests/calibrar_chefes.js
// Variar só golpes:    ATK=1 BASE=1.3 PROF=normal ARCS=7 MULS=1.4,1.6 N=12 node tests/harness.js tests/calibrar_chefes.js
module.exports=async p=>{const N=+(process.env.N||12);const MULS=(process.env.MULS||'1,1.3,1.6,1.9,2.2').split(',').map(Number);const ARCS=(process.env.ARCS||'1,2,3,4,5,6,7,8').split(',').map(Number);const PROF=(process.env.PROF||'novato,normal,dedicado').split(',');
 const process_ATK=process.env.ATK||'',process_BASE=+(process.env.BASE||1),process_CUR=process.env.CUR||'',process_K=process.env.K||'';const r=await p.evaluate(([N,MULS,ARCS,PROF,process_ATK,process_BASE,process_CUR,process_K])=>{window.__CFG={N,MULS,ARCS,PROF,ATK:!!process_ATK,BASE:process_BASE,CUR:!!process_CUR,K:!!process_K};return __T(`(function(){
  var C=window.__CFG,N=C.N,out=[];renderBattle=function(){};toast=function(){};sfx=function(){};if(typeof vib==="function")vib=function(){};
  function policy(){var g=0;while(!B.done&&g++<20){var T=foeTr(),inc=nextIntent(),need=Math.max(0,inc-B.pblk),best=-1,bv=0;
    for(var i=0;i<B.hand.length;i++){var c=CARDS[B.hand[i]];if(!c||c.c>B.en)continue;var b=bonus(c.o),v=0;
      if(c.en&&c.c===0)v+=50;if(c.draw)v+=6*c.draw;if(c.dmg)v+=Math.max(1,c.dmg+b-(T.ward||0))*(c.multi||1);if(c.dot)v+=c.dot*2.5;
      if(c.blk)v+=Math.min(c.blk+b,need)*1.3;if(c.heal&&B.php<maxHp()*.6)v+=Math.min(c.heal+b,maxHp()-B.php);if(c.weak&&inc>8)v+=inc*.4;if(c.pay&&B.php<=c.pay+inc)v=-1;
      v=v/Math.max(.7,c.c);if(v>bv){bv=v;best=i}}
    if(best<0)break;playCard(best)}
   if(!B.done)endTurn()}
  var CAL={};function fight(cfg){var o=document.querySelector('#overlay');var ra=myPower()/Math.max(1,recPower(cfg.lv)),bk=ra<.6?"a <0,6":ra<.75?"b 0,6–0,75":ra<.9?"c 0,75–0,9":ra<1.1?"d 0,9–1,1":ra<1.3?"e 1,1–1,3":"f ≥1,3";startBattle(cfg);var t=0;while(B&&!B.done&&t<40){policy();t++}
    var res={w:B.php>0&&S.san>0,t:B.turn,hp:Math.max(0,B.php)/maxHp()};var cb=CAL[bk]=CAL[bk]||{n:0,w:0};cb.n++;if(res.w)cb.w++;o.hidden=true;B=null;return res}
  var PR={novato:function(a){return {lvl:1+2*(a-1),at:0,aff:3,nx:a}},normal:function(a){var l=3+4*(a-1);return {lvl:l,at:.3*l,aff:Math.min(9,3+a),nx:2*a,tree:1}},dedicado:function(a){var l=5+5*(a-1);return {lvl:l,at:.8*l,aff:9,nx:3*a,tree:1}}};
  function setup(pr,a){S=freshFree();pfPull(S);S.mode="rg";S.san=80;META.maxArc=a;PF.tree={};PF.jur=null;S.eqe={};S.bf=[];
    RG=RG||{};RG.arc=a;RG.m=[60,60,60,60];
    PF.lvl=pr.lvl;["vit","res","pow","int","agi"].forEach(function(k){PF[k]=pr.at});
    var cards=ARSENAL.filter(function(id){return CARDS[id].arc<=a}).sort(function(x,y){return CARDS[x].p-CARDS[y].p});S.extras=cards.slice(0,pr.nx);
    S.aff={emilia:pr.aff,rem:pr.aff,ram:pr.aff,beatrice:pr.aff};
    if(pr.tree){PF.pts=(pr.lvl-1)+Math.floor(pr.lvl/5);BUILD.forEach(function(id){if(ND[id])pfBuy(id)})}}
  var BUILD=["f3","f3","f3","xb3","xb3","xb3","f1","f1","xf2","xf2","xb1","xb1","xb1","xa1","xa3","xa3","xa3","xc2","xc2","xc2","xb2","xb4","xf1","xf1","xf1","xf3","xc3","xr3","xr4","xr4","xr4","xr1","xr1","xr1","xr2","b3","b3","b3","xa4","xa4","xa2"];

  var bosses={1:"elsa",2:"lobos",3:"baleia",4:"garfiel",5:"regulus",6:"torre",7:"imperio",8:"mortos"};
  C.PROF.forEach(function(pn){out.push("== "+pn);
    C.ARCS.forEach(function(a){var row=[];C.MULS.forEach(function(m){var keepM=BOSSMUL65[a],keepK=BOSSATK65[a];if(C.CUR){}else if(C.K){var keepKA=KA66[a];KA66[a]=m;C._kk=keepKA}else if(C.ATK){BOSSATK65[a]=m;BOSSMUL65[a]=C.BASE}else BOSSMUL65[a]=m;var w=0,t=0;
      for(var i=0;i<N;i++){var pr=PR[pn](a);setup(pr,a);var c=JSON.parse(JSON.stringify(BAT[bosses[a]]));c.win="_hub";c.lose="_hubl";var r2=fight(levelize(c));w+=r2.w?1:0;t+=r2.t}
      BOSSMUL65[a]=keepM;BOSSATK65[a]=keepK;if(C.K)KA66[a]=C._kk;row.push("×"+m+": "+Math.round(w/N*100)+"%/"+(t/N).toFixed(1)+"r")});out.push("A"+a+"  "+row.join(" | "))})});
  return out.join("\\n")})()`)},[N,MULS,ARCS,PROF,process_ATK,process_BASE,process_CUR,process_K]);
 console.log(r.replace(/\\n/g,"\n"));
};
