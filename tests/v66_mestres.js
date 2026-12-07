// Atualização 66: chefes dos arcos acompanham o quanto você treinou acima do normal; emboscadas não.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 const st=async(n,c,want)=>{try{const r=JSON.stringify(await ev(c));const bad=want!==undefined&&r!==JSON.stringify(want);o.push((bad?'FAIL ':'')+n+': '+r.slice(0,300)+(bad?' (esperado '+JSON.stringify(want)+')':''))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=8`);await p.click('#bFree');await p.waitForTimeout(600);
 await ev(`(function(){var o=document.querySelector('#overlay');if(o)o.hidden=true})()`);
 const set=(lvl,at)=>`PF.lvl=${lvl};["vit","res","pow","int","agi"].forEach(function(k){PF[k]=${at}});`;
 const boss=`(function(){var c=JSON.parse(JSON.stringify(BAT.regulus));c.win="_hub";c.lose="_hubl";return levelize(c)})()`;
 await st('índice de treino',`(function(){${set(20,6)}var a=trainIdx66();${set(20,16)}return [+a.toFixed(2),+trainIdx66().toFixed(2)]})()`,[0.3,0.8]);
 await st('jogador normal: chefe sem adaptação',`(function(){${set(20,6)}var b=${boss};return b.f66||1})()`,1);
 await st('quem treinou muito: chefe com golpes e vida maiores',`(function(){${set(20,6)}var a=${boss};${set(20,16)}var b=${boss};return [b.f66>1.5,b.intents[0]>a.intents[0],b.hp>a.hp,b.hp/a.hp<b.intents[0]/a.intents[0]]})()`,[true,true,true,true]);
 await st('emboscadas seguem só o nível',`(function(){${set(20,6)}var a=levelize({enemy:"Lobo de Irlam",arch:"agil",lv:15,win:"_hub",lose:"_hubl"});${set(20,16)}var b=levelize({enemy:"Lobo de Irlam",arch:"agil",lv:15,win:"_hub",lose:"_hubl"});return [a.hp===b.hp,!b.f66]})()`,[true,true]);
 o.forEach(x=>console.log(x));
};
