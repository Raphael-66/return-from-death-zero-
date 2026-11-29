// Atualização 25 (a guerra foi refeita na 45 e é testada em v45_guerra2.js): campos da Seleção, mapa das nações, guerra entre impérios (sala de guerra, ofensiva em duas ondas, rendição, aliança, ocupação).
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const sh=async n=>{await p.waitForTimeout(450);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};const o=[];
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,350))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=3`);
 await ev(`document.querySelector('#bFree').click()`);
 await st('post locked',`[PLBY.gusteko.arc,warEra()]`);
 await st('camp btn',`(function(){document.querySelector('#overlay').hidden=true;L().loc="capital";PF.lastLoc="capital";S.h=10;renderHub();var b=document.querySelector('[data-ac="camp"]');return b?b.innerText:'none'})()`);
 await st('camp menu',`(function(){placeAction("camp");return document.querySelectorAll('.campc').length})()`);
 await sh('70_camps');
 await st('join',`(function(){document.querySelector('[data-cj="emilia"]').click();return [CP().id,META.ach.indexOf('camp1')>=0]})()`);
 await st('task at hq',`(function(){document.querySelector('#overlay').hidden=true;L().loc="casa";PF.lastLoc="casa";S.h=10;renderHub();var b=document.querySelector('[data-ac="ctask"]');if(!b)return 'none';b.click();var t=document.querySelector('[data-ct="0"]');t.click();return [campInf(),document.querySelector('#overlay').innerText.slice(0,80)]})()`);
 await st('switch',`(function(){document.querySelector('#overlay').hidden=true;CP().sw=-20;CP().inf.emilia=40;campMenu();var b=document.querySelector('[data-cj="crusch"]');b.click();b=document.querySelector('[data-cj="crusch"]');b.click();return [CP().id,CP().inf.emilia,CP().inf.crusch]})()`);
 await st('perk',`(function(){CP().inf.crusch=90;return JSON.stringify(campPerk())+' hp '+eq("hp")})()`);
 await st('war era',`(function(){document.querySelector('#overlay').hidden=true;META.maxArc=8;META.ends=["emilia"];THR().crowned=CP().id||"emilia";postOpen();renderHub();return [WAR().on,PLBY.gusteko.arc,document.querySelector('#overlay').innerText.slice(0,60)]})()`);
 await sh('71_warintro');
 console.log(o.join('\n'));};