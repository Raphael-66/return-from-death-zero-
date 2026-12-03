// Atualização 59: sem teto por arco, inimigos pelo nível, 5 atributos com marcos, fôlego e minijogos novos.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(300);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c,want)=>{try{const r=JSON.stringify(await ev(c));const bad=want!==undefined&&r!==JSON.stringify(want);o.push((bad?'FAIL ':'')+n+': '+r.slice(0,300)+(bad?' (esperado '+JSON.stringify(want)+')':''))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=1`);await ev(`document.querySelector('#bFree').click()`);
 await ev(`(function(){document.querySelector('#overlay').hidden=true;var t=document.querySelector('#tut');if(t)t.remove()})()`);
 await st('sem teto de nível no Arco 1',`(function(){PF.lvl=8;PF.xp=0;gainXP(5000,true);return [PF.lvl>8,LV_MAX]})()`,[true,60]);
 await st('sem teto de atributo no Arco 1',`(function(){PF.pow=5;var a=allActs().filter(function(x){return x.n==="Treinar com a espada"})[0];S.folD=-1;finishAct(a,1);return PF.pow>5&&PF.pow<7})()`,true);
 await st('inimigos ignoram atributos',`(function(){PF.lvl=10;PF.vit=0;PF.res=0;var a=refLv();PF.vit=80;PF.res=80;var b=refLv();PF.vit=0;PF.res=0;return [a,b]})()`,[10,10]);
 await st('inimigos sobem com o nível',`(function(){var r=[];[1,10,20,40,60].forEach(function(l){PF.lvl=l;r.push(refLv())});return r})()`,[5,10,19,38,57]);
 await st('chefe da história acompanha o nível',`(function(){PF.lvl=40;var c=levelize({enemy:BAT.elsa.enemy,win:"_hub",allies:[]});PF.lvl=1;var d=levelize({enemy:BAT.elsa.enemy,win:"_hub",allies:[]});return [c.lv,d.lv]})()`,[39,7]);
 await st('fôlego: 4 treinos cheios, depois exausto',`(function(){S.folD=-1;PF.pow=0;var a=allActs().filter(function(x){return x.n==="Treinar com a espada"})[0],g=[];for(var i=0;i<5;i++){var v=PF.pow;finishAct(a,1);g.push(+(PF.pow-v).toFixed(2))}return [g[0]>g[4]*2,S.fol]})()`,[true,0]);
 await st('dormir recupera o fôlego',`(function(){S.day++;return FOL().v})()`,100);
 await st('marcos: escudo, cartas, energia e esquiva',`(function(){PF.vit=26;PF.res=26;PF.pow=50;PF.int=10;PF.agi=50;return [regenB(),shieldB(),mk("pow"),eq("en")>=1,Math.round(dodgeCh()*100)]})()`,[2,8,3,true,25]);
 await st('batalha aplica marcos',`(function(){startBattle({enemy:"Lobo de Irlam",arch:"agil",lv:10,win:"_hub",lose:"_hubl",allies:[]});var r=[B.pblk>=8,B.log.indexOf("+1 carta")>=0,/Treino:/.test(B.log)];endTurn();return r.concat([!!B])})()`,[true,true,true,true]);
 await ev(`(function(){if(B){B.done=true}document.querySelector('#battle')&&(document.querySelector('#battle').hidden=true);document.querySelector('#hub')&&(document.querySelector('#hub').hidden=false)})()`);
 await st('atividades de treino novas',`(function(){META.maxArc=3;return ["Treino de esquiva","Esquiva com Ram","Espada com Wilhelm"].map(function(n){var a=allActs().filter(function(x){return x.n===n})[0];return !!a&&/fôlego/.test(a.d)})})()`,[true,true,true]);
 // minijogos: abrem, terminam e devolvem 0..1
 for(const [t,act] of [["combo","Treinar com a espada"],["run","Corrida pela floresta"],["parry","Treino de resistência"],["dodge","Treino de esquiva"],["memory","Estudar a história de Lugunica"]]){
  await ev(`window.__q=null;(function(){var i=allActs().findIndex(function(x){return x.n==="${act}"});S.h=9;doAct(i)})()`);
  await p.waitForTimeout(700);
  await sh('v59_'+t);
  const bot={combo:`(function(){var b=document.querySelector('#cGo');if(b)for(var i=0;i<12;i++)b.dispatchEvent(new PointerEvent("pointerdown"))})()`,
   run:`(function(){var b=document.querySelector('#rGo');if(b)b.dispatchEvent(new PointerEvent("pointerdown"))})()`,
   parry:`1`,dodge:`(function(){var b=document.querySelector('[data-dl="0"]');if(b)b.dispatchEvent(new PointerEvent("pointerdown"))})()`,memory:`1`}[t];
  await ev(bot);
  const tm={combo:500,run:11000,parry:9000,dodge:12500,memory:300}[t];
  await p.waitForTimeout(tm);
  if(t==="parry"||t==="memory")await ev(`(function(){var s=document.querySelector('#mgSkip');if(s)s.click()})()`);
  await p.waitForTimeout(400);
  await st('minijogo '+t+' termina',`(function(){var ov=document.querySelector('#overlay');return [!document.querySelector('#mgb'),PF.mgr&&PF.mgr["${t}"]!==undefined]})()`,[true,true]);
  await ev(`(function(){var ov=document.querySelector('#overlay');ov.hidden=true;var n=document.querySelector('#hubnote,.hubnote');})()`);
 }
 await st('painel com 5 atributos e fôlego',`(function(){openMenu("Perfil");var t=document.querySelector('#pane').innerText;return [document.querySelectorAll('#pane .a59 .attr').length,/Fôlego de hoje/.test(t),/Agilidade/.test(document.querySelector('#pane').textContent)]})()`,[5,true,true]);
 await ev(`(function(){var d=document.querySelector('#pane details.drawer');if(d)d.open=true;var a=document.querySelector('#pane .a59');if(a)a.scrollIntoView()})()`);await sh('v59_attrs');
 await st('sem rolagem lateral',`document.documentElement.scrollWidth<=innerWidth`,true);
 o.forEach(x=>console.log(x));
};
