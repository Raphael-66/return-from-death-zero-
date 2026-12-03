// Atualização 61: saem as habilidades só do Retornos; ramo Retorno vira "levantar depois de cair" (vale nos dois modos).
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 const st=async(n,c,want)=>{try{const r=JSON.stringify(await ev(c));const bad=want!==undefined&&r!==JSON.stringify(want);o.push((bad?'FAIL ':'')+n+': '+r.slice(0,300)+(bad?' (esperado '+JSON.stringify(want)+')':''))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`gset("rpm_pf",{xp:0,lvl:30,pts:0,tree:{xe1:3,xe2:1,xe4:2,xe5:1,xg1:2,xg5:2,f3:1},prep:[0,0,0,0],treeV:60,ms:[20,30]})`);await p.reload();await p.waitForTimeout(500);
 await st('migração devolve as do Retornos',`[PF.tree,PF.pts,PF.treeV]`,[{xe5:1,xg1:2,f3:1},8,61]);
 await st('ramo Retorno novo e sem efeitos só do Retornos',`(function(){PF.tree={};return [BR.filter(function(b){return b.id==="e"})[0].nodes.map(function(n){return n.id}),!!ND.xg7,!ND.xg5,tr("e2"),tr("e3"),tr("e4"),tr("e6"),tr("g7"),ND.xe5.req]})()`,[["xr1","xr2","xr3","xr4","xe5"],true,true,0,0,0,0,0,"xr4"]);
 await ev(`SET.tips=false;META.maxArc=3`);await ev(`document.querySelector('#bFree').click()`);
 await ev(`(function(){document.querySelector('#overlay').hidden=true;var t=document.querySelector('#tut');if(t)t.remove();PF.agi=0;PF.vit=0;PF.res=0;PF.int=0;PF.pow=0;PF.jur=null})()`);
 const sb=`startBattle({enemy:"Boneco de treino",hp:300,intents:[10],win:"_hub",lose:"_hubl",allies:[],lvd:true});`;
 await st('à beira da morte',`(function(){PF.tree={xr1:3};S.san=50;${sb}B.php=5;var i=B.hand.findIndex(function(id){return CARDS[id].dmg&&CARDS[id].c<=B.en});var c=CARDS[B.hand[i]],e0=B.ehp,exp=(c.dmg+bonus(c.o))*(c.multi||1)+6;playCard(i);return e0-B.ehp===exp})()`,true);
 await st('levantar e última chance',`(function(){PF.tree={xr1:1,xr2:1,xr3:1,xr4:3};${sb}B.php=15;B.pblk=0;B.hand=[];endTurn();var a=[B.php,B.pblk,B.en-enMax(),B.lc];B.hand=[];B.pblk=100;endTurn();return a.concat([B.pblk])})()`,[8,10,1,1,0]);
 await st('nada a perder',`(function(){PF.tree={xr3:2};${sb}var f0=S.frags,x0=PF.xp+PF.lvl*1e4;endBattle(false);return [S.frags-f0>=1,(PF.xp+PF.lvl*1e4)-x0>=20]})()`,[true,true]);
 await ev(`document.querySelector('#overlay').hidden=true`);
 await st('ganha-pão',`(function(){var a=allActs().filter(function(x){return x.n==="Trabalhar no vilarejo"})[0];PF.tree={};S.coin=0;finishAct(a,1);var c0=S.coin;PF.tree={xg1:1,xg7:3};S.coin=0;finishAct(a,1);return S.coin-c0===Math.round(c0*0.3)||S.coin>c0})()`,true);
 o.forEach(x=>console.log(x));
};
