// Atualização 64: dificuldade medida. Robô joga emboscadas do Retornos e chefes da história em cada arco,
// com três perfis (novato, normal, dedicado) no sistema sem teto por arco. Sem desenhar a tela (rápido).
// Metas: emboscada normal 80–95% de vitória; chefe normal 55–85% (≈1,2–1,8 tentativas); novato no Arco 1 ≥ 60% nas emboscadas.
module.exports=async p=>{const N=+(process.env.N||40);
 const r=await p.evaluate(n=>__T(`(function(){
  var out=[],keep={rb:renderBattle,to:toast,sf:sfx,vb:typeof vib==="function"?vib:null},N=${n};
  renderBattle=function(){};toast=function(){};sfx=function(){};if(keep.vb)vib=function(){};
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
  Object.keys(PR).forEach(function(pn){
    var line=[];
    for(var a=1;a<=8;a++){var e={w:0,t:0,hp:0},b={w:0,t:0},lvs=[];
      for(var i=0;i<N;i++){var pr=PR[pn](a);setup(pr,a);
        var base=arcBaseLv(a)+Math.round(.5*Math.max(0,refLv()-arcBaseLv(a)))+rndi(-2,3),arch=rnd(["fraco","agil","agil","bruto","tanque","mago","padrao","padrao"]),pk=mkMon(a,Math.max(2,base),arch);
        lvs.push(pk.lv);
        var r1=fight(levelize({enemy:pk.enemy,arch:pk.arch,lv:pk.lv,noadapt:true,allies:["?emilia","?rem","?ram","?beatrice"],win:"_hub",lose:"_hubl"}));e.w+=r1.w?1:0;e.t+=r1.t;e.hp+=r1.hp;
        if(BAT[bosses[a]]){setup(pr,a);var c=JSON.parse(JSON.stringify(BAT[bosses[a]]));c.win="_hub";c.lose="_hubl";var lc=levelize(c);b.ra=(b.ra||0)+myPower()/Math.max(1,recPower(lc.lv));var r2=fight(lc);b.w+=r2.w?1:0;b.t+=r2.t}
      }
      line.push("A"+a+" emb "+Math.round(e.w/N*100)+"%/"+(e.t/N).toFixed(1)+"r/vida "+Math.round(e.hp/N*100)+"% · chefe "+Math.round(b.w/N*100)+"% (razão "+((b.ra||0)/N).toFixed(2)+", "+(b.t/N).toFixed(1)+"r)");
    }
    out.push("== "+pn+"\\n"+line.join("\\n"));
  });
  out.push("== vitória por razão de poder (seu/recomendado)");Object.keys(CAL).sort().forEach(function(k){out.push(k.slice(2)+": "+Math.round(CAL[k].w/CAL[k].n*100)+"% em "+CAL[k].n+" lutas")});
  renderBattle=keep.rb;toast=keep.to;sfx=keep.sf;if(keep.vb)vib=keep.vb;
  return out.join("\\n");
 })()`),N);
 console.log(r);
};
