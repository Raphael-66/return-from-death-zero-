// Atualização 49: resumo do dia ao dormir, "Bom dia" com pensamento e agenda, cabeçalho do lugar.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(500);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,500))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=4`);await ev(`document.querySelector('#bFree').click()`);
 await st('cabeçalho do lugar',`(function(){document.querySelector('#overlay').hidden=true;hzSet("aqui");UI().hzs="lugar";renderHub();var h=document.querySelector('#hero49w .hero49');return h?[h.className,h.innerText.replace(/\\n/g," / ")]:"sem cabeçalho"})()`);
 await sh('v49_hero');
 await st('dia rende',`(function(){day49();S.coin+=137;addGood("pc1",2);relAdd("rem",12);gainXP(30,true);S.fish.lambari=(S.fish.lambari||0)+2;campJoin("emilia");return "ok"})()`);
 await st('dormir',`(function(){S.h=21;document.querySelector('#hSleep').click();var o=document.querySelector('#overlay');return [!o.hidden,[].map.call(o.querySelectorAll('.day49 .dr'),function(r){return r.innerText.replace(/\\n/g," ")}).join(" | ")]})()`);
 await sh('v49_resumo');
 await st('pensamento',`(function(){var t=document.querySelector('#overlay .tho');return t&&t.textContent})()`);
 await st('pensamentos válidos',`THO49.map(function(x){try{x.c();return (typeof x.t==="function"?"f":"s")}catch(e){return "ERR"}}).join("")`);
 await st('noite e estação',`(function(){document.querySelector('#overlay').hidden=true;S.h=21;renderHub();return document.querySelector('#hero49w .hero49').className})()`);
 o.forEach(x=>console.log(x));
};
